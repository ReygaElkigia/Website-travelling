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
    state.anggaran = BUDGETS.indexOf(+p.get('anggaran')) !== -1 ? +p.get('anggaran') : 0;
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
      if (queryWords().length) render();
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

  function render() {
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
    els.budget.value = String(state.anggaran);
    els.style.value = plan.style;
    els.sort.value = state.urut;
    els.savedOnly.setAttribute('aria-pressed', String(state.simpan));
    if (els.q.value !== state.q) els.q.value = state.q;
    writeUrl();
    render();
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

    els.q.addEventListener('input', function () { state.q = els.q.value; writeUrl(); loadSearch(); render(); });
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
