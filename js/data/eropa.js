/* Destinasi di Eropa.
 * visa: ketentuan umum untuk pemegang paspor Indonesia; selalu cek aturan terbaru di kedutaan/situs resmi.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var SCHENGEN = 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen.';
  var TRANSIT = 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam';

  TRAVEL.add([
    {
      id: 'paris',
      name: 'Paris',
      place: 'Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      categories: ['kota', 'budaya'],
      tagline: 'Menara Eiffel, museum kelas dunia, dan kafe di setiap sudut.',
      summary: 'Paris adalah kota yang paling banyak dikunjungi di dunia karena alasan yang jelas: bulevar yang anggun, Sungai Seine, dan koleksi seni yang luar biasa. Kota ini paling nikmat dijelajahi dengan berjalan kaki dan metro, berhenti sesering mungkin untuk kopi dan roti.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cuaca sejuk dan lebih sepi dibanding puncak musim panas.',
      days: [4, 5],
      gateway: 'Bandara Charles de Gaulle (CDG)',
      access: 'Kereta RER B dari bandara ke pusat kota sekitar 35–50 menit. Di kota, metro menjangkau hampir semua tempat.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 8000000 },
      highlights: [
        { title: 'Menara Eiffel', text: 'Naik ke puncak, atau piknik di Champ de Mars saat lampunya berkelip di malam hari.' },
        { title: 'Museum Louvre', text: 'Rumah Mona Lisa dan ribuan karya seni lain; pilih beberapa sayap saja.' },
        { title: 'Montmartre', text: 'Bukit para seniman dengan Basilika Sacré-Cœur dan pemandangan kota.' },
        { title: 'Istana Versailles', text: 'Istana dan taman kerajaan yang megah, sekitar 40 menit dari pusat kota.' }
      ],
      itinerary: [
        'Tiba, jalan di tepi Seine, Notre-Dame dari luar, Île de la Cité.',
        'Louvre pagi, Tuileries, Champs-Élysées, Arc de Triomphe.',
        'Menara Eiffel dan pelayaran Sungai Seine saat senja.',
        'Perjalanan setengah hari ke Versailles.',
        'Montmartre dan Sacré-Cœur, lalu pulang.'
      ],
      tips: [
        'Pesan tiket Louvre dan Menara Eiffel secara daring; antrean di tempat bisa berjam-jam.',
        'Louvre tutup setiap Selasa; banyak museum lain tutup Senin.',
        'Waspadai pencopet di metro dan area wisata ramai.'
      ],
      photo: { path: 'e/e4/Eiffel_Tower%2C_Paris%2C_France_%28Unsplash_PM4VZZn-YyM%29.jpg', w: 4096, by: 'JOHN TOWNER', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c3c7d0', '#7d7f8c', '#4a4c58', '#7c96b0'], sun: [320, 70], landmark: 'eiffel', water: true }
    },
    {
      id: 'london',
      name: 'London',
      place: 'Inggris',
      country: 'Inggris',
      region: 'eropa-barat',
      categories: ['kota', 'budaya'],
      tagline: 'Istana, museum gratis, dan pasar di sepanjang Sungai Thames.',
      summary: 'London memadukan sejarah kerajaan berabad-abad dengan kota multikultural yang modern. Banyak museum nasionalnya gratis, taman-tamannya luas, dan setiap distrik punya pasar serta kuliner dari seluruh dunia.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan relatif hangat. Hujan bisa turun kapan saja.',
      days: [4, 5],
      gateway: 'Bandara Heathrow (LHR)',
      access: 'Elizabeth line atau Piccadilly line dari Heathrow ke pusat kota. Kartu bank contactless bisa langsung dipakai untuk Tube dan bus.',
      visa: 'Perlu visa kunjungan Inggris (Standard Visitor) yang diajukan sebelum berangkat. Inggris tidak termasuk Schengen.',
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
      id: 'amsterdam',
      name: 'Amsterdam',
      place: 'Belanda',
      country: 'Belanda',
      region: 'eropa-barat',
      categories: ['kota', 'budaya'],
      tagline: 'Rumah-rumah miring di tepi kanal, sepeda, dan ladang tulip.',
      summary: 'Jaringan kanal abad ke-17 di Amsterdam masuk daftar Warisan Dunia UNESCO. Kota ini kecil dan datar, jadi paling seru dijelajahi dengan sepeda atau perahu. Di musim semi, ladang tulip di sekitarnya berbunga warna-warni.',
      bestTime: 'April–Mei, Juni–Agustus',
      bestTimeNote: 'April–Mei musim tulip; musim panas hangat dan hari panjang.',
      days: [3, 4],
      gateway: 'Bandara Schiphol (AMS)',
      access: 'Kereta dari Schiphol ke Amsterdam Centraal sekitar 15–20 menit. Di kota, gunakan trem, sepeda sewaan, atau jalan kaki.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1800000, sedang: 3400000, nyaman: 7500000 },
      highlights: [
        { title: 'Kanal dan perahu', text: 'Menyusuri kanal Herengracht dan Prinsengracht dengan perahu.' },
        { title: 'Rijksmuseum', text: 'Karya Rembrandt dan Vermeer, termasuk The Night Watch.' },
        { title: 'Rumah Anne Frank', text: 'Tempat persembunyian Anne Frank semasa Perang Dunia II.' },
        { title: 'Zaanse Schans dan Keukenhof', text: 'Kincir angin bersejarah dan taman tulip (dibuka sekitar Maret–Mei).' }
      ],
      itinerary: [
        'Tiba, jalan di kawasan Jordaan dan tur perahu kanal.',
        'Rijksmuseum, Museum Van Gogh, Vondelpark.',
        'Rumah Anne Frank pagi, siang ke Zaanse Schans.',
        'Keukenhof (musim tulip) atau pasar Albert Cuyp, lalu pulang.'
      ],
      tips: [
        'Tiket Rumah Anne Frank hanya dijual daring dan cepat habis; pesan beberapa minggu sebelumnya.',
        'Jangan berjalan di jalur sepeda yang berwarna merah; pesepeda melaju cepat.',
        'Banyak toko lebih suka kartu daripada uang tunai.'
      ],
      photo: { path: '9/9d/Amsterdam_Canal_Houses_%28Unsplash%29.jpg', w: 5814, by: 'Kaci Baum', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#a8c8e4', '#e8f0f4', '#fff3dc', '#8d5b45', '#3f5a6e', '#2a3a48', '#5d7f96'], sun: [320, 55] }
    },
    {
      id: 'swiss-alpen',
      name: 'Interlaken & Pegunungan Alpen',
      place: 'Swiss',
      country: 'Swiss',
      region: 'eropa-barat',
      categories: ['gunung', 'danau'],
      tagline: 'Danau biru kehijauan, lembah air terjun, dan kereta ke puncak bersalju.',
      summary: 'Interlaken terletak di antara dua danau dan menjadi pangkalan untuk menjelajah kawasan Jungfrau. Kereta gunung yang tepat waktu membawa pengunjung ke desa-desa seperti Lauterbrunnen dan Grindelwald, hingga stasiun kereta tertinggi di Eropa.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim pendakian dan padang rumput hijau. Desember–Maret untuk ski.',
      days: [3, 5],
      gateway: 'Bandara Zurich (ZRH)',
      access: 'Kereta dari Bandara Zurich ke Interlaken sekitar 2 jam. Swiss Travel Pass mencakup sebagian besar kereta, bus, dan kapal danau.',
      visa: SCHENGEN,
      currency: 'Franc Swiss (CHF)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Jungfraujoch', text: 'Kereta ke "Top of Europe" dengan gletser Aletsch di depan mata.' },
        { title: 'Lembah Lauterbrunnen', text: 'Lembah hijau dengan puluhan air terjun yang turun dari tebing.' },
        { title: 'Grindelwald First', text: 'Kereta gantung, jembatan tebing, dan jalur ke Danau Bachalpsee.' },
        { title: 'Danau Brienz', text: 'Kapal melintasi danau berwarna toska menuju desa Iseltwald.' }
      ],
      itinerary: [
        'Tiba di Zurich, kereta ke Interlaken, sore di tepi Danau Thun.',
        'Lauterbrunnen dan Wengen, air terjun Staubbach.',
        'Jungfraujoch (pilih hari paling cerah).',
        'Grindelwald First dan jalan kaki ke Bachalpsee.',
        'Kapal di Danau Brienz, lalu kembali ke Zurich.'
      ],
      tips: [
        'Cek kamera langsung (webcam) puncak sebelum ke Jungfraujoch; jangan naik saat berkabut.',
        'Makan di restoran sangat mahal; supermarket seperti Coop dan Migros jauh lebih hemat.',
        'Bawa jaket tebal meski musim panas; suhu di puncak bisa di bawah nol.'
      ],
      photo: { path: '6/63/Jungfraujoch%2C_Lauterbrunnen%2C_Switzerland_%28Unsplash_d3pTF3r_hwY%29.jpg', w: 5472, by: 'Erol Ahmed', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#f2f5f8', '#6fa055', '#3f7a3a', '#3fb0b5'], sun: [90, 50] }
    },
    {
      id: 'roma',
      name: 'Roma',
      place: 'Italia',
      country: 'Italia',
      region: 'eropa-selatan',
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
      id: 'barcelona',
      name: 'Barcelona',
      place: 'Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      categories: ['kota', 'budaya', 'pantai'],
      tagline: 'Karya Gaudí, lorong Gotik, dan pantai di tengah kota.',
      summary: 'Barcelona adalah ibu kota Katalonia yang penuh warna. Bangunan Gaudí yang ajaib, kawasan Gotik yang berliku, pasar makanan, dan pantai kota membuatnya cocok bagi pencinta arsitektur sekaligus yang ingin bersantai.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat, cocok untuk pantai, tanpa puncak keramaian Agustus.',
      days: [3, 4],
      gateway: 'Bandara El Prat (BCN)',
      access: 'Aerobus atau metro L9 dari bandara ke pusat kota sekitar 35 menit. Di kota, metro dan berjalan kaki sudah cukup.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6500000 },
      highlights: [
        { title: 'Sagrada Família', text: 'Basilika karya Gaudí yang masih dibangun sejak 1882; cahaya kacanya memukau.' },
        { title: 'Park Güell', text: 'Taman mosaik warna-warni di atas bukit.' },
        { title: 'Barri Gòtic', text: 'Lorong-lorong abad pertengahan di sekitar katedral.' },
        { title: 'La Boqueria', text: 'Pasar makanan legendaris di dekat Las Ramblas.' }
      ],
      itinerary: [
        'Tiba, Las Ramblas, La Boqueria, Barri Gòtic.',
        'Sagrada Família pagi, Casa Batlló dan Casa Milà di Passeig de Gràcia.',
        'Park Güell, siang di pantai Barceloneta.',
        'Montjuïc dan pertunjukan flamenco, lalu pulang.'
      ],
      tips: [
        'Pesan tiket Sagrada Família dan Park Güell secara daring dengan slot waktu.',
        'Las Ramblas dan metro terkenal rawan pencopet.',
        'Orang lokal makan malam sekitar pukul 21.00; banyak restoran baru ramai setelahnya.'
      ],
      photo: { path: '3/3e/La_Sagrada_Familia_%28Unsplash%29.jpg', w: 7370, by: 'Rishabh Varshney', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#d6c2a2', '#a3856a', '#6e5845', '#3e9cc4'], sun: [90, 65], landmark: 'sagrada', water: true }
    },
    {
      id: 'lisbon',
      name: 'Lisbon & Sintra',
      place: 'Portugal',
      country: 'Portugal',
      region: 'eropa-selatan',
      categories: ['kota', 'budaya'],
      tagline: 'Kota tujuh bukit dengan trem kuning dan ubin warna-warni.',
      summary: 'Lisbon menyusun rumah-rumah berlapis ubin azulejo di atas bukit yang menghadap Sungai Tejo. Kota ini lebih terjangkau dibanding ibu kota Eropa barat lainnya, dan Sintra yang penuh istana dongeng hanya 40 menit naik kereta.',
      bestTime: 'Maret–Mei, September–Oktober',
      bestTimeNote: 'Hangat dan cerah tanpa panas puncak musim panas.',
      days: [3, 4],
      gateway: 'Bandara Humberto Delgado, Lisbon (LIS)',
      access: 'Metro jalur merah dari bandara ke pusat kota sekitar 25 menit. Ke Sintra, kereta dari Stasiun Rossio sekitar 40 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Alfama dan Trem 28', text: 'Lorong menanjak di kawasan tertua, dilalui trem kuning klasik.' },
        { title: 'Belém', text: 'Menara Belém, Biara Jerónimos, dan pastel de nata yang hangat.' },
        { title: 'Istana Pena, Sintra', text: 'Istana berwarna cerah di puncak bukit berhutan.' },
        { title: 'Miradouro', text: 'Titik pandang di bukit-bukit kota, paling cantik saat senja.' }
      ],
      itinerary: [
        'Tiba, Baixa, Praça do Comércio, senja di miradouro.',
        'Alfama, Kastil São Jorge, malam mendengarkan fado.',
        'Belém: menara, biara, dan pastel de nata.',
        'Perjalanan sehari ke Sintra, lalu pulang.'
      ],
      tips: [
        'Jalanan berbatu menanjak dan licin; pakai sepatu yang nyaman.',
        'Trem 28 sering penuh dan rawan pencopet; naik dari halte awal atau pagi hari.',
        'Datang ke Sintra pagi pada hari kerja untuk menghindari antrean.'
      ],
      photo: { path: 'c/c5/Lisbon_alley_staircase_%28Unsplash%29.jpg', w: 4912, by: 'Lili Popper', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#9fd0ec', '#e6f4f8', '#fff4d8', '#d9b48a', '#e7b14a', '#a6473a', '#6aa6c4'], sun: [320, 55] }
    },
    {
      id: 'santorini',
      name: 'Santorini',
      place: 'Yunani',
      country: 'Yunani',
      region: 'eropa-selatan',
      categories: ['pantai'],
      tagline: 'Rumah putih berkubah biru di tebing kaldera.',
      summary: 'Santorini adalah sisa kaldera gunung api di Laut Aegea. Desa-desa putihnya menempel di tebing setinggi ratusan meter, menghadap laut biru tua, dan senja di Oia menjadi salah satu pemandangan paling terkenal di Yunani.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Laut cukup hangat dan lebih sepi dibanding Juli–Agustus.',
      days: [3, 4],
      gateway: 'Bandara Santorini (JTR)',
      access: 'Terbang ke Athena, lalu penerbangan domestik sekitar 45 menit atau feri dari Piraeus (5–8 jam, kapal cepat lebih singkat).',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Athena, ditambah penerbangan atau feri',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 9000000 },
      highlights: [
        { title: 'Senja di Oia', text: 'Matahari terbenam di balik kincir angin dan rumah putih.' },
        { title: 'Jalur Fira–Oia', text: 'Jalan kaki sekitar 10 km di bibir kaldera.' },
        { title: 'Pelayaran kaldera', text: 'Berenang di sumber air panas dan mendaki pulau gunung api.' },
        { title: 'Pantai pasir vulkanik', text: 'Red Beach, Kamari, dan Perissa yang berpasir hitam.' }
      ],
      itinerary: [
        'Tiba, Fira dan senja dari bibir kaldera.',
        'Jalan kaki Fira–Oia, senja di Oia.',
        'Pelayaran kaldera dan pulau Nea Kameni.',
        'Pantai Perissa dan desa Pyrgos, lalu pulang.'
      ],
      tips: [
        'Senja di Oia sangat ramai; datang satu jam lebih awal atau pilih desa Imerovigli.',
        'Banyak tangga curam di desa tebing; pertimbangkan saat memilih hotel jika membawa koper besar.',
        'Air keran di Santorini tidak disarankan untuk diminum; beli air kemasan.'
      ],
      photo: { path: '9/95/Blue_and_white_Greek_rooftops_%28Unsplash%29.jpg', w: 3920, by: 'Alan Bicknell', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#7fb9e6', '#dceef8', '#fff6dc', '#c9b19a', '#9c8068', '#2f63b0', '#1f5fa0'], sun: [90, 60] }
    },
    {
      id: 'praha',
      name: 'Praha',
      place: 'Ceko',
      country: 'Ceko',
      region: 'eropa-tengah-timur',
      categories: ['kota', 'budaya'],
      tagline: 'Kota seratus menara dengan jembatan batu dan kastil di bukit.',
      summary: 'Pusat kota Praha selamat dari perang besar sehingga bangunan Gotik, Barok, dan Art Nouveau-nya masih utuh. Jembatan Charles menghubungkan Kota Tua dengan Malá Strana dan Kastil Praha yang menjulang di atas Sungai Vltava.',
      bestTime: 'Mei–September, Desember',
      bestTimeNote: 'Musim panas hangat; Desember ada pasar Natal di alun-alun.',
      days: [3, 3],
      gateway: 'Bandara Václav Havel (PRG)',
      access: 'Bus ekspres atau bus 119 yang tersambung ke metro, sekitar 30–45 menit ke pusat kota. Trem menjangkau semua sudut kota.',
      visa: SCHENGEN,
      currency: 'Koruna Ceko (CZK)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Kastil Praha', text: 'Kompleks kastil terbesar di dunia dengan Katedral St. Vitus.' },
        { title: 'Jembatan Charles', text: 'Jembatan batu abad ke-14 berhias patung-patung orang suci.' },
        { title: 'Jam Astronomi', text: 'Jam abad pertengahan di Alun-alun Kota Tua yang bergerak setiap jam.' },
        { title: 'Malá Strana', text: 'Kawasan Barok di kaki bukit kastil, dengan taman dan gereja.' }
      ],
      itinerary: [
        'Tiba, Alun-alun Kota Tua dan Jam Astronomi.',
        'Jembatan Charles pagi, Malá Strana, Kastil Praha.',
        'Kawasan Yahudi Josefov, Bukit Petřín, lalu pulang.'
      ],
      tips: [
        'Tukar uang di tempat resmi atau tarik dari ATM bank; hindari penukar di jalan.',
        'Datang ke Jembatan Charles saat fajar untuk foto tanpa keramaian.',
        'Tiket transportasi harus divalidasi sebelum naik trem atau metro.'
      ],
      photo: { path: 'c/c7/Bed%C5%99ich_Smetana_Museum_and_the_Vltava_River_-_view_from_the_Charles_Bridge.jpg', w: 1920, by: 'Rodrigo Ardilha', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f0b99a', '#fbe0cf', '#fff1de', '#b8a6a2', '#6e5e5f', '#453a3c', '#8b8fa8'], sun: [320, 75], landmark: 'praha', water: true }
    },
    {
      id: 'budapest',
      name: 'Budapest',
      place: 'Hungaria',
      country: 'Hungaria',
      region: 'eropa-tengah-timur',
      categories: ['kota', 'budaya'],
      tagline: 'Gedung parlemen megah dan pemandian air panas di tepi Danube.',
      summary: 'Budapest terbagi oleh Sungai Danube menjadi Buda yang berbukit dan Pest yang datar. Kota ini terkenal dengan pemandian air panas berarsitektur megah, gedung parlemen yang berkilau di malam hari, dan harga yang ramah dibanding Eropa barat.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cuaca nyaman. Musim dingin dingin, tapi pemandian air panas makin terasa nikmat.',
      days: [3, 3],
      gateway: 'Bandara Ferenc Liszt (BUD)',
      access: 'Bus 100E dari bandara ke pusat kota sekitar 35 menit. Metro, trem 2 di tepi sungai, dan berjalan kaki.',
      visa: SCHENGEN,
      currency: 'Forint Hungaria (HUF)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Gedung Parlemen', text: 'Bangunan neo-Gotik raksasa di tepi Danube; ikut tur ke dalamnya.' },
        { title: 'Kastil Buda dan Fisherman’s Bastion', text: 'Teras bermenara dengan pemandangan Pest dan parlemen.' },
        { title: 'Pemandian Széchenyi', text: 'Kolam air panas luar ruang di bangunan bergaya neo-Barok.' },
        { title: 'Pelayaran malam Danube', text: 'Melihat jembatan dan parlemen yang diterangi lampu.' }
      ],
      itinerary: [
        'Tiba, Jembatan Rantai, pelayaran malam di Danube.',
        'Kastil Buda, Fisherman’s Bastion, Gereja Matthias, tur Parlemen.',
        'Pemandian Széchenyi, Pasar Besar, lalu pulang.'
      ],
      tips: [
        'Bawa sandal dan handuk ke pemandian, atau sewa di sana.',
        'Saat membayar dengan kartu, pilih ditagih dalam forint, bukan rupiah atau euro, agar kurs lebih baik.',
        'Tur Parlemen sering habis; pesan daring.'
      ],
      photo: { path: '6/6c/Hungarian_Parliament_Building_%28Unsplash_C_4sByaxyn4%29.jpg', w: 7360, by: 'Daniel Olah', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#6f86c0', '#c4cde8', '#ffe2b8', '#8f8ea8', '#4c4a62', '#2e2c40', '#3f5a8a'], sun: [80, 65], landmark: 'parlemen', water: true }
    },
    {
      id: 'istanbul',
      name: 'Istanbul',
      place: 'Turki',
      country: 'Turki',
      region: 'eropa-tengah-timur',
      categories: ['kota', 'budaya'],
      tagline: 'Kubah dan menara di dua benua, dipisahkan Selat Bosphorus.',
      summary: 'Istanbul pernah menjadi ibu kota Romawi Timur dan Kesultanan Utsmaniyah. Hagia Sophia, Masjid Biru, dan Istana Topkapı berdiri berdekatan di semenanjung bersejarah, sementara kapal feri hilir mudik antara sisi Eropa dan Asia.',
      bestTime: 'April–Mei, September–November',
      bestTimeNote: 'Sejuk dan cerah; musim semi juga musim tulip di taman-taman kota.',
      days: [3, 4],
      gateway: 'Bandara Istanbul (IST)',
      access: 'Metro M11 atau bus Havaist dari bandara ke pusat kota sekitar 1 jam. Kartu Istanbulkart untuk trem, metro, dan feri.',
      visa: 'Perlu visa; untuk wisata biasanya bisa mengajukan e-Visa daring. Cek aturan terbaru.',
      currency: 'Lira Turki (TRY)',
      flight: 'Sekitar 12–13 jam penerbangan langsung',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 4000000 },
      highlights: [
        { title: 'Hagia Sophia', text: 'Bangunan berusia 1.500 tahun yang pernah menjadi gereja, museum, dan kini masjid.' },
        { title: 'Masjid Sultan Ahmed', text: 'Dikenal sebagai Masjid Biru karena ubin Iznik di dalamnya.' },
        { title: 'Grand Bazaar', text: 'Salah satu pasar tertutup tertua dan terbesar di dunia.' },
        { title: 'Feri Bosphorus', text: 'Menyeberang dari Eropa ke Asia sambil melihat istana di tepi selat.' }
      ],
      itinerary: [
        'Tiba, Sultanahmet: Hagia Sophia dan Masjid Biru.',
        'Istana Topkapı, Basilica Cistern, Grand Bazaar.',
        'Pasar Rempah, feri Bosphorus ke Kadıköy di sisi Asia.',
        'Galata dan Istiklal, lalu pulang.'
      ],
      tips: [
        'Perempuan perlu menutup kepala saat masuk masjid; sediakan selendang.',
        'Masjid tertutup bagi wisatawan saat waktu salat.',
        'Tawar harga di bazar, dan sepakati tarif taksi atau pakai argo.'
      ],
      photo: { path: '1/14/Hagia_Sophia_Istanbul_Old_City%2C_Turkey_%28Unsplash%29.jpg', w: 5616, by: 'emre ergen emree', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2a98a', '#fbd6c0', '#fff0dc', '#a8a0a8', '#5e5865', '#3a3542', '#4e6f94'], sun: [300, 80], landmark: 'masjid', water: true }
    },
    {
      id: 'islandia',
      name: 'Islandia',
      place: 'Islandia',
      country: 'Islandia',
      region: 'eropa-utara',
      categories: ['gunung', 'pantai'],
      tagline: 'Air terjun, gletser, pantai pasir hitam, dan aurora.',
      summary: 'Islandia adalah pulau gunung api di Atlantik Utara dengan lanskap yang terasa seperti planet lain. Rute Golden Circle dan pantai selatan bisa dijelajahi dengan mobil dalam beberapa hari, dan di musim dingin langitnya sering diterangi aurora.',
      bestTime: 'Juni–Agustus, September–Maret',
      bestTimeNote: 'Musim panas hampir tanpa malam; September–Maret peluang melihat aurora.',
      days: [5, 7],
      gateway: 'Bandara Keflavík (KEF)',
      access: 'Bus Flybus ke Reykjavík sekitar 45 menit. Untuk keliling, sewa mobil atau ikut tur harian.',
      visa: SCHENGEN,
      currency: 'Króna Islandia (ISK)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Golden Circle', text: 'Taman Nasional Þingvellir, geyser Strokkur, dan air terjun Gullfoss.' },
        { title: 'Pantai selatan', text: 'Air terjun Seljalandsfoss dan Skógafoss, serta pantai pasir hitam Reynisfjara.' },
        { title: 'Laguna gletser Jökulsárlón', text: 'Bongkahan es biru mengapung menuju laut.' },
        { title: 'Aurora', text: 'Cahaya utara yang menari di langit malam musim dingin.' }
      ],
      itinerary: [
        'Tiba, Reykjavík dan gereja Hallgrímskirkja.',
        'Golden Circle: Þingvellir, Geysir, Gullfoss.',
        'Pantai selatan: Seljalandsfoss, Skógafoss, Vík.',
        'Jökulsárlón dan Diamond Beach.',
        'Kembali ke Reykjavík, berendam di laguna panas bumi.',
        'Pulang.'
      ],
      tips: [
        'Ombak di Reynisfjara bisa tiba-tiba menyapu jauh ke pantai; jangan memunggungi laut.',
        'Cek cuaca dan kondisi jalan setiap hari, terutama di musim dingin.',
        'Kartu bank diterima hampir di semua tempat; uang tunai jarang diperlukan.'
      ],
      photo: { path: '6/6b/Rainbow_under_Sk%C3%B3gafoss_waterfall_%28Unsplash%29.jpg', w: 6938, by: 'Jeremy Goldberg', license: 'CC0' },
      scene: { type: 'aurora', palette: ['#0f1a33', '#23355c', '#e6ecff', '#2b3347', '#1c2233', '#e9eef5', '#5fe0a8'], sun: [320, 50] }
    },
    {
      id: 'fjord-norwegia',
      name: 'Bergen & Fjord Norwegia',
      place: 'Norwegia',
      country: 'Norwegia',
      region: 'eropa-utara',
      categories: ['gunung', 'danau'],
      tagline: 'Teluk sempit diapit tebing curam dan desa kayu berwarna merah.',
      summary: 'Fjord di pesisir barat Norwegia terbentuk oleh gletser yang mengikis lembah hingga dalam. Bergen dengan dermaga kayu Bryggen menjadi pintu masuknya, lalu kereta Flåm dan kapal fjord membawa pengunjung ke lanskap paling dramatis di Eropa.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan semua rute kapal serta kereta wisata beroperasi.',
      days: [4, 5],
      gateway: 'Bandara Bergen (BGO) atau Oslo (OSL)',
      access: 'Kereta Oslo–Bergen sekitar 7 jam melintasi dataran tinggi. Rute "Norway in a Nutshell" menggabungkan kereta, Flåmsbana, dan kapal fjord.',
      visa: SCHENGEN,
      currency: 'Krone Norwegia (NOK)',
      flight: TRANSIT,
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 9500000 },
      highlights: [
        { title: 'Bryggen, Bergen', text: 'Deretan gudang kayu berwarna di dermaga lama.' },
        { title: 'Flåmsbana', text: 'Kereta curam yang menuruni lembah dengan air terjun di sisinya.' },
        { title: 'Nærøyfjord', text: 'Salah satu fjord tersempit, dilintasi kapal dari Flåm.' },
        { title: 'Gunung Fløyen', text: 'Kereta kabel ke bukit dengan pemandangan Bergen.' }
      ],
      itinerary: [
        'Tiba di Bergen, Bryggen dan pasar ikan.',
        'Gunung Fløyen pagi, siang museum dan kafe.',
        'Norway in a Nutshell: kereta ke Myrdal, Flåmsbana, kapal Nærøyfjord.',
        'Menginap di Flåm atau lanjut ke Oslo.',
        'Pulang.'
      ],
      tips: [
        'Bergen sangat sering hujan; bawa jaket tahan air.',
        'Harga makanan tinggi; supermarket dan roti isi jauh lebih hemat.',
        'Pesan Flåmsbana dan kapal fjord lebih awal untuk musim panas.'
      ],
      photo: { path: '6/67/Geirangerfjord%2C_Norway_%28Unsplash%29.jpg', w: 6016, by: 'Cosmic Timetraveler', license: 'CC0' },
      scene: { type: 'fjord', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#3f6a4c', '#24442f', '#3d6f8c'], sun: [200, 50] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
