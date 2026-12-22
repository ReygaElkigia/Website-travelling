/* Halaman depan: pencarian berpanduan (tujuan, kota asal, budget, gaya), pilihan suasana,
 * deretan rekomendasi, lalu daftar semua destinasi dengan filter yang bisa dilepas satu per satu. */
(function () {
  'use strict';

  var T = window.TRAVEL, App = window.App, esc = App.esc;
  var state = { q: '', wilayah: '', daerah: '', jenis: '', negara: '', urut: 'pilihan', simpan: false, anggaran: 0 };
  // Destinasi Indonesia tidak menyimpan nama negara.
  function countryOf(d) { return d.country || 'Indonesia'; }

  // Perkiraan biaya per orang termasuk tiket: kota asal dan gaya disimpan bersama halaman detail.
  var P = window.Pesan;
  var BUDGETS = [5, 10, 20, 35]; // juta rupiah per orang
  var plan = { from: 'CGK', style: 'sedang', data: null };
  var today = P ? P.isoDate(new Date()) : '';
  var estCache = {};
  function est(d) {
    if (!P) return null;
    if (!estCache[d.id]) estCache[d.id] = P.estimate(d, App.byId(T.STYLES, plan.style), d.days[0], plan.data, plan.from, today);
    return estCache[d.id];
  }
  function hasPrices() { return !!P && P.PRICE_ORIGINS.indexOf(plan.from) !== -1; }
  function loadPlanPrices() {
    plan.data = null; estCache = {};
    if (!hasPrices()) { render(); return; }
    var from = plan.from;
    P.loadPrices(from).then(function (data) {
      if (from !== plan.from) return;
      plan.data = data; estCache = {}; render();
    }, function () { render(); });
    render();
  }

  // Hanya wilayah dan daerah yang sudah punya destinasi yang ditampilkan.
  function used(list, test) { return list.filter(function (x) { return T.DESTINATIONS.some(function (d) { return test(x, d); }); }); }
  var AREAS = used(T.AREAS, function (a, d) { return T.areaOf(d) === a.id; });
  var REGIONS = used(T.REGIONS, function (r, d) { return d.region === r.id; });

  var els = {};

  function readUrl() {
    var p = new URLSearchParams(location.search);
    state.q = p.get('q') || '';
    var daerah = p.get('daerah') || p.get('pulau'); // "pulau" dari alamat versi lama
    var region = App.byId(REGIONS, daerah);
    state.wilayah = App.byId(AREAS, p.get('wilayah')) ? p.get('wilayah') : (region ? region.area : '');
    state.daerah = region && region.area === state.wilayah ? region.id : '';
    state.jenis = App.byId(T.CATEGORIES, p.get('jenis')) ? p.get('jenis') : '';
    state.negara = T.DESTINATIONS.some(function (d) { return countryOf(d) === p.get('negara'); }) ? p.get('negara') : '';
    state.urut = ['pilihan', 'nama', 'biaya', 'durasi'].indexOf(p.get('urut')) !== -1 ? p.get('urut') : 'pilihan';
    state.simpan = p.get('simpan') === '1';
    var juta = Math.round(+p.get('anggaran'));
    state.anggaran = juta >= 1 && juta <= 100 ? juta : 0;
  }

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.wilayah) p.set('wilayah', state.wilayah);
    if (state.daerah) p.set('daerah', state.daerah);
    if (state.jenis) p.set('jenis', state.jenis);
    if (state.negara) p.set('negara', state.negara);
    if (state.urut !== 'pilihan') p.set('urut', state.urut);
    if (state.simpan) p.set('simpan', '1');
    if (state.anggaran) p.set('anggaran', state.anggaran);
    var qs = p.toString();
    history.replaceState(null, '', (qs ? '?' + qs : location.pathname) + location.hash);
  }

  function countIn(test) { return T.DESTINATIONS.filter(test).length; }

  /* ---- Pencarian dan filter ---- */
  function haystack(d) {
    var region = App.byId(T.REGIONS, d.region), area = App.byId(T.AREAS, T.areaOf(d));
    return App.normalize([
      d.name, d.place, d.country || '', d.tagline, d.summary || '', region ? region.name : '', area ? area.name : '',
      d.categories.map(function (c) { var x = App.byId(T.CATEGORIES, c); return x ? x.name : ''; }).join(' '),
      d.highlights.map(function (h) { return h.title; }).join(' ')
    ].join(' '));
  }
  function queryWords() { return App.normalize(state.q).split(/\s+/).filter(Boolean); }
  /* Ringkasan tiap destinasi (data/cari.json) hanya dimuat saat kotak cari dipakai, supaya beranda lebih ringan.
   * Sebelum selesai dimuat, pencarian memakai nama, tempat, tagline, dan tempat unggulan. */
  var searchData = null;
  function loadSearch() {
    if (searchData) return;
    searchData = App.getJson('data/cari.json').then(function (m) {
      T.DESTINATIONS.forEach(function (d) { if (!d.summary && m[d.id]) d.summary = m[d.id]; });
      if (queryWords().length) { render(); if (document.activeElement === els.q && !els.saran.hidden && saran.at === -1) suggest(); }
    }, function () { searchData = null; });
  }
  function matchesQuery(d, words) {
    if (!words.length) return true;
    var h = haystack(d);
    return words.every(function (w) { return h.indexOf(w) !== -1; });
  }
  // Destinasi yang cocok dengan kata kunci saja, tanpa filter lain.
  function queryMatches() {
    var words = queryWords();
    return words.length ? T.DESTINATIONS.filter(function (d) { return matchesQuery(d, words); }) : [];
  }
  function withinBudget(d) {
    var e = est(d);
    return !!e && e.status !== 'none' && e.total <= state.anggaran * 1e6;
  }

  function sortList(list, how) {
    if (how === 'nama') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
    if (how === 'biaya') list.sort(function (a, b) {
      var x = est(a), y = est(b);
      if (!x || !y) return a.cost.hemat - b.cost.hemat;
      // Yang belum punya harga tiket ditaruh setelah yang sudah lengkap.
      return (x.status === 'none') - (y.status === 'none') || x.total - y.total;
    });
    if (how === 'durasi') list.sort(function (a, b) { return a.days[0] - b.days[0] || a.days[1] - b.days[1]; });
    return list;
  }

  function filtered() {
    var words = queryWords();
    var savedIds = App.saved.list();
    var list = T.DESTINATIONS.filter(function (d) {
      if (state.wilayah && T.areaOf(d) !== state.wilayah) return false;
      if (state.daerah && d.region !== state.daerah) return false;
      if (state.jenis && d.categories.indexOf(state.jenis) === -1) return false;
      if (state.negara && countryOf(d) !== state.negara) return false;
      if (state.simpan && savedIds.indexOf(d.id) === -1) return false;
      if (state.anggaran && !withinBudget(d)) return false;
      return matchesQuery(d, words);
    });
    return sortList(list, state.urut);
  }

  function activeFilters() {
    return !!(state.q.trim() || state.wilayah || state.jenis || state.negara || state.simpan || state.anggaran);
  }

  /* ---- Kartu ---- */
  function priceBlock(d) {
    var e = est(d);
    if (!e) return '<div class="card-price"><span class="card-price-label">Biaya harian</span><span class="card-price-main"><strong>' + App.rupiahShort(d.cost.hemat) + '</strong> /hari</span></div>';
    var days = d.days[0] + ' hari';
    var note, missing = e.status === 'none';
    if (e.status === 'ok') note = days + ', termasuk tiket pesawat PP' + (e.alt ? ' ke ' + esc(String(e.alt.name || e.alt.code).split(',').pop().trim()) : '');
    else if (e.status === 'same') note = days + ', tanpa tiket pesawat';
    else if (e.status === 'land') note = days + ', termasuk ' + esc(e.mode.name.toLowerCase()) + ' PP';
    else note = days + (hasPrices() && !plan.data ? ', memuat harga tiket…' : ', belum termasuk tiket pesawat');
    return '<div class="card-price' + (missing ? ' is-partial' : '') + '">' +
      '<span class="card-price-label">' + (missing ? 'Biaya di tempat' : 'Perkiraan total') + '</span>' +
      '<span class="card-price-main"><strong class="num">' + App.rupiahShort(e.total) + '</strong> /orang</span>' +
      '<span class="card-price-note">' + note + '</span>' +
    '</div>';
  }

  /* Stiker syarat masuk dari kalimat pertama teks visa, supaya pemula langsung tahu perlu repot atau tidak. */
  function entrySticker(d) {
    if (!d.visa) return { kind: 'ok', text: 'Tanpa paspor' };
    var v = d.visa.split(/\.\s/)[0];
    if (/^Bebas visa|tidak mewajibkan visa/i.test(v)) return { kind: 'ok', text: 'Bebas visa' };
    if (/visa waiver/i.test(v)) return { kind: 'ok', text: 'Bebas visa e-paspor' };
    if (/visa on arrival|visa saat (tiba|kedatangan)|(izin masuk|izin kunjungan) saat tiba/i.test(v)) return { kind: 'easy', text: 'Visa saat tiba' };
    if (/e-Visa|\beTA\b|\bETA\b|Electronic Travel/i.test(v)) return { kind: 'easy', text: 'Visa daring' };
    if (/^Ketentuan visa|^Cek ke/i.test(v)) return { kind: 'ask', text: 'Cek visa' };
    return { kind: 'need', text: 'Perlu visa' };
  }

  function card(d, compact) {
    var isSaved = App.saved.has(d.id);
    var best = d.bestTime.split(',')[0];
    var cat = App.byId(T.CATEGORIES, d.categories[0]) || { id: 'semua', name: '' };
    var st = entrySticker(d);
    var tip = d.tips && d.tips[0] ? d.tips[0] : '';
    var url = 'destinasi.html?id=' + d.id;
    return '<article class="card' + (compact ? ' card-compact' : '') + '" data-cat="' + cat.id + '">' +
      '<div class="card-inner">' +
      '<div class="card-face card-front">' +
        '<div class="card-media photo">' + App.photo(d, { alt: '', widths: [500, 960], sizes: compact ? '300px' : '(min-width: 960px) 400px, (min-width: 640px) 50vw, 100vw' }) +
          '<span class="card-sticker" data-kind="' + st.kind + '">' + (st.kind === 'ok' ? App.icon('paspor') : '') + esc(st.text) + '</span>' +
          App.route(d, 'tag', plan.from) +
        '</div>' +
        '<button type="button" class="save-btn" data-id="' + d.id + '" aria-pressed="' + isSaved + '" aria-label="Simpan ' + esc(d.name) + '" title="' + (isSaved ? 'Hapus dari tersimpan' : 'Simpan') + '">' + App.SAVE_ICON + '</button>' +
        '<div class="card-body">' +
          '<p class="card-kicker"><span class="card-cat">' + App.icon(cat.id) + esc(cat.name) + '</span><span class="card-place">' + esc(d.place) + '</span></p>' +
          '<h3 class="card-title"><a href="' + url + '">' + esc(d.name) + '</a></h3>' +
          (compact ? '' : '<p class="card-tagline">' + esc(d.tagline) + '</p>') +
          '<ul class="card-meta">' +
            '<li>' + App.icon('kalender') + '<span class="visually-hidden">Waktu terbaik: </span>' + esc(best) + '</li>' +
            '<li>' + App.icon('jam') + '<span class="visually-hidden">Durasi ideal: </span>' + App.daysLabel(d.days) + '</li>' +
          '</ul>' +
          '<div class="card-foot">' + priceBlock(d) +
            '<button type="button" class="card-flip" aria-expanded="false" aria-label="Lihat sekilas ' + esc(d.name) + '">' + App.icon('balik') + '<span>Sekilas</span></button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card-face card-back" aria-hidden="true" inert>' +
        '<div class="card-back-head"><p class="card-back-title">' + esc(d.name) + '</p>' +
          '<button type="button" class="card-unflip" aria-label="Kembali ke depan kartu">' + App.icon('tutup') + '</button></div>' +
        '<p class="card-back-label">Jangan dilewatkan</p>' +
        '<ol class="card-back-list">' + d.highlights.slice(0, 3).map(function (h) { return '<li>' + esc(h.title) + '</li>'; }).join('') + '</ol>' +
        (compact ? '' : '<dl class="card-facts"><div><dt>Waktu terbaik</dt><dd>' + esc(d.bestTime) + '</dd></div>' +
          '<div><dt>Biaya di tempat</dt><dd class="num">' + App.rupiahShort(d.cost.hemat) + ' /hari</dd></div></dl>') +
        (tip ? '<div class="card-tip"><span class="card-tip-maskot"></span><p><strong>Tips dari Lala</strong>' + esc(tip) + '</p></div>' : '') +
        '<a class="card-back-go" href="' + url + '">Lihat rencana lengkap' + App.icon('panah') + '</a>' +
      '</div>' +
      '</div>' +
    '</article>';
  }

  /* Balik kartu untuk melihat sekilas tanpa pindah halaman. Hanya satu kartu terbalik pada satu waktu. */
  // Efek 3D hanya dipasang selama kartu dibalik: ratusan kartu 3D sekaligus membuat layar ponsel berat saat digeser.
  function flipCard(c, on) {
    if (!c) return;
    if (on) c.classList.add('is-3d');
    else setTimeout(function () { if (!c.classList.contains('is-flipped')) c.classList.remove('is-3d'); }, 700);
    c.classList.toggle('is-flipped', on);
    var front = c.querySelector('.card-front'), back = c.querySelector('.card-back');
    c.querySelector('.card-flip').setAttribute('aria-expanded', String(on));
    back.setAttribute('aria-hidden', String(!on));
    var slot = back.querySelector('.card-tip-maskot:empty');
    if (on && slot) slot.innerHTML = App.maskot('is-lively');
    if (on) { back.removeAttribute('inert'); front.setAttribute('inert', ''); }
    else { back.setAttribute('inert', ''); front.removeAttribute('inert'); }
    (on ? back.querySelector('.card-unflip') : c.querySelector('.card-flip')).focus({ preventScroll: true });
  }

  /* Pesan kecil di bawah layar setelah menyimpan destinasi. */
  var toastTimer = null;
  function toast(html) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML = App.maskot('toast-maskot is-lively') + '<span>' + html + '</span>';
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-shown'); }, 3200);
  }

  /* ---- Hero: slideshow foto destinasi sebagai latar ----
   * Berganti tiap 7 detik dengan transisi memudar, mulai dari foto yang berbeda setiap hari. Foto berikutnya
   * baru dimuat tepat sebelum tampil, jadi beranda tetap ringan. Berhenti saat hero tidak terlihat, tab
   * disembunyikan, atau pengguna sedang mengisi kotak pencarian; tidak berganti sendiri bila gerakan dikurangi. */
  // Foto lanskap yang tenang agar judul dan kotak pencarian tetap terbaca.
  var HERO_IDS = ['raja-ampat', 'kyoto', 'cappadocia', 'labuan-bajo', 'santorini', 'danau-toba', 'queenstown', 'bromo',
    'dolomit', 'sapporo-otaru', 'belitung', 'machu-picchu', 'kelimutu', 'maladewa'];
  var HERO_MS = 7000;
  function renderHero() {
    var list = HERO_IDS.map(function (id) { return App.byId(T.DESTINATIONS, id); }).filter(function (d) { return d && d.photo; });
    if (!list.length) return;
    var media = document.getElementById('hero-media'), credit = document.getElementById('hero-credit');
    var hero = media.parentNode;
    var day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
    var at = day % list.length, timer = null, visible = true;
    media.innerHTML = list.map(function () { return '<div class="hero-slide"></div>'; }).join('');
    var slides = media.children;
    function fill(i) {
      var el = slides[i];
      if (!el.firstChild) el.innerHTML = App.photo(list[i], { alt: '', widths: [1280, 1920], sizes: '100vw', eager: true });
    }
    var dots = document.createElement('div');
    dots.className = 'hero-dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', 'Pilih foto latar');
    dots.innerHTML = list.map(function (d, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Foto ' + (i + 1) + ': ' + esc(d.name) + '"><span></span></button>';
    }).join('');
    var foot = document.createElement('div');
    foot.className = 'hero-foot';
    credit.parentNode.insertBefore(foot, credit);
    foot.appendChild(credit);
    foot.appendChild(dots);
    function show(i) {
      at = (i + list.length) % list.length;
      fill(at);
      [].forEach.call(slides, function (el, j) { el.classList.toggle('is-active', j === at); });
      [].forEach.call(dots.children, function (el, j) { el.setAttribute('aria-current', j === at ? 'true' : 'false'); });
      var d = list[at];
      credit.href = 'destinasi.html?id=' + d.id;
      credit.innerHTML = '<span class="hero-credit-label">Di foto</span> ' + esc(d.name) + ', ' + esc(d.place) + App.icon('panah');
      // Siapkan foto berikutnya di latar agar pergantian tidak berkedip.
      setTimeout(function () { fill((at + 1) % list.length); }, 1500);
      restart();
    }
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function tick() {
      if (!visible || document.hidden || hero.contains(document.activeElement) && document.activeElement.matches('input, select')) return restart();
      show(at + 1);
    }
    function restart() { clearTimeout(timer); if (!calm) timer = setTimeout(tick, HERO_MS); }
    dots.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) show(+b.getAttribute('data-i'));
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(hero);
    }
    show(at);
  }

  /* ---- Pilihan suasana (jenis wisata) dengan ikon ---- */
  function renderMoods() {
    var items = [{ id: '', name: 'Semua' }].concat(T.CATEGORIES);
    els.cats.innerHTML = items.map(function (c) {
      var n = c.id ? countIn(function (d) { return d.categories.indexOf(c.id) !== -1; }) : T.DESTINATIONS.length;
      return '<button type="button" class="mood" data-value="' + c.id + '" aria-pressed="false">' +
        App.icon(c.id || 'semua') + '<span class="mood-name">' + esc(c.name) + '</span><span class="mood-count num">' + n + ' tempat</span></button>';
    }).join('');
  }

  /* ---- Jelajahi per negara: ubin foto untuk negara dengan destinasi terbanyak ---- */
  // Foto sampul pilihan per negara; negara lain memakai destinasi pertamanya yang berfoto.
  var COVERS = { 'Indonesia': 'raja-ampat', 'Jepang': 'kyoto', 'Korea Selatan': 'seoul', 'Thailand': 'bangkok', 'Italia': 'venesia',
    'Tiongkok': 'guilin-yangshuo', 'Amerika Serikat': 'new-york', 'Prancis': 'paris', 'Vietnam': 'hanoi-halong', 'Malaysia': 'kuala-lumpur',
    'Spanyol': 'barcelona', 'Inggris': 'london', 'Australia': 'sydney', 'Selandia Baru': 'queenstown', 'Yunani': 'santorini', 'Swiss': 'zermatt' };
  function renderCountries() {
    var el = document.getElementById('countries'); if (!el) return;
    var by = {};
    T.DESTINATIONS.forEach(function (d) { (by[countryOf(d)] = by[countryOf(d)] || []).push(d); });
    var list = Object.keys(by).sort(function (a, b) { return by[b].length - by[a].length || a.localeCompare(b, 'id'); }).slice(0, 14);
    el.innerHTML = list.map(function (c, i) {
      var cover = App.byId(T.DESTINATIONS, COVERS[c]) || by[c].filter(function (d) { return d.photo; })[0] || by[c][0];
      return '<button type="button" class="country' + (i < 2 ? ' is-big' : '') + '" data-negara="' + esc(c) + '">' +
        '<span class="photo">' + App.photo(cover, { alt: '', widths: [500, 960], sizes: i < 2 ? '(min-width: 960px) 40vw, 90vw' : '(min-width: 960px) 20vw, 45vw' }) + '</span>' +
        '<span class="country-text"><span class="country-name">' + esc(c) + '</span><span class="country-count num">' + by[c].length + ' destinasi</span></span>' +
      '</button>';
    }).join('');
  }

  /* ---- Deretan rekomendasi, hanya saat belum ada filter ---- */
  var ROWS = [
    { id: 'hemat', title: function () { return 'Paling hemat dari ' + App.originName(plan.from); },
      sub: function () { return hasPrices() ? 'Total per orang termurah, sudah termasuk tiket pesawat pulang pergi.' : 'Biaya harian termurah. Harga tiket dari kotamu belum tersedia.'; },
      list: function () { return sortList(T.DESTINATIONS.filter(function (d) { var e = est(d); return !e || e.status !== 'none'; }), 'biaya'); },
      more: { urut: 'biaya' } },
    { id: 'singkat', title: function () { return 'Cukup 2–3 hari'; },
      sub: function () { return 'Pas untuk akhir pekan panjang atau cuti singkat.'; },
      list: function () { return sortList(T.DESTINATIONS.filter(function (d) { var e = est(d); return d.days[0] <= 3 && d.days[0] >= 2 && (!e || e.status !== 'none'); }), 'biaya'); },
      more: { urut: 'durasi' } },
    { id: 'indonesia', title: function () { return 'Keliling Indonesia'; },
      sub: function () { return 'Tanpa paspor dan visa, dari pantai sampai pegunungan.'; },
      list: function () { return T.DESTINATIONS.filter(function (d) { return T.areaOf(d) === 'indonesia'; }); },
      more: { wilayah: 'indonesia' } },
    { id: 'jepang', title: function () { return 'Pesona Jepang'; },
      sub: function () { return 'Kuil kuno, kota neon, onsen, dan salju. ' + countIn(function (d) { return d.country === 'Jepang'; }) + ' tempat dari Hokkaido sampai Okinawa.'; },
      list: function () { return T.DESTINATIONS.filter(function (d) { return d.country === 'Jepang'; }); },
      more: { negara: 'Jepang' } },
    { id: 'korea', title: function () { return 'Korea Selatan'; },
      sub: function () { return 'Istana Seoul, pantai Busan, dan pulau vulkanik Jeju.'; },
      list: function () { return T.DESTINATIONS.filter(function (d) { return d.country === 'Korea Selatan'; }); },
      more: { negara: 'Korea Selatan' } },
    { id: 'eropa', title: function () { return 'Jelajah Eropa'; },
      sub: function () { return 'Kota tua, pegunungan Alpen, dan pantai Mediterania.'; },
      list: function () { return T.DESTINATIONS.filter(function (d) { return T.areaOf(d) === 'eropa'; }); },
      more: { wilayah: 'eropa' } },
    { id: 'terpencil', title: function () { return 'Jauh dari keramaian'; },
      sub: function () { return 'Pulau terpencil, lembah tinggi, dan ujung dunia yang jarang dikunjungi.'; },
      list: function () { return TERPENCIL.map(function (id) { return App.byId(T.DESTINATIONS, id); }).filter(Boolean); },
      more: null },
    { id: 'pantai', title: function () { return 'Pantai dan pulau impian'; },
      sub: function () { return 'Pasir putih dan air jernih, di dalam dan luar negeri.'; },
      list: function () { return T.DESTINATIONS.filter(function (d) { return d.categories.indexOf('pantai') !== -1; }); },
      more: { jenis: 'pantai' } }
  ];
  // Pilihan tempat terpencil, bergantian antara Indonesia dan luar negeri.
  var TERPENCIL = ['teluk-cenderawasih', 'svalbard', 'asmat', 'kepulauan-faroe', 'tanimbar', 'antartika', 'rote', 'mustang', 'seram-ora', 'lord-howe'];
  // Urutan tampil: biaya dulu, lalu negara populer berselang-seling dengan tema.
  var ROW_ORDER = ['hemat', 'jepang', 'singkat', 'korea', 'indonesia', 'terpencil', 'eropa', 'pantai'];

  function renderRows() {
    var show = !activeFilters() && state.urut === 'pilihan';
    els.rows.hidden = !show;
    if (!show) return;
    els.rows.innerHTML = ROW_ORDER.map(function (id) { return ROWS.filter(function (r) { return r.id === id; })[0]; }).map(function (r) {
      var list = r.list().slice(0, 10);
      if (!list.length) return '';
      return '<section class="row" aria-labelledby="row-' + r.id + '">' +
        '<div class="row-head">' +
          '<div><h2 class="section-title" id="row-' + r.id + '">' + esc(r.title()) + '</h2><p class="row-sub">' + esc(r.sub()) + '</p></div>' +
          '<div class="row-tools">' +
            (r.more ? '<button type="button" class="link-more" data-row="' + r.id + '">Lihat semua' + App.icon('panah') + '</button>' : '') +
            '<button type="button" class="row-nav" data-dir="-1" aria-label="Geser ke kiri">' + App.icon('kiri') + '</button>' +
            '<button type="button" class="row-nav" data-dir="1" aria-label="Geser ke kanan">' + App.icon('kanan') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="row-track">' + list.map(function (d) { return card(d, true); }).join('') + '</div>' +
      '</section>';
    }).join('');
  }

  /* ---- Filter aktif sebagai label yang bisa dihapus ---- */
  function renderActive() {
    var items = [];
    if (state.q.trim()) items.push(['q', '“' + state.q.trim() + '”']);
    if (state.daerah) items.push(['daerah', App.byId(REGIONS, state.daerah).name]);
    else if (state.wilayah) items.push(['wilayah', App.byId(AREAS, state.wilayah).name]);
    if (state.negara) items.push(['negara', state.negara]);
    if (state.jenis) items.push(['jenis', App.byId(T.CATEGORIES, state.jenis).name]);
    if (state.anggaran) items.push(['anggaran', 'Sampai Rp' + state.anggaran + ' juta']);
    if (state.simpan) items.push(['simpan', 'Tersimpan']);
    els.active.innerHTML = items.length ? items.map(function (it) {
      return '<button type="button" class="filter-pill" data-clear="' + it[0] + '" aria-label="Hapus filter ' + esc(it[1]) + '">' + esc(it[1]) + App.icon('tutup') + '</button>';
    }).join('') + (items.length > 1 ? '<button type="button" class="link-btn" data-clear="all">Hapus semua</button>' : '') :
      '<p class="active-hint">Biaya dihitung dari ' + esc(App.originName(plan.from)) + ', gaya ' + App.byId(T.STYLES, plan.style).name.toLowerCase() + '.</p>';
  }

  function chipsHtml(items, allLabel, counter) {
    var html = '<button type="button" class="chip" data-value="">' + allLabel + (counter ? '<span class="count">' + counter('') + '</span>' : '') + '</button>';
    items.forEach(function (it) {
      html += '<button type="button" class="chip" data-value="' + it.id + '">' + esc(it.name) + (counter ? '<span class="count">' + counter(it.id) + '</span>' : '') + '</button>';
    });
    return html;
  }
  function renderRegions() {
    var list = REGIONS.filter(function (r) { return r.area === state.wilayah; });
    els.regionRow.hidden = !state.wilayah || list.length < 2;
    var area = App.byId(AREAS, state.wilayah);
    els.regions.innerHTML = chipsHtml(list, 'Semua ' + (area ? area.name : ''));
  }
  function sync(container, value, attr) {
    container.querySelectorAll(attr || '.chip').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === value));
    });
  }

  function joinNames(names) {
    return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' dan ' + names[names.length - 1];
  }
  function areaNames(list) {
    var seen = [];
    list.forEach(function (d) {
      var a = App.byId(AREAS, T.areaOf(d));
      if (a && seen.indexOf(a.name) === -1) seen.push(a.name);
    });
    return joinNames(seen);
  }

  // Ringkasan hasil tepat di bawah kotak pencarian, karena daftar ada jauh di bawah.
  function renderSearchStatus(list, wider) {
    var searching = !!queryWords().length;
    els.status.hidden = !searching;
    if (!searching) { els.status.innerHTML = ''; return; }
    els.status.innerHTML = list.length ?
      '<span>' + list.length + ' destinasi cocok</span><button type="button" class="link-btn" data-action="show">Lihat hasil</button>' :
      wider.length ?
        '<span>Tidak ada dengan filter ini. Ada ' + wider.length + ' di ' + esc(areaNames(wider)) + '.</span><button type="button" class="link-btn" data-action="widen">Tampilkan</button>' :
        '<span>Tidak ada yang cocok. Coba nama tempat, negara, atau jenis wisata lain.</span>';
  }

  /* Kartu digambar bertahap, 24 sekali, dan ditambah otomatis saat daftar digeser mendekati ujungnya.
   * Menggambar ratusan kartu sekaligus membuat halaman berat dan tersendat di ponsel. */
  var PAGE = 24, shown = PAGE, gridKey = '', gridList = [], moreNear = false;
  function renderGrid(list) {
    var key = list.map(function (d) { return d.id; }).join(',');
    // Daftar yang sama (misalnya setelah menyimpan) tetap sepanjang yang sudah dibuka.
    if (key !== gridKey) { shown = PAGE; gridKey = key; }
    gridList = list;
    els.grid.innerHTML = list.slice(0, shown).map(function (d) { return card(d, false); }).join('');
    els.grid.hidden = list.length === 0;
    updateMore();
  }
  function showMore() {
    var from = els.grid.children.length;
    shown = Math.min(gridList.length, from + PAGE);
    els.grid.insertAdjacentHTML('beforeend', gridList.slice(from, shown).map(function (d) { return card(d, false); }).join(''));
    updateMore();
  }
  function updateMore() {
    var left = gridList.length - shown;
    els.more.hidden = left <= 0;
    if (left > 0) els.moreBtn.textContent = 'Tampilkan ' + Math.min(PAGE, left) + ' lagi (sisa ' + left + ')';
  }
  function bindMore() {
    els.more = document.getElementById('gridMore');
    els.moreBtn = document.getElementById('gridMoreBtn');
    els.moreBtn.addEventListener('click', function () {
      var first = els.grid.children.length;
      showMore();
      var c = els.grid.children[first];
      if (c) c.querySelector('.card-title a').focus({ preventScroll: true });
    });
    if (!('IntersectionObserver' in window)) return;
    function fill() {
      if (!moreNear || els.more.hidden) return;
      showMore();
      // Layar lebar bisa masih dekat ujung setelah menambah; cek lagi di bingkai berikutnya.
      requestAnimationFrame(function () {
        moreNear = els.more.getBoundingClientRect().top < window.innerHeight + 1200;
        fill();
      });
    }
    new IntersectionObserver(function (en) { moreNear = en[0].isIntersecting; fill(); }, { rootMargin: '1200px 0px' }).observe(els.more);
  }

  // Saat mengetik, daftar panjang di bawah menyusul sesaat kemudian supaya huruf dan saran muncul tanpa jeda.
  var soon = 0;
  function renderSoon() { clearTimeout(soon); soon = setTimeout(render, 180); }

  function render() {
    clearTimeout(soon);
    var list = filtered();
    var wider = list.length ? [] : queryMatches();
    renderGrid(list);

    var total = T.DESTINATIONS.length;
    var text = list.length === total ? total + ' destinasi' : list.length + ' dari ' + total + ' destinasi';
    if (state.anggaran) {
      if (!hasPrices()) text += '. Harga tiket baru tersedia dari ' + P.priceOriginNames() + ', jadi budget belum bisa disaring dari kota ini';
      else if (!plan.data) text += ' (memuat harga tiket…)';
      else {
        var unknown = countIn(function (d) { var e = est(d); return e && e.status === 'none'; });
        if (unknown) text += '. ' + unknown + ' tempat belum ada harga tiketnya, jadi tidak ikut';
      }
    }
    els.count.textContent = text;

    if (list.length === 0) {
      var savedEmpty = state.simpan && App.saved.list().length === 0;
      var widen = !savedEmpty && wider.length > 0;
      els.emptyTitle.textContent = savedEmpty ? 'Belum ada destinasi tersimpan' : widen ? 'Tidak ada dengan filter ini' : 'Tidak ada destinasi yang cocok';
      els.emptyText.textContent = savedEmpty ?
        'Tekan ikon simpan di kartu destinasi untuk mengumpulkan tempat yang ingin kamu kunjungi.' :
        widen ? 'Ada ' + wider.length + ' destinasi yang cocok dengan “' + state.q.trim() + '” di ' + areaNames(wider) + '.' :
        state.anggaran ? 'Coba naikkan budget, pilih gaya hemat, atau ganti kota asal.' :
        'Coba kata lain, atau hapus beberapa filter.';
      els.emptyBtn.textContent = savedEmpty ? 'Lihat semua destinasi' : widen ? 'Tampilkan ' + wider.length + ' hasil' : 'Hapus semua filter';
      els.emptyBtn.setAttribute('data-action', widen ? 'widen' : 'clear');
    }
    els.empty.hidden = list.length !== 0;
    renderSearchStatus(list, wider);
    renderActive();
    renderRows();
    // Peta jangkauan hanya bergantung pada kota asal, gaya, dan harga, bukan pada filter daftar.
    var reachKey = [plan.from, plan.style, !!plan.data].join();
    if (reachKey !== reach.key) { reach.key = reachKey; renderReach(); }
  }

  function showResults() { els.list.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // Lepas filter lain, tetapi pertahankan kata kunci.
  function widenSearch() {
    state.wilayah = ''; state.daerah = ''; state.jenis = ''; state.negara = ''; state.simpan = false; state.anggaran = 0;
    renderRegions();
    update();
  }

  function update() {
    sync(els.areas, state.wilayah);
    sync(els.regions, state.daerah);
    sync(els.cats, state.jenis, '.mood');
    syncBudgetSelect();
    els.style.value = plan.style;
    els.sort.value = state.urut;
    els.savedOnly.setAttribute('aria-pressed', String(state.simpan));
    if (els.q.value !== state.q) els.q.value = state.q;
    writeUrl();
    render();
  }

  // Budget dari penggeser peta bisa di luar pilihan yang ada; tambahkan satu pilihan sementara untuknya.
  function syncBudgetSelect() {
    var extra = els.budget.querySelector('[data-extra]');
    if (extra) extra.remove();
    if (state.anggaran && BUDGETS.indexOf(state.anggaran) === -1) {
      var o = document.createElement('option');
      o.value = state.anggaran; o.textContent = 'Sampai Rp' + state.anggaran + ' juta'; o.setAttribute('data-extra', '');
      var after = [].filter.call(els.budget.options, function (x) { return +x.value > state.anggaran; })[0];
      els.budget.insertBefore(o, after || null);
    }
    els.budget.value = String(state.anggaran);
  }

  /* ---- Saran saat mengetik: destinasi dengan foto dan harga, negara, dan jenis wisata ----
   * Kotak kosong menampilkan tempat yang terakhir dibuka. Bisa dipilih dengan panah atas/bawah dan Enter. */
  var saran = { items: [], at: -1 };
  function rank(d, q) {
    var n = App.normalize(d.name), p = App.normalize(d.place), c = App.normalize(countryOf(d));
    if (n.indexOf(q) === 0) return 0;
    if (n.split(/[\s,&\/-]+/).some(function (w) { return w.indexOf(q) === 0; })) return 1;
    if (c.indexOf(q) === 0) return 2;
    if (p.indexOf(q) === 0) return 3;
    if (n.indexOf(q) !== -1 || p.indexOf(q) !== -1) return 4;
    return 5;
  }
  function mark(text, q) {
    var i = App.normalize(text).indexOf(q);
    // Huruf berdiakritik bisa mengubah panjang teks; bila begitu, tampilkan tanpa sorotan.
    if (!q || i === -1 || App.normalize(text).length !== text.length) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  function suggest() {
    var q = App.normalize(state.q).trim(), out = [], title = '';
    if (!q) {
      title = 'Terakhir dibuka';
      out = App.store.get('dilihat', []).map(function (id) { return App.byId(T.DESTINATIONS, id); }).filter(Boolean).slice(0, 5)
        .map(function (d) { return { kind: 'tempat', d: d }; });
    } else {
      var lands = {};
      T.DESTINATIONS.forEach(function (d) { var c = countryOf(d); if (App.normalize(c).indexOf(q) === 0) lands[c] = (lands[c] || 0) + 1; });
      Object.keys(lands).filter(function (c) { return lands[c] > 1; }).slice(0, 2).forEach(function (c) { out.push({ kind: 'negara', name: c, n: lands[c] }); });
      T.CATEGORIES.forEach(function (c) { if (App.normalize(c.name).indexOf(q) === 0) out.push({ kind: 'jenis', name: c.name, id: c.id, n: countIn(function (d) { return d.categories.indexOf(c.id) !== -1; }) }); });
      queryMatches().map(function (d, i) { return { d: d, r: rank(d, q), i: i }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; })
        .slice(0, 6).forEach(function (x) { out.push({ kind: 'tempat', d: x.d }); });
    }
    saran.items = out; saran.at = -1;
    if (!out.length) return closeSuggest();
    els.saran.innerHTML = (title ? '<p class="saran-title">' + title + '</p>' : '') + out.map(function (it, i) {
      var d = it.d;
      return '<div class="saran-item" role="option" id="saran-' + i + '" data-i="' + i + '" aria-selected="false">' +
        (d ? '<span class="photo">' + App.photo(d, { alt: '', widths: [250], sizes: '56px' }) + '</span>' : '<span class="saran-icon">' + App.icon(it.id || 'peta') + '</span>') +
        '<span class="saran-text"><span class="saran-name">' + mark(d ? d.name : it.name, q) + '</span><span class="saran-sub">' +
          (d ? mark(d.place, q) : it.n + ' destinasi') + '</span></span>' +
        (d ? '<span class="saran-price num">' + suggestPrice(d) + '</span>' : '') + '</div>';
    }).join('');
    els.saran.hidden = false;
    els.q.setAttribute('aria-expanded', 'true');
    els.q.removeAttribute('aria-activedescendant');
  }
  function suggestPrice(d) { var t = reachTotal(d); return t === null ? '' : App.rupiahShort(t); }
  function closeSuggest() {
    els.saran.hidden = true; saran.at = -1;
    els.q.setAttribute('aria-expanded', 'false'); els.q.removeAttribute('aria-activedescendant');
  }
  function moveSuggest(step) {
    if (els.saran.hidden) suggest();
    var n = saran.items.length; if (!n) return;
    saran.at = saran.at === -1 && step < 0 ? n - 1 : (saran.at + step + n) % n;
    els.saran.querySelectorAll('.saran-item').forEach(function (el, i) {
      el.setAttribute('aria-selected', String(i === saran.at));
      if (i === saran.at) { els.q.setAttribute('aria-activedescendant', el.id); el.scrollIntoView({ block: 'nearest' }); }
    });
  }
  function takeSuggest(i) {
    var it = saran.items[i]; if (!it) return;
    closeSuggest();
    if (it.d) {
      var el = els.saran.children[i + (els.saran.querySelector('.saran-title') ? 1 : 0)];
      App.goTo(it.d, el && el.querySelector('.photo'));
      return;
    }
    state.q = ''; state.wilayah = ''; state.daerah = ''; state.negara = ''; state.jenis = '';
    if (it.kind === 'negara') state.negara = it.name; else state.jenis = it.id;
    els.q.blur(); renderRegions(); update(); showResults();
  }
  function setupSuggest() {
    els.saran = document.getElementById('saran');
    els.q.addEventListener('focus', suggest);
    els.q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSuggest(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSuggest(-1); }
      else if (e.key === 'Enter' && saran.at !== -1 && !els.saran.hidden) { e.preventDefault(); takeSuggest(saran.at); }
      else if (e.key === 'Escape' && !els.saran.hidden) { e.preventDefault(); e.stopPropagation(); closeSuggest(); }
    });
    // pointerdown dicegah supaya kotak cari tidak kehilangan fokus sebelum ketukan selesai.
    els.saran.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') e.preventDefault(); });
    els.saran.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) takeSuggest(+b.getAttribute('data-i')); });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.finder-q')) closeSuggest(); });
    els.q.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== els.q && !els.saran.matches(':active')) closeSuggest(); }, 150); });
    // Tombol / di mana saja di beranda langsung membuka pencarian.
    document.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
      e.preventDefault(); els.q.scrollIntoView({ block: 'center' }); els.q.focus({ preventScroll: true });
    });
  }

  /* ---- Peta jangkauan: bola dunia dan penggeser budget ----
   * Angka dan grafiknya langsung dihitung di sini; bola dunianya (js/globe.js dan data/dunia.json) baru dimuat
   * saat bagian ini hampir terlihat. */
  var REACH_MAX = 50; // juta; nilai paling kanan berarti tanpa batas
  var EXTRA_COORDS = { BTH: [1.13, 104.05], KOE: [-10.17, 123.61], AMQ: [-3.7, 128.18], DJJ: [-2.53, 140.72] };
  var reach = { budget: 10, globe: null, pick: null, shown: [], ready: false };
  function originPoint() {
    var o = window.Darat && window.Darat.ORIGIN[plan.from];
    return { name: App.originName(plan.from), coords: o ? o.c : EXTRA_COORDS[plan.from] || [-6.2, 106.82] };
  }
  function reachTotal(d) { var e = est(d); return e && e.status !== 'none' ? e.total : null; }
  function reachable(d) {
    var t = reachTotal(d);
    return t !== null && (reach.budget >= REACH_MAX || t <= reach.budget * 1e6);
  }
  function renderReach() {
    if (!els.reachRange) return;
    var list = T.DESTINATIONS.filter(reachable), lands = {}, bins = [], i;
    list.forEach(function (d) { lands[countryOf(d)] = 1; });
    for (i = 0; i < REACH_MAX; i++) bins.push(0);
    T.DESTINATIONS.forEach(function (d) { var t = reachTotal(d); if (t !== null) bins[Math.min(REACH_MAX - 1, Math.max(0, Math.ceil(t / 1e6) - 1))]++; });
    var top = Math.max.apply(null, bins.slice(0, -1).concat(1));
    if (els.reachBars.children.length !== REACH_MAX) els.reachBars.innerHTML = bins.map(function () { return '<span></span>'; }).join('');
    bins.forEach(function (n, j) {
      var el = els.reachBars.children[j];
      el.style.transform = 'scaleY(' + (n ? Math.max(0.05, Math.min(1, n / top)) : 0).toFixed(3) + ')';
      el.classList.toggle('is-on', j < reach.budget);
    });
    var all = reach.budget >= REACH_MAX, loading = hasPrices() && !plan.data;
    els.reachRange.value = reach.budget;
    els.reachRange.style.setProperty('--at', ((reach.budget - 1) / (REACH_MAX - 1)).toFixed(4));
    els.reachRange.setAttribute('aria-valuetext', all ? 'Berapa saja' : reach.budget + ' juta rupiah');
    els.reachAmount.textContent = all ? 'Berapa saja' : 'Rp' + reach.budget + ' juta';
    var c = Object.keys(lands).length;
    els.reachCount.innerHTML = loading ? 'Memuat harga tiket dari ' + esc(App.originName(plan.from)) + '…' :
      list.length ? '<strong class="num">' + list.length + ' tempat</strong> di <strong class="num">' + c + ' negara</strong> terjangkau, sudah termasuk perjalanan pulang pergi.' :
        'Belum ada tempat dengan budget ini. Geser sedikit ke kanan.';
    els.reachShow.textContent = list.length ? 'Lihat ' + list.length + ' tempat' : 'Lihat semua tempat';
    els.reachRandom.disabled = !list.length;
    reach.list = list;
    if (reach.globe) lightUp();
  }
  function lightUp() {
    var on = {}; reach.list.forEach(function (d) { on[d.id] = 1; });
    reach.globe.setLit(function (id) { return !!on[id]; }, !reach.ready);
    if (reach.list.length) reach.ready = true;
  }
  function reachPrice(d) {
    var e = est(d);
    return !e || e.status === 'none' ? 'Harga tiket belum ada' : App.rupiahShort(e.total) + ' per orang, ' + d.days[0] + ' hari';
  }
  function pickPlace(d) {
    reach.pick = d;
    els.reachPick.innerHTML = '<a class="reach-card" href="destinasi.html?id=' + d.id + '"><span class="photo">' + App.photo(d, { alt: '', widths: [500], sizes: '120px' }) + '</span>' +
      '<span class="reach-card-text"><span class="reach-card-name">' + esc(d.name) + '</span><span class="reach-card-place">' + esc(d.place) + '</span>' +
      '<span class="reach-card-price num">' + reachPrice(d) + '</span></span>' + App.icon('panah') + '</a>';
    if (reach.globe) reach.globe.select(d.id);
  }
  function loadGlobe() {
    var box = document.getElementById('globe');
    var code = new Promise(function (ok, fail) {
      var s = document.createElement('script'); s.src = App.asset('js/globe.js'); s.onload = ok; s.onerror = fail; document.head.appendChild(s);
    });
    Promise.all([code, App.getJson('data/dunia.json')]).then(function (r) {
      reach.globe = window.Globe.mount(box, {
        places: T.DESTINATIONS, origin: originPoint(), world: r[1], bird: App.maskot('is-lively'),
        tip: function (id) { var d = App.byId(T.DESTINATIONS, id); return '<strong>' + esc(d.name) + '</strong><span class="num">' + reachPrice(d) + '</span>'; },
        onSelect: function (id) { pickPlace(App.byId(T.DESTINATIONS, id)); }
      });
      window.SinggahGlobe = reach.globe;
      box.classList.add('is-ready');
      // Bola berputar ke kota asal dan titik menyala begitu bagian ini benar-benar terlihat.
      var start = function () { reach.globe.intro(); setTimeout(lightUp, 900); if (reach.pick) reach.globe.select(reach.pick.id); };
      if (!('IntersectionObserver' in window)) return start();
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); start(); } }, { threshold: 0.35 });
      io.observe(box);
    }, function () { box.classList.add('is-failed'); });
  }
  function setupReach() {
    [['reachRange', 'reach-range'], ['reachAmount', 'reach-amount'], ['reachBars', 'reach-bars'], ['reachCount', 'reach-count'], ['reachPick', 'reach-pick'],
      ['reachShow', 'reach-show'], ['reachRandom', 'reach-random'], ['reachFrom', 'reach-from']].forEach(function (p) { els[p[0]] = document.getElementById(p[1]); });
    reach.budget = Math.min(REACH_MAX, state.anggaran || +App.store.get('jangkauan', 10) || 10);
    els.reachFrom.innerHTML = els.from.innerHTML;
    els.reachFrom.value = plan.from;
    els.reachFrom.addEventListener('change', function () { els.from.value = els.reachFrom.value; els.from.dispatchEvent(new Event('change')); });
    els.from.addEventListener('change', function () {
      els.reachFrom.value = els.from.value;
      reach.pick = null; els.reachPick.innerHTML = '';
      if (reach.globe) { reach.globe.select(null); reach.globe.setOrigin(originPoint(), true); }
    });
    var frame = 0;
    els.reachRange.addEventListener('input', function () {
      reach.budget = +els.reachRange.value;
      if (!frame) frame = requestAnimationFrame(function () { frame = 0; renderReach(); });
    });
    els.reachRange.addEventListener('change', function () { App.store.set('jangkauan', reach.budget); });
    els.reachShow.addEventListener('click', function () {
      state.anggaran = reach.budget >= REACH_MAX || !reach.list.length ? 0 : reach.budget;
      update(); showResults();
    });
    els.reachRandom.addEventListener('click', function () {
      // Hindari tempat yang baru saja muncul supaya tiap ketukan terasa baru.
      var pool = reach.list.filter(function (d) { return d.photo && reach.shown.indexOf(d.id) === -1; });
      if (!pool.length) { reach.shown = []; pool = reach.list; }
      var d = pool[Math.floor(Math.random() * pool.length)];
      reach.shown.push(d.id);
      pickPlace(d);
    });
    document.querySelector('.globe-zoom').addEventListener('click', function (e) {
      var b = e.target.closest('[data-zoom]'); if (b && reach.globe) reach.globe.zoomBy(+b.getAttribute('data-zoom'));
    });
    var sec = document.getElementById('jangkauan');
    if (!('IntersectionObserver' in window)) return loadGlobe();
    // Di HP bagian ini tepat di bawah hero. Supaya halaman terbuka secepat mungkin, bola dimuat setelah pengunjung mulai
    // bergerak, atau langsung bila memang sudah tampak di layar.
    var target = sec, done = false, MOVES = ['scroll', 'pointerdown', 'keydown'];
    var watch = function (margin) {
      var io = new IntersectionObserver(function (en) {
        if (!en[en.length - 1].isIntersecting) return;
        io.disconnect();
        if (!done) { done = true; loadGlobe(); }
      }, { rootMargin: margin });
      io.observe(target);
    };
    var moved = function () { MOVES.forEach(function (e) { window.removeEventListener(e, moved); }); watch('500px 0px'); };
    MOVES.forEach(function (e) { window.addEventListener(e, moved, { passive: true }); });
    watch('0px');
  }

  function clear(key) {
    if (key === 'all') { state.q = ''; state.wilayah = ''; state.daerah = ''; state.jenis = ''; state.negara = ''; state.simpan = false; state.anggaran = 0; }
    else if (key === 'q') state.q = '';
    else if (key === 'wilayah') { state.wilayah = ''; state.daerah = ''; }
    else if (key === 'daerah') state.daerah = '';
    else if (key === 'jenis') state.jenis = '';
    else if (key === 'negara') state.negara = '';
    else if (key === 'anggaran') state.anggaran = 0;
    else if (key === 'simpan') state.simpan = false;
    renderRegions();
    update();
  }

  function setupFinder() {
    var savedFrom = App.store.get('origin', 'CGK');
    var savedStyle = App.store.get('style', 'sedang');
    plan.style = App.byId(T.STYLES, savedStyle) ? savedStyle : 'sedang';
    if (P) {
      plan.from = P.ORIGINS.some(function (o) { return o[0] === savedFrom; }) ? savedFrom : 'CGK';
      els.from.innerHTML = P.ORIGINS.map(function (o) {
        return '<option value="' + o[0] + '"' + (o[0] === plan.from ? ' selected' : '') + '>' + esc(o[1].split(',')[0]) + '</option>';
      }).join('');
    } else els.from.closest('.finder-field').hidden = true;
    els.budget.innerHTML = '<option value="0">Berapa saja</option>' + BUDGETS.map(function (b) {
      return '<option value="' + b + '">Sampai Rp' + b + ' juta</option>';
    }).join('');
    els.style.innerHTML = T.STYLES.map(function (s) {
      return '<option value="' + s.id + '" title="' + esc(s.note) + '">' + esc(s.name) + '</option>';
    }).join('');

    els.from.addEventListener('change', function () { plan.from = els.from.value; App.store.set('origin', plan.from); loadPlanPrices(); });
    els.budget.addEventListener('change', function () { state.anggaran = +els.budget.value || 0; update(); });
    els.style.addEventListener('change', function () { plan.style = els.style.value; App.store.set('style', plan.style); estCache = {}; update(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ['q', 'areas', 'regions', 'cats', 'sort', 'grid', 'count', 'empty', 'savedOnly', 'rows', 'from', 'budget', 'style'].forEach(function (id) {
      els[id] = document.getElementById(id);
    });
    els.emptyTitle = els.empty.querySelector('h3');
    bindMore();
    renderCountries();
    document.getElementById('countries').addEventListener('click', function (e) {
      var b = e.target.closest('[data-negara]'); if (!b) return;
      state.negara = b.getAttribute('data-negara'); state.wilayah = ''; state.daerah = ''; renderRegions();
      update(); showResults();
    });
    els.emptyText = els.empty.querySelector('p');
    els.emptyBtn = els.empty.querySelector('button');
    els.regionRow = document.getElementById('region-row');
    els.status = document.getElementById('search-status');
    els.list = document.getElementById('daftar');
    els.active = document.getElementById('active-filters');

    readUrl();
    renderHero();
    renderMoods();
    els.areas.innerHTML = chipsHtml(AREAS, 'Semua', function (id) { return countIn(function (d) { return !id || T.areaOf(d) === id; }); });
    renderRegions();
    setupFinder();
    setupReach();
    setupSuggest();

    els.areas.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.wilayah = b.getAttribute('data-value'); state.daerah = ''; renderRegions(); update();
    });
    els.regions.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.daerah = b.getAttribute('data-value'); update();
    });
    els.cats.addEventListener('click', function (e) {
      var b = e.target.closest('.mood'); if (!b) return;
      var v = b.getAttribute('data-value');
      state.jenis = state.jenis === v ? '' : v;
      update();
      if (state.jenis) showResults();
    });
    els.active.addEventListener('click', function (e) {
      var b = e.target.closest('[data-clear]'); if (b) clear(b.getAttribute('data-clear'));
    });

    els.q.addEventListener('input', function () { state.q = els.q.value; writeUrl(); loadSearch(); suggest(); renderSoon(); });
    els.q.addEventListener('focus', loadSearch);
    if (state.q) loadSearch();
    els.sort.addEventListener('change', function () { state.urut = els.sort.value; update(); });
    els.savedOnly.addEventListener('click', function () { state.simpan = !state.simpan; update(); });
    els.emptyBtn.addEventListener('click', function () {
      if (els.emptyBtn.getAttribute('data-action') === 'widen') widenSearch(); else clear('all');
    });

    // Tombol Cari membawa ke hasil; bila kosong karena filter, lepas filternya dulu.
    document.getElementById('search-form').addEventListener('submit', function (e) {
      e.preventDefault();
      closeSuggest(); clearTimeout(soon);
      if (queryWords().length && !filtered().length && queryMatches().length) widenSearch();
      els.q.blur();
      showResults();
    });
    els.status.addEventListener('click', function (e) {
      var b = e.target.closest('[data-action]'); if (!b) return;
      if (b.getAttribute('data-action') === 'widen') widenSearch();
      showResults();
    });

    // Deretan rekomendasi: geser dengan tombol, "Lihat semua" menerapkan urutan atau wilayahnya.
    els.rows.addEventListener('click', function (e) {
      var nav = e.target.closest('.row-nav');
      if (nav) {
        var track = nav.closest('.row').querySelector('.row-track');
        track.scrollBy({ left: +nav.getAttribute('data-dir') * track.clientWidth * 0.85, behavior: 'smooth' });
        return;
      }
      var more = e.target.closest('.link-more');
      if (more) {
        var r = ROWS.filter(function (x) { return x.id === more.getAttribute('data-row'); })[0];
        if (r.more.urut) state.urut = r.more.urut;
        if (r.more.wilayah) { state.wilayah = r.more.wilayah; state.daerah = ''; renderRegions(); }
        if (r.more.negara) state.negara = r.more.negara;
        if (r.more.jenis) state.jenis = r.more.jenis;
        update();
        showResults();
      }
    });

    function onSave(e) {
      var f = e.target.closest('.card-flip, .card-unflip');
      if (f) {
        var c = f.closest('.card'), on = f.classList.contains('card-flip');
        if (on) document.querySelectorAll('.card.is-flipped').forEach(function (x) { if (x !== c) flipCard(x, false); });
        flipCard(c, on);
        return;
      }
      var b = e.target.closest('.save-btn'); if (!b) return;
      var id = b.getAttribute('data-id'), now = App.saved.toggle(id), d = App.byId(T.DESTINATIONS, id);
      document.querySelectorAll('.save-btn[data-id="' + id + '"]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(now));
        x.title = now ? 'Hapus dari tersimpan' : 'Simpan';
        x.classList.remove('is-pop'); void x.offsetWidth; if (now) x.classList.add('is-pop');
      });
      toast(now ? '<strong>' + esc(d.name) + '</strong> disimpan. Lihat di menu Tersimpan.' : esc(d.name) + ' dihapus dari Tersimpan.');
      if (state.simpan && !now) render();
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { var c = document.querySelector('.card.is-flipped'); if (c) flipCard(c, false); }
    });
    els.grid.addEventListener('click', onSave);
    els.rows.addEventListener('click', onSave);
    document.addEventListener('saved-change', function (e) { if (!e.detail.id) render(); });

    // Tautan "Tersimpan" di header membuka filter tersimpan tanpa memuat ulang.
    var navSaved = document.querySelector('[data-nav-saved]');
    if (navSaved) navSaved.addEventListener('click', function (e) {
      e.preventDefault(); state.simpan = true; update(); showResults();
    });

    update();
    loadPlanPrices();
    if (location.hash === '#daftar' && activeFilters()) setTimeout(showResults, 50);
  });
})();
