/* Fungsi bersama: tema terang/gelap, penyimpanan di browser, daftar destinasi tersimpan, format rupiah. */
(function (global) {
  'use strict';

  var store = {
    get: function (key, fallback) {
      try {
        var v = localStorage.getItem('sg:' + key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem('sg:' + key, JSON.stringify(value)); } catch (e) { /* mode privat */ }
    }
  };

  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme);
    else document.documentElement.removeAttribute('data-theme');
  }

  function currentTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  applyTheme(store.get('theme', null));

  /* ---- Destinasi tersimpan ---- */
  var saved = {
    list: function () {
      var ids = store.get('saved', []);
      return Array.isArray(ids) ? ids : [];
    },
    has: function (id) { return saved.list().indexOf(id) !== -1; },
    toggle: function (id) {
      var ids = saved.list(), i = ids.indexOf(id);
      if (i === -1) ids.push(id); else ids.splice(i, 1);
      store.set('saved', ids);
      document.dispatchEvent(new CustomEvent('saved-change', { detail: { id: id, saved: i === -1 } }));
      return i === -1;
    }
  };

  function syncSavedCount() {
    var count = saved.list().filter(function (id) {
      return global.TRAVEL && global.TRAVEL.DESTINATIONS.some(function (d) { return d.id === id; });
    }).length;
    document.querySelectorAll('[data-saved-count]').forEach(function (el) {
      el.textContent = count;
      el.hidden = count === 0;
    });
  }

  /* ---- Format ---- */
  function rupiah(v) {
    return 'Rp' + Math.round(v).toLocaleString('id-ID');
  }

  function rupiahShort(v) {
    if (v >= 1000000) return 'Rp' + (Math.round(v / 100000) / 10).toLocaleString('id-ID') + ' jt';
    return 'Rp' + Math.round(v / 1000) + ' rb';
  }

  function daysLabel(days) {
    return days[0] === days[1] ? days[0] + ' hari' : days[0] + '–' + days[1] + ' hari';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function normalize(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* Ikon simpan (bookmark) dipakai di kartu dan halaman detail. */
  var SAVE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/></svg>';

  function initShell() {
    var year = document.querySelector('[data-year]');
    if (year) year.textContent = new Date().getFullYear();

    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var sync = function () {
        var dark = currentTheme() === 'dark';
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('aria-label', dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
        btn.title = btn.getAttribute('aria-label');
      };
      btn.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        store.set('theme', next);
        sync();
      });
      sync();
    }

    syncSavedCount();
    document.addEventListener('saved-change', syncSavedCount);
    // Sinkron jika daftar tersimpan diubah di tab lain.
    global.addEventListener('storage', function (e) {
      if (e.key === 'sg:saved') {
        syncSavedCount();
        document.dispatchEvent(new CustomEvent('saved-change', { detail: {} }));
      }
    });
  }

  global.App = {
    store: store, saved: saved, rupiah: rupiah, rupiahShort: rupiahShort, daysLabel: daysLabel,
    esc: esc, normalize: normalize, byId: byId, SAVE_ICON: SAVE_ICON
  };
  document.addEventListener('DOMContentLoaded', initShell);
})(this);
