// Bola dunia di beranda (js/globe.js), peta dasarnya (data/dunia.json), dan bulan terbaik (js/pesan.js).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
global.window = global.window || {};
const G = require('../js/globe.js');
require('../js/darat.js');
require('../js/pesan.js');
const P = global.window.Pesan;
const RAD = Math.PI / 180;
const world = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/dunia.json'), 'utf8'));

// Daratan di lintang bujur tertentu menurut data/dunia.json, dengan cincin yang sudah diluruskan seperti saat digambar.
const W = 3600, k = W / 360 / world.q;
const arcs = world.arcs.map((a) => { let x = 0, y = 0; const o = []; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push(W / 2 + x * k, W / 4 - y * k); } return o; });
const rings = world.rings.map((r) => G.ringPoints(r, arcs, W));
function isLand(lat, lon) {
  const py = W / 4 - lat * 10; let inside = false;
  rings.forEach((p) => [-W, 0, W].forEach((dx) => {
    const px = W / 2 + lon * 10 - dx;
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      if ((p[i + 1] > py) !== (p[j + 1] > py) && px < (p[j] - p[i]) * (py - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) inside = !inside;
    }
  }));
  return inside;
}

test('peta dasar: daratan dan laut di tempat yang benar', () => {
  [[-7.6, 110.5, 'Jawa'], [-8.4, 115.1, 'Bali'], [0.5, 101.5, 'Sumatra'], [36, 138.5, 'Jepang'], [47, 8, 'Swiss'], [-25, 133, 'Australia'],
    [66, 100, 'Siberia'], [66.5, -179, 'Chukotka, barat garis tanggal'], [-80, 20, 'Antartika'], [-85, -170, 'Antartika dekat garis tanggal']]
    .forEach(([lat, lon, name]) => assert.ok(isLand(lat, lon), name));
  [[0, -150, 'Pasifik'], [-5, 85, 'Samudra Hindia'], [-5, 111, 'Laut Jawa'], [85, 0, 'Samudra Arktik'], [78, 160, 'Laut Siberia Timur'], [-60, 0, 'Samudra Selatan']]
    .forEach(([lat, lon, name]) => assert.ok(!isLand(lat, lon), name));
});

test('peta dasar tetap ringan', () => {
  const gz = require('zlib').gzipSync(fs.readFileSync(path.join(__dirname, '../data/dunia.json'))).length;
  assert.ok(gz < 60 * 1024, Math.round(gz / 1024) + ' KB gzip');
});

test('matahari: siang di Jakarta saat 05.00 UTC, malam saat 17.00 UTC', () => {
  const jkt = G.vec(-6.2 * RAD, 106.8 * RAD), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  assert.ok(dot(jkt, G.sun(new Date('2026-12-22T05:00:00Z'))) > 0.8);
  assert.ok(dot(jkt, G.sun(new Date('2026-12-22T17:00:00Z'))) < -0.8);
  assert.ok(G.sun(new Date('2026-06-21T12:00:00Z'))[1] > 0.39, 'matahari di utara pada bulan Juni');
});

test('titik pandang rute tetap di permukaan bola dan di sisi selatan rute', () => {
  const a = G.vec(-6.2 * RAD, 106.8 * RAD);
  [[30.3, 35.4], [35.7, 139.7], [-33.9, 151.2], [35.2, 107.5]].forEach(([la, lo]) => {
    const b = G.vec(la * RAD, lo * RAD), w = G.angle(a, b), p = G.beside(a, b, w), mid = G.slerp(a, b, w, 0.56);
    assert.ok(Math.abs(Math.hypot(...p) - 1) < 1e-9);
    assert.ok(p[1] <= mid[1] + 0.02);
    assert.ok(G.angle(p, mid) > 0.1, 'busur tidak boleh terlihat lurus');
  });
});

test('bulan terbaik dibaca dari teks semua destinasi', () => {
  const T = require('../js/data.js');
  fs.readdirSync(path.join(__dirname, '../js/data')).forEach((f) => require('../js/data/' + f));
  const months = (t) => P.bestMonths(t).map((x, i) => (x ? i + 1 : 0)).filter(Boolean);
  assert.deepStrictEqual(months('Oktober–April'), [1, 2, 3, 4, 10, 11, 12]);
  assert.deepStrictEqual(months('Mei–September, akhir November–Desember'), [5, 6, 7, 8, 9, 11, 12]);
  assert.strictEqual(months('Sepanjang tahun').length, 12);
  T.DESTINATIONS.forEach((d) => assert.ok(months(d.bestTime).length, d.id + ': ' + d.bestTime));
});
