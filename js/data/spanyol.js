/* Destinasi di Spanyol. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var SCHENGEN = 'Perlu visa Schengen, diajukan sebelum berangkat di kedutaan atau pusat visa negara tujuan utama. Satu visa berlaku di seluruh negara Schengen.';
  var TRANSIT = 'Transit (mis. di Timur Tengah atau Asia), total sekitar 16–20 jam';

  TRAVEL.add([
    {
      id: 'barcelona',
      name: 'Barcelona',
      place: 'Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [41.3851, 2.1734],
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
      id: 'andalusia',
      name: 'Andalusia',
      place: 'Sevilla, Granada, dan Córdoba, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [37.3891, -5.9845],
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
      id: 'madrid',
      name: 'Madrid',
      place: 'Spanyol Tengah',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [40.4168, -3.7038],
      categories: ['kota', 'budaya'],
      tagline: 'Ibu kota yang hidup hingga larut malam dengan tiga museum seni terbesar Eropa.',
      summary: 'Madrid adalah ibu kota Spanyol yang hangat dan bersemangat, dengan alun-alun besar, taman, dan kehidupan malam yang dimulai larut. Segitiga Emas Seni, Museo del Prado, Reina Sofía dengan Guernica karya Picasso, dan Thyssen-Bornemisza, berdekatan satu sama lain. Istana Kerajaan, Plaza Mayor, dan Taman Retiro adalah tempat wajib, dan Toledo serta Segovia hanya setengah jam dengan kereta cepat.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan cerah. Juli–Agustus sangat panas; musim dingin dingin tapi cerah.',
      days: [3, 4],
      gateway: 'Bandara Adolfo Suárez Madrid-Barajas (MAD)',
      access: 'Metro atau kereta Cercanías dari bandara ke pusat kota sekitar 30 menit. Kereta cepat AVE dari Barcelona sekitar 2,5 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1100000, sedang: 2300000, nyaman: 5500000 },
      highlights: [
        { title: 'Museo del Prado', text: 'Koleksi Velázquez, Goya, dan El Greco.' },
        { title: 'Istana Kerajaan', text: 'Istana dengan ruang-ruang megah dan Katedral Almudena di sebelahnya.' },
        { title: 'Taman Retiro', text: 'Taman luas dengan danau perahu dan Istana Kristal.' },
        { title: 'Toledo', text: 'Kota tua di atas bukit dengan jejak Kristen, Muslim, dan Yahudi.' }
      ],
      itinerary: [
        'Tiba, Puerta del Sol, Plaza Mayor, dan tapas di La Latina.',
        'Istana Kerajaan dan Museo del Prado.',
        'Taman Retiro dan Reina Sofía.',
        'Perjalanan sehari ke Toledo atau Segovia.'
      ],
      tips: [
        'Makan malam di Madrid dimulai sekitar pukul 21.00.',
        'Prado gratis di dua jam terakhir setiap hari; antrean panjang.',
        'Jamón ada di mana-mana; banyak tapas berbahan ikan dan sayur.'
      ],
      photo: { path: '9/9b/Skyline-town-palace-city-cityscape-panorama-798119.jpg', w: 4000, by: 'Pemotret tidak diketahui', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2b98e', '#fce2c6', '#fff3da', '#d7c0a0', '#a3856a', '#6e5845', '#c89f74'], sun: [300, 70] }
    },
    {
      id: 'mallorca',
      name: 'Mallorca',
      place: 'Kepulauan Balears, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [39.5696, 2.6502],
      categories: ['pantai', 'gunung', 'laut'],
      tagline: 'Teluk-teluk toska, desa batu di pegunungan, dan katedral di tepi laut.',
      summary: 'Mallorca adalah pulau terbesar Kepulauan Balears dengan teluk-teluk kecil berair toska yang disebut cala, pegunungan Serra de Tramuntana yang menjadi Warisan Dunia, dan desa-desa batu seperti Valldemossa dan Deià. Palma, ibu kotanya, punya katedral Gotik raksasa di tepi laut. Di luar kawasan wisata massal, pulau ini tenang dan indah.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan laut nyaman tanpa keramaian puncak musim panas.',
      days: [4, 6],
      gateway: 'Bandara Palma de Mallorca (PMI)',
      access: 'Penerbangan dari Barcelona atau Madrid sekitar 1 jam, atau feri dari Barcelona dan Valencia. Sewa mobil untuk ke cala dan pegunungan.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Katedral Palma', text: 'Katedral Gotik La Seu di tepi laut dengan sentuhan Gaudí.' },
        { title: 'Serra de Tramuntana', text: 'Jalan pegunungan berkelok ke Sa Calobra dan desa-desa batu.' },
        { title: 'Cala Mondragó dan Caló des Moro', text: 'Teluk kecil berair toska di pantai timur.' },
        { title: 'Kereta Sóller', text: 'Kereta kayu tua melintasi pegunungan dari Palma ke Sóller.' }
      ],
      itinerary: [
        'Tiba, katedral dan kota tua Palma.',
        'Kereta Sóller dan trem ke Port de Sóller.',
        'Valldemossa, Deià, dan jalan ke Sa Calobra.',
        'Cala-cala di pantai timur.',
        'Gua Drach, lalu pulang.'
      ],
      tips: [
        'Parkir di cala populer cepat penuh; datang pagi.',
        'Hindari Agustus bila tidak suka keramaian.',
        'Mallorca juga punya jalur sepeda balap terkenal di Tramuntana.'
      ],
      photo: { path: '7/7e/Strand_004_2017_11_10.jpg', w: 4052, by: 'Friedrich Haag', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lagun', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#b8a88a', '#3fb0c4', '#f0ece0', '#1f8fb8'], sun: [300, 60], peak: true, palms: false, dhow: false }
    },
    {
      id: 'valencia',
      name: 'Valencia',
      place: 'Komunitas Valencia, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [39.4699, -0.3763],
      categories: ['kota', 'pantai', 'budaya'],
      tagline: 'Kota paella dengan arsitektur futuristis, taman sungai, dan pantai kota.',
      summary: 'Valencia adalah kota ketiga terbesar di Spanyol dan tempat asal paella. Kota tuanya punya katedral dan pasar sentral bergaya modernis, bekas dasar Sungai Turia diubah menjadi taman sepanjang 9 km, dan Kota Seni dan Sains karya Santiago Calatrava tampak seperti dari masa depan. Pantai Malvarrosa ada di ujung kota, dan Festival Las Fallas setiap Maret membakar patung-patung raksasa.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan cerah. Las Fallas 15–19 Maret sangat ramai dan bising.',
      days: [2, 3],
      gateway: 'Bandara Valencia (VLC)',
      access: 'Metro dari bandara ke pusat kota sekitar 25 menit. Kereta cepat dari Madrid sekitar 1 jam 40 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Kota Seni dan Sains', text: 'Kompleks futuristis dengan akuarium terbesar di Eropa.' },
        { title: 'Taman Turia', text: 'Taman hijau panjang di bekas dasar sungai, cocok untuk bersepeda.' },
        { title: 'Mercado Central', text: 'Pasar modernis beratap kaca dan keramik.' },
        { title: 'Paella di Albufera', text: 'Paella asli di desa tepi danau, dengan perahu saat senja.' }
      ],
      itinerary: [
        'Tiba, kota tua, katedral, dan Mercado Central.',
        'Bersepeda di Taman Turia ke Kota Seni dan Sains.',
        'Albufera dan pantai, lalu lanjut.'
      ],
      tips: [
        'Paella valenciana asli berisi ayam dan kelinci; paella seafood juga tersedia.',
        'Paella biasanya dimakan siang, bukan malam.',
        'Sewa sepeda lewat Valenbisi atau toko sewa untuk menjelajah Turia.'
      ],
      photo: { path: 'e/ef/El_Hemisf%C3%A9rico%2C_Ciudad_de_las_Artes_y_las_Ciencias%2C_Valencia%2C_Espa%C3%B1a%2C_2014-06-29%2C_DD_60-62_HDR.JPG', w: 5532, by: 'Diego Delso', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'skyline', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8e0d0', '#a3a8b0', '#6e7885', '#3e9cc4'], sun: [80, 65], water: true }
    },
    {
      id: 'san-sebastian',
      name: 'San Sebastián & Bilbao',
      place: 'Negeri Basque, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [43.3183, -1.9812],
      categories: ['kota', 'pantai', 'budaya'],
      tagline: 'Teluk berbentuk kerang, pintxos, dan museum titanium Guggenheim.',
      summary: 'Negeri Basque di utara Spanyol punya budaya dan bahasa sendiri. San Sebastián memeluk Teluk La Concha yang sempurna dan terkenal dengan pintxos, camilan kecil di meja bar, serta banyak restoran berbintang Michelin. Satu jam ke barat, Bilbao berubah dari kota industri menjadi kota seni berkat Museum Guggenheim berlapis titanium karya Frank Gehry.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Hangat dan cocok untuk pantai. Wilayah ini lebih basah dan sejuk dibanding Spanyol selatan.',
      days: [3, 4],
      gateway: 'Bandara Bilbao (BIO) atau San Sebastián (EAS)',
      access: 'Bus dari Bilbao ke San Sebastián sekitar 1 jam 15 menit. Kereta dari Madrid ke Bilbao atau San Sebastián sekitar 4–5 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1300000, sedang: 2700000, nyaman: 6000000 },
      highlights: [
        { title: 'Teluk La Concha', text: 'Pantai kota berbentuk kerang dengan promenade dan pulau kecil.' },
        { title: 'Pintxos Parte Vieja', text: 'Menjelajah bar-bar kota tua untuk camilan khas Basque.' },
        { title: 'Museum Guggenheim Bilbao', text: 'Bangunan titanium melengkung dengan seni kontemporer.' },
        { title: 'Gaztelugatxe', text: 'Pertapaan di atas pulau karang yang dihubungkan tangga berliku.' }
      ],
      itinerary: [
        'Tiba di Bilbao, Guggenheim dan kota tua.',
        'Gaztelugatxe, lalu ke San Sebastián.',
        'La Concha, Monte Igueldo, dan pintxos.',
        'Pulang.'
      ],
      tips: [
        'Pintxos dipesan di bar dan dibayar per potong; tanyakan isinya bila menghindari babi.',
        'Kunjungan ke Gaztelugatxe perlu reservasi gratis di musim ramai.',
        'Bawa jaket hujan; cuaca Basque sering berubah.'
      ],
      photo: { path: '6/66/Bilbao_-_Guggenheim_33.jpg', w: 1600, by: 'Zarateman', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#7f9a7a', '#3f9ab0', '#f0e8d8', '#2f7fa8'], sun: [300, 60], peak: true, palms: false, dhow: false }
    },
    {
      id: 'kepulauan-canaria',
      name: 'Tenerife & Kepulauan Canaria',
      place: 'Spanyol (Samudra Atlantik)',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [28.4140, -16.5486],
      categories: ['gunung', 'pantai', 'laut'],
      tagline: 'Pulau gunung api dengan musim semi abadi, kawah Teide, dan pantai pasir hitam.',
      summary: 'Kepulauan Canaria terletak di Samudra Atlantik dekat Afrika dan hangat sepanjang tahun. Tenerife didominasi Gunung Teide, puncak tertinggi Spanyol, yang dikelilingi lanskap lava seperti di bulan dan langit malam yang sangat jernih. Lanzarote punya ladang lava dan karya seniman César Manrique, Gran Canaria punya bukit pasir Maspalomas, dan paus serta lumba-lumba sering terlihat di lepas pantai.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Suhu sekitar 20–28°C hampir sepanjang tahun. Musim dingin Eropa adalah musim ramai.',
      days: [5, 7],
      gateway: 'Bandara Tenerife Sur (TFS) atau Gran Canaria (LPA)',
      access: 'Penerbangan dari Madrid atau Barcelona sekitar 2,5–3 jam. Feri dan penerbangan antar pulau. Sewa mobil di setiap pulau.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Taman Nasional Teide', text: 'Kereta gantung ke lereng gunung api dan lanskap lava.' },
        { title: 'Melihat bintang', text: 'Langit malam paling jernih di Eropa dari Teide.' },
        { title: 'Tebing Los Gigantes', text: 'Tebing setinggi 600 m dan tur melihat paus pilot.' },
        { title: 'Lanzarote Timanfaya', text: 'Ladang gunung api dengan uap panas dari tanah.' }
      ],
      itinerary: [
        'Tiba di Tenerife, kota La Laguna.',
        'Teide dan melihat bintang.',
        'Los Gigantes dan tur paus.',
        'Desa Masca dan Anaga.',
        'Feri atau terbang ke Lanzarote.',
        'Timanfaya dan Jameos del Agua.',
        'Pulang.'
      ],
      tips: [
        'Izin mendaki ke kawah puncak Teide harus dipesan jauh hari.',
        'Bawa jaket; di atas Teide jauh lebih dingin daripada pantai.',
        'Pilih tur paus yang bersertifikat ramah satwa.'
      ],
      photo: { path: '2/2b/Parque_nacional_del_Teide_%2833478%29.jpg', w: 4000, by: 'Karmelo26', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#a89a8a', '#6a5a4a', '#3a3632', '#2f8fc4'], sun: [300, 60], calm: true }
    },
    {
      id: 'ibiza',
      name: 'Ibiza & Formentera',
      place: 'Kepulauan Balears, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [38.9067, 1.4206],
      categories: ['pantai', 'laut'],
      tagline: 'Kota tua bertembok, teluk tersembunyi, dan air paling jernih di Laut Tengah.',
      summary: 'Ibiza terkenal dengan kehidupan malamnya, tetapi pulau ini juga punya kota tua Dalt Vila yang bertembok dan menjadi Warisan Dunia, teluk-teluk tenang di utara, dan desa-desa putih. Formentera, setengah jam dengan feri, punya pantai pasir putih seperti Ses Illetes dengan air sangat jernih berkat padang lamun Posidonia yang dilindungi.',
      bestTime: 'Mei–Juni, September',
      bestTimeNote: 'Laut hangat dan suasana lebih santai daripada Juli–Agustus.',
      days: [3, 5],
      gateway: 'Bandara Ibiza (IBZ)',
      access: 'Penerbangan dari Barcelona atau Madrid sekitar 1 jam, atau feri dari Barcelona, Valencia, dan Denia. Feri Ibiza–Formentera sekitar 30 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1400000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Dalt Vila', text: 'Kota tua bertembok di atas bukit dengan katedral.' },
        { title: 'Ses Illetes, Formentera', text: 'Pantai pasir putih dengan air toska yang sangat jernih.' },
        { title: 'Cala Comte', text: 'Teluk dengan matahari terbenam terkenal.' },
        { title: 'Es Vedrà', text: 'Pulau batu misterius di lepas pantai barat daya.' }
      ],
      itinerary: [
        'Tiba, Dalt Vila dan pelabuhan.',
        'Pantai utara dan desa Santa Gertrudis.',
        'Feri ke Formentera, sewa sepeda atau skuter.',
        'Cala Comte dan Es Vedrà saat senja.',
        'Pulang.'
      ],
      tips: [
        'Harga musim panas sangat tinggi; pesan jauh hari.',
        'Formentera paling enak dijelajahi dengan sepeda listrik.',
        'Jangan menjatuhkan jangkar di padang lamun Posidonia.'
      ],
      photo: { path: 'e/e7/Eivissa%2C_view_from_castell.jpg', w: 4000, by: 'Gerda Arendt', license: 'CC0' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#f6f2ea', '#c8c0b0', '#8a9a7a', '#1fa8c8'], sun: [300, 64] }
    },
    {
      id: 'santiago-compostela',
      name: 'Santiago de Compostela',
      place: 'Galisia, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [42.8805, -8.5457],
      categories: ['budaya', 'kota'],
      tagline: 'Ujung jalur ziarah Camino dan katedral granit di kota hujan yang hijau.',
      summary: 'Santiago de Compostela adalah tujuan akhir Camino de Santiago, jalur ziarah yang ditempuh ratusan ribu orang setiap tahun dari seluruh Eropa. Katedralnya yang megah dari granit berdiri di Praza do Obradoiro, tempat para peziarah berkumpul setelah berjalan berminggu-minggu. Kota tuanya berbatu dan sering basah oleh hujan, dengan masakan Galisia seperti gurita dan kerang.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Paling kering. Galisia termasuk wilayah paling basah di Spanyol.',
      days: [2, 2],
      gateway: 'Bandara Santiago de Compostela (SCQ)',
      access: 'Kereta dari Madrid sekitar 3,5 jam. Bus bandara ke kota tua sekitar 20 menit.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Katedral Santiago', text: 'Katedral Romanesque dengan Pórtico da Gloria dan pedupaan raksasa Botafumeiro.' },
        { title: 'Praza do Obradoiro', text: 'Alun-alun tempat peziarah merayakan akhir Camino.' },
        { title: 'Mercado de Abastos', text: 'Pasar tempat membeli seafood lalu dimasak di kedai.' },
        { title: 'Camino de Santiago', text: 'Berjalan setidaknya 100 km terakhir untuk mendapat sertifikat Compostela.' }
      ],
      itinerary: [
        'Tiba, katedral dan kota tua.',
        'Atap katedral, pasar, lalu pulang atau lanjut ke Porto.'
      ],
      tips: [
        'Botafumeiro hanya diayunkan pada misa tertentu; cek jadwal katedral.',
        'Untuk mengikuti Camino, rute Portugis atau Prancis 100 km terakhir butuh sekitar 5–7 hari.',
        'Bawa payung sepanjang tahun.'
      ],
      photo: { path: 'f/f2/2010-Catedral_de_Santiago_de_Compostela-Galicia_%28Spain%29_3.jpg', w: 5456, by: 'Luis Miguel Bugallo Sánchez', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'lisbon', palette: ['#b9c9d6', '#e8eef2', '#fff4e2', '#9aa59a', '#6f7a6a', '#7a5a46', '#a8b4b8'], sun: [80, 64], bridge: false, tram: false, houses: ['#cbbfa8', '#b9ad96', '#d6cbb6', '#c2b49a', '#ad9f88', '#d1c4ac', '#bfb29c'] }
    },
    {
      id: 'ronda',
      name: 'Ronda & Kota Putih',
      place: 'Andalusia, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [36.7423, -5.1658],
      categories: ['budaya', 'gunung'],
      tagline: 'Kota di dua sisi ngarai dalam, dihubungkan jembatan batu setinggi 98 meter.',
      summary: 'Ronda bertengger di atas ngarai El Tajo yang dalam, dan Puente Nuevo, jembatan batu abad ke-18, menghubungkan kota tua dan baru di atas jurang. Di sekitarnya, pueblos blancos, desa-desa putih Andalusia seperti Setenil de las Bodegas yang rumahnya di bawah tebing dan Zahara de la Sierra, tersebar di perbukitan.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Sejuk dan nyaman. Musim panas sangat panas di siang hari.',
      days: [1, 2],
      gateway: 'Bandara Málaga (AGP)',
      access: 'Bus atau kereta dari Málaga sekitar 2 jam, dari Sevilla sekitar 2 jam. Sewa mobil untuk desa-desa putih.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Puente Nuevo', text: 'Jembatan batu di atas ngarai, terlihat paling dramatis dari bawah.' },
        { title: 'Pemandian Arab', text: 'Hammam abad ke-13 yang terawat di kota tua.' },
        { title: 'Setenil de las Bodegas', text: 'Desa dengan rumah di bawah batu tebing raksasa.' },
        { title: 'Zahara de la Sierra', text: 'Desa putih di bawah benteng dengan danau toska.' }
      ],
      itinerary: [
        'Tiba dari Málaga, Puente Nuevo dan kota tua.',
        'Jalan ke dasar ngarai, Setenil, dan Zahara, lalu lanjut ke Sevilla.'
      ],
      tips: [
        'Turun ke jalur bawah jembatan untuk foto terbaik.',
        'Ronda ramai rombongan dari Costa del Sol di siang hari; menginap untuk sore yang tenang.',
        'Andalusia punya banyak restoran halal di Granada dan Málaga.'
      ],
      photo: { path: 'e/eb/Ronda_%2838472738256%29.jpg', w: 4288, by: 'Frayle', license: 'CC0' },
      scene: { type: 'lisbon', palette: ['#a9cbe8', '#e6f0f6', '#fff4de', '#b8a27e', '#8a7a5e', '#a8744a', '#b9a47e'], sun: [300, 60], bridge: false, tram: false, houses: ['#f6f2ea', '#efe8dc', '#f9f6f0', '#e9e0d0', '#f3eee4', '#ece4d6', '#faf7f2'] }
    },
    {
      id: 'costa-del-sol',
      name: 'Málaga & Costa del Sol',
      place: 'Andalusia, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [36.7213, -4.4214],
      categories: ['pantai', 'kota', 'budaya'],
      tagline: 'Kota kelahiran Picasso, benteng Moor, dan pantai cerah 300 hari setahun.',
      summary: 'Málaga adalah kota pelabuhan yang hidup di Costa del Sol, dengan benteng Moor Alcazaba, kastel Gibralfaro di atas bukit, dan Museum Picasso di kota kelahirannya. Pantai-pantai cerah membentang ke Marbella dan Nerja, Caminito del Rey adalah jalur papan di tebing ngarai, dan Granada dengan Alhambra hanya 1,5 jam ke timur.',
      bestTime: 'Maret–Juni, September–November',
      bestTimeNote: 'Hangat dan cerah. Musim dingin sejuk dan cocok untuk wisata kota.',
      days: [3, 4],
      gateway: 'Bandara Málaga (AGP)',
      access: 'Kereta Cercanías dari bandara ke pusat kota sekitar 12 menit. Kereta cepat dari Madrid sekitar 2,5 jam.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Alcazaba dan Gibralfaro', text: 'Benteng Moor dengan taman dan pemandangan pelabuhan.' },
        { title: 'Caminito del Rey', text: 'Jalur papan di dinding ngarai El Chorro.' },
        { title: 'Nerja', text: 'Kota pantai dengan Balcón de Europa dan gua stalaktit.' },
        { title: 'Museum Picasso', text: 'Karya Picasso di istana abad ke-16.' }
      ],
      itinerary: [
        'Tiba, Alcazaba, Gibralfaro, dan pusat kota.',
        'Caminito del Rey.',
        'Nerja dan Frigiliana.',
        'Pulang atau lanjut ke Granada.'
      ],
      tips: [
        'Tiket Caminito del Rey terbatas; pesan daring jauh hari.',
        'Coba espeto, sarden bakar di tusuk bambu di pantai.',
        'Málaga mudah dijadikan basis untuk Ronda dan Granada.'
      ],
      photo: { path: '5/57/M%C3%A1laga%2C_View_from_Santa_Iglesia_Catedral_Bas%C3%ADlica_de_la_Encarnaci%C3%B3n_to_the_NW_%2823698073213%29.jpg', w: 5472, by: 'Pixel.la', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8d8b0', '#b8a88a', '#8a7a5a', '#2f8fc4'], sun: [80, 64], palms: true }
    },
    {
      id: 'segovia',
      name: 'Segovia',
      place: 'Castilla y León, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [40.9429, -4.1088],
      categories: ['budaya'],
      tagline: 'Akuaduk Romawi raksasa dan kastel dongeng yang menginspirasi Disney.',
      summary: 'Segovia adalah kota tua kecil di atas bukit, setengah jam dari Madrid dengan kereta cepat. Akuaduk Romawinya yang dibangun tanpa semen masih berdiri setinggi 28 meter di tengah kota, Katedral Gotik terakhir di Spanyol menjulang di alun-alun, dan Alcázar, kastel di ujung tebing, sering disebut inspirasi kastel di film-film Disney.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Sejuk dan cerah. Musim dingin dingin dan kadang bersalju.',
      days: [1, 1],
      gateway: 'Bandara Adolfo Suárez Madrid-Barajas (MAD)',
      access: 'Kereta cepat dari Madrid Chamartín ke Segovia-Guiomar sekitar 30 menit, lalu bus 15 menit ke akuaduk.',
      visa: SCHENGEN,
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Akuaduk Segovia', text: 'Akuaduk Romawi dua tingkat dengan 167 lengkung.' },
        { title: 'Alcázar', text: 'Kastel dengan menara runcing di ujung tebing.' },
        { title: 'Katedral Segovia', text: 'Katedral Gotik akhir yang disebut Nyonya Katedral.' },
        { title: 'Kota tua', text: 'Jalan berbatu dengan dinding bermotif sgraffito.' }
      ],
      itinerary: [
        'Kereta pagi dari Madrid, akuaduk, katedral, Alcázar, dan kembali sore.'
      ],
      tips: [
        'Hidangan khas Segovia adalah babi guling; restoran lain juga menyajikan domba panggang.',
        'Lihat Alcázar dari bawah, di jalur tepi sungai, untuk foto terbaik.',
        'Segovia dan Toledo bisa dijadikan dua perjalanan sehari dari Madrid.'
      ],
      photo: { path: '2/22/Alcazar_de_Segovia_junio_de_2025.jpg', w: 9248, by: 'Marina López Benito', license: 'CC0' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#d9c0a0', '#a88a5a', '#7a7a4a', '#d9b48a'], sun: [300, 64] }
    },
    {
      id: 'bilbao-basque',
      name: 'Bilbao & Negeri Basque',
      place: 'Bizkaia dan Álava, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [43.2630, -2.9350],
      categories: ['kota', 'budaya', 'pantai'],
      tagline: 'Museum titanium, jembatan gantung tertua di dunia, dan pesisir Bizkaia yang hijau.',
      summary: 'Bilbao adalah kota terbesar di Negeri Basque, bekas kota industri baja dan galangan kapal yang berubah wajah sejak Museum Guggenheim dibuka pada 1997. Kota tuanya, Siete Calles, penuh bar pintxos, dan metronya mencapai Jembatan Vizcaya, jembatan gantung transporter tertua di dunia yang masuk daftar Warisan Dunia UNESCO. Di sekitarnya ada pesisir Bizkaia yang hijau, Gernika yang bersejarah, dan kebun anggur Rioja Alavesa di selatan.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Hangat dan paling kering. Pertengahan Agustus ada Aste Nagusia, pekan pesta Bilbao. Musim dingin sejuk dan sering hujan, tetapi museum tetap nyaman dikunjungi.',
      days: [3, 4],
      gateway: 'Bandara Bilbao, Bilbao (BIO)',
      access: 'Bus Bizkaibus dari bandara ke pusat kota sekitar 20 menit. Metro, trem, dan berjalan kaki cukup untuk kota; metro jalur 1 ke Getxo untuk Jembatan Vizcaya. Bus ke Bermeo dan Gaztelugatxe sekitar 1 jam; ke Laguardia lebih praktis dengan mobil, sekitar 1,5 jam.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT,
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 5500000 },
      highlights: [
        { title: 'Museum Guggenheim Bilbao', text: 'Bangunan berlapis titanium karya Frank Gehry di tepi sungai, dengan anjing bunga Puppy di depannya.' },
        { title: 'Casco Viejo', text: 'Tujuh jalan tua, Mercado de la Ribera, dan bar pintxos di Plaza Nueva.' },
        { title: 'Jembatan Vizcaya', text: 'Gondola gantung dari 1893 yang menyeberangkan orang dan mobil antara Getxo dan Portugalete.' },
        { title: 'Gaztelugatxe dan Gernika', text: 'Pertapaan di pulau karang dengan tangga berliku, dan kota Gernika yang dibom pada 1937 dan diabadikan Picasso.' }
      ],
      itinerary: [
        'Tiba, Casco Viejo, Mercado de la Ribera, dan pintxos di Plaza Nueva.',
        'Museum Guggenheim dan tepi sungai, sore naik funikular Artxanda untuk pemandangan kota.',
        'San Juan de Gaztelugatxe, pelabuhan Bermeo, dan Gernika.',
        'Jembatan Vizcaya di Getxo atau desa anggur Laguardia di Rioja Alavesa, lalu pulang.'
      ],
      tips: [
        'Kartu Barik dipakai untuk metro, bus, trem, dan funikular, dan lebih murah daripada tiket satuan.',
        'Akses tangga ke Gaztelugatxe perlu reservasi gratis daring pada musim ramai; siapkan fisik untuk sekitar 240 anak tangga.',
        'Museum Guggenheim tutup hari Senin di luar musim panas; cek jadwal sebelum menyusun rencana.'
      ],
      photo: { path: '7/7f/Bilbao_-_Ria.jpg', w: 5688, by: 'PA', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#c3c7d0', '#8a8f98', '#4f5a44', '#5f8fa8'], sun: [300, 60], water: true }
    },
    {
      id: 'toledo',
      name: 'Toledo',
      place: 'Castilla-La Mancha, Spanyol',
      country: 'Spanyol',
      region: 'eropa-selatan',
      coords: [39.8628, -4.0273],
      categories: ['budaya', 'kota'],
      tagline: 'Kota tiga budaya di atas bukit, dilingkari Sungai Tajo.',
      summary: 'Toledo adalah bekas ibu kota Spanyol di atas bukit batu yang dikelilingi tiga sisi oleh Sungai Tajo, setengah jam dari Madrid dengan kereta cepat. Selama berabad-abad umat Kristen, Muslim, dan Yahudi hidup berdampingan di sini, dan jejaknya masih berdiri: katedral Gotik, masjid kecil dari abad ke-10, dan sinagoge abad pertengahan. Seluruh kota tuanya masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sejuk untuk berjalan di jalan yang menanjak. Juli–Agustus sangat panas, sering di atas 38°C; musim dingin dingin tetapi cerah.',
      days: [1, 2],
      gateway: 'Bandara Adolfo Suárez Madrid-Barajas, Madrid (MAD)',
      access: 'Kereta cepat Avant dari Madrid Atocha ke Toledo sekitar 33 menit, atau bus dari Plaza Elíptica sekitar 1 jam. Dari stasiun, bus kota atau jalan kaki 20 menit ke kota tua; eskalator umum di Recaredo membantu naik bukit.',
      visa: SCHENGEN + ' Cek aturan terbaru.',
      currency: 'Euro (EUR)',
      flight: TRANSIT + ' ke Madrid, ditambah kereta sekitar 35 menit',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Katedral Toledo', text: 'Katedral Gotik abad ke-13 dengan altar Barok Transparente dan sakristi berisi lukisan El Greco dan Goya.' },
        { title: 'Masjid Cristo de la Luz', text: 'Masjid kecil dari tahun 999 dengan lengkung tapal kuda, kemudian dijadikan gereja.' },
        { title: 'Kawasan Yahudi', text: 'Sinagoge Santa María la Blanca dengan pilar putih dan Sinagoge El Tránsito yang kini menjadi museum Sefardim.' },
        { title: 'Mirador del Valle', text: 'Titik pandang di seberang Sungai Tajo untuk melihat seluruh kota tua, paling indah saat senja.' }
      ],
      itinerary: [
        'Kereta pagi dari Madrid, katedral, Gereja Santo Tomé dengan lukisan El Greco, kawasan Yahudi dan dua sinagogenya.',
        'Masjid Cristo de la Luz, Puerta de Bisagra, Alcázar, senja di Mirador del Valle, lalu kembali ke Madrid.'
      ],
      tips: [
        'Gelang wisata Pulsera Turística memberi akses ke beberapa monumen sekaligus, lebih hemat bila ingin masuk banyak tempat.',
        'Menginap semalam memberi kesempatan melihat kota tua yang sepi dan berlampu setelah rombongan tur pulang.',
        'Marzipan Toledo dibuat biara-biara di kota ini; marzipan Biara San Clemente dan toko lama Santo Tomé termasuk yang terkenal.'
      ],
      photo: { path: '6/65/Toledo_%2837737041515%29.jpg', w: 4608, by: 'Dmitry Dzhus', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'toskana', palette: ['#a9c4e2', '#e9eef4', '#fff2dc', '#d9c0a0', '#b8986a', '#7a7a4a', '#c89f74'], sun: [300, 64] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
