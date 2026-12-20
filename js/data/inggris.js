/* Destinasi di Inggris. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var UK = 'Perlu visa kunjungan Inggris (Standard Visitor) yang diajukan sebelum berangkat. Inggris tidak termasuk Schengen.';
  var TRANSIT = 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam';

  TRAVEL.add([
    {
      id: 'london',
      name: 'London',
      place: 'Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [51.5007, -0.1246],
      categories: ['kota', 'budaya'],
      tagline: 'Istana, museum gratis, dan pasar di sepanjang Sungai Thames.',
      summary: 'London memadukan sejarah kerajaan berabad-abad dengan kota multikultural yang modern. Banyak museum nasionalnya gratis, taman-tamannya luas, dan setiap distrik punya pasar serta kuliner dari seluruh dunia.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan relatif hangat. Hujan bisa turun kapan saja.',
      days: [4, 5],
      gateway: 'Bandara Heathrow (LHR)',
      access: 'Elizabeth line atau Piccadilly line dari Heathrow ke pusat kota. Kartu bank contactless bisa langsung dipakai untuk Tube dan bus.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8500000 },
      highlights: [
        { title: 'Westminster', text: 'Big Ben, Gedung Parlemen, dan Westminster Abbey di tepi Thames.' },
        { title: 'British Museum', text: 'Koleksi sejarah dunia, masuk gratis.' },
        { title: 'Tower of London', text: 'Benteng berusia hampir seribu tahun tempat permata mahkota disimpan.' },
        { title: 'Borough Market', text: 'Pasar makanan tertua di London, dekat Tower Bridge.' }
      ],
      itinerary: [
        'Tiba, jalan di South Bank dari London Eye ke Tower Bridge.',
        'Westminster, Buckingham Palace, St James’s Park.',
        'British Museum, Covent Garden, malam teater di West End.',
        'Tower of London dan Borough Market.',
        'Camden atau Notting Hill, lalu pulang.'
      ],
      tips: [
        'Museum nasional seperti British Museum, National Gallery, dan Natural History Museum gratis.',
        'Berdiri di sisi kanan eskalator Tube.',
        'Selalu bawa payung lipat atau jaket tahan air.'
      ],
      photo: { path: '7/7f/Parliament_and_Big_Ben_%28Unsplash%29.jpg', w: 5009, by: 'Marcin Nowak', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#a7acb4', '#6b6f7a', '#3f434d', '#6f8394'], sun: [80, 70], landmark: 'bigben', water: true }
    },
    {
      id: 'skotlandia',
      name: 'Edinburgh & Highlands',
      place: 'Skotlandia, Britania Raya',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [55.9533, -3.1883],
      categories: ['kota', 'gunung', 'danau'],
      tagline: 'Kastel di atas batu vulkanik, lembah berkabut, dan danau panjang.',
      summary: 'Edinburgh dibangun di sekitar kastel di atas batu vulkanik, dengan kota tua abad pertengahan di satu sisi dan kota baru Georgia di sisi lain. Ke utara, Dataran Tinggi Skotlandia menawarkan lembah sunyi seperti Glencoe, Loch Ness, dan Pulau Skye.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan relatif hangat. Agustus ada festival Edinburgh, sehingga hotel penuh dan mahal.',
      days: [5, 6],
      gateway: 'Bandara Edinburgh (EDI)',
      access: 'Trem dari bandara ke pusat kota sekitar 30 menit. Ke Highlands, ikut tur beberapa hari atau sewa mobil (setir kanan, lajur kiri). Kereta Edinburgh–Inverness sekitar 3,5 jam.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 7500000 },
      highlights: [
        { title: 'Kastel Edinburgh dan Royal Mile', text: 'Kastel di puncak batu dan jalan tua yang menurun ke Istana Holyrood.' },
        { title: 'Arthur\'s Seat', text: 'Bukit bekas gunung api di tengah kota, didaki dalam satu jam.' },
        { title: 'Glencoe', text: 'Lembah dramatis yang diapit pegunungan di Highlands barat.' },
        { title: 'Pulau Skye', text: 'Tebing, air terjun, dan formasi batu seperti Old Man of Storr.' }
      ],
      itinerary: [
        'Tiba, Royal Mile dan Kastel Edinburgh.',
        'Arthur\'s Seat pagi, kota baru dan Calton Hill sore.',
        'Ke Highlands lewat Glencoe, menginap di Fort William.',
        'Viaduk Glenfinnan, lanjut ke Pulau Skye.',
        'Skye seharian.',
        'Lewat Loch Ness kembali ke Edinburgh atau Inverness.'
      ],
      tips: [
        'Cuaca berubah cepat; bawa jaket tahan air dan lapisan hangat bahkan di musim panas.',
        'Di Highlands musim panas ada serangga kecil penggigit (midges); bawa obat nyamuk.',
        'Jalan di Highlands sering satu lajur dengan tempat menepi; mengemudi pelan dan sabar.'
      ],
      photo: { path: '2/23/Eilean_Donan.jpg', w: 2272, by: 'Bigar', license: 'Domain publik' },
      scene: { type: 'danau', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#7f8f7a', '#55684f', '#35463a', '#6f8394'], sun: [80, 70] }
    },
    {
      id: 'cotswolds',
      name: 'Cotswolds',
      place: 'Inggris Selatan',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [51.8330, -1.8433],
      categories: ['budaya'],
      tagline: 'Desa-desa batu madu, pondok beratap jerami, dan perbukitan hijau.',
      summary: 'Cotswolds adalah kawasan perbukitan di Inggris selatan yang dipenuhi desa-desa dari batu kapur berwarna madu. Bibury dengan deretan pondok Arlington Row, Castle Combe yang seolah tak berubah sejak abad pertengahan, dan Bourton-on-the-Water dengan jembatan rendahnya adalah gambaran pedesaan Inggris yang klasik. Jalur jalan kaki menghubungkan desa-desa itu melewati padang rumput dan domba.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan taman berbunga. Musim gugur juga indah; musim dingin sepi dan basah.',
      days: [2, 3],
      gateway: 'Bandara London Heathrow (LHR)',
      access: 'Kereta dari London Paddington ke Moreton-in-Marsh atau Kemble sekitar 1,5 jam. Sewa mobil atau ikut tur untuk berpindah antar desa; bus lokal jarang.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Bibury', text: 'Arlington Row, deretan pondok penenun abad ke-17.' },
        { title: 'Castle Combe', text: 'Desa batu di lembah yang sering disebut terindah di Inggris.' },
        { title: 'Bourton-on-the-Water', text: 'Desa dengan sungai dangkal dan jembatan batu rendah.' },
        { title: 'Istana Blenheim', text: 'Istana barok tempat kelahiran Winston Churchill.' }
      ],
      itinerary: [
        'Kereta dari London, Bourton-on-the-Water dan Stow-on-the-Wold.',
        'Bibury, Castle Combe, dan Lacock.',
        'Istana Blenheim atau Oxford, lalu kembali ke London.'
      ],
      tips: [
        'Menyetir di sisi kiri jalan dan jalan desa sangat sempit.',
        'Pub desa adalah tempat makan utama; menu ikan dan sayur selalu ada.',
        'Pesan penginapan di desa jauh hari untuk akhir pekan musim panas.'
      ],
      photo: { path: '6/6f/Arlington_Row_Bibury.jpg', w: 4113, by: 'Saffron Blaze', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'toskana', palette: ['#b9cfe4', '#e8eef4', '#fff6e4', '#e0c08a', '#7f9a5a', '#4f6a42', '#c8a86a'], sun: [300, 60], village: false }
    },
    {
      id: 'bath-stonehenge',
      name: 'Bath & Stonehenge',
      place: 'Inggris Barat Daya',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [51.3811, -2.3590],
      categories: ['budaya', 'kota'],
      tagline: 'Pemandian Romawi, deretan rumah Georgia, dan lingkaran batu prasejarah.',
      summary: 'Bath adalah kota Warisan Dunia dengan pemandian Romawi berusia 2.000 tahun yang masih dialiri air panas alami, dan deretan rumah Georgia berbatu madu seperti Royal Crescent yang melengkung. Satu jam ke tenggara, Stonehenge adalah lingkaran batu raksasa dari zaman Neolitikum yang masih menyimpan banyak misteri.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang. Saat titik balik matahari Juni, Stonehenge dibuka untuk perayaan fajar.',
      days: [2, 2],
      gateway: 'Bandara London Heathrow (LHR) atau Bristol (BRS)',
      access: 'Kereta dari London Paddington ke Bath sekitar 1,5 jam. Tur bus dari Bath ke Stonehenge sekitar 1 jam.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6500000 },
      highlights: [
        { title: 'Pemandian Romawi', text: 'Kompleks pemandian kuno dengan kolam hijau dan museum.' },
        { title: 'Royal Crescent', text: 'Tiga puluh rumah Georgia yang membentuk setengah lingkaran.' },
        { title: 'Stonehenge', text: 'Lingkaran batu prasejarah di padang Salisbury.' },
        { title: 'Thermae Bath Spa', text: 'Berendam di kolam air panas di atap dengan pemandangan kota.' }
      ],
      itinerary: [
        'Kereta ke Bath, Pemandian Romawi, Abbey, dan Royal Crescent.',
        'Stonehenge pagi, lalu kembali ke London.'
      ],
      tips: [
        'Beli tiket Stonehenge dengan slot waktu secara daring.',
        'Air di Pemandian Romawi tidak boleh disentuh; berendamlah di Thermae Bath Spa.',
        'Bath bisa dikunjungi sehari dari London, tetapi menginap lebih santai.'
      ],
      photo: { path: '7/70/Bath_%282023-06-18%29_090.jpg', w: 5568, by: 'Simon Cobb', license: 'CC0' },
      scene: { type: 'toskana', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#c8b08a', '#7f8f6a', '#55684f', '#a89a7a'], sun: [80, 64], village: false }
    },
    {
      id: 'lake-district',
      name: 'Lake District',
      place: 'Cumbria, Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [54.4609, -3.0886],
      categories: ['danau', 'gunung'],
      tagline: 'Danau-danau di antara bukit batu, desa pondok, dan dunia Beatrix Potter.',
      summary: 'Lake District adalah taman nasional di barat laut Inggris dengan danau-danau panjang di antara bukit yang disebut fell, termasuk Scafell Pike, puncak tertinggi Inggris. Penyair William Wordsworth dan pengarang Beatrix Potter tinggal di sini, dan desa-desa seperti Grasmere, Ambleside, serta Keswick menjadi basis untuk mendaki, naik kapal uap, dan menikmati teh sore.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan jalur kering. Lake District terkenal basah; hujan bisa datang kapan saja.',
      days: [2, 4],
      gateway: 'Bandara Manchester (MAN)',
      access: 'Kereta dari London Euston ke Oxenholme lalu Windermere sekitar 3,5 jam, atau dari Bandara Manchester sekitar 2 jam. Bus lokal dan kapal di danau.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6000000 },
      highlights: [
        { title: 'Danau Windermere', text: 'Kapal uap di danau terbesar Inggris.' },
        { title: 'Catbells', text: 'Pendakian keluarga dengan pemandangan Derwentwater.' },
        { title: 'Grasmere', text: 'Desa Wordsworth dengan roti jahe terkenal.' },
        { title: 'Hill Top', text: 'Rumah pertanian Beatrix Potter, pencipta Peter Rabbit.' }
      ],
      itinerary: [
        'Tiba di Windermere, kapal ke Ambleside.',
        'Grasmere dan Rydal Mount.',
        'Keswick dan pendakian Catbells.',
        'Hill Top, lalu pulang.'
      ],
      tips: [
        'Bawa jaket tahan air dan sepatu mendaki meski cuaca cerah di pagi hari.',
        'Jalan di Lake District sempit dan parkir terbatas di musim panas.',
        'Pesan tiket Hill Top lebih dulu; jumlah pengunjung dibatasi.'
      ],
      photo: { path: 'b/b5/Clouds_and_sunrise_over_Windermere_Pcs34560_IMG1493.jpg', w: 5472, by: 'pcs34560', license: 'Domain publik' },
      scene: { type: 'danau', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#7f8f7a', '#55684f', '#35463a', '#6f8394'], sun: [300, 64] }
    },
    {
      id: 'oxford-cambridge',
      name: 'Oxford & Cambridge',
      place: 'Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [51.7520, -1.2577],
      categories: ['budaya', 'kota'],
      tagline: 'Kota-kota universitas tertua di dunia berbahasa Inggris, menara dan perahu punting.',
      summary: 'Oxford dan Cambridge adalah dua kota universitas paling terkenal di dunia, masing-masing satu jam dari London. Oxford punya menara-menara mimpi, Perpustakaan Bodleian, dan aula Christ Church yang menginspirasi film Harry Potter. Cambridge terkenal dengan King’s College Chapel dan perahu punting yang didorong galah menyusuri Sungai Cam di belakang kampus.',
      bestTime: 'April–Juni, September',
      bestTimeNote: 'Masa kuliah lebih hidup; beberapa kampus tutup untuk umum saat ujian Mei–Juni.',
      days: [1, 2],
      gateway: 'Bandara London Heathrow (LHR)',
      access: 'Kereta dari London Paddington ke Oxford atau dari King’s Cross ke Cambridge sekitar 1 jam. Bus Oxford–Cambridge sekitar 3,5 jam.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Christ Church, Oxford', text: 'Aula makan dan tangga yang muncul di film Harry Potter.' },
        { title: 'Perpustakaan Bodleian dan Radcliffe Camera', text: 'Perpustakaan bersejarah dengan rotunda ikonik.' },
        { title: 'Punting di Sungai Cam', text: 'Perahu datar melewati The Backs di belakang kampus.' },
        { title: 'King’s College Chapel', text: 'Kapel Gotik dengan langit-langit kipas terbesar di dunia.' }
      ],
      itinerary: [
        'Oxford: Christ Church, Bodleian, dan Radcliffe Camera.',
        'Cambridge: King’s College Chapel dan punting, lalu kembali ke London.'
      ],
      tips: [
        'Masuk ke beberapa college dikenakan biaya dan jam bukanya terbatas.',
        'Tawaran punting di jalan lebih mahal; pesan di dermaga resmi.',
        'Masing-masing bisa dikunjungi sehari dari London.'
      ],
      photo: { path: '5/50/Die_Radcliffe_Camera_in_Oxford%2C_England_Mohammad_Nemat_Zadeh.jpg', w: 1280, by: 'M-nemat', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#a9c2da', '#e4ecf2', '#fff4e0', '#8fa08a', '#6f7a6a', '#6a5a4a', '#8fb0a0'], sun: [80, 60], bridge: false, tram: false, houses: ['#d9c9a4', '#cbb88e', '#e3d5b4', '#c4b088', '#d4c29c', '#bca67e', '#e6dabc'] }
    },
    {
      id: 'liverpool-manchester',
      name: 'Liverpool & Manchester',
      place: 'Inggris Utara',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [53.4084, -2.9916],
      categories: ['kota', 'budaya'],
      tagline: 'Kota The Beatles, stadion sepak bola legendaris, dan dermaga yang hidup kembali.',
      summary: 'Liverpool dan Manchester adalah dua kota industri di Inggris utara yang kini terkenal di seluruh dunia karena musik dan sepak bola. Liverpool adalah kota The Beatles dengan Cavern Club dan Royal Albert Dock, serta markas Anfield. Manchester, 45 menit dengan kereta, punya Old Trafford dan Etihad Stadium, museum sains dan industri, serta kawasan Northern Quarter yang penuh seni jalanan.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Cuaca paling nyaman. Musim kompetisi Liga Inggris dari Agustus hingga Mei.',
      days: [2, 3],
      gateway: 'Bandara Manchester (MAN)',
      access: 'Kereta dari London Euston ke Liverpool atau Manchester sekitar 2–2,5 jam. Kereta Liverpool–Manchester sekitar 45 menit.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Tur stadion', text: 'Anfield, Old Trafford, dan Etihad, dengan museum klub.' },
        { title: 'Royal Albert Dock', text: 'Dermaga bata dengan The Beatles Story dan Tate Liverpool.' },
        { title: 'Cavern Club', text: 'Klub musik tempat The Beatles sering tampil.' },
        { title: 'Northern Quarter', text: 'Kawasan Manchester dengan mural, kafe, dan toko vinyl.' }
      ],
      itinerary: [
        'Tiba di Liverpool, Albert Dock dan The Beatles Story.',
        'Tur Anfield, Cavern Club, lalu kereta ke Manchester.',
        'Tur Old Trafford atau Etihad, Northern Quarter.'
      ],
      tips: [
        'Tiket pertandingan Liga Inggris sulit didapat; tur stadion lebih mudah dipesan.',
        'Manchester punya banyak restoran halal di Curry Mile, Rusholme.',
        'Cek jadwal tur stadion; tur ditiadakan di hari pertandingan.'
      ],
      photo: { path: '1/16/Albert_Dock_%2850338160641%29.jpg', w: 3648, by: 'Alex Liivet', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#a89a8a', '#6b5f5a', '#3f3a38', '#6f8394'], sun: [80, 64], water: true }
    },
    {
      id: 'cornwall',
      name: 'Cornwall',
      place: 'Inggris Barat Daya',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [50.2660, -5.0527],
      categories: ['pantai', 'budaya'],
      tagline: 'Tebing granit, teluk berpasir, desa nelayan, dan teater di atas laut.',
      summary: 'Cornwall adalah ujung barat daya Inggris dengan garis pantai yang dramatis: tebing granit, teluk berpasir keemasan, dan desa-desa nelayan berwarna seperti St Ives dan Mousehole. Teater Minack dipahat di tebing di atas laut, St Michael’s Mount adalah pulau pasang surut dengan kastel, dan pasty Cornish adalah makanan khasnya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan hari panjang. Agustus sangat ramai karena libur sekolah Inggris.',
      days: [3, 5],
      gateway: 'Bandara Newquay (NQY) atau London Heathrow (LHR)',
      access: 'Kereta dari London Paddington ke Penzance sekitar 5 jam. Sewa mobil untuk menjelajah pesisir; bus lokal ke desa utama.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6500000 },
      highlights: [
        { title: 'St Ives', text: 'Kota seni dengan pantai pasir dan Tate St Ives.' },
        { title: 'Teater Minack', text: 'Teater terbuka di tebing di atas laut biru.' },
        { title: 'St Michael’s Mount', text: 'Kastel di pulau yang dicapai jalan batu saat surut.' },
        { title: 'Land’s End', text: 'Ujung barat daratan Inggris dengan jalur tebing.' }
      ],
      itinerary: [
        'Kereta ke Penzance, St Michael’s Mount.',
        'Teater Minack, Porthcurno, dan Land’s End.',
        'St Ives.',
        'Eden Project atau pantai Newquay.',
        'Pulang.'
      ],
      tips: [
        'Laut Atlantik dingin meski musim panas; pakai baju selam untuk berselancar.',
        'Jalan pesisir sangat sempit; parkir di pinggir desa.',
        'Pasty tersedia dengan isian sayur dan keju.'
      ],
      photo: { path: '5/5f/St_Michael%27s_Mount_July_2026_11.jpg', w: 8111, by: 'ArildV', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e8d8b0', '#7f8f7a', '#55684f', '#2f8fb0'], sun: [300, 60], palms: false }
    },
    {
      id: 'york',
      name: 'York',
      place: 'Yorkshire, Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [53.9600, -1.0873],
      categories: ['budaya', 'kota'],
      tagline: 'Kota bertembok abad pertengahan dengan katedral Gotik terbesar di Eropa utara.',
      summary: 'York adalah kota tua yang dikelilingi tembok abad pertengahan yang masih bisa dijelajahi di atasnya. York Minster adalah salah satu katedral Gotik terbesar di Eropa utara dengan kaca patri raksasa, The Shambles adalah jalan sempit dengan rumah kayu yang condong, dan museum Viking JORVIK menceritakan masa ketika kota ini bernama Jorvik.',
      bestTime: 'Mei–September, Desember',
      bestTimeNote: 'Hari panjang dan cerah; pasar Natal di Desember.',
      days: [1, 2],
      gateway: 'Bandara Manchester (MAN) atau London Heathrow (LHR)',
      access: 'Kereta dari London King’s Cross ke York sekitar 2 jam. Kota tua bisa dijelajahi dengan berjalan kaki.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'York Minster', text: 'Katedral Gotik dengan Jendela Timur, kaca patri terbesar di Inggris.' },
        { title: 'The Shambles', text: 'Jalan abad pertengahan dengan rumah kayu yang saling condong.' },
        { title: 'Tembok kota', text: 'Berjalan di atas tembok sepanjang 3 km mengelilingi kota.' },
        { title: 'National Railway Museum', text: 'Museum kereta api terbesar di dunia, masuk gratis.' }
      ],
      itinerary: [
        'Kereta dari London, York Minster dan The Shambles.',
        'Tembok kota, JORVIK, dan Museum Kereta Api, lalu lanjut.'
      ],
      tips: [
        'Naik menara York Minster untuk pemandangan kota.',
        'York adalah persinggahan bagus antara London dan Edinburgh.',
        'Teh sore di Bettys adalah tradisi lokal; antre panjang di akhir pekan.'
      ],
      photo: { path: '6/6f/York_Minster_from_M%26S.JPG', w: 2048, by: 'MatzeTrier', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'lisbon', palette: ['#b9c6d2', '#e6ecf0', '#fff4e2', '#9aa59a', '#6f7a6a', '#5a4a40', '#a8b4b8'], sun: [300, 60], bridge: false, tram: false, houses: ['#cbbfa8', '#b9ad96', '#d6cbb6', '#c2b49a', '#ad9f88', '#d1c4ac', '#bfb29c'] }
    },
    {
      id: 'wales-snowdonia',
      name: 'Wales & Snowdonia',
      place: 'Wales, Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [53.0685, -4.0763],
      categories: ['gunung', 'budaya'],
      tagline: 'Gunung tertinggi Wales, kastel-kastel abad pertengahan, dan desa berbahasa Wales.',
      summary: 'Wales punya kastel per kilometer persegi terbanyak di Eropa, termasuk Conwy, Caernarfon, dan Harlech yang menjadi Warisan Dunia. Taman Nasional Eryri (Snowdonia) di utara punya Yr Wyddfa (Snowdon), gunung tertinggi Wales, yang bisa didaki atau dinaiki dengan kereta gigi. Desa Portmeirion yang berwarna seperti Italia dan bahasa Wales yang masih hidup menambah suasana unik.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Jalur pendakian kering dan kereta gunung beroperasi. Cuaca gunung cepat berubah.',
      days: [3, 4],
      gateway: 'Bandara Manchester (MAN)',
      access: 'Kereta dari London Euston ke Bangor atau Llandudno Junction sekitar 3–3,5 jam. Bus Sherpa ke jalur pendakian Snowdon. Mobil sewaan memudahkan.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Yr Wyddfa (Snowdon)', text: 'Mendaki atau naik kereta gigi ke puncak 1.085 m.' },
        { title: 'Kastel Conwy', text: 'Kastel abad ke-13 dengan tembok kota yang utuh.' },
        { title: 'Portmeirion', text: 'Desa bergaya Italia yang berwarna di tepi muara.' },
        { title: 'Kastel Caernarfon', text: 'Kastel megah tempat pelantikan Pangeran Wales.' }
      ],
      itinerary: [
        'Kereta ke Conwy, kastel dan tembok kota.',
        'Mendaki Snowdon atau naik kereta gunung.',
        'Caernarfon dan Portmeirion.',
        'Pulang.'
      ],
      tips: [
        'Kereta ke puncak Snowdon sering penuh; pesan lebih dulu.',
        'Rambu jalan dua bahasa, Wales dan Inggris.',
        'Bawa jaket hangat dan tahan air untuk mendaki.'
      ],
      photo: { path: 'f/fa/Brown_moss_slope_in_Snowdonia_%28Unsplash%29.jpg', w: 4256, by: 'Paul Morris', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#8a9a8a', '#55684f', '#35463a', '#6f8394'], sun: [300, 64], calm: true, calm: true }
    },
    {
      id: 'irlandia-utara',
      name: 'Belfast & Giant’s Causeway',
      place: 'Irlandia Utara, Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [55.2408, -6.5116],
      categories: ['budaya', 'pantai'],
      tagline: 'Tiang-tiang basal heksagonal di tepi laut dan museum Titanic.',
      summary: 'Irlandia Utara adalah bagian Britania Raya di Pulau Irlandia. Giant’s Causeway di pesisir utara terdiri dari sekitar 40.000 tiang basal heksagonal yang terbentuk dari lava, Warisan Dunia yang dikelilingi legenda raksasa. Jembatan tali Carrick-a-Rede dan jalan pohon Dark Hedges ada di dekatnya, sementara Belfast punya museum Titanic di galangan kapal tempat kapal itu dibangun.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan cuaca relatif kering. Pesisir utara berangin sepanjang tahun.',
      days: [2, 3],
      gateway: 'Bandara Belfast International (BFS) atau Dublin (DUB)',
      access: 'Penerbangan dari London sekitar 1 jam 15 menit, atau bus dari Dublin sekitar 2 jam. Sewa mobil atau tur untuk pesisir Causeway.',
      visa: 'Perlu visa kunjungan Inggris (Standard Visitor). Irlandia Utara bagian dari Britania Raya, tetapi Republik Irlandia di sebelahnya butuh visa terpisah.',
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Giant’s Causeway', text: 'Tiang-tiang basal heksagonal yang turun ke laut.' },
        { title: 'Titanic Belfast', text: 'Museum interaktif di galangan kapal Titanic.' },
        { title: 'Jembatan Carrick-a-Rede', text: 'Jembatan tali di atas laut ke pulau kecil.' },
        { title: 'Dark Hedges', text: 'Jalan dengan pohon beech yang melengkung seperti terowongan.' }
      ],
      itinerary: [
        'Tiba di Belfast, Titanic Belfast dan pusat kota.',
        'Pesisir Causeway: Carrick-a-Rede, Giant’s Causeway, Dark Hedges.',
        'Mural Belfast dan pulang.'
      ],
      tips: [
        'Republik Irlandia butuh visa sendiri; jangan menyeberang perbatasan tanpa visanya.',
        'Datang ke Giant’s Causeway pagi atau sore untuk menghindari keramaian.',
        'Tiket Carrick-a-Rede memakai slot waktu.'
      ],
      photo: { path: '9/99/Antrim%27s_Causeway_contrasts.jpg', w: 1280, by: 'Osioni', license: 'Domain publik' },
      scene: { type: 'granit', palette: ['#a8b8c6', '#e2e8ec', '#fff2e0', '#4a4a4e', '#3a3a3e', '#2a2a2e', '#5f7f8f'], sun: [300, 60] }
    },
    {
      id: 'brighton-seven-sisters',
      name: 'Brighton & Seven Sisters',
      place: 'Sussex, Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      coords: [50.8225, -0.1372],
      categories: ['pantai', 'kota'],
      tagline: 'Kota pantai yang ceria dengan dermaga, istana oriental, dan tebing kapur putih.',
      summary: 'Brighton adalah kota pantai yang santai dan berwarna, satu jam dari London, dengan dermaga hiburan Victoria, Royal Pavilion bergaya India-Tiongkok, dan gang-gang The Lanes yang penuh toko kecil. Di timur, tebing kapur putih Seven Sisters dan Beachy Head menjulang di atas Selat Inggris, dengan jalur jalan kaki di padang rumput di atasnya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan cocok untuk pantai. Pantai Brighton berbatu kerikil.',
      days: [1, 2],
      gateway: 'Bandara London Gatwick (LGW)',
      access: 'Kereta dari London Victoria ke Brighton sekitar 1 jam, dari Gatwick sekitar 30 menit. Bus ke Seven Sisters Country Park sekitar 1 jam.',
      visa: UK,
      currency: 'Pound sterling (GBP)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Brighton Palace Pier', text: 'Dermaga Victoria dengan permainan dan fish and chips.' },
        { title: 'Royal Pavilion', text: 'Istana dengan kubah bergaya India dan interior Tiongkok.' },
        { title: 'Seven Sisters', text: 'Tujuh tebing kapur putih bergelombang di atas laut.' },
        { title: 'The Lanes', text: 'Gang-gang sempit dengan toko perhiasan dan kafe.' }
      ],
      itinerary: [
        'Kereta dari London, dermaga, Royal Pavilion, dan The Lanes.',
        'Jalan kaki Seven Sisters ke Birling Gap, lalu kembali ke London.'
      ],
      tips: [
        'Jangan terlalu dekat dengan tepi tebing; kapur mudah runtuh.',
        'Brighton bisa dikunjungi sehari dari London.',
        'Fish and chips menggunakan ikan, cocok bagi yang menghindari babi.'
      ],
      photo: { path: '0/0e/Seven_Sisters_March_2017_01.jpg', w: 6016, by: 'Arild Vågen', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'santorini', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#f6f2ea', '#c8c0b0', '#7f9a6a', '#4f8fb0'], sun: [300, 64] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
