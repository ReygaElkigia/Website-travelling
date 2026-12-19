const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const TRAVEL = require('../js/data.js');
const dataDir = path.join(__dirname, '..', 'js', 'data');
fs.readdirSync(dataDir).filter((f) => f.endsWith('.js')).forEach((f) => require(path.join(dataDir, f)));
const { Scene } = require('../js/scene.js');

test('setiap destinasi bisa digambar tanpa error', () => {
  for (const d of TRAVEL.DESTINATIONS) {
    let svg;
    assert.doesNotThrow(() => { svg = Scene.render(d, d.name); }, `ilustrasi ${d.id} gagal digambar`);
    assert.match(svg, /^<svg[\s\S]*<\/svg>$/, `ilustrasi ${d.id} bukan SVG utuh`);
    assert.ok(!/NaN|undefined/.test(svg), `ilustrasi ${d.id} berisi NaN atau undefined`);
  }
});
