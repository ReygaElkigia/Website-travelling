/* Destinasi di Asia (di luar Indonesia).
 * visa: ketentuan umum untuk pemegang paspor Indonesia; selalu cek aturan terbaru di kedutaan/situs resmi.
 * flight: perkiraan lama penerbangan dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  TRAVEL.add([
    {
      id: 'bangkok',
      name: 'Bangkok',
      place: 'Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      categories: ['kota', 'budaya'],
      tagline: 'Kuil berlapis emas, pasar terapung, dan kuliner jalanan 24 jam.',
      summary: 'Ibu kota Thailand ini memadukan istana dan kuil yang megah dengan pusat belanja raksasa dan jalanan yang tak pernah tidur. Sungai Chao Phraya menjadi jalur paling menyenangkan untuk berpindah antar-objek wisata.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Musim paling sejuk dan kering. Maret–Mei sangat panas.',
      days: [3, 4],
      gateway: 'Bandara Suvarnabhumi (BKK) atau Don Mueang (DMK)',
      access: 'Dari Suvarnabhumi, kereta Airport Rail Link menuju pusat kota sekitar 30 menit. Di kota, gunakan BTS Skytrain, MRT, dan perahu Chao Phraya Express agar terhindar dari macet.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 2800000 },
      highlights: [
        { title: 'Grand Palace dan Wat Phra Kaew', text: 'Kompleks istana dengan Kuil Buddha Zamrud yang paling dihormati di Thailand.' },
        { title: 'Wat Pho dan Wat Arun', text: 'Patung Buddha berbaring raksasa, lalu menyeberang ke kuil di tepi sungai.' },
        { title: 'Pasar akhir pekan Chatuchak', text: 'Ribuan lapak pakaian, kerajinan, tanaman, dan jajanan.' },
        { title: 'Kuliner Yaowarat', text: 'Pecinan Bangkok yang ramai dengan makanan kaki lima di malam hari.' }
      ],
      itinerary: [
        'Tiba, naik perahu di Chao Phraya, malam di Yaowarat.',
        'Grand Palace, Wat Pho, menyeberang ke Wat Arun saat senja.',
        'Pasar Chatuchak (akhir pekan) atau pasar terapung, malam di rooftop atau pasar malam.',
        'Belanja di Siam dan pulang.'
      ],
      tips: [
        'Grand Palace mewajibkan pakaian sopan: bahu dan lutut tertutup.',
        'Waspadai orang yang bilang tempat wisata "sedang tutup" lalu menawarkan tur; itu modus penipuan klasik.',
        'Pakai aplikasi taksi daring atau minta argo dinyalakan.'
      ],
      photo: { path: '2/25/Grand_Palace_Bangkok_%28Unsplash%29.jpg', w: 4896, by: 'Hanny Naibaho', license: 'CC0' },
      scene: { type: 'wat', palette: ['#f6b98a', '#fde4c8', '#fff2d6', '#c99a6b', '#8a5a3c', '#5a3826', '#6f8a80'], sun: [310, 80], river: true }
    },
    {
      id: 'chiang-mai',
      name: 'Chiang Mai',
      place: 'Thailand utara',
      country: 'Thailand',
      region: 'asia-tenggara',
      categories: ['budaya', 'gunung', 'satwa'],
      tagline: 'Kota tua bertembok di antara pegunungan, kuil, dan kafe.',
      summary: 'Chiang Mai lebih santai dari Bangkok. Kota tuanya dikelilingi parit dan dipenuhi ratusan kuil, sementara pegunungan di sekitarnya menawarkan air terjun, desa suku, dan suaka gajah.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Sejuk dan cerah. Maret–April sering berkabut asap dari pembakaran lahan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Chiang Mai (CNX)',
      access: 'Belum ada penerbangan langsung dari Jakarta; transit di Bangkok atau Kuala Lumpur. Dari Bangkok juga bisa naik kereta tidur semalam.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Baht Thailand (THB)',
      flight: 'Transit via Bangkok atau Kuala Lumpur, total sekitar 6–8 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2200000 },
      highlights: [
        { title: 'Wat Phra That Doi Suthep', text: 'Kuil emas di puncak bukit dengan pemandangan seluruh kota.' },
        { title: 'Kota tua', text: 'Bersepeda di antara Wat Chedi Luang, Wat Phra Singh, dan gang-gang berkafe.' },
        { title: 'Suaka gajah etis', text: 'Melihat gajah yang diselamatkan, tanpa atraksi tunggang.' },
        { title: 'Pasar malam', text: 'Pasar Minggu di Jalan Wualai dan Ratchadamnoen, penuh kerajinan dan jajanan.' }
      ],
      itinerary: [
        'Tiba, sore keliling kota tua dan pasar malam.',
        'Doi Suthep pagi, siang kelas memasak masakan Thai.',
        'Seharian di suaka gajah atau Doi Inthanon, gunung tertinggi Thailand.',
        'Kafe dan belanja kerajinan di Nimmanhaemin, lalu pulang.'
      ],
      tips: [
        'Pilih suaka gajah yang tidak menawarkan tunggang gajah atau pertunjukan.',
        'Sewa skuter hanya jika punya SIM internasional dan terbiasa; jalan gunung berkelok.',
        'Jika datang Maret–April, cek kualitas udara dan bawa masker.'
      ],
      photo: { path: '8/88/Chiang_Mai%2C_Thailand_%28Unsplash_74yB8FhZyWc%29.jpg', w: 4896, by: 'Jesse Schoff', license: 'CC0' },
      scene: { type: 'wat', palette: ['#b9d9e2', '#eef4ec', '#fff5da', '#7f9c84', '#9b5b36', '#5c3622', '#5f8a62'], sun: [80, 70] }
    },
    {
      id: 'singapura',
      name: 'Singapura',
      place: 'Singapura',
      country: 'Singapura',
      region: 'asia-tenggara',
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
      id: 'kuala-lumpur',
      name: 'Kuala Lumpur',
      place: 'Malaysia',
      country: 'Malaysia',
      region: 'asia-tenggara',
      categories: ['kota', 'budaya'],
      tagline: 'Menara kembar, gua kapur berkuil, dan kuliner yang akrab di lidah.',
      summary: 'Kuala Lumpur mudah dinikmati wisatawan Indonesia: bahasanya mirip, makanannya cocok, dan penerbangannya singkat. Gedung pencakar langit modern berdiri tak jauh dari bangunan kolonial dan pasar tradisional.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Hujan bisa turun kapan saja, biasanya sore hari. Juni–Agustus sedikit lebih kering.',
      days: [2, 3],
      gateway: 'Kuala Lumpur International Airport (KUL)',
      access: 'Kereta KLIA Ekspres dari bandara ke KL Sentral sekitar 30 menit. Di kota, gunakan LRT, MRT, dan monorel.',
      visa: 'Bebas visa untuk kunjungan wisata singkat. Wajib mengisi Malaysia Digital Arrival Card (MDAC) sebelum tiba.',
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
      id: 'hanoi-halong',
      name: 'Hanoi & Teluk Ha Long',
      place: 'Vietnam utara',
      country: 'Vietnam',
      region: 'asia-tenggara',
      categories: ['budaya', 'kota', 'pantai'],
      tagline: 'Kota tua yang riuh dan ribuan pulau kapur di teluk berkabut.',
      summary: 'Hanoi adalah ibu kota Vietnam dengan Kota Tua yang padat motor, kopi telur, dan danau di tengah kota. Beberapa jam ke timur, Teluk Ha Long menyuguhkan ribuan pulau kapur yang menjulang dari air hijau zamrud.',
      bestTime: 'Oktober–Desember, Maret–April',
      bestTimeNote: 'Cuaca sejuk dan cerah. Juli–September musim badai di teluk.',
      days: [4, 5],
      gateway: 'Bandara Noi Bai, Hanoi (HAN)',
      access: 'Dari bandara ke Kota Tua sekitar 45 menit dengan taksi atau bus. Ke Ha Long sekitar 2,5–3 jam lewat jalan tol, biasanya sudah termasuk paket kapal.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 4–5 jam, sering dengan transit',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2600000 },
      highlights: [
        { title: 'Kota Tua Hanoi', text: 'Jalan-jalan yang dinamai sesuai barang dagangan sejak zaman dulu.' },
        { title: 'Danau Hoan Kiem', text: 'Danau di jantung kota dengan kuil di pulau kecil.' },
        { title: 'Pelayaran Ha Long', text: 'Menginap semalam di kapal, kayak di antara tebing, dan masuk gua.' },
        { title: 'Kuliner Hanoi', text: 'Pho, bun cha, dan kopi telur di kedai-kedai kecil.' }
      ],
      itinerary: [
        'Tiba, sore keliling Kota Tua dan Hoan Kiem.',
        'Mausoleum Ho Chi Minh, Kuil Sastra, pertunjukan wayang air.',
        'Berangkat ke Ha Long, naik kapal, kayak dan menginap di kapal.',
        'Fajar di teluk, kembali ke Hanoi.',
        'Pulang.'
      ],
      tips: [
        'Menyeberang jalan dengan langkah tenang dan konsisten; motor akan menghindar.',
        'Bandingkan ulasan kapal Ha Long; kualitas dan keamanannya sangat beragam.',
        'Siapkan uang tunai dalam pecahan kecil; nominal dong besar dan mudah tertukar.'
      ],
      photo: { path: 'c/c5/Halong_Bay%2C_H%E1%BA%A1_Long_Bay%2C_Vietnam_%28Unsplash%29.jpg', w: 4608, by: 'Fré Sonneveld', license: 'CC0' },
      scene: { type: 'karst', palette: ['#c3d6d3', '#eef1ea', '#fbf3df', '#9fb7a9', '#6d8f7c', '#3f604f', '#5f9a8c'], sun: [300, 60] }
    },
    {
      id: 'siem-reap',
      name: 'Siem Reap & Angkor',
      place: 'Kamboja',
      country: 'Kamboja',
      region: 'asia-tenggara',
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
      id: 'tokyo',
      name: 'Tokyo',
      place: 'Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      categories: ['kota', 'budaya'],
      tagline: 'Metropolis raksasa yang tertib, dengan kuil di antara gedung kaca.',
      summary: 'Tokyo adalah kota yang tak habis dijelajahi: tiap distrik punya karakter sendiri, dari Shibuya yang gemerlap hingga Asakusa yang tradisional. Keretanya tepat waktu, jalanannya bersih, dan makanannya luar biasa di semua kelas harga.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sakura mekar sekitar akhir Maret–awal April; musim gugur sejuk dan cerah.',
      days: [4, 6],
      gateway: 'Bandara Haneda (HND) atau Narita (NRT)',
      access: 'Dari Haneda ke pusat kota sekitar 30 menit dengan kereta. Kartu IC (Suica/Pasmo) di ponsel memudahkan naik kereta, bus, dan belanja di minimarket.',
      visa: 'Pemegang e-paspor bisa mendaftar bebas visa (visa waiver) di kedutaan atau konsulat Jepang; selain itu perlu visa turis. Cek aturan terbaru.',
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7–7,5 jam penerbangan langsung',
      cost: { hemat: 1200000, sedang: 2300000, nyaman: 5000000 },
      highlights: [
        { title: 'Asakusa dan Senso-ji', text: 'Kuil tertua di Tokyo dengan jalan belanja Nakamise di depannya.' },
        { title: 'Shibuya dan Shinjuku', text: 'Penyeberangan tersibuk di dunia dan gang-gang izakaya di malam hari.' },
        { title: 'Meiji Jingu dan Harajuku', text: 'Kuil Shinto di tengah hutan, berdampingan dengan jalan mode anak muda.' },
        { title: 'Gunung Fuji', text: 'Perjalanan sehari ke danau Kawaguchiko untuk melihat Fuji.' }
      ],
      itinerary: [
        'Tiba, malam di Shinjuku.',
        'Asakusa, Senso-ji, Ueno, malam di Akihabara.',
        'Meiji Jingu, Harajuku, Shibuya, observatorium Shibuya Sky.',
        'Perjalanan sehari ke Kawaguchiko untuk melihat Fuji.',
        'Pasar Tsukiji, Ginza, lalu pulang.'
      ],
      tips: [
        'Tempat sampah umum jarang; bawa kantong untuk sampahmu sendiri.',
        'Jangan bicara keras atau menelepon di dalam kereta.',
        'Minimarket buka 24 jam dan menjual makanan siap saji yang enak dan murah.'
      ],
      photo: { path: '8/85/Urban_Tokyo_panorama_%28Unsplash%29.jpg', w: 5184, by: 'Joe Lewandowski', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f4b3a2', '#fde0d2', '#fff4e4', '#b4aebf', '#545a73', '#343a50', '#7a7f99'], sun: [90, 75], landmark: 'tokyo', fuji: true }
    },
    {
      id: 'kyoto',
      name: 'Kyoto',
      place: 'Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      categories: ['budaya'],
      tagline: 'Bekas ibu kota kekaisaran dengan ribuan kuil dan gerbang torii.',
      summary: 'Selama lebih dari seribu tahun Kyoto menjadi ibu kota Jepang, dan jejaknya masih terasa di kuil, taman batu, dan rumah kayu machiya. Kyoto paling memesona saat sakura atau daun musim gugur memerah.',
      bestTime: 'Maret–April, November',
      bestTimeNote: 'Sakura dan daun merah musim gugur; keduanya juga musim paling ramai.',
      days: [3, 4],
      gateway: 'Bandara Kansai, Osaka (KIX)',
      access: 'Dari Kansai, kereta ekspres Haruka ke Stasiun Kyoto sekitar 75 menit. Dari Tokyo, Shinkansen sekitar 2 jam 15 menit.',
      visa: 'Pemegang e-paspor bisa mendaftar bebas visa (visa waiver) di kedutaan atau konsulat Jepang; selain itu perlu visa turis. Cek aturan terbaru.',
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Osaka',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Fushimi Inari Taisha', text: 'Ribuan gerbang torii oranye yang mengular naik ke gunung.' },
        { title: 'Kiyomizu-dera', text: 'Kuil kayu di lereng bukit dengan teras menghadap kota.' },
        { title: 'Hutan bambu Arashiyama', text: 'Jalan setapak di antara batang bambu yang menjulang.' },
        { title: 'Gion', text: 'Distrik rumah teh tradisional, tempat geiko dan maiko masih berlatih.' }
      ],
      itinerary: [
        'Tiba, sore di Gion dan Jalan Hanamikoji.',
        'Fushimi Inari pagi-pagi, lalu Kiyomizu-dera dan Sannenzaka.',
        'Arashiyama: hutan bambu, Tenryu-ji, lalu Kinkaku-ji.',
        'Perjalanan sehari ke Nara untuk melihat rusa dan Todai-ji, lalu pulang.'
      ],
      tips: [
        'Datang ke tempat populer sebelum pukul 8 pagi untuk menghindari keramaian.',
        'Jangan memotret atau menghalangi geiko dan maiko di Gion; beberapa gang melarang foto.',
        'Bus kota sering penuh; kombinasikan dengan kereta dan jalan kaki.'
      ],
      photo: { path: '7/79/Orange_hallway_leading_to_Kyoto_Prefecture_%28Unsplash%29.jpg', w: 5184, by: 'Peter Gabas', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#f6c2b5', '#fde6dc', '#fff4e6', '#a9b39d', '#6f7d63', '#3e2f2f', '#e8a3b4'], sun: [310, 70] }
    },
    {
      id: 'seoul',
      name: 'Seoul',
      place: 'Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      categories: ['kota', 'budaya'],
      tagline: 'Istana Joseon, pasar malam, dan budaya pop yang mendunia.',
      summary: 'Seoul memadukan istana dan desa hanok berusia ratusan tahun dengan distrik mode, kafe, dan K-pop. Gunung-gunung yang mengelilingi kota membuat pendakian ringan bisa dilakukan tanpa keluar dari jalur kereta bawah tanah.',
      bestTime: 'April–Juni, September–November',
      bestTimeNote: 'Musim semi dan gugur sejuk. Musim dingin bisa di bawah nol derajat.',
      days: [4, 5],
      gateway: 'Bandara Incheon (ICN)',
      access: 'AREX dari Incheon ke Stasiun Seoul sekitar 45–60 menit. Kartu T-money untuk kereta bawah tanah dan bus.',
      visa: 'Perlu visa turis yang diajukan sebelum berangkat. Cek aturan terbaru di Kedutaan Korea.',
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Gyeongbokgung', text: 'Istana utama Dinasti Joseon; masuk gratis jika memakai hanbok.' },
        { title: 'Bukchon Hanok Village', text: 'Permukiman rumah tradisional di lereng antara dua istana.' },
        { title: 'Myeongdong dan Gwangjang', text: 'Belanja kosmetik dan jajanan, lalu makan di pasar tradisional.' },
        { title: 'N Seoul Tower', text: 'Menara di Gunung Namsan dengan pemandangan kota di malam hari.' }
      ],
      itinerary: [
        'Tiba, malam di Myeongdong.',
        'Gyeongbokgung, Bukchon, Insadong.',
        'Pasar Gwangjang, Dongdaemun, malam di N Seoul Tower.',
        'Hongdae dan Sungai Han, atau perjalanan sehari ke Nami atau DMZ.',
        'Pulang.'
      ],
      tips: [
        'Aplikasi peta lokal (Naver Map atau KakaoMap) lebih akurat dibanding Google Maps.',
        'Tur DMZ harus lewat operator resmi dan membawa paspor.',
        'Banyak restoran menyajikan minimal dua porsi untuk menu barbeku.'
      ],
      photo: { path: 'f/fb/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%2C_Seoul%2C_South_Korea_%28Unsplash%29.jpg', w: 3264, by: 'Jenny Kim', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#8fa59a', '#52627a', '#323e54', '#6d8aa6'], sun: [80, 60], landmark: 'namsan' }
    },
    {
      id: 'hong-kong',
      name: 'Hong Kong',
      place: 'Hong Kong',
      country: 'Hong Kong',
      region: 'asia-timur',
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
      categories: ['budaya', 'gunung'],
      tagline: 'Balon udara di atas lembah cerobong peri.',
      summary: 'Di Anatolia tengah, erosi membentuk tiang-tiang batu yang disebut cerobong peri. Penduduk zaman dulu memahat gereja, rumah, bahkan kota bawah tanah di batuan lunaknya. Kini, ratusan balon udara terbang di atasnya setiap pagi saat cuaca baik.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Suhu nyaman dan peluang balon terbang lebih tinggi.',
      days: [3, 3],
      gateway: 'Bandara Kayseri (ASR) atau Nevşehir (NAV)',
      access: 'Terbang ke Istanbul, lalu penerbangan domestik sekitar 1 jam 20 menit ke Kayseri atau Nevşehir, dilanjutkan shuttle ke Göreme.',
      visa: 'Perlu visa; untuk wisata biasanya bisa mengajukan e-Visa daring. Cek aturan terbaru.',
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
      id: 'beijing',
      name: 'Beijing & Tembok Besar',
      place: 'Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      categories: ['budaya', 'kota'],
      tagline: 'Kota Terlarang, hutong, dan Tembok Besar di punggung bukit.',
      summary: 'Beijing adalah ibu kota kekaisaran Tiongkok selama berabad-abad. Kota Terlarang dan Kuil Surga masih berdiri di tengah kota modern, gang-gang hutong menyimpan kehidupan sehari-hari warga, dan satu sampai dua jam ke utara, Tembok Besar meliuk di punggung pegunungan.',
      bestTime: 'September–Oktober, April–Mei',
      bestTimeNote: 'Sejuk dan cerah. Musim dingin sangat dingin, musim panas panas dan lembap; awal Oktober libur nasional sangat ramai.',
      days: [4, 5],
      gateway: 'Bandara Beijing Capital (PEK) atau Daxing (PKX)',
      access: 'Kereta bandara menghubungkan kedua bandara dengan jaringan subway kota. Untuk Tembok Besar Mutianyu, naik bus wisata atau mobil sewaan sekitar 1,5 jam.',
      visa: 'Umumnya perlu visa turis Tiongkok (visa L) yang diajukan lewat pusat layanan visa. Cek kebijakan bebas visa dan bebas visa transit terbaru sebelum berangkat.',
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Sekitar 7 jam penerbangan langsung',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Tembok Besar Mutianyu', text: 'Bagian tembok yang sudah dipugar, dengan kereta gantung dan seluncuran turun.' },
        { title: 'Kota Terlarang', text: 'Istana kekaisaran dengan ratusan bangunan beratap kuning.' },
        { title: 'Kuil Surga', text: 'Altar kekaisaran di taman tempat warga senam dan bermain musik setiap pagi.' },
        { title: 'Hutong', text: 'Bersepeda di gang-gang tua di sekitar Houhai dan Nanluoguxiang.' }
      ],
      itinerary: [
        'Tiba, Lapangan Tiananmen dan Jalan Qianmen.',
        'Kota Terlarang, lalu Taman Jingshan untuk melihat atapnya dari atas.',
        'Seharian ke Tembok Besar Mutianyu.',
        'Kuil Surga pagi, Istana Musim Panas siang, malam di hutong.',
        'Belanja dan pulang.'
      ],
      tips: [
        'Pasang Alipay atau WeChat Pay dan hubungkan kartu luar negeri; banyak tempat tidak menerima tunai atau kartu fisik.',
        'Google, WhatsApp, dan Instagram diblokir; siapkan aplikasi alternatif sebelum berangkat.',
        'Tiket Kota Terlarang dipesan dengan nomor paspor beberapa hari sebelumnya dan sering habis.'
      ],
      photo: { path: 'f/fa/Great_Wall_of_China_July_2006.JPG', w: 2288, by: 'Velatrix', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#b9c8d8', '#e8eef2', '#fff3dc', '#9a8f8a', '#8a3a2a', '#5a2a20', '#c9a46a'], sun: [80, 70], torii: false }
    },
    {
      id: 'zhangjiajie',
      name: 'Zhangjiajie',
      place: 'Hunan, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      categories: ['gunung'],
      tagline: 'Ribuan pilar batu menjulang dari kabut.',
      summary: 'Taman Nasional Hutan Zhangjiajie dipenuhi ribuan pilar batu pasir yang menjulang ratusan meter, sering diselimuti kabut. Pemandangan inilah yang mengilhami gunung melayang di film Avatar. Di dekatnya, Gunung Tianmen punya kereta gantung panjang, jalan kaca di tebing, dan Gerbang Surga.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hijau dan sejuk. Juli–Agustus dan awal Oktober sangat ramai.',
      days: [3, 4],
      gateway: 'Bandara Zhangjiajie Hehua (DYG)',
      access: 'Terbang ke Zhangjiajie lewat kota besar di Tiongkok, atau ke Changsha lalu kereta cepat ke Zhangjiajie Barat sekitar 3 jam. Dari kota ke gerbang taman nasional sekitar 1 jam.',
      visa: 'Umumnya perlu visa turis Tiongkok (visa L) yang diajukan lewat pusat layanan visa. Cek kebijakan bebas visa terbaru sebelum berangkat.',
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit di kota besar Tiongkok, total sekitar 9–12 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2700000 },
      highlights: [
        { title: 'Yuanjiajie', text: 'Area pilar batu paling terkenal, termasuk "Gunung Halleluya".' },
        { title: 'Lift Bailong', text: 'Lift kaca di sisi tebing setinggi lebih dari 300 meter.' },
        { title: 'Gunung Tianmen', text: 'Kereta gantung panjang, jalan kaca di tebing, dan 999 anak tangga ke Gerbang Surga.' },
        { title: 'Sungai Jinbian', text: 'Jalan setapak datar di dasar lembah di antara pilar batu.' }
      ],
      itinerary: [
        'Tiba di Zhangjiajie, menuju Desa Wulingyuan.',
        'Taman nasional: Sungai Jinbian, Lift Bailong, Yuanjiajie.',
        'Taman nasional: Tianzi Shan dan sisi lain yang belum dikunjungi.',
        'Gunung Tianmen, lalu pulang.'
      ],
      tips: [
        'Tiket taman nasional berlaku beberapa hari; menginap di Wulingyuan agar bisa masuk pagi.',
        'Datang di hari kerja dan pagi hari untuk menghindari antrean shuttle.',
        'Pasang Alipay atau WeChat Pay dan siapkan aplikasi peta lokal.'
      ],
      scene: { type: 'karst', palette: ['#c4d4dc', '#eef2f0', '#fff4dc', '#7f9a84', '#55745c', '#34503c', '#8fae9a'], sun: [300, 60] }
    },
    {
      id: 'taipei',
      name: 'Taipei & Jiufen',
      place: 'Taiwan',
      country: 'Taiwan',
      region: 'asia-timur',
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
      id: 'jeju',
      name: 'Pulau Jeju',
      place: 'Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      categories: ['pantai', 'gunung'],
      tagline: 'Pulau vulkanik dengan kawah matahari terbit dan penyelam haenyeo.',
      summary: 'Jeju adalah pulau vulkanik di selatan Semenanjung Korea. Gunung Hallasan berdiri di tengahnya, kawah Seongsan Ilchulbong menjulang dari laut di timur, dan pesisirnya penuh tebing basal, pantai, dan desa penyelam perempuan haenyeo. Pulau ini punya aturan masuk sendiri yang lebih longgar daripada daratan Korea.',
      bestTime: 'April–Mei, September–November',
      bestTimeNote: 'Sejuk dan cerah; April ladang canola menguning. Juli–Agustus panas dan musim topan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Jeju (CJU)',
      access: 'Belum ada penerbangan langsung dari Jakarta; terbang ke Jeju lewat Singapura, Kuala Lumpur, atau Bangkok. Di pulau, sewa mobil (perlu SIM internasional) atau ikut tur harian.',
      visa: 'Bebas visa hingga 30 hari bila terbang langsung ke Jeju dari luar negeri tanpa singgah di bandara lain di Korea. Untuk ke daratan Korea tetap perlu visa Korea. Cek aturan terbaru sebelum berangkat.',
      currency: 'Won Korea (KRW)',
      flight: 'Transit via Singapura atau Kuala Lumpur, total sekitar 9–11 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Seongsan Ilchulbong', text: 'Kawah tuff di tepi laut; mendaki saat fajar untuk matahari terbit.' },
        { title: 'Gunung Hallasan', text: 'Gunung tertinggi Korea Selatan, dengan jalur pendakian sehari.' },
        { title: 'Manjanggul', text: 'Gua lava panjang yang terbentuk dari aliran lava purba.' },
        { title: 'Pulau Udo', text: 'Pulau kecil dengan pantai pasir karang dan es krim kacang lokal.' }
      ],
      itinerary: [
        'Tiba, sore ke pesisir Aewol dan kafe tepi laut.',
        'Timur: Seongsan saat fajar, Pulau Udo, Manjanggul.',
        'Selatan: Air Terjun Cheonjiyeon, tebing Jusangjeolli, Seogwipo.',
        'Hallasan (pendakian sehari) atau santai, lalu pulang.'
      ],
      tips: [
        'Untuk pendakian puncak Hallasan, reservasi daring diperlukan; cek kuota sebelum berangkat.',
        'Transportasi umum ada tetapi jarang; sewa mobil jauh lebih praktis.',
        'Pastikan rute penerbanganmu tidak transit di bandara Korea lain bila memakai bebas visa Jeju.'
      ],
      photo: { path: 'f/fc/Seongsan_Ilchulbong_01.jpg', w: 5084, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#7f9a84', '#55745c', '#34503c', '#3f9fb6'], sun: [80, 60], calm: true }
    },
    {
      id: 'delhi-agra-jaipur',
      name: 'Delhi, Agra & Jaipur',
      place: 'India utara',
      country: 'India',
      region: 'asia-selatan',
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
      id: 'hoi-an',
      name: 'Hoi An & Da Nang',
      place: 'Vietnam tengah',
      country: 'Vietnam',
      region: 'asia-tenggara',
      categories: ['budaya', 'pantai'],
      tagline: 'Kota tua berlentera, penjahit kilat, dan pantai panjang.',
      summary: 'Hoi An adalah kota pelabuhan tua yang terpelihara, dengan rumah dagang bercat kuning, jembatan beratap, dan lentera warna-warni yang menyala setiap malam. Tetangganya, Da Nang, punya pantai panjang, Pegunungan Marmer, dan Bukit Ba Na dengan jembatan yang ditopang tangan raksasa.',
      bestTime: 'Februari–April',
      bestTimeNote: 'Sejuk dan kering. Mei–Agustus panas; September–Desember musim hujan dan kota tua bisa banjir.',
      days: [3, 4],
      gateway: 'Bandara Internasional Da Nang (DAD)',
      access: 'Hoi An sekitar 45 menit dari bandara Da Nang dengan taksi daring atau mobil jemputan. Di Hoi An, jalan kaki dan sepeda cukup untuk kota tua.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit via Ho Chi Minh City, Kuala Lumpur, atau Singapura, total sekitar 5–7 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2200000 },
      highlights: [
        { title: 'Kota tua Hoi An', text: 'Rumah dagang, aula perkumpulan, dan Jembatan Jepang beratap.' },
        { title: 'Malam berlentera', text: 'Lentera menyala di sepanjang Sungai Thu Bon, dengan lampion yang dihanyutkan.' },
        { title: 'Bukit Ba Na', text: 'Kereta gantung ke puncak dan Jembatan Emas yang ditopang tangan batu.' },
        { title: 'Pegunungan Marmer', text: 'Bukit kapur dengan gua dan pagoda di dalamnya, di antara Da Nang dan Hoi An.' }
      ],
      itinerary: [
        'Tiba di Da Nang, ke Hoi An, malam di kota tua berlentera.',
        'Kota tua pagi, pesan pakaian di penjahit, sore bersepeda ke sawah dan Pantai An Bang.',
        'Bukit Ba Na atau Situs My Son.',
        'Pegunungan Marmer dan Pantai My Khe, lalu pulang dari Da Nang.'
      ],
      tips: [
        'Tiket kota tua Hoi An dibeli di loket dan berlaku untuk beberapa bangunan bersejarah.',
        'Penjahit butuh satu sampai dua hari dan satu kali fitting; pesan di hari pertama.',
        'Cari restoran halal di Da Nang bila perlu; di Hoi An pilihannya lebih sedikit.'
      ],
      photo: { path: 'e/e3/H%E1%BB%99i_An%2C_Vietnam_%28Unsplash_rem9J638fPs%29.jpg', w: 2700, by: 'Kate Ferguson', license: 'CC0' },
      scene: { type: 'kota', palette: ['#f6c08a', '#fde6c8', '#fff3d8', '#d9b46a', '#b08a3c', '#6a4a26', '#5f8a80'], sun: [310, 80], calm: true }
    },
    {
      id: 'phuket-krabi',
      name: 'Phuket & Krabi',
      place: 'Thailand selatan',
      country: 'Thailand',
      region: 'asia-tenggara',
      categories: ['pantai', 'laut'],
      tagline: 'Tebing kapur di laut Andaman dan pulau-pulau berpasir putih.',
      summary: 'Pesisir Andaman Thailand dipenuhi tebing kapur yang menjulang langsung dari laut hijau toska. Phuket adalah pulau terbesar dengan pilihan penginapan paling banyak, sedangkan Krabi punya Railay, semenanjung yang hanya bisa dicapai dengan perahu. Di antara keduanya ada Kepulauan Phi Phi dan Teluk Phang Nga.',
      bestTime: 'November–April',
      bestTimeNote: 'Laut tenang dan langit cerah. Mei–Oktober musim hujan dan ombak; Maya Bay biasanya ditutup sementara setiap tahun.',
      days: [4, 5],
      gateway: 'Bandara Internasional Phuket (HKT) atau Krabi (KBV)',
      access: 'Terbang ke Phuket atau Krabi, langsung atau lewat Bangkok dan Kuala Lumpur. Feri Phuket–Phi Phi–Krabi sekitar 2–3 jam, dan Railay dicapai dengan perahu panjang dari Ao Nang.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).',
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam bila langsung, atau transit via Kuala Lumpur atau Bangkok',
      cost: { hemat: 500000, sedang: 1200000, nyaman: 3000000 },
      highlights: [
        { title: 'Railay', text: 'Pantai di bawah tebing kapur, surga pemanjat tebing, hanya bisa dicapai perahu.' },
        { title: 'Phi Phi dan Maya Bay', text: 'Laguna dan teluk berdinding tebing; berenang di Maya Bay tidak diizinkan.' },
        { title: 'Teluk Phang Nga', text: 'Kayak di antara pulau karst dan gua laut, termasuk Pulau James Bond.' },
        { title: 'Kota tua Phuket', text: 'Ruko Sino-Portugis berwarna pastel dan pasar malam akhir pekan.' }
      ],
      itinerary: [
        'Tiba di Phuket, sore di kota tua Phuket.',
        'Tur perahu ke Teluk Phang Nga dan kayak di gua laut.',
        'Feri ke Phi Phi, snorkeling dan Maya Bay.',
        'Lanjut ke Krabi, perahu panjang ke Railay.',
        'Tur empat pulau Krabi, lalu pulang dari Krabi.'
      ],
      tips: [
        'Pilih operator tur yang memakai jaket pelampung dan tidak memberi makan ikan.',
        'Di musim hujan, bendera merah di pantai berarti arus berbahaya; jangan berenang.',
        'Bayar biaya taman nasional dengan tunai di loket atau saat tur.'
      ],
      photo: { path: '4/48/Phi_Phi_From_Above_%28Unsplash%29.jpg', w: 3992, by: 'Jakob Owens', license: 'CC0' },
      scene: { type: 'karst', palette: ['#8fd0ea', '#e2f4f6', '#fff6dc', '#3f8f6f', '#2f7f60', '#1f5a45', '#1fa3be'], sun: [300, 60] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
