/* Tiket & penginapan: tautan pencarian yang sudah terisi rute, tanggal, dan jumlah orang.
 * Situs statis tidak bisa mengambil harga langsung tanpa kunci API, jadi harga termurah
 * dilihat di situs pemesanan itu sendiri. Format tautan dicek manual di tiap situs. */
(function (global) {
  'use strict';

  // Bandara asal yang umum dipakai pelancong dari Indonesia.
  var ORIGINS = [
    ['CGK', 'Jakarta'], ['SUB', 'Surabaya'], ['DPS', 'Denpasar, Bali'], ['KNO', 'Medan'],
    ['UPG', 'Makassar'], ['YIA', 'Yogyakarta'], ['SRG', 'Semarang'], ['SOC', 'Solo'],
    ['BPN', 'Balikpapan'], ['PLM', 'Palembang'], ['PKU', 'Pekanbaru'], ['BTH', 'Batam'],
    ['PDG', 'Padang'], ['BTJ', 'Banda Aceh'], ['PNK', 'Pontianak'], ['BDJ', 'Banjarmasin'],
    ['MDC', 'Manado'], ['LOP', 'Lombok'], ['KOE', 'Kupang'], ['AMQ', 'Ambon'], ['DJJ', 'Jayapura']
  ];
  // Bandara yang melayani kota yang sama.
  var SAME_CITY = { HLP: 'CGK' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoDate(date) { return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()); }
  function parse(iso) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return p ? new Date(+p[1], +p[2] - 1, +p[3]) : null;
  }
  function addDays(iso, n) {
    var d = parse(iso);
    d.setDate(d.getDate() + n);
    return isoDate(d);
  }
  function nights(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
  function dateLabel(iso) {
    var d = parse(iso);
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function sameCity(a, b) { return (SAME_CITY[a] || a) === (SAME_CITY[b] || b); }
  function qs(params) {
    return Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
  }

  /* Tautan tiket pesawat. t = { from, to, depart, ret, people } dengan tanggal YYYY-MM-DD. */
  function flightLinks(t) {
    var from = t.from, to = t.to, n = t.people;
    var yymmdd = function (iso) { return iso.slice(2).replace(/-/g, ''); };
    var dmy = function (iso) { return iso.split('-').reverse().join('-'); };
    var oneWay = function (a, b, date) {
      return {
        traveloka: 'https://www.traveloka.com/id-id/flight/fullsearch?' +
          qs({ ap: a + '.' + b, dt: dmy(date) + '.NA', ps: n + '.0.0', sc: 'ECONOMY' }),
        tiket: 'https://www.tiket.com/pesawat/search?' +
          qs({ d: a, a: b, date: date, adult: n, child: 0, infant: 0, 'class': 'economy', dType: 'AIRPORT', aType: 'AIRPORT' })
      };
    };
    var go = oneWay(from, to, t.depart), back = oneWay(to, from, t.ret);
    return [
      {
        id: 'google', name: 'Google Flights', note: 'Pulang pergi. Ada tab Termurah dan grafik harga per tanggal.',
        links: [{ label: 'Cari', url: 'https://www.google.com/travel/flights?' + qs({
          q: 'Flights to ' + to + ' from ' + from + ' on ' + t.depart + ' through ' + t.ret + ' for ' + n + (n > 1 ? ' adults' : ' adult'),
          hl: 'id', curr: 'IDR'
        }) }]
      },
      {
        id: 'skyscanner', name: 'Skyscanner', note: 'Pulang pergi, membandingkan banyak agen. Bisa diurutkan dari yang termurah.',
        links: [{ label: 'Cari', url: 'https://www.skyscanner.co.id/transport/flights/' + from.toLowerCase() + '/' + to.toLowerCase() + '/' +
          yymmdd(t.depart) + '/' + yymmdd(t.ret) + '/?' + qs({ adultsv2: n, cabinclass: 'economy', rtn: 1 }) }]
      },
      {
        id: 'traveloka', name: 'Traveloka', note: 'Dicari per arah, harga per orang.',
        links: [{ label: 'Pergi', url: go.traveloka }, { label: 'Pulang', url: back.traveloka }]
      },
      {
        id: 'tiket', name: 'tiket.com', note: 'Dicari per arah, dengan kalender harga di atas hasil.',
        links: [{ label: 'Pergi', url: go.tiket }, { label: 'Pulang', url: back.tiket }]
      }
    ];
  }

  /* Tautan penginapan di sekitar titik destinasi. s = { coords: [lat, lng], depart, ret, people } */
  function stayLinks(s) {
    var lat = s.coords[0], lng = s.coords[1], n = s.people;
    function booking(types) {
      return 'https://www.booking.com/searchresults.id.html?' + qs({
        latitude: lat.toFixed(4), longitude: lng.toFixed(4), dest_type: 'latlong',
        checkin: s.depart, checkout: s.ret, group_adults: n, group_children: 0,
        no_rooms: Math.ceil(n / 2), selected_currency: 'IDR', order: 'price',
        nflt: types.map(function (id) { return 'ht_id=' + id; }).join(';')
      });
    }
    // Kotak peta sekitar 13 km untuk Airbnb, dilebarkan sesuai garis lintang.
    var dLat = 0.06, dLng = 0.06 / Math.max(0.2, Math.cos(lat * Math.PI / 180));
    var airbnb = 'https://www.airbnb.co.id/s/homes?' + qs({
      ne_lat: (lat + dLat).toFixed(4), ne_lng: (lng + dLng).toFixed(4),
      sw_lat: (lat - dLat).toFixed(4), sw_lng: (lng - dLng).toFixed(4),
      search_by_map: 'true', search_type: 'user_map_move',
      checkin: s.depart, checkout: s.ret, adults: n
    });
    return {
      hotel: [
        { id: 'booking-hotel', name: 'Booking.com', note: 'Hotel dan resor, diurutkan dari harga termurah.', links: [{ label: 'Cari', url: booking([204]) }] }
      ],
      other: [
        { id: 'booking-homestay', name: 'Guesthouse & homestay', note: 'Lewat Booking.com, diurutkan dari harga termurah.', links: [{ label: 'Cari', url: booking([216, 222]) }] },
        { id: 'booking-hostel', name: 'Hostel', note: 'Kasur asrama atau kamar privat, lewat Booking.com.', links: [{ label: 'Cari', url: booking([203]) }] },
        { id: 'airbnb', name: 'Airbnb', note: 'Rumah, vila, dan apartemen untuk keluarga atau rombongan.', links: [{ label: 'Cari', url: airbnb }] }
      ]
    };
  }

  /* ---------- Tampilan ---------- */
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  function rows(items) {
    return items.map(function (it) {
      return '<li><div class="pesan-text"><span class="pesan-name">' + esc(it.name) + '</span>' +
        '<span class="pesan-note">' + esc(it.note) + '</span></div>' +
        '<div class="pesan-go">' + it.links.map(function (l) {
          return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ARROW +
            '<span class="visually-hidden"> di ' + esc(it.name) + ' (tab baru)</span></a>';
        }).join('') + '</div></li>';
    }).join('');
  }

  function section() {
    var opts = ORIGINS.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + ' (' + o[0] + ')</option>'; }).join('');
    var people = '';
    for (var i = 1; i <= 9; i++) people += '<option value="' + i + '">' + i + ' orang</option>';
    return '<section class="pesan" id="pesan" aria-labelledby="pesan-title">' +
      '<h2 id="pesan-title">Tiket & penginapan</h2>' +
      '<p class="pesan-intro">Pilih tanggal, lalu buka pencarian di situs pemesanan. Rute, tanggal, dan jumlah orang sudah terisi, tinggal bandingkan harga termurahnya.</p>' +
      '<div class="pesan-form">' +
        '<div class="field"><label for="pesan-from">Berangkat dari</label><select id="pesan-from" class="input">' + opts + '</select></div>' +
        '<div class="field"><label for="pesan-people">Jumlah orang</label><select id="pesan-people" class="input">' + people + '</select></div>' +
        '<div class="field"><label for="pesan-depart">Tanggal berangkat</label><input id="pesan-depart" class="input" type="date" required></div>' +
        '<div class="field"><label for="pesan-ret">Tanggal pulang</label><input id="pesan-ret" class="input" type="date" required></div>' +
      '</div>' +
      '<p class="pesan-summary" id="pesan-summary" aria-live="polite"></p>' +
      '<div id="pesan-results"></div>' +
      '<p class="pesan-note-foot">Harga dan ketersediaan ada di situs pemesanan dan bisa berubah sewaktu-waktu. Penginapan dicari di sekitar titik peta destinasi. Singgah tidak menerima komisi dari tautan ini.</p>' +
    '</section>';
  }

  function mount(d, deps) {
    var App = deps || global.App;
    var code = App.airport(d);
    var from = document.getElementById('pesan-from');
    var depart = document.getElementById('pesan-depart');
    var ret = document.getElementById('pesan-ret');
    var people = document.getElementById('pesan-people');
    var summary = document.getElementById('pesan-summary');
    var results = document.getElementById('pesan-results');
    var today = isoDate(new Date());
    var stay = (d.days && d.days[0]) || 3;

    var savedFrom = App.store.get('origin', 'CGK');
    from.value = ORIGINS.some(function (o) { return o[0] === savedFrom; }) ? savedFrom : 'CGK';
    var savedPeople = +App.store.get('people', 1);
    people.value = savedPeople >= 1 && savedPeople <= 9 ? String(savedPeople) : '1';
    var savedDepart = App.store.get('depart', '');
    depart.value = parse(savedDepart) && savedDepart >= today ? savedDepart : addDays(today, 30);
    ret.value = addDays(depart.value, stay);
    depart.min = today;

    function render() {
      if (!parse(depart.value) || depart.value < today) depart.value = today;
      ret.min = addDays(depart.value, 1);
      if (!parse(ret.value) || ret.value <= depart.value) ret.value = addDays(depart.value, stay);
      var t = { from: from.value, to: code, depart: depart.value, ret: ret.value, people: +people.value, coords: d.coords };
      var nn = nights(t.depart, t.ret);
      summary.textContent = dateLabel(t.depart) + ' sampai ' + dateLabel(t.ret) + ' · ' + nn + ' malam · ' + t.people + ' orang';

      var html = '<h3 class="pesan-head">Tiket pesawat' +
        (code && !sameCity(t.from, code) ? ' <span class="route">' + t.from + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' + code + '</span>' : '') + '</h3>';
      if (!code) html += '<p class="pesan-empty">Bandara tujuan belum tercatat untuk destinasi ini.</p>';
      else if (sameCity(t.from, code)) html += '<p class="pesan-empty">Destinasi ini ada di kota asalmu, jadi tidak perlu tiket pesawat. Ganti kota asal untuk mencari penerbangan.</p>';
      else html += '<ul class="pesan-list">' + rows(flightLinks(t)) + '</ul>';
      if (d.coords) {
        var s = stayLinks(t);
        html += '<h3 class="pesan-head">Hotel</h3><ul class="pesan-list">' + rows(s.hotel) + '</ul>' +
          '<h3 class="pesan-head">Akomodasi lain</h3><ul class="pesan-list">' + rows(s.other) + '</ul>';
      }
      results.innerHTML = html;
    }

    from.addEventListener('change', function () { App.store.set('origin', from.value); render(); });
    people.addEventListener('change', function () { App.store.set('people', people.value); render(); });
    depart.addEventListener('change', function () {
      // Lama menginap ikut terbawa saat tanggal berangkat digeser.
      var keep = parse(ret.value) && parse(depart.dataset.prev) ? nights(depart.dataset.prev, ret.value) : stay;
      if (!parse(depart.value) || depart.value < today) depart.value = today;
      ret.value = addDays(depart.value, Math.max(1, keep));
      depart.dataset.prev = depart.value;
      App.store.set('depart', depart.value);
      render();
    });
    ret.addEventListener('change', render);
    depart.dataset.prev = depart.value;
    render();
  }

  global.Pesan = {
    ORIGINS: ORIGINS, section: section, mount: mount,
    flightLinks: flightLinks, stayLinks: stayLinks,
    isoDate: isoDate, addDays: addDays, nights: nights, dateLabel: dateLabel, sameCity: sameCity
  };
})(typeof window !== 'undefined' ? window : this);
