// Perkiraan kendaraan darat (js/darat.js) dan pemakaiannya di perkiraan biaya (js/pesan.js).
const test = require('node:test');
const assert = require('node:assert');
global.window = global.window || {};
const T = require('../js/data.js');
require('fs').readdirSync(require('path').join(__dirname, '../js/data')).forEach((f) => require('../js/data/' + f));
const D = require('../js/darat.js');
global.window.Darat = D;
require('../js/pesan.js');
const P = global.window.Pesan;
const d = (id) => T.DESTINATIONS.find((x) => x.id === id);

test('pulau destinasi Indonesia memakai nama yang dikenal', () => {
  const known = ['jawa', 'bali', 'lombok', 'sumbawa', 'flores', 'sumatra', 'kalimantan', 'sulawesi'];
  T.DESTINATIONS.filter((x) => x.island).forEach((x) => {
    assert.ok(known.includes(x.island), x.id);
    assert.ok(!x.country, x.id + ': island hanya untuk destinasi di Indonesia');
  });
  ['nusa-penida', 'karimunjawa', 'kepulauan-seribu', 'raja-ampat'].forEach((id) => assert.ok(!d(id).island, id + ' butuh kapal'));
});

test('kereta hanya di Jawa; kapal penyeberangan ikut dihitung', () => {
  const jogja = D.options('CGK', d('yogyakarta'));
  assert.deepStrictEqual(jogja.modes.map((m) => m.id), ['kereta', 'bus', 'mobil']);
  assert.ok(jogja.km > 450 && jogja.km < 700, 'Jakarta–Yogyakarta sekitar 560 km');
  const bali = D.options('CGK', d('bali-selatan'));
  assert.deepStrictEqual(bali.ferries, ['Ketapang–Gilimanuk']);
  assert.ok(!bali.modes.some((m) => m.id === 'kereta'));
  const lombok = D.options('CGK', d('lombok-gili'));
  assert.ok(!lombok || lombok.ferries.length === 2, 'lewat dua kapal atau terlalu jauh');
  assert.strictEqual(D.options('CGK', d('nusa-penida')), null);
  assert.strictEqual(D.options('CGK', d('danau-toba')), null, 'terlalu jauh');
  assert.strictEqual(D.options('BTH', d('bukittinggi')), null, 'Batam tidak tersambung jalan');
  jogja.modes.forEach((m) => { if (m.low != null) assert.ok(m.low < m.high, m.id); });
});

test('perkiraan memakai kereta atau bus bila sekali jalan paling lama 8 jam', () => {
  const style = T.STYLES[0];
  const bdg = P.estimate(d('bandung'), style, 3, { routes: {}, near: {} }, 'CGK', '2026-12-20');
  assert.strictEqual(bdg.status, 'land');
  assert.strictEqual(bdg.mode.id, 'kereta');
  assert.strictEqual(P.travel(d('bali-selatan'), 'CGK').auto, 'pesawat');
  assert.strictEqual(P.travel(d('garut'), 'CGK').auto, 'kereta');
  assert.strictEqual(P.travel(d('garut'), 'BDO').auto, 'bus', 'Garut satu bandara dengan Bandung, tetap naik bus');
  assert.strictEqual(P.travel(d('bandung'), 'BDO').opt, null, 'kota yang sama');
  // Tanpa harga tiket pesawat, kendaraan darat termurah dipakai sebagai cadangan.
  assert.strictEqual(P.estimate(d('bali-selatan'), style, 3, null, 'CGK', '2026-12-20').status, 'land');
  assert.strictEqual(P.estimate(d('raja-ampat'), style, 3, null, 'CGK', '2026-12-20').status, 'none');
});

test('mobil dibagi rata, kereta dan bus per orang', () => {
  const m = D.options('CGK', d('bandung')).modes.find((x) => x.id === 'mobil');
  assert.strictEqual(D.perPerson(m, 2) * 2, D.perPerson(m, 1));
  const k = D.options('CGK', d('bandung')).modes.find((x) => x.id === 'kereta');
  assert.strictEqual(D.perPerson(k, 1), D.perPerson(k, 4));
});
