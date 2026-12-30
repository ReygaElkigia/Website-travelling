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

  /* ---- Format ----
   * Disusun sendiri, bukan lewat toLocaleString, karena dipanggil ribuan kali dan toLocaleString lambat di HP. */
  function rupiah(v) {
    return 'Rp' + String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '.');
  }

  function rupiahShort(v) {
    if (v >= 1000000) return rupiah(Math.floor(Math.round(v / 100000) / 10)) + (Math.round(v / 100000) % 10 ? ',' + Math.round(v / 100000) % 10 : '') + ' jt';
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

  /* ---- Maskot ----
   * Lala si burung layang-layang: burung pengembara yang singgah di banyak tempat. Gerakannya diatur di CSS
   * (.maskot) dan berhenti bila pengguna memilih mengurangi animasi. Salinan statisnya ada di logo tiap halaman. */
  var MASKOT = '<g class="m-body"><path d="M18.5 34.5 1.5 31.8l14.6 7.6zM18 39.5 3 51.5l15.8-8.6z" fill="#0b4f45"/><ellipse cx="32" cy="35" rx="17.5" ry="15.5" fill="#0f6e5f"/><path d="M26.5 41.5c2-7 9.5-10.5 16-9 4.4 1 7 4.6 6.6 8.4-.6 6-7 9.6-13.4 9.6-5.6 0-10.3-3.4-9.2-9z" fill="#fbf1dc"/><ellipse cx="45.6" cy="35.6" rx="2.5" ry="1.6" fill="#f09a80" opacity=".85"/><g class="m-eye"><circle cx="41" cy="29" r="4.4" fill="#fff"/><circle cx="42" cy="29.3" r="2.6" fill="#1f1b16"/><circle cx="42.9" cy="28.2" r=".9" fill="#fff"/></g><path d="M48.6 30.2 56 32.6l-7.4 2.6c-.7-1.6-.7-3.4 0-5z" fill="#f0a23a"/><path d="M26 41.6c6.6 4.2 15.4 4.4 22-1l1.4 3.4c-7.4 5.8-17.4 5.6-24.8.8z" fill="#e8783d"/><path class="m-scarf" d="M30.5 44.5c-2.4 2.4-4.6 5.6-5 9.5l3.6.6c.6-3.4 2.4-6 4.6-8.2z" fill="#d4652e"/><path class="m-wing" d="M28.5 33.5C22 25 13.5 24.8 8.5 28.2c3.8 6.8 11 11.6 20.6 11.2 2-.1 2.4-3.4-.6-5.9z" fill="#0b4f45"/><path d="M33 50.4v4.2m5-4.4v4.4" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/></g>';
  function maskot(cls) { return '<svg class="maskot ' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true">' + MASKOT + '</svg>'; }

  // Tempat maskot di halaman: <span data-maskot="kelas"></span>.
  document.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(document.querySelectorAll('[data-maskot]'), function (el) { el.innerHTML = maskot(el.getAttribute('data-maskot')); });
    [].forEach.call(document.querySelectorAll('[data-icon]'), function (el) { el.innerHTML = icon(el.getAttribute('data-icon')); });
    blinkLoop();
    // Maskot yang bergerak terus hanya dianimasikan saat terlihat di layar.
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) { e.target.classList.toggle('is-paused', !e.isIntersecting); });
      });
      [].forEach.call(document.querySelectorAll('.maskot.is-lively'), function (m) { io.observe(m); });
    }
  });

  /* Kedipan diatur dari sini, bukan animasi CSS tanpa henti: animasi SVG yang terus berjalan di header
   * membuat browser menggambar ulang header di setiap bingkai, juga saat halaman digeser. */
  function blinkLoop() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setInterval(function () {
      if (document.hidden) return;
      [].forEach.call(document.querySelectorAll('.maskot'), function (m) {
        var r = m.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight || !r.width) return;
        m.classList.add('is-blink');
        setTimeout(function () { m.classList.remove('is-blink'); }, 300);
      });
    }, 5000);
  }

  /* ---- Foto ----
   * Foto berasal dari Wikimedia Commons dengan lisensi CC0, domain publik, CC BY, atau CC BY-SA.
   * d.photo = { path: '9/9e/Nama_berkas.jpg', w: 4032, by: 'Pemotret', license: 'CC0' }  (w = lebar asli dalam piksel)
   * CC BY dan CC BY-SA juga punya licenseUrl, dan kreditnya tampil di halaman detail serta kredit.html.
   * Ukuran thumbnail memakai lebar standar Wikimedia agar cepat dimuat dari cache mereka. */
  var COMMONS = 'https://upload.wikimedia.org/wikipedia/commons/';
  function photoUrl(d, w) {
    if (!d.photo) return '';
    var path = d.photo.path, file = path.split('/').pop();
    if (w >= d.photo.w) return COMMONS + path;
    // Berkas TIFF (koleksi arsip) disajikan Wikimedia sebagai JPG dengan nama khusus.
    if (/\.tiff?$/i.test(file)) return COMMONS + 'thumb/' + path + '/lossy-page1-' + w + 'px-' + file + '.jpg';
    return COMMONS + 'thumb/' + path + '/' + w + 'px-' + file;
  }
  function photoPage(d) {
    return d.photo ? 'https://commons.wikimedia.org/wiki/File:' + d.photo.path.split('/').pop() : '';
  }
  /* Gambar destinasi. Jika foto tidak ada atau gagal dimuat, ilustrasi SVG dipakai sebagai cadangan. */
  /* Kredit foto: nama pemotret ke halaman berkas, lisensi ke teks lisensinya bila ada. */
  function photoCredit(d) {
    if (!d.photo) return '';
    var lic = d.photo.licenseUrl ? '<a href="' + esc(d.photo.licenseUrl) + '" rel="license">' + esc(d.photo.license) + '</a>' : esc(d.photo.license);
    return '<a href="' + photoPage(d) + '">' + esc(d.photo.by || 'Wikimedia Commons') + '</a> · ' + lic;
  }

  /* Di HP cukup satu ukuran: 500 piksel untuk kartu dan galeri, atau ukuran terkecil yang diminta untuk foto besar.
   * Layar HP yang rapat piksel akan memilih 960 untuk setiap kartu, padahal beratnya tiga kali lipat. */
  var PHONE = !!(window.matchMedia && window.matchMedia('(max-width: 639px)').matches);

  function photo(d, opts) {
    opts = opts || {};
    var alt = opts.alt != null ? opts.alt : 'Foto ' + d.name;
    if (!d.photo) return global.Scene ? Scene.render(d, opts.alt === '' ? undefined : alt) : '';
    // Wikimedia tidak membuat thumbnail yang lebih lebar dari aslinya, jadi lebar di atas ukuran asli dibuang.
    // Foto kecil (600 sampai 960 piksel) memakai berkas aslinya sebagai ukuran terbesar.
    var max = d.photo.w || 1280;
    var widths = (opts.widths || [500, 960]).filter(function (w) { return w < max; });
    if (PHONE && widths.length) widths = widths.slice(0, 1);
    else if (max <= 960) widths.push(max);
    else if (!widths.length) widths = [960];
    var srcset = widths.map(function (w) { return photoUrl(d, w) + ' ' + w + 'w'; }).join(', ');
    return '<img src="' + photoUrl(d, widths[widths.length - 1]) + '" srcset="' + srcset + '" sizes="' + (opts.sizes || '100vw') + '"' +
      (d.photo.y != null ? ' style="--y:' + (+d.photo.y) + '%"' : '') +
      ' alt="' + esc(alt) + '" data-fallback="' + d.id + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-fallback') || !global.TRAVEL) return;
    var d = byId(global.TRAVEL.DESTINATIONS, img.getAttribute('data-fallback'));
    if (!d) return;
    loadScene(function () { if (img.parentNode) img.outerHTML = Scene.render(d, img.alt); });
  }, true);

  /* Berkas yang dimuat belakangan memakai nomor versi yang sama dengan common.js (?v=…), supaya ikut diperbarui. */
  var VERSION = (function () {
    var s = document.currentScript && document.currentScript.src, m = s && s.match(/\?v=([\w.-]+)/);
    return m ? m[1] : '';
  })();
  function asset(p) { return p + (VERSION ? '?v=' + VERSION : ''); }
  function getJson(p) {
    return fetch(asset(p)).then(function (r) { if (!r.ok) throw new Error(r.status + ' ' + p); return r.json(); });
  }

  /* Ilustrasi pengganti (scene.js dan warnanya di data/scene.json) hanya dimuat bila ada foto yang gagal tampil. */
  var sceneWait = null;
  function loadScene(cb) {
    if (global.Scene && sceneWait === true) return cb();
    if (!sceneWait) {
      sceneWait = [];
      var code = new Promise(function (ok, fail) {
        var s = document.createElement('script');
        s.src = asset('js/scene.js'); s.onload = ok; s.onerror = fail;
        document.head.appendChild(s);
      });
      Promise.all([code, getJson('data/scene.json')]).then(function (r) {
        global.TRAVEL.DESTINATIONS.forEach(function (d) { if (!d.scene && r[1][d.id]) d.scene = r[1][d.id]; });
        var wait = sceneWait; sceneWait = true;
        wait.forEach(function (f) { f(); });
      }, function () { sceneWait = null; });
    }
    if (sceneWait !== true) sceneWait.push(cb); else cb();
  }

  /* Label rute dari kota asal ke bandara gerbang, dengan nama kota agar mudah dibaca, mis. Jakarta → Sorong. */
  var PLANE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function airport(d) {
    var m = /\(([A-Z]{3})\)/.exec(d.gateway || '');
    return m ? m[1] : '';
  }
  // Nama kota bandara gerbang dari teks gateway; kode bandara bila namanya terlalu panjang.
  function gatewayCity(d) {
    var m = /([^,(]+?)\s*\(([A-Z]{3})\)/.exec(d.gateway || '');
    if (!m) return '';
    var s = m[1].trim().replace(/^Bandar(a| Udara)\s+(Internasional\s+)?/i, '').replace(/\s+(International\s+)?Airport$/i, '');
    return s.length > 16 ? m[2] : s;
  }
  // Nama kota asal dari kodenya, memakai daftar kota asal di pesan.js bila sudah dimuat.
  function originName(code) {
    var list = global.Pesan ? global.Pesan.ORIGINS : [['CGK', 'Jakarta']];
    for (var i = 0; i < list.length; i++) if (list[i][0] === code) return list[i][1].split(',')[0];
    return code;
  }
  function route(d, cls, fromCode) {
    var from = fromCode || 'CGK', code = airport(d);
    // Destinasi di kota asal tidak diberi label rute.
    // Destinasi yang dekat lewat darat (misalnya Bandung ke Garut) juga tanpa label rute.
    var P = global.Pesan;
    // Destinasi yang perkiraannya memakai kereta atau bus (Jakarta ke Bandung) juga tanpa label penerbangan.
    if (!code || code === from || (P ? P.sameCity(from, code) || P.byLand(from, d) || P.travel(d, from).auto !== 'pesawat' : from === 'CGK' && code === 'HLP')) return '';
    var name = originName(from);
    return '<span class="route ' + (cls || '') + '" title="Terbang dari ' + esc(name) + ' (' + from + ') ke ' + esc(d.gateway.split(/,| atau /)[0]) + ' (' + code + ')">' +
      '<span class="visually-hidden">Rute penerbangan: </span>' + esc(name) + PLANE + esc(gatewayCity(d) || code) + '</span>';
  }

  /* Ikon garis 24px satu gaya (stroke 1.5) untuk jenis wisata dan keterangan. */
  var ICONS = {
    semua: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    pantai: '<path d="M4 12a8 8 0 0 1 16 0z"/><path d="M12 12v8"/><path d="M3 20h18"/>',
    laut: '<path d="M3 12c3-4.5 7.5-5.5 11.5-3L19 6v12l-4.5-3C10.5 17.5 6 16.5 3 12z"/><path d="M8 11.5h.01"/>',
    gunung: '<path d="m2 20 7-12 4 7 2.5-3.5L22 20z"/><path d="m7.5 10.5 1.5 1 1.5-1"/>',
    danau: '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    gurun: '<circle cx="16.5" cy="7" r="2.5"/><path d="M2 19c3.5-4.5 7.5-5 11.5-2.5S19.5 18.5 22 17"/>',
    budaya: '<path d="M3 10.5 12 4l9 6.5z"/><path d="M5 10.5V18M9.5 10.5V18M14.5 10.5V18M19 10.5V18M3 20h18"/>',
    kota: '<path d="M3 20h18M5 20V9l5-3v14M10 20v-9h5v9M15 20V5l4 2.5V20"/>',
    satwa: '<circle cx="6.5" cy="10" r="1.6"/><circle cx="10" cy="6" r="1.6"/><circle cx="14" cy="6" r="1.6"/><circle cx="17.5" cy="10" r="1.6"/><path d="M8 17.5c0-2.8 1.8-5.5 4-5.5s4 2.7 4 5.5c0 1.6-1.6 2.5-4 2.5s-4-.9-4-2.5z"/>',
    kalender: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    jam: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    dompet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M16 13.5h.01"/>',
    pesawat: '<path d="M10.5 13.5 4 11l1-2 7 1 4.5-5c1-1 2.5-1 3 0 .5.5 0 2-1 3l-5 4.5 1 7-2 1-2.5-6.5L7 16v3l-1.5 1L4.5 17 2 15.5 3 14h3z"/>',
    peta: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>',
    cari: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    panah: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    kiri: '<path d="m15 6-6 6 6 6"/>',
    kanan: '<path d="m9 6 6 6-6 6"/>',
    tutup: '<path d="M6 6l12 12M18 6 6 18"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>',
    balik: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
    simpan: '<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>',
    paspor: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10.5" r="3"/><path d="M9 16.5h6"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---- Transisi antarhalaman ----
   * Foto yang diketuk membesar menjadi foto utama halaman destinasi (View Transitions antarhalaman, diaktifkan di CSS).
   * Browser yang belum mendukung pindah halaman seperti biasa. Alamat foto dan judulnya dititipkan di sessionStorage
   * supaya halaman tujuan langsung menampilkannya sebelum datanya selesai dimuat. */
  var MORPH = 'foto';
  function clearMorph() {
    [].forEach.call(document.querySelectorAll('[data-morph]'), function (el) { el.style.viewTransitionName = ''; el.removeAttribute('data-morph'); });
  }
  function leaveWith(d, box) {
    clearMorph();
    if (!d || !box) return;
    var r = box.getBoundingClientRect(), img = box.querySelector('img');
    if (!img || !img.complete || r.bottom < 0 || r.top > global.innerHeight) return;
    box.style.viewTransitionName = MORPH; box.setAttribute('data-morph', '');
    try { sessionStorage.setItem('sg:masuk', JSON.stringify({ id: d.id, src: img.currentSrc || img.src, name: d.name, place: d.place, tagline: d.tagline })); } catch (e) { /* mode privat */ }
  }
  function goTo(d, box) { leaveWith(d, box); global.location.href = 'destinasi.html?id=' + d.id; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="destinasi.html?id="]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !global.TRAVEL) return;
    var host = a.closest('.card, .mini, .reach-card');
    leaveWith(byId(global.TRAVEL.DESTINATIONS, a.getAttribute('href').split('id=')[1]), host && host.querySelector('.photo'));
  });
  // Satu nama hanya boleh dipakai satu elemen: foto utama melepasnya bila foto lain yang dipakai atau sudah tergulir jauh.
  global.addEventListener('pageswap', function () {
    var hero = document.querySelector('.dest-hero .slides'); if (!hero) return;
    if (document.querySelector('[data-morph]') || hero.getBoundingClientRect().bottom < 120) hero.style.viewTransitionName = 'none';
  });
  global.addEventListener('pageshow', function (e) {
    if (e.persisted) setTimeout(function () {
      clearMorph();
      var hero = document.querySelector('.dest-hero .slides'); if (hero) hero.style.viewTransitionName = '';
    }, 900);
  });

  /* Angka bergulir ke nilai baru. fmt mengubah angka menjadi teks; angka pertama langsung tampil. */
  var still = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tween(el, to, fmt, ms) {
    var from = el._now;
    el._goal = to;
    if (from == null || still || from === to || document.hidden) { el._now = to; el.textContent = fmt(to); return; }
    var t0 = null, mine = el._run = (el._run || 0) + 1;
    requestAnimationFrame(function step(t) {
      if (el._run !== mine) return;
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / (ms || 420)), v = from + (to - from) * (1 - Math.pow(1 - k, 3));
      el._now = k < 1 ? v : to;
      el.textContent = fmt(k < 1 ? v : to);
      if (k < 1) requestAnimationFrame(step);
    });
  }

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
    esc: esc, normalize: normalize, byId: byId, SAVE_ICON: SAVE_ICON,
    PHONE: PHONE, photo: photo, photoUrl: photoUrl, photoPage: photoPage, photoCredit: photoCredit, route: route, airport: airport,
    gatewayCity: gatewayCity, originName: originName, icon: icon, maskot: maskot, asset: asset, getJson: getJson, goTo: goTo, tween: tween
  };
  document.addEventListener('DOMContentLoaded', initShell);
})(this);
