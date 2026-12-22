#!/usr/bin/env node
/* Membuat berkas data ringan untuk browser dari js/data/*.js.
 *
 *   node tools/ringkas.js
 *
 * Hasilnya (jangan diubah langsung, selalu buat ulang dengan perintah di atas):
 *   js/ringkas.js            Data kartu semua destinasi: cukup untuk beranda, kredit, dan daftar "destinasi lain".
 *   data/detail/<id>.json    Isi lengkap satu destinasi, dimuat halaman destinasi.
 *   data/cari.json           Ringkasan tiap destinasi untuk pencarian, dimuat saat kotak cari dipakai.
 *   data/scene.json          Warna ilustrasi pengganti, dimuat hanya bila sebuah foto gagal tampil.
 *
 * Foto tiap tempat unggulan ada di data/unggulan.json ({ id destinasi: { judul tempat: foto } }) dan ikut masuk ke
 * data/detail/<id>.json.
 *
 * tests/ringkas.test.js gagal bila berkas di atas tidak sama dengan js/data/*.js. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
// Urutan berkas menentukan urutan "Pilihan kami" di beranda.
const FILES = ['indonesia', 'asia', 'jepang', 'korea', 'tiongkok', 'thailand', 'vietnam', 'malaysia',
  'eropa', 'prancis', 'italia', 'spanyol', 'inggris', 'amerika', 'amerika-serikat', 'afrika', 'oseania'];

// Bidang yang tidak dipakai kartu; hanya ada di data/detail/<id>.json.
const DETAIL = ['summary', 'bestTimeNote', 'access', 'visa', 'currency', 'flight', 'highlights', 'itinerary', 'tips'];

function load() {
  const files = ['js/data.js'].concat(FILES.map((f) => 'js/data/' + f + '.js')).map((f) => path.join(ROOT, f));
  files.forEach((f) => { delete require.cache[require.resolve(f)]; });
  const T = require(files[0]);
  files.slice(1).forEach((f) => require(f));
  const listed = new Set(FILES.map((f) => f + '.js'));
  const missing = fs.readdirSync(path.join(ROOT, 'js/data')).filter((f) => f.endsWith('.js') && !listed.has(f));
  if (missing.length) throw new Error('Berkas data belum ada di FILES tools/ringkas.js: ' + missing.join(', '));
  const foto = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/unggulan.json'), 'utf8'));
  T.DESTINATIONS.forEach((d) => d.highlights.forEach((h) => { const p = foto[d.id] && foto[d.id][h.title]; if (p) h.photo = p; }));
  return T.DESTINATIONS;
}

function card(d) {
  const out = {};
  Object.keys(d).forEach((k) => { if (k !== 'scene' && DETAIL.indexOf(k) === -1) out[k] = d[k]; });
  // Yang dipakai kartu dari bidang panjang: judul tempat unggulan, tips pertama, dan kalimat pertama visa (untuk stiker).
  out.highlights = d.highlights.map((h) => ({ title: h.title }));
  out.tips = d.tips.slice(0, 1);
  if (d.visa) out.visa = d.visa.split(/\.\s/)[0];
  return out;
}

function detail(d) {
  const out = {};
  DETAIL.forEach((k) => { if (d[k] !== undefined) out[k] = d[k]; });
  return out;
}

// Semua berkas hasil sebagai { jalur relatif: isi }.
function build() {
  const list = load();
  const out = {};
  const json = JSON.stringify(list.map(card));
  out['js/ringkas.js'] = '/* Dibuat oleh tools/ringkas.js dari js/data/*.js. Jangan diubah langsung. */\n' +
    'this.TRAVEL.add(JSON.parse(' + JSON.stringify(json) + '));\n';
  const cari = {}, scene = {};
  list.forEach((d) => {
    out['data/detail/' + d.id + '.json'] = JSON.stringify(detail(d)) + '\n';
    cari[d.id] = d.summary;
    scene[d.id] = d.scene;
  });
  out['data/cari.json'] = JSON.stringify(cari) + '\n';
  out['data/scene.json'] = JSON.stringify(scene) + '\n';
  return out;
}

module.exports = { build, FILES };

if (require.main === module) {
  const out = build();
  const dir = path.join(ROOT, 'data/detail');
  fs.mkdirSync(dir, { recursive: true });
  // Buang detail destinasi yang sudah tidak ada.
  fs.readdirSync(dir).forEach((f) => { if (!out['data/detail/' + f]) fs.unlinkSync(path.join(dir, f)); });
  let bytes = 0;
  Object.keys(out).forEach((f) => { fs.writeFileSync(path.join(ROOT, f), out[f]); bytes += out[f].length; });
  const n = Object.keys(out).filter((f) => f.startsWith('data/detail/')).length;
  console.log('js/ringkas.js ' + Math.round(out['js/ringkas.js'].length / 1024) + ' KB, ' + n + ' berkas detail, total ' + Math.round(bytes / 1024) + ' KB');
}
