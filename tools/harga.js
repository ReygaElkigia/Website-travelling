/* Mengambil harga tiket pulang pergi termurah per bulan dari Travelpayouts (Aviasales)
 * untuk setiap kota asal ke bandara gerbang semua destinasi, lalu menyimpannya di data/harga/<ASAL>.json.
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

const airportOf = (d) => { const m = /\(([A-Z]{3})\)/.exec(d.gateway || ''); return m ? m[1] : ''; };
const DESTS = [...new Set(T.DESTINATIONS.map(airportOf).filter(Boolean))].sort();
const ORIGINS = process.argv.slice(2).length ? process.argv.slice(2) : Pesan.PRICE_ORIGINS;
const UA = 'SinggahTravelGuide/1.0 (static site build)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'X-Access-Token': TOKEN, 'User-Agent': UA } });
      if (res.status === 429) { await sleep(30000); continue; }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (e) {
      if (i === tries - 1) throw e;
      await sleep(5000);
    }
  }
  return null;
}

async function main() {
  const airlines = {};
  try {
    const list = await (await fetch('https://api.travelpayouts.com/data/en/airlines.json', { headers: { 'User-Agent': UA } })).json();
    for (const a of list) if (a.code) airlines[a.code] = (a.name_translations && a.name_translations.en) || a.name;
  } catch (e) { console.warn('Daftar maskapai gagal diambil:', e.message); }

  const outDir = path.join(ROOT, 'data/harga');
  fs.mkdirSync(outDir, { recursive: true });
  const today = new Date().toISOString().slice(0, 10);

  for (const origin of ORIGINS) {
    const routes = {}, used = {};
    let found = 0;
    for (const dest of DESTS) {
      if (Pesan.sameCity(origin, dest)) continue;
      const started = Date.now();
      let json = null;
      try {
        json = await get('https://api.travelpayouts.com/v1/prices/monthly?origin=' + origin + '&destination=' + dest + '&currency=idr');
      } catch (e) { console.warn(origin + '-' + dest + ': ' + e.message); }
      const months = {};
      for (const [month, f] of Object.entries((json && json.data) || {})) {
        const dep = String(f.departure_at || '').slice(0, 10), ret = String(f.return_at || '').slice(0, 10);
        if (!f.price || !dep || !ret || dep < today) continue;
        // [harga, tanggal pergi, tanggal pulang, kode maskapai, jumlah transit]
        months[month] = [Math.round(f.price), dep, ret, f.airline || '', f.transfers || 0];
        if (f.airline) used[f.airline] = airlines[f.airline] || f.airline;
      }
      if (Object.keys(months).length) { routes[dest] = months; found++; }
      // Batas API 60 permintaan per menit.
      await sleep(Math.max(0, 1050 - (Date.now() - started)));
    }
    const out = { origin, updated: new Date().toISOString(), airlines: used, routes };
    fs.writeFileSync(path.join(outDir, origin + '.json'), JSON.stringify(out));
    console.log(origin + ': ' + found + ' dari ' + DESTS.length + ' bandara punya harga');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
