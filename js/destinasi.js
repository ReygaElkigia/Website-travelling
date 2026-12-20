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
        '<p class="ticket-head"><span id="calc-total-label">Total sekitar</span><span id="calc-route">' + App.route(d, '', t.from) + '</span></p>' +
        '<p class="calc-total" id="calc-total"></p>' +
        '<p class="calc-breakdown" id="calc-breakdown"></p>' +
        '<ul class="calc-lines" id="calc-lines"></ul>' +
        '<p class="calc-note" id="calc-note"></p>' +
      '</div>' +
    '</section>';
  }

  function bindCalculator(d, trip) {
    var days = document.getElementById('calc-days');
    var people = document.getElementById('calc-people');
    var from = document.getElementById('calc-from');
    var depart = document.getElementById('calc-depart');
    var seq = 0;

    function clamp(input) {
      var min = +input.min, max = +input.max, v = parseInt(input.value, 10);
      if (isNaN(v)) return min;
      return Math.min(max, Math.max(min, v));
    }
    // Pos yang sedang dibuka tetap terbuka saat angka dihitung ulang.
    var open = {};
    function line(key, label, detail, value, more, cls) {
      var head = '<span class="calc-lbl"><span class="calc-name">' + label + '</span>' + (detail ? '<span class="calc-sub">' + detail + '</span>' : '') + '</span><span class="calc-val">' + value + '</span>';
      if (!more) return '<li class="' + (cls || '') + '"><div class="calc-row">' + head + '</div></li>';
      return '<li class="' + (cls || '') + '"><details data-key="' + key + '"' + (open[key] ? ' open' : '') + '><summary>' + head + '</summary>' +
        '<div class="calc-more">' + more + '</div></details></li>';
    }
    function ul(items) { return '<ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    var costTips = d.tips.filter(function (x) { return /Rp|biaya|tiket|tarif|bayar/i.test(x); }).slice(0, 2);
    var place = App.esc(d.name.split(/ & |, /)[0]);

    function draw(t, q) {
      var style = App.byId(T.STYLES, t.style), it = style.items, sp = style.split, perDay = d.cost[t.style];
      var fare = q && q.kind === 'ok' ? q.fare : null;
      var b = Pesan.breakdown(perDay, sp, t.days, t.people, fare ? fare.price : null);
      var r = function (v) { return App.rupiah(Math.round(v / 1000) * 1000); };
      document.getElementById('style-note').textContent = style.note;
      var label = document.getElementById('calc-total-label');
      var total = document.getElementById('calc-total');
      var sub = document.getElementById('calc-breakdown');
      var lines = document.getElementById('calc-lines');
      var note = document.getElementById('calc-note');
      var who = t.people + ' orang, ' + t.days + ' hari' + (t.days > 1 ? ' ' + b.nights + ' malam' : '');
      var times = function (unit, n) { return n + ' ' + unit + (t.people > 1 ? ' × ' + t.people + ' orang' : ''); };

      // Baris tiket pesawat menurut keadaan datanya.
      var flight, needsFlight = true, title = 'Tiket pesawat pulang pergi';
      if (!q) flight = line('flight', title, 'Memuat harga…', '…', null, 'is-loading');
      else if (q.kind === 'same' || q.kind === 'nocode') { needsFlight = false; flight = ''; }
      else if (fare) {
        var fd = Pesan.nights(fare.depart, fare.ret) + 1;
        flight = line('flight', title,
          (q.alt ? 'Ke ' + q.alt.code + ' · ' : '') + 'Termurah ' + Pesan.monthLabel(fare.month) + ' · ' + App.esc(Pesan.fareSummary(fare, q.data)),
          App.rupiah(b.flight),
          '<p>Harga termurah yang tercatat untuk berangkat di ' + Pesan.monthLabel(fare.month, true) + ': ' + Pesan.rangeLabel(fare.depart, fare.ret) +
            ' (' + fd + ' hari), ' + App.rupiah(fare.price) + ' per orang pulang pergi' + (t.people > 1 ? ' × ' + t.people + ' orang' : '') + ', kelas ekonomi.</p>' +
          (q.alt ? '<p class="calc-tip">' + App.esc(Pesan.altNote(q)) + '</p>' : '') +
          ul(Pesan.fareNotes(fare, q.data).map(App.esc).concat(['Tanggal lain bisa berbeda harga. Bagasi dan kursi mengikuti aturan tarif maskapai.'])) +
          '<p><a href="#pesan">Lihat harga per bulan dan pesan</a></p>');
      } else {
        var why = q.kind === 'missing'
          ? 'Belum ada harga untuk ' + Pesan.monthLabel(t.depart.slice(0, 7), true) + '. <button type="button" class="link-btn calc-month" data-dep="' + q.list.filter(function (f) { return f.cheapest; })[0].depart + '">Pakai bulan termurah</button>'
          : q.kind === 'no-origin' ? 'Harga tersedia dari ' + Pesan.priceOriginNames() + '.'
          : q.kind === 'empty' ? 'Belum ada data harga untuk rute ini.'
          : 'Harga gagal dimuat.';
        flight = line('flight', title, why + ' <a href="#pesan">Cek harga tiket</a>', '—', null, 'is-missing');
      }

      var flightOk = !needsFlight || !!fare;
      label.textContent = flightOk || !q ? 'Total sekitar' : 'Total sekitar, belum termasuk tiket pesawat';
      total.textContent = App.rupiah(b.total);
      sub.textContent = 'Untuk ' + who + (t.people > 1 ? ' · ' + App.rupiah(Math.round(b.total / t.people / 1000) * 1000) + ' per orang' : '');
      document.getElementById('calc-route').innerHTML = App.route(d, '', t.from);
      var barTotal = document.getElementById('cost-bar-total');
      if (barTotal) {
        barTotal.textContent = App.rupiah(b.total);
        document.getElementById('cost-bar-sub').textContent = who + (flightOk || !q ? '' : ', belum termasuk tiket');
      }

      var meal = Pesan.mealSplit(perDay * sp.food);
      lines.innerHTML = flight +
        line('stay', 'Akomodasi', b.nights + ' malam, gaya ' + style.name.toLowerCase(), App.rupiah(b.stay),
          '<p>' + it.stay + '</p>' +
          ul(['Sekitar ' + r(perDay * sp.stay) + ' per orang per malam',
            'Kamar berdua sekitar ' + r(perDay * sp.stay * 2) + ' per malam',
            'Dihitung ' + times('malam', b.nights)])) +
        line('food', 'Makan', t.days + ' hari', App.rupiah(b.food),
          '<p>' + it.food + '</p>' +
          ul(['Sarapan sekitar ' + App.rupiah(meal.breakfast), 'Makan siang sekitar ' + App.rupiah(meal.lunch), 'Makan malam sekitar ' + App.rupiah(meal.dinner)]) +
          '<p>Sekitar ' + r(perDay * sp.food) + ' per orang per hari, dihitung ' + times('hari', t.days) + '.</p>') +
        line('transport', 'Transport lokal', 'Selama di ' + place, App.rupiah(b.transport),
          '<p>' + it.transport + '</p>' +
          ul(['Sekitar ' + r(perDay * sp.transport) + ' per orang per hari',
            'Juga untuk perjalanan dari bandara ke penginapan, rutenya ada di bagian Cara ke sana',
            'Dihitung ' + times('hari', t.days)])) +
        line('activity', 'Tiket masuk & aktivitas', t.days + ' hari', App.rupiah(b.activity),
          '<p>' + it.activity + ' Untuk tempat dan kegiatan seperti:</p>' +
          ul(d.highlights.map(function (h) { return App.esc(h.title); })) +
          (costTips.length ? '<p class="calc-tip">Catatan biaya: ' + costTips.map(App.esc).join(' ') + '</p>' : '') +
          '<p>Sekitar ' + r(perDay * sp.activity) + ' per orang per hari, dihitung ' + times('hari', t.days) + '.</p>');
      note.innerHTML = 'Ketuk tiap pos untuk melihat isinya. Akomodasi, makan, transport, dan aktivitas adalah perkiraan kasar dari biaya harian gaya ' + style.name.toLowerCase() +
        (needsFlight ? '. Tiket pesawat memakai harga termurah bulan itu, kelas ekonomi, dari data pencarian Aviasales.' : '.') +
        ' Semua angka bisa berubah. <a href="#pesan">Cek tiket dan penginapan</a>';
    }

    document.getElementById('calc-lines').addEventListener('toggle', function (e) {
      if (e.target.dataset && e.target.dataset.key) open[e.target.dataset.key] = e.target.open;
    }, true);

    function compute(t) {
      var mine = ++seq;
      draw(t, null);
      Pesan.quote(d, t).then(function (q) { if (mine === seq) draw(t, q); });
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

  /* Rencana harian yang mengikuti lama liburan pilihan. */
  function bindItinerary(d, trip) {
    var title = document.getElementById('rencana-title');
    var list = document.getElementById('itinerary');
    var more = document.getElementById('itinerary-more');
    var lastDays = null;
    function draw(t) {
      if (t.days === lastDays) return;
      lastDays = t.days;
      var r = Pesan.planItinerary(d.itinerary, d.highlights, t.days);
      title.textContent = 'Rencana ' + t.days + ' hari';
      list.innerHTML = r.plan.map(function (p, i) {
        return '<li' + (p.extra ? ' class="is-extra"' : '') + '><span class="day">Hari ' + (i + 1) + '</span><p>' + esc(p.text) +
          (p.extra ? ' <span class="itin-tag">Tambahan</span>' : '') + '</p></li>';
      }).join('');
      if (r.skipped.length) {
        more.innerHTML = '<p class="itin-note">Belum muat dalam ' + t.days + ' hari. Tambah lama liburan untuk memasukkan:</p>' +
          '<ul class="itin-skip">' + r.skipped.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      } else if (r.plan.some(function (p) { return p.extra; })) {
        more.innerHTML = '<p class="itin-note">Hari tambahan disusun dari tempat unggulan destinasi ini. Atur sesuai minatmu.</p>';
      } else more.innerHTML = '';
    }
    trip.on(draw);
    draw(trip.get());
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
    return '<section id="persiapan"><h2>Sebelum berangkat</h2><dl class="prep">' +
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
    var credit = d.photo ? '<p class="photo-credit">Foto: ' + App.photoCredit(d) + '</p>' : '';
    main.innerHTML =
      '<nav class="crumbs" aria-label="Navigasi"><a href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Semua destinasi</a></nav>' +
      '<header class="dest-hero">' +
        '<div class="photo">' + App.photo(d, { alt: 'Foto ' + d.name, widths: [960, 1280, 1920], sizes: '(min-width: 1240px) 1180px, 100vw', eager: true }) + '</div>' +
        '<span id="hero-route">' + App.route(d, 'tag', trip.get().from) + '</span>' +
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
        '<div><dt>' + App.icon('kalender') + 'Waktu terbaik</dt><dd>' + esc(d.bestTime) + '<span>' + esc(d.bestTimeNote) + '</span></dd></div>' +
        '<div><dt>' + App.icon('jam') + 'Lama ideal</dt><dd>' + App.daysLabel(d.days) + '</dd></div>' +
        '<div><dt>' + App.icon('dompet') + 'Biaya di tempat</dt><dd>mulai ' + App.rupiahShort(d.cost.hemat) + '<span>per orang per hari, gaya hemat, di luar tiket pesawat</span></dd></div>' +
        '<div><dt>' + App.icon('pesawat') + 'Bandara terdekat</dt><dd class="dd-small">' + esc(d.gateway) + '</dd></div>' +
      '</dl>' +
      '<nav class="toc" aria-label="Isi halaman"><div class="toc-inner">' +
        '<a href="#tentang">Ringkasan</a><a href="#rencana">Rencana harian</a><a href="#calc">Biaya</a>' +
        '<a href="#pesan">Tiket & hotel</a>' + (window.Peta && d.coords ? '<a href="#peta">Peta</a>' : '') +
        (d.visa ? '<a href="#persiapan">Persiapan</a>' : '') + '<a href="#tips">Tips</a>' +
      '</div></nav>' +
      '<div class="dest-layout">' +
        '<div class="dest-main">' +
          '<section id="tentang"><h2>Tentang ' + esc(d.name) + '</h2><p class="summary">' + esc(d.summary) + '</p></section>' +
          '<section><h2>Yang jangan dilewatkan</h2><ul class="highlights">' +
            d.highlights.map(function (h, i) { return '<li><span class="hl-num" aria-hidden="true">' + (i + 1) + '</span><div><h3>' + esc(h.title) + '</h3><p>' + esc(h.text) + '</p></div></li>'; }).join('') +
          '</ul></section>' +
          '<section id="rencana" aria-labelledby="rencana-title"><h2 id="rencana-title"></h2>' +
            '<p class="itin-intro">Mengikuti lama liburan di <a href="#calc">perencana biaya</a>.</p>' +
            '<ol class="itinerary" id="itinerary"></ol><div id="itinerary-more"></div></section>' +
          '<section id="cara"><h2>Cara ke sana</h2><p>' + esc(d.access) + '</p></section>' +
          Pesan.section() +
          (window.Peta && d.coords ? Peta.section() : '') +
          prep(d) +
          '<section id="tips"><h2>Tips</h2><ul class="tips">' +
            d.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
          '</ul></section>' +
        '</div>' +
        '<aside class="dest-aside">' + calculator(d, trip.get()) + '</aside>' +
      '</div>' +
      (more ? '<section class="more"><h2>Destinasi lain yang mirip</h2><ul class="mini-list">' + more + '</ul></section>' : '') +
      '<div class="cost-bar" id="cost-bar" hidden><div class="cost-bar-text"><span class="cost-bar-label">Perkiraan total</span>' +
        '<strong class="num" id="cost-bar-total"></strong><span class="cost-bar-sub" id="cost-bar-sub"></span></div>' +
        '<a class="btn" href="#calc">Lihat rincian</a></div>';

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

    bindItinerary(d, trip);
    bindCalculator(d, trip);
    trip.on(function (t) { document.getElementById('hero-route').innerHTML = App.route(d, 'tag', t.from); });
    bindToc();
  }

  /* Navigasi isi halaman: tandai bagian yang sedang dibaca, dan tampilkan ringkasan biaya
   * di bawah layar ponsel saat perencana biaya tidak terlihat. */
  function bindToc() {
    var links = [].slice.call(document.querySelectorAll('.toc a'));
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    function mark() {
      // Di layar lebar perencana biaya ada di kolom samping, jadi tidak ikut menentukan bagian yang sedang dibaca.
      var wide = window.innerWidth >= 980, current = 0, best = -Infinity;
      targets.forEach(function (el, i) {
        if (!el || (wide && el.id === 'calc')) return;
        var top = el.getBoundingClientRect().top;
        if (top <= 160 && top > best) { best = top; current = i; }
      });
      links.forEach(function (a, i) {
        if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      var active = links[current], box = active && active.parentNode;
      if (box && box.scrollWidth > box.clientWidth &&
        (active.offsetLeft < box.scrollLeft || active.offsetLeft + active.offsetWidth > box.scrollLeft + box.clientWidth)) {
        box.scrollTo({ left: active.offsetLeft - 24 });
      }
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; mark(); });
    }, { passive: true });
    mark();

    var bar = document.getElementById('cost-bar'), calc = document.getElementById('calc');
    if (bar && calc && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var e = entries[0];
        bar.hidden = e.isIntersecting;
      }).observe(calc);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main');
    var id = new URLSearchParams(location.search).get('id');
    var d = id && App.byId(T.DESTINATIONS, id);
    if (d) render(main, d); else notFound(main);
  });
})();
