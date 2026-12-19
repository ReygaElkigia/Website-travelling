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
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#7fbf9a', '#3fb7c4', '#f4ead2', '#1f9fb6'], sun: [300, 52] }
    },
    {
      id: 'bora-bora',
      name: 'Bora Bora',
      place: 'Polinesia Prancis',
      country: 'Polinesia Prancis',
      region: 'kepulauan-pasifik',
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
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e6f6f4', '#fff6da', '#3f7a52', '#2f6a46', '#1f4f34', '#2bb6c0'], sun: [80, 52] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
