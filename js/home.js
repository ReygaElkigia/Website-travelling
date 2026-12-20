/* Halaman depan: daftar destinasi dengan pencarian, filter, urutan, dan filter tersimpan. */
(function () {
  'use strict';

  var T = window.TRAVEL, App = window.App;
  var state = { q: '', wilayah: '', daerah: '', jenis: '', urut: 'pilihan', simpan: false, anggaran: 0 };

  // Perkiraan biaya per orang termasuk tiket: kota asal dan gaya disimpan bersama halaman detail.
  var P = window.Pesan;
  var BUDGETS = [5, 10, 20, 35]; // juta rupiah per orang
  var plan = { from: 'CGK', style: 'sedang', data: null };
  var today = P ? P.isoDate(new Date()) : '';
  var estCache = {};
  function est(d) {
    if (!P) return null;
    var key = d.id;
    if (!estCache[key]) estCache[key] = P.estimate(d, App.byId(T.STYLES, plan.style), d.days[0], plan.data, plan.from, today);
    return estCache[key];
  }
  function loadPlanPrices() {
    plan.data = null; estCache = {};
    if (!P || P.PRICE_ORIGINS.indexOf(plan.from) === -1) { render(); return; }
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
    if (state.urut !== 'pilihan') p.set('urut', state.urut);
    if (state.simpan) p.set('simpan', '1');
    if (state.anggaran) p.set('anggaran', state.anggaran);
    var qs = p.toString();
    history.replaceState(null, '', qs ? '?' + qs : location.pathname);
  }

  function countIn(areaId) {
    return T.DESTINATIONS.filter(function (d) { return !areaId || T.areaOf(d) === areaId; }).length;
  }

  function chipsHtml(items, allLabel, withCount) {
    function c(id) { return withCount ? '<span class="count" aria-hidden="true">' + countIn(id) + '</span>' : ''; }
    var html = '<button type="button" class="chip" data-value="">' + allLabel + c('') + '</button>';
    items.forEach(function (it) {
      html += '<button type="button" class="chip" data-value="' + it.id + '">' + App.esc(it.name) + c(it.id) + '</button>';
    });
    return html;
  }

  function chips(container, items, key, allLabel, withCount) {
    container.innerHTML = chipsHtml(items, allLabel, withCount);
    container.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      state[key] = b.getAttribute('data-value');
      if (key === 'wilayah') { state.daerah = ''; renderRegions(); }
      update();
    });
  }

  function renderRegions() {
    var list = REGIONS.filter(function (r) { return r.area === state.wilayah; });
    els.regionRow.hidden = !state.wilayah || list.length < 2;
    var area = App.byId(AREAS, state.wilayah);
    els.regions.innerHTML = chipsHtml(list, 'Semua ' + (area ? area.name : ''));
  }

  function syncChips(container, value) {
    container.querySelectorAll('.chip').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === value));
    });
  }

  function haystack(d) {
    var region = App.byId(T.REGIONS, d.region), area = App.byId(T.AREAS, T.areaOf(d));
    return App.normalize([
      d.name, d.place, d.country || '', d.tagline, d.summary, region ? region.name : '', area ? area.name : '',
      d.categories.map(function (c) { var x = App.byId(T.CATEGORIES, c); return x ? x.name : ''; }).join(' '),
      d.highlights.map(function (h) { return h.title; }).join(' ')
    ].join(' '));
  }

  function queryWords() {
    return App.normalize(state.q).split(/\s+/).filter(Boolean);
  }

  function matchesQuery(d, words) {
    if (!words.length) return true;
    var h = haystack(d);
    return words.every(function (w) { return h.indexOf(w) !== -1; });
  }

  // Destinasi yang cocok dengan kata kunci saja, tanpa filter wilayah, jenis, atau tersimpan.
  function queryMatches() {
    var words = queryWords();
    return words.length ? T.DESTINATIONS.filter(function (d) { return matchesQuery(d, words); }) : [];
  }

  function filtered() {
    var words = queryWords();
    var savedIds = App.saved.list();
    var list = T.DESTINATIONS.filter(function (d) {
      if (state.wilayah && T.areaOf(d) !== state.wilayah) return false;
      if (state.daerah && d.region !== state.daerah) return false;
      if (state.jenis && d.categories.indexOf(state.jenis) === -1) return false;
      if (state.simpan && savedIds.indexOf(d.id) === -1) return false;
      if (state.anggaran) {
        var e = est(d);
        if (!e || e.status === 'none' || e.total > state.anggaran * 1e6) return false;
      }
      return matchesQuery(d, words);
    });
    if (state.urut === 'nama') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
    if (state.urut === 'biaya') list.sort(function (a, b) {
      var x = est(a), y = est(b);
      if (!x || !y) return a.cost.hemat - b.cost.hemat;
      // Yang belum punya harga tiket ditaruh setelah yang sudah lengkap.
      return (x.status === 'none') - (y.status === 'none') || x.total - y.total;
    });
    if (state.urut === 'durasi') list.sort(function (a, b) { return a.days[0] - b.days[0] || a.days[1] - b.days[1]; });
    return list;
  }

  function card(d) {
    var isSaved = App.saved.has(d.id);
    return '<article class="card">' +
      '<div class="card-media photo">' + App.photo(d, { alt: '', widths: [500, 960], sizes: '(min-width: 1040px) 400px, (min-width: 640px) 50vw, 100vw' }) + App.route(d, 'tag') + '</div>' +
      '<button type="button" class="save-btn" data-id="' + d.id + '" aria-pressed="' + isSaved + '" aria-label="Simpan ' + App.esc(d.name) + '" title="' + (isSaved ? 'Hapus dari tersimpan' : 'Simpan') + '">' + App.SAVE_ICON + '</button>' +
      '<div class="card-body">' +
        '<p class="card-place">' + App.esc(d.place) + '</p>' +
        '<h2 class="card-title"><a href="destinasi.html?id=' + d.id + '">' + App.esc(d.name) + '</a></h2>' +
        '<p class="card-tagline">' + App.esc(d.tagline) + '</p>' +
        '<ul class="card-meta">' +
          '<li><span class="visually-hidden">Durasi ideal: </span>' + App.daysLabel(d.days) + '</li>' +
          '<li><span class="visually-hidden">Waktu terbaik: </span>' + App.esc(d.bestTime.split(',')[0]) + '</li>' +
        '</ul>' +
        costLine(d) +
      '</div>' +
    '</article>';
  }

  function costLine(d) {
    var e = est(d);
    if (!e) return '<p class="card-cost"><span class="visually-hidden">Biaya: </span>dari ' + App.rupiahShort(d.cost.hemat) + '/hari</p>';
    var days = d.days[0] + ' hari';
    var note = e.status === 'ok' ? days + ', termasuk tiket' + (e.alt ? ' ke ' + e.alt.code : '') :
      e.status === 'same' ? days + ', tanpa tiket pesawat' :
      days + (plan.data || P.PRICE_ORIGINS.indexOf(plan.from) === -1 ? ', belum termasuk tiket' : ', memuat tiket…');
    return '<p class="card-cost"><span class="visually-hidden">Perkiraan biaya per orang: </span><strong>' + App.rupiahShort(e.total) + '</strong>' +
      '<span> per orang · ' + note + '</span></p>';
  }

  // Satu destinasi berfoto ditampilkan besar di hero, berganti setiap hari.
  function renderFeature() {
    var withPhoto = T.DESTINATIONS.filter(function (d) { return d.photo; });
    var feature = document.getElementById('feature');
    var facts = document.getElementById('hero-facts');
    var countries = {};
    T.DESTINATIONS.forEach(function (d) { countries[d.country || 'Indonesia'] = 1; });
    facts.innerHTML = '<span class="num">' + T.DESTINATIONS.length + ' destinasi</span><span class="num">' + Object.keys(countries).length + ' negara</span><span>' + AREAS.length + ' wilayah</span>';
    if (!withPhoto.length) { feature.hidden = true; return; }
    var day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
    var d = withPhoto[day % withPhoto.length];
    feature.href = 'destinasi.html?id=' + d.id;
    feature.setAttribute('aria-label', d.name + ', ' + d.place + '. Buka panduan');
    feature.innerHTML = '<span class="photo">' + App.photo(d, { alt: '', widths: [960, 1280], sizes: '(min-width: 960px) 58vw, 100vw', eager: true }) + '</span>' +
      App.route(d, 'tag') +
      '<span class="feature-text"><span class="feature-place">' + App.esc(d.place) + '</span>' +
      '<span class="feature-name">' + App.esc(d.name) + '</span></span>';
  }

  function activeFilters() {
    return !!(state.q.trim() || state.wilayah || state.jenis || state.simpan || state.anggaran);
  }

  function joinNames(names) {
    return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' dan ' + names[names.length - 1];
  }

  // "di Asia" bila hanya wilayah yang membatasi, selain itu "dengan filter ini".
  function filterLabel() {
    var area = App.byId(AREAS, state.wilayah), region = App.byId(REGIONS, state.daerah);
    if ((area || region) && !state.jenis && !state.simpan && !state.anggaran) return 'di ' + (region || area).name;
    return 'dengan filter ini';
  }

  function areaNames(list) {
    var seen = [];
    list.forEach(function (d) {
      var a = App.byId(AREAS, T.areaOf(d));
      if (a && seen.indexOf(a.name) === -1) seen.push(a.name);
    });
    return joinNames(seen);
  }

  // Ringkasan hasil tepat di bawah kotak pencarian, karena daftar kartu ada jauh di bawah.
  function renderSearchStatus(list, wider) {
    var searching = !!queryWords().length;
    els.facts.hidden = searching;
    els.status.hidden = !searching;
    if (!searching) { els.status.innerHTML = ''; return; }
    var html;
    if (list.length) {
      html = '<span>' + list.length + ' destinasi cocok</span>' +
        '<button type="button" class="link-btn" data-action="show">Lihat hasil</button>';
    } else if (wider.length) {
      html = '<span>Tidak ada ' + filterLabel() + '. Ada ' + wider.length + ' di ' + App.esc(areaNames(wider)) + '.</span>' +
        '<button type="button" class="link-btn" data-action="widen">Tampilkan</button>';
    } else {
      html = '<span>Tidak ada yang cocok. Coba nama tempat, negara, atau jenis wisata lain.</span>';
    }
    els.status.innerHTML = html;
  }

  function render() {
    var list = filtered();
    var wider = list.length ? [] : queryMatches();
    els.grid.innerHTML = list.map(card).join('');
    els.grid.hidden = list.length === 0;

    var total = T.DESTINATIONS.length;
    els.count.textContent = (list.length === total ? total + ' destinasi' : list.length + ' dari ' + total + ' destinasi') +
      (state.anggaran ? ' sampai ' + state.anggaran + ' juta per orang, termasuk tiket' +
        (!P || P.PRICE_ORIGINS.indexOf(plan.from) === -1 ? '. Harga tiket baru tersedia dari ' + P.priceOriginNames() + ', jadi hanya destinasi di kota asalmu yang ikut' :
          plan.data ? '' : ' (memuat harga tiket…)') : '');
    if (state.anggaran && plan.data) {
      var unknown = T.DESTINATIONS.filter(function (d) { var e = est(d); return e && e.status === 'none'; }).length;
      if (unknown) els.count.textContent += '. ' + unknown + ' destinasi tanpa harga tiket tidak ikut disaring';
    }
    els.reset.hidden = !activeFilters();

    if (list.length === 0) {
      var savedEmpty = state.simpan && App.saved.list().length === 0;
      var widen = !savedEmpty && wider.length > 0;
      els.emptyTitle.textContent = savedEmpty ? 'Belum ada destinasi tersimpan' :
        widen ? 'Tidak ada ' + filterLabel() : 'Tidak ada destinasi yang cocok';
      els.emptyText.textContent = savedEmpty ?
        'Tekan ikon simpan di kartu destinasi untuk mengumpulkan tempat yang ingin kamu kunjungi.' :
        widen ? 'Ada ' + wider.length + ' destinasi yang cocok dengan “' + state.q.trim() + '” di ' + areaNames(wider) + '.' :
        'Coba kata lain, atau longgarkan filter wilayah dan jenis wisata.';
      els.emptyBtn.textContent = savedEmpty ? 'Lihat semua destinasi' :
        widen ? 'Tampilkan ' + wider.length + ' hasil' : 'Hapus semua filter';
      els.emptyBtn.setAttribute('data-action', widen ? 'widen' : 'clear');
    }
    els.empty.hidden = list.length !== 0;
    renderSearchStatus(list, wider);
  }

  function showResults() {
    els.list.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Lepas filter wilayah, jenis, dan tersimpan, tetapi pertahankan kata kunci.
  function widenSearch() {
    state.wilayah = ''; state.daerah = ''; state.jenis = ''; state.simpan = false; state.anggaran = 0;
    renderRegions();
    update();
  }

  function update() {
    syncChips(els.areas, state.wilayah);
    syncChips(els.regions, state.daerah);
    syncChips(els.cats, state.jenis);
    if (els.budgets) syncChips(els.budgets, String(state.anggaran || ''));
    if (els.styles) syncChips(els.styles, plan.style);
    els.sort.value = state.urut;
    els.savedOnly.setAttribute('aria-pressed', String(state.simpan));
    if (els.q.value !== state.q) els.q.value = state.q;
    writeUrl();
    render();
  }

  function clearAll() {
    state.q = ''; state.wilayah = ''; state.daerah = ''; state.jenis = ''; state.simpan = false; state.anggaran = 0;
    renderRegions();
    update();
    els.q.focus();
  }

  function setupPlan() {
    els.from = document.getElementById('from');
    els.styles = document.getElementById('styles');
    els.budgets = document.getElementById('budgets');
    if (!P) { els.budgets.closest('.filter-row').hidden = true; els.from.closest('.filter-row').hidden = true; return; }
    var savedFrom = App.store.get('origin', 'CGK');
    plan.from = P.ORIGINS.some(function (o) { return o[0] === savedFrom; }) ? savedFrom : 'CGK';
    var savedStyle = App.store.get('style', 'sedang');
    plan.style = App.byId(T.STYLES, savedStyle) ? savedStyle : 'sedang';
    els.from.innerHTML = P.ORIGINS.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === plan.from ? ' selected' : '') + '>Dari ' + App.esc(o[1].split(',')[0]) + '</option>';
    }).join('');
    els.styles.innerHTML = T.STYLES.map(function (s) {
      return '<button type="button" class="chip" data-value="' + s.id + '">' + App.esc(s.name) + '</button>';
    }).join('');
    els.budgets.innerHTML = '<button type="button" class="chip" data-value="">Semua</button>' + BUDGETS.map(function (b) {
      return '<button type="button" class="chip" data-value="' + b + '">Sampai ' + b + ' jt</button>';
    }).join('');
    els.from.addEventListener('change', function () {
      plan.from = els.from.value; App.store.set('origin', plan.from); loadPlanPrices();
    });
    els.styles.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      plan.style = b.getAttribute('data-value'); App.store.set('style', plan.style); estCache = {}; update();
    });
    els.budgets.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      state.anggaran = +b.getAttribute('data-value') || 0; update();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ['q', 'areas', 'regions', 'cats', 'sort', 'grid', 'count', 'reset', 'empty', 'savedOnly'].forEach(function (id) {
      els[id] = document.getElementById(id);
    });
    els.emptyTitle = els.empty.querySelector('h2');
    els.emptyText = els.empty.querySelector('p');
    els.emptyBtn = els.empty.querySelector('button');
    els.regionRow = document.getElementById('region-row');
    els.facts = document.getElementById('hero-facts');
    els.status = document.getElementById('search-status');
    els.list = document.getElementById('daftar');

    readUrl();
    chips(els.areas, AREAS, 'wilayah', 'Semua', true);
    renderFeature();
    chips(els.regions, [], 'daerah', '');
    renderRegions();
    chips(els.cats, T.CATEGORIES, 'jenis', 'Semua jenis');
    setupPlan();

    els.q.addEventListener('input', function () { state.q = els.q.value; writeUrl(); render(); });
    els.sort.addEventListener('change', function () { state.urut = els.sort.value; update(); });
    els.savedOnly.addEventListener('click', function () { state.simpan = !state.simpan; update(); });
    els.reset.addEventListener('click', clearAll);
    els.emptyBtn.addEventListener('click', function () {
      if (els.emptyBtn.getAttribute('data-action') === 'widen') widenSearch();
      else clearAll();
    });

    // Enter di kotak pencarian membawa ke hasil; bila kosong karena filter, lepas filternya dulu.
    document.getElementById('search-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!queryWords().length) return;
      if (!filtered().length && queryMatches().length) widenSearch();
      els.q.blur();
      showResults();
    });
    els.status.addEventListener('click', function (e) {
      var b = e.target.closest('[data-action]');
      if (!b) return;
      if (b.getAttribute('data-action') === 'widen') widenSearch();
      showResults();
    });

    els.grid.addEventListener('click', function (e) {
      var b = e.target.closest('.save-btn');
      if (!b) return;
      var now = App.saved.toggle(b.getAttribute('data-id'));
      b.setAttribute('aria-pressed', String(now));
      b.title = now ? 'Hapus dari tersimpan' : 'Simpan';
      if (state.simpan && !now) render();
    });
    document.addEventListener('saved-change', function (e) {
      if (!e.detail.id) render(); // perubahan dari tab lain
    });

    // Tautan "Tersimpan" di header membuka filter tersimpan tanpa memuat ulang.
    var navSaved = document.querySelector('[data-nav-saved]');
    if (navSaved) navSaved.addEventListener('click', function (e) {
      e.preventDefault();
      state.simpan = true;
      update();
      document.getElementById('daftar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    update();
    loadPlanPrices();
  });
})();
