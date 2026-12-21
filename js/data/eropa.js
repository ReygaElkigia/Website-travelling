/* Destinasi di Eropa.
 * visa: ketentuan umum untuk pemegang paspor Indonesia; selalu cek aturan terbaru di kedutaan/situs resmi.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var SCHENGEN = 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen.';
  var TRANSIT = 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam';

  TRAVEL.add([
    {
      id: 'amsterdam',
      name: 'Amsterdam',
      place: 'Belanda',
      country: 'Belanda',
      region: 'eropa-barat',
      coords: [52.3676, 4.9041],
      categories: ['kota', 'budaya'],
      tagline: 'Rumah-rumah miring di tepi kanal, sepeda, dan ladang tulip.',
      summary: 'Jaringan kanal abad ke-17 di Amsterdam masuk daftar Warisan Dunia UNESCO. Kota ini kecil dan datar, jadi paling seru dijelajahi dengan sepeda atau perahu. Di musim semi, ladang tulip di sekitarnya berbunga warna-warni.',
      bestTime: 'April–Mei, Juni–Agustus',
      bestTimeNote: 'April–Mei musim tulip; musim panas hangat dan hari panjang.',
      days: [3, 4],
      gateway: 'Bandara Schiphol (AMS)',
      access: 'Kereta dari Schiphol ke Amsterdam Centraal sekitar 15–20 menit. Di kota, gunakan trem, sepeda sewaan, atau jalan kaki.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1800000, sedang: 3400000, nyaman: 7500000 },
      highlights: [
        { title: 'Kanal dan perahu', text: 'Menyusuri kanal Herengracht dan Prinsengracht dengan perahu.' },
        { title: 'Rijksmuseum', text: 'Karya Rembrandt dan Vermeer, termasuk The Night Watch.' },
        { title: 'Rumah Anne Frank', text: 'Tempat persembunyian Anne Frank semasa Perang Dunia II.' },
        { title: 'Zaanse Schans dan Keukenhof', text: 'Kincir angin bersejarah dan taman tulip (dibuka sekitar Maret–Mei).' }
      ],
      itinerary: [
        'Tiba, jalan di kawasan Jordaan dan tur perahu kanal.',
        'Rijksmuseum, Museum Van Gogh, Vondelpark.',
        'Rumah Anne Frank pagi, siang ke Zaanse Schans.',
        'Keukenhof (musim tulip) atau pasar Albert Cuyp, lalu pulang.'
      ],
      tips: [
        'Tiket Rumah Anne Frank hanya dijual daring dan cepat habis; pesan beberapa minggu sebelumnya.',
        'Jangan berjalan di jalur sepeda yang berwarna merah; pesepeda melaju cepat.',
        'Banyak toko lebih suka kartu daripada uang tunai.'
      ],
      photo: { path: '9/9d/Amsterdam_Canal_Houses_%28Unsplash%29.jpg', w: 5814, by: 'Kaci Baum', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#a8c8e4', '#e8f0f4', '#fff3dc', '#8d5b45', '#3f5a6e', '#2a3a48', '#5d7f96'], sun: [320, 55] }
    },
    {
      id: 'swiss-alpen',
      name: 'Interlaken & Pegunungan Alpen',
      place: 'Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [46.6863, 7.8632],
      categories: ['gunung', 'danau'],
      tagline: 'Danau biru kehijauan, lembah air terjun, dan kereta ke puncak bersalju.',
      summary: 'Interlaken terletak di antara dua danau dan menjadi pangkalan untuk menjelajah kawasan Jungfrau. Kereta gunung yang tepat waktu membawa pengunjung ke desa-desa seperti Lauterbrunnen dan Grindelwald, hingga stasiun kereta tertinggi di Eropa.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim pendakian dan padang rumput hijau. Desember–Maret untuk ski.',
      days: [3, 5],
      gateway: 'Bandara Zurich (ZRH)',
      access: 'Kereta dari Bandara Zurich ke Interlaken sekitar 2 jam. Swiss Travel Pass mencakup sebagian besar kereta, bus, dan kapal danau.',
      visa: SCHENGEN,
      currency: 'Franc Swiss (CHF)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Jungfraujoch', text: 'Kereta ke "Top of Europe" dengan gletser Aletsch di depan mata.' },
        { title: 'Lembah Lauterbrunnen', text: 'Lembah hijau dengan puluhan air terjun yang turun dari tebing.' },
        { title: 'Grindelwald First', text: 'Kereta gantung, jembatan tebing, dan jalur ke Danau Bachalpsee.' },
        { title: 'Danau Brienz', text: 'Kapal melintasi danau berwarna toska menuju desa Iseltwald.' }
      ],
      itinerary: [
        'Tiba di Zurich, kereta ke Interlaken, sore di tepi Danau Thun.',
        'Lauterbrunnen dan Wengen, air terjun Staubbach.',
        'Jungfraujoch (pilih hari paling cerah).',
        'Grindelwald First dan jalan kaki ke Bachalpsee.',
        'Kapal di Danau Brienz, lalu kembali ke Zurich.'
      ],
      tips: [
        'Cek kamera langsung (webcam) puncak sebelum ke Jungfraujoch; jangan naik saat berkabut.',
        'Makan di restoran sangat mahal; supermarket seperti Coop dan Migros jauh lebih hemat.',
        'Bawa jaket tebal meski musim panas; suhu di puncak bisa di bawah nol.'
      ],
      photo: { path: '6/63/Jungfraujoch%2C_Lauterbrunnen%2C_Switzerland_%28Unsplash_d3pTF3r_hwY%29.jpg', w: 5472, by: 'Erol Ahmed', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#f2f5f8', '#6fa055', '#3f7a3a', '#3fb0b5'], sun: [90, 50] }
    },
    {
      id: 'lisbon',
      name: 'Lisbon & Sintra',
      place: 'Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [38.7139, -9.1334],
      categories: ['kota', 'budaya'],
      tagline: 'Kota tujuh bukit dengan trem kuning dan ubin warna-warni.',
      summary: 'Lisbon menyusun rumah-rumah berlapis ubin azulejo di atas bukit yang menghadap Sungai Tejo. Kota ini lebih terjangkau dibanding ibu kota Eropa barat lainnya, dan Sintra yang penuh istana dongeng hanya 40 menit naik kereta.',
      bestTime: 'Maret–Mei, September–Oktober',
      bestTimeNote: 'Hangat dan cerah tanpa panas puncak musim panas.',
      days: [3, 4],
      gateway: 'Bandara Humberto Delgado, Lisbon (LIS)',
      access: 'Metro jalur merah dari bandara ke pusat kota sekitar 25 menit. Ke Sintra, kereta dari Stasiun Rossio sekitar 40 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Alfama dan Trem 28', text: 'Lorong menanjak di kawasan tertua, dilalui trem kuning klasik.' },
        { title: 'Belém', text: 'Menara Belém, Biara Jerónimos, dan pastel de nata yang hangat.' },
        { title: 'Istana Pena, Sintra', text: 'Istana berwarna cerah di puncak bukit berhutan.' },
        { title: 'Miradouro', text: 'Titik pandang di bukit-bukit kota, paling cantik saat senja.' }
      ],
      itinerary: [
        'Tiba, Baixa, Praça do Comércio, senja di miradouro.',
        'Alfama, Kastil São Jorge, malam mendengarkan fado.',
        'Belém: menara, biara, dan pastel de nata.',
        'Perjalanan sehari ke Sintra, lalu pulang.'
      ],
      tips: [
        'Jalanan berbatu menanjak dan licin; pakai sepatu yang nyaman.',
        'Trem 28 sering penuh dan rawan pencopet; naik dari halte awal atau pagi hari.',
        'Datang ke Sintra pagi pada hari kerja untuk menghindari antrean.'
      ],
      photo: { path: 'c/c5/Lisbon_alley_staircase_%28Unsplash%29.jpg', w: 4912, by: 'Lili Popper', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#9fd0ec', '#e6f4f8', '#fff4d8', '#d9b48a', '#e7b14a', '#a6473a', '#6aa6c4'], sun: [320, 55] }
    },
    {
      id: 'santorini',
      name: 'Santorini',
      place: 'Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [36.4618, 25.3753],
      categories: ['pantai'],
      tagline: 'Rumah putih berkubah biru di tebing kaldera.',
      summary: 'Santorini adalah sisa kaldera gunung api di Laut Aegea. Desa-desa putihnya menempel di tebing setinggi ratusan meter, menghadap laut biru tua, dan senja di Oia menjadi salah satu pemandangan paling terkenal di Yunani.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Laut cukup hangat dan lebih sepi dibanding Juli–Agustus.',
      days: [3, 4],
      gateway: 'Bandara Santorini (JTR)',
      access: 'Terbang ke Athena, lalu penerbangan domestik sekitar 45 menit atau feri dari Piraeus (5–8 jam, kapal cepat lebih singkat).',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Athena, ditambah penerbangan atau feri',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 9000000 },
      highlights: [
        { title: 'Senja di Oia', text: 'Matahari terbenam di balik kincir angin dan rumah putih.' },
        { title: 'Jalur Fira–Oia', text: 'Jalan kaki sekitar 10 km di bibir kaldera.' },
        { title: 'Pelayaran kaldera', text: 'Berenang di sumber air panas dan mendaki pulau gunung api.' },
        { title: 'Pantai pasir vulkanik', text: 'Red Beach, Kamari, dan Perissa yang berpasir hitam.' }
      ],
      itinerary: [
        'Tiba, Fira dan senja dari bibir kaldera.',
        'Jalan kaki Fira–Oia, senja di Oia.',
        'Pelayaran kaldera dan pulau Nea Kameni.',
        'Pantai Perissa dan desa Pyrgos, lalu pulang.'
      ],
      tips: [
        'Senja di Oia sangat ramai; datang satu jam lebih awal atau pilih desa Imerovigli.',
        'Banyak tangga curam di desa tebing; pertimbangkan saat memilih hotel jika membawa koper besar.',
        'Air keran di Santorini tidak disarankan untuk diminum; beli air kemasan.'
      ],
      photo: { path: '9/95/Blue_and_white_Greek_rooftops_%28Unsplash%29.jpg', w: 3920, by: 'Alan Bicknell', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#7fb9e6', '#dceef8', '#fff6dc', '#c9b19a', '#9c8068', '#2f63b0', '#1f5fa0'], sun: [90, 60] }
    },
    {
      id: 'praha',
      name: 'Praha',
      place: 'Ceko',
      country: 'Ceko',
      region: 'eropa-tengah-timur',
      coords: [50.0865, 14.4114],
      categories: ['kota', 'budaya'],
      tagline: 'Kota seratus menara dengan jembatan batu dan kastil di bukit.',
      summary: 'Pusat kota Praha selamat dari perang besar sehingga bangunan Gotik, Barok, dan Art Nouveau-nya masih utuh. Jembatan Charles menghubungkan Kota Tua dengan Malá Strana dan Kastil Praha yang menjulang di atas Sungai Vltava.',
      bestTime: 'Mei–September, Desember',
      bestTimeNote: 'Musim panas hangat; Desember ada pasar Natal di alun-alun.',
      days: [3, 3],
      gateway: 'Bandara Václav Havel (PRG)',
      access: 'Bus ekspres atau bus 119 yang tersambung ke metro, sekitar 30–45 menit ke pusat kota. Trem menjangkau semua sudut kota.',
      visa: SCHENGEN,
      currency: 'Koruna Ceko (CZK)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Kastil Praha', text: 'Kompleks kastil terbesar di dunia dengan Katedral St. Vitus.' },
        { title: 'Jembatan Charles', text: 'Jembatan batu abad ke-14 berhias patung-patung orang suci.' },
        { title: 'Jam Astronomi', text: 'Jam abad pertengahan di Alun-alun Kota Tua yang bergerak setiap jam.' },
        { title: 'Malá Strana', text: 'Kawasan Barok di kaki bukit kastil, dengan taman dan gereja.' }
      ],
      itinerary: [
        'Tiba, Alun-alun Kota Tua dan Jam Astronomi.',
        'Jembatan Charles pagi, Malá Strana, Kastil Praha.',
        'Kawasan Yahudi Josefov, Bukit Petřín, lalu pulang.'
      ],
      tips: [
        'Tukar uang di tempat resmi atau tarik dari ATM bank; hindari penukar di jalan.',
        'Datang ke Jembatan Charles saat fajar untuk foto tanpa keramaian.',
        'Tiket transportasi harus divalidasi sebelum naik trem atau metro.'
      ],
      photo: { path: 'c/c7/Bed%C5%99ich_Smetana_Museum_and_the_Vltava_River_-_view_from_the_Charles_Bridge.jpg', w: 1920, by: 'Rodrigo Ardilha', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f0b99a', '#fbe0cf', '#fff1de', '#b8a6a2', '#6e5e5f', '#453a3c', '#8b8fa8'], sun: [320, 75], landmark: 'praha', water: true }
    },
    {
      id: 'budapest',
      name: 'Budapest',
      place: 'Hungaria',
      country: 'Hungaria',
      region: 'eropa-tengah-timur',
      coords: [47.4979, 19.0402],
      categories: ['kota', 'budaya'],
      tagline: 'Gedung parlemen megah dan pemandian air panas di tepi Danube.',
      summary: 'Budapest terbagi oleh Sungai Danube menjadi Buda yang berbukit dan Pest yang datar. Kota ini terkenal dengan pemandian air panas berarsitektur megah, gedung parlemen yang berkilau di malam hari, dan harga yang ramah dibanding Eropa barat.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cuaca nyaman. Musim dingin dingin, tapi pemandian air panas makin terasa nikmat.',
      days: [3, 3],
      gateway: 'Bandara Ferenc Liszt (BUD)',
      access: 'Bus 100E dari bandara ke pusat kota sekitar 35 menit. Metro, trem 2 di tepi sungai, dan berjalan kaki.',
      visa: SCHENGEN,
      currency: 'Forint Hungaria (HUF)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Gedung Parlemen', text: 'Bangunan neo-Gotik raksasa di tepi Danube; ikut tur ke dalamnya.' },
        { title: 'Kastil Buda dan Fisherman’s Bastion', text: 'Teras bermenara dengan pemandangan Pest dan parlemen.' },
        { title: 'Pemandian Széchenyi', text: 'Kolam air panas luar ruang di bangunan bergaya neo-Barok.' },
        { title: 'Pelayaran malam Danube', text: 'Melihat jembatan dan parlemen yang diterangi lampu.' }
      ],
      itinerary: [
        'Tiba, Jembatan Rantai, pelayaran malam di Danube.',
        'Kastil Buda, Fisherman’s Bastion, Gereja Matthias, tur Parlemen.',
        'Pemandian Széchenyi, Pasar Besar, lalu pulang.'
      ],
      tips: [
        'Bawa sandal dan handuk ke pemandian, atau sewa di sana.',
        'Saat membayar dengan kartu, pilih ditagih dalam forint, bukan rupiah atau euro, agar kurs lebih baik.',
        'Tur Parlemen sering habis; pesan daring.'
      ],
      photo: { path: '6/6c/Hungarian_Parliament_Building_%28Unsplash_C_4sByaxyn4%29.jpg', w: 7360, by: 'Daniel Olah', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#6f86c0', '#c4cde8', '#ffe2b8', '#8f8ea8', '#4c4a62', '#2e2c40', '#3f5a8a'], sun: [80, 65], landmark: 'parlemen', water: true }
    },
    {
      id: 'istanbul',
      name: 'Istanbul',
      place: 'Turki',
      country: 'Turki',
      region: 'eropa-tengah-timur',
      coords: [41.0086, 28.9802],
      categories: ['kota', 'budaya'],
      tagline: 'Kubah dan menara di dua benua, dipisahkan Selat Bosphorus.',
      summary: 'Istanbul pernah menjadi ibu kota Romawi Timur dan Kesultanan Utsmaniyah. Hagia Sophia, Masjid Biru, dan Istana Topkapı berdiri berdekatan di semenanjung bersejarah, sementara kapal feri hilir mudik antara sisi Eropa dan Asia.',
      bestTime: 'April–Mei, September–November',
      bestTimeNote: 'Sejuk dan cerah; musim semi juga musim tulip di taman-taman kota.',
      days: [3, 4],
      gateway: 'Bandara Istanbul (IST)',
      access: 'Metro M11 atau bus Havaist dari bandara ke pusat kota sekitar 1 jam. Kartu Istanbulkart untuk trem, metro, dan feri.',
      visa: 'Bebas visa untuk kunjungan wisata hingga 30 hari bagi pemegang paspor biasa. Cek aturan terbaru.',
      currency: 'Lira Turki (TRY)',
      flight: 'Sekitar 12–13 jam penerbangan langsung',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 4000000 },
      highlights: [
        { title: 'Hagia Sophia', text: 'Bangunan berusia 1.500 tahun yang pernah menjadi gereja, museum, dan kini masjid.' },
        { title: 'Masjid Sultan Ahmed', text: 'Dikenal sebagai Masjid Biru karena ubin Iznik di dalamnya.' },
        { title: 'Grand Bazaar', text: 'Salah satu pasar tertutup tertua dan terbesar di dunia.' },
        { title: 'Feri Bosphorus', text: 'Menyeberang dari Eropa ke Asia sambil melihat istana di tepi selat.' }
      ],
      itinerary: [
        'Tiba, Sultanahmet: Hagia Sophia dan Masjid Biru.',
        'Istana Topkapı, Basilica Cistern, Grand Bazaar.',
        'Pasar Rempah, feri Bosphorus ke Kadıköy di sisi Asia.',
        'Galata dan Istiklal, lalu pulang.'
      ],
      tips: [
        'Perempuan perlu menutup kepala saat masuk masjid; sediakan selendang.',
        'Masjid tertutup bagi wisatawan saat waktu salat.',
        'Tawar harga di bazar, dan sepakati tarif taksi atau pakai argo.'
      ],
      photo: { path: '1/14/Hagia_Sophia_Istanbul_Old_City%2C_Turkey_%28Unsplash%29.jpg', w: 5616, by: 'emre ergen emree', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2a98a', '#fbd6c0', '#fff0dc', '#a8a0a8', '#5e5865', '#3a3542', '#4e6f94'], sun: [300, 80], landmark: 'masjid', water: true }
    },
    {
      id: 'islandia',
      name: 'Islandia',
      place: 'Islandia',
      country: 'Islandia',
      region: 'eropa-utara',
      coords: [64.1466, -21.9426],
      categories: ['gunung', 'pantai'],
      tagline: 'Air terjun, gletser, pantai pasir hitam, dan aurora.',
      summary: 'Islandia adalah pulau gunung api di Atlantik Utara dengan lanskap yang terasa seperti planet lain. Rute Golden Circle dan pantai selatan bisa dijelajahi dengan mobil dalam beberapa hari, dan di musim dingin langitnya sering diterangi aurora.',
      bestTime: 'Juni–Agustus, September–Maret',
      bestTimeNote: 'Musim panas hampir tanpa malam; September–Maret peluang melihat aurora.',
      days: [5, 7],
      gateway: 'Bandara Keflavík (KEF)',
      access: 'Bus Flybus ke Reykjavík sekitar 45 menit. Untuk keliling, sewa mobil atau ikut tur harian.',
      visa: SCHENGEN,
      currency: 'Króna Islandia (ISK)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Golden Circle', text: 'Taman Nasional Þingvellir, geyser Strokkur, dan air terjun Gullfoss.' },
        { title: 'Pantai selatan', text: 'Air terjun Seljalandsfoss dan Skógafoss, serta pantai pasir hitam Reynisfjara.' },
        { title: 'Laguna gletser Jökulsárlón', text: 'Bongkahan es biru mengapung menuju laut.' },
        { title: 'Aurora', text: 'Cahaya utara yang menari di langit malam musim dingin.' }
      ],
      itinerary: [
        'Tiba, Reykjavík dan gereja Hallgrímskirkja.',
        'Golden Circle: Þingvellir, Geysir, Gullfoss.',
        'Pantai selatan: Seljalandsfoss, Skógafoss, Vík.',
        'Jökulsárlón dan Diamond Beach.',
        'Kembali ke Reykjavík, berendam di laguna panas bumi.',
        'Pulang.'
      ],
      tips: [
        'Ombak di Reynisfjara bisa tiba-tiba menyapu jauh ke pantai; jangan memunggungi laut.',
        'Cek cuaca dan kondisi jalan setiap hari, terutama di musim dingin.',
        'Kartu bank diterima hampir di semua tempat; uang tunai jarang diperlukan.'
      ],
      photo: { path: '6/6b/Rainbow_under_Sk%C3%B3gafoss_waterfall_%28Unsplash%29.jpg', w: 6938, by: 'Jeremy Goldberg', license: 'CC0' },
      scene: { type: 'aurora', palette: ['#0f1a33', '#23355c', '#e6ecff', '#2b3347', '#1c2233', '#e9eef5', '#5fe0a8'], sun: [320, 50] }
    },
    {
      id: 'fjord-norwegia',
      name: 'Bergen & Fjord Norwegia',
      place: 'Norwegia',
      country: 'Norwegia',
      region: 'eropa-utara',
      coords: [60.3913, 5.3221],
      categories: ['gunung', 'danau'],
      tagline: 'Teluk sempit diapit tebing curam dan desa kayu berwarna merah.',
      summary: 'Fjord di pesisir barat Norwegia terbentuk oleh gletser yang mengikis lembah hingga dalam. Bergen dengan dermaga kayu Bryggen menjadi pintu masuknya, lalu kereta Flåm dan kapal fjord membawa pengunjung ke lanskap paling dramatis di Eropa.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan semua rute kapal serta kereta wisata beroperasi.',
      days: [4, 5],
      gateway: 'Bandara Bergen (BGO) atau Oslo (OSL)',
      access: 'Kereta Oslo–Bergen sekitar 7 jam melintasi dataran tinggi. Rute "Norway in a Nutshell" menggabungkan kereta, Flåmsbana, dan kapal fjord.',
      visa: SCHENGEN,
      currency: 'Krone Norwegia (NOK)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 9500000 },
      highlights: [
        { title: 'Bryggen, Bergen', text: 'Deretan gudang kayu berwarna di dermaga lama.' },
        { title: 'Flåmsbana', text: 'Kereta curam yang menuruni lembah dengan air terjun di sisinya.' },
        { title: 'Nærøyfjord', text: 'Salah satu fjord tersempit, dilintasi kapal dari Flåm.' },
        { title: 'Gunung Fløyen', text: 'Kereta kabel ke bukit dengan pemandangan Bergen.' }
      ],
      itinerary: [
        'Tiba di Bergen, Bryggen dan pasar ikan.',
        'Gunung Fløyen pagi, siang museum dan kafe.',
        'Norway in a Nutshell: kereta ke Myrdal, Flåmsbana, kapal Nærøyfjord.',
        'Menginap di Flåm atau lanjut ke Oslo.',
        'Pulang.'
      ],
      tips: [
        'Bergen sangat sering hujan; bawa jaket tahan air.',
        'Harga makanan tinggi; supermarket dan roti isi jauh lebih hemat.',
        'Pesan Flåmsbana dan kapal fjord lebih awal untuk musim panas.'
      ],
      photo: { path: '6/67/Geirangerfjord%2C_Norway_%28Unsplash%29.jpg', w: 6016, by: 'Cosmic Timetraveler', license: 'CC0' },
      scene: { type: 'fjord', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#3f6a4c', '#24442f', '#3d6f8c'], sun: [200, 50] }
    },
    {
      id: 'berlin',
      name: 'Berlin',
      place: 'Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [52.5163, 13.3777],
      categories: ['kota', 'budaya'],
      tagline: 'Sisa Tembok Berlin, pulau museum, dan kota yang terus berubah.',
      summary: 'Berlin adalah kota tempat sejarah abad ke-20 masih terasa di jalanannya: potongan Tembok Berlin yang kini penuh mural, Gerbang Brandenburg, dan monumen peringatan di tengah kota. Di sela itu ada Pulau Museum, taman-taman luas, dan kawasan yang hidup sampai larut malam.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan hari panjang. Desember dingin, tetapi ada pasar Natal.',
      days: [3, 4],
      gateway: 'Bandara Berlin Brandenburg (BER)',
      access: 'Kereta FEX dan S-Bahn dari bandara ke pusat kota sekitar 30 menit. Di kota, U-Bahn, S-Bahn, trem, dan bus memakai tiket yang sama.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6000000 },
      highlights: [
        { title: 'Gerbang Brandenburg dan Reichstag', text: 'Ikon kota; kubah kaca Reichstag bisa dinaiki gratis dengan pendaftaran daring.' },
        { title: 'East Side Gallery', text: 'Potongan Tembok Berlin terpanjang yang tersisa, dilukis seniman dari seluruh dunia.' },
        { title: 'Pulau Museum', text: 'Lima museum besar di satu pulau di Sungai Spree.' },
        { title: 'Monumen peringatan', text: 'Monumen Holokaus, Topografi Teror, dan Checkpoint Charlie.' }
      ],
      itinerary: [
        'Tiba, Gerbang Brandenburg, Reichstag, dan Monumen Holokaus.',
        'Pulau Museum dan Katedral Berlin, sore menyusuri Spree.',
        'East Side Gallery, Kreuzberg, dan Tempelhofer Feld.',
        'Istana Charlottenburg atau Potsdam, lalu pulang.'
      ],
      tips: [
        'Daftar kunjungan kubah Reichstag beberapa hari sebelumnya.',
        'Banyak toko tutup pada hari Minggu; belanja di hari lain.',
        'Validasi tiket transportasi sebelum naik; pemeriksaan acak dendanya mahal.'
      ],
      photo: { path: '8/86/H%C3%A5kon_Sata%C3%B8en_2015-10-14_%28Unsplash%29.jpg', w: 6016, by: 'Håkon Sataøen', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c3c7d0', '#7d7f8c', '#4a4c58', '#7c96b0'], sun: [80, 70], water: true }
    },
    {
      id: 'bavaria',
      name: 'München & Neuschwanstein',
      place: 'Bayern, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [48.1374, 11.5755],
      categories: ['budaya', 'gunung'],
      tagline: 'Kastel dongeng di kaki Pegunungan Alpen.',
      summary: 'München adalah ibu kota Bayern yang rapi, dengan alun-alun tua, taman kota raksasa, dan museum kelas dunia. Dua jam ke selatan, Kastel Neuschwanstein berdiri di atas tebing berhutan dengan latar Pegunungan Alpen, kastel yang sering disebut sebagai inspirasi istana dongeng.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Hijau dan cerah. Akhir September–awal Oktober ada Oktoberfest, jadi hotel penuh dan mahal; Desember ada pasar Natal.',
      days: [3, 4],
      gateway: 'Bandara München (MUC)',
      access: 'S-Bahn dari bandara ke pusat kota sekitar 40 menit. Ke Neuschwanstein, naik kereta ke Füssen sekitar 2 jam, lalu bus ke Hohenschwangau.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7000000 },
      highlights: [
        { title: 'Neuschwanstein', text: 'Tur dalam kastel dengan jam masuk tertentu, lalu pemandangan dari Jembatan Marienbrücke.' },
        { title: 'Marienplatz', text: 'Alun-alun dengan balai kota bergaya gotik dan pertunjukan jam Glockenspiel.' },
        { title: 'Englischer Garten', text: 'Taman kota yang luas, dengan peselancar di ombak Sungai Eisbach.' },
        { title: 'Zugspitze', text: 'Puncak tertinggi Jerman, dicapai dengan kereta gunung dan kereta gantung.' }
      ],
      itinerary: [
        'Tiba, Marienplatz, Viktualienmarkt, dan Frauenkirche.',
        'Seharian ke Neuschwanstein dan Hohenschwangau.',
        'Englischer Garten, Residenz, dan museum seni Pinakothek.',
        'Zugspitze atau Salzburg, lalu pulang.'
      ],
      tips: [
        'Tiket Neuschwanstein dipesan daring jauh hari; slot musim panas cepat habis.',
        'Tiket kereta harian regional Bayern lebih hemat untuk perjalanan berkelompok.',
        'Banyak hidangan Bayern berbahan babi; tanyakan bahan sebelum memesan.'
      ],
      photo: { path: '9/9d/Neuschwanstein_Castle%2C_Schwangau%2C_Germany_%28Unsplash_UdQ4SdV9UE8%29.jpg', w: 4366, by: 'Ashley Knedler', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#5f8a5a', '#3a5f3a', '#6f9a6a'], sun: [80, 56] }
    },
    {
      id: 'wina-hallstatt',
      name: 'Wina & Hallstatt',
      place: 'Austria',
      country: 'Austria',
      region: 'eropa-tengah-timur',
      coords: [48.2082, 16.3738],
      categories: ['budaya', 'danau', 'gunung'],
      tagline: 'Istana kekaisaran, kafe klasik, dan desa di tepi danau Alpen.',
      summary: 'Wina adalah kota istana, opera, dan kafe yang tak berubah sejak era Habsburg. Beberapa jam ke barat, Hallstatt menempel di lereng gunung di tepi danau, desa kecil yang fotonya dikenal di seluruh dunia. Salzburg, kota kelahiran Mozart, bisa disinggahi di antara keduanya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Cerah dan hangat. Desember dingin, tetapi pasar Natal Wina sangat meriah.',
      days: [4, 5],
      gateway: 'Bandara Wina (VIE)',
      access: 'Kereta bandara ke pusat Wina sekitar 16–25 menit. Ke Hallstatt, kereta lewat Attnang-Puchheim sekitar 4 jam, lalu feri kecil menyeberang danau ke desa. Dari Salzburg sekitar 2 jam dengan bus.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Istana Schönbrunn', text: 'Istana musim panas Habsburg dengan taman luas dan Gloriette di bukit.' },
        { title: 'Kota tua Wina', text: 'Katedral St. Stephen, Hofburg, dan jalan-jalan yang dipenuhi kafe klasik.' },
        { title: 'Staatsoper', text: 'Gedung opera megah; tiket berdiri dijual murah menjelang pertunjukan.' },
        { title: 'Hallstatt', text: 'Desa tepi danau, tambang garam tertua di dunia, dan anjungan Skywalk.' }
      ],
      itinerary: [
        'Tiba di Wina, kota tua dan Katedral St. Stephen.',
        'Schönbrunn, malam menonton opera atau konser.',
        'Kereta ke Salzburg, keliling kota tua.',
        'Hallstatt: desa, tambang garam, dan Skywalk; menginap semalam.',
        'Kembali ke Wina dan pulang.'
      ],
      tips: [
        'Menginaplah di Hallstatt atau desa sekitarnya agar bisa melihatnya sepi sebelum rombongan tur datang.',
        'Hormati warga Hallstatt: jangan masuk ke halaman rumah dan jangan menerbangkan drone.',
        'Banyak museum Wina tutup satu hari dalam seminggu; cek jadwalnya.'
      ],
      photo: { path: '8/85/Hallstatt_in_Autumn_%28Unsplash%29.jpg', w: 6000, by: 'Joss Woodhead', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#e8eef2', '#5f7f6a', '#3a5a46', '#4f8fb0'], sun: [300, 60], chalet: false }
    },
    {
      id: 'kroasia',
      name: 'Dubrovnik & Plitvice',
      place: 'Kroasia',
      country: 'Kroasia',
      region: 'eropa-selatan',
      coords: [42.6403, 18.1083],
      categories: ['pantai', 'budaya', 'danau'],
      tagline: 'Kota bertembok di Adriatik dan danau bertingkat berair toska.',
      summary: 'Kroasia membentang di sepanjang pesisir Adriatik yang jernih. Di selatan, Dubrovnik dikelilingi tembok batu yang bisa disusuri di atasnya. Di tengah, Split dibangun di dalam istana Romawi, dan di pedalaman, Taman Nasional Plitvice punya belasan danau bertingkat yang dihubungkan air terjun dan jalan papan.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Laut sudah hangat tanpa keramaian puncak. Juli–Agustus panas dan sangat ramai.',
      days: [5, 7],
      gateway: 'Bandara Dubrovnik (DBV) atau Zagreb (ZAG)',
      access: 'Dubrovnik–Split sekitar 4,5 jam dengan bus atau kapal cepat. Split–Plitvice sekitar 3,5 jam dengan bus, Zagreb–Plitvice sekitar 2 jam.',
      visa: SCHENGEN + ' Kroasia termasuk Schengen sejak 2023.',
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Tembok kota Dubrovnik', text: 'Berjalan di atas tembok abad pertengahan dengan atap jingga dan laut di bawah.' },
        { title: 'Taman Nasional Plitvice', text: 'Danau bertingkat dan air terjun yang dilalui jalan papan kayu.' },
        { title: 'Istana Diokletianus', text: 'Kota tua Split yang tumbuh di dalam istana kaisar Romawi.' },
        { title: 'Lompat pulau', text: 'Kapal ke Hvar, Korčula, atau Brač dari Split dan Dubrovnik.' }
      ],
      itinerary: [
        'Tiba di Dubrovnik, sore di kota tua.',
        'Tembok kota pagi, kereta gantung ke Bukit Srđ saat senja.',
        'Perjalanan ke Split.',
        'Split dan Istana Diokletianus, atau kapal ke Hvar.',
        'Ke Plitvice, menginap dekat taman.',
        'Plitvice seharian, lalu ke Zagreb.',
        'Zagreb dan pulang.'
      ],
      tips: [
        'Di musim panas, tiket Plitvice dijual per jam masuk; pesan daring lebih dulu.',
        'Jalani tembok Dubrovnik pagi atau sore; tengah hari sangat terik dan tanpa naungan.',
        'Pesan kapal antarpulau lebih awal di Juli–Agustus.'
      ],
      photo: { path: '3/39/Dubrovnik%2C_Croatia_%28Unsplash%29.jpg', w: 5364, by: 'Jonathan Smith', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#d6c2a2', '#c9744a', '#8a4a2e', '#2f8fbf'], sun: [90, 60] }
    },
    {
      id: 'krakow',
      name: 'Kraków',
      place: 'Polandia',
      country: 'Polandia',
      region: 'eropa-tengah-timur',
      coords: [50.0617, 19.9373],
      categories: ['budaya', 'kota'],
      tagline: 'Alun-alun abad pertengahan terbesar di Eropa dan sejarah yang menggugah.',
      summary: 'Kraków lolos dari kehancuran Perang Dunia II, sehingga kota tuanya masih utuh: alun-alun Rynek Główny yang luas, Kastel Wawel di tepi sungai, dan kawasan Yahudi Kazimierz. Dari sini, pengunjung bisa ke tambang garam Wieliczka dan ke Memorial Auschwitz-Birkenau.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan cerah. Desember dingin, tetapi pasar Natal di alun-alun meriah.',
      days: [3, 4],
      gateway: 'Bandara Kraków (KRK)',
      access: 'Kereta dari bandara ke stasiun utama sekitar 20 menit. Kota tua cukup dijelajahi dengan berjalan kaki dan trem.',
      visa: SCHENGEN,
      currency: 'Zloty Polandia (PLN)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Rynek Główny', text: 'Alun-alun tua dengan Gedung Kain Sukiennice dan Basilika St. Maria.' },
        { title: 'Kastel Wawel', text: 'Kastel dan katedral raja-raja Polandia di bukit tepi Sungai Wisła.' },
        { title: 'Tambang garam Wieliczka', text: 'Lorong dan kapel yang seluruhnya dipahat dari garam batu.' },
        { title: 'Memorial Auschwitz-Birkenau', text: 'Bekas kamp konsentrasi Nazi, sekitar 1,5 jam dari kota.' }
      ],
      itinerary: [
        'Tiba, alun-alun dan Basilika St. Maria.',
        'Kastel Wawel, lalu Kazimierz.',
        'Memorial Auschwitz-Birkenau dengan tur berpemandu.',
        'Tambang garam Wieliczka, lalu pulang.'
      ],
      tips: [
        'Kunjungan ke Auschwitz-Birkenau perlu reservasi jam masuk; pesan jauh hari lewat situs resmi memorial.',
        'Bersikap hormat di memorial: berpakaian sopan dan tidak berfoto berpose.',
        'Harga di Polandia lebih murah daripada Eropa Barat, cocok untuk perjalanan hemat.'
      ],
      photo: { path: '1/1d/02024_0143_Main_Market_Square_in_Krak%C3%B3w.jpg', w: 4928, by: 'Silar', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f0b99a', '#fbe0cf', '#fff1de', '#b8a6a2', '#6e5e5f', '#453a3c', '#8b8fa8'], sun: [320, 75], water: true }
    },
    {
      id: 'bruges-brussel',
      name: 'Bruges & Brussel',
      place: 'Belgia',
      country: 'Belgia',
      region: 'eropa-barat',
      coords: [51.2093, 3.2247],
      categories: ['budaya', 'kota'],
      tagline: 'Kanal abad pertengahan, alun-alun berlapis emas, dan cokelat.',
      summary: 'Belgia kecil dan mudah dijelajahi dengan kereta. Brussel punya Grand-Place, salah satu alun-alun terindah di Eropa, dan Atomium. Sejam dari sana, Bruges adalah kota abad pertengahan yang terpelihara, dengan kanal, jembatan batu, dan menara lonceng. Di antara keduanya, waffle, kentang goreng, dan cokelat ada di mana-mana.',
      bestTime: 'April–September',
      bestTimeNote: 'Hari panjang dan nyaman untuk berjalan. Desember dingin, tetapi ada pasar Natal.',
      days: [2, 3],
      gateway: 'Bandara Brussel (BRU)',
      access: 'Kereta dari bandara ke pusat Brussel sekitar 20 menit. Brussel–Bruges sekitar 1 jam dengan kereta; Gent bisa disinggahi di tengah jalan.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Grand-Place', text: 'Alun-alun dikelilingi gedung serikat dagang berhias emas.' },
        { title: 'Kanal Bruges', text: 'Naik perahu atau berjalan di sepanjang kanal dan jembatan batu.' },
        { title: 'Menara Belfort', text: 'Menara lonceng di alun-alun Bruges dengan pemandangan atap kota.' },
        { title: 'Atomium', text: 'Monumen berbentuk molekul besi raksasa di utara Brussel.' }
      ],
      itinerary: [
        'Tiba di Brussel, Grand-Place, Manneken Pis, dan galeri Saint-Hubert.',
        'Seharian di Bruges: kanal, Belfort, dan Markt.',
        'Gent atau Atomium, lalu pulang.'
      ],
      tips: [
        'Bruges paling tenang pagi dan malam, setelah rombongan tur harian pulang.',
        'Tiket kereta akhir pekan di Belgia biasanya lebih murah.',
        'Kentang goreng Belgia sering digoreng dengan lemak sapi; tanyakan bila perlu.'
      ],
      photo: { path: '9/98/Two_white_boats_moored_in_a_canal_in_Bruges%2C_by_Linh_Nguyen.jpg', w: 1200, by: 'Linh Nguyen', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#c9a68a', '#8a5a42', '#5a3a2a', '#6f8394'], sun: [80, 70] }
    },
    {
      id: 'kopenhagen',
      name: 'Kopenhagen',
      place: 'Denmark',
      country: 'Denmark',
      region: 'eropa-utara',
      coords: [55.6761, 12.5683],
      categories: ['kota', 'budaya'],
      tagline: 'Rumah warna-warni di Nyhavn dan kota sepeda yang santai.',
      summary: 'Kopenhagen adalah kota yang rapi, datar, dan ramah sepeda. Deretan rumah warna-warni di Nyhavn menjadi ikonnya, taman hiburan Tivoli beroperasi sejak 1843, dan desain Denmark terasa di mana-mana, dari jembatan sampai kafe.',
      bestTime: 'Mei–Agustus',
      bestTimeNote: 'Hari sangat panjang dan hangat. Musim dingin gelap dan dingin, tetapi pasar Natal Tivoli meriah.',
      days: [3, 4],
      gateway: 'Bandara Kopenhagen (CPH)',
      access: 'Metro dari bandara ke pusat kota sekitar 15 menit. Sewa sepeda adalah cara terbaik berkeliling; Malmö di Swedia hanya 35 menit dengan kereta lewat Jembatan Øresund.',
      visa: SCHENGEN,
      currency: 'Krone Denmark (DKK)',
      flight: TRANSIT,
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8000000 },
      highlights: [
        { title: 'Nyhavn', text: 'Kanal dengan rumah warna-warni dan kapal kayu tua.' },
        { title: 'Tivoli', text: 'Taman hiburan klasik di tengah kota, paling cantik saat malam.' },
        { title: 'Istana dan kastel', text: 'Rosenborg, Christiansborg, dan pergantian pengawal di Amalienborg.' },
        { title: 'Museum Louisiana', text: 'Museum seni modern di tepi laut, sekitar 35 menit di utara kota.' }
      ],
      itinerary: [
        'Tiba, Nyhavn dan tur perahu kanal.',
        'Bersepeda ke Rosenborg, Amalienborg, dan Patung Putri Duyung; malam di Tivoli.',
        'Museum Louisiana atau Malmö.',
        'Christiania dan Torvehallerne, lalu pulang.'
      ],
      tips: [
        'Kopenhagen termasuk kota termahal di Eropa; makan siang di pasar makanan lebih hemat.',
        'Ikuti aturan jalur sepeda dengan ketat; pejalan kaki jangan berdiri di jalurnya.',
        'Hampir semua tempat menerima kartu; uang tunai jarang dipakai.'
      ],
      photo: { path: '2/23/Nyhavn%2C_Copenaghen%2C_Danemark_%28Unsplash%29.jpg', w: 6000, by: 'Julien Widmer', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#e0b46a', '#c9604a', '#4a5a8a', '#4f7fa0'], sun: [80, 60] }
    },
    {
      id: 'lapland',
      name: 'Lapland',
      place: 'Lapland, Finlandia',
      country: 'Finlandia',
      region: 'eropa-utara',
      coords: [66.5039, 25.7294],
      categories: ['satwa', 'gunung'],
      tagline: 'Aurora, kereta luncur husky, dan salju di Lingkar Arktik.',
      summary: 'Di utara Finlandia, musim dingin berarti hutan pinus yang tertutup salju, malam panjang, dan peluang melihat aurora borealis menari di langit. Siangnya diisi naik kereta luncur yang ditarik anjing husky atau rusa kutub, dan di Rovaniemi kamu bisa melangkah melewati garis Lingkar Arktik.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Salju tebal dan malam gelap untuk aurora. September ada warna musim gugur (ruska) dan aurora pertama.',
      days: [4, 5],
      gateway: 'Bandara Rovaniemi (RVN)',
      access: 'Terbang ke Helsinki, lalu lanjut ke Rovaniemi, Ivalo, atau Kittilä. Alternatif: kereta malam Helsinki–Rovaniemi sekitar 10–12 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT + ', lalu penerbangan domestik dari Helsinki',
      cost: { hemat: 2200000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Aurora borealis', text: 'Berburu aurora jauh dari lampu kota pada malam yang cerah.' },
        { title: 'Safari husky', text: 'Mengendalikan kereta luncur yang ditarik tim anjing husky.' },
        { title: 'Rusa kutub', text: 'Mengunjungi peternakan rusa kutub suku Sámi dan naik kereta luncurnya.' },
        { title: 'Lingkar Arktik', text: 'Garis Lingkar Arktik dan desa Sinterklas di Rovaniemi.' }
      ],
      itinerary: [
        'Tiba di Rovaniemi, Museum Arktikum, malam berburu aurora.',
        'Safari husky, sore ke Lingkar Arktik.',
        'Peternakan rusa kutub, pindah ke Levi atau Saariselkä.',
        'Snowshoe atau ski, malam di kabin kaca untuk melihat aurora.',
        'Kembali ke Helsinki.'
      ],
      tips: [
        'Suhu bisa di bawah −20°C; tur biasanya meminjamkan baju termal, tetapi bawa lapisan dalam yang hangat.',
        'Aurora tidak pernah dijamin; sediakan beberapa malam dan pantau prakiraan aurora serta awan.',
        'Pesan tur dan penginapan Desember jauh hari; masa libur Natal paling mahal.'
      ],
      photo: { path: 'a/ae/Aurora_borealis_over_Lapland_%28Unsplash%29.jpg', w: 7360, by: 'Vincent Guth', license: 'CC0' },
      scene: { type: 'aurora', palette: ['#0f1a33', '#23355c', '#e6ecff', '#2b3347', '#1c2233', '#e9eef5', '#5fe0a8'], sun: [320, 50] }
    },
    {
      id: 'bled-ljubljana',
      name: 'Bled & Ljubljana',
      place: 'Slovenia',
      country: 'Slovenia',
      region: 'eropa-tengah-timur',
      coords: [46.3683, 14.1146],
      categories: ['danau', 'gunung', 'kota'],
      tagline: 'Gereja di pulau kecil di tengah danau Alpen.',
      summary: 'Slovenia kecil tetapi hijau dan rapi. Danau Bled punya pulau mungil dengan gereja di tengahnya dan kastel di atas tebing, sementara Danau Bohinj di dekatnya lebih sunyi dan dikelilingi Pegunungan Julian. Ibu kotanya, Ljubljana, adalah kota tua yang santai di tepi sungai, bebas mobil di pusatnya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat untuk berenang dan mendaki. Juli–Agustus Bled ramai; musim dingin sejuk dan bersalju.',
      days: [3, 4],
      gateway: 'Bandara Ljubljana (LJU)',
      access: 'Bus Ljubljana–Bled sekitar 1 jam 20 menit. Alternatif masuk lewat Venesia atau Zagreb, sekitar 2–3 jam dengan bus ke Ljubljana.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5000000 },
      highlights: [
        { title: 'Pulau Bled', text: 'Naik perahu pletna ke gereja di pulau dan bunyikan lonceng keinginan.' },
        { title: 'Kastel Bled', text: 'Kastel di atas tebing dengan pemandangan danau dan Alpen.' },
        { title: 'Ngarai Vintgar', text: 'Jalan papan kayu di sepanjang sungai jernih di ngarai sempit.' },
        { title: 'Kota tua Ljubljana', text: 'Jembatan Naga, Tiga Jembatan, dan kafe di tepi Sungai Ljubljanica.' }
      ],
      itinerary: [
        'Tiba di Ljubljana, kota tua dan kastel di bukit.',
        'Ke Bled: pulau, kastel, dan berjalan mengelilingi danau.',
        'Ngarai Vintgar pagi, siang ke Danau Bohinj.',
        'Kembali ke Ljubljana dan pulang.'
      ],
      tips: [
        'Tiket Ngarai Vintgar perlu dipesan daring di musim ramai.',
        'Datang ke Bled pagi untuk menikmati danau sebelum ramai.',
        'Kue krim Bled (kremšnita) wajib dicoba di kafe tepi danau.'
      ],
      photo: { path: '7/79/Bled-263082.jpg', w: 5939, by: 'Naomi Suzuki', license: 'CC0' },
      scene: { type: 'danau', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#8f9c8e', '#5f6f5c', '#3f4c3c', '#4f9fb0'], sun: [300, 60] }
    },
    {
      id: 'sarajevo-mostar',
      name: 'Sarajevo & Mostar',
      place: 'Bosnia dan Herzegovina',
      country: 'Bosnia dan Herzegovina',
      region: 'eropa-selatan',
      coords: [43.8563, 18.4131],
      categories: ['budaya', 'kota'],
      tagline: 'Bazar Utsmani, masjid tua, dan jembatan batu di atas sungai hijau.',
      summary: 'Bosnia dan Herzegovina adalah pertemuan budaya Utsmani, Austro-Hungaria, dan Balkan. Sarajevo punya bazar Baščaršija dengan masjid dan kedai kopi Bosnia, sementara Mostar terkenal dengan Stari Most, jembatan batu yang melengkung di atas Sungai Neretva yang hijau. Makanan halal mudah ditemukan.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus Mostar bisa di atas 35°C; musim dingin Sarajevo bersalju.',
      days: [3, 4],
      gateway: 'Bandara Sarajevo (SJJ)',
      access: 'Kereta Sarajevo–Mostar sekitar 2 jam melewati lembah Neretva yang indah. Banyak pelancong datang lewat darat dari Dubrovnik, sekitar 3 jam ke Mostar.',
      visa: 'Perlu visa Bosnia dan Herzegovina. Pemegang visa Schengen multi-entri yang masih berlaku umumnya bisa masuk tanpa visa terpisah; pastikan ke kedutaan sebelum berangkat.',
      currency: 'Mark konvertibel (BAM)',
      flight: TRANSIT,
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3200000 },
      highlights: [
        { title: 'Baščaršija', text: 'Bazar tua dengan Masjid Gazi Husrev-beg, kerajinan tembaga, dan ćevapi.' },
        { title: 'Stari Most', text: 'Jembatan Utsmani di Mostar, tempat penyelam lokal melompat ke sungai.' },
        { title: 'Terowongan Harapan', text: 'Terowongan yang menjadi jalur hidup Sarajevo saat dikepung pada 1990-an.' },
        { title: 'Blagaj dan Kravice', text: 'Tekke darwis di mata air Buna dan air terjun Kravice untuk berenang.' }
      ],
      itinerary: [
        'Tiba di Sarajevo, Baščaršija dan Masjid Gazi Husrev-beg.',
        'Terowongan Harapan dan museum sejarah perang, sore di Benteng Kuning.',
        'Kereta ke Mostar, Stari Most saat senja.',
        'Blagaj dan Kravice, lalu kembali ke Sarajevo atau lanjut ke Dubrovnik.'
      ],
      tips: [
        'Jangan berjalan keluar jalur di daerah pedesaan; sisa ranjau dari masa perang masih ada di beberapa tempat.',
        'Bawa uang tunai mark; euro kadang diterima, tetapi kembaliannya dalam mark.',
        'Kopi Bosnia disajikan dalam džezva; nikmati perlahan, bukan sambil terburu-buru.'
      ],
      photo: { path: 'b/b0/Old_Bridge_in_Mostar_during_sunset.jpg', w: 4656, by: 'Duesseljan', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#a9b48f', '#7a7f6a', '#4a4c3e', '#3f9f8a'], sun: [80, 64], landmark: 'masjid', water: true }
    },
    {
      id: 'athena',
      name: 'Athena',
      place: 'Attika, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [37.9715, 23.7257],
      categories: ['kota', 'budaya'],
      tagline: 'Parthenon di atas bukit, lorong Plaka di kakinya.',
      summary: 'Athena adalah salah satu kota tertua di Eropa, dan Akropolis dengan Parthenon-nya masih berdiri di atas bukit batu di tengah kota. Di bawahnya terbentang kawasan tua Plaka, reruntuhan Agora kuno, dan museum yang menyimpan patung-patung asli dari kuil-kuil itu.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman untuk berjalan di situs terbuka. Juli–Agustus bisa di atas 35°C dan Akropolis sangat ramai.',
      days: [2, 3],
      gateway: 'Bandara Internasional Athena, Athena (ATH)',
      access: 'Metro jalur 3 dari bandara ke Syntagma sekitar 40 menit, atau bus X95 sekitar 1 jam. Pusat kota bisa dijelajahi dengan jalan kaki dan metro. Ke Tanjung Sounion, bus KTEL sekitar 1,5–2 jam.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Akropolis', text: 'Parthenon, Erechtheion, dan pemandangan kota dari atas bukit suci.' },
        { title: 'Museum Akropolis', text: 'Patung dan relief asli dari Akropolis, dengan lantai kaca di atas reruntuhan.' },
        { title: 'Plaka dan Anafiotika', text: 'Lorong kawasan tua dengan rumah putih kecil di lereng Akropolis.' },
        { title: 'Tanjung Sounion', text: 'Kuil Poseidon di ujung tebing, paling indah saat matahari terbenam.' }
      ],
      itinerary: [
        'Tiba, Plaka, Anafiotika, dan senja dari Bukit Areopagus.',
        'Akropolis pagi-pagi, Museum Akropolis, sore di Agora kuno dan Monastiraki.',
        'Bukit Lycabettus atau pergantian penjaga di Syntagma, sore ke Tanjung Sounion.'
      ],
      tips: [
        'Beli tiket Akropolis daring dengan slot waktu dan datang saat buka; siang hari panas dan tanpa naungan.',
        'Tiket gabungan mencakup Akropolis, Agora kuno, dan beberapa situs lain; hemat bila mengunjungi tiga situs atau lebih.',
        'Waspadai pencopet di metro jalur 1 dan di sekitar Monastiraki.'
      ],
      photo: { path: 'c/c6/Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg', w: 5000, by: 'A.Savin', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'skyline', palette: ['#f2c49a', '#fce4cc', '#fff3dc', '#e0cfb0', '#b8a07a', '#7a6a52', '#c89f74'], sun: [300, 70] }
    },
    {
      id: 'mykonos',
      name: 'Mykonos',
      place: 'Kepulauan Kiklades, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [37.4467, 25.3289],
      categories: ['pantai', 'budaya'],
      tagline: 'Kincir angin putih, lorong labirin, dan pantai berpasir di Laut Aegea.',
      summary: 'Mykonos adalah pulau Kiklades yang terkenal dengan kota tuanya yang serba putih, deretan kincir angin di atas bukit, dan rumah-rumah Little Venice yang berdiri tepat di atas air. Dari pelabuhannya, perahu pendek menuju Delos, pulau suci kuno yang seluruhnya merupakan situs arkeologi.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Laut cukup hangat dan harga belum memuncak. Juli–Agustus paling ramai dan mahal, angin meltemi sering kencang. November–Maret banyak hotel dan restoran tutup.',
      days: [2, 3],
      gateway: 'Bandara Mykonos, Mykonos (JMK)',
      access: 'Penerbangan dari Athena sekitar 40 menit; bandara hanya sekitar 4 km dari kota, 10 menit dengan taksi atau bus. Alternatifnya feri dari Piraeus atau Rafina, sekitar 2,5–5 jam tergantung jenis kapal. Di pulau, bus umum dan perahu air menuju pantai-pantai selatan.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam ke Athena, ditambah penerbangan atau feri',
      cost: { hemat: 1900000, sedang: 3800000, nyaman: 9500000 },
      highlights: [
        { title: 'Little Venice', text: 'Rumah-rumah nelayan berbalkon di atas air, tempat menonton senja.' },
        { title: 'Kincir angin Kato Mili', text: 'Deretan kincir angin putih di bukit yang menghadap kota.' },
        { title: 'Delos', text: 'Pulau suci tempat kelahiran Apollo menurut mitos, dengan reruntuhan kota kuno yang luas.' },
        { title: 'Pantai selatan', text: 'Psarou, Platis Gialos, dan Paradise, dicapai dengan bus atau perahu air.' }
      ],
      itinerary: [
        'Tiba, keliling lorong Chora, Gereja Paraportiani, senja di Little Venice.',
        'Perahu pagi ke Delos, sore di pantai Platis Gialos atau Psarou.',
        'Pantai Agios Sostis di utara atau desa Ano Mera, lalu pulang.'
      ],
      tips: [
        'Perahu ke Delos tidak berlayar saat angin kencang dan situsnya tutup sore hari; berangkat dengan kapal pertama.',
        'Beberapa pantai selatan dikenal dengan klub dan pesta keras; pilih Agios Sostis atau Fokos bila ingin tenang.',
        'Harga kursi dan payung pantai bisa sangat mahal di pantai terkenal; tanyakan harganya sebelum duduk.'
      ],
      photo: { path: '7/71/Mykonos_windmills_with_a_view_of_the_Aegean_Sea_in_Greece_-_50662259091.jpg', w: 5464, by: 'dronepicr', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#f6f2ea', '#c8c0b0', '#8a9a7a', '#1f7fc0'], sun: [300, 60] }
    },
    {
      id: 'kreta',
      name: 'Kreta',
      place: 'Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [35.2401, 24.8093],
      categories: ['pantai', 'budaya', 'gunung'],
      tagline: 'Istana Minoa, kota pelabuhan Venesia, dan laguna berwarna toska.',
      summary: 'Kreta adalah pulau terbesar di Yunani, cukup luas untuk perjalanan seminggu. Di dekat Heraklion berdiri Istana Knossos dari peradaban Minoa, di barat ada pelabuhan Venesia di Chania serta laguna Balos dan pantai pasir merah muda Elafonisi, sementara Ngarai Samaria membelah pegunungan di selatan.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Laut hangat dan Ngarai Samaria biasanya dibuka sekitar Mei–Oktober. Juli–Agustus sangat ramai dan panas.',
      days: [5, 7],
      gateway: 'Bandara Heraklion, Heraklion (HER) atau Bandara Chania, Chania (CHQ)',
      access: 'Penerbangan dari Athena sekitar 50 menit. Dari bandara Heraklion ke pusat kota sekitar 15–20 menit dengan bus. Heraklion–Chania sekitar 2,5 jam dengan bus KTEL. Sewa mobil paling praktis untuk Balos dan Elafonisi.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam ke Athena, ditambah penerbangan domestik',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Istana Knossos', text: 'Reruntuhan istana Minoa berusia sekitar 3.500 tahun, 5 km dari Heraklion.' },
        { title: 'Kota tua Chania', text: 'Pelabuhan Venesia dengan mercusuar, lorong sempit, dan restoran tepi air.' },
        { title: 'Balos dan Elafonisi', text: 'Laguna dangkal berwarna toska dan pantai berpasir kemerahan di ujung barat pulau.' },
        { title: 'Ngarai Samaria', text: 'Jalur sekitar 16 km menuruni ngarai hingga ke Laut Libya.' }
      ],
      itinerary: [
        'Tiba di Heraklion, kota tua dan benteng Koules di pelabuhan.',
        'Istana Knossos pagi, Museum Arkeologi Heraklion siang.',
        'Perjalanan ke Chania, singgah di Rethymno, malam di pelabuhan Venesia.',
        'Laguna Balos dengan perahu dari Kissamos atau lewat jalan tanah.',
        'Pantai Elafonisi dan Biara Chrysoskalitissa.',
        'Ngarai Samaria (musim buka) atau desa-desa di Semenanjung Akrotiri.',
        'Belanja di pasar Chania, lalu pulang.'
      ],
      tips: [
        'SIM Indonesia perlu disertai SIM Internasional untuk menyewa mobil; jalan pegunungan berkelok dan sempit.',
        'Untuk Samaria, ikut bus tur pagi dari Chania yang juga mengatur feri pulang dari Agia Roumeli; jalurnya panjang dan berbatu.',
        'Di Balos dan Elafonisi hampir tidak ada naungan; bawa air, topi, dan pelindung matahari.'
      ],
      photo: { path: '8/83/Balos_1.jpg', w: 3645, by: 'Olaf Tausch', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'lagun', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#c8b08a', '#3fb8c4', '#f2e4dc', '#1f9fc0'], sun: [300, 60], peak: true, palms: false, dhow: false }
    },
    {
      id: 'meteora',
      name: 'Meteora',
      place: 'Thessalia, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [39.7217, 21.6306],
      categories: ['gunung', 'budaya'],
      tagline: 'Biara-biara di puncak tiang batu raksasa.',
      summary: 'Meteora adalah kumpulan tiang batu pasir setinggi ratusan meter di atas kota Kalambaka. Sejak abad ke-14 para biarawan membangun biara di puncaknya, dan enam di antaranya masih aktif serta terbuka untuk pengunjung. Kawasan ini masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Sejuk untuk mendaki tangga biara. Musim panas panas dan ramai bus tur; musim dingin jam buka biara lebih pendek.',
      days: [2, 3],
      gateway: 'Bandara Internasional Athena, Athena (ATH) atau Bandara Thessaloniki, Thessaloniki (SKG)',
      access: 'Kereta dari Athena ke Kalambaka sekitar 4,5–5 jam (langsung atau ganti di Palaiofarsala). Dari Thessaloniki sekitar 3–4 jam dengan sekali ganti. Dari Kalambaka atau desa Kastraki, bus lokal, taksi, atau jalan kaki menuju biara.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam ke Athena, ditambah kereta',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Biara Great Meteoron', text: 'Biara terbesar dan tertinggi, dengan museum kecil dan dapur kuno.' },
        { title: 'Biara Varlaam', text: 'Dilengkapi menara katrol yang dulu dipakai menarik barang dan orang ke atas.' },
        { title: 'Roussanou dan St. Stephen', text: 'Biara para biarawati, yang satu menempel di tiang sempit, yang lain mudah dicapai tanpa tangga panjang.' },
        { title: 'Senja di Meteora', text: 'Matahari terbenam di balik tiang-tiang batu dari titik pandang dekat Biara Holy Trinity.' }
      ],
      itinerary: [
        'Kereta ke Kalambaka, sore jalan kaki di desa Kastraki dan senja di titik pandang.',
        'Great Meteoron dan Varlaam pagi, Roussanou dan St. Stephen siang, jalur setapak kembali ke Kastraki.',
        'Biara Holy Trinity dan St. Nicholas Anapausas, lalu kereta pulang.'
      ],
      tips: [
        'Tiap biara tutup satu hari dalam seminggu dengan hari yang berbeda; susun rute berdasarkan jadwalnya.',
        'Pakaian sopan wajib: bahu tertutup, pria celana panjang, wanita rok panjang (kain penutup biasanya disediakan di pintu).',
        'Siapkan uang tunai kecil untuk tiket masuk tiap biara.'
      ],
      photo: { path: '8/8e/%CE%91%CE%BD%CE%B1%CF%84%CE%BF%CE%BB%CE%AE_%CF%83%CF%84%CE%B7_%CE%9C%CE%BF%CE%BD%CE%AE_%CE%92%CE%B1%CF%81%CE%BB%CE%B1%CE%AC%CE%BC.jpg', w: 5755, by: 'Fotis Petrakogiannis', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#b8a48a', '#8a7a62', '#4a5a3a', '#c8b08a'], sun: [300, 64], calm: true }
    },
    {
      id: 'porto',
      name: 'Porto & Lembah Douro',
      place: 'Portugal Utara, Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [41.1406, -8.6110],
      categories: ['kota', 'budaya'],
      tagline: 'Rumah berubin di tepi Sungai Douro dan kebun anggur bertingkat di hulunya.',
      summary: 'Porto adalah kota kedua Portugal, dengan kawasan Ribeira yang berundak menuruni bukit ke Sungai Douro dan Jembatan Dom Luís I yang melintang di atasnya. Di seberang sungai, gudang-gudang anggur port berjajar di Vila Nova de Gaia, dan dua jam ke hulu Lembah Douro dipenuhi kebun anggur bertingkat yang masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Cerah dan hangat; September–Oktober musim panen anggur di Douro. November–Februari sering hujan.',
      days: [3, 4],
      gateway: 'Bandara Francisco Sá Carneiro, Porto (OPO)',
      access: 'Metro jalur E (ungu) dari bandara ke pusat kota sekitar 30 menit. Kota cukup dijelajahi dengan jalan kaki, metro, dan trem tua. Ke Lembah Douro, kereta dari Stasiun São Bento ke Pinhão sekitar 2,5 jam.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Eropa), total sekitar 17–22 jam',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Ribeira dan Jembatan Dom Luís I', text: 'Tepi sungai dengan rumah warna-warni; jembatan besi dua tingkat bisa diseberangi dengan jalan kaki.' },
        { title: 'Livraria Lello', text: 'Toko buku bergaya neogotik dengan tangga kayu merah, masuk dengan tiket.' },
        { title: 'Gudang anggur port', text: 'Tur dan cicip di gudang-gudang tua Vila Nova de Gaia.' },
        { title: 'Lembah Douro', text: 'Kebun anggur bertingkat di lereng sungai, dinikmati dari kereta, kapal, atau kebun anggur di Pinhão.' }
      ],
      itinerary: [
        'Tiba, Stasiun São Bento yang berubin azulejo, Katedral, turun ke Ribeira.',
        'Livraria Lello, Menara Clérigos, sore menyeberang Dom Luís I ke Gaia untuk tur anggur port.',
        'Perjalanan sehari ke Lembah Douro dengan kereta ke Pinhão atau ikut tur.',
        'Taman Serralves atau pantai Foz do Douro dengan trem 1, lalu pulang.'
      ],
      tips: [
        'Beli tiket Livraria Lello daring; harganya bisa dipotong dari pembelian buku.',
        'Duduk di sisi kanan kereta dari Porto ke Pinhão untuk pemandangan sungai.',
        'Coba francesinha, roti lapis khas Porto; isinya biasanya daging babi dan sosis, jadi tanyakan bila menghindarinya.'
      ],
      photo: { path: '2/21/Rabelo_boats_and_Ribeira_seen_from_Cais_de_Gaia%2C_20250605_1623_9879.jpg', w: 5920, by: 'Jakub Hałun', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'lisbon', palette: ['#9fd0ec', '#e6f4f8', '#fff4d8', '#d9b48a', '#c98a4a', '#a6473a', '#4f7fa0'], sun: [300, 60], bridge: false }
    },
    {
      id: 'algarve',
      name: 'Algarve',
      place: 'Portugal Selatan, Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [37.0891, -8.2479],
      categories: ['pantai', 'laut'],
      tagline: 'Tebing emas, gua laut, dan teluk-teluk kecil di ujung selatan Portugal.',
      summary: 'Algarve adalah pesisir selatan Portugal yang terkenal dengan tebing batu kapur kekuningan yang dikikis laut menjadi gua, lengkungan, dan pilar. Kota Lagos menjadi pangkalan yang nyaman, dekat dengan formasi batu Ponta da Piedade, Gua Benagil, dan Sagres di ujung barat daya daratan Eropa.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Cerah dan laut cukup tenang untuk perahu dan kayak. Juli–Agustus paling ramai dan mahal; air Atlantik tetap sejuk sepanjang tahun.',
      days: [4, 5],
      gateway: 'Bandara Faro, Faro (FAO)',
      access: 'Dari Bandara Faro ke Lagos sekitar 1 jam dengan mobil atau 1,5–2 jam dengan bus dan kereta lewat Faro. Sewa mobil paling praktis untuk menjangkau pantai dan titik pandang di sepanjang pesisir.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit sekali atau dua kali (mis. di Timur Tengah lalu Lisbon), total sekitar 18–24 jam',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Gua Benagil', text: 'Gua laut berkubah dengan lubang langit, dilihat dari perahu atau kayak.' },
        { title: 'Ponta da Piedade', text: 'Pilar dan lengkungan batu dekat Lagos, dengan tangga ke dermaga perahu.' },
        { title: 'Jalur Tujuh Lembah Gantung', text: 'Jalan kaki sekitar 6 km di bibir tebing dari Praia da Marinha.' },
        { title: 'Sagres dan Cabo de São Vicente', text: 'Benteng dan mercusuar di ujung barat daya daratan Eropa, ramai saat senja.' }
      ],
      itinerary: [
        'Tiba di Faro, berkendara ke Lagos, sore di kota tua.',
        'Ponta da Piedade pagi dengan perahu kecil, sore di Praia do Camilo.',
        'Tur perahu atau kayak ke Gua Benagil, lalu Jalur Tujuh Lembah Gantung.',
        'Sagres, Cabo de São Vicente, dan pantai di pesisir barat.',
        'Kota tua Faro atau Tavira, lalu pulang.'
      ],
      tips: [
        'Pengunjung tidak lagi boleh turun ke pantai di dalam Gua Benagil; nikmati gua dari perahu atau kayak bersama operator resmi.',
        'Tur perahu dan kayak bergantung pada kondisi laut; jadwalkan di awal kunjungan agar ada cadangan hari.',
        'Jangan berdiri terlalu dekat dengan bibir tebing; batunya rapuh dan longsor kecil cukup sering terjadi.'
      ],
      photo: { path: '9/97/Praia_da_Marinha-Algarve-Portugal.jpg', w: 6016, by: 'Tobi 87', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'granit', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e0a86a', '#b8784a', '#e8d4a8', '#2f9fc4'], sun: [300, 60] }
    },
    {
      id: 'madeira',
      name: 'Madeira',
      place: 'Kepulauan Madeira, Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [32.6669, -16.9241],
      categories: ['gunung', 'laut'],
      tagline: 'Pulau gunung api hijau dengan saluran air di tepi tebing.',
      summary: 'Madeira adalah pulau vulkanik Portugal di Samudra Atlantik, sekitar 1.000 km di barat daya Lisbon. Pegunungannya yang curam dilintasi levada, saluran irigasi tua yang jalur pinggirnya kini menjadi jalan setapak, dan hutan laurelnya termasuk Warisan Dunia UNESCO. Iklimnya sejuk dan cukup stabil sepanjang tahun.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Jalur pendakian lebih kering dan cerah. Musim dingin tetap hangat di pesisir, tetapi lebih sering hujan dan jalur pegunungan bisa ditutup.',
      days: [4, 6],
      gateway: 'Bandara Cristiano Ronaldo, Funchal (FNC)',
      access: 'Aerobus atau taksi dari bandara ke Funchal sekitar 25–30 menit. Sewa mobil paling praktis untuk menjelajah pulau; jalannya curam dan berkelok, tetapi banyak terowongan. Tanpa mobil, ikut tur harian dari Funchal.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit dua kali (mis. di Timur Tengah lalu Lisbon), total sekitar 20–26 jam',
      cost: { hemat: 1100000, sedang: 2300000, nyaman: 5500000 },
      highlights: [
        { title: 'Pico do Arieiro', text: 'Puncak 1.818 m yang bisa dicapai dengan mobil, titik awal jalur punggungan ke Pico Ruivo.' },
        { title: 'Jalur levada', text: 'Levada das 25 Fontes dan Caldeirão Verde menyusuri saluran air di hutan laurel menuju air terjun.' },
        { title: 'Funchal', text: 'Pasar Lavradores, kota tua, dan kereta gantung ke Monte lalu turun dengan kereta luncur keranjang.' },
        { title: 'Porto Moniz', text: 'Kolam renang alami dari batuan lava di pesisir barat laut.' }
      ],
      itinerary: [
        'Tiba di Funchal, kota tua dan Pasar Lavradores.',
        'Kereta gantung ke Monte, taman tropis, dan turun dengan kereta luncur keranjang.',
        'Matahari terbit di Pico do Arieiro, jalur punggungan menuju Pico Ruivo.',
        'Levada das 25 Fontes di Rabaçal, lalu kolam lava Porto Moniz.',
        'Pesisir utara: Santana dan Levada do Caldeirão Verde.',
        'Cabo Girão dengan lantai kaca di atas tebing, lalu pulang.'
      ],
      tips: [
        'Cek status jalur di situs resmi pariwisata Madeira sebelum mendaki; beberapa jalur ditutup setelah hujan atau kebakaran, dan sebagian jalur kini memungut biaya kecil.',
        'Cuaca berubah cepat antara pesisir dan pegunungan; bawa jaket hujan dan senter untuk jalur yang melewati terowongan.',
        'Penerbangan ke Madeira kadang dialihkan karena angin kencang di bandara; sisakan waktu longgar sebelum penerbangan lanjutan.'
      ],
      photo: { path: '6/62/View_from_Miradouro_do_Pico_do_Arieiro_-_Madeira_03.jpg', w: 6000, by: 'H. Zell', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'gunung', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#7f9a6a', '#4f7a4a', '#2f4a32', '#2f7fb8'], sun: [300, 60], calm: true }
    },
    {
      id: 'lucerne',
      name: 'Lucerne',
      place: 'Luzern, Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [47.0502, 8.3093],
      categories: ['kota', 'danau', 'gunung'],
      tagline: 'Jembatan kayu beratap di tepi danau, dikelilingi gunung.',
      summary: 'Lucerne adalah kota tua yang rapi di ujung Danau Lucerne, dengan Jembatan Kapel dari abad ke-14 dan tembok kota bermenara. Kapal danau dan kereta gunung bergigi membawa pengunjung ke Gunung Pilatus dan Rigi dalam perjalanan sehari, sehingga kota ini cocok sebagai pangkalan pertama di Swiss.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Kapal danau dan kereta Pilatus dari Alpnachstad beroperasi penuh (kereta bergigi biasanya Mei–November). Desember ada pasar Natal; puncak gunung bisa tertutup awan di musim dingin.',
      days: [2, 3],
      gateway: 'Bandara Zürich, Zürich (ZRH)',
      access: 'Kereta dari Bandara Zürich ke Lucerne sekitar 1 jam, sebagian dengan ganti di Zürich HB. Kota tua dijelajahi dengan jalan kaki; kapal danau berangkat dari dermaga di depan stasiun.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Franc Swiss (CHF)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 2400000, sedang: 4500000, nyaman: 9500000 },
      highlights: [
        { title: 'Jembatan Kapel', text: 'Jembatan kayu beratap dengan lukisan panel dan menara air bersegi delapan.' },
        { title: 'Gunung Pilatus', text: 'Kapal ke Alpnachstad, kereta bergigi tercuram di dunia ke puncak, turun dengan kereta gantung ke Kriens.' },
        { title: 'Rigi', text: 'Kereta gunung dari Vitznau ke puncak dengan pemandangan danau dan Alpen.' },
        { title: 'Monumen Singa', text: 'Patung singa sekarat yang dipahat di dinding batu untuk mengenang Garda Swiss.' }
      ],
      itinerary: [
        'Tiba, kota tua, Jembatan Kapel, Monumen Singa, dan tembok Musegg.',
        'Golden Round Trip ke Gunung Pilatus dengan kapal, kereta bergigi, dan kereta gantung.',
        'Kapal ke Vitznau dan kereta ke puncak Rigi, lalu kembali ke Zürich.'
      ],
      tips: [
        'Swiss Travel Pass mencakup kapal danau dan kereta Rigi, serta memberi potongan untuk Pilatus.',
        'Cek kamera langsung puncak Pilatus atau Rigi pagi hari; pilih hari cerah untuk naik.',
        'Air keran dan air mancur kota bisa diminum; bawa botol sendiri untuk menghemat.'
      ],
      photo: { path: '3/3f/Luzern_Kapellbruecke.jpg', w: 3370, by: 'Ikiwaner', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#e8eef2', '#5f7a5a', '#3a5236', '#3f8fb0'], sun: [300, 56] }
    },
    {
      id: 'zermatt',
      name: 'Zermatt & Matterhorn',
      place: 'Valais, Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [46.0207, 7.7491],
      categories: ['gunung'],
      tagline: 'Desa bebas mobil di kaki puncak berbentuk piramida.',
      summary: 'Zermatt adalah desa pegunungan bebas kendaraan bermotor di ujung lembah Valais, berhadapan langsung dengan Matterhorn setinggi 4.478 m. Kereta Gornergrat dan kereta gantung Matterhorn Glacier Paradise naik ke ketinggian lebih dari 3.000 m, dengan gletser dan puluhan puncak di sekelilingnya.',
      bestTime: 'Juni–September, Desember–April',
      bestTimeNote: 'Musim panas untuk jalur pendakian dan danau-danau pantulan; musim dingin untuk ski. Mei dan November sebagian kereta gantung ditutup untuk perawatan.',
      days: [2, 4],
      gateway: 'Bandara Zürich, Zürich (ZRH) atau Bandara Jenewa, Jenewa (GVA)',
      access: 'Kereta dari Bandara Zürich atau Jenewa ke Zermatt sekitar 3,5–4 jam dengan ganti di Visp. Mobil tidak boleh masuk desa; pengendara parkir di Täsch lalu naik kereta ulang-alik 12 menit. Di desa ada bus listrik dan taksi listrik.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Franc Swiss (CHF)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 2800000, sedang: 5500000, nyaman: 12000000 },
      highlights: [
        { title: 'Gornergrat', text: 'Kereta bergigi ke ketinggian 3.089 m dengan pemandangan Matterhorn dan Gletser Gorner.' },
        { title: 'Matterhorn Glacier Paradise', text: 'Stasiun kereta gantung tertinggi di Eropa (3.883 m), dengan istana es di dalam gletser.' },
        { title: 'Jalur Lima Danau', text: 'Jalan kaki dari Blauherd melewati danau-danau yang memantulkan Matterhorn.' },
        { title: 'Glacier Express', text: 'Kereta panorama sekitar 8 jam dari Zermatt ke St. Moritz atau Davos.' }
      ],
      itinerary: [
        'Kereta ke Zermatt, sore di desa dan Jembatan Kirchbrücke untuk melihat Matterhorn.',
        'Gornergrat pagi, turun sebagian dengan jalan kaki lewat Riffelsee.',
        'Matterhorn Glacier Paradise atau Jalur Lima Danau dari Blauherd.',
        'Glacier Express ke St. Moritz, atau kereta kembali ke Zürich atau Jenewa.'
      ],
      tips: [
        'Matterhorn sering tertutup awan setelah tengah hari; naik ke titik pandang pagi-pagi.',
        'Pesan kursi Glacier Express jauh hari; pemegang Swiss Travel Pass tetap membayar biaya reservasi kursi.',
        'Naik ke atas 3.000 m bisa membuat pusing dan sesak; berjalan pelan dan minum cukup air.'
      ],
      photo: { path: 'c/c9/CH.VS.Zermatt_2021-10-17_Matterhorn_8726.jpg', w: 10800, by: 'Roy Egloff', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#f2f5f8', '#6f8a6a', '#3f5a42', '#9fc3d6'], sun: [80, 56], chalet: true }
    },
    {
      id: 'jenewa-montreux',
      name: 'Jenewa & Montreux',
      place: 'Danau Jenewa, Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [46.2044, 6.1432],
      categories: ['kota', 'danau', 'budaya'],
      tagline: 'Air mancur raksasa, kastel di tepi danau, dan kebun anggur bertingkat.',
      summary: 'Jenewa adalah kota diplomasi di ujung barat Danau Jenewa, rumah bagi kantor PBB Eropa dan air mancur Jet d’Eau yang menyembur sekitar 140 m. Sejam dengan kereta ke arah timur, Montreux menghadap danau dengan Pegunungan Alpen di latar, dekat Kastel Chillon dan kebun anggur bertingkat Lavaux yang masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat untuk kapal danau dan jalan kaki di Lavaux. Juli ada Montreux Jazz Festival sehingga hotel cepat penuh; musim dingin kelabu dan berangin.',
      days: [3, 4],
      gateway: 'Bandara Jenewa, Jenewa (GVA)',
      access: 'Kereta dari bandara ke Stasiun Cornavin sekitar 7 menit. Tamu hotel di Jenewa biasanya mendapat kartu transportasi umum gratis. Jenewa–Montreux sekitar 1 jam dengan kereta; Kastel Chillon 10 menit dengan bus dari Montreux.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Franc Swiss (CHF)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 2500000, sedang: 4700000, nyaman: 10500000 },
      highlights: [
        { title: 'Jet d’Eau dan tepi danau', text: 'Air mancur setinggi sekitar 140 m dan taman-taman di sepanjang danau.' },
        { title: 'Kota Tua Jenewa', text: 'Katedral Saint-Pierre dengan menara pandang, alun-alun Bourg-de-Four, dan Tembok Reformasi.' },
        { title: 'Kastel Chillon', text: 'Kastel abad pertengahan di atas batu di tepi danau dekat Montreux.' },
        { title: 'Lavaux', text: 'Jalan kaki di antara kebun anggur bertingkat yang menurun ke danau, antara Lausanne dan Montreux.' }
      ],
      itinerary: [
        'Tiba, tepi danau, Jet d’Eau, dan Jardin Anglais.',
        'Kota Tua, Katedral Saint-Pierre, sore ke Palais des Nations atau CERN.',
        'Kereta ke Montreux, promenade tepi danau, dan Kastel Chillon.',
        'Jalan kaki di Lavaux dari Cully ke Epesses, lalu kembali ke Jenewa dan pulang.'
      ],
      tips: [
        'Tur Palais des Nations perlu pendaftaran dan membawa paspor asli.',
        'Kapal danau CGN menghubungkan Lausanne, Vevey, dan Montreux; sebagian tercakup Swiss Travel Pass.',
        'Jenewa termasuk kota termahal di dunia; makan siang menu harian (plat du jour) lebih hemat daripada makan malam.'
      ],
      photo: { path: 'c/cf/Ch%C3%A2teau_de_Chillon_and_the_snow-capped_Dents_du_Midi%2C_Veytaux%2C_Vaud.jpg', w: 7576, by: 'Christian David', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#a89a7a', '#6f7a5a', '#4a5236', '#3fa8c4'], sun: [80, 56] }
    },
    {
      id: 'salzburg',
      name: 'Salzburg',
      place: 'Salzburg, Austria',
      country: 'Austria',
      region: 'eropa-tengah-timur',
      coords: [47.8095, 13.0550],
      categories: ['kota', 'budaya', 'gunung'],
      tagline: 'Kota Mozart di tepi Sungai Salzach, dijaga benteng di atas bukit.',
      summary: 'Salzburg adalah kota barok di kaki Pegunungan Alpen, tempat kelahiran Mozart dan latar film The Sound of Music. Kota tuanya yang masuk daftar Warisan Dunia UNESCO dinaungi Benteng Hohensalzburg, dan dalam satu jam perjalanan terdapat danau-danau Salzkammergut serta Eagle’s Nest di perbatasan Jerman.',
      bestTime: 'Mei–September, Desember',
      bestTimeNote: 'Musim panas cerah dan ada Festival Salzburg (akhir Juli–Agustus), tetapi hotel mahal. Desember ada pasar Natal. Eagle’s Nest hanya buka sekitar Mei–Oktober.',
      days: [2, 4],
      gateway: 'Bandara Salzburg, Salzburg (SZG) atau Bandara München, München (MUC)',
      access: 'Bus dari Bandara Salzburg ke pusat kota sekitar 20–25 menit. Dari Bandara München, kereta lewat München Hbf sekitar 2,5 jam. Kota tua cukup dijelajahi dengan jalan kaki; bus lokal ke Untersberg dan Hellbrunn.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit sekali atau dua kali (mis. di Timur Tengah atau Istanbul), total sekitar 17–23 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Altstadt dan Getreidegasse', text: 'Jalan sempit dengan papan nama besi tempa dan rumah kelahiran Mozart.' },
        { title: 'Benteng Hohensalzburg', text: 'Benteng abad pertengahan di atas bukit, dicapai dengan kereta kabel pendek.' },
        { title: 'Taman Mirabell', text: 'Taman barok dengan pemandangan benteng, salah satu lokasi The Sound of Music.' },
        { title: 'Untersberg dan Eagle’s Nest', text: 'Kereta gantung ke puncak Untersberg, atau pondok gunung Kehlsteinhaus di Berchtesgaden, Jerman.' }
      ],
      itinerary: [
        'Tiba, Altstadt, Getreidegasse, Katedral Salzburg, dan Taman Mirabell.',
        'Benteng Hohensalzburg pagi, sore ke Istana Hellbrunn dengan air mancur jebakannya.',
        'Kereta gantung Untersberg atau Eagle’s Nest di Berchtesgaden (musim buka).',
        'Danau Wolfgangsee dan St. Gilgen di Salzkammergut, lalu pulang.'
      ],
      tips: [
        'Salzburg Card mencakup tiket masuk sebagian besar atraksi dan transportasi kota; hemat bila mengunjungi banyak tempat.',
        'Paspor tetap dibawa saat ke Berchtesgaden; meski sama-sama Schengen, kadang ada pemeriksaan di perbatasan.',
        'Banyak toko tutup pada hari Minggu; belanja kebutuhan sebelum akhir pekan.'
      ],
      photo: { path: '3/3a/View_of_Salzburg_from_Hohensalzburg_Castle._Austria.jpg', w: 5054, by: 'Ввласенко', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'alpen', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#e8eef2', '#5f7f6a', '#3a5a46', '#4f8fb0'], sun: [80, 60], chalet: false }
    },
    {
      id: 'heidelberg-rhein',
      name: 'Heidelberg & Lembah Rhein',
      place: 'Baden-Württemberg dan Rheinland-Pfalz, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [49.4106, 8.7153],
      categories: ['budaya', 'kota'],
      tagline: 'Kastel merah di atas kota universitas dan desa anggur di tepi Rhein.',
      summary: 'Heidelberg adalah kota universitas tertua di Jerman, dengan reruntuhan kastel batu pasir merah di lereng bukit dan Jembatan Tua di atas Sungai Neckar. Sekitar dua jam ke barat laut, Rhein Tengah antara Bingen dan Koblenz berkelok di antara kebun anggur, desa berumah kayu, dan puluhan kastel di puncak bukit; ruas ini masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Hangat dan kapal wisata Rhein beroperasi penuh; September–Oktober musim panen anggur. Kapal dan Kastel Eltz tutup atau terbatas pada musim dingin.',
      days: [3, 4],
      gateway: 'Bandara Frankfurt (FRA)',
      access: 'Kereta atau bus dari Bandara Frankfurt ke Heidelberg sekitar 1 jam. Ke Rhein Tengah, kereta Frankfurt–Bacharach sekitar 1,5 jam lewat Mainz, lalu kapal atau kereta antardesa di sepanjang sungai.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Jerman. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Kastel Heidelberg', text: 'Reruntuhan istana batu pasir merah dengan tong anggur raksasa dan pemandangan atap kota tua.' },
        { title: 'Altstadt dan Jembatan Tua', text: 'Hauptstraße yang panjang, Universitas Heidelberg, dan jembatan batu di atas Neckar.' },
        { title: 'Kapal di Rhein Tengah', text: 'Kapal antara Bacharach dan St. Goar melewati batu karang Loreley dan kastel-kastel di tebing.' },
        { title: 'Kastel Eltz', text: 'Kastel abad pertengahan di lembah hutan dekat Sungai Mosel, masih dimiliki keluarga yang sama sejak abad ke-12.' }
      ],
      itinerary: [
        'Tiba di Frankfurt, lanjut ke Heidelberg, sore di Altstadt dan Jembatan Tua.',
        'Kastel Heidelberg pagi dengan kereta kabel, sore berjalan di Philosophenweg.',
        'Ke Rhein Tengah: Bacharach, lalu kapal ke St. Goar melewati Loreley.',
        'Kastel Eltz di Lembah Mosel, lalu kembali ke Frankfurt dan pulang.'
      ],
      tips: [
        'Kastel Eltz biasanya buka April–Oktober; dari stasiun Moselkern jalan kaki sekitar 1 jam lewat hutan.',
        'Tiket kapal KD di Rhein bisa dibeli per ruas; ruas Bacharach–St. Goar paling padat pemandangan.',
        'Tiket regional Jerman seperti Deutschlandticket atau tiket harian negara bagian jauh lebih murah daripada tiket satuan untuk kereta lokal.'
      ],
      photo: { path: '3/38/Heidelberg-Altstadt.jpg', w: 5686, by: 'Jörg Braukmann', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#b88a7a', '#8a5a4a', '#4f5a44', '#6f8fa8'], sun: [300, 64], water: true }
    },
    {
      id: 'hutan-hitam',
      name: 'Hutan Hitam',
      place: 'Baden-Württemberg, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [47.8960, 8.1550],
      categories: ['gunung', 'danau', 'budaya'],
      tagline: 'Hutan cemara yang lebat, air terjun, dan jam kukuk buatan tangan.',
      summary: 'Schwarzwald atau Hutan Hitam adalah dataran tinggi berhutan cemara di barat daya Jerman, berbatasan dengan Prancis dan Swiss. Freiburg menjadi kota utamanya, dengan katedral gotik dan parit air kecil di jalanan kota tua. Di pegunungannya ada Danau Titisee, puncak Feldberg, air terjun Triberg, dan desa-desa tempat jam kukuk dan kue Schwarzwälder Kirschtorte berasal.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Hijau dan nyaman untuk mendaki; Oktober daun berwarna. Desember ada pasar Natal dan salju di Feldberg, tetapi hari pendek dan sebagian jalur tertutup.',
      days: [3, 5],
      gateway: 'Bandara Frankfurt (FRA) atau Zürich (ZRH)',
      access: 'Kereta ICE dari Bandara Frankfurt ke Freiburg sekitar 2 jam; dari Zürich sekitar 2 jam lewat Basel. Dari Freiburg, kereta Höllentalbahn ke Titisee sekitar 40 menit, dan ke Triberg sekitar 1,5 jam lewat Offenburg.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Jerman. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Freiburg', text: 'Münster gotik dengan menara yang bisa dinaiki, pasar pagi di alun-alunnya, dan parit kecil Bächle di jalanan.' },
        { title: 'Air terjun Triberg', text: 'Air terjun bertingkat setinggi sekitar 160 m di lembah hutan, dengan jalur kaki di sisinya.' },
        { title: 'Titisee dan Feldberg', text: 'Danau glasial untuk berperahu, dan puncak tertinggi Hutan Hitam dengan kereta gantung.' },
        { title: 'Jam kukuk', text: 'Bengkel dan toko jam kukuk di sekitar Triberg dan Schonach, termasuk jam kukuk raksasa seukuran rumah.' }
      ],
      itinerary: [
        'Tiba, kereta ke Freiburg, sore di Münster dan kota tua.',
        'Schlossberg pagi untuk pemandangan kota, siang ke Titisee dan naik perahu.',
        'Feldberg: kereta gantung dan jalur kaki di puncak.',
        'Triberg: air terjun, museum jam, dan jam kukuk raksasa.',
        'Desa Gengenbach atau Baden-Baden, lalu kembali ke Frankfurt dan pulang.'
      ],
      tips: [
        'Menginap di hotel yang memberi kartu tamu KONUS: naik bus dan kereta lokal di Hutan Hitam gratis.',
        'Cicipi Kirschtorte asli di kafe; kuenya memakai kirsch, minuman keras ceri, jadi tanyakan bila menghindari alkohol.',
        'Sewa mobil memudahkan menjelajah desa-desa kecil, tetapi jalan gunungnya sempit dan berkelok.'
      ],
      photo: { path: 'f/f1/Titisee_General_View.jpg', w: 5664, by: 'DobryBrat', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'hutan', palette: ['#a9c3c6', '#e2ece8', '#f4f2e4', '#5f7a52', '#3f5a36', '#26402a', '#7f9a6a'], sun: [300, 56] }
    },
    {
      id: 'irlandia',
      name: 'Dublin & Pantai Barat Irlandia',
      place: 'Irlandia',
      country: 'Irlandia',
      region: 'eropa-barat',
      coords: [53.3438, -6.2546],
      categories: ['kota', 'budaya', 'pantai'],
      tagline: 'Pub tua di Dublin dan tebing hijau yang jatuh ke Samudra Atlantik.',
      summary: 'Dublin adalah ibu kota kecil yang ramah, dengan Trinity College dan Book of Kells, rumah-rumah bata bergaya Georgia, dan pub dengan musik tradisional setiap malam. Di pesisir barat, Cliffs of Moher menjulang lebih dari 200 m di atas Atlantik, Galway menjadi kota pelabuhan yang hidup, dan Ring of Kerry mengitari semenanjung berbukit hijau dan danau.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan paling kering, meski hujan bisa turun kapan saja. November–Februari gelap lebih awal, berangin, dan sebagian tur pesisir berkurang.',
      days: [5, 7],
      gateway: 'Bandara Dublin (DUB)',
      access: 'Bus Airlink atau Dublin Express dari bandara ke pusat kota sekitar 30–40 menit. Dublin–Galway sekitar 2,5 jam dengan kereta atau bus, Galway–Cliffs of Moher sekitar 1,5 jam, dan Dublin–Killarney untuk Ring of Kerry sekitar 3,5 jam dengan kereta.',
      visa: 'Perlu visa kunjungan Irlandia (short stay C visa), diajukan daring lalu berkasnya diserahkan sebelum berangkat. Irlandia bukan anggota Schengen, jadi visa Schengen tidak berlaku; visa Inggris juga tidak cukup untuk masuk Irlandia. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Eropa), total sekitar 17–21 jam',
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8000000 },
      highlights: [
        { title: 'Trinity College', text: 'Kampus abad ke-16 dengan Book of Kells dan Long Room, perpustakaan kayu yang memanjang.' },
        { title: 'Temple Bar', text: 'Kawasan jalan berbatu di Dublin dengan pub dan musik tradisional Irlandia.' },
        { title: 'Cliffs of Moher', text: 'Tebing setinggi lebih dari 200 m yang membentang sekitar 14 km di pesisir Clare.' },
        { title: 'Ring of Kerry', text: 'Jalan melingkar sekitar 180 km dari Killarney, melewati pantai, desa, dan pegunungan.' }
      ],
      itinerary: [
        'Tiba di Dublin, Trinity College dan Book of Kells, malam di Temple Bar.',
        'Guinness Storehouse, Penjara Kilmainham, dan taman St Stephen’s Green.',
        'Kereta ke Galway, sore di Latin Quarter dan dermaga Claddagh.',
        'Tur Cliffs of Moher dan lanskap batu kapur The Burren.',
        'Perjalanan ke Killarney dan Taman Nasional Killarney.',
        'Ring of Kerry seharian.',
        'Kereta kembali ke Dublin dan pulang.'
      ],
      tips: [
        'Bawa jaket tahan air dan angin di musim apa pun; cuaca bisa berubah dalam satu jam.',
        'Lalu lintas di sebelah kiri seperti di Indonesia, tetapi jalan pedesaan sempit; tur harian lebih santai daripada menyetir sendiri.',
        'Di Dublin, kartu Leap Visitor memberi naik bus, trem Luas, dan kereta DART tanpa batas selama 1, 3, atau 7 hari.'
      ],
      photo: { path: '0/09/At_the_worlds_end_%2834787478583%29.jpg', w: 5184, by: 'John Christian Fjellestad', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'granit', palette: ['#a8b8c6', '#e2e8ec', '#fff2e0', '#6f8a5a', '#4a6a44', '#2f4a32', '#4f7f9a'], sun: [300, 60] }
    },
    {
      id: 'stockholm',
      name: 'Stockholm',
      place: 'Swedia',
      country: 'Swedia',
      region: 'eropa-utara',
      coords: [59.3251, 18.0711],
      categories: ['kota', 'budaya'],
      tagline: 'Kota tua berwarna jingga di atas empat belas pulau.',
      summary: 'Stockholm dibangun di atas empat belas pulau tempat Danau Mälaren bertemu Laut Baltik. Gamla Stan, kota tuanya, penuh gang sempit dan rumah berwarna kunyit dan jingga, sementara Pulau Djurgården menyimpan Museum Vasa dengan kapal perang abad ke-17 yang hampir utuh. Kapal umum membawa pengunjung ke kepulauan berisi puluhan ribu pulau di timur kota.',
      bestTime: 'Juni–Agustus',
      bestTimeNote: 'Hangat dan matahari bersinar hampir 18 jam; pertengahan Juni ada perayaan Midsommar. November–Februari dingin dan gelap sejak sore.',
      days: [3, 4],
      gateway: 'Bandara Arlanda, Stockholm (ARN)',
      access: 'Kereta Arlanda Express ke Stasiun Pusat sekitar 20 menit, atau bus Flygbussarna sekitar 45 menit. Di kota, metro, bus, trem, dan sebagian kapal memakai tiket SL yang sama.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Swedia. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Krona Swedia (SEK)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam',
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8000000 },
      highlights: [
        { title: 'Gamla Stan', text: 'Kota tua dengan Istana Kerajaan, alun-alun Stortorget, dan gang yang lebarnya kurang dari satu meter.' },
        { title: 'Museum Vasa', text: 'Kapal perang yang tenggelam pada pelayaran perdananya tahun 1628 dan diangkat utuh pada 1961.' },
        { title: 'Djurgården', text: 'Pulau hijau dengan museum terbuka Skansen, Museum ABBA, dan taman di tepi air.' },
        { title: 'Kepulauan Stockholm', text: 'Kapal ke Vaxholm atau Fjäderholmarna, desa kayu dan batu granit di antara ribuan pulau.' }
      ],
      itinerary: [
        'Tiba, Gamla Stan dan pergantian penjaga di Istana Kerajaan.',
        'Djurgården: Museum Vasa dan Skansen, sore ke Södermalm untuk pemandangan kota.',
        'Kapal ke Vaxholm di kepulauan, malam di Balai Kota dan tepi Riddarfjärden.',
        'Stasiun metro berhias seni atau Istana Drottningholm, lalu pulang.'
      ],
      tips: [
        'Hampir semua tempat hanya menerima kartu; uang tunai krona jarang diperlukan.',
        'Tiket SL 24 atau 72 jam sudah termasuk feri umum ke Djurgården; kapal ke kepulauan seperti Vaxholm dibeli terpisah.',
        'Ikuti kebiasaan fika, rehat kopi dengan roti kayu manis kanelbulle, untuk istirahat yang murah.'
      ],
      photo: { path: '4/40/Skeppsbrokajen_Gamla_Stan_from_Skeppsholmen_Stockholm_2016_01.jpg', w: 4096, by: 'Julian Herzog', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#e0a86a', '#c9704a', '#4a5a6a', '#4f7fa0'], sun: [300, 60], water: true }
    },
    {
      id: 'tallinn',
      name: 'Tallinn',
      place: 'Estonia',
      country: 'Estonia',
      region: 'eropa-utara',
      coords: [59.4370, 24.7454],
      categories: ['kota', 'budaya'],
      tagline: 'Tembok abad pertengahan dan menara beratap runcing di tepi Baltik.',
      summary: 'Kota Tua Tallinn adalah salah satu kota abad pertengahan yang paling utuh di Eropa Utara, lengkap dengan tembok kota, menara pengawas, dan Balai Kota gotik. Dari Bukit Toompea, beberapa titik pandang memperlihatkan atap merah dan menara gereja berlatar Teluk Finlandia. Di luar tembok ada Istana Kadriorg peninggalan Peter Agung dan kawasan kreatif Telliskivi.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan hari panjang. Desember dingin tetapi ada pasar Natal di Balai Kota; Januari–Februari sangat dingin dan gelap.',
      days: [2, 3],
      gateway: 'Bandara Lennart Meri, Tallinn (TLL)',
      access: 'Bandara hanya sekitar 4 km dari pusat; trem nomor 4 atau taksi ke Kota Tua sekitar 15–20 menit. Kota Tua paling nyaman dijelajahi dengan berjalan kaki. Feri ke Helsinki sekitar 2 jam.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Estonia. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Eropa), total sekitar 17–21 jam',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 4800000 },
      highlights: [
        { title: 'Alun-alun Balai Kota', text: 'Balai Kota gotik abad ke-14 dan apotek yang sudah buka sejak abad pertengahan.' },
        { title: 'Toompea', text: 'Bukit kastel dengan Katedral Alexander Nevsky dan titik pandang Kohtuotsa serta Patkuli.' },
        { title: 'Tembok kota', text: 'Menyusuri sebagian tembok dan menara pengawas di sisi barat Kota Tua.' },
        { title: 'Kadriorg', text: 'Istana barok di taman luas, dan museum seni KUMU di dekatnya.' }
      ],
      itinerary: [
        'Tiba, Alun-alun Balai Kota dan gang-gang Kota Tua.',
        'Toompea pagi, tembok kota, sore ke Telliskivi.',
        'Kadriorg dan KUMU, atau museum pelabuhan pesawat laut Lennusadam, lalu pulang.'
      ],
      tips: [
        'Jalan berbatu di Kota Tua licin saat hujan atau es; pakai sepatu bersol tebal.',
        'Restoran di alun-alun utama mahal; makan siang di luar tembok jauh lebih murah.',
        'Bayar trem dan bus dengan kartu nirsentuh langsung di validator.'
      ],
      photo: { path: '0/02/Tallinn_Landmarks_06.jpg', w: 6016, by: 'Scotch Mist', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c9a08a', '#a05a44', '#4a4c58', '#6f8fa8'], sun: [300, 64], water: true }
    },
    {
      id: 'malta',
      name: 'Malta',
      place: 'Malta',
      country: 'Malta',
      region: 'eropa-selatan',
      coords: [35.8989, 14.5146],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Kota benteng berbatu kuning dan laguna biru di tengah Laut Tengah.',
      summary: 'Malta adalah negara kepulauan kecil di antara Sisilia dan Afrika Utara. Valletta, ibu kotanya, adalah kota benteng abad ke-16 yang dibangun Ksatria Santo Yohanes dari batu kapur kuning, dengan pelabuhan besar di kedua sisinya. Di sekitarnya ada kota tua Mdina di atas bukit, Blue Lagoon di Pulau Comino yang airnya biru jernih, dan Pulau Gozo dengan kuil-kuil batu yang lebih tua dari piramida Mesir.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cerah dan laut cukup hangat. Juli–Agustus panas di atas 30°C dan sangat ramai; musim dingin sejuk dan berangin.',
      days: [4, 5],
      gateway: 'Bandara Internasional Malta (MLA)',
      access: 'Bus atau taksi dari bandara ke Valletta sekitar 20–30 menit. Bus menjangkau seluruh pulau. Feri Ċirkewwa–Gozo sekitar 25 menit, dan feri cepat Valletta–Gozo sekitar 45 menit.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Malta. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Timur Tengah atau Eropa), total sekitar 17–21 jam',
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 5800000 },
      highlights: [
        { title: 'Valletta', text: 'Ko-Katedral Santo Yohanes dengan lukisan Caravaggio, dan meriam tengah hari di Taman Upper Barrakka.' },
        { title: 'Mdina', text: 'Kota bertembok di atas bukit yang tenang, dengan katakombe Rabat di sebelahnya.' },
        { title: 'Blue Lagoon, Comino', text: 'Laguna dangkal berair biru toska untuk berenang dan snorkeling.' },
        { title: 'Gozo', text: 'Kuil megalitik Ġgantija, benteng Citadella di Victoria, dan tebing pesisir Dwejra.' }
      ],
      itinerary: [
        'Tiba di Valletta, Taman Upper Barrakka dan jalan-jalan di kota benteng.',
        'Ko-Katedral Santo Yohanes, feri ke Three Cities di seberang pelabuhan.',
        'Mdina dan Rabat, sore ke tebing Dingli.',
        'Kapal ke Blue Lagoon di Comino.',
        'Gozo: Citadella, Ġgantija, dan Dwejra, lalu kembali dan pulang.'
      ],
      tips: [
        'Datang ke Blue Lagoon pagi sekali atau sore; tengah hari di musim panas sangat padat.',
        'Lalu lintas di sebelah kiri, peninggalan masa Inggris; colokan listrik tipe G seperti di Inggris.',
        'Cicipi pastizzi, kue isi ricotta atau kacang polong, camilan murah khas Malta.'
      ],
      photo: { path: '6/6a/Our_Lady_of_Mount_Carmel_and_St_Pauls_Pro-Cathedral.jpg', w: 4252, by: 'Anton Zelenov', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e2c99a', '#c9a46a', '#8a6a42', '#2f8fbf'], sun: [90, 60] }
    },
    {
      id: 'kotor',
      name: 'Kotor & Teluk Kotor',
      place: 'Montenegro',
      country: 'Montenegro',
      region: 'eropa-selatan',
      coords: [42.4247, 18.7712],
      categories: ['budaya', 'pantai', 'gunung'],
      tagline: 'Kota bertembok di ujung teluk yang diapit pegunungan curam.',
      summary: 'Teluk Kotor menjorok jauh ke daratan Montenegro, dikelilingi gunung batu kapur yang turun langsung ke air. Kota Tua Kotor yang bertembok masuk daftar Warisan Dunia UNESCO, dan tembok bentengnya merambat naik ke lereng sampai Benteng San Giovanni. Di sepanjang teluk ada desa Perast dengan pulau gereja kecil di depannya, dan di pesisir Adriatik ada kota tua Budva dengan pantai-pantainya.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan laut bisa direnangi. Juli–Agustus panas dan Kota Tua padat penumpang kapal pesiar; November–Maret sering hujan.',
      days: [3, 4],
      gateway: 'Bandara Tivat (TIV) atau Podgorica (TGD)',
      access: 'Bandara Tivat hanya sekitar 15 menit dengan taksi ke Kotor; dari Podgorica sekitar 1,5–2 jam. Banyak pelancong datang lewat darat dari Dubrovnik, sekitar 2–3 jam dengan bus termasuk perbatasan.',
      visa: 'Perlu visa Montenegro, diajukan di kedutaan sebelum berangkat. Pemegang visa Schengen, Inggris, atau AS yang masih berlaku umumnya bisa masuk tanpa visa terpisah hingga 30 hari, tidak melebihi masa berlaku visanya; pastikan ke kedutaan. Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: 'Transit (mis. di Istanbul atau Timur Tengah), total sekitar 17–22 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Kota Tua Kotor', text: 'Gang batu, gereja Romawi, dan kucing-kucing yang menjadi maskot kota.' },
        { title: 'Benteng San Giovanni', text: 'Sekitar 1.350 anak tangga menanjak di sepanjang tembok ke benteng dengan pemandangan teluk.' },
        { title: 'Perast', text: 'Desa barok di tepi teluk, dengan perahu ke pulau gereja Our Lady of the Rocks.' },
        { title: 'Budva', text: 'Kota tua di pesisir Adriatik dan pantai-pantai di sekitarnya, termasuk pemandangan Sveti Stefan.' }
      ],
      itinerary: [
        'Tiba di Kotor, sore menjelajah Kota Tua.',
        'Naik ke Benteng San Giovanni pagi, siang ke Perast dan perahu ke pulau gereja.',
        'Jalan berkelok ke Taman Nasional Lovćen, atau kapal keliling teluk.',
        'Budva dan pantainya, lalu ke bandara dan pulang.'
      ],
      tips: [
        'Naik ke benteng pagi sekali; jalurnya tanpa naungan dan sangat panas di siang hari musim panas.',
        'Cek jadwal kapal pesiar; Kota Tua jauh lebih lengang di hari tanpa kapal bersandar.',
        'Montenegro memakai euro meski bukan anggota Uni Eropa; bawa sedikit tunai untuk bus dan kios kecil.'
      ],
      photo: { path: 'b/bb/Bay_of_Kotor_3.jpg', w: 5100, by: 'kallerna', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'fjord', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#d6c2a2', '#6f7f6a', '#3f4c3c', '#2f7fa8'], sun: [90, 56] }
    },
    {
      id: 'riviera-albania',
      name: 'Riviera Albania',
      place: 'Albania',
      country: 'Albania',
      region: 'eropa-selatan',
      coords: [39.8750, 20.0050],
      categories: ['pantai', 'budaya'],
      tagline: 'Pantai berair jernih di Laut Ionia dan kota-kota batu Utsmani.',
      summary: 'Pesisir selatan Albania menghadap Pulau Corfu di Laut Ionia, dengan teluk-teluk kecil berair biru jernih di Ksamil dan Sarandë. Tak jauh dari pantai ada reruntuhan kota kuno Butrint, sementara di pedalaman Gjirokastër dan Berat adalah kota Utsmani berumah batu di lereng bukit yang sama-sama masuk daftar Warisan Dunia UNESCO. Biayanya termasuk yang paling murah di pesisir Laut Tengah.',
      bestTime: 'Juni, September',
      bestTimeNote: 'Laut hangat tanpa keramaian puncak. Juli–Agustus panas dan pantai Ksamil sangat penuh; November–April banyak penginapan pantai tutup.',
      days: [5, 7],
      gateway: 'Bandara Internasional Tirana (TIA) atau Corfu (CFU)',
      access: 'Tirana–Sarandë sekitar 5 jam dengan bus atau mobil, Tirana–Berat sekitar 2 jam. Dari Corfu (Yunani) ada feri ke Sarandë sekitar 30–70 menit. Ksamil sekitar 25 menit dengan bus dari Sarandë.',
      visa: 'Umumnya perlu visa Albania, diajukan daring sebelum berangkat. Pemegang visa Schengen, Inggris, atau AS multi-entri yang masih berlaku dan sudah pernah dipakai umumnya bisa masuk tanpa visa terpisah hingga 90 hari; masuk lewat Corfu tetap butuh visa Schengen. Cek aturan terbaru.',
      currency: 'Lek Albania (ALL)',
      flight: 'Transit (mis. di Istanbul atau Timur Tengah), total sekitar 17–22 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'Ksamil', text: 'Pantai berpasir putih dan pulau-pulau kecil yang bisa dicapai dengan berenang atau kayak.' },
        { title: 'Butrint', text: 'Kota kuno Yunani, Romawi, dan Bizantium di tepi laguna, dikelilingi hutan.' },
        { title: 'Gjirokastër', text: 'Kota batu dengan rumah benteng Utsmani dan kastel besar di atas bukit.' },
        { title: 'Berat', text: 'Kota seribu jendela, rumah-rumah putih bertumpuk di lereng di bawah benteng yang masih dihuni.' }
      ],
      itinerary: [
        'Tiba di Tirana, Lapangan Skanderbeg dan museum Bunk’Art.',
        'Ke Berat: Mangalem dan benteng di atas bukit.',
        'Perjalanan ke Gjirokastër, sore di bazar kota tua.',
        'Kastel Gjirokastër pagi, mata air Blue Eye, lalu ke Sarandë.',
        'Ksamil: pantai dan berenang ke pulau-pulau kecil.',
        'Butrint pagi, sore bersantai di pantai.',
        'Kembali ke Tirana atau feri ke Corfu, lalu pulang.'
      ],
      tips: [
        'Bawa uang tunai lek; banyak warung dan bus kecil tidak menerima kartu, dan euro di tempat wisata dihitung dengan kurs yang kurang baik.',
        'Sebagian besar warga beragama Islam dan masjid mudah ditemukan, tetapi makanan halal jarang berlabel; tanyakan atau pilih hidangan ikan.',
        'Bus antarkota (furgon) berangkat bila penuh dan jadwalnya tidak selalu tertulis; tanyakan di penginapan.'
      ],
      photo: { path: 'c/c3/Ksamil_beach.jpg', w: 4080, by: 'DieliAlla', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#f0e2c0', '#6fa87a', '#3f7a4e', '#2fb0c4'], sun: [300, 56], palms: false }
    },
    {
      id: 'transilvania',
      name: 'Transilvania',
      place: 'Transilvania, Rumania',
      country: 'Rumania',
      region: 'eropa-tengah-timur',
      coords: [45.6427, 25.5887],
      categories: ['budaya', 'gunung'],
      tagline: 'Kastel di celah gunung, kota tua Saxon, dan jalan berkelok Karpatia.',
      summary: 'Transilvania adalah dataran tinggi di tengah Rumania yang dikelilingi Pegunungan Karpatia. Brașov menjadi pusat yang nyaman, dengan alun-alun tua dan Gereja Hitam, dekat Kastel Bran yang dikaitkan dengan kisah Drakula dan Kastel Peleș yang megah di Sinaia. Di utara, benteng kota Sighișoara masih dihuni, dan di musim panas jalan Transfăgărășan melintasi puncak Pegunungan Făgăraș.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan hutan hijau atau berwarna. Transfăgărășan biasanya hanya buka Juli–Oktober; Desember ada pasar Natal di Brașov dan salju di gunung.',
      days: [4, 5],
      gateway: 'Bandara Henri Coandă, Bukares (OTP)',
      access: 'Kereta Bukares–Brașov sekitar 2,5–3 jam, melewati Sinaia. Dari Brașov, bus ke Bran sekitar 45 menit dan kereta ke Sighișoara sekitar 2,5–3 jam.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Rumania. Rumania menjadi anggota penuh Schengen sejak Januari 2025, jadi satu visa Schengen juga berlaku di sini. Cek aturan terbaru.',
      currency: 'Leu Rumania (RON)',
      flight: 'Transit (mis. di Timur Tengah atau Istanbul), total sekitar 16–20 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3600000 },
      highlights: [
        { title: 'Brașov', text: 'Alun-alun Piața Sfatului, Gereja Hitam, dan kereta gantung ke Bukit Tâmpa.' },
        { title: 'Kastel Bran', text: 'Kastel abad ke-14 di atas batu karang yang sering disebut Kastel Drakula.' },
        { title: 'Kastel Peleș', text: 'Istana musim panas raja Rumania di Sinaia, dengan interior kayu berukir yang sangat detail.' },
        { title: 'Sighișoara', text: 'Benteng kota abad pertengahan dengan menara jam dan rumah-rumah berwarna.' }
      ],
      itinerary: [
        'Tiba di Bukares, kereta ke Brașov.',
        'Brașov: Piața Sfatului, Gereja Hitam, dan Bukit Tâmpa.',
        'Kastel Bran dan Benteng Râșnov.',
        'Sighișoara seharian, atau Transfăgărășan pada Juli–Oktober.',
        'Kastel Peleș di Sinaia dalam perjalanan kembali ke Bukares, lalu pulang.'
      ],
      tips: [
        'Kastel Peleș tutup hari Senin; atur jadwal agar tidak terlewat.',
        'Datang ke Kastel Bran saat buka; menjelang siang antrean dan rombongan tur memenuhi lorong sempitnya.',
        'Kereta Rumania sering terlambat; beri jeda waktu yang cukup sebelum penerbangan pulang.'
      ],
      photo: { path: '4/40/Bran_Castle_in_The_Summer.jpg', w: 3804, by: 'Ryanjoejohnmccleary', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'alpen', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#5f8a5a', '#3a5f3a', '#6f9a6a'], sun: [80, 56] }
    },
    {
      id: 'lofoten',
      name: 'Kepulauan Lofoten',
      place: 'Nordland, Norwegia',
      country: 'Norwegia',
      region: 'eropa-utara',
      coords: [67.9326, 13.0889],
      categories: ['gunung', 'pantai'],
      tagline: 'Pondok nelayan merah di bawah puncak granit di atas Lingkar Arktik.',
      summary: 'Lofoten adalah gugusan pulau di utara Lingkar Arktik, tempat puncak granit yang tajam naik langsung dari laut. Desa nelayan seperti Reine dan Hamnøy dipenuhi pondok kayu merah rorbu dan rak pengering ikan cod. Di musim panas matahari tidak terbenam selama beberapa minggu, sementara di musim dingin aurora sering muncul di atas teluk dan pantai berpasir putih seperti Haukland.',
      bestTime: 'Juni–Agustus, Februari–Maret',
      bestTimeNote: 'Musim panas untuk mendaki dan matahari tengah malam (akhir Mei–pertengahan Juli). Februari–Maret untuk aurora dan salju dengan siang yang mulai panjang; Desember–Januari sangat gelap.',
      days: [4, 6],
      gateway: 'Bandara Bodø (BOO) atau Evenes (EVE)',
      access: 'Dari Bodø, feri ke Moskenes dekat Reine sekitar 3–3,5 jam, atau penerbangan singkat ke Leknes dan Svolvær. Dari Evenes, menyetir ke Svolvær sekitar 3 jam. Di kepulauan, jalan E10 menghubungkan pulau-pulau; mobil sewaan paling praktis karena bus jarang.',
      visa: 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa Norwegia. Satu visa berlaku di seluruh negara Schengen. Cek aturan terbaru.',
      currency: 'Krone Norwegia (NOK)',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam ke Oslo, lalu penerbangan domestik ke Bodø atau Evenes',
      cost: { hemat: 2600000, sedang: 4800000, nyaman: 10000000 },
      highlights: [
        { title: 'Reine dan Hamnøy', text: 'Desa nelayan dengan pondok merah di tepi air dan tebing granit di belakangnya.' },
        { title: 'Pantai Haukland', text: 'Pantai pasir putih berair toska di antara gunung, juga tempat yang baik untuk aurora.' },
        { title: 'Reinebringen', text: 'Tangga batu curam ke puncak di atas Reine dengan pemandangan teluk dan pulau.' },
        { title: 'Henningsvær dan Nusfjord', text: 'Desa nelayan di pulau kecil, galeri seni, dan rak pengering ikan stockfish.' }
      ],
      itinerary: [
        'Tiba di Bodø, feri ke Moskenes, menginap di rorbu di Reine.',
        'Reine, Hamnøy, dan desa Å di ujung jalan E10.',
        'Mendaki Reinebringen pagi, sore ke Nusfjord.',
        'Pantai Haukland dan Uttakleiv, Museum Viking Lofotr di Borg.',
        'Henningsvær dan Svolvær, malam berburu aurora atau matahari tengah malam.',
        'Kembali ke Bodø atau Evenes dan pulang.'
      ],
      tips: [
        'Pesan rorbu dan mobil sewaan jauh hari; musim panas dan musim aurora cepat penuh.',
        'Cuaca berubah cepat dan angin kencang; bawa jaket tahan air dan lapisan hangat, bahkan di bulan Juli.',
        'Harga makanan tinggi; belanja di supermarket dan pilih penginapan berdapur.'
      ],
      photo: { path: '5/57/Sunny_Morning_in_Hamnoy.jpg', w: 8056, by: 'Eric Kilby', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'fjord', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#e8eef4', '#5f7a6a', '#2f4a42', '#3f7fa8'], sun: [300, 50] }
    },
    {
      id: 'rhodes',
      name: 'Rhodes',
      place: 'Dodekanisa, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [36.4441, 28.2252],
      categories: ['budaya', 'pantai'],
      tagline: 'Kota benteng para ksatria dan akropolis putih di atas teluk Lindos.',
      summary: 'Rhodes adalah pulau terbesar di gugus Dodekanisa, dekat pesisir Turki. Kota tuanya yang dikelilingi tembok dibangun Ordo Ksatria St. John pada abad ke-14 dan ke-15, dan termasuk kota abad pertengahan yang paling utuh di Eropa serta masuk daftar Warisan Dunia UNESCO. Di pesisir timur, desa putih Lindos berada di bawah akropolis kuno yang menghadap laut.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan laut sudah enak untuk berenang. Juli–Agustus terik, angin meltemi bertiup, dan kota tua penuh penumpang kapal pesiar; November–Maret banyak hotel dan kapal tutup.',
      days: [3, 4],
      gateway: 'Bandara Diagoras, Rhodes (RHO)',
      access: 'Bandara sekitar 14 km dari kota Rhodes; bus atau taksi sekitar 25–30 menit. Bus KTEL ke Lindos berangkat dari dekat Nea Agora, sekitar 1–1,5 jam. Feri ke Symi berangkat dari pelabuhan Mandraki dan Kolona.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Athena, ditambah penerbangan domestik sekitar 1 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Kota Tua Rhodes', text: 'Tembok sepanjang 4 km, gerbang-gerbang batu, dan Jalan Ksatria dengan rumah singgah para ksatria tiap bangsa.' },
        { title: 'Istana Grand Master', text: 'Benteng-istana di puncak kota tua dengan lantai mosaik kuno yang dibawa dari Pulau Kos.' },
        { title: 'Akropolis Lindos', text: 'Kuil Athena Lindia dan serambi berpilar di atas tebing, dengan pemandangan Teluk St. Paul di bawahnya.' },
        { title: 'Pulau Symi', text: 'Pelabuhan dengan rumah neoklasik berwarna pastel, sekitar 1–2 jam dengan feri.' }
      ],
      itinerary: [
        'Tiba, sore di kota tua: Jalan Ksatria, Istana Grand Master, dan makan malam di sekitar Hippocrates Square.',
        'Ke Lindos dengan bus pagi, naik ke akropolis, lalu berenang di Teluk St. Paul.',
        'Feri sehari ke Pulau Symi dan Biara Panormitis atau pelabuhan Gialos.',
        'Jalan di atas tembok kota dan Pelabuhan Mandraki, berenang di Kallithea Springs, lalu pulang.'
      ],
      tips: [
        'Naik ke Akropolis Lindos saat baru buka pagi hari; siang hari panas tanpa naungan dan penuh rombongan tur.',
        'Kota tua bebas mobil dan jalannya berbatu bulat; koper beroda kecil akan menyulitkan bila menginap di dalam tembok.',
        'Pada hari kapal pesiar bersandar, jelajahi kota tua pagi sekali atau sore menjelang malam.'
      ],
      photo: { path: '1/11/Lindos%2C_view_from_%C3%81kra_Soum%C3%A1ni.jpg', w: 5568, by: 'Lubieuszy', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e2c99a', '#c9a46a', '#8a6a42', '#2f8fbf'], sun: [90, 60] }
    },
    {
      id: 'corfu',
      name: 'Corfu',
      place: 'Kepulauan Ionia, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [39.6243, 19.9217],
      categories: ['pantai', 'budaya'],
      tagline: 'Kota tua bergaya Venesia, benteng di tepi laut, dan teluk hijau Paleokastritsa.',
      summary: 'Corfu adalah pulau hijau di Laut Ionia, dekat pesisir Albania. Berabad-abad di bawah Venesia, lalu Prancis dan Inggris, membuat kota tuanya berbeda dari kota Yunani lain: lorong sempit, serambi Liston yang mirip Paris, dan dua benteng besar; kota ini masuk daftar Warisan Dunia UNESCO. Pesisir baratnya berupa teluk-teluk kecil di bawah bukit zaitun.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan hijau, laut cukup hangat sejak akhir Mei. Juli–Agustus ramai dan mahal; musim dingin sering hujan dan banyak tempat wisata tutup.',
      days: [3, 4],
      gateway: 'Bandara Ioannis Kapodistrias, Corfu (CFU)',
      access: 'Bandara hanya sekitar 3 km dari kota Corfu; taksi 10–15 menit atau bus kota. Bus biru melayani kota dan sekitarnya, bus hijau KTEL ke desa pesisir seperti Paleokastritsa (sekitar 45 menit). Sewa mobil kecil memudahkan menjelajah pulau.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Athena, ditambah penerbangan domestik sekitar 1 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Kota Tua dan Liston', text: 'Lorong berlantai batu, Gereja St. Spyridon, dan kafe di bawah serambi Liston menghadap lapangan Spianada.' },
        { title: 'Benteng Tua', text: 'Benteng Venesia di semenanjung yang dipisah parit laut, dengan pemandangan kota dari menara jamnya.' },
        { title: 'Paleokastritsa', text: 'Teluk-teluk berair hijau toska, biara di atas tanjung, dan perahu ke gua laut.' },
        { title: 'Kanoni dan Pontikonisi', text: 'Biara Vlacherna di pulau kecil yang dihubungkan jalan setapak, dengan Pulau Tikus di belakangnya.' }
      ],
      itinerary: [
        'Tiba, kota tua: Liston, Spianada, dan Gereja St. Spyridon.',
        'Benteng Tua pagi, sore ke Kanoni untuk melihat Biara Vlacherna dan Pontikonisi.',
        'Paleokastritsa: biara di tanjung, perahu ke gua laut, dan berenang.',
        'Istana Achilleion milik Permaisuri Elisabeth dari Austria, lalu pulang.'
      ],
      tips: [
        'Jalan pedalaman Corfu sempit dan berkelok; pilih mobil sewaan berukuran kecil.',
        'Coba masakan khas berpengaruh Venesia seperti sofrito (daging sapi dengan saus bawang putih) dan manisan kumquat.',
        'Pantai di pesisir barat menghadap matahari terbenam; Paleokastritsa paling sepi pagi hari sebelum bus tur datang.'
      ],
      photo: { path: 'c/cd/PalaiokastritsaCorfuJuly152022.jpg', w: 3998, by: 'Hagai Agmon-Snir', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#f0e2c0', '#6fa87a', '#3f7a4e', '#2fb0c4'], sun: [300, 56], palms: false }
    },
    {
      id: 'nafplio-peloponnesos',
      name: 'Nafplio & Peloponnesos',
      place: 'Peloponnesos, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [37.5673, 22.8015],
      categories: ['budaya', 'pantai'],
      tagline: 'Kota pelabuhan berbenteng, reruntuhan Mykenai, dan teater kuno Epidaurus.',
      summary: 'Nafplio adalah ibu kota pertama Yunani modern, kota pelabuhan kecil dengan rumah bergaya Venesia di bawah Benteng Palamidi. Kota ini menjadi pangkalan yang nyaman untuk situs kuno Peloponnesos: Mykenai dengan Gerbang Singa dan Epidaurus dengan teater berakustik sempurna, keduanya Warisan Dunia UNESCO. Lebih ke selatan, Monemvasia adalah kota benteng di atas batu karang di tepi laut.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Sejuk untuk menjelajah situs kuno yang terbuka tanpa naungan. Juli–Agustus panas di atas 35°C; musim dingin sepi tetapi sebagian besar situs tetap buka.',
      days: [4, 5],
      gateway: 'Bandara Internasional Athena, Athena (ATH)',
      access: 'Bus KTEL dari terminal Kifissos, Athena, ke Nafplio sekitar 2–2,5 jam; dengan mobil dari bandara sekitar 2 jam lewat Terusan Korintus. Mykenai sekitar 30 menit dan Epidaurus sekitar 40 menit dari Nafplio. Ke Monemvasia sekitar 3 jam berkendara.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Athena, ditambah bus atau mobil sekitar 2 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Benteng Palamidi', text: 'Benteng Venesia abad ke-18 di atas bukit, dicapai lewat ratusan anak tangga batu dari kota tua.' },
        { title: 'Mykenai', text: 'Benteng zaman perunggu dengan Gerbang Singa dan makam kubah Harta Atreus.' },
        { title: 'Teater Epidaurus', text: 'Teater batu abad ke-4 SM untuk sekitar 13.000 penonton; bisikan di panggung terdengar sampai baris teratas.' },
        { title: 'Monemvasia', text: 'Kota bawah bertembok di kaki batu karang raksasa, tanpa mobil, dengan reruntuhan kota atas di puncaknya.' }
      ],
      itinerary: [
        'Dari Athena lewat Terusan Korintus ke Nafplio, sore di kota tua dan senja melihat Benteng Bourtzi dari dermaga.',
        'Naik ke Benteng Palamidi pagi, sore berenang di Pantai Arvanitia.',
        'Mykenai pagi, Epidaurus sore.',
        'Berkendara ke Monemvasia, menginap di kota bawah yang bertembok.',
        'Naik ke kota atas Monemvasia pagi, lalu kembali ke Athena dan pulang.'
      ],
      tips: [
        'Mobil sewaan paling praktis; bus ke Mykenai dan Epidaurus jarang, terutama di luar musim panas.',
        'Juli–Agustus ada Festival Athena dan Epidaurus dengan pementasan drama kuno di teater pada akhir pekan; pesan tiket lebih awal.',
        'Naik ke Palamidi pagi hari dan bawa air; tangganya terbuka tanpa naungan.'
      ],
      photo: { path: 'b/b6/%CE%9C%CF%80%CE%BF%CF%8D%CF%81%CF%84%CE%B6%CE%B9_8266.jpg', w: 4632, by: 'C messier', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#d6c2a2', '#c9744a', '#8a4a2e', '#2f8fbf'], sun: [300, 60] }
    },
    {
      id: 'zakynthos',
      name: 'Zakynthos',
      place: 'Kepulauan Ionia, Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      coords: [37.7870, 20.8999],
      categories: ['pantai', 'laut'],
      tagline: 'Teluk kapal karam di bawah tebing putih dan gua laut berair biru.',
      summary: 'Zakynthos adalah pulau di Laut Ionia yang terkenal dengan Teluk Navagio, pantai pasir putih berisi bangkai kapal karam di bawah tebing kapur setinggi ratusan meter. Pesisir utaranya punya Gua Biru yang dijelajahi dengan perahu, sedangkan Teluk Laganas di selatan menjadi tempat bertelur penyu tempayan dan dilindungi sebagai taman laut nasional.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Laut hangat dan cukup tenang untuk perahu. Juli–Agustus paling ramai, dan Laganas menjadi pusat pesta; November–April banyak hotel dan kapal tutup.',
      days: [3, 4],
      gateway: 'Bandara Dionysios Solomos, Zakynthos (ZTH)',
      access: 'Bandara sekitar 5 km dari kota Zakynthos; taksi sekitar 15 menit. Bus umum terbatas, jadi sewa mobil kecil atau skuter paling praktis. Perahu ke Gua Biru dan Navagio berangkat dari Agios Nikolaos di utara dan Porto Vromi di barat. Feri dari Kyllini di daratan sekitar 1 jam.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Athena, ditambah penerbangan domestik sekitar 1 jam',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Teluk Navagio', text: 'Bangkai kapal penyelundup di pantai yang hanya bisa dicapai dari laut, dilihat dari perahu atau titik pandang di atas tebing.' },
        { title: 'Gua Biru', text: 'Gua dan lengkungan batu di Tanjung Skinari, airnya biru terang saat cahaya pagi masuk.' },
        { title: 'Teluk Laganas dan Marathonisi', text: 'Perahu melihat penyu tempayan dan pulau kecil berbentuk penyu dengan pantai berpasir.' },
        { title: 'Kota Zakynthos', text: 'Alun-alun Solomos, gereja Agios Dionysios, dan Bukit Bochali dengan benteng Venesia di atas kota.' }
      ],
      itinerary: [
        'Tiba, kota Zakynthos, senja di Bukit Bochali.',
        'Perahu dari Agios Nikolaos ke Gua Biru dan Teluk Navagio dari laut.',
        'Perahu di Teluk Laganas untuk melihat penyu dan berenang di Marathonisi.',
        'Titik pandang Navagio di atas tebing dan desa pegunungan Kampi saat senja, lalu pulang.'
      ],
      tips: [
        'Sejak longsor tebing beberapa tahun terakhir, perahu umumnya tidak boleh merapat ke pantai Navagio dan titik pandangnya kadang ditutup; cek status terbaru di tempat.',
        'Pantai bertelur penyu di Teluk Laganas punya jam kunjungan dan zona terbatas; jangan masuk pantai malam hari dan pilih operator perahu yang menjaga jarak dari penyu.',
        'Gua Biru paling indah pagi hari saat laut tenang; tur bisa batal bila angin kencang, jadi jadwalkan di awal kunjungan.'
      ],
      photo: { path: 'b/b5/Navagio_%22Shipwreck%22_Beach_aerial_%2844653856390%29.jpg', w: 5253, by: 'dronepicr', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'lagun', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8e0d0', '#3fb8c4', '#f2ece0', '#1f9fc0'], sun: [300, 60], peak: true, palms: false, dhow: false }
    },
    {
      id: 'zurich',
      name: 'Zürich',
      place: 'Kanton Zürich, Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [47.3769, 8.5417],
      categories: ['kota', 'danau', 'budaya'],
      tagline: 'Kota tua di tepi Sungai Limmat dan danau jernih dengan Alpen di kejauhan.',
      summary: 'Zürich adalah kota terbesar Swiss dan pusat keuangannya, tetapi kota tuanya tetap kecil dan mudah dijelajahi dengan jalan kaki. Menara kembar Grossmünster dan Fraumünster mengapit Sungai Limmat yang mengalir dari Danau Zürich, dan di musim panas warga berenang di sungai dan danau di tengah kota. Air Terjun Rhine, yang terbesar di Eropa Tengah, sekitar satu jam dengan kereta.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat untuk kapal danau dan berenang. Desember ada pasar Natal; Januari–Februari dingin dan sering berkabut.',
      days: [2, 3],
      gateway: 'Bandara Zürich, Zürich (ZRH)',
      access: 'Kereta dari bandara ke Zürich HB sekitar 10–15 menit. Kota tua dijelajahi dengan jalan kaki; trem menjangkau seluruh kota. Kapal danau berangkat dari Bürkliplatz.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Franc Swiss (CHF)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4700000, nyaman: 10000000 },
      highlights: [
        { title: 'Altstadt dan Grossmünster', text: 'Lorong kota tua di dua tepi Limmat, menara kembar Grossmünster, dan taman Lindenhof di atas bukit kecil.' },
        { title: 'Fraumünster', text: 'Gereja dengan lima jendela kaca patri karya Marc Chagall.' },
        { title: 'Danau Zürich dan Uetliberg', text: 'Kapal danau dari Bürkliplatz, dan bukit Uetliberg sekitar 20 menit dengan kereta untuk pemandangan kota dan Alpen.' },
        { title: 'Air Terjun Rhine', text: 'Air terjun selebar 150 m di Neuhausen, bisa didekati dengan perahu sampai batu karang di tengahnya.' }
      ],
      itinerary: [
        'Tiba, Altstadt: Lindenhof, Grossmünster, Fraumünster, dan Bahnhofstrasse.',
        'Museum Nasional Swiss, kapal di Danau Zürich, sore naik ke Uetliberg.',
        'Perjalanan setengah hari ke Air Terjun Rhine, lalu pulang.'
      ],
      tips: [
        'ZürichCard mencakup transportasi umum di kota, termasuk kereta dari bandara, serta potongan atau masuk gratis di banyak museum.',
        'Di musim panas coba berenang di badi, pemandian sungai dan danau seperti Frauenbadi atau Oberer Letten.',
        'Sebagian besar toko tutup hari Minggu, kecuali di stasiun utama dan bandara.'
      ],
      photo: { path: 'a/a0/%22Turicum%22_ZSG-Schiff_auf_der_Limmat_vor_dem_Grossm%C3%BCnster_%282013%29.jpg', w: 4352, by: 'JoachimKohler-HB', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c9b8a0', '#8a7a6a', '#4a4c58', '#4f8fb0'], sun: [300, 60], water: true }
    },
    {
      id: 'st-moritz-engadin',
      name: 'St. Moritz & Engadin',
      place: 'Graubünden, Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [46.4908, 9.8355],
      categories: ['gunung', 'danau'],
      tagline: 'Lembah tinggi berdanau dan kereta merah Bernina Express melintasi gletser.',
      summary: 'Engadin adalah lembah tinggi di tenggara Swiss, sekitar 1.800 m di atas laut, dengan rangkaian danau biru di antara pegunungan. St. Moritz dianggap tempat lahirnya wisata musim dingin di Alpen dan dua kali tuan rumah Olimpiade Musim Dingin. Jalur kereta Albula dan Bernina yang melintasi lembah ini, termasuk rute Bernina Express ke Tirano di Italia, masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'Juni–September, Desember–Maret',
      bestTimeNote: 'Musim panas untuk mendaki dan danau; musim dingin untuk ski dan acara di atas danau beku. April–Mei dan November banyak hotel dan kereta gunung tutup.',
      days: [3, 4],
      gateway: 'Bandara Zürich, Zürich (ZRH)',
      access: 'Kereta dari Zürich ke Chur sekitar 1 jam 15 menit, lalu kereta Rhaetian lewat jalur Albula ke St. Moritz sekitar 2 jam. Di lembah, kereta dan bus lokal menghubungkan St. Moritz, Pontresina, Celerina, dan Sils.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Franc Swiss (CHF)',
      flight: TRANSIT + ' ke Zürich, ditambah kereta sekitar 3,5 jam',
      cost: { hemat: 2800000, sedang: 5500000, nyaman: 12000000 },
      highlights: [
        { title: 'Bernina Express', text: 'Kereta panorama dari St. Moritz melewati Celah Bernina 2.253 m, gletser, dan viaduk spiral Brusio ke Tirano, sekitar 2,5 jam.' },
        { title: 'Viaduk Landwasser', text: 'Jembatan lengkung batu setinggi 65 m yang langsung masuk terowongan tebing, dilewati kereta jalur Albula.' },
        { title: 'Muottas Muragl', text: 'Kereta kabel ke titik pandang di atas rangkaian danau Engadin Atas.' },
        { title: 'Gletser Morteratsch', text: 'Jalur setapak datar dari stasiun Morteratsch ke ujung gletser, dengan papan penanda mundurnya es.' }
      ],
      itinerary: [
        'Kereta dari Zürich lewat Chur dan jalur Albula melintasi Viaduk Landwasser, sore di tepi Danau St. Moritz.',
        'Bernina Express ke Tirano, makan siang Italia, lalu kembali dengan kereta regional.',
        'Muottas Muragl pagi, sore jalan di tepi Danau Silvaplana dan Sils.',
        'Jalur Gletser Morteratsch pagi, lalu kembali ke Zürich.'
      ],
      tips: [
        'Kursi Bernina Express perlu reservasi berbayar; kereta regional di jalur yang sama tidak perlu reservasi dan jendelanya bisa dibuka untuk foto.',
        'Menginap di Pontresina, Celerina, atau Samedan biasanya lebih murah daripada di St. Moritz.',
        'Pada musim panas banyak hotel di Engadin Atas menyertakan tiket kereta gunung dan bus lokal untuk tamu yang menginap beberapa malam; tanyakan saat memesan.'
      ],
      photo: { path: '7/7c/RhB_ABe_4-4_III_mit_Bernina-Express_am_Lago_Bianco.jpg', w: 4202, by: 'David Gubler', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#f2f5f8', '#6f8a6a', '#3f5a42', '#3fa8c4'], sun: [80, 56], chalet: false }
    },
    {
      id: 'lugano-ticino',
      name: 'Lugano & Ticino',
      place: 'Ticino, Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      coords: [46.0037, 8.9511],
      categories: ['danau', 'kota', 'gunung'],
      tagline: 'Swiss berbahasa Italia: danau berpohon palem, desa batu, dan sungai hijau zamrud.',
      summary: 'Ticino adalah kanton berbahasa Italia di selatan Pegunungan Alpen, dengan iklim yang lebih hangat dan suasana yang lebih santai daripada Swiss utara. Lugano berada di tepi danau di antara dua gunung, Monte Brè dan San Salvatore, dekat desa-desa tepi air seperti Morcote dan Gandria. Di utara ada tiga kastel Bellinzona yang masuk daftar Warisan Dunia UNESCO dan Lembah Verzasca dengan air sungai berwarna hijau jernih.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Hangat dan kapal danau beroperasi penuh; Juli–Agustus cocok untuk berenang di sungai dan danau. November–Maret lebih sepi dan sebagian kereta gunung tutup.',
      days: [3, 4],
      gateway: 'Bandara Zürich, Zürich (ZRH) atau Bandara Malpensa, Milan (MXP)',
      access: 'Kereta dari Zürich ke Lugano sekitar 2 jam lewat Terowongan Dasar Gotthard. Dari Malpensa, kereta regional TILO ke Lugano sekitar 1,5 jam. Bellinzona sekitar 30 menit dan Locarno sekitar 1 jam dari Lugano dengan kereta; Verzasca dicapai dengan bus pos dari Locarno.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Franc Swiss (CHF)',
      flight: TRANSIT + ' ke Zürich atau Milan, ditambah kereta',
      cost: { hemat: 2300000, sedang: 4300000, nyaman: 9000000 },
      highlights: [
        { title: 'Monte Brè dan San Salvatore', text: 'Dua bukit dengan kereta kabel di kedua sisi Lugano, masing-masing dengan pemandangan danau dan Alpen.' },
        { title: 'Morcote dan Gandria', text: 'Desa batu di tepi danau yang dicapai dengan kapal; dari Gandria ada jalan setapak di antara pohon zaitun.' },
        { title: 'Kastel Bellinzona', text: 'Tiga kastel abad pertengahan dan tembok penghubung yang dulu menjaga jalur ke celah Alpen.' },
        { title: 'Lembah Verzasca', text: 'Jembatan batu Ponte dei Salti di Lavertezzo di atas sungai berair hijau zamrud.' }
      ],
      itinerary: [
        'Tiba, Lugano: Via Nassa, Piazza della Riforma, Parco Ciani, sore naik Monte Brè.',
        'Kapal ke Morcote dan Gandria, jalan setapak zaitun kembali ke Lugano.',
        'Kastel Bellinzona pagi, sore di tepi danau Locarno.',
        'Lembah Verzasca dan Ponte dei Salti, lalu pulang.'
      ],
      tips: [
        'Tamu hotel di Ticino biasanya mendapat Ticino Ticket gratis untuk transportasi umum di kanton ini, plus potongan kapal dan kereta gunung.',
        'Makan di grotto, warung batu tradisional di lereng dan hutan, untuk masakan lokal dengan harga lebih ramah.',
        'Arus Sungai Verzasca dingin dan kuat; berenanglah hanya di kolam tenang dan jangan dekat bendungan saat pintu air dibuka.'
      ],
      photo: { path: '3/34/Lago_di_Lugano_at_Sunset_%28cropped_2%29.jpg', w: 5826, by: 'SamuelFerrara', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#a89a7a', '#6f7a5a', '#4a5236', '#3fa8c4'], sun: [80, 56] }
    },
    {
      id: 'azores',
      name: 'Kepulauan Azores',
      place: 'Kepulauan Azores, Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [37.7412, -25.6756],
      categories: ['gunung', 'danau', 'laut'],
      tagline: 'Danau kawah kembar, mata air panas, dan paus di tengah Samudra Atlantik.',
      summary: 'Azores adalah sembilan pulau vulkanik Portugal di tengah Samudra Atlantik, sekitar 1.500 km di barat Lisbon. São Miguel, pulau terbesar, punya danau kawah biru dan hijau di Sete Cidades, kolam air panas dan uap bumi di Furnas, serta salah satu dari sedikit kebun teh di Eropa. Perairan sekitarnya didatangi lebih dari 20 jenis paus dan lumba-lumba.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Paling hangat dan kering, musim melihat paus (April–Oktober). Cuaca bisa berganti cepat sepanjang tahun; musim dingin lebih basah dan berangin.',
      days: [4, 6],
      gateway: 'Bandara João Paulo II, Ponta Delgada (PDL)',
      access: 'Bandara hanya sekitar 10 menit dari pusat Ponta Delgada. Sewa mobil paling praktis: Sete Cidades sekitar 40 menit, Furnas sekitar 1 jam. Penerbangan antarpulau SATA menghubungkan Pico, Faial, dan Terceira.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Lisbon, ditambah penerbangan sekitar 2,5 jam ke Ponta Delgada',
      cost: { hemat: 1100000, sedang: 2300000, nyaman: 5200000 },
      highlights: [
        { title: 'Sete Cidades', text: 'Dua danau biru dan hijau di dasar kaldera, dilihat dari Miradouro da Vista do Rei dan Boca do Inferno.' },
        { title: 'Furnas', text: 'Kolam air panas berwarna besi di taman Terra Nostra dan cozido, rebusan daging yang dimasak di dalam tanah panas.' },
        { title: 'Lagoa do Fogo', text: 'Danau kawah di puncak pulau tanpa bangunan apa pun di sekitarnya.' },
        { title: 'Melihat paus', text: 'Kapal dari Ponta Delgada untuk paus sperma, lumba-lumba, dan pada musim semi paus biru.' }
      ],
      itinerary: [
        'Tiba di Ponta Delgada, kota tua bertrotoar batu hitam-putih dan Portas da Cidade.',
        'Sete Cidades: Vista do Rei, jalan di tepi danau, dan Boca do Inferno.',
        'Kapal melihat paus pagi, sore kebun teh Gorreana di pesisir utara.',
        'Furnas: fumarol di tepi danau, makan siang cozido, berendam di Terra Nostra.',
        'Lagoa do Fogo dan kolam air panas di hutan Caldeira Velha.',
        'Kolam air panas laut Ponta da Ferraria saat surut, lalu pulang.'
      ],
      tips: [
        'Cek kamera langsung SpotAzores sebelum ke Sete Cidades atau Lagoa do Fogo; danau kawah sering tertutup kabut.',
        'Cozido das Furnas berisi daging sapi, ayam, dan babi; pesan lebih dulu di restoran dan tanyakan pilihan lain bila menghindari babi.',
        'Cek status jalur di situs resmi Trails Azores; sebagian jalur dan kolam air panas populer kini memungut biaya kecil.'
      ],
      photo: { path: '9/9d/Fogo_lake_-_S.Miguel_island_-_Azores_%2839000072215%29_%28cropped%29.jpg', w: 2048, by: 'Luis Ascenso', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'danau', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#7f9a6a', '#4f7a4a', '#2f4a32', '#2f7fb8'], sun: [300, 60] }
    },
    {
      id: 'evora-alentejo',
      name: 'Évora & Alentejo',
      place: 'Alentejo, Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [38.5714, -7.9135],
      categories: ['budaya', 'kota'],
      tagline: 'Kuil Romawi, kapel bertulang, dan desa putih di atas padang gandum.',
      summary: 'Évora adalah kota bertembok di tengah dataran Alentejo, sekitar 1,5 jam dari Lisbon, dengan kuil Romawi abad pertama, katedral bergaya benteng, dan rumah-rumah putih berbingkai kuning; pusat kotanya masuk daftar Warisan Dunia UNESCO. Di sekitarnya terbentang kebun zaitun, pohon gabus, dan kebun anggur, dengan lingkaran batu megalitik dan desa bukit Monsaraz di atas Danau Alqueva.',
      bestTime: 'Maret–Mei, September–Oktober',
      bestTimeNote: 'Sejuk dan padang masih hijau di musim semi. Juli–Agustus suhu siang sering di atas 35°C; musim dingin sejuk dan sepi.',
      days: [2, 3],
      gateway: 'Bandara Humberto Delgado, Lisbon (LIS)',
      access: 'Kereta dari Lisbon ke Évora sekitar 1,5 jam, atau bus sekitar 1 jam 45 menit. Kota tua cukup dijelajahi dengan jalan kaki. Sewa mobil untuk megalit, Monsaraz (sekitar 50 menit), dan kebun anggur.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Lisbon, ditambah kereta sekitar 1,5 jam',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Kuil Romawi Évora', text: 'Pilar-pilar granit berkepala marmer dari abad pertama di puncak kota tua.' },
        { title: 'Kapel Tulang', text: 'Kapel di Gereja São Francisco yang dindingnya dilapisi ribuan tulang dan tengkorak biarawan.' },
        { title: 'Cromeleque dos Almendres', text: 'Lingkaran sekitar 95 batu tegak di antara pohon gabus, salah satu yang terbesar di Eropa.' },
        { title: 'Monsaraz', text: 'Desa putih bertembok di atas bukit, menghadap Danau Alqueva dan perbatasan Spanyol.' }
      ],
      itinerary: [
        'Kereta dari Lisbon, Praça do Giraldo, Kuil Romawi, katedral dan atapnya.',
        'Kapel Tulang dan akuaduk Água de Prata pagi, sore ke Cromeleque dos Almendres.',
        'Desa Monsaraz dan Danau Alqueva, singgah di kebun anggur, lalu kembali ke Lisbon.'
      ],
      tips: [
        'Di musim panas jelajahi kota pagi dan sore; banyak toko kecil tutup sejenak di siang hari.',
        'Kawasan Alqueva adalah cagar langit gelap; ikut tur pengamatan bintang bila menginap di sekitar Monsaraz.',
        'Coba açorda, sup roti dengan ketumbar dan telur; banyak hidangan Alentejo lain memakai babi hitam, jadi tanyakan dulu.'
      ],
      photo: { path: '1/14/Templo_Romano_de_%C3%89vora_from_the_northwest_80.jpg', w: 5835, by: 'Kent Wang', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e0cfa0', '#b8a06a', '#7a7a4a', '#d9b48a'], sun: [300, 64] }
    },
    {
      id: 'coimbra-aveiro',
      name: 'Coimbra & Aveiro',
      place: 'Portugal Tengah, Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      coords: [40.2033, -8.4103],
      categories: ['kota', 'budaya'],
      tagline: 'Universitas tertua Portugal di atas bukit dan kanal berperahu warna-warni.',
      summary: 'Coimbra adalah kota universitas di tepi Sungai Mondego dan bekas ibu kota Portugal. Universitasnya, yang menetap di Coimbra sejak 1537 dan menempati bekas istana kerajaan di puncak bukit, punya perpustakaan Barok Biblioteca Joanina dan masuk daftar Warisan Dunia UNESCO. Satu jam ke barat laut, Aveiro adalah kota kanal dengan perahu moliceiro yang dicat cerah dan rumah bergaris di pantai Costa Nova.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cerah dan sejuk. Awal Mei ada Queima das Fitas, pesta kelulusan mahasiswa Coimbra; Agustus kampus sepi, dan musim dingin sering hujan.',
      days: [2, 3],
      gateway: 'Bandara Francisco Sá Carneiro, Porto (OPO) atau Bandara Humberto Delgado, Lisbon (LIS)',
      access: 'Kereta dari Porto ke Coimbra-B sekitar 1–1,5 jam, dari Lisbon sekitar 1 jam 45 menit, lalu kereta lokal 5 menit ke Coimbra-A di pusat kota. Coimbra–Aveiro sekitar 40–60 menit dengan kereta; Costa Nova sekitar 25 menit dengan bus dari Aveiro.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Porto atau Lisbon, ditambah kereta',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Universitas Coimbra', text: 'Halaman Paço das Escolas, Aula Magna, dan menara jam di puncak bukit kota tua.' },
        { title: 'Biblioteca Joanina', text: 'Perpustakaan abad ke-18 berlapis kayu bersepuh emas, dikunjungi dalam slot waktu singkat.' },
        { title: 'Fado Coimbra', text: 'Fado khas yang dinyanyikan pria berjubah hitam mahasiswa, diiringi gitar Portugis.' },
        { title: 'Kanal Aveiro dan Costa Nova', text: 'Naik perahu moliceiro di kanal, lalu melihat rumah-rumah bergaris merah, hijau, dan biru di tepi laguna.' }
      ],
      itinerary: [
        'Tiba di Coimbra, kota tua Alta, Universitas, dan Biblioteca Joanina.',
        'Sé Velha, Biara Santa Cruz, taman Jardim Botânico, malam pertunjukan fado Coimbra.',
        'Kereta ke Aveiro, perahu moliceiro, rumah bergaris Costa Nova, lalu pulang lewat Porto.'
      ],
      tips: [
        'Tiket Biblioteca Joanina berlaku untuk jam tertentu; beli daring atau pagi-pagi di loket universitas.',
        'Fado ao Centro di kota tua mengadakan pertunjukan fado Coimbra singkat hampir setiap sore.',
        'Coba ovos moles, manisan kuning telur dalam kulit wafer berbentuk kerang khas Aveiro.'
      ],
      photo: { path: 'c/cd/Coimbra_e_o_rio_Mondego_%286167200429%29_%28cropped%29.jpg', w: 2896, by: 'Leandro Neumann Ciuffo', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'lisbon', palette: ['#9fd0ec', '#e6f4f8', '#fff4d8', '#e8dcc0', '#d9b48a', '#a6473a', '#4f7fa0'], sun: [300, 60], bridge: false }
    },
    {
      id: 'hamburg',
      name: 'Hamburg',
      place: 'Hamburg, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [53.5511, 9.9937],
      categories: ['kota', 'budaya'],
      tagline: 'Gudang bata merah di tepi kanal, pelabuhan besar, dan gedung konser di atas air.',
      summary: 'Hamburg adalah kota pelabuhan terbesar Jerman di tepi Sungai Elbe, dengan lebih banyak jembatan daripada Amsterdam dan Venesia. Speicherstadt, kompleks gudang bata merah di atas kanal, dan kawasan kantor Kontorhaus di sebelahnya masuk daftar Warisan Dunia UNESCO. Di ujungnya berdiri Elbphilharmonie, gedung konser berdinding kaca bergelombang di atas gudang tua.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan cuaca paling kering untuk tepi air. Desember ada pasar Natal; musim dingin kelabu, berangin, dan cepat gelap.',
      days: [2, 3],
      gateway: 'Bandara Hamburg, Hamburg (HAM)',
      access: 'S-Bahn S1 dari bandara ke Hauptbahnhof sekitar 25 menit. Di kota, U-Bahn, S-Bahn, bus, dan feri pelabuhan memakai tiket yang sama. Dari Berlin sekitar 2 jam dengan kereta.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Speicherstadt', text: 'Gudang bata bergaya neogotik di atas kanal pasang surut, paling cantik saat lampu menyala malam hari.' },
        { title: 'Elbphilharmonie', text: 'Plaza terbuka di ketinggian 37 m dengan pemandangan pelabuhan, dan konser di aula utamanya.' },
        { title: 'Miniatur Wunderland', text: 'Model kereta terbesar di dunia, lengkap dengan bandara mini yang pesawatnya lepas landas.' },
        { title: 'Pelabuhan dan Fischmarkt', text: 'Feri umum menyusuri pelabuhan, dan pasar ikan Minggu subuh di tepi Elbe.' }
      ],
      itinerary: [
        'Tiba, Rathaus, Danau Binnenalster, dan Jungfernstieg.',
        'Speicherstadt dan Miniatur Wunderland, senja di Plaza Elbphilharmonie.',
        'Fischmarkt (Minggu pagi) atau feri 62 ke Övelgönne, lalu pulang.'
      ],
      tips: [
        'Feri HADAG termasuk transportasi umum; tiket harian HVV sudah mencakupnya, jadi tidak perlu tur pelabuhan berbayar.',
        'Pesan tiket Miniatur Wunderland daring dengan slot waktu, terutama untuk akhir pekan dan liburan sekolah.',
        'Tiket Plaza Elbphilharmonie gratis di loket, atau bisa dipesan daring dengan biaya kecil.'
      ],
      photo: { path: '1/14/HamburgSpeicherstadt.jpg', w: 5472, by: 'NielsFahrenkrog', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kanal', palette: ['#a8c0d8', '#e4ebf2', '#fff3dc', '#b8644a', '#8a3f2e', '#4a3a3a', '#5d7f96'], sun: [300, 60] }
    },
    {
      id: 'dresden',
      name: 'Dresden & Swiss Saxon',
      place: 'Sachsen, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [51.0504, 13.7373],
      categories: ['kota', 'budaya', 'gunung'],
      tagline: 'Kota Barok di tepi Elbe dan tiang-tiang batu pasir di hulu sungai.',
      summary: 'Dresden adalah ibu kota Sachsen yang dijuluki Firenze di tepi Elbe karena istana dan gereja Baroknya. Kota tuanya hancur dibom pada 1945, dan Frauenkirche baru selesai dibangun ulang pada 2005 dengan memakai sebagian batu aslinya. Sekitar 40 menit ke hulu, Taman Nasional Swiss Saxon dipenuhi tiang batu pasir dan tebing, dengan Jembatan Bastei di atas sungai.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Hangat dan kapal uap Elbe beroperasi penuh. Desember ada Striezelmarkt, salah satu pasar Natal tertua di Jerman; musim dingin dingin dan jalur batu bisa licin.',
      days: [3, 4],
      gateway: 'Bandara Dresden, Dresden (DRS) atau Bandara Berlin Brandenburg, Berlin (BER)',
      access: 'S-Bahn dari Bandara Dresden ke pusat kota sekitar 20 menit. Dari Berlin, kereta ke Dresden sekitar 2 jam. Ke Swiss Saxon, S-Bahn S1 ke Kurort Rathen sekitar 40 menit, lalu feri kecil menyeberangi Elbe.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Berlin, ditambah kereta sekitar 2 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Frauenkirche', text: 'Gereja berkubah batu yang dibangun ulang dari reruntuhan; menara kubahnya bisa dinaiki.' },
        { title: 'Zwinger dan Residenzschloss', text: 'Paviliun Barok berisi galeri lukisan Raffael, dan istana dengan perbendaharaan Grünes Gewölbe.' },
        { title: 'Jembatan Bastei', text: 'Jembatan batu di antara tiang-tiang batu pasir formasi Bastei, yang menjulang 194 m di atas Sungai Elbe.' },
        { title: 'Benteng Königstein', text: 'Benteng di atas gunung meja dengan pemandangan lembah Elbe dan pegunungan sekitarnya.' }
      ],
      itinerary: [
        'Tiba, Altstadt: Frauenkirche, Neumarkt, dan Brühlsche Terrasse di tepi Elbe.',
        'Zwinger, Semperoper, Residenzschloss dan Grünes Gewölbe, malam di kawasan Neustadt.',
        'S-Bahn ke Kurort Rathen, naik ke Jembatan Bastei, jalur setapak di antara batu.',
        'Benteng Königstein atau kapal uap Elbe kembali ke Dresden, lalu pulang.'
      ],
      tips: [
        'Tiket harian jaringan VVO mencakup S-Bahn ke Swiss Saxon dan feri Elbe di Rathen.',
        'Tiket Grünes Gewölbe Historis berlaku untuk jam tertentu dan cepat habis; pesan daring jauh hari.',
        'Jalur Bastei padat pada akhir pekan musim panas; datang dengan kereta pagi.'
      ],
      photo: { path: 'a/a3/Elberadweg-pano-DSC06346_Dresden_Altstadt_bei_Nacht.jpg', w: 7087, by: 'Kolossos', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c8b8a0', '#8a7a62', '#4a4a44', '#6f8fa8'], sun: [300, 64], water: true }
    },
    {
      id: 'rothenburg',
      name: 'Rothenburg & Jalan Romantis',
      place: 'Bayern, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      coords: [49.3772, 10.1790],
      categories: ['budaya'],
      tagline: 'Kota abad pertengahan bertembok utuh di jalur kota-kota kecil Bayern.',
      summary: 'Rothenburg ob der Tauber adalah kota kecil yang tembok, menara, dan rumah kayunya bertahan hampir utuh sejak abad pertengahan. Kota ini menjadi persinggahan paling terkenal di Jalan Romantis, rute wisata sepanjang sekitar 350 km dari Würzburg dengan istana Residenz-nya sampai Füssen di kaki Alpen, melewati Dinkelsbühl dan Nördlingen yang dibangun di dalam kawah meteor.',
      bestTime: 'Mei–Oktober, Desember',
      bestTimeNote: 'Hangat dan semua museum buka; Desember ada pasar Natal Reiterlesmarkt. Siang hari musim panas kota penuh rombongan tur.',
      days: [3, 4],
      gateway: 'Bandara Frankfurt, Frankfurt (FRA) atau Bandara München, München (MUC)',
      access: 'Kereta dari Frankfurt ke Würzburg sekitar 1 jam 15 menit. Dari Würzburg ke Rothenburg sekitar 1 jam dengan kereta regional lewat Steinach. Sewa mobil paling praktis untuk Dinkelsbühl dan Nördlingen; dari Nördlingen ke München sekitar 2 jam.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Frankfurt atau München, ditambah kereta',
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 5800000 },
      highlights: [
        { title: 'Plönlein', text: 'Persimpangan kecil dengan rumah kayu kuning dan dua menara gerbang, sudut paling terkenal di Rothenburg.' },
        { title: 'Tembok kota Rothenburg', text: 'Jalan beratap di atas tembok yang mengelilingi kota, dengan pemandangan atap merah.' },
        { title: 'Residenz Würzburg', text: 'Istana Barok uskup pangeran dengan lukisan langit-langit Tiepolo di atas tangga utama.' },
        { title: 'Nördlingen', text: 'Kota bundar bertembok di dalam kawah meteor Ries, dilihat dari menara Daniel.' }
      ],
      itinerary: [
        'Dari Frankfurt ke Würzburg: Residenz, Jembatan Tua di atas Sungai Main.',
        'Ke Rothenburg, jalan di atas tembok, Plönlein, dan tur Penjaga Malam.',
        'Pagi sepi di Rothenburg dan Burggarten, sore ke Dinkelsbühl.',
        'Nördlingen dan menara Daniel, lalu ke München dan pulang.'
      ],
      tips: [
        'Menginap semalam di Rothenburg; kota jauh lebih tenang pagi dan malam setelah rombongan tur pergi.',
        'Tur Penjaga Malam berbahasa Inggris umumnya berangkat dari Marktplatz sekitar pukul 20.00 pada musim ramai.',
        'Schneeball, kue bola renyah bertabur gula, dijual di mana-mana; lebih enak dibeli segar dalam ukuran kecil.'
      ],
      photo: { path: '7/71/Rothenburg_BW_4.JPG', w: 3872, by: 'Berthold Werner', license: 'Domain publik' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#d9b48a', '#b8644a', '#5f7a4a', '#c89f74'], sun: [300, 64] }
    },
    {
      id: 'oslo',
      name: 'Oslo',
      place: 'Oslo, Norwegia',
      country: 'Norwegia',
      region: 'eropa-utara',
      coords: [59.9139, 10.7522],
      categories: ['kota', 'budaya'],
      tagline: 'Gedung opera miring di tepi fjord, museum kapal kutub, dan taman patung Vigeland.',
      summary: 'Ibu kota Norwegia ini terletak di ujung Oslofjord, dikelilingi hutan dan bukit. Tepi airnya kini diisi bangunan baru seperti Gedung Opera yang atapnya bisa didaki dan Museum Munch, sementara semenanjung Bygdøy menyimpan museum kapal kutub Fram dan rakit Kon-Tiki. Oslo juga menjadi titik awal kereta ke Bergen dan fjord-fjord di barat.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim panas hari sangat panjang dan cocok untuk berlayar di fjord atau berenang di pulau-pulaunya. Desember ada pasar Natal, tetapi siang hanya sekitar 6 jam; November dan Januari–Februari dingin dan gelap.',
      days: [2, 3],
      gateway: 'Bandara Gardermoen, Oslo (OSL)',
      access: 'Kereta cepat Flytoget dari Gardermoen ke stasiun Oslo S sekitar 20–25 menit, atau kereta regional Vy yang lebih murah. Di kota, trem, metro, bus, dan feri ke pulau-pulau di fjord memakai tiket Ruter yang sama; bus 30 menuju Bygdøy.',
      visa: SCHENGEN,
      currency: 'Krone Norwegia (NOK)',
      flight: TRANSIT,
      cost: { hemat: 2300000, sedang: 4300000, nyaman: 9000000 },
      highlights: [
        { title: 'Gedung Opera dan Bjørvika', text: 'Atap marmer putih yang landai bisa didaki untuk melihat fjord, bersebelahan dengan Museum Munch yang menyimpan karya The Scream.' },
        { title: 'Taman Vigeland', text: 'Lebih dari 200 patung karya Gustav Vigeland di dalam Taman Frogner, terbuka gratis sepanjang hari.' },
        { title: 'Museum di Bygdøy', text: 'Kapal kutub Fram, rakit Kon-Tiki milik Thor Heyerdahl, dan museum terbuka Norsk Folkemuseum dengan gereja kayu abad pertengahan.' },
        { title: 'Holmenkollen', text: 'Menara lompat ski di bukit utara kota dengan museum ski dan pemandangan Oslofjord, dicapai dengan metro.' }
      ],
      itinerary: [
        'Tiba, berjalan di atap Gedung Opera, Museum Munch, dan Benteng Akershus.',
        'Bus atau feri ke Bygdøy: Museum Fram, Kon-Tiki, dan Norsk Folkemuseum; sore di Aker Brygge.',
        'Taman Vigeland pagi, metro ke Holmenkollen, lalu pulang.'
      ],
      tips: [
        'Oslo Pass mencakup transportasi umum dan masuk ke sebagian besar museum; hitung dulu apakah hemat untuk rencanamu.',
        'Makan di restoran mahal; coba food hall Mathallen atau beli bekal di supermarket seperti Rema 1000 dan Kiwi.',
        'Hampir semua tempat menerima kartu, bahkan untuk jumlah kecil; uang tunai jarang diperlukan.'
      ],
      photo: { path: '3/39/Oslo_Opera_House_-_2025.jpg', w: 5962, by: 'Pierre Blaché', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#e8ecef', '#8a8f98', '#4a5260', '#3f6f94'], sun: [300, 56], water: true }
    },
    {
      id: 'tromso',
      name: 'Tromsø',
      place: 'Troms, Norwegia',
      country: 'Norwegia',
      region: 'eropa-utara',
      coords: [69.6492, 18.9553],
      categories: ['gunung', 'kota'],
      tagline: 'Kota pelabuhan di atas Lingkar Arktik, pangkalan berburu aurora.',
      summary: 'Tromsø terletak di sebuah pulau sekitar 350 km di utara Lingkar Arktik dan merupakan kota terbesar di Norwegia utara. Dari akhir September hingga Maret kota ini menjadi pangkalan populer untuk berburu aurora, naik kereta anjing, dan mengunjungi peternakan rusa kutub Sámi. Antara akhir Mei dan akhir Juli matahari tidak terbenam sama sekali.',
      bestTime: 'September–Maret, Juni–Juli',
      bestTimeNote: 'Aurora bisa terlihat saat langit gelap dan cerah, sekitar akhir September–pertengahan April. Akhir November–pertengahan Januari matahari tidak terbit; Februari–Maret lebih nyaman karena siang mulai panjang dan salju tebal. Musim panas untuk matahari tengah malam dan mendaki.',
      days: [3, 5],
      gateway: 'Bandara Tromsø, Tromsø (TOS)',
      access: 'Bus bandara Flybussen ke pusat kota sekitar 15 menit. Pusat kota cukup dijelajahi dengan jalan kaki; bus lokal menyeberangi jembatan ke Katedral Arktik dan stasiun kereta gantung Fjellheisen. Tur aurora, kereta anjing, dan safari paus umumnya menjemput di pusat kota.',
      visa: SCHENGEN,
      currency: 'Krone Norwegia (NOK)',
      flight: TRANSIT + ' ke Oslo, lalu penerbangan domestik sekitar 2 jam ke Tromsø',
      cost: { hemat: 2600000, sedang: 5000000, nyaman: 11000000 },
      highlights: [
        { title: 'Katedral Arktik', text: 'Gereja berbentuk segitiga putih dari tahun 1965 di seberang Jembatan Tromsø, dengan jendela mosaik kaca besar.' },
        { title: 'Fjellheisen', text: 'Kereta gantung ke Storsteinen di ketinggian 421 m untuk melihat kota, pulau, dan fjord dari atas.' },
        { title: 'Berburu aurora', text: 'Tur malam dengan bus kecil ke daerah yang lebih gelap dan cerah, kadang hingga dekat perbatasan Finlandia.' },
        { title: 'Kereta anjing dan rusa kutub', text: 'Naik kereta luncur husky di Kvaløya atau mengunjungi peternakan rusa kutub dan mengenal budaya Sámi.' }
      ],
      itinerary: [
        'Tiba, berjalan di Storgata dan dermaga, sore menyeberang ke Katedral Arktik.',
        'Museum Polaria dan Museum Kutub siang, malam ikut tur berburu aurora.',
        'Kereta anjing atau peternakan rusa kutub Sámi, sore naik Fjellheisen ke Storsteinen.',
        'Tur ke Kvaløya dan Sommarøy, atau safari paus orca dan paus bungkuk (sekitar November–Januari).',
        'Malam cadangan untuk aurora bila sebelumnya mendung, lalu pulang.'
      ],
      tips: [
        'Siapkan paling sedikit tiga malam agar peluang melihat aurora lebih besar; awan sering menutup langit.',
        'Bawa pakaian berlapis, sepatu bot tahan air, dan alas antiselip untuk trotoar es; banyak tur meminjamkan baju termal.',
        'Pesan tur kereta anjing dan safari paus beberapa minggu sebelumnya untuk perjalanan musim dingin.'
      ],
      photo: { path: 'b/b0/Troms%C3%B8_sentrum_%285835702754%29.jpg', w: 2268, by: 'Municipality of Tromsø', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'aurora', palette: ['#0f1a33', '#23355c', '#e6ecff', '#2b3347', '#1c2233', '#e9eef5', '#5fe0a8'], sun: [320, 50] }
    },
    {
      id: 'innsbruck-tirol',
      name: 'Innsbruck & Tirol',
      place: 'Tirol, Austria',
      country: 'Austria',
      region: 'eropa-tengah-timur',
      coords: [47.2692, 11.4041],
      categories: ['gunung', 'kota'],
      tagline: 'Ibu kota Tirol tempat kereta gantung naik dari pusat kota ke puncak Alpen.',
      summary: 'Innsbruck terletak di lembah Sungai Inn, diapit Pegunungan Nordkette di utara. Dari kota tua dengan balkon Atap Emas (Goldenes Dachl), funikular dan kereta gantung Nordkettenbahnen naik ke ketinggian lebih dari 2.200 m dalam waktu sekitar setengah jam. Lembah-lembah Tirol di sekitarnya, seperti Zillertal dan Stubai, menjadi tujuan ski di musim dingin dan mendaki di musim panas.',
      bestTime: 'Juni–September, Desember–Maret',
      bestTimeNote: 'Musim panas untuk mendaki dan danau gunung; Desember–Maret musim ski, dan Desember ada pasar Natal di kota tua. April dan November masa peralihan, sebagian kereta gantung tutup untuk perawatan.',
      days: [3, 4],
      gateway: 'Bandara Innsbruck, Innsbruck (INN) atau Bandara München, München (MUC)',
      access: 'Bus F dari Bandara Innsbruck ke pusat kota sekitar 20 menit. Dari Bandara München, bus langsung atau kereta lewat München Hbf sekitar 2–2,5 jam. Kereta regional dan bus pos menjangkau lembah-lembah Tirol; kota tua cukup dijelajahi dengan jalan kaki.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7000000 },
      highlights: [
        { title: 'Kota tua dan Goldenes Dachl', text: 'Balkon beratap ribuan genteng tembaga berlapis emas yang dibangun sekitar tahun 1500 untuk Kaisar Maximilian I.' },
        { title: 'Nordkette', text: 'Funikular Hungerburgbahn rancangan Zaha Hadid, disambung kereta gantung ke Hafelekar dengan pemandangan kota dan Alpen.' },
        { title: 'Swarovski Kristallwelten', text: 'Taman dan ruang pamer kristal di Wattens, sekitar 20 km di timur Innsbruck.' },
        { title: 'Danau Achensee dan lembah Tirol', text: 'Danau gunung terbesar di Tirol, serta lembah Stubai dan Zillertal untuk mendaki atau bermain ski.' }
      ],
      itinerary: [
        'Tiba, kota tua, Goldenes Dachl, Hofburg, dan menara Stadtturm.',
        'Hungerburgbahn dan kereta gantung Nordkette ke Hafelekar, sore ke menara lompat ski Bergisel.',
        'Swarovski Kristallwelten di Wattens, lalu kota abad pertengahan Hall in Tirol.',
        'Danau Achensee atau Gletser Stubai, lalu pulang.'
      ],
      tips: [
        'Innsbruck Card (24, 48, atau 72 jam) mencakup transportasi umum, museum, dan satu kali naik-turun kereta gantung Nordkette.',
        'Tamu yang menginap minimal dua malam biasanya mendapat Welcome Card dari hotel untuk naik transportasi kota gratis; tanyakan saat check-in.',
        'Cuaca gunung cepat berubah; cek webcam dan prakiraan sebelum naik ke Nordkette, dan bawa jaket meski di musim panas.'
      ],
      photo: { path: 'f/f6/Innsbruck_Flusspromenade.jpg', w: 3584, by: 'Ikiwaner', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'alpen', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#6f8f62', '#3f5f42', '#5f8fa8'], sun: [80, 58], chalet: false }
    },
    {
      id: 'rotterdam-kinderdijk',
      name: 'Rotterdam & Kinderdijk',
      place: 'Holland Selatan, Belanda',
      country: 'Belanda',
      region: 'eropa-barat',
      coords: [51.9225, 4.4792],
      categories: ['kota', 'budaya'],
      tagline: 'Arsitektur modern di kota pelabuhan besar dan 19 kincir angin di tepi kanal.',
      summary: 'Pusat Rotterdam hancur dibom pada 1940 dan dibangun kembali sebagai kota arsitektur modern, dengan Rumah Kubus, Markthal, dan Jembatan Erasmus di atas Sungai Maas. Pelabuhannya, yang terbesar di Eropa, bisa disusuri dengan perahu. Sekitar 15 km di timur kota, 19 kincir angin abad ke-18 di Kinderdijk berjajar di tepi kanal dan masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'April–September',
      bestTimeNote: 'April–Mei bisa digabung dengan taman tulip Keukenhof; musim panas hari panjang untuk bersepeda ke Kinderdijk. November–Februari berangin, basah, dan cepat gelap.',
      days: [2, 3],
      gateway: 'Bandara Schiphol, Amsterdam (AMS)',
      access: 'Kereta Intercity Direct dari Schiphol ke Rotterdam Centraal sekitar 25–30 menit (perlu suplemen kecil), atau sekitar 50 menit dengan kereta biasa. Ke Kinderdijk, bus air Waterbus dari dermaga Erasmusbrug lalu feri kecil, total sekitar 40 menit. Di kota, metro dan trem RET.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1600000, sedang: 3100000, nyaman: 6800000 },
      highlights: [
        { title: 'Markthal dan Rumah Kubus', text: 'Pasar beratap lengkung raksasa bermural buah dan sayur, di sebelah rumah-rumah kubus miring karya Piet Blom.' },
        { title: 'Jembatan Erasmus dan Kop van Zuid', text: 'Jembatan kabel putih yang dijuluki Angsa, dengan menara-menara baru dan Hotel New York di seberang sungai.' },
        { title: 'Pelabuhan dan Depot Boijmans', text: 'Tur perahu Spido menyusuri dermaga dan kapal kontainer, serta depot seni berbentuk mangkuk cermin dengan atap terbuka.' },
        { title: 'Kinderdijk', text: '19 kincir angin pengering polder; jalan di tepi kanal gratis, tiket untuk masuk kincir museum dan naik perahu.' }
      ],
      itinerary: [
        'Tiba, Markthal, Rumah Kubus, dan pelabuhan tua Oude Haven.',
        'Waterbus ke Kinderdijk, berjalan atau bersepeda di antara kincir, sore kembali ke Rotterdam.',
        'Tur perahu pelabuhan Spido dan Depot Boijmans Van Beuningen, atau kereta 15 menit ke Delft, lalu pulang.'
      ],
      tips: [
        'Kartu debit atau kredit contactless bisa langsung ditempel di gerbang kereta, trem, dan metro (OVpay) tanpa membeli kartu OV-chipkaart.',
        'Beli tiket Kinderdijk dan Waterbus secara daring; di musim panas antrean di dermaga bisa panjang.',
        'Rotterdam berangin karena dekat laut; bawa jaket tahan angin meski cuaca cerah.'
      ],
      photo: { path: 'a/ac/Erasmusbrug%2C_September_2019.jpg', w: 5530, by: 'Martin Falbisoner', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kanal', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c9a68a', '#7a5a46', '#3f4a3a', '#5f86a0'], sun: [300, 60] }
    },
    {
      id: 'giethoorn',
      name: 'Giethoorn',
      place: 'Overijssel, Belanda',
      country: 'Belanda',
      region: 'eropa-barat',
      coords: [52.7406, 6.0789],
      categories: ['budaya', 'danau'],
      tagline: 'Desa berkanal dengan jalan setapak, jembatan kayu, dan rumah beratap jerami.',
      summary: 'Bagian lama Giethoorn di provinsi Overijssel tidak dilalui mobil; penduduk dan pengunjung bergerak lewat kanal dan jalan setapak dengan lebih dari 170 jembatan kayu. Rumah-rumah petani beratap jerami berdiri di pulau-pulau kecil yang terbentuk dari bekas penggalian gambut. Desa ini berbatasan dengan Taman Nasional Weerribben-Wieden, kawasan rawa gambut terluas di Eropa barat laut.',
      bestTime: 'April–Juni, September',
      bestTimeNote: 'Musim semi dan awal musim gugur paling nyaman dan tidak terlalu ramai. Juli–Agustus dan akhir pekan kanal padat perahu wisata; musim dingin sepi dan sebagian penyewaan perahu tutup.',
      days: [1, 2],
      gateway: 'Bandara Schiphol, Amsterdam (AMS)',
      access: 'Kereta dari Schiphol ke Steenwijk sekitar 2 jam (pindah di Amersfoort atau Zwolle), lalu bus 70 ke Giethoorn sekitar 15–20 menit. Di desa, jalan kaki, bersepeda, atau menyewa perahu listrik kecil (whisperboat).',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6000000 },
      highlights: [
        { title: 'Kanal Dorpsgracht', text: 'Kanal utama desa yang diapit rumah beratap jerami, kebun rapi, dan jembatan kayu melengkung.' },
        { title: 'Perahu listrik', text: 'Menyewa perahu listrik sendiri per jam dan menyusuri kanal hingga ke danau di sekitar desa.' },
        { title: 'Museum ’t Olde Maat Uus', text: 'Rumah petani lama yang menunjukkan kehidupan penggali gambut dan nelayan Giethoorn tempo dulu.' },
        { title: 'Taman Nasional Weerribben-Wieden', text: 'Rawa, buluh, dan danau seperti Bovenwijde untuk bersepeda, berkano, dan mengamati burung.' }
      ],
      itinerary: [
        'Tiba lewat Steenwijk, jalan kaki menyusuri Dorpsgracht, siang menyewa perahu listrik.',
        'Bersepeda ke Taman Nasional Weerribben-Wieden atau tur perahu di danau Bovenwijde, lalu kembali ke Amsterdam.'
      ],
      tips: [
        'Datang pagi sebelum rombongan tur tiba sekitar pukul 10–11, terutama di akhir pekan dan musim panas.',
        'Perahu listrik kecil boleh dikemudikan tanpa lisensi; minta peta rute di tempat sewa dan jalan pelan di kanal sempit.',
        'Halaman dan jembatan di depan rumah banyak yang milik pribadi; jangan masuk untuk berfoto.'
      ],
      photo: { path: '6/69/Giethoorn_Netherlands_flckr05.jpg', w: 3648, by: 'PhotoBobil', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'kanal', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#c9b08a', '#7a6a4a', '#4f6a3f', '#5f8fa0'], sun: [80, 60] }
    },
    {
      id: 'cesky-krumlov',
      name: 'Český Krumlov',
      place: 'Bohemia Selatan, Ceko',
      country: 'Ceko',
      region: 'eropa-tengah-timur',
      coords: [48.8127, 14.3175],
      categories: ['budaya', 'kota'],
      tagline: 'Kota tua di lekuk Sungai Vltava, di bawah kompleks kastel kedua terbesar di Ceko.',
      summary: 'Český Krumlov dibangun di lekukan berbentuk huruf S Sungai Vltava di Bohemia Selatan. Kota tuanya, yang hampir utuh sejak abad ke-14 hingga ke-17, masuk daftar Warisan Dunia UNESCO dan dinaungi kompleks kastel terbesar kedua di Ceko setelah Kastel Praha. Di musim panas, pengunjung menyusuri sungai dengan rakit atau kano.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Tur interior kastel buka sekitar April–Oktober dan musim kano Mei–September. Juni ada Festival Mawar Berkelopak Lima bertema abad pertengahan. Siang hari musim panas padat rombongan dari Praha dan Wina.',
      days: [1, 2],
      gateway: 'Bandara Václav Havel, Praha (PRG) atau Bandara Wina, Wina (VIE)',
      access: 'Dari Praha, bus langsung RegioJet atau Flixbus sekitar 3 jam; kereta perlu pindah di České Budějovice dan lebih lama. Dari Wina, minibus antar-jemput sekitar 3 jam. Kota tua kecil dan sebagian besar bebas mobil, cukup jalan kaki.',
      visa: SCHENGEN,
      currency: 'Koruna Ceko (CZK)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Kastel Český Krumlov', text: 'Menara kastel berwarna-warni dengan pemandangan atap kota, serta Teater Barok abad ke-18 yang masih lengkap dengan mesin panggung aslinya.' },
        { title: 'Jembatan Jubah dan taman kastel', text: 'Jembatan bertingkat tiga di atas jurang yang menghubungkan kastel dengan taman barok berair mancur.' },
        { title: 'Náměstí Svornosti', text: 'Alun-alun kota tua dengan tugu wabah, dikelilingi lorong-lorong berbatu dan rumah beratap merah.' },
        { title: 'Rakit di Vltava', text: 'Menyusuri lekuk sungai dengan rakit atau kano sewaan, melewati bendungan kecil dan bawah kastel.' }
      ],
      itinerary: [
        'Tiba dari Praha, kota tua, Náměstí Svornosti, dan Egon Schiele Art Centrum, sore naik menara kastel.',
        'Tur interior kastel dan taman pagi, siang berakit di Vltava, lalu kembali ke Praha.'
      ],
      tips: [
        'Menginap semalam: kota paling tenang pada pagi dan sore setelah bus tur pergi.',
        'Pesan tur interior kastel dan Teater Barok secara daring; peserta tiap jadwal terbatas.',
        'Tarik koruna dari ATM bank dan tolak tawaran konversi ke rupiah atau euro di mesin; kursnya lebih buruk.'
      ],
      photo: { path: '0/0c/Cesky_Krumlov_25.JPG', w: 6016, by: 'Scotch Mist', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e0b49a', '#b0604a', '#4f5a44', '#5f8f8a'], sun: [300, 64], water: true }
    },
    {
      id: 'karlovy-vary',
      name: 'Karlovy Vary',
      place: 'Karlovy Vary, Ceko',
      country: 'Ceko',
      region: 'eropa-tengah-timur',
      coords: [50.2306, 12.8711],
      categories: ['kota', 'budaya'],
      tagline: 'Kota spa dengan kolonade dan mata air panas yang diminum dari cangkir khusus.',
      summary: 'Karlovy Vary berkembang sejak abad ke-14 sebagai kota spa di lembah Sungai Teplá, dengan belasan mata air mineral yang airnya diminum untuk kesehatan. Hotel dan rumah bergaya historisme serta art nouveau berjajar di sepanjang sungai, bersama kolonade tempat mata air mengalir. Kota ini termasuk Kota-Kota Spa Besar Eropa yang masuk Warisan Dunia UNESCO dan menjadi tuan rumah festival film internasional setiap awal Juli.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Cuaca hangat untuk berjalan di sepanjang kolonade. Saat festival film awal Juli hotel penuh dan mahal. Musim dingin sepi, tetapi spa dan mata air tetap buka.',
      days: [1, 2],
      gateway: 'Bandara Václav Havel, Praha (PRG)',
      access: 'Bus langsung RegioJet atau Flixbus dari Bandara Praha atau terminal Florenc ke Karlovy Vary sekitar 2 jam. Kereta lebih lambat, lebih dari 3 jam. Pusat spa di sepanjang Sungai Teplá cukup dijelajahi dengan jalan kaki.',
      visa: SCHENGEN,
      currency: 'Koruna Ceko (CZK)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4800000 },
      highlights: [
        { title: 'Kolonade Mlýnská', text: 'Kolonade bergaya neo-Renaisans dengan lebih dari seratus tiang dan beberapa mata air yang bisa dicicipi.' },
        { title: 'Vřídlo', text: 'Mata air terpanas di kota, sekitar 72°C, yang menyembur setinggi lebih dari 10 m di dalam paviliun.' },
        { title: 'Grandhotel Pupp dan menara Diana', text: 'Hotel bersejarah di ujung jalur spa, lalu funikular ke menara pandang Diana di atas hutan.' },
        { title: 'Becherovka dan kaca Moser', text: 'Museum minuman herbal khas kota dan pabrik kaca kristal Moser dengan tur produksi.' }
      ],
      itinerary: [
        'Tiba, menyusuri Teplá dari Vřídlo ke Kolonade Mlýnská sambil mencicipi air mata air, sore ke Grandhotel Pupp.',
        'Funikular ke menara pandang Diana, Museum Becherovka atau pabrik kaca Moser, lalu pulang.'
      ],
      tips: [
        'Beli cangkir porselen bercerat khas spa untuk minum air mineral; airnya hangat dan agak asin, minum sedikit-sedikit.',
        'Cicipi oplatky, wafer spa bundar tipis yang dijual hangat di kios sepanjang kolonade.',
        'Untuk perawatan spa, pesan beberapa hari sebelumnya; banyak hotel spa punya paket setengah atau satu hari.'
      ],
      photo: { path: '0/0a/2007-KarlovyVary-143s.jpg', w: 1989, by: 'Bobak Ha’Eri', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e8d8c0', '#b8a07a', '#4f6a44', '#6f8fa8'], sun: [80, 64], water: true }
    },
    {
      id: 'balaton',
      name: 'Danau Balaton',
      place: 'Transdanubia, Hungaria',
      country: 'Hungaria',
      region: 'eropa-tengah-timur',
      coords: [46.9136, 17.8916],
      categories: ['danau', 'budaya'],
      tagline: 'Danau terbesar di Eropa Tengah, dengan semenanjung lavender dan kebun anggur vulkanik.',
      summary: 'Balaton adalah danau air tawar terbesar di Eropa Tengah, panjangnya sekitar 77 km dan hanya 1,5–2 jam dari Budapest. Pantai selatannya dangkal dan dipenuhi kota liburan seperti Siófok, sedangkan pantai utara berbukit, dengan biara di Semenanjung Tihany, kebun anggur di lereng bukit vulkanik Badacsony, dan Istana Festetics di Keszthely. Di dekatnya ada Danau Hévíz, danau air panas alami tempat orang berendam sepanjang tahun.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Juli–Agustus air hangat untuk berenang dan banyak festival, tetapi ramai dan mahal. Juni dan September lebih tenang; lavender di Tihany berbunga sekitar pertengahan Juni–Juli. Musim dingin banyak tempat tutup, kecuali Hévíz.',
      days: [3, 4],
      gateway: 'Bandara Ferenc Liszt, Budapest (BUD)',
      access: 'Kereta dari Budapest-Déli atau Kelenföld ke Siófok sekitar 1,5 jam dan ke Balatonfüred sekitar 2 jam. Bus dan feri menghubungkan kota-kota di tepi danau, termasuk feri mobil Szántód–Tihany. Mobil sewaan paling praktis untuk pantai utara dan kebun anggur.',
      visa: SCHENGEN,
      currency: 'Forint Hungaria (HUF)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Semenanjung Tihany', text: 'Biara Benediktin di atas bukit, desa beratap jerami, ladang lavender, dan danau kecil di tengah semenanjung.' },
        { title: 'Badacsony', text: 'Bukit vulkanik berlereng kebun anggur, dengan kilang anggur keluarga dan pemandangan ke seberang danau.' },
        { title: 'Istana Festetics', text: 'Istana barok di Keszthely dengan perpustakaan bersejarah dan taman luas.' },
        { title: 'Danau Hévíz', text: 'Danau air panas alami bersuhu sekitar 24–36°C dengan bunga teratai, bisa direnangi sepanjang tahun.' }
      ],
      itinerary: [
        'Kereta dari Budapest ke Balatonfüred, sore berjalan di promenade Tagore dan dermaga.',
        'Semenanjung Tihany: biara, desa beratap jerami, dan jalan setapak ke danau dalam Belső-tó.',
        'Mencicipi anggur di Badacsony, lalu Istana Festetics di Keszthely.',
        'Berendam di Danau Hévíz pagi, lalu kembali ke Budapest.'
      ],
      tips: [
        'Banyak pantai di tepi danau (strand) memungut tiket kecil, tetapi menyediakan toilet, pancuran, dan penjaga.',
        'Cicipi lángos, roti goreng dengan krim asam dan keju, serta anggur putih lokal seperti Olaszrizling.',
        'Kereta dan penginapan akhir pekan musim panas cepat penuh; pesan lebih awal dan datang pada hari kerja bila bisa.'
      ],
      photo: { path: '9/9e/Balaton_Hungary_Landscape.jpg', w: 3036, by: 'txd', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'danau', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#a9b48f', '#6f7f5a', '#4a5a3a', '#3fa8b8'], sun: [300, 60] }
    },
    {
      id: 'istria',
      name: 'Istria: Rovinj & Pula',
      place: 'Istria, Kroasia',
      country: 'Kroasia',
      region: 'eropa-selatan',
      coords: [45.0812, 13.6387],
      categories: ['pantai', 'budaya'],
      tagline: 'Kota tua bergaya Venesia di tepi Adriatik dan amfiteater Romawi di Pula.',
      summary: 'Istria adalah semenanjung berbentuk segitiga di utara Laut Adriatik yang berabad-abad berada di bawah Venesia, sehingga kota-kotanya terasa seperti Italia dan papan namanya dwibahasa. Rovinj berdiri di atas tanjung dengan rumah warna-warni dan menara Gereja St. Eufemia, sedangkan Pula memiliki salah satu amfiteater Romawi paling utuh di dunia. Pedalamannya berbukit, dengan desa di puncak bukit seperti Motovun, kebun zaitun, dan jamur truffle.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Laut cukup hangat untuk berenang sejak Juni, dan musim truffle putih sekitar September–November. Juli–Agustus paling panas, ramai, dan mahal; November–Maret banyak hotel dan restoran tutup.',
      days: [3, 5],
      gateway: 'Bandara Pula, Pula (PUY) atau Bandara Marco Polo, Venesia (VCE)',
      access: 'Dari Bandara Pula, bus atau taksi ke pusat kota sekitar 15–20 menit, dan bus Pula–Rovinj sekitar 45 menit. Dari Venesia, bus atau minibus antar-jemput ke Rovinj sekitar 3,5–4 jam melewati Slovenia. Mobil sewaan memudahkan menjelajah desa-desa pedalaman.',
      visa: SCHENGEN + ' Kroasia termasuk Schengen sejak 2023.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Venesia, atau penerbangan lanjutan ke Pula (sebagian besar musiman)',
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Kota tua Rovinj', text: 'Lorong berbatu menanjak ke Gereja St. Eufemia, dengan menara yang bisa dinaiki untuk melihat atap kota dan pulau-pulau kecil.' },
        { title: 'Amfiteater Pula', text: 'Arena Romawi abad ke-1 yang dulu menampung sekitar 20.000 penonton, kini dipakai untuk konser dan festival film.' },
        { title: 'Motovun dan Grožnjan', text: 'Desa berbenteng di puncak bukit di atas hutan truffle dan kebun anggur Malvazija.' },
        { title: 'Taman Nasional Brijuni', text: 'Gugusan pulau bekas peristirahatan Tito, dengan reruntuhan Romawi dan taman safari, dicapai dengan kapal dari Fažana.' }
      ],
      itinerary: [
        'Tiba di Pula, Amfiteater, Gerbang Sergius, dan Kuil Augustus.',
        'Kapal dari Fažana ke Taman Nasional Brijuni, sore ke Tanjung Kamenjak.',
        'Pindah ke Rovinj, kota tua dan Gereja St. Eufemia, matahari terbenam di tepi laut.',
        'Tur perahu ke Limski kanal atau berenang di Taman Hutan Zlatni Rt.',
        'Motovun dan Grožnjan di pedalaman, makan siang pasta truffle, lalu pulang.'
      ],
      tips: [
        'Pantai Istria umumnya berbatu atau berupa lempengan beton; bawa sandal air.',
        'Perjalanan darat dari Venesia melewati Slovenia tanpa pemeriksaan perbatasan rutin karena sama-sama Schengen, tetapi paspor tetap dibawa.',
        'Coba fuži atau pljukanci dengan truffle, minyak zaitun lokal, dan anggur putih Malvazija Istria.'
      ],
      photo: { path: '3/34/NIK_1813.jpg', w: 8080, by: 'Miha Peče', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e0c4a0', '#d0805a', '#8a5a3e', '#2f8fbf'], sun: [300, 60] }
    },
    {
      id: 'warsawa',
      name: 'Warsawa',
      place: 'Mazowieckie, Polandia',
      country: 'Polandia',
      region: 'eropa-tengah-timur',
      coords: [52.2297, 21.0122],
      categories: ['kota', 'budaya'],
      tagline: 'Kota tua yang dibangun ulang bata demi bata setelah Perang Dunia II.',
      summary: 'Sebagian besar ibu kota Polandia ini hancur pada akhir Perang Dunia II. Kota tuanya direkonstruksi berdasarkan lukisan dan arsip lama dan kini masuk daftar Warisan Dunia UNESCO, tidak jauh dari Istana Budaya dan Ilmu Pengetahuan peninggalan era Soviet serta gedung-gedung pencakar langit baru. Museum seperti Museum Pemberontakan Warsawa dan POLIN menceritakan sejarah kota yang berat.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim panas hangat, dan setiap Minggu dari pertengahan Mei hingga akhir September ada konser piano Chopin gratis di Taman Łazienki. Desember ada pasar Natal; Januari–Februari sangat dingin.',
      days: [2, 3],
      gateway: 'Bandara Chopin, Warsawa (WAW)',
      access: 'Kereta SKM atau KM dari bandara ke Warszawa Centralna dan Śródmieście sekitar 20–25 menit, atau bus 175 ke pusat kota. Metro, trem, dan bus memakai tiket ZTM yang sama; kota tua dan Jalan Kerajaan nyaman dijelajahi dengan jalan kaki.',
      visa: SCHENGEN,
      currency: 'Zloty Polandia (PLN)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Kota Tua dan Kastel Kerajaan', text: 'Alun-alun pasar dengan rumah-rumah berwarna dan patung Putri Duyung, serta kastel di Lapangan Istana.' },
        { title: 'Museum Pemberontakan Warsawa', text: 'Kisah perlawanan 63 hari warga kota melawan pendudukan Jerman pada 1944, disajikan secara interaktif.' },
        { title: 'Taman Łazienki', text: 'Taman kerajaan dengan Istana di Atas Air, burung merak, dan monumen Chopin.' },
        { title: 'Istana Budaya dan Ilmu Pengetahuan', text: 'Gedung era Stalin setinggi 237 m dengan dek pandang di lantai 30.' }
      ],
      itinerary: [
        'Tiba, Kota Tua dan Kastel Kerajaan, lalu berjalan di Krakowskie Przedmieście dan Nowy Świat.',
        'Museum Pemberontakan Warsawa, lalu dek pandang Istana Budaya dan Ilmu Pengetahuan saat senja.',
        'Taman Łazienki, Museum POLIN atau Museum Chopin, lalu pulang.'
      ],
      tips: [
        'Beberapa museum gratis pada hari tertentu setiap minggu, misalnya Museum Pemberontakan Warsawa pada hari Senin; cek jadwal di situs resminya.',
        'Beli tiket ZTM 24 atau 72 jam lewat mesin atau aplikasi Jakdojade; tiket kertas wajib divalidasi saat pertama naik.',
        'Cicipi pierogi dan sup żurek di bar mleczny (bar susu), kantin murah peninggalan era komunis.'
      ],
      photo: { path: '5/59/Old_Town_Market_Square_in_Warsaw%2C_2022%2C_01.jpg', w: 4032, by: 'Chris Olszewski', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e0b48a', '#b8704a', '#4a4c58', '#6f8fa8'], sun: [300, 64], water: true }
    },
    {
      id: 'gdansk',
      name: 'Gdańsk',
      place: 'Pomorskie, Polandia',
      country: 'Polandia',
      region: 'eropa-tengah-timur',
      coords: [54.3520, 18.6466],
      categories: ['kota', 'budaya', 'pantai'],
      tagline: 'Kota dagang Hanseatik di tepi Baltik, tempat Perang Dunia II dan gerakan Solidaritas bermula.',
      summary: 'Gdańsk adalah kota pelabuhan Hanseatik di Laut Baltik yang kekayaannya dari perdagangan gandum terlihat pada rumah-rumah tinggi berfasad sempit di Jalan Długa dan derek kayu Żuraw di tepi Sungai Motława. Perang Dunia II dimulai di Westerplatte di kota ini pada 1 September 1939, dan galangan kapalnya menjadi tempat lahir gerakan Solidaritas pada 1980. Bersama kota pantai Sopot dan Gdynia, Gdańsk membentuk Trójmiasto atau Tiga Kota.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim panas cerah untuk pantai Sopot, dan akhir Juli–pertengahan Agustus ada Pasar Santo Dominikus. Musim dingin dingin dan berangin, tetapi Desember ada pasar Natal.',
      days: [2, 3],
      gateway: 'Bandara Lech Wałęsa, Gdańsk (GDN)',
      access: 'Kereta PKM dari bandara ke Gdańsk Wrzeszcz lalu kereta SKM ke Gdańsk Główny, total sekitar 35 menit, atau bus 210 ke pusat kota. Kereta SKM juga menghubungkan Gdańsk dengan Sopot (sekitar 20 menit) dan Gdynia. Kota tua cukup dijelajahi dengan jalan kaki.',
      visa: SCHENGEN,
      currency: 'Zloty Polandia (PLN)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Jalan Długa dan Długi Targ', text: 'Jalur Kerajaan dengan Balai Kota, Air Mancur Neptunus, dan rumah-rumah saudagar berhias.' },
        { title: 'Żuraw dan Jalan Mariacka', text: 'Derek pelabuhan kayu abad pertengahan di tepi Motława dan lorong berteras yang dipenuhi toko amber.' },
        { title: 'Museum Perang Dunia II dan Westerplatte', text: 'Museum besar tentang perang dan semenanjung tempat tembakan pertama dilepaskan pada 1939.' },
        { title: 'Kastel Malbork', text: 'Kastel bata terbesar di dunia milik Ordo Teutonik, sekitar 40 menit dengan kereta.' }
      ],
      itinerary: [
        'Tiba, Jalan Długa, Air Mancur Neptunus, Żuraw, dan Jalan Mariacka.',
        'Museum Perang Dunia II dan Pusat Solidaritas Eropa, sore ke Sopot dan dermaga kayunya yang panjang.',
        'Kereta ke Kastel Malbork, lalu pulang.'
      ],
      tips: [
        'Gdańsk pusat perdagangan amber; belilah di toko yang memberi sertifikat keaslian.',
        'Tiket kereta SKM dibeli di mesin atau aplikasi; tiket kertas wajib divalidasi sebelum naik.',
        'Air Laut Baltik dingin bahkan di musim panas, sekitar 17–20°C; pantai Sopot ramai di akhir pekan.'
      ],
      photo: { path: '8/81/Calle_Dlugie_Pobrzeze%2C_Gdansk%2C_Polonia%2C_2013-05-20%2C_DD_06.jpg', w: 5513, by: 'Diego Delso', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c9a08a', '#a05a44', '#4a4c58', '#4f7f9a'], sun: [300, 64], water: true }
    },
    {
      id: 'zakopane',
      name: 'Zakopane & Tatra',
      place: 'Małopolskie, Polandia',
      country: 'Polandia',
      region: 'eropa-tengah-timur',
      coords: [49.2992, 19.9496],
      categories: ['gunung', 'danau', 'budaya'],
      tagline: 'Kota gunung berumah kayu di kaki Tatra, pintu ke danau Morskie Oko.',
      summary: 'Zakopane terletak di kaki Pegunungan Tatra, rangkaian tertinggi di Pegunungan Karpatia, sekitar 2 jam di selatan Kraków. Kota ini dikenal dengan rumah kayu bergaya Zakopane, keju asap oscypek, dan budaya Górale atau orang gunung. Dari sini, jalur di Taman Nasional Tatra menuju danau Morskie Oko, Lembah Kościeliska, dan puncak Kasprowy Wierch yang bisa dicapai dengan kereta gantung.',
      bestTime: 'Juni–September, Desember–Maret',
      bestTimeNote: 'Musim panas dan awal musim gugur untuk mendaki, meski Juli–Agustus jalur ke Morskie Oko sangat ramai. Desember–Maret musim ski. April–Mei becek dan sebagian jalur tinggi masih tertutup salju.',
      days: [2, 4],
      gateway: 'Bandara Kraków, Kraków (KRK)',
      access: 'Dari Kraków, bus atau minibus ke Zakopane sekitar 2–2,5 jam; kereta kini juga sekitar 2,5 jam. Dari pusat Zakopane, bus dan minibus ke Palenica Białczańska (awal jalur Morskie Oko) sekitar 40 menit, dan ke Kuźnice (kereta gantung Kasprowy Wierch) sekitar 10 menit.',
      visa: SCHENGEN,
      currency: 'Zloty Polandia (PLN)',
      flight: TRANSIT,
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3600000 },
      highlights: [
        { title: 'Morskie Oko', text: 'Danau di ketinggian 1.395 m dikelilingi tebing granit, dicapai lewat jalan beraspal sekitar 9 km sekali jalan.' },
        { title: 'Kasprowy Wierch', text: 'Kereta gantung dari Kuźnice ke puncak 1.987 m di perbatasan Slovakia, awal jalur punggung gunung.' },
        { title: 'Krupówki dan Gubałówka', text: 'Jalan utama kota yang ramai, lalu funikular ke bukit Gubałówka dengan pemandangan seluruh barisan Tatra.' },
        { title: 'Arsitektur kayu Zakopane', text: 'Gereja kayu tua dan pemakaman Pęksowy Brzyzek, serta vila-vila kayu berukir bergaya Zakopane.' }
      ],
      itinerary: [
        'Tiba dari Kraków, Jalan Krupówki, lalu funikular ke bukit Gubałówka saat senja.',
        'Jalan kaki ke Morskie Oko, lanjut mendaki ke danau Czarny Staw bila masih kuat.',
        'Kereta gantung ke Kasprowy Wierch, sore berendam di salah satu kolam air panas (termy) di sekitar Zakopane.',
        'Lembah Kościeliska yang landai, gereja kayu tua dan pemakaman Pęksowy Brzyzek, lalu kembali ke Kraków.'
      ],
      tips: [
        'Tiket masuk Taman Nasional Tatra dan parkir di Palenica Białczańska bisa dibeli daring; datang pagi di musim panas.',
        'Tiket kereta gantung Kasprowy Wierch dijual per jam keberangkatan dan cepat habis; beli daring jauh hari.',
        'Cicipi oscypek, keju domba asap yang dibakar dan disajikan dengan selai cranberry, di pasar kaki Gubałówka.'
      ],
      photo: { path: '4/4d/20181006_Morskie_Oko_0905_9902_DxO.jpg', w: 5478, by: 'Jakub Hałun', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'alpen', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#5f8a5a', '#3a5f3a', '#4f8fa0'], sun: [80, 56], chalet: true }
    },
    {
      id: 'ghent-antwerpen',
      name: 'Ghent & Antwerpen',
      place: 'Flandria, Belgia',
      country: 'Belgia',
      region: 'eropa-barat',
      coords: [51.0543, 3.7174],
      categories: ['kota', 'budaya'],
      tagline: 'Kanal abad pertengahan di Ghent dan kota pelabuhan berlian serta Rubens di Antwerpen.',
      summary: 'Ghent dan Antwerpen adalah dua kota terbesar di Flandria, masing-masing kurang dari satu jam dengan kereta dari Brussel. Ghent memiliki kastel Gravensteen, deretan rumah serikat dagang di Graslei, dan lukisan Altar Ghent karya Van Eyck di Katedral St. Bavo. Antwerpen adalah kota pelabuhan dengan stasiun kereta megah, katedral berisi lukisan Rubens, distrik berlian, dan butik mode.',
      bestTime: 'April–Juni, September',
      bestTimeNote: 'Cuaca paling nyaman dan tidak terlalu ramai. Juli ada Gentse Feesten, festival musik jalanan selama sepuluh hari. Desember ada pasar Natal; musim dingin sering hujan dan cepat gelap.',
      days: [2, 3],
      gateway: 'Bandara Brussel, Brussel (BRU)',
      access: 'Dari Bandara Brussel, kereta ke Antwerpen-Centraal sekitar 30 menit dan ke Gent-Sint-Pieters sekitar 1 jam. Ghent–Antwerpen sekitar 50 menit dengan kereta. Di kedua kota, trem De Lijn dan jalan kaki sudah cukup.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Graslei, Korenlei, dan Gravensteen', text: 'Rumah serikat dagang berfasad tangga di tepi Sungai Leie dan kastel batu abad ke-12 di tengah kota.' },
        { title: 'Altar Ghent', text: 'Lukisan altar Adorasi Anak Domba Mistik karya Van Eyck (1432) di Katedral St. Bavo.' },
        { title: 'Antwerpen-Centraal dan Grote Markt', text: 'Stasiun berkubah kaca dan marmer, serta alun-alun dengan Balai Kota dan air mancur Brabo.' },
        { title: 'Katedral Bunda Maria dan MAS', text: 'Katedral Gotik berisi lukisan Rubens, dan museum MAS dengan atap pandang gratis di tepi dok.' }
      ],
      itinerary: [
        'Tiba di Ghent, Graslei dan Korenlei, kastel Gravensteen, dan perahu di kanal.',
        'Altar Ghent di Katedral St. Bavo dan menara Belfort, malam melihat kota yang disorot lampu.',
        'Kereta ke Antwerpen: stasiun Centraal, Grote Markt, Katedral Bunda Maria, dan atap MAS, lalu pulang.'
      ],
      tips: [
        'CityCard Gent mencakup museum, Gravensteen, Belfort, perahu kanal, dan transportasi kota; hemat bila mengunjungi banyak tempat.',
        'Pesan tiket Altar Ghent secara daring, terutama untuk akhir pekan.',
        'Cicipi kentang goreng dari frietkot, bir Belgia, dan cuberdon, permen kerucut ungu khas Ghent.'
      ],
      photo: { path: 'b/bb/Graslei_gent_avondlicht.jpg', w: 6404, by: 'Michiel Hendryckx', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kanal', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#c9a68a', '#8a5a42', '#4a3a2a', '#6f8394'], sun: [300, 64] }
    },
    {
      id: 'helsinki',
      name: 'Helsinki',
      place: 'Uusimaa, Finlandia',
      country: 'Finlandia',
      region: 'eropa-utara',
      coords: [60.1699, 24.9384],
      categories: ['kota', 'budaya'],
      tagline: 'Ibu kota desain di tepi Baltik, dengan benteng laut dan sauna umum.',
      summary: 'Helsinki terletak di semenanjung yang dikelilingi pulau-pulau Laut Baltik. Pusat kotanya bergaya neoklasik di sekitar Lapangan Senat dan Katedral Helsinki yang putih, bercampur bangunan art nouveau dan arsitektur modern seperti Perpustakaan Oodi. Feri singkat membawa pengunjung ke benteng laut Suomenlinna yang masuk Warisan Dunia UNESCO, dan sauna umum di tepi laut menjadi bagian dari keseharian warganya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim panas hari sangat panjang, dan pasar serta teras di tepi laut ramai. Desember ada pasar Natal, tetapi siang hanya sekitar 6 jam; Januari–Februari dingin dan laut kadang membeku.',
      days: [2, 3],
      gateway: 'Bandara Helsinki-Vantaa, Helsinki (HEL)',
      access: 'Kereta lingkar I atau P dari bandara ke stasiun pusat Helsinki sekitar 30 menit dengan tiket HSL zona ABC. Di kota, trem, metro, bus, dan feri ke Suomenlinna termasuk dalam tiket HSL yang sama. Tallinn hanya sekitar 2 jam dengan kapal feri.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1900000, sedang: 3600000, nyaman: 7800000 },
      highlights: [
        { title: 'Lapangan Senat dan Katedral Helsinki', text: 'Katedral putih berkubah hijau di atas tangga lebar, dikelilingi bangunan neoklasik karya Carl Ludvig Engel.' },
        { title: 'Suomenlinna', text: 'Benteng laut abad ke-18 yang tersebar di beberapa pulau, sekitar 15 menit dengan feri dari Pasar Kauppatori.' },
        { title: 'Gereja Temppeliaukio', text: 'Gereja yang dipahat ke dalam batu granit dengan kubah tembaga dan cahaya alami dari atap kaca.' },
        { title: 'Sauna tepi laut', text: 'Sauna umum modern seperti Löyly dan Allas Sea Pool, lalu mencebur ke air laut.' }
      ],
      itinerary: [
        'Tiba, Lapangan Senat, Katedral Helsinki, Katedral Uspenski, dan Pasar Kauppatori.',
        'Feri ke Suomenlinna pagi, sore ke Gereja Temppeliaukio dan Perpustakaan Oodi.',
        'Distrik Desain dan Esplanadi, sauna di tepi laut, lalu pulang.'
      ],
      tips: [
        'Tiket harian HSL zona AB mencakup trem, metro, bus, dan feri Suomenlinna; beli lewat aplikasi HSL.',
        'Di sauna campuran biasanya wajib memakai baju renang, sedangkan sauna terpisah pria dan wanita tidak; tanyakan aturannya di tempat.',
        'Makan siang lounas pada hari kerja jauh lebih murah daripada makan malam; banyak restoran punya menu siang harga tetap.'
      ],
      photo: { path: '9/92/Helsinki_Senate_Square%2C_2019_%2801%29.jpg', w: 4888, by: 'Bahnfrend', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#f2f2ee', '#6f9a8a', '#3f4a58', '#3f6f94'], sun: [300, 56], water: true }
    },
    {
      id: 'svalbard',
      name: 'Svalbard',
      place: 'Svalbard, Norwegia',
      country: 'Norwegia',
      region: 'eropa-utara',
      coords: [78.2232, 15.6464],
      categories: ['gunung', 'satwa'],
      tagline: 'Kepulauan Arktik dengan gletser, beruang kutub, dan matahari tengah malam.',
      summary: 'Svalbard adalah kepulauan Norwegia di Samudra Arktik, kira-kira di tengah jalan antara daratan Norwegia dan Kutub Utara. Longyearbyen, kota utamanya, adalah salah satu permukiman paling utara di dunia. Dari sini wisatawan ikut tur kapal ke gletser dan bekas kota tambang, safari kereta salju, atau mencari beruang kutub, walrus, dan rusa kutub. Matahari tidak terbenam dari sekitar akhir April hingga Agustus, dan tidak terbit dari akhir Oktober hingga pertengahan Februari.',
      bestTime: 'Maret–Agustus',
      bestTimeNote: 'Maret–Mei untuk salju dan safari kereta salju dengan siang yang cepat memanjang; Juni–Agustus untuk tur kapal ke gletser di bawah matahari tengah malam. November–Januari gelap sepanjang hari.',
      days: [3, 5],
      gateway: 'Bandara Svalbard, Longyearbyen (LYR)',
      access: 'Penerbangan ke Longyearbyen dari Oslo atau Tromsø sekitar 2–3 jam. Bandara sekitar 10 menit dari kota dengan bus bandara. Tidak ada jalan antarkota; perjalanan di luar Longyearbyen dengan kapal, kereta salju, atau bersama pemandu.',
      visa: 'Perlu visa Schengen dengan izin masuk lebih dari sekali, karena penerbangan ke Svalbard lewat daratan Norwegia. Svalbard sendiri tidak termasuk Schengen dan tidak mewajibkan visa, tetapi untuk pulang kamu harus masuk kembali ke Norwegia. Cek aturan terbaru.',
      currency: 'Krone Norwegia (NOK)',
      flight: 'Transit ke Oslo (sekitar 16–20 jam), lalu penerbangan lanjutan ke Longyearbyen',
      cost: { hemat: 3000000, sedang: 6000000, nyaman: 13000000 },
      highlights: [
        { title: 'Longyearbyen', text: 'Kota kecil berumah warna-warni dengan Museum Svalbard dan bangunan Svalbard Global Seed Vault di bukit dekat bandara.' },
        { title: 'Pyramiden', text: 'Bekas kota tambang Soviet yang ditinggalkan sejak 1998, dicapai dengan kapal di musim panas atau kereta salju di musim dingin.' },
        { title: 'Gletser Nordenskiöld', text: 'Dinding es lebar di ujung fjord yang sering dikunjungi dalam tur kapal yang sama dengan Pyramiden.' },
        { title: 'Satwa Arktik', text: 'Rusa kutub Svalbard di sekitar kota, walrus dan burung laut di pesisir, dan beruang kutub di wilayah yang lebih jauh.' }
      ],
      itinerary: [
        'Tiba di Longyearbyen, Museum Svalbard dan berjalan di kota.',
        'Tur kapal ke Pyramiden dan Gletser Nordenskiöld, atau safari kereta salju di musim dingin.',
        'Pendakian atau tur anjing kereta bersama pemandu.',
        'Melihat Global Seed Vault dari luar, lalu terbang kembali.'
      ],
      tips: [
        'Di luar batas kota wajib bersama pemandu bersenjata karena risiko beruang kutub; jangan berjalan sendiri.',
        'Bawa pakaian berlapis dan tahan angin bahkan di musim panas; suhu jarang di atas 10°C.',
        'Harga makanan dan tur sangat mahal dan kuotanya terbatas; pesan tur jauh hari.'
      ],
      photo: { path: '9/9f/Evening_sun_in_Fair_Haven%2C_Svalbard.jpg', w: 5716, by: 'AWeith', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'aurora', palette: ['#0f1a33', '#23355c', '#e6ecff', '#2b3347', '#1c2233', '#e9eef5', '#5fe0a8'], sun: [300, 50] }
    },
    {
      id: 'kepulauan-faroe',
      name: 'Kepulauan Faroe',
      place: 'Kepulauan Faroe, Denmark',
      country: 'Kepulauan Faroe',
      region: 'eropa-utara',
      coords: [62.0101, -6.7716],
      categories: ['gunung', 'satwa'],
      tagline: 'Tebing hijau curam, air terjun ke laut, dan burung puffin di tengah Atlantik Utara.',
      summary: 'Kepulauan Faroe adalah 18 pulau vulkanik di Atlantik Utara, antara Islandia dan Norwegia, yang berpemerintahan sendiri di bawah Kerajaan Denmark. Lanskapnya berupa tebing hijau yang jatuh tegak ke laut, desa kecil beratap rumput, dan jalan yang menyambung pulau lewat terowongan bawah laut. Di musim panas, Pulau Mykines menjadi tempat bersarang ribuan burung puffin.',
      bestTime: 'Mei–Agustus',
      bestTimeNote: 'Siang panjang dan jalur pendakian terbuka; puffin di Mykines sekitar Mei–Agustus. Cuaca cepat berubah sepanjang tahun, dan kabut serta hujan bisa datang kapan saja.',
      days: [4, 5],
      gateway: 'Bandara Vágar (FAE)',
      access: 'Penerbangan ke Vágar dari Kopenhagen sekitar 2 jam, dan ada rute musiman dari kota Eropa lain. Tórshavn sekitar 45 menit dari bandara. Sewa mobil paling praktis karena bus antardesa jarang.',
      visa: 'Kepulauan Faroe tidak termasuk Schengen. Paspor Indonesia perlu visa yang berlaku khusus untuk Faroe, diajukan lewat kedutaan atau pusat visa Denmark; bila transit di Kopenhagen, ajukan sekaligus dengan visa Schengen. Cek aturan terbaru.',
      currency: 'Krone Faroe, setara dengan Krone Denmark (DKK) yang juga diterima',
      flight: 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam ke Kopenhagen, lalu sekitar 2 jam ke Vágar',
      cost: { hemat: 2500000, sedang: 4800000, nyaman: 10000000 },
      highlights: [
        { title: 'Gásadalur', text: 'Desa kecil di atas tebing dengan air terjun Múlafossur yang jatuh langsung ke laut.' },
        { title: 'Sørvágsvatn', text: 'Danau di atas tebing laut yang dari sudut tertentu tampak melayang di atas samudra.' },
        { title: 'Mykines', text: 'Pulau paling barat, tempat ribuan puffin bersarang di lereng rumput di musim panas.' },
        { title: 'Tórshavn', text: 'Ibu kota kecil dengan Tinganes, deretan rumah kayu beratap rumput di semenanjung pelabuhan.' }
      ],
      itinerary: [
        'Tiba di Vágar, Gásadalur dan Múlafossur, lalu ke Tórshavn.',
        'Pendakian ke tepi Sørvágsvatn.',
        'Feri ke Mykines untuk melihat puffin, bila cuaca mengizinkan.',
        'Desa Saksun dan Gjógv, lalu kembali ke bandara.'
      ],
      tips: [
        'Beberapa jalur pendakian melewati tanah pribadi dan memungut biaya; bayar dan ikuti tanda di jalur.',
        'Feri atau helikopter ke Mykines dan tiket jalurnya perlu dipesan jauh hari, dan jadwalnya sering batal karena cuaca.',
        'Bawa jaket tahan air dan sepatu mendaki; angin di tebing bisa sangat kencang, jadi jangan terlalu dekat ke tepi.'
      ],
      photo: { path: 'e/ec/M%C3%BAlafossur2.jpg', w: 5663, by: 'Ekrem Canli', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'fjord', palette: ['#a9c3d6', '#e2eaf0', '#fff3dc', '#e8eef4', '#6f9a6a', '#3f6a42', '#4f7f98'], sun: [300, 46] }
    },
    {
      id: 'greenland',
      name: 'Ilulissat, Greenland',
      place: 'Teluk Disko, Greenland',
      country: 'Greenland',
      region: 'eropa-utara',
      coords: [69.2197, -51.0986],
      categories: ['satwa', 'budaya'],
      tagline: 'Gunung es raksasa di Icefjord yang diakui UNESCO, dan paus di Teluk Disko.',
      summary: 'Ilulissat adalah kota terbesar ketiga di Greenland, di pesisir barat Teluk Disko, sekitar 250 km di utara Lingkaran Arktik. Di sebelahnya, Ilulissat Icefjord, situs Warisan Dunia UNESCO, dipenuhi gunung es yang pecah dari Sermeq Kujalleq, salah satu gletser yang bergerak paling cepat di dunia. Wisatawan bisa berjalan di jalur papan ke tepi fjord, naik perahu di antara gunung es, dan melihat paus bungkuk di musim panas.',
      bestTime: 'Juni–Agustus',
      bestTimeNote: 'Musim panas dengan matahari tengah malam, perahu di antara gunung es, dan paus. Februari–April untuk salju, kereta anjing, dan aurora.',
      days: [4, 5],
      gateway: 'Bandara Ilulissat (JAV)',
      access: 'Penerbangan dari Kopenhagen ke Nuuk atau Kangerlussuaq, lalu penerbangan domestik ke Ilulissat. Kotanya kecil dan bisa dijelajahi berjalan kaki; jalur ke Icefjord mulai sekitar 1,5 km dari pusat kota.',
      visa: 'Greenland tidak termasuk Schengen. Paspor Indonesia perlu visa yang berlaku khusus untuk Greenland, diajukan lewat kedutaan atau pusat visa Denmark, biasanya bersama visa Schengen untuk transit di Kopenhagen. Cek aturan terbaru.',
      currency: 'Krone Denmark (DKK)',
      flight: 'Transit ke Kopenhagen (sekitar 16–20 jam), lalu penerbangan ke Nuuk atau Kangerlussuaq dan lanjut ke Ilulissat',
      cost: { hemat: 3500000, sedang: 6500000, nyaman: 14000000 },
      highlights: [
        { title: 'Ilulissat Icefjord', text: 'Jalur papan dan jalur bertanda di Sermermiut ke tepi fjord yang penuh gunung es.' },
        { title: 'Perahu di antara gunung es', text: 'Tur perahu ke mulut Icefjord, paling indah saat matahari tengah malam di musim panas.' },
        { title: 'Paus di Teluk Disko', text: 'Paus bungkuk dan paus sirip yang sering terlihat dari perahu antara Juni dan September.' },
        { title: 'Kereta anjing', text: 'Perjalanan dengan kereta anjing Greenland di atas salju pada akhir musim dingin.' }
      ],
      itinerary: [
        'Tiba di Ilulissat, berjalan di kota dan pelabuhan.',
        'Jalur Sermermiut ke tepi Icefjord.',
        'Tur perahu ke gunung es dan mencari paus.',
        'Pagi bebas, lalu terbang kembali.'
      ],
      tips: [
        'Penerbangan di Greenland sering tertunda karena cuaca; sisakan satu atau dua hari cadangan sebelum penerbangan internasional.',
        'Ikuti jalur bertanda di tepi Icefjord dan jangan turun ke pantai, karena pecahan gunung es bisa menimbulkan gelombang tiba-tiba.',
        'Pesan penginapan dan tur jauh hari; pilihannya sedikit dan cepat penuh di musim panas.'
      ],
      photo: { path: 'd/d0/024_Aerial_view_of_Jakobshavn_Glacier_at_Disko_Bay_%28Greenland%29_Photo_by_Giles_Laurent.jpg', w: 5472, by: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'fjord', palette: ['#a9cbe6', '#e6f1f7', '#fff6e4', '#f2f6fa', '#8fa6b8', '#5f7488', '#4f8fb8'], sun: [320, 44] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
