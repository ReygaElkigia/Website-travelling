/* Destinasi di Oseania: Australia, Selandia Baru, dan kepulauan Pasifik.
 * visa: ketentuan umum untuk pemegang paspor Indonesia. Untuk negara yang aturannya belum pasti,
 * teks mengarahkan pembaca ke kedutaan, bukan menebak aturannya.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  function ask(country) {
    return 'Ketentuan visa untuk paspor Indonesia sebaiknya dipastikan langsung ke Kedutaan ' + country + ' sebelum memesan tiket.';
  }
  var AUS = 'Perlu visa turis Australia (Visitor visa subclass 600) yang diajukan daring sebelum berangkat. Siapkan bukti keuangan dan rencana perjalanan.';
  var NZ = 'Perlu visa kunjungan Selandia Baru (Visitor Visa) yang diajukan daring sebelum berangkat.';

  TRAVEL.add([
    {
      id: 'sydney',
      name: 'Sydney',
      place: 'New South Wales, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-33.8568, 151.2153],
      categories: ['kota', 'pantai'],
      tagline: 'Gedung opera di tepi pelabuhan dan pantai di ujung jalur bus kota.',
      summary: 'Sydney dibangun di sekeliling salah satu pelabuhan alam terindah di dunia. Gedung Opera dan Harbour Bridge berdiri berhadapan, feri kota menjadi cara terbaik berkeliling, dan pantai seperti Bondi dan Manly hanya sekitar setengah jam dari pusat kota.',
      bestTime: 'September–November, Maret–Mei',
      bestTimeNote: 'Musim semi dan gugur yang hangat. Desember–Februari musim panas dan ramai.',
      days: [4, 5],
      gateway: 'Bandara Kingsford Smith, Sydney (SYD)',
      access: 'Kereta Airport Link ke pusat kota sekitar 15 menit. Di kota, gunakan kartu contactless untuk kereta, bus, dan feri.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Penerbangan langsung sekitar 7–8 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 8000000 },
      highlights: [
        { title: 'Gedung Opera Sydney', text: 'Ikut tur di dalamnya atau tonton pertunjukan di salah satu aulanya.' },
        { title: 'Jalur Bondi ke Coogee', text: 'Jalan kaki 6 km di atas tebing, melewati teluk dan kolam renang laut.' },
        { title: 'Feri ke Manly', text: 'Pelayaran 30 menit dengan pemandangan opera dan jembatan.' },
        { title: 'Blue Mountains', text: 'Tebing dan lembah berkabut biru, sekitar 2 jam naik kereta.' }
      ],
      itinerary: [
        'Tiba, The Rocks dan Circular Quay saat senja.',
        'Gedung Opera, Royal Botanic Garden, feri ke Manly.',
        'Jalur Bondi ke Coogee.',
        'Perjalanan sehari ke Blue Mountains.',
        'Pasar dan kafe di Surry Hills, lalu pulang.'
      ],
      tips: [
        'Tarif transportasi umum dibatasi per hari dan lebih murah di hari Minggu.',
        'Berenang di antara bendera merah-kuning yang dijaga penjaga pantai.',
        'Barang bawaan berupa makanan wajib dilaporkan saat tiba; aturan karantina Australia sangat ketat.'
      ],
      photo: { path: '1/18/Sydney_opera_house_with_Sydney_ferry_collaroy.jpg', w: 2272, by: 'Andrew McMillan', license: 'Domain publik' },
      scene: { type: 'skyline', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#a6b0be', '#4d586b', '#2e3648', '#2f7fa8'], sun: [320, 56], water: true }
    },
    {
      id: 'melbourne',
      name: 'Melbourne & Great Ocean Road',
      place: 'Victoria, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-37.8136, 144.9631],
      categories: ['kota', 'pantai', 'satwa'],
      tagline: 'Gang penuh kafe, trem kota, dan tebing batu kapur di tepi samudra.',
      summary: 'Melbourne dikenal dengan budaya kopi, gang-gang bermural, dan trem yang gratis di pusat kota. Dari sini, Great Ocean Road menyusuri pantai selatan Australia sejauh sekitar 240 km sampai pilar batu kapur Twelve Apostles.',
      bestTime: 'Maret–Mei, November–Maret',
      bestTimeNote: 'Musim gugur yang stabil dan musim panas yang hangat. Cuaca Melbourne bisa berubah dalam sehari.',
      days: [4, 5],
      gateway: 'Bandara Melbourne (MEL)',
      access: 'Bus SkyBus ke pusat kota sekitar 30 menit. Untuk Great Ocean Road, sewa mobil atau ikut tur sehari.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Langsung atau transit lewat Bali, sekitar 7–10 jam',
      cost: { hemat: 1700000, sedang: 3300000, nyaman: 7500000 },
      highlights: [
        { title: 'Twelve Apostles', text: 'Pilar batu kapur yang menjulang dari laut, paling indah saat senja.' },
        { title: 'Gang-gang kota', text: 'Hosier Lane dan Degraves Street dengan mural, kafe, dan kedai kecil.' },
        { title: 'Parade penguin Phillip Island', text: 'Penguin kecil pulang ke sarangnya saat matahari terbenam.' },
        { title: 'Queen Victoria Market', text: 'Pasar bersejarah untuk makanan dan oleh-oleh.' }
      ],
      itinerary: [
        'Tiba, gang-gang kota dan Federation Square.',
        'Queen Victoria Market, Royal Botanic Gardens, St Kilda.',
        'Great Ocean Road, menginap di Apollo Bay atau Port Campbell.',
        'Twelve Apostles pagi, kembali ke Melbourne.',
        'Phillip Island sore, lalu pulang keesokan harinya.'
      ],
      tips: [
        'Trem di pusat kota gratis; di luar zona itu perlu kartu myki.',
        'Great Ocean Road terlalu panjang untuk dinikmati dalam satu hari; menginaplah semalam.',
        'Bawa jaket meski musim panas; angin dari laut selatan dingin.'
      ],
      photo: { path: 'a/a1/Twelve_Apostles%2C_Princetown_%28Unsplash%29.jpg', w: 6000, by: 'Dhruva Reddy', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#9cc8e6', '#e8f1f2', '#fff3d6', '#c9a77a', '#b08758', '#8a6a44', '#2f7fa8'], sun: [320, 60] }
    },
    {
      id: 'great-barrier-reef',
      name: 'Great Barrier Reef',
      place: 'Queensland, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-16.9186, 145.7781],
      categories: ['laut', 'pantai', 'satwa'],
      tagline: 'Sistem terumbu karang terbesar di dunia, terlihat dari luar angkasa.',
      summary: 'Great Barrier Reef membentang lebih dari 2.000 km di lepas pantai Queensland, terdiri dari ribuan terumbu dan ratusan pulau. Cairns adalah gerbang utama untuk kapal ke terumbu luar, sementara Whitsundays menawarkan pantai pasir silika putih seperti Whitehaven.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Musim kemarau dengan air jernih. November–Mei musim ubur-ubur; pakai baju renang pelindung.',
      days: [4, 5],
      gateway: 'Bandara Cairns (CNS)',
      access: 'Terbang ke Cairns, lalu kapal harian ke terumbu luar sekitar 1,5–2 jam. Ke Whitsundays, terbang ke Proserpine atau Hamilton Island.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit, total sekitar 9–12 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 9000000 },
      highlights: [
        { title: 'Terumbu luar', text: 'Snorkeling atau menyelam di antara karang, penyu, dan ikan napoleon.' },
        { title: 'Pantai Whitehaven', text: 'Pasir silika putih yang berpusar dengan air toska saat surut.' },
        { title: 'Hutan Daintree', text: 'Hutan hujan tropis tertua di dunia yang bertemu terumbu di Cape Tribulation.' },
        { title: 'Penerbangan pemandangan', text: 'Melihat Heart Reef dan pola terumbu dari udara.' }
      ],
      itinerary: [
        'Tiba di Cairns, sore di Esplanade.',
        'Kapal ke terumbu luar, snorkeling seharian.',
        'Hutan Daintree dan Cape Tribulation.',
        'Kuranda dengan kereta pemandangan dan kereta gantung.',
        'Pulang.'
      ],
      tips: [
        'Pilih operator bersertifikat eco-tourism yang membatasi jumlah penumpang.',
        'Gunakan tabir surya ramah terumbu dan jangan menyentuh karang.',
        'Di pantai daratan, perhatikan papan peringatan buaya dan ubur-ubur.'
      ],
      photo: { path: '5/52/Plage_Whitesunday_island.jpg', w: 5882, by: 'Grizzy Kret', license: 'Domain publik' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#5f6a5c', '#3d5a6a', '#123c52', '#1f8fb0'], sun: [320, 40], turtle: true }
    },
    {
      id: 'uluru',
      name: 'Uluru',
      place: 'Northern Territory, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-25.3444, 131.0369],
      categories: ['gurun', 'budaya'],
      tagline: 'Batu merah raksasa di tengah gurun yang suci bagi suku Anangu.',
      summary: 'Uluru adalah monolit batu pasir setinggi sekitar 348 m di jantung Australia. Batu ini suci bagi suku Anangu, pemilik tradisional kawasan ini, dan warnanya berubah dari jingga ke merah tua saat matahari terbit dan terbenam. Di dekatnya berdiri kubah-kubah batu Kata Tjuta.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim dingin yang sejuk di siang hari. Desember–Februari bisa di atas 40°C.',
      days: [2, 3],
      gateway: 'Bandara Ayers Rock (AYQ)',
      access: 'Terbang dari Sydney, Melbourne, atau Cairns ke Ayers Rock, lalu shuttle gratis ke Yulara. Alternatifnya terbang ke Alice Springs dan berkendara sekitar 5 jam.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit, total sekitar 11–15 jam',
      cost: { hemat: 2500000, sedang: 5000000, nyaman: 12000000 },
      highlights: [
        { title: 'Matahari terbenam di Uluru', text: 'Warna batu berubah dari jingga ke merah tua dalam beberapa menit.' },
        { title: 'Jalur keliling dasar', text: 'Jalan kaki 10 km mengitari batu, melewati gua dan lukisan batu.' },
        { title: 'Valley of the Winds', text: 'Jalur di antara kubah-kubah batu Kata Tjuta.' },
        { title: 'Langit malam', text: 'Bintang yang sangat terang di tengah gurun tanpa cahaya kota.' }
      ],
      itinerary: [
        'Tiba, matahari terbenam di Uluru.',
        'Matahari terbit, jalur keliling dasar, pusat budaya Anangu, Kata Tjuta sore.',
        'Valley of the Winds pagi, lalu pulang.'
      ],
      tips: [
        'Mendaki Uluru dilarang sejak 2019 untuk menghormati suku Anangu.',
        'Beli tiket taman nasional secara daring sebelum datang.',
        'Bawa jaring penutup kepala; lalat gurun sangat banyak di musim hangat.'
      ],
      photo: { path: '2/2f/Ulu%E1%B9%9Fu_%28Ayers_Rock%29%2C_Sunset.jpg', w: 3573, by: 'Weyf', license: 'CC0' },
      scene: { type: 'canyon', palette: ['#7fb6e0', '#e2eef4', '#fff2d8', '#d9774a', '#b9552f', '#8a3a22', '#c9a46a'], sun: [80, 54] }
    },
    {
      id: 'tasmania',
      name: 'Tasmania',
      place: 'Tasmania, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-42.8821, 147.3272],
      categories: ['gunung', 'pantai', 'satwa'],
      tagline: 'Pulau liar dengan gunung bergerigi, teluk biru, dan tasmanian devil.',
      summary: 'Tasmania adalah pulau di selatan daratan Australia yang hampir separuhnya dilindungi sebagai taman nasional dan cagar alam. Cradle Mountain dan Wineglass Bay menjadi ikonnya, sementara ibu kota Hobart punya pasar akhir pekan dan museum seni MONA yang unik.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Musim panas yang sejuk, ideal untuk mendaki. Musim dingin dingin dan sering hujan.',
      days: [5, 7],
      gateway: 'Bandara Hobart (HBA) atau Launceston (LST)',
      access: 'Terbang dari Melbourne atau Sydney sekitar 1–2 jam. Sewa mobil untuk berkeliling pulau.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit, total sekitar 10–13 jam',
      cost: { hemat: 1700000, sedang: 3300000, nyaman: 7500000 },
      highlights: [
        { title: 'Cradle Mountain', text: 'Jalur di sekitar Danau Dove dengan wombat yang merumput di padang.' },
        { title: 'Wineglass Bay', text: 'Teluk berbentuk gelas anggur, terlihat dari titik pandang di Freycinet.' },
        { title: 'MONA dan Salamanca Market', text: 'Museum seni yang tak biasa dan pasar Sabtu di Hobart.' },
        { title: 'Tasmanian devil', text: 'Satwa khas Tasmania di suaka satwa yang melindunginya.' }
      ],
      itinerary: [
        'Tiba di Hobart, Battery Point dan pelabuhan.',
        'MONA, dan Salamanca Market jika hari Sabtu.',
        'Port Arthur dan Semenanjung Tasman.',
        'Ke Freycinet, titik pandang Wineglass Bay.',
        'Ke Cradle Mountain.',
        'Jalur Danau Dove.',
        'Kembali lewat Launceston, pulang.'
      ],
      tips: [
        'Hati-hati menyetir saat senja; banyak satwa menyeberang jalan.',
        'Beli tiket taman nasional (Parks Pass) untuk seluruh perjalanan.',
        'Bawa jaket tahan air bahkan di musim panas.'
      ],
      photo: { path: 'f/f2/Meet_me_at_the_top_%28Unsplash%29.jpg', w: 3264, by: 'Roxanne Desgagnés', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#9cc4e0', '#e4eef2', '#fff4dc', '#c9d2d8', '#4f6f4a', '#2f4a30', '#3f7f9a'], sun: [320, 50], chalet: false }
    },
    {
      id: 'queenstown',
      name: 'Queenstown',
      place: 'Otago, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-45.0312, 168.6626],
      categories: ['gunung', 'danau', 'kota'],
      tagline: 'Kota danau di kaki pegunungan, rumah bungee jumping.',
      summary: 'Queenstown terletak di tepi Danau Wakatipu dengan latar barisan pegunungan The Remarkables. Kota ini terkenal sebagai pusat olahraga petualangan, dari bungee jumping di Jembatan Kawarau sampai jet boat, sekaligus menjadi titik awal ke Milford Sound dan kebun anggur Central Otago.',
      bestTime: 'Desember–Maret, Juni–Agustus',
      bestTimeNote: 'Musim panas untuk mendaki dan danau; musim dingin untuk ski di Coronet Peak dan The Remarkables.',
      days: [4, 5],
      gateway: 'Bandara Queenstown (ZQN)',
      access: 'Terbang lewat Auckland, Sydney, atau Melbourne. Bandara hanya sekitar 15 menit dari pusat kota.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–17 jam',
      cost: { hemat: 1800000, sedang: 3600000, nyaman: 8500000 },
      highlights: [
        { title: 'Skyline Gondola', text: 'Kereta gantung ke Bob’s Peak dengan pemandangan danau dan pegunungan.' },
        { title: 'Bungee Jembatan Kawarau', text: 'Lokasi bungee jumping komersial pertama di dunia.' },
        { title: 'Arrowtown', text: 'Kota tambang emas kecil, paling cantik saat daun menguning di musim gugur.' },
        { title: 'Glenorchy', text: 'Jalan tepi danau yang indah menuju lembah dan pegunungan.' }
      ],
      itinerary: [
        'Tiba, sore di tepi Danau Wakatipu.',
        'Skyline Gondola dan jalur Queenstown Hill.',
        'Arrowtown dan kebun anggur Gibbston.',
        'Glenorchy atau aktivitas petualangan.',
        'Pulang, atau lanjut ke Milford Sound.'
      ],
      tips: [
        'Pesan aktivitas populer beberapa hari sebelumnya di musim ramai.',
        'Aturan biosekuriti Selandia Baru ketat; laporkan makanan dan bersihkan sepatu mendaki sebelum datang.',
        'Siapkan pakaian berlapis; suhu bisa turun drastis di malam hari.'
      ],
      photo: { path: '4/47/Queenstown%2C_New_Zealand_%28Unsplash_D9q8pFooJ-g%29.jpg', w: 5184, by: 'Max Lawton', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#5f7a56', '#3a5236', '#2f8fb5'], sun: [80, 50], chalet: false }
    },
    {
      id: 'milford-sound',
      name: 'Milford Sound',
      place: 'Fiordland, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-44.6414, 167.8974],
      categories: ['gunung', 'satwa'],
      tagline: 'Fjord bertebing curam dengan air terjun yang jatuh langsung ke laut.',
      summary: 'Milford Sound adalah fjord di Taman Nasional Fiordland yang diapit tebing setinggi ratusan meter, dengan puncak Mitre Peak yang menjulang dari air. Hujan turun hampir separuh hari dalam setahun, dan justru saat hujan ratusan air terjun sementara mengalir dari tebing.',
      bestTime: 'November–April',
      bestTimeNote: 'Hari panjang dan jalan lebih aman. Hujan bisa turun kapan saja dan membuat air terjun lebih deras.',
      days: [2, 3],
      gateway: 'Bandara Queenstown (ZQN)',
      access: 'Dari Te Anau sekitar 2 jam berkendara lewat Terowongan Homer, atau sekitar 4 jam dari Queenstown. Ada juga pesawat kecil pemandangan dari Queenstown.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–17 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 8000000 },
      highlights: [
        { title: 'Pelayaran fjord', text: 'Kapal menyusuri fjord sampai Laut Tasman, mendekati air terjun.' },
        { title: 'Mitre Peak', text: 'Puncak setinggi sekitar 1.690 m yang menjulang langsung dari air.' },
        { title: 'Kayak', text: 'Mendayung di bawah tebing dan bertemu anjing laut.' },
        { title: 'Milford Road', text: 'Jalan pegunungan dengan danau cermin dan lembah gletser.' }
      ],
      itinerary: [
        'Ke Te Anau lewat danau dan padang, menginap.',
        'Milford Road pagi, pelayaran atau kayak di Milford Sound.',
        'Kembali ke Queenstown.'
      ],
      tips: [
        'Tidak ada pom bensin di Milford Road; isi penuh di Te Anau.',
        'Di musim dingin, wajib membawa rantai salju untuk melewati Terowongan Homer.',
        'Bawa obat nyamuk; lalat pasir (sandfly) sangat banyak.'
      ],
      photo: { path: '2/29/Milford_Sound%2C_New_Zealand_%28Unsplash_hRDv2AwvP7o%29.jpg', w: 5385, by: 'Blake Richard Verdoorn', license: 'CC0' },
      scene: { type: 'fjord', palette: ['#a9c3d6', '#e4ecf0', '#fff4dc', '#9fb0bc', '#3f6a4f', '#24402f', '#2f6f8a'], sun: [300, 56] }
    },
    {
      id: 'rotorua',
      name: 'Rotorua',
      place: 'Bay of Plenty, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-38.1368, 176.2497],
      categories: ['budaya', 'danau'],
      tagline: 'Geiser, kolam lumpur panas, dan budaya Māori.',
      summary: 'Rotorua berada di atas kawasan panas bumi yang aktif, sehingga uap mengepul dari taman kota dan geiser menyembur beberapa kali sehari. Kota ini juga menjadi pusat budaya Māori, dengan pertunjukan haka dan makan malam hangi yang dimasak di dalam tanah.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Musim panas yang hangat. Taman panas bumi bisa dikunjungi sepanjang tahun.',
      days: [2, 3],
      gateway: 'Bandara Auckland (AKL) atau Rotorua (ROT)',
      access: 'Dari Auckland sekitar 3 jam berkendara atau naik bus. Ada juga penerbangan domestik singkat ke Rotorua.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 12–15 jam ke Auckland',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Te Puia', text: 'Geiser Pōhutu dan sekolah ukir kayu Māori.' },
        { title: 'Wai-O-Tapu', text: 'Kolam panas Champagne Pool yang berwarna jingga dan hijau.' },
        { title: 'Malam budaya Māori', text: 'Pertunjukan haka dan makan malam hangi.' },
        { title: 'Hobbiton', text: 'Lokasi syuting film di Matamata, sekitar 1 jam berkendara.' }
      ],
      itinerary: [
        'Tiba, Te Puia dan malam budaya Māori.',
        'Wai-O-Tapu pagi, hutan Redwoods, berendam air panas.',
        'Hobbiton dalam perjalanan kembali ke Auckland.'
      ],
      tips: [
        'Bau belerang tercium di seluruh kota; ini wajar.',
        'Tetap di jalur yang ditandai di taman panas bumi; tanahnya bisa rapuh dan panas.',
        'Pesan tur Hobbiton jauh hari.'
      ],
      photo: { path: 'b/b1/Redwoods%2C_Rotorua%2C_New_Zealand_%28Unsplash%29.jpg', w: 4740, by: 'Aaron Birch', license: 'CC0' },
      scene: { type: 'kawah', palette: ['#a9c7da', '#e8eeea', '#fff4dc', '#8fa39a', '#6f8a6a', '#4a5f46', '#7fc4b8'], sun: [80, 56] }
    },
    {
      id: 'aoraki',
      name: 'Aoraki/Mount Cook & Tekapo',
      place: 'Canterbury, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-43.7340, 170.0960],
      categories: ['gunung', 'danau'],
      tagline: 'Gunung tertinggi Selandia Baru dan danau toska di bawah langit gelap.',
      summary: 'Aoraki/Mount Cook setinggi 3.724 m adalah gunung tertinggi di Selandia Baru. Jalur Hooker Valley menuju danau gletser di kakinya bisa ditempuh siapa saja, dan di dekatnya Danau Tekapo yang berwarna toska berada di dalam cagar langit gelap internasional.',
      bestTime: 'November–April',
      bestTimeNote: 'Jalur terbuka dan hari panjang. November–Desember bunga lupin mekar di tepi Tekapo.',
      days: [2, 3],
      gateway: 'Bandara Christchurch (CHC)',
      access: 'Dari Christchurch sekitar 3 jam ke Tekapo dan 4 jam ke Aoraki/Mount Cook Village. Sewa mobil.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–16 jam',
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 8000000 },
      highlights: [
        { title: 'Hooker Valley Track', text: 'Jalur datar sekitar 3 jam pulang-pergi ke danau gletser.' },
        { title: 'Danau Tekapo', text: 'Danau toska dengan Gereja Good Shepherd di tepinya.' },
        { title: 'Tur bintang', text: 'Melihat Bima Sakti dan Awan Magellan di cagar langit gelap.' },
        { title: 'Danau Pukaki', text: 'Danau biru susu dengan latar Aoraki di ujungnya.' }
      ],
      itinerary: [
        'Christchurch ke Tekapo, tur bintang malam.',
        'Danau Pukaki, Hooker Valley Track.',
        'Kembali ke Christchurch atau lanjut ke Queenstown.'
      ],
      tips: [
        'Cuaca pegunungan cepat berubah; cek prakiraan di pusat informasi taman.',
        'Penginapan di Mount Cook Village sedikit; pesan jauh hari.',
        'Tur bintang batal jika berawan; pilih malam tanpa bulan purnama.'
      ],
      photo: { path: 'd/dc/Road_towards_Mount_Cook_%28Unsplash%29.jpg', w: 5184, by: 'Jean-Pierre Brungs', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#86bde6', '#e0eef7', '#fff6df', '#eef2f6', '#8a9a7a', '#5f6f4a', '#45b7c4'], sun: [320, 50], chalet: false }
    },
    {
      id: 'fiji',
      name: 'Fiji',
      place: 'Fiji',
      country: 'Fiji',
      region: 'kepulauan-pasifik',
      coords: [-17.7765, 177.4356],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pulau-pulau berpasir putih dan sambutan “Bula” yang hangat.',
      summary: 'Fiji terdiri dari lebih dari 300 pulau di Pasifik Selatan. Kebanyakan pengunjung tiba di Nadi lalu menyeberang ke gugusan Mamanuca dan Yasawa yang berpasir putih, dengan terumbu karang tepat di depan pantai dan desa-desa yang menyambut tamu dengan upacara kava.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau yang sejuk. November–April musim hujan dan siklon.',
      days: [5, 7],
      gateway: 'Bandara Internasional Nadi (NAN)',
      access: 'Transit lewat Sydney, Singapura, atau Hong Kong. Dari Nadi, kapal cepat Yasawa Flyer ke pulau-pulau atau pesawat air.',
      visa: ask('Fiji'),
      currency: 'Dolar Fiji (FJD)',
      flight: 'Transit, total sekitar 12–16 jam',
      cost: { hemat: 1500000, sedang: 3500000, nyaman: 9000000 },
      highlights: [
        { title: 'Kepulauan Yasawa', text: 'Pulau vulkanik dengan pantai sepi dan gua Sawa-i-Lau.' },
        { title: 'Mamanuca', text: 'Pulau kecil dekat Nadi untuk snorkeling dan bersantai.' },
        { title: 'Upacara kava', text: 'Minuman tradisional yang disajikan saat berkunjung ke desa.' },
        { title: 'Cloud 9', text: 'Bar terapung di tengah laut di gugusan Mamanuca.' }
      ],
      itinerary: [
        'Tiba di Nadi, pasar dan kuil Sri Siva Subramaniya.',
        'Kapal ke Kepulauan Yasawa.',
        'Snorkeling dan kunjungan desa.',
        'Gua Sawa-i-Lau.',
        'Pindah ke Mamanuca.',
        'Cloud 9 atau bersantai di pantai.',
        'Kembali ke Nadi, pulang.'
      ],
      tips: [
        'Saat berkunjung ke desa, tutupi bahu dan lutut, dan lepas topi.',
        'Bawa kava kering (sevusevu) sebagai tanda hormat jika diajak ke desa.',
        'Banyak pulau tidak punya ATM; bawa uang tunai secukupnya.'
      ],
      photo: { path: 'f/fa/Nacula_beach_oarsman.JPG', w: 3072, by: 'Tobias Kierk', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#7fbf9a', '#3fb7c4', '#f4ead2', '#1f9fb6'], sun: [300, 52] }
    },
    {
      id: 'bora-bora',
      name: 'Bora Bora',
      place: 'Polinesia Prancis',
      country: 'Polinesia Prancis',
      region: 'kepulauan-pasifik',
      coords: [-16.5004, -151.7415],
      categories: ['pantai', 'laut'],
      tagline: 'Laguna biru di sekeliling gunung api tua.',
      summary: 'Bora Bora adalah pulau kecil di Polinesia Prancis dengan Gunung Otemanu di tengahnya, dikelilingi laguna biru dan cincin pulau karang (motu). Pulau ini terkenal dengan bungalo di atas air, serta snorkeling bersama pari dan hiu karang yang jinak.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau yang sejuk. November–April lebih lembap dan sering hujan.',
      days: [4, 6],
      gateway: 'Bandara Bora Bora (BOB), lewat Papeete (PPT)',
      access: 'Terbang ke Papeete di Tahiti, lalu penerbangan domestik sekitar 50 menit ke Bora Bora. Bandara ada di motu; resor menjemput dengan perahu.',
      visa: 'Polinesia Prancis memiliki aturan masuk sendiri yang berbeda dari Schengen. ' + ask('Prancis'),
      currency: 'Franc CFP (XPF)',
      flight: 'Transit dua kali atau lebih, total sekitar 22–28 jam',
      cost: { hemat: 4000000, sedang: 9000000, nyaman: 25000000 },
      highlights: [
        { title: 'Laguna Bora Bora', text: 'Air biru toska yang dangkal dan jernih di sekeliling pulau.' },
        { title: 'Snorkeling dengan pari', text: 'Tur perahu ke titik pari dan hiu karang yang jinak.' },
        { title: 'Gunung Otemanu', text: 'Puncak vulkanik yang menjadi latar setiap pemandangan.' },
        { title: 'Matira Beach', text: 'Pantai umum berpasir putih di ujung selatan pulau.' }
      ],
      itinerary: [
        'Tiba di Papeete, lanjut ke Bora Bora.',
        'Tur laguna: snorkeling dengan pari dan hiu karang.',
        'Matira Beach dan berkeliling pulau dengan sepeda.',
        'Tur 4x4 ke titik pandang Otemanu.',
        'Bersantai di motu.',
        'Kembali ke Papeete, pulang.'
      ],
      tips: [
        'Harga di Bora Bora sangat tinggi; penginapan keluarga (pension) jauh lebih murah dari resor.',
        'Belanja kebutuhan di supermarket Vaitape untuk menghemat biaya makan.',
        'Pertimbangkan menginap di Moorea juga; lebih terjangkau dan dekat dari Tahiti.'
      ],
      photo: { path: 'a/a4/Bora_Bora_day.jpg', w: 4032, by: 'Grandmaster Huon', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8ed0ee', '#e4f5f6', '#fff6dc', '#3f6a4a', '#45c3c9', '#f6eed8', '#1aa3c4'], sun: [80, 50], peak: true }
    },
    {
      id: 'palau',
      name: 'Palau',
      place: 'Palau',
      country: 'Palau',
      region: 'kepulauan-pasifik',
      coords: [7.3419, 134.4792],
      categories: ['laut', 'satwa'],
      tagline: 'Ratusan pulau karst hijau dan salah satu titik selam terbaik dunia.',
      summary: 'Palau adalah negara kepulauan kecil di Mikronesia. Rock Islands, ratusan pulau batu kapur berbentuk jamur yang tertutup hutan, masuk daftar Warisan Dunia UNESCO. Lautnya terkenal di kalangan penyelam berkat Blue Corner, tempat hiu dan ikan besar berkumpul di arus kuat.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kemarau dengan laut lebih tenang. Juni–Oktober lebih basah.',
      days: [5, 6],
      gateway: 'Bandara Internasional Roman Tmetuchl, Koror (ROR)',
      access: 'Transit lewat Taipei, Manila, atau Seoul. Dari Koror, semua tur laut berangkat dengan perahu cepat.',
      visa: 'Palau umumnya memberikan izin masuk saat tiba untuk kunjungan singkat. Cek aturan terbaru, termasuk biaya lingkungan yang wajib dibayar pengunjung.',
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 9–14 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 9000000 },
      highlights: [
        { title: 'Rock Islands', text: 'Pulau-pulau batu kapur hijau di atas laguna toska.' },
        { title: 'Blue Corner', text: 'Titik selam dengan hiu karang, barakuda, dan penyu di arus kuat.' },
        { title: 'Milky Way', text: 'Laguna dengan lumpur kapur putih yang dipakai untuk masker alami.' },
        { title: 'Jellyfish Lake', text: 'Danau dengan ubur-ubur tak menyengat; status bukanya berubah-ubah.' }
      ],
      itinerary: [
        'Tiba di Koror.',
        'Tur Rock Islands dan Milky Way.',
        'Menyelam atau snorkeling di Blue Corner dan German Channel.',
        'Jellyfish Lake jika dibuka, dan pantai pulau.',
        'Kayak di antara pulau karst.',
        'Pulang.'
      ],
      tips: [
        'Izin Rock Islands dan Jellyfish Lake dibeli terpisah lewat operator tur.',
        'Banyak titik selam berarus kuat; pilih sesuai tingkat sertifikasi.',
        'Gunakan tabir surya yang ramah terumbu; Palau melarang beberapa bahan kimia tabir surya.'
      ],
      photo: { path: '1/1e/Palau-rock-islands20071222.jpg', w: 1680, by: 'Peter R. Binter', license: 'Domain publik' },
      scene: { type: 'karst', palette: ['#8fd3ea', '#e6f6f4', '#fff6da', '#3f7a52', '#2f6a46', '#1f4f34', '#2bb6c0'], sun: [320, 50] }
    },
    {
      id: 'vanuatu',
      name: 'Vanuatu',
      place: 'Vanuatu',
      country: 'Vanuatu',
      region: 'kepulauan-pasifik',
      coords: [-17.7333, 168.3273],
      categories: ['gunung', 'laut', 'budaya'],
      tagline: 'Berdiri di bibir gunung api yang menyemburkan lava.',
      summary: 'Vanuatu adalah negara kepulauan di Melanesia dengan 80-an pulau. Di Pulau Tanna, Gunung Yasur adalah salah satu gunung api aktif yang paling mudah didekati, tempat pengunjung bisa melihat lava menyembur dari bibir kawah saat senja. Di Espiritu Santo ada Champagne Beach dan bangkai kapal SS President Coolidge untuk penyelam.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau yang sejuk. November–April musim hujan dan siklon.',
      days: [5, 7],
      gateway: 'Bandara Bauerfield, Port Vila (VLI)',
      access: 'Transit lewat Brisbane, Sydney, atau Nadi. Dari Port Vila, penerbangan domestik ke Tanna dan Espiritu Santo.',
      visa: ask('Vanuatu'),
      currency: 'Vatu (VUV)',
      flight: 'Transit, total sekitar 12–16 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Gunung Yasur', text: 'Melihat semburan lava dari bibir kawah saat hari mulai gelap.' },
        { title: 'Blue Lagoon, Efate', text: 'Kolam biru jernih untuk berenang dan berayun dari tali.' },
        { title: 'Champagne Beach', text: 'Pantai pasir putih yang tenang di Espiritu Santo.' },
        { title: 'SS President Coolidge', text: 'Bangkai kapal Perang Dunia II yang bisa diselami dari pantai.' }
      ],
      itinerary: [
        'Tiba di Port Vila.',
        'Blue Lagoon dan air terjun Mele Cascades.',
        'Terbang ke Tanna.',
        'Gunung Yasur saat senja.',
        'Desa tradisional di Tanna, kembali ke Port Vila.',
        'Pasar Port Vila dan pantai.',
        'Pulang.'
      ],
      tips: [
        'Kunjungan ke Gunung Yasur wajib bersama pemandu; ikuti batas aman saat aktivitas tinggi.',
        'Penerbangan domestik kecil sering berubah jadwal; beri hari cadangan.',
        'Minta izin sebelum memotret warga di desa tradisional.'
      ],
      photo: { path: '5/5a/Vanuatu_Eruption_%2813887087099%29.jpg', w: 5616, by: 'U.S. Geological Survey from Reston, VA, USA', license: 'Domain publik' },
      scene: { type: 'kawah', palette: ['#c9a6a0', '#efe2da', '#ffe8c4', '#6f6a66', '#4a4642', '#2f2c2a', '#d9663a'], sun: [80, 56] }
    },
    {
      id: 'samoa',
      name: 'Samoa',
      place: 'Samoa',
      country: 'Samoa',
      region: 'kepulauan-pasifik',
      coords: [-13.8333, -171.7667],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Kolam laut di dalam tanah dan menginap di fale tepi pantai.',
      summary: 'Samoa adalah negara kepulauan di Polinesia dengan budaya tradisional fa’a Samoa yang masih kuat. Di Pulau Upolu ada To Sua Ocean Trench, kolam laut jernih di dasar lubang besar, serta pantai Lalomanu tempat pengunjung menginap di fale, pondok terbuka tanpa dinding.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau yang sejuk. November–April musim hujan dan siklon.',
      days: [5, 6],
      gateway: 'Bandara Internasional Faleolo, Apia (APW)',
      access: 'Transit lewat Auckland, Brisbane, atau Nadi. Sewa mobil atau gunakan bus warna-warni untuk berkeliling Upolu.',
      visa: 'Samoa umumnya memberikan izin masuk saat tiba untuk turis dengan tiket pulang dan bukti penginapan. ' + ask('Samoa'),
      currency: 'Tala Samoa (WST)',
      flight: 'Transit, total sekitar 14–18 jam',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'To Sua Ocean Trench', text: 'Kolam laut di dasar lubang sedalam 30 m, dicapai lewat tangga kayu.' },
        { title: 'Pantai Lalomanu', text: 'Pasir putih dan laguna biru, dengan fale untuk menginap.' },
        { title: 'Piula Cave Pool', text: 'Kolam air tawar jernih di gua di bawah gereja.' },
        { title: 'Savai’i', text: 'Pulau besar dengan semburan air laut Alofaaga dan ladang lava.' }
      ],
      itinerary: [
        'Tiba di Apia, pasar dan Museum Robert Louis Stevenson.',
        'Piula Cave Pool, To Sua Ocean Trench.',
        'Menginap di fale Pantai Lalomanu.',
        'Feri ke Savai’i, semburan Alofaaga.',
        'Ladang lava dan kembali ke Upolu.',
        'Pulang.'
      ],
      tips: [
        'Hari Minggu adalah hari ibadah; banyak toko tutup dan aktivitas dibatasi.',
        'Banyak pantai dan kolam dimiliki desa dan memungut biaya masuk kecil.',
        'Berpakaian sopan di luar area pantai, terutama saat melewati desa.'
      ],
      photo: { path: 'd/d4/To_Sua_Ocean_Trench%2C_Upolu%2C_Samoa_-_August_2016.jpg', w: 4608, by: 'Rickard Törnblad', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e6f6f4', '#fff6da', '#3f7a52', '#2f6a46', '#1f4f34', '#2bb6c0'], sun: [80, 52] }
    },
    {
      id: 'perth',
      name: 'Perth & Rottnest',
      place: 'Australia Barat',
      country: 'Australia',
      region: 'australia',
      coords: [-31.9505, 115.8605],
      categories: ['kota', 'pantai', 'satwa'],
      tagline: 'Kota tepi sungai yang cerah, pantai Samudra Hindia, dan quokka.',
      summary: 'Perth adalah kota besar Australia yang paling dekat dengan Indonesia, cerah hampir sepanjang tahun dan berdiri di tepi Sungai Swan. Pantai-pantainya menghadap Samudra Hindia, Fremantle punya pelabuhan tua dan pasar, dan setengah jam dengan feri, Pulau Rottnest dihuni quokka, marsupial kecil yang tampak selalu tersenyum.',
      bestTime: 'September–November, Maret–Mei',
      bestTimeNote: 'Hangat tanpa terik musim panas. Desember–Februari panas dan kering; Juni–Agustus sejuk dan lebih sering hujan.',
      days: [4, 5],
      gateway: 'Bandara Perth (PER)',
      access: 'Kereta dari bandara ke pusat kota sekitar 20 menit. Feri ke Rottnest dari Fremantle sekitar 30 menit. Pinnacles di Taman Nasional Nambung sekitar 2,5 jam ke utara dengan mobil.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Penerbangan langsung sekitar 4,5–5 jam',
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7000000 },
      highlights: [
        { title: 'Pulau Rottnest', text: 'Bersepeda keliling pulau, snorkeling di teluk jernih, dan bertemu quokka.' },
        { title: 'Kings Park', text: 'Taman luas di bukit dengan jembatan kanopi dan pemandangan kota serta sungai.' },
        { title: 'Fremantle', text: 'Kota pelabuhan dengan pasar akhir pekan, penjara tua, dan kedai di tepi laut.' },
        { title: 'Pinnacles', text: 'Ribuan pilar batu kapur di tengah gurun pasir kuning.' }
      ],
      itinerary: [
        'Tiba, sore di Kings Park.',
        'Feri ke Rottnest, bersepeda keliling pulau.',
        'Fremantle dan pantai Cottesloe saat senja.',
        'Perjalanan sehari ke Pinnacles dan bukit pasir Lancelin.',
        'Swan Valley atau Elizabeth Quay, lalu pulang.'
      ],
      tips: [
        'Jangan menyentuh atau memberi makan quokka; satwa ini dilindungi dan ada dendanya.',
        'Matahari Australia sangat terik; pakai tabir surya dan topi, bahkan saat berawan.',
        'Pesan feri dan sewa sepeda Rottnest sekaligus agar lebih hemat.'
      ],
      photo: { path: '4/4e/Swanbourne_Beach%2C_Perth%2C_Australia_%28Unsplash%29.jpg', w: 5184, by: 'Josh Jones', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#b8c0c8', '#6a7686', '#3e4858', '#2f8fb8'], sun: [300, 56], water: true }
    },
    {
      id: 'gold-coast',
      name: 'Gold Coast & Brisbane',
      place: 'Queensland, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-28.0167, 153.4000],
      categories: ['pantai', 'kota', 'satwa'],
      tagline: 'Pantai selancar, taman hiburan, dan koala di negara bagian yang cerah.',
      summary: 'Gold Coast adalah barisan pantai selancar sepanjang puluhan kilometer dengan gedung tinggi Surfers Paradise di belakangnya, ditambah taman-taman hiburan besar. Satu jam ke utara, Brisbane adalah kota sungai yang santai dengan South Bank dan suaka koala, sementara di pedalaman ada hutan hujan Lamington dan Springbrook.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Hangat, cerah, dan tidak terlalu lembap. Desember–Februari panas, lembap, dan sering hujan badai sore.',
      days: [4, 6],
      gateway: 'Bandara Gold Coast (OOL) atau Brisbane (BNE)',
      access: 'Kereta dari Bandara Brisbane ke Gold Coast sekitar 1,5 jam; trem G:link melayani sepanjang pantai Gold Coast. Hutan hujan di pedalaman paling mudah dengan mobil atau tur.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit (mis. lewat Bali atau Sydney), total sekitar 8–11 jam',
      cost: { hemat: 1700000, sedang: 3300000, nyaman: 7500000 },
      highlights: [
        { title: 'Surfers Paradise dan Burleigh Heads', text: 'Pantai selancar dengan jalur jalan kaki di tanjung berhutan.' },
        { title: 'Taman hiburan', text: 'Movie World, Sea World, dan Dreamworld berdekatan di utara Gold Coast.' },
        { title: 'Lone Pine Koala Sanctuary', text: 'Suaka koala tertua di dunia di pinggir Brisbane, dengan kanguru yang bisa diberi makan.' },
        { title: 'Springbrook', text: 'Hutan hujan purba dengan air terjun dan gua cacing bercahaya.' }
      ],
      itinerary: [
        'Tiba di Brisbane, South Bank dan tepi sungai.',
        'Lone Pine Koala Sanctuary, lanjut ke Gold Coast.',
        'Pantai Surfers Paradise dan dek observasi SkyPoint.',
        'Taman hiburan seharian.',
        'Springbrook dan Natural Bridge, malam melihat cacing bercahaya.',
        'Burleigh Heads pagi, lalu pulang.'
      ],
      tips: [
        'Berenanglah di antara bendera merah-kuning yang dijaga penjaga pantai.',
        'Tiket terusan beberapa taman hiburan jauh lebih hemat daripada tiket satuan.',
        'Pantai Australia punya arus balik kuat; jangan berenang sendirian di pantai tak dijaga.'
      ],
      photo: { path: 'a/aa/Gold_Coast_skyline_%28Unsplash%29.jpg', w: 5000, by: 'Jordan Gellie', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#d6d2c8', '#9a9a94', '#6a6a66', '#2fb0c4'], sun: [80, 56], water: true }
    },
    {
      id: 'kangaroo-island',
      name: 'Adelaide & Kangaroo Island',
      place: 'Australia Selatan',
      country: 'Australia',
      region: 'australia',
      coords: [-34.9285, 138.6007],
      categories: ['satwa', 'pantai'],
      tagline: 'Pulau satwa liar, batu ajaib di tebing, dan kebun anggur di dekat kota.',
      summary: 'Kangaroo Island adalah pulau besar di lepas pantai Australia Selatan yang sepertiganya taman nasional. Kanguru, koala, singa laut, dan echidna hidup bebas di sini, dan di tebing selatannya berdiri Remarkable Rocks, batu granit yang dipahat angin. Adelaide, kota taman yang tenang, menjadi titik berangkatnya.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Hangat dan kering. Musim dingin sejuk dan berangin, tetapi satwa tetap mudah dilihat.',
      days: [4, 5],
      gateway: 'Bandara Adelaide (ADL)',
      access: 'Dari Adelaide ke Cape Jervis sekitar 2 jam dengan mobil, lalu feri 45 menit ke Penneshaw. Pulau ini luas; perlu mobil atau ikut tur. Ada juga penerbangan singkat ke Kingscote.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit, total sekitar 9–12 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 8000000 },
      highlights: [
        { title: 'Seal Bay', text: 'Berjalan di pantai di antara koloni singa laut Australia dengan pemandu.' },
        { title: 'Remarkable Rocks', text: 'Batu granit raksasa berbentuk aneh di atas tebing laut.' },
        { title: 'Admirals Arch', text: 'Lengkungan batu di tepi laut tempat anjing laut berbulu berjemur.' },
        { title: 'Kawasan anggur Barossa', text: 'Lembah kebun anggur dan restoran sekitar satu jam dari Adelaide.' }
      ],
      itinerary: [
        'Tiba di Adelaide, Central Market dan Glenelg.',
        'Ke Kangaroo Island lewat feri, sore di Penneshaw.',
        'Seal Bay dan Little Sahara.',
        'Flinders Chase: Remarkable Rocks dan Admirals Arch.',
        'Kembali ke Adelaide dan pulang.'
      ],
      tips: [
        'Hindari mengemudi saat senja dan malam; banyak kanguru menyeberang jalan.',
        'Pesan feri dan penginapan pulau lebih dulu, terutama di libur sekolah Australia.',
        'Isi bensin di kota; pom bensin di pulau sedikit dan berjauhan.'
      ],
      photo: { path: '5/50/Cute_Kangaroo_1_%28Unsplash%29.jpg', w: 3840, by: 'Mark Galer', license: 'CC0' },
      scene: { type: 'granit', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#d98a4a', '#b8683a', '#e9dcc0', '#2f8fb0'], sun: [300, 56] }
    },
    {
      id: 'kakadu',
      name: 'Darwin & Kakadu',
      place: 'Northern Territory, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-12.4634, 130.8456],
      categories: ['satwa', 'budaya', 'gunung'],
      tagline: 'Lukisan batu Aborigin, buaya muara, dan air terjun di tebing batu.',
      summary: 'Kakadu adalah taman nasional terbesar di Australia dan Situs Warisan Dunia untuk alam sekaligus budaya. Tebing batu pasirnya menyimpan lukisan Aborigin berusia ribuan tahun, rawa-rawanya dihuni buaya muara dan burung, dan di musim kering air terjun Jim Jim dan Twin Falls bisa dicapai. Darwin, kota tropis terdekat dengan Indonesia, menjadi gerbangnya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kering, jalan dan air terjun dibuka. November–April musim hujan; banyak jalan ditutup, tetapi air terjun paling deras dilihat dari udara.',
      days: [4, 5],
      gateway: 'Bandara Darwin (DRW)',
      access: 'Darwin–Kakadu sekitar 3 jam dengan mobil. Jalan ke beberapa air terjun hanya bisa dilalui mobil 4x4 atau tur. Taman Nasional Litchfield sekitar 1,5 jam dari Darwin.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit lewat Bali atau Singapura, total sekitar 5–8 jam',
      cost: { hemat: 1800000, sedang: 3600000, nyaman: 8500000 },
      highlights: [
        { title: 'Ubirr dan Nourlangie', text: 'Galeri lukisan batu Aborigin dan pemandangan dataran banjir saat senja.' },
        { title: 'Kapal Yellow Water', text: 'Menyusuri rawa bersama buaya muara dan ratusan burung.' },
        { title: 'Jim Jim dan Twin Falls', text: 'Air terjun di dinding tebing batu pasir yang dicapai dengan 4x4.' },
        { title: 'Litchfield', text: 'Kolam renang alami di kaki air terjun dan gundukan sarang rayap raksasa.' }
      ],
      itinerary: [
        'Tiba di Darwin, senja di Mindil Beach Market.',
        'Litchfield: Wangi Falls dan Florence Falls.',
        'Ke Kakadu, senja di Ubirr.',
        'Kapal Yellow Water pagi, Nourlangie siang.',
        'Kembali ke Darwin dan pulang.'
      ],
      tips: [
        'Jangan berenang di sungai atau rawa kecuali di tempat yang ditandai aman; buaya muara ada di mana-mana.',
        'Taman Kakadu memungut tiket masuk; beli daring sebelum datang.',
        'Hormati situs budaya Aborigin dan aturan larangan memotret di tempat tertentu.'
      ],
      photo: { path: 'f/ff/Nourlangie_Rock_Art_1.jpg', w: 1600, by: 'Saint', license: 'CC0' },
      scene: { type: 'airterjun', palette: ['#9cc8e6', '#eaf0e6', '#fff4d6', '#b9764a', '#9a5a32', '#6a3e22', '#5f8a7a'], sun: [80, 56], kota: false }
    },
    {
      id: 'whitsundays',
      name: 'Whitsundays',
      place: 'Queensland, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-20.2733, 148.7186],
      categories: ['pantai', 'laut'],
      tagline: 'Pasir silika putih bersih dan laguna yang berpusar di Whitehaven.',
      summary: 'Kepulauan Whitsunday adalah 74 pulau di tengah Great Barrier Reef. Whitehaven Beach terkenal dengan pasir silika yang sangat putih dan halus, dan dari titik pandang Hill Inlet, pasir dan air pasang membentuk pusaran warna toska. Hari-hari di sini diisi berlayar, snorkeling, dan penerbangan wisata di atas Heart Reef.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Kering dan hangat dengan laut tenang. November–Mei musim ubur-ubur, sehingga perlu baju renang pelindung; Januari–Maret ada risiko siklon.',
      days: [3, 5],
      gateway: 'Bandara Whitsunday Coast, Proserpine (PPP) atau Hamilton Island (HTI)',
      access: 'Dari Proserpine ke Airlie Beach sekitar 40 menit. Kapal ke pulau dan Whitehaven berangkat dari Airlie Beach; Hamilton Island punya bandara dan resor sendiri.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit, total sekitar 11–14 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 10000000 },
      highlights: [
        { title: 'Whitehaven Beach', text: 'Pantai pasir silika putih sepanjang tujuh kilometer.' },
        { title: 'Hill Inlet', text: 'Titik pandang di atas pusaran pasir dan air toska saat air surut.' },
        { title: 'Heart Reef', text: 'Terumbu berbentuk hati yang hanya bisa dilihat dari pesawat atau helikopter.' },
        { title: 'Berlayar semalam', text: 'Tidur di kapal layar dan snorkeling di teluk-teluk sepi.' }
      ],
      itinerary: [
        'Tiba di Airlie Beach, sore di laguna kota.',
        'Kapal ke Whitehaven dan Hill Inlet.',
        'Snorkeling di terumbu luar atau penerbangan wisata ke Heart Reef.',
        'Bersantai di Airlie atau berlayar semalam.',
        'Pulang.'
      ],
      tips: [
        'Pakai stinger suit saat snorkeling di musim ubur-ubur; operator tur biasanya menyediakannya.',
        'Datang ke Hill Inlet saat air surut untuk pola pusaran terbaik; tanyakan jadwalnya ke operator.',
        'Pakai tabir surya ramah terumbu karang.'
      ],
      photo: { path: '5/52/Plage_Whitesunday_island.jpg', w: 5882, by: 'Grizzy Kret', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8fd3ee', '#e2f6f6', '#fff6da', '#4f8a5a', '#45c3c9', '#fbf8f0', '#1fb0c8'], sun: [300, 52] }
    },
    {
      id: 'auckland',
      name: 'Auckland & Waiheke',
      place: 'Pulau Utara, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-36.8485, 174.7633],
      categories: ['kota', 'pantai'],
      tagline: 'Kota layar di antara dua pelabuhan dan bukit-bukit gunung api.',
      summary: 'Auckland adalah kota terbesar Selandia Baru, dibangun di atas puluhan bukit bekas gunung api di antara dua pelabuhan. Sky Tower menjulang di atas dermaga penuh kapal layar, Mount Eden memberi pemandangan seluruh kota, dan 40 menit dengan feri, Pulau Waiheke menawarkan pantai, kebun anggur, dan jalur kaki di pesisir.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim panas yang hangat. Musim dingin sejuk dan lembap, tetapi jarang sangat dingin.',
      days: [3, 4],
      gateway: 'Bandara Auckland (AKL)',
      access: 'Bus SkyDrive dari bandara ke pusat kota sekitar 45 menit. Feri ke Waiheke dan Devonport berangkat dari dermaga pusat kota.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 12–15 jam',
      cost: { hemat: 1700000, sedang: 3300000, nyaman: 7500000 },
      highlights: [
        { title: 'Sky Tower', text: 'Menara setinggi 328 meter dengan dek pandang di atas pelabuhan.' },
        { title: 'Mount Eden', text: 'Kawah gunung api di tengah kota dengan pemandangan 360 derajat.' },
        { title: 'Pulau Waiheke', text: 'Pantai, kebun anggur, dan jalur pesisir 40 menit dengan feri.' },
        { title: 'Pantai Piha', text: 'Pantai pasir hitam dan ombak besar di pesisir barat.' }
      ],
      itinerary: [
        'Tiba, Viaduct Harbour dan Sky Tower.',
        'Mount Eden dan Museum Auckland dengan koleksi Māori.',
        'Feri ke Waiheke seharian.',
        'Pantai Piha atau Devonport, lalu lanjut ke Rotorua atau pulang.'
      ],
      tips: [
        'Cuaca Auckland bisa berganti beberapa kali sehari; bawa jaket ringan.',
        'Kartu AT HOP lebih hemat untuk bus, kereta, dan feri.',
        'Selandia Baru ketat soal karantina; laporkan makanan di kartu kedatangan.'
      ],
      photo: { path: '3/37/New_Zealand%2C_Auckland_%28Unsplash%29.jpg', w: 3264, by: 'Henry McIntosh', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#a8b4be', '#5f6f7a', '#3a4650', '#3f8fb0'], sun: [80, 56], water: true }
    },
    {
      id: 'wellington',
      name: 'Wellington',
      place: 'Pulau Utara, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-41.2865, 174.7762],
      categories: ['kota', 'budaya'],
      tagline: 'Ibu kota kecil yang berangin, kereta gantung merah, dan museum nasional.',
      summary: 'Wellington adalah ibu kota Selandia Baru yang padat dan mudah dijelajahi dengan berjalan kaki, terselip di antara bukit dan pelabuhan. Kereta gantung merah naik ke kebun raya, Te Papa memamerkan sejarah dan budaya Māori, dan studio efek film di Miramar membuat kota ini terkenal di kalangan penggemar film.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Musim panas yang paling cerah. Kota ini terkenal berangin sepanjang tahun.',
      days: [2, 3],
      gateway: 'Bandara Wellington (WLG)',
      access: 'Bus Airport Express ke pusat kota sekitar 25 menit. Kereta Northern Explorer dari Auckland sekitar 11 jam; feri Interislander ke Picton di Pulau Selatan sekitar 3,5 jam.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 14–17 jam',
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7000000 },
      highlights: [
        { title: 'Te Papa Tongarewa', text: 'Museum nasional dengan koleksi Māori, alam, dan sejarah; masuknya gratis.' },
        { title: 'Kereta gantung Wellington', text: 'Kereta merah ke kebun raya dan observatorium dengan pemandangan kota.' },
        { title: 'Mount Victoria', text: 'Bukit di tepi kota dengan pemandangan pelabuhan.' },
        { title: 'Weta Workshop', text: 'Tur studio efek dan properti film di Miramar.' }
      ],
      itinerary: [
        'Tiba, tepi pelabuhan dan Te Papa.',
        'Kereta gantung, kebun raya, dan Cuba Street.',
        'Weta Workshop dan Mount Victoria, lalu lanjut atau pulang.'
      ],
      tips: [
        'Bawa jaket tahan angin; Wellington adalah salah satu kota paling berangin di dunia.',
        'Kota ini kecil; sebagian besar tempat bisa dicapai dengan berjalan kaki.',
        'Feri Interislander menyusuri Marlborough Sounds dan cocok untuk lanjut ke Pulau Selatan.'
      ],
      photo: { path: '1/1c/Wellington%2C_New_Zealand_%28Unsplash%29.jpg', w: 3021, by: 'Pat Ho', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8dcc8', '#c9604a', '#8a4a32', '#3f8fb0'], sun: [300, 56], bridge: false }
    },
    {
      id: 'tongariro',
      name: 'Tongariro',
      place: 'Pulau Utara, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-39.1300, 175.6500],
      categories: ['gunung', 'danau'],
      tagline: 'Pendakian satu hari melintasi kawah dan danau zamrud.',
      summary: 'Taman Nasional Tongariro adalah taman nasional tertua di Selandia Baru, dengan tiga gunung api aktif yang dianggap suci oleh suku Māori. Tongariro Alpine Crossing, pendakian sekitar 19 km dalam satu hari, melewati kawah merah, padang lava, dan Danau Emerald yang berwarna hijau toska. Danau Taupō yang luas ada di dekatnya.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Jalur bebas salju. Di luar musim panas, pendakian butuh perlengkapan dan pemandu musim dingin.',
      days: [2, 3],
      gateway: 'Bandara Taupō (TUO) atau Auckland (AKL)',
      access: 'Auckland–Tongariro sekitar 4,5 jam dengan mobil. Jalur Alpine Crossing satu arah, jadi pesan shuttle dari Taupō, Turangi, atau National Park Village.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–16 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Tongariro Alpine Crossing', text: 'Pendakian 7–8 jam melintasi Kawah Merah dan Danau Emerald.' },
        { title: 'Gunung Ngauruhoe', text: 'Kerucut gunung api sempurna yang menjulang di samping jalur.' },
        { title: 'Danau Taupō', text: 'Danau terbesar Selandia Baru, dengan ukiran Māori di tebing Mine Bay.' },
        { title: 'Air Terjun Huka', text: 'Air sungai biru toska yang menyembur dari celah sempit dekat Taupō.' }
      ],
      itinerary: [
        'Tiba di Taupō, Air Terjun Huka dan tepi danau.',
        'Tongariro Alpine Crossing seharian.',
        'Kapal ke ukiran Mine Bay, lalu lanjut ke Rotorua atau Wellington.'
      ],
      tips: [
        'Cek cuaca pagi hari; pendakian sering dibatalkan saat angin kencang atau berkabut.',
        'Bawa air yang cukup, jaket hangat, dan tahan air; cuaca di gunung cepat berubah.',
        'Hormati gunung yang dianggap suci: jangan mendaki ke puncak Ngauruhoe.'
      ],
      photo: { path: '0/05/Opening_in_the_Spring_%28Unsplash%29.jpg', w: 5472, by: 'Daniel Chen', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#8a7f78', '#6a5f5a', '#4a4240', '#2fb8a8'], sun: [80, 56] }
    },
    {
      id: 'abel-tasman',
      name: 'Abel Tasman',
      place: 'Pulau Selatan, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-41.0130, 173.0170],
      categories: ['pantai', 'satwa'],
      tagline: 'Pantai pasir keemasan, kayak di teluk jernih, dan jalur hutan pesisir.',
      summary: 'Taman Nasional Abel Tasman adalah taman nasional terkecil di Selandia Baru, tetapi juga salah satu yang paling cerah. Jalur pesisirnya melewati teluk-teluk berpasir keemasan dan air toska, dan bisa digabung dengan naik kayak dan water taxi. Anjing laut berbulu sering berjemur di batu-batu di sekitar Tonga Island.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Musim panas yang hangat untuk berenang dan kayak. Musim semi dan gugur lebih sepi dan tetap nyaman untuk mendaki.',
      days: [3, 4],
      gateway: 'Bandara Nelson (NSN)',
      access: 'Nelson–Kaiteriteri atau Marahau sekitar 1 jam dengan mobil. Water taxi mengantar ke berbagai teluk, jadi kamu bisa berjalan satu arah lalu dijemput.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit dua kali, total sekitar 15–18 jam',
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7000000 },
      highlights: [
        { title: 'Jalur Pesisir Abel Tasman', text: 'Salah satu Great Walks Selandia Baru, bisa dijalani sebagian dalam sehari.' },
        { title: 'Kayak laut', text: 'Mendayung di teluk jernih dan melihat anjing laut berbulu.' },
        { title: 'Split Apple Rock', text: 'Batu granit bulat yang terbelah rapi di tengah laut.' },
        { title: 'Nelson', text: 'Kota cerah dengan pasar seni akhir pekan dan kebun anggur di sekitarnya.' }
      ],
      itinerary: [
        'Tiba di Nelson, ke Kaiteriteri.',
        'Water taxi ke Bark Bay, berjalan kembali lewat Anchorage.',
        'Kayak setengah hari di sekitar Tonga Island.',
        'Kembali ke Nelson dan pulang atau lanjut.'
      ],
      tips: [
        'Pesan pondok dan perkemahan di jalur lewat situs resmi DOC jauh hari untuk musim panas.',
        'Beberapa penyeberangan di jalur hanya bisa dilalui saat air surut; cek tabel pasang.',
        'Bawa obat nyamuk untuk sandfly di pantai.'
      ],
      photo: { path: 'b/be/Abel_Tasman%2C_najmanji_nacionalni_park_Aotearoe.jpg', w: 5152, by: 'August Dominus', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#e8cf98', '#4f7a4a', '#2f5a2e', '#2fb0b8'], sun: [300, 56], palms: false }
    },
    {
      id: 'bay-of-islands',
      name: 'Bay of Islands',
      place: 'Northland, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-35.2820, 174.0910],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Teluk dengan 144 pulau, lumba-lumba, dan tempat lahirnya Selandia Baru modern.',
      summary: 'Bay of Islands adalah teluk subtropis berisi 144 pulau di ujung utara Selandia Baru. Kapal membawa pengunjung ke Hole in the Rock dan melihat lumba-lumba, sementara kota kecil Paihia dan Russell punya suasana pesisir yang santai. Di Waitangi, Perjanjian Waitangi antara suku Māori dan Inggris ditandatangani pada 1840.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Hangat dan cerah untuk berlayar. Musim dingin sejuk dan lebih sepi.',
      days: [3, 4],
      gateway: 'Bandara Kerikeri (KKE) atau Auckland (AKL)',
      access: 'Auckland–Paihia sekitar 3,5 jam dengan mobil atau bus. Feri kecil menghubungkan Paihia dan Russell dalam 15 menit.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–16 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Hole in the Rock', text: 'Kapal menembus lubang di pulau karang di mulut teluk.' },
        { title: 'Waitangi Treaty Grounds', text: 'Situs Perjanjian Waitangi dengan rumah pertemuan Māori dan waka perang raksasa.' },
        { title: 'Russell', text: 'Kota tepi laut bersejarah dengan gereja dan bangunan kayu tua.' },
        { title: 'Lumba-lumba', text: 'Lumba-lumba hidung botol sering terlihat di teluk sepanjang tahun.' }
      ],
      itinerary: [
        'Tiba di Paihia, sore di pantai.',
        'Kapal ke Hole in the Rock dan melihat lumba-lumba.',
        'Waitangi Treaty Grounds, sore feri ke Russell.',
        'Kembali ke Auckland dan pulang.'
      ],
      tips: [
        'Tiket Waitangi termasuk tur berpemandu dan pertunjukan budaya; luangkan setengah hari.',
        'Berenang bersama lumba-lumba diatur ketat untuk melindunginya; ikuti aturan operator.',
        'Kunjungan ke Cape Reinga di ujung utara bisa ditambah lewat tur sehari.'
      ],
      photo: { path: 'b/b1/Paihia_from_the_water.jpg', w: 4896, by: 'Pseudopanax at English Wikipedia', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#4f7a5a', '#3fa8b4', '#e9e0c8', '#1f8fb0'], sun: [80, 52], peak: true, palms: false }
    },
    {
      id: 'moorea',
      name: 'Tahiti & Moorea',
      place: 'Polinesia Prancis',
      country: 'Polinesia Prancis',
      region: 'kepulauan-pasifik',
      coords: [-17.5390, -149.8290],
      categories: ['pantai', 'laut', 'gunung'],
      tagline: 'Puncak gunung bergerigi di atas laguna toska.',
      summary: 'Tahiti adalah pulau utama Polinesia Prancis, dengan pasar Papeete dan pantai pasir hitam. Setengah jam dengan feri, Moorea punya puncak-puncak vulkanik bergerigi yang menjulang di atas laguna toska, teluk Cook dan Ōpūnohu yang dalam, serta kebun nanas di lembahnya. Moorea sering menjadi pilihan yang lebih terjangkau daripada Bora Bora.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kering dan sejuk. Juli–Oktober musim paus bungkuk. November–April lembap dan hujan.',
      days: [5, 7],
      gateway: 'Bandara Faa’a, Papeete (PPT)',
      access: 'Feri Papeete–Moorea sekitar 30–45 menit. Di Moorea, sewa mobil atau skuter untuk keliling pulau sekitar 60 km.',
      visa: 'Polinesia Prancis memiliki aturan masuk sendiri yang berbeda dari Schengen. ' + ask('Prancis'),
      currency: 'Franc CFP (XPF)',
      flight: 'Transit dua kali atau lebih, total sekitar 22–28 jam',
      cost: { hemat: 3000000, sedang: 6000000, nyaman: 18000000 },
      highlights: [
        { title: 'Belvedere Lookout', text: 'Titik pandang di atas Teluk Cook dan Ōpūnohu di antara puncak gunung.' },
        { title: 'Snorkeling di laguna', text: 'Berenang bersama pari dan hiu karang di laguna dangkal.' },
        { title: 'Musim paus', text: 'Melihat paus bungkuk dan anaknya di luar terumbu pada Juli–Oktober.' },
        { title: 'Pasar Papeete', text: 'Pasar tertutup dengan buah tropis, mutiara hitam, dan kerajinan.' }
      ],
      itinerary: [
        'Tiba di Papeete, pasar dan tepi pelabuhan.',
        'Feri ke Moorea, sore di pantai.',
        'Keliling pulau dan Belvedere Lookout.',
        'Snorkeling laguna bersama pari.',
        'Mendaki ke Magic Mountain atau bersantai.',
        'Kembali ke Tahiti, pantai Teahupo’o atau air terjun.',
        'Pulang.'
      ],
      tips: [
        'Harga di Polinesia Prancis mahal; belanja di supermarket dan roulotte (warung truk) untuk berhemat.',
        'Menginap di pension keluarga jauh lebih terjangkau daripada resor bungalo di atas air.',
        'Pakai sepatu air di laguna karena karang dan bulu babi.'
      ],
      photo: { path: '3/37/RB_20180123_Moorea-5.jpg', w: 5077, by: 'Monster4711', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8ed0ee', '#e4f5f6', '#fff6dc', '#2f5a3a', '#45c3c9', '#f6eed8', '#1aa3c4'], sun: [300, 50], peak: true }
    },
    {
      id: 'kaledonia-baru',
      name: 'Kaledonia Baru',
      place: 'Nouméa dan Pulau Pines',
      country: 'Kaledonia Baru',
      region: 'kepulauan-pasifik',
      coords: [-22.2758, 166.4580],
      categories: ['laut', 'pantai', 'budaya'],
      tagline: 'Laguna terbesar di dunia, rasa Prancis, dan budaya Kanak.',
      summary: 'Kaledonia Baru dikelilingi salah satu laguna terbesar di dunia, Situs Warisan Dunia dengan terumbu karang yang sangat beragam. Nouméa memadukan kafe ala Prancis dengan pantai kota, Pusat Budaya Tjibaou memperkenalkan budaya Kanak, dan Pulau Pines punya kolam alami dan pohon pinus kolom di tepi pantai pasir putih.',
      bestTime: 'September–Desember',
      bestTimeNote: 'Kering dan hangat. Januari–Maret musim siklon; Juni–Agustus sejuk dan musim paus di selatan.',
      days: [5, 6],
      gateway: 'Bandara La Tontouta, Nouméa (NOU)',
      access: 'Bandara sekitar 45 menit dari Nouméa. Ke Pulau Pines dengan pesawat domestik sekitar 25 menit atau kapal sekitar 2,5 jam.',
      visa: 'Kaledonia Baru memiliki aturan masuk sendiri yang berbeda dari Schengen. ' + ask('Prancis'),
      currency: 'Franc CFP (XPF)',
      flight: 'Transit (mis. lewat Sydney atau Brisbane), total sekitar 12–16 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 10000000 },
      highlights: [
        { title: 'Pusat Budaya Tjibaou', text: 'Bangunan rancangan Renzo Piano yang terinspirasi rumah adat Kanak.' },
        { title: 'Kolam alami Oro', text: 'Kolam air laut jernih terlindung di Pulau Pines untuk snorkeling.' },
        { title: 'Amédée', text: 'Pulau mercusuar di tengah laguna, satu jam dengan kapal dari Nouméa.' },
        { title: 'Anse Vata', text: 'Pantai kota Nouméa dengan kafe dan olahraga angin.' }
      ],
      itinerary: [
        'Tiba di Nouméa, sore di Anse Vata.',
        'Pusat Budaya Tjibaou dan pasar Port Moselle.',
        'Kapal ke Pulau Amédée.',
        'Terbang ke Pulau Pines, Teluk Kuto.',
        'Kolam alami Oro.',
        'Kembali ke Nouméa dan pulang.'
      ],
      tips: [
        'Bahasa Prancis dipakai sehari-hari; beberapa kata dasar sangat membantu.',
        'Harga cukup mahal; supermarket dan snack lokal lebih hemat daripada restoran.',
        'Banyak toko tutup siang hari dan pada hari Minggu.'
      ],
      photo: { path: '2/2e/New_Caledonia_%28Isle_of_pines%29_%28Unsplash%29.jpg', w: 2048, by: 'Sébastien Jermer', license: 'CC0' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#5f8a6a', '#2f8a9a', '#0f5a7a', '#1fb0c8'], sun: [80, 40], turtle: true }
    },
    {
      id: 'tonga',
      name: 'Tonga',
      place: 'Tongatapu dan Vava’u',
      country: 'Tonga',
      region: 'kepulauan-pasifik',
      coords: [-21.1394, -175.2049],
      categories: ['laut', 'pantai', 'budaya'],
      tagline: 'Berenang bersama paus bungkuk di kerajaan Polinesia terakhir.',
      summary: 'Tonga adalah satu-satunya kerajaan di Pasifik yang tidak pernah dijajah, dengan budaya Polinesia yang masih kuat dan gereja-gereja yang penuh nyanyian di hari Minggu. Dari Juli sampai Oktober, paus bungkuk datang ke perairan Vava’u untuk melahirkan, dan Tonga termasuk sedikit tempat di dunia di mana kamu boleh berenang bersama mereka.',
      bestTime: 'Juli–Oktober',
      bestTimeNote: 'Musim paus bungkuk dan cuaca kering yang sejuk. November–April panas, lembap, dan musim siklon.',
      days: [5, 7],
      gateway: 'Bandara Fua’amotu, Tongatapu (TBU)',
      access: 'Terbang lewat Auckland, Sydney, atau Fiji. Tongatapu–Vava’u sekitar 1 jam dengan pesawat domestik. Di Tongatapu, sewa mobil atau ikut tur keliling pulau.',
      visa: ask('Tonga'),
      currency: 'Pa’anga Tonga (TOP)',
      flight: 'Transit dua kali atau lebih, total sekitar 16–22 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 8000000 },
      highlights: [
        { title: 'Berenang bersama paus', text: 'Bersama operator berizin di Vava’u, dalam kelompok kecil dan aturan ketat.' },
        { title: 'Lubang semburan Mapu’a ’a Vaea', text: 'Ratusan semburan air laut dari karang di pesisir Tongatapu.' },
        { title: 'Ha’amonga ’a Maui', text: 'Gerbang batu raksasa yang dibangun sekitar abad ke-13.' },
        { title: 'Gua Swallows', text: 'Gua laut di Vava’u yang bisa dimasuki dengan kayak atau snorkeling.' }
      ],
      itinerary: [
        'Tiba di Tongatapu.',
        'Keliling pulau: lubang semburan dan Ha’amonga ’a Maui.',
        'Terbang ke Vava’u.',
        'Tur berenang bersama paus.',
        'Tur paus kedua atau kayak ke Gua Swallows.',
        'Pulau-pulau kecil di sekitar Vava’u.',
        'Kembali ke Tongatapu dan pulang.'
      ],
      tips: [
        'Hari Minggu sangat dihormati: hampir semua toko dan aktivitas tutup.',
        'Pesan tur paus berbulan-bulan sebelumnya; jumlah perenang per paus dibatasi.',
        'Berpakaian sopan, menutup bahu dan lutut, saat di desa dan kota.'
      ],
      photo: { path: 'd/d4/Seascape_in_Tonga2.jpg', w: 3648, by: 'Sarah Kelemen Garber', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e6f6f4', '#fff6da', '#ece2c4', '#3f7a52', '#1f4f34', '#2bb6c0'], sun: [300, 52] }
    },
    {
      id: 'kepulauan-cook',
      name: 'Kepulauan Cook',
      place: 'Rarotonga dan Aitutaki',
      country: 'Kepulauan Cook',
      region: 'kepulauan-pasifik',
      coords: [-21.2075, -159.7750],
      categories: ['pantai', 'laut', 'gunung'],
      tagline: 'Pulau gunung yang ramah dan salah satu laguna terindah di dunia.',
      summary: 'Kepulauan Cook adalah negara kecil yang berasosiasi bebas dengan Selandia Baru. Rarotonga adalah pulau gunung hijau yang bisa dikelilingi dengan bus dalam waktu kurang dari satu jam, dengan pasar Punanga Nui dan jalur pendakian ke Te Rua Manga. Lima puluh menit terbang ke utara, laguna Aitutaki yang toska dengan pulau-pulau berpasir putih sering disebut salah satu yang terindah di dunia.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kering yang sejuk. November–April lebih panas, lembap, dan musim siklon.',
      days: [5, 7],
      gateway: 'Bandara Internasional Rarotonga (RAR)',
      access: 'Penerbangan internasional umumnya lewat Auckland. Di Rarotonga, bus keliling pulau berangkat searah dan berlawanan arah jarum jam. Aitutaki sekitar 50 menit dengan pesawat domestik.',
      visa: 'Kepulauan Cook umumnya memberikan izin kunjungan saat tiba untuk turis dengan tiket pulang. Karena penerbangan biasanya lewat Auckland, cek juga ketentuan transit Selandia Baru.',
      currency: 'Dolar Selandia Baru (NZD); ada juga koin dan uang kertas Kepulauan Cook',
      flight: 'Transit dua kali atau lebih, total sekitar 16–22 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 10000000 },
      highlights: [
        { title: 'Laguna Aitutaki', text: 'Kapal laguna ke One Foot Island dan gosong pasir di air toska.' },
        { title: 'Snorkeling Muri', text: 'Laguna dangkal dan tenang di sisi tenggara Rarotonga.' },
        { title: 'Cross-Island Track', text: 'Pendakian melintasi pulau lewat batu Te Rua Manga.' },
        { title: 'Pasar Punanga Nui', text: 'Pasar Sabtu pagi dengan makanan, musik, dan kerajinan lokal.' }
      ],
      itinerary: [
        'Tiba di Rarotonga, sore di pantai Muri.',
        'Bus keliling pulau dan snorkeling.',
        'Cross-Island Track.',
        'Terbang ke Aitutaki.',
        'Kapal laguna dan One Foot Island.',
        'Bersantai di Aitutaki.',
        'Kembali ke Rarotonga dan pulang.'
      ],
      tips: [
        'Datang ke gereja hari Minggu untuk mendengar nyanyian himne, berpakaian sopan.',
        'Sewa skuter perlu SIM yang berlaku; beberapa jenis harus mengikuti tes setempat.',
        'Bawa uang tunai NZD untuk pasar dan warung kecil.'
      ],
      photo: { path: 'c/c7/ISS021-E-17726_-_View_of_Aitutaki%2C_Cook_Islands.jpg', w: 4288, by: 'NASA, Stasiun Antariksa Internasional', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8fd3ee', '#e2f6f6', '#fff6da', '#3f7a52', '#45c3c9', '#f6eed8', '#1fb0c8'], sun: [80, 52] }
    },
    {
      id: 'adelaide-barossa',
      name: 'Adelaide & Lembah Barossa',
      place: 'South Australia, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-34.9285, 138.6007],
      categories: ['kota', 'budaya'],
      tagline: 'Kota taman yang tertata, pasar sentral, dan lembah kebun anggur satu jam ke utara.',
      summary: 'Adelaide adalah ibu kota South Australia yang dirancang dengan jalan berpola kisi dan dikelilingi taman kota. Museum, galeri, dan kebun raya berjajar di North Terrace, trem menuju pantai Glenelg, dan sekitar satu jam ke utara, Lembah Barossa yang dibuka pendatang Jerman pada abad ke-19 dikenal dengan kebun anggur, toko hasil pertanian, dan pasar petani.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Musim gugur dan semi yang hangat; Maret–April musim panen anggur di Barossa. Desember–Februari bisa sangat panas dengan gelombang panas di atas 40°C; Februari–Maret kota ramai oleh Adelaide Fringe.',
      days: [3, 4],
      gateway: 'Bandara Adelaide, Adelaide (ADL)',
      access: 'Bandara hanya sekitar 7 km dari pusat kota, sekitar 20 menit dengan bus atau taksi. Trem ke Glenelg sekitar 30 menit. Barossa sekitar 1–1,5 jam dengan mobil; angkutan umum terbatas, jadi ikut tur harian atau sewa mobil.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit, total sekitar 9–12 jam',
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7500000 },
      highlights: [
        { title: 'Adelaide Central Market', text: 'Pasar beratap dengan lebih dari 70 lapak sayur, roti, keju, dan makanan dari berbagai negara.' },
        { title: 'North Terrace dan Kebun Raya', text: 'Galeri Seni South Australia, Museum South Australia dengan koleksi budaya Aborigin, dan Kebun Raya Adelaide yang gratis.' },
        { title: 'Glenelg', text: 'Pantai kota di ujung jalur trem, dengan dermaga panjang dan Jetty Road yang penuh kafe.' },
        { title: 'Lembah Barossa', text: 'Titik pandang Mengler Hill, toko pertanian Maggie Beer’s Farm Shop, pasar petani Sabtu pagi, dan kebun anggur berumur lebih dari seabad.' }
      ],
      itinerary: [
        'Tiba, Adelaide Central Market, sore di North Terrace dan Kebun Raya.',
        'Trem ke Glenelg, sore ke desa Jerman Hahndorf di Adelaide Hills.',
        'Seharian di Lembah Barossa: Mengler Hill, toko pertanian, dan desa Tanunda.',
        'Pagi di tepi Sungai Torrens, lalu pulang.'
      ],
      tips: [
        'Naik trem di pusat kota dan sepanjang North Terrace gratis.',
        'Kalau ikut mencicipi di kilang anggur Barossa, pilih tur dengan sopir; aturan alkohol untuk pengemudi di Australia ketat.',
        'Pasar Petani Barossa hanya buka Sabtu pagi; atur hari kunjunganmu.'
      ],
      photo: { path: '9/9b/Adelaide_skyline%2C_December_2022_b.jpg', w: 2048, by: 'Ardash Muradian', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c8b08a', '#a88a5a', '#6a8a4a', '#d9b48a'], sun: [300, 64], village: false }
    },
    {
      id: 'byron-bay',
      name: 'Byron Bay',
      place: 'New South Wales, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-28.6474, 153.6020],
      categories: ['pantai', 'laut'],
      tagline: 'Mercusuar di titik paling timur Australia dan ombak yang ramah peselancar.',
      summary: 'Byron Bay adalah kota pantai di ujung utara New South Wales, tempat Cape Byron menjadi titik paling timur daratan Australia. Pantai-pantainya cocok untuk belajar selancar, lumba-lumba sering terlihat dari tebing, dan antara Juni dan November paus bungkuk melintas di lepas pantai. Di belakangnya, perbukitan hijau menyimpan desa-desa kecil dan air terjun di hutan hujan.',
      bestTime: 'September–November, Maret–Mei',
      bestTimeNote: 'Hangat dan tidak terlalu ramai. Juni–November musim paus. Desember–Januari musim liburan sekolah: penginapan sangat mahal dan cepat penuh.',
      days: [3, 4],
      gateway: 'Bandara Ballina Byron, Ballina (BNK) atau Bandara Gold Coast, Gold Coast (OOL)',
      access: 'Dari Ballina ke Byron Bay sekitar 30 menit, dari Gold Coast sekitar 50–60 menit dengan shuttle atau mobil sewaan. Pusat kota dan pantai utama bisa dijelajahi dengan berjalan kaki atau sepeda; ke perbukitan perlu mobil.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit (mis. lewat Sydney, Bali, atau Brisbane), total sekitar 9–12 jam',
      cost: { hemat: 1800000, sedang: 3600000, nyaman: 8500000 },
      highlights: [
        { title: 'Cape Byron Walking Track', text: 'Jalur melingkar sekitar 3,7 km lewat hutan pesisir dan tebing ke Mercusuar Cape Byron dan titik paling timur Australia.' },
        { title: 'The Pass dan Main Beach', text: 'Ombak panjang yang ramah untuk belajar selancar, dan pantai utama yang dijaga petugas.' },
        { title: 'Julian Rocks', text: 'Cagar laut di lepas pantai untuk snorkeling dan menyelam, sering bertemu penyu dan pari; bisa dicapai dengan tur kayak bersama lumba-lumba.' },
        { title: 'Perbukitan Byron', text: 'Desa Bangalow dengan pasar dan kafe, serta Air Terjun Minyon di Taman Nasional Nightcap.' }
      ],
      itinerary: [
        'Tiba, sore di Main Beach, senja dari bukit di The Pass.',
        'Subuh di Cape Byron Walking Track, siang kayak atau snorkeling di Julian Rocks.',
        'Perbukitan: Bangalow, Air Terjun Minyon, dan pemandangan dari Pantai Broken Head.',
        'Pelajaran selancar pagi, lalu pulang.'
      ],
      tips: [
        'Matahari terbit di Cape Byron adalah salah satu yang pertama di daratan Australia; parkir di mercusuar berbayar dan cepat penuh, jadi berjalan kaki dari kota.',
        'Berenang hanya di antara bendera merah-kuning yang dijaga penjaga pantai.',
        'Pesan penginapan jauh hari untuk akhir pekan panjang, liburan sekolah, dan musim festival.'
      ],
      photo: { path: '6/6d/Byron_Bay_Lighthouse%2C_Beach_and_Hinterland_in_the_Northern_Rivers%2C_NSW%2C_Australia.jpg', w: 5472, by: 'Kpravin2', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8d8b0', '#6f8a5a', '#3f5a42', '#2f8fc4'], sun: [80, 56], palms: false }
    },
    {
      id: 'christchurch-kaikoura',
      name: 'Christchurch & Kaikōura',
      place: 'Canterbury, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-43.5321, 172.6362],
      categories: ['kota', 'satwa', 'laut'],
      tagline: 'Kota taman yang bangkit setelah gempa dan paus sperma di depan pegunungan bersalju.',
      summary: 'Christchurch adalah kota terbesar di Pulau Selatan, dibangun ulang setelah gempa 2011 dengan taman luas, Sungai Avon, dan bangunan baru di antara gedung batu lama. Dua setengah jam ke utara, Kaikōura terletak di antara pegunungan bersalju dan palung laut dalam yang menjadi tempat makan paus sperma sepanjang tahun, serta lumba-lumba, anjing laut berbulu, dan albatros.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Musim panas yang paling hangat dan cerah. Paus sperma bisa dilihat sepanjang tahun, tetapi laut lebih tenang di musim panas; Juni–Agustus dingin dan tur laut lebih sering dibatalkan.',
      days: [3, 4],
      gateway: 'Bandara Christchurch, Christchurch (CHC)',
      access: 'Bandara sekitar 20 menit dari pusat kota dengan bus atau taksi. Ke Kaikōura sekitar 2,5 jam (180 km) dengan mobil lewat jalan pesisir, atau kereta wisata Coastal Pacific sekitar 3 jam (hanya beroperasi musiman).',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–16 jam',
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7500000 },
      highlights: [
        { title: 'Kebun Raya dan Sungai Avon', text: 'Kebun raya luas di tepi sungai, bisa dijelajahi dengan perahu punting yang didayung dengan galah.' },
        { title: 'Katedral Kardus dan trem kota', text: 'Gereja sementara dari tabung karton rancangan Shigeru Ban, dan trem warisan yang berkeliling pusat kota.' },
        { title: 'Melihat paus di Kaikōura', text: 'Kapal tur ke Palung Kaikōura untuk melihat paus sperma muncul dan menyelam; bisa juga dari pesawat kecil.' },
        { title: 'Kaikōura Peninsula Walkway', text: 'Jalur tebing dan pantai dengan koloni anjing laut berbulu di Point Kean.' }
      ],
      itinerary: [
        'Tiba, Kebun Raya, punting di Sungai Avon, sore naik trem dan ke Katedral Kardus.',
        'Seharian ke Akaroa di Semenanjung Banks, kapal untuk melihat lumba-lumba Hector.',
        'Berkendara ke Kaikōura, sore di Peninsula Walkway dan koloni anjing laut.',
        'Tur paus pagi hari, lalu kembali ke Christchurch dan pulang.'
      ],
      tips: [
        'Tur paus sering batal saat laut berombak; jadwalkan di hari pertama di Kaikōura supaya ada cadangan.',
        'Minum obat antimabuk sebelum naik kapal; laut di atas palung bisa bergelombang.',
        'Jaga jarak sedikitnya 10 meter dari anjing laut dan jangan berdiri di antara mereka dan laut.'
      ],
      photo: { path: 'f/f3/Kaik%C5%8Dura_seen_from_Kaik%C5%8Dura_Peninsula.jpg', w: 5148, by: 'Clilly4', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#8fc6e6', '#e2f0f4', '#fff6da', '#c9d2d8', '#5f7a6a', '#1f5a7a', '#2f8fb0'], sun: [80, 46] }
    },
    {
      id: 'wanaka-franz-josef',
      name: 'Wanaka & Franz Josef',
      place: 'Pulau Selatan, Selandia Baru',
      country: 'Selandia Baru',
      region: 'selandia-baru',
      coords: [-44.6943, 169.1417],
      categories: ['danau', 'gunung'],
      tagline: 'Pohon di tengah danau, jalan gunung Haast Pass, dan gletser di hutan hujan.',
      summary: 'Wanaka adalah kota danau yang lebih tenang dari Queenstown, dikelilingi pegunungan dan jalur pendakian seperti Roys Peak. Dari sana, jalan Haast Pass menembus Pegunungan Alpen Selatan ke Pesisir Barat, tempat Gletser Franz Josef turun dari gunung hingga dekat hutan hujan beriklim sedang, dan danau-danau kecil memantulkan Aoraki/Mount Cook di pagi yang tenang.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim panas dan awal gugur dengan hari panjang untuk berkendara dan mendaki. Pesisir Barat hujan sepanjang tahun, jadi siapkan hari cadangan. Juni–Agustus musim ski di Cardrona dan Treble Cone; jalan bisa bersalju.',
      days: [4, 5],
      gateway: 'Bandara Queenstown, Queenstown (ZQN)',
      access: 'Dari Queenstown ke Wanaka sekitar 1 jam lewat Crown Range. Wanaka ke Franz Josef sekitar 3,5–4 jam lewat Haast Pass. Dari Franz Josef, bisa lanjut ke Christchurch sekitar 5,5 jam lewat Arthur’s Pass. Sewa mobil; bus antarkota ada tetapi jarang.',
      visa: NZ,
      currency: 'Dolar Selandia Baru (NZD)',
      flight: 'Transit, total sekitar 13–17 jam',
      cost: { hemat: 1800000, sedang: 3600000, nyaman: 8500000 },
      highlights: [
        { title: 'Pohon Wanaka', text: 'Pohon dedalu yang tumbuh di air di tepi Danau Wanaka, paling indah saat subuh dengan pegunungan di belakangnya.' },
        { title: 'Roys Peak', text: 'Pendakian sekitar 16 km pulang-pergi ke punggung bukit di atas danau; jalur ditutup sekitar Oktober–November untuk musim beranak domba.' },
        { title: 'Haast Pass dan Blue Pools', text: 'Jalan gunung lewat hutan beech, dengan kolam sungai biru jernih dan air terjun di sepanjang jalan.' },
        { title: 'Gletser Franz Josef dan Danau Matheson', text: 'Jalan kaki ke titik pandang gletser atau heli-hike ke atas es, dan danau cermin yang memantulkan Aoraki di dekat Fox Glacier.' }
      ],
      itinerary: [
        'Tiba di Queenstown, berkendara lewat Crown Range ke Wanaka, senja di Pohon Wanaka.',
        'Mendaki Roys Peak, sore santai di tepi danau atau ke Puzzling World.',
        'Haast Pass: Blue Pools, Thunder Creek Falls, dan pantai Haast, lalu ke Franz Josef.',
        'Jalan kaki atau heli-hike ke Gletser Franz Josef, senja di Danau Matheson.',
        'Lanjut ke Christchurch lewat Arthur’s Pass atau kembali ke Queenstown, lalu pulang.'
      ],
      tips: [
        'Penerbangan helikopter ke gletser sangat bergantung cuaca; menginap dua malam di Franz Josef menambah peluang terbang.',
        'Isi bensin penuh sebelum Haast Pass; pom bensin jarang di sepanjang Pesisir Barat.',
        'Bawa obat nyamuk; sandfly sangat banyak di Pesisir Barat.'
      ],
      photo: { path: 'a/a9/W%C4%81naka%2C_Part_I_-_Wanaka9347.jpg', w: 5110, by: 'lumoplank', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#5f7a56', '#3a5236', '#2f8fb5'], sun: [80, 50], chalet: false }
    },
    {
      id: 'lord-howe',
      name: 'Pulau Lord Howe',
      place: 'New South Wales, Australia',
      country: 'Australia',
      region: 'australia',
      coords: [-31.5543, 159.0860],
      categories: ['pantai', 'laut', 'gunung'],
      tagline: 'Pulau kecil Warisan Dunia dengan terumbu karang paling selatan dan jumlah wisatawan yang dibatasi.',
      summary: 'Lord Howe adalah pulau vulkanik kecil di Laut Tasman, sekitar 600 km di timur daratan Australia. Pulau ini masuk Warisan Dunia UNESCO dan hanya menerima sekitar 400 wisatawan dalam satu waktu, sehingga pantainya selalu sepi. Di sisi barat terdapat laguna dengan terumbu karang paling selatan di dunia, sementara Gunung Gower menjulang di selatan dan Ball\'s Pyramid, sisa gunung api setinggi lebih dari 550 m, berdiri sendiri di laut lepas.',
      bestTime: 'September–Mei',
      bestTimeNote: 'Musim hangat untuk snorkeling dan mendaki. Juni–Agustus lebih dingin dan berangin, dan sebagian penginapan tutup.',
      days: [4, 6],
      gateway: 'Bandara Lord Howe Island (LDH)',
      access: 'Penerbangan dari Sydney atau Brisbane sekitar 2 jam dengan pesawat kecil dan batas bagasi rendah. Di pulau, sepeda adalah cara utama berkeliling karena mobil sewaan sangat sedikit.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit di Sydney atau Brisbane, total sekitar 10–14 jam',
      cost: { hemat: 3000000, sedang: 6000000, nyaman: 14000000 },
      highlights: [
        { title: 'Laguna Lord Howe', text: 'Laguna dangkal berwarna toska dengan karang untuk snorkeling dan kayak.' },
        { title: 'Ned\'s Beach', text: 'Pantai di sisi timur tempat ikan dan karang terlihat hanya beberapa langkah dari pasir.' },
        { title: 'Gunung Gower', text: 'Pendakian sehari yang curam ke puncak berkabut setinggi 875 m, wajib bersama pemandu berlisensi.' },
        { title: 'Ball\'s Pyramid', text: 'Tiang batu vulkanik di laut lepas yang bisa dilihat dari perahu atau dari udara.' }
      ],
      itinerary: [
        'Tiba di Lord Howe, bersepeda ke laguna dan Ned\'s Beach.',
        'Snorkeling dan kayak di laguna.',
        'Pendakian Gunung Gower bersama pemandu.',
        'Tur perahu ke Ball\'s Pyramid atau snorkeling di North Bay.',
        'Pagi bebas, lalu terbang kembali.'
      ],
      tips: [
        'Pendakian Gunung Gower wajib bersama pemandu berlisensi; pesan jauh hari.',
        'Kuota wisatawan membuat penerbangan dan penginapan cepat habis, terutama Desember–Januari; pesan beberapa bulan sebelumnya.',
        'Batas bagasi penerbangan kecil; bawa barang seperlunya.'
      ],
      photo: { path: '3/35/Lord_Howe_Island_from_North.jpg', w: 2974, by: 'Fanny Schertzer', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5/' },
      scene: { type: 'lagun', palette: ['#8ed0ee', '#e4f5f6', '#fff6dc', '#3f6a4a', '#45c3c9', '#f6eed8', '#1aa3c4'], sun: [300, 50], peak: true }
    },
    {
      id: 'kimberley',
      name: 'Kimberley dan Broome',
      place: 'Australia Barat',
      country: 'Australia',
      region: 'australia',
      coords: [-17.9567, 122.2240],
      categories: ['pantai', 'gurun', 'budaya'],
      tagline: 'Unta di Cable Beach, kubah Bungle Bungle, dan ngarai di wilayah terpencil Australia Barat.',
      summary: 'Kimberley adalah wilayah di ujung utara Australia Barat yang luasnya sekitar tiga kali Pulau Jawa, namun penduduknya sangat sedikit. Pintu masuknya, Broome, terkenal dengan Cable Beach yang panjang dan sejarah penyelaman mutiara. Dari sana Gibb River Road menembus ngarai dan air terjun, sementara di timur Taman Nasional Purnululu menyimpan kubah batu bergaris Bungle Bungle.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau, saat jalan tanah seperti Gibb River Road dan Purnululu dibuka. November–Maret musim hujan, dan banyak jalan ditutup karena banjir.',
      days: [6, 8],
      gateway: 'Bandara Broome (BME) atau Kununurra (KNX)',
      access: 'Penerbangan ke Broome dari Perth sekitar 2,5 jam. Menjelajah Kimberley butuh mobil 4WD dan perencanaan bahan bakar, atau ikut tur. Bungle Bungle bisa dicapai dengan pesawat kecil dari Kununurra.',
      visa: AUS,
      currency: 'Dolar Australia (AUD)',
      flight: 'Transit lewat Perth, total sekitar 8–11 jam',
      cost: { hemat: 2200000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Cable Beach', text: 'Pantai pasir putih sepanjang 22 km, terkenal dengan rombongan unta saat matahari terbenam.' },
        { title: 'Gibb River Road', text: 'Jalan tanah melintasi Kimberley dengan ngarai Windjana, Bell Gorge, dan kolam alami untuk berenang.' },
        { title: 'Bungle Bungle', text: 'Kubah batu pasir bergaris oranye dan hitam di Taman Nasional Purnululu, situs Warisan Dunia UNESCO.' },
        { title: 'Horizontal Falls', text: 'Arus pasang surut yang menerobos celah sempit di antara tebing, dilihat dengan pesawat amfibi atau perahu cepat.' }
      ],
      itinerary: [
        'Tiba di Broome, matahari terbenam di Cable Beach.',
        'Chinatown Broome dan sejarah penyelaman mutiara.',
        'Tur pesawat amfibi ke Horizontal Falls.',
        'Berkendara ke Derby dan ngarai Windjana.',
        'Bell Gorge di Gibb River Road.',
        'Terbang ke Kununurra.',
        'Tur pesawat kecil atau jip ke Bungle Bungle.'
      ],
      tips: [
        'Jarak antartempat sangat jauh dan sinyal sering hilang; bawa air dan bahan bakar cadangan, dan beri tahu orang lain rencana perjalananmu.',
        'Waspadai buaya air asin: jangan berenang di sungai atau muara kecuali ada tanda aman.',
        'Banyak tempat adalah tanah adat Aborigin; hormati larangan masuk dan aturan memotret.'
      ],
      photo: { path: 'c/cf/.00_0848_Kimberley%2C_Western_Australia.jpg', w: 3900, by: 'W. Bulach', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'canyon', palette: ['#9cc8e6', '#eaf0e6', '#fff4d6', '#c9764a', '#a0522f', '#6a3420', '#5f8a7a'], sun: [80, 56] }
    },
    {
      id: 'kepulauan-solomon',
      name: 'Kepulauan Solomon',
      place: 'Kepulauan Solomon',
      country: 'Kepulauan Solomon',
      region: 'kepulauan-pasifik',
      coords: [-9.4311, 159.9553],
      categories: ['laut', 'pantai', 'budaya'],
      tagline: 'Bangkai kapal Perang Dunia II, Laguna Marovo, dan desa-desa di tepi karang.',
      summary: 'Kepulauan Solomon adalah negara kepulauan di Pasifik Selatan, di timur Papua Nugini, dengan hampir seribu pulau. Selama Perang Dunia II, Guadalkanal dan perairan sekitarnya menjadi medan pertempuran besar, sehingga banyak bangkai kapal dan pesawat kini menjadi lokasi selam. Di Provinsi Barat, Laguna Marovo dan pulau-pulau di sekitar Gizo dan Munda menawarkan karang, desa tepi laut, dan pondok sederhana di atas air.',
      bestTime: 'Mei–November',
      bestTimeNote: 'Musim yang lebih kering dengan laut lebih tenang. Desember–April musim hujan dan kadang ada siklon.',
      days: [6, 8],
      gateway: 'Bandara Internasional Honiara (HIR)',
      access: 'Penerbangan ke Honiara lewat Brisbane, Port Moresby, atau Nadi. Ke Provinsi Barat ada penerbangan domestik ke Munda atau Gizo, lalu perahu ke penginapan.',
      visa: ask('Kepulauan Solomon'),
      currency: 'Dolar Kepulauan Solomon (SBD)',
      flight: 'Transit, total sekitar 14–20 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Iron Bottom Sound', text: 'Perairan di depan Honiara dengan puluhan bangkai kapal perang, sebagian bisa diselami dari pantai.' },
        { title: 'Laguna Marovo', text: 'Salah satu laguna air asin terbesar di dunia, dengan pulau berhutan dan desa pemahat kayu.' },
        { title: 'Gizo dan Pulau Kennedy', text: 'Kota kecil di Provinsi Barat dan pulau tempat John F. Kennedy terdampar saat perang.' },
        { title: 'Pasar Pusat Honiara', text: 'Pasar ramai dengan hasil kebun, ikan, dan uang kerang tradisional.' }
      ],
      itinerary: [
        'Tiba di Honiara, pasar dan peninggalan perang di sekitar kota.',
        'Menyelam atau snorkeling di bangkai kapal dekat Honiara.',
        'Terbang ke Munda atau Gizo.',
        'Snorkeling di karang dan Pulau Kennedy.',
        'Perahu ke Laguna Marovo, menginap di desa.',
        'Kembali ke Honiara.'
      ],
      tips: [
        'Banyak pantai dan terumbu adalah milik adat; minta izin dan bayar biaya kecil (kastom fee) bila diminta.',
        'Malaria masih ada di Kepulauan Solomon; konsultasikan obat pencegahnya dengan dokter sebelum berangkat.',
        'Jadwal penerbangan domestik dan kapal sering berubah; konfirmasi ulang sehari sebelumnya.'
      ],
      photo: { path: 'a/ad/Aerial_view_of_the_coast_of_Gizo%2C_Solomon_Islands_-_130805-N-SP369-490.jpg', w: 4050, by: 'Samantha J. Webb, U.S. Navy', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#3f7a4a', '#3fb7c4', '#efe4c8', '#1a9fbe'], sun: [80, 52] }
    },
    {
      id: 'chuuk',
      name: 'Laguna Chuuk',
      place: 'Chuuk, Mikronesia',
      country: 'Mikronesia',
      region: 'kepulauan-pasifik',
      coords: [7.4401, 151.8570],
      categories: ['laut'],
      tagline: 'Kuburan kapal Perang Dunia II di dasar laguna, kini tempat menyelam legendaris.',
      summary: 'Laguna Chuuk, dulu dikenal sebagai Truk, adalah laguna besar di Negara Federasi Mikronesia. Pada Februari 1944 serangan udara Amerika Serikat menenggelamkan puluhan kapal dan ratusan pesawat Jepang di sini, dan bangkainya kini tertutup karang di dasar laguna. Bagi penyelam, Chuuk adalah salah satu lokasi selam bangkai kapal terbaik di dunia, sementara pulau-pulaunya sepi dan jarang dikunjungi selain oleh penyelam.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering dengan jarak pandang terbaik. Menyelam bisa dilakukan sepanjang tahun karena laguna terlindung.',
      days: [5, 7],
      gateway: 'Bandara Internasional Chuuk (TKK)',
      access: 'Penerbangan dari Guam sekitar 1,5 jam, atau dari Honolulu dengan beberapa singgahan. Penginapan di Weno biasanya mengatur kapal selam ke bangkai-bangkai di laguna.',
      visa: 'Perlu visa Amerika Serikat, karena penerbangan ke Chuuk lewat Guam atau Honolulu. Mikronesia sendiri memberikan izin masuk saat tiba untuk kunjungan singkat. Cek aturan terbaru.',
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit di Manila atau Tokyo lalu Guam, total sekitar 12–18 jam',
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 9000000 },
      highlights: [
        { title: 'Fujikawa Maru', text: 'Kapal kargo yang tegak di dasar laguna, dengan bagian pesawat tempur di dalam palkanya.' },
        { title: 'San Francisco Maru', text: 'Bangkai lebih dalam dengan tank ringan yang masih berada di geladak, untuk penyelam berpengalaman.' },
        { title: 'Shinkoku Maru', text: 'Kapal tanker yang tertutup karang dan anemon, dengan kehidupan laut yang sangat padat.' },
        { title: 'Pulau Tonoas', text: 'Pulau bekas pangkalan Jepang dengan reruntuhan bangunan, meriam, dan landasan.' }
      ],
      itinerary: [
        'Tiba di Weno, pemeriksaan perlengkapan selam.',
        'Dua penyelaman: Fujikawa Maru dan bangkai dangkal.',
        'Shinkoku Maru dan bangkai pesawat.',
        'San Francisco Maru atau bangkai lain sesuai pengalaman.',
        'Tur darat ke Pulau Tonoas, lalu hari bebas tanpa menyelam sebelum terbang.'
      ],
      tips: [
        'Banyak bangkai berada di kedalaman lebih dari 30 m; pastikan sertifikasi dan pengalaman sesuai, atau pilih bangkai dangkal.',
        'Bangkai kapal adalah kuburan perang dan dilindungi; jangan mengambil atau memindahkan apa pun.',
        'Bawa uang tunai dolar AS; kartu tidak selalu diterima dan ATM terbatas.'
      ],
      photo: { path: '6/6a/Truk_Blue_Lagoon_Resort.jpg', w: 4000, by: 'Matt Kieffer', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#5f6a5c', '#3d5a6a', '#123c52', '#1f8fb0'], sun: [300, 44] }
    },
    {
      id: 'marquesas',
      name: 'Kepulauan Marquesas',
      place: 'Polinesia Prancis',
      country: 'Polinesia Prancis',
      region: 'kepulauan-pasifik',
      coords: [-8.8991, -140.1559],
      categories: ['budaya', 'gunung'],
      tagline: 'Puncak hijau bergerigi, situs tiki kuno, dan makam Gauguin di ujung Polinesia.',
      summary: 'Kepulauan Marquesas adalah gugusan pulau vulkanik di timur laut Polinesia Prancis, sekitar 1.400 km dari Tahiti. Berbeda dari laguna datar Bora Bora, pulau-pulaunya menjulang curam dengan lembah hijau, air terjun, dan hampir tanpa terumbu pelindung. Di sini terdapat situs upacara kuno dengan patung tiki, budaya tato yang dihidupkan kembali, dan Atuona di Hiva Oa, tempat pelukis Paul Gauguin dimakamkan.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Musim yang lebih sejuk dan kering di Polinesia Prancis. Marquesas cukup basah sepanjang tahun, jadi hujan singkat tetap mungkin.',
      days: [5, 7],
      gateway: 'Bandara Nuku Hiva (NHV)',
      access: 'Penerbangan dari Papeete di Tahiti ke Nuku Hiva sekitar 3,5 jam, lalu jalan darat ke Taiohae. Kapal kargo-penumpang juga berlayar dari Tahiti ke pulau-pulau Marquesas.',
      visa: 'Polinesia Prancis memiliki aturan masuk sendiri yang berbeda dari Schengen. Ketentuan visa untuk paspor Indonesia sebaiknya dipastikan langsung ke Kedutaan Prancis sebelum memesan tiket.',
      currency: 'Franc CFP (XPF)',
      flight: 'Transit dua kali atau lebih ke Papeete, total sekitar 22–28 jam, lalu penerbangan ke Nuku Hiva',
      cost: { hemat: 2500000, sedang: 5000000, nyaman: 11000000 },
      highlights: [
        { title: 'Teluk Taiohae', text: 'Ibu kota Marquesas di tepi teluk lebar, dengan ukiran kayu dan batu di sepanjang pantai.' },
        { title: 'Situs Paeke di Taipivai', text: 'Panggung batu upacara di lembah Taipivai dengan patung tiki berwarna merah.' },
        { title: 'Air Terjun Vaipo', text: 'Air terjun tinggi di ujung Lembah Hakaui, dicapai dengan perahu dan berjalan kaki.' },
        { title: 'Hiva Oa', text: 'Pulau dengan makam Paul Gauguin di Atuona dan situs Iipona dengan tiki batu besar.' }
      ],
      itinerary: [
        'Tiba di Nuku Hiva, perjalanan ke Taiohae.',
        'Lembah Taipivai dan situs Paeke.',
        'Perahu dan berjalan ke Air Terjun Vaipo.',
        'Terbang ke Hiva Oa, Atuona dan makam Gauguin.',
        'Situs Iipona, lalu kembali ke Tahiti.'
      ],
      tips: [
        'Penerbangan antar-pulau terbatas; atur jadwal jauh hari dan sisakan waktu cadangan.',
        'Bawa losion antinyamuk; agas kecil (nono) di pantai bisa sangat mengganggu.',
        'Uang tunai franc CFP diperlukan di desa; ATM hanya ada di beberapa pulau utama.'
      ],
      photo: { path: 'f/f7/NukuHiva_-_Baie_de_Taiohae_-_20061109.jpg', w: 6320, by: 'Sémhur', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#9fcbe4', '#e4f0f2', '#fff4dc', '#5f8a5a', '#3f6a3e', '#264a28', '#2f8fb6'], sun: [300, 56] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
