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
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
