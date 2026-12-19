/* Halaman depan: daftar destinasi dengan pencarian, filter, urutan, dan filter tersimpan. */
(function () {
  'use strict';

  var T = window.TRAVEL, App = window.App;
  var state = { q: '', pulau: '', jenis: '', urut: 'pilihan', simpan: false };

  var els = {};

  function readUrl() {
    var p = new URLSearchParams(location.search);
    state.q = p.get('q') || '';
    state.pulau = App.byId(T.REGIONS, p.get('pulau')) ? p.get('pulau') : '';
    state.jenis = App.byId(T.CATEGORIES, p.get('jenis')) ? p.get('jenis') : '';
    state.urut = ['pilihan', 'nama', 'biaya', 'durasi'].indexOf(p.get('urut')) !== -1 ? p.get('urut') : 'pilihan';
    state.simpan = p.get('simpan') === '1';
  }

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.pulau) p.set('pulau', state.pulau);
    if (state.jenis) p.set('jenis', state.jenis);
    if (state.urut !== 'pilihan') p.set('urut', state.urut);
    if (state.simpan) p.set('simpan', '1');
    var qs = p.toString();
    history.replaceState(null, '', qs ? '?' + qs : location.pathname);
  }

  function chips(container, items, key, allLabel) {
    var html = '<button type="button" class="chip" data-value="">' + allLabel + '</button>';
    items.forEach(function (it) {
      html += '<button type="button" class="chip" data-value="' + it.id + '">' + App.esc(it.name) + '</button>';
    });
    container.innerHTML = html;
    container.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      state[key] = b.getAttribute('data-value');
      update();
    });
  }

  function syncChips(container, value) {
    container.querySelectorAll('.chip').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === value));
    });
  }

  function haystack(d) {
    var region = App.byId(T.REGIONS, d.region);
    return App.normalize([
      d.name, d.place, d.tagline, d.summary, region ? region.name : '',
      d.categories.map(function (c) { var x = App.byId(T.CATEGORIES, c); return x ? x.name : ''; }).join(' '),
      d.highlights.map(function (h) { return h.title; }).join(' ')
    ].join(' '));
  }

  function filtered() {
    var words = App.normalize(state.q).split(/\s+/).filter(Boolean);
    var savedIds = App.saved.list();
    var list = T.DESTINATIONS.filter(function (d) {
      if (state.pulau && d.region !== state.pulau) return false;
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
      '<div class="card-media">' + Scene.render(d) + '</div>' +
      '<button type="button" class="save-btn" data-id="' + d.id + '" aria-pressed="' + isSaved + '" aria-label="Simpan ' + App.esc(d.name) + '" title="' + (isSaved ? 'Hapus dari tersimpan' : 'Simpan') + '">' + App.SAVE_ICON + '</button>' +
      '<div class="card-body">' +
        '<p class="card-place">' + App.esc(d.place) + '</p>' +
        '<h2 class="card-title"><a href="destinasi.html?id=' + d.id + '">' + App.esc(d.name) + '</a></h2>' +
        '<p class="card-tagline">' + App.esc(d.tagline) + '</p>' +
        '<ul class="card-meta">' +
          '<li><span class="visually-hidden">Waktu terbaik: </span>' + App.esc(d.bestTime) + '</li>' +
          '<li>' + App.daysLabel(d.days) + '</li>' +
          '<li>mulai ' + App.rupiahShort(d.cost.hemat) + '/hari</li>' +
        '</ul>' +
      '</div>' +
    '</article>';
  }

  function activeFilters() {
    return !!(state.q.trim() || state.pulau || state.jenis || state.simpan);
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
        'Coba kata lain, atau longgarkan filter pulau dan jenis wisata.';
      els.emptyBtn.textContent = savedEmpty ? 'Lihat semua destinasi' : 'Hapus semua filter';
    }
    els.empty.hidden = list.length !== 0;
  }

  function update() {
    syncChips(els.regions, state.pulau);
    syncChips(els.cats, state.jenis);
    els.sort.value = state.urut;
    els.savedOnly.setAttribute('aria-pressed', String(state.simpan));
    if (els.q.value !== state.q) els.q.value = state.q;
    writeUrl();
    render();
  }

  function clearAll() {
    state.q = ''; state.pulau = ''; state.jenis = ''; state.simpan = false;
    update();
    els.q.focus();
  }

  document.addEventListener('DOMContentLoaded', function () {
    ['q', 'regions', 'cats', 'sort', 'grid', 'count', 'reset', 'empty', 'savedOnly'].forEach(function (id) {
      els[id] = document.getElementById(id);
    });
    els.emptyTitle = els.empty.querySelector('h2');
    els.emptyText = els.empty.querySelector('p');
    els.emptyBtn = els.empty.querySelector('button');

    readUrl();
    chips(els.regions, T.REGIONS, 'pulau', 'Semua pulau');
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
