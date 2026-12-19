/* Pemeriksaan fungsi bantu peta. Jalankan: node --test tests/ */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
global.window = {};
require('../js/peta.js');
const P = global.window.Peta;

test('jarak haversine masuk akal', () => {
  // Monas ke Bundaran HI sekitar 2,2 km.
  const m = P.distance([-6.1754, 106.8272], [-6.1950, 106.8230]);
  assert.ok(m > 2000 && m < 2400, String(m));
  assert.strictEqual(P.distance([1, 2], [1, 2]), 0);
});

test('label jarak memakai meter lalu kilometer dengan koma', () => {
  assert.strictEqual(P.distanceLabel(43), '40 m');
  assert.strictEqual(P.distanceLabel(1540), '1,5 km');
  assert.strictEqual(P.distanceLabel(23400), '23 km');
});

test('tag OpenStreetMap dipetakan ke jenis fasilitas', () => {
  assert.strictEqual(P.typeOf({ amenity: 'toilets' }), 'toilet');
  assert.strictEqual(P.typeOf({ amenity: 'drinking_water' }), 'air');
  assert.strictEqual(P.typeOf({ amenity: 'place_of_worship', religion: 'muslim' }), 'ibadah');
  assert.strictEqual(P.typeOf({ amenity: 'bureau_de_change' }), 'uang');
  assert.strictEqual(P.typeOf({ amenity: 'clinic' }), 'kesehatan');
  assert.strictEqual(P.typeOf({ tourism: 'information' }), 'info');
  assert.strictEqual(P.typeOf({ shop: 'bakery' }), null);
  P.TYPES.forEach((t) => assert.match(t.color, /^#[0-9a-f]{6}$/i));
});

test('kueri Overpass memakai kotak area dan batas per jenis', () => {
  const q = P.buildQuery({ getSouth: () => -6.2, getWest: () => 106.8, getNorth: () => -6.1, getEast: () => 106.9 });
  assert.match(q, /^\[out:json\]\[timeout:\d+\]\[bbox:-6\.20000,106\.80000,-6\.10000,106\.90000\];/);
  assert.strictEqual((q.match(/out center \d+;/g) || []).length, P.TYPES.length);
  assert.ok(q.includes('"toilets"') && q.includes('drinking_water') && q.includes('"muslim"'));
});
