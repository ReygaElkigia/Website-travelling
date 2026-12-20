/* Destinasi di Malaysia. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var MALAYSIA = 'Bebas visa untuk kunjungan wisata singkat. Wajib mengisi Malaysia Digital Arrival Card (MDAC) sebelum tiba.';

  TRAVEL.add([
    {
      id: 'kuala-lumpur',
      name: 'Kuala Lumpur',
      place: 'Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [3.1579, 101.7116],
      categories: ['kota', 'budaya'],
      tagline: 'Menara kembar, gua kapur berkuil, dan kuliner yang akrab di lidah.',
      summary: 'Kuala Lumpur mudah dinikmati wisatawan Indonesia: bahasanya mirip, makanannya cocok, dan penerbangannya singkat. Gedung pencakar langit modern berdiri tak jauh dari bangunan kolonial dan pasar tradisional.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Hujan bisa turun kapan saja, biasanya sore hari. Juni–Agustus sedikit lebih kering.',
      days: [2, 3],
      gateway: 'Kuala Lumpur International Airport (KUL)',
      access: 'Kereta KLIA Ekspres dari bandara ke KL Sentral sekitar 30 menit. Di kota, gunakan LRT, MRT, dan monorel.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 2 jam penerbangan langsung',
      cost: { hemat: 500000, sedang: 1000000, nyaman: 2500000 },
      highlights: [
        { title: 'Menara Kembar Petronas', text: 'Naik ke jembatan penghubung dan dek observasi, atau nikmati dari taman KLCC.' },
        { title: 'Batu Caves', text: 'Tangga warna-warni menuju gua kapur dengan kuil Hindu di dalamnya.' },
        { title: 'Dataran Merdeka', text: 'Lapangan bersejarah yang dikelilingi bangunan kolonial bergaya Moor.' },
        { title: 'Jalan Alor', text: 'Jalan kuliner malam yang ramai dengan seafood dan sate.' }
      ],
      itinerary: [
        'Tiba, KLCC dan Menara Petronas, malam di Jalan Alor.',
        'Batu Caves pagi, siang Dataran Merdeka dan Pasar Seni.',
        'Belanja di Bukit Bintang, lalu pulang.'
      ],
      tips: [
        'Tiket dek observasi Petronas cepat habis; pesan daring.',
        'Di Batu Caves, kenakan pakaian yang menutup lutut (kain bisa disewa).',
        'Grab adalah cara termudah berkeliling di luar jalur kereta.'
      ],
      photo: { path: '7/74/Menara_Berkembar_Petronas%2C_Kuala_Lumpur%2C_Malaysia_%28Unsplash%29.jpg', w: 4792, by: 'Vlad Shapochnikov', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#8fb8de', '#dbe8f2', '#fff3da', '#a7b4c6', '#4d5d74', '#2f3c52', '#6d8aa6'], sun: [320, 60], landmark: 'petronas' }
    },
    {
      id: 'langkawi',
      name: 'Langkawi',
      place: 'Kedah, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [6.3500, 99.8000],
      categories: ['pantai', 'gunung', 'laut'],
      tagline: 'Pulau bebas cukai dengan jembatan langit, hutan bakau, dan pantai senja.',
      summary: 'Langkawi adalah gugusan 99 pulau di Laut Andaman dekat perbatasan Thailand, dan pulau utamanya berstatus bebas cukai. Kereta gantung naik ke Gunung Mat Cincang dan Sky Bridge yang melengkung di atas hutan, tur perahu menyusuri hutan bakau Kilim dengan elang laut, dan Pantai Cenang ramai dengan matahari terbenam dan kedai makan halal.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kering dan laut tenang. Mei–Oktober hujan lebih sering, tetapi tetap bisa dikunjungi.',
      days: [3, 4],
      gateway: 'Bandara Internasional Langkawi (LGK)',
      access: 'Penerbangan dari Kuala Lumpur sekitar 1 jam, atau feri dari Kuala Perlis atau Kuala Kedah sekitar 1–1,5 jam. Sewa mobil murah dan cara terbaik berkeliling pulau.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur, total sekitar 4–6 jam',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2800000 },
      highlights: [
        { title: 'SkyCab dan Sky Bridge', text: 'Kereta gantung curam ke puncak dan jembatan lengkung di atas jurang.' },
        { title: 'Hutan bakau Kilim', text: 'Perahu di antara bakau, gua kelelawar, dan elang laut.' },
        { title: 'Pantai Cenang', text: 'Pantai pasir putih dengan restoran dan matahari terbenam.' },
        { title: 'Tur pulau', text: 'Danau Dayang Bunting dan pantai Pulau Beras Basah.' }
      ],
      itinerary: [
        'Tiba, sore di Pantai Cenang.',
        'SkyCab, Sky Bridge, dan Air Terjun Telaga Tujuh.',
        'Tur bakau Kilim.',
        'Tur pulau, lalu pulang.'
      ],
      tips: [
        'Coklat, parfum, dan minuman lebih murah karena bebas cukai.',
        'SkyCab tutup saat angin kencang; datang pagi.',
        'Langkawi mudah digabung dengan Koh Lipe di Thailand lewat kapal.'
      ],
      photo: { path: 'b/b6/Langkawi_Sky_Bridge_%28November_2016%29.jpg', w: 7952, by: 'Engin Akyurt', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#3f6a4a', '#45b7c4', '#f6eed8', '#1f9fb6'], sun: [300, 64], peak: true }
    },
    {
      id: 'penang',
      name: 'Penang',
      place: 'Pulau Pinang, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [5.4141, 100.3288],
      categories: ['kota', 'budaya'],
      tagline: 'Ibu kota kuliner Malaysia, mural jalanan, dan rumah toko George Town.',
      summary: 'George Town di Pulau Penang adalah Situs Warisan Dunia dengan rumah toko kolonial, rumah klan Tionghoa, masjid, dan kuil India yang berdampingan. Mural jalanan bersembunyi di gang-gang, Bukit Bendera dan Kuil Kek Lok Si memberi pemandangan kota, dan pusat jajanan seperti Gurney Drive menyajikan char kway teow, nasi kandar, dan laksa asam.',
      bestTime: 'Desember–Februari',
      bestTimeNote: 'Paling kering. Sepanjang tahun panas; hujan lebat sesekali sekitar September–November.',
      days: [2, 3],
      gateway: 'Bandara Internasional Penang (PEN)',
      access: 'Ada penerbangan langsung dari beberapa kota di Indonesia, termasuk Medan. Bus Rapid Penang dan Grab murah; George Town paling enak dijelajahi jalan kaki atau sepeda.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 1 jam dari Medan, atau sekitar 2,5 jam langsung dari Jakarta',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2400000 },
      highlights: [
        { title: 'Mural George Town', text: 'Lukisan dinding dan patung besi di gang-gang kota tua.' },
        { title: 'Kuliner jajanan', text: 'Nasi kandar, char kway teow, dan cendol di pusat jajanan.' },
        { title: 'Bukit Bendera', text: 'Kereta funikular ke puncak dengan pemandangan Selat Melaka.' },
        { title: 'Kek Lok Si', text: 'Kuil Buddha terbesar di Malaysia dengan pagoda tujuh tingkat.' }
      ],
      itinerary: [
        'Tiba, jelajah mural dan Jalan Armenia, malam di pusat jajanan.',
        'Rumah Klan Khoo Kongsi, Masjid Kapitan Keling, Bukit Bendera.',
        'Kek Lok Si dan Pantai Batu Ferringhi, lalu pulang.'
      ],
      tips: [
        'Makanan halal mudah ditemukan, terutama nasi kandar dan restoran Melayu.',
        'Bawa payung; hujan tropis datang tiba-tiba.',
        'Rumah Biru Cheong Fatt Tze bisa dikunjungi dengan tur berpemandu.'
      ],
      photo: { path: 'e/e4/Georgetown%2C_Penang_in_2023_01.jpg', w: 4000, by: 'Renek78', license: 'CC0' },
      scene: { type: 'kota', palette: ['#f6c08a', '#fde6c8', '#fff3d8', '#d9b48a', '#b08a5a', '#6a4a36', '#5f8a80'], sun: [300, 70], calm: true }
    },
    {
      id: 'melaka',
      name: 'Melaka',
      place: 'Malaysia Barat',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [2.1940, 102.2490],
      categories: ['budaya', 'kota'],
      tagline: 'Kota pelabuhan bersejarah dengan jejak Portugis, Belanda, dan Peranakan.',
      summary: 'Melaka adalah kota pelabuhan yang pernah menjadi pusat Kesultanan Melaka sebelum dikuasai Portugis, Belanda, dan Inggris. Gedung Stadthuys merah Belanda, sisa benteng A Famosa, dan Jalan Jonker dengan rumah Peranakan adalah Situs Warisan Dunia. Sungai Melaka berhias mural dan lampu di malam hari, dan masakan Nyonya serta nasi ayam bola adalah kuliner khasnya.',
      bestTime: 'Desember–Februari',
      bestTimeNote: 'Paling kering. Akhir pekan dan libur sekolah sangat ramai.',
      days: [1, 2],
      gateway: 'Kuala Lumpur International Airport (KUL)',
      access: 'Bus dari Terminal Bersepadu Selatan atau bandara KLIA ke Melaka sekitar 2 jam. Ada juga feri dari Dumai di Riau.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 2 jam penerbangan langsung ke Kuala Lumpur',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Stadthuys dan Christ Church', text: 'Gedung merah peninggalan Belanda di Dataran Merah.' },
        { title: 'Jalan Jonker', text: 'Toko antik, rumah Peranakan, dan pasar malam akhir pekan.' },
        { title: 'Pelayaran Sungai Melaka', text: 'Perahu menyusuri sungai berhias mural dan lampu.' },
        { title: 'Masjid Selat Melaka', text: 'Masjid terapung yang indah saat matahari terbenam.' }
      ],
      itinerary: [
        'Bus dari Kuala Lumpur, Dataran Merah, A Famosa, Bukit St. Paul.',
        'Jalan Jonker, pelayaran sungai saat malam.',
        'Masjid Selat Melaka, lalu kembali ke Kuala Lumpur.'
      ],
      tips: [
        'Coba nasi ayam bola dan cendol gula Melaka.',
        'Pasar malam Jonker hanya buka Jumat hingga Minggu.',
        'Becak hias warna-warni ada di mana-mana; sepakati tarif lebih dulu.'
      ],
      photo: { path: 'f/f5/A_Famosa_Melaka.JPG', w: 1600, by: 'T0lk', license: 'Domain publik' },
      scene: { type: 'kota', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#b8604a', '#8a3a2a', '#5a2a20', '#5f8a80'], sun: [300, 64], calm: true }
    },
    {
      id: 'cameron-highlands',
      name: 'Cameron Highlands',
      place: 'Pahang, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [4.4718, 101.3765],
      categories: ['gunung'],
      tagline: 'Kebun teh bergelombang, udara sejuk, dan hutan berlumut di dataran tinggi.',
      summary: 'Cameron Highlands adalah dataran tinggi sejuk di Pahang yang dikembangkan Inggris sebagai tempat peristirahatan. Bukit-bukitnya tertutup kebun teh hijau yang rapi, hutan berlumut di Gunung Brinchang diselimuti kabut, dan kebun stroberi serta sayur ada di mana-mana. Suhu siang sekitar 20°C membuatnya tempat favorit melepas panas.',
      bestTime: 'Maret–September',
      bestTimeNote: 'Lebih kering. Oktober–Desember hujan lebih sering; kabut bisa datang kapan saja.',
      days: [2, 3],
      gateway: 'Kuala Lumpur International Airport (KUL)',
      access: 'Bus dari Kuala Lumpur ke Tanah Rata sekitar 4 jam lewat jalan berkelok. Taksi atau tur Land Rover untuk ke kebun teh.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 2 jam penerbangan langsung ke Kuala Lumpur, lalu perjalanan darat',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Kebun Teh BOH Sungei Palas', text: 'Kebun teh di lereng dengan kafe dan pemandangan lembah.' },
        { title: 'Hutan Lumut', text: 'Jalan papan di hutan berkabut penuh lumut dan anggrek.' },
        { title: 'Kebun stroberi', text: 'Memetik stroberi dan mencoba scone dengan selai.' },
        { title: 'Jalur trekking', text: 'Jalur hutan berpenomoran di sekitar Tanah Rata.' }
      ],
      itinerary: [
        'Bus dari Kuala Lumpur, sore di Tanah Rata.',
        'Tur Land Rover ke kebun teh, Hutan Lumut, dan kebun stroberi.',
        'Trekking pagi, lalu kembali.'
      ],
      tips: [
        'Bawa jaket tipis; malam bisa sekitar 15°C.',
        'Minum obat antimabuk sebelum perjalanan bus.',
        'Kebun teh biasanya tutup di hari Senin; cek jadwal.'
      ],
      photo: { path: 'e/e6/Mawar_Tepian_Desa_1.jpg', w: 3509, by: 'Slleong', license: 'CC0' },
      scene: { type: 'sawah', palette: ['#c9d6e2', '#eef2f4', '#fff6ea', '#7fa36a', '#5f8a4a', '#3f6a32', '#9fc46a'], sun: [80, 56], palms: false }
    },
    {
      id: 'kinabalu',
      name: 'Kota Kinabalu & Gunung Kinabalu',
      place: 'Sabah, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [6.0753, 116.5583],
      categories: ['gunung', 'pantai', 'laut'],
      tagline: 'Puncak tertinggi Malaysia, pulau-pulau di depan kota, dan senja di Kalimantan.',
      summary: 'Kota Kinabalu adalah ibu kota Sabah di ujung utara Kalimantan. Di depannya, pulau-pulau Taman Tunku Abdul Rahman bisa dicapai dalam 15 menit dengan perahu, dan matahari terbenamnya terkenal indah. Dua jam ke pedalaman, Gunung Kinabalu setinggi 4.095 m adalah Situs Warisan Dunia, didaki dalam dua hari dengan menginap di pondok dekat puncak.',
      bestTime: 'Maret–September',
      bestTimeNote: 'Lebih kering, cocok untuk mendaki. November–Februari hujan lebih sering.',
      days: [4, 5],
      gateway: 'Bandara Internasional Kota Kinabalu (BKI)',
      access: 'Penerbangan dari Kuala Lumpur sekitar 2,5 jam. Bus atau mobil ke Taman Kinabalu sekitar 2 jam. Perahu ke pulau dari Jesselton Point.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Sabah punya pemeriksaan imigrasi sendiri, termasuk bila datang dari Semenanjung Malaysia; bawa paspor.',
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur, atau langsung dari beberapa kota; total sekitar 3,5–7 jam',
      cost: { hemat: 450000, sedang: 1100000, nyaman: 3000000 },
      highlights: [
        { title: 'Mendaki Gunung Kinabalu', text: 'Pendakian dua hari ke Low’s Peak untuk matahari terbit di atas awan.' },
        { title: 'Taman Tunku Abdul Rahman', text: 'Pulau Sapi dan Manukan untuk snorkeling dan pantai.' },
        { title: 'Pasar Filipina', text: 'Pasar malam seafood dan kerajinan di tepi laut.' },
        { title: 'Kebun teh Sabah dan Poring', text: 'Jembatan kanopi dan pemandian air panas di kaki gunung.' }
      ],
      itinerary: [
        'Tiba, senja dan pasar malam di tepi laut.',
        'Perahu ke Pulau Sapi dan Manukan.',
        'Ke Taman Kinabalu, mulai pendakian ke Laban Rata.',
        'Puncak saat fajar, turun.',
        'Poring atau kota, lalu pulang.'
      ],
      tips: [
        'Izin dan pondok pendakian Kinabalu terbatas; pesan berbulan-bulan sebelumnya lewat operator resmi.',
        'Pemandu wajib untuk mendaki gunung.',
        'Sabah adalah gerbang ke Sipadan dan Sepilok.'
      ],
      photo: { path: '2/27/Morning_view_of_Mount_Kinabalu_in_Malaysia%2C_with_its_peak_clearly_visible.jpg', w: 3543, by: 'Anton Zelenov', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#8a9aa8', '#5f7a6a', '#3a5a42', '#4fa0b0'], sun: [300, 64], calm: true }
    },
    {
      id: 'semporna-sipadan',
      name: 'Semporna & Sipadan',
      place: 'Sabah, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [4.1150, 118.6280],
      categories: ['laut', 'pantai'],
      tagline: 'Salah satu titik selam terbaik di dunia, rumah suku Bajau di atas laut.',
      summary: 'Pulau Sipadan di lepas pantai Semporna adalah legenda di dunia selam: dinding karang yang turun 600 m, gerombolan barakuda, kura-kura di setiap penyelaman, dan hiu karang. Jumlah penyelam per hari dibatasi ketat. Pulau-pulau sekitarnya seperti Mabul, Kapalai, dan Mataking punya resor di atas air, dan suku Bajau hidup di rumah panggung serta perahu di laut sekitar.',
      bestTime: 'April–September',
      bestTimeNote: 'Laut tenang dan jarak pandang terbaik. Bisa diselami sepanjang tahun.',
      days: [4, 6],
      gateway: 'Bandara Tawau (TWU)',
      access: 'Penerbangan dari Kota Kinabalu atau Kuala Lumpur ke Tawau, lalu mobil sekitar 1 jam ke Semporna. Perahu ke Mabul sekitar 45 menit.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Sabah punya pemeriksaan imigrasi sendiri; bawa paspor.',
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur atau Kota Kinabalu, total sekitar 6–9 jam',
      cost: { hemat: 700000, sedang: 1600000, nyaman: 4500000 },
      highlights: [
        { title: 'Barracuda Point Sipadan', text: 'Pusaran barakuda dan hiu di dinding karang.' },
        { title: 'Selam lumpur Mabul', text: 'Makhluk kecil langka seperti kuda laut dan gurita.' },
        { title: 'Pulau Bohey Dulang', text: 'Pendakian ke bukit dengan pemandangan laguna toska.' },
        { title: 'Desa Bajau', text: 'Rumah panggung dan perahu lepa di tengah laut.' }
      ],
      itinerary: [
        'Tiba di Tawau, lanjut ke Semporna.',
        'Perahu ke Mabul, selam pertama.',
        'Selam di Sipadan dengan izin harian.',
        'Bohey Dulang dan pulau sekitar.',
        'Kembali ke Tawau.'
      ],
      tips: [
        'Izin selam Sipadan terbatas sekitar 120 orang per hari; pesan lewat resor atau operator jauh hari.',
        'Penyelam perlu sertifikat Advanced atau pengalaman cukup untuk Sipadan.',
        'Cek imbauan perjalanan terbaru untuk pesisir timur Sabah.'
      ],
      photo: { path: '0/01/Jack_fish_and_reef_sharks.jpg', w: 7359, by: 'Avoini', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'laut', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#2f8aa8', '#1f6a8a', '#0f4a6a', '#45c3c9'], sun: [80, 52] }
    },
    {
      id: 'kuching',
      name: 'Kuching',
      place: 'Sarawak, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [1.5535, 110.3593],
      categories: ['kota', 'satwa', 'budaya'],
      tagline: 'Kota tepi sungai yang santai, orang utan Semenggoh, dan bekantan Bako.',
      summary: 'Kuching adalah ibu kota Sarawak yang tenang dengan tepian Sungai Sarawak, rumah toko tua, dan pasar. Dari sini mudah menuju Pusat Satwa Semenggoh untuk melihat orang utan semi-liar, Taman Nasional Bako dengan bekantan dan pantai tebing, serta Desa Budaya Sarawak yang menampilkan rumah panjang suku Dayak.',
      bestTime: 'April–September',
      bestTimeNote: 'Lebih kering. November–Februari musim hujan lebat. Festival Musik Hutan Hujan setiap Juli.',
      days: [3, 4],
      gateway: 'Bandara Internasional Kuching (KCH)',
      access: 'Penerbangan dari Kuala Lumpur sekitar 1,5 jam; ada juga bus dari Pontianak sekitar 9 jam. Semenggoh sekitar 40 menit dari kota; Bako sekitar 1 jam termasuk perahu.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Sarawak punya pemeriksaan imigrasi sendiri; bawa paspor.',
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur, atau langsung dari Jakarta di jadwal tertentu; total sekitar 2–6 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2400000 },
      highlights: [
        { title: 'Semenggoh', text: 'Orang utan semi-liar datang saat jam makan pagi dan sore.' },
        { title: 'Taman Nasional Bako', text: 'Bekantan, babi berjanggut, dan jalur hutan ke pantai tebing.' },
        { title: 'Waterfront Kuching', text: 'Tepi sungai dengan Gedung DUN dan perahu tambang.' },
        { title: 'Desa Budaya Sarawak', text: 'Rumah panjang dan pertunjukan tari suku-suku Sarawak.' }
      ],
      itinerary: [
        'Tiba, sore di Waterfront dan Jalan India.',
        'Semenggoh pagi, Desa Budaya Sarawak sore.',
        'Taman Nasional Bako seharian.',
        'Pasar dan laksa Sarawak, lalu pulang.'
      ],
      tips: [
        'Orang utan Semenggoh tidak selalu muncul, terutama di musim buah.',
        'Perahu ke Bako bergantung pasang surut; berangkat pagi.',
        'Coba laksa Sarawak dan kolo mee.'
      ],
      photo: { path: '1/1c/Kuching_Sarawak_Dewan-Undangan-Negeri-Sarawak-01.jpg', w: 6556, by: 'CEphoto, Uwe Aranas', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'hutan', palette: ['#b9d0c6', '#e6eee8', '#f6f2e4', '#5f7a52', '#3f5a36', '#26402a', '#7f9a6a'], sun: [80, 56] }
    },
    {
      id: 'taman-negara',
      name: 'Taman Negara',
      place: 'Pahang, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [4.3860, 102.4020],
      categories: ['satwa', 'gunung'],
      tagline: 'Hutan hujan berusia 130 juta tahun dengan jembatan kanopi dan sungai.',
      summary: 'Taman Negara adalah taman nasional tertua dan terluas di Semenanjung Malaysia, melindungi hutan hujan yang diyakini salah satu tertua di dunia. Dari desa Kuala Tahan, pengunjung menyeberang sungai ke jalur hutan, berjalan di jembatan kanopi tinggi, naik perahu di jeram, dan mengunjungi suku Orang Asli Batek.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Lebih kering. November–Februari musim hujan; sebagian jalur ditutup.',
      days: [2, 3],
      gateway: 'Kuala Lumpur International Airport (KUL)',
      access: 'Bus dari Kuala Lumpur ke Jerantut lalu perahu sekitar 3 jam ke Kuala Tahan, atau bus langsung sekitar 4–5 jam.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 2 jam penerbangan langsung ke Kuala Lumpur, lalu perjalanan darat',
      cost: { hemat: 400000, sedang: 850000, nyaman: 2000000 },
      highlights: [
        { title: 'Jembatan kanopi', text: 'Jembatan gantung sepanjang 500 m di atas tajuk hutan.' },
        { title: 'Bukit Teresek', text: 'Pendakian singkat ke titik pandang di atas hutan.' },
        { title: 'Perahu jeram Lata Berkoh', text: 'Perahu menyusuri sungai ke jeram dan kolam renang alami.' },
        { title: 'Safari malam', text: 'Mencari tarsius, serangga, dan satwa nokturnal.' }
      ],
      itinerary: [
        'Perjalanan dan perahu ke Kuala Tahan, safari malam.',
        'Jembatan kanopi, Bukit Teresek, perahu ke Lata Berkoh.',
        'Desa Orang Asli, lalu kembali ke Kuala Lumpur.'
      ],
      tips: [
        'Pakai kaus kaki antipacet, terutama setelah hujan.',
        'Bawa senter untuk jalur malam.',
        'Ambil perahu dari Kuala Tembeling untuk pengalaman sungai yang lebih seru.'
      ],
      photo: { path: '8/8a/Teresek_Hill_-_Taman_Negara_National_Park_-_Malaysia.JPG', w: 2560, by: 'Ldc', license: 'Domain publik' },
      scene: { type: 'hutan', palette: ['#b9d0d6', '#e6eee8', '#f6f2e4', '#4f7a52', '#2f5a36', '#1f402a', '#6f9a7a'], sun: [300, 56] }
    },
    {
      id: 'perhentian-redang',
      name: 'Pulau Perhentian & Redang',
      place: 'Terengganu, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [5.9050, 102.7450],
      categories: ['pantai', 'laut'],
      tagline: 'Pulau-pulau berair bening di pantai timur Malaysia, dengan penyu dan hiu karang.',
      summary: 'Perhentian dan Redang adalah pulau-pulau di Laut Cina Selatan yang terkenal dengan air bening dan pasir putih. Perhentian Kecil cocok bagi pelancong ransel dan penyelam pemula, Perhentian Besar lebih tenang untuk keluarga, dan Redang punya resor dengan pantai yang memukau. Snorkeling bersama penyu dan hiu karang kecil sangat umum di sini.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Musim teduh. November–Februari musim angin timur laut; kebanyakan resor dan kapal tidak beroperasi.',
      days: [3, 4],
      gateway: 'Bandara Kota Bharu (KBR) atau Kuala Terengganu (TGG)',
      access: 'Dari Kota Bharu ke dermaga Kuala Besut sekitar 1 jam, lalu kapal cepat 30–45 menit ke Perhentian. Redang dari Merang atau Kuala Terengganu.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur, total sekitar 5–7 jam',
      cost: { hemat: 450000, sedang: 1100000, nyaman: 3000000 },
      highlights: [
        { title: 'Snorkeling bersama penyu', text: 'Penyu hijau yang makan lamun di Turtle Point.' },
        { title: 'Shark Point', text: 'Hiu karang sirip hitam kecil di perairan dangkal.' },
        { title: 'Long Beach', text: 'Pantai paling ramai di Perhentian Kecil dengan kafe dan malam santai.' },
        { title: 'Pantai Pasir Panjang Redang', text: 'Pasir putih halus dan air seperti kolam.' }
      ],
      itinerary: [
        'Kapal dari Kuala Besut, sore di pantai.',
        'Tur snorkeling setengah hari.',
        'Menyelam atau jalan hutan ke pantai lain.',
        'Kembali ke daratan.'
      ],
      tips: [
        'Tidak ada ATM di Perhentian; bawa uang tunai.',
        'Terengganu cukup konservatif; berpakaian sopan di luar pantai.',
        'Bayar biaya taman laut di dermaga sebelum berangkat.'
      ],
      photo: { path: '6/6e/October_2025_on_Perhentian_Kecil_04.jpg', w: 4000, by: 'Renek78', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8fd3ee', '#e2f6f6', '#fff6da', '#3f7a52', '#45c3c9', '#fbf8f0', '#1fb0c8'], sun: [80, 52] }
    },
    {
      id: 'ipoh',
      name: 'Ipoh',
      place: 'Perak, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [4.5975, 101.0901],
      categories: ['kota', 'budaya'],
      tagline: 'Kota timah dengan kuil di dalam gua kapur, mural, dan kopi putih.',
      summary: 'Ipoh adalah kota yang tumbuh dari tambang timah dan kini terkenal dengan kota tuanya yang penuh mural, kuliner, dan kopi putih. Di sekitarnya, bukit-bukit kapur menyembunyikan kuil Buddha di dalam gua seperti Sam Poh Tong dan Perak Tong, serta Gua Tempurung yang bisa dijelajahi. Ipoh mudah dicapai dengan kereta cepat dari Kuala Lumpur.',
      bestTime: 'Desember–Februari, Juni–Agustus',
      bestTimeNote: 'Relatif kering. Sepanjang tahun hangat dengan hujan sore sesekali.',
      days: [1, 2],
      gateway: 'Kuala Lumpur International Airport (KUL) atau Bandara Sultan Azlan Shah (IPH)',
      access: 'Kereta ETS dari KL Sentral ke Ipoh sekitar 2–2,5 jam. Grab untuk ke kuil gua.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 2 jam penerbangan langsung ke Kuala Lumpur, lalu kereta',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Kota Tua Ipoh', text: 'Mural, Concubine Lane, dan rumah toko kolonial.' },
        { title: 'Kuil gua', text: 'Kuil Buddha di dalam bukit kapur di Sam Poh Tong dan Kek Lok Tong.' },
        { title: 'Kopi putih', text: 'Kopi khas Ipoh di kedai kopi tua.' },
        { title: 'Gua Tempurung', text: 'Gua kapur besar dengan tur sungai bawah tanah.' }
      ],
      itinerary: [
        'Kereta dari Kuala Lumpur, Kota Tua dan Concubine Lane.',
        'Kuil gua, lalu kembali ke Kuala Lumpur.'
      ],
      tips: [
        'Banyak kedai kopi tua tidak halal; tanyakan bila ragu.',
        'Pesan tiket kereta ETS lebih awal untuk akhir pekan.',
        'Ipoh bisa disinggahi dalam perjalanan ke Cameron Highlands atau Penang.'
      ],
      photo: { path: '2/24/Hills_around_Ipoh_%282%29.jpg', w: 2560, by: 'Johnwxh30', license: 'Domain publik' },
      scene: { type: 'karst', palette: ['#c3d6d3', '#eef1ea', '#fbf3df', '#9fb7a9', '#6d8f7c', '#3f604f', '#8a9a7a'], sun: [80, 60] }
    },
    {
      id: 'tioman',
      name: 'Pulau Tioman',
      place: 'Pahang, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [2.8000, 104.1660],
      categories: ['pantai', 'laut', 'gunung'],
      tagline: 'Pulau bebas cukai berhutan lebat dengan dua puncak granit dan terumbu karang.',
      summary: 'Pulau Tioman di lepas pantai timur Pahang ditutupi hutan hujan dengan puncak granit kembar Nenek Semukut. Desa-desa kecil seperti Salang, ABC, dan Juara punya pantai tenang, terumbu karang dekat pantai, dan suasana santai. Pulau ini juga bebas cukai.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Musim teduh. November–Februari ombak besar dan kapal jarang.',
      days: [3, 4],
      gateway: 'Kuala Lumpur International Airport (KUL) atau Changi (SIN)',
      access: 'Bus ke Mersing sekitar 5–6 jam dari Kuala Lumpur atau 3 jam dari Singapura, lalu feri 1,5–2 jam.',
      visa: MALAYSIA,
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Sekitar 2 jam penerbangan langsung ke Kuala Lumpur atau Singapura, lalu perjalanan darat dan feri',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2600000 },
      highlights: [
        { title: 'Snorkeling Pulau Renggis', text: 'Penyu dan hiu karang di dekat pantai.' },
        { title: 'Jalur hutan Tekek–Juara', text: 'Melintasi hutan dari pantai barat ke timur.' },
        { title: 'Air Terjun Asah', text: 'Air terjun di selatan pulau yang dicapai dengan perahu.' },
        { title: 'Pantai Juara', text: 'Pantai sepi di sisi timur dengan pusat konservasi penyu.' }
      ],
      itinerary: [
        'Bus dan feri dari Kuala Lumpur atau Singapura.',
        'Snorkeling dan pantai di Salang.',
        'Trekking ke Juara.',
        'Kembali ke daratan.'
      ],
      tips: [
        'Jadwal feri bergantung pasang surut; cek sebelum berangkat.',
        'Bawa uang tunai; ATM hanya di Tekek.',
        'Pakai pakaian sopan di desa.'
      ],
      photo: { path: 'f/f7/The_view_from_Air_Batang_Bay_jetty%2C_Tioman.jpg', w: 2592, by: 'Jake.sparrow22', license: 'Domain publik' },
      scene: { type: 'granit', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#9aa8a0', '#4f7a5a', '#2f4a36', '#1f9fb6'], sun: [300, 56] }
    },
    {
      id: 'mulu',
      name: 'Gunung Mulu',
      place: 'Sarawak, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [4.0480, 114.8130],
      categories: ['gunung', 'satwa'],
      tagline: 'Gua-gua raksasa, jutaan kelelawar senja, dan menara batu runcing Pinnacles.',
      summary: 'Taman Nasional Gunung Mulu di pedalaman Sarawak adalah Situs Warisan Dunia dengan sistem gua terbesar di dunia. Rongga Sarawak cukup besar untuk menampung beberapa pesawat, Gua Rusa melepaskan jutaan kelelawar setiap senja, dan Pinnacles adalah hutan batu kapur runcing yang dicapai dengan pendakian berat. Taman ini hanya bisa dicapai dengan pesawat kecil atau perahu.',
      bestTime: 'Maret–September',
      bestTimeNote: 'Lebih kering. Hujan bisa turun sepanjang tahun; Pinnacles paling aman saat kering.',
      days: [3, 4],
      gateway: 'Bandara Mulu (MZV)',
      access: 'Penerbangan dari Miri, Kuching, atau Kota Kinabalu. Penginapan ada di dalam dan dekat taman.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Sarawak punya pemeriksaan imigrasi sendiri; bawa paspor.',
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur dan Miri, total sekitar 8–12 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3500000 },
      highlights: [
        { title: 'Gua Rusa dan Gua Langs', text: 'Lorong gua raksasa dan formasi batu yang menawan.' },
        { title: 'Kelelawar senja', text: 'Jutaan kelelawar keluar dari gua seperti asap berpilin.' },
        { title: 'Pinnacles', text: 'Menara batu kapur setinggi 45 m, pendakian tiga hari.' },
        { title: 'Jalan kanopi', text: 'Jembatan gantung panjang di atas hutan hujan.' }
      ],
      itinerary: [
        'Tiba, Gua Rusa dan kelelawar senja.',
        'Gua Angin dan Gua Air Jernih dengan perahu.',
        'Jalan kanopi dan safari malam.',
        'Pulang, atau lanjut pendakian Pinnacles.'
      ],
      tips: [
        'Tur gua wajib dengan pemandu taman; pesan daring.',
        'Pendakian Pinnacles sangat curam dan perlu kebugaran baik.',
        'Kursi pesawat ke Mulu terbatas; pesan jauh hari.'
      ],
      photo: { path: '8/88/Deer_Cave_Entrance.jpg', w: 4000, by: 'Bernard Dupont', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'karst', palette: ['#b9d0c6', '#e6eee8', '#f6f2e4', '#4f7a52', '#3f6a42', '#26402a', '#5f9a8a'], sun: [80, 56] }
    },
    {
      id: 'sepilok-kinabatangan',
      name: 'Sepilok & Kinabatangan',
      place: 'Sabah, Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      coords: [5.8640, 117.9500],
      categories: ['satwa'],
      tagline: 'Orang utan, beruang madu, dan bekantan di sungai hutan Kalimantan.',
      summary: 'Di dekat Sandakan, Pusat Rehabilitasi Orang Utan Sepilok merawat orang utan yatim sebelum dilepas ke hutan, dan Pusat Konservasi Beruang Madu ada di sebelahnya. Beberapa jam ke selatan, Sungai Kinabatangan adalah salah satu tempat terbaik di Asia untuk melihat satwa liar dari perahu: bekantan, gajah kerdil Kalimantan, rangkong, dan buaya.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Lebih kering. Gajah sering terlihat di sepanjang sungai sekitar Maret–Juli.',
      days: [3, 4],
      gateway: 'Bandara Sandakan (SDK)',
      access: 'Penerbangan dari Kota Kinabalu atau Kuala Lumpur ke Sandakan. Sepilok sekitar 30 menit dari bandara; Kinabatangan sekitar 2,5 jam.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Sabah punya pemeriksaan imigrasi sendiri; bawa paspor.',
      currency: 'Ringgit Malaysia (MYR)',
      flight: 'Transit lewat Kuala Lumpur atau Kota Kinabalu, total sekitar 6–9 jam',
      cost: { hemat: 600000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'Orang utan Sepilok', text: 'Jam makan di panggung hutan dan anak orang utan di ruang pembibitan.' },
        { title: 'Beruang madu', text: 'Beruang terkecil di dunia di pusat konservasi.' },
        { title: 'Safari sungai Kinabatangan', text: 'Perahu saat fajar dan senja untuk melihat bekantan dan gajah.' },
        { title: 'Gua Gomantong', text: 'Gua tempat panen sarang burung walet.' }
      ],
      itinerary: [
        'Tiba di Sandakan, Sepilok sore.',
        'Sepilok pagi dan beruang madu, lanjut ke Kinabatangan, safari senja.',
        'Safari pagi dan malam di sungai.',
        'Kembali ke Sandakan.'
      ],
      tips: [
        'Pilih penginapan di tepi Sungai Kinabatangan yang menyertakan safari perahu.',
        'Bawa teropong dan obat nyamuk.',
        'Jangan memakai parfum di dekat orang utan; jaga jarak.'
      ],
      photo: { path: '1/1a/Sukau_Sabah_Malaysia_Kinabatangan-River-at-Sukau-01.jpg', w: 5434, by: 'CEphoto, Uwe Aranas', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'hutan', palette: ['#c9c6b0', '#eeead8', '#fff4e0', '#6f8a52', '#4f6a36', '#2f4a26', '#9a8a5a'], sun: [300, 64] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
