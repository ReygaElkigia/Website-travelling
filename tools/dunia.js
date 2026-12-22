/* Membuat data/dunia.json (daratan dan batas negara untuk bola dunia di beranda) dari Natural Earth 1:50 juta,
 * domain publik, dalam bentuk TopoJSON dari paket world-atlas:
 *   curl -o countries-50m.json https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json
 *   node tools/dunia.js countries-50m.json
 * Garisnya disederhanakan (Douglas–Peucker), lebih halus di sekitar Indonesia, dan pulau yang sangat kecil dibuang.
 * Hasil: { q, arcs: [[x, y, dx, dy, …]], rings: [[nomor arc, …]], borders: [nomor arc, …] } dalam derajat × q;
 * nomor arc negatif (~i) berarti dibaca terbalik. */
'use strict';
const fs = require('fs'), path = require('path');
const src = process.argv[2];
if (!src) { console.error('Pakai: node tools/dunia.js countries-50m.json'); process.exit(1); }
const topo = JSON.parse(fs.readFileSync(src, 'utf8'));
const Q = 40, { scale, translate } = topo.transform;

const arcs = topo.arcs.map((a) => {
  let x = 0, y = 0;
  return a.map((p) => { x += p[0]; y += p[1]; return [x * scale[0] + translate[0], y * scale[1] + translate[1]]; });
});
const near = (p) => p[0] > 92 && p[0] < 145 && p[1] > -13 && p[1] < 22;   // Asia Tenggara
function simplify(pts) {
  const tol = near(pts[0]) ? 0.03 : 0.09;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = Math.hypot(dx, dy);
    let best = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i][0] - ax, py = pts[i][1] - ay;
      const d = len ? Math.abs(px * dy - py * dx) / len : Math.hypot(px, py);
      if (d > best) { best = d; at = i; }
    }
    if (best > tol) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const ringPts = (r) => [].concat(...r.map((i) => (i < 0 ? arcs[~i].slice().reverse() : arcs[i])));
const area = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2);
const polygons = (g) => (g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : g.type === 'GeometryCollection' ? [].concat(...g.geometries.map(polygons)) : []);

const rings = [].concat(...polygons(topo.objects.land)).filter((r) => { const p = ringPts(r); return area(p) > (near(p[0]) ? 0.004 : 0.04); });
// Batas negara: arc yang dipakai dua negara.
const uses = {};
topo.objects.countries.geometries.forEach((g) => [].concat(...polygons(g)).forEach((r) => r.forEach((i) => { const k = i < 0 ? ~i : i; uses[k] = (uses[k] || 0) + 1; })));
const borders = Object.keys(uses).filter((k) => uses[k] > 1).map(Number);

const map = {}, out = [];
function use(i) {
  const k = i < 0 ? ~i : i;
  if (!(k in map)) {
    let px = 0, py = 0; const flat = [];
    simplify(arcs[k]).forEach((p, n, all) => {
      const x = Math.round(p[0] * Q), y = Math.round(p[1] * Q);
      if (n && n < all.length - 1 && x === px && y === py) return;
      flat.push(x - px, y - py); px = x; py = y;
    });
    map[k] = out.push(flat) - 1;
  }
  return i < 0 ? ~map[k] : map[k];
}
const data = { q: Q, rings: rings.map((r) => r.map(use)), borders: borders.map(use), arcs: out };
const json = JSON.stringify(data);
fs.writeFileSync(path.join(__dirname, '../data/dunia.json'), json);
console.log(`data/dunia.json ${(json.length / 1024).toFixed(0)} KB (gzip ${(require('zlib').gzipSync(json).length / 1024).toFixed(0)} KB), ${rings.length} daratan, ${borders.length} batas negara, ${out.reduce((s, a) => s + a.length / 2, 0)} titik`);
