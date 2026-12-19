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
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
