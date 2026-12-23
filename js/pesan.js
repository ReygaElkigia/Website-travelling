/* Perjalanan: data rencana bersama (lama liburan, jumlah orang, gaya, kota asal, tanggal),
 * rincian biaya, harga tiket termurah dari data/harga, dan tautan pencarian tiket serta penginapan.
 * Format tautan dicek manual di tiap situs. */
(function (global) {
  'use strict';

  // Bandara asal yang umum dipakai pelancong dari Indonesia.
  var ORIGINS = [
    ['CGK', 'Jakarta'], ['BDO', 'Bandung'], ['SUB', 'Surabaya'], ['DPS', 'Denpasar, Bali'], ['KNO', 'Medan'],
    ['UPG', 'Makassar'], ['YIA', 'Yogyakarta'], ['SRG', 'Semarang'], ['SOC', 'Solo'],
    ['BPN', 'Balikpapan'], ['PLM', 'Palembang'], ['PKU', 'Pekanbaru'], ['BTH', 'Batam'],
    ['PDG', 'Padang'], ['BTJ', 'Banda Aceh'], ['PNK', 'Pontianak'], ['BDJ', 'Banjarmasin'],
    ['MDC', 'Manado'], ['LOP', 'Lombok'], ['KOE', 'Kupang'], ['AMQ', 'Ambon'], ['DJJ', 'Jayapura']
  ];
  // Kota asal yang harganya diambil setiap hari (tools/harga.js). Batas API membuat daftar ini dibuat ringkas.
  // Kota dengan perjalanan darat (GROUND) diambil setelah kota bandara tujuannya, karena harganya memakai berkas kota itu.
  var PRICE_ORIGINS = ['CGK', 'BDO', 'SUB', 'DPS', 'KNO', 'UPG', 'YIA', 'BPN', 'BTH'];
  // Bandara yang melayani kota yang sama.
  var SAME_CITY = { HLP: 'CGK', KJT: 'BDO' };
  /* Kota asal yang penerbangannya sedikit tercatat: tiap bulan dipakai yang lebih murah antara terbang langsung dan
   * terbang dari bandara besar terdekat ditambah perjalanan darat pulang pergi (dihitung tools/harga.js, ditandai di
   * larik tarif indeks 16). cost: perkiraan sekali jalan per orang. */
  var GROUND = {
    BDO: { via: 'CGK', city: 'Bandung', airport: 'Bandara Soekarno-Hatta', viaCity: 'Jakarta', cost: 180000, mode: 'bus atau travel', hours: '3–5 jam',
      coords: [-6.9147, 107.6098], landKm: 200 }
  };
  /* Destinasi dalam landKm (garis lurus) dari kota seperti itu lebih praktis dicapai lewat darat, misalnya Bandung ke
   * Garut, Pangandaran, atau Jakarta, jadi tidak dihitung tiket pesawatnya. */
  function byLand(from, d) {
    var g = GROUND[from];
    if (!g || !d || !d.coords) return false;
    var r = Math.PI / 180, a = g.coords, b = d.coords;
    var h = Math.pow(Math.sin((b[0] - a[0]) * r / 2), 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.pow(Math.sin((b[1] - a[1]) * r / 2), 2);
    return 12742 * Math.asin(Math.sqrt(h)) < g.landKm;
  }
  // Kota transit untuk tiket terpisah bila rute tidak tercatat langsung (dipakai tools/harga.js).
  var HUBS = {
    JKT: 'Jakarta', DPS: 'Denpasar', SUB: 'Surabaya', UPG: 'Makassar', KNO: 'Medan',
    SIN: 'Singapura', KUL: 'Kuala Lumpur', BKK: 'Bangkok', DOH: 'Doha', DXB: 'Dubai', IST: 'Istanbul'
  };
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

  /* Tautan tiket pesawat. t = { from, to, depart, ret, people, abroad } dengan tanggal YYYY-MM-DD.
   * abroad: tujuan di luar Indonesia. Rute dalam negeri yang dicoba di Expedia kosong (Des 2026), jadi Expedia hanya muncul untuk luar negeri.
   * Traveloka dan tiket.com didahulukan karena paling sering memberi harga termurah untuk pelancong dari Indonesia. */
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
    // Expedia Indonesia membaca tanggal sebagai hari/bulan/tahun.
    var leg = function (a, b, date) { return 'from:' + a + ',to:' + b + ',departure:' + date.split('-').reverse().map(Number).join('/') + 'TANYT'; };
    var go = oneWay(from, to, t.depart), back = oneWay(to, from, t.ret);
    return [
      {
        id: 'traveloka', name: 'Traveloka', note: 'Sering ada promo maskapai dalam negeri dan Asia. Dicari per arah: dua tiket sekali jalan kadang lebih murah dari pulang pergi.',
        links: [{ label: 'Pergi', url: go.traveloka }, { label: 'Pulang', url: back.traveloka }]
      },
      {
        id: 'tiket', name: 'tiket.com', note: 'Dicari per arah, dengan kalender harga di atas hasil.',
        links: [{ label: 'Pergi', url: go.tiket }, { label: 'Pulang', url: back.tiket }]
      },
      {
        id: 'trip', name: 'Trip.com', note: 'Pulang pergi, dengan pilihan tiket termurah dan harga di tanggal sekitarnya.',
        links: [{ label: 'Cari', url: 'https://id.trip.com/flights/showfarefirst?' + qs({
          dcity: from.toLowerCase(), acity: to.toLowerCase(), ddate: t.depart, rdate: t.ret,
          triptype: 'rt', 'class': 'y', quantity: n, locale: 'id-ID', curr: 'IDR'
        }) }]
      },
      {
        // Jenis tempat 1 = bandara, searchType 2 = pulang pergi, sort 1 = termurah.
        id: 'agoda', name: 'Agoda', note: 'Pulang pergi, diurutkan dari yang termurah.',
        links: [{ label: 'Cari', url: 'https://www.agoda.com/id-id/flights/results?' + qs({
          departureFrom: from, departureFromType: 1, arrivalTo: to, arrivalToType: 1, departDate: t.depart, returnDate: t.ret,
          searchType: 2, cabinType: 'Economy', adults: n, children: 0, infants: 0, sort: 1, currencyCode: 'IDR'
        }) }]
      },
      {
        id: 'booking', name: 'Booking.com', note: 'Pulang pergi, diurutkan dari yang termurah.',
        links: [{ label: 'Cari', url: 'https://flights.booking.com/flights/' + from + '.AIRPORT-' + to + '.AIRPORT/?' + qs({
          type: 'ROUNDTRIP', adults: n, children: '', cabinClass: 'ECONOMY', from: from + '.AIRPORT', to: to + '.AIRPORT',
          depart: t.depart, 'return': t.ret, sort: 'CHEAPEST', currency: 'IDR', lang: 'id'
        }) }]
      },
      {
        id: 'expedia', name: 'Expedia', note: 'Pulang pergi untuk rute luar negeri. Beberapa rute mungkin belum tersedia.', abroadOnly: true,
        links: [{ label: 'Cari', url: 'https://www.expedia.co.id/Flights-Search?trip=roundtrip&leg1=' + leg(from, to, t.depart) +
          '&leg2=' + leg(to, from, t.ret) + '&passengers=adults:' + n + '&options=cabinclass:economy&mode=search' }]
      },
      {
        id: 'skyscanner', name: 'Skyscanner', note: 'Pulang pergi, membandingkan banyak agen sekaligus. Bisa diurutkan dari yang termurah.',
        links: [{ label: 'Cari', url: 'https://www.skyscanner.co.id/transport/flights/' + from.toLowerCase() + '/' + to.toLowerCase() + '/' +
          yymmdd(t.depart) + '/' + yymmdd(t.ret) + '/?' + qs({ adultsv2: n, cabinclass: 'economy', rtn: 1 }) }]
      },
      {
        id: 'google', name: 'Google Flights', note: 'Pulang pergi, dengan grafik harga per tanggal untuk mencari hari yang lebih murah.',
        links: [{ label: 'Cari', url: 'https://www.google.com/travel/flights?' + qs({
          q: 'Flights to ' + to + ' from ' + from + ' on ' + t.depart + ' through ' + t.ret + ' for ' + n + (n > 1 ? ' adults' : ' adult'),
          hl: 'id', curr: 'IDR'
        }) }]
      }
    ].filter(function (it) { return !it.abroadOnly || t.abroad; });
  }

  /* Kota atau desa tempat menginap, untuk taman, gunung, dan gurun yang namanya tidak dikenal situs hotel. */
  var STAY_NAMES = {
    'anambas': 'Tarempa, Kepulauan Riau, Indonesia', 'sahara-merzouga': 'Merzouga, Maroko', 'rwanda-gorila': 'Musanze, Rwanda', 'sossusvlei': 'Sesriem, Namibia',
    'victoria-falls': 'Victoria Falls, Zimbabwe', 'okavango': 'Maun, Botswana', 'kilimanjaro': 'Moshi, Tanzania',
    'mozambik': 'Vilanculos, Mozambik', 'atlas-imlil': 'Imlil, Maroko', 'siwa': 'Siwa, Mesir',
    'arches-moab': 'Moab, Utah, Amerika Serikat', 'zion-bryce': 'Springdale, Utah, Amerika Serikat', 'antelope-canyon': 'Page, Arizona, Amerika Serikat',
    'alaska': 'Anchorage, Alaska, Amerika Serikat', 'machu-picchu': 'Cusco, Peru', 'uyuni': 'Uyuni, Bolivia',
    'atacama': 'San Pedro de Atacama, Chile', 'iguazu': 'Puerto Iguazú, Argentina', 'lencois-maranhenses': 'Barreirinhas, Brasil',
    'titicaca-puno': 'Puno, Peru', 'petra': 'Wadi Musa, Yordania', 'taroko-hualien': 'Hualien, Taiwan',
    'pamir': 'Khorog, Tajikistan', 'fuji-hakone': 'Fujikawaguchiko, Jepang', 'dmz': 'Paju, Korea Selatan',
    'seoraksan-sokcho': 'Sokcho, Korea Selatan', 'taman-negara': 'Kuala Tahan, Malaysia', 'mulu': 'Mulu, Sarawak, Malaysia',
    'delta-mekong': 'Can Tho, Vietnam', 'hutan-hitam': 'Freiburg, Jerman', 'lembah-loire': 'Amboise, Prancis',
    'normandia': 'Étretat, Prancis', 'transilvania': 'Brașov, Rumania', 'riviera-albania': 'Sarandë, Albania',
    'dolomit': 'Ortisei, Italia', 'islandia': 'Reykjavik, Islandia', 'kawah-ijen': 'Banyuwangi, Jawa Timur, Indonesia',
    'bromo': 'Cemoro Lawang, Jawa Timur, Indonesia', 'kelimutu': 'Ende, Nusa Tenggara Timur, Indonesia', 'ciletuh': 'Pelabuhan Ratu, Jawa Barat, Indonesia',
    'lampung-way-kambas': 'Bandar Lampung, Lampung, Indonesia', 'tanjung-puting': 'Pangkalan Bun, Kalimantan Tengah, Indonesia', 'baliem': 'Wamena, Papua Pegunungan, Indonesia',
    'teluk-cenderawasih': 'Nabire, Papua Tengah, Indonesia', 'great-barrier-reef': 'Cairns, Australia', 'uluru': 'Yulara, Australia',
    'kimberley': 'Broome, Australia', 'milford-sound': 'Te Anau, Selandia Baru', 'chuuk': 'Chuuk, Mikronesia',
    'marquesas': 'Nuku Hiva, Polinesia Prancis'
  };
  /* Destinasi tanpa hotel sama sekali: cari di kota keberangkatannya. */
  var STAY_BASES = {
    antartika: { town: 'Ushuaia', country: 'Argentina', place: 'Ushuaia, Argentina', coords: [-54.8019, -68.3030] }
  };
  /* Nomor kota Agoda. Versi HP-nya tidak mengenal koordinat dari tautan: tanpa nomor ini pengunjung dilempar ke berandanya.
   * Setiap nomor sudah dicocokkan dengan judul halaman hasil pencarian Agoda. */
  var AGODA_CITIES = {
    'ubud-bali': 17193, 'bali-selatan': 17193, 'bali-utara': 17193, 'jakarta': 8691, 'bandung': 18943, 'yogyakarta': 14018,
    'malang-batu': 5414, 'lombok-gili': 16842, 'labuan-bajo': 669526, 'solo': 2961, 'semarang': 19359,
    'singapura': 4064, 'kuala-lumpur': 14524, 'penang': 16087, 'bangkok': 9395, 'phuket-krabi': 16056, 'chiang-mai': 7401,
    'pattaya': 8584, 'hua-hin': 17019, 'koh-samui': 17198, 'siem-reap': 16917, 'hanoi-halong': 2758, 'ho-chi-minh': 13170,
    'nha-trang': 2679, 'hoi-an': 16552, 'tokyo': 5085, 'osaka': 9590, 'kyoto': 1784, 'nagoya': 13740, 'fukuoka': 16527, 'sapporo-otaru': 3435,
    'seoul': 14690, 'busan': 17172, 'jeju': 16901, 'hong-kong': 16808, 'taipei': 4951, 'mekkah-madinah': 78591, 'dubai': 2994,
    'istanbul': 14932, 'paris': 15470, 'london': 233, 'roma': 16594, 'sydney': 14370, 'melbourne': 10372, 'new-york': 318
  };
  /* Nomor kota Skyscanner, dari alamat halaman hotelnya (ci-…). Situsnya tidak menerima koordinat atau nama,
   * jadi tautannya hanya muncul untuk destinasi di daftar ini. */
  var SKYSCANNER_CITIES = {
    'ubud-bali': 35051226, 'bali-selatan': 35049052, 'jakarta': 27539774, 'bandung': 27538710, 'yogyakarta': 27543011, 'malang-batu': 27544961,
    'lombok-gili': 35075871, 'labuan-bajo': 45364654, 'solo': 35078601, 'semarang': 35049436, 'medan-berastagi': 27536187, 'makassar-bira': 35050772, 'palembang': 27545978,
    'singapura': 27546111, 'kuala-lumpur': 27543923, 'penang': 27545932, 'langkawi': 27544046, 'melaka': 38586197,
    'bangkok': 27536671, 'phuket-krabi': 27542069, 'chiang-mai': 27539873, 'pattaya': 27550155, 'hua-hin': 27542051, 'koh-samui': 95802918,
    'siem-reap': 27546152, 'hanoi-halong': 27541992, 'ho-chi-minh': 27546329, 'nha-trang': 27540641, 'hoi-an': 39563535, 'da-lat': 27540754, 'phu-quoc': 39563609,
    'manila': 27544979, 'tokyo': 27542089, 'osaka': 27542908, 'kyoto': 27548351, 'nagoya': 27545106, 'fukuoka': 27541740, 'sapporo-otaru': 27537553, 'nara': 31975808,
    'seoul': 27538638, 'busan': 27546072, 'jeju': 39499832, 'hong-kong': 27542065, 'makau': 31451520, 'taipei': 27547236, 'shanghai': 27546079, 'beijing': 27545090,
    'mekkah-madinah': 39670641, 'jeddah': 27542964, 'dubai': 27540839, 'abu-dhabi': 27548192, 'doha': 27540785, 'istanbul': 27542903,
    'london': 27544008, 'paris': 27539733, 'roma': 27539793, 'venesia': 27547373, 'milan': 27544068, 'florence-toskana': 27541640, 'barcelona': 27548283, 'madrid': 27544850,
    'amsterdam': 27536561, 'berlin': 27547053, 'praha': 27546033, 'budapest': 27539604, 'wina-hallstatt': 27547395, 'lisbon': 27544072, 'athena': 27548174, 'zurich': 27537524,
    'sydney': 27547097, 'melbourne': 27544894, 'perth': 27545934, 'gold-coast': 34900280, 'auckland': 27536526,
    'new-york': 27537542, 'los-angeles': 27536211, 'san-francisco': 27546320, 'las-vegas': 27542715, 'marrakech': 27546125, 'cape-town': 27539908
  };
  /* Nomor negara Trip.com: tanpa nomor yang benar, situsnya mengabaikan koordinat dan menampilkan hotel di Hong Kong.
   * Hong Kong, Makau, dan Taiwan memakai nomor 1. Kuba tidak dijual di sana, jadi tidak ada di daftar. */
  var TRIP_COUNTRIES = {
    'Indonesia': 108, 'Jepang': 78, 'Amerika Serikat': 66, 'Tiongkok': 1, 'Hong Kong': 1, 'Makau': 1, 'Taiwan': 1, 'Thailand': 4,
    'Korea Selatan': 42, 'Italia': 106, 'Prancis': 31, 'Vietnam': 111, 'Spanyol': 95, 'Malaysia': 2, 'Australia': 15, 'Inggris': 109,
    'India': 107, 'Selandia Baru': 98, 'Yunani': 96, 'Filipina': 32, 'Turki': 89, 'Swiss': 80, 'Portugal': 77, 'Kanada': 47, 'Jerman': 28,
    'Meksiko': 72, 'Maroko': 71, 'Norwegia': 76, 'Mesir': 10, 'Brasil': 19, 'Argentina': 8, 'Afrika Selatan': 73, 'Polandia': 23,
    'Peru': 69, 'Nepal': 74, 'Kolombia': 37, 'Chile': 115, 'Uzbekistan': 144, 'Tanzania': 87, 'Polinesia Prancis': 264, 'Namibia': 159,
    'Kenya': 54, 'Kamboja': 50, 'Ceko': 162, 'Belanda': 43, 'Austria': 14, 'Arab Saudi': 82, 'Yordania': 110, 'Uni Emirat Arab': 9,
    'Mauritius': 64, 'Laos': 55, 'Kroasia': 164, 'Hungaria': 99, 'Finlandia': 34, 'Ekuador': 155, 'Bolivia': 24, 'Belgia': 21,
    'Zambia & Zimbabwe': 51, 'Vanuatu': 254, 'Uganda': 93, 'Tunisia': 88, 'Tonga': 160, 'Timor-Leste': 215, 'Tanjung Verde': 219,
    'Tajikistan': 250, 'Swedia': 79, 'Sri Lanka': 83, 'Slovenia': 84, 'Singapura': 3, 'Seychelles': 174, 'Senegal': 156, 'Samoa': 296,
    'Rwanda': 62, 'Rumania': 63, 'Republik Dominika': 276, 'Qatar': 163, 'Panama': 18, 'Palau': 237, 'Pakistan': 17, 'Oman': 150,
    'Mozambik': 157, 'Montenegro': 257, 'Mongolia': 67, 'Mikronesia': 230, 'Malta': 161, 'Maladewa': 146, 'Madagaskar': 227,
    'Kosta Rika': 38, 'Kirgizstan': 143, 'Kepulauan Solomon': 248, 'Kepulauan Faroe': 283, 'Kepulauan Cook': 191, 'Kazakhstan': 176,
    'Kaledonia Baru': 263, 'Islandia': 22, 'Irlandia': 12, 'Guatemala': 90, 'Greenland': 268, 'Ghana': 48, 'Georgia': 180, 'Fiji': 33,
    'Ethiopia': 11, 'Estonia': 166, 'Denmark': 27, 'Brunei': 260, 'Botswana': 152, 'Bosnia dan Herzegovina': 209, 'Bhutan': 212,
    'Belize': 210, 'Azerbaijan': 145, 'Albania': 5
  };
  /* Nama untuk pencarian hotel: tempat pertama dari nama gabungan, lalu provinsi atau negaranya.
   * 'Bajawa & Riung, Flores' menjadi 'Bajawa, Nusa Tenggara Timur, Indonesia'. */
  function stayPlace(d) {
    if (STAY_NAMES[d.id]) return STAY_NAMES[d.id];
    var name = d.name.split(': ').pop().replace(/\s*\(.*$/, '');
    if (/ & | dan /.test(name)) name = name.split(/ & | dan /)[0].split(',')[0];
    var tail = d.country ? [d.country] : [String(d.place || '').split(', ').pop(), 'Indonesia'];
    return [name].concat(tail.filter(function (x) { return x && x !== name; })).join(', ');
  }

  /* Google Hotels membaca tanggal dan jumlah tamu dari parameter ts: pesan protobuf dalam base64.
   * Isinya satu entri per orang dewasa, tanggal masuk, tanggal keluar, jumlah malam, dan mata uang rupiah. */
  function googleStayTs(depart, ret, people) {
    var msg = function (field, bytes) { return [field << 3 | 2, bytes.length].concat(bytes); };
    var num = function (field, v) { var out = [field << 3]; while (v > 127) { out.push(v & 127 | 128); v >>= 7; } return out.concat(v); };
    var date = function (iso) { var p = iso.split('-'); return num(1, +p[0]).concat(num(2, +p[1]), num(3, +p[2])); };
    var adults = []; for (var i = 0; i < people; i++) adults = adults.concat(msg(1, num(1, 3)));
    var stay = msg(1, date(depart)).concat(msg(2, date(ret)), num(3, nights(depart, ret)));
    var bytes = num(1, 1).concat(msg(2, adults.concat(num(2, 0))),
      msg(3, msg(1, msg(3, [])).concat(msg(2, msg(2, stay).concat(msg(6, num(1, 1)))), msg(5, msg(1, msg(7, [73, 68, 82])).concat(msg(3, []))))));
    return btoa(String.fromCharCode.apply(null, bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  /* Tautan penginapan di sekitar titik destinasi. s = { coords: [lat, lng], place, agodaCity, tripCountry, depart, ret, people };
   * place = nama tempat untuk situs yang mencari dengan teks. agodaCity boleh kosong; tanpa tripCountry tautan Trip.com tidak dibuat. */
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
    var google = 'https://www.google.com/travel/search?' + qs({
      q: 'hotel di ' + s.place, ts: googleStayTs(s.depart, s.ret, n), hl: 'id', gl: 'id', curr: 'IDR'
    });
    var hotelsCom = 'https://id.hotels.com/Hotel-Search?' + qs({
      destination: s.place, latLong: lat.toFixed(4) + ',' + lng.toFixed(4),
      startDate: s.depart, endDate: s.ret, adults: n, sort: 'PRICE_LOW_TO_HIGH'
    });
    // Expedia membaca jumlah orang per kamar ('2,1' = dua kamar untuk tiga orang); satu angka saja dianggap satu kamar.
    var perRoom = []; for (var left = n; left > 0; left -= 2) perRoom.push(Math.min(2, left));
    var expedia = 'https://www.expedia.co.id/Hotel-Search?' + qs({
      destination: s.place, latLong: lat.toFixed(4) + ',' + lng.toFixed(4),
      startDate: s.depart, endDate: s.ret, adults: perRoom.join(','), rooms: perRoom.length, sort: 'PRICE_LOW_TO_HIGH'
    });
    var skyscanner = 'https://www.skyscanner.co.id/hotels/search?' + qs({
      entity_id: s.skyscannerCity, checkin: s.depart, checkout: s.ret, adults: n, rooms: Math.ceil(n / 2),
      sort: 'price', locale: 'id-ID', currency: 'IDR', market: 'ID'
    });
    // Traveloka mencari di sekitar koordinat (titik desimal ditulis koma). Titik memisahkan isian, jadi dibuang dari nama.
    var dmy = function (iso) { return iso.split('-').reverse().join('-'); };
    var traveloka = 'https://www.traveloka.com/id-id/hotel/search?' + qs({
      spec: [dmy(s.depart), dmy(s.ret), nights(s.depart, s.ret), Math.ceil(n / 2), 'PROVIDER_AUTOCOMPLETE',
        (lat.toFixed(4) + '_' + lng.toFixed(4)).replace(/\./g, ','), String(s.place || '').replace(/\./g, ''), n].join('.')
    });
    // tiket.com menulis koordinat sebagai bujur lalu lintang, dan mengganti nama tujuan menjadi 'Hotel Dekat Anda'.
    var tiket = 'https://www.tiket.com/id-id/hotel/search?' + qs({
      room: Math.ceil(n / 2), adult: n, id: lng.toFixed(4) + ',' + lat.toFixed(4), type: 'COORDINATE', q: s.place,
      checkin: s.depart, checkout: s.ret, sort: 'lowest_price'
    });
    // Agoda membaca bujur dari 'longtitude' (salah eja di situsnya); ejaan yang benar ikut dikirim untuk jaga-jaga.
    // Versi HP hanya membaca nomor kota; versi komputer tetap memakai koordinat walaupun nomornya ada.
    var agoda = 'https://www.agoda.com/id-id/search?' + (s.agodaCity ? 'city=' + s.agodaCity + '&' : '') + qs({
      searchType: 9, latitude: lat.toFixed(4), longtitude: lng.toFixed(4), longitude: lng.toFixed(4), radius: 10,
      textToSearch: s.place, checkIn: s.depart, checkOut: s.ret, rooms: Math.ceil(n / 2), adults: n, children: 0,
      currencyCode: 'IDR', sort: 'priceLowToHigh'
    });
    // Trip.com mencari di sekitar titik (jenis 131 = tempat dari peta). Tanda | * ~ memisahkan isian, jadi dibuang dari nama.
    var spot = String(s.place || '').split(',')[0].replace(/[|*~]/g, ' ');
    var trip = 'https://id.trip.com/hotels/list?' + qs({
      cityId: 0, provinceId: 0, countryId: s.tripCountry, destName: spot, searchWord: spot, searchType: 'LM',
      searchValue: '131|0*131*' + lat.toFixed(4) + '|' + lng.toFixed(4) + '|' + spot + '|0*1',
      checkin: s.depart, checkout: s.ret, crn: Math.ceil(n / 2), adult: n, curr: 'IDR', locale: 'id-ID'
    });
    return {
      hotel: [
        { id: 'booking-hotel', name: 'Booking.com', note: 'Hotel dan resor, diurutkan dari harga termurah.', links: [{ label: 'Cari', url: booking([204]) }] },
        { id: 'traveloka-hotel', name: 'Traveloka', note: 'Hotel dan homestay di sekitar tujuan, diurutkan dari yang paling populer.', links: [{ label: 'Cari', url: traveloka }] },
        { id: 'tiket-hotel', name: 'tiket.com', note: 'Diurutkan dari harga termurah. Di sana tujuannya tertulis “Hotel Dekat Anda”.', links: [{ label: 'Cari', url: tiket }] },
        { id: 'agoda', name: 'Agoda', note: 'Hotel dan homestay, diurutkan dari harga termurah.' + (s.agodaCity ? '' : ' Di HP, tujuan dan tanggalnya perlu diisi lagi di sana.'), links: [{ label: 'Cari', url: agoda }] },
        { id: 'trip-hotel', name: 'Trip.com', note: 'Hotel dan homestay di sekitar tujuan, dengan jarak ke setiap hotel.', links: [{ label: 'Cari', url: trip }] },
        { id: 'google-hotels', name: 'Google Hotels', note: 'Bandingkan harga kamar yang sama di banyak situs pemesanan.', links: [{ label: 'Cari', url: google }] },
        { id: 'hotels-com', name: 'Hotels.com', note: 'Hotel dan vila, diurutkan dari harga termurah.', links: [{ label: 'Cari', url: hotelsCom }] },
        { id: 'expedia-hotel', name: 'Expedia', note: 'Diurutkan dari harga termurah. Hasilnya memakai tanggalmu, walaupun kolom tanggal di sana bisa tertulis lain.', links: [{ label: 'Cari', url: expedia }] },
        { id: 'skyscanner-hotel', name: 'Skyscanner', note: 'Membandingkan harga dari banyak situs, diurutkan dari yang termurah.', links: [{ label: 'Cari', url: skyscanner }] }
      ].filter(function (x) { return (x.id !== 'trip-hotel' || s.tripCountry) && (x.id !== 'skyscanner-hotel' || s.skyscannerCity); }),
      other: [
        { id: 'booking-homestay', name: 'Guesthouse & homestay', note: 'Lewat Booking.com, diurutkan dari harga termurah.', links: [{ label: 'Cari', url: booking([216, 222]) }] },
        { id: 'booking-hostel', name: 'Hostel', note: 'Kasur asrama atau kamar privat, lewat Booking.com.', links: [{ label: 'Cari', url: booking([203]) }] },
        { id: 'airbnb', name: 'Airbnb', note: 'Rumah, vila, dan apartemen untuk keluarga atau rombongan.', links: [{ label: 'Cari', url: airbnb }] }
      ]
    };
  }

  /* Tautan penginapan untuk destinasi d mengikuti rencana t dari perencana biaya. */
  function stayFor(d, t) {
    var base = STAY_BASES[d.id];
    var s = stayLinks({ coords: base ? base.coords : d.coords, place: base ? base.place : stayPlace(d), agodaCity: AGODA_CITIES[d.id], skyscannerCity: SKYSCANNER_CITIES[d.id],
      tripCountry: TRIP_COUNTRIES[base ? base.country : d.country || 'Indonesia'], depart: t.depart, ret: t.ret, people: t.people });
    s.town = base ? base.town : '';
    return s;
  }

  /* ---------- Harga dari data/harga/<ASAL>.json ---------- */
  var MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  /* Bulan terbaik dari teks seperti "Maret–Mei, September–Oktober": 12 nilai true/false, Januari lebih dulu.
   * "Sepanjang tahun" menghasilkan semua true. */
  function bestMonths(text) {
    var out = MONTHS.map(function () { return /sepanjang tahun/i.test(text || ''); });
    var name = '(' + MONTHS_LONG.join('|') + ')';
    String(text || '').replace(new RegExp(name + '(?:\\s*–\\s*(?:awal |akhir )?' + name + ')?', 'gi'), function (all, a, b) {
      var at = function (m) { return MONTHS_LONG.map(function (x) { return x.toLowerCase(); }).indexOf(m.toLowerCase()); };
      var i = at(a), end = b ? at(b) : i;
      for (;; i = (i + 1) % 12) { out[i] = true; if (i === end) break; }
      return all;
    });
    return out;
  }
  function monthLabel(ym, long) {
    var y = ym.slice(0, 4), m = +ym.slice(5, 7) - 1;
    return (long ? MONTHS_LONG[m] : MONTHS[m]) + ' ' + y;
  }
  function rangeLabel(a, b) {
    var da = parse(a), db = parse(b);
    if (da.getFullYear() === db.getFullYear()) return da.getDate() + ' ' + MONTHS[da.getMonth()] + ' – ' + dateLabel(b);
    return dateLabel(a) + ' – ' + dateLabel(b);
  }
  function transfersLabel(n, back) {
    var one = function (x) { return x ? x + ' transit' : 'langsung'; };
    if (back == null || back === n) return n ? n + ' transit' : 'Langsung';
    return 'Pergi ' + one(n) + ', pulang ' + one(back);
  }
  function hoursLabel(min) {
    if (!min) return '';
    var h = Math.floor(min / 60), m = min % 60;
    return (h ? h + ' jam' : '') + (m ? (h ? ' ' : '') + m + ' menit' : '');
  }

  /* months: { 'YYYY-MM': [...] } menjadi daftar bulan berurutan. Urutan isi larik ada di tools/harga.js.
   * Tarif yang tanggal perginya sudah lewat dibuang; tarif terendah diberi tanda cheapest. */
  function priceMonths(months, today) {
    var list = Object.keys(months || {}).sort().map(function (m) {
      var f = months[m];
      return {
        month: m, price: f[0], depart: f[1], ret: f[2], airline: f[3], transfers: f[4],
        transfersBack: f[5] == null ? f[4] : f[5], durTo: f[6] || 0, durBack: f[7] || 0,
        kind: f[8] || 0, airlineBack: f[9] || f[3], hubTo: f[10] || '', hubBack: f[11] || '',
        approx: !!f[12], airline2: f[13] || '', airline2Back: f[14] || f[13] || '', basis: f[15] || 0, via: f[16] || ''
      };
    }).filter(function (f) { return f.price > 0 && f.depart >= today && f.ret > f.depart; });
    var min = Math.min.apply(null, list.map(function (f) { return f.price; }));
    list.forEach(function (f) { f.cheapest = f.price === min; });
    return list;
  }
  function fareFor(list, depart) {
    var m = depart.slice(0, 7);
    for (var i = 0; i < list.length; i++) if (list[i].month === m) return list[i];
    return null;
  }

  // Jenis 2 dan 3 disusun dari tiket terpisah lewat kota transit.
  function split(f) { return f.kind === 2 || f.kind === 3; }
  function hubName(c, data) { return HUBS[c] || (data && data.hubs && data.hubs[c]) || c; }
  /* Ringkasan satu baris, misalnya "Lion Air · 1 transit · lewat Dubai". */
  function fareSummary(f, data) {
    var a = airlineName(data, f.airline), b = airlineName(data, f.airlineBack);
    var hubs = [f.hubTo, f.hubBack].filter(function (h, i, all) { return h && all.indexOf(h) === i; });
    return (f.via ? 'Terbang dari ' + f.via + ' · ' : '') + (a === b ? a : a + ' / ' + b) + ' · ' + transfersLabel(f.transfers, f.transfersBack) +
      (hubs.length ? ' · lewat ' + hubs.map(function (h) { return hubName(h, data); }).join(' dan ') : '');
  }
  /* Keterangan lengkap: jenis tiket, transit, dan lama perjalanan, sebagai daftar kalimat. */
  /* Catatan untuk tarif yang terbang dari bandara kota lain, misalnya Bandung lewat Soekarno-Hatta. */
  function groundNote(f) {
    var g = null;
    Object.keys(GROUND).forEach(function (k) { if (GROUND[k].via === f.via) g = GROUND[k]; });
    if (!g) return '';
    return 'Penerbangan dari ' + g.city + ' ke sini belum banyak tercatat, jadi harga ini terbang dari ' + g.viaCity + ' (' + g.via + '). ' +
      'Sudah termasuk perkiraan perjalanan darat ' + g.city + '–' + g.airport + ' pulang pergi Rp' + Math.round(g.cost * 2 / 1000) + ' rb' +
      ' per orang (' + g.mode + ', sekitar ' + g.hours + ' sekali jalan, jadi berangkatlah jauh sebelum jadwal terbang).';
  }
  function fareNotes(f, data) {
    var a = airlineName(data, f.airline), b = airlineName(data, f.airlineBack), out = [];
    if (f.via) out.push(groundNote(f));
    if (f.kind === 0) out.push('Satu tiket pulang pergi dengan ' + a + '.');
    else if (f.kind === 1) out.push('Dua tiket sekali jalan: pergi dengan ' + a + ', pulang dengan ' + b + '. Dipesan terpisah.');
    else if (f.kind === 3) {
      var hub = hubName(f.hubTo, data), c = airlineName(data, f.airline2);
      out.push('Belum ada data satu tiket ke sini, jadi harganya disusun dari dua tiket pulang pergi yang dipesan terpisah: ' +
        'ke ' + hub + ' dengan ' + a + ', lalu ' + hub + ' ke tujuan dengan ' + c + '.');
      out.push(f.approx
        ? 'Perkiraan kasar: tanggal tiket kedua belum tentu cocok dengan tanggal di atas, jadi harga sebenarnya bisa berbeda. Cek jadwalnya di situs pemesanan.'
        : 'Tiket kedua berangkat 0 sampai 3 hari setelah tiba di ' + hub + ' dan kembali sebelum penerbangan pulang.');
      out.push('Dengan tiket terpisah kamu perlu ambil bagasi dan check-in ulang di ' + hub + '. Bila penerbangan pertama terlambat, penerbangan berikutnya tidak menunggu, jadi sisakan waktu singgah yang longgar dan cek aturan visa transit.');
    }
    else if (f.kind === 4) {
      out.push(f.basis === 0
        ? 'Belum ada data tiket dari kota asal ke sini, jadi harganya diperkirakan dari tiket pulang pergi arah sebaliknya (dari tujuan ke kota asal) dengan ' + a + '. Tanggal di atas mengikuti tiket itu.'
        : 'Belum ada data tiket pulang pergi untuk rute ini, jadi harganya diperkirakan dari dua kali harga tiket sekali jalan ' +
          (f.basis === 1 ? 'ke tujuan' : 'dari tujuan ke kota asal') + ' dengan ' + a + '. Tanggal pulang hanya contoh.');
      out.push('Harga sebenarnya bisa berbeda. Cek jadwal dan harganya di situs pemesanan di bawah.');
    }
    else {
      var legs = [];
      if (f.hubTo) legs.push('pergi lewat ' + hubName(f.hubTo, data));
      if (f.hubBack) legs.push('pulang lewat ' + hubName(f.hubBack, data));
      out.push('Rute ini belum tercatat sebagai satu tiket, jadi harganya disusun dari tiket terpisah: ' + legs.join(', ') + '. Penerbangan pergi dimulai dengan ' + a + ', pulang dengan ' + b + '.');
      out.push('Dengan tiket terpisah kamu perlu ambil bagasi dan check-in ulang di kota transit. Bila penerbangan pertama terlambat, penerbangan berikutnya tidak menunggu, jadi sisakan waktu singgah minimal 3 jam dan cek aturan visa transit.');
    }
    if (f.transfers || f.transfersBack) {
      out.push('Ada transit (' + transfersLabel(f.transfers, f.transfersBack).toLowerCase() + '). Waktu tempuh lebih lama dari penerbangan langsung; cek lama singgah' +
        (split(f) ? '.' : ' dan apakah bagasi langsung diteruskan ke tujuan.'));
    }
    var d = [];
    if (f.durTo) d.push('pergi sekitar ' + hoursLabel(f.durTo));
    if (f.durBack) d.push('pulang sekitar ' + hoursLabel(f.durBack));
    if (d.length) out.push('Lama perjalanan termasuk singgah: ' + d.join(', ') + '.');
    return out;
  }

  var priceCache = {};
  function loadPrices(origin) {
    if (!priceCache[origin]) {
      // Data diperbarui sekali sehari, jadi tanggal hari ini cukup untuk melewati cache lama.
      priceCache[origin] = fetch('data/harga/' + origin + '.json?d=' + isoDate(new Date())).then(function (r) {
        // Kota asal yang datanya belum pernah diambil dianggap belum punya harga, bukan galat.
        if (r.status === 404) return { routes: {} };
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
      priceCache[origin].catch(function () { delete priceCache[origin]; });
    }
    return priceCache[origin];
  }

  /* ---------- Rencana perjalanan bersama ---------- */
  function clampInt(v, min, max, fallback) {
    v = parseInt(v, 10);
    return isNaN(v) ? fallback : Math.min(max, Math.max(min, v));
  }

  /* Satu sumber data untuk perencana biaya dan bagian tiket. Perubahan diteruskan ke pendengar lewat on(). */
  function createTrip(d, App, styles) {
    var today = isoDate(new Date());
    var ids = styles.map(function (x) { return x.id; });
    var savedDepart = App.store.get('depart', '');
    var savedFrom = App.store.get('origin', 'CGK');
    var state = {
      days: clampInt(d.days && d.days[0], 1, 21, 3),
      people: clampInt(App.store.get('people', 1), 1, 20, 1),
      style: ids.indexOf(App.store.get('style', 'sedang')) !== -1 ? App.store.get('style', 'sedang') : 'sedang',
      from: ORIGINS.some(function (o) { return o[0] === savedFrom; }) ? savedFrom : 'CGK',
      depart: parse(savedDepart) && savedDepart >= today ? savedDepart : addDays(today, 30),
      mode: ''   // kendaraan pilihan di perencana: '' = otomatis, 'pesawat', atau id dari Darat (kereta, bus, mobil)
    };
    var subs = [];
    function get() {
      var out = {};
      for (var k in state) out[k] = state[k];
      out.nights = Math.max(1, state.days - 1);
      out.ret = addDays(state.depart, out.nights);
      out.today = today;
      return out;
    }
    return {
      get: get,
      set: function (patch) {
        if ('days' in patch) state.days = clampInt(patch.days, 1, 21, state.days);
        if ('people' in patch) { state.people = clampInt(patch.people, 1, 20, state.people); App.store.set('people', state.people); }
        if ('style' in patch && ids.indexOf(patch.style) !== -1) { state.style = patch.style; App.store.set('style', state.style); }
        if ('from' in patch && ORIGINS.some(function (o) { return o[0] === patch.from; })) { state.from = patch.from; state.mode = ''; App.store.set('origin', state.from); }
        if ('mode' in patch) state.mode = String(patch.mode || '');
        if ('depart' in patch) {
          state.depart = parse(patch.depart) && patch.depart >= today ? patch.depart : today;
          App.store.set('depart', state.depart);
        }
        var now = get();
        subs.forEach(function (fn) { fn(now, patch); });
      },
      on: function (fn) { subs.push(fn); }
    };
  }

  /* Rincian biaya. costPerDay = biaya harian per orang untuk gaya itu, split dari TRAVEL.STYLES.
   * Akomodasi dihitung per malam, makan, transport, dan aktivitas per hari. flightPerPerson boleh null. */
  function breakdown(costPerDay, split, days, people, flightPerPerson) {
    var n = Math.max(1, days - 1);
    var r = function (v) { return Math.round(v / 1000) * 1000; };
    var out = {
      nights: n,
      stay: r(costPerDay * split.stay * people * n),
      food: r(costPerDay * split.food * people * days),
      transport: r(costPerDay * split.transport * people * days),
      activity: r(costPerDay * split.activity * people * days),
      flight: flightPerPerson == null ? null : r(flightPerPerson * people)
    };
    out.total = out.stay + out.food + out.transport + out.activity + (out.flight || 0);
    return out;
  }

  /* Harga tiket untuk rencana: { kind, fare, list, data }.
   * kind: nocode, same, no-origin, empty, missing (bulan itu tidak ada data), ok, error. */
  /* Semua bandara di teks gateway, berurutan: [{ code, name }]. Nama diambil dari teks sebelum kodenya,
   * misalnya "Bandara Silangit (DTB) atau Kualanamu, Medan (KNO)" memberi Silangit dan Kualanamu, Medan. */
  function airports(d) {
    var text = (d && d.gateway) || '', out = [], re = /\(([A-Z]{3})\)/g, m, last = 0;
    while ((m = re.exec(text))) {
      var name = text.slice(last, m.index).replace(/^[\s,;]*(atau|lewat|lalu|via|dan)?\s*/i, '').replace(/^Bandara\s+/i, '').replace(/[\s,]+$/, '');
      if (out.every(function (a) { return a.code !== m[1]; })) out.push({ code: m[1], name: name || m[1] });
      last = m.index + m[0].length;
    }
    return out;
  }

  /* Harga tiket untuk rencana. target: objek destinasi (memakai bandara alternatif bila bandara utama
   * belum punya harga) atau satu kode bandara. Hasil: { kind, fare, list, data, code, alt, main }. */
  function quote(target, t) {
    var list0 = typeof target === 'string' ? (target ? [{ code: target, name: target }] : []) : airports(target);
    if (!list0.length) return Promise.resolve({ kind: 'nocode' });
    var main = list0[0];
    if (sameCity(t.from, main.code)) return Promise.resolve({ kind: 'same' });
    if (typeof target !== 'string' && byLand(t.from, target)) return Promise.resolve({ kind: 'same', land: true });
    if (PRICE_ORIGINS.indexOf(t.from) === -1) return Promise.resolve({ kind: 'no-origin' });
    return loadPrices(t.from).then(function (data) {
      var base = pickRoute(data, list0, t.from, t.today);
      if (!base.list.length) { base.kind = 'empty'; return base; }
      base.fare = fareFor(base.list, t.depart);
      base.kind = base.fare ? 'ok' : 'missing';
      return base;
    }, function () { return { kind: 'error' }; });
  }
  /* Daftar harga per bulan ke bandara utama, atau ke bandara alternatif pertama yang punya data. */
  function pickRoute(data, list0, from, today) {
    var main = list0[0], use = main, list = [];
    for (var i = 0; i < list0.length; i++) {
      if (sameCity(from, list0[i].code)) continue;
      list = priceMonths(data.routes && data.routes[list0[i].code], today);
      if (list.length) { use = list0[i]; break; }
    }
    // Tanpa harga sama sekali: bandara terdekat yang punya harga (dicatat tools/harga.js di data.near).
    var near = !list.length && data.near && data.near[main.code];
    if (near && !sameCity(from, near.code)) {
      list = priceMonths(data.routes && data.routes[near.code], today);
      if (list.length) return { data: data, list: list, code: near.code, alt: { code: near.code, name: near.name, km: near.km }, main: main };
    }
    return { data: data, list: list, code: list.length ? use.code : main.code, alt: list.length && use.code !== main.code ? use : null, main: main };
  }

  /* Perkiraan total per orang untuk kartu beranda: biaya di tujuan selama days hari ditambah tiket
   * pulang pergi termurah yang tercatat. data boleh null (harga belum dimuat atau kota asal tanpa data).
   * Hasil: { total, local, flight, status } dengan status 'ok', 'same' (tanpa tiket), atau 'none'. */
  function estimate(d, style, days, data, from, today) {
    var local = breakdown(d.cost[style.id], style.split, days, 1, null).total;
    var list0 = airports(d);
    // Kereta atau bus dipakai bila sekali jalan paling lama 8 jam (misalnya Jakarta ke Bandung atau Yogyakarta),
    // dan sebagai cadangan bila belum ada harga tiket pesawat.
    var land = travel(d, from);
    var byRoad = function (m) { var c = global.Darat.perPerson(m, 1); return { total: local + c, local: local, flight: c, status: 'land', mode: m }; };
    if (land.pref) return byRoad(land.pref);
    if (list0.length && sameCity(from, list0[0].code)) return { total: local, local: local, flight: 0, status: 'same' };
    if (!list0.length || byLand(from, d)) return land.cheap ? byRoad(land.cheap) : { total: local, local: local, flight: 0, status: 'same' };
    if (!data) return land.cheap ? byRoad(land.cheap) : { total: local, local: local, flight: null, status: 'none' };
    var r = pickRoute(data, list0, from, today);
    var cheap = r.list.filter(function (f) { return f.cheapest; })[0];
    if (!cheap) return land.cheap ? byRoad(land.cheap) : { total: local, local: local, flight: null, status: 'none' };
    var flight = Math.round(cheap.price / 1000) * 1000;
    return { total: local + flight, local: local, flight: flight, status: 'ok', fare: cheap, alt: r.alt };
  }

  /* Pilihan perjalanan darat dari js/darat.js: opt (semua kendaraan), pref (dipakai otomatis), cheap (cadangan),
   * dan auto: kendaraan bawaan perencana ('pesawat' atau id kendaraan darat). */
  function travel(d, from) {
    var D = global.Darat, list0 = airports(d);
    var none = { opt: null, pref: null, cheap: null, auto: 'pesawat' };
    if (!D) return none;
    var opt = D.options(from, d);
    if (!opt) return none;
    var pref = D.preferred(opt);
    return { opt: opt, pref: pref, cheap: D.cheapest(opt), auto: pref ? pref.id : (!list0.length || byLand(from, d) || sameCity(from, list0[0].code) ? opt.modes[0].id : 'pesawat') };
  }

  /* Kalimat penjelasan bila harga memakai bandara alternatif. */
  function altNote(q) {
    return q && q.alt ? 'Belum ada harga ke ' + q.main.name + ' (' + q.main.code + '). Harga ini ke ' + q.alt.name + ' (' + q.alt.code + ')' +
      (q.alt.km ? ', bandara terdekat sekitar ' + Math.round(q.alt.km / 10) * 10 + ' km dari sana' : '') + ', lalu lanjut lewat darat, kapal, atau penerbangan lanjutan seperti di bagian Cara ke sana. Biaya lanjutan itu belum termasuk.' : '';
  }
  function airlineName(data, c) { return (data && data.airlines && data.airlines[c]) || c || 'Beberapa maskapai'; }
  function priceOriginNames() {
    var names = ORIGINS.filter(function (o) { return PRICE_ORIGINS.indexOf(o[0]) !== -1; }).map(function (o) { return o[1].split(',')[0]; });
    return names.slice(0, -1).join(', ') + ', dan ' + names[names.length - 1];
  }
  function originOptions(selected) {
    return ORIGINS.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === selected ? ' selected' : '') + '>' + o[1] + ' (' + o[0] + ')</option>';
    }).join('');
  }

  /* Rencana harian sesuai lama liburan. Hari pertama (tiba) dan hari terakhir bila berisi kepulangan dipertahankan.
   * Bila hari lebih sedikit, hari tengah yang tidak muat dikembalikan di skipped.
   * Bila lebih banyak, hari tambahan disisipkan sebelum hari pulang dan diisi tempat unggulan. */
  var DEPART_DAY = /pulang|kembali|bandara|berangkat|terbang|check-out|perjalanan balik/i;
  function planItinerary(itin, highlights, days) {
    var n = itin.length, endsHome = n > 1 && DEPART_DAY.test(itin[n - 1]);
    var plan = itin.map(function (text) { return { text: text }; }), skipped = [];
    if (days < n) {
      if (endsHome && days >= 2) {
        skipped = itin.slice(days - 1, n - 1);
        plan = plan.slice(0, days - 1).concat(plan[n - 1]);
      } else {
        skipped = itin.slice(days, endsHome ? n - 1 : n);
        plan = plan.slice(0, days);
      }
    } else if (days > n) {
      var extra = [];
      for (var i = 0; i < days - n; i++) {
        var h = highlights && highlights[i];
        extra.push({ extra: true, text: h ? 'Waktu lebih untuk ' + h.title + ': ' + h.text : 'Hari santai: kembali ke tempat favorit, cari oleh-oleh, atau istirahat.' });
      }
      plan = endsHome ? plan.slice(0, n - 1).concat(extra, plan[n - 1]) : plan.concat(extra);
    }
    return { plan: plan, skipped: skipped };
  }

  /* Perkiraan biaya makan per orang per hari dibagi sarapan, makan siang, dan makan malam. */
  function mealSplit(perDay) {
    var r = function (v) { return Math.round(v / 1000) * 1000; };
    return { breakfast: r(perDay * 0.25), lunch: r(perDay * 0.35), dinner: r(perDay * 0.4) };
  }

  /* ---------- Tampilan bagian Tiket & penginapan ---------- */
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  var PLANE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  function rows(items) {
    return items.map(function (it) {
      return '<li><div class="pesan-text"><span class="pesan-name">' + esc(it.name) + '</span>' +
        '<span class="pesan-note">' + esc(it.note) + '</span></div>' +
        '<div class="pesan-go">' + it.links.map(function (l) {
          return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ARROW +
            '<span class="visually-hidden"> ' + (it.land ? 'untuk ' + esc(it.name.toLowerCase()) : 'di ' + esc(it.name)) + ' (tab baru)</span></a>';
        }).join('') + '</div></li>';
    }).join('');
  }

  function section() {
    return '<section class="pesan" id="pesan" aria-labelledby="pesan-title">' +
      '<h2 id="pesan-title">Tiket & penginapan</h2>' +
      '<p class="pesan-summary" id="pesan-summary" aria-live="polite"></p>' +
      '<div id="pesan-results"></div>' +
      '<p class="pesan-note-foot">Tautan membuka pencarian yang rute, tanggal, dan jumlah orangnya sudah terisi. Harga final dan ketersediaan ada di situs pemesanan. Penginapan dicari di sekitar titik peta destinasi; Google Hotels dan Skyscanner mencari dari nama tempat atau kotanya. Singgah tidak menerima komisi dari tautan ini.</p>' +
    '</section>';
  }

  /* Bagian Tiket & penginapan mengikuti rencana dari perencana biaya. */
  function mount(d, trip, App) {
    var code = App.airport(d);
    var summary = document.getElementById('pesan-summary');
    var results = document.getElementById('pesan-results');
    var originName = function (c) { for (var i = 0; i < ORIGINS.length; i++) if (ORIGINS[i][0] === c) return ORIGINS[i][1]; return c; };
    var seq = 0, focusCard = false;

    function render(t) {
      summary.innerHTML = esc(rangeLabel(t.depart, t.ret)) + ' · ' + t.nights + ' malam · ' + t.people + ' orang · dari ' + esc(originName(t.from)) +
        '. <a href="#calc">Ubah rencana</a>';
      // Kota dengan sedikit penerbangan (Bandung) mencari dari bandara besar terdekat.
      var g = GROUND[t.from], searchFrom = g ? g.via : t.from;
      var html = '<h3 class="pesan-head">Tiket pesawat' +
        (code && !sameCity(t.from, code) && !byLand(t.from, d) ? ' <span class="route">' + searchFrom + PLANE + code + '</span>' : '') + '</h3>';
      if (!code) html += '<p class="pesan-empty">Bandara tujuan belum tercatat untuk destinasi ini.</p>';
      else if (sameCity(t.from, code)) html += '<p class="pesan-empty">Destinasi ini ada di kota asalmu, jadi tidak perlu tiket pesawat. Ganti kota asal di perencana biaya untuk mencari penerbangan.</p>';
      else if (byLand(t.from, d)) html += '<p class="pesan-empty">Destinasi ini dekat dari ' + esc(originName(t.from)) + ', jadi lebih praktis lewat darat (bus, travel, kereta, atau mobil) dan tidak dihitung tiket pesawatnya. Ganti kota asal di perencana biaya untuk mencari penerbangan.</p>';
      else html += '<div class="harga" id="pesan-harga" aria-live="polite"></div>' +
        (g ? '<p class="pesan-via">Penerbangan dari ' + esc(g.city) + ' masih sedikit, jadi pencarian di bawah dimulai dari ' + esc(g.viaCity) + ' (' + g.via + '). Untuk penerbangan langsung, cari dari ' + t.from + ' di situs pemesanan.</p>' : '') +
        '<ul class="pesan-list">' + rows(flightLinks({ from: searchFrom, to: code, depart: t.depart, ret: t.ret, people: t.people, abroad: !!d.country })) + '</ul>';
      // Kendaraan lain (kereta, bus, mobil) bila destinasi bisa dicapai lewat darat dari kota asal.
      var tv = travel(d, t.from), D = global.Darat;
      if (tv.opt) {
        html += '<h3 class="pesan-head">Kendaraan lain</h3><ul class="pesan-list">' + rows(tv.opt.modes.map(function (m) {
          var price = m.car != null
            ? 'sekitar ' + App.rupiahShort(m.car) + ' per mobil sekali jalan (bensin, tol' + (m.ferry ? ', kapal' : '') + ')' + (t.people > 1 ? ', ' + App.rupiahShort(m.car / t.people) + ' per orang' : '')
            : App.rupiahShort(m.low) + '–' + App.rupiahShort(m.high) + ' per orang sekali jalan';
          return { name: m.name, note: price + ' · ' + D.hoursLabel(m.hours) + (tv.opt.ferries.length ? ' · termasuk kapal ' + tv.opt.ferries.join(' dan ') : '') + '.',
            links: D.links(m, t.from, d), land: true };
        })) + '</ul><p class="pesan-via">Perkiraan kasar dari jarak sekitar ' + tv.opt.km + ' km; harga dan jadwal sebenarnya bisa berbeda. Pilih kendaraan di perencana biaya untuk memasukkannya ke total.</p>';
      }
      if (d.coords) {
        var s = stayFor(d, t);
        html += '<h3 class="pesan-head">Hotel' + (s.town ? ' di ' + esc(s.town) : '') + '</h3><ul class="pesan-list">' + rows(s.hotel) + '</ul>' +
          '<h3 class="pesan-head">Akomodasi lain</h3><ul class="pesan-list">' + rows(s.other) + '</ul>';
      }
      results.innerHTML = html;
      prices(t);
    }

    function prices(t) {
      var box = document.getElementById('pesan-harga');
      if (!box) return;
      var mine = ++seq;
      box.innerHTML = '<p class="harga-empty" data-kind="loading">Memuat harga termurah…</p>';
      quote(d, t).then(function (q) {
        if (mine !== seq) return;
        if (q.kind === 'no-origin') { box.innerHTML = '<p class="harga-empty">Harga tiket baru tersedia dari ' + priceOriginNames() + '. Dari kota ini, bandingkan harga lewat pencarian di bawah.</p>'; return; }
        if (q.kind === 'error') { box.innerHTML = '<p class="harga-empty">Harga gagal dimuat. Muat ulang halaman, atau bandingkan lewat pencarian di bawah.</p>'; return; }
        if (q.kind === 'empty') { box.innerHTML = '<p class="harga-empty">Belum ada data harga untuk rute ini. Bandingkan langsung lewat pencarian di bawah.</p>'; return; }
        var list = q.list, chosen = t.depart.slice(0, 7);
        var shown = q.fare || list.filter(function (f) { return f.cheapest; })[0];
        var tripDays = nights(shown.depart, shown.ret) + 1;
        var canUse = tripDays >= 1 && tripDays <= 21 && !(shown.depart === t.depart && tripDays === t.days);
        var compare = flightLinks({ from: shown.via || t.from, to: q.code, depart: shown.depart, ret: shown.ret, people: t.people, abroad: !!d.country });
        var max = Math.max.apply(null, list.map(function (f) { return f.price; }));
        var min = Math.min.apply(null, list.map(function (f) { return f.price; }));
        box.innerHTML =
          '<div class="harga-card" tabindex="-1">' +
            '<p class="harga-label">' + (q.fare ? 'Perkiraan termurah di ' + monthLabel(shown.month, true) : 'Belum ada harga untuk ' + monthLabel(chosen, true) + '. Perkiraan termurah yang tercatat') + '</p>' +
            '<p class="harga-price">' + App.rupiah(shown.price) + '<span>per orang, pulang pergi</span></p>' +
            (q.alt ? '<p class="harga-alt">' + esc(altNote(q)) + '</p>' : '') +
            '<p class="harga-meta">' + (q.alt ? q.alt.code + ' · ' : '') + rangeLabel(shown.depart, shown.ret) + ' (' + tripDays + ' hari) · ' + esc(fareSummary(shown, q.data)) + '</p>' +
            '<ul class="harga-notes' + (shown.kind >= 2 ? ' is-warn' : '') + '">' + fareNotes(shown, q.data).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
            (t.people > 1 ? '<p class="harga-meta">Sekitar ' + App.rupiah(shown.price * t.people) + ' untuk ' + t.people + ' orang</p>' : '') +
            (!canUse ? '' : '<div class="harga-actions"><button type="button" class="harga-use" data-dep="' + shown.depart + '" data-days="' + tripDays + '">Pakai tanggal ini</button></div>') +
            '<div class="harga-compare">' +
              '<p class="harga-compare-title">Bandingkan harga tanggal ini, sering lebih murah di situs lain:</p>' +
              '<ul>' + compare.map(function (it) {
                return '<li><span class="harga-site">' + esc(it.name) + '</span>' + it.links.map(function (l) {
                  return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + (it.links.length > 1 ? esc(l.label) : 'Cek harga') + ARROW +
                    '<span class="visually-hidden"> di ' + esc(it.name) + ' (tab baru)</span></a>';
                }).join('') + '</li>';
              }).join('') + '</ul>' +
            '</div>' +
          '</div>' +
          '<p class="harga-sub" id="harga-sub">Termurah per bulan. Pilih bulan untuk berangkat di tanggal tarif itu.</p>' +
          '<ul class="harga-months" aria-labelledby="harga-sub">' + list.map(function (f) {
            var h = max === min ? 60 : Math.round(30 + 70 * (f.price - min) / (max - min));
            return '<li><button type="button" data-dep="' + f.depart + '" aria-pressed="' + (f.month === chosen) + '"' +
              (f.cheapest ? ' class="is-cheapest"' : '') + ' aria-label="' + monthLabel(f.month, true) + ', ' + App.rupiah(f.price) + (f.cheapest ? ', termurah' : '') + (split(f) ? ', tiket terpisah' : f.kind === 4 ? ', perkiraan' : '') + '">' +
              '<span class="harga-bar" style="height:' + h + '%"></span>' +
              '<span class="harga-mp">' + App.rupiahShort(f.price) + '</span>' +
              '<span class="harga-mm">' + monthLabel(f.month) + (f.kind >= 2 ? '<span class="harga-sep" aria-hidden="true">*</span>' : '') + '</span></button></li>';
          }).join('') + '</ul>' +
          (list.some(split) ? '<p class="harga-foot">* Disusun dari tiket terpisah lewat kota transit' + (list.some(function (f) { return split(f) && f.approx; }) ? '; sebagian perkiraan kasar karena tanggal tiketnya belum tentu cocok' : '') + '.</p>' : '') +
          (list.some(function (f) { return f.via; }) && !list.every(function (f) { return f.via; }) ? '<p class="harga-foot">Bulan yang terbang dari ' + esc(list.filter(function (f) { return f.via; })[0].via) + ' sudah termasuk perjalanan darat ke bandara pulang pergi.</p>' : '') +
          (list.some(function (f) { return f.kind === 4; }) ? '<p class="harga-foot">* Perkiraan dari harga tiket satu arah karena rute pulang pergi ini belum tercatat.</p>' : '') +
          '<p class="harga-foot">Perkiraan per orang, kelas ekonomi, termasuk penerbangan transit, dari harga yang ditemukan pengguna Aviasales beberapa hari terakhir, diperbarui ' +
            dateLabel(String(q.data.updated).slice(0, 10)) + '. Singgah tidak bisa membaca harga Traveloka atau tiket.com secara langsung, dan di sana sering ada promo atau tiket sekali jalan yang lebih murah, jadi bandingkan dulu sebelum memesan.</p>';
        if (focusCard) { focusCard = false; box.querySelector('.harga-card').focus({ preventScroll: true }); }
      });
    }

    results.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-dep]');
      if (!b) return;
      var patch = { depart: b.getAttribute('data-dep') };
      if (b.hasAttribute('data-days')) patch.days = +b.getAttribute('data-days');
      focusCard = true;
      trip.set(patch);
    });
    trip.on(render);
    render(trip.get());
  }

  global.Pesan = {
    ORIGINS: ORIGINS, PRICE_ORIGINS: PRICE_ORIGINS, GROUND: GROUND, travel: travel, bestMonths: bestMonths, section: section, mount: mount,
    HUBS: HUBS, airports: airports, pickRoute: pickRoute, estimate: estimate, altNote: altNote, fareSummary: fareSummary, fareNotes: fareNotes, hoursLabel: hoursLabel,
    createTrip: createTrip, breakdown: breakdown, planItinerary: planItinerary, mealSplit: mealSplit, quote: quote, airlineName: airlineName,
    priceOriginNames: priceOriginNames, originOptions: originOptions, transfersLabel: transfersLabel,
    flightLinks: flightLinks, stayLinks: stayLinks, stayPlace: stayPlace, stayFor: stayFor, STAY_NAMES: STAY_NAMES, STAY_BASES: STAY_BASES, AGODA_CITIES: AGODA_CITIES, SKYSCANNER_CITIES: SKYSCANNER_CITIES, TRIP_COUNTRIES: TRIP_COUNTRIES, loadPrices: loadPrices,
    priceMonths: priceMonths, fareFor: fareFor, monthLabel: monthLabel, rangeLabel: rangeLabel,
    isoDate: isoDate, addDays: addDays, nights: nights, dateLabel: dateLabel, sameCity: sameCity, byLand: byLand
  };
})(typeof window !== 'undefined' ? window : this);
