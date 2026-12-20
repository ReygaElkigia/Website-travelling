/* Peta destinasi dan fasilitas terdekat.
 * Peta: Leaflet + ubin OpenStreetMap, dimuat hanya saat bagian peta terlihat.
 * Fasilitas: Overpass API (data OpenStreetMap) untuk area yang sedang tampil, dicari sekali saat peta dibuka
 * lalu lewat tombol "Cari di area ini" agar server tidak dibanjiri permintaan. */
(function () {
  'use strict';

  var LEAFLET = {
    css: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
    cssHash: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=',
    js: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
    jsHash: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='
  };
  // Dua server Overpass ditanya bersamaan; jawaban sah yang datang lebih dulu dipakai, karena kecepatan tiap server sering berubah.
  var OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
  var TIMEOUT = 45000;
  var MIN_ZOOM = 13;
  var PER_TYPE = 60;

  // Setiap jenis punya warna sendiri agar titik di peta bisa dibedakan; warna yang sama dipakai di tombol filternya.
  var TYPES = [
    { id: 'toilet', name: 'Toilet', color: '#2f6fb0' },
    { id: 'air', name: 'Air minum', color: '#1f9aa8' },
    { id: 'ibadah', name: 'Masjid & musala', color: '#0f6e5f' },
    { id: 'uang', name: 'ATM & tukar uang', color: '#b07a1f' },
    { id: 'apotek', name: 'Apotek', color: '#a8458a' },
    { id: 'kesehatan', name: 'Rumah sakit & klinik', color: '#c0392b' },
    { id: 'polisi', name: 'Polisi', color: '#34495e' },
    { id: 'info', name: 'Informasi wisata', color: '#6b5b95' }
  ];

  function typeOf(tags) {
    var a = tags.amenity;
    if (a === 'toilets') return 'toilet';
    if (a === 'drinking_water' || a === 'water_point') return 'air';
    if (a === 'place_of_worship') return 'ibadah';
    if (a === 'atm' || a === 'bureau_de_change' || a === 'bank') return 'uang';
    if (a === 'pharmacy') return 'apotek';
    if (a === 'hospital' || a === 'clinic' || a === 'doctors') return 'kesehatan';
    if (a === 'police') return 'polisi';
    if (tags.tourism === 'information') return 'info';
    return null;
  }

  function byId(id) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === id) return TYPES[i]; return null; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  // Jarak garis lurus dalam meter (rumus haversine).
  function distance(a, b) {
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function distanceLabel(m) {
    if (m < 1000) return Math.round(m / 10) * 10 + ' m';
    return (m / 1000).toFixed(m < 10000 ? 1 : 0).replace('.', ',') + ' km';
  }

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (loadLeaflet.p) return loadLeaflet.p;
    loadLeaflet.p = new Promise(function (resolve, reject) {
      var link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = LEAFLET.css; link.integrity = LEAFLET.cssHash; link.crossOrigin = '';
      document.head.appendChild(link);
      var s = document.createElement('script');
      s.src = LEAFLET.js; s.integrity = LEAFLET.jsHash; s.crossOrigin = ''; s.async = true;
      s.onload = function () { resolve(window.L); };
      s.onerror = function () { loadLeaflet.p = null; reject(new Error('leaflet')); };
      document.head.appendChild(s);
    });
    return loadLeaflet.p;
  }

  // Satu pernyataan per jenis, masing-masing dengan batasnya sendiri, supaya ratusan ATM tidak menutupi toilet.
  var QUERIES = [
    'nwr["amenity"="toilets"]',
    'nwr["amenity"~"^(drinking_water|water_point)$"]',
    'nwr["amenity"="place_of_worship"]["religion"="muslim"]',
    '(nwr["amenity"~"^(atm|bureau_de_change)$"];nwr["amenity"="bank"]["atm"="yes"];)',
    'nwr["amenity"="pharmacy"]',
    'nwr["amenity"~"^(hospital|clinic|doctors)$"]',
    'nwr["amenity"="police"]',
    'nwr["tourism"="information"]["information"="office"]'
  ];

  function buildQuery(b) {
    var box = [b.getSouth(), b.getWest(), b.getNorth(), b.getEast()].map(function (n) { return n.toFixed(5); }).join(',');
    return '[out:json][timeout:30][bbox:' + box + '];' + QUERIES.map(function (q) { return q + ';out center ' + PER_TYPE + ';'; }).join('');
  }


  function fetchOverpass(query) {
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT);
    return new Promise(function (resolve, reject) {
      var left = OVERPASS.length;
      OVERPASS.forEach(function (url) {
        fetch(url, { method: 'POST', body: 'data=' + encodeURIComponent(query), signal: ctrl ? ctrl.signal : undefined,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
          .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
          .then(function (j) {
            // Server yang bermasalah kadang menjawab 200 tanpa daftar elemen; anggap gagal.
            if (!j || !Array.isArray(j.elements) || (j.remark && /error/i.test(j.remark) && !j.elements.length)) throw new Error('kosong');
            clearTimeout(timer); resolve(j); if (ctrl) ctrl.abort();
          })
          .catch(function (e) { if (--left === 0) { clearTimeout(timer); reject(e); } });
      });
    });
  }

  function section() {
    var chips = TYPES.map(function (t) {
      return '<button type="button" class="chip peta-chip" data-type="' + t.id + '" aria-pressed="' + (t.id === 'toilet' || t.id === 'air' || t.id === 'ibadah' ? 'true' : 'false') + '">' +
        '<span class="peta-dot" style="background:' + t.color + '"></span>' + esc(t.name) + '</button>';
    }).join('');
    return '<section class="peta" id="peta" aria-labelledby="peta-title">' +
      '<h2 id="peta-title">Peta dan fasilitas terdekat</h2>' +
      '<p class="peta-intro">Geser dan perbesar peta, lalu pilih fasilitas yang dicari. Data dari OpenStreetMap, jadi bisa saja ada tempat yang belum tercatat.</p>' +
      '<div class="chips peta-chips" role="group" aria-label="Jenis fasilitas">' + chips + '</div>' +
      '<div class="peta-frame">' +
        '<div class="peta-map" id="peta-map" role="region" aria-label="Peta interaktif"><p class="peta-placeholder">Memuat peta…</p></div>' +
        '<div class="peta-tools">' +
          '<button type="button" class="peta-btn peta-btn-main" id="peta-cari" hidden>Cari di area ini</button>' +
          '<button type="button" class="peta-btn" id="peta-lokasi">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/></svg>Lokasi saya</button>' +
        '</div>' +
      '</div>' +
      '<p class="peta-status" id="peta-status" role="status" aria-live="polite"></p>' +
      '<ol class="peta-list" id="peta-list"></ol>' +
    '</section>';
  }

  function mount(d) {
    var el = document.getElementById('peta-map');
    if (!el || !d.coords) return;
    var started = false;
    function start() {
      if (started) return; started = true;
      loadLeaflet().then(function (L) { init(L, d, el); }, function () {
        el.innerHTML = '<p class="peta-placeholder">Peta gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.</p>';
      });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
      }, { rootMargin: '300px' });
      io.observe(el);
    } else start();
  }

  function init(L, d, el) {
    el.innerHTML = '';
    var status = document.getElementById('peta-status');
    var list = document.getElementById('peta-list');
    var btnCari = document.getElementById('peta-cari');
    var btnLokasi = document.getElementById('peta-lokasi');
    var chips = [].slice.call(document.querySelectorAll('.peta-chip'));

    var map = L.map(el, { scrollWheelZoom: false, zoomControl: true }).setView(d.coords, d.zoom || 14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">Kontributor OpenStreetMap</a>'
    }).addTo(map);
    // Gulir halaman tidak ikut memperbesar peta; perbesar dengan tombol, cubit, atau Ctrl + gulir.
    el.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); map.scrollWheelZoom.enable(); } else map.scrollWheelZoom.disable();
    }, { passive: false });

    L.marker(d.coords, { title: d.name, alt: d.name, keyboard: true }).addTo(map).bindPopup('<strong>' + esc(d.name) + '</strong><br>' + esc(d.place));

    var layer = L.layerGroup().addTo(map);
    var places = [];
    var me = null, meMarker = null;
    var searchedView = null;
    var busy = false;

    function active() { return chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset.type; }); }
    function origin() { return me || [map.getCenter().lat, map.getCenter().lng]; }

    function setStatus(text, kind) { status.textContent = text; status.dataset.kind = kind || ''; }

    function draw() {
      layer.clearLayers();
      var on = active();
      var o = origin();
      var shown = places.filter(function (p) { return on.indexOf(p.type) !== -1; });
      shown.forEach(function (p) {
        p.dist = distance(o, p.ll);
        var t = byId(p.type);
        p.marker = L.circleMarker(p.ll, { radius: 7, color: '#fff', weight: 2, fillColor: t.color, fillOpacity: 1 })
          .bindPopup(popup(p, t)).addTo(layer);
      });
      shown.sort(function (a, b) { return a.dist - b.dist; });
      list.innerHTML = shown.slice(0, 12).map(function (p, i) {
        var t = byId(p.type);
        return '<li><button type="button" data-i="' + i + '">' +
          '<span class="peta-dot" style="background:' + t.color + '"></span>' +
          '<span class="peta-name">' + esc(p.name || t.name) + meta(p, t) + '</span>' +
          '<span class="peta-dist">' + distanceLabel(p.dist) + '</span></button></li>';
      }).join('');
      [].slice.call(list.querySelectorAll('button')).forEach(function (b) {
        b.addEventListener('click', function () {
          var p = shown[+b.dataset.i];
          map.setView(p.ll, Math.max(map.getZoom(), 17));
          p.marker.openPopup();
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
      if (!places.length) return;
      if (!on.length) setStatus('Pilih minimal satu jenis fasilitas.');
      else if (!shown.length) setStatus('Tidak ada fasilitas jenis ini yang tercatat di area peta. Coba geser atau perkecil peta, lalu cari lagi.', 'empty');
      else setStatus(shown.length + ' tempat ditemukan. Daftar diurutkan dari yang paling dekat dengan ' + (me ? 'lokasi Anda' : 'tengah peta') + '.');
    }

    // Baris kecil di bawah nama: jenis (bila tempatnya bernama) dan keterangan biaya.
    function meta(p, t) {
      var bits = [p.name ? t.name : '', p.fee].filter(Boolean);
      return bits.length ? '<small>' + esc(bits.join(' · ')) + '</small>' : '';
    }

    function popup(p, t) {
      var dest = p.ll[0].toFixed(5) + ',' + p.ll[1].toFixed(5);
      var route = me
        ? 'https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=' + me[0].toFixed(5) + ',' + me[1].toFixed(5) + ';' + dest
        : 'https://www.openstreetmap.org/?mlat=' + p.ll[0] + '&mlon=' + p.ll[1] + '#map=18/' + p.ll[0] + '/' + p.ll[1];
      return '<strong>' + esc(p.name || t.name) + '</strong>' + (p.name ? '<br>' + esc(t.name) : '') +
        (p.hours ? '<br>Jam buka: ' + esc(p.hours) : '') + (p.fee ? '<br>' + esc(p.fee) : '') +
        '<br><a href="' + route + '" target="_blank" rel="noopener">' + (me ? 'Rute jalan kaki' : 'Buka di OpenStreetMap') + '</a>';
    }

    function search() {
      if (busy) return;
      var on = active();
      if (!on.length) { setStatus('Pilih minimal satu jenis fasilitas.'); return; }
      if (map.getZoom() < MIN_ZOOM) { setStatus('Perbesar peta dulu agar pencarian fokus di area yang lebih kecil.', 'empty'); btnCari.hidden = false; return; }
      busy = true; btnCari.hidden = true;
      setStatus('Mencari fasilitas di area ini. Biasanya butuh 10–30 detik…', 'loading');
      searchedView = map.getBounds();
      // Selalu cari semua jenis sekaligus, supaya mengganti filter tidak perlu permintaan baru.
      fetchOverpass(buildQuery(searchedView)).then(function (j) {
        places = (j.elements || []).map(function (e) {
          var tags = e.tags || {};
          var ll = e.type === 'node' ? [e.lat, e.lon] : e.center ? [e.center.lat, e.center.lon] : null;
          var type = typeOf(tags);
          if (!ll || !type) return null;
          return { ll: ll, type: type, name: tags['name:id'] || tags.name || '', hours: tags.opening_hours || '',
            fee: tags.fee === 'no' ? 'Gratis' : tags.fee === 'yes' ? 'Berbayar' : '' };
        }).filter(Boolean);
        busy = false;
        if (!places.length) { layer.clearLayers(); list.innerHTML = ''; setStatus('Belum ada fasilitas yang tercatat di area ini. Coba geser atau perkecil peta, lalu cari lagi.', 'empty'); return; }
        draw();
      }, function () {
        busy = false; btnCari.hidden = false;
        setStatus('Server data peta sedang sibuk atau koneksi terputus. Coba lagi sebentar lagi dengan tombol "Cari di area ini".', 'error');
      });
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        if (places.length) draw(); else if (!busy) search();
      });
    });

    map.on('moveend', function () {
      if (!searchedView) return;
      var c = map.getCenter();
      btnCari.hidden = searchedView.contains(c) && map.getZoom() >= MIN_ZOOM && searchedView.pad(-0.25).contains(c);
    });
    btnCari.addEventListener('click', search);

    btnLokasi.addEventListener('click', function () {
      if (!navigator.geolocation) { setStatus('Peramban ini tidak mendukung lokasi.', 'error'); return; }
      setStatus('Mencari lokasi Anda…', 'loading');
      navigator.geolocation.getCurrentPosition(function (pos) {
        me = [pos.coords.latitude, pos.coords.longitude];
        if (meMarker) meMarker.setLatLng(me);
        else meMarker = L.circleMarker(me, { radius: 8, color: '#fff', weight: 3, fillColor: '#1a73e8', fillOpacity: 1 }).addTo(map).bindPopup('Lokasi Anda');
        map.setView(me, 16);
        search();
      }, function (err) {
        setStatus(err.code === 1 ? 'Izin lokasi ditolak. Aktifkan izin lokasi di peramban untuk mencari fasilitas di dekat Anda.' : 'Lokasi tidak bisa ditentukan. Coba lagi di tempat dengan sinyal lebih baik.', 'error');
      }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    });

    search();
  }

  window.Peta = { section: section, mount: mount, distance: distance, distanceLabel: distanceLabel, buildQuery: buildQuery, typeOf: typeOf, TYPES: TYPES };
})();
