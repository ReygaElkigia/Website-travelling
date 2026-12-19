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
    },
    {
      id: 'berlin',
      name: 'Berlin',
      place: 'Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      categories: ['kota', 'budaya'],
      tagline: 'Sisa Tembok Berlin, pulau museum, dan kota yang terus berubah.',
      summary: 'Berlin adalah kota tempat sejarah abad ke-20 masih terasa di jalanannya: potongan Tembok Berlin yang kini penuh mural, Gerbang Brandenburg, dan monumen peringatan di tengah kota. Di sela itu ada Pulau Museum, taman-taman luas, dan kawasan yang hidup sampai larut malam.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan hari panjang. Desember dingin, tetapi ada pasar Natal.',
      days: [3, 4],
      gateway: 'Bandara Berlin Brandenburg (BER)',
      access: 'Kereta FEX dan S-Bahn dari bandara ke pusat kota sekitar 30 menit. Di kota, U-Bahn, S-Bahn, trem, dan bus memakai tiket yang sama.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6000000 },
      highlights: [
        { title: 'Gerbang Brandenburg dan Reichstag', text: 'Ikon kota; kubah kaca Reichstag bisa dinaiki gratis dengan pendaftaran daring.' },
        { title: 'East Side Gallery', text: 'Potongan Tembok Berlin terpanjang yang tersisa, dilukis seniman dari seluruh dunia.' },
        { title: 'Pulau Museum', text: 'Lima museum besar di satu pulau di Sungai Spree.' },
        { title: 'Monumen peringatan', text: 'Monumen Holokaus, Topografi Teror, dan Checkpoint Charlie.' }
      ],
      itinerary: [
        'Tiba, Gerbang Brandenburg, Reichstag, dan Monumen Holokaus.',
        'Pulau Museum dan Katedral Berlin, sore menyusuri Spree.',
        'East Side Gallery, Kreuzberg, dan Tempelhofer Feld.',
        'Istana Charlottenburg atau Potsdam, lalu pulang.'
      ],
      tips: [
        'Daftar kunjungan kubah Reichstag beberapa hari sebelumnya.',
        'Banyak toko tutup pada hari Minggu; belanja di hari lain.',
        'Validasi tiket transportasi sebelum naik; pemeriksaan acak dendanya mahal.'
      ],
      photo: { path: '8/86/H%C3%A5kon_Sata%C3%B8en_2015-10-14_%28Unsplash%29.jpg', w: 6016, by: 'Håkon Sataøen', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c3c7d0', '#7d7f8c', '#4a4c58', '#7c96b0'], sun: [80, 70], water: true }
    },
    {
      id: 'bavaria',
      name: 'München & Neuschwanstein',
      place: 'Bayern, Jerman',
      country: 'Jerman',
      region: 'eropa-barat',
      categories: ['budaya', 'gunung'],
      tagline: 'Kastel dongeng di kaki Pegunungan Alpen.',
      summary: 'München adalah ibu kota Bayern yang rapi, dengan alun-alun tua, taman kota raksasa, dan museum kelas dunia. Dua jam ke selatan, Kastel Neuschwanstein berdiri di atas tebing berhutan dengan latar Pegunungan Alpen, kastel yang sering disebut sebagai inspirasi istana dongeng.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Hijau dan cerah. Akhir September–awal Oktober ada Oktoberfest, jadi hotel penuh dan mahal; Desember ada pasar Natal.',
      days: [3, 4],
      gateway: 'Bandara München (MUC)',
      access: 'S-Bahn dari bandara ke pusat kota sekitar 40 menit. Ke Neuschwanstein, naik kereta ke Füssen sekitar 2 jam, lalu bus ke Hohenschwangau.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1600000, sedang: 3200000, nyaman: 7000000 },
      highlights: [
        { title: 'Neuschwanstein', text: 'Tur dalam kastel dengan jam masuk tertentu, lalu pemandangan dari Jembatan Marienbrücke.' },
        { title: 'Marienplatz', text: 'Alun-alun dengan balai kota bergaya gotik dan pertunjukan jam Glockenspiel.' },
        { title: 'Englischer Garten', text: 'Taman kota yang luas, dengan peselancar di ombak Sungai Eisbach.' },
        { title: 'Zugspitze', text: 'Puncak tertinggi Jerman, dicapai dengan kereta gunung dan kereta gantung.' }
      ],
      itinerary: [
        'Tiba, Marienplatz, Viktualienmarkt, dan Frauenkirche.',
        'Seharian ke Neuschwanstein dan Hohenschwangau.',
        'Englischer Garten, Residenz, dan museum seni Pinakothek.',
        'Zugspitze atau Salzburg, lalu pulang.'
      ],
      tips: [
        'Tiket Neuschwanstein dipesan daring jauh hari; slot musim panas cepat habis.',
        'Tiket kereta harian regional Bayern lebih hemat untuk perjalanan berkelompok.',
        'Banyak hidangan Bayern berbahan babi; tanyakan bahan sebelum memesan.'
      ],
      photo: { path: '9/9d/Neuschwanstein_Castle%2C_Schwangau%2C_Germany_%28Unsplash_UdQ4SdV9UE8%29.jpg', w: 4366, by: 'Ashley Knedler', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#5f8a5a', '#3a5f3a', '#6f9a6a'], sun: [80, 56] }
    },
    {
      id: 'wina-hallstatt',
      name: 'Wina & Hallstatt',
      place: 'Austria',
      country: 'Austria',
      region: 'eropa-tengah-timur',
      categories: ['budaya', 'danau', 'gunung'],
      tagline: 'Istana kekaisaran, kafe klasik, dan desa di tepi danau Alpen.',
      summary: 'Wina adalah kota istana, opera, dan kafe yang tak berubah sejak era Habsburg. Beberapa jam ke barat, Hallstatt menempel di lereng gunung di tepi danau, desa kecil yang fotonya dikenal di seluruh dunia. Salzburg, kota kelahiran Mozart, bisa disinggahi di antara keduanya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Cerah dan hangat. Desember dingin, tetapi pasar Natal Wina sangat meriah.',
      days: [4, 5],
      gateway: 'Bandara Wina (VIE)',
      access: 'Kereta bandara ke pusat Wina sekitar 16–25 menit. Ke Hallstatt, kereta lewat Attnang-Puchheim sekitar 4 jam, lalu feri kecil menyeberang danau ke desa. Dari Salzburg sekitar 2 jam dengan bus.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Istana Schönbrunn', text: 'Istana musim panas Habsburg dengan taman luas dan Gloriette di bukit.' },
        { title: 'Kota tua Wina', text: 'Katedral St. Stephen, Hofburg, dan jalan-jalan yang dipenuhi kafe klasik.' },
        { title: 'Staatsoper', text: 'Gedung opera megah; tiket berdiri dijual murah menjelang pertunjukan.' },
        { title: 'Hallstatt', text: 'Desa tepi danau, tambang garam tertua di dunia, dan anjungan Skywalk.' }
      ],
      itinerary: [
        'Tiba di Wina, kota tua dan Katedral St. Stephen.',
        'Schönbrunn, malam menonton opera atau konser.',
        'Kereta ke Salzburg, keliling kota tua.',
        'Hallstatt: desa, tambang garam, dan Skywalk; menginap semalam.',
        'Kembali ke Wina dan pulang.'
      ],
      tips: [
        'Menginaplah di Hallstatt atau desa sekitarnya agar bisa melihatnya sepi sebelum rombongan tur datang.',
        'Hormati warga Hallstatt: jangan masuk ke halaman rumah dan jangan menerbangkan drone.',
        'Banyak museum Wina tutup satu hari dalam seminggu; cek jadwalnya.'
      ],
      photo: { path: '8/85/Hallstatt_in_Autumn_%28Unsplash%29.jpg', w: 6000, by: 'Joss Woodhead', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#e8eef2', '#5f7f6a', '#3a5a46', '#4f8fb0'], sun: [300, 60], chalet: false }
    },
    {
      id: 'kroasia',
      name: 'Dubrovnik & Plitvice',
      place: 'Kroasia',
      country: 'Kroasia',
      region: 'eropa-selatan',
      categories: ['pantai', 'budaya', 'danau'],
      tagline: 'Kota bertembok di Adriatik dan danau bertingkat berair toska.',
      summary: 'Kroasia membentang di sepanjang pesisir Adriatik yang jernih. Di selatan, Dubrovnik dikelilingi tembok batu yang bisa disusuri di atasnya. Di tengah, Split dibangun di dalam istana Romawi, dan di pedalaman, Taman Nasional Plitvice punya belasan danau bertingkat yang dihubungkan air terjun dan jalan papan.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Laut sudah hangat tanpa keramaian puncak. Juli–Agustus panas dan sangat ramai.',
      days: [5, 7],
      gateway: 'Bandara Dubrovnik (DBV) atau Zagreb (ZAG)',
      access: 'Dubrovnik–Split sekitar 4,5 jam dengan bus atau kapal cepat. Split–Plitvice sekitar 3,5 jam dengan bus, Zagreb–Plitvice sekitar 2 jam.',
      visa: SCHENGEN + ' Kroasia termasuk Schengen sejak 2023.',
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Tembok kota Dubrovnik', text: 'Berjalan di atas tembok abad pertengahan dengan atap jingga dan laut di bawah.' },
        { title: 'Taman Nasional Plitvice', text: 'Danau bertingkat dan air terjun yang dilalui jalan papan kayu.' },
        { title: 'Istana Diokletianus', text: 'Kota tua Split yang tumbuh di dalam istana kaisar Romawi.' },
        { title: 'Lompat pulau', text: 'Kapal ke Hvar, Korčula, atau Brač dari Split dan Dubrovnik.' }
      ],
      itinerary: [
        'Tiba di Dubrovnik, sore di kota tua.',
        'Tembok kota pagi, kereta gantung ke Bukit Srđ saat senja.',
        'Perjalanan ke Split.',
        'Split dan Istana Diokletianus, atau kapal ke Hvar.',
        'Ke Plitvice, menginap dekat taman.',
        'Plitvice seharian, lalu ke Zagreb.',
        'Zagreb dan pulang.'
      ],
      tips: [
        'Di musim panas, tiket Plitvice dijual per jam masuk; pesan daring lebih dulu.',
        'Jalani tembok Dubrovnik pagi atau sore; tengah hari sangat terik dan tanpa naungan.',
        'Pesan kapal antarpulau lebih awal di Juli–Agustus.'
      ],
      photo: { path: '3/39/Dubrovnik%2C_Croatia_%28Unsplash%29.jpg', w: 5364, by: 'Jonathan Smith', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#d6c2a2', '#c9744a', '#8a4a2e', '#2f8fbf'], sun: [90, 60] }
    },
    {
      id: 'skotlandia',
      name: 'Edinburgh & Highlands',
      place: 'Skotlandia, Britania Raya',
      country: 'Inggris',
      region: 'eropa-barat',
      categories: ['kota', 'gunung', 'danau'],
      tagline: 'Kastel di atas batu vulkanik, lembah berkabut, dan danau panjang.',
      summary: 'Edinburgh dibangun di sekitar kastel di atas batu vulkanik, dengan kota tua abad pertengahan di satu sisi dan kota baru Georgia di sisi lain. Ke utara, Dataran Tinggi Skotlandia menawarkan lembah sunyi seperti Glencoe, Loch Ness, dan Pulau Skye.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan relatif hangat. Agustus ada festival Edinburgh, sehingga hotel penuh dan mahal.',
      days: [5, 6],
      gateway: 'Bandara Edinburgh (EDI)',
      access: 'Trem dari bandara ke pusat kota sekitar 30 menit. Ke Highlands, ikut tur beberapa hari atau sewa mobil (setir kanan, lajur kiri). Kereta Edinburgh–Inverness sekitar 3,5 jam.',
      visa: 'Perlu visa kunjungan Inggris (Standard Visitor) yang diajukan sebelum berangkat. Inggris tidak termasuk Schengen.',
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
      id: 'krakow',
      name: 'Kraków',
      place: 'Polandia',
      country: 'Polandia',
      region: 'eropa-tengah-timur',
      categories: ['budaya', 'kota'],
      tagline: 'Alun-alun abad pertengahan terbesar di Eropa dan sejarah yang menggugah.',
      summary: 'Kraków lolos dari kehancuran Perang Dunia II, sehingga kota tuanya masih utuh: alun-alun Rynek Główny yang luas, Kastel Wawel di tepi sungai, dan kawasan Yahudi Kazimierz. Dari sini, pengunjung bisa ke tambang garam Wieliczka dan ke Memorial Auschwitz-Birkenau.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan cerah. Desember dingin, tetapi pasar Natal di alun-alun meriah.',
      days: [3, 4],
      gateway: 'Bandara Kraków (KRK)',
      access: 'Kereta dari bandara ke stasiun utama sekitar 20 menit. Kota tua cukup dijelajahi dengan berjalan kaki dan trem.',
      visa: SCHENGEN,
      currency: 'Zloty Polandia (PLN)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Rynek Główny', text: 'Alun-alun tua dengan Gedung Kain Sukiennice dan Basilika St. Maria.' },
        { title: 'Kastel Wawel', text: 'Kastel dan katedral raja-raja Polandia di bukit tepi Sungai Wisła.' },
        { title: 'Tambang garam Wieliczka', text: 'Lorong dan kapel yang seluruhnya dipahat dari garam batu.' },
        { title: 'Memorial Auschwitz-Birkenau', text: 'Bekas kamp konsentrasi Nazi, sekitar 1,5 jam dari kota.' }
      ],
      itinerary: [
        'Tiba, alun-alun dan Basilika St. Maria.',
        'Kastel Wawel, lalu Kazimierz.',
        'Memorial Auschwitz-Birkenau dengan tur berpemandu.',
        'Tambang garam Wieliczka, lalu pulang.'
      ],
      tips: [
        'Kunjungan ke Auschwitz-Birkenau perlu reservasi jam masuk; pesan jauh hari lewat situs resmi memorial.',
        'Bersikap hormat di memorial: berpakaian sopan dan tidak berfoto berpose.',
        'Harga di Polandia lebih murah daripada Eropa Barat, cocok untuk perjalanan hemat.'
      ],
      photo: { path: '1/1d/02024_0143_Main_Market_Square_in_Krak%C3%B3w.jpg', w: 4928, by: 'Silar', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f0b99a', '#fbe0cf', '#fff1de', '#b8a6a2', '#6e5e5f', '#453a3c', '#8b8fa8'], sun: [320, 75], water: true }
    },
    {
      id: 'venesia',
      name: 'Venesia',
      place: 'Veneto, Italia',
      country: 'Italia',
      region: 'eropa-selatan',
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
      id: 'andalusia',
      name: 'Andalusia',
      place: 'Sevilla, Granada, dan Córdoba, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      categories: ['budaya', 'kota'],
      tagline: 'Jejak Al-Andalus: Alhambra, Mezquita, dan istana Alcázar.',
      summary: 'Selama hampir delapan abad, Spanyol selatan menjadi bagian dari dunia Islam, dan jejaknya masih megah di tiga kota Andalusia. Granada punya Alhambra di bukit, Córdoba punya Mezquita dengan hutan lengkungnya, dan Sevilla punya Real Alcázar, katedral raksasa, serta pertunjukan flamenco.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus bisa di atas 40°C.',
      days: [5, 6],
      gateway: 'Bandara Sevilla (SVQ) atau Málaga (AGP)',
      access: 'Sevilla–Córdoba sekitar 45 menit dengan kereta cepat, Córdoba–Granada sekitar 1,5 jam. Dari Madrid ke Sevilla sekitar 2,5 jam dengan kereta cepat.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Alhambra', text: 'Istana dan benteng Nasrid dengan ukiran halus, kolam, dan taman Generalife.' },
        { title: 'Mezquita Córdoba', text: 'Bekas masjid agung dengan ratusan lengkung bergaris merah putih.' },
        { title: 'Real Alcázar Sevilla', text: 'Istana bergaya Mudéjar dengan taman-taman berair mancur.' },
        { title: 'Plaza de España', text: 'Lapangan setengah lingkaran berhias ubin keramik di Sevilla.' }
      ],
      itinerary: [
        'Tiba di Sevilla, kota tua dan Katedral.',
        'Real Alcázar dan Plaza de España, malam flamenco.',
        'Ke Córdoba, Mezquita dan kawasan Judería.',
        'Ke Granada, sore di Albaicín menghadap Alhambra.',
        'Alhambra seharian.',
        'Pulang dari Granada atau lewat Málaga.'
      ],
      tips: [
        'Tiket Alhambra sering habis berminggu-minggu sebelumnya; pesan daring di situs resmi sejak awal.',
        'Albaicín di Granada punya beberapa restoran halal dan masjid.',
        'Banyak tempat tutup siang hari saat panas; atur kegiatan pagi dan sore.'
      ],
      photo: { path: '8/89/Alhambra%2C_Spain_%28Unsplash%29.jpg', w: 4592, by: 'Victoriano Izquierdo', license: 'CC0' },
      scene: { type: 'medina', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#e0c49a', '#c99a6a', '#8a6040', '#c89f74'], sun: [320, 80] }
    },
    {
      id: 'bruges-brussel',
      name: 'Bruges & Brussel',
      place: 'Belgia',
      country: 'Belgia',
      region: 'eropa-barat',
      categories: ['budaya', 'kota'],
      tagline: 'Kanal abad pertengahan, alun-alun berlapis emas, dan cokelat.',
      summary: 'Belgia kecil dan mudah dijelajahi dengan kereta. Brussel punya Grand-Place, salah satu alun-alun terindah di Eropa, dan Atomium. Sejam dari sana, Bruges adalah kota abad pertengahan yang terpelihara, dengan kanal, jembatan batu, dan menara lonceng. Di antara keduanya, waffle, kentang goreng, dan cokelat ada di mana-mana.',
      bestTime: 'April–September',
      bestTimeNote: 'Hari panjang dan nyaman untuk berjalan. Desember dingin, tetapi ada pasar Natal.',
      days: [2, 3],
      gateway: 'Bandara Brussel (BRU)',
      access: 'Kereta dari bandara ke pusat Brussel sekitar 20 menit. Brussel–Bruges sekitar 1 jam dengan kereta; Gent bisa disinggahi di tengah jalan.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 6500000 },
      highlights: [
        { title: 'Grand-Place', text: 'Alun-alun dikelilingi gedung serikat dagang berhias emas.' },
        { title: 'Kanal Bruges', text: 'Naik perahu atau berjalan di sepanjang kanal dan jembatan batu.' },
        { title: 'Menara Belfort', text: 'Menara lonceng di alun-alun Bruges dengan pemandangan atap kota.' },
        { title: 'Atomium', text: 'Monumen berbentuk molekul besi raksasa di utara Brussel.' }
      ],
      itinerary: [
        'Tiba di Brussel, Grand-Place, Manneken Pis, dan galeri Saint-Hubert.',
        'Seharian di Bruges: kanal, Belfort, dan Markt.',
        'Gent atau Atomium, lalu pulang.'
      ],
      tips: [
        'Bruges paling tenang pagi dan malam, setelah rombongan tur harian pulang.',
        'Tiket kereta akhir pekan di Belgia biasanya lebih murah.',
        'Kentang goreng Belgia sering digoreng dengan lemak sapi; tanyakan bila perlu.'
      ],
      photo: { path: '9/98/Two_white_boats_moored_in_a_canal_in_Bruges%2C_by_Linh_Nguyen.jpg', w: 1200, by: 'Linh Nguyen', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#c9a68a', '#8a5a42', '#5a3a2a', '#6f8394'], sun: [80, 70] }
    },
    {
      id: 'kopenhagen',
      name: 'Kopenhagen',
      place: 'Denmark',
      country: 'Denmark',
      region: 'eropa-utara',
      categories: ['kota', 'budaya'],
      tagline: 'Rumah warna-warni di Nyhavn dan kota sepeda yang santai.',
      summary: 'Kopenhagen adalah kota yang rapi, datar, dan ramah sepeda. Deretan rumah warna-warni di Nyhavn menjadi ikonnya, taman hiburan Tivoli beroperasi sejak 1843, dan desain Denmark terasa di mana-mana, dari jembatan sampai kafe.',
      bestTime: 'Mei–Agustus',
      bestTimeNote: 'Hari sangat panjang dan hangat. Musim dingin gelap dan dingin, tetapi pasar Natal Tivoli meriah.',
      days: [3, 4],
      gateway: 'Bandara Kopenhagen (CPH)',
      access: 'Metro dari bandara ke pusat kota sekitar 15 menit. Sewa sepeda adalah cara terbaik berkeliling; Malmö di Swedia hanya 35 menit dengan kereta lewat Jembatan Øresund.',
      visa: SCHENGEN,
      currency: 'Krone Denmark (DKK)',
      flight: TRANSIT,
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8000000 },
      highlights: [
        { title: 'Nyhavn', text: 'Kanal dengan rumah warna-warni dan kapal kayu tua.' },
        { title: 'Tivoli', text: 'Taman hiburan klasik di tengah kota, paling cantik saat malam.' },
        { title: 'Istana dan kastel', text: 'Rosenborg, Christiansborg, dan pergantian pengawal di Amalienborg.' },
        { title: 'Museum Louisiana', text: 'Museum seni modern di tepi laut, sekitar 35 menit di utara kota.' }
      ],
      itinerary: [
        'Tiba, Nyhavn dan tur perahu kanal.',
        'Bersepeda ke Rosenborg, Amalienborg, dan Patung Putri Duyung; malam di Tivoli.',
        'Museum Louisiana atau Malmö.',
        'Christiania dan Torvehallerne, lalu pulang.'
      ],
      tips: [
        'Kopenhagen termasuk kota termahal di Eropa; makan siang di pasar makanan lebih hemat.',
        'Ikuti aturan jalur sepeda dengan ketat; pejalan kaki jangan berdiri di jalurnya.',
        'Hampir semua tempat menerima kartu; uang tunai jarang dipakai.'
      ],
      photo: { path: '2/23/Nyhavn%2C_Copenaghen%2C_Danemark_%28Unsplash%29.jpg', w: 6000, by: 'Julien Widmer', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#e0b46a', '#c9604a', '#4a5a8a', '#4f7fa0'], sun: [80, 60] }
    },
    {
      id: 'lapland',
      name: 'Lapland',
      place: 'Lapland, Finlandia',
      country: 'Finlandia',
      region: 'eropa-utara',
      categories: ['satwa', 'gunung'],
      tagline: 'Aurora, kereta luncur husky, dan salju di Lingkar Arktik.',
      summary: 'Di utara Finlandia, musim dingin berarti hutan pinus yang tertutup salju, malam panjang, dan peluang melihat aurora borealis menari di langit. Siangnya diisi naik kereta luncur yang ditarik anjing husky atau rusa kutub, dan di Rovaniemi kamu bisa melangkah melewati garis Lingkar Arktik.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Salju tebal dan malam gelap untuk aurora. September ada warna musim gugur (ruska) dan aurora pertama.',
      days: [4, 5],
      gateway: 'Bandara Rovaniemi (RVN)',
      access: 'Terbang ke Helsinki, lalu lanjut ke Rovaniemi, Ivalo, atau Kittilä. Alternatif: kereta malam Helsinki–Rovaniemi sekitar 10–12 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT + ', lalu penerbangan domestik dari Helsinki',
      cost: { hemat: 2200000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Aurora borealis', text: 'Berburu aurora jauh dari lampu kota pada malam yang cerah.' },
        { title: 'Safari husky', text: 'Mengendalikan kereta luncur yang ditarik tim anjing husky.' },
        { title: 'Rusa kutub', text: 'Mengunjungi peternakan rusa kutub suku Sámi dan naik kereta luncurnya.' },
        { title: 'Lingkar Arktik', text: 'Garis Lingkar Arktik dan desa Sinterklas di Rovaniemi.' }
      ],
      itinerary: [
        'Tiba di Rovaniemi, Museum Arktikum, malam berburu aurora.',
        'Safari husky, sore ke Lingkar Arktik.',
        'Peternakan rusa kutub, pindah ke Levi atau Saariselkä.',
        'Snowshoe atau ski, malam di kabin kaca untuk melihat aurora.',
        'Kembali ke Helsinki.'
      ],
      tips: [
        'Suhu bisa di bawah −20°C; tur biasanya meminjamkan baju termal, tetapi bawa lapisan dalam yang hangat.',
        'Aurora tidak pernah dijamin; sediakan beberapa malam dan pantau prakiraan aurora serta awan.',
        'Pesan tur dan penginapan Desember jauh hari; masa libur Natal paling mahal.'
      ],
      photo: { path: 'a/ae/Aurora_borealis_over_Lapland_%28Unsplash%29.jpg', w: 7360, by: 'Vincent Guth', license: 'CC0' },
      scene: { type: 'aurora', palette: ['#0f1a33', '#23355c', '#e6ecff', '#2b3347', '#1c2233', '#e9eef5', '#5fe0a8'], sun: [320, 50] }
    },
    {
      id: 'bled-ljubljana',
      name: 'Bled & Ljubljana',
      place: 'Slovenia',
      country: 'Slovenia',
      region: 'eropa-tengah-timur',
      categories: ['danau', 'gunung', 'kota'],
      tagline: 'Gereja di pulau kecil di tengah danau Alpen.',
      summary: 'Slovenia kecil tetapi hijau dan rapi. Danau Bled punya pulau mungil dengan gereja di tengahnya dan kastel di atas tebing, sementara Danau Bohinj di dekatnya lebih sunyi dan dikelilingi Pegunungan Julian. Ibu kotanya, Ljubljana, adalah kota tua yang santai di tepi sungai, bebas mobil di pusatnya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat untuk berenang dan mendaki. Juli–Agustus Bled ramai; musim dingin sejuk dan bersalju.',
      days: [3, 4],
      gateway: 'Bandara Ljubljana (LJU)',
      access: 'Bus Ljubljana–Bled sekitar 1 jam 20 menit. Alternatif masuk lewat Venesia atau Zagreb, sekitar 2–3 jam dengan bus ke Ljubljana.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5000000 },
      highlights: [
        { title: 'Pulau Bled', text: 'Naik perahu pletna ke gereja di pulau dan bunyikan lonceng keinginan.' },
        { title: 'Kastel Bled', text: 'Kastel di atas tebing dengan pemandangan danau dan Alpen.' },
        { title: 'Ngarai Vintgar', text: 'Jalan papan kayu di sepanjang sungai jernih di ngarai sempit.' },
        { title: 'Kota tua Ljubljana', text: 'Jembatan Naga, Tiga Jembatan, dan kafe di tepi Sungai Ljubljanica.' }
      ],
      itinerary: [
        'Tiba di Ljubljana, kota tua dan kastel di bukit.',
        'Ke Bled: pulau, kastel, dan berjalan mengelilingi danau.',
        'Ngarai Vintgar pagi, siang ke Danau Bohinj.',
        'Kembali ke Ljubljana dan pulang.'
      ],
      tips: [
        'Tiket Ngarai Vintgar perlu dipesan daring di musim ramai.',
        'Datang ke Bled pagi untuk menikmati danau sebelum ramai.',
        'Kue krim Bled (kremšnita) wajib dicoba di kafe tepi danau.'
      ],
      photo: { path: '7/79/Bled-263082.jpg', w: 5939, by: 'Naomi Suzuki', license: 'CC0' },
      scene: { type: 'danau', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#8f9c8e', '#5f6f5c', '#3f4c3c', '#4f9fb0'], sun: [300, 60] }
    },
    {
      id: 'sarajevo-mostar',
      name: 'Sarajevo & Mostar',
      place: 'Bosnia dan Herzegovina',
      country: 'Bosnia dan Herzegovina',
      region: 'eropa-selatan',
      categories: ['budaya', 'kota'],
      tagline: 'Bazar Utsmani, masjid tua, dan jembatan batu di atas sungai hijau.',
      summary: 'Bosnia dan Herzegovina adalah pertemuan budaya Utsmani, Austro-Hungaria, dan Balkan. Sarajevo punya bazar Baščaršija dengan masjid dan kedai kopi Bosnia, sementara Mostar terkenal dengan Stari Most, jembatan batu yang melengkung di atas Sungai Neretva yang hijau. Makanan halal mudah ditemukan.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus Mostar bisa di atas 35°C; musim dingin Sarajevo bersalju.',
      days: [3, 4],
      gateway: 'Bandara Sarajevo (SJJ)',
      access: 'Kereta Sarajevo–Mostar sekitar 2 jam melewati lembah Neretva yang indah. Banyak pelancong datang lewat darat dari Dubrovnik, sekitar 3 jam ke Mostar.',
      visa: 'Perlu visa Bosnia dan Herzegovina. Pemegang visa Schengen multi-entri yang masih berlaku umumnya bisa masuk tanpa visa terpisah; pastikan ke kedutaan sebelum berangkat.',
      currency: 'Mark konvertibel (BAM)',
      flight: TRANSIT,
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3200000 },
      highlights: [
        { title: 'Baščaršija', text: 'Bazar tua dengan Masjid Gazi Husrev-beg, kerajinan tembaga, dan ćevapi.' },
        { title: 'Stari Most', text: 'Jembatan Utsmani di Mostar, tempat penyelam lokal melompat ke sungai.' },
        { title: 'Terowongan Harapan', text: 'Terowongan yang menjadi jalur hidup Sarajevo saat dikepung pada 1990-an.' },
        { title: 'Blagaj dan Kravice', text: 'Tekke darwis di mata air Buna dan air terjun Kravice untuk berenang.' }
      ],
      itinerary: [
        'Tiba di Sarajevo, Baščaršija dan Masjid Gazi Husrev-beg.',
        'Terowongan Harapan dan museum sejarah perang, sore di Benteng Kuning.',
        'Kereta ke Mostar, Stari Most saat senja.',
        'Blagaj dan Kravice, lalu kembali ke Sarajevo atau lanjut ke Dubrovnik.'
      ],
      tips: [
        'Jangan berjalan keluar jalur di daerah pedesaan; sisa ranjau dari masa perang masih ada di beberapa tempat.',
        'Bawa uang tunai mark; euro kadang diterima, tetapi kembaliannya dalam mark.',
        'Kopi Bosnia disajikan dalam džezva; nikmati perlahan, bukan sambil terburu-buru.'
      ],
      photo: { path: 'b/b0/Old_Bridge_in_Mostar_during_sunset.jpg', w: 4656, by: 'Duesseljan', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc6e4', '#e2eef4', '#fff3da', '#a9b48f', '#7a7f6a', '#4a4c3e', '#3f9f8a'], sun: [80, 64], landmark: 'masjid', water: true }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
