/* Destinasi di Thailand. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var THAI = 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN). Wajib mengisi Thailand Digital Arrival Card (TDAC) daring sebelum tiba.';

  TRAVEL.add([
    {
      id: 'bangkok',
      name: 'Bangkok',
      place: 'Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [13.7500, 100.4913],
      categories: ['kota', 'budaya'],
      tagline: 'Kuil berlapis emas, pasar terapung, dan kuliner jalanan 24 jam.',
      summary: 'Ibu kota Thailand ini memadukan istana dan kuil yang megah dengan pusat belanja raksasa dan jalanan yang tak pernah tidur. Sungai Chao Phraya menjadi jalur paling menyenangkan untuk berpindah antar-objek wisata.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Musim paling sejuk dan kering. Maret–Mei sangat panas.',
      days: [3, 4],
      gateway: 'Bandara Suvarnabhumi (BKK) atau Don Mueang (DMK)',
      access: 'Dari Suvarnabhumi, kereta Airport Rail Link menuju pusat kota sekitar 30 menit. Di kota, gunakan BTS Skytrain, MRT, dan perahu Chao Phraya Express agar terhindar dari macet.',
      visa: THAI,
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
      coords: [18.7883, 98.9853],
      categories: ['budaya', 'gunung', 'satwa'],
      tagline: 'Kota tua bertembok di antara pegunungan, kuil, dan kafe.',
      summary: 'Chiang Mai lebih santai dari Bangkok. Kota tuanya dikelilingi parit dan dipenuhi ratusan kuil, sementara pegunungan di sekitarnya menawarkan air terjun, desa suku, dan suaka gajah.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Sejuk dan cerah. Maret–April sering berkabut asap dari pembakaran lahan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Chiang Mai (CNX)',
      access: 'Belum ada penerbangan langsung dari Jakarta; transit di Bangkok atau Kuala Lumpur. Dari Bangkok juga bisa naik kereta tidur semalam.',
      visa: THAI,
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
      id: 'phuket-krabi',
      name: 'Phuket & Krabi',
      place: 'Thailand selatan',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [7.8804, 98.3923],
      categories: ['pantai', 'laut'],
      tagline: 'Tebing kapur di laut Andaman dan pulau-pulau berpasir putih.',
      summary: 'Pesisir Andaman Thailand dipenuhi tebing kapur yang menjulang langsung dari laut hijau toska. Phuket adalah pulau terbesar dengan pilihan penginapan paling banyak, sedangkan Krabi punya Railay, semenanjung yang hanya bisa dicapai dengan perahu. Di antara keduanya ada Kepulauan Phi Phi dan Teluk Phang Nga.',
      bestTime: 'November–April',
      bestTimeNote: 'Laut tenang dan langit cerah. Mei–Oktober musim hujan dan ombak; Maya Bay biasanya ditutup sementara setiap tahun.',
      days: [4, 5],
      gateway: 'Bandara Internasional Phuket (HKT) atau Krabi (KBV)',
      access: 'Terbang ke Phuket atau Krabi, langsung atau lewat Bangkok dan Kuala Lumpur. Feri Phuket–Phi Phi–Krabi sekitar 2–3 jam, dan Railay dicapai dengan perahu panjang dari Ao Nang.',
      visa: THAI,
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
    },
    {
      id: 'ayutthaya',
      name: 'Ayutthaya',
      place: 'Thailand Tengah',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [14.3557, 100.5671],
      categories: ['budaya'],
      tagline: 'Reruntuhan kerajaan Siam kuno dan kepala Buddha di akar pohon.',
      summary: 'Ayutthaya adalah ibu kota Kerajaan Siam selama empat abad sampai dihancurkan pada 1767. Reruntuhan kuil, prang, dan stupa bata merahnya kini menjadi Situs Warisan Dunia yang dikelilingi sungai. Di Wat Mahathat, kepala patung Buddha terbelit akar pohon beringin, dan di sore hari kapal menyusuri sungai melewati kuil-kuil berlampu.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Musim kering yang lebih sejuk. Maret–Mei sangat panas; Juni–Oktober hujan dan kadang banjir.',
      days: [1, 2],
      gateway: 'Bandara Don Mueang (DMK) atau Suvarnabhumi (BKK), Bangkok',
      access: 'Kereta dari Bangkok ke Ayutthaya sekitar 1,5–2 jam, atau minivan sekitar 1,5 jam. Di kota, sewa sepeda, skuter, atau tuk-tuk per jam.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Bangkok',
      cost: { hemat: 400000, sedang: 850000, nyaman: 2000000 },
      highlights: [
        { title: 'Wat Mahathat', text: 'Kuil dengan kepala Buddha batu yang terbelit akar pohon.' },
        { title: 'Wat Phra Si Sanphet', text: 'Tiga stupa besar berjajar di bekas kompleks istana.' },
        { title: 'Wat Chaiwatthanaram', text: 'Prang bergaya Khmer di tepi sungai, indah saat matahari terbenam.' },
        { title: 'Kapal sungai senja', text: 'Menyusuri sungai yang mengelilingi pulau kota tua.' }
      ],
      itinerary: [
        'Kereta dari Bangkok, bersepeda ke Wat Mahathat, Wat Phra Si Sanphet, dan Wat Ratchaburana.',
        'Wat Chaiwatthanaram saat senja dan kapal sungai, lalu kembali ke Bangkok.'
      ],
      tips: [
        'Jangan berpose lebih tinggi dari kepala Buddha di Wat Mahathat; jongkoklah saat berfoto.',
        'Pakai pakaian menutup bahu dan lutut di area kuil.',
        'Matahari terik; mulai pagi-pagi dan bawa air.'
      ],
      photo: { path: '4/4d/Temple_Wat_Chai_Watthanaram_3.jpg', w: 5322, by: 'Welcome to Thailand', license: 'CC0' },
      scene: { type: 'angkor', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#b9764a', '#8a4a2a', '#5a3020', '#7f9a6a'], sun: [300, 70] }
    },
    {
      id: 'pattaya',
      name: 'Pattaya',
      place: 'Chonburi, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [12.9276, 100.8771],
      categories: ['pantai', 'kota'],
      tagline: 'Kota pantai terdekat dari Bangkok, Pulau Koh Larn, dan kuil kayu raksasa.',
      summary: 'Pattaya adalah kota pantai yang ramai dua jam dari Bangkok, dengan hiburan malam, taman hiburan, dan pusat belanja. Di luar keramaian itu ada Sanctuary of Truth, kuil kayu berukir raksasa di tepi laut, pantai jernih di Pulau Koh Larn yang hanya 30 menit dengan feri, dan Taman Tropis Nong Nooch.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Kering dan laut tenang. Maret–Mei panas; Juni–Oktober hujan sesekali.',
      days: [2, 3],
      gateway: 'Bandara U-Tapao (UTP) atau Suvarnabhumi (BKK)',
      access: 'Bus atau minivan dari Bandara Suvarnabhumi ke Pattaya sekitar 2 jam. Feri ke Koh Larn dari Dermaga Bali Hai sekitar 30–45 menit. Songthaew biru keliling kota dengan tarif murah.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Bangkok',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2500000 },
      highlights: [
        { title: 'Sanctuary of Truth', text: 'Bangunan kayu setinggi 105 meter yang seluruhnya dipahat.' },
        { title: 'Pulau Koh Larn', text: 'Pantai pasir putih dan air jernih, cocok untuk perjalanan sehari.' },
        { title: 'Nong Nooch', text: 'Taman tropis luas dengan taman bergaya Prancis dan kebun kaktus.' },
        { title: 'Bukit Pratumnak', text: 'Titik pandang Teluk Pattaya dan Buddha Emas di Khao Chi Chan.' }
      ],
      itinerary: [
        'Tiba dari Bangkok, sore di Bukit Pratumnak.',
        'Koh Larn seharian.',
        'Sanctuary of Truth dan Nong Nooch, lalu kembali ke Bangkok.'
      ],
      tips: [
        'Sepakati tarif songthaew sebelum naik untuk rute di luar jalur biasa.',
        'Hindari jet ski sewaan di pantai kota; sering ada sengketa ganti rugi.',
        'Jomtien lebih tenang daripada pantai utama Pattaya.'
      ],
      photo: { path: '7/7f/%D0%A5%D1%80%D0%B0%D0%BC_%D0%86%D1%81%D1%82%D0%B8%D0%BD%D0%B8%2C_%D0%9F%D0%B0%D1%82%D1%82%D0%B0%D0%B9%D1%8F.jpg', w: 5472, by: 'Olexdj', license: 'Domain publik' },
      scene: { type: 'skyline', palette: ['#9fd0ea', '#e2f4f6', '#fff6da', '#b8c0c8', '#6a7686', '#3e4858', '#2fa8c4'], sun: [300, 56], water: true }
    },
    {
      id: 'koh-samui',
      name: 'Koh Samui, Phangan & Tao',
      place: 'Teluk Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [9.5120, 100.0136],
      categories: ['pantai', 'laut'],
      tagline: 'Tiga pulau Teluk Thailand: resor santai, pesta bulan purnama, dan sekolah selam.',
      summary: 'Koh Samui adalah pulau resor dengan pantai berpohon kelapa, Buddha Besar, dan Taman Laut Ang Thong. Koh Phangan di sebelahnya terkenal dengan Pesta Bulan Purnama di Haad Rin, tetapi juga punya pantai-pantai sepi. Koh Tao, yang terkecil, adalah salah satu tempat termurah di dunia untuk belajar menyelam, dengan terumbu karang dan hiu karang.',
      bestTime: 'Januari–Agustus',
      bestTimeNote: 'Berbeda dengan pantai Andaman, Teluk Thailand paling basah Oktober–Desember. Februari–April paling kering dan cerah.',
      days: [5, 7],
      gateway: 'Bandara Samui (USM) atau Surat Thani (URT)',
      access: 'Terbang langsung ke Samui dari Bangkok, atau ke Surat Thani lalu bus dan feri sekitar 3–4 jam. Kapal cepat Samui–Phangan sekitar 30 menit, Phangan–Tao sekitar 1–2 jam.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit lewat Bangkok atau Kuala Lumpur, total sekitar 6–9 jam',
      cost: { hemat: 550000, sedang: 1300000, nyaman: 3500000 },
      highlights: [
        { title: 'Taman Laut Ang Thong', text: 'Tur kapal ke 42 pulau karst dengan laguna dan titik pandang.' },
        { title: 'Pesta Bulan Purnama', text: 'Pesta pantai semalam suntuk di Haad Rin, Koh Phangan.' },
        { title: 'Menyelam di Koh Tao', text: 'Kursus selam bersertifikat dengan biaya terjangkau.' },
        { title: 'Koh Nang Yuan', text: 'Tiga pulau kecil yang terhubung gosong pasir di dekat Koh Tao.' }
      ],
      itinerary: [
        'Tiba di Samui, Pantai Chaweng.',
        'Buddha Besar, Wat Plai Laem, dan Fisherman’s Village.',
        'Tur Taman Laut Ang Thong.',
        'Kapal ke Koh Phangan, pantai Thong Nai Pan.',
        'Kapal ke Koh Tao, snorkeling Nang Yuan.',
        'Menyelam atau bersantai di Koh Tao.',
        'Kapal dan penerbangan pulang.'
      ],
      tips: [
        'Penerbangan ke Bandara Samui mahal; rute lewat Surat Thani jauh lebih murah.',
        'Pesta Bulan Purnama sangat ramai; jaga minuman dan barang berharga.',
        'Jangan menyewa skuter tanpa SIM dan pengalaman; jalanan pulau curam dan banyak kecelakaan.'
      ],
      photo: { path: '6/61/Ko_Samui%2C_Thailand_%28Unsplash_FgiVhlKhOCc%29.jpg', w: 5616, by: 'Anthony Delanoix', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#3f7a52', '#45c3c9', '#f6eed8', '#1f9fb6'], sun: [80, 52], peak: true }
    },
    {
      id: 'chiang-rai',
      name: 'Chiang Rai',
      place: 'Thailand Utara',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [19.9105, 99.8406],
      categories: ['budaya', 'gunung'],
      tagline: 'Kuil Putih yang berkilau, Kuil Biru, dan Segitiga Emas di perbatasan tiga negara.',
      summary: 'Chiang Rai adalah kota kecil di ujung utara Thailand yang terkenal dengan kuil-kuil modernnya yang unik. Wat Rong Khun, Kuil Putih, berkilau dengan kaca dan ukiran putih, Wat Rong Suea Ten berwarna biru menyala, dan Baan Dam adalah kompleks rumah hitam karya seniman. Di utara, Segitiga Emas mempertemukan Thailand, Laos, dan Myanmar di Sungai Mekong.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Sejuk dan kering; pagi di pegunungan bisa dingin. Maret–April berasap karena pembakaran ladang.',
      days: [2, 3],
      gateway: 'Bandara Mae Fah Luang, Chiang Rai (CEI)',
      access: 'Bus dari Chiang Mai sekitar 3 jam. Kuil Putih sekitar 20 menit dari kota dengan songthaew atau mobil sewaan.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit lewat Bangkok, total sekitar 6–9 jam',
      cost: { hemat: 400000, sedang: 850000, nyaman: 2000000 },
      highlights: [
        { title: 'Wat Rong Khun', text: 'Kuil Putih dengan jembatan di atas lautan tangan dan mural modern.' },
        { title: 'Wat Rong Suea Ten', text: 'Kuil Biru dengan patung Buddha putih di dalam ruang biru tua.' },
        { title: 'Baan Dam', text: 'Kumpulan rumah hitam berisi karya seni dari tulang dan kulit hewan.' },
        { title: 'Segitiga Emas', text: 'Pertemuan tiga negara di Sungai Mekong dan Museum Opium.' }
      ],
      itinerary: [
        'Tiba, Kuil Biru dan Menara Jam saat lampu menyala.',
        'Kuil Putih dan Baan Dam, malam di pasar malam.',
        'Segitiga Emas dan kebun teh Doi Mae Salong, lalu pulang.'
      ],
      tips: [
        'Datang ke Kuil Putih saat buka; siang hari sangat ramai.',
        'Chiang Rai bisa dikunjungi sebagai perjalanan sehari dari Chiang Mai, tapi menginap lebih santai.',
        'Pakaian sopan wajib di semua kuil.'
      ],
      photo: { path: 'a/a6/Chiang_Rai_-_Wat_Rong_Khun_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%B8%E0%B9%88%E0%B8%99_%282026%29_-_img_11.jpg', w: 5621, by: 'Chainwit', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'wat', palette: ['#b9d9e2', '#eef4f4', '#fff6ea', '#9fb0a8', '#e8eef2', '#b8c4cc', '#7f9a84'], sun: [80, 70] }
    },
    {
      id: 'pai',
      name: 'Pai',
      place: 'Mae Hong Son, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [19.3583, 98.4405],
      categories: ['gunung'],
      tagline: 'Lembah pegunungan yang santai dengan ngarai, air terjun, dan sumber air panas.',
      summary: 'Pai adalah kota kecil di lembah pegunungan utara Thailand yang dicapai lewat jalan berkelok 762 tikungan dari Chiang Mai. Suasananya santai dengan pasar malam, kafe, dan penginapan bungalo, sementara di sekitarnya ada Ngarai Pai, air terjun, sumber air panas, dan titik pandang matahari terbit di atas lautan kabut.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Pagi berkabut dan sejuk, langit cerah. Maret–April berasap; musim hujan hijau tapi jalan licin.',
      days: [3, 4],
      gateway: 'Bandara Chiang Mai (CNX)',
      access: 'Minivan dari Chiang Mai sekitar 3 jam lewat jalan berkelok tajam. Di Pai, sewa skuter atau ikut tur untuk ke tempat-tempat di luar kota.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit ke Chiang Mai lalu minivan, total sekitar 10–12 jam',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Ngarai Pai', text: 'Jalan setapak sempit di punggung ngarai, terindah saat matahari terbenam.' },
        { title: 'Yun Lai Viewpoint', text: 'Matahari terbit di atas lembah yang tertutup kabut.' },
        { title: 'Pasar malam Pai', text: 'Jalan utama yang setiap malam penuh lapak jajanan dan kerajinan.' },
        { title: 'Sumber air panas Tha Pai', text: 'Kolam air panas alami di tengah hutan.' }
      ],
      itinerary: [
        'Minivan dari Chiang Mai, sore di pasar malam.',
        'Yun Lai saat matahari terbit, air terjun Mo Paeng, senja di Ngarai Pai.',
        'Gua Lod atau sumber air panas.',
        'Kembali ke Chiang Mai.'
      ],
      tips: [
        'Minum obat antimabuk sebelum naik minivan; jalannya sangat berkelok.',
        'Jika tidak terbiasa naik skuter, pilih tur; jalan di sekitar Pai menanjak dan berpasir.',
        'Bawa jaket untuk pagi dan malam di musim dingin.'
      ],
      photo: { path: '3/3b/Pai_Canyon_%2823686107201%29.jpg', w: 2500, by: 'Visions of Domino', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'gunung', palette: ['#c9d6e2', '#eef2f4', '#fff6ea', '#9fb0a8', '#7f9a6a', '#4f6a42', '#e8eef2'], sun: [80, 56], calm: true }
    },
    {
      id: 'kanchanaburi',
      name: 'Kanchanaburi',
      place: 'Thailand Barat',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [14.0227, 99.5328],
      categories: ['budaya', 'gunung'],
      tagline: 'Jembatan Sungai Kwai, Jalur Kereta Maut, dan air terjun tujuh tingkat Erawan.',
      summary: 'Kanchanaburi terkenal karena Jembatan Sungai Kwai dan Jalur Kereta Maut yang dibangun tawanan perang dan pekerja paksa pada Perang Dunia II, termasuk banyak romusha dari Indonesia. Museum dan pemakaman perangnya mengajak pengunjung merenung, sementara di pegunungan sekitarnya, air terjun bertingkat Erawan berair toska cocok untuk berenang.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Kering dan lebih sejuk. Air terjun paling deras setelah musim hujan, sekitar Oktober–November.',
      days: [2, 3],
      gateway: 'Bandara Suvarnabhumi (BKK) atau Don Mueang (DMK), Bangkok',
      access: 'Bus atau minivan dari Bangkok sekitar 2,5–3 jam; kereta lokal dari Stasiun Thonburi sekitar 3 jam. Bus ke Erawan sekitar 1,5 jam.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Bangkok',
      cost: { hemat: 400000, sedang: 850000, nyaman: 2000000 },
      highlights: [
        { title: 'Jembatan Sungai Kwai', text: 'Jembatan kereta bersejarah yang bisa dilalui dengan berjalan kaki.' },
        { title: 'Jalur Kereta Maut', text: 'Kereta lokal melintasi jembatan kayu Wang Pho di tepi tebing.' },
        { title: 'Air Terjun Erawan', text: 'Tujuh tingkat kolam toska di hutan, tempat berenang bersama ikan.' },
        { title: 'Museum Hellfire Pass', text: 'Potongan jalur kereta yang digali dengan tangan, dengan museum peringatan.' }
      ],
      itinerary: [
        'Tiba dari Bangkok, Jembatan Sungai Kwai dan museum perang.',
        'Air Terjun Erawan seharian.',
        'Kereta Jalur Maut dan Hellfire Pass, lalu kembali ke Bangkok.'
      ],
      tips: [
        'Datang ke Erawan pagi hari sebelum rombongan tur; tingkat atas perlu mendaki.',
        'Bawa baju renang dan sepatu air; ikan di kolam suka menggigit kulit mati.',
        'Menginap di rakit apung di sungai adalah pengalaman khas Kanchanaburi.'
      ],
      photo: { path: '2/26/Parc_national_d%27Erawan_1.jpg', w: 4032, by: 'Welcome to Thailand', license: 'CC0' },
      scene: { type: 'hutan', palette: ['#b9d0c6', '#e6eee8', '#f6f2e4', '#5f7a52', '#3f5a36', '#26402a', '#7f9a6a'], sun: [300, 56] }
    },
    {
      id: 'koh-lanta',
      name: 'Koh Lanta',
      place: 'Krabi, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [7.6250, 99.0790],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pulau pantai yang tenang dengan desa nelayan dan mayoritas warga Muslim.',
      summary: 'Koh Lanta adalah pulau panjang di Laut Andaman yang lebih tenang daripada Phuket dan Phi Phi. Pantai-pantai di sisi barat menghadap matahari terbenam, Kota Tua Lanta adalah desa nelayan dengan rumah panggung kayu, dan sebagian besar penduduknya Muslim sehingga makanan halal mudah ditemukan. Tur kapal ke Empat Pulau dan Koh Rok membawa ke laut yang sangat jernih.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kering dengan laut tenang. Mei–Oktober musim hujan; banyak resor dan tur tutup.',
      days: [3, 5],
      gateway: 'Bandara Krabi (KBV)',
      access: 'Minivan dari Bandara Krabi ke Koh Lanta sekitar 2,5 jam termasuk dua feri mobil. Kapal cepat dari Phi Phi atau Ao Nang di musim kering.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit lewat Kuala Lumpur atau Bangkok ke Krabi, total sekitar 5–8 jam',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2600000 },
      highlights: [
        { title: 'Koh Rok', text: 'Dua pulau dengan air bening dan terumbu karang untuk snorkeling.' },
        { title: 'Kota Tua Lanta', text: 'Desa nelayan dengan rumah kayu di atas air dan kedai seafood.' },
        { title: 'Taman Nasional Mu Ko Lanta', text: 'Mercusuar di ujung selatan pulau dan jalur hutan.' },
        { title: 'Matahari terbenam di Long Beach', text: 'Pantai panjang di sisi barat dengan bar pantai santai.' }
      ],
      itinerary: [
        'Tiba dari Krabi, sore di Long Beach.',
        'Tur kapal ke Koh Rok.',
        'Kota Tua Lanta dan taman nasional.',
        'Tur Empat Pulau dengan Gua Zamrud.',
        'Kembali ke Krabi.'
      ],
      tips: [
        'Makanan halal mudah ditemukan di seluruh pulau.',
        'Banyak usaha tutup di musim hujan; cek sebelum datang Mei–Oktober.',
        'Hormati adat setempat dengan berpakaian sopan di luar area pantai.'
      ],
      photo: { path: '7/7c/2016_Prowincja_Krabi%2C_Ko_Lanta_Yai%2C_Pla%C5%BCa_Klong_Khong_%2816%29.jpg', w: 4681, by: 'Marcin Konsek', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#e0cfa8', '#4f7a5a', '#2f4a36', '#2f8fb0'], sun: [300, 70] }
    },
    {
      id: 'koh-chang',
      name: 'Koh Chang',
      place: 'Trat, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [12.0500, 102.3330],
      categories: ['pantai', 'laut', 'gunung'],
      tagline: 'Pulau berhutan lebat dengan air terjun dan pantai di dekat perbatasan Kamboja.',
      summary: 'Koh Chang, Pulau Gajah, adalah pulau terbesar kedua di Thailand dan sebagian besar masih hutan hujan pegunungan. Pantai-pantainya ada di sisi barat, dari White Sand Beach yang ramai hingga Lonely Beach yang santai, dan desa nelayan Bang Bao dibangun di atas dermaga kayu. Pulau-pulau kecil di selatan cocok untuk snorkeling.',
      bestTime: 'November–April',
      bestTimeNote: 'Kering dan laut tenang. Mei–Oktober hujan lebat, tapi air terjun paling deras.',
      days: [3, 4],
      gateway: 'Bandara Trat (TDX) atau Suvarnabhumi (BKK)',
      access: 'Bus dari Bangkok ke dermaga Trat sekitar 5 jam, lalu feri 30–45 menit. Songthaew keliling pantai barat pulau.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Bangkok, lalu perjalanan darat',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2500000 },
      highlights: [
        { title: 'Desa Bang Bao', text: 'Desa nelayan di atas dermaga kayu dengan seafood segar.' },
        { title: 'Air Terjun Klong Plu', text: 'Air terjun dengan kolam renang alami di tengah hutan.' },
        { title: 'Snorkeling di selatan', text: 'Tur kapal ke Koh Rang, Koh Wai, dan pulau-pulau kecil.' },
        { title: 'Kayak bakau Salak Khok', text: 'Mendayung di hutan bakau di sisi timur pulau.' }
      ],
      itinerary: [
        'Perjalanan dari Bangkok, sore di White Sand Beach.',
        'Tur snorkeling ke pulau-pulau selatan.',
        'Air Terjun Klong Plu dan Bang Bao.',
        'Kembali ke Bangkok.'
      ],
      tips: [
        'Jalan pulau curam dan berkelok; pilih songthaew bila tidak mahir naik skuter.',
        'Pakai obat nyamuk di hutan dan pantai saat senja.',
        'Pulau Koh Kood dan Koh Mak di dekatnya lebih sepi bila ingin menyendiri.'
      ],
      photo: { path: '6/6d/Klong_Prao_Beach%2C_west_coast_of_Ko_Chang_Island%2C_Thailand.jpg', w: 4032, by: 'Vyacheslav Argenberg', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#2f5a3a', '#45b7c4', '#f6eed8', '#1f9fb6'], sun: [300, 52], peak: true }
    },
    {
      id: 'sukhothai',
      name: 'Sukhothai',
      place: 'Thailand Utara Bagian Bawah',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [17.0170, 99.7036],
      categories: ['budaya'],
      tagline: 'Ibu kota pertama Siam: Buddha di antara kolam teratai, dijelajahi dengan sepeda.',
      summary: 'Sukhothai adalah ibu kota pertama Kerajaan Siam pada abad ke-13, dan taman sejarahnya adalah Situs Warisan Dunia yang lebih tenang daripada Ayutthaya. Patung Buddha duduk dan berjalan berdiri di antara kolam teratai dan reruntuhan kuil, dan seluruh kawasannya nyaman dijelajahi dengan sepeda. Setiap November, Festival Loy Krathong di sini termasuk yang terindah di Thailand.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Sejuk dan kering. Loy Krathong sekitar November dengan lampion dan pertunjukan cahaya.',
      days: [2, 2],
      gateway: 'Bandara Sukhothai (THS) atau Phitsanulok (PHS)',
      access: 'Bus dari Bangkok sekitar 6–7 jam, atau dari Chiang Mai sekitar 5 jam. Songthaew dari kota baru ke taman sejarah sekitar 30 menit.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit lewat Bangkok, total sekitar 6–9 jam',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Wat Mahathat Sukhothai', text: 'Kuil utama dengan stupa berbentuk kuncup teratai dan barisan Buddha.' },
        { title: 'Wat Si Chum', text: 'Buddha duduk raksasa yang mengintip dari celah dinding tinggi.' },
        { title: 'Wat Sa Si', text: 'Kuil di pulau kecil di tengah kolam teratai.' },
        { title: 'Loy Krathong', text: 'Festival lampion dan krathong di kolam-kolam bersejarah.' }
      ],
      itinerary: [
        'Tiba, bersepeda di zona tengah taman sejarah hingga senja.',
        'Zona utara dan Wat Si Chum pagi, lalu lanjut ke Chiang Mai atau Bangkok.'
      ],
      tips: [
        'Menginaplah di kota tua dekat taman sejarah, bukan di kota baru.',
        'Sewa sepeda di depan gerbang taman; jaraknya cukup jauh untuk berjalan kaki.',
        'Taman dibuka dengan lampu di malam hari pada akhir pekan tertentu.'
      ],
      photo: { path: '7/7f/Sukhothai_Historical_Park_%2833758932788%29.jpg', w: 6000, by: 'Gary Todd', license: 'Domain publik' },
      scene: { type: 'angkor', palette: ['#c9d6e2', '#eef2f4', '#fff6ea', '#a6a29a', '#7f7a72', '#5a5650', '#7f9a6a'], sun: [80, 64] }
    },
    {
      id: 'hua-hin',
      name: 'Hua Hin',
      place: 'Prachuap Khiri Khan, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [12.5684, 99.9577],
      categories: ['pantai', 'kota'],
      tagline: 'Kota pantai kerajaan yang tenang dengan stasiun kayu dan pasar malam.',
      summary: 'Hua Hin adalah kota pantai tertua di Thailand dan tempat peristirahatan keluarga kerajaan. Suasananya lebih tenang daripada Pattaya, dengan pantai panjang, stasiun kereta kayu bercat merah-putih, pasar malam, dan restoran seafood di atas dermaga. Gua Phraya Nakhon dengan paviliun yang disinari cahaya matahari dari lubang atap ada di taman nasional di selatan.',
      bestTime: 'November–April',
      bestTimeNote: 'Hua Hin termasuk wilayah paling kering di Thailand; nyaman hampir sepanjang tahun.',
      days: [2, 3],
      gateway: 'Bandara Hua Hin (HHQ) atau Suvarnabhumi (BKK)',
      access: 'Bus atau minivan dari Bangkok sekitar 3–4 jam; kereta dari Bangkok sekitar 4 jam dan berhenti di stasiun tua yang ikonik.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Bangkok',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2600000 },
      highlights: [
        { title: 'Gua Phraya Nakhon', text: 'Paviliun kerajaan di dalam gua yang disinari cahaya dari atap.' },
        { title: 'Stasiun Hua Hin', text: 'Stasiun kayu bergaya Victoria dengan ruang tunggu kerajaan.' },
        { title: 'Pasar malam Cicada', text: 'Pasar seni akhir pekan dengan musik dan makanan.' },
        { title: 'Khao Takiab', text: 'Bukit di tepi pantai dengan kuil dan monyet, serta Buddha berdiri.' }
      ],
      itinerary: [
        'Tiba dari Bangkok, pantai dan pasar malam.',
        'Gua Phraya Nakhon pagi-pagi, sore di Khao Takiab.',
        'Stasiun Hua Hin dan Istana Maruekhathaiyawan, lalu kembali ke Bangkok.'
      ],
      tips: [
        'Mendaki ke Gua Phraya Nakhon butuh sekitar 30 menit; cahaya terbaik sekitar pukul 10–11 pagi.',
        'Jangan membawa makanan terbuka di Khao Takiab; monyet suka merebut.',
        'Hua Hin cocok untuk keluarga dan wisatawan yang mencari pantai tenang.'
      ],
      photo: { path: '5/58/Phraya_Nakhon_Cave_Thailand.jpg', w: 1600, by: 'Ariberth', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#9fd0ea', '#e2f4f6', '#fff6da', '#b8c0a8', '#6a8a6a', '#3e5a48', '#2fa8c4'], sun: [80, 56] }
    },
    {
      id: 'khao-sok',
      name: 'Khao Sok',
      place: 'Surat Thani, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [8.9120, 98.5290],
      categories: ['satwa', 'danau', 'gunung'],
      tagline: 'Hutan hujan tua, danau di antara tebing kapur, dan rumah rakit apung.',
      summary: 'Taman Nasional Khao Sok melindungi salah satu hutan hujan tertua di dunia, lebih tua dari Amazon. Danau Cheow Lan yang hijau toska dikelilingi tebing-tebing kapur menjulang, dan pengunjung bisa menginap di rumah rakit apung di tengahnya. Di hutan ada siamang, burung rangkong, dan bunga rafflesia yang mekar di musim tertentu.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering untuk trekking. Musim hujan hutan lebih hijau dan danau penuh, tetapi jalur licin dan ada pacet.',
      days: [2, 3],
      gateway: 'Bandara Surat Thani (URT), Phuket (HKT), atau Krabi (KBV)',
      access: 'Minivan dari Phuket, Krabi, atau Surat Thani ke desa Khao Sok sekitar 2–3 jam. Dermaga Danau Cheow Lan sekitar 1 jam dari desa.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit ke Phuket atau Krabi, total sekitar 6–9 jam',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 2600000 },
      highlights: [
        { title: 'Danau Cheow Lan', text: 'Kapal panjang di antara tebing kapur yang menjulang dari air.' },
        { title: 'Rumah rakit apung', text: 'Menginap di bungalo terapung dan berenang langsung dari teras.' },
        { title: 'Gua Nam Thalu', text: 'Menyusuri sungai di dalam gua dengan senter, hanya di musim kering.' },
        { title: 'Safari malam', text: 'Mencari serangga, katak, dan satwa nokturnal bersama pemandu.' }
      ],
      itinerary: [
        'Tiba di desa Khao Sok, jalan hutan dan safari malam.',
        'Danau Cheow Lan, menginap di rumah rakit.',
        'Kayak pagi dan Gua Nam Thalu, lalu lanjut ke pantai.'
      ],
      tips: [
        'Pakai pemandu resmi untuk trekking dan gua; Gua Nam Thalu berbahaya saat hujan.',
        'Bawa kaus kaki antipacet di musim hujan.',
        'Khao Sok mudah digabung dengan Phuket, Krabi, atau Koh Samui.'
      ],
      photo: { path: 'e/e6/Khao_Sok_National_Park%2C_Khlong_Sok%2C_Thailand_%28Unsplash%29.jpg', w: 5758, by: 'Marcin Kaliński', license: 'CC0' },
      scene: { type: 'karst', palette: ['#a9cbd6', '#e6f0ee', '#fff6e0', '#4f7a5a', '#3f6a4a', '#2a4a32', '#3fa89a'], sun: [80, 56] }
    },
    {
      id: 'koh-lipe',
      name: 'Koh Lipe',
      place: 'Satun, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [6.4880, 99.3020],
      categories: ['pantai', 'laut'],
      tagline: 'Pulau kecil berpasir putih di ujung selatan Thailand, dekat Langkawi.',
      summary: 'Koh Lipe adalah pulau kecil di Taman Nasional Tarutao, dekat perbatasan Malaysia, dengan pasir putih halus dan air sejernih kolam. Pulau ini bisa dikelilingi dengan berjalan kaki, Walking Street penuh restoran, dan perahu ekor panjang membawa ke pulau-pulau tak berpenghuni dengan terumbu karang di sekitarnya.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kering dan laut tenang. Mei–Oktober banyak kapal tidak berlayar dan usaha tutup.',
      days: [3, 4],
      gateway: 'Bandara Langkawi (LGK), Malaysia, atau Hat Yai (HDY)',
      access: 'Kapal cepat dari Langkawi sekitar 1,5 jam di musim kering, atau dari Dermaga Pak Bara sekitar 1,5 jam. Di pulau tidak ada mobil; jalan kaki atau ojek.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Transit ke Langkawi lewat Kuala Lumpur, lalu kapal; total sekitar 6–9 jam',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 2600000 },
      highlights: [
        { title: 'Pantai Sunrise dan Pattaya', text: 'Pantai pasir putih di dua sisi pulau dengan air jernih.' },
        { title: 'Tur snorkeling pulau', text: 'Perahu ekor panjang ke Koh Adang, Koh Rawi, dan terumbu karang di sekitarnya.' },
        { title: 'Bukit Chado Cliff Koh Adang', text: 'Pendakian singkat ke tebing dengan pemandangan Koh Lipe.' },
        { title: 'Walking Street', text: 'Jalan utama dengan restoran, pijat, dan toko kecil.' }
      ],
      itinerary: [
        'Kapal dari Langkawi, sore di Pantai Sunrise.',
        'Tur snorkeling sehari ke pulau-pulau sekitar.',
        'Koh Adang dan Chado Cliff.',
        'Kapal kembali ke Langkawi.'
      ],
      tips: [
        'Rute dari Langkawi berarti masuk Thailand di Koh Lipe; urus imigrasi di kantor pantai Pattaya.',
        'ATM terbatas dan sering habis; bawa uang tunai baht.',
        'Kapal antarnegara hanya beroperasi di musim kering; cek jadwal.'
      ],
      photo: { path: '2/28/Koh_Lipe_Thailand._Koh_Lipe_Beach_Resort%2C_Koh_Lipe_Island_03.jpg', w: 1920, by: 'Koh Lipe Beach Resort', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8fd3ee', '#e2f6f6', '#fff6da', '#3f7a52', '#45c3c9', '#fbf8f0', '#1fb0c8'], sun: [300, 52] }
    },
    {
      id: 'khao-yai',
      name: 'Khao Yai',
      place: 'Nakhon Ratchasima, Thailand',
      country: 'Thailand',
      region: 'asia-tenggara',
      coords: [14.4390, 101.3720],
      categories: ['satwa', 'gunung'],
      tagline: 'Gajah liar, rangkong, dan air terjun di taman nasional tertua Thailand.',
      summary: 'Khao Yai adalah taman nasional pertama Thailand dan bagian dari Situs Warisan Dunia hutan Dong Phayayen. Hanya tiga jam dari Bangkok, hutannya dihuni gajah liar, siamang, rusa, dan burung rangkong besar. Air Terjun Haew Narok dan Haew Suwat mengalir deras di musim hujan, dan di luar taman ada kebun anggur dan peternakan yang populer di akhir pekan.',
      bestTime: 'November–Februari',
      bestTimeNote: 'Sejuk dan kering, cocok untuk safari. Air terjun paling deras Juni–Oktober.',
      days: [2, 3],
      gateway: 'Bandara Suvarnabhumi (BKK) atau Don Mueang (DMK), Bangkok',
      access: 'Mobil dari Bangkok sekitar 3 jam. Tidak ada transportasi umum di dalam taman; sewa mobil atau ikut tur dari Pak Chong.',
      visa: THAI,
      currency: 'Baht Thailand (THB)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Bangkok',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 2600000 },
      highlights: [
        { title: 'Safari satwa', text: 'Melihat gajah liar, siamang, dan rangkong bersama pemandu.' },
        { title: 'Air Terjun Haew Suwat', text: 'Air terjun yang terkenal dari film The Beach.' },
        { title: 'Air Terjun Haew Narok', text: 'Air terjun tertinggi di taman dengan tiga tingkat.' },
        { title: 'Gua kelelawar senja', text: 'Jutaan kelelawar keluar dari gua saat matahari terbenam.' }
      ],
      itinerary: [
        'Perjalanan dari Bangkok, sore melihat kelelawar keluar dari gua.',
        'Safari sehari di dalam taman dengan pemandu.',
        'Air terjun pagi, lalu kembali ke Bangkok.'
      ],
      tips: [
        'Jaga jarak dari gajah liar, termasuk saat di dalam mobil; jangan membunyikan klakson.',
        'Pemandu lokal jauh lebih pandai menemukan satwa.',
        'Hindari akhir pekan panjang; jalan masuk taman macet.'
      ],
      photo: { path: 'a/a8/Khao_Nong_Mako_seen_from_2090_road.jpg', w: 4080, by: 'Syced', license: 'CC0' },
      scene: { type: 'airterjun', palette: ['#b9d0d6', '#eaf0ee', '#fff4e0', '#5f7a5a', '#3f5a3e', '#2a3e2a', '#7fa8a0'], sun: [80, 56], kota: false }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
