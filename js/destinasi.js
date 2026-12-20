/* Halaman detail destinasi, termasuk kalkulator perkiraan biaya. */
(function () {
  'use strict';

  var T = window.TRAVEL, App = window.App, esc = App.esc;

  function notFound(main) {
    document.title = 'Destinasi tidak ditemukan — Singgah';
    main.innerHTML =
      '<div class="empty empty-page">' +
        '<h1>Destinasi tidak ditemukan</h1>' +
        '<p>Alamatnya mungkin salah ketik, atau destinasi ini sudah tidak ada.</p>' +
        '<a class="btn" href="index.html">Lihat semua destinasi</a>' +
      '</div>';
  }

  function saveLabel(isSaved) {
    return App.SAVE_ICON + '<span>' + (isSaved ? 'Tersimpan' : 'Simpan') + '</span>';
  }

  function stepper(id, label, value, min, max, unit) {
    return '<div class="field">' +
      '<label for="' + id + '">' + label + '</label>' +
      '<div class="stepper">' +
        '<button type="button" class="step" data-for="' + id + '" data-step="-1" aria-label="Kurangi ' + label.toLowerCase() + '">−</button>' +
        '<input id="' + id + '" type="number" inputmode="numeric" min="' + min + '" max="' + max + '" value="' + value + '">' +
        '<span class="unit" aria-hidden="true">' + unit + '</span>' +
        '<button type="button" class="step" data-for="' + id + '" data-step="1" aria-label="Tambah ' + label.toLowerCase() + '">+</button>' +
      '</div>' +
    '</div>';
  }

  /* Perencana biaya: lama liburan, jumlah orang, dan gaya menghasilkan rincian lengkap,
   * termasuk tiket pesawat termurah bulan itu bila datanya ada. */
  function calculator(d, t) {
    var styles = T.STYLES.map(function (s) {
      return '<label class="seg-option"><input type="radio" name="style" value="' + s.id + '"' + (s.id === t.style ? ' checked' : '') + '>' +
        '<span>' + s.name + '</span></label>';
    }).join('');
    var tripFields = '<div class="calc-trip">' +
      '<div class="field"><label for="calc-from">Berangkat dari</label><select id="calc-from" class="input">' + Pesan.originOptions(t.from) + '</select></div>' +
      '<div class="field"><label for="calc-depart">Tanggal berangkat</label><input id="calc-depart" class="input" type="date" value="' + t.depart + '" min="' + t.today + '"></div>' +
    '</div>';
    return '<section class="calc" id="calc" aria-labelledby="calc-title"><div class="calc-form">' +
      '<h2 id="calc-title">Rencanakan biaya</h2>' +
      stepper('calc-days', 'Lama liburan', t.days, 1, 21, 'hari') +
      stepper('calc-people', 'Jumlah orang', t.people, 1, 20, 'orang') +
      '<fieldset class="field"><legend>Gaya liburan</legend><div class="seg">' + styles + '</div>' +
      '<p class="style-note" id="style-note"></p></fieldset>' +
      tripFields +
      '</div>' +
      '<div class="ticket" aria-live="polite">' +
        '<p class="ticket-head"><span id="calc-total-label">Total sekitar</span>' + App.route(d) + '</p>' +
        '<p class="calc-total" id="calc-total"></p>' +
        '<p class="calc-breakdown" id="calc-breakdown"></p>' +
        '<dl class="calc-lines" id="calc-lines"></dl>' +
        '<p class="calc-note" id="calc-note"></p>' +
      '</div>' +
    '</section>';
  }

  function bindCalculator(d, trip) {
    var days = document.getElementById('calc-days');
    var people = document.getElementById('calc-people');
    var from = document.getElementById('calc-from');
    var depart = document.getElementById('calc-depart');
    var code = App.airport(d);
    var seq = 0;

    function clamp(input) {
      var min = +input.min, max = +input.max, v = parseInt(input.value, 10);
      if (isNaN(v)) return min;
      return Math.min(max, Math.max(min, v));
    }
    function line(label, detail, value, cls) {
      return '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + label + (detail ? '<span>' + detail + '</span>' : '') + '</dt><dd>' + value + '</dd></div>';
    }

    function draw(t, q) {
      var style = App.byId(T.STYLES, t.style);
      var fare = q && q.kind === 'ok' ? q.fare : null;
      var b = Pesan.breakdown(d.cost[t.style], style.split, t.days, t.people, fare ? fare.price : null);
      document.getElementById('style-note').textContent = style.note;
      var label = document.getElementById('calc-total-label');
      var total = document.getElementById('calc-total');
      var sub = document.getElementById('calc-breakdown');
      var lines = document.getElementById('calc-lines');
      var note = document.getElementById('calc-note');
      var who = t.people + ' orang, ' + t.days + ' hari' + (t.days > 1 ? ' ' + b.nights + ' malam' : '');

      // Baris tiket pesawat menurut keadaan datanya.
      var flight, needsFlight = true;
      if (!q) flight = line('Tiket pesawat pulang pergi', 'Memuat harga…', '…', 'is-loading');
      else if (q.kind === 'same' || q.kind === 'nocode') { needsFlight = false; flight = ''; }
      else if (fare) flight = line('Tiket pesawat pulang pergi',
        'Termurah ' + Pesan.monthLabel(fare.month) + ' · ' + App.esc(Pesan.airlineName(q.data, fare.airline)) + ' · ' + Pesan.transfersLabel(fare.transfers) +
        (t.people > 1 ? ' · ' + App.rupiah(fare.price) + ' per orang' : ''), App.rupiah(b.flight));
      else {
        var why = q.kind === 'missing'
          ? 'Belum ada harga untuk ' + Pesan.monthLabel(t.depart.slice(0, 7), true) + '. <button type="button" class="link-btn calc-month" data-dep="' + q.list.filter(function (f) { return f.cheapest; })[0].depart + '">Pakai bulan termurah</button>'
          : q.kind === 'no-origin' ? 'Harga tersedia dari ' + Pesan.priceOriginNames() + '.'
          : q.kind === 'empty' ? 'Belum ada data harga untuk rute ini.'
          : 'Harga gagal dimuat.';
        flight = line('Tiket pesawat pulang pergi', why + ' <a href="#pesan">Cek harga tiket</a>', '—', 'is-missing');
      }

      var flightOk = !needsFlight || !!fare;
      label.textContent = flightOk || !q ? 'Total sekitar' : 'Total sekitar, belum termasuk tiket pesawat';
      total.textContent = App.rupiah(b.total);
      sub.textContent = 'Untuk ' + who + (t.people > 1 ? ' · ' + App.rupiah(Math.round(b.total / t.people / 1000) * 1000) + ' per orang' : '');
      lines.innerHTML = flight +
        line('Akomodasi', b.nights + ' malam, gaya ' + style.name.toLowerCase(), App.rupiah(b.stay)) +
        line('Makan', t.days + ' hari', App.rupiah(b.food)) +
        line('Transport lokal', 'Selama di ' + App.esc(d.name.split(/ & |, /)[0]), App.rupiah(b.transport)) +
        line('Tiket masuk & aktivitas', t.days + ' hari', App.rupiah(b.activity));
      note.innerHTML = 'Akomodasi, makan, transport, dan aktivitas adalah perkiraan kasar dari biaya harian gaya ' + style.name.toLowerCase() +
        (needsFlight ? '. Tiket pesawat memakai harga termurah bulan itu, kelas ekonomi, dari data pencarian Aviasales.' : '.') +
        ' Semua angka bisa berubah. <a href="#pesan">Cek tiket dan penginapan</a>';
    }

    function compute(t) {
      var mine = ++seq;
      draw(t, null);
      Pesan.quote(code, t).then(function (q) { if (mine === seq) draw(t, q); });
    }

    document.querySelector('.calc').addEventListener('click', function (e) {
      var b = e.target.closest('.step');
      if (b) {
        var input = document.getElementById(b.getAttribute('data-for'));
        input.value = Math.min(+input.max, Math.max(+input.min, clamp(input) + (+b.getAttribute('data-step'))));
        trip.set(input === days ? { days: input.value } : { people: input.value });
        return;
      }
      var m = e.target.closest('.calc-month');
      if (m) trip.set({ depart: m.getAttribute('data-dep') });
    });
    [days, people].forEach(function (input) {
      input.addEventListener('input', function () {
        if (input.value === '') return;
        trip.set(input === days ? { days: clamp(input) } : { people: clamp(input) });
      });
      input.addEventListener('blur', function () { input.value = clamp(input); });
    });
    document.querySelectorAll('input[name="style"]').forEach(function (r) {
      r.addEventListener('change', function () { trip.set({ style: r.value }); });
    });
    from.addEventListener('change', function () { trip.set({ from: from.value }); });
    depart.addEventListener('change', function () { trip.set({ depart: depart.value }); });

    // Isian ikut berubah bila rencana diubah dari bagian lain, misalnya tombol bulan termurah.
    trip.on(function (t) {
      if (document.activeElement !== days) days.value = t.days;
      if (document.activeElement !== people) people.value = t.people;
      from.value = t.from;
      depart.value = t.depart;
      document.querySelectorAll('input[name="style"]').forEach(function (r) { r.checked = r.value === t.style; });
      compute(t);
    });
    compute(trip.get());
  }

  function related(d) {
    var area = T.areaOf(d);
    function shares(x) { return x.categories.some(function (c) { return d.categories.indexOf(c) !== -1; }); }
    var others = T.DESTINATIONS.filter(function (x) { return x.id !== d.id; });
    var sameRegion = others.filter(function (x) { return x.region === d.region; });
    var sameArea = others.filter(function (x) { return x.region !== d.region && T.areaOf(x) === area && shares(x); });
    var elsewhere = others.filter(function (x) { return T.areaOf(x) !== area && shares(x); });
    return sameRegion.concat(sameArea, elsewhere).slice(0, 3);
  }

  function prep(d) {
    if (!d.visa) return '';
    return '<section><h2>Sebelum berangkat</h2><dl class="prep">' +
      '<div><dt>Visa (paspor Indonesia)</dt><dd>' + esc(d.visa) + '</dd></div>' +
      '<div><dt>Mata uang</dt><dd>' + esc(d.currency) + '</dd></div>' +
      '<div><dt>Penerbangan dari Jakarta</dt><dd>' + esc(d.flight) + '</dd></div>' +
      '</dl><p class="prep-note">Aturan visa dan masuk negara bisa berubah sewaktu-waktu. Pastikan lagi di situs kedutaan atau imigrasi negara tujuan sebelum memesan tiket.</p></section>';
  }

  function render(main, d) {
    var region = App.byId(T.REGIONS, d.region);
    var cats = d.categories.map(function (c) { return '<li>' + esc(App.byId(T.CATEGORIES, c).name) + '</li>'; }).join('');
    var isSaved = App.saved.has(d.id);
    document.title = d.name + ' — Singgah';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', d.tagline);

    var more = related(d).map(function (x) {
      return '<li class="mini"><a href="destinasi.html?id=' + x.id + '">' +
        '<span class="mini-media photo">' + App.photo(x, { alt: '', widths: [500, 960], sizes: '(min-width: 720px) 380px, 100vw' }) + '</span>' +
        '<span class="mini-text"><span class="mini-name">' + esc(x.name) + '</span>' +
        '<span class="mini-place">' + esc(x.place) + '</span></span></a></li>';
    }).join('');

    var trip = Pesan.createTrip(d, App, T.STYLES);
    var credit = d.photo ? '<p class="photo-credit">Foto: <a href="' + App.photoPage(d) + '">' + esc(d.photo.by || 'Wikimedia Commons') + '</a> · ' + esc(d.photo.license) + '</p>' : '';
    main.innerHTML =
      '<nav class="crumbs" aria-label="Navigasi"><a href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Semua destinasi</a></nav>' +
      '<header class="dest-hero">' +
        '<div class="photo">' + App.photo(d, { alt: 'Foto ' + d.name, widths: [960, 1280, 1920], sizes: '(min-width: 1240px) 1180px, 100vw', eager: true }) + '</div>' +
        App.route(d, 'tag') +
        '<div class="dest-hero-text">' +
          '<p class="dest-place">' + esc(d.place) + (d.place.indexOf(region.name) === -1 ? ' · ' + esc(region.name) : '') + '</p>' +
          '<h1>' + esc(d.name) + '</h1>' +
          '<p class="lede">' + esc(d.tagline) + '</p>' +
        '</div>' +
        credit +
      '</header>' +
      '<div class="dest-actions">' +
        '<ul class="tags" aria-label="Jenis wisata">' + cats + '</ul>' +
        '<button type="button" class="btn btn-save" id="save" aria-pressed="' + isSaved + '">' + saveLabel(isSaved) + '</button>' +
      '</div>' +
      '<dl class="facts">' +
        '<div><dt>Waktu terbaik</dt><dd>' + esc(d.bestTime) + '<span>' + esc(d.bestTimeNote) + '</span></dd></div>' +
        '<div><dt>Durasi ideal</dt><dd>' + App.daysLabel(d.days) + '</dd></div>' +
        '<div><dt>Biaya per hari</dt><dd>mulai ' + App.rupiahShort(d.cost.hemat) + '<span>per orang, gaya hemat</span></dd></div>' +
        '<div><dt>Gerbang masuk</dt><dd class="dd-small">' + esc(d.gateway) + '</dd></div>' +
      '</dl>' +
      '<div class="dest-layout">' +
        '<div class="dest-main">' +
          '<section><h2>Tentang ' + esc(d.name) + '</h2><p class="summary">' + esc(d.summary) + '</p></section>' +
          '<section><h2>Yang jangan dilewatkan</h2><ul class="highlights">' +
            d.highlights.map(function (h) { return '<li><h3>' + esc(h.title) + '</h3><p>' + esc(h.text) + '</p></li>'; }).join('') +
          '</ul></section>' +
          '<section><h2>Rencana ' + d.itinerary.length + ' hari</h2><ol class="itinerary">' +
            d.itinerary.map(function (t, i) { return '<li><span class="day">Hari ' + (i + 1) + '</span><p>' + esc(t) + '</p></li>'; }).join('') +
          '</ol></section>' +
          '<section><h2>Cara ke sana</h2><p>' + esc(d.access) + '</p></section>' +
          Pesan.section() +
          (window.Peta && d.coords ? Peta.section() : '') +
          prep(d) +
          '<section><h2>Tips</h2><ul class="tips">' +
            d.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
          '</ul></section>' +
        '</div>' +
        '<aside class="dest-aside">' + calculator(d, trip.get()) + '</aside>' +
      '</div>' +
      (more ? '<section class="more"><h2>Destinasi lain yang mirip</h2><ul class="mini-list">' + more + '</ul></section>' : '');

    Pesan.mount(d, trip, App);
    if (window.Peta && d.coords) Peta.mount(d);

    var save = document.getElementById('save');
    save.addEventListener('click', function () {
      var now = App.saved.toggle(d.id);
      save.setAttribute('aria-pressed', String(now));
      save.innerHTML = saveLabel(now);
    });
    document.addEventListener('saved-change', function (e) {
      if (e.detail.id) return;
      var now = App.saved.has(d.id);
      save.setAttribute('aria-pressed', String(now));
      save.innerHTML = saveLabel(now);
    });

    bindCalculator(d, trip);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main');
    var id = new URLSearchParams(location.search).get('id');
    var d = id && App.byId(T.DESTINATIONS, id);
    if (d) render(main, d); else notFound(main);
  });
})();
