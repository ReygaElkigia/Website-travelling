/* Halaman depan: daftar destinasi dengan pencarian, filter, urutan, dan filter tersimpan. */
(function () {
  'use strict';

  var T = window.TRAVEL, App = window.App;
  var state = { q: '', wilayah: '', daerah: '', jenis: '', urut: 'pilihan', simpan: false };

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
  }

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.wilayah) p.set('wilayah', state.wilayah);
    if (state.daerah) p.set('daerah', state.daerah);
    if (state.jenis) p.set('jenis', state.jenis);
    if (state.urut !== 'pilihan') p.set('urut', state.urut);
    if (state.simpan) p.set('simpan', '1');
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

  function filtered() {
    var words = App.normalize(state.q).split(/\s+/).filter(Boolean);
    var savedIds = App.saved.list();
    var list = T.DESTINATIONS.filter(function (d) {
      if (state.wilayah && T.areaOf(d) !== state.wilayah) return false;
      if (state.daerah && d.region !== state.daerah) return false;
      if (state.jenis && d.categories.indexOf(state.jenis) === -1) return false;
      if (state.simpan && savedIds.indexOf(d.id) === -1) return false;
      if (words.length) {
        var h = haystack(d);
        return words.every(function (w) { return h.indexOf(w) !== -1; });
      }
      return true;
    });
    if (state.urut === 'nama') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
    if (state.urut === 'biaya') list.sort(function (a, b) { return a.cost.hemat - b.cost.hemat; });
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
          '<li class="cost"><span class="visually-hidden">Biaya: </span>dari ' + App.rupiahShort(d.cost.hemat) + '/hari</li>' +
          '<li><span class="visually-hidden">Waktu terbaik: </span>' + App.esc(d.bestTime.split(',')[0]) + '</li>' +
        '</ul>' +
      '</div>' +
    '</article>';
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
    return !!(state.q.trim() || state.wilayah || state.jenis || state.simpan);
  }

  function render() {
    var list = filtered();
    els.grid.innerHTML = list.map(card).join('');
    els.grid.hidden = list.length === 0;

    var total = T.DESTINATIONS.length;
    els.count.textContent = list.length === total ? total + ' destinasi' :
      list.length + ' dari ' + total + ' destinasi';
    els.reset.hidden = !activeFilters();

    if (list.length === 0) {
      var savedEmpty = state.simpan && App.saved.list().length === 0;
      els.emptyTitle.textContent = savedEmpty ? 'Belum ada destinasi tersimpan' : 'Tidak ada destinasi yang cocok';
      els.emptyText.textContent = savedEmpty ?
        'Tekan ikon simpan di kartu destinasi untuk mengumpulkan tempat yang ingin kamu kunjungi.' :
        'Coba kata lain, atau longgarkan filter wilayah dan jenis wisata.';
      els.emptyBtn.textContent = savedEmpty ? 'Lihat semua destinasi' : 'Hapus semua filter';
    }
    els.empty.hidden = list.length !== 0;
  }

  function update() {
    syncChips(els.areas, state.wilayah);
    syncChips(els.regions, state.daerah);
    syncChips(els.cats, state.jenis);
    els.sort.value = state.urut;
    els.savedOnly.setAttribute('aria-pressed', String(state.simpan));
    if (els.q.value !== state.q) els.q.value = state.q;
    writeUrl();
    render();
  }

  function clearAll() {
    state.q = ''; state.wilayah = ''; state.daerah = ''; state.jenis = ''; state.simpan = false;
    renderRegions();
    update();
    els.q.focus();
  }

  document.addEventListener('DOMContentLoaded', function () {
    ['q', 'areas', 'regions', 'cats', 'sort', 'grid', 'count', 'reset', 'empty', 'savedOnly'].forEach(function (id) {
      els[id] = document.getElementById(id);
    });
    els.emptyTitle = els.empty.querySelector('h2');
    els.emptyText = els.empty.querySelector('p');
    els.emptyBtn = els.empty.querySelector('button');
    els.regionRow = document.getElementById('region-row');

    readUrl();
    chips(els.areas, AREAS, 'wilayah', 'Semua', true);
    renderFeature();
    chips(els.regions, [], 'daerah', '');
    renderRegions();
    chips(els.cats, T.CATEGORIES, 'jenis', 'Semua jenis');

    els.q.addEventListener('input', function () { state.q = els.q.value; writeUrl(); render(); });
    els.sort.addEventListener('change', function () { state.urut = els.sort.value; update(); });
    els.savedOnly.addEventListener('click', function () { state.simpan = !state.simpan; update(); });
    els.reset.addEventListener('click', clearAll);
    els.emptyBtn.addEventListener('click', clearAll);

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
  });
})();
