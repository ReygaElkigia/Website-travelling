/* Perkiraan kasar perjalanan darat dan laut dari kota asal ke destinasi di Indonesia: kereta, bus atau travel,
 * dan mobil pribadi, termasuk kapal penyeberangan antarpulau (Merak–Bakauheni, Ketapang–Gilimanuk, Padangbai–Lembar).
 *
 * Jarak jalan diperkirakan dari jarak garis lurus × 1,3 (rel × 1,25), lewat pelabuhan bila beda pulau. Pulau destinasi
 * ada di bidang island (js/data/indonesia.js); destinasi tanpa island (pulau kecil yang butuh kapal lain) tidak dihitung.
 * Tarif per km dan ongkos kapal di bawah adalah perkiraan 2026 dan sebaiknya diperiksa ulang sesekali. */
(function (global) {
  'use strict';

  // Kota asal: koordinat pusat kota dan pulaunya. Kota yang tidak tersambung jalan ke destinasi mana pun tidak dicantumkan.
  var ORIGIN = {
    CGK: { c: [-6.2, 106.8167], island: 'jawa' }, BDO: { c: [-6.9147, 107.6098], island: 'jawa' },
    SUB: { c: [-7.2575, 112.7521], island: 'jawa' }, YIA: { c: [-7.7956, 110.3695], island: 'jawa' },
    SRG: { c: [-6.9667, 110.4167], island: 'jawa' }, SOC: { c: [-7.5755, 110.8243], island: 'jawa' },
    DPS: { c: [-8.65, 115.2167], island: 'bali' }, LOP: { c: [-8.5833, 116.1167], island: 'lombok' },
    KNO: { c: [3.5952, 98.6722], island: 'sumatra' }, PLM: { c: [-2.9761, 104.7754], island: 'sumatra' },
    PKU: { c: [0.5071, 101.4478], island: 'sumatra' }, PDG: { c: [-0.9471, 100.4172], island: 'sumatra' },
    BTJ: { c: [5.5483, 95.3238], island: 'sumatra' },
    BPN: { c: [-1.2379, 116.8529], island: 'kalimantan' }, PNK: { c: [-0.0263, 109.3425], island: 'kalimantan' },
    BDJ: { c: [-3.3186, 114.5944], island: 'kalimantan' },
    UPG: { c: [-5.1477, 119.4327], island: 'sulawesi' }, MDC: { c: [1.4748, 124.8421], island: 'sulawesi' }
  };

  // Kapal penyeberangan: tarif ASDP per orang (pejalan kaki) dan per mobil penumpang (golongan IVA), lama berlayar.
  var FERRIES = [
    { a: 'jawa', b: 'sumatra', name: 'Merak–Bakauheni', pa: [-5.9306, 106.0037], pb: [-5.8719, 105.7539], walk: 23000, car: 480000, hours: 2.5 },
    { a: 'jawa', b: 'bali', name: 'Ketapang–Gilimanuk', pa: [-8.1436, 114.3972], pb: [-8.1622, 114.4372], walk: 9000, car: 190000, hours: 1 },
    { a: 'bali', b: 'lombok', name: 'Padangbai–Lembar', pa: [-8.5306, 115.5089], pb: [-8.7297, 116.0739], walk: 60000, car: 1140000, hours: 5 }
  ];

  var FUEL = 10000, KM_PER_L = 12;              // Pertalite per liter; mobil kecil sekitar 12 km per liter
  var TOLL = { jawa: 900, sumatra: 450 };       // rata-rata tol per km jalan di pulau itu (tidak semua ruas tol)
  var TRAIN = { low: 450, high: 1100, min: [60000, 150000] };   // per km rel: ekonomi sampai eksekutif
  var BUS = { low: 350, high: 650, min: [40000, 80000] };       // per km jalan: bus AKAP sampai travel/shuttle
  var MAX_KM = 1500, MIN_KM = 25;
  var MODES = { kereta: 'Kereta api', bus: 'Bus atau travel', mobil: 'Mobil pribadi' };

  function km(a, b) {
    var r = Math.PI / 180;
    var h = Math.pow(Math.sin((b[0] - a[0]) * r / 2), 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.pow(Math.sin((b[1] - a[1]) * r / 2), 2);
    return 12742 * Math.asin(Math.sqrt(h));
  }
  function round5k(v) { return Math.round(v / 5000) * 5000; }

  // Urutan pulau dari asal ke tujuan lewat kapal penyeberangan (pencarian melebar), atau null.
  function islandPath(from, to) {
    if (from === to) return [from];
    var seen = {}, queue = [[from]];
    seen[from] = true;
    while (queue.length) {
      var path = queue.shift(), last = path[path.length - 1];
      for (var i = 0; i < FERRIES.length; i++) {
        var f = FERRIES[i], next = f.a === last ? f.b : f.b === last ? f.a : null;
        if (!next || seen[next]) continue;
        if (next === to) return path.concat(next);
        seen[next] = true;
        queue.push(path.concat(next));
      }
    }
    return null;
  }
  function ferryBetween(a, b) {
    for (var i = 0; i < FERRIES.length; i++) {
      var f = FERRIES[i];
      if (f.a === a && f.b === b) return { f: f, out: f.pa, in: f.pb };
      if (f.b === a && f.a === b) return { f: f, out: f.pb, in: f.pa };
    }
    return null;
  }

  /* Pilihan kendaraan dari kode kota asal ke destinasi d. Hasil null bila tidak bisa lewat darat, terlalu dekat,
   * atau terlalu jauh; selain itu { km, ferries, modes } dengan harga sekali jalan:
   * kereta dan bus per orang (low, high), mobil per mobil (car). hours = perkiraan lama sekali jalan. */
  function options(from, d) {
    var o = ORIGIN[from];
    if (!o || !d || !d.island || !d.coords) return null;
    var path = islandPath(o.island, d.island);
    if (!path) return null;
    var legs = [], ferries = [], at = o.c;
    for (var i = 0; i + 1 < path.length; i++) {
      var x = ferryBetween(path[i], path[i + 1]);
      legs.push({ island: path[i], km: km(at, x.out) * 1.3 });
      ferries.push(x.f);
      at = x.in;
    }
    legs.push({ island: d.island, km: km(at, d.coords) * 1.3 });
    var road = legs.reduce(function (s, l) { return s + l.km; }, 0);
    if (road < MIN_KM || road > MAX_KM) return null;
    var sea = ferries.reduce(function (s, f) { return s + f.hours; }, 0);
    var walk = ferries.reduce(function (s, f) { return s + f.walk; }, 0);
    var carFerry = ferries.reduce(function (s, f) { return s + f.car; }, 0);
    var toll = legs.reduce(function (s, l) { return s + l.km * (TOLL[l.island] || 0); }, 0);
    var modes = [];
    // Kereta hanya di Jawa, tanpa kapal, dan bila jaraknya cukup jauh untuk naik kereta.
    if (o.island === 'jawa' && d.island === 'jawa') {
      var rail = km(o.c, d.coords) * 1.25;
      if (rail >= 80) {
        modes.push({ id: 'kereta', name: MODES.kereta, low: round5k(Math.max(TRAIN.min[0], rail * TRAIN.low)),
          high: round5k(Math.max(TRAIN.min[1], rail * TRAIN.high)), hours: rail / 80 + 0.5 });
      }
    }
    modes.push({ id: 'bus', name: MODES.bus, low: round5k(Math.max(BUS.min[0], road * BUS.low) + walk),
      high: round5k(Math.max(BUS.min[1], road * BUS.high) + walk), hours: road / 50 + sea });
    modes.push({ id: 'mobil', name: MODES.mobil, car: round5k(road / KM_PER_L * FUEL + toll + carFerry), hours: road / 55 + sea,
      fuel: round5k(road / KM_PER_L * FUEL), toll: round5k(toll), ferry: carFerry });
    return { km: Math.round(road), ferries: ferries.map(function (f) { return f.name; }), modes: modes };
  }

  // Biaya pulang pergi per orang untuk satu pilihan: tengah kisaran, atau ongkos mobil dibagi jumlah orang.
  function perPerson(m, people) {
    var one = m.car != null ? m.car / Math.max(1, people || 1) : (m.low + m.high) / 2;
    return round5k(one * 2);
  }

  /* Kendaraan darat yang dipakai untuk perkiraan bila lebih praktis dari pesawat: kereta, atau bus bila tidak ada
   * kereta, asalkan sekali jalan paling lama 8 jam. Mobil tidak dipilih otomatis karena biayanya bergantung pada
   * jumlah orang. Hasil: pilihan dari options() atau null. */
  function preferred(opt) {
    if (!opt) return null;
    var pick = null;
    opt.modes.forEach(function (m) { if (!pick && m.id !== 'mobil' && m.hours <= 8) pick = m; });
    return pick;
  }
  // Pilihan darat termurah tanpa batas waktu (dipakai bila tidak ada harga tiket pesawat).
  function cheapest(opt) {
    if (!opt) return null;
    return opt.modes.filter(function (m) { return m.id !== 'mobil'; }).sort(function (a, b) { return perPerson(a) - perPerson(b); })[0] || null;
  }

  function hoursLabel(h) {
    if (h < 1) return 'kurang dari 1 jam';
    var lo = Math.max(1, Math.floor(h)), hi = Math.ceil(h * 1.2);
    return lo >= hi ? 'sekitar ' + lo + ' jam' : lo + '–' + hi + ' jam';
  }

  // Situs untuk cek jadwal dan harga per jenis kendaraan.
  function links(m, from, d) {
    if (m.id === 'kereta') return [{ label: 'KAI Access', url: 'https://booking.kai.id/' }, { label: 'Traveloka', url: 'https://www.traveloka.com/id-id/kereta-api' }];
    if (m.id === 'bus') return [{ label: 'Traveloka', url: 'https://www.traveloka.com/id-id/bus-travel' }, { label: 'redBus', url: 'https://www.redbus.id/' }];
    var o = ORIGIN[from];
    return [{ label: 'Rute di Google Maps', url: 'https://www.google.com/maps/dir/?api=1&origin=' + o.c.join(',') + '&destination=' + d.coords.join(',') + '&travelmode=driving' }];
  }

  var api = { options: options, perPerson: perPerson, preferred: preferred, cheapest: cheapest, hoursLabel: hoursLabel, links: links,
    MODES: MODES, FERRIES: FERRIES, ORIGIN: ORIGIN, FUEL: FUEL, KM_PER_L: KM_PER_L };
  global.Darat = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
