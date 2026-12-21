/* Mengambil harga tiket pulang pergi termurah per bulan dari Travelpayouts (Aviasales)
 * untuk setiap kota asal ke bandara gerbang semua destinasi, lalu menyimpannya di data/harga/<ASAL>.json.
 * Sumbernya tarif pulang pergi per tanggal, gabungan dua tiket sekali jalan, dan tiket terpisah lewat kota
 * transit besar (Pesan.HUBS) bila rute itu tidak tercatat langsung. Penerbangan transit ikut dihitung.
 * Bila tidak ada tarif pulang pergi, harga diperkirakan dari tarif arah sebaliknya atau dua kali tiket sekali jalan
 * (jenis 4). Bila tetap kosong, harga disusun dari dua tiket pulang pergi lewat kota besar terdekat dari tujuan (jenis 3),
 * dari kota asal selain Jakarta lewat harga Jakarta, dan terakhir memakai bandara terdekat yang punya harga.
 * Dijalankan GitHub Actions setiap hari. Token tidak pernah ditulis ke berkas situs.
 *
 *   TP_TOKEN=... node tools/harga.js [ASAL ...]
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOKEN = process.env.TP_TOKEN;
if (!TOKEN) { console.error('TP_TOKEN belum diisi'); process.exit(1); }

// Muat data destinasi dan daftar kota asal tanpa browser.
const T = require(path.join(ROOT, 'js/data.js'));
fs.readdirSync(path.join(ROOT, 'js/data')).filter((f) => f.endsWith('.js')).forEach((f) => require(path.join(ROOT, 'js/data', f)));
global.window = {};
require(path.join(ROOT, 'js/pesan.js'));
const Pesan = global.window.Pesan;

// Semua bandara di teks gateway, termasuk alternatif seperti Kualanamu untuk Danau Toba.
const DESTS = [...new Set(T.DESTINATIONS.flatMap((d) => Pesan.airports(d).map((a) => a.code)))].sort();
// --tambah: hanya bandara yang belum ada di berkas lama, lalu digabung ke berkas itu.
const ADD = process.argv.includes('--tambah');
// --tanpa-gabungan: hanya tarif yang tercatat langsung (lebih cepat, untuk uji).
const NO_COMPOSE = process.argv.includes('--tanpa-gabungan');
// --ulang=BTH,TNJ: ambil ulang bandara ini saja dan gabungkan ke berkas lama.
const REDO = (process.argv.find((a) => a.startsWith('--ulang=')) || '').slice(8).split(',').filter(Boolean);
const ARGS = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const MERGE = ADD || REDO.length > 0;
const ORIGINS = ARGS.length ? ARGS : Pesan.PRICE_ORIGINS;
const UA = 'SinggahTravelGuide/1.0 (static site build)';
const API = 'https://api.travelpayouts.com';
const MAX_NIGHTS = 20;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

// Batas API 600 permintaan per menit. Jeda antarpermintaan menjaga laju di bawah itu.
let nextSlot = 0;
async function get(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    const wait = nextSlot - Date.now();
    nextSlot = Math.max(Date.now(), nextSlot) + 120;
    if (wait > 0) await sleep(wait);
    try {
      const res = await fetch(url, { headers: { 'X-Access-Token': TOKEN, 'User-Agent': UA } });
      if (res.status === 429) { await sleep(1000 * (+res.headers.get('x-rate-limit-reset') || 30) + 500); continue; }
      if (res.status === 400) return null; // kode kota tidak dikenal Aviasales
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (e) {
      if (i === tries - 1) { console.warn(url.replace(/token=[^&]+/, '') + ': ' + e.message); return null; }
      await sleep(3000);
    }
  }
  return null;
}

const dates = (o, d, oneWay) => get(API + '/aviasales/v3/prices_for_dates?origin=' + o + '&destination=' + d +
  '&currency=idr&market=id&sorting=price&limit=1000&one_way=' + oneWay);
const day = (s) => String(s || '').slice(0, 10);

/* Satu tarif disimpan sebagai larik (urutan dibaca Pesan.priceMonths di js/pesan.js):
 * 0 harga, 1 tgl pergi, 2 tgl pulang, 3 maskapai pergi, 4 transit pergi, 5 transit pulang,
 * 6 menit perjalanan pergi, 7 menit perjalanan pulang, 8 jenis (0 satu tiket pulang pergi,
 * 1 dua tiket sekali jalan, 2 tiket terpisah lewat kota transit), 9 maskapai pulang,
 * 10 kota transit pergi, 11 kota transit pulang. Kolom 12-14 untuk jenis 3, kolom 15 untuk jenis 4 (lihat di bawah). */
function fromRoundTrip(f) {
  return [Math.round(f.price), day(f.departure_at), day(f.return_at), f.airline || '', f.transfers || 0, f.return_transfers || 0,
    f.duration_to || 0, f.duration_back || 0, 0, f.airline || '', '', ''];
}

// Kota transit untuk tiket terpisah. Kodenya juga ada di Pesan.HUBS untuk nama tampilannya.
const HUBS = Object.keys(Pesan.HUBS);
// Menit. Tiket terpisah butuh waktu ambil bagasi dan check-in ulang; singgah terlalu lama atau total perjalanan
// lebih dari 30 jam tidak masuk akal untuk disarankan.
const MIN_LAYOVER = 3 * 60, MAX_LAYOVER = 12 * 60, MAX_TRIP = 30 * 60;

// Tiket sekali jalan A ke B, disimpan sekali untuk semua kota asal.
const legCache = new Map();
function legs(a, b) {
  const key = a + '-' + b;
  if (!legCache.has(key)) {
    legCache.set(key, dates(a, b, true).then((j) => ((j && j.data) || []).map((f) => {
      const t = Date.parse(f.departure_at), dur = f.duration_to || f.duration || 0;
      return { day: day(f.departure_at), t, arr: t + dur * 60000, dur, price: f.price, airline: f.airline || '', transfers: f.transfers || 0 };
    }).filter((f) => f.price > 0 && !isNaN(f.t))));
  }
  return legCache.get(key);
}

/* Pilihan perjalanan sekali jalan termurah per tanggal berangkat, langsung atau lewat satu kota transit. */
async function oneWayOptions(from, to) {
  const best = {};
  const keep = (o) => { if (!best[o.day] || o.price < best[o.day].price) best[o.day] = o; };
  (await legs(from, to)).forEach((l) => keep({ day: l.day, t: l.t, arr: l.arr, price: l.price, airline: l.airline, transfers: l.transfers, dur: l.dur, hub: '' }));
  for (const h of HUBS) {
    if (h === from || h === to) continue;
    const first = await legs(from, h);
    if (!first.length) continue;
    const second = await legs(h, to);
    for (const a of first) for (const b of second) {
      const wait = (b.t - a.arr) / 60000;
      if (wait < MIN_LAYOVER || wait > MAX_LAYOVER || (b.arr - a.t) / 60000 > MAX_TRIP) continue;
      keep({ day: a.day, t: a.t, arr: b.arr, price: a.price + b.price, airline: a.airline, transfers: a.transfers + b.transfers + 1,
        dur: Math.round((b.arr - a.t) / 60000), hub: h });
    }
  }
  return Object.values(best);
}

const nightsBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);

/* Pasangkan pilihan pergi dan pulang: pulang 1 sampai 20 malam setelah berangkat. */
function pairUp(outs, backs) {
  const res = [];
  for (const o of outs) {
    let best = null;
    for (const b of backs) {
      const n = nightsBetween(o.day, b.day);
      if (n < 1 || n > MAX_NIGHTS || b.t < o.arr + 6 * 3600000) continue;
      if (!best || b.price < best.price) best = b;
    }
    if (best) res.push([Math.round(o.price + best.price), o.day, best.day, o.airline, o.transfers, best.transfers, o.dur, best.dur,
      o.hub || best.hub ? 2 : 1, best.airline, o.hub, best.hub]);
  }
  return res;
}

// Tiket terpisah lewat kota transit lebih berisiko, jadi baru dipilih bila jelas lebih murah.
const score = (f) => f[0] * (f[8] === 2 ? 1.15 : 1);

/* ---- Jenis 4: perkiraan dari tarif satu arah ----
 * Untuk sebagian rute domestik Aviasales hanya mencatat satu arah, misalnya Tanjung Pinang ke Jakarta ada tetapi
 * Jakarta ke Tanjung Pinang tidak. Harga satu tiket pulang pergi arah sebaliknya hampir sama, dan dua kali tiket
 * sekali jalan cukup dekat. Ini jauh lebih masuk akal daripada dua tiket lewat Kuala Lumpur. Kolom 15 mencatat
 * dasarnya: 0 pulang pergi arah sebaliknya, 1 sekali jalan ke tujuan, 2 sekali jalan dari tujuan. Hanya tarif
 * langsung atau satu transit yang dipakai, dan tanggal pulangnya contoh (3 malam) kecuali dasar 0. */
const ESTIMATE = 4, EST_NIGHTS = 3;
async function estimates(a, b, today) {
  const months = {};
  const keep = (f) => { if (f[1] < today || f[2] <= f[1]) return; const m = f[1].slice(0, 7); if (!months[m] || f[0] < months[m][0]) months[m] = f; };
  const back = await dates(b, a, false);
  ((back && back.data) || []).filter((x) => (x.transfers || 0) <= 1 && (x.return_transfers || 0) <= 1)
    .forEach((x) => { const f = fromRoundTrip(x); f[8] = ESTIMATE; keep(f.concat([1, '', '', 0])); });
  const oneWay = (l, basis) => [Math.round(l.price * 2), l.day, addDays(l.day, EST_NIGHTS), l.airline, l.transfers, l.transfers, l.dur, l.dur,
    ESTIMATE, l.airline, '', '', 1, '', '', basis];
  (await legs(a, b)).filter((l) => l.transfers <= 1).forEach((l) => keep(oneWay(l, 1)));
  (await legs(b, a)).filter((l) => l.transfers <= 1).forEach((l) => keep(oneWay(l, 2)));
  return months;
}

/* ---- Jenis 3: gabungan dua tiket pulang pergi ----
 * Data Aviasales untuk rute jauh dari Indonesia jarang lengkap, sedangkan rute pendek dari kota besar di dekat
 * tujuan (Los Angeles ke Las Vegas, Lima ke Cusco) hampir selalu ada. Tiket kedua harus berangkat 0-3 hari
 * setelah tiket pertama dan pulang 0-3 hari sebelumnya. Bila tidak ada yang cocok, dipakai tiket kedua termurah
 * di bulan yang sama dan ditandai sebagai perkiraan kasar (kolom 12). */
const HUB_CITIES = ['JKT', 'DPS', 'SUB', 'UPG', 'KNO', 'MDC', 'AMQ', 'KOE', 'SIN', 'KUL', 'BKK', 'MNL', 'SGN', 'HAN', 'HKG', 'TPE',
  'TYO', 'OSA', 'SEL', 'BJS', 'SHA', 'CAN', 'CTU', 'KMG', 'DEL', 'BOM', 'BLR', 'KTM', 'CMB', 'DXB', 'DOH', 'IST', 'TAS',
  'SYD', 'MEL', 'BNE', 'PER', 'AKL', 'CHC', 'NAN', 'LON', 'PAR', 'FRA', 'AMS', 'MAD', 'BCN', 'LIS', 'ROM', 'MIL', 'ATH',
  'OSL', 'CPH', 'MUC', 'VIE', 'JNB', 'CPT', 'NBO', 'ADD', 'CAI', 'CMN', 'DAR', 'LAX', 'SFO', 'SEA', 'NYC', 'CHI', 'MIA',
  'DFW', 'ATL', 'DEN', 'SLC', 'LAS', 'PHX', 'HNL', 'YVR', 'YYC', 'YTO', 'YMQ', 'MEX', 'BOG', 'LIM', 'SCL', 'SAO', 'BUE', 'PTY', 'ALA', 'URC', 'XIY', 'PPT', 'GUM'];
const MIN_NIGHTS_OUTER = 3;
const APPROX = 12;
const rawCache = new Map();
// Semua tarif pulang pergi A-B: satu tiket pulang pergi atau dua tiket sekali jalan langsung.
function rawFares(a, b) {
  const key = a + '-' + b;
  if (!rawCache.has(key)) {
    rawCache.set(key, (async () => {
      const out = [];
      const rt = await dates(a, b, false);
      ((rt && rt.data) || []).forEach((f) => out.push(fromRoundTrip(f)));
      const go = await legs(a, b);
      if (go.length) {
        const opt = (l) => ({ day: l.day, t: l.t, arr: l.arr, price: l.price, airline: l.airline, transfers: l.transfers, dur: l.dur, hub: '' });
        pairUp(go.map(opt), (await legs(b, a)).map(opt)).forEach((f) => out.push(f));
      }
      return out.filter((f) => f[0] > 0 && f[1] && f[2] > f[1]);
    })());
  }
  return rawCache.get(key);
}
// positioning: tiket pertama hanya untuk ke kota transit (misalnya Balikpapan ke Jakarta). Tanggal yang ditampilkan
// mengikuti tiket kedua, dan bila tanggalnya tidak cocok dipakai tiket pertama dari bulan terdekat (maksimal 3 bulan).
function compose(outer, inner, hub, today, positioning) {
  const months = {};
  const keep = (f) => { const m = f[1].slice(0, 7); if (!months[m] || f[0] * (f[APPROX] ? 1.1 : 1) < months[m][0] * (months[m][APPROX] ? 1.1 : 1)) months[m] = f; };
  const join = (o, i, approx) => [o[0] + i[0], (positioning && approx ? i : o)[1], (positioning && approx ? i : o)[2], o[3], o[4] + i[4] + 1, o[5] + i[5] + 1, 0, 0, 3, o[9] || o[3], hub, hub, approx ? 1 : 0, i[3], i[9] || i[3]];
  const fresh = (f) => f[1] >= today;
  outer = outer.filter((f) => fresh(f) && nightsBetween(f[1], f[2]) >= MIN_NIGHTS_OUTER && nightsBetween(f[1], f[2]) <= MAX_NIGHTS);
  inner = inner.filter((f) => fresh(f) && nightsBetween(f[1], f[2]) >= 1);
  for (const o of outer) {
    let best = null;
    for (const i of inner) {
      if (i[1] < o[1] || i[1] > addDays(o[1], 3) || i[2] > o[2] || i[2] < addDays(o[2], -3)) continue;
      if (!best || i[0] < best[0]) best = i;
    }
    if (best) keep(join(o, best, false));
  }
  // Perkiraan kasar untuk bulan yang belum punya pasangan tanggal yang cocok.
  const cheapest = (list) => { const by = {}; list.forEach((f) => { const m = f[1].slice(0, 7); if (!by[m] || f[0] < by[m][0]) by[m] = f; }); return by; };
  const co = cheapest(outer), ci = cheapest(inner);
  // Tiket kedua dari bulan yang sama, atau bulan sebelum/sesudahnya bila bulan itu kosong.
  const near = (m) => { const d = new Date(m + '-15T00:00:00Z'); return [0, 1, -1].map((k) => { const x = new Date(d); x.setUTCMonth(x.getUTCMonth() + k); return ci[x.toISOString().slice(0, 7)]; }).find(Boolean); };
  if (!positioning) Object.keys(co).forEach((m) => { const i = near(m); if (!months[m] && i) keep(join(co[m], i, true)); });
  else Object.keys(ci).forEach((m) => {
    if (months[m]) return;
    const d = new Date(m + '-15T00:00:00Z');
    const o = [0, -1, 1, -2, 2, -3, 3].map((k) => { const x = new Date(d); x.setUTCMonth(x.getUTCMonth() + k); return co[x.toISOString().slice(0, 7)]; }).find(Boolean);
    if (o) keep(join(o, ci[m], true));
  });
  return months;
}
const dist = (a, b) => {
  const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lon - a.lon) * r / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y));
};

async function main() {
  const airlines = {}, cityOf = {}, coordOf = {}, cityName = {}, countryOf = {};
  try {
    const list = await (await fetch(API + '/data/en/airlines.json', { headers: { 'User-Agent': UA } })).json();
    for (const a of list) if (a.code) airlines[a.code] = (a.name_translations && a.name_translations.en) || a.name;
  } catch (e) { console.warn('Daftar maskapai gagal diambil:', e.message); }
  try {
    const list = await (await fetch(API + '/data/en/airports.json', { headers: { 'User-Agent': UA } })).json();
    for (const a of list) {
      if (a.code && a.country_code) countryOf[a.code] = a.country_code;
      if (a.code && a.city_code) cityOf[a.code] = a.city_code;
      if (a.code && a.coordinates) coordOf[a.code] = coordOf[a.code] || a.coordinates;
    }
  } catch (e) { console.warn('Daftar bandara gagal diambil:', e.message); }
  try {
    const list = await (await fetch(API + '/data/en/cities.json', { headers: { 'User-Agent': UA } })).json();
    for (const c of list) {
      if (!c.code) continue;
      cityName[c.code] = (c.name_translations && c.name_translations.en) || c.name;
      if (c.coordinates) coordOf[c.code] = coordOf[c.code] || c.coordinates;
      if (c.country_code) countryOf[c.code] = countryOf[c.code] || c.country_code;
    }
  } catch (e) { console.warn('Daftar kota gagal diambil:', e.message); }
  const city = (code) => cityOf[code] || code;
  // Kota besar terdekat dari tujuan: paling banyak 6 dalam radius 3.500 km, atau 3 terdekat dalam 7.000 km
  // untuk tempat terpencil seperti Hawaii.
  const nearHubs = (dc) => {
    const p = coordOf[dc]; if (!p) return [];
    const all = HUB_CITIES.filter((h) => h !== dc && coordOf[h]).map((h) => ({ h, d: dist(p, coordOf[h]) }))
      .filter((x) => x.d > 80).sort((a, b) => a.d - b.d);
    const close = all.filter((x) => x.d < 3500);
    return (close.length >= 2 ? close.slice(0, 6) : all.filter((x) => x.d < 7000).slice(0, 3)).map((x) => x.h);
  };
  // Harga dari kota besar Indonesia lain (berkas hasil sebelumnya), untuk disambung dengan tiket ke kota itu.
  const VIA = { JKT: 'CGK', SUB: 'SUB', UPG: 'UPG', DPS: 'DPS', KNO: 'KNO' };
  const viaData = {};
  Object.keys(VIA).forEach((h) => {
    const f = path.join(ROOT, 'data/harga', VIA[h] + '.json');
    if (fs.existsSync(f)) viaData[h] = JSON.parse(fs.readFileSync(f, 'utf8'));
  });

  const outDir = path.join(ROOT, 'data/harga');
  fs.mkdirSync(outDir, { recursive: true });
  const today = new Date().toISOString().slice(0, 10);

  for (const origin of ORIGINS) {
    const oc = city(origin);
    // Kota dengan perjalanan darat ke bandara besar (Bandung ke Soekarno-Hatta): hanya tarif langsung yang diambil,
    // sisanya dari berkas bandara besar itu ditambah ongkos darat (lihat di bawah).
    const ground = Pesan.GROUND[origin];
    // Cari per kota, jadi penerbangan ke semua bandara di kota itu ikut terhitung (misalnya Tokyo: HND dan NRT).
    const file = path.join(outDir, origin + '.json');
    const prev = MERGE && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
    if (prev) REDO.forEach((c) => { delete prev.routes[c]; });
    const byCity = {};
    for (const dest of DESTS) {
      if (prev && prev.routes[dest]) continue;
      if (Pesan.sameCity(origin, dest) || city(dest) === oc) continue;
      (byCity[city(dest)] = byCity[city(dest)] || []).push(dest);
    }
    const hubNames = (prev && prev.hubs) || {};
    const routes = prev ? prev.routes : {}, used = prev ? prev.airlines : {}, kinds = [0, 0, 0, 0, 0];
    let found = 0;
    const cities = Object.keys(byCity);
    // Beberapa kota diproses bersamaan; laju tetap dijaga oleh get().
    let idx = 0;
    async function worker() {
      while (idx < cities.length) {
        const dc = cities[idx++];
        const fares = [];
        const rt = await dates(oc, dc, false);
        ((rt && rt.data) || []).forEach((f) => fares.push(fromRoundTrip(f)));
        const outs = await oneWayOptions(oc, dc);
        if (outs.length) pairUp(outs, await oneWayOptions(dc, oc)).forEach((f) => fares.push(f));
        // Termurah per bulan keberangkatan.
        const months = {};
        for (const f of fares) {
          if (!f[0] || !f[1] || !f[2] || f[1] < today || f[2] <= f[1]) continue;
          const m = f[1].slice(0, 7);
          if (!months[m] || score(f) < score(months[m])) months[m] = f;
        }
        // Perkiraan satu arah bila belum ada tarif, dan untuk rute dalam negeri juga bila yang ada hanya tiket terpisah
        // lewat kota transit (Jakarta ke Batam lewat Singapura). Bulan yang lebih murah dengan perkiraan memakainya.
        const domestic = countryOf[oc] && countryOf[oc] === countryOf[dc];
        const fares0 = Object.values(months);
        let est = {};
        if (!ground && (!fares0.length || (domestic && fares0.every((f) => f[8] === 2)))) {
          est = await estimates(oc, dc, today);
          for (const m of Object.keys(est)) if (!months[m] || est[m][0] < score(months[m])) months[m] = est[m];
        }
        if (Object.values(months).every((f) => f[8] === 4) && !NO_COMPOSE && !ground) {
          const pick = (add) => Object.keys(add).forEach((m) => {
            const f = add[m], g = months[m];
            if (!g || f[0] * (f[APPROX] ? 1.1 : 1) < g[0] * (g[APPROX] ? 1.1 : 1)) months[m] = f;
          });
          for (const h of nearHubs(dc)) {
            if (h === oc) continue;
            // Tiket ke kota transit: tarif langsung, ditambah harga yang sudah dihitung untuk destinasi di kota itu.
            const outer = (await rawFares(oc, h)).concat(...Object.keys(routes).filter((k) => city(k) === h).map((k) => Object.values(routes[k]).filter((f) => f[8] < 3)));
            if (!outer.length) continue;
            // Tiket kedua: tarif pulang pergi, atau perkiraan dari tarif satu arah (Papeete ke Nuku Hiva hanya tercatat satu arah).
            let inner = await rawFares(h, dc);
            if (!inner.length) inner = Object.values(await estimates(h, dc, today));
            pick(compose(outer, inner, h, today));
          }
          // Dari kota asal lain: tiket ke Jakarta (atau Surabaya, Makassar, Denpasar, Medan) ditambah harga dari kota itu.
          for (const h of Object.keys(viaData)) {
            if (h === oc || VIA[h] === origin) continue;
            const via = byCity[dc].map((c) => viaData[h].routes[c]).find(Boolean);
            if (!via) continue;
            const outer = await rawFares(oc, h);
            if (outer.length) pick(compose(outer, Object.values(via).filter((f) => f[8] < 3 || f[10] !== h), h, today, true));
          }
        }
        // Rute dalam negeri lewat luar negeri (Singapura, Kuala Lumpur) dibuang bila jauh lebih mahal dari perkiraan satu arah.
        const estMin = Math.min(...Object.values(est).map((f) => f[0]));
        const abroad = (f) => [f[10], f[11]].some((h) => h && countryOf[h] && countryOf[h] !== countryOf[oc]);
        if (domestic) Object.keys(months).forEach((m) => { const f = months[m]; if ((f[8] === 2 || f[8] === 3) && abroad(f) && f[0] > estMin * 1.5) delete months[m]; });
        if (Object.values(months).some((f) => f[8] === 3)) kinds[3]++;
        if (Object.values(months).some((f) => f[8] === 4)) kinds[4]++;
        if (!Object.keys(months).length) continue;
        for (const f of Object.values(months)) {
          if (f[8] < 3) kinds[f[8]]++;
          [f[3], f[9], f[13], f[14]].forEach((c) => { if (c) used[c] = airlines[c] || c; });
          [f[10], f[11]].forEach((h) => { if (h && !Pesan.HUBS[h]) hubNames[h] = cityName[h] || h; });
        }
        byCity[dc].forEach((dest) => { routes[dest] = months; found++; });
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    // Tiap bulan dipakai yang lebih murah: terbang langsung, atau terbang dari bandara besar ditambah ongkos darat
    // pulang pergi. Tarif dari bandara besar ditandai dengan kodenya di indeks 16.
    let viaMonths = 0;
    if (ground) {
      const gf = path.join(outDir, ground.via + '.json');
      if (!fs.existsSync(gf)) throw new Error('Ambil dulu harga dari ' + ground.via + ' sebelum ' + origin);
      const big = JSON.parse(fs.readFileSync(gf, 'utf8'));
      for (const dest of Object.keys(big.routes)) {
        if (Pesan.sameCity(origin, dest) || city(dest) === oc) continue;
        const own = routes[dest] = Object.assign({}, routes[dest] || {});
        for (const m of Object.keys(big.routes[dest])) {
          const f = big.routes[dest][m];
          if (f[1] < today) continue;
          const g = f.slice();
          while (g.length < 16) g.push(null);
          g[0] = f[0] + ground.cost * 2;
          g[16] = ground.via;
          // Tarif dari kota sendiri sudah ditandai dengan kodenya, jadi dibandingkan dengan aturan yang sama.
          if (own[m] && !own[m][16] && score(own[m]) <= score(g)) continue;
          own[m] = g; viaMonths++;
          [g[3], g[9], g[13], g[14]].forEach((c) => { if (c) used[c] = big.airlines[c] || used[c] || c; });
          [g[10], g[11]].forEach((h) => { if (h && big.hubs[h]) hubNames[h] = big.hubs[h]; });
        }
      }
      Object.keys(routes).forEach((k) => { if (!Object.keys(routes[k]).length) delete routes[k]; });
    }
    const sorted = {};
    Object.keys(routes).sort().forEach((k) => { sorted[k] = routes[k]; });
    // Bandara tanpa harga sama sekali memakai bandara terdekat (maksimal 600 km) yang punya harga.
    const near = {};
    for (const dest of DESTS) {
      if (sorted[dest] || Pesan.sameCity(origin, dest) || city(dest) === oc || !coordOf[dest]) continue;
      let best = null;
      for (const k of Object.keys(sorted)) {
        if (!coordOf[k]) continue;
        const d = dist(coordOf[dest], coordOf[k]);
        if (d < 600 && countryOf[k] === countryOf[dest] && (!best || d < best.d)) best = { k, d };
      }
      if (best) near[dest] = { code: best.k, name: cityName[city(best.k)] || best.k, km: Math.round(best.d) };
    }
    const out = { origin, updated: prev ? prev.updated : new Date().toISOString(), airlines: used, hubs: hubNames, near, routes: sorted };
    fs.writeFileSync(file, JSON.stringify(out));
    console.log(origin + ': ' + (prev ? 'tambah ' : '') + found + ' dari ' + DESTS.length + ' bandara punya harga. Bulan per jenis tarif: pulang pergi ' +
      kinds[0] + ', dua sekali jalan ' + kinds[1] + ', lewat kota transit ' + kinds[2] + '. Kota tujuan dari perkiraan satu arah: ' + kinds[4] + ', dari gabungan dua tiket: ' + kinds[3] +
      ', memakai bandara terdekat: ' + Object.keys(near).length + (ground ? ', bulan lewat ' + ground.via + ': ' + viaMonths : ''));
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
