/* Mengambil harga tiket pulang pergi termurah per bulan dari Travelpayouts (Aviasales)
 * untuk setiap kota asal ke bandara gerbang semua destinasi, lalu menyimpannya di data/harga/<ASAL>.json.
 * Sumbernya tarif pulang pergi per tanggal, gabungan dua tiket sekali jalan, dan tiket terpisah lewat kota
 * transit besar (Pesan.HUBS) bila rute itu tidak tercatat langsung. Penerbangan transit ikut dihitung.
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
const ARGS = process.argv.slice(2).filter((a) => !a.startsWith('--'));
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
 * 10 kota transit pergi, 11 kota transit pulang. */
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

async function main() {
  const airlines = {}, cityOf = {};
  try {
    const list = await (await fetch(API + '/data/en/airlines.json', { headers: { 'User-Agent': UA } })).json();
    for (const a of list) if (a.code) airlines[a.code] = (a.name_translations && a.name_translations.en) || a.name;
  } catch (e) { console.warn('Daftar maskapai gagal diambil:', e.message); }
  try {
    const list = await (await fetch(API + '/data/en/airports.json', { headers: { 'User-Agent': UA } })).json();
    for (const a of list) if (a.code && a.city_code) cityOf[a.code] = a.city_code;
  } catch (e) { console.warn('Daftar bandara gagal diambil:', e.message); }
  const city = (code) => cityOf[code] || code;

  const outDir = path.join(ROOT, 'data/harga');
  fs.mkdirSync(outDir, { recursive: true });
  const today = new Date().toISOString().slice(0, 10);

  for (const origin of ORIGINS) {
    const oc = city(origin);
    // Cari per kota, jadi penerbangan ke semua bandara di kota itu ikut terhitung (misalnya Tokyo: HND dan NRT).
    const file = path.join(outDir, origin + '.json');
    const prev = ADD && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
    const byCity = {};
    for (const dest of DESTS) {
      if (prev && prev.routes[dest]) continue;
      if (Pesan.sameCity(origin, dest) || city(dest) === oc) continue;
      (byCity[city(dest)] = byCity[city(dest)] || []).push(dest);
    }
    const routes = prev ? prev.routes : {}, used = prev ? prev.airlines : {}, kinds = [0, 0, 0];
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
        if (!Object.keys(months).length) continue;
        for (const f of Object.values(months)) { kinds[f[8]]++; [f[3], f[9]].forEach((c) => { if (c) used[c] = airlines[c] || c; }); }
        byCity[dc].forEach((dest) => { routes[dest] = months; found++; });
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    const sorted = {};
    Object.keys(routes).sort().forEach((k) => { sorted[k] = routes[k]; });
    const out = { origin, updated: prev ? prev.updated : new Date().toISOString(), airlines: used, routes: sorted };
    fs.writeFileSync(file, JSON.stringify(out));
    console.log(origin + ': ' + (prev ? 'tambah ' : '') + found + ' dari ' + DESTS.length + ' bandara punya harga. Bulan per jenis tarif: pulang pergi ' +
      kinds[0] + ', dua sekali jalan ' + kinds[1] + ', lewat kota transit ' + kinds[2]);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
