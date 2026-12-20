/* Destinasi di Asia (di luar Indonesia).
 * visa: ketentuan umum untuk pemegang paspor Indonesia; selalu cek aturan terbaru di kedutaan/situs resmi.
 * flight: perkiraan lama penerbangan dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  TRAVEL.add([
    {
      id: 'singapura',
      name: 'Singapura',
      place: 'Singapura',
      country: 'Singapura',
      region: 'asia-tenggara',
      coords: [1.2834, 103.8607],
      categories: ['kota'],
      tagline: 'Kota taman yang rapi, dengan kuliner dari seluruh Asia.',
      summary: 'Negara kota yang ringkas dan sangat mudah dijelajahi. Dalam beberapa hari kamu bisa berpindah dari taman futuristik ke kampung etnis, lalu makan malam di pusat jajanan hawker yang murah meriah.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Panas dan lembap sepanjang tahun; Februari–April biasanya lebih kering.',
      days: [2, 3],
      gateway: 'Bandara Changi (SIN)',
      access: 'MRT dari Changi langsung ke pusat kota. Kartu bank contactless bisa dipakai untuk naik MRT dan bus.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Wajib mengisi SG Arrival Card daring sebelum tiba.',
      currency: 'Dolar Singapura (SGD)',
      flight: 'Sekitar 2 jam penerbangan langsung',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Gardens by the Bay', text: 'Pohon-pohon raksasa Supertree dan pertunjukan lampu gratis di malam hari.' },
        { title: 'Marina Bay', text: 'Jalan kaki di tepi teluk dengan Merlion dan pemandangan gedung-gedung ikonik.' },
        { title: 'Chinatown, Little India, Kampong Glam', text: 'Kuil, masjid, dan toko-toko tua yang berdampingan.' },
        { title: 'Pusat jajanan hawker', text: 'Nasi ayam, laksa, dan sate di Maxwell, Lau Pa Sat, atau Old Airport Road.' }
      ],
      itinerary: [
        'Tiba, Marina Bay dan Gardens by the Bay sampai pertunjukan lampu.',
        'Chinatown, Little India, Kampong Glam, makan malam di hawker.',
        'Sentosa atau Kebun Raya Singapura, lalu pulang.'
      ],
      tips: [
        'Dilarang membawa permen karet dan merokok di sembarang tempat; dendanya tinggi.',
        'Air keran aman diminum. Bawa botol sendiri.',
        'Makan di hawker jauh lebih hemat dibanding restoran.'
      ],
      photo: { path: '0/0a/Marina_Bay_Sands%2C_Singapore_%28Unsplash%29.jpg', w: 5760, by: 'Lily Lvnatikk', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2a98a', '#fbd8c4', '#fff0dc', '#9aa3b8', '#3c4a66', '#26324a', '#4b6a8c'], sun: [80, 70], landmark: 'mbs', water: true }
    },
    {
      id: 'siem-reap',
      name: 'Siem Reap & Angkor',
      place: 'Kamboja',
      country: 'Kamboja',
      region: 'asia-tenggara',
      coords: [13.3633, 103.8564],
      categories: ['budaya'],
      tagline: 'Matahari terbit di balik menara Angkor Wat.',
      summary: 'Siem Reap adalah gerbang ke Taman Arkeologi Angkor, bekas pusat Kerajaan Khmer dengan ratusan candi. Angkor Wat adalah monumen keagamaan terbesar di dunia, sementara Ta Prohm dibiarkan dililit akar pohon raksasa.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Musim kemarau dan lebih sejuk. April–Mei sangat panas.',
      days: [3, 3],
      gateway: 'Bandara Internasional Siem Reap–Angkor (SAI)',
      access: 'Transit di Kuala Lumpur, Bangkok, atau Singapura. Di Siem Reap, sewa tuk-tuk dengan sopir untuk berkeliling candi.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Riel Kamboja (KHR); dolar AS diterima luas',
      flight: 'Transit, total sekitar 5–7 jam',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2500000 },
      highlights: [
        { title: 'Angkor Wat', text: 'Datang sebelum subuh untuk melihat menara-menaranya terpantul di kolam.' },
        { title: 'Bayon', text: 'Candi dengan ratusan wajah batu yang tersenyum.' },
        { title: 'Ta Prohm', text: 'Reruntuhan yang dililit akar pohon raksasa.' },
        { title: 'Pub Street', text: 'Pusat makan malam dan pasar malam di kota Siem Reap.' }
      ],
      itinerary: [
        'Tiba, sore ke pasar lama dan Pub Street.',
        'Subuh di Angkor Wat, lanjut Angkor Thom, Bayon, dan Ta Prohm.',
        'Banteay Srei dan candi-candi luar, lalu pulang.'
      ],
      tips: [
        'Beli tiket Angkor resmi (Angkor Pass); pilihan 1, 3, atau 7 hari.',
        'Pakaian harus menutup bahu dan lutut untuk masuk area suci.',
        'Bawa banyak air dan topi; area candi luas dan terik.'
      ],
      photo: { path: 'd/da/Cristian_Moscoso_2014_%28Unsplash%29.jpg', w: 4608, by: 'Cristian Moscoso', license: 'CC0' },
      scene: { type: 'angkor', palette: ['#f3a37c', '#fbd7b8', '#fff0d2', '#a58a74', '#5f4a3d', '#3a2c24', '#c9876a'], sun: [200, 95] }
    },
    {
      id: 'palawan',
      name: 'El Nido, Palawan',
      place: 'Filipina',
      country: 'Filipina',
      region: 'asia-tenggara',
      coords: [11.1784, 119.3930],
      categories: ['pantai', 'laut'],
      tagline: 'Laguna tersembunyi di balik tebing kapur hitam.',
      summary: 'El Nido di ujung utara Palawan terkenal dengan tebing kapur yang menjulang dari laut biru toska. Tur perahu harian membawa pengunjung ke laguna, pantai kecil, dan titik snorkeling di Teluk Bacuit.',
      bestTime: 'Desember–Mei',
      bestTimeNote: 'Musim kemarau, laut tenang untuk tur perahu.',
      days: [4, 5],
      gateway: 'Bandara El Nido (ENI) atau Puerto Princesa (PPS)',
      access: 'Terbang ke Manila, lalu penerbangan domestik ke El Nido, atau ke Puerto Princesa lalu van sekitar 5–6 jam.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Wajib mengisi eTravel daring sebelum tiba.',
      currency: 'Peso Filipina (PHP)',
      flight: 'Sekitar 4,5 jam ke Manila, ditambah penerbangan domestik',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Big Lagoon dan Small Lagoon', text: 'Kayak masuk ke laguna berair hijau di antara tebing.' },
        { title: 'Island hopping', text: 'Tur A sampai D ke pantai, gua, dan titik snorkeling berbeda.' },
        { title: 'Nacpan Beach', text: 'Pantai pasir panjang yang tenang di utara kota.' },
        { title: 'Puncak Taraw', text: 'Pendakian pendek tapi curam dengan pemandangan teluk.' }
      ],
      itinerary: [
        'Terbang ke Manila, lanjut ke El Nido.',
        'Tur A: Big Lagoon, Small Lagoon, Secret Lagoon.',
        'Tur C: pantai tersembunyi dan snorkeling.',
        'Santai di Nacpan Beach.',
        'Pulang.'
      ],
      tips: [
        'Ada biaya lingkungan untuk masuk kawasan; bayar sekali, simpan bukti untuk semua tur.',
        'Kuota kayak di laguna terbatas; pesan tur sehari sebelumnya.',
        'Listrik dan sinyal kadang terputus; bawa power bank.'
      ],
      photo: { path: '2/25/El_Nido_%28Unsplash%29.jpg', w: 5170, by: 'MC Guisona', license: 'CC0' },
      scene: { type: 'karst', palette: ['#86d0e8', '#e0f5f4', '#fff6d6', '#4f6f66', '#35504a', '#1f3530', '#15b3b0'], sun: [90, 60] }
    },
    {
      id: 'hong-kong',
      name: 'Hong Kong',
      place: 'Hong Kong',
      country: 'Hong Kong',
      region: 'asia-timur',
      coords: [22.2934, 114.1694],
      categories: ['kota'],
      tagline: 'Gedung-gedung rapat di antara pelabuhan dan bukit hijau.',
      summary: 'Hong Kong adalah kota yang vertikal dan padat, tapi tiga perempat wilayahnya justru berupa bukit dan taman. Feri Star Ferry yang melintasi Victoria Harbour adalah salah satu wisata termurah dan terindah di kota ini.',
      bestTime: 'Oktober–Desember',
      bestTimeNote: 'Sejuk, kering, dan cerah. Juni–September panas, lembap, dan musim topan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Hong Kong (HKG)',
      access: 'Airport Express ke Central sekitar 25 menit. Kartu Octopus untuk MTR, bus, trem, dan feri.',
      visa: 'Bebas visa untuk kunjungan wisata singkat.',
      currency: 'Dolar Hong Kong (HKD)',
      flight: 'Sekitar 4,5–5 jam penerbangan langsung',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 4800000 },
      highlights: [
        { title: 'Victoria Peak', text: 'Naik Peak Tram untuk melihat gedung-gedung dan pelabuhan dari atas.' },
        { title: 'Star Ferry', text: 'Menyeberang Victoria Harbour antara Tsim Sha Tsui dan Central.' },
        { title: 'Dim sum', text: 'Sarapan dim sum di kedai tua atau restoran berbintang yang terjangkau.' },
        { title: 'Lantau', text: 'Kereta gantung Ngong Ping ke patung Tian Tan Buddha.' }
      ],
      itinerary: [
        'Tiba, Tsim Sha Tsui, Avenue of Stars, pertunjukan lampu Symphony of Lights.',
        'Star Ferry ke Central, trem, Victoria Peak.',
        'Lantau: Ngong Ping dan Tian Tan Buddha, desa nelayan Tai O.',
        'Pasar Mong Kok, lalu pulang.'
      ],
      tips: [
        'Antre di eskalator: berdiri di kanan, berjalan di kiri.',
        'Sinyal Topan 8 ke atas membuat banyak tempat tutup; pantau cuaca.',
        'Restoran kecil sering hanya menerima uang tunai atau Octopus.'
      ],
      photo: { path: 'd/d5/%ED%99%8D%EC%BD%A9%2C_Hong_Kong_%28Unsplash%29.jpg', w: 5184, by: 'Chan Young Lee', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#7f9fd0', '#c9d6ee', '#ffe9c9', '#5d7a6a', '#3a4762', '#222c40', '#2f5a85'], sun: [320, 70], landmark: 'harbour', water: true }
    },
    {
      id: 'nepal',
      name: 'Kathmandu & Pokhara',
      place: 'Nepal',
      country: 'Nepal',
      region: 'asia-selatan',
      coords: [27.7172, 85.3240],
      categories: ['gunung', 'budaya', 'danau'],
      tagline: 'Stupa bermata Buddha dan puncak Himalaya yang bersalju.',
      summary: 'Kathmandu dipenuhi kuil, stupa, dan alun-alun kerajaan kuno. Pokhara, di tepi Danau Phewa, menjadi pangkalan untuk melihat matahari terbit di Annapurna dan memulai pendakian ke pegunungan Himalaya.',
      bestTime: 'Oktober–November',
      bestTimeNote: 'Langit paling cerah untuk melihat gunung. Maret–April juga baik, dengan bunga rhododendron.',
      days: [5, 7],
      gateway: 'Bandara Tribhuvan, Kathmandu (KTM)',
      access: 'Transit di Kuala Lumpur atau Bangkok. Kathmandu ke Pokhara sekitar 25 menit dengan pesawat atau 6–8 jam lewat darat.',
      visa: 'Visa on arrival tersedia di bandara Kathmandu; bisa juga diisi daring sebelumnya.',
      currency: 'Rupee Nepal (NPR)',
      flight: 'Transit, total sekitar 8–10 jam',
      cost: { hemat: 400000, sedang: 850000, nyaman: 2000000 },
      highlights: [
        { title: 'Stupa Boudhanath', text: 'Salah satu stupa terbesar di dunia, dikelilingi biara Tibet.' },
        { title: 'Durbar Square', text: 'Alun-alun istana di Kathmandu, Patan, dan Bhaktapur.' },
        { title: 'Sarangkot', text: 'Bukit di Pokhara untuk melihat matahari terbit di puncak Annapurna.' },
        { title: 'Danau Phewa', text: 'Mendayung perahu dengan pantulan pegunungan di permukaan danau.' }
      ],
      itinerary: [
        'Tiba di Kathmandu, sore di Thamel dan Durbar Square.',
        'Boudhanath, Pashupatinath, dan Swayambhunath.',
        'Bhaktapur, lalu terbang ke Pokhara.',
        'Matahari terbit di Sarangkot, perahu di Danau Phewa.',
        'Pendakian pendek ke World Peace Pagoda, lalu kembali ke Kathmandu dan pulang.'
      ],
      tips: [
        'Untuk pendakian di kawasan Annapurna atau Everest, butuh izin dan pemandu terdaftar.',
        'Berjalan searah jarum jam saat mengelilingi stupa.',
        'Pemadaman listrik bisa terjadi; bawa senter dan power bank.'
      ],
      photo: { path: '7/7a/Hiking_to_Mount_Annapurna%2CNepal_2017_%28Unsplash%29.jpg', w: 6000, by: 'Aaron Benson', license: 'CC0' },
      scene: { type: 'himalaya', palette: ['#8ebde6', '#dcecf6', '#fff6df', '#e9eef4', '#7a8fa6', '#4a5a6e', '#6fa0b8'], sun: [80, 55] }
    },
    {
      id: 'cappadocia',
      name: 'Cappadocia',
      place: 'Turki',
      country: 'Turki',
      region: 'asia-barat',
      coords: [38.6431, 34.8289],
      categories: ['budaya', 'gunung'],
      tagline: 'Balon udara di atas lembah cerobong peri.',
      summary: 'Di Anatolia tengah, erosi membentuk tiang-tiang batu yang disebut cerobong peri. Penduduk zaman dulu memahat gereja, rumah, bahkan kota bawah tanah di batuan lunaknya. Kini, ratusan balon udara terbang di atasnya setiap pagi saat cuaca baik.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Suhu nyaman dan peluang balon terbang lebih tinggi.',
      days: [3, 3],
      gateway: 'Bandara Kayseri (ASR) atau Nevşehir (NAV)',
      access: 'Terbang ke Istanbul, lalu penerbangan domestik sekitar 1 jam 20 menit ke Kayseri atau Nevşehir, dilanjutkan shuttle ke Göreme.',
      visa: 'Bebas visa untuk kunjungan wisata hingga 30 hari bagi pemegang paspor biasa. Cek aturan terbaru.',
      currency: 'Lira Turki (TRY)',
      flight: 'Sekitar 12–13 jam ke Istanbul, ditambah penerbangan domestik',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 4000000 },
      highlights: [
        { title: 'Balon udara saat fajar', text: 'Terbang di atas lembah; harganya terpisah dan cukup mahal.' },
        { title: 'Museum Terbuka Göreme', text: 'Gereja-gereja gua dengan lukisan dinding Bizantium.' },
        { title: 'Kota bawah tanah', text: 'Kota berlantai-lantai di Derinkuyu atau Kaymaklı.' },
        { title: 'Lembah Merah dan Mawar', text: 'Jalur jalan kaki dengan pemandangan senja yang memerah.' }
      ],
      itinerary: [
        'Tiba di Göreme, senja di Lembah Merah.',
        'Balon udara saat fajar, Museum Terbuka Göreme, Kastil Uçhisar.',
        'Kota bawah tanah Derinkuyu dan Lembah Ihlara, lalu pulang.'
      ],
      tips: [
        'Penerbangan balon bisa dibatalkan karena angin; sisihkan satu pagi cadangan.',
        'Pesan balon lewat operator berlisensi dan cek ulasan keselamatan.',
        'Menginap di hotel gua adalah pengalaman khas Cappadocia.'
      ],
      photo: { path: '1/1a/Cappadocia%2C_Turkey%2C_2015-06-09_%28Unsplash%29.jpg', w: 5760, by: 'Daniela Cuevas', license: 'CC0' },
      scene: { type: 'balon', palette: ['#f5ab83', '#fcdcc2', '#fff2d9', '#d9a982', '#b77f5c', '#7d523a', '#e0b48d'], sun: [90, 90] }
    },
    {
      id: 'dubai',
      name: 'Dubai',
      place: 'Uni Emirat Arab',
      country: 'Uni Emirat Arab',
      region: 'asia-barat',
      coords: [25.1972, 55.2744],
      categories: ['kota', 'gurun'],
      tagline: 'Gedung tertinggi di dunia di tepi gurun pasir.',
      summary: 'Dubai berkembang dari desa nelayan dan pedagang mutiara menjadi kota futuristik dalam beberapa dekade. Selain gedung dan mal raksasa, ada pasar emas dan rempah di distrik lama serta safari gurun saat senja.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Hangat dan nyaman. Juni–September bisa lebih dari 40°C.',
      days: [3, 4],
      gateway: 'Bandara Internasional Dubai (DXB)',
      access: 'Metro Dubai menghubungkan bandara dengan pusat kota dan Burj Khalifa. Kartu Nol untuk metro, bus, dan trem.',
      visa: 'Perlu visa yang diajukan sebelum berangkat, biasanya lewat maskapai, hotel, atau agen. Cek aturan terbaru.',
      currency: 'Dirham Uni Emirat Arab (AED)',
      flight: 'Sekitar 8 jam penerbangan langsung',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Burj Khalifa', text: 'Dek observasi di gedung tertinggi di dunia; paling cantik menjelang senja.' },
        { title: 'Dubai Creek dan souk', text: 'Naik perahu abra menyeberang ke pasar emas dan rempah.' },
        { title: 'Safari gurun', text: 'Berkendara di bukit pasir, lalu makan malam di kemah gurun.' },
        { title: 'Air mancur Dubai', text: 'Pertunjukan air mancur gratis di bawah Burj Khalifa setiap malam.' }
      ],
      itinerary: [
        'Tiba, malam di Dubai Mall dan pertunjukan air mancur.',
        'Al Fahidi, abra di Dubai Creek, souk emas dan rempah.',
        'Burj Khalifa siang, safari gurun sore hingga malam.',
        'Pantai Jumeirah dan Palm, lalu pulang.'
      ],
      tips: [
        'Berpakaian sopan di tempat umum dan menutup aurat saat masuk masjid.',
        'Jumat adalah hari libur akhir pekan; jam buka sebagian tempat berubah.',
        'Pesan tiket Burj Khalifa jauh hari untuk slot senja.'
      ],
      photo: { path: '8/8f/Dubai%2C_United_Arab_Emirates_%28Unsplash_suv4vuJsH6g%29.jpg', w: 4288, by: 'Caleb Whiting', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f3b27e', '#fde2c2', '#fff3d8', '#c9b49a', '#6f6a74', '#45424e', '#e2b984'], sun: [320, 85], landmark: 'burj', dunes: true }
    },
    {
      id: 'mekkah-madinah',
      name: 'Mekkah & Madinah',
      place: 'Arab Saudi',
      country: 'Arab Saudi',
      region: 'asia-barat',
      coords: [21.4225, 39.8262],
      categories: ['budaya', 'kota'],
      tagline: 'Umrah di Masjidil Haram dan ziarah ke Masjid Nabawi.',
      summary: 'Bagi umat Islam, perjalanan ke dua kota suci ini adalah ibadah, bukan sekadar wisata. Di Mekkah, jamaah melakukan thawaf mengelilingi Ka\'bah dan sa\'i di Masjidil Haram. Di Madinah, suasananya lebih tenang: shalat di Masjid Nabawi, berziarah ke Raudhah, dan mengunjungi Masjid Quba serta Jabal Uhud.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Suhu lebih bersahabat. Musim panas bisa di atas 45°C, sedangkan Ramadan dan musim haji sangat padat dan mahal.',
      days: [9, 12],
      gateway: 'Bandara King Abdulaziz, Jeddah (JED) atau Pangeran Mohammad bin Abdulaziz, Madinah (MED)',
      access: 'Kereta cepat Haramain menghubungkan Bandara Jeddah, Mekkah, dan Madinah; Mekkah–Madinah sekitar 2,5 jam. Rombongan umrah biasanya memakai bus yang disiapkan biro perjalanan.',
      visa: 'Umumnya lewat visa umrah yang diurus biro perjalanan umrah berizin (PPIU). Cek ketentuan terbaru di Kementerian Agama dan Kedutaan Arab Saudi, termasuk soal visa turis. Kota Mekkah hanya boleh dimasuki umat Islam.',
      currency: 'Riyal Saudi (SAR)',
      flight: 'Sekitar 9–10 jam penerbangan langsung ke Jeddah atau Madinah',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4500000 },
      highlights: [
        { title: 'Masjidil Haram', text: 'Thawaf mengelilingi Ka\'bah dan sa\'i antara Shafa dan Marwah.' },
        { title: 'Masjid Nabawi dan Raudhah', text: 'Shalat di masjid Nabi; kunjungan ke Raudhah perlu jadwal yang dipesan lewat aplikasi Nusuk.' },
        { title: 'Ziarah Mekkah', text: 'Jabal Rahmah di Arafah, Muzdalifah, Mina, dan Jabal Tsur.' },
        { title: 'Ziarah Madinah', text: 'Masjid Quba, Masjid Qiblatain, dan makam syuhada di Jabal Uhud.' }
      ],
      itinerary: [
        'Tiba di Madinah, istirahat, shalat di Masjid Nabawi.',
        'Ziarah Raudhah sesuai jadwal, Masjid Quba, Jabal Uhud.',
        'Hari bebas di Madinah untuk ibadah.',
        'Berangkat ke Mekkah, mengambil miqat di Bir Ali, umrah: thawaf, sa\'i, tahallul.',
        'Ziarah Arafah, Muzdalifah, Mina, dan Jabal Tsur.',
        'Hari-hari ibadah di Masjidil Haram, thawaf wada\', lalu pulang lewat Jeddah.'
      ],
      tips: [
        'Pilih biro umrah yang terdaftar resmi di Kementerian Agama dan cek izinnya sebelum membayar.',
        'Pesan jadwal Raudhah di aplikasi Nusuk jauh hari; kuotanya cepat habis.',
        'Minum cukup air, pakai sandal yang nyaman, dan simpan kartu hotel serta nomor pembimbing rombongan.'
      ],
      photo: { path: '4/44/Wide_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_%28Al_Masjid-e-Nabawi%29.jpg', w: 5184, by: 'TheHadiRahim', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f3c08e', '#fde6c8', '#fff3da', '#c9b49a', '#8a7f74', '#4e4842', '#e2c08e'], sun: [320, 80], landmark: 'masjid', dunes: true }
    },
    {
      id: 'petra',
      name: 'Petra & Wadi Rum',
      place: 'Yordania',
      country: 'Yordania',
      region: 'asia-barat',
      coords: [30.3285, 35.4444],
      categories: ['budaya', 'gurun'],
      tagline: 'Kota Nabath yang dipahat di tebing batu merah muda.',
      summary: 'Petra dipahat langsung di tebing batu pasir oleh bangsa Nabath lebih dari dua ribu tahun lalu. Jalan masuknya adalah Siq, celah ngarai sempit sepanjang lebih dari satu kilometer yang berakhir di depan Al-Khazneh. Dua jam ke selatan, gurun Wadi Rum menawarkan bukit batu merah dan malam di perkemahan Badui.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Hangat dan nyaman untuk berjalan jauh. Juni–Agustus terik; Desember–Februari dingin dan kadang hujan.',
      days: [3, 4],
      gateway: 'Bandara Queen Alia, Amman (AMM)',
      access: 'Dari Amman ke Wadi Musa, kota di gerbang Petra, sekitar 3 jam dengan bus atau mobil sewaan lewat Desert Highway. Alternatif: terbang ke Aqaba (AQJ), sekitar 2 jam dari Petra dan 1 jam dari Wadi Rum.',
      visa: 'Cek ke Kedutaan Yordania apakah paspor Indonesia bisa mendapat visa saat kedatangan. Jordan Pass mencakup biaya visa dan tiket Petra bila kamu menginap minimal tiga malam di Yordania.',
      currency: 'Dinar Yordania (JOD)',
      flight: 'Transit via Doha, Dubai, atau Abu Dhabi, total sekitar 12–15 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3500000 },
      highlights: [
        { title: 'Siq dan Al-Khazneh', text: 'Berjalan di celah ngarai sampai Al-Khazneh muncul di ujungnya.' },
        { title: 'Ad-Deir', text: 'Biara raksasa di puncak, dicapai lewat sekitar 800 anak tangga batu.' },
        { title: 'Petra by Night', text: 'Siq dan Al-Khazneh diterangi ratusan lilin pada malam tertentu setiap minggu.' },
        { title: 'Wadi Rum', text: 'Tur jip ke ngarai dan jembatan batu, lalu menginap di perkemahan gurun.' }
      ],
      itinerary: [
        'Tiba di Amman, perjalanan ke Wadi Musa.',
        'Seharian di Petra: Siq, Al-Khazneh, makam kerajaan, naik ke Ad-Deir.',
        'Pagi kembali ke Petra atau Little Petra, sore ke Wadi Rum dan menginap di kemah.',
        'Kembali ke Amman atau terbang dari Aqaba.'
      ],
      tips: [
        'Beli Jordan Pass sebelum berangkat; biasanya lebih hemat daripada visa dan tiket Petra terpisah.',
        'Mulai sepagi mungkin; Siq sepi dan cahaya di Al-Khazneh paling bagus di pagi hari.',
        'Pakai sepatu yang nyaman dan bawa air; Petra luas dan banyak tanjakan.'
      ],
      photo: { path: 'a/a5/Petra_Jordan_BW_36.JPG', w: 3529, by: 'Berthold Werner', license: 'Domain publik' },
      scene: { type: 'canyon', palette: ['#f2b48c', '#fbdcc4', '#fff2dc', '#d49a7a', '#b06f52', '#7a4a36', '#e0a986'], sun: [300, 60] }
    },
    {
      id: 'samarkand',
      name: 'Samarkand & Bukhara',
      place: 'Uzbekistan',
      country: 'Uzbekistan',
      region: 'asia-tengah',
      coords: [39.6542, 66.9597],
      categories: ['budaya', 'kota'],
      tagline: 'Kota Jalur Sutra dengan kubah biru dan makam Imam Bukhari.',
      summary: 'Samarkand dan Bukhara adalah kota oasis di Jalur Sutra. Madrasah dan masjidnya berlapis ubin biru dan pirus, dan Registan di Samarkand termasuk alun-alun paling megah di dunia Islam. Bagi banyak pelancong Indonesia, ziarah ke makam Imam Bukhari di dekat Samarkand menjadi alasan utama datang.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Hangat dan cerah. Juli–Agustus bisa di atas 40°C; musim dingin dingin sekali.',
      days: [4, 5],
      gateway: 'Bandara Internasional Samarkand (SKD) atau Tashkent (TAS)',
      access: 'Dari Tashkent, kereta cepat Afrosiyob ke Samarkand sekitar 2–2,5 jam, lalu lanjut ke Bukhara sekitar 1,5 jam. Pesan tiket kereta lebih dulu karena sering habis.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata. Cek aturan terbaru sebelum berangkat.',
      currency: 'Som Uzbekistan (UZS)',
      flight: 'Transit via Kuala Lumpur, Istanbul, atau Dubai, total sekitar 10–14 jam',
      cost: { hemat: 450000, sedang: 900000, nyaman: 2000000 },
      highlights: [
        { title: 'Registan', text: 'Tiga madrasah berhadapan di satu alun-alun, paling indah saat senja dan malam.' },
        { title: 'Shah-i-Zinda', text: 'Lorong makam dengan ubin biru yang paling halus di Samarkand.' },
        { title: 'Makam Imam Bukhari', text: 'Kompleks makam perawi hadis di Desa Khartang, sekitar 30 menit dari kota.' },
        { title: 'Kota tua Bukhara', text: 'Menara Kalon, benteng Ark, dan kolam Lyabi-Hauz di tengah kota yang masih utuh.' }
      ],
      itinerary: [
        'Tiba di Tashkent, kereta ke Samarkand, malam di Registan.',
        'Registan, Gur-e-Amir, Masjid Bibi-Khanym, dan Pasar Siyob.',
        'Shah-i-Zinda pagi, siang ziarah ke makam Imam Bukhari.',
        'Kereta ke Bukhara, keliling kota tua.',
        'Bukhara pagi, lalu kembali ke Tashkent.'
      ],
      tips: [
        'Bawa uang tunai dolar atau euro yang masih bagus untuk ditukar; kartu belum diterima di semua tempat.',
        'Berpakaian sopan saat masuk masjid dan makam.',
        'Hotel wajib mendaftarkan tamu asing; simpan slip registrasinya sampai pulang.'
      ],
      photo: { path: '4/46/Registan_01.jpg', w: 4812, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'medina', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#d2b48a', '#b08f62', '#7a6040', '#3f8fb0'], sun: [80, 64] }
    },
    {
      id: 'taipei',
      name: 'Taipei & Jiufen',
      place: 'Taiwan',
      country: 'Taiwan',
      region: 'asia-timur',
      coords: [25.0330, 121.5654],
      categories: ['kota', 'budaya'],
      tagline: 'Pasar malam, Taipei 101, dan kota bukit berlentera.',
      summary: 'Taipei rapi, aman, dan mudah dijelajahi dengan MRT. Pasar malamnya terkenal dengan jajanan, gedung Taipei 101 menjulang di timur kota, dan dalam satu jam kamu sudah di Jiufen, kota bukit dengan lorong berlentera, atau Shifen, tempat orang menerbangkan lampion di rel kereta.',
      bestTime: 'Oktober–Desember, Maret–Mei',
      bestTimeNote: 'Sejuk dan kering. Juni–September panas, lembap, dan musim topan.',
      days: [3, 4],
      gateway: 'Bandara Taoyuan (TPE)',
      access: 'MRT Bandara Taoyuan ke Stasiun Utama Taipei sekitar 35–50 menit. Kartu EasyCard berlaku untuk MRT, bus, kereta, dan minimarket.',
      visa: 'Perlu visa Taiwan yang diajukan ke kantor perwakilan Taiwan (TETO) di Jakarta. Cek juga apakah kamu memenuhi syarat izin masuk daring (Travel Authorization Certificate).',
      currency: 'Dolar Taiwan Baru (TWD)',
      flight: 'Sekitar 5 jam penerbangan langsung',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 2800000 },
      highlights: [
        { title: 'Taipei 101 dan Gunung Gajah', text: 'Naik ke dek observasi, atau mendaki bukit pendek untuk melihat gedungnya saat senja.' },
        { title: 'Jiufen', text: 'Kota tambang tua di bukit dengan kedai teh dan lorong berlentera merah.' },
        { title: 'Pasar malam', text: 'Shilin dan Raohe dengan ratusan lapak jajanan.' },
        { title: 'Museum Istana Nasional', text: 'Koleksi seni kekaisaran Tiongkok yang sangat besar.' }
      ],
      itinerary: [
        'Tiba, sore ke Taipei 101 dan Gunung Gajah, malam di Pasar Raohe.',
        'Museum Istana Nasional, Kuil Longshan, malam di Shilin.',
        'Seharian ke Shifen dan Jiufen.',
        'Beitou atau Tamsui, lalu pulang.'
      ],
      tips: [
        'Banyak makanan mengandung babi; cari restoran bersertifikat ramah Muslim yang cukup banyak di Taipei.',
        'Jiufen sangat ramai di akhir pekan; datang di hari kerja atau setelah sore.',
        'Musim topan bisa membatalkan penerbangan; pantau prakiraan cuaca.'
      ],
      photo: { path: 'a/ac/Sunset_over_Taipei_City_%28Unsplash%29.jpg', w: 6729, by: 'Thomas Tucker', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#8fa59a', '#52627a', '#323e54', '#6d8aa6'], sun: [80, 60] }
    },
    {
      id: 'delhi-agra-jaipur',
      name: 'Delhi, Agra & Jaipur',
      place: 'India utara',
      country: 'India',
      region: 'asia-selatan',
      coords: [27.1751, 78.0421],
      categories: ['budaya', 'kota'],
      tagline: 'Taj Mahal, benteng Mughal, dan Kota Merah Muda.',
      summary: 'Rute "Segitiga Emas" menghubungkan tiga kota terkenal di India utara. Delhi memadukan Old Delhi yang ramai dengan monumen Mughal, Agra adalah rumah Taj Mahal, dan Jaipur, ibu kota Rajasthan, dipenuhi istana dan benteng berwarna merah muda. Ketiganya bisa dijelajahi dalam seminggu.',
      bestTime: 'Oktober–Maret',
      bestTimeNote: 'Sejuk dan kering. April–Juni sangat panas, Juli–September musim hujan; Desember–Januari pagi sering berkabut.',
      days: [5, 6],
      gateway: 'Bandara Indira Gandhi, Delhi (DEL)',
      access: 'Kereta cepat Delhi–Agra sekitar 2 jam. Agra–Jaipur sekitar 4–5 jam dengan mobil, atau dengan kereta. Banyak pelancong menyewa mobil dan sopir untuk seluruh rute.',
      visa: 'Perlu e-Visa India yang diajukan daring di situs resmi pemerintah India sebelum berangkat.',
      currency: 'Rupee India (INR)',
      flight: 'Transit via Kuala Lumpur, Singapura, atau Bangkok, total sekitar 8–10 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2500000 },
      highlights: [
        { title: 'Taj Mahal', text: 'Makam marmer putih di tepi Sungai Yamuna, terbaik saat matahari terbit.' },
        { title: 'Benteng Amber', text: 'Benteng di bukit di luar Jaipur dengan istana bercermin di dalamnya.' },
        { title: 'Hawa Mahal', text: 'Fasad istana dengan ratusan jendela kecil di jantung Jaipur.' },
        { title: 'Old Delhi', text: 'Masjid Jama, pasar Chandni Chowk, dan jajanan yang melegenda.' }
      ],
      itinerary: [
        'Tiba di Delhi, sore ke India Gate dan Makam Humayun.',
        'Old Delhi: Masjid Jama dan Chandni Chowk, siang ke Qutub Minar.',
        'Kereta ke Agra, Benteng Agra, senja melihat Taj Mahal dari Mehtab Bagh.',
        'Taj Mahal saat fajar, perjalanan ke Jaipur lewat Fatehpur Sikri.',
        'Benteng Amber, Hawa Mahal, City Palace.',
        'Kembali ke Delhi dan pulang.'
      ],
      tips: [
        'Taj Mahal tutup setiap Jumat.',
        'Minum air kemasan, dan mulai jajanan kaki lima perlahan agar perut menyesuaikan.',
        'Gunakan taksi daring atau sopir yang dipesan lewat hotel, dan sepakati harga sebelum naik.'
      ],
      photo: { path: 'c/c3/Architecture_in_Agra_%28Unsplash%29.jpg', w: 5707, by: 'Varshesh Joshi', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#d7c4b0', '#b08f7a', '#7a5a4e', '#c89f74'], sun: [80, 80], landmark: 'masjid' }
    },
    {
      id: 'maladewa',
      name: 'Maladewa',
      place: 'Maladewa',
      country: 'Maladewa',
      region: 'asia-selatan',
      coords: [4.1755, 73.5093],
      categories: ['pantai', 'laut'],
      tagline: 'Atol karang, vila di atas laguna, dan pari manta.',
      summary: 'Maladewa terdiri dari sekitar 1.200 pulau karang yang tersebar di 26 atol. Kebanyakan resor menempati satu pulau sendiri, dengan vila di atas laguna dan karang tepat di bawah tangga kamar. Untuk anggaran lebih hemat, pulau lokal seperti Maafushi punya wisma dan tur snorkeling dengan harga jauh lebih murah.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering dan laut tenang. Mei–November musim hujan, tetapi harga resor lebih murah.',
      days: [4, 5],
      gateway: 'Bandara Velana, Malé (MLE)',
      access: 'Resor dekat Malé dicapai dengan kapal cepat; resor di atol jauh memakai pesawat amfibi yang hanya terbang siang hari. Pulau lokal bisa dicapai dengan kapal umum atau kapal cepat.',
      visa: 'Visa saat kedatangan gratis untuk 30 hari. Isi Traveller Declaration (IMUGA) daring paling lambat 96 jam sebelum tiba, dan siapkan bukti penginapan serta tiket pulang.',
      currency: 'Rufiyaa Maladewa (MVR); dolar AS diterima luas',
      flight: 'Transit via Kuala Lumpur, Singapura, atau Kolombo, total sekitar 7–9 jam',
      cost: { hemat: 1000000, sedang: 3000000, nyaman: 10000000 },
      highlights: [
        { title: 'Vila di atas laguna', text: 'Menginap di bungalow kayu di atas air biru toska.' },
        { title: 'Snorkeling house reef', text: 'Karang dan ikan karang langsung dari pantai resor.' },
        { title: 'Pari manta dan hiu paus', text: 'Tur ke Atol Ari Selatan atau Baa untuk melihat satwa laut besar.' },
        { title: 'Gosong pasir', text: 'Piknik di gosong pasir putih yang muncul di tengah laut.' }
      ],
      itinerary: [
        'Tiba di Malé, kapal cepat atau pesawat amfibi ke resor atau pulau lokal.',
        'Snorkeling di house reef dan santai di pantai.',
        'Tur perahu mencari pari manta atau hiu paus, piknik di gosong pasir.',
        'Hari santai, kayak, atau menyelam.',
        'Kembali ke Malé dan pulang.'
      ],
      tips: [
        'Pulau lokal menerapkan aturan Islam: tidak ada alkohol, dan pakaian renang terbuka hanya di "bikini beach" yang ditandai.',
        'Pesawat amfibi tidak terbang malam; pilih penerbangan yang tiba sebelum sore bila resormu jauh.',
        'Di resor, makanan dan aktivitas mahal; bandingkan paket all-inclusive dengan harga per malam.'
      ],
      photo: { path: '5/5a/Maldives_tropical_island_%28Unsplash%29.jpg', w: 3992, by: 'Ishan (seefromthesky)', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8ed0ee', '#e4f5f6', '#fff6dc', '#4f7a5a', '#45c3c9', '#f6eed8', '#1aa3c4'], sun: [330, 50] }
    },
    {
      id: 'sri-lanka',
      name: 'Sri Lanka',
      place: 'Sri Lanka',
      country: 'Sri Lanka',
      region: 'asia-selatan',
      coords: [7.2906, 80.6337],
      categories: ['budaya', 'gunung', 'satwa'],
      tagline: 'Benteng di atas batu, kebun teh, dan kereta yang melintasi bukit.',
      summary: 'Pulau kecil ini memadatkan banyak hal dalam jarak dekat: kota kuno dan Benteng Batu Sigiriya di tengah, kebun teh dan jalur kereta paling indah di dataran tinggi, macan tutul di Taman Nasional Yala, dan benteng kolonial di Galle di pesisir selatan.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Paling baik untuk pantai barat dan selatan serta dataran tinggi. Mei–September giliran pantai timur yang cerah.',
      days: [6, 8],
      gateway: 'Bandara Bandaranaike, Kolombo (CMB)',
      access: 'Banyak pelancong menyewa mobil dan sopir untuk seluruh perjalanan. Kereta Kandy–Ella adalah cara terbaik melihat dataran tinggi; pesan kursi lebih dulu.',
      visa: 'Perlu ETA yang diajukan daring sebelum berangkat. Biaya ETA untuk sejumlah negara, termasuk Indonesia, sempat dibebaskan; cek ketentuan terbaru di situs resmi imigrasi Sri Lanka.',
      currency: 'Rupee Sri Lanka (LKR)',
      flight: 'Transit via Kuala Lumpur atau Singapura, total sekitar 6–8 jam',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2500000 },
      highlights: [
        { title: 'Sigiriya', text: 'Benteng istana di puncak batu raksasa, dengan lukisan dinding di tebingnya.' },
        { title: 'Kereta Kandy–Ella', text: 'Perjalanan kereta melewati kebun teh, lalu Jembatan Sembilan Lengkung di Ella.' },
        { title: 'Kuil Gigi Buddha', text: 'Kuil paling suci di Sri Lanka, di tepi danau Kandy.' },
        { title: 'Benteng Galle', text: 'Kota benteng peninggalan Belanda di tepi laut, penuh kafe dan galeri.' }
      ],
      itinerary: [
        'Tiba di Kolombo, perjalanan ke Sigiriya atau Dambulla.',
        'Sigiriya saat pagi, Kuil Gua Dambulla siang.',
        'Ke Kandy, Kuil Gigi Buddha dan danau.',
        'Kereta Kandy–Ella melintasi kebun teh.',
        'Ella: Little Adam\'s Peak dan Jembatan Sembilan Lengkung.',
        'Safari di Yala, lalu ke pesisir selatan.',
        'Galle dan pantai Unawatuna, kembali ke Kolombo.'
      ],
      tips: [
        'Daki Sigiriya sepagi mungkin sebelum panas dan rombongan tur.',
        'Pakaian sopan menutup bahu dan lutut di kuil, dan lepas alas kaki.',
        'Pesan tiket kereta Kandy–Ella jauh hari, terutama kelas kursi berpendingin dan observasi.'
      ],
      photo: { path: '5/52/Sigiriya_rock_from_a_distance.jpg', w: 4000, by: 'Yourusernamewillbepublic2', license: 'CC0' },
      scene: { type: 'sawah', palette: ['#9fcbe4', '#e4f0f2', '#fff4dc', '#8fae6a', '#5f8a4a', '#3f6034', '#4f9f6a'], sun: [300, 56] }
    },
    {
      id: 'bhutan',
      name: 'Bhutan',
      place: 'Bhutan',
      country: 'Bhutan',
      region: 'asia-selatan',
      coords: [27.4728, 89.6390],
      categories: ['budaya', 'gunung'],
      tagline: 'Biara di tebing, benteng dzong, dan lembah Himalaya yang tenang.',
      summary: 'Kerajaan kecil di Himalaya ini membatasi jumlah wisatawan lewat biaya harian, sehingga lembah-lembahnya tetap tenang. Biara Taktsang menempel di tebing di atas Paro, dzong megah menjadi pusat agama dan pemerintahan, dan bendera doa berkibar di setiap celah gunung.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Langit cerah dan festival tshechu. Juni–Agustus musim hujan; Desember–Februari dingin tetapi jernih.',
      days: [5, 6],
      gateway: 'Bandara Internasional Paro (PBH)',
      access: 'Hanya dua maskapai Bhutan yang terbang ke Paro, dari Bangkok, Singapura, Delhi, Kathmandu, dan beberapa kota lain. Pendaratan di lembah Paro termasuk yang paling dramatis di dunia.',
      visa: 'Visa diurus daring sebelum berangkat, biasanya lewat operator tur. Wisatawan membayar Sustainable Development Fee (SDF) per malam, saat ini USD 100; cek besaran terbaru.',
      currency: 'Ngultrum Bhutan (BTN); rupee India juga diterima',
      flight: 'Transit via Bangkok atau Singapura, total sekitar 9–12 jam',
      cost: { hemat: 2500000, sedang: 4000000, nyaman: 8000000 },
      highlights: [
        { title: 'Paro Taktsang', text: 'Pendakian setengah hari ke "Sarang Harimau", biara yang menempel di tebing.' },
        { title: 'Punakha Dzong', text: 'Benteng-biara di pertemuan dua sungai, paling cantik saat jacaranda berbunga.' },
        { title: 'Celah Dochula', text: '108 stupa di celah gunung dengan pemandangan puncak Himalaya.' },
        { title: 'Thimphu', text: 'Ibu kota tanpa lampu lalu lintas, dengan patung Buddha Dordenma di bukit.' }
      ],
      itinerary: [
        'Tiba di Paro, perjalanan ke Thimphu.',
        'Thimphu: Buddha Dordenma, Tashichho Dzong, pasar akhir pekan.',
        'Lewat Celah Dochula ke Punakha, Punakha Dzong.',
        'Kembali ke Paro, Rinpung Dzong dan Museum Nasional.',
        'Mendaki ke Paro Taktsang.',
        'Pulang dari Paro.'
      ],
      tips: [
        'Perkiraan biaya per hari di sini sudah memperhitungkan SDF; paket tur biasanya juga mencakup pemandu, sopir, dan hotel.',
        'Pakaian sopan saat masuk dzong: lengan panjang dan celana atau rok panjang.',
        'Pendakian Taktsang sekitar 4–5 jam pulang-pergi; mulai pagi dan sesuaikan dulu dengan ketinggian.'
      ],
      photo: { path: '4/42/Bhutan-1546093_640.jpg', w: 2822, by: 'Wellcometravel (Pixabay)', license: 'CC0' },
      scene: { type: 'himalaya', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#c9d4de', '#6f8a7a', '#3f5a4a', '#8fae9a'], sun: [80, 56] }
    },
    {
      id: 'luang-prabang',
      name: 'Luang Prabang',
      place: 'Laos',
      country: 'Laos',
      region: 'asia-tenggara',
      coords: [19.8856, 102.1347],
      categories: ['budaya'],
      tagline: 'Kota kuil di tepi Mekong dan air terjun biru toska.',
      summary: 'Luang Prabang adalah kota warisan dunia di pertemuan Sungai Mekong dan Nam Khan. Setiap fajar, barisan biksu berjubah oranye berjalan menerima sedekah, siangnya kota yang tenang ini dipenuhi kuil, rumah kolonial, dan kafe, dan 30 kilometer ke selatan, Air Terjun Kuang Si mengalir ke kolam-kolam biru toska.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Sejuk dan kering. Maret–April berkabut asap dan panas; Juni–September musim hujan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Luang Prabang (LPQ)',
      access: 'Terbang lewat Bangkok, Kuala Lumpur, atau Hanoi. Alternatif: dari Vientiane, kereta Laos–Tiongkok ke Luang Prabang sekitar 2 jam.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Kip Laos (LAK)',
      flight: 'Transit via Bangkok atau Kuala Lumpur, total sekitar 6–8 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2200000 },
      highlights: [
        { title: 'Tak Bat', text: 'Upacara sedekah pagi saat biksu berjalan berbaris di jalan kota.' },
        { title: 'Wat Xieng Thong', text: 'Kuil paling indah di kota dengan atap bertumpuk dan mozaik kaca.' },
        { title: 'Air Terjun Kuang Si', text: 'Air terjun bertingkat dengan kolam biru toska untuk berenang.' },
        { title: 'Gunung Phousi', text: 'Bukit di tengah kota dengan pemandangan senja di atas Mekong.' }
      ],
      itinerary: [
        'Tiba, keliling kota tua, senja di Gunung Phousi, pasar malam.',
        'Tak Bat saat fajar, Wat Xieng Thong dan Museum Istana.',
        'Air Terjun Kuang Si, sore naik perahu di Mekong.',
        'Gua Pak Ou lewat sungai, lalu pulang.'
      ],
      tips: [
        'Saat Tak Bat, jaga jarak, jangan memakai lampu kilat, dan hanya ikut memberi sedekah bila kamu memang ingin melakukannya dengan hormat.',
        'Bawa uang kip atau dolar tunai; ATM ada tetapi biayanya tinggi.',
        'Berpakaian sopan saat masuk kuil dan lepas alas kaki.'
      ],
      photo: { path: 'a/a3/Luang_Prabang_bridge_%28Unsplash%29.jpg', w: 5472, by: 'Peter Hershey', license: 'CC0' },
      scene: { type: 'wat', palette: ['#f6b98a', '#fde4c8', '#fff2d6', '#8f9a7a', '#a06a3c', '#6a4226', '#6f8a80'], sun: [310, 80], river: true }
    },
    {
      id: 'cebu-bohol',
      name: 'Cebu & Bohol',
      place: 'Visayas Tengah, Filipina',
      country: 'Filipina',
      region: 'asia-tenggara',
      coords: [9.8297, 124.1395],
      categories: ['pantai', 'laut', 'satwa'],
      tagline: 'Bukit cokelat, tarsius mungil, dan kawanan sardin di Moalboal.',
      summary: 'Metro Cebu adalah kawasan perkotaan terbesar kedua di Filipina sekaligus pintu ke pulau-pulau Visayas. Di sisi barat Cebu ada Moalboal dengan jutaan ikan sardin di dekat pantai dan air terjun toska Kawasan, sementara Bohol, dua jam naik feri, punya Chocolate Hills dan tarsius, primata terkecil di Filipina.',
      bestTime: 'Desember–Mei',
      bestTimeNote: 'Musim kemarau, laut tenang untuk snorkeling dan feri. Juni–November musim hujan dan topan; jadwal feri bisa dibatalkan.',
      days: [4, 6],
      gateway: 'Bandara Internasional Mactan-Cebu, Cebu (CEB)',
      access: 'Dari bandara ke Kota Cebu sekitar 30–60 menit dengan taksi atau Grab. Feri cepat Cebu–Tagbilaran (Bohol) sekitar 2 jam. Moalboal sekitar 3 jam dengan bus atau mobil sewaan dari Kota Cebu.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata (kesepakatan ASEAN). Wajib mengisi eTravel daring dalam 72 jam sebelum tiba. Cek aturan terbaru.',
      currency: 'Peso Filipina (PHP)',
      flight: 'Transit di Manila, Singapura, atau Kuala Lumpur, total sekitar 6–8 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Chocolate Hills', text: 'Lebih dari seribu bukit kerucut di Carmen, Bohol, yang berubah cokelat di musim kemarau.' },
        { title: 'Tarsius di Corella', text: 'Primata mungil bermata besar di pusat konservasi yang tenang; dilarang memakai lampu kilat.' },
        { title: 'Sardine run Moalboal', text: 'Snorkeling langsung dari Pantai Panagsama di atas gerombolan sardin, sering juga bertemu penyu.' },
        { title: 'Kawasan Falls', text: 'Air terjun bertingkat berair biru toska di Badian; bisa digabung dengan canyoneering.' }
      ],
      itinerary: [
        'Tiba di Cebu, sore ke Basilika Santo Niño, Salib Magellan, dan Fort San Pedro.',
        'Ke Moalboal, snorkeling sardin dan penyu di Panagsama.',
        'Canyoneering ke Kawasan Falls, kembali ke Kota Cebu.',
        'Feri ke Bohol, Chocolate Hills, Jembatan Bambu, dan tarsius.',
        'Panglao: Pantai Alona dan island hopping ke Pulau Balicasag.',
        'Feri kembali ke Cebu, lalu pulang.'
      ],
      tips: [
        'Melihat hiu paus di Oslob kontroversial karena hewannya diberi makan; banyak penyelam memilih tidak ikut.',
        'Pesan tiket feri Cebu–Bohol sehari sebelumnya di akhir pekan dan musim libur.',
        'Bawa sepatu air dan pelampung sendiri bila ingin snorkeling mandiri di Moalboal.'
      ],
      photo: { path: '5/54/Chocolate_Hills_Carmen_Bohol_2019.jpg', w: 5184, by: 'Wolfgang Hägele', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'karst', palette: ['#a9cbd6', '#e6f0ee', '#fff6e0', '#8f7a4a', '#6f5a36', '#4a5a32', '#3fa89a'], sun: [80, 56] }
    },
    {
      id: 'boracay',
      name: 'Boracay',
      place: 'Aklan, Filipina',
      country: 'Filipina',
      region: 'asia-tenggara',
      coords: [11.9674, 121.9248],
      categories: ['pantai', 'laut'],
      tagline: 'Pasir putih empat kilometer dan perahu layar saat senja.',
      summary: 'Boracay adalah pulau kecil di ujung utara Panay dengan White Beach sepanjang sekitar 4 km yang berpasir halus. Setelah ditutup setengah tahun pada 2018 untuk pembenahan, pulau ini kini lebih tertata, dengan batas jumlah pengunjung dan larangan minum serta merokok di pantai.',
      bestTime: 'November–Mei',
      bestTimeNote: 'Musim angin timur laut (amihan): White Beach tenang dan cerah. Juni–Oktober angin barat daya membuat ombak besar di White Beach dan rawan topan.',
      days: [3, 4],
      gateway: 'Bandara Godofredo P. Ramos, Caticlan (MPH) atau Bandara Kalibo, Kalibo (KLO)',
      access: 'Dari Caticlan, 5 menit ke dermaga lalu perahu 15 menit ke Boracay. Dari Kalibo, bus ke dermaga Caticlan sekitar 1,5–2 jam. Di pulau, naik e-trike atau jalan kaki di sepanjang pantai.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata (kesepakatan ASEAN). Wajib mengisi eTravel daring dalam 72 jam sebelum tiba. Cek aturan terbaru.',
      currency: 'Peso Filipina (PHP)',
      flight: 'Sekitar 4,5 jam ke Manila, ditambah penerbangan domestik sekitar 1 jam',
      cost: { hemat: 750000, sedang: 1600000, nyaman: 3800000 },
      highlights: [
        { title: 'White Beach', text: 'Dibagi Station 1 sampai 3; Station 1 paling lebar pasirnya, Station 3 lebih santai dan murah.' },
        { title: 'Sunset paraw', text: 'Berlayar dengan perahu cadik tradisional saat matahari terbenam.' },
        { title: 'Island hopping', text: 'Crystal Cove, Magic Island, dan snorkeling di perairan sekitar pulau.' },
        { title: 'Puka Beach', text: 'Pantai di utara pulau yang lebih sepi, dulu terkenal dengan cangkang puka.' }
      ],
      itinerary: [
        'Terbang ke Caticlan, menyeberang ke Boracay, senja di White Beach.',
        'Island hopping dan snorkeling, sore berlayar dengan paraw.',
        'Puka Beach dan Pantai Bulabog, naik ke Bukit Luho.',
        'Santai pagi di White Beach, lalu pulang.'
      ],
      tips: [
        'Siapkan bukti pemesanan hotel terakreditasi; diperiksa sebelum menyeberang ke pulau.',
        'Ada biaya lingkungan dan biaya terminal di dermaga Caticlan; bawa uang tunai.',
        'Tiket ke Caticlan lebih mahal tapi menghemat hampir dua jam dibanding lewat Kalibo.'
      ],
      photo: { path: '5/50/Boracay_White_Beach_in_day_%28985286231%29.jpg', w: 3504, by: 'Angelo Juan Ramos', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e6f6f4', '#fff6da', '#f4ecd2', '#4f8a5a', '#2f6040', '#2bb6c0'], sun: [300, 52] }
    },
    {
      id: 'manila',
      name: 'Manila',
      place: 'Metro Manila, Filipina',
      country: 'Filipina',
      region: 'asia-tenggara',
      coords: [14.5896, 120.9747],
      categories: ['kota', 'budaya'],
      tagline: 'Kota bertembok Spanyol di tengah ibu kota yang padat.',
      summary: 'Manila adalah ibu kota Filipina yang ramai dan macet, tapi menyimpan jejak sejarah lebih dari 300 tahun penjajahan Spanyol di Intramuros. Di sebelahnya ada Binondo, pecinan yang disebut tertua di dunia, dan dua jam ke selatan ada Tagaytay dengan pemandangan Gunung Taal di tengah danau.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Kering dan lebih sejuk di Desember–Februari. Juni–Oktober musim hujan dengan banjir dan topan.',
      days: [2, 3],
      gateway: 'Bandara Ninoy Aquino, Manila (MNL)',
      access: 'Dari bandara ke Makati atau Intramuros sekitar 30–90 menit dengan Grab atau taksi, tergantung macet. Di kota, LRT dan MRT murah tapi padat di jam sibuk; Grab paling praktis.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata (kesepakatan ASEAN). Wajib mengisi eTravel daring dalam 72 jam sebelum tiba. Cek aturan terbaru.',
      currency: 'Peso Filipina (PHP)',
      flight: 'Sekitar 4,5 jam penerbangan langsung',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Intramuros', text: 'Kota bertembok dengan Gereja San Agustin (Situs Warisan Dunia), Katedral Manila, dan Fort Santiago.' },
        { title: 'Binondo', text: 'Pecinan tua dengan jajanan lumpia, siopao, dan kue di sepanjang Ongpin Street.' },
        { title: 'Rizal Park dan Museum Nasional', text: 'Taman kota yang luas dan museum gratis tentang sejarah dan seni Filipina.' },
        { title: 'Tagaytay dan Taal', text: 'Punggung bukit sejuk dengan pemandangan Gunung Taal di tengah danau kaldera.' }
      ],
      itinerary: [
        'Tiba, Intramuros dengan sepeda bambu atau jalan kaki, senja di Manila Bay.',
        'Binondo pagi hari, Museum Nasional, lalu Rizal Park.',
        'Perjalanan sehari ke Tagaytay melihat Gunung Taal, lalu pulang.'
      ],
      tips: [
        'Siapkan waktu lebih untuk ke bandara; macet di EDSA bisa menambah satu jam.',
        'Gunakan Grab atau taksi argo resmi, hindari taksi yang menawar harga di jalan.',
        'Status aktivitas Gunung Taal bisa berubah; cek pengumuman PHIVOLCS sebelum ke sana.'
      ],
      photo: { path: 'f/fb/ManilaCathedralWithPlaza.JPG', w: 3456, by: 'SeamanWell', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'kota', palette: ['#f6c08a', '#fde6c8', '#fff3d8', '#d9b48a', '#b08a5a', '#6a4a36', '#5f8a80'], sun: [300, 70], calm: true }
    },
    {
      id: 'siargao',
      name: 'Siargao',
      place: 'Surigao del Norte, Filipina',
      country: 'Filipina',
      region: 'asia-tenggara',
      coords: [9.7836, 126.1585],
      categories: ['pantai', 'laut'],
      tagline: 'Ombak Cloud 9, laguna hijau, dan jalan di antara kelapa.',
      summary: 'Siargao adalah pulau berbentuk tetesan air mata di timur laut Mindanao, terkenal di kalangan peselancar karena ombak Cloud 9 di General Luna. Di luar selancar, pulau ini punya laguna bakau Sugba, kolam batu Magpupungko, dan pulau-pulau kecil berpasir putih untuk island hopping.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Maret–Juni paling kering dan laut tenang untuk island hopping. Agustus–Oktober musim ombak besar di Cloud 9. November–Februari sering hujan.',
      days: [4, 5],
      gateway: 'Bandara Sayak, Siargao (IAO)',
      access: 'Dari Bandara Sayak ke General Luna sekitar 45–60 menit dengan van. Di pulau, sewa sepeda motor atau habal-habal; jalan utama mengelilingi pulau.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata (kesepakatan ASEAN). Wajib mengisi eTravel daring dalam 72 jam sebelum tiba. Cek aturan terbaru.',
      currency: 'Peso Filipina (PHP)',
      flight: 'Sekitar 4,5 jam ke Manila, ditambah penerbangan domestik ke Siargao (atau lewat Cebu)',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3200000 },
      highlights: [
        { title: 'Cloud 9', text: 'Ombak karang kelas dunia dengan dermaga kayu panjang untuk menonton; pemula belajar di titik ombak yang lebih ramah.' },
        { title: 'Island hopping', text: 'Pulau Naked, Daku, dan Guyam dengan pasir putih dan air jernih.' },
        { title: 'Sugba Lagoon', text: 'Laguna hijau di antara bakau dan bukit kapur di Del Carmen, bisa paddleboard.' },
        { title: 'Magpupungko', text: 'Kolam batu alami yang muncul saat air laut surut.' }
      ],
      itinerary: [
        'Terbang ke Siargao, sore di dermaga Cloud 9.',
        'Island hopping ke Naked, Daku, dan Guyam.',
        'Pelajaran selancar pagi, sore keliling pulau dengan motor ke Sungai Maasin.',
        'Sugba Lagoon, lalu Magpupungko saat air surut.',
        'Pulang.'
      ],
      tips: [
        'Cek jadwal pasang surut sebelum ke Magpupungko; kolamnya hanya terlihat saat surut.',
        'ATM di General Luna sering kosong; bawa cukup uang tunai dari Manila atau Cebu.',
        'Bawa SIM internasional bila ingin menyewa motor, dan selalu pakai helm.'
      ],
      photo: { path: 'f/f4/SUGBA_LAGOON_%28MAY_2019%29.jpg', w: 6000, by: 'Lucky Ambago Purok Otso', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#3f7a52', '#45c3c9', '#f6eed8', '#1f9fb6'], sun: [80, 52] }
    },
    {
      id: 'taroko-hualien',
      name: 'Taroko & Hualien',
      place: 'Hualien, Taiwan',
      country: 'Taiwan',
      region: 'asia-timur',
      coords: [24.1733, 121.5669],
      categories: ['gunung', 'pantai'],
      tagline: 'Ngarai marmer dan tebing yang jatuh langsung ke Samudra Pasifik.',
      summary: 'Ngarai Taroko adalah lembah sempit berdinding marmer yang dibentuk Sungai Liwu, bagian dari taman nasional di pesisir timur Taiwan. Gempa April 2024 merusak banyak jalur, dan sebagian masih ditutup bertahun-tahun, tapi jalan utama, Tebing Qingshui, dan pantai kerikil Qixingtan tetap bisa dikunjungi.',
      bestTime: 'Oktober–Desember, Maret–Mei',
      bestTimeNote: 'Sejuk dan cenderung kering. Hindari Juli–September karena musim topan dan longsor sering menutup jalan di ngarai.',
      days: [2, 3],
      gateway: 'Bandara Taoyuan, Taipei (TPE)',
      access: 'Dari bandara ke Stasiun Utama Taipei dengan MRT Bandara, lalu kereta TRA ke Hualien sekitar 2–2,5 jam (pesan tiket jauh hari). Dari Hualien ke pintu masuk Taroko sekitar 30 menit; ikut tur harian atau sewa mobil dengan sopir.',
      visa: 'Perlu visa Taiwan yang diajukan ke kantor perwakilan Taiwan (TETO) di Jakarta. Pemegang visa atau izin tinggal tertentu dari negara lain (mis. Jepang, Korea, AS, Schengen) bisa memenuhi syarat izin masuk daring (Travel Authorization Certificate). Cek aturan terbaru.',
      currency: 'Dolar Taiwan Baru (TWD)',
      flight: 'Sekitar 5 jam penerbangan langsung ke Taipei, lalu kereta ke Hualien',
      cost: { hemat: 650000, sedang: 1400000, nyaman: 3000000 },
      highlights: [
        { title: 'Ngarai Taroko', text: 'Jalan raya 8 menembus ngarai marmer; sejak gempa 2024 kendaraan dibuka pada jam-jam tertentu dan beberapa jalur seperti Shakadang dan Swallow Grotto masih ditutup.' },
        { title: 'Tebing Qingshui', text: 'Tebing setinggi ratusan meter yang jatuh ke laut biru, dilihat dari area rekreasi Chongde.' },
        { title: 'Pantai Qixingtan', text: 'Pantai kerikil berbentuk bulan sabit di utara Kota Hualien, tempat melihat matahari terbit.' },
        { title: 'Pasar malam Dongdamen', text: 'Pasar malam besar di Kota Hualien dengan jajanan khas suku asli.' }
      ],
      itinerary: [
        'Kereta dari Taipei ke Hualien, sore di Pantai Qixingtan, malam di Dongdamen.',
        'Taroko: Tebing Qingshui, jalur yang sedang dibuka, sampai Tianxiang.',
        'Pagi di pesisir Hualien, lalu kereta kembali ke Taipei.'
      ],
      tips: [
        'Status jalur dan jam buka jalan di Taroko sering berubah; cek situs resmi Taman Nasional Taroko sebelum berangkat.',
        'Tiket kereta Taipei–Hualien cepat habis di akhir pekan; pesan lewat aplikasi TRA begitu dibuka.',
        'Jangan ke ngarai saat atau setelah hujan deras; risiko batu jatuh tinggi.'
      ],
      photo: { path: '0/06/Taroko_National_Park_Qingshui_Cliff_%28Huaiwun%29.jpg', w: 6000, by: 'Huaiwun', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'canyon', palette: ['#a9cbe0', '#e6f0ee', '#fff4da', '#9aa3a0', '#6f7f74', '#4a5a50', '#5fa8b0'], sun: [80, 56] }
    },
    {
      id: 'tainan-kaohsiung',
      name: 'Tainan & Kaohsiung',
      place: 'Taiwan Selatan, Taiwan',
      country: 'Taiwan',
      region: 'asia-timur',
      coords: [22.9971, 120.2028],
      categories: ['kota', 'budaya'],
      tagline: 'Kuil tua dan kuliner di Tainan, pelabuhan seni di Kaohsiung.',
      summary: 'Tainan adalah ibu kota Taiwan tertua, penuh kuil, benteng Belanda, dan kedai jajanan yang sudah berumur puluhan tahun. Kaohsiung, setengah jam naik kereta cepat ke selatan, adalah kota pelabuhan besar dengan gudang seni Pier-2, pagoda naga dan harimau di Lotus Pond, dan pulau Cijin di seberang pelabuhan.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Selatan Taiwan lebih hangat dan kering di musim dingin. Mei–September panas, sering hujan sore, dan musim topan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Kaohsiung, Kaohsiung (KHH)',
      access: 'Dari bandara ke pusat Kaohsiung sekitar 15 menit dengan MRT. Kaohsiung ke Tainan sekitar 30–40 menit dengan kereta TRA. Bisa juga tiba di Taoyuan lalu kereta cepat HSR ke Tainan sekitar 1,5 jam.',
      visa: 'Perlu visa Taiwan yang diajukan ke kantor perwakilan Taiwan (TETO) di Jakarta. Pemegang visa atau izin tinggal tertentu dari negara lain (mis. Jepang, Korea, AS, Schengen) bisa memenuhi syarat izin masuk daring (Travel Authorization Certificate). Cek aturan terbaru.',
      currency: 'Dolar Taiwan Baru (TWD)',
      flight: 'Transit di Taipei, Hong Kong, Singapura, atau Kuala Lumpur, total sekitar 7–9 jam; atau langsung ke Taipei sekitar 5 jam lalu kereta cepat',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2600000 },
      highlights: [
        { title: 'Kuil-kuil Tainan', text: 'Kuil Konfusius pertama di Taiwan, Chihkan Tower, dan Kuil Dewa Perang di pusat kota lama.' },
        { title: 'Anping', text: 'Benteng Belanda abad ke-17, rumah pohon beringin, dan jajanan udang di jalan tua.' },
        { title: 'Lotus Pond dan Pier-2', text: 'Pagoda Naga dan Harimau di tepi danau, lalu gudang pelabuhan yang jadi pusat seni.' },
        { title: 'Pulau Cijin', text: 'Lima menit naik feri dari Gushan, dengan pantai, mercusuar, dan makanan laut.' }
      ],
      itinerary: [
        'Tiba di Kaohsiung, Pier-2 dan senja di pelabuhan, malam di Pasar Malam Ruifeng.',
        'Lotus Pond, feri ke Cijin, kembali sore lewat Formosa Boulevard.',
        'Kereta ke Tainan: Kuil Konfusius, Chihkan Tower, kuliner di Guohua Street.',
        'Anping pagi hari, lalu pulang.'
      ],
      tips: [
        'Banyak hidangan khas Tainan memakai babi; tanyakan bahan atau cari restoran ramah Muslim di Kaohsiung.',
        'Sewa sepeda YouBike untuk berkeliling pusat Tainan yang jalannya sempit.',
        'Kartu EasyCard berlaku untuk MRT Kaohsiung, kereta TRA, bus, dan feri Cijin.'
      ],
      photo: { path: 'f/fb/Kaohsiung_Taiwan_Dragon-and-Tiger-Pagodas-01.jpg', w: 5292, by: 'CEphoto, Uwe Aranas', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pagoda', palette: ['#e6c2a8', '#f6e2d2', '#fff4e4', '#6f8a5a', '#4f6a42', '#7a2f22', '#d9863a'], sun: [300, 64], torii: false }
    },
    {
      id: 'brunei',
      name: 'Bandar Seri Begawan',
      place: 'Brunei-Muara, Brunei',
      country: 'Brunei',
      region: 'asia-tenggara',
      coords: [4.8895, 114.9395],
      categories: ['kota', 'budaya', 'satwa'],
      tagline: 'Masjid berkubah emas dan kampung air di atas tiang.',
      summary: 'Bandar Seri Begawan adalah ibu kota Brunei yang tenang dan kecil, cukup dijelajahi dalam dua hari. Masjid Omar Ali Saifuddien berdiri di tepi laguna, Kampong Ayer menjadi salah satu permukiman air terbesar di dunia, dan Taman Nasional Ulu Temburong menyimpan hutan hujan yang masih utuh.',
      bestTime: 'Februari–April',
      bestTimeNote: 'Hujan relatif lebih sedikit. Brunei panas dan lembap sepanjang tahun; November–Januari paling basah.',
      days: [2, 3],
      gateway: 'Bandara Internasional Brunei, Bandar Seri Begawan (BWN)',
      access: 'Dari bandara ke pusat kota sekitar 15–20 menit dengan taksi atau Dart (aplikasi ojek mobil lokal). Bus umum terbatas; untuk Kampong Ayer naik perahu air (water taxi) dari tepi sungai.',
      visa: 'Bebas visa hingga 14 hari untuk kunjungan wisata (kesepakatan ASEAN). Wajib mengisi e-Arrival Card daring sebelum tiba. Cek aturan terbaru.',
      currency: 'Dolar Brunei (BND); dolar Singapura berlaku setara',
      flight: 'Sekitar 2,5 jam penerbangan langsung',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3200000 },
      highlights: [
        { title: 'Masjid Omar Ali Saifuddien', text: 'Masjid berkubah emas di tepi laguna buatan, paling indah saat senja dan malam.' },
        { title: 'Kampong Ayer', text: 'Kampung di atas air dengan rumah, sekolah, dan masjid yang dihubungkan titian kayu.' },
        { title: 'Ulu Temburong', text: 'Hutan hujan dengan jalur kanopi setinggi puluhan meter, dicapai dengan perahu panjang.' },
        { title: 'Pasar Gadong', text: 'Pasar malam dengan nasi katok, satay, dan ambuyat, makanan khas dari sagu.' }
      ],
      itinerary: [
        'Tiba, Masjid Omar Ali Saifuddien, perahu ke Kampong Ayer, malam di Pasar Gadong.',
        'Tur sehari ke Ulu Temburong lewat Jembatan Temburong.',
        'Masjid Jame Asr Hassanil Bolkiah dan Royal Regalia Museum, lalu pulang.'
      ],
      tips: [
        'Alkohol tidak dijual dan berpakaian sopan diharapkan di mana pun, terutama di masjid.',
        'Banyak tempat tutup sekitar pukul 12.00–14.00 pada hari Jumat untuk salat Jumat.',
        'Tawar harga water taxi sebelum naik; tur keliling Kampong Ayer biasanya dihitung per perahu.'
      ],
      photo: { path: '8/8f/Sunset_at_the_Sultan_Omar_Ali_Saifuddin_Mosque%2C_Bandar_Seri_Begawan%2C_Brunei_%2810226450845%29.jpg', w: 4000, by: 'Romain Pontida', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'skyline', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#d7c4b0', '#b08f7a', '#7a5a4e', '#4f9fb0'], sun: [80, 80], landmark: 'masjid', water: true }
    },
    {
      id: 'timor-leste',
      name: 'Dili & Atauro',
      place: 'Timor-Leste',
      country: 'Timor-Leste',
      region: 'asia-tenggara',
      coords: [-8.5569, 125.5603],
      categories: ['pantai', 'laut'],
      tagline: 'Patung Cristo Rei di atas teluk dan terumbu karang Atauro.',
      summary: 'Timor-Leste adalah negara muda dengan ibu kota Dili yang tenang di pantai utara Pulau Timor. Dari Dili kamu bisa mendaki ke patung Cristo Rei, menyeberang ke Pulau Atauro yang perairannya termasuk paling kaya ikan karang di dunia, atau berkendara jauh ke timur ke Pulau Jaco yang tak berpenghuni.',
      bestTime: 'Mei–November',
      bestTimeNote: 'Musim kemarau, jalan lebih mudah dilalui dan laut jernih. Desember–April hujan lebat, jalan ke luar Dili bisa rusak atau longsor.',
      days: [4, 5],
      gateway: 'Bandara Presidente Nicolau Lobato, Dili (DIL)',
      access: 'Dari bandara ke pusat Dili sekitar 15 menit dengan taksi. Kapal feri atau perahu cepat ke Atauro sekitar 1,5–3 jam. Ke Jaco perlu mobil 4x4 sewaan dengan sopir, sekitar 6–8 jam sekali jalan.',
      visa: 'Bebas visa hingga 30 hari untuk paspor Indonesia. Siapkan paspor berlaku minimal 6 bulan, tiket pulang, dan bukti penginapan. Cek aturan terbaru.',
      currency: 'Dolar AS (USD); koin centavo lokal juga dipakai',
      flight: 'Transit di Denpasar, total sekitar 5–6 jam (Denpasar–Dili sekitar 2 jam)',
      cost: { hemat: 800000, sedang: 1700000, nyaman: 3500000 },
      highlights: [
        { title: 'Cristo Rei', text: 'Patung Yesus setinggi 27 m di ujung tanjung, dicapai lewat ratusan anak tangga dengan pemandangan teluk.' },
        { title: 'Pulau Atauro', text: 'Snorkeling dan selam di terumbu karang yang sangat beragam, menginap di penginapan sederhana milik warga.' },
        { title: 'Pulau Jaco', text: 'Pulau tak berpenghuni berpasir putih di ujung timur, dicapai dengan perahu nelayan dari Pantai Valu.' },
        { title: 'Museum Resistensi', text: 'Arquivo & Museu da Resistência Timorense, tempat terbaik untuk memahami sejarah perjuangan negeri ini.' }
      ],
      itinerary: [
        'Tiba di Dili, sore mendaki ke Cristo Rei dan berenang di Pantai Belakang Cristo Rei.',
        'Museum Resistensi, Pasar Tais, lalu kapal ke Atauro.',
        'Snorkeling atau selam di Atauro, jalan ke desa nelayan Beloi.',
        'Kembali ke Dili, makan malam ikan bakar di tepi pantai.',
        'Pulang.'
      ],
      tips: [
        'Harga di Timor-Leste relatif mahal karena banyak barang impor; siapkan dolar AS pecahan kecil.',
        'Jadwal feri ke Atauro terbatas dan bisa berubah karena cuaca; pastikan sehari sebelumnya.',
        'Bahasa Indonesia masih cukup banyak dipahami, terutama oleh generasi yang lebih tua.'
      ],
      photo: { path: 'a/a8/Cristo_Rei_beach%2C_Dili%2C_2018_%2804%29.jpg', w: 6016, by: 'Bahnfrend', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#e9dcb8', '#8a9a5a', '#5a6a3e', '#1f9fc0'], sun: [80, 56] }
    },
    {
      id: 'makau',
      name: 'Makau',
      place: 'Makau',
      country: 'Makau',
      region: 'asia-timur',
      coords: [22.1935, 113.5395],
      categories: ['kota', 'budaya'],
      tagline: 'Alun-alun Portugis, kue tart telur, dan kasino di Cotai.',
      summary: 'Makau adalah bekas koloni Portugis di muara Sungai Mutiara yang kini menjadi wilayah administratif khusus Tiongkok. Pusat sejarahnya, dengan Reruntuhan St. Paul dan Senado Square, adalah Situs Warisan Dunia, sementara Cotai penuh resor dan kasino besar.',
      bestTime: 'Oktober–Desember',
      bestTimeNote: 'Sejuk, kering, dan cerah. Juni–September panas, lembap, dan musim topan; hindari juga libur Golden Week Tiongkok awal Oktober.',
      days: [2, 3],
      gateway: 'Bandara Internasional Makau, Makau (MFM)',
      access: 'Dari bandara ke Taipa dan semenanjung Makau dengan Light Rapid Transit, bus, atau shuttle gratis hotel. Dari Bandara Hong Kong, bus lewat Jembatan Hong Kong–Zhuhai–Makau sekitar 1 jam.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata. Cek aturan terbaru.',
      currency: 'Pataca Makau (MOP); dolar Hong Kong diterima luas',
      flight: 'Sekitar 4,5–5 jam penerbangan langsung bila tersedia; atau ke Hong Kong lalu bus lewat jembatan',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Reruntuhan St. Paul', text: 'Fasad gereja batu abad ke-17 yang tersisa setelah kebakaran, di puncak tangga lebar.' },
        { title: 'Senado Square', text: 'Alun-alun berlantai mosaik ombak dengan bangunan kolonial berwarna pastel.' },
        { title: 'Taipa Village', text: 'Gang-gang kecil dengan kue almond, kue tart telur, dan rumah Portugis di Rua do Cunha.' },
        { title: 'Cotai', text: 'Jalur resor besar dengan pertunjukan gratis, mal, dan pemandangan lampu malam.' }
      ],
      itinerary: [
        'Tiba, Senado Square, Reruntuhan St. Paul, dan Benteng Monte.',
        'Kuil A-Ma, Menara Makau, sore ke Taipa Village, malam di Cotai.',
        'Pantai Hac Sa di Coloane dan tart telur di Lord Stow’s, lalu pulang.'
      ],
      tips: [
        'Shuttle gratis kasino menghubungkan bandara, terminal feri, dan pusat kota; bisa dipakai siapa saja.',
        'Kembalian sering diberikan dalam pataca, yang sulit ditukar di luar Makau; habiskan sebelum pulang.',
        'Akhir pekan dan libur Tiongkok sangat ramai; datang ke Reruntuhan St. Paul pagi-pagi.'
      ],
      photo: { path: 'e/ef/Restos_de_la_Catedral_de_San_Pablo%2C_Macao%2C_2013-08-08%2C_DD_02.jpg', w: 4403, by: 'Diego Delso', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'skyline', palette: ['#f2b48c', '#fbe0c8', '#fff2dc', '#b0a8b0', '#5a5a6e', '#363848', '#7f8aa0'], sun: [300, 70], water: true }
    },
    {
      id: 'mongolia',
      name: 'Ulaanbaatar & Gurun Gobi',
      place: 'Mongolia',
      country: 'Mongolia',
      region: 'asia-timur',
      coords: [47.9186, 106.9177],
      categories: ['gurun', 'budaya', 'gunung'],
      tagline: 'Padang rumput tanpa batas, ger nomaden, dan bukit pasir bernyanyi.',
      summary: 'Mongolia adalah negeri padang rumput dan gurun dengan penduduk sangat jarang di luar ibu kota Ulaanbaatar. Dalam satu perjalanan kamu bisa menginap di ger keluarga nomaden di Terelj, lalu berkendara ke Gobi untuk mendaki bukit pasir Khongoryn Els dan melihat tebing merah Bayanzag.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim panas yang hangat dan hijau; Festival Naadam berlangsung 11–13 Juli. Hindari November–Maret: suhu bisa di bawah minus 30 °C dan banyak kamp ger tutup.',
      days: [6, 8],
      gateway: 'Bandara Chinggis Khaan, Ulaanbaatar (UBN)',
      access: 'Dari bandara ke pusat Ulaanbaatar sekitar 1 jam dengan taksi atau shuttle. Terelj sekitar 1,5 jam. Gobi selatan sekitar 600 km; biasanya ikut tur mobil 4x4 dengan sopir dan pemandu, atau terbang ke Dalanzadgad lalu lanjut dengan mobil.',
      visa: 'Perlu visa. Paspor Indonesia bisa mengajukan e-visa turis Mongolia secara daring sebelum berangkat (biasanya untuk tinggal hingga 30 hari). Cek aturan terbaru.',
      currency: 'Tugrik Mongolia (MNT)',
      flight: 'Transit di Seoul, Beijing, Hong Kong, atau Bangkok, total sekitar 10–14 jam',
      cost: { hemat: 800000, sedang: 1700000, nyaman: 4000000 },
      highlights: [
        { title: 'Gorkhi-Terelj', text: 'Taman nasional dengan Batu Kura-kura, padang rumput, dan kamp ger untuk menginap.' },
        { title: 'Khongoryn Els', text: 'Bukit pasir setinggi hingga 300 m yang berbunyi menderu saat pasirnya longsor.' },
        { title: 'Yolyn Am dan Bayanzag', text: 'Ngarai sempit di Pegunungan Gobi dan tebing merah tempat fosil telur dinosaurus ditemukan.' },
        { title: 'Festival Naadam', text: 'Gulat, pacuan kuda, dan panahan di Ulaanbaatar setiap Juli.' }
      ],
      itinerary: [
        'Tiba di Ulaanbaatar, Lapangan Sükhbaatar dan Biara Gandan.',
        'Ke Terelj, Batu Kura-kura, menginap di ger.',
        'Patung Berkuda Chinggis Khaan, kembali ke Ulaanbaatar.',
        'Terbang atau berkendara ke Gobi selatan, Yolyn Am.',
        'Khongoryn Els, naik unta dan mendaki bukit pasir saat senja.',
        'Tebing merah Bayanzag, menginap di ger.',
        'Kembali ke Ulaanbaatar, Museum Nasional Mongolia.',
        'Pulang.'
      ],
      tips: [
        'Suhu siang dan malam bisa berbeda lebih dari 20 °C, bahkan di musim panas; bawa jaket hangat.',
        'Tiket pesawat dan penginapan saat Naadam naik tajam; pesan beberapa bulan sebelumnya.',
        'Toilet di kamp ger dan perjalanan darat sangat sederhana; bawa tisu basah dan obat pribadi.'
      ],
      photo: { path: 'f/fe/Konie_mongolskie_w_Parku_Narodowym_Gorchi-Tereld%C5%BC_01.JPG', w: 3456, by: 'Marcin Konsek', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gurun', palette: ['#9cc4e2', '#e4eff6', '#fff2d8', '#e2b47a', '#c98f52', '#a06a3a', '#d9a46a'], sun: [300, 56], camel: true }
    },
    {
      id: 'kerala',
      name: 'Kerala',
      place: 'Kerala, India',
      country: 'India',
      region: 'asia-selatan',
      coords: [9.4981, 76.3388],
      categories: ['budaya', 'danau', 'gunung'],
      tagline: 'Rumah perahu di kanal kelapa dan kebun teh di perbukitan.',
      summary: 'Kerala di pesisir barat daya India dikenal dengan backwater, jaringan danau dan kanal di sekitar Alleppey yang dijelajahi dengan rumah perahu kayu. Di perbukitan Munnar, kebun teh menutupi lereng sampai ke kabut, sementara Fort Kochi menyimpan gereja Portugis, istana Belanda, dan jaring ikan Tiongkok di tepi pelabuhan.',
      bestTime: 'Oktober–Maret',
      bestTimeNote: 'Kering dan lebih sejuk. Juni–Agustus musim hujan monsun yang deras; April–Mei panas dan lembap.',
      days: [4, 5],
      gateway: 'Bandara Internasional Cochin, Kochi (COK)',
      access: 'Dari bandara ke Fort Kochi sekitar 1–1,5 jam, ke Alleppey sekitar 2 jam, dan ke Munnar sekitar 4 jam lewat jalan berkelok. Banyak pelancong menyewa mobil dan sopir untuk seluruh rute.',
      visa: 'Perlu e-Visa India yang diajukan daring di situs resmi pemerintah India sebelum berangkat. Cek aturan terbaru.',
      currency: 'Rupee India (INR)',
      flight: 'Transit via Kuala Lumpur atau Singapura, total sekitar 7–9 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2300000 },
      highlights: [
        { title: 'Rumah perahu Alleppey', text: 'Semalam di atas kettuvallam yang menyusuri backwater, dengan makan siang dan malam khas Kerala.' },
        { title: 'Kebun teh Munnar', text: 'Lereng teh di ketinggian sekitar 1.600 meter, dengan Taman Nasional Eravikulam di dekatnya.' },
        { title: 'Fort Kochi', text: 'Jaring ikan Tiongkok, Gereja St. Francis, dan jalan-jalan kolonial yang penuh kafe.' },
        { title: 'Mattancherry', text: 'Istana Belanda dengan lukisan dinding, Sinagoga Paradesi, dan pasar rempah di Jew Town.' }
      ],
      itinerary: [
        'Tiba di Kochi, langsung ke Munnar.',
        'Munnar: Taman Nasional Eravikulam, kebun teh, dan Museum Teh.',
        'Turun ke Fort Kochi, senja di jaring ikan Tiongkok, malam menonton Kathakali.',
        'Mattancherry pagi, siang ke Alleppey dan naik rumah perahu, menginap di atas air.',
        'Turun dari rumah perahu, kembali ke bandara Kochi dan pulang.'
      ],
      tips: [
        'Pilih rumah perahu berlisensi dan tanyakan apakah AC menyala sepanjang malam atau hanya beberapa jam.',
        'Eravikulam biasanya tutup sekitar Februari–Maret saat musim kelahiran anak kambing tahr Nilgiri.',
        'Makanan Kerala banyak memakai kelapa dan seafood; hidangan sapi dan ayam halal mudah ditemukan karena komunitas Muslimnya besar.'
      ],
      photo: { path: '1/1e/Alleppey_Boat_houses.jpg', w: 6000, by: 'Mohanrangaphotography', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'danau', palette: ['#9ccbe0', '#e2f0f2', '#fff6dd', '#6f9e88', '#4c7c66', '#2f5644', '#4f8fa8'], sun: [290, 70] }
    },
    {
      id: 'goa',
      name: 'Goa',
      place: 'Goa, India',
      country: 'India',
      region: 'asia-selatan',
      coords: [15.4909, 73.8278],
      categories: ['pantai', 'budaya'],
      tagline: 'Pantai pasir panjang dan gereja Portugis di pesisir Laut Arab.',
      summary: 'Goa adalah negara bagian terkecil di India dan bekas koloni Portugis selama lebih dari 400 tahun. Jejaknya masih terasa di gereja-gereja Old Goa, rumah berwarna di Fontainhas, dan masakannya. Pantai utara seperti Anjuna lebih ramai, sedangkan Palolem di selatan lebih tenang.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Kering, laut tenang, dan suhu nyaman. Juni–September musim monsun: laut berbahaya dan banyak kedai pantai tutup.',
      days: [3, 4],
      gateway: 'Bandara Dabolim, Goa (GOI) atau Bandara Manohar, Mopa (GOX)',
      access: 'Dabolim di tengah, sekitar 45 menit ke Panaji dan 1,5 jam ke Palolem. Mopa di utara, sekitar 1 jam ke Anjuna. Di Goa, taksi prabayar, taksi daring GoaMiles, atau sewa skuter adalah cara paling umum berkeliling.',
      visa: 'Perlu e-Visa India yang diajukan daring di situs resmi pemerintah India sebelum berangkat. Cek aturan terbaru.',
      currency: 'Rupee India (INR)',
      flight: 'Transit via Kuala Lumpur, Mumbai, atau Delhi, total sekitar 9–12 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2200000 },
      highlights: [
        { title: 'Old Goa', text: 'Basilika Bom Jesus dan Katedral Sé, gereja-gereja abad ke-16 yang menjadi warisan dunia UNESCO.' },
        { title: 'Fontainhas', text: 'Kawasan Latin di Panaji dengan rumah kuning, biru, dan merah serta balkon kayu.' },
        { title: 'Palolem', text: 'Teluk berbentuk bulan sabit yang tenang, cocok untuk berenang dan kayak.' },
        { title: 'Anjuna dan Vagator', text: 'Pasar loak hari Rabu, tebing merah, dan senja dari Benteng Chapora.' }
      ],
      itinerary: [
        'Tiba, sore berjalan di Fontainhas dan tepi Sungai Mandovi di Panaji.',
        'Old Goa pagi, sore ke Anjuna dan senja di Benteng Chapora.',
        'Ke selatan, berenang dan kayak di Palolem.',
        'Santai di pantai atau Pantai Cola di dekatnya, lalu pulang.'
      ],
      tips: [
        'Sewa skuter hanya bila punya SIM internasional, dan selalu pakai helm.',
        'Banyak masakan khas Goa memakai babi, seperti vindaloo dan sosis chouriço; tanyakan dulu bila perlu.',
        'Perhatikan bendera di pantai; arus bisa kuat, terutama di awal dan akhir musim hujan.'
      ],
      photo: { path: '8/8b/Anjuna_Beach_25012016.jpg', w: 6000, by: 'Nikhilb239', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#f0e2c0', '#6fa87a', '#3f7a4e', '#2fb0c4'], sun: [300, 56] }
    },
    {
      id: 'ladakh',
      name: 'Leh & Ladakh',
      place: 'Ladakh, India',
      country: 'India',
      region: 'asia-selatan',
      coords: [34.1526, 77.5771],
      categories: ['gunung', 'danau', 'budaya'],
      tagline: 'Biara Buddha di bukit gersang dan danau biru di ketinggian.',
      summary: 'Ladakh adalah dataran tinggi gersang di balik Himalaya, dengan kota Leh di ketinggian sekitar 3.500 meter. Biara-biara Buddha Tibet seperti Thiksey bertengger di bukit, jalan melintasi celah Khardung La menuju Lembah Nubra, dan Pangong Tso membentang biru sampai ke perbatasan Tiongkok.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Jalan dan celah gunung terbuka, siang hangat. Oktober–Mei sangat dingin dan sebagian celah bisa tertutup salju.',
      days: [6, 7],
      gateway: 'Bandara Kushok Bakula Rimpochee, Leh (IXL)',
      access: 'Terbang dari Delhi sekitar 1,5 jam; bandara hanya sekitar 15 menit dari pusat Leh. Untuk Nubra dan Pangong, sewa mobil dengan sopir lokal dari Leh; Leh–Pangong sekitar 5 jam.',
      visa: 'Perlu e-Visa India yang diajukan daring sebelum berangkat. Wisatawan asing juga butuh Protected Area Permit untuk Nubra dan Pangong, yang diurus lewat agen perjalanan terdaftar di Leh. Cek aturan terbaru.',
      currency: 'Rupee India (INR)',
      flight: 'Transit via Delhi, total sekitar 11–14 jam',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 2600000 },
      highlights: [
        { title: 'Pangong Tso', text: 'Danau asin sepanjang sekitar 130 km di ketinggian 4.200-an meter, warnanya berubah sepanjang hari.' },
        { title: 'Biara Thiksey', text: 'Biara bertingkat di bukit; datang subuh untuk mengikuti doa pagi para biksu.' },
        { title: 'Lembah Nubra', text: 'Dicapai lewat Khardung La, dengan bukit pasir dan unta berpunuk dua di Hunder.' },
        { title: 'Leh', text: 'Istana Leh, pasar utama, dan senja dari Shanti Stupa.' }
      ],
      itinerary: [
        'Tiba di Leh, istirahat penuh untuk aklimatisasi.',
        'Jalan santai di Leh: Istana Leh, pasar, senja di Shanti Stupa.',
        'Biara Thiksey saat doa pagi, lalu Hemis dan Istana Shey.',
        'Lewat Khardung La ke Lembah Nubra, sore di bukit pasir Hunder.',
        'Nubra ke Pangong Tso lewat jalur Shyok, menginap di tepi danau.',
        'Kembali ke Leh lewat celah Chang La.',
        'Pulang dari Leh.'
      ],
      tips: [
        'Jangan beraktivitas berat di 48 jam pertama; minum banyak air dan turun bila sakit kepala berat atau sesak napas.',
        'Kartu SIM prabayar dari luar Ladakh umumnya tidak berfungsi di sini; siapkan pascabayar atau andalkan wifi penginapan.',
        'Bawa uang tunai secukupnya; ATM di luar Leh sangat jarang.'
      ],
      photo: { path: 'c/c9/Late_afternoon_at_the_Pangong_Tso_%2810035239163%29.jpg', w: 5130, by: 'Fulvio Spada', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'himalaya', palette: ['#8ebde6', '#dcecf6', '#fff6df', '#e9eef4', '#b0957a', '#7a6650', '#3f8fc4'], sun: [80, 55] }
    },
    {
      id: 'varanasi',
      name: 'Varanasi',
      place: 'Uttar Pradesh, India',
      country: 'India',
      region: 'asia-selatan',
      coords: [25.3066, 83.0104],
      categories: ['budaya', 'kota'],
      tagline: 'Ghat batu di tepi Gangga dan upacara api setiap senja.',
      summary: 'Varanasi adalah salah satu kota tertua yang terus dihuni di dunia dan kota paling suci bagi umat Hindu. Puluhan ghat, anak tangga batu, turun ke Sungai Gangga, tempat orang mandi, berdoa, dan mengkremasi jenazah. Sekitar 10 km dari kota, Sarnath adalah tempat Buddha menyampaikan khotbah pertamanya.',
      bestTime: 'Oktober–Maret',
      bestTimeNote: 'Sejuk dan kering; November ada festival Dev Deepawali. April–Juni sangat panas, Juli–September sungai meluap dan sebagian ghat terendam.',
      days: [2, 3],
      gateway: 'Bandara Lal Bahadur Shastri, Varanasi (VNS)',
      access: 'Bandara sekitar 25 km dari kota, kira-kira 1 jam dengan taksi. Mobil tidak bisa masuk ke kota tua; dari jalan utama lanjutkan dengan becak atau jalan kaki di lorong-lorong menuju ghat.',
      visa: 'Perlu e-Visa India yang diajukan daring di situs resmi pemerintah India sebelum berangkat. Cek aturan terbaru.',
      currency: 'Rupee India (INR)',
      flight: 'Transit via Delhi atau Mumbai, total sekitar 10–13 jam',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Ganga Aarti', text: 'Upacara lampu dan api di Dashashwamedh Ghat setiap senja, bisa ditonton dari tangga atau perahu.' },
        { title: 'Perahu saat fajar', text: 'Menyusuri ghat ketika kota bangun dan orang mulai mandi di sungai.' },
        { title: 'Kota tua', text: 'Lorong sempit di sekitar Kashi Vishwanath, penuh kuil kecil, sapi, dan kedai lassi.' },
        { title: 'Sarnath', text: 'Stupa Dhamek dan reruntuhan biara di tempat Buddha pertama kali mengajar.' }
      ],
      itinerary: [
        'Tiba, berjalan di sepanjang ghat dari Assi ke Dashashwamedh, malam Ganga Aarti.',
        'Perahu saat fajar, lorong kota tua, sore ke Sarnath.',
        'Subah-e-Banaras di Assi Ghat saat subuh, lalu pulang.'
      ],
      tips: [
        'Jangan memotret kremasi di Manikarnika Ghat, dan tolak dengan sopan orang yang menawarkan "tur" di sana.',
        'Sepakati harga perahu per jam sebelum naik.',
        'Jaga barang di keramaian saat Aarti, dan simpan ponsel di tas yang tertutup.'
      ],
      photo: { path: 'c/c0/Ceremonia_al_amanecer._Varanassi._Ciudad_Sagrada._Rio_Ganges.JPG', w: 4752, by: 'Davi1974d', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'kota', palette: ['#f0c08c', '#fbe6c8', '#fff4dc', '#a3907c', '#7a6655', '#4b3c30', '#c8b49a'], sun: [80, 90] }
    },
    {
      id: 'amritsar',
      name: 'Amritsar',
      place: 'Punjab, India',
      country: 'India',
      region: 'asia-selatan',
      coords: [31.6200, 74.8765],
      categories: ['budaya', 'kota'],
      tagline: 'Kuil berlapis emas di tengah kolam, dengan dapur umum yang tak pernah tutup.',
      summary: 'Amritsar adalah pusat spiritual umat Sikh. Harmandir Sahib, atau Kuil Emas, berdiri di tengah kolam suci dan dapur umumnya menyajikan makanan gratis untuk puluhan ribu orang setiap hari. Kota ini juga menyimpan sejarah kelam Jallianwala Bagh dan berjarak sekitar 30 km dari perbatasan Wagah dengan Pakistan.',
      bestTime: 'Oktober–Maret',
      bestTimeNote: 'Sejuk dan cerah. Desember–Januari dingin dan berkabut tebal; April–Juni sangat panas.',
      days: [2, 3],
      gateway: 'Bandara Sri Guru Ram Dass Jee, Amritsar (ATQ)',
      access: 'Bandara sekitar 11 km dari Kuil Emas, sekitar 30 menit dengan taksi. Perbatasan Wagah sekitar 45 menit–1 jam dari kota; banyak taksi dan bus wisata berangkat sore hari.',
      visa: 'Perlu e-Visa India yang diajukan daring di situs resmi pemerintah India sebelum berangkat. Cek aturan terbaru.',
      currency: 'Rupee India (INR)',
      flight: 'Transit via Kuala Lumpur atau Delhi, total sekitar 9–12 jam',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Harmandir Sahib', text: 'Kuil Emas yang terpantul di kolam, paling indah saat subuh dan malam hari.' },
        { title: 'Langar', text: 'Makan bersama di dapur umum kuil; siapa pun boleh makan gratis atau ikut membantu.' },
        { title: 'Upacara perbatasan Wagah', text: 'Upacara penurunan bendera India–Pakistan menjelang senja, penuh sorak penonton.' },
        { title: 'Jallianwala Bagh dan Museum Partisi', text: 'Taman peringatan pembantaian 1919 dan museum tentang pemisahan India dan Pakistan.' }
      ],
      itinerary: [
        'Tiba, malam di Kuil Emas untuk upacara Palki Sahib.',
        'Kuil Emas saat subuh, langar, Jallianwala Bagh, Museum Partisi, sore ke Wagah.',
        'Sarapan kulcha Amritsari dan belanja di pasar kota tua, lalu pulang.'
      ],
      tips: [
        'Tutup kepala, lepas alas kaki, dan cuci kaki sebelum masuk kompleks kuil; kain penutup kepala tersedia gratis.',
        'Tiba di Wagah sekitar dua jam sebelum upacara, bawa paspor, dan jangan bawa tas besar.',
        'Kuil Emas buka sepanjang malam; datang lewat tengah malam atau subuh untuk suasana paling tenang.'
      ],
      photo: { path: '5/59/Div_golden_temple.jpg', w: 5838, by: 'Div2908', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kota', palette: ['#f3c08e', '#fde6c8', '#fff3da', '#e6c27a', '#c9a24f', '#7a5a30', '#8fb0c8'], sun: [80, 80] }
    },
    {
      id: 'hunza',
      name: 'Lembah Hunza',
      place: 'Gilgit-Baltistan, Pakistan',
      country: 'Pakistan',
      region: 'asia-selatan',
      coords: [36.3167, 74.6600],
      categories: ['gunung', 'danau', 'budaya'],
      tagline: 'Benteng kuno di bawah puncak tujuh ribu meter di Jalan Raya Karakoram.',
      summary: 'Hunza adalah lembah di utara Pakistan yang dikelilingi puncak lebih dari 7.000 meter, termasuk Rakaposhi dan Ultar Sar. Karimabad, kota utamanya, dijaga Benteng Baltit yang berusia ratusan tahun. Jalan Raya Karakoram melintasi lembah ini menuju Danau Attabad, Passu Cones, dan perbatasan Tiongkok di Khunjerab.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'April bunga aprikot mekar, Juni–September jalan paling lancar, akhir Oktober daun menguning. Desember–Februari sangat dingin.',
      days: [6, 8],
      gateway: 'Bandara Internasional Islamabad (ISB) atau Bandara Gilgit, Gilgit (GIL)',
      access: 'Penerbangan Islamabad–Gilgit sekitar 1 jam tetapi sering batal karena cuaca. Lewat darat di Jalan Raya Karakoram sekitar 14–18 jam. Gilgit ke Karimabad sekitar 2–3 jam; di lembah, sewa mobil dan sopir.',
      visa: 'Perlu visa yang diajukan daring di portal visa resmi Pakistan sebelum berangkat; sejak 2024 biaya visa turis dihapus untuk banyak negara. Cek aturan terbaru.',
      currency: 'Rupee Pakistan (PKR)',
      flight: 'Transit via Kuala Lumpur, Doha, atau Dubai ke Islamabad, total sekitar 10–14 jam',
      cost: { hemat: 450000, sedang: 950000, nyaman: 2200000 },
      highlights: [
        { title: 'Benteng Baltit dan Altit', text: 'Dua benteng kayu dan batu di atas Karimabad, dengan pemandangan seluruh lembah.' },
        { title: 'Danau Attabad', text: 'Danau biru toska yang terbentuk akibat longsor pada 2010, bisa dijelajahi dengan perahu.' },
        { title: 'Passu Cones', text: 'Deretan puncak runcing di atas Passu, dan jembatan gantung Hussaini yang bergoyang.' },
        { title: 'Eagle’s Nest', text: 'Titik pandang di Duikar untuk melihat matahari terbit di Rakaposhi dan Ultar.' }
      ],
      itinerary: [
        'Tiba di Islamabad, sore ke Masjid Faisal.',
        'Terbang ke Gilgit, lanjut ke Karimabad.',
        'Benteng Baltit dan Altit, senja di Eagle’s Nest.',
        'Danau Attabad, Passu Cones, dan jembatan gantung Hussaini.',
        'Seharian ke Khunjerab Pass di perbatasan Tiongkok, kembali ke Passu atau Karimabad.',
        'Gletser Hopper di Nagar, atau hari cadangan bila cuaca buruk.',
        'Kembali ke Gilgit dan terbang ke Islamabad.',
        'Pulang dari Islamabad.'
      ],
      tips: [
        'Sisihkan satu atau dua hari cadangan; penerbangan Gilgit sering batal dan jalan bisa tertutup longsor.',
        'Bawa uang tunai rupee; ATM jarang di atas Gilgit dan kartu jarang diterima.',
        'Berpakaian sopan dan tertutup, dan minta izin sebelum memotret warga, terutama perempuan.'
      ],
      photo: { path: '7/78/Altit_Fort%2C_Hunza.jpg', w: 5472, by: 'Usmanmiski', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'himalaya', palette: ['#8ebde6', '#dcecf6', '#fff6df', '#e9eef4', '#8a7f70', '#5f5a50', '#3fb0c0'], sun: [80, 55] }
    },
    {
      id: 'kirgizstan',
      name: 'Issyk-Kul & Karakol',
      place: 'Issyk-Kul, Kirgizstan',
      country: 'Kirgizstan',
      region: 'asia-tengah',
      coords: [42.4907, 78.3936],
      categories: ['danau', 'gunung'],
      tagline: 'Danau pegunungan raksasa, ngarai merah, dan malam di yurt.',
      summary: 'Issyk-Kul adalah salah satu danau pegunungan terbesar di dunia, dikelilingi puncak bersalju Tian Shan dan tidak pernah membeku. Di pesisir selatannya ada Ngarai Skazka dan tebing merah Jeti-Oguz, sementara Karakol di ujung timur menjadi pangkalan mendaki. Di dataran tinggi Song-Köl, para penggembala masih tinggal di yurt sepanjang musim panas.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Hangat dan semua jalur terbuka; kemah yurt di Song-Köl hanya buka di musim ini. Oktober–Mei dingin, dataran tinggi tertutup salju.',
      days: [5, 7],
      gateway: 'Bandara Manas, Bishkek (FRU)',
      access: 'Bishkek ke Karakol sekitar 6–7 jam lewat pesisir utara, dengan marshrutka atau taksi berbagi. Untuk Song-Köl dan rute keliling danau, sewa mobil dengan sopir lebih praktis.',
      visa: 'Saat ini paspor Indonesia umumnya perlu e-Visa yang diajukan daring di portal resmi Kirgizstan. Pemerintah Kirgizstan sedang membahas rencana bebas visa untuk Indonesia. Cek aturan terbaru.',
      currency: 'Som Kirgizstan (KGS)',
      flight: 'Transit via Istanbul, Dubai, Almaty, atau Tashkent, total sekitar 12–16 jam',
      cost: { hemat: 400000, sedang: 800000, nyaman: 1800000 },
      highlights: [
        { title: 'Song-Köl', text: 'Danau di ketinggian sekitar 3.000 meter; menginap di yurt, berkuda, dan melihat langit penuh bintang.' },
        { title: 'Ngarai Skazka', text: 'Bukit batu merah dan oranye yang tererosi menjadi bentuk aneh di tepi selatan danau.' },
        { title: 'Jeti-Oguz', text: 'Tebing batu merah "Tujuh Banteng" di mulut lembah hijau dekat Karakol.' },
        { title: 'Karakol', text: 'Masjid Dungan bergaya Tiongkok dan katedral kayu Ortodoks, pangkalan ke Altyn-Arashan.' }
      ],
      itinerary: [
        'Tiba di Bishkek, Lapangan Ala-Too dan Pasar Osh.',
        'Perjalanan lewat Kochkor ke Song-Köl, menginap di yurt.',
        'Pagi berkuda di Song-Köl, turun ke pesisir selatan Issyk-Kul dan Ngarai Skazka.',
        'Jeti-Oguz, lalu Karakol: Masjid Dungan dan katedral kayu.',
        'Mendaki atau naik kendaraan ke sumber air panas Altyn-Arashan.',
        'Pesisir utara: petroglif Cholpon-Ata dan berenang di danau, lanjut ke Bishkek.',
        'Pulang dari Bishkek.'
      ],
      tips: [
        'Bawa jaket tebal meski musim panas; malam di Song-Köl bisa mendekati titik beku.',
        'Tukar uang di Bishkek atau Karakol; di pedesaan hampir semua transaksi tunai.',
        'Pakai aplikasi taksi lokal seperti Yandex Go di Bishkek agar harga jelas.'
      ],
      photo: { path: 'a/ad/Jeti-%C3%96g%C3%BCz_Rocks_-_Issyk-Kul_Region%2C_Jeti-Oguz_District.jpg', w: 8256, by: 'Jiří Komárek', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'danau', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#c9c6be', '#8a7f70', '#5a5246', '#3f8fc0'], sun: [300, 60] }
    },
    {
      id: 'almaty',
      name: 'Almaty',
      place: 'Almaty, Kazakhstan',
      country: 'Kazakhstan',
      region: 'asia-tengah',
      coords: [43.2389, 76.8897],
      categories: ['kota', 'gunung', 'danau'],
      tagline: 'Kota hijau di kaki Tian Shan, dekat danau biru dan ngarai merah.',
      summary: 'Almaty, kota terbesar Kazakhstan, punya jalan-jalan rindang dan pegunungan bersalju yang terlihat dari pusat kota. Dalam satu jam kamu sudah di gelanggang es Medeu atau resor ski Shymbulak, dan dalam sehari bisa mencapai Big Almaty Lake, Ngarai Charyn, serta danau Kolsai dan Kaindy.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Sejuk dan cerah untuk jalan ke gunung. Juli–Agustus panas di kota; Desember–Maret dingin, cocok untuk ski di Shymbulak.',
      days: [4, 6],
      gateway: 'Bandara Internasional Almaty (ALA)',
      access: 'Bandara sekitar 30 menit dari pusat kota dengan taksi daring atau bus. Medeu dan Shymbulak bisa dicapai dengan bus kota dan gondola; Charyn dan Kolsai biasanya lewat tur atau mobil sewaan.',
      visa: 'Bebas visa hingga 30 hari untuk kunjungan wisata. Cek aturan terbaru.',
      currency: 'Tenge Kazakhstan (KZT)',
      flight: 'Transit via Bangkok, Dubai, atau Istanbul, total sekitar 10–14 jam',
      cost: { hemat: 550000, sedang: 1100000, nyaman: 2500000 },
      highlights: [
        { title: 'Medeu dan Shymbulak', text: 'Gelanggang es terbuka di ketinggian 1.700 meter, lalu gondola ke resor ski di atasnya.' },
        { title: 'Big Almaty Lake', text: 'Danau biru toska di ketinggian sekitar 2.500 meter, dikelilingi puncak bersalju.' },
        { title: 'Ngarai Charyn', text: 'Valley of Castles, ngarai batu merah sekitar 3 jam dari kota.' },
        { title: 'Danau Kolsai dan Kaindy', text: 'Danau hutan pinus, dan danau dengan batang pohon cemara yang mencuat dari air.' }
      ],
      itinerary: [
        'Tiba, Taman Panfilov, Katedral Zenkov, Green Bazaar, senja di Kok-Tobe.',
        'Medeu dan gondola ke Shymbulak.',
        'Big Almaty Lake pagi, sore santai di kafe Jalan Arbat.',
        'Tur ke Ngarai Charyn, menginap di Desa Saty.',
        'Danau Kaindy dan Kolsai, kembali ke Almaty malam hari.',
        'Pulang.'
      ],
      tips: [
        'Berenang di Big Almaty Lake dilarang karena danau ini sumber air minum kota.',
        'Gunakan aplikasi Yandex Go untuk taksi; harga jelas dan sopir tidak menawar.',
        'Cuaca gunung cepat berubah; bawa jaket meski kota terasa hangat.'
      ],
      photo: { path: '0/04/Kazakhstan%2C_Almaty_view.jpg', w: 6000, by: 'Kalpak Travel', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#3f6e4a', '#264a32', '#2bb6c0'], sun: [320, 50], chalet: false }
    },
    {
      id: 'georgia',
      name: 'Tbilisi & Kazbegi',
      place: 'Georgia',
      country: 'Georgia',
      region: 'asia-barat',
      coords: [41.6938, 44.8015],
      categories: ['kota', 'gunung', 'budaya'],
      tagline: 'Pemandian belerang di kota tua dan gereja di bawah puncak Kazbek.',
      summary: 'Tbilisi adalah ibu kota yang berlapis sejarah: rumah balkon kayu, pemandian belerang berkubah bata, dan benteng Narikala di atas bukit. Tiga jam ke utara lewat Jalan Militer Georgia, Gereja Gergeti Trinity berdiri sendirian di bawah Gunung Kazbek, sementara Kakheti di timur adalah salah satu daerah anggur tertua di dunia.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Sejuk dan hijau, September–Oktober musim panen anggur. Musim dingin jalan ke Kazbegi bisa ditutup karena salju dan longsor.',
      days: [5, 6],
      gateway: 'Bandara Internasional Tbilisi (TBS)',
      access: 'Bandara sekitar 30 menit dari pusat kota dengan taksi daring atau bus 337. Ke Stepantsminda (Kazbegi) sekitar 3 jam dengan marshrutka dari terminal Didube atau mobil sewaan dengan sopir.',
      visa: 'Paspor Indonesia biasanya perlu e-Visa yang diajukan daring di portal resmi Georgia. Pemegang visa atau izin tinggal yang masih berlaku dari negara tertentu, seperti AS, Inggris, atau negara Schengen, umumnya bisa masuk tanpa visa. Cek aturan terbaru.',
      currency: 'Lari Georgia (GEL)',
      flight: 'Transit via Istanbul, Doha, atau Dubai, total sekitar 13–16 jam',
      cost: { hemat: 550000, sedang: 1100000, nyaman: 2500000 },
      highlights: [
        { title: 'Kota Tua Tbilisi', text: 'Rumah balkon kayu, kereta gantung ke Benteng Narikala, dan pemandian belerang Abanotubani.' },
        { title: 'Gergeti Trinity', text: 'Gereja abad ke-14 di ketinggian 2.170 meter dengan latar Gunung Kazbek.' },
        { title: 'Mtskheta', text: 'Ibu kota kuno dengan Katedral Svetitskhoveli dan Biara Jvari, warisan dunia UNESCO.' },
        { title: 'Kakheti', text: 'Kebun anggur, anggur kvevri dari tempayan tanah liat, dan kota bukit Sighnaghi.' }
      ],
      itinerary: [
        'Tiba, berjalan di Kota Tua Tbilisi, malam di Jembatan Perdamaian.',
        'Kereta gantung ke Narikala, pemandian belerang, pasar Dry Bridge.',
        'Mtskheta dan Benteng Ananuri, lanjut lewat Gudauri ke Kazbegi.',
        'Mendaki ke Gergeti Trinity pagi, lalu kembali ke Tbilisi.',
        'Seharian di Kakheti: Sighnaghi, Biara Bodbe, dan kebun anggur.',
        'Pulang.'
      ],
      tips: [
        'Di gereja, bahu dan lutut harus tertutup dan perempuan biasanya menutup kepala; kain sering disediakan di pintu.',
        'Pesan kamar pribadi di pemandian belerang lebih dulu, terutama di akhir pekan.',
        'Pakai aplikasi taksi Bolt atau Yandex di Tbilisi agar tidak perlu menawar.'
      ],
      photo: { path: '8/8a/Gergeti_Trinity_Church_and_Mt._Kazbeg_01.jpg', w: 5184, by: 'Braveheart', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#a9d2e2', '#e8f3ee', '#fff4da', '#7fa58a', '#4f7a5a', '#2c4f36', '#5f9a5a'], sun: [320, 60] }
    },
    {
      id: 'baku',
      name: 'Baku',
      place: 'Azerbaijan',
      country: 'Azerbaijan',
      region: 'asia-barat',
      coords: [40.3661, 49.8352],
      categories: ['kota', 'budaya'],
      tagline: 'Kota tua bertembok di tepi Laut Kaspia dan menara yang menyala.',
      summary: 'Baku memadukan kota tua bertembok Icherisheher, warisan dunia UNESCO, dengan gedung modern seperti Flame Towers dan Heydar Aliyev Center. Di luar kota ada petroglif zaman batu di Gobustan, gunung lumpur yang meletup-letup, dan Yanar Dag, lereng bukit yang terus terbakar oleh gas alam.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus panas; musim dingin dingin dan berangin, sesuai julukan Baku sebagai kota angin.',
      days: [3, 4],
      gateway: 'Bandara Heydar Aliyev, Baku (GYD)',
      access: 'Bus ekspres H1 dari bandara ke pusat kota sekitar 30–40 menit; bayar dengan BakuCard. Metro dan taksi daring Bolt mudah dipakai di kota; Gobustan dan Yanar Dag paling mudah lewat tur atau taksi.',
      visa: 'Perlu e-Visa ASAN yang diajukan daring di portal resmi Azerbaijan; biasanya terbit dalam tiga hari kerja dan berlaku untuk tinggal hingga 30 hari. Cek aturan terbaru.',
      currency: 'Manat Azerbaijan (AZN)',
      flight: 'Transit via Istanbul, Doha, atau Dubai, total sekitar 12–15 jam',
      cost: { hemat: 650000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Icherisheher', text: 'Kota tua bertembok dengan Menara Gadis, Istana Shirvanshah, dan karavanserai.' },
        { title: 'Flame Towers', text: 'Tiga menara berbentuk api yang dihiasi lampu LED; terbaik dilihat dari Taman Dataran Tinggi saat malam.' },
        { title: 'Gobustan', text: 'Ribuan petroglif zaman batu dan gunung lumpur di dekatnya, sekitar 1 jam dari kota.' },
        { title: 'Yanar Dag dan Ateshgah', text: 'Lereng bukit yang terus terbakar dan kuil api Zoroaster di Surakhani.' }
      ],
      itinerary: [
        'Tiba, berjalan di Bulvar tepi Kaspia, malam di Taman Dataran Tinggi melihat Flame Towers.',
        'Icherisheher: Menara Gadis, Istana Shirvanshah, sore ke Heydar Aliyev Center.',
        'Gobustan dan gunung lumpur, sore Ateshgah dan senja di Yanar Dag.',
        'Museum Karpet di tepi laut, lalu pulang.'
      ],
      tips: [
        'Beli BakuCard di bandara atau stasiun metro; satu kartu bisa dipakai beberapa orang.',
        'Makanan halal mudah ditemukan karena mayoritas penduduknya Muslim; coba plov dan kebab Azerbaijan.',
        'Tur gunung lumpur Gobustan biasanya memakai mobil Lada tua dari dekat museum; sepakati harga dulu.'
      ],
      photo: { path: 'e/eb/Flame_Towers_von_der_Uferpromenade.jpg', w: 5568, by: 'KeuleKeulmann', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#c9b49a', '#6f6a74', '#45424e', '#4b6a8c'], sun: [300, 70], water: true }
    },
    {
      id: 'pamukkale-efesus',
      name: 'Pamukkale & Efesus',
      place: 'Denizli & İzmir, Turki',
      country: 'Turki',
      region: 'asia-barat',
      coords: [37.9204, 29.1205],
      categories: ['budaya'],
      tagline: 'Teras kapur putih di atas kota Romawi, dan jalan marmer Efesus.',
      summary: 'Di Pamukkale, air panas yang kaya kapur membentuk teras-teras travertin putih di lereng bukit, tepat di bawah reruntuhan kota Romawi Hierapolis. Sekitar tiga jam ke barat, Efesus adalah salah satu kota Romawi paling utuh di Mediterania, dengan Perpustakaan Celsus dan teater besar. Desa Şirince di bukit dekatnya terkenal dengan rumah batu dan anggur buah.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman untuk berjalan di situs terbuka. Juli–Agustus sangat terik dan travertin putih menyilaukan.',
      days: [3, 4],
      gateway: 'Bandara Çardak, Denizli (DNZ) atau Bandara Adnan Menderes, İzmir (ADB)',
      access: 'Dari Bandara Denizli ke Pamukkale sekitar 1 jam dengan shuttle. Pamukkale ke Selçuk, kota di dekat Efesus, sekitar 3 jam dengan bus atau kereta. Selçuk ke Bandara İzmir sekitar 1 jam.',
      visa: 'Bebas visa untuk kunjungan wisata hingga 30 hari bagi pemegang paspor biasa. Cek aturan terbaru.',
      currency: 'Lira Turki (TRY)',
      flight: 'Sekitar 12–13 jam penerbangan langsung ke Istanbul, ditambah penerbangan domestik sekitar 1 jam 15 menit',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'Teras travertin', text: 'Berjalan tanpa alas kaki di kolam-kolam kapur putih, paling indah saat senja.' },
        { title: 'Hierapolis', text: 'Teater Romawi, nekropolis, dan Kolam Kuno tempat berenang di antara pilar yang tenggelam.' },
        { title: 'Efesus', text: 'Perpustakaan Celsus, Teater Besar, dan Rumah Teras dengan mozaik dan lukisan dinding.' },
        { title: 'Şirince', text: 'Desa bukit dengan rumah batu putih, kedai, dan kebun zaitun.' }
      ],
      itinerary: [
        'Tiba di Denizli, ke Pamukkale, senja di teras travertin.',
        'Hierapolis dan Kolam Kuno pagi, siang perjalanan ke Selçuk.',
        'Efesus pagi, sore ke Şirince.',
        'Basilika St. Yohanes dan Masjid İsa Bey, lalu ke İzmir dan pulang.'
      ],
      tips: [
        'Alas kaki wajib dilepas di teras travertin; bawa kantong untuk sepatu.',
        'Datang ke Efesus saat buka pagi atau menjelang sore untuk menghindari rombongan kapal pesiar.',
        'Hitung apakah Museum Pass Türkiye untuk wilayah Aegea lebih hemat daripada membeli tiket satu per satu.'
      ],
      photo: { path: 'a/a6/Le_bianche_scogliere_di_Pamukkale.jpg', w: 4288, by: 'Filippo Salamone', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'canyon', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#f2efe6', '#d9d2c2', '#a89a82', '#7fc4d0'], sun: [80, 55] }
    },
    {
      id: 'antalya',
      name: 'Antalya & Riviera Turki',
      place: 'Antalya, Turki',
      country: 'Turki',
      region: 'asia-barat',
      coords: [36.8841, 30.7056],
      categories: ['pantai', 'budaya'],
      tagline: 'Pelabuhan Romawi, pantai berpasir, dan reruntuhan di tepi laut biru.',
      summary: 'Antalya adalah gerbang ke pesisir Mediterania Turki. Kota tuanya, Kaleiçi, dikelilingi tembok dengan Gerbang Hadrian dan pelabuhan kecil di bawah tebing. Di sepanjang pesisir ada teater Romawi Aspendos, kuil Apollo di Side, reruntuhan Olympos di tepi pantai, dan kota kecil Kaş yang tenang.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Laut sudah hangat dan suasana belum terlalu padat. Juli–Agustus sangat panas dan ramai; musim dingin banyak hotel pantai tutup.',
      days: [4, 6],
      gateway: 'Bandara Antalya (AYT)',
      access: 'Trem AntRay dan taksi menghubungkan bandara dengan pusat kota dalam sekitar 30 menit. Side dan Aspendos sekitar 1–1,5 jam ke timur, Olympos 1,5 jam dan Kaş sekitar 3,5 jam ke barat; sewa mobil paling praktis.',
      visa: 'Bebas visa untuk kunjungan wisata hingga 30 hari bagi pemegang paspor biasa. Cek aturan terbaru.',
      currency: 'Lira Turki (TRY)',
      flight: 'Sekitar 12–13 jam penerbangan langsung ke Istanbul, ditambah penerbangan domestik sekitar 1 jam 20 menit',
      cost: { hemat: 750000, sedang: 1500000, nyaman: 3800000 },
      highlights: [
        { title: 'Kaleiçi', text: 'Kota tua bertembok dengan Gerbang Hadrian, rumah Utsmaniyah, dan pelabuhan tua.' },
        { title: 'Air Terjun Düden', text: 'Air terjun bawah yang jatuh langsung dari tebing ke laut di tepi kota.' },
        { title: 'Aspendos dan Side', text: 'Teater Romawi yang masih utuh, dan kuil Apollo di semenanjung Side.' },
        { title: 'Olympos dan Kaş', text: 'Reruntuhan di tepi pantai, api abadi Chimaera, dan Pantai Kaputaş di jalan menuju Kaş.' }
      ],
      itinerary: [
        'Tiba, berjalan di Kaleiçi dan pelabuhan tua saat senja.',
        'Air Terjun Düden, Museum Antalya, sore di Pantai Konyaaltı.',
        'Teater Aspendos dan Side.',
        'Ke Olympos: reruntuhan dan pantai, malam mendaki ke api Chimaera, menginap di Çıralı.',
        'Lanjut ke Kaş lewat Pantai Kaputaş, malam di Kaş.',
        'Kembali ke Antalya dan pulang.'
      ],
      tips: [
        'Beli kartu Antalyakart untuk trem dan bus kota.',
        'Jalan ke api Chimaera sekitar 20–30 menit menanjak; bawa senter karena paling bagus dilihat setelah gelap.',
        'Restoran di Kaleiçi lebih mahal; cari lokanta di luar tembok untuk makan siang yang hemat.'
      ],
      photo: { path: '2/2c/Antalya_Harbour_from_high_East_flank_%C4%B1n_2015_02.jpg', w: 4928, by: 'Dosseman', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8d8b0', '#b8a88a', '#5a7a5a', '#2f8fc4'], sun: [300, 60] }
    },
    {
      id: 'doha',
      name: 'Doha',
      place: 'Qatar',
      country: 'Qatar',
      region: 'asia-barat',
      coords: [25.2854, 51.5310],
      categories: ['kota', 'budaya', 'gurun'],
      tagline: 'Museum kelas dunia, souk tua, dan bukit pasir di tepi laut.',
      summary: 'Doha tumbuh cepat menjadi kota modern di tepi Teluk, tetapi tetap ringkas untuk dijelajahi dalam beberapa hari. Museum Seni Islam dan Museum Nasional Qatar termasuk yang terbaik di kawasan ini, Souq Waqif menghidupkan suasana pasar lama, dan sekitar satu setengah jam ke selatan, bukit pasir bertemu laut di Khor Al Adaid.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Hangat dan nyaman. Juni–September bisa di atas 40°C dengan kelembapan tinggi.',
      days: [2, 3],
      gateway: 'Bandara Internasional Hamad, Doha (DOH)',
      access: 'Metro Doha jalur merah menghubungkan bandara dengan pusat kota dalam sekitar 20 menit. Metro, bus, dan taksi daring cukup untuk berkeliling; Khor Al Adaid butuh tur dengan mobil 4x4.',
      visa: 'Bebas visa untuk kunjungan hingga 30 hari; siapkan tiket pulang atau lanjutan dan bukti penginapan. Cek aturan terbaru.',
      currency: 'Riyal Qatar (QAR)',
      flight: 'Sekitar 8 jam penerbangan langsung',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 6000000 },
      highlights: [
        { title: 'Museum Seni Islam', text: 'Gedung rancangan I. M. Pei di tepi laut dengan koleksi seni Islam dari tiga benua.' },
        { title: 'Souq Waqif', text: 'Pasar bergaya lama dengan rempah, kain, burung elang, dan restoran yang ramai malam hari.' },
        { title: 'Museum Nasional Qatar', text: 'Bangunan berbentuk kristal mawar gurun yang menceritakan sejarah Qatar.' },
        { title: 'Khor Al Adaid', text: 'Laut pedalaman yang dikelilingi bukit pasir, dicapai dengan safari 4x4.' }
      ],
      itinerary: [
        'Tiba, Corniche dan Museum Seni Islam, malam di Souq Waqif.',
        'Museum Nasional Qatar pagi, sore ke Katara dan The Pearl.',
        'Safari gurun ke Khor Al Adaid, lalu ke bandara.'
      ],
      tips: [
        'Qatar Airways punya paket stopover dengan hotel; cocok bila kamu transit menuju Eropa atau Afrika.',
        'Berpakaian sopan, menutup bahu dan lutut, di museum, mal, dan gedung pemerintah.',
        'Museum Seni Islam tutup pada hari tertentu; cek jadwal sebelum datang.'
      ],
      photo: { path: 'e/e4/Doha_-_Museum_of_Islamic_Art.jpg', w: 5154, by: 'Marek Śliwecki', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#f3b27e', '#fde2c2', '#fff3d8', '#c9b49a', '#6f6a74', '#45424e', '#3f8fb0'], sun: [320, 85], water: true }
    },
    {
      id: 'muscat',
      name: 'Muscat & Oman',
      place: 'Oman',
      country: 'Oman',
      region: 'asia-barat',
      coords: [23.5880, 58.3829],
      categories: ['budaya', 'gurun', 'gunung'],
      tagline: 'Masjid agung, wadi hijau toska, dan malam di gurun pasir.',
      summary: 'Muscat adalah ibu kota yang tenang di antara pegunungan cokelat dan Teluk Oman, tanpa gedung pencakar langit. Dari sini mudah menjelajah Oman: Wadi Shab dengan kolam hijau toska, benteng dan pasar di Nizwa, serta bukit pasir Wahiba tempat kamu bisa menginap di kemah gurun.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Hangat dan cerah. Mei–September sangat panas, sering di atas 40°C.',
      days: [5, 6],
      gateway: 'Bandara Internasional Muscat (MCT)',
      access: 'Bandara sekitar 30–40 menit dari Mutrah dengan taksi. Transportasi umum terbatas, jadi sewa mobil adalah cara terbaik menjelajah Oman; jalannya bagus dan rambu berbahasa Inggris.',
      visa: 'Bebas visa hingga 14 hari untuk kunjungan wisata; siapkan tiket pulang, bukti penginapan, dan asuransi perjalanan. Untuk tinggal lebih lama, ajukan e-Visa di situs Kepolisian Kerajaan Oman. Cek aturan terbaru.',
      currency: 'Rial Oman (OMR)',
      flight: 'Transit via Doha, Dubai, atau Abu Dhabi, total sekitar 10–12 jam',
      cost: { hemat: 900000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Masjid Agung Sultan Qaboos', text: 'Masjid dengan karpet tenun tangan raksasa dan lampu kristal; terbuka untuk wisatawan di pagi hari.' },
        { title: 'Mutrah', text: 'Souk beratap di tepi corniche, dengan kemenyan, perak, dan kain.' },
        { title: 'Wadi Shab', text: 'Jalan kaki di ngarai sampai kolam hijau toska, lalu berenang ke air terjun di dalam gua.' },
        { title: 'Nizwa dan Wahiba', text: 'Benteng dan pasar kambing Jumat di Nizwa, lalu malam di kemah gurun Wahiba.' }
      ],
      itinerary: [
        'Tiba, sore di Mutrah Corniche dan souk.',
        'Masjid Agung Sultan Qaboos pagi, Royal Opera House, dan Istana Al Alam.',
        'Pesisir timur: Bimmah Sinkhole dan Wadi Shab, menginap di Sur.',
        'Wadi Bani Khalid, lalu ke Wahiba Sands dan menginap di kemah gurun.',
        'Ke Nizwa: benteng dan souk, kembali ke Muscat.',
        'Pulang.'
      ],
      tips: [
        'Masjid Agung terbuka untuk non-Muslim pagi hari Sabtu–Kamis; perempuan wajib menutup kepala, lengan, dan kaki.',
        'Sewa mobil butuh SIM internasional; untuk masuk Wahiba, kemah biasanya bisa menjemput dari tepi gurun.',
        'Pakai sepatu air di Wadi Shab dan bawa kantong kedap air untuk ponsel.'
      ],
      photo: { path: '4/41/Muscat%2C_moschea_del_sultano_qaboos%2C_esterno_01.jpg', w: 7108, by: 'Francesco Bini', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#f3c08e', '#fde6c8', '#fff3da', '#c9b49a', '#8a7f74', '#4e4842', '#e2c08e'], sun: [320, 80], landmark: 'masjid', dunes: true }
    },
    {
      id: 'abu-dhabi',
      name: 'Abu Dhabi',
      place: 'Abu Dhabi, Uni Emirat Arab',
      country: 'Uni Emirat Arab',
      region: 'asia-barat',
      coords: [24.4539, 54.3773],
      categories: ['kota', 'budaya'],
      tagline: 'Masjid marmer putih, museum di bawah kubah berlubang, dan pulau hiburan.',
      summary: 'Ibu kota Uni Emirat Arab ini lebih tenang daripada Dubai, tetapi punya beberapa bangunan paling mengesankan di kawasan Teluk. Masjid Agung Sheikh Zayed berlapis marmer putih, Louvre Abu Dhabi berada di bawah kubah yang menyaring cahaya seperti hujan, dan Pulau Yas menjadi pusat taman hiburan dan sirkuit Formula 1.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Hangat dan nyaman. Juni–September sangat panas, sering lebih dari 40°C.',
      days: [2, 3],
      gateway: 'Bandara Internasional Zayed, Abu Dhabi (AUH)',
      access: 'Bandara sekitar 30–40 menit dari pusat kota dan 20 menit dari Masjid Sheikh Zayed dengan taksi. Bus kota tersedia, tetapi taksi atau taksi daring lebih praktis. Dubai sekitar 1,5 jam dengan bus atau mobil.',
      visa: 'Perlu visa yang diajukan sebelum berangkat, biasanya lewat maskapai, hotel, atau agen. Cek aturan terbaru.',
      currency: 'Dirham Uni Emirat Arab (AED)',
      flight: 'Sekitar 8 jam penerbangan langsung',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Masjid Agung Sheikh Zayed', text: 'Lebih dari 80 kubah marmer putih, terbuka gratis untuk pengunjung; paling indah menjelang senja.' },
        { title: 'Louvre Abu Dhabi', text: 'Museum di Pulau Saadiyat dengan kubah berlubang yang menjatuhkan "hujan cahaya".' },
        { title: 'Qasr Al Watan', text: 'Istana kepresidenan yang dibuka untuk umum, dengan aula besar dan perpustakaan.' },
        { title: 'Pulau Yas', text: 'Ferrari World, Yas Waterworld, dan sirkuit Yas Marina.' }
      ],
      itinerary: [
        'Tiba, sore dan senja di Masjid Agung Sheikh Zayed.',
        'Louvre Abu Dhabi pagi, Qasr Al Watan sore, malam di Corniche.',
        'Pulau Yas atau kayak di Taman Nasional Mangrove, lalu pulang.'
      ],
      tips: [
        'Daftar kunjungan Masjid Sheikh Zayed secara daring; pakaian harus longgar dan menutup tubuh, perempuan menutup kepala.',
        'Kunjungan wisata dihentikan sementara pada waktu shalat, terutama shalat Jumat; cek jam buka di situs resmi masjid.',
        'Etihad kadang menawarkan program stopover dengan hotel; cocok bila kamu transit ke Eropa.'
      ],
      photo: { path: '9/9c/Abu_dhabi_skylines_2014.jpg', w: 5726, by: 'Wadiia', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#f3c08e', '#fde6c8', '#fff3da', '#e9e2d6', '#8a7f74', '#4e4842', '#4b8fb0'], sun: [320, 80], landmark: 'masjid', water: true }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
