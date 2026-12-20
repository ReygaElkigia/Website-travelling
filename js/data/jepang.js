/* Destinasi di Jepang. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var JAPAN = 'Pemegang e-paspor bisa mendaftar bebas visa (visa waiver) di kedutaan atau konsulat Jepang; selain itu perlu visa turis. Cek aturan terbaru.';

  TRAVEL.add([
    {
      id: 'tokyo',
      name: 'Tokyo',
      place: 'Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [35.6812, 139.7671],
      categories: ['kota', 'budaya'],
      tagline: 'Metropolis raksasa yang tertib, dengan kuil di antara gedung kaca.',
      summary: 'Tokyo adalah kota yang tak habis dijelajahi: tiap distrik punya karakter sendiri, dari Shibuya yang gemerlap hingga Asakusa yang tradisional. Keretanya tepat waktu, jalanannya bersih, dan makanannya luar biasa di semua kelas harga.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sakura mekar sekitar akhir Maret–awal April; musim gugur sejuk dan cerah.',
      days: [4, 6],
      gateway: 'Bandara Haneda (HND) atau Narita (NRT)',
      access: 'Dari Haneda ke pusat kota sekitar 30 menit dengan kereta. Kartu IC (Suica/Pasmo) di ponsel memudahkan naik kereta, bus, dan belanja di minimarket.',
      visa: JAPAN,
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
      coords: [35.0116, 135.7681],
      categories: ['budaya'],
      tagline: 'Bekas ibu kota kekaisaran dengan ribuan kuil dan gerbang torii.',
      summary: 'Selama lebih dari seribu tahun Kyoto menjadi ibu kota Jepang, dan jejaknya masih terasa di kuil, taman batu, dan rumah kayu machiya. Kyoto paling memesona saat sakura atau daun musim gugur memerah.',
      bestTime: 'Maret–April, November',
      bestTimeNote: 'Sakura dan daun merah musim gugur; keduanya juga musim paling ramai.',
      days: [3, 4],
      gateway: 'Bandara Kansai, Osaka (KIX)',
      access: 'Dari Kansai, kereta ekspres Haruka ke Stasiun Kyoto sekitar 75 menit. Dari Tokyo, Shinkansen sekitar 2 jam 15 menit.',
      visa: JAPAN,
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
      id: 'osaka',
      name: 'Osaka',
      place: 'Kansai, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [34.6687, 135.5013],
      categories: ['kota', 'budaya'],
      tagline: 'Dapur Jepang: jajanan kaki lima, papan neon, dan kastel di tengah kota.',
      summary: 'Osaka dijuluki dapur Jepang. Warganya terkenal ramah dan suka makan, dan Dotonbori penuh kedai takoyaki, okonomiyaki, dan kushikatsu di bawah papan neon raksasa. Kastel Osaka berdiri di taman luas, Universal Studios Japan ada di tepi teluk, dan Kyoto, Nara, serta Kobe semuanya kurang dari satu jam dengan kereta.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sakura sekitar awal April dan daun merah akhir November. Juli–Agustus panas dan lembap.',
      days: [3, 4],
      gateway: 'Bandara Kansai, Osaka (KIX)',
      access: 'Kereta Nankai atau JR Haruka dari Kansai ke pusat kota sekitar 40–50 menit. Kartu IC (ICOCA atau Suica) berlaku untuk kereta, bus, dan minimarket.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7 jam penerbangan langsung',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Dotonbori', text: 'Kanal berlampu neon dengan deretan kedai jajanan khas Osaka.' },
        { title: 'Kastel Osaka', text: 'Kastel bertingkat dengan museum di dalamnya, dikelilingi parit dan taman sakura.' },
        { title: 'Pasar Kuromon', text: 'Pasar tertutup dengan seafood bakar, wagyu tusuk, dan buah.' },
        { title: 'Universal Studios Japan', text: 'Taman hiburan dengan area Super Nintendo World dan Harry Potter.' }
      ],
      itinerary: [
        'Tiba, malam di Dotonbori dan Shinsekai.',
        'Kastel Osaka, Pasar Kuromon, dan Umeda Sky Building saat senja.',
        'Universal Studios Japan seharian.',
        'Perjalanan sehari ke Nara atau Kobe, lalu pulang.'
      ],
      tips: [
        'Beli tiket USJ dan Express Pass daring jauh hari; di akhir pekan sering habis.',
        'Di eskalator Osaka orang berdiri di kanan, berbeda dengan Tokyo.',
        'Kansai Area Pass hemat bila berencana ke Kyoto, Nara, dan Kobe.'
      ],
      photo: { path: '8/8d/Osaka_Prefecture%2C_Japan_%28Unsplash%29.jpg', w: 4896, by: 'Alex Knight', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f4b3a2', '#fde0d2', '#fff4e4', '#b4aebf', '#545a73', '#343a50', '#5f7f99'], sun: [300, 70], water: true }
    },
    {
      id: 'nara',
      name: 'Nara',
      place: 'Kansai, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [34.6851, 135.8430],
      categories: ['budaya', 'satwa'],
      tagline: 'Rusa yang membungkuk, Buddha raksasa, dan ibu kota pertama Jepang.',
      summary: 'Nara adalah ibu kota permanen pertama Jepang pada abad ke-8, dan kuil-kuil dari masa itu masih berdiri di taman yang luas. Lebih dari seribu rusa jinak berkeliaran bebas dan membungkuk meminta kerupuk rusa, sementara di dalam Todai-ji duduk patung Buddha perunggu setinggi 15 meter.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sakura di taman dan daun merah musim gugur. Bisa dikunjungi sepanjang tahun sebagai perjalanan sehari.',
      days: [1, 2],
      gateway: 'Bandara Kansai, Osaka (KIX)',
      access: 'Dari Osaka atau Kyoto sekitar 45 menit dengan kereta Kintetsu atau JR. Sebagian besar tempat bisa dicapai dengan berjalan kaki dari stasiun Kintetsu Nara.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Osaka',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Todai-ji', text: 'Aula kayu raksasa yang menaungi Buddha perunggu setinggi 15 meter.' },
        { title: 'Taman Nara', text: 'Padang rumput tempat rusa jinak berkeliaran di antara kuil.' },
        { title: 'Kasuga Taisha', text: 'Kuil Shinto dengan ribuan lentera batu dan perunggu.' },
        { title: 'Naramachi', text: 'Gang-gang rumah kayu tua dengan kedai teh dan toko kerajinan.' }
      ],
      itinerary: [
        'Taman Nara, Todai-ji, dan Kasuga Taisha.',
        'Kofuku-ji, Naramachi, lalu kembali ke Osaka atau Kyoto.'
      ],
      tips: [
        'Rusa bisa menyeruduk saat melihat kerupuk; beri cepat dan tunjukkan tangan kosong setelahnya.',
        'Jangan memberi rusa makanan selain kerupuk rusa resmi.',
        'Datang pagi agar Todai-ji tidak terlalu ramai rombongan wisata.'
      ],
      photo: { path: '6/67/Deer_Nara_%28Unsplash%29.jpg', w: 3000, by: 'Carl Flor', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#f6c2b5', '#fde6dc', '#fff4e6', '#a9b39d', '#7f8a5a', '#4a3a32', '#9fbf7a'], sun: [90, 70] }
    },
    {
      id: 'hiroshima-miyajima',
      name: 'Hiroshima & Miyajima',
      place: 'Chugoku, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [34.3853, 132.4553],
      categories: ['budaya', 'pantai'],
      tagline: 'Kota perdamaian dan gerbang torii yang seolah mengapung di laut.',
      summary: 'Hiroshima bangkit dari bom atom 1945 menjadi kota yang hidup, dan Taman Peringatan Perdamaian serta Kubah Bom Atom mengajak pengunjung merenungkan sejarah itu. Setengah jam dari kota, Pulau Miyajima punya gerbang torii merah Itsukushima yang tampak mengapung saat air pasang, rusa jinak, dan Gunung Misen untuk mendaki.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Cuaca sejuk dan daun merah Momijidani di Miyajima pada November. Juni–Juli musim hujan.',
      days: [2, 3],
      gateway: 'Bandara Hiroshima (HIJ), atau Kansai (KIX) lalu Shinkansen',
      access: 'Shinkansen dari Osaka ke Hiroshima sekitar 1,5 jam. Ke Miyajima naik kereta JR ke Miyajimaguchi lalu feri 10 menit, atau kapal langsung dari Taman Perdamaian.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit, atau langsung ke Osaka lalu Shinkansen; total sekitar 9–12 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Taman dan Museum Perdamaian', text: 'Museum yang menceritakan dampak bom atom dan pesan perdamaian.' },
        { title: 'Kubah Bom Atom', text: 'Reruntuhan gedung yang dibiarkan sebagai Situs Warisan Dunia.' },
        { title: 'Itsukushima', text: 'Kuil di atas air dengan torii merah raksasa di laut.' },
        { title: 'Gunung Misen', text: 'Kereta gantung dan jalur ke puncak dengan pemandangan Laut Pedalaman Seto.' }
      ],
      itinerary: [
        'Tiba, Taman dan Museum Perdamaian, malam makan okonomiyaki Hiroshima.',
        'Miyajima: Itsukushima, Gunung Misen, dan jajanan tiram bakar.',
        'Kastel Hiroshima dan Taman Shukkeien, lalu lanjut atau pulang.'
      ],
      tips: [
        'Cek jadwal pasang surut: saat pasang torii tampak mengapung, saat surut kamu bisa berjalan ke kakinya.',
        'Pengunjung Miyajima membayar pajak kunjungan kecil saat naik feri.',
        'Bersikaplah tenang dan hormat di Taman Perdamaian.'
      ],
      photo: { path: 'd/db/20181111_Itsukushima_Shrine_torii-2.jpg', w: 4702, by: 'Balon Greyjoy', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#f4c0a8', '#fde4d6', '#fff4e4', '#8fa3a8', '#5f8a9a', '#4a3a32', '#e8a3b4'], sun: [300, 64] }
    },
    {
      id: 'fuji-hakone',
      name: 'Gunung Fuji & Hakone',
      place: 'Yamanashi dan Kanagawa, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [35.4980, 138.7690],
      categories: ['gunung', 'danau'],
      tagline: 'Gunung paling ikonik di Jepang, danau-danau di kakinya, dan pemandian air panas.',
      summary: 'Gunung Fuji setinggi 3.776 meter terlihat paling indah dari Lima Danau Fuji, terutama Kawaguchiko dengan pagoda Chureito di lerengnya. Di sisi lain, Hakone adalah kota pemandian air panas dengan kapal di Danau Ashi, lembah belerang Owakudani, dan ryokan tempat menginap ala Jepang.',
      bestTime: 'Oktober–Februari',
      bestTimeNote: 'Udara dingin dan jernih, Fuji paling sering terlihat jelas. Pendakian ke puncak hanya dibuka Juli–awal September.',
      days: [2, 3],
      gateway: 'Bandara Haneda (HND) atau Narita (NRT)',
      access: 'Bus langsung dari Stasiun Shinjuku ke Kawaguchiko sekitar 2 jam. Ke Hakone naik kereta Odakyu Romancecar dari Shinjuku sekitar 1,5 jam; Hakone Free Pass mencakup kereta, kereta gantung, dan kapal.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7–7,5 jam penerbangan langsung ke Tokyo',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Pagoda Chureito', text: 'Pagoda merah di lereng bukit dengan Fuji di belakangnya.' },
        { title: 'Danau Kawaguchiko', text: 'Danau di kaki Fuji dengan jalur sepeda dan taman bunga.' },
        { title: 'Owakudani', text: 'Lembah belerang berasap dengan telur hitam rebus khas Hakone.' },
        { title: 'Menginap di ryokan', text: 'Penginapan tradisional dengan onsen dan makan malam kaiseki.' }
      ],
      itinerary: [
        'Bus ke Kawaguchiko, Chureito dan tepi danau.',
        'Ke Hakone: kereta gantung, Owakudani, dan kapal di Danau Ashi; malam di ryokan.',
        'Museum Terbuka Hakone, lalu kembali ke Tokyo.'
      ],
      tips: [
        'Fuji sering tertutup awan di siang hari; lihat dari pagi-pagi sekali.',
        'Di onsen, mandi bersih dulu sebelum masuk kolam, dan berendam tanpa pakaian; tato kadang tidak diizinkan.',
        'Mendaki Fuji di musim panas sekarang perlu reservasi dan membayar biaya jalur.'
      ],
      photo: { path: 'b/b8/JJ_Ying_2017_%28Unsplash%29.jpg', w: 5472, by: 'JJ Ying', license: 'CC0' },
      scene: { type: 'danau', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#5f7a5a', '#4f6a4a', '#3a5236', '#4f8fb0'], sun: [320, 50], fuji: true }
    },
    {
      id: 'sapporo-otaru',
      name: 'Sapporo & Otaru',
      place: 'Hokkaido, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [43.0618, 141.3545],
      categories: ['kota', 'gunung'],
      tagline: 'Festival salju, ramen miso, dan kanal tua bersalju di pulau paling utara.',
      summary: 'Sapporo adalah kota terbesar di Hokkaido, terkenal dengan Festival Salju setiap Februari, ramen miso, dan bir. Empat puluh menit ke barat, Otaru punya kanal berlampu gas yang diapit gudang batu, toko kaca, dan sushi segar. Di musim dingin, resor ski Niseko yang bersalju bubuk ada sekitar dua jam dari kota.',
      bestTime: 'Desember–Februari untuk salju, Juni–Agustus untuk musim panas',
      bestTimeNote: 'Musim dingin bersalju tebal dan sangat dingin, di bawah nol derajat. Musim panas sejuk dan nyaman ketika kota lain di Jepang gerah.',
      days: [4, 5],
      gateway: 'Bandara New Chitose, Sapporo (CTS)',
      access: 'Kereta JR dari bandara ke Stasiun Sapporo sekitar 40 menit. Sapporo ke Otaru sekitar 40 menit dengan kereta. Bus ski ke Niseko berangkat dari bandara dan kota.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit lewat Tokyo atau kota Asia lain, total sekitar 10–14 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Festival Salju Sapporo', text: 'Patung salju dan es raksasa di Taman Odori setiap Februari.' },
        { title: 'Kanal Otaru', text: 'Kanal dengan gudang batu dan lampu gas, paling indah saat bersalju.' },
        { title: 'Gunung Moiwa', text: 'Kereta gantung ke puncak dengan pemandangan malam kota.' },
        { title: 'Niseko', text: 'Resor ski dengan salju bubuk terkenal di dunia.' }
      ],
      itinerary: [
        'Tiba, malam ramen di Ramen Yokocho.',
        'Taman Odori, Pasar Nijo, dan Gunung Moiwa saat malam.',
        'Perjalanan sehari ke Otaru.',
        'Bermain ski di Niseko atau ke Jozankei Onsen.',
        'Belanja di Tanukikoji, lalu pulang.'
      ],
      tips: [
        'Pakai sepatu bergerigi atau alas antiselip; trotoar bersalju sangat licin.',
        'Pesan penginapan Festival Salju berbulan-bulan sebelumnya.',
        'Jalan bawah tanah Sapporo menghubungkan stasiun dan pusat belanja, nyaman saat badai salju.'
      ],
      photo: { path: '0/0d/Otaru_-_Otaru181.jpg', w: 5252, by: 'lumoplank', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#b9c7d6', '#e8eef4', '#f6f2ea', '#d6dde4', '#7f8a99', '#4f5a6a', '#9fb2c6'], sun: [300, 60] }
    },
    {
      id: 'furano-biei',
      name: 'Furano & Biei',
      place: 'Hokkaido, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [43.3420, 142.3830],
      categories: ['gunung', 'danau'],
      tagline: 'Ladang lavender ungu, bukit bergelombang, dan kolam biru yang ajaib.',
      summary: 'Di tengah Hokkaido, Furano terkenal dengan ladang lavender yang mekar ungu di bulan Juli, dan Biei dengan bukit-bukit ladang bergaris warna-warni. Kolam Biru Shirogane berwarna biru susu karena mineral, dan di musim dingin seluruh lanskapnya berubah putih dengan pohon-pohon tunggal yang tertutup salju.',
      bestTime: 'Juli',
      bestTimeNote: 'Lavender mekar penuh pertengahan Juli. Juni–Agustus nyaman; Desember–Maret bersalju untuk ski dan lanskap putih.',
      days: [2, 3],
      gateway: 'Bandara Asahikawa (AKJ) atau New Chitose (CTS)',
      access: 'Dari Sapporo sekitar 2 jam dengan kereta atau mobil. Tempat-tempatnya tersebar, jadi paling mudah dengan mobil sewaan, tur sehari, atau sepeda di Biei.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit lewat Tokyo, total sekitar 11–15 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5000000 },
      highlights: [
        { title: 'Farm Tomita', text: 'Ladang lavender dan bunga berwarna-warni dengan es krim lavender.' },
        { title: 'Kolam Biru Shirogane', text: 'Kolam berwarna biru susu dengan batang-batang pohon mati.' },
        { title: 'Patchwork Road', text: 'Jalan di antara bukit ladang bergaris dan pohon-pohon terkenal.' },
        { title: 'Air Terjun Shirahige', text: 'Air terjun yang mengalir ke sungai berwarna biru.' }
      ],
      itinerary: [
        'Tiba, ke Furano, sore di Farm Tomita.',
        'Biei: Kolam Biru, Air Terjun Shirahige, dan Patchwork Road.',
        'Kebun Ningle Terrace atau Asahiyama Zoo, lalu kembali ke Sapporo.'
      ],
      tips: [
        'Ladang di Biei adalah tanah pertanian pribadi; jangan masuk ke ladang untuk berfoto.',
        'Kereta wisata Furano-Biei Norokko hanya beroperasi di musim panas.',
        'Untuk menyetir di Jepang perlu SIM internasional (IDP) yang sah.'
      ],
      photo: { path: 'e/ee/Lavender_FarmTomita.jpg', w: 1200, by: 'Glio', license: 'Domain publik' },
      scene: { type: 'toskana', palette: ['#a9cbe6', '#e6f0f6', '#fff6e0', '#b89ad6', '#9fbf6a', '#6f8a4a', '#d6c27a'], sun: [80, 56], village: false }
    },
    {
      id: 'okinawa',
      name: 'Okinawa',
      place: 'Kepulauan Ryukyu, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [26.2124, 127.6792],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Laut toska, budaya Ryukyu, dan pulau-pulau tropis di selatan Jepang.',
      summary: 'Okinawa adalah gugusan pulau subtropis yang dulu menjadi Kerajaan Ryukyu, dengan budaya, makanan, dan musik yang berbeda dari Jepang daratan. Pantai pasir putih dan terumbu karangnya cocok untuk snorkeling dan selam, Akuarium Churaumi memamerkan hiu paus, dan pulau-pulau Kerama serta Miyako punya air paling jernih di Jepang.',
      bestTime: 'April–Juni, Oktober–November',
      bestTimeNote: 'Hangat dan cerah. Mei–Juni musim hujan singkat; Juli–September musim panas puncak dengan risiko topan.',
      days: [4, 5],
      gateway: 'Bandara Naha, Okinawa (OKA)',
      access: 'Monorel Yui Rail dari bandara ke pusat Naha. Untuk ke utara pulau paling mudah dengan mobil sewaan; feri ke Kepulauan Kerama dari Pelabuhan Tomari sekitar 50 menit.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit lewat Taipei atau Tokyo, total sekitar 8–11 jam',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Akuarium Churaumi', text: 'Salah satu akuarium terbesar di dunia dengan hiu paus dan pari manta.' },
        { title: 'Kepulauan Kerama', text: 'Laut biru jernih untuk snorkeling bersama penyu.' },
        { title: 'Istana Shuri', text: 'Bekas istana raja Ryukyu, sedang dibangun kembali setelah terbakar pada 2019.' },
        { title: 'Kokusai Dori', text: 'Jalan utama Naha dengan pasar, jajanan, dan musik sanshin.' }
      ],
      itinerary: [
        'Tiba di Naha, sore di Kokusai Dori dan Pasar Makishi.',
        'Feri ke Kepulauan Kerama untuk snorkeling.',
        'Ke utara: Akuarium Churaumi dan Pulau Kouri.',
        'Tanjung Manzamo dan pantai, malam di American Village.',
        'Istana Shuri, lalu pulang.'
      ],
      tips: [
        'Okinawa jauh lebih santai dan sedikit lebih murah daripada Tokyo.',
        'Pakai tabir surya ramah terumbu karang dan jangan menginjak karang.',
        'Cek peringatan topan saat bepergian Juli–September.'
      ],
      photo: { path: '6/6f/Furuzamami_beach_Okinawa_Zamami.jpg', w: 3872, by: 'Hashi photo', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#4f8a5a', '#45c3c9', '#f6eed8', '#1f9fb6'], sun: [300, 52] }
    },
    {
      id: 'kanazawa-shirakawago',
      name: 'Kanazawa & Shirakawa-go',
      place: 'Ishikawa dan Gifu, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [36.5613, 136.6562],
      categories: ['budaya', 'gunung'],
      tagline: 'Taman klasik, distrik geisha, dan desa rumah beratap jerami di pegunungan.',
      summary: 'Kanazawa adalah kota kastel yang selamat dari perang, dengan Kenroku-en yang termasuk tiga taman terindah di Jepang, distrik rumah teh Higashi Chaya, dan kerajinan daun emas. Sekitar satu jam ke pegunungan, desa Shirakawa-go dipenuhi rumah gassho-zukuri beratap jerami curam, Situs Warisan Dunia yang paling memesona saat diselimuti salju.',
      bestTime: 'April, Oktober–November, Januari–Februari',
      bestTimeNote: 'Sakura dan daun merah di Kenroku-en; Januari–Februari salju tebal di Shirakawa-go dengan acara penerangan malam di hari tertentu.',
      days: [2, 3],
      gateway: 'Bandara Komatsu (KMQ), atau Tokyo lalu Shinkansen',
      access: 'Hokuriku Shinkansen dari Tokyo ke Kanazawa sekitar 2,5 jam. Bus dari Kanazawa ke Shirakawa-go sekitar 1 jam 15 menit dan bisa diteruskan ke Takayama; pesan kursi lebih dulu.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Langsung ke Tokyo lalu Shinkansen, total sekitar 10–12 jam',
      cost: { hemat: 1000000, sedang: 2100000, nyaman: 4800000 },
      highlights: [
        { title: 'Kenroku-en', text: 'Taman klasik dengan kolam, lentera batu, dan pohon pinus yang ditopang tali.' },
        { title: 'Higashi Chaya', text: 'Distrik rumah teh kayu tempat geisha masih tampil.' },
        { title: 'Pasar Omicho', text: 'Pasar seafood dengan kepiting dan donburi segar.' },
        { title: 'Shirakawa-go', text: 'Desa rumah beratap jerami dengan titik pandang Shiroyama.' }
      ],
      itinerary: [
        'Tiba, Kenroku-en dan Kastel Kanazawa.',
        'Higashi Chaya, Pasar Omicho, dan Museum Abad 21.',
        'Bus ke Shirakawa-go, lalu lanjut ke Takayama atau kembali.'
      ],
      tips: [
        'Penduduk Shirakawa-go tinggal di rumah-rumah itu; jangan masuk pekarangan pribadi.',
        'Menginap semalam di rumah gassho memberi pengalaman desa setelah rombongan tur pulang.',
        'Penerangan malam musim dingin perlu reservasi dan sangat ramai.'
      ],
      photo: { path: 'e/e6/20190705_Kenroku-en-9.jpg', w: 5760, by: 'Balon Greyjoy', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#c9d6e2', '#eef2f6', '#fff6ea', '#9fb0a8', '#e8eef2', '#5a4632', '#cbd6de'], sun: [300, 64], torii: false }
    },
    {
      id: 'takayama-kamikochi',
      name: 'Takayama & Kamikochi',
      place: 'Pegunungan Alpen Jepang, Gifu dan Nagano',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [36.1461, 137.2522],
      categories: ['gunung', 'budaya'],
      tagline: 'Kota tua di pegunungan dan lembah alpen yang jernih.',
      summary: 'Takayama adalah kota pegunungan dengan jalan-jalan rumah kayu Edo, pabrik sake, dan pasar pagi di tepi sungai. Satu setengah jam ke timur, Kamikochi adalah lembah di jantung Pegunungan Alpen Jepang, dengan Sungai Azusa yang sangat jernih, jembatan Kappa-bashi, dan jalur jalan kaki yang datar di bawah puncak bersalju.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Kamikochi hanya dibuka pertengahan April–pertengahan November; daun gugur paling indah pertengahan Oktober. Takayama bisa dikunjungi sepanjang tahun.',
      days: [2, 3],
      gateway: 'Bandara Chubu Centrair, Nagoya (NGO)',
      access: 'Kereta JR Hida dari Nagoya ke Takayama sekitar 2,5 jam. Bus Takayama–Kamikochi sekitar 1,5 jam; mobil pribadi dilarang masuk Kamikochi.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit ke Nagoya, atau langsung ke Tokyo lalu kereta; total sekitar 10–13 jam',
      cost: { hemat: 1000000, sedang: 2100000, nyaman: 4800000 },
      highlights: [
        { title: 'Sanmachi Suji', text: 'Jalan kota tua dengan rumah kayu, pabrik sake, dan kedai sapi Hida.' },
        { title: 'Pasar pagi Miyagawa', text: 'Pasar tepi sungai dengan sayur, acar, dan kerajinan.' },
        { title: 'Kappa-bashi', text: 'Jembatan gantung di atas sungai jernih dengan puncak Hotaka di belakangnya.' },
        { title: 'Danau Taisho', text: 'Danau tenang dengan pohon mati yang mencuat dan Gunung Yake di latar.' }
      ],
      itinerary: [
        'Tiba di Takayama, Sanmachi Suji dan Takayama Jinya.',
        'Pasar pagi, lalu bus ke Kamikochi dan jalan dari Danau Taisho ke Kappa-bashi.',
        'Hida Folk Village atau lanjut ke Shirakawa-go.'
      ],
      tips: [
        'Coba sapi Hida, wagyu lokal, dalam bentuk sushi atau tusuk di Sanmachi.',
        'Di Kamikochi ada beruang hitam; jalan di jalur resmi dan bawa lonceng beruang di jalur sepi.',
        'Pagi dan malam di Kamikochi dingin bahkan di musim panas; bawa jaket.'
      ],
      photo: { path: '0/03/Kamikochi_-_Kamikochi6529.jpg', w: 5543, by: 'lumoplank', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#5f7a56', '#3a5236', '#4fb0c4'], sun: [80, 50], chalet: false }
    },
    {
      id: 'nikko',
      name: 'Nikko',
      place: 'Tochigi, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [36.7580, 139.5990],
      categories: ['budaya', 'gunung', 'danau'],
      tagline: 'Kuil berukir emas di hutan cemara, air terjun, dan danau pegunungan.',
      summary: 'Nikko berada di pegunungan sekitar dua jam di utara Tokyo. Toshogu, makam shogun Tokugawa Ieyasu, dihiasi ukiran berwarna dan daun emas di tengah hutan cemara raksasa, termasuk ukiran tiga monyet yang terkenal. Lebih tinggi di gunung, Danau Chuzenji dan Air Terjun Kegon paling indah saat daun memerah.',
      bestTime: 'Oktober',
      bestTimeNote: 'Daun gugur turun dari pegunungan sepanjang Oktober hingga awal November. Musim panas sejuk; musim dingin bersalju.',
      days: [1, 2],
      gateway: 'Bandara Haneda (HND) atau Narita (NRT)',
      access: 'Kereta Tobu dari Asakusa, Tokyo, ke Nikko sekitar 2 jam. Bus ke Danau Chuzenji melewati jalan berkelok Irohazaka sekitar 45 menit.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7–7,5 jam penerbangan langsung ke Tokyo',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Toshogu', text: 'Kompleks kuil berukir emas dengan gerbang Yomeimon yang megah.' },
        { title: 'Jembatan Shinkyo', text: 'Jembatan merah di atas sungai di pintu masuk kawasan kuil.' },
        { title: 'Air Terjun Kegon', text: 'Air terjun setinggi hampir 100 meter dari Danau Chuzenji.' },
        { title: 'Kanmangafuchi', text: 'Jalan setapak di sepanjang sungai dengan deretan patung Jizo.' }
      ],
      itinerary: [
        'Kereta dari Tokyo, Shinkyo, Toshogu, dan Kanmangafuchi.',
        'Danau Chuzenji dan Air Terjun Kegon, lalu kembali ke Tokyo.'
      ],
      tips: [
        'Nikko Pass dari Tobu mencakup kereta dari Asakusa dan bus lokal.',
        'Di musim daun gugur jalan ke danau macet; berangkat pagi sekali.',
        'Bisa diteruskan ke Kinugawa Onsen untuk menginap di pemandian air panas.'
      ],
      photo: { path: 'c/cd/Nikko_Yomeimon_M3135.jpg', w: 1400, by: 'Fg2', license: 'Domain publik' },
      scene: { type: 'pagoda', palette: ['#e6c2a8', '#f6e2d2', '#fff4e4', '#6f8a5a', '#4f6a42', '#7a2f22', '#d9863a'], sun: [300, 64] }
    },
    {
      id: 'himeji-kobe',
      name: 'Himeji & Kobe',
      place: 'Hyogo, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [34.8394, 134.6939],
      categories: ['budaya', 'kota'],
      tagline: 'Kastel bangau putih yang asli dan kota pelabuhan dengan daging sapi terkenal.',
      summary: 'Kastel Himeji, dijuluki Kastel Bangau Putih, adalah kastel feodal asli terbesar di Jepang dan Situs Warisan Dunia, dengan dinding putih berlapis dan menara bertingkat. Tiga puluh menit dari sana, Kobe adalah kota pelabuhan di antara gunung dan laut, dengan pecinan, rumah-rumah orang asing tempo dulu, dan daging sapi Kobe.',
      bestTime: 'Akhir Maret–April, Oktober–November',
      bestTimeNote: 'Sakura di sekitar Kastel Himeji sangat terkenal di awal April. Bisa dikunjungi sepanjang tahun.',
      days: [1, 2],
      gateway: 'Bandara Kansai, Osaka (KIX)',
      access: 'Shinkansen dari Osaka ke Himeji sekitar 30 menit, atau kereta lokal JR sekitar 1 jam. Himeji–Kobe sekitar 30–40 menit.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Osaka',
      cost: { hemat: 1000000, sedang: 2100000, nyaman: 5000000 },
      highlights: [
        { title: 'Kastel Himeji', text: 'Kastel kayu asli dengan enam lantai dan labirin gerbang pertahanan.' },
        { title: 'Kokoen', text: 'Sembilan taman bergaya Edo di samping kastel.' },
        { title: 'Gunung Rokko', text: 'Pemandangan malam Kobe dan teluk, salah satu yang terbaik di Jepang.' },
        { title: 'Daging sapi Kobe', text: 'Steak teppanyaki dari wagyu yang terkenal di dunia.' }
      ],
      itinerary: [
        'Kastel Himeji dan Kokoen, sore ke Kobe, malam di Gunung Rokko atau Harborland.',
        'Kitano Ijinkan, pecinan Nankinmachi, lalu kembali ke Osaka.'
      ],
      tips: [
        'Datang ke Himeji saat buka untuk menghindari antrean panjang naik ke menara.',
        'Di dalam kastel kamu harus melepas sepatu dan naik tangga kayu yang curam.',
        'Daging sapi Kobe asli mahal; set makan siang lebih terjangkau daripada makan malam.'
      ],
      photo: { path: '3/35/Himeji_Castle_The_Keep_Towers.jpg', w: 2272, by: 'Reggaeman', license: 'Domain publik' },
      scene: { type: 'pagoda', palette: ['#a9cbe6', '#e6f0f6', '#fff6e0', '#a9b39d', '#7f8a6a', '#f4f2ee', '#f2b8c6'], sun: [80, 60], torii: false }
    },
    {
      id: 'fukuoka',
      name: 'Fukuoka',
      place: 'Kyushu, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [33.5902, 130.4017],
      categories: ['kota', 'pantai'],
      tagline: 'Warung tenda yatai, ramen tonkotsu, dan kota pantai yang santai.',
      summary: 'Fukuoka adalah kota terbesar di Kyushu yang santai, bersih, dan mudah dijelajahi. Di malam hari, warung-warung tenda yatai di tepi sungai menyajikan ramen tonkotsu kuah tulang babi dan yakitori. Bandaranya hanya lima menit dari pusat kota, dan kota ini jadi gerbang ke onsen Beppu, Yufuin, dan Nagasaki.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sejuk dan cerah. Juni–Juli musim hujan; Agustus–September panas dengan risiko topan.',
      days: [3, 4],
      gateway: 'Bandara Fukuoka (FUK)',
      access: 'Kereta bawah tanah dari bandara ke Stasiun Hakata hanya 5 menit. Kereta ke Yufuin sekitar 2 jam; Shinkansen ke Nagasaki sekitar 1,5 jam.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit lewat Singapura, Kuala Lumpur, atau Taipei; total sekitar 9–12 jam',
      cost: { hemat: 900000, sedang: 1900000, nyaman: 4300000 },
      highlights: [
        { title: 'Yatai Nakasu', text: 'Warung tenda di tepi sungai, ramai setiap malam.' },
        { title: 'Dazaifu Tenmangu', text: 'Kuil di kota kecil berjarak 30 menit, dengan jajanan kue umegae-mochi.' },
        { title: 'Ohori Park', text: 'Taman danau luas dengan reruntuhan Kastel Fukuoka.' },
        { title: 'Yufuin', text: 'Kota onsen kecil di kaki Gunung Yufu dengan danau berkabut di pagi hari.' }
      ],
      itinerary: [
        'Tiba, Canal City, malam di yatai Nakasu.',
        'Dazaifu Tenmangu, sore di Ohori Park.',
        'Perjalanan sehari ke Yufuin atau Beppu.',
        'Pantai Momochi dan Fukuoka Tower, lalu pulang.'
      ],
      tips: [
        'Yatai kecil dan cepat ramai; datang sebelum pukul 7 malam, dan jangan duduk terlalu lama.',
        'Ramen Hakata dipesan dengan tingkat kekenyalan mi; tambah mi (kaedama) kalau masih lapar.',
        'Fukuoka cocok sebagai awal perjalanan Kyushu yang lebih murah daripada Tokyo.'
      ],
      photo: { path: '3/3a/20100718_Fukuoka_2870.jpg', w: 4288, by: 'Jakub Hałun', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#9cc8e6', '#e4f0f5', '#fff4da', '#b4b8c2', '#5f6a7a', '#3a4252', '#2f8fb8'], sun: [80, 56], water: true }
    },
    {
      id: 'koyasan-kumano',
      name: 'Koyasan & Kumano Kodo',
      place: 'Wakayama, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [34.2130, 135.5860],
      categories: ['budaya', 'gunung'],
      tagline: 'Menginap di kuil di puncak gunung dan berjalan di jalur ziarah berusia seribu tahun.',
      summary: 'Koyasan adalah pusat Buddhisme Shingon di puncak gunung, dengan lebih dari seratus kuil, dan banyak di antaranya menerima tamu menginap dengan makanan vegetarian biksu. Pemakaman Okunoin dengan ratusan ribu nisan berlumut di bawah cemara raksasa sangat memukau. Di selatan, jalur ziarah Kumano Kodo melintasi hutan menuju kuil-kuil besar dan Air Terjun Nachi.',
      bestTime: 'April–Mei, Oktober–November',
      bestTimeNote: 'Sejuk untuk berjalan kaki. Musim dingin di Koyasan dingin dan kadang bersalju; Juni musim hujan.',
      days: [3, 4],
      gateway: 'Bandara Kansai, Osaka (KIX)',
      access: 'Kereta Nankai dari Osaka ke Gokurakubashi lalu kereta kabel ke Koyasan, total sekitar 2 jam. Ke Kumano Kodo lewat Kii-Tanabe dengan kereta JR lalu bus.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Osaka',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5000000 },
      highlights: [
        { title: 'Okunoin', text: 'Jalan dua kilometer di antara nisan berlumut ke makam Kobo Daishi.' },
        { title: 'Menginap di kuil (shukubo)', text: 'Makan shojin ryori dan ikut doa pagi para biksu.' },
        { title: 'Nakahechi', text: 'Rute Kumano Kodo yang paling populer melintasi desa-desa pegunungan.' },
        { title: 'Air Terjun Nachi', text: 'Air terjun tertinggi di Jepang dengan pagoda merah di depannya.' }
      ],
      itinerary: [
        'Ke Koyasan, Danjo Garan, dan menginap di kuil.',
        'Doa pagi, Okunoin, lalu ke Kii-Tanabe.',
        'Berjalan di Nakahechi menuju Kumano Hongu Taisha, malam di Yunomine Onsen.',
        'Air Terjun Nachi dan Kumano Nachi Taisha, lalu kembali ke Osaka.'
      ],
      tips: [
        'Pesan shukubo dan penginapan di jalur Kumano jauh hari; jumlah kamarnya terbatas.',
        'Layanan antar bagasi tersedia antarpenginapan di Kumano Kodo.',
        'Bawa jas hujan; kawasan ini termasuk yang paling basah di Jepang.'
      ],
      photo: { path: '4/40/Lanterns_inside_Toro-do%2C_Okunoin%2C_Koyasan%2C_2016_%282%29.jpg', w: 6016, by: 'DimiTalen', license: 'CC0' },
      scene: { type: 'airterjun', palette: ['#b9d0d6', '#eaf0ee', '#fff4e0', '#5f7a5a', '#3f5a3e', '#2a3e2a', '#7fa8a0'], sun: [300, 56], kota: false }
    },
    {
      id: 'yakushima',
      name: 'Yakushima',
      place: 'Kagoshima, Jepang',
      country: 'Jepang',
      region: 'asia-timur',
      coords: [30.3580, 130.5280],
      categories: ['gunung', 'satwa', 'pantai'],
      tagline: 'Hutan cedar purba berlumut dan pohon berusia ribuan tahun.',
      summary: 'Yakushima adalah pulau pegunungan di selatan Kyushu yang sebagian besar hutannya Situs Warisan Dunia. Hutan cedar purbanya diselimuti lumut hijau, dengan pohon Jomon Sugi yang diperkirakan berusia beberapa ribu tahun. Rusa dan kera Yaku hidup di hutan, dan di pantainya penyu tempayan bertelur di awal musim panas.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Hujan turun hampir sepanjang tahun; musim semi dan gugur paling nyaman. Juni musim hujan; Juli–September panas dengan risiko topan.',
      days: [3, 4],
      gateway: 'Bandara Yakushima (KUM), lewat Kagoshima (KOJ)',
      access: 'Kapal cepat dari Kagoshima ke Yakushima sekitar 2–3 jam, atau penerbangan sekitar 40 menit. Di pulau, sewa mobil atau naik bus ke titik awal jalur.',
      visa: JAPAN,
      currency: 'Yen Jepang (JPY)',
      flight: 'Transit dua kali lewat Tokyo atau Osaka dan Kagoshima, total sekitar 12–16 jam',
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 4500000 },
      highlights: [
        { title: 'Shiratani Unsuikyo', text: 'Hutan lumut hijau yang dalam dengan jalur sedang 3–4 jam.' },
        { title: 'Jomon Sugi', text: 'Pendakian 10 jam pulang pergi ke pohon cedar raksasa yang berusia ribuan tahun.' },
        { title: 'Air Terjun Oko', text: 'Air terjun setinggi 88 meter yang bisa dicapai dari jalan.' },
        { title: 'Pantai Nagata Inakahama', text: 'Pantai tempat penyu tempayan bertelur, Mei–Juli.' }
      ],
      itinerary: [
        'Tiba dari Kagoshima, sore di sumber air panas tepi laut.',
        'Shiratani Unsuikyo.',
        'Pendakian Jomon Sugi seharian, atau jalan keliling pulau ke Air Terjun Oko.',
        'Pantai Nagata, lalu kembali ke Kagoshima.'
      ],
      tips: [
        'Bawa jas hujan dan sepatu mendaki tahan air; hujan bisa turun kapan saja.',
        'Pendakian Jomon Sugi dimulai sebelum fajar dengan bus khusus; daftar sehari sebelumnya.',
        'Jangan memberi makan kera dan rusa liar.'
      ],
      photo: { path: 'a/af/Shiratani_Unsuikyo_Ravine-_Part_II_-_ShirataniUnsuikyo340.jpg', w: 5184, by: 'lumoplank', license: 'CC0' },
      scene: { type: 'hutan', palette: ['#a9c3c6', '#e2ece8', '#f4f2e4', '#5f7a52', '#3f5a36', '#26402a', '#7f9a6a'], sun: [300, 56] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
