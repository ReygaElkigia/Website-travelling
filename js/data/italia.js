/* Destinasi di Italia. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var SCHENGEN = 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen.';
  var TRANSIT = 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam';

  TRAVEL.add([
    {
      id: 'roma',
      name: 'Roma',
      place: 'Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [41.8902, 12.4922],
      categories: ['budaya', 'kota'],
      tagline: 'Reruntuhan kekaisaran, Vatikan, dan gelato di alun-alun.',
      summary: 'Di Roma, reruntuhan berusia dua ribu tahun berdiri di tengah lalu lintas sehari-hari. Kota abadi ini menyimpan Colosseum, Forum Romanum, Pantheon, dan Vatikan, negara terkecil di dunia, sekaligus kuliner Italia yang sederhana namun lezat.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat tapi tidak terik. Juli–Agustus sangat panas dan ramai.',
      days: [3, 4],
      gateway: 'Bandara Fiumicino (FCO)',
      access: 'Kereta Leonardo Express dari Fiumicino ke Stasiun Termini sekitar 32 menit. Pusat kota paling enak dijelajahi berjalan kaki.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Colosseum dan Forum Romanum', text: 'Amfiteater raksasa dan pusat kota Romawi kuno.' },
        { title: 'Vatikan', text: 'Basilika Santo Petrus, Museum Vatikan, dan Kapel Sistina.' },
        { title: 'Pantheon', text: 'Kuil Romawi dengan kubah beton berlubang yang masih utuh.' },
        { title: 'Air Mancur Trevi', text: 'Lempar koin agar bisa kembali ke Roma, kata tradisinya.' }
      ],
      itinerary: [
        'Tiba, Piazza Navona, Pantheon, Trevi di malam hari.',
        'Colosseum, Forum Romanum, Bukit Palatino.',
        'Museum Vatikan, Kapel Sistina, Basilika Santo Petrus.',
        'Trastevere untuk makan siang, Spanish Steps, lalu pulang.'
      ],
      tips: [
        'Tiket Colosseum dan Museum Vatikan sebaiknya dipesan daring dengan slot waktu.',
        'Bahu dan lutut harus tertutup untuk masuk Basilika Santo Petrus.',
        'Air dari keran umum (nasone) aman diminum; bawa botol sendiri.'
      ],
      photo: { path: 'a/a9/The_majestic_Colosseum_in_Rome._%28Unsplash%29.jpg', w: 3257, by: 'Dennis van den Worm', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#d7b48f', '#b0865f', '#7a5a3e', '#c89f74'], sun: [320, 85], landmark: 'colosseum' }
    },
    {
      id: 'florence-toskana',
      name: 'Florence & Toskana',
      place: 'Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [43.7731, 11.2560],
      categories: ['budaya'],
      tagline: 'Kota kelahiran Renaisans dan perbukitan bergaris pohon cemara.',
      summary: 'Florence adalah museum terbuka: kubah Duomo karya Brunelleschi, patung David karya Michelangelo, dan galeri Uffizi. Di luar kota, Toskana menawarkan perbukitan bergelombang, kebun anggur, dan kota-kota abad pertengahan seperti Siena.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Perbukitan hijau di musim semi dan panen anggur di musim gugur.',
      days: [3, 5],
      gateway: 'Bandara Florence (FLR) atau Pisa (PSA)',
      access: 'Kereta cepat dari Roma ke Florence sekitar 1,5 jam. Untuk pedesaan Toskana seperti Val d’Orcia, sewa mobil atau ikut tur.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Duomo Florence', text: 'Naik ke puncak kubah untuk melihat atap-atap merah kota.' },
        { title: 'Uffizi dan Accademia', text: 'Botticelli, Leonardo, dan patung David yang asli.' },
        { title: 'Ponte Vecchio', text: 'Jembatan tua yang dipenuhi toko perhiasan di atas Sungai Arno.' },
        { title: 'Val d’Orcia dan Siena', text: 'Jalan berkelok di antara bukit dan pohon cemara, lalu alun-alun Piazza del Campo.' }
      ],
      itinerary: [
        'Tiba, Duomo, Ponte Vecchio, senja di Piazzale Michelangelo.',
        'Uffizi dan Galleria dell’Accademia.',
        'Perjalanan sehari ke Siena dan San Gimignano.',
        'Val d’Orcia dan kota kecil Pienza.',
        'Pisa dalam perjalanan pulang.'
      ],
      tips: [
        'Pesan slot naik kubah Duomo dan tiket Uffizi jauh hari.',
        'Pusat kota Florence adalah zona terbatas (ZTL); mobil sewaan yang masuk tanpa izin akan didenda.',
        'Bistecca alla fiorentina dijual per berat; tanyakan harganya sebelum memesan.'
      ],
      photo: { path: 'e/ec/Florence%2C_Italy_%28Unsplash_pRU-VnBVJMQ%29.jpg', w: 5059, by: 'Jonathan Körner', license: 'CC0' },
      scene: { type: 'toskana', palette: ['#f4c58f', '#fde8c8', '#fff4dc', '#b8a76a', '#8f9a4e', '#5f6e34', '#c56b3e'], sun: [90, 80] }
    },
    {
      id: 'venesia',
      name: 'Venesia',
      place: 'Veneto, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [45.4341, 12.3388],
      categories: ['budaya', 'kota'],
      tagline: 'Kota di atas laguna, kanal, dan gondola.',
      summary: 'Venesia dibangun di atas lebih dari seratus pulau kecil di laguna, dan sampai sekarang tidak ada mobil di dalamnya. Jalan utamanya adalah Canal Grande, dilalui bus air dan gondola, sementara gang-gang sempitnya membuka ke lapangan kecil, gereja, dan jembatan batu.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cuaca nyaman. November–Januari sering terjadi air pasang (acqua alta); Juli–Agustus panas dan padat.',
      days: [2, 3],
      gateway: 'Bandara Marco Polo, Venesia (VCE)',
      access: 'Dari bandara, kapal Alilaguna langsung ke kota atau bus ke Piazzale Roma sekitar 20 menit. Di kota, berjalan kaki dan naik vaporetto (bus air); tiket harian lebih hemat.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7500000 },
      highlights: [
        { title: 'Piazza San Marco', text: 'Basilika berkubah emas, Istana Doge, dan menara lonceng.' },
        { title: 'Canal Grande', text: 'Vaporetto jalur 1 melewati istana-istana di sepanjang kanal utama.' },
        { title: 'Burano dan Murano', text: 'Pulau rumah warna-warni dan pulau pembuat kaca.' },
        { title: 'Gondola', text: 'Naik gondola, atau traghetto murah untuk menyeberang Canal Grande.' }
      ],
      itinerary: [
        'Tiba, vaporetto di Canal Grande, Jembatan Rialto.',
        'Piazza San Marco dan Istana Doge pagi, sore tersesat di Dorsoduro.',
        'Burano dan Murano, lalu pulang.'
      ],
      tips: [
        'Pada hari-hari tertentu, pengunjung harian wajib membayar biaya masuk kota; tamu yang menginap dibebaskan tetapi tetap mendaftar. Cek aturan terbaru.',
        'Datang ke San Marco pagi sekali sebelum rombongan kapal pesiar tiba.',
        'Makan sedikit menjauh dari San Marco; harga di sekitarnya jauh lebih mahal.'
      ],
      photo: { path: '1/18/Lost_in_Venice_%28Unsplash%29.jpg', w: 5358, by: 'Riccardo Chiarini', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#f2c89a', '#fbe6cc', '#fff3dc', '#d9b48a', '#b06f4a', '#7a4a32', '#4f8f9a'], sun: [80, 70] }
    },
    {
      id: 'amalfi',
      name: 'Pantai Amalfi',
      place: 'Campania, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [40.6280, 14.4850],
      categories: ['pantai'],
      tagline: 'Desa warna-warni yang menempel di tebing di atas Laut Tirenia.',
      summary: 'Pesisir Amalfi adalah jalan berkelok di tebing curam, dengan desa-desa seperti Positano, Amalfi, dan Ravello yang menempel di lereng di atas laut biru. Hari-hari di sini diisi naik feri antardesa, berenang di teluk kecil, dan menikmati limun dari kebun lemon di teras.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Hangat tanpa keramaian puncak. Feri antardesa umumnya beroperasi April–Oktober; Juli–Agustus sangat padat.',
      days: [3, 4],
      gateway: 'Bandara Napoli (NAP)',
      access: 'Dari Napoli atau Sorrento, naik bus atau feri ke Positano dan Amalfi. Di musim ramai, feri lebih nyaman daripada bus yang macet di jalan tebing.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1700000, sedang: 3500000, nyaman: 8500000 },
      highlights: [
        { title: 'Positano', text: 'Rumah warna pastel bertingkat yang turun ke pantai berbatu.' },
        { title: 'Ravello', text: 'Desa di atas bukit dengan taman vila yang menghadap laut.' },
        { title: 'Jalur Dewa (Sentiero degli Dei)', text: 'Pendakian di punggung tebing dengan pemandangan pesisir.' },
        { title: 'Capri dan Pompeii', text: 'Perjalanan sehari ke pulau Capri, atau situs kota Romawi Pompeii di jalan pulang.' }
      ],
      itinerary: [
        'Tiba di Napoli, singgah di Pompeii, lanjut ke Positano.',
        'Positano pagi, feri ke Amalfi, sore ke Ravello.',
        'Jalur Dewa dari Agerola ke Positano.',
        'Kapal ke Capri, lalu kembali ke Napoli.'
      ],
      tips: [
        'Banyak tangga di setiap desa; bawa sepatu nyaman dan tas ringan.',
        'Mengemudi sendiri di jalan tebing ini menegangkan dan parkir sangat mahal.',
        'Pesan penginapan jauh hari untuk Mei–September.'
      ],
      photo: { path: '0/0e/Positano%2C_Italy_%28Unsplash%29.jpg', w: 4288, by: 'Yoosun Won', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#8fd0ea', '#e2f4f6', '#fff6dc', '#d9c49a', '#e0a06a', '#9a5a3a', '#1f8fbf'], sun: [300, 56] }
    },
    {
      id: 'milan',
      name: 'Milan',
      place: 'Lombardia, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [45.4642, 9.1900],
      categories: ['kota', 'budaya'],
      tagline: 'Katedral Gotik berpuncak ratusan menara, Perjamuan Terakhir, dan ibu kota mode.',
      summary: 'Milan adalah pusat bisnis dan mode Italia. Duomo di Milano, katedral Gotik raksasa dengan ratusan menara dan patung, bisa dinaiki hingga ke atapnya, dan Galleria Vittorio Emanuele II adalah pusat belanja beratap kaca tertua di dunia. Lukisan Perjamuan Terakhir karya Leonardo da Vinci ada di sebuah biara, dan kawasan Navigli ramai dengan kanal dan kafe di sore hari.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Sejuk dan cerah. Agustus banyak toko tutup; musim dingin berkabut.',
      days: [2, 3],
      gateway: 'Bandara Milan Malpensa (MXP) atau Linate (LIN)',
      access: 'Malpensa Express ke Milano Centrale atau Cadorna sekitar 50 menit. Metro dan trem menjangkau pusat kota.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Atap Duomo', text: 'Berjalan di antara menara marmer di atap katedral.' },
        { title: 'Perjamuan Terakhir', text: 'Lukisan dinding Leonardo da Vinci di Santa Maria delle Grazie.' },
        { title: 'Galleria Vittorio Emanuele II', text: 'Galeri belanja beratap kaca dan mozaik.' },
        { title: 'Navigli', text: 'Kanal dengan kafe dan pasar barang antik.' }
      ],
      itinerary: [
        'Tiba, Duomo dan Galleria.',
        'Perjamuan Terakhir, Kastel Sforza, dan Brera.',
        'Navigli atau perjalanan sehari ke Danau Como.'
      ],
      tips: [
        'Tiket Perjamuan Terakhir habis berminggu-minggu sebelumnya; pesan begitu jadwal dibuka.',
        'Milan adalah gerbang ke danau-danau Italia utara dan Swiss.',
        'Waspadai penjual gelang dan biji jagung burung di depan Duomo.'
      ],
      photo: { path: 'f/f8/Milano%2C_Duomo%2C_2016-06_CN-04.jpg', w: 3340, by: 'Steffen Schmitz', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#c8c4bc', '#7d7f8c', '#4a4c58', '#8a9aa8'], sun: [300, 64] }
    },
    {
      id: 'danau-como',
      name: 'Danau Como',
      place: 'Lombardia, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [45.9853, 9.2577],
      categories: ['danau', 'gunung'],
      tagline: 'Vila-vila elegan, desa berwarna di tepi danau, dan pegunungan Alpen di belakangnya.',
      summary: 'Danau Como berbentuk huruf Y terbalik di kaki Pegunungan Alpen, dikelilingi vila-vila bangsawan dengan taman indah dan desa-desa berwarna seperti Bellagio dan Varenna. Feri menghubungkan desa-desa itu, dan Villa del Balbianello serta Villa Carlotta terbuka untuk umum. Udara sejuk dan pemandangannya membuat danau ini favorit sejak zaman Romawi.',
      bestTime: 'April–Juni, September',
      bestTimeNote: 'Taman berbunga di musim semi. Juli–Agustus ramai; banyak feri dan vila tutup November–Maret.',
      days: [2, 3],
      gateway: 'Bandara Milan Malpensa (MXP)',
      access: 'Kereta dari Milano Centrale ke Varenna sekitar 1 jam, atau ke kota Como sekitar 40 menit. Feri antar-desa di danau.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2800000, nyaman: 7000000 },
      highlights: [
        { title: 'Bellagio', text: 'Desa di ujung semenanjung, disebut mutiara Danau Como.' },
        { title: 'Varenna', text: 'Desa berwarna dengan jalan setapak tepi danau.' },
        { title: 'Villa del Balbianello', text: 'Vila dengan taman teras di tanjung danau.' },
        { title: 'Funikular Brunate', text: 'Kereta kabel dari kota Como ke titik pandang.' }
      ],
      itinerary: [
        'Kereta ke Varenna, feri ke Bellagio.',
        'Villa Carlotta dan Villa del Balbianello.',
        'Kota Como dan funikular Brunate, lalu kembali ke Milan.'
      ],
      tips: [
        'Menginap di Varenna atau Bellagio untuk suasana tenang setelah rombongan pulang.',
        'Beli tiket feri harian bila berpindah-pindah desa.',
        'Danau Como bisa dikunjungi sehari dari Milan.'
      ],
      photo: { path: 'a/a2/Bellagio_-_DSC02562.JPG', w: 4320, by: 'Daderot', license: 'Domain publik' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#7f9a8a', '#5f7a5a', '#3a5236', '#3f8fb0'], sun: [300, 56] }
    },
    {
      id: 'cinque-terre',
      name: 'Cinque Terre',
      place: 'Liguria, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [44.1270, 9.7100],
      categories: ['pantai', 'budaya'],
      tagline: 'Lima desa nelayan berwarna yang menempel di tebing laut.',
      summary: 'Cinque Terre adalah lima desa, Monterosso, Vernazza, Corniglia, Manarola, dan Riomaggiore, yang dibangun di tebing curam di pesisir Liguria. Rumah-rumah berwarna menumpuk di atas pelabuhan kecil, dikelilingi kebun anggur teras. Jalur pendakian di tebing dan kereta lokal menghubungkan kelimanya, dan seluruh kawasan ini taman nasional serta Warisan Dunia.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan jalur terbuka. Juli–Agustus sangat ramai; musim dingin banyak usaha tutup.',
      days: [2, 3],
      gateway: 'Bandara Pisa (PSA) atau Genoa (GOA)',
      access: 'Kereta dari Pisa ke La Spezia sekitar 1 jam 15 menit, lalu kereta Cinque Terre Express ke kelima desa. Mobil tidak praktis.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Manarola senja', text: 'Rumah berwarna di tebing yang menyala saat matahari terbenam.' },
        { title: 'Jalur Biru Sentiero Azzurro', text: 'Jalur tebing yang menghubungkan desa-desa.' },
        { title: 'Vernazza', text: 'Pelabuhan kecil dengan menara kastel tua.' },
        { title: 'Pantai Monterosso', text: 'Satu-satunya pantai pasir yang cukup luas di Cinque Terre.' }
      ],
      itinerary: [
        'Tiba di La Spezia, sore di Riomaggiore dan Manarola.',
        'Mendaki Vernazza–Monterosso, berenang di Monterosso.',
        'Corniglia atau Portovenere, lalu lanjut.'
      ],
      tips: [
        'Beli Cinque Terre Card untuk kereta dan jalur pendakian.',
        'Beberapa ruas jalur ditutup karena longsor; cek status terbaru.',
        'Menginap di La Spezia lebih murah dan tetap dekat.'
      ],
      photo: { path: '4/4e/Manarola_seen_from_Corniglia.jpg', w: 2816, by: 'Tangopaso', license: 'Domain publik' },
      scene: { type: 'lisbon', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#6f8a5a', '#3f6a8a', '#8a5a3a', '#2f7fb8'], sun: [300, 60], bridge: false, tram: false }
    },
    {
      id: 'dolomit',
      name: 'Dolomit',
      place: 'Trentino-Tirol Selatan, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [46.5405, 11.8986],
      categories: ['gunung', 'danau'],
      tagline: 'Menara batu pucat yang memerah saat senja, padang rumput, dan danau hijau.',
      summary: 'Dolomit adalah pegunungan batu kapur di timur laut Italia dengan menara dan dinding batu pucat yang berubah merah muda saat matahari terbenam, fenomena yang disebut enrosadira. Tre Cime di Lavaredo, padang Seceda, dan Alpe di Siusi adalah tujuan pendakian terkenal, Danau Braies memantulkan tebing di air hijau toska, dan musim dingin berubah menjadi kawasan ski Dolomiti Superski.',
      bestTime: 'Juni–September, Desember–Maret',
      bestTimeNote: 'Musim panas untuk mendaki dengan kereta gantung beroperasi; musim dingin untuk ski.',
      days: [4, 6],
      gateway: 'Bandara Venesia (VCE), Innsbruck (INN), atau Bolzano (BZO)',
      access: 'Bus atau mobil dari Venesia ke Cortina d’Ampezzo sekitar 2,5 jam. Sewa mobil paling praktis; bus regional dan kereta gantung menjangkau titik utama.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2900000, nyaman: 6500000 },
      highlights: [
        { title: 'Tre Cime di Lavaredo', text: 'Jalur melingkar di kaki tiga menara batu ikonik.' },
        { title: 'Danau Braies', text: 'Danau hijau toska dengan perahu kayu di bawah tebing.' },
        { title: 'Seceda', text: 'Punggung bukit bergerigi di atas padang rumput hijau.' },
        { title: 'Alpe di Siusi', text: 'Padang rumput dataran tinggi terluas di Eropa.' }
      ],
      itinerary: [
        'Tiba di Cortina d’Ampezzo.',
        'Tre Cime di Lavaredo.',
        'Danau Braies dan Danau Misurina.',
        'Pindah ke Val Gardena, kereta gantung Seceda.',
        'Alpe di Siusi.',
        'Pulang.'
      ],
      tips: [
        'Jalan ke Tre Cime dan Danau Braies dibatasi di musim panas; pesan akses lebih dulu.',
        'Tirol Selatan berbahasa Jerman dan Italia; nama tempat sering ada dua versi.',
        'Cuaca berubah cepat; bawa jaket hujan meski cerah.'
      ],
      photo: { path: 'c/c1/Dolomites%2C_Monte_Piana%2C_Italy_%28Unsplash%29.jpg', w: 4288, by: 'Michal Kmeť', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#d9c8b8', '#6f8a6a', '#3f5a42', '#9fc3d6'], sun: [300, 56], chalet: true }
    },
    {
      id: 'napoli',
      name: 'Napoli & Pompeii',
      place: 'Campania, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [40.8518, 14.2681],
      categories: ['kota', 'budaya'],
      tagline: 'Kota pizza yang riuh di bawah Vesuvius dan kota Romawi yang membeku dalam abu.',
      summary: 'Napoli adalah kota yang hidup, berantakan, dan penuh karakter, tempat lahirnya pizza. Pusat kotanya Warisan Dunia, dengan jalan-jalan sempit Spaccanapoli, gereja barok, dan terowongan bawah tanah Yunani-Romawi. Gunung Vesuvius menjulang di teluk, dan di kakinya, reruntuhan Pompeii dan Herculaneum yang terkubur letusan tahun 79 menunjukkan kehidupan kota Romawi secara utuh.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman untuk berjalan di Pompeii. Juli–Agustus terik.',
      days: [2, 3],
      gateway: 'Bandara Napoli Capodichino (NAP)',
      access: 'Kereta cepat dari Roma sekitar 1 jam 10 menit. Kereta Circumvesuviana dari Napoli ke Pompeii sekitar 35 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Pompeii', text: 'Kota Romawi lengkap dengan jalan, rumah, lukisan dinding, dan cetakan korban.' },
        { title: 'Gunung Vesuvius', text: 'Mendaki ke bibir kawah gunung api yang mengubur Pompeii.' },
        { title: 'Pizza Napoli', text: 'Pizza margherita di pizzeria-pizzeria bersejarah.' },
        { title: 'Napoli Sotterranea', text: 'Lorong dan waduk bawah tanah berusia 2.000 tahun.' }
      ],
      itinerary: [
        'Tiba, Spaccanapoli dan pizza.',
        'Pompeii dan Vesuvius.',
        'Museum Arkeologi Nasional dan Napoli Sotterranea, lalu lanjut ke Amalfi.'
      ],
      tips: [
        'Waspadai pencopet di kereta Circumvesuviana dan kawasan ramai.',
        'Bawa air dan topi di Pompeii; situsnya luas dan minim teduh.',
        'Napoli adalah gerbang ke Pantai Amalfi dan Capri.'
      ],
      photo: { path: 'f/f6/Naples_and_Vesuvius_%2825251728626%29.jpg', w: 5152, by: 'Carlo Raso', license: 'Domain publik' },
      scene: { type: 'gunung', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#9a8a7a', '#6a5a4a', '#e8b48a', '#3f8fb0'], sun: [300, 64] }
    },
    {
      id: 'sisilia',
      name: 'Sisilia',
      place: 'Italia Selatan',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [38.1157, 13.3615],
      categories: ['budaya', 'pantai', 'gunung'],
      tagline: 'Kuil Yunani, mozaik Arab-Norman, Gunung Etna, dan pantai biru.',
      summary: 'Sisilia, pulau terbesar di Laut Tengah, adalah persimpangan peradaban Yunani, Romawi, Arab, dan Norman. Palermo punya kapel bermozaik emas dan pasar jalanan yang riuh, Lembah Kuil di Agrigento menyimpan kuil Yunani paling utuh di luar Yunani, dan Taormina bertengger di atas laut dengan pemandangan Gunung Etna, gunung api aktif tertinggi di Eropa.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan laut nyaman. Juli–Agustus sangat panas.',
      days: [5, 7],
      gateway: 'Bandara Palermo (PMO) atau Catania (CTA)',
      access: 'Penerbangan domestik dari Roma atau Milan sekitar 1–1,5 jam. Sewa mobil untuk menjelajah pulau; bus antar kota juga tersedia.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Lembah Kuil Agrigento', text: 'Kuil-kuil Yunani di atas bukit menghadap laut.' },
        { title: 'Gunung Etna', text: 'Kereta gantung dan jip ke kawah di lereng gunung api aktif.' },
        { title: 'Taormina', text: 'Kota di atas tebing dengan teater Yunani kuno.' },
        { title: 'Palermo Arab-Norman', text: 'Kapel Palatina dan Katedral Monreale bermozaik emas.' }
      ],
      itinerary: [
        'Tiba di Palermo, pasar Ballarò dan katedral.',
        'Monreale dan Cefalù.',
        'Ke Agrigento, Lembah Kuil saat senja.',
        'Villa Romana del Casale dan Siracusa.',
        'Ortigia di Siracusa.',
        'Taormina.',
        'Gunung Etna, pulang dari Catania.'
      ],
      tips: [
        'Coba arancini dan cannoli; banyak versi tanpa daging.',
        'Kunjungan ke kawah puncak Etna wajib bersama pemandu resmi.',
        'Jalan di desa-desa sempit; pilih mobil kecil.'
      ],
      photo: { path: '1/1a/Spiaggia_Mazzar%C3%B2_Taormina.jpg', w: 4032, by: 'Davidemara', license: 'CC0' },
      scene: { type: 'toskana', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#d7b48f', '#b0865f', '#7a8a4a', '#c89f74'], sun: [300, 70], village: false }
    },
    {
      id: 'sardinia',
      name: 'Sardinia',
      place: 'Italia (Laut Tengah)',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [39.2238, 9.1217],
      categories: ['pantai', 'laut'],
      tagline: 'Pantai seputih Karibia, menara batu kuno, dan teluk tersembunyi.',
      summary: 'Sardinia punya beberapa pantai terindah di Eropa, dengan air toska dan pasir putih di Costa Smeralda, Kepulauan La Maddalena, dan Teluk Orosei yang hanya bisa dicapai dengan perahu atau pendakian. Di pedalaman, ribuan nuraghe, menara batu dari Zaman Perunggu, tersebar di perbukitan, dan budaya Sardinia punya bahasa serta masakan sendiri.',
      bestTime: 'Juni, September',
      bestTimeNote: 'Laut hangat tanpa keramaian Agustus. Juli–Agustus sangat ramai dan mahal.',
      days: [5, 7],
      gateway: 'Bandara Cagliari (CAG), Olbia (OLB), atau Alghero (AHO)',
      access: 'Penerbangan dari Roma atau Milan sekitar 1 jam, atau feri dari Livorno, Genoa, dan Civitavecchia. Sewa mobil hampir wajib.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2700000, nyaman: 6500000 },
      highlights: [
        { title: 'Kepulauan La Maddalena', text: 'Perahu ke pulau-pulau berpasir putih dan berair toska.' },
        { title: 'Cala Goloritzé', text: 'Teluk dengan menara batu di Teluk Orosei.' },
        { title: 'Su Nuraxi', text: 'Kompleks nuraghe terbesar, Situs Warisan Dunia.' },
        { title: 'Alghero', text: 'Kota bertembok dengan pengaruh Katalan dan matahari terbenam.' }
      ],
      itinerary: [
        'Tiba di Olbia, pantai Costa Smeralda.',
        'Tur perahu La Maddalena.',
        'Ke Cala Gonone, perahu di Teluk Orosei.',
        'Pendakian Cala Goloritzé.',
        'Su Nuraxi dan Cagliari.',
        'Cagliari dan Pantai Poetto.',
        'Pulang.'
      ],
      tips: [
        'Beberapa pantai dibatasi jumlah pengunjung dan perlu reservasi.',
        'Mengambil pasir dari pantai Sardinia dilarang dan didenda.',
        'Jarak antar wilayah cukup jauh; jangan terlalu banyak berpindah.'
      ],
      photo: { path: '0/0b/Fiume2.jpg', w: 1656, by: 'Marcozampini', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8fd3ee', '#e2f6f6', '#fff6da', '#9a8a6a', '#45c3c9', '#fbf8f0', '#1fb0c8'], sun: [300, 52], peak: true, palms: false, dhow: false }
    },
    {
      id: 'puglia',
      name: 'Puglia',
      place: 'Italia Selatan',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [40.7826, 17.2373],
      categories: ['budaya', 'pantai'],
      tagline: 'Rumah trulli beratap kerucut, kota putih, dan pantai di tumit sepatu Italia.',
      summary: 'Puglia di tumit sepatu Italia terkenal dengan trulli, rumah batu putih beratap kerucut di Alberobello yang menjadi Warisan Dunia. Kota-kota putih seperti Ostuni dan Locorotondo bertengger di bukit di antara kebun zaitun, Polignano a Mare berdiri di atas tebing laut, dan Lecce disebut Florence dari Selatan karena gereja-gereja baroknya.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Hangat dan nyaman. Agustus ramai wisatawan domestik.',
      days: [3, 5],
      gateway: 'Bandara Bari (BRI) atau Brindisi (BDS)',
      access: 'Penerbangan domestik dari Roma atau Milan, atau kereta cepat dari Roma ke Bari sekitar 4 jam. Sewa mobil paling praktis; kereta lokal ke Alberobello dan Polignano.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Alberobello', text: 'Ribuan rumah trulli beratap kerucut di dua bukit.' },
        { title: 'Polignano a Mare', text: 'Kota tua di atas tebing dengan pantai di antara tebing.' },
        { title: 'Ostuni', text: 'Kota putih di puncak bukit di antara kebun zaitun.' },
        { title: 'Lecce', text: 'Gereja barok berukir batu kekuningan.' }
      ],
      itinerary: [
        'Tiba di Bari, Bari Vecchia.',
        'Polignano a Mare dan Alberobello.',
        'Locorotondo dan Ostuni.',
        'Lecce.',
        'Pulang.'
      ],
      tips: [
        'Menginap semalam di trullo adalah pengalaman khas Puglia.',
        'Coba orecchiette dengan sayur lobak dan burrata.',
        'Banyak toko tutup di siang hari untuk istirahat.'
      ],
      photo: { path: '0/0a/Alba_Di_Polignano.jpg', w: 7952, by: 'Gianluca972', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#f6f2ea', '#c8c0b0', '#8a9a7a', '#2f8fc4'], sun: [300, 64] }
    },
    {
      id: 'verona-garda',
      name: 'Verona & Danau Garda',
      place: 'Veneto, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [45.4384, 10.9916],
      categories: ['kota', 'budaya', 'danau'],
      tagline: 'Arena Romawi, balkon Juliet, dan danau terbesar Italia.',
      summary: 'Verona adalah kota Romeo dan Juliet karya Shakespeare, dengan kota tua bata merah, arena Romawi yang masih dipakai untuk opera di musim panas, dan jembatan-jembatan di Sungai Adige. Setengah jam ke barat, Danau Garda, danau terbesar di Italia, dikelilingi kota-kota seperti Sirmione dengan kastel di atas air, Malcesine, dan Riva del Garda di kaki pegunungan.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Festival opera Arena di Verona Juni–September. Danau Garda paling hidup di musim panas.',
      days: [2, 4],
      gateway: 'Bandara Verona Villafranca (VRN)',
      access: 'Kereta cepat dari Milan atau Venesia ke Verona sekitar 1–1,5 jam. Bus atau kereta ke Desenzano dan Peschiera di Danau Garda, lalu feri.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Arena di Verona', text: 'Amfiteater Romawi dengan pertunjukan opera di malam musim panas.' },
        { title: 'Casa di Giulietta', text: 'Rumah dengan balkon yang dikaitkan dengan kisah Juliet.' },
        { title: 'Sirmione', text: 'Kota di semenanjung dengan kastel Scaliger dan pemandian air panas.' },
        { title: 'Malcesine dan Monte Baldo', text: 'Kereta gantung berputar ke puncak di atas danau.' }
      ],
      itinerary: [
        'Tiba di Verona, Arena dan kota tua.',
        'Castel San Pietro, lalu ke Sirmione.',
        'Feri ke Malcesine, Monte Baldo.',
        'Pulang atau lanjut ke Dolomit.'
      ],
      tips: [
        'Verona Card mencakup banyak situs dan menghemat biaya.',
        'Rumah Juliet sangat padat; datang pagi atau lihat saja dari halaman.',
        'Verona terletak di antara Milan dan Venesia, mudah disinggahi.'
      ],
      photo: { path: 'c/c5/Aceras_de_Sirmione_05.jpg', w: 5184, by: 'Álvaro de la Paz Franco', license: 'CC0' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#a89a7a', '#6f7a5a', '#4a5236', '#3f8fb0'], sun: [300, 60] }
    },
    {
      id: 'bologna',
      name: 'Bologna',
      place: 'Emilia-Romagna, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [44.4949, 11.3426],
      categories: ['kota', 'budaya'],
      tagline: 'Kota serambi berbata merah, universitas tertua di dunia, dan pasta asli.',
      summary: 'Bologna adalah kota berbata merah dengan 62 km serambi beratap yang melindungi pejalan kaki dari hujan dan panas, kini Warisan Dunia. Universitasnya tertua di dunia Barat, Dua Menara miring menjulang di pusat kota, dan Emilia-Romagna adalah daerah asal tagliatelle, parmigiano, dan cuka balsamico. Modena dan Parma hanya setengah jam dengan kereta.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cuaca nyaman. Musim panas panas dan lembap; musim dingin berkabut.',
      days: [2, 3],
      gateway: 'Bandara Bologna Guglielmo Marconi (BLQ)',
      access: 'Kereta cepat dari Milan sekitar 1 jam, dari Florence sekitar 35 menit. Marconi Express dari bandara ke stasiun sekitar 7 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Serambi Bologna', text: 'Berjalan di bawah serambi, termasuk 666 lengkung ke San Luca.' },
        { title: 'Dua Menara', text: 'Menara Asinelli dan Garisenda di pusat kota.' },
        { title: 'Quadrilatero', text: 'Pasar tua dengan toko keju, pasta segar, dan delikatesen.' },
        { title: 'Modena dan Parma', text: 'Kota balsamico dan parmigiano, setengah jam dengan kereta.' }
      ],
      itinerary: [
        'Tiba, Piazza Maggiore, Quadrilatero, dan kelas memasak pasta.',
        'Jalan serambi ke Santuario di San Luca.',
        'Modena atau Parma, lalu lanjut.'
      ],
      tips: [
        'Tagliatelle al ragù berbahan daging sapi, sering dicampur babi; tanyakan.',
        'Bologna adalah basis hemat untuk menjelajahi Italia utara karena letaknya di simpul kereta.',
        'Menara Asinelli wajib pesan slot naik.'
      ],
      photo: { path: 'e/e9/March_2009_Bologna_4.jpg', w: 3072, by: 'Syced', license: 'CC0' },
      scene: { type: 'toskana', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#c8865a', '#a0603a', '#7a8a4a', '#c89f74'], sun: [80, 70] }
    },
    {
      id: 'pisa-lucca',
      name: 'Pisa & Lucca',
      place: 'Toskana, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [43.7230, 10.3966],
      categories: ['budaya', 'kota'],
      tagline: 'Menara Miring yang terkenal dan kota bertembok yang dikelilingi jalur sepeda.',
      summary: 'Pisa terkenal di seluruh dunia karena Menara Miringnya, yang berdiri di Piazza dei Miracoli bersama katedral dan baptisteri marmer putih. Hanya 30 menit dengan kereta, Lucca adalah kota tua yang dikelilingi tembok Renaisans utuh selebar jalan, kini menjadi taman dan jalur sepeda di atas kota, dengan alun-alun berbentuk oval bekas amfiteater Romawi.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus ramai rombongan tur.',
      days: [1, 2],
      gateway: 'Bandara Pisa (PSA)',
      access: 'PisaMover dari bandara ke stasiun Pisa Centrale sekitar 5 menit. Kereta Pisa–Lucca sekitar 30 menit; Florence sekitar 1 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Menara Miring Pisa', text: 'Naik 251 anak tangga ke puncak menara yang miring.' },
        { title: 'Piazza dei Miracoli', text: 'Katedral, baptisteri, dan pemakaman marmer di halaman rumput.' },
        { title: 'Tembok Lucca', text: 'Bersepeda di atas tembok kota sepanjang 4 km.' },
        { title: 'Piazza dell’Anfiteatro', text: 'Alun-alun oval di atas bekas amfiteater Romawi.' }
      ],
      itinerary: [
        'Tiba di Pisa, Piazza dei Miracoli dan naik menara.',
        'Kereta ke Lucca, bersepeda di tembok, lalu lanjut ke Florence.'
      ],
      tips: [
        'Tiket naik menara memakai slot waktu; pesan daring.',
        'Pisa sering hanya disinggahi setengah hari; Lucca layak diinapi.',
        'Waspadai pedagang suvenir dan pencopet di sekitar menara.'
      ],
      photo: { path: '4/42/Piazza_dei_Miracoli_%28Pisa%29_2023.jpg', w: 10153, by: 'PaestumPaestum', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e8e0d0', '#b8a88a', '#6a8a4a', '#d9b48a'], sun: [300, 64] }
    },
    {
      id: 'matera',
      name: 'Matera',
      place: 'Basilicata, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
      coords: [40.6664, 16.6043],
      categories: ['budaya'],
      tagline: 'Kota gua yang dihuni sejak zaman prasejarah, menyala di malam hari.',
      summary: 'Matera adalah salah satu kota tertua yang terus dihuni di dunia. Sassi, kawasan rumah gua yang dipahat di tebing ngarai, dulu dianggap kawasan kumuh dan dikosongkan, tetapi kini menjadi Warisan Dunia dengan hotel gua, restoran, dan gereja batu berlukis. Saat malam, lampu-lampu Sassi membuat kota ini tampak seperti lukisan.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Sejuk dan nyaman untuk mendaki tangga-tangga Sassi. Musim panas terik.',
      days: [1, 2],
      gateway: 'Bandara Bari (BRI)',
      access: 'Kereta Ferrovie Appulo Lucane dari Bari sekitar 1,5 jam, atau bus sekitar 1 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Sasso Caveoso dan Sasso Barisano', text: 'Dua kawasan rumah gua bertingkat di tebing.' },
        { title: 'Gereja batu', text: 'Gereja yang dipahat di batu dengan lukisan dinding kuno.' },
        { title: 'Belvedere Murgia Timone', text: 'Titik pandang Sassi dari seberang ngarai.' },
        { title: 'Menginap di gua', text: 'Hotel di dalam rumah gua yang direnovasi.' }
      ],
      itinerary: [
        'Tiba dari Bari, jelajah Sassi hingga malam.',
        'Gereja batu dan Murgia Timone, lalu kembali ke Bari.'
      ],
      tips: [
        'Banyak tangga dan jalan berbatu; pakai sepatu nyaman.',
        'Menginap semalam untuk melihat Sassi berlampu.',
        'Matera mudah digabung dengan perjalanan ke Puglia.'
      ],
      photo: { path: 'd/de/Church_of_Saint_Peter_%27Barisano%27_Matera_Italy.jpg', w: 1617, by: 'Hollowayvideo', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#f2c9a0', '#fbe6d0', '#fff3dc', '#b8a27e', '#8a7a5e', '#9a8466', '#c8b08a'], sun: [80, 64], bridge: false, tram: false, houses: ['#d8c4a0', '#c9b28a', '#e3d2b2', '#bfa57e', '#d1bb94', '#b49a72', '#e8dac0'] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
