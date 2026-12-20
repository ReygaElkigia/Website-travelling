/* Destinasi di Vietnam. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var VIETNAM = 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN).';

  TRAVEL.add([
    {
      id: 'hanoi-halong',
      name: 'Hanoi & Teluk Ha Long',
      place: 'Vietnam utara',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [21.0285, 105.8542],
      categories: ['budaya', 'kota', 'pantai'],
      tagline: 'Kota tua yang riuh dan ribuan pulau kapur di teluk berkabut.',
      summary: 'Hanoi adalah ibu kota Vietnam dengan Kota Tua yang padat motor, kopi telur, dan danau di tengah kota. Beberapa jam ke timur, Teluk Ha Long menyuguhkan ribuan pulau kapur yang menjulang dari air hijau zamrud.',
      bestTime: 'Oktober–Desember, Maret–April',
      bestTimeNote: 'Cuaca sejuk dan cerah. Juli–September musim badai di teluk.',
      days: [4, 5],
      gateway: 'Bandara Noi Bai, Hanoi (HAN)',
      access: 'Dari bandara ke Kota Tua sekitar 45 menit dengan taksi atau bus. Ke Ha Long sekitar 2,5–3 jam lewat jalan tol, biasanya sudah termasuk paket kapal.',
      visa: VIETNAM,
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
      id: 'hoi-an',
      name: 'Hoi An & Da Nang',
      place: 'Vietnam tengah',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [15.8801, 108.3380],
      categories: ['budaya', 'pantai'],
      tagline: 'Kota tua berlentera, penjahit kilat, dan pantai panjang.',
      summary: 'Hoi An adalah kota pelabuhan tua yang terpelihara, dengan rumah dagang bercat kuning, jembatan beratap, dan lentera warna-warni yang menyala setiap malam. Tetangganya, Da Nang, punya pantai panjang, Pegunungan Marmer, dan Bukit Ba Na dengan jembatan yang ditopang tangan raksasa.',
      bestTime: 'Februari–April',
      bestTimeNote: 'Sejuk dan kering. Mei–Agustus panas; September–Desember musim hujan dan kota tua bisa banjir.',
      days: [3, 4],
      gateway: 'Bandara Internasional Da Nang (DAD)',
      access: 'Hoi An sekitar 45 menit dari bandara Da Nang dengan taksi daring atau mobil jemputan. Di Hoi An, jalan kaki dan sepeda cukup untuk kota tua.',
      visa: VIETNAM,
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
      id: 'ho-chi-minh',
      name: 'Ho Chi Minh City',
      place: 'Vietnam Selatan',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [10.7769, 106.7009],
      categories: ['kota', 'budaya'],
      tagline: 'Kota motor yang tak pernah tidur, bangunan kolonial, dan terowongan Cu Chi.',
      summary: 'Ho Chi Minh City, yang masih sering disebut Saigon, adalah kota terbesar dan paling sibuk di Vietnam. Arus motor mengalir di antara gedung kolonial Prancis seperti Katedral Notre-Dame dan Kantor Pos Pusat, Museum Sisa Perang mengisahkan sejarah yang berat, dan Terowongan Cu Chi di luar kota menunjukkan jaringan bawah tanah para gerilyawan. Kulinernya, dari banh mi hingga com tam, termasuk yang terbaik di Asia Tenggara.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering dan cerah. Mei–November musim hujan dengan hujan deras singkat di sore hari.',
      days: [3, 4],
      gateway: 'Bandara Tan Son Nhat (SGN)',
      access: 'Taksi atau Grab dari bandara ke Distrik 1 sekitar 30 menit. Jalur metro pertama melayani pusat kota; Grab motor paling praktis untuk jarak pendek.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 3 jam penerbangan langsung',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2400000 },
      highlights: [
        { title: 'Terowongan Cu Chi', text: 'Jaringan terowongan gerilya yang bisa dimasuki sebagian.' },
        { title: 'Museum Sisa Perang', text: 'Museum yang menggambarkan dampak Perang Vietnam bagi warga sipil.' },
        { title: 'Pasar Ben Thanh', text: 'Pasar tua dengan kerajinan, kopi, dan pujasera.' },
        { title: 'Kantor Pos Pusat dan Katedral', text: 'Bangunan kolonial Prancis yang berhadapan di pusat kota.' }
      ],
      itinerary: [
        'Tiba, jalan malam di Nguyen Hue dan Bui Vien.',
        'Katedral, Kantor Pos Pusat, Istana Reunifikasi, dan Museum Sisa Perang.',
        'Terowongan Cu Chi setengah hari, malam di Pasar Ben Thanh.',
        'Tur sehari Delta Mekong atau pulang.'
      ],
      tips: [
        'Menyeberang jalan dengan langkah tetap dan pelan; motor akan menghindar.',
        'Pakai Grab untuk menghindari taksi tanpa argo.',
        'Restoran halal bisa ditemukan di sekitar Masjid Jamia di Distrik 1.'
      ],
      photo: { path: 'e/e9/A_segment_of_the_%22District_10_Health_Street%22_on_S%C6%B0_V%E1%BA%A1n_H%E1%BA%A1nh_St._%282%29.jpg', w: 6240, by: 'Blueconcorde', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#b8a89a', '#5a5a6a', '#3a3a4a', '#8a7a6a'], sun: [300, 64], water: true }
    },
    {
      id: 'sapa',
      name: 'Sa Pa',
      place: 'Lao Cai, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [22.3364, 103.8438],
      categories: ['gunung', 'budaya'],
      tagline: 'Sawah terasering di lembah berkabut dan desa-desa suku Hmong.',
      summary: 'Sa Pa adalah kota pegunungan di utara Vietnam yang dikelilingi lembah sawah terasering. Trekking menyusuri desa-desa suku Hmong Hitam dan Dao Merah adalah cara terbaik menikmatinya, sering dengan menginap di rumah penduduk. Fansipan, puncak tertinggi di Indochina, bisa dicapai dengan kereta gantung.',
      bestTime: 'September–November, Maret–Mei',
      bestTimeNote: 'Padi menguning sekitar September. Musim dingin bisa sangat dingin dan berkabut; musim panas hujan.',
      days: [2, 3],
      gateway: 'Bandara Noi Bai, Hanoi (HAN)',
      access: 'Bus tidur atau limosin dari Hanoi sekitar 5–6 jam lewat jalan tol, atau kereta malam ke Lao Cai lalu bus 1 jam.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Hanoi, lalu perjalanan darat',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Lembah Muong Hoa', text: 'Lembah sawah terasering dengan batu-batu berukir kuno.' },
        { title: 'Trekking desa', text: 'Berjalan ke Lao Chai, Ta Van, dan desa-desa lain bersama pemandu Hmong.' },
        { title: 'Fansipan', text: 'Kereta gantung ke puncak 3.143 m, atap Indochina.' },
        { title: 'Pasar Bac Ha', text: 'Pasar Minggu suku Hmong Bunga yang penuh warna.' }
      ],
      itinerary: [
        'Bus dari Hanoi, sore di kota Sa Pa.',
        'Trekking Lembah Muong Hoa, menginap di rumah penduduk.',
        'Fansipan atau Pasar Bac Ha, lalu kembali ke Hanoi.'
      ],
      tips: [
        'Sewa pemandu lokal untuk trekking; banyak pemandu adalah perempuan Hmong.',
        'Bawa jaket hangat dan jas hujan.',
        'Pedagang kecil sering mengikuti; tolak dengan sopan bila tidak ingin membeli.'
      ],
      photo: { path: 'f/ff/Rice_terraces_in_Sapa%2C_Vietnam.jpg', w: 4272, by: 'Eerin25', license: 'CC0' },
      scene: { type: 'sawah', palette: ['#c9d6e2', '#eef2f4', '#fff6ea', '#8fa37a', '#6f8a4a', '#4f6a32', '#b8c46a'], sun: [80, 56], palms: false }
    },
    {
      id: 'ninh-binh',
      name: 'Ninh Binh',
      place: 'Vietnam Utara',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [20.2506, 105.9745],
      categories: ['gunung', 'budaya'],
      tagline: 'Teluk Ha Long di daratan: perahu dayung di antara bukit kapur dan sawah.',
      summary: 'Ninh Binh, dua jam dari Hanoi, punya bukit kapur yang menjulang dari sawah dan sungai, mirip Teluk Ha Long tetapi di daratan. Di Trang An dan Tam Coc, pendayung membawa perahu melewati gua-gua rendah, sementara pagoda Bai Dinh yang raksasa dan bekas ibu kota kuno Hoa Lu ada di dekatnya. Dari puncak Hang Mua, sungai berkelok di antara bukit terlihat jelas.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Sawah hijau di Mei dan menguning di awal Juni. Musim dingin berkabut dan sejuk.',
      days: [1, 2],
      gateway: 'Bandara Noi Bai, Hanoi (HAN)',
      access: 'Bus atau kereta dari Hanoi sekitar 2 jam. Di Ninh Binh, sewa sepeda atau skuter untuk berkeliling.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Hanoi',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Perahu Trang An', text: 'Perahu dayung menembus gua dan kuil di antara bukit kapur.' },
        { title: 'Puncak Hang Mua', text: 'Lima ratus anak tangga ke titik pandang dengan patung naga.' },
        { title: 'Tam Coc', text: 'Sungai di antara sawah, didayung dengan kaki oleh pendayung setempat.' },
        { title: 'Pagoda Bai Dinh', text: 'Kompleks pagoda terbesar di Vietnam dengan ratusan patung arhat.' }
      ],
      itinerary: [
        'Bus dari Hanoi, perahu Trang An dan Hoa Lu.',
        'Hang Mua saat matahari terbit, bersepeda di Tam Coc, lalu kembali ke Hanoi.'
      ],
      tips: [
        'Menginaplah semalam di homestay di antara sawah untuk suasana tenang.',
        'Naik Hang Mua pagi-pagi sebelum panas dan ramai.',
        'Beri tip kecil kepada pendayung perahu; tarifnya kecil.'
      ],
      photo: { path: '6/64/Ben_Trang_An.jpg', w: 2048, by: 'Kien1980v', license: 'Domain publik' },
      scene: { type: 'karst', palette: ['#c3d6d3', '#eef1ea', '#fbf3df', '#8fb77a', '#5f8f5a', '#3f604f', '#6fa88c'], sun: [80, 60] }
    },
    {
      id: 'hue',
      name: 'Hue',
      place: 'Vietnam Tengah',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [16.4637, 107.5909],
      categories: ['budaya', 'kota'],
      tagline: 'Benteng kekaisaran, makam raja di tepi Sungai Parfum, dan masakan istana.',
      summary: 'Hue adalah ibu kota Dinasti Nguyen, dinasti terakhir Vietnam, hingga 1945. Benteng Kekaisarannya yang luas berisi Kota Terlarang Ungu, makam-makam raja tersebar di perbukitan di sepanjang Sungai Parfum, dan Pagoda Thien Mu berdiri di tepi sungai. Masakan Hue terkenal pedas dan halus, seperti bun bo Hue.',
      bestTime: 'Februari–April',
      bestTimeNote: 'Sejuk dan kering. Mei–Agustus panas; September–Desember musim hujan dan kadang banjir.',
      days: [2, 2],
      gateway: 'Bandara Phu Bai, Hue (HUI)',
      access: 'Mobil dari Da Nang sekitar 2–3 jam lewat Celah Hai Van, atau kereta yang menyusuri pantai sekitar 2,5 jam.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit lewat Hanoi atau Ho Chi Minh City, total sekitar 6–8 jam',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Benteng Kekaisaran', text: 'Gerbang Ngo Mon, istana, dan sisa Kota Terlarang Ungu.' },
        { title: 'Makam Khai Dinh', text: 'Makam yang memadukan gaya Eropa dan Vietnam dengan mosaik kaca.' },
        { title: 'Pagoda Thien Mu', text: 'Pagoda tujuh tingkat di tepi Sungai Parfum.' },
        { title: 'Celah Hai Van', text: 'Jalan pegunungan berpemandangan laut antara Hue dan Da Nang.' }
      ],
      itinerary: [
        'Perjalanan dari Da Nang lewat Celah Hai Van, sore di Benteng Kekaisaran.',
        'Perahu ke Pagoda Thien Mu dan makam-makam raja, lalu lanjut.'
      ],
      tips: [
        'Sewa mobil dengan sopir dari Hoi An ke Hue agar bisa berhenti di Celah Hai Van dan Lang Co.',
        'Pakaian sopan saat masuk ke makam dan pagoda.',
        'Coba bun bo Hue dan kue-kue istana kecil seperti banh beo.'
      ],
      photo: { path: '7/7e/Hue_Imperial_City_-_Hue1576.jpg', w: 5184, by: 'lumoplank', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#c9d6d2', '#eef2ee', '#fff6ea', '#8fa39a', '#6f8a7a', '#6a3a2a', '#7fa8a0'], sun: [300, 64], torii: false }
    },
    {
      id: 'phu-quoc',
      name: 'Phu Quoc',
      place: 'Kien Giang, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [10.2899, 103.9840],
      categories: ['pantai', 'laut'],
      tagline: 'Pulau pantai di selatan Vietnam dengan kereta gantung laut terpanjang.',
      summary: 'Phu Quoc adalah pulau terbesar Vietnam di Teluk Thailand, dengan pantai pasir putih seperti Bai Sao dan matahari terbenam di sisi barat. Kereta gantung Hon Thom melintasi laut ke pulau-pulau di selatan, tur kapal membawa ke terumbu karang di Kepulauan An Thoi, dan pasar malam Duong Dong penuh seafood bakar. Pulau ini punya fasilitas bebas visa khusus bagi wisatawan asing.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kering dengan laut tenang. Mei–Oktober hujan dan ombak lebih besar di pantai barat.',
      days: [3, 5],
      gateway: 'Bandara Internasional Phu Quoc (PQC)',
      access: 'Penerbangan dari Ho Chi Minh City sekitar 1 jam; ada juga penerbangan internasional langsung. Taksi atau Grab di pulau; sewa skuter bila terbiasa.',
      visa: 'Bebas visa untuk kunjungan wisata singkat (kesepakatan ASEAN). Phu Quoc juga punya kebijakan bebas visa khusus hingga 30 hari bila masuk langsung ke pulau.',
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit lewat Ho Chi Minh City atau Kuala Lumpur, total sekitar 5–7 jam',
      cost: { hemat: 450000, sedang: 1100000, nyaman: 3000000 },
      highlights: [
        { title: 'Kereta gantung Hon Thom', text: 'Kereta gantung sepanjang hampir 8 km melintasi laut ke pulau.' },
        { title: 'Pantai Bai Sao', text: 'Pasir putih halus dan air tenang di sisi tenggara.' },
        { title: 'Snorkeling An Thoi', text: 'Tur kapal ke pulau-pulau kecil dengan terumbu karang.' },
        { title: 'Pasar malam Duong Dong', text: 'Seafood segar yang dimasak di tempat.' }
      ],
      itinerary: [
        'Tiba, matahari terbenam di pantai barat.',
        'Tur snorkeling Kepulauan An Thoi.',
        'Kereta gantung Hon Thom dan Bai Sao.',
        'Kebun lada dan pabrik kecap ikan, pasar malam.',
        'Pulang.'
      ],
      tips: [
        'Kecap ikan tidak boleh dibawa di kabin pesawat dan sering dilarang di bagasi.',
        'Pantai utara lebih sepi daripada area resor di selatan.',
        'Beberapa atraksi besar dimiliki satu grup; beli tiket gabungan bila hemat.'
      ],
      photo: { path: '6/63/1_Phu_Quoc_sunset.jpg', w: 4080, by: 'Elmschrat', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#e8d8b0', '#4f7a5a', '#2f4a36', '#2fa0b8'], sun: [300, 70] }
    },
    {
      id: 'da-lat',
      name: 'Da Lat',
      place: 'Lam Dong, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [11.9404, 108.4583],
      categories: ['gunung', 'kota'],
      tagline: 'Kota sejuk di pegunungan dengan hutan pinus, kebun bunga, dan kopi.',
      summary: 'Da Lat berada di ketinggian 1.500 m di Dataran Tinggi Tengah Vietnam, dibangun Prancis sebagai tempat peristirahatan dari panas. Udaranya sejuk sepanjang tahun, kotanya dikelilingi hutan pinus, danau, dan kebun bunga serta stroberi, dan kafe-kafenya menyajikan kopi dari kebun sekitar. Air terjun, kereta gantung, dan rumah gila Hang Nga menambah suasana unik.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Kering dan cerah. Bunga sakura Vietnam mekar sekitar Januari–Februari. Mei–Oktober hujan sore hari.',
      days: [2, 3],
      gateway: 'Bandara Lien Khuong, Da Lat (DLI)',
      access: 'Penerbangan dari Ho Chi Minh City sekitar 50 menit, atau bus sekitar 7 jam. Bandara ke pusat kota sekitar 40 menit.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit lewat Ho Chi Minh City, total sekitar 5–7 jam',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Danau Xuan Huong', text: 'Danau di pusat kota yang dikelilingi pinus dan kafe.' },
        { title: 'Air Terjun Datanla', text: 'Air terjun dengan kereta luncur di hutan pinus.' },
        { title: 'Rumah Gila Hang Nga', text: 'Bangunan surealis seperti dongeng yang juga bisa diinapi.' },
        { title: 'Kebun kopi dan bunga', text: 'Kebun kopi musang, stroberi, dan rumah kaca bunga di sekitar kota.' }
      ],
      itinerary: [
        'Tiba, Danau Xuan Huong dan pasar malam.',
        'Kereta gantung ke Biara Truc Lam, Air Terjun Datanla, Rumah Gila.',
        'Kebun kopi dan Langbiang, lalu pulang.'
      ],
      tips: [
        'Malam bisa sekitar 12–15°C; bawa jaket.',
        'Coba banh trang nuong, "pizza Vietnam", di pasar malam.',
        'Da Lat ramai di akhir pekan dan libur Tet.'
      ],
      photo: { path: '0/0f/Xuan_Huong_Lake_13.jpg', w: 3072, by: 'Diane Selwyn', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'danau', palette: ['#b9cad6', '#e8eef2', '#fff6ea', '#7f9a7a', '#4f6a4a', '#2f4a36', '#6f9aa8'], sun: [80, 56] }
    },
    {
      id: 'delta-mekong',
      name: 'Delta Mekong',
      place: 'Vietnam Selatan',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [10.0452, 105.7469],
      categories: ['budaya'],
      tagline: 'Pasar terapung saat fajar, kanal berpohon kelapa, dan kebun buah.',
      summary: 'Di ujung selatan Vietnam, Sungai Mekong pecah menjadi jaringan sungai dan kanal yang subur. Kehidupan berlangsung di atas air: pasar terapung Cai Rang di Can Tho ramai sejak fajar, perahu kecil menyusuri kanal berpohon kelapa air, dan desa-desa membuat permen kelapa dan kertas beras. Menginap di homestay di tengah kebun buah adalah cara terbaik merasakannya.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Kering dan cerah. Agustus–November musim banjir; sungai penuh tapi beberapa jalur terendam.',
      days: [2, 3],
      gateway: 'Bandara Tan Son Nhat, Ho Chi Minh City (SGN)',
      access: 'Bus dari Ho Chi Minh City ke Can Tho sekitar 3,5–4 jam, atau ke Ben Tre sekitar 2 jam. Perahu ke pasar terapung berangkat sekitar pukul 5 pagi.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 3 jam penerbangan langsung ke Ho Chi Minh City',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Pasar terapung Cai Rang', text: 'Perahu penjual buah dan sayur dengan barang dagangan digantung di tiang.' },
        { title: 'Kanal kelapa air', text: 'Perahu sampan menyusuri kanal sempit di Ben Tre.' },
        { title: 'Homestay kebun buah', text: 'Menginap di rumah warga di tengah kebun rambutan dan durian.' },
        { title: 'Desa kerajinan', text: 'Melihat pembuatan permen kelapa, kertas beras, dan mi.' }
      ],
      itinerary: [
        'Bus dari Ho Chi Minh City ke Ben Tre, perahu kanal, lanjut ke Can Tho.',
        'Pasar terapung Cai Rang saat fajar, desa kerajinan, kembali ke Ho Chi Minh City.'
      ],
      tips: [
        'Pilih tur kecil atau mandiri ke Can Tho; tur sehari dari Saigon sangat terburu-buru.',
        'Bawa topi dan tabir surya; perahu terbuka.',
        'Pasar terapung paling ramai sebelum pukul 7 pagi.'
      ],
      photo: { path: 'c/c3/Kan_Tao_Mekong_Delta_Vietnam.jpg', w: 5184, by: 'MoriCher', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'sawah', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#a8b87a', '#6f8a4a', '#4a5a2a', '#8a7a4a'], sun: [80, 70] }
    },
    {
      id: 'phong-nha',
      name: 'Phong Nha-Ke Bang',
      place: 'Quang Binh, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [17.5900, 106.2830],
      categories: ['gunung', 'satwa'],
      tagline: 'Gua-gua raksasa di bawah hutan, termasuk gua terbesar di dunia.',
      summary: 'Taman Nasional Phong Nha-Ke Bang adalah Situs Warisan Dunia dengan ratusan gua di bawah pegunungan kapur berhutan. Gua Son Doong, gua terbesar di dunia, hanya bisa dimasuki lewat ekspedisi mahal, tetapi Gua Paradise dengan stalaktit putih dan Gua Phong Nha yang dimasuki dengan perahu mudah dikunjungi. Desa Phong Nha juga titik awal trekking hutan dan bersepeda di lembah.',
      bestTime: 'Maret–Agustus',
      bestTimeNote: 'Kering dan gua terbuka. September–Desember musim hujan dan banjir; beberapa gua ditutup.',
      days: [2, 3],
      gateway: 'Bandara Dong Hoi (VDH)',
      access: 'Kereta Hanoi–Ho Chi Minh berhenti di Dong Hoi; dari sana sekitar 1 jam ke desa Phong Nha. Sewa sepeda motor atau ikut tur ke gua.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit lewat Hanoi atau Ho Chi Minh City ke Dong Hoi, total sekitar 6–9 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2200000 },
      highlights: [
        { title: 'Gua Paradise', text: 'Gua kering sepanjang 31 km dengan jalan papan sejauh 1 km.' },
        { title: 'Gua Phong Nha', text: 'Gua sungai yang dimasuki dengan perahu.' },
        { title: 'Gua Dark', text: 'Zip line, berenang di lumpur, dan kayak di sungai bawah tanah.' },
        { title: 'Son Doong', text: 'Gua terbesar di dunia, hanya lewat ekspedisi beberapa hari dengan izin.' }
      ],
      itinerary: [
        'Tiba di Phong Nha, bersepeda di lembah Bong Lai.',
        'Gua Paradise dan Gua Dark.',
        'Gua Phong Nha dengan perahu, lalu lanjut perjalanan.'
      ],
      tips: [
        'Ekspedisi Son Doong dan gua besar lain perlu dipesan berbulan-bulan sebelumnya.',
        'Bawa pakaian ganti dan sandal untuk Gua Dark.',
        'Phong Nha cocok sebagai persinggahan antara Hanoi dan Hue.'
      ],
      photo: { path: 'c/c9/Phongnhakebang2.jpg', w: 3072, by: 'Genghiskhanviet', license: 'Domain publik' },
      scene: { type: 'karst', palette: ['#b9d0c6', '#e6eee8', '#f6f2e4', '#4f7a52', '#3f6a42', '#26402a', '#5f9a8a'], sun: [300, 56] }
    },
    {
      id: 'nha-trang',
      name: 'Nha Trang',
      place: 'Khanh Hoa, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [12.2388, 109.1967],
      categories: ['pantai', 'laut', 'kota'],
      tagline: 'Kota pantai dengan teluk berpulau, menara Cham kuno, dan pemandian lumpur.',
      summary: 'Nha Trang adalah kota pantai populer di pesisir tengah selatan Vietnam, dengan pantai kota sepanjang 6 km dan teluk yang dihiasi pulau-pulau. Tur kapal membawa ke pulau untuk snorkeling dan menyelam, Menara Ponagar adalah kuil Hindu Champa dari abad ke-8, dan pemandian lumpur mineral di pinggir kota menjadi cara santai mengakhiri hari.',
      bestTime: 'Januari–Agustus',
      bestTimeNote: 'Cerah dan laut tenang. September–Desember musim hujan dengan risiko badai.',
      days: [3, 4],
      gateway: 'Bandara Cam Ranh (CXR)',
      access: 'Bandara Cam Ranh ke pusat kota sekitar 40 menit. Kereta Hanoi–Ho Chi Minh berhenti di Nha Trang.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit lewat Ho Chi Minh City atau Kuala Lumpur, total sekitar 5–7 jam',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2400000 },
      highlights: [
        { title: 'Tur pulau', text: 'Kapal ke Hon Mun untuk snorkeling dan menyelam.' },
        { title: 'Menara Ponagar', text: 'Kuil bata merah peninggalan Kerajaan Champa.' },
        { title: 'Pemandian lumpur', text: 'Berendam di lumpur mineral dan kolam air panas.' },
        { title: 'Seafood', text: 'Udang lobster dan kerang bakar di kedai pantai.' }
      ],
      itinerary: [
        'Tiba, sore di pantai kota.',
        'Tur pulau dan snorkeling.',
        'Menara Ponagar, Katedral Batu, dan pemandian lumpur.',
        'Pulang.'
      ],
      tips: [
        'Hon Mun adalah kawasan konservasi laut; tur snorkeling ke sana lebih baik daripada "tur pesta".',
        'Bai Dai dan pantai di luar kota lebih sepi.',
        'Tawar harga oleh-oleh di pasar Dam.'
      ],
      photo: { path: '5/55/H%C3%B2n_N%E1%BB%99i%2C_Nha_Trang_Bay%2C_Vietnam.jpg', w: 6000, by: 'Minh Duc Ly', license: 'Domain publik' },
      scene: { type: 'skyline', palette: ['#9fd0ea', '#e2f4f6', '#fff6da', '#b8c0c8', '#6a7686', '#3e4858', '#2fa8c4'], sun: [80, 56], water: true }
    },
    {
      id: 'ha-giang',
      name: 'Ha Giang',
      place: 'Vietnam Utara',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [23.0636, 105.3420],
      categories: ['gunung', 'budaya'],
      tagline: 'Jalur sepeda motor paling dramatis di Vietnam, di perbatasan Tiongkok.',
      summary: 'Ha Giang adalah provinsi paling utara Vietnam dengan pegunungan kapur yang dramatis. Ha Giang Loop, rute sepeda motor tiga hingga empat hari, melewati Celah Ma Pi Leng di atas Sungai Nho Que yang hijau toska, dataran batu Dong Van, dan pasar-pasar suku minoritas. Banyak wisatawan ikut sebagai penumpang di belakang pengemudi lokal yang disebut easy rider.',
      bestTime: 'September–November, Maret–Mei',
      bestTimeNote: 'Bunga soba bermekaran Oktober–November. Musim dingin sangat dingin; musim panas hujan dan longsor.',
      days: [3, 4],
      gateway: 'Bandara Noi Bai, Hanoi (HAN)',
      access: 'Bus tidur dari Hanoi ke kota Ha Giang sekitar 6–7 jam. Sewa motor dengan easy rider atau mobil dengan sopir untuk menjalani loop.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 3,5 jam penerbangan langsung ke Hanoi, lalu perjalanan darat',
      cost: { hemat: 450000, sedang: 900000, nyaman: 2000000 },
      highlights: [
        { title: 'Celah Ma Pi Leng', text: 'Jalan di tebing di atas ngarai Sungai Nho Que.' },
        { title: 'Dataran batu Dong Van', text: 'Geopark dengan lanskap batu kapur dan desa tradisional.' },
        { title: 'Istana Raja Hmong', text: 'Rumah besar keluarga Vuong di Sa Phin.' },
        { title: 'Perahu Sungai Nho Que', text: 'Menyusuri ngarai hijau toska di dasar Ma Pi Leng.' }
      ],
      itinerary: [
        'Bus malam dari Hanoi, mulai loop ke Quan Ba dan Yen Minh.',
        'Istana Hmong dan Dong Van.',
        'Celah Ma Pi Leng dan perahu Nho Que.',
        'Kembali ke kota Ha Giang dan Hanoi.'
      ],
      tips: [
        'Jangan menyetir sendiri tanpa SIM internasional dan pengalaman di jalan gunung; pakai easy rider.',
        'Pastikan asuransi perjalanan menanggung perjalanan sepeda motor.',
        'Bawa jaket tahan angin; udara di celah gunung dingin.'
      ],
      photo: { path: '4/45/Ha_Giang%2C_Vietnam.jpg', w: 7574, by: 'Quangpraha', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#c9d6e2', '#eef2f4', '#fff6ea', '#8fa3a8', '#6f8a6a', '#4a5a42', '#3fb0a0'], sun: [80, 56], calm: true }
    },
    {
      id: 'mui-ne',
      name: 'Mui Ne',
      place: 'Binh Thuan, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [10.9330, 108.2870],
      categories: ['gurun', 'pantai'],
      tagline: 'Bukit pasir putih dan merah di tepi laut, surga layang-layang selancar.',
      summary: 'Mui Ne adalah kota pantai kecil dengan pemandangan tak terduga: bukit pasir putih dan merah yang luas seperti gurun mini di tepi Laut Cina Selatan. Angin yang stabil menjadikannya tempat favorit kitesurfing, Sungai Peri adalah aliran dangkal di antara tebing pasir merah, dan desa nelayan dengan perahu bundar ramai di pagi hari.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kering dan berangin, cocok untuk kitesurfing. Mei–Oktober lebih tenang dan sesekali hujan.',
      days: [2, 3],
      gateway: 'Bandara Tan Son Nhat, Ho Chi Minh City (SGN)',
      access: 'Bus atau kereta dari Ho Chi Minh City ke Phan Thiet sekitar 3–4 jam, lalu taksi 20 menit. Jeep tur ke bukit pasir berangkat sebelum fajar.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Sekitar 3 jam penerbangan langsung ke Ho Chi Minh City',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Bukit Pasir Putih', text: 'Bukit pasir luas dengan danau teratai, indah saat matahari terbit.' },
        { title: 'Bukit Pasir Merah', text: 'Bukit pasir kemerahan untuk berseluncur pasir saat senja.' },
        { title: 'Sungai Peri', text: 'Berjalan tanpa alas kaki di sungai dangkal di antara tebing pasir.' },
        { title: 'Desa nelayan', text: 'Perahu bundar dan pasar ikan pagi.' }
      ],
      itinerary: [
        'Perjalanan dari Saigon, sore di Bukit Pasir Merah.',
        'Jeep ke Bukit Pasir Putih saat fajar, Sungai Peri, desa nelayan.',
        'Kitesurfing atau santai, lalu kembali ke Saigon.'
      ],
      tips: [
        'Bawa kacamata dan penutup wajah; angin membawa pasir.',
        'Tolak tawaran naik quad bike yang mahal bila tidak ingin.',
        'Mui Ne bisa digabung dengan Da Lat lewat jalan pegunungan.'
      ],
      photo: { path: '3/38/Sunset_on_the_Sand_dunes..JPG', w: 1600, by: 'Rudolph.A.Furtado', license: 'CC0' },
      scene: { type: 'gurun', palette: ['#9cc4e2', '#e4eff6', '#fff2d8', '#f0dcb8', '#d9a46a', '#b8743a', '#d9b48a'], sun: [80, 56] }
    },
    {
      id: 'con-dao',
      name: 'Con Dao',
      place: 'Ba Ria-Vung Tau, Vietnam',
      country: 'Vietnam',
      region: 'asia-tenggara',
      coords: [8.6833, 106.6083],
      categories: ['pantai', 'laut', 'satwa'],
      tagline: 'Kepulauan sunyi dengan pantai perawan, penyu bertelur, dan sejarah penjara.',
      summary: 'Con Dao adalah kepulauan kecil di lepas pantai selatan Vietnam yang sebagian besar dilindungi sebagai taman nasional. Pantai-pantainya sepi dan berair jernih, penyu hijau bertelur di pulau-pulau kecil dari Mei sampai Oktober, dan terumbu karangnya termasuk yang terbaik di Vietnam. Bekas penjara kolonial di pulau utama menjadi pengingat sejarah yang kelam.',
      bestTime: 'Maret–September',
      bestTimeNote: 'Laut tenang dan cerah. Musim penyu bertelur Mei–Oktober. Oktober–Februari angin dan ombak lebih kuat.',
      days: [3, 4],
      gateway: 'Bandara Con Dao (VCS)',
      access: 'Penerbangan dari Ho Chi Minh City sekitar 1 jam, atau kapal cepat dari Vung Tau atau Soc Trang. Sewa skuter atau sepeda di pulau.',
      visa: VIETNAM,
      currency: 'Dong Vietnam (VND)',
      flight: 'Transit lewat Ho Chi Minh City, total sekitar 6–8 jam',
      cost: { hemat: 500000, sedang: 1200000, nyaman: 3200000 },
      highlights: [
        { title: 'Pantai Dam Trau', text: 'Pantai sepi di samping landasan pacu, dengan pesawat terbang rendah.' },
        { title: 'Penyu di Hon Bay Canh', text: 'Menginap di stasiun penjaga untuk melihat penyu bertelur, dengan izin.' },
        { title: 'Snorkeling dan menyelam', text: 'Terumbu karang sehat di sekitar pulau-pulau kecil.' },
        { title: 'Penjara Con Dao', text: 'Bekas penjara dengan "kandang harimau" yang terkenal.' }
      ],
      itinerary: [
        'Tiba, jalan sore di tepi laut kota Con Son.',
        'Snorkeling atau menyelam.',
        'Penjara Con Dao dan Pantai Dam Trau.',
        'Pulang.'
      ],
      tips: [
        'Tur melihat penyu dibatasi dan perlu izin taman nasional; pesan lewat kantor taman.',
        'ATM dan pilihan makan terbatas; bawa uang tunai.',
        'Pulau ini tenang dan konservatif; cocok untuk istirahat, bukan pesta.'
      ],
      photo: { path: 'd/dc/Ch%C3%B9a_V%C3%A2n_S%C6%A1n_%E1%BB%9F_C%C3%B4n_%C4%90%E1%BA%A3o_%282%29.jpg', w: 4160, by: 'Phương Huy', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#3f7a52', '#45b7c4', '#f6eed8', '#1f9fb6'], sun: [80, 52], peak: true }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
