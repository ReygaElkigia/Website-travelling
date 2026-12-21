// Berkas data ringan untuk browser harus sama dengan js/data/*.js. Bila tes ini gagal, jalankan: node tools/ringkas.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { build } = require('../tools/ringkas.js');

const ROOT = path.join(__dirname, '..');
const out = build();

test('berkas hasil tools/ringkas.js sudah diperbarui', () => {
  const stale = Object.keys(out).filter((f) => {
    const p = path.join(ROOT, f);
    return !fs.existsSync(p) || fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') !== out[f];
  });
  assert.deepStrictEqual(stale, [], 'Jalankan: node tools/ringkas.js');
  const extra = fs.readdirSync(path.join(ROOT, 'data/detail')).filter((f) => !out['data/detail/' + f]);
  assert.deepStrictEqual(extra, [], 'Detail destinasi yang sudah tidak ada. Jalankan: node tools/ringkas.js');
});

test('data kartu dan detail digabung kembali menjadi data lengkap', () => {
  global.window = global.window || {};
  const T = require('../js/data.js');
  // js/ringkas.js berisi TRAVEL.add(JSON.parse("…")): ambil teks JSON di dalam tanda kutip.
  const cards = JSON.parse(JSON.parse(out['js/ringkas.js'].match(/JSON\.parse\((".*")\)\);/)[1]));
  const scenes = JSON.parse(out['data/scene.json']);
  assert.strictEqual(cards.length, T.DESTINATIONS.length);
  cards.forEach((c, i) => {
    const full = T.DESTINATIONS[i];
    assert.strictEqual(c.id, full.id, 'urutan destinasi berubah');
    const merged = Object.assign({}, c, JSON.parse(out['data/detail/' + c.id + '.json']), { scene: scenes[c.id] });
    assert.deepStrictEqual(merged, JSON.parse(JSON.stringify(full)), c.id);
  });
});
