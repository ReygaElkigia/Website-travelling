/* Destinasi di Prancis. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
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
      coords: [48.8566, 2.3522],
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
      id: 'nice-cote-dazur',
      name: 'Nice & Côte d’Azur',
      place: 'Provence-Alpes-Côte d’Azur, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [43.6950, 7.2650],
      categories: ['pantai', 'kota'],
      tagline: 'Riviera Prancis: laut biru, kota tua berwarna, dan desa di atas tebing.',
      summary: 'Nice adalah kota utama Riviera Prancis dengan Promenade des Anglais di sepanjang Teluk Malaikat yang biru, kota tua berwarna oker, dan pasar bunga Cours Saleya. Kereta pesisir menghubungkan Monako, Cannes, Antibes, dan Menton dalam hitungan menit, sementara desa-desa seperti Èze dan Saint-Paul-de-Vence bertengger di atas bukit.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Hangat dan laut cukup hangat untuk berenang tanpa keramaian puncak. Juli–Agustus sangat ramai; musim dingin sejuk dan cerah.',
      days: [3, 5],
      gateway: 'Bandara Nice Côte d’Azur (NCE)',
      access: 'Trem dari bandara ke pusat kota sekitar 30 menit. Kereta TER menyusuri pesisir ke Monako (20 menit), Cannes (40 menit), dan Menton.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Kota Tua dan Colline du Château', text: 'Gang-gang berwarna dan bukit dengan pemandangan teluk.' },
        { title: 'Èze', text: 'Desa abad pertengahan di puncak tebing di atas laut.' },
        { title: 'Monako', text: 'Kerajaan mini dengan pelabuhan kapal pesiar dan Kasino Monte-Carlo.' },
        { title: 'Cannes dan Antibes', text: 'Kota festival film dan kota benteng dengan Museum Picasso.' }
      ],
      itinerary: [
        'Tiba, sore di Promenade des Anglais.',
        'Kota tua, pasar Cours Saleya, Colline du Château.',
        'Èze dan Monako.',
        'Antibes dan Cannes.',
        'Pulang atau lanjut ke Provence.'
      ],
      tips: [
        'Pantai Nice berbatu kerikil; bawa sandal air.',
        'Kereta TER jauh lebih murah dan cepat daripada taksi di sepanjang pesisir.',
        'Coba socca, panekuk kacang arab khas Nice.'
      ],
      photo: { path: 'c/c2/Eze_in_Frankreich_-_Blick_%C3%BCber_das_Mittelmeer.jpg', w: 8160, by: 'Jackson EW', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#b9b0a0', '#7a8a6a', '#3f5a42', '#2f7fc0'], sun: [300, 64], palms: false }
    },
    {
      id: 'provence',
      name: 'Provence',
      place: 'Prancis Selatan',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [43.9493, 4.8055],
      categories: ['budaya', 'kota'],
      tagline: 'Ladang lavender ungu, desa di atas bukit, dan kota kepausan Avignon.',
      summary: 'Provence adalah wilayah selatan Prancis yang terkenal dengan ladang lavender, kebun zaitun, dan cahaya keemasan yang memikat para pelukis. Avignon punya Istana Paus raksasa, Arles menyimpan arena Romawi dan jejak Van Gogh, Pont du Gard adalah akuaduk Romawi bertingkat tiga, dan desa-desa Luberon seperti Gordes dan Roussillon bertengger di atas bukit.',
      bestTime: 'Juni–Juli, September',
      bestTimeNote: 'Lavender mekar akhir Juni hingga pertengahan Juli. September lebih sepi dan musim panen anggur.',
      days: [3, 5],
      gateway: 'Bandara Marseille Provence (MRS)',
      access: 'TGV dari Paris ke Avignon sekitar 2 jam 40 menit. Sewa mobil paling praktis untuk ke desa-desa Luberon dan ladang lavender.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Ladang lavender Valensole', text: 'Baris-baris lavender ungu sejauh mata memandang di awal musim panas.' },
        { title: 'Istana Paus, Avignon', text: 'Istana Gotik terbesar di dunia dan jembatan Saint-Bénézet.' },
        { title: 'Pont du Gard', text: 'Akuaduk Romawi setinggi 49 meter di atas sungai.' },
        { title: 'Gordes dan Roussillon', text: 'Desa batu di atas bukit dan desa berwarna oker.' }
      ],
      itinerary: [
        'TGV ke Avignon, Istana Paus dan jembatan.',
        'Pont du Gard dan Arles.',
        'Desa-desa Luberon: Gordes, Roussillon, Biara Sénanque.',
        'Ladang lavender Valensole, Aix-en-Provence.',
        'Pulang atau lanjut ke Riviera.'
      ],
      tips: [
        'Pasar mingguan desa, seperti Pasar Selasa di Lourmarin, adalah bagian terbaik dari Provence.',
        'Ladang lavender milik petani; jangan masuk dan memetik.',
        'Musim panas sangat panas di siang hari; mulai pagi-pagi.'
      ],
      photo: { path: 'd/df/DSC_8758_2_-_Flickr_-_Gabriele_Spalla.jpg', w: 5568, by: 'Gabriele Spalla', license: 'Domain publik' },
      scene: { type: 'toskana', palette: ['#b8c8ea', '#e6eaf6', '#fff3e0', '#a88ac8', '#8a6aa8', '#5a8a4a', '#d9b48a'], sun: [300, 64], village: false }
    },
    {
      id: 'mont-saint-michel',
      name: 'Mont-Saint-Michel & Normandia',
      place: 'Normandia, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [48.6361, -1.5115],
      categories: ['budaya', 'pantai'],
      tagline: 'Biara di pulau pasang surut, tebing kapur Étretat, dan pantai pendaratan D-Day.',
      summary: 'Mont-Saint-Michel adalah biara abad pertengahan di atas pulau batu yang dikelilingi air saat pasang tinggi, salah satu pemandangan paling ikonik di Eropa. Normandia di sekitarnya punya tebing kapur dan lengkung batu Étretat, kota pelabuhan Honfleur yang dilukis para impresionis, dan pantai-pantai pendaratan D-Day 1944 dengan museum dan makam perang.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan cuaca lebih stabil. Pasang tertinggi terjadi sekitar ekuinoks Maret dan September.',
      days: [2, 4],
      gateway: 'Bandara Paris Charles de Gaulle (CDG)',
      access: 'Kereta dari Paris ke Rennes sekitar 1,5 jam, lalu bus ke Mont-Saint-Michel sekitar 1 jam 10 menit. Sewa mobil untuk Étretat, Honfleur, dan pantai D-Day.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5000000 },
      highlights: [
        { title: 'Biara Mont-Saint-Michel', text: 'Biara Gotik di puncak pulau dengan jalan sempit di bawahnya.' },
        { title: 'Tebing Étretat', text: 'Tebing kapur putih dengan lengkung batu di atas laut.' },
        { title: 'Pantai D-Day', text: 'Pantai Omaha, Juno, dan museum Perang Dunia II.' },
        { title: 'Honfleur', text: 'Pelabuhan tua dengan rumah-rumah tinggi beratap batu tulis.' }
      ],
      itinerary: [
        'Perjalanan dari Paris, sore dan malam di Mont-Saint-Michel.',
        'Pantai D-Day dan Bayeux.',
        'Honfleur dan Étretat.',
        'Kembali ke Paris.'
      ],
      tips: [
        'Menginap semalam di atau dekat pulau untuk melihatnya tanpa rombongan tur.',
        'Jangan berjalan di dataran pasir tanpa pemandu; pasang naik sangat cepat.',
        'Coba omelet La Mère Poulard dan crêpe dengan sari apel Normandia (bersoda tanpa alkohol tersedia).'
      ],
      photo: { path: '0/0d/Mont_St_Michel_at_sunrise.jpg', w: 6000, by: 'Lynx1211', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'cermin', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#a7acb4', '#6b6f7a', '#3f434d', '#8a9aa8'], sun: [300, 64] }
    },
    {
      id: 'lembah-loire',
      name: 'Lembah Loire',
      place: 'Centre-Val de Loire, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [47.3249, 1.0703],
      categories: ['budaya'],
      tagline: 'Istana-istana Renaisans di sepanjang sungai, taman, dan kebun anggur.',
      summary: 'Lembah Loire disebut Taman Prancis dan dipenuhi lebih dari 300 château, istana tempat para raja dan bangsawan Renaisans berburu dan berpesta. Chambord dengan tangga spiral ganda rancangan da Vinci, Chenonceau yang membentang di atas Sungai Cher, dan taman-taman Villandry adalah yang paling terkenal. Jalur sepeda Loire à Vélo menghubungkan semuanya.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Taman berbunga di musim semi; warna musim gugur dan panen anggur di Oktober.',
      days: [2, 3],
      gateway: 'Bandara Paris Charles de Gaulle (CDG)',
      access: 'Kereta dari Paris ke Tours atau Blois sekitar 1–1,5 jam. Sewa sepeda, mobil, atau ikut minibus tur ke château.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Château de Chambord', text: 'Istana Renaisans terbesar dengan 400 ruangan dan atap penuh menara.' },
        { title: 'Château de Chenonceau', text: 'Istana anggun yang dibangun di atas lengkungan sungai.' },
        { title: 'Taman Villandry', text: 'Taman geometris dengan petak sayur dan bunga hias.' },
        { title: 'Loire à Vélo', text: 'Jalur sepeda datar di sepanjang sungai.' }
      ],
      itinerary: [
        'Kereta ke Blois, Château de Blois dan Chambord.',
        'Chenonceau dan Amboise dengan Clos Lucé, rumah terakhir da Vinci.',
        'Villandry atau bersepeda, lalu kembali ke Paris.'
      ],
      tips: [
        'Pilih dua atau tiga château per hari agar tidak terburu-buru.',
        'Beli tiket château daring untuk musim panas.',
        'Amboise atau Tours adalah basis menginap yang nyaman.'
      ],
      photo: { path: '1/16/ChateauxDeChambord_Mai_2024.jpg', w: 4032, by: 'DgOlsen', license: 'CC0' },
      scene: { type: 'toskana', palette: ['#b9cfe4', '#e8eef4', '#fff6e4', '#c9c08a', '#8fa36a', '#4f6a42', '#d8c8a8'], sun: [300, 60], village: false }
    },
    {
      id: 'chamonix',
      name: 'Chamonix-Mont-Blanc',
      place: 'Haute-Savoie, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [45.9237, 6.8694],
      categories: ['gunung'],
      tagline: 'Kota pegunungan di kaki puncak tertinggi Eropa Barat.',
      summary: 'Chamonix terletak di lembah di bawah Mont Blanc, puncak tertinggi di Eropa Barat setinggi 4.806 m. Kereta gantung Aiguille du Midi naik hampir 2.800 m dalam 20 menit ke teras di atas gletser, kereta gigi Montenvers menuju Mer de Glace, dan jalur pendakian musim panas serta lereng ski musim dingin ada di segala arah.',
      bestTime: 'Juni–September, Desember–April',
      bestTimeNote: 'Musim panas untuk mendaki dan kereta gantung; musim dingin untuk ski. Cuaca pegunungan cepat berubah.',
      days: [2, 4],
      gateway: 'Bandara Jenewa (GVA)',
      access: 'Shuttle bus dari Bandara Jenewa ke Chamonix sekitar 1–1,5 jam. Kereta dari Paris lewat Saint-Gervais sekitar 6 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Aiguille du Midi', text: 'Kereta gantung ke 3.842 m dengan ruang kaca Step into the Void.' },
        { title: 'Mer de Glace', text: 'Gletser terbesar di Prancis, dicapai dengan kereta gigi Montenvers.' },
        { title: 'Lac Blanc', text: 'Pendakian ke danau dengan pantulan Mont Blanc.' },
        { title: 'Ski Vallée Blanche', text: 'Rute ski off-piste legendaris sepanjang 20 km dengan pemandu.' }
      ],
      itinerary: [
        'Tiba dari Jenewa, jalan di pusat kota.',
        'Aiguille du Midi pagi-pagi, Mer de Glace sore.',
        'Pendakian Lac Blanc.',
        'Pulang.'
      ],
      tips: [
        'Naik Aiguille du Midi pagi saat cuaca paling cerah; cek webcam dulu.',
        'Penyakit ketinggian bisa terasa di atas 3.800 m; jangan berlari.',
        'Kartu Mont Blanc Multipass menghemat biaya kereta gantung.'
      ],
      photo: { path: '1/1f/Chamonix_valley_from_la_Fl%C3%A9g%C3%A8re%2C2010_07.JPG', w: 3750, by: 'Ximonic, Simo Räsänen', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#6f8a6a', '#3f5a42', '#9fc3d6'], sun: [80, 56] }
    },
    {
      id: 'lyon',
      name: 'Lyon',
      place: 'Auvergne-Rhône-Alpes, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [45.7640, 4.8357],
      categories: ['kota', 'budaya'],
      tagline: 'Ibu kota kuliner Prancis dengan lorong rahasia dan kota Renaisans.',
      summary: 'Lyon sering disebut ibu kota gastronomi Prancis, dengan bouchon, restoran kecil tradisional, dan pasar Les Halles Paul Bocuse. Kota Tua Vieux Lyon bergaya Renaisans menyembunyikan traboule, lorong-lorong rahasia di antara gedung, sementara Basilika Fourvière di atas bukit mengawasi pertemuan Sungai Rhône dan Saône. Setiap Desember, Fête des Lumières menyalakan seluruh kota.',
      bestTime: 'April–Juni, September–Oktober, awal Desember',
      bestTimeNote: 'Cuaca nyaman. Festival Cahaya sekitar 8 Desember sangat ramai.',
      days: [2, 3],
      gateway: 'Bandara Lyon Saint-Exupéry (LYS)',
      access: 'TGV dari Paris sekitar 2 jam. Rhônexpress dari bandara ke pusat kota sekitar 30 menit. Metro dan funikular ke Fourvière.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Vieux Lyon dan traboule', text: 'Lorong tersembunyi di antara rumah Renaisans.' },
        { title: 'Basilika Notre-Dame de Fourvière', text: 'Basilika berhias mozaik dengan pemandangan kota.' },
        { title: 'Les Halles Paul Bocuse', text: 'Pasar makanan kelas atas dengan keju dan kue.' },
        { title: 'Fête des Lumières', text: 'Festival cahaya yang menyulap gedung-gedung menjadi layar.' }
      ],
      itinerary: [
        'TGV dari Paris, Vieux Lyon dan traboule.',
        'Fourvière, teater Romawi, dan Les Halles.',
        'Presqu’île, Croix-Rousse, lalu lanjut.'
      ],
      tips: [
        'Banyak hidangan bouchon berbahan babi; tanyakan menu ikan atau ayam bila perlu.',
        'Lyon adalah persinggahan bagus antara Paris dan Pegunungan Alpen.',
        'Lyon City Card mencakup museum dan transportasi.'
      ],
      photo: { path: '4/4a/Lyon_5e_-_Chemin_de_Montauban_-_Couvent_des_Carmes_d%C3%A9chauss%C3%A9s%2C_vue_sur_Lyon_%2808%29.jpg', w: 4128, by: 'Romainbehar', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#e0b48a', '#b8865a', '#8a5a3a', '#6f8aa8'], sun: [300, 64], bridge: false }
    },
    {
      id: 'bordeaux',
      name: 'Bordeaux',
      place: 'Nouvelle-Aquitaine, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [44.8378, -0.5792],
      categories: ['kota', 'budaya'],
      tagline: 'Kota batu kekuningan di tepi sungai dan bukit pasir tertinggi Eropa.',
      summary: 'Bordeaux adalah kota pelabuhan abad ke-18 dengan fasad batu kekuningan yang membentuk salah satu kawasan perkotaan Warisan Dunia terbesar. Miroir d’Eau, kolam cermin raksasa di depan Place de la Bourse, memantulkan gedung-gedungnya, dan Cité du Vin bercerita tentang sejarah anggur. Satu jam ke barat, Dune du Pilat adalah bukit pasir tertinggi di Eropa di tepi Samudra Atlantik.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Hangat dan cerah. September–Oktober musim panen anggur.',
      days: [2, 3],
      gateway: 'Bandara Bordeaux-Mérignac (BOD)',
      access: 'TGV dari Paris sekitar 2 jam. Trem di pusat kota. Kereta ke Arcachon sekitar 1 jam, lalu bus ke Dune du Pilat.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Miroir d’Eau', text: 'Kolam cermin di depan Place de la Bourse, indah saat senja.' },
        { title: 'Dune du Pilat', text: 'Bukit pasir setinggi lebih dari 100 m di antara hutan pinus dan laut.' },
        { title: 'Saint-Émilion', text: 'Desa abad pertengahan di tengah kebun anggur dengan gereja batu monolit.' },
        { title: 'Cité du Vin', text: 'Museum interaktif tentang budaya anggur dunia.' }
      ],
      itinerary: [
        'TGV dari Paris, kota tua dan Miroir d’Eau.',
        'Dune du Pilat dan Arcachon.',
        'Saint-Émilion, lalu kembali.'
      ],
      tips: [
        'Coba canelé, kue kecil karamel khas Bordeaux.',
        'Saint-Émilion menarik untuk arsitekturnya meski tidak minum anggur.',
        'Naik Dune du Pilat lewat tangga di musim ramai.'
      ],
      photo: { path: '4/4c/Bordeaux%2C_France_%28Unsplash_ulhxvMjzI_4%29.jpg', w: 5196, by: 'Juan Di Nella', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#e8d4a8', '#c8a86a', '#8a6a3a', '#7c96b0'], sun: [300, 64], bridge: false }
    },
    {
      id: 'alsace',
      name: 'Strasbourg & Alsace',
      place: 'Grand Est, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [48.5734, 7.7521],
      categories: ['kota', 'budaya'],
      tagline: 'Rumah kayu berwarna di tepi kanal dan pasar Natal paling terkenal di Eropa.',
      summary: 'Alsace di perbatasan Jerman memadukan budaya Prancis dan Jerman. Strasbourg punya katedral Gotik merah muda dan kawasan Petite France dengan rumah kayu di tepi kanal, serta menjadi tempat Parlemen Eropa. Colmar dan desa-desa di Jalur Anggur Alsace seperti Riquewihr dan Eguisheim tampak seperti negeri dongeng, terutama saat pasar Natal.',
      bestTime: 'Mei–September, akhir November–Desember',
      bestTimeNote: 'Musim panas hangat dengan bunga di jendela; pasar Natal dari akhir November hingga akhir Desember.',
      days: [2, 3],
      gateway: 'Bandara Strasbourg (SXB) atau Basel-Mulhouse (BSL)',
      access: 'TGV dari Paris ke Strasbourg sekitar 1 jam 50 menit. Kereta ke Colmar sekitar 30 menit; bus atau mobil ke desa-desa anggur.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Petite France', text: 'Rumah kayu, kanal, dan jembatan tertutup di Strasbourg.' },
        { title: 'Katedral Strasbourg', text: 'Katedral batu pasir merah muda dengan jam astronomi.' },
        { title: 'Colmar', text: 'Kota kanal berwarna dengan kawasan Little Venice.' },
        { title: 'Pasar Natal', text: 'Pasar Natal tertua di Prancis dengan lampu dan kue jahe.' }
      ],
      itinerary: [
        'TGV dari Paris, katedral dan Petite France.',
        'Colmar dan desa Riquewihr serta Eguisheim.',
        'Kastel Haut-Kœnigsbourg, lalu pulang.'
      ],
      tips: [
        'Hotel di musim pasar Natal penuh berbulan-bulan sebelumnya.',
        'Coba tarte flambée dengan isian keju dan bawang bila menghindari babi.',
        'Alsace mudah digabung dengan Swiss atau Jerman selatan.'
      ],
      photo: { path: '4/49/Strasbourg_Petite-France_place_Benjamin-Zix_septembre_2015.jpg', w: 3200, by: 'Claude Truong-Ngoc', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'kanal', palette: ['#b9cfe4', '#e8eef4', '#fff6e4', '#e8b48a', '#c8865a', '#8a5a3a', '#6f8aa8'], sun: [300, 60] }
    },
    {
      id: 'korsika',
      name: 'Korsika',
      place: 'Prancis (Laut Tengah)',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [41.9192, 8.7386],
      categories: ['pantai', 'gunung', 'laut'],
      tagline: 'Pulau pegunungan di Laut Tengah dengan teluk merah dan kota di atas tebing.',
      summary: 'Korsika disebut Pulau Keindahan, dengan pegunungan granit yang menjulang langsung dari laut biru kehijauan. Bonifacio adalah kota tua di atas tebing kapur putih, Calanques de Piana berupa tebing granit merah di atas teluk, dan jalur GR20 termasuk pendakian tersulit di Eropa. Ajaccio, kota kelahiran Napoleon, menjadi pintu masuk utama.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Hangat dan tidak terlalu ramai. Juli–Agustus penuh wisatawan Eropa.',
      days: [4, 6],
      gateway: 'Bandara Ajaccio (AJA) atau Bastia (BIA)',
      access: 'Penerbangan dari Paris atau Nice sekitar 1–1,5 jam, atau feri dari Nice, Marseille, dan Toulon. Sewa mobil untuk menjelajah jalan pegunungan.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Bonifacio', text: 'Kota tua di tepi tebing putih di ujung selatan pulau.' },
        { title: 'Calanques de Piana', text: 'Tebing granit merah dengan jalan dan perahu di bawahnya.' },
        { title: 'Pantai Palombaggia', text: 'Pasir putih dan pinus di tepi laut toska.' },
        { title: 'Scandola', text: 'Cagar alam laut yang hanya bisa didatangi dengan perahu.' }
      ],
      itinerary: [
        'Tiba di Ajaccio, kota tua.',
        'Calanques de Piana dan Porto.',
        'Perahu ke Scandola.',
        'Ke selatan, Bonifacio.',
        'Pantai Palombaggia dan Porto-Vecchio.',
        'Pulang.'
      ],
      tips: [
        'Jalan pegunungan sempit dan berkelok; perhitungkan waktu lebih lama.',
        'Pesan feri dan mobil sewaan jauh hari untuk musim panas.',
        'Kafe di desa sering tutup di musim sepi.'
      ],
      photo: { path: '2/25/Corse_Ota_Porto_tour_genoise.jpg', w: 3979, by: 'Myrabella', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'granit', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#c8865a', '#8a5a3a', '#4f6a42', '#2f9fc4'], sun: [300, 60] }
    },
    {
      id: 'marseille-calanques',
      name: 'Marseille & Calanques',
      place: 'Provence, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [43.2965, 5.3698],
      categories: ['kota', 'laut', 'pantai'],
      tagline: 'Kota pelabuhan tertua Prancis dan teluk-teluk batu putih berair biru.',
      summary: 'Marseille adalah kota tertua di Prancis, kota pelabuhan yang beragam dan hidup dengan Pelabuhan Lama, Basilika Notre-Dame de la Garde di atas bukit, dan museum MuCEM. Di tenggara kota, Taman Nasional Calanques menyimpan teluk-teluk sempit di antara tebing kapur putih dengan air biru jernih, dicapai dengan berjalan kaki atau perahu.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat. Calanques kadang ditutup saat risiko kebakaran tinggi di musim panas.',
      days: [2, 3],
      gateway: 'Bandara Marseille Provence (MRS)',
      access: 'TGV dari Paris sekitar 3 jam 15 menit. Bus ke Luminy untuk jalur Calanques, atau perahu dari Pelabuhan Lama.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2200000, nyaman: 5000000 },
      highlights: [
        { title: 'Calanque d’En-Vau', text: 'Teluk dengan dinding tebing dan air toska.' },
        { title: 'Notre-Dame de la Garde', text: 'Basilika di atas bukit dengan pemandangan kota dan laut.' },
        { title: 'Pelabuhan Lama dan Le Panier', text: 'Pasar ikan pagi dan kawasan tertua kota.' },
        { title: 'MuCEM', text: 'Museum peradaban Mediterania dengan jembatan ke benteng tua.' }
      ],
      itinerary: [
        'Tiba, Pelabuhan Lama dan Le Panier.',
        'Jalan kaki atau perahu ke Calanques.',
        'Notre-Dame de la Garde, MuCEM, dan Cassis.'
      ],
      tips: [
        'Cek status akses Calanques di situs taman nasional saat musim panas.',
        'Bawa air yang cukup dan sepatu yang baik untuk jalur Calanques.',
        'Marseille punya banyak restoran halal di sekitar Noailles.'
      ],
      photo: { path: 'e/e8/Calanque_d%27en_Vau_bateau.jpg', w: 4032, by: 'DanielMichaelPerry', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8e0d0', '#3fb0c4', '#f0ece0', '#1f8fb8'], sun: [300, 60], peak: true, palms: false, dhow: false }
    },
    {
      id: 'annecy',
      name: 'Annecy',
      place: 'Haute-Savoie, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [45.8992, 6.1294],
      categories: ['danau', 'kota', 'gunung'],
      tagline: 'Venesia Pegunungan Alpen: kanal, bunga, dan danau paling jernih di Eropa.',
      summary: 'Annecy adalah kota tua kecil dengan kanal, jembatan berbunga, dan rumah berwarna pastel, di tepi danau yang disebut salah satu yang terbersih di Eropa. Palais de l’Isle, bekas penjara di pulau kecil di tengah kanal, adalah ikon kota. Bersepeda mengelilingi danau, berenang, atau terbang paralayang dari Col de la Forclaz adalah kegiatan favorit.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hangat dan danau cukup hangat untuk berenang di Juli–Agustus. Desember ada pasar Natal.',
      days: [1, 2],
      gateway: 'Bandara Jenewa (GVA)',
      access: 'Bus dari Bandara Jenewa sekitar 45–60 menit. TGV dari Paris sekitar 4 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Palais de l’Isle', text: 'Bangunan berbentuk kapal di tengah kanal kota tua.' },
        { title: 'Danau Annecy', text: 'Berenang, kayak, atau naik perahu di air biru jernih.' },
        { title: 'Jalur sepeda danau', text: 'Jalur sepeda datar di sepanjang tepi barat danau.' },
        { title: 'Paralayang Col de la Forclaz', text: 'Terbang tandem di atas danau dan pegunungan.' }
      ],
      itinerary: [
        'Tiba dari Jenewa, kota tua dan kanal.',
        'Bersepeda di tepi danau atau paralayang, lalu lanjut ke Chamonix.'
      ],
      tips: [
        'Annecy mudah dikunjungi sehari dari Jenewa.',
        'Pasar kota tua digelar Selasa, Jumat, dan Minggu pagi.',
        'Coba tartiflette versi tanpa babi atau fondue keju Savoyard.'
      ],
      photo: { path: 'b/b5/Bluer_than_Tahoe_%2819705283769%29.jpg', w: 1600, by: 'Miwok', license: 'CC0' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#7f9a8a', '#5f7a5a', '#3a5236', '#3fa8c4'], sun: [80, 56] }
    },
    {
      id: 'carcassonne',
      name: 'Carcassonne',
      place: 'Occitanie, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [43.2065, 2.3640],
      categories: ['budaya'],
      tagline: 'Kota benteng abad pertengahan dengan 52 menara dan tembok ganda.',
      summary: 'La Cité di Carcassonne adalah kota benteng abad pertengahan terbesar di Eropa yang masih utuh, dengan tembok ganda sepanjang 3 km dan 52 menara beratap runcing. Di dalamnya ada kastel, basilika, dan gang-gang berbatu. Kanal du Midi yang melintas kota bawah adalah Situs Warisan Dunia, cocok untuk naik perahu atau bersepeda.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Hangat tanpa keramaian puncak. 14 Juli ada kembang api besar di atas benteng.',
      days: [1, 2],
      gateway: 'Bandara Carcassonne (CCF) atau Toulouse (TLS)',
      access: 'Kereta dari Toulouse sekitar 45 menit. Bus atau jalan kaki 20 menit dari stasiun ke La Cité.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Tembok dan menara La Cité', text: 'Berjalan di antara tembok ganda dan menara runcing.' },
        { title: 'Château Comtal', text: 'Kastel di dalam benteng dengan jalur di atas tembok.' },
        { title: 'Canal du Midi', text: 'Kanal abad ke-17 dengan perahu dan jalur sepeda.' },
        { title: 'Malam di benteng', text: 'Benteng yang diterangi lampu setelah rombongan tur pergi.' }
      ],
      itinerary: [
        'Tiba, La Cité sore hingga malam.',
        'Château Comtal pagi, Canal du Midi, lalu lanjut.'
      ],
      tips: [
        'Menginap di dalam atau dekat La Cité untuk menikmati suasana malam.',
        'Coba cassoulet versi bebek atau ayam.',
        'Carcassonne mudah digabung dengan Toulouse atau Provence.'
      ],
      photo: { path: 'a/a9/Cit%C3%A9_de_Carcassonne_et_%C3%89glise_Saint-Gimer_%282%29.jpg', w: 4492, by: 'Lynx1211', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c8b08a', '#a88a5a', '#6a8a4a', '#d9b48a'], sun: [80, 64], village: false }
    },
    {
      id: 'normandia',
      name: 'Pesisir Normandia',
      place: 'Normandia, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [49.4194, 0.2330],
      categories: ['pantai', 'budaya'],
      tagline: 'Tebing kapur Étretat, pelabuhan para pelukis di Honfleur, dan pantai pendaratan D-Day.',
      summary: 'Pesisir Normandia membentang dari tebing kapur putih Côte d’Albâtre sampai pantai-pantai datar tempat pasukan Sekutu mendarat pada 6 Juni 1944. Étretat terkenal dengan lengkung batu di atas laut yang dilukis Monet, Honfleur dengan pelabuhan tua berumah tinggi, dan Bayeux dengan permadani sepanjang 70 m dari abad ke-11. Rouen, ibu kota sejarah Normandia, menjadi pintu masuk dari Paris.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Hari panjang dan cuaca lebih stabil; awal Juni ada peringatan D-Day dengan banyak acara dan hotel penuh. Musim dingin berangin, basah, dan cepat gelap.',
      days: [3, 4],
      gateway: 'Bandara Charles de Gaulle, Paris (CDG)',
      access: 'Kereta dari Paris Saint-Lazare ke Rouen sekitar 1 jam 15 menit, ke Le Havre sekitar 2 jam, dan ke Bayeux sekitar 2–2,5 jam. Bus dari Le Havre ke Étretat sekitar 1 jam. Sewa mobil paling praktis untuk menghubungkan Étretat, Honfleur, dan pantai D-Day.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Paris, ditambah kereta',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5000000 },
      highlights: [
        { title: 'Tebing Étretat', text: 'Lengkung batu Porte d’Aval, pilar Aiguille, dan Manneporte, dilihat dari jalur di atas tebing.' },
        { title: 'Honfleur', text: 'Vieux Bassin dengan rumah sempit beratap batu tulis dan Gereja Sainte-Catherine yang seluruhnya dari kayu.' },
        { title: 'Pantai Omaha dan makam Amerika', text: 'Pantai pendaratan D-Day dan pemakaman militer di Colleville-sur-Mer dengan hampir 9.400 nisan putih.' },
        { title: 'Permadani Bayeux', text: 'Kain bersulam yang menceritakan penaklukan Inggris oleh William Sang Penakluk pada 1066.' }
      ],
      itinerary: [
        'Kereta ke Rouen: katedral yang dilukis Monet, kota tua berumah kayu, Place du Vieux-Marché.',
        'Étretat: jalur tebing ke Porte d’Aval dan Manneporte, turun ke pantai kerikil.',
        'Menyeberangi Jembatan Normandia ke Honfleur, lalu lanjut ke Bayeux.',
        'Permadani Bayeux, Pantai Omaha, dan makam Amerika di Colleville-sur-Mer, lalu kereta kembali ke Paris.'
      ],
      tips: [
        'Cek jadwal pasang surut sebelum menyusuri pantai di bawah tebing Étretat; air pasang bisa menutup jalan kembali.',
        'Tanpa mobil, ikut tur D-Day berpemandu dari Bayeux; situs-situsnya tersebar puluhan kilometer.',
        'Normandia terkenal dengan keju Camembert, apel, dan cidre; jus apel tanpa alkohol juga mudah ditemukan.'
      ],
      photo: { path: '2/27/Porte_d%27Aval_%28Vue_depuis_la_Manneporte%29.jpg', w: 9311, by: 'Jörg Braukmann', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'granit', palette: ['#a8c0d8', '#e4ebf2', '#fff3dc', '#e8e4d8', '#c8c0b0', '#7a8a6a', '#4f8fb0'], sun: [300, 60] }
    },
    {
      id: 'dordogne',
      name: 'Dordogne & Périgord',
      place: 'Nouvelle-Aquitaine, Prancis',
      country: 'Prancis',
      region: 'eropa-barat',
      coords: [44.8890, 1.2166],
      categories: ['budaya'],
      tagline: 'Kastel di atas tebing sungai, desa batu kuning, dan lukisan gua prasejarah.',
      summary: 'Lembah Dordogne di barat daya Prancis adalah kawasan pedesaan dengan sungai berkelok di bawah tebing kapur, kastel abad pertengahan di puncaknya, dan desa-desa batu kuning seperti La Roque-Gageac dan Beynac. Lembah Vézère di dekatnya menyimpan gua-gua berlukis prasejarah, termasuk Lascaux, yang masuk daftar Warisan Dunia UNESCO. Sarlat-la-Canéda, kota tua abad pertengahan dengan pasar besar, menjadi pangkalan yang paling nyaman.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan sungai cukup tenang untuk kano. Juli–Agustus ramai dan jalan desa macet; November–Maret banyak kastel dan penyewaan kano tutup.',
      days: [3, 4],
      gateway: 'Bandara Bordeaux-Mérignac, Bordeaux (BOD) atau Bandara Bergerac, Bergerac (EGC)',
      access: 'Dari Bordeaux ke Sarlat sekitar 2,5–3 jam dengan mobil atau kereta. Sewa mobil hampir wajib; bus dan kereta antardesa jarang. Lascaux IV di Montignac sekitar 30 menit dan Rocamadour sekitar 1 jam dari Sarlat.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Paris, ditambah kereta atau penerbangan lanjutan ke Bordeaux',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Sarlat-la-Canéda', text: 'Kota tua batu kuning dengan lorong abad pertengahan dan pasar besar setiap Rabu dan Sabtu.' },
        { title: 'Lascaux IV', text: 'Replika lengkap gua Lascaux dengan lukisan kuda, banteng, dan rusa berumur sekitar 17.000 tahun.' },
        { title: 'Kano di Dordogne', text: 'Mendayung dari Vitrac melewati La Roque-Gageac, Castelnaud, dan Beynac di bawah tebing berkastel.' },
        { title: 'Rocamadour', text: 'Desa ziarah yang menempel di tebing ngarai, dengan kapel-kapel bertingkat di atasnya.' }
      ],
      itinerary: [
        'Tiba dari Bordeaux, sore dan malam di kota tua Sarlat.',
        'Lascaux IV di Montignac, lalu desa Saint-Léon-sur-Vézère dan museum prasejarah di Les Eyzies.',
        'Kano di Sungai Dordogne dari Vitrac ke Beynac, lalu naik ke Château de Beynac.',
        'Rocamadour pagi, lalu kembali ke Bordeaux dan pulang.'
      ],
      tips: [
        'Pesan tiket Lascaux IV daring; untuk melihat lukisan gua asli, Font-de-Gaume di Les Eyzies menjual tiket sangat terbatas dan cepat habis.',
        'Persewaan kano biasanya menyediakan antar-jemput ke titik awal; pilih ruas pendek 2–3 jam bila baru pertama mendayung.',
        'Périgord terkenal dengan kenari, jamur truffle hitam (Desember–Februari), dan foie gras; banyak hidangannya memakai lemak bebek.'
      ],
      photo: { path: '9/9a/La_Roque-Gageac_-_01.jpg', w: 6531, by: 'Benjamin Smith', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#d9c08a', '#b89a5a', '#5f7a4a', '#d9b48a'], sun: [300, 64], village: false }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
