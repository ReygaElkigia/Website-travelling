/* Pemeriksaan data destinasi. Jalankan: node --test tests/ */
'use strict';
const fs = require('fs');
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const T = require('../js/data.js');
// Muat semua berkas destinasi per wilayah.
fs.readdirSync(path.join(__dirname, '../js/data')).filter((f) => f.endsWith('.js')).forEach((f) => require('../js/data/' + f));
const { AREAS, REGIONS, CATEGORIES, STYLES, DESTINATIONS } = T;

const SCENE_TYPES = ['pantai', 'karst', 'gunung', 'candi', 'danau', 'kawah', 'kota', 'rumah', 'sawah', 'granit', 'laut',
  'wat', 'skyline', 'angkor', 'pagoda', 'himalaya', 'balon',
  'kanal', 'alpen', 'toskana', 'lisbon', 'santorini', 'aurora', 'fjord',
  'goldengate', 'canyon', 'airterjun', 'piramida', 'havana', 'machupicchu', 'rio', 'patagonia', 'cermin',
  'medina', 'gurun', 'giza', 'luxor', 'sabana', 'virunga', 'tafel', 'lagun', 'baobab', 'hutan'];
const areaIds = AREAS.map((a) => a.id);
const regionIds = REGIONS.map((r) => r.id);
const categoryIds = CATEGORIES.map((c) => c.id);

test('id destinasi unik dan aman untuk alamat', () => {
  const ids = DESTINATIONS.map((d) => d.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  ids.forEach((id) => assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, id));
});

for (const d of DESTINATIONS) {
  test(`data lengkap: ${d.id}`, () => {
    ['name', 'place', 'tagline', 'summary', 'bestTime', 'bestTimeNote', 'gateway', 'access'].forEach((k) => {
      assert.ok(typeof d[k] === 'string' && d[k].trim(), `${k} kosong`);
    });
    assert.ok(regionIds.includes(d.region), `pulau tidak dikenal: ${d.region}`);
    assert.ok(d.categories.length > 0);
    d.categories.forEach((c) => assert.ok(categoryIds.includes(c), `jenis tidak dikenal: ${c}`));

    assert.strictEqual(d.days.length, 2);
    assert.ok(d.days[0] >= 1 && d.days[0] <= d.days[1], 'durasi tidak masuk akal');

    STYLES.forEach((s) => assert.ok(d.cost[s.id] > 0, `biaya ${s.id} kosong`));
    assert.ok(d.cost.hemat < d.cost.sedang && d.cost.sedang < d.cost.nyaman, 'biaya harus naik dari hemat ke nyaman');

    assert.ok(d.highlights.length >= 3);
    d.highlights.forEach((h) => assert.ok(h.title && h.text));
    assert.ok(d.itinerary.length >= 1);
    assert.ok(d.tips.length >= 2);

    if (T.areaOf(d) !== 'indonesia') {
      ['country', 'visa', 'currency', 'flight'].forEach((k) => {
        assert.ok(typeof d[k] === 'string' && d[k].trim(), `${k} wajib untuk destinasi luar negeri`);
      });
    }

    assert.ok(SCENE_TYPES.includes(d.scene.type), `jenis ilustrasi tidak dikenal: ${d.scene.type}`);
    assert.strictEqual(d.scene.palette.length, 7);
    d.scene.palette.forEach((c) => assert.match(c, /^#[0-9a-f]{6}$/i));
  });
}

test('setiap daerah masuk wilayah yang dikenal', () => {
  REGIONS.forEach((r) => assert.ok(areaIds.includes(r.area), r.id));
});

test('setiap daerah dan jenis wisata punya minimal satu destinasi', () => {
  regionIds.forEach((r) => assert.ok(DESTINATIONS.some((d) => d.region === r), r));
  categoryIds.forEach((c) => assert.ok(DESTINATIONS.some((d) => d.categories.includes(c)), c));
});

test('halaman memuat data ringkas dengan versi yang sama', () => {
  ['index.html', 'destinasi.html', 'kredit.html'].forEach((page) => {
    const html = fs.readFileSync(path.join(__dirname, '..', page), 'utf8');
    const refs = [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"?]+)\?v=(\d+)"/g)];
    assert.ok(refs.length > 0, `${page} tanpa nomor versi`);
    assert.strictEqual(new Set(refs.map((m) => m[2])).size, 1, `${page}: nomor versi berbeda-beda`);
    refs.forEach((m) => assert.ok(fs.existsSync(path.join(__dirname, '..', m[1])), `${page}: ${m[1]} tidak ada`));
    // Browser memakai js/ringkas.js (dibuat tools/ringkas.js), bukan js/data/*.js yang lebih besar.
    assert.ok(html.includes('src="js/ringkas.js?v='), `${page} belum memuat js/ringkas.js`);
    assert.ok(!/src="js\/data\//.test(html), `${page} masih memuat js/data/*.js`);
    // Detail yang dimuat lebih awal di <head> harus memakai versi yang sama.
    [...html.matchAll(/\.json\?v=(\d+)/g)].forEach((m) => assert.strictEqual(m[1], refs[0][2], `${page}: versi berkas JSON`));
  });
});

test('foto destinasi berasal dari Wikimedia Commons dengan lisensi bebas dan kredit lengkap', () => {
  DESTINATIONS.filter((d) => d.photo).forEach((d) => {
    assert.match(d.photo.path, /^[0-9a-f]\/[0-9a-f]{2}\/[^/]+\.(jpe?g|png|webp)$/i, `${d.id}: path foto tidak sesuai format Commons`);
    assert.match(d.photo.license, /^(CC0|Domain publik|CC BY(-SA)? \d\.\d)$/, `${d.id}: lisensi foto harus CC0, domain publik, CC BY, atau CC BY-SA`);
    // CC BY dan CC BY-SA wajib menyebut lisensi dengan tautannya.
    if (/^CC BY/.test(d.photo.license)) assert.match(d.photo.licenseUrl || '', /^https:\/\/creativecommons\.org\/licenses\/by(-sa)?\/\d\.\d\/$/, `${d.id}: tautan lisensi`);
    assert.ok(typeof d.photo.by === 'string' && d.photo.by.length > 0, `${d.id}: kredit foto kosong`);
  });
});

test('foto tempat unggulan: judul cocok, lisensi bebas, kredit lengkap, dan tidak kembar', () => {
  const foto = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/unggulan.json'), 'utf8'));
  Object.keys(foto).forEach((id) => {
    const d = DESTINATIONS.find((x) => x.id === id);
    assert.ok(d, `${id}: destinasi tidak ada`);
    const seen = new Set([d.photo.path]);
    Object.keys(foto[id]).forEach((title) => {
      const p = foto[id][title], at = `${id}, ${title}`;
      assert.ok(d.highlights.some((h) => h.title === title), `${at}: judul tidak ada di highlights`);
      assert.match(p.path, /^[0-9a-f]\/[0-9a-f]{2}\/[^/]+\.(jpe?g|tiff?)$/i, at);
      assert.ok(p.w >= 600, `${at}: foto terlalu kecil`);
      if ('note' in p) assert.ok(p.note.length > 5 && p.note.length <= 60 && !/\.$/.test(p.note), `${at}: keterangan foto`);
      if ('y' in p) assert.ok(p.y >= 0 && p.y <= 100, `${at}: posisi foto`);
      assert.match(p.license, /^(CC0|Domain publik|CC BY(-SA)? \d\.\d)$/, at);
      if (/^CC BY/.test(p.license)) assert.match(p.licenseUrl || '', /^https:\/\/creativecommons\.org\/licenses\/by(-sa)?\/\d\.\d\/$/, `${at}: tautan lisensi`);
      assert.ok(p.by && p.by.length > 0, `${at}: kredit kosong`);
      assert.ok(!seen.has(p.path), `${at}: foto kembar`);
      seen.add(p.path);
    });
  });
});

test('setiap tempat unggulan punya foto', () => {
  const foto = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/unggulan.json'), 'utf8'));
  const kosong = DESTINATIONS.flatMap((d) => d.highlights.filter((h) => !(foto[d.id] || {})[h.title]).map((h) => `${d.id}, ${h.title}`));
  assert.deepEqual(kosong, []);
});

test('setiap destinasi punya kode bandara gerbang untuk label rute', () => {
  DESTINATIONS.forEach((d) => assert.match(d.gateway, /\([A-Z]{3}\)/, d.id));
});

test('setiap destinasi punya koordinat yang sah untuk peta', () => {
  DESTINATIONS.forEach((d) => {
    assert.ok(Array.isArray(d.coords) && d.coords.length === 2, `${d.id}: coords harus [lintang, bujur]`);
    const [lat, lng] = d.coords;
    assert.ok(Number.isFinite(lat) && lat >= -90 && lat <= 90, `${d.id}: lintang ${lat}`);
    assert.ok(Number.isFinite(lng) && lng >= -180 && lng <= 180, `${d.id}: bujur ${lng}`);
    if (d.zoom !== undefined) assert.ok(Number.isInteger(d.zoom) && d.zoom >= 3 && d.zoom <= 18, `${d.id}: zoom ${d.zoom}`);
  });
});

test('koordinat Indonesia berada di wilayah Indonesia', () => {
  // Kotak kasar Nusantara: menangkap lintang/bujur yang tertukar atau salah tanda.
  const indo = REGIONS.filter((r) => r.area === 'indonesia').map((r) => r.id);
  const list = DESTINATIONS.filter((d) => indo.includes(d.region));
  assert.ok(list.length >= 28);
  list.forEach((d) => {
    const [lat, lng] = d.coords;
    assert.ok(lat > -11.5 && lat < 6.5 && lng > 94.5 && lng < 141.5, `${d.id}: ${lat}, ${lng}`);
  });
});

test('foto latar beranda di index.html sama dengan data destinasi', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const hero = JSON.parse(html.match(/window\.HERO=(\[\[.*?\]\]);/)[1]);
  assert.ok(hero.length >= 10);
  hero.forEach(([id, p]) => {
    const d = DESTINATIONS.find((x) => x.id === id);
    assert.ok(d && d.photo, id);
    assert.strictEqual(p, d.photo.path, id);
    assert.ok(d.photo.w > 1920, `${id}: foto latar harus lebih lebar dari 1920 piksel`);
  });
});

test('rupiah disusun dengan pemisah Indonesia', () => {
  const el = { setAttribute() {}, removeAttribute() {} };
  const page = { window: { matchMedia: () => ({ matches: false }) }, document: { addEventListener() {}, documentElement: el, currentScript: null }, addEventListener() {} };
  require('vm').runInNewContext(fs.readFileSync(path.join(__dirname, '../js/common.js'), 'utf8'), page);
  const App = page.App;
  [0, 999, 1000, 45500, 999999, 1000000, 14695000, 1234567890].forEach((v) => assert.strictEqual(App.rupiah(v), 'Rp' + v.toLocaleString('id-ID')));
  [1000000, 1049999, 1050000, 14100000, 9960000, 123456789].forEach((v) =>
    assert.strictEqual(App.rupiahShort(v), 'Rp' + (Math.round(v / 100000) / 10).toLocaleString('id-ID') + ' jt'));
});
