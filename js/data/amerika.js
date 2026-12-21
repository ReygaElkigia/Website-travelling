/* Destinasi di Benua Amerika.
 * visa: ketentuan umum untuk pemegang paspor Indonesia. Untuk negara yang aturannya belum pasti,
 * teks mengarahkan pembaca ke kedutaan, bukan menebak aturannya.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var CANADA = 'Perlu visa kunjungan Kanada (TRV) yang diajukan sebelum berangkat, termasuk perekaman biometrik.';
  var MEXICO = 'Perlu visa Meksiko, kecuali memiliki visa Amerika Serikat, Kanada, Inggris, Jepang, atau Schengen yang masih berlaku. Cek aturan terbaru.';
  function ask(country) {
    return 'Ketentuan visa untuk paspor Indonesia sebaiknya dipastikan langsung ke Kedutaan ' + country + ' sebelum memesan tiket.';
  }

  TRAVEL.add([
    {
      id: 'banff',
      name: 'Banff & Rocky Mountains',
      place: 'Alberta, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [51.1784, -115.5708],
      categories: ['gunung', 'danau', 'satwa'],
      tagline: 'Danau biru kehijauan di bawah puncak bergerigi.',
      summary: 'Taman Nasional Banff adalah taman nasional tertua di Kanada. Danau Louise dan Moraine berwarna toska karena partikel gletser, jalan Icefields Parkway melintasi puluhan gletser, dan beruang serta rusa elk sering terlihat di tepi jalan.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Danau tidak membeku dan jalur pendakian terbuka. Desember–Maret untuk ski.',
      days: [4, 5],
      gateway: 'Bandara Internasional Calgary (YYC)',
      access: 'Dari Calgary sekitar 1,5 jam berkendara ke Banff. Ke Danau Moraine, gunakan shuttle Parks Canada atau bus resmi karena kendaraan pribadi tidak diizinkan.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit, total sekitar 20–24 jam',
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8000000 },
      highlights: [
        { title: 'Danau Moraine', text: 'Danau toska di Lembah Ten Peaks, paling cantik saat pagi.' },
        { title: 'Danau Louise', text: 'Danau di bawah gletser Victoria; bisa mendayung kano.' },
        { title: 'Icefields Parkway', text: 'Jalan raya pegunungan menuju gletser Athabasca dan Danau Peyto.' },
        { title: 'Kota Banff', text: 'Kota kecil di dalam taman nasional, dengan kereta gantung Sulphur Mountain.' }
      ],
      itinerary: [
        'Tiba di Calgary, berkendara ke Banff.',
        'Danau Moraine dan Danau Louise (shuttle pagi).',
        'Icefields Parkway: Danau Peyto, gletser Athabasca.',
        'Gondola Sulphur Mountain dan Danau Minnewanka.',
        'Kembali ke Calgary, pulang.'
      ],
      tips: [
        'Beli izin masuk taman nasional (Parks Canada pass) sebelum masuk.',
        'Simpan makanan di mobil atau tempat tertutup, dan bawa semprotan beruang untuk pendakian.',
        'Pesan shuttle Danau Moraine dan Danau Louise jauh hari untuk musim panas.'
      ],
      photo: { path: '7/7d/Moraine_Lake_%28Unsplash_xr5whzQaers%29.jpg', w: 2500, by: 'Justine Milton', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#3f6e4a', '#264a32', '#2bb6c0'], sun: [320, 50], chalet: false }
    },
    {
      id: 'niagara-toronto',
      name: 'Toronto & Air Terjun Niagara',
      place: 'Ontario, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [43.0896, -79.0849],
      categories: ['kota', 'danau'],
      tagline: 'Air terjun raksasa di perbatasan dan kota multikultural di tepi danau.',
      summary: 'Toronto adalah kota terbesar di Kanada, dengan CN Tower, pasar makanan, dan lingkungan dari berbagai budaya. Sekitar 1,5 jam ke selatan, Air Terjun Niagara menumpahkan jutaan liter air per detik di perbatasan Kanada dan Amerika Serikat.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Semua kapal dan atraksi air terjun beroperasi. Musim dingin sangat dingin.',
      days: [3, 4],
      gateway: 'Bandara Toronto Pearson (YYZ)',
      access: 'Kereta UP Express dari Pearson ke Union Station sekitar 25 menit. Ke Niagara Falls sekitar 1,5 jam dengan mobil, bus, atau kereta GO musiman.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 1800000, sedang: 3300000, nyaman: 7000000 },
      highlights: [
        { title: 'Horseshoe Falls', text: 'Air terjun berbentuk tapal kuda, paling megah dilihat dari sisi Kanada.' },
        { title: 'Kapal ke kaki air terjun', text: 'Naik kapal hingga diselimuti kabut air terjun.' },
        { title: 'CN Tower', text: 'Menara dengan lantai kaca dan pemandangan Danau Ontario.' },
        { title: 'St. Lawrence Market', text: 'Pasar makanan bersejarah di pusat Toronto.' }
      ],
      itinerary: [
        'Tiba, CN Tower dan tepi danau Harbourfront.',
        'Perjalanan ke Niagara Falls: kapal, Journey Behind the Falls, iluminasi malam.',
        'Niagara-on-the-Lake, kembali ke Toronto.',
        'Kensington Market dan St. Lawrence Market, lalu pulang.'
      ],
      tips: [
        'Bawa jas hujan tipis atau pakai yang dibagikan di kapal; kabutnya sangat basah.',
        'Menyeberang ke sisi Amerika memerlukan visa AS.',
        'Harga di Kanada belum termasuk pajak; total di kasir akan lebih tinggi dari label.'
      ],
      photo: { path: '7/72/Niagara_Falls%2C_United_States_%28Unsplash%29.jpg', w: 5326, by: 'Kalen Emsley', license: 'CC0' },
      scene: { type: 'airterjun', palette: ['#a9cbe6', '#e8f1f6', '#fff4de', '#8f9c8e', '#5f6f5c', '#3f4c3c', '#4f8fb0'], sun: [320, 55] }
    },
    {
      id: 'mexico-city',
      name: 'Mexico City & Teotihuacán',
      place: 'Meksiko',
      country: 'Meksiko',
      region: 'amerika-tengah',
      coords: [19.4326, -99.1332],
      categories: ['kota', 'budaya'],
      tagline: 'Kota raksasa di atas reruntuhan Aztek, dekat piramida kuno.',
      summary: 'Mexico City dibangun di atas Tenochtitlan, ibu kota Kekaisaran Aztek. Kini kota ini penuh museum, mural, pasar, dan taco jalanan. Satu jam ke utara berdiri Teotihuacán, kota kuno dengan Piramida Matahari dan Piramida Bulan.',
      bestTime: 'Maret–Mei',
      bestTimeNote: 'Kering dan hangat. Juni–September sering hujan di sore hari.',
      days: [4, 5],
      gateway: 'Bandara Internasional Benito Juárez (MEX)',
      access: 'Metro atau taksi resmi bandara ke pusat kota sekitar 30–60 menit. Ke Teotihuacán, bus dari Terminal Autobuses del Norte sekitar 1 jam.',
      visa: MEXICO,
      currency: 'Peso Meksiko (MXN)',
      flight: 'Transit, total sekitar 26–30 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 4000000 },
      highlights: [
        { title: 'Teotihuacán', text: 'Naik ke Piramida Bulan dan berjalan di Jalan Orang Mati.' },
        { title: 'Zócalo dan Templo Mayor', text: 'Alun-alun raksasa dan reruntuhan kuil Aztek di sebelahnya.' },
        { title: 'Museo Nacional de Antropología', text: 'Koleksi peradaban Mesoamerika terlengkap, termasuk Batu Matahari.' },
        { title: 'Coyoacán dan Xochimilco', text: 'Rumah Frida Kahlo dan perahu warna-warni di kanal.' }
      ],
      itinerary: [
        'Tiba, Centro Histórico: Zócalo, katedral, Templo Mayor.',
        'Teotihuacán pagi-pagi sebelum terik.',
        'Bosque de Chapultepec dan Museo Nacional de Antropología.',
        'Coyoacán, Rumah Frida Kahlo, sore di Xochimilco.',
        'Pasar dan kuliner Roma–Condesa, lalu pulang.'
      ],
      tips: [
        'Ketinggian kota sekitar 2.240 m; minum banyak air dan santai di hari pertama.',
        'Minum air kemasan, bukan air keran.',
        'Rumah Frida Kahlo harus dipesan daring jauh hari.'
      ],
      photo: { path: 'c/ce/La_Madero_%28Unsplash%29.jpg', w: 3830, by: 'Jezar', license: 'CC0' },
      scene: { type: 'piramida', palette: ['#9ec7e4', '#e6f0f2', '#fff3d8', '#b8a88f', '#9a7f5f', '#6f5a40', '#c9b48a'], sun: [320, 55] }
    },
    {
      id: 'cancun-yucatan',
      name: 'Cancún & Yucatán',
      place: 'Meksiko',
      country: 'Meksiko',
      region: 'amerika-tengah',
      coords: [21.1619, -86.8515],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pantai Karibia, kolam gua cenote, dan piramida Maya.',
      summary: 'Semenanjung Yucatán memadukan pantai berpasir putih di Laut Karibia dengan peninggalan peradaban Maya. Di bawah tanahnya tersebar ribuan cenote, kolam alami berair jernih di dalam gua kapur yang bisa direnangi.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kemarau. Juni–November musim badai di Karibia.',
      days: [5, 6],
      gateway: 'Bandara Internasional Cancún (CUN)',
      access: 'Bus ADO dari bandara ke Cancún, Playa del Carmen, dan Tulum. Untuk cenote dan Chichén Itzá, sewa mobil atau ikut tur.',
      visa: MEXICO,
      currency: 'Peso Meksiko (MXN)',
      flight: 'Transit, total sekitar 26–30 jam',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Chichén Itzá', text: 'Kota Maya dengan piramida El Castillo, salah satu keajaiban dunia baru.' },
        { title: 'Cenote', text: 'Berenang di kolam gua jernih seperti Ik Kil atau Dos Ojos.' },
        { title: 'Reruntuhan Tulum', text: 'Kota Maya di atas tebing yang menghadap laut Karibia.' },
        { title: 'Isla Mujeres', text: 'Pulau kecil berpantai tenang, sekitar 20 menit naik feri.' }
      ],
      itinerary: [
        'Tiba, pantai Cancún.',
        'Chichén Itzá pagi, siang berenang di Cenote Ik Kil, malam di Valladolid.',
        'Reruntuhan Tulum dan pantainya.',
        'Snorkeling dan cenote di sekitar Tulum.',
        'Isla Mujeres.',
        'Pulang.'
      ],
      tips: [
        'Datang ke Chichén Itzá saat buka untuk menghindari terik dan rombongan tur.',
        'Di cenote, biasanya wajib mandi dulu dan dilarang memakai tabir surya biasa.',
        'Rumput laut sargassum kadang menumpuk di pantai; cek laporan terbaru.'
      ],
      photo: { path: '6/6f/Ancient_pyramid_%28Unsplash%29.jpg', w: 5184, by: 'Jezar', license: 'CC0' },
      scene: { type: 'piramida', palette: ['#8fd3e6', '#e2f5f4', '#fff6da', '#9db07a', '#a49a86', '#6e6656', '#3f7f4a'], sun: [80, 55], temple: true }
    },
    {
      id: 'havana',
      name: 'Havana',
      place: 'Kuba',
      country: 'Kuba',
      region: 'amerika-tengah',
      coords: [23.1365, -82.3506],
      categories: ['kota', 'budaya'],
      tagline: 'Mobil klasik, bangunan kolonial pastel, dan musik di setiap sudut.',
      summary: 'Havana Lama (Habana Vieja) adalah kota kolonial Spanyol yang masuk daftar Warisan Dunia UNESCO. Mobil-mobil Amerika tahun 1950-an masih melintas di jalanan, dan musik son serta salsa terdengar dari bar dan alun-alun.',
      bestTime: 'November–April',
      bestTimeNote: 'Kering dan lebih sejuk. Juni–November musim badai.',
      days: [3, 4],
      gateway: 'Bandara José Martí, Havana (HAV)',
      access: 'Taksi resmi dari bandara ke Havana Lama sekitar 30 menit. Di kota, jalan kaki, taksi, atau naik mobil klasik.',
      visa: 'Wajib memiliki kartu turis (tourist card) atau visa sesuai kewarganegaraan, serta mengisi formulir D’Viajeros sebelum tiba. ' + ask('Kuba'),
      currency: 'Peso Kuba (CUP); bawa uang tunai dalam euro atau dolar, kartu sering tidak bisa dipakai',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Habana Vieja', text: 'Empat alun-alun kolonial yang dihubungkan jalan berbatu.' },
        { title: 'Malecón', text: 'Tembok laut sepanjang 8 km, tempat warga berkumpul saat senja.' },
        { title: 'Tur mobil klasik', text: 'Berkeliling kota dengan mobil Amerika tahun 1950-an.' },
        { title: 'Viñales', text: 'Lembah kebun tembakau dan bukit kapur, sekitar 3 jam dari Havana.' }
      ],
      itinerary: [
        'Tiba, Habana Vieja dan Plaza de la Catedral.',
        'Tur mobil klasik, Capitolio, senja di Malecón.',
        'Perjalanan sehari ke Lembah Viñales.',
        'Museo de la Revolución dan musik malam, lalu pulang.'
      ],
      tips: [
        'Internet terbatas; unduh peta luring dan simpan alamat penginapan.',
        'Bawa obat-obatan pribadi; persediaan di Kuba terbatas.',
        'Sepakati harga taksi dan tur sebelum berangkat.'
      ],
      photo: { path: 'b/bb/Vintage_car_driving_in_Centro_Havana_%28Unsplash%29.jpg', w: 3000, by: 'Eva Blue', license: 'CC0' },
      scene: { type: 'havana', palette: ['#8fcde8', '#e4f4f6', '#fff4d8', '#f2b6a0', '#7fc4c0', '#e8d27a', '#3f8fb5'], sun: [320, 55] }
    },
    {
      id: 'kosta-rika',
      name: 'Kosta Rika',
      place: 'Kosta Rika',
      country: 'Kosta Rika',
      region: 'amerika-tengah',
      coords: [10.4630, -84.7032],
      categories: ['satwa', 'gunung', 'pantai'],
      tagline: 'Gunung api, hutan awan, dan satwa liar di mana-mana.',
      summary: 'Kosta Rika melindungi sekitar seperempat wilayahnya sebagai kawasan konservasi. Dalam satu perjalanan, kamu bisa melihat Gunung Arenal yang berbentuk kerucut, berjalan di jembatan gantung hutan awan Monteverde, dan bertemu sloth di pantai Manuel Antonio.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kemarau. Mei–November hijau dan lebih sepi, dengan hujan sore.',
      days: [6, 8],
      gateway: 'Bandara Juan Santamaría, San José (SJO)',
      access: 'Sewa mobil (sebaiknya 4x4) atau shuttle antarkota. Arenal sekitar 3 jam dari San José, Monteverde sekitar 3,5 jam.',
      visa: 'Perlu visa Kosta Rika, kecuali memiliki visa tertentu yang masih berlaku (misalnya visa AS untuk beberapa kali masuk). Cek aturan terbaru.',
      currency: 'Colón Kosta Rika (CRC); dolar AS diterima luas',
      flight: 'Transit, total sekitar 28–32 jam',
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Gunung Arenal', text: 'Kerucut gunung api dengan sumber air panas dan air terjun La Fortuna.' },
        { title: 'Hutan awan Monteverde', text: 'Jembatan gantung di antara kanopi berkabut, rumah burung quetzal.' },
        { title: 'Manuel Antonio', text: 'Taman nasional kecil dengan pantai, sloth, dan monyet capuchin.' },
        { title: 'Tur malam hutan', text: 'Melihat katak bermata merah dan serangga bersama pemandu.' }
      ],
      itinerary: [
        'Tiba di San José.',
        'Ke La Fortuna, sore berendam di sumber air panas.',
        'Air terjun La Fortuna dan jalur lava Arenal.',
        'Ke Monteverde, tur malam hutan.',
        'Jembatan gantung hutan awan.',
        'Ke pantai Manuel Antonio.',
        'Taman Nasional Manuel Antonio, lalu kembali ke San José.'
      ],
      tips: [
        'Sewa pemandu di taman nasional; mereka membawa teropong dan tahu tempat satwa bersembunyi.',
        'Jalan ke Monteverde berkelok dan sebagian berbatu; pilih mobil yang tinggi.',
        'Taman Nasional Manuel Antonio tutup satu hari dalam seminggu; cek jadwalnya.'
      ],
      photo: { path: 'e/ea/Monteverde_Lush_%28Unsplash%29.jpg', w: 8100, by: 'Isabella Jusková', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#a9d2e2', '#e8f3ee', '#fff4da', '#7fa58a', '#4f7a5a', '#2c4f36', '#5f9a5a'], sun: [320, 60] }
    },
    {
      id: 'machu-picchu',
      name: 'Machu Picchu & Cusco',
      place: 'Peru',
      country: 'Peru',
      region: 'amerika-selatan',
      coords: [-13.5170, -71.9785],
      categories: ['budaya', 'gunung'],
      tagline: 'Kota Inka di punggung gunung berkabut.',
      summary: 'Machu Picchu dibangun pada abad ke-15 di atas punggung gunung di Andes dan baru dikenal luas dunia pada 1911. Perjalanannya biasanya dimulai dari Cusco, bekas ibu kota Kekaisaran Inka, lalu melewati Lembah Suci dengan kereta.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau. Jalur Inca Trail tutup setiap Februari.',
      days: [5, 6],
      gateway: 'Bandara Alejandro Velasco Astete, Cusco (CUZ)',
      access: 'Terbang ke Lima, lanjut ke Cusco. Dari Cusco atau Ollantaytambo, kereta ke Aguas Calientes, lalu bus ke situs Machu Picchu.',
      visa: ask('Peru'),
      currency: 'Sol Peru (PEN)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 900000, sedang: 1900000, nyaman: 4500000 },
      highlights: [
        { title: 'Machu Picchu', text: 'Kota Inka dengan teras dan kuil batu yang tersusun tanpa semen.' },
        { title: 'Huayna Picchu', text: 'Pendakian curam ke puncak di belakang situs; tiketnya terbatas.' },
        { title: 'Cusco', text: 'Alun-alun Plaza de Armas dan tembok batu Inka di bawah bangunan kolonial.' },
        { title: 'Lembah Suci', text: 'Teras pertanian Moray, tambang garam Maras, dan benteng Ollantaytambo.' }
      ],
      itinerary: [
        'Terbang ke Cusco, istirahat untuk menyesuaikan diri dengan ketinggian.',
        'Keliling Cusco dan Sacsayhuamán.',
        'Lembah Suci: Pisac, Moray, Maras, menginap di Ollantaytambo.',
        'Kereta ke Aguas Calientes.',
        'Machu Picchu pagi, kembali ke Cusco.',
        'Pulang lewat Lima.'
      ],
      tips: [
        'Cusco berada di ketinggian sekitar 3.400 m; naik perlahan dan coba teh daun koka.',
        'Tiket Machu Picchu memakai jam masuk dan sirkuit tertentu; pesan jauh hari, apalagi untuk Huayna Picchu.',
        'Inca Trail empat hari wajib lewat operator berizin dan dipesan berbulan-bulan sebelumnya.'
      ],
      photo: { path: 'a/a2/Nad_Hemnani_2015_%28Unsplash%29.jpg', w: 3888, by: 'Nad Hemnani', license: 'CC0' },
      scene: { type: 'machupicchu', palette: ['#b6cfe0', '#eef2ee', '#fff4dc', '#7d9a7c', '#4f6f4f', '#3a4f3a', '#b8b09a'], sun: [320, 50] }
    },
    {
      id: 'rio-de-janeiro',
      name: 'Rio de Janeiro',
      place: 'Brasil',
      country: 'Brasil',
      region: 'amerika-selatan',
      coords: [-22.9711, -43.1822],
      categories: ['kota', 'pantai'],
      tagline: 'Patung Kristus di puncak bukit dan pantai Copacabana.',
      summary: 'Rio de Janeiro terletak di antara gunung granit dan laut Atlantik. Patung Cristo Redentor berdiri di puncak Corcovado, kereta gantung naik ke Gunung Sugarloaf, dan kehidupan kota berpusat di pantai Copacabana dan Ipanema.',
      bestTime: 'September–Oktober, Desember–Maret',
      bestTimeNote: 'Musim panas belahan selatan dan musim pantai; Karnaval sekitar Februari atau Maret.',
      days: [4, 5],
      gateway: 'Bandara Internasional Galeão (GIG)',
      access: 'Bus atau taksi resmi dari bandara ke Copacabana sekitar 45–60 menit. Metro menghubungkan pusat kota dengan kawasan pantai.',
      visa: ask('Brasil'),
      currency: 'Real Brasil (BRL)',
      flight: 'Transit, total sekitar 28–32 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 5000000 },
      highlights: [
        { title: 'Cristo Redentor', text: 'Naik kereta bergerigi ke puncak Corcovado untuk melihat patung dan kota.' },
        { title: 'Gunung Sugarloaf', text: 'Kereta gantung dua tahap, paling cantik saat senja.' },
        { title: 'Copacabana dan Ipanema', text: 'Pantai kota yang ramai, dengan trotoar bermotif gelombang.' },
        { title: 'Escadaria Selarón', text: 'Tangga yang dilapisi ubin warna-warni dari seluruh dunia.' }
      ],
      itinerary: [
        'Tiba, sore di pantai Copacabana.',
        'Cristo Redentor pagi, Taman Botani, senja di Sugarloaf.',
        'Pusat kota, Escadaria Selarón, Santa Teresa.',
        'Ipanema dan matahari terbenam di Arpoador.',
        'Pulang.'
      ],
      tips: [
        'Jangan memamerkan ponsel atau perhiasan di pantai dan jalanan ramai.',
        'Naik ke Corcovado pada hari cerah dan pagi hari; puncaknya sering tertutup awan.',
        'Gunakan taksi resmi atau aplikasi, terutama di malam hari.'
      ],
      photo: { path: '6/63/Rio_de_Janeiro._Unsplash_7F65HDP0-E0.jpg', w: 6000, by: 'Agustin Diaz Gargiulo', license: 'CC0' },
      scene: { type: 'rio', palette: ['#8ec6e8', '#e2f1f6', '#fff3d6', '#7aa27e', '#4f7a58', '#2f5a3e', '#2f8fb8'], sun: [180, 56] }
    },
    {
      id: 'patagonia',
      name: 'Torres del Paine, Patagonia',
      place: 'Chile',
      country: 'Chile',
      region: 'amerika-selatan',
      coords: [-51.0000, -73.0000],
      categories: ['gunung', 'danau'],
      tagline: 'Menara granit, gletser biru, dan angin kencang di ujung benua.',
      summary: 'Taman Nasional Torres del Paine di Patagonia Chile terkenal dengan tiga menara granit yang menjulang di atas danau gletser. Jalur pendakian W yang klasik melewati danau toska, gletser Grey, dan lembah-lembah yang luas.',
      bestTime: 'Desember–Februari',
      bestTimeNote: 'Musim panas belahan selatan, hari sangat panjang. Angin bisa sangat kencang kapan saja.',
      days: [5, 6],
      gateway: 'Bandara Punta Arenas (PUQ) atau Puerto Natales (PNT)',
      access: 'Terbang ke Santiago, lalu ke Punta Arenas atau Puerto Natales. Dari Puerto Natales, bus ke taman nasional sekitar 2 jam.',
      visa: ask('Chile'),
      currency: 'Peso Chile (CLP)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 9000000 },
      highlights: [
        { title: 'Base Las Torres', text: 'Pendakian sehari ke danau di kaki tiga menara granit.' },
        { title: 'Gletser Grey', text: 'Lidah gletser biru yang berakhir di danau penuh bongkahan es.' },
        { title: 'Lembah Francés', text: 'Lembah di antara tebing granit dengan gletser menggantung.' },
        { title: 'Danau Pehoé', text: 'Danau toska dengan latar puncak Cuernos del Paine.' }
      ],
      itinerary: [
        'Tiba di Puerto Natales, siapkan perlengkapan.',
        'Masuk taman nasional, katamaran Danau Pehoé.',
        'Pendakian ke Lembah Francés.',
        'Gletser Grey.',
        'Pendakian ke Base Las Torres.',
        'Kembali ke Puerto Natales, pulang.'
      ],
      tips: [
        'Penginapan dan perkemahan di dalam taman wajib dipesan sebelum datang.',
        'Bawa jaket tahan angin dan air; cuaca bisa berganti empat musim dalam sehari.',
        'Jangan menyalakan api di luar area yang diizinkan; kebakaran besar pernah terjadi.'
      ],
      photo: { path: '6/64/Torres_del_Paine_National_Park%2C_Chile_%28Unsplash%29.jpg', w: 4000, by: 'Olga Stalska', license: 'CC0' },
      scene: { type: 'patagonia', palette: ['#9cc7e6', '#e6f1f6', '#fff5dc', '#8a8f99', '#5f6470', '#6b7f4f', '#4fb3c4'], sun: [80, 50] }
    },
    {
      id: 'galapagos',
      name: 'Kepulauan Galápagos',
      place: 'Ekuador',
      country: 'Ekuador',
      region: 'amerika-selatan',
      coords: [-0.7430, -90.3150],
      categories: ['satwa', 'laut', 'pantai'],
      tagline: 'Kura-kura raksasa, singa laut, dan satwa yang tak takut manusia.',
      summary: 'Kepulauan vulkanik di Samudra Pasifik ini menginspirasi teori evolusi Charles Darwin. Satwanya hidup tanpa predator alami sehingga tidak takut manusia: singa laut tidur di bangku taman, iguana laut berjemur di batu, dan kura-kura raksasa berjalan di dataran tinggi.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Desember–Mei laut tenang dan hangat; Juni–November air lebih dingin, satwa laut lebih banyak.',
      days: [5, 7],
      gateway: 'Bandara Baltra (GPS) atau San Cristóbal (SCY)',
      access: 'Terbang ke Quito atau Guayaquil, lalu penerbangan domestik ke Galápagos. Berpindah pulau dengan kapal cepat atau kapal pesiar kecil.',
      visa: ask('Ekuador') + ' Ke Galápagos juga wajib kartu kendali transit (TCT) dan biaya masuk taman nasional.',
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 2500000, sedang: 5000000, nyaman: 12000000 },
      highlights: [
        { title: 'Kura-kura raksasa', text: 'Melihat kura-kura raksasa di alam liar di dataran tinggi Santa Cruz.' },
        { title: 'Snorkeling dengan singa laut', text: 'Singa laut muda yang penasaran sering berenang mendekat.' },
        { title: 'Tortuga Bay', text: 'Pantai pasir putih dengan iguana laut dan hiu karang di perairan dangkal.' },
        { title: 'Kicker Rock', text: 'Batu karang di laut lepas untuk snorkeling bersama hiu martil dan penyu.' }
      ],
      itinerary: [
        'Terbang ke Baltra, ke Puerto Ayora di Santa Cruz.',
        'Charles Darwin Research Station dan Tortuga Bay.',
        'Dataran tinggi Santa Cruz: kura-kura raksasa dan terowongan lava.',
        'Kapal ke Isabela: flamingo dan snorkeling.',
        'San Cristóbal dan Kicker Rock.',
        'Snorkeling dengan singa laut.',
        'Pulang lewat Guayaquil.'
      ],
      tips: [
        'Jaga jarak minimal 2 meter dari satwa dan jangan memberi makan.',
        'Banyak lokasi hanya boleh dikunjungi bersama pemandu taman nasional berlisensi.',
        'Bawa uang tunai; ATM terbatas di pulau-pulau kecil.'
      ],
      photo: { path: 'f/f0/Islas_Gal%C3%A1pagos%2C_Ecuador_%28Unsplash%29.jpg', w: 5184, by: 'Andrés Medina', license: 'CC0' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#5f6a5c', '#3d5a6a', '#123c52', '#1f8fb0'], sun: [320, 40], turtle: true }
    },
    {
      id: 'uyuni',
      name: 'Salar de Uyuni',
      place: 'Bolivia',
      country: 'Bolivia',
      region: 'amerika-selatan',
      coords: [-20.4600, -66.8250],
      categories: ['gunung', 'danau'],
      tagline: 'Gurun garam terbesar di dunia yang berubah menjadi cermin langit.',
      summary: 'Salar de Uyuni adalah dataran garam seluas lebih dari 10.000 km² di ketinggian sekitar 3.650 m. Saat musim hujan, lapisan air tipis membuatnya memantulkan langit seperti cermin raksasa; saat kemarau, permukaannya putih retak membentuk pola segi enam.',
      bestTime: 'Desember–April, Mei–November',
      bestTimeNote: 'Desember–April untuk efek cermin; Mei–November garam kering dan jalur ke laguna terbuka.',
      days: [3, 4],
      gateway: 'Bandara Uyuni (UYU)',
      access: 'Terbang ke La Paz, lalu penerbangan domestik ke Uyuni atau bus malam sekitar 10 jam. Salar dijelajahi dengan tur jip 4x4.',
      visa: ask('Bolivia'),
      currency: 'Boliviano (BOB)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'Efek cermin', text: 'Berdiri di atas langit saat permukaan garam tergenang air tipis.' },
        { title: 'Isla Incahuasi', text: 'Pulau berbatu dengan kaktus raksasa di tengah lautan garam.' },
        { title: 'Kuburan kereta api', text: 'Lokomotif tua berkarat di pinggir kota Uyuni.' },
        { title: 'Laguna Colorada', text: 'Laguna merah dengan ribuan flamingo (tur 3 hari).' }
      ],
      itinerary: [
        'Tiba di Uyuni, kuburan kereta api, tur matahari terbenam di salar.',
        'Tur jip: Isla Incahuasi dan hotel garam.',
        'Laguna berwarna dan flamingo (tur multi-hari), atau kembali ke La Paz.'
      ],
      tips: [
        'Ketinggiannya membuat cepat lelah; minum banyak air dan hindari alkohol di hari pertama.',
        'Bawa kacamata hitam dan tabir surya; pantulan cahaya di garam sangat menyilaukan.',
        'Pilih operator tur dengan ulasan keselamatan baik dan sopir yang tidak minum alkohol.'
      ],
      photo: { path: '6/6c/Uyuni%2C_Bol%C3%ADvia.jpeg', w: 4512, by: 'Cindy Torres', license: 'CC0' },
      scene: { type: 'cermin', palette: ['#6fa9dc', '#d7e8f5', '#fff6e0', '#a49aa8', '#6f6a7a', '#f4f2ee', '#ffffff'], sun: [300, 55] }
    },
    {
      id: 'vancouver',
      name: 'Vancouver & Whistler',
      place: 'British Columbia, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [49.2827, -123.1207],
      categories: ['kota', 'gunung'],
      tagline: 'Kota di antara laut dan pegunungan, hutan hujan di depan pintu.',
      summary: 'Vancouver adalah kota yang diapit laut dan pegunungan pantai. Taman Stanley yang luas berada di ujung pusat kota, dan dalam setengah jam kamu sudah di hutan hujan dengan jembatan gantung. Jalan Sea-to-Sky menyusuri fjord ke Whistler, sementara feri menyeberang ke Victoria di Pulau Vancouver.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Kering dan cerah. Oktober–April sering hujan di kota, tetapi Desember–Maret musim ski di Whistler.',
      days: [4, 6],
      gateway: 'Bandara Internasional Vancouver (YVR)',
      access: 'Kereta Canada Line ke pusat kota sekitar 25 menit. Ke Whistler sekitar 2 jam dengan bus atau mobil, ke Victoria sekitar 1,5 jam dengan feri.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit (mis. di Asia Timur), total sekitar 16–20 jam',
      cost: { hemat: 2000000, sedang: 3800000, nyaman: 8500000 },
      highlights: [
        { title: 'Stanley Park', text: 'Jalur sepeda tepi laut sepanjang sekitar 9 km mengelilingi taman kota.' },
        { title: 'Granville Island', text: 'Pasar makanan dan studio seni di bawah jembatan.' },
        { title: 'Jalan Sea-to-Sky', text: 'Jalan pesisir ke Whistler, dengan gondola Sea to Sky di Squamish.' },
        { title: 'Victoria', text: 'Ibu kota provinsi yang bergaya Inggris, dan Taman Butchart.' }
      ],
      itinerary: [
        'Tiba, Gastown dan tepi laut Coal Harbour.',
        'Bersepeda di Stanley Park, sore di Granville Island.',
        'Jembatan gantung Capilano atau Lynn Canyon, Grouse Mountain.',
        'Sea-to-Sky ke Whistler, gondola Peak 2 Peak.',
        'Kembali ke Vancouver lewat Squamish.',
        'Feri ke Victoria dan Taman Butchart, lalu pulang.'
      ],
      tips: [
        'Bawa jaket tahan air di luar musim panas.',
        'Jembatan gantung Lynn Canyon gratis, alternatif hemat dari Capilano.',
        'Di Kanada, tip 15–20% di restoran adalah kebiasaan.'
      ],
      photo: { path: 'f/fb/Vancouver_waterfront_%28Unsplash%29.jpg', w: 3264, by: 'Gabriel Santiago', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#e8eef2', '#3f6a4c', '#24442f', '#3d6f8c'], sun: [300, 56], chalet: false }
    },
    {
      id: 'quebec-montreal',
      name: 'Québec & Montréal',
      place: 'Québec, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [46.8123, -71.2145],
      categories: ['budaya', 'kota'],
      tagline: 'Kota bertembok berbahasa Prancis di Amerika Utara.',
      summary: 'Provinsi Québec adalah sisi Kanada yang berbahasa Prancis. Kota Québec punya kota tua bertembok, satu-satunya di utara Meksiko, dengan Château Frontenac di atas Sungai St. Lawrence. Montréal lebih besar dan hidup, dengan pelabuhan lama, basilika Notre-Dame, dan budaya kuliner yang kuat.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Musim panas penuh festival, akhir September–Oktober daun maple memerah. Februari ada Karnaval Musim Dingin Québec, tetapi suhunya bisa di bawah −20°C.',
      days: [4, 5],
      gateway: 'Bandara Montréal-Trudeau (YUL)',
      access: 'Bus 747 dari bandara ke pusat Montréal. Montréal–Québec sekitar 3,5 jam dengan kereta VIA Rail atau 3 jam dengan bus.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 7500000 },
      highlights: [
        { title: 'Vieux-Québec', text: 'Kota tua bertembok dengan jalan berbatu dan Château Frontenac.' },
        { title: 'Air terjun Montmorency', text: 'Air terjun yang lebih tinggi dari Niagara, 15 menit dari Québec.' },
        { title: 'Vieux-Montréal', text: 'Pelabuhan lama dan Basilika Notre-Dame dengan interior biru keemasan.' },
        { title: 'Mont Royal', text: 'Bukit taman di tengah Montréal dengan pemandangan kota.' }
      ],
      itinerary: [
        'Tiba di Montréal, Vieux-Montréal dan Notre-Dame.',
        'Mont Royal, Plateau, dan pasar Jean-Talon.',
        'Kereta ke Québec, sore di kota tua.',
        'Tembok kota dan Citadelle, sore ke air terjun Montmorency.',
        'Kembali ke Montréal dan pulang.'
      ],
      tips: [
        'Bahasa Prancis adalah bahasa utama; sapaan "Bonjour" membuka percakapan dengan ramah.',
        'Pesan penginapan di dalam tembok kota Québec agar bisa menikmatinya pagi dan malam.',
        'Di musim dingin, kota bawah tanah Montréal (RÉSO) menghubungkan banyak gedung tanpa keluar ke salju.'
      ],
      photo: { path: 'a/a3/Chateau_Frontenac_from_a_street_in_Old_Quebec.jpg', w: 8935, by: 'Wilfredo Rodríguez', license: 'CC0' },
      scene: { type: 'kanal', palette: ['#a9c8e6', '#e6eff6', '#fff4de', '#c9a68a', '#8a5a42', '#5a6f8a', '#6f8fa8'], sun: [80, 64] }
    },
    {
      id: 'guatemala',
      name: 'Antigua & Tikal',
      place: 'Guatemala',
      country: 'Guatemala',
      region: 'amerika-tengah',
      coords: [14.5586, -90.7295],
      categories: ['budaya', 'gunung', 'danau'],
      tagline: 'Kota kolonial di kaki gunung api dan kuil Maya di tengah hutan.',
      summary: 'Guatemala adalah jantung dunia Maya. Antigua, bekas ibu kota kolonial, punya jalan berbatu dan reruntuhan gereja dengan gunung api di setiap ujung jalan. Danau Atitlán dikelilingi tiga gunung api dan desa-desa suku Maya, dan di utara, kuil-kuil Tikal menjulang di atas hutan hujan.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kering. Mei–Oktober hujan, biasanya sore hari. Pekan Suci di Antigua sangat meriah dan ramai.',
      days: [6, 8],
      gateway: 'Bandara La Aurora, Kota Guatemala (GUA)',
      access: 'Antigua sekitar 1 jam dari bandara dengan shuttle. Antigua–Danau Atitlán sekitar 3 jam. Ke Tikal, terbang ke Flores (FRS) sekitar 1 jam, lalu 1 jam ke taman.',
      visa: ask('Guatemala') + ' Pemegang visa AS atau Schengen yang berlaku umumnya mendapat kemudahan masuk.',
      currency: 'Quetzal Guatemala (GTQ)',
      flight: 'Transit dua kali atau lebih, total sekitar 28–34 jam',
      cost: { hemat: 800000, sedang: 1700000, nyaman: 4000000 },
      highlights: [
        { title: 'Antigua', text: 'Kota kolonial UNESCO dengan lengkungan Santa Catalina dan reruntuhan gereja.' },
        { title: 'Pendakian Acatenango', text: 'Mendaki semalam untuk melihat letusan Gunung Fuego dari dekat.' },
        { title: 'Danau Atitlán', text: 'Danau di kaldera dengan desa-desa Maya yang dihubungkan perahu.' },
        { title: 'Tikal', text: 'Kota Maya kuno dengan kuil setinggi 70 meter di tengah hutan.' }
      ],
      itinerary: [
        'Tiba, ke Antigua.',
        'Jalan kaki di Antigua dan Cerro de la Cruz.',
        'Mendaki Acatenango, berkemah semalam.',
        'Turun gunung, istirahat di Antigua.',
        'Ke Danau Atitlán, menginap di San Juan atau San Marcos.',
        'Perahu antardesa di danau.',
        'Terbang ke Flores.',
        'Tikal saat matahari terbit, lalu pulang lewat Kota Guatemala.'
      ],
      tips: [
        'Pendakian Acatenango cukup berat dan dingin di puncak; ikut operator dengan pemandu.',
        'Pakai shuttle wisata antarkota daripada bus umum, terutama malam hari.',
        'Bawa uang tunai quetzal untuk desa-desa di sekitar danau.'
      ],
      photo: { path: 'f/f5/Lake_Atitl%C3%A1n%2C_Guatemala_%28Unsplash%29.jpg', w: 5109, by: 'Arnaldo Aldana', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#a9d2e2', '#e8f3ee', '#fff4da', '#7fa58a', '#4f7a5a', '#2c4f36', '#5f9a8a'], sun: [80, 60] }
    },
    {
      id: 'punta-cana',
      name: 'Punta Cana & Santo Domingo',
      place: 'Republik Dominika',
      country: 'Republik Dominika',
      region: 'amerika-tengah',
      coords: [18.5820, -68.4055],
      categories: ['pantai', 'budaya'],
      tagline: 'Pantai Karibia berpohon kelapa dan kota Eropa tertua di Amerika.',
      summary: 'Pesisir timur Republik Dominika adalah barisan panjang pasir putih dan pohon kelapa, dengan resor yang menghadap laut Karibia. Perjalanan sehari ke Pulau Saona melengkapi hari di pantai, sementara Santo Domingo menyimpan Zona Kolonial, kota pertama yang dibangun orang Eropa di benua Amerika.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Kering dan cerah. Juni–November musim badai, dengan risiko tertinggi Agustus–Oktober.',
      days: [5, 6],
      gateway: 'Bandara Punta Cana (PUJ)',
      access: 'Kebanyakan resor menyediakan antar-jemput dari bandara. Punta Cana–Santo Domingo sekitar 2,5 jam dengan bus atau mobil.',
      visa: ask('Republik Dominika'),
      currency: 'Peso Dominika (DOP); dolar AS diterima luas di kawasan wisata',
      flight: 'Transit dua kali atau lebih, total sekitar 28–34 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7500000 },
      highlights: [
        { title: 'Pantai Bávaro', text: 'Pantai panjang berpasir putih dengan laut tenang dan pohon kelapa.' },
        { title: 'Pulau Saona', text: 'Kapal ke pulau di taman nasional, dengan kolam bintang laut di laut dangkal.' },
        { title: 'Zona Kolonial', text: 'Katedral, benteng, dan jalan tua di Santo Domingo, situs UNESCO.' },
        { title: 'Hoyo Azul', text: 'Kolam air jernih berwarna biru di kaki tebing, di Scape Park.' }
      ],
      itinerary: [
        'Tiba di Punta Cana, sore di pantai.',
        'Bersantai di pantai dan snorkeling.',
        'Kapal ke Pulau Saona seharian.',
        'Hoyo Azul pagi, sore di pantai Macao.',
        'Ke Santo Domingo, Zona Kolonial.',
        'Malecón dan museum, lalu pulang.'
      ],
      tips: [
        'Banyak resor memakai sistem semua termasuk; bandingkan dengan hotel biasa jika ingin sering keluar.',
        'Pakai taksi resmi atau yang dipesan lewat hotel, dan sepakati tarif sebelum naik.',
        'Minum air kemasan, bukan air keran.'
      ],
      photo: { path: 'c/ca/Bavaro_Beach_045.jpg', w: 2592, by: 'Hans Buch', license: 'Domain publik' },
      scene: { type: 'pantai', palette: ['#8fd3ee', '#e2f6f6', '#fff6da', '#f4ead0', '#5f9a5a', '#2f6a3e', '#28b8c8'], sun: [80, 56] }
    },
    {
      id: 'panama',
      name: 'Panama',
      place: 'Kota Panama dan San Blas',
      country: 'Panama',
      region: 'amerika-tengah',
      coords: [8.9520, -79.5350],
      categories: ['kota', 'pantai', 'budaya'],
      tagline: 'Kanal yang menghubungkan dua samudra dan pulau-pulau suku Guna.',
      summary: 'Panama adalah tanah genting sempit tempat kapal-kapal raksasa menyeberang dari Atlantik ke Pasifik lewat Terusan Panama. Ibu kotanya memadukan gedung pencakar langit dengan Casco Viejo yang kolonial, sementara di pesisir Karibia, Kepulauan San Blas dikelola suku Guna dan punya ratusan pulau kecil berpasir putih.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering. Mei–November hujan hampir setiap sore.',
      days: [4, 6],
      gateway: 'Bandara Tocumen, Kota Panama (PTY)',
      access: 'Taksi atau Metro dari bandara ke kota. Ke San Blas, ikut tur dengan mobil 4x4 sekitar 2,5 jam lalu perahu, atau pesawat kecil.',
      visa: 'Perlu visa Panama, kecuali memiliki visa tertentu yang masih berlaku dan sudah pernah dipakai (misalnya visa AS, Kanada, Inggris, atau Schengen). Cek aturan terbaru.',
      currency: 'Balboa (PAB) yang setara dolar AS; dolar AS dipakai sehari-hari',
      flight: 'Transit, total sekitar 26–30 jam',
      cost: { hemat: 1300000, sedang: 2600000, nyaman: 6000000 },
      highlights: [
        { title: 'Pintu air Miraflores', text: 'Menyaksikan kapal besar naik-turun di pintu air Terusan Panama.' },
        { title: 'Casco Viejo', text: 'Kota tua dengan alun-alun, gereja, dan teras atap menghadap gedung modern.' },
        { title: 'Kepulauan San Blas', text: 'Pulau-pulau kecil suku Guna dengan laut toska dan pondok sederhana.' },
        { title: 'Biomuseo', text: 'Museum keanekaragaman hayati berwarna-warni rancangan Frank Gehry.' }
      ],
      itinerary: [
        'Tiba, sore di Casco Viejo.',
        'Pintu air Miraflores, sore di Amador Causeway dan Biomuseo.',
        'Tur ke San Blas, menginap di pulau.',
        'Lompat pulau di San Blas.',
        'Kembali ke kota.',
        'Taman Alam Metropolitano atau belanja, lalu pulang.'
      ],
      tips: [
        'Datang ke Miraflores pagi, saat kapal paling sering melintas; cek jadwal di situs resmi.',
        'Penginapan di San Blas sangat sederhana; bawa uang tunai, karena tidak ada ATM.',
        'Hormati aturan suku Guna, termasuk biaya masuk dan izin sebelum memotret warga.'
      ],
      photo: { path: '7/7e/San_Blas_Islands%2C_Panama_%28Unsplash%29.jpg', w: 4623, by: 'Tom Mussak', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#8fc6e8', '#e2f1f6', '#fff3d8', '#a8b8c4', '#5f7080', '#3a4858', '#2f9fb8'], sun: [300, 60], water: true }
    },
    {
      id: 'belize',
      name: 'Belize',
      place: 'Belize',
      country: 'Belize',
      region: 'amerika-tengah',
      coords: [17.7480, -88.0250],
      categories: ['laut', 'pantai', 'budaya'],
      tagline: 'Terumbu karang terpanjang kedua di dunia dan Great Blue Hole.',
      summary: 'Belize adalah negara kecil berbahasa Inggris di pesisir Karibia, dengan sistem terumbu penghalang terpanjang kedua di dunia. Pulau-pulau seperti Caye Caulker dan Ambergris Caye menjadi pangkalan menyelam dan snorkeling, termasuk ke Great Blue Hole. Di pedalaman ada reruntuhan Maya dan gua yang bisa dijelajahi.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering dan laut tenang. Juni–November musim hujan dan badai.',
      days: [5, 7],
      gateway: 'Bandara Philip Goldson, Kota Belize (BZE)',
      access: 'Dari Kota Belize, kapal cepat ke Caye Caulker sekitar 45 menit dan ke Ambergris Caye sekitar 1,5 jam. Ke San Ignacio di pedalaman sekitar 2 jam dengan mobil.',
      visa: ask('Belize') + ' Pemegang visa AS atau Schengen yang berlaku umumnya mendapat kemudahan.',
      currency: 'Dolar Belize (BZD), dipatok 2 BZD = 1 USD; dolar AS diterima luas',
      flight: 'Transit dua kali atau lebih, total sekitar 28–34 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7000000 },
      highlights: [
        { title: 'Great Blue Hole', text: 'Lubang biru selebar 300 meter di tengah atol, untuk penyelam atau dilihat dari pesawat.' },
        { title: 'Hol Chan dan Shark Ray Alley', text: 'Snorkeling bersama hiu perawat, pari, dan penyu.' },
        { title: 'Caye Caulker', text: 'Pulau santai tanpa mobil dengan semboyan "go slow".' },
        { title: 'Gua ATM dan Xunantunich', text: 'Gua Maya dengan sisa persembahan kuno dan kuil di atas bukit.' }
      ],
      itinerary: [
        'Tiba, kapal ke Caye Caulker.',
        'Snorkeling di Hol Chan dan Shark Ray Alley.',
        'Selam atau penerbangan wisata ke Great Blue Hole.',
        'Bersantai di Caye Caulker.',
        'Ke San Ignacio, Xunantunich.',
        'Gua Actun Tunichil Muknal (ATM).',
        'Kembali ke Kota Belize dan pulang.'
      ],
      tips: [
        'Menyelam di Great Blue Hole perlu sertifikat selam tingkat lanjut; yang tidak menyelam bisa ikut penerbangan wisata.',
        'Gua ATM hanya boleh dimasuki dengan pemandu berlisensi, dan kamera dilarang di dalam.',
        'Harga di pulau cukup mahal karena barang didatangkan dari daratan.'
      ],
      photo: { path: 'f/f4/ISS049-E-1225_-_View_of_Belize.jpg', w: 4928, by: 'NASA, Stasiun Antariksa Internasional', license: 'Domain publik' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#5f6a5c', '#2f7a8a', '#0f4a6a', '#1fb0c8'], sun: [300, 40], turtle: true }
    },
    {
      id: 'buenos-aires',
      name: 'Buenos Aires',
      place: 'Argentina',
      country: 'Argentina',
      region: 'amerika-selatan',
      coords: [-34.6037, -58.3816],
      categories: ['kota', 'budaya'],
      tagline: 'Tango, kafe klasik, dan bulevar bergaya Eropa.',
      summary: 'Buenos Aires sering disebut Paris-nya Amerika Selatan, dengan bulevar lebar, gedung bergaya Eropa, dan kafe tua. Kota ini juga tempat lahir tango, yang ditarikan di milonga dan di jalanan San Telmo. Rumah warna-warni di La Boca, pemakaman Recoleta, dan steak panggang Argentina melengkapi kunjungan.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Musim gugur dan semi yang sejuk. Desember–Februari panas dan lembap; Juni–Agustus dingin.',
      days: [4, 5],
      gateway: 'Bandara Ezeiza (EZE)',
      access: 'Dari Ezeiza ke pusat kota sekitar 45–60 menit dengan taksi resmi atau bus bandara. Di kota, kereta bawah tanah Subte dan bus memakai kartu SUBE.',
      visa: ask('Argentina'),
      currency: 'Peso Argentina (ARS)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 900000, sedang: 1900000, nyaman: 4500000 },
      highlights: [
        { title: 'La Boca dan Caminito', text: 'Jalan kecil dengan rumah seng berwarna cerah dan penari tango.' },
        { title: 'Pemakaman Recoleta', text: 'Kota makam berarsitektur megah, termasuk makam Eva Perón.' },
        { title: 'San Telmo', text: 'Kawasan tua dengan pasar barang antik setiap Minggu dan milonga.' },
        { title: 'Teatro Colón', text: 'Gedung opera yang termasuk terbaik di dunia untuk akustiknya.' }
      ],
      itinerary: [
        'Tiba, Plaza de Mayo dan Casa Rosada.',
        'Recoleta dan Palermo, malam menonton tango.',
        'La Boca dan San Telmo.',
        'Teatro Colón dan Puerto Madero, atau kapal ke Tigre.',
        'Pulang.'
      ],
      tips: [
        'Kurs dan cara pembayaran di Argentina sering berubah; cek dulu apakah kartu asing mendapat kurs yang baik.',
        'Makan malam biasanya mulai pukul 21.00 atau lebih larut.',
        'Waspadai pencopet di kawasan ramai dan di Subte.'
      ],
      photo: { path: '1/10/La_Boca%2C_Buenos_Aires%2C_Argentina_%28Unsplash%29.jpg', w: 2495, by: 'Eduardo Sánchez', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#a9c8e6', '#e6eff6', '#fff4de', '#c9b8a8', '#8a7a6a', '#5a4c42', '#8a9a8a'], sun: [300, 64], water: true }
    },
    {
      id: 'iguazu',
      name: 'Air Terjun Iguazú',
      place: 'Perbatasan Argentina dan Brasil',
      country: 'Argentina',
      region: 'amerika-selatan',
      coords: [-25.6953, -54.4367],
      categories: ['satwa', 'danau'],
      tagline: 'Ratusan air terjun bergemuruh di tengah hutan hujan.',
      summary: 'Iguazú adalah rangkaian sekitar 275 air terjun yang membentang hampir 3 km di perbatasan Argentina dan Brasil. Sisi Argentina membawa pengunjung lewat jalan papan sampai ke bibir Garganta del Diablo, sementara sisi Brasil memberi pemandangan panorama seluruh tirai air. Di sekitarnya, hutan hujan dihuni koati, tukan, dan kupu-kupu.',
      bestTime: 'Maret–Mei, Agustus–November',
      bestTimeNote: 'Suhu nyaman dan debit air bagus. Desember–Februari panas, lembap, dan ramai.',
      days: [2, 3],
      gateway: 'Bandara Puerto Iguazú, Argentina (IGR) atau Foz do Iguaçu, Brasil (IGU)',
      access: 'Terbang dari Buenos Aires sekitar 2 jam atau dari Rio de Janeiro dan São Paulo. Dari kota ke taman sekitar 30 menit dengan bus. Menyeberang ke sisi lain lewat pos perbatasan.',
      visa: ask('Argentina') + ' Untuk melihat sisi Brasil, pastikan juga ketentuan masuk Brasil.',
      currency: 'Peso Argentina (ARS); di sisi Brasil memakai real (BRL)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 1000000, sedang: 2100000, nyaman: 5000000 },
      highlights: [
        { title: 'Garganta del Diablo', text: 'Jalan papan menuju bibir air terjun terbesar berbentuk tapal kuda.' },
        { title: 'Jalur atas dan bawah', text: 'Dua jalur di sisi Argentina yang melewati puluhan air terjun dari dekat.' },
        { title: 'Panorama sisi Brasil', text: 'Jalan setapak dengan pemandangan luas, berakhir di anjungan di tengah percikan.' },
        { title: 'Perahu ke bawah air terjun', text: 'Perahu cepat yang masuk ke percikan air terjun.' }
      ],
      itinerary: [
        'Tiba di Puerto Iguazú.',
        'Sisi Argentina seharian: Garganta del Diablo dan dua jalur utama.',
        'Sisi Brasil pagi, lalu pulang.'
      ],
      tips: [
        'Siapkan jas hujan atau baju ganti dan pelindung kamera; percikan airnya sangat basah.',
        'Jangan memberi makan koati; mereka bisa menggigit dan mencakar.',
        'Datang saat taman buka untuk menikmati Garganta del Diablo sebelum ramai.'
      ],
      photo: { path: '7/75/Cataratas_do_Igua%C3%A7u%2C_Brazil_%28Unsplash_NOgn3fA94N4%29.jpg', w: 4928, by: 'Camila Cordeiro', license: 'CC0' },
      scene: { type: 'airterjun', palette: ['#a9d2e2', '#e8f3ee', '#fff4da', '#7fa58a', '#4f7a5a', '#2c4f36', '#8fb8a8'], sun: [80, 56], kota: false, rainbow: true }
    },
    {
      id: 'cartagena',
      name: 'Cartagena',
      place: 'Kolombia',
      country: 'Kolombia',
      region: 'amerika-selatan',
      coords: [10.4236, -75.5491],
      categories: ['budaya', 'pantai', 'kota'],
      tagline: 'Kota bertembok berwarna cerah di pantai Karibia.',
      summary: 'Cartagena de Indias adalah kota pelabuhan kolonial di pesisir Karibia Kolombia. Di dalam temboknya, rumah-rumah berwarna kuning, biru, dan merah dengan balkon kayu penuh bunga berjajar di jalan berbatu. Kawasan Getsemaní penuh mural dan musik, dan pulau-pulau Rosario berlaut jernih hanya satu jam dengan kapal.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim kering dengan angin sejuk. Kota ini panas sepanjang tahun; Oktober–November paling sering hujan.',
      days: [3, 4],
      gateway: 'Bandara Rafael Núñez, Cartagena (CTG)',
      access: 'Bandara hanya sekitar 15 menit dari kota tua dengan taksi. Kota tua dan Getsemaní cukup dijelajahi dengan berjalan kaki. Kapal ke Kepulauan Rosario berangkat dari dermaga La Bodeguita.',
      visa: ask('Kolombia'),
      currency: 'Peso Kolombia (COP)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 900000, sedang: 1900000, nyaman: 4500000 },
      highlights: [
        { title: 'Kota tua bertembok', text: 'Jalan berbatu, alun-alun, dan rumah berbalkon bunga, situs UNESCO.' },
        { title: 'Getsemaní', text: 'Kawasan penuh mural, kafe, dan musik di Plaza de la Trinidad pada malam hari.' },
        { title: 'Castillo San Felipe', text: 'Benteng Spanyol terbesar di Amerika dengan lorong-lorong bawah tanah.' },
        { title: 'Kepulauan Rosario', text: 'Pulau-pulau berlaut jernih untuk snorkeling dan bersantai.' }
      ],
      itinerary: [
        'Tiba, senja di atas tembok kota.',
        'Kota tua pagi, Castillo San Felipe sore, malam di Getsemaní.',
        'Kapal ke Kepulauan Rosario.',
        'Museum dan belanja di kota tua, lalu pulang.'
      ],
      tips: [
        'Berjalan di kota tua pagi dan sore; siang hari sangat panas.',
        'Sepakati harga dengan pedagang dan pemandu sebelum memakai jasanya.',
        'Biaya masuk dermaga dan pulau sering dibayar terpisah dari harga tur; tanyakan sebelum memesan.'
      ],
      photo: { path: '2/2b/Puerta_del_Reloj%2C_Cartagena_03.jpg', w: 4800, by: 'Bernard Gagnon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'havana', palette: ['#8fcde8', '#e4f4f6', '#fff4d8', '#f2c46a', '#e8806a', '#5fa8c8', '#2f9fbf'], sun: [80, 56], car: false }
    },
    {
      id: 'oaxaca',
      name: 'Oaxaca',
      place: 'Oaxaca, Meksiko',
      country: 'Meksiko',
      region: 'amerika-tengah',
      coords: [17.0732, -96.7266],
      categories: ['budaya', 'kota', 'gunung'],
      tagline: 'Kota kolonial berwarna, reruntuhan Zapotek, dan dapur mole.',
      summary: 'Oaxaca de Juárez adalah kota kolonial di lembah pegunungan Meksiko selatan, terkenal dengan masakan, mezcal, dan kerajinannya. Di bukit dekat kota berdiri Monte Albán, ibu kota Zapotek kuno, dan sekitar 1,5–2 jam ke timur, mata air Hierve el Agua membentuk tebing mineral yang tampak seperti air terjun membatu. Setiap awal November, kota ini merayakan Día de Muertos dengan altar dan parade.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Musim kemarau dan hari cerah. Akhir Oktober–awal November ramai karena Día de Muertos, jadi pesan penginapan jauh hari. Juni–September sering hujan sore.',
      days: [3, 4],
      gateway: 'Bandara Internasional Oaxaca, Oaxaca (OAX)',
      access: 'Biasanya lewat Mexico City, lalu penerbangan sekitar 1 jam ke Oaxaca. Dari bandara ke pusat kota sekitar 20–30 menit dengan taksi atau van bertiket. Monte Albán dicapai dengan bus wisata sekitar 30 menit; ke Hierve el Agua dan Mitla, ikut tur atau sewa mobil.',
      visa: MEXICO,
      currency: 'Peso Meksiko (MXN)',
      flight: 'Transit dua kali, total sekitar 30–34 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'Monte Albán', text: 'Ibu kota Zapotek di puncak bukit yang diratakan, dengan alun-alun luas dan pemandangan tiga lembah.' },
        { title: 'Hierve el Agua', text: 'Kolam mineral di tepi tebing dan endapan putih yang menggantung seperti air terjun membatu.' },
        { title: 'Pasar dan mole', text: 'Mercado 20 de Noviembre dan Benito Juárez untuk tlayuda, mole negro, cokelat, dan chapulines.' },
        { title: 'Santo Domingo de Guzmán', text: 'Gereja barok berlapis emas dan bekas biara yang kini menjadi museum budaya Oaxaca.' }
      ],
      itinerary: [
        'Tiba, jalan kaki di pusat kota bersejarah, Zócalo, dan Santo Domingo, malam di pasar.',
        'Monte Albán pagi, sore kelas memasak mole atau mencicipi mezcal.',
        'Hierve el Agua, Mitla, dan pohon raksasa Árbol del Tule dalam satu hari.',
        'Desa perajin seperti Teotitlán del Valle untuk tenun wol, lalu pulang.'
      ],
      tips: [
        'Oaxaca berada di ketinggian sekitar 1.550 m; siang terik, malam sejuk, jadi bawa jaket tipis dan tabir surya.',
        'Datang ke Monte Albán saat buka untuk menghindari terik; hampir tidak ada naungan di situs.',
        'Minum air kemasan, dan pastikan jadwal penerbangan lanjutan dari Mexico City tidak terlalu mepet.'
      ],
      photo: { path: 'b/bb/Monte_Alban_West_Side_Platform.jpg', w: 4160, by: 'nsaum75', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'piramida', palette: ['#9ec7e4', '#e6f0f2', '#fff3d8', '#b8a88f', '#9a7f5f', '#6f5a40', '#7f9a5a'], sun: [300, 60] }
    },
    {
      id: 'mendoza',
      name: 'Mendoza',
      place: 'Mendoza, Argentina',
      country: 'Argentina',
      region: 'amerika-selatan',
      coords: [-32.8895, -68.8458],
      categories: ['gunung', 'kota', 'budaya'],
      tagline: 'Kebun anggur Malbec di kaki Andes yang bersalju.',
      summary: 'Mendoza adalah pusat anggur Argentina, penghasil sekitar dua pertiga anggur negeri itu dan terkenal dengan Malbec. Kotanya rapi, dengan jalan berpohon rindang dan saluran irigasi acequia di tepi trotoar. Dari sini mudah menjangkau kebun anggur Maipú, Luján de Cuyo, dan Lembah Uco, serta Aconcagua, puncak tertinggi di belahan bumi barat (6.961 m).',
      bestTime: 'Maret–April, Oktober–November',
      bestTimeNote: 'Maret–April musim panen dengan festival Vendimia di awal Maret; Oktober–November musim semi yang sejuk. Desember–Februari panas terik; Juni–Agustus dingin dan jalan ke Andes bisa tertutup salju.',
      days: [3, 4],
      gateway: 'Bandara El Plumerillo, Mendoza (MDZ)',
      access: 'Terbang dari Buenos Aires sekitar 2 jam atau dari Santiago sekitar 1 jam melintasi Andes. Bandara sekitar 20–30 menit dari pusat kota dengan taksi. Kebun anggur Maipú bisa dijelajahi dengan sepeda sewaan; ke Lembah Uco dan Aconcagua, ikut tur atau sewa mobil.',
      visa: ask('Argentina'),
      currency: 'Peso Argentina (ARS)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 850000, sedang: 1800000, nyaman: 4500000 },
      highlights: [
        { title: 'Bersepeda di Maipú', text: 'Bersepeda dari satu bodega ke bodega lain untuk mencicipi Malbec dan minyak zaitun.' },
        { title: 'Lembah Uco', text: 'Kebun anggur di ketinggian 900–1.500 m dengan latar dinding Andes bersalju.' },
        { title: 'Aconcagua', text: 'Jalur pendek ke Laguna Horcones dengan pemandangan sisi selatan puncak tertinggi Amerika.' },
        { title: 'Puente del Inca', text: 'Jembatan batu alami berwarna jingga oleh endapan mineral air panas, di jalan menuju perbatasan Chile.' }
      ],
      itinerary: [
        'Tiba, Plaza Independencia dan Taman San Martín, malam makan asado.',
        'Bersepeda ke bodega-bodega di Maipú.',
        'Jalan Andes: Potrerillos, Uspallata, Puente del Inca, dan Aconcagua.',
        'Lembah Uco atau Luján de Cuyo dengan makan siang di bodega, lalu pulang.'
      ],
      tips: [
        'Bodega di Lembah Uco dan Luján de Cuyo umumnya meminta reservasi untuk tur dan degustasi.',
        'Jalan ke Aconcagua (Ruta 7) bisa ditutup saat salju; cek kondisi perlintasan Cristo Redentor sebelum berangkat.',
        'Banyak toko tutup saat siesta sekitar pukul 13.00–17.00, dan makan malam baru ramai setelah pukul 21.00.'
      ],
      photo: { path: 'f/f4/Bodega_chakana_nieve_y_camino.jpg', w: 2048, by: 'Juan Pelizzatti', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'toskana', palette: ['#b9cfe4', '#e8eef4', '#fff6e4', '#e8eef2', '#7f9a5a', '#4f6a42', '#c8a86a'], sun: [300, 60], village: false }
    },
    {
      id: 'el-calafate',
      name: 'El Calafate & El Chaltén',
      place: 'Santa Cruz, Argentina',
      country: 'Argentina',
      region: 'amerika-selatan',
      coords: [-50.3379, -72.2648],
      categories: ['gunung', 'danau'],
      tagline: 'Gletser Perito Moreno dan puncak granit Fitz Roy.',
      summary: 'El Calafate, kota kecil di tepi Danau Argentino, adalah pintu masuk ke Taman Nasional Los Glaciares, situs warisan dunia UNESCO. Gletser Perito Moreno berakhir di dinding es setinggi sekitar 70 m yang bongkahannya sering runtuh ke danau. Sekitar 3 jam ke utara, desa El Chaltén menjadi pangkalan pendakian ke kaki Fitz Roy dan Cerro Torre.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Musim panas belahan selatan, jalur pendakian terbuka dan hari panjang. Angin kencang bertiup sepanjang tahun; Mei–September banyak penginapan dan layanan di El Chaltén tutup.',
      days: [5, 6],
      gateway: 'Bandara Internasional Comandante Armando Tola, El Calafate (FTE)',
      access: 'Terbang dari Buenos Aires sekitar 3 jam. Bandara sekitar 20 menit dari kota. Ke Gletser Perito Moreno sekitar 80 km atau 1,5 jam dengan bus atau tur. Ke El Chaltén, bus sekitar 3 jam (215 km).',
      visa: ask('Argentina'),
      currency: 'Peso Argentina (ARS)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 7500000 },
      highlights: [
        { title: 'Gletser Perito Moreno', text: 'Jalan papan berjenjang menghadap dinding es, dengan suara bongkahan runtuh yang bergemuruh.' },
        { title: 'Berjalan di atas es', text: 'Trekking dengan crampon di permukaan gletser bersama pemandu.' },
        { title: 'Laguna de los Tres', text: 'Pendakian sekitar 20 km pulang-pergi ke danau di kaki Fitz Roy; satu jam terakhir sangat curam.' },
        { title: 'Laguna Torre', text: 'Jalur lebih landai ke danau gletser di bawah menara Cerro Torre.' }
      ],
      itinerary: [
        'Tiba di El Calafate, sore di tepi Danau Argentino dan Laguna Nimez.',
        'Gletser Perito Moreno: jalan papan dan perahu ke depan dinding es.',
        'Bus ke El Chaltén, jalan pendek ke Mirador de los Cóndores.',
        'Pendakian ke Laguna de los Tres di kaki Fitz Roy.',
        'Pendakian ke Laguna Torre, sore kembali ke El Calafate.',
        'Pulang lewat Buenos Aires.'
      ],
      tips: [
        'Mulai pendakian pagi; puncak Fitz Roy sering tertutup awan menjelang siang.',
        'Tur berjalan di atas gletser punya batas usia dan kuota, jadi pesan jauh hari.',
        'Bawa uang tunai secukupnya; ATM di El Chaltén sedikit dan kadang kosong.'
      ],
      photo: { path: 'e/e0/%22Grandeur%22_-_The_Perito_Moreno_Glacier_%28Argentina%29_%288095666402%29.jpg', w: 4288, by: 'Jorge Láscar', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'patagonia', palette: ['#9cc7e6', '#e6f1f6', '#fff5dc', '#8a8f99', '#5f6470', '#6b7f4f', '#7fc4d8'], sun: [300, 50] }
    },
    {
      id: 'ushuaia',
      name: 'Ushuaia',
      place: 'Tierra del Fuego, Argentina',
      country: 'Argentina',
      region: 'amerika-selatan',
      coords: [-54.8019, -68.3030],
      categories: ['gunung', 'laut', 'satwa'],
      tagline: 'Kota paling selatan di dunia, di tepi Selat Beagle.',
      summary: 'Ushuaia terletak di pantai Selat Beagle dengan Pegunungan Martial di belakangnya, dan sering disebut kota paling selatan di dunia. Dari pelabuhannya, kapal berangkat ke pulau-pulau singa laut dan koloni penguin, dan sebagian besar kapal ekspedisi ke Antarktika juga berlayar dari sini. Taman Nasional Tierra del Fuego, dengan hutan, danau, dan teluknya, hanya sekitar 12 km dari kota.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Musim panas dengan hari panjang; koloni penguin di Pulau Martillo ada sekitar Oktober–Maret. Juni–September musim ski, hari sangat pendek dan dingin.',
      days: [3, 4],
      gateway: 'Bandara Internasional Malvinas Argentinas, Ushuaia (USH)',
      access: 'Terbang dari Buenos Aires sekitar 3,5 jam. Bandara hanya sekitar 10 menit dari pusat kota dengan taksi. Ke taman nasional naik shuttle atau kereta wisata Tren del Fin del Mundo; kapal ke Selat Beagle berangkat dari dermaga turis di pusat kota.',
      visa: ask('Argentina'),
      currency: 'Peso Argentina (ARS)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 1400000, sedang: 2800000, nyaman: 6500000 },
      highlights: [
        { title: 'Selat Beagle', text: 'Kapal ke pulau singa laut, pulau burung kormoran, dan mercusuar Les Eclaireurs.' },
        { title: 'Pulau Martillo', text: 'Koloni penguin Magellan dan gentoo; beberapa tur boleh turun dan berjalan di dekat mereka.' },
        { title: 'Taman Nasional Tierra del Fuego', text: 'Jalur pesisir Senda Costera dan Bahía Lapataia di ujung jalan raya Ruta 3.' },
        { title: 'Laguna Esmeralda', text: 'Pendakian sekitar 9 km pulang-pergi lewat hutan dan lahan gambut ke danau hijau di bawah gletser.' }
      ],
      itinerary: [
        'Tiba, Museo Marítimo di bekas penjara dan jalan di tepi pelabuhan.',
        'Taman Nasional Tierra del Fuego: Senda Costera dan Bahía Lapataia.',
        'Kapal Selat Beagle ke mercusuar Les Eclaireurs dan Pulau Martillo.',
        'Pendakian ke Laguna Esmeralda pagi, lalu pulang.'
      ],
      tips: [
        'Cuaca berubah cepat bahkan di musim panas; bawa jaket tahan angin dan lapisan hangat.',
        'Tur yang turun ke Pulau Martillo kuotanya kecil; pesan jauh hari.',
        'Kapal ekspedisi Antarktika kadang menjual kursi sisa lebih murah, tapi perlu waktu luang sekitar 10 hari.'
      ],
      photo: { path: '9/92/AR-Ushuaia-einfahrt-hafen.jpg', w: 4928, by: 'Balou46', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'fjord', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#e8eef4', '#5f7a6a', '#2f4a42', '#3f7fa8'], sun: [300, 50] }
    },
    {
      id: 'salvador-bahia',
      name: 'Salvador',
      place: 'Bahia, Brasil',
      country: 'Brasil',
      region: 'amerika-selatan',
      coords: [-12.9718, -38.5101],
      categories: ['budaya', 'kota', 'pantai'],
      tagline: 'Kota kolonial berwarna pastel dan jantung budaya Afro-Brasil.',
      summary: 'Salvador adalah ibu kota pertama Brasil (1549–1763) dan pusat budaya Afro-Brasil. Pelourinho, kota atas yang bersejarah, dipenuhi rumah kolonial berwarna pastel dan gereja barok, dan terdaftar sebagai situs warisan dunia UNESCO. Capoeira, musik perkusi, acarajé, dan pantai di tepi Teluk Todos os Santos menjadi bagian dari kehidupan sehari-hari.',
      bestTime: 'September–Maret',
      bestTimeNote: 'Lebih kering dan cerah. Karnaval pada Februari atau Maret sangat ramai dan harga penginapan melonjak. April–Juli musim hujan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Deputado Luís Eduardo Magalhães, Salvador (SSA)',
      access: 'Biasanya lewat São Paulo, lalu penerbangan sekitar 2,5 jam. Dari bandara ke Pelourinho sekitar 40–60 menit dengan taksi atau taksi aplikasi; metro juga tersedia dari dekat bandara. Elevador Lacerda menghubungkan kota atas dan kota bawah.',
      visa: ask('Brasil'),
      currency: 'Real Brasil (BRL)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 800000, sedang: 1700000, nyaman: 4200000 },
      highlights: [
        { title: 'Pelourinho', text: 'Alun-alun Largo do Pelourinho dan rumah pastel di jalan berbatu yang menurun.' },
        { title: 'Igreja de São Francisco', text: 'Gereja barok dengan interior kayu berukir berlapis emas.' },
        { title: 'Elevador Lacerda', text: 'Lift art deco setinggi sekitar 72 m ke kota bawah, dengan pasar kerajinan Mercado Modelo di dekatnya.' },
        { title: 'Farol da Barra', text: 'Mercusuar dan benteng di ujung semenanjung, tempat warga menonton matahari terbenam.' }
      ],
      itinerary: [
        'Tiba, sore di Farol da Barra.',
        'Pelourinho: Igreja de São Francisco, Museu Afro-Brasileiro, malam pertunjukan capoeira atau perkusi.',
        'Elevador Lacerda, Mercado Modelo, dan Gereja Nosso Senhor do Bonfim.',
        'Berenang di Porto da Barra pagi, lalu pulang.'
      ],
      tips: [
        'Pelourinho ramai dan dijaga polisi wisata di siang hari, tapi hindari gang sepi saat malam.',
        'Coba acarajé dari penjual baiana; minta tanpa sambal (frio) bila tidak tahan pedas.',
        'Pakai taksi atau taksi aplikasi untuk berpindah kawasan, terutama malam hari.'
      ],
      photo: { path: '2/24/Centro_Hist%C3%B3rico_Salvador_Vista_A%C3%A9rea_2021-0933.jpg', w: 5464, by: 'Paul R. Burley', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'havana', palette: ['#8fcde8', '#e4f4f6', '#fff4d8', '#f2b6a0', '#7fc4c0', '#e8d27a', '#3f8fb5'], sun: [300, 60], car: false }
    },
    {
      id: 'manaus-amazon',
      name: 'Manaus & Amazon',
      place: 'Amazonas, Brasil',
      country: 'Brasil',
      region: 'amerika-selatan',
      coords: [-3.1190, -60.0217],
      categories: ['satwa', 'kota', 'budaya'],
      tagline: 'Gerbang hutan hujan Amazon di pertemuan dua sungai.',
      summary: 'Manaus adalah kota besar di tengah hutan Amazon yang tumbuh kaya saat demam karet akhir abad ke-19; peninggalan terkenalnya adalah gedung opera Teatro Amazonas. Di dekat kota, air hitam Rio Negro dan air cokelat Rio Solimões mengalir berdampingan beberapa kilometer tanpa bercampur. Dari sini perahu membawa pengunjung ke pondok di tengah hutan untuk melihat lumba-lumba merah muda, monyet, dan hutan yang tergenang.',
      bestTime: 'Juni–November',
      bestTimeNote: 'Musim lebih kering. Juni–Juli air masih tinggi sehingga kano bisa masuk ke hutan tergenang; September–November air surut dan pantai sungai muncul. Desember–Mei paling sering hujan.',
      days: [4, 5],
      gateway: 'Bandara Internasional Eduardo Gomes, Manaus (MAO)',
      access: 'Biasanya lewat São Paulo atau Panama, lalu penerbangan lanjutan ke Manaus. Bandara sekitar 30 menit dari pusat kota. Pondok hutan biasanya menjemput dari hotel dengan mobil dan perahu, sekitar 2–4 jam perjalanan.',
      visa: ask('Brasil'),
      currency: 'Real Brasil (BRL)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 1100000, sedang: 2400000, nyaman: 6000000 },
      highlights: [
        { title: 'Teatro Amazonas', text: 'Gedung opera tahun 1896 berkubah ubin hijau-kuning; ada tur ke dalamnya.' },
        { title: 'Pertemuan Dua Sungai', text: 'Encontro das Águas, garis tegas antara air hitam Rio Negro dan air cokelat Solimões.' },
        { title: 'Pondok di hutan', text: 'Kano saat fajar, jalan di hutan, memancing piranha, dan mencari kaiman di malam hari.' },
        { title: 'Anavilhanas', text: 'Kepulauan sungai dengan ratusan pulau di Rio Negro, tempat lumba-lumba merah muda.' }
      ],
      itinerary: [
        'Tiba di Manaus, Teatro Amazonas dan Largo de São Sebastião.',
        'Perahu ke Pertemuan Dua Sungai, lalu ke pondok hutan.',
        'Kano pagi, jalan di hutan, dan mencari kaiman malam hari.',
        'Anavilhanas atau desa tepi sungai, melihat lumba-lumba merah muda.',
        'Kembali ke Manaus, pasar Mercado Adolpho Lisboa, lalu pulang.'
      ],
      tips: [
        'Vaksin demam kuning dianjurkan untuk kawasan Amazon; suntik minimal 10 hari sebelum berangkat.',
        'Bawa baju lengan panjang berwarna terang dan losion antinyamuk.',
        'Pondok di tepi Rio Negro umumnya lebih sedikit nyamuk karena airnya asam; pondok yang lebih jauh dari kota memberi peluang melihat lebih banyak satwa.'
      ],
      photo: { path: 'c/cc/Anavilhanas2.jpg', w: 3674, by: 'Jason Auch', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'hutan', palette: ['#a9c3c6', '#e2ece8', '#f4f2e4', '#5f7a52', '#3f5a36', '#26402a', '#7f9a6a'], sun: [300, 56] }
    },
    {
      id: 'lencois-maranhenses',
      name: 'Lençóis Maranhenses',
      place: 'Maranhão, Brasil',
      country: 'Brasil',
      region: 'amerika-selatan',
      coords: [-2.4859, -43.1287],
      categories: ['gurun', 'danau', 'pantai'],
      tagline: 'Bukit pasir putih dengan laguna air hujan di antaranya.',
      summary: 'Taman Nasional Lençóis Maranhenses di pesisir utara Brasil berisi hamparan bukit pasir putih seluas sekitar 1.500 km². Hujan di awal tahun mengisi cekungan di antara bukit pasir sehingga terbentuk ribuan laguna biru dan hijau yang jernih. Sejak 2024 taman ini terdaftar sebagai situs warisan dunia UNESCO.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Laguna paling penuh sekitar Juni–Agustus, setelah musim hujan Januari–Mei. Oktober–Desember banyak laguna mengering.',
      days: [3, 4],
      gateway: 'Bandara Internasional Marechal Cunha Machado, São Luís (SLZ)',
      access: 'Terbang ke São Luís lewat São Paulo atau Brasília. Dari São Luís ke Barreirinhas sekitar 4 jam dengan van atau bus. Dari Barreirinhas, jip 4x4 menyeberangi sungai dan jalan berpasir ke tepi bukit pasir, lalu dilanjutkan berjalan kaki.',
      visa: ask('Brasil'),
      currency: 'Real Brasil (BRL)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3800000 },
      highlights: [
        { title: 'Lagoa Azul', text: 'Kumpulan laguna biru yang paling mudah dicapai dari Barreirinhas dengan tur jip setengah hari.' },
        { title: 'Lagoa Bonita', text: 'Laguna di balik bukit pasir tinggi, dengan pemandangan luas ke hamparan pasir.' },
        { title: 'Sungai Preguiças', text: 'Perahu ke Vassouras, mercusuar Mandacaru, dan desa Caburé di antara sungai dan laut.' },
        { title: 'Atins', text: 'Desa pantai yang tenang di muara sungai, pangkalan kitesurfing dan laguna yang lebih sepi.' }
      ],
      itinerary: [
        'Terbang ke São Luís, keliling kota tua berubin azulejo.',
        'Van ke Barreirinhas, sore tur jip ke Lagoa Bonita.',
        'Perahu di Sungai Preguiças: Vassouras, Mandacaru, dan Caburé.',
        'Lagoa Azul pagi, kembali ke São Luís, lalu pulang.'
      ],
      tips: [
        'Kendaraan tidak boleh masuk ke bukit pasir; dari tepi taman perjalanan dilanjutkan berjalan tanpa alas kaki.',
        'Bawa topi, kacamata hitam, dan tabir surya; sama sekali tidak ada naungan.',
        'Pilih tur sore; pasir terlalu panas di tengah hari dan matahari terbenamnya indah.'
      ],
      photo: { path: '6/61/A_lagoa_e_as_dunas_do_Parque.jpg', w: 5456, by: 'Susi Becker', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gurun', palette: ['#8fc8ea', '#e4f2f6', '#fff6e0', '#f6f2e8', '#ebe4d4', '#d9cfb8', '#3fb7c4'], sun: [300, 56] }
    },
    {
      id: 'lima',
      name: 'Lima',
      place: 'Lima, Peru',
      country: 'Peru',
      region: 'amerika-selatan',
      coords: [-12.0464, -77.0428],
      categories: ['kota', 'budaya', 'pantai'],
      tagline: 'Ibu kota kuliner di atas tebing Samudra Pasifik.',
      summary: 'Lima, ibu kota Peru, berdiri di atas tebing di tepi Samudra Pasifik. Pusat sejarahnya, dengan Plaza Mayor, katedral, dan balkon kayu kolonial, terdaftar sebagai situs warisan dunia UNESCO. Kota ini juga dikenal sebagai pusat kuliner Amerika Selatan, dari ceviche di kedai sederhana sampai restoran yang masuk daftar terbaik dunia.',
      bestTime: 'Desember–April',
      bestTimeNote: 'Musim panas yang cerah. Juni–Oktober langit hampir selalu kelabu tertutup kabut garúa, meski jarang hujan.',
      days: [2, 3],
      gateway: 'Bandara Internasional Jorge Chávez, Lima (LIM)',
      access: 'Dari bandara di Callao ke Miraflores sekitar 45–90 menit, tergantung macet; pakai taksi resmi atau bus bandara. Di kota, bus Metropolitano dan taksi aplikasi menghubungkan pusat sejarah, Miraflores, dan Barranco.',
      visa: ask('Peru'),
      currency: 'Sol Peru (PEN)',
      flight: 'Transit, total sekitar 28–34 jam',
      cost: { hemat: 800000, sedang: 1700000, nyaman: 4200000 },
      highlights: [
        { title: 'Pusat sejarah', text: 'Plaza Mayor, katedral, dan Biara San Francisco dengan katakombe di bawahnya.' },
        { title: 'Malecón Miraflores', text: 'Jalan dan taman di tepi tebing, dengan paralayang dan pemandangan laut.' },
        { title: 'Barranco', text: 'Kawasan bohemian dengan mural, galeri, dan jembatan Puente de los Suspiros.' },
        { title: 'Huaca Pucllana', text: 'Piramida bata lumpur pra-Inka di tengah permukiman Miraflores.' }
      ],
      itinerary: [
        'Tiba, sore di Malecón Miraflores dan Parque del Amor.',
        'Pusat sejarah: Plaza Mayor dan Biara San Francisco, lalu Museo Larco.',
        'Huaca Pucllana dan Barranco, ceviche untuk makan siang, lalu pulang atau lanjut ke Cusco.'
      ],
      tips: [
        'Ceviche biasanya dimakan siang hari; banyak cevichería tutup sore.',
        'Pesan restoran ternama seperti Central atau Maido berminggu-minggu sebelumnya.',
        'Lalu lintas Lima sangat macet; sisakan waktu lebih untuk ke bandara.'
      ],
      photo: { path: 'a/a8/Plaza_de_Armas%2C_Lima.jpg', w: 3072, by: 'Art DiNo', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'skyline', palette: ['#b9c8d6', '#e6ecf0', '#fff4e2', '#c9b8a8', '#8a7a6a', '#5a4c42', '#6f9ab0'], sun: [300, 64], water: true }
    },
    {
      id: 'arequipa-colca',
      name: 'Arequipa & Ngarai Colca',
      place: 'Arequipa, Peru',
      country: 'Peru',
      region: 'amerika-selatan',
      coords: [-16.3989, -71.5350],
      categories: ['gunung', 'budaya', 'kota'],
      tagline: 'Kota putih di bawah gunung api dan ngarai tempat kondor terbang.',
      summary: 'Arequipa dibangun dari sillar, batu vulkanik putih, dengan gunung api El Misti (5.822 m) sebagai latarnya. Pusat sejarahnya, termasuk Biara Santa Catalina yang seperti kota kecil berwarna, terdaftar di UNESCO. Sekitar 3–4 jam ke utara, Ngarai Colca menurun lebih dari 3.000 m dan kondor Andes melayang di atasnya pada pagi hari.',
      bestTime: 'Mei–November',
      bestTimeNote: 'Musim kemarau dengan langit biru; malam di Colca sangat dingin. Desember–Maret musim hujan, kadang mengganggu jalan ke Colca.',
      days: [4, 5],
      gateway: 'Bandara Internasional Rodríguez Ballón, Arequipa (AQP)',
      access: 'Terbang dari Lima sekitar 1,5 jam. Bandara sekitar 25 menit dari pusat kota dengan taksi. Ke Ngarai Colca, ikut tur 2 hari atau bus ke Chivay sekitar 3–4 jam, melewati titik pandang Patapampa di ketinggian sekitar 4.900 m.',
      visa: ask('Peru'),
      currency: 'Sol Peru (PEN)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3800000 },
      highlights: [
        { title: 'Biara Santa Catalina', text: 'Biara abad ke-16 seluas satu blok kota, dengan lorong berdinding merah dan biru.' },
        { title: 'Plaza de Armas', text: 'Alun-alun dengan katedral sillar putih dan arkade, berlatar El Misti.' },
        { title: 'Cruz del Cóndor', text: 'Titik pandang di tepi ngarai; kondor naik bersama udara hangat sekitar pukul 8–10 pagi.' },
        { title: 'Lembah Colca', text: 'Teras pertanian pra-Inka, desa Yanque dan Chivay, dan kolam air panas La Calera.' }
      ],
      itinerary: [
        'Tiba di Arequipa, Plaza de Armas dan katedral.',
        'Biara Santa Catalina, Museo Santuarios Andinos, dan pasar San Camilo.',
        'Jalan ke Colca lewat Patapampa, sore berendam di air panas dekat Chivay.',
        'Cruz del Cóndor pagi, desa-desa di lembah, kembali ke Arequipa.',
        'Distrik Yanahuara dengan pemandangan El Misti, lalu pulang.'
      ],
      tips: [
        'Arequipa berada di sekitar 2.300 m dan Chivay di atas 3.600 m; tempat yang baik untuk menyesuaikan diri sebelum Cusco atau Puno.',
        'Bawa jaket tebal untuk Colca; suhu malam bisa di bawah nol.',
        'Tiket wisata Colca (boleto turístico) dibayar terpisah di pos masuk; siapkan uang tunai sol.'
      ],
      photo: { path: '1/13/Colca_Canyon_Puno.jpg', w: 2200, by: 'world-wide-gifts.com', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'canyon', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#a88a6a', '#8a6a4a', '#5a4a32', '#6f8a4a'], sun: [80, 55] }
    },
    {
      id: 'titicaca-puno',
      name: 'Danau Titicaca & Puno',
      place: 'Puno, Peru',
      country: 'Peru',
      region: 'amerika-selatan',
      coords: [-15.8402, -70.0219],
      categories: ['danau', 'budaya'],
      tagline: 'Pulau alang-alang terapung di danau setinggi 3.800 m.',
      summary: 'Danau Titicaca di perbatasan Peru dan Bolivia terletak di ketinggian sekitar 3.810 m dan sering disebut danau yang bisa dilayari tertinggi di dunia. Dari kota Puno, perahu menuju pulau terapung Uros yang dibuat dari alang-alang totora, serta Pulau Taquile dan Amantaní yang penduduknya masih menenun dan bertani secara tradisional.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau, langit cerah tapi malam di bawah nol. Awal Februari ramai karena festival Virgen de la Candelaria; Desember–Maret sering hujan.',
      days: [2, 3],
      gateway: 'Bandara Inca Manco Cápac, Juliaca (JUL)',
      access: 'Terbang dari Lima sekitar 1,5 jam ke Juliaca, lalu shuttle atau taksi sekitar 1 jam ke Puno. Dari Cusco, bus biasa sekitar 7 jam atau bus wisata sekitar 10 jam yang singgah di situs-situs di jalan. Perahu ke pulau-pulau berangkat dari pelabuhan Puno.',
      visa: ask('Peru'),
      currency: 'Sol Peru (PEN)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3200000 },
      highlights: [
        { title: 'Pulau Uros', text: 'Pulau buatan dari alang-alang totora yang terus ditambah lapisan baru oleh penghuninya.' },
        { title: 'Pulau Taquile', text: 'Desa di bukit dengan tenun yang diakui UNESCO, tempat para lelaki merajut.' },
        { title: 'Amantaní', text: 'Menginap di rumah keluarga setempat dan naik ke bukit Pachatata saat senja.' },
        { title: 'Sillustani', text: 'Menara makam chullpa pra-Inka di semenanjung Danau Umayo.' }
      ],
      itinerary: [
        'Tiba di Puno, istirahat, sore ke Sillustani.',
        'Perahu ke Uros, lalu Amantaní dan menginap di rumah warga.',
        'Pulau Taquile, kembali ke Puno, lalu pulang atau lanjut ke Bolivia.'
      ],
      tips: [
        'Puno lebih tinggi dari Cusco; jika datang langsung dari Lima, istirahatlah di hari pertama.',
        'Bawa oleh-oleh yang berguna seperti buah atau alat tulis untuk keluarga tempat menginap, bukan permen.',
        'Sinar matahari di ketinggian ini sangat terik; pakai tabir surya meski udaranya dingin.'
      ],
      photo: { path: '2/2f/Iles_Flottantes_Titicaca_%28pixinn.net%29.jpg', w: 2560, by: 'Christophe Meneboeuf', license: 'CC BY-SA 2.5', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/' },
      scene: { type: 'danau', palette: ['#8fbde6', '#e2eef6', '#fff4de', '#c9b88a', '#8a7f5a', '#5a5236', '#2f7fc0'], sun: [300, 60] }
    },
    {
      id: 'atacama',
      name: 'Gurun Atacama',
      place: 'Antofagasta, Chile',
      country: 'Chile',
      region: 'amerika-selatan',
      coords: [-22.9087, -68.1997],
      categories: ['gurun', 'gunung', 'danau'],
      tagline: 'Gurun terkering di dunia, dengan laguna asin dan langit penuh bintang.',
      summary: 'Gurun Atacama di utara Chile adalah gurun nonkutub paling kering di dunia. Desa San Pedro de Atacama, di ketinggian sekitar 2.400 m, menjadi pangkalan ke Valle de la Luna, laguna dataran tinggi berflamingo, dan geyser El Tatio. Langitnya yang jernih membuat kawasan ini dipilih untuk observatorium besar dan menjadi salah satu tempat terbaik melihat bintang.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Suhu siang nyaman. Januari–Februari kadang turun hujan musim panas dataran tinggi yang menutup jalan ke laguna; Juni–Agustus malam sangat dingin.',
      days: [4, 5],
      gateway: 'Bandara El Loa, Calama (CJC)',
      access: 'Terbang dari Santiago sekitar 2 jam ke Calama, lalu shuttle sekitar 1,5 jam (100 km) ke San Pedro de Atacama. Desanya kecil dan bisa dijelajahi berjalan kaki; tempat wisata dicapai dengan tur, sepeda, atau mobil sewaan.',
      visa: ask('Chile'),
      currency: 'Peso Chile (CLP)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 6000000 },
      highlights: [
        { title: 'Valle de la Luna', text: 'Lembah batu garam dan bukit pasir yang berubah warna saat matahari terbenam.' },
        { title: 'Geyser El Tatio', text: 'Medan geyser di ketinggian sekitar 4.300 m, paling aktif saat fajar yang membeku.' },
        { title: 'Laguna Miscanti dan Miñiques', text: 'Laguna biru tua di dataran tinggi, berlatar gunung api.' },
        { title: 'Tur astronomi', text: 'Melihat Bima Sakti dan planet lewat teleskop di malam tanpa bulan.' }
      ],
      itinerary: [
        'Tiba di Calama, shuttle ke San Pedro, jalan kaki di desa.',
        'Bersepeda ke Valle de la Luna pada sore hari, malam tur astronomi.',
        'Geyser El Tatio saat fajar, singgah di desa Machuca.',
        'Laguna Miscanti dan Miñiques, lalu flamingo di Laguna Chaxa.',
        'Mengapung di Laguna Cejar pagi, lalu pulang.'
      ],
      tips: [
        'Mulai dengan tur di ketinggian rendah sebelum ke El Tatio atau laguna di atas 4.000 m.',
        'Pilih tur astronomi pada malam tanpa bulan; cek fase bulan sebelum memesan.',
        'Siang terik dan malam dingin; bawa jaket tebal, topi, dan tabir surya.'
      ],
      photo: { path: '7/7d/Laguna_Miscanti_%28Antofagasta%2C_Chile%29_03.jpg', w: 4500, by: 'Godot13', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gurun', palette: ['#5f9fd6', '#d8e8f2', '#fff2d8', '#d9a47a', '#b8805a', '#8a5a3a', '#efe6d6'], sun: [300, 56] }
    },
    {
      id: 'santiago-valparaiso',
      name: 'Santiago & Valparaíso',
      place: 'Chile tengah, Chile',
      country: 'Chile',
      region: 'amerika-selatan',
      coords: [-33.4489, -70.6693],
      categories: ['kota', 'budaya', 'gunung'],
      tagline: 'Ibu kota di kaki Andes dan kota pelabuhan berbukit penuh mural.',
      summary: 'Santiago, ibu kota Chile, terhampar di lembah dengan dinding Andes bersalju di sisi timurnya. Sekitar 1,5–2 jam ke barat, kota pelabuhan Valparaíso berdiri di puluhan bukit yang dihubungkan funikular tua, dengan rumah warna-warni dan mural di setiap gang. Kawasan bersejarah Valparaíso terdaftar sebagai situs warisan dunia UNESCO.',
      bestTime: 'September–November, Maret–Mei',
      bestTimeNote: 'Musim semi dan gugur yang sejuk; Maret juga musim panen anggur di lembah sekitar Santiago. Desember–Februari panas dan kering; Juni–Agustus dingin dan Santiago sering berkabut asap.',
      days: [4, 5],
      gateway: 'Bandara Internasional Arturo Merino Benítez, Santiago (SCL)',
      access: 'Dari bandara ke pusat Santiago sekitar 30–45 menit dengan bus bandara atau taksi resmi. Metro Santiago menjangkau sebagian besar tempat wisata. Ke Valparaíso, bus dari terminal di Santiago berangkat sering, sekitar 1,5–2 jam.',
      visa: ask('Chile'),
      currency: 'Peso Chile (CLP)',
      flight: 'Transit, total sekitar 26–32 jam',
      cost: { hemat: 900000, sedang: 1900000, nyaman: 4500000 },
      highlights: [
        { title: 'Cerro San Cristóbal', text: 'Funikular dan kereta gantung ke puncak bukit dengan patung Perawan Maria dan pemandangan Andes.' },
        { title: 'Pusat kota Santiago', text: 'Plaza de Armas, Museo Chileno de Arte Precolombino, dan kafe di Barrio Lastarria.' },
        { title: 'Cerro Alegre dan Concepción', text: 'Bukit-bukit Valparaíso dengan rumah berwarna, mural, dan ascensor (funikular) tua.' },
        { title: 'La Sebastiana', text: 'Rumah penyair Pablo Neruda yang menghadap teluk Valparaíso.' }
      ],
      itinerary: [
        'Tiba, Plaza de Armas dan Mercado Central.',
        'Museo Chileno de Arte Precolombino, Lastarria, sore ke Cerro San Cristóbal.',
        'Bus ke Valparaíso: Cerro Alegre, Concepción, dan ascensor.',
        'La Sebastiana dan Viña del Mar, kembali ke Santiago lewat kebun anggur Lembah Casablanca.',
        'Barrio Bellavista pagi, lalu pulang.'
      ],
      tips: [
        'Kartu transportasi Bip berlaku untuk metro dan bus Santiago; isi saldo di stasiun metro.',
        'Di Valparaíso, ikut tur jalan kaki untuk mengenal mural, dan jaga barang di kawasan pelabuhan.',
        'Andes paling jelas terlihat setelah hujan; di musim dingin asap kota sering menutupi pegunungan.'
      ],
      photo: { path: '7/7f/Colorful_Valparaiso_houses.jpg', w: 5184, by: 'Gabrielinfante92', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lisbon', palette: ['#9fd0ec', '#e6f4f8', '#fff4d8', '#d9b48a', '#e7b14a', '#a6473a', '#4f7fa0'], sun: [300, 60], bridge: false }
    },
    {
      id: 'rapa-nui',
      name: 'Rapa Nui (Pulau Paskah)',
      place: 'Samudra Pasifik, Chile',
      country: 'Chile',
      region: 'amerika-selatan',
      coords: [-27.1127, -109.3497],
      categories: ['budaya', 'pantai', 'laut'],
      tagline: 'Patung moai di pulau terpencil di tengah Pasifik.',
      summary: 'Rapa Nui adalah pulau vulkanik kecil sekitar 3.500 km di lepas pantai Chile, salah satu tempat berpenghuni paling terpencil di dunia. Leluhur Polinesia penduduknya memahat hampir seribu patung moai dari batu tuf di tambang Rano Raraku. Sebagian besar pulau termasuk Taman Nasional Rapa Nui, situs warisan dunia UNESCO.',
      bestTime: 'Desember–Maret',
      bestTimeNote: 'Musim panas yang hangat untuk berenang di Anakena. Festival Tapati Rapa Nui biasanya awal Februari dan penginapan cepat penuh. April–Agustus lebih sejuk dan lebih sering hujan.',
      days: [4, 5],
      gateway: 'Bandara Mataveri, Hanga Roa (IPC)',
      access: 'Penerbangan dari Santiago sekitar 5–5,5 jam. Bandara berada di tepi Hanga Roa, satu-satunya kota di pulau, dan penginapan biasanya menjemput. Keliling pulau dengan mobil sewaan, sepeda, atau tur berpemandu.',
      visa: ask('Chile') + ' Ke Rapa Nui juga wajib mengisi formulir masuk FUI secara daring dan membeli tiket taman nasional.',
      currency: 'Peso Chile (CLP)',
      flight: 'Transit dua kali atau lebih, total sekitar 34–40 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 8000000 },
      highlights: [
        { title: 'Ahu Tongariki', text: 'Lima belas moai berdiri di satu panggung batu, tempat favorit menonton matahari terbit.' },
        { title: 'Rano Raraku', text: 'Tambang moai di lereng kawah, dengan ratusan patung setengah jadi yang terkubur sampai leher.' },
        { title: 'Orongo dan Rano Kau', text: 'Desa upacara manusia-burung di bibir kawah besar berisi danau alang-alang.' },
        { title: 'Pantai Anakena', text: 'Pantai pasir putih berpohon kelapa dengan moai Ahu Nau Nau di belakangnya.' }
      ],
      itinerary: [
        'Tiba, Hanga Roa dan matahari terbenam di Ahu Tahai.',
        'Kawah Rano Kau, desa upacara Orongo, dan museum antropologi.',
        'Matahari terbit di Ahu Tongariki, lalu Rano Raraku dan Pantai Anakena.',
        'Ahu Akivi, gua Ana Te Pahu, sore snorkeling atau menyelam di Hanga Roa.',
        'Pagi santai di Hanga Roa, lalu pulang.'
      ],
      tips: [
        'Beli tiket taman nasional sebelum datang; Rano Raraku dan Orongo hanya bisa dimasuki sekali per tiket.',
        'Sebagian besar situs arkeologi wajib dikunjungi bersama pemandu setempat berlisensi.',
        'Jangan menyentuh moai atau menginjak ahu (panggung batunya); dendanya besar.'
      ],
      photo: { path: '4/41/Ahu-Tongariki-from-south-west-2013.jpg', w: 4608, by: 'Bjørn Christian Tørrissen', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#e9dcb8', '#5f9a5a', '#2f6a3e', '#1f9fc0'], sun: [80, 56] }
    },
    {
      id: 'la-paz',
      name: 'La Paz',
      place: 'La Paz, Bolivia',
      country: 'Bolivia',
      region: 'amerika-selatan',
      coords: [-16.4897, -68.1193],
      categories: ['kota', 'budaya', 'gunung'],
      tagline: 'Kota di cekungan Andes yang dijelajahi dengan kereta gantung.',
      summary: 'La Paz, pusat pemerintahan Bolivia, memenuhi sebuah cekungan di ketinggian sekitar 3.600 m dengan puncak bersalju Illimani di latar belakangnya. Jaringan kereta gantung Mi Teleférico menghubungkannya dengan El Alto di dataran tinggi di atasnya. Pasar penyihir, perempuan cholita bertopi bowler, dan Valle de la Luna yang berbatu membuat kota ini berbeda dari ibu kota lain.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau dengan langit biru dan malam yang dingin. Desember–Maret musim hujan; jalan ke luar kota bisa terganggu.',
      days: [3, 4],
      gateway: 'Bandara Internasional El Alto, La Paz (LPB)',
      access: 'Bandara berada di El Alto, sekitar 4.060 m, 30–45 menit dari pusat kota dengan taksi. Mi Teleférico menjadi cara paling mudah dan murah untuk berpindah antara pusat kota, Zona Sur, dan El Alto.',
      visa: ask('Bolivia'),
      currency: 'Boliviano (BOB)',
      flight: 'Transit dua kali atau lebih, total sekitar 32–38 jam',
      cost: { hemat: 600000, sedang: 1200000, nyaman: 3000000 },
      highlights: [
        { title: 'Mi Teleférico', text: 'Jaringan kereta gantung kota terbesar di dunia, dengan pemandangan cekungan dan Illimani.' },
        { title: 'Calle Jaén dan Mercado de las Brujas', text: 'Jalan kolonial yang terawat dan pasar penyihir berisi ramuan dan jimat Aymara.' },
        { title: 'Valle de la Luna', text: 'Lembah batu lempung yang terkikis menjadi menara-menara runcing, sekitar 30 menit dari pusat.' },
        { title: 'El Alto', text: 'Pasar raksasa Feria 16 de Julio pada Kamis dan Minggu, dan pertunjukan gulat cholita.' }
      ],
      itinerary: [
        'Tiba, istirahat untuk menyesuaikan diri dengan ketinggian.',
        'Plaza Murillo, Calle Jaén, Mercado de las Brujas, dan Basilika San Francisco.',
        'Naik Mi Teleférico ke El Alto, sore ke Valle de la Luna.',
        'Reruntuhan Tiwanaku sekitar 1,5 jam dari kota, lalu pulang.'
      ],
      tips: [
        'Hari pertama jangan banyak bergerak; teh daun koka (mate de coca) mudah ditemukan.',
        'Bawa uang tunai boliviano; banyak tempat tidak menerima kartu.',
        'Bersepeda di Jalan Yungas (Jalan Kematian) hanya dengan operator yang memakai sepeda dan helm berkualitas.'
      ],
      photo: { path: '3/3f/Vista_del_centro_de_La_Paz.jpg', w: 4096, by: 'Parallelepiped09', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#e8eef2', '#a88a6a', '#6f5a40', '#c8a87a'], sun: [80, 56] }
    },
    {
      id: 'guanajuato-san-miguel',
      name: 'Guanajuato & San Miguel de Allende',
      place: 'Guanajuato, Meksiko',
      country: 'Meksiko',
      region: 'amerika-tengah',
      coords: [21.0190, -101.2574],
      categories: ['budaya', 'kota'],
      tagline: 'Dua kota kolonial berwarna di dataran tinggi tengah Meksiko.',
      summary: 'Guanajuato adalah bekas kota tambang perak di lembah sempit, dengan rumah warna-warni yang bertumpuk di lereng dan jalan bawah tanah yang dulunya aliran sungai. Sekitar 1,5 jam ke timur, San Miguel de Allende dikenal dengan gereja Parroquia bermenara neo-Gotik merah muda dan jalan berbatu yang dipenuhi galeri. Keduanya masuk daftar Warisan Dunia UNESCO.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Musim kemarau dengan hari cerah dan malam sejuk. Oktober ada Festival Internacional Cervantino di Guanajuato, jadi pesan penginapan jauh hari. Juni–September sering hujan sore.',
      days: [3, 4],
      gateway: 'Bandara Internasional Bajío, León (BJX) atau Bandara Internasional Querétaro, Querétaro (QRO)',
      access: 'Biasanya lewat Mexico City, lalu penerbangan sekitar 1 jam ke León (Bajío). Dari bandara ke Guanajuato sekitar 30–40 menit dengan taksi. Guanajuato–San Miguel de Allende sekitar 1,5 jam dengan bus antarkota seperti Primera Plus atau ETN. Di dalam kedua kota, cukup berjalan kaki; jalannya menanjak dan berbatu.',
      visa: MEXICO,
      currency: 'Peso Meksiko (MXN)',
      flight: 'Transit dua kali, total sekitar 30–34 jam',
      cost: { hemat: 750000, sedang: 1500000, nyaman: 3800000 },
      highlights: [
        { title: 'Pusat kota Guanajuato', text: 'Teatro Juárez, Basílica Colegiata, dan gang sempit Callejón del Beso, dijelajahi dengan berjalan kaki.' },
        { title: 'Funicular dan El Pípila', text: 'Kereta kabel kecil naik ke bukit dengan pemandangan rumah warna-warni yang memenuhi lembah.' },
        { title: 'Parroquia de San Miguel Arcángel', text: 'Gereja bermenara neo-Gotik merah muda yang menjadi ikon San Miguel de Allende.' },
        { title: 'Santuario de Atotonilco', text: 'Gereja abad ke-18 dengan lukisan dinding yang memenuhi langit-langit, sekitar 20 menit dari San Miguel.' }
      ],
      itinerary: [
        'Tiba di León, ke Guanajuato, sore di pusat kota dan malam ikut callejoneada, rombongan musisi yang bernyanyi sambil berjalan di gang.',
        'Funicular ke El Pípila, Museo Casa Diego Rivera, Mercado Hidalgo, dan terowongan bawah tanah.',
        'Bus ke San Miguel de Allende: Parroquia, Jardín Principal, dan galeri di Fábrica La Aurora.',
        'Santuario de Atotonilco pagi, lalu ke bandara Querétaro atau León untuk pulang.'
      ],
      tips: [
        'Guanajuato berada di ketinggian sekitar 2.000 m dan jalannya curam; pakai sepatu nyaman dan santai di hari pertama.',
        'Tiket callejoneada dibeli langsung dari anggota rombongan berkostum di sekitar Teatro Juárez menjelang malam.',
        'Desember–Februari malamnya bisa mendekati 5°C; bawa jaket meski siang terasa hangat.'
      ],
      photo: { path: 'e/ed/Panorama_Guanajuatoa.jpg', w: 5152, by: 'August Dominus', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'havana', palette: ['#8fcde8', '#e4f4f6', '#fff4d8', '#f2c46a', '#e8806a', '#7fb0d8', '#c9604a'], sun: [80, 58], car: false }
    },
    {
      id: 'los-cabos',
      name: 'Los Cabos',
      place: 'Baja California Sur, Meksiko',
      country: 'Meksiko',
      region: 'amerika-tengah',
      coords: [22.8905, -109.9167],
      categories: ['pantai', 'laut'],
      tagline: 'Gerbang batu di ujung Baja California, tempat gurun bertemu laut.',
      summary: 'Los Cabos adalah kawasan di ujung selatan Semenanjung Baja California, mencakup kota Cabo San Lucas dan San José del Cabo yang dihubungkan koridor pantai sekitar 30 km. Ikonnya adalah El Arco, gerbang batu granit di Land’s End, tempat Laut Cortez bertemu Samudra Pasifik. Desember–April, paus bungkuk datang ke perairannya untuk berkembang biak.',
      bestTime: 'November–April',
      bestTimeNote: 'Kering dan hangat, sekaligus musim paus bungkuk (Desember–April). Juli–Oktober sangat panas dan rawan badai, dengan puncak Agustus–September.',
      days: [3, 5],
      gateway: 'Bandara Internasional Los Cabos, San José del Cabo (SJD)',
      access: 'Bandara berada dekat San José del Cabo; ke Cabo San Lucas sekitar 45 menit dengan shuttle atau taksi bandara bertarif tetap. Bus umum melayani koridor antara kedua kota. Ke El Arco dan Playa del Amor, naik perahu taksi dari marina Cabo San Lucas.',
      visa: MEXICO,
      currency: 'Peso Meksiko (MXN)',
      flight: 'Transit dua kali, total sekitar 28–34 jam',
      cost: { hemat: 1300000, sedang: 2800000, nyaman: 7000000 },
      highlights: [
        { title: 'El Arco dan Land’s End', text: 'Gerbang batu di ujung semenanjung, dilihat dari perahu berlantai kaca atau kayak.' },
        { title: 'Playa del Amor', text: 'Pantai kecil di balik bebatuan yang menghadap dua laut sekaligus, hanya bisa dicapai dengan perahu.' },
        { title: 'Pengamatan paus', text: 'Perahu dari marina untuk melihat paus bungkuk melompat, Desember–April.' },
        { title: 'San José del Cabo', text: 'Kota tua dengan gereja misi, distrik galeri, dan Art Walk setiap Kamis malam pada musim ramai.' }
      ],
      itinerary: [
        'Tiba, menginap di Cabo San Lucas, senja di marina.',
        'Perahu ke El Arco dan Playa del Amor, sore snorkeling di Pantai Chileno atau Santa María.',
        'Perjalanan sehari ke Taman Nasional Cabo Pulmo untuk snorkeling di terumbu karang.',
        'Tur pengamatan paus pagi (pada musimnya), sore ke San José del Cabo dan distrik galeri.',
        'Pagi di Pantai Médano, lalu ke bandara dan pulang.'
      ],
      tips: [
        'Banyak pantai di sisi Pasifik berarus kuat dan tidak aman untuk berenang; perhatikan bendera dan papan peringatan.',
        'Abaikan penawaran tur gratis di bandara dan marina; biasanya itu promosi timeshare yang menyita setengah hari.',
        'Rute transit lewat Amerika Serikat memerlukan visa AS, meski hanya transit.'
      ],
      photo: { path: '0/0f/TheArchCaboSanLucas07.JPG', w: 6016, by: 'Thelmadatter', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'granit', palette: ['#86cbe6', '#e0f3f6', '#fff7db', '#d9b48a', '#a8805a', '#6f5a42', '#2f9fc4'], sun: [300, 56] }
    },
    {
      id: 'chiapas',
      name: 'Chiapas: San Cristóbal & Palenque',
      place: 'Chiapas, Meksiko',
      country: 'Meksiko',
      region: 'amerika-tengah',
      coords: [16.7370, -92.6376],
      categories: ['budaya', 'gunung'],
      tagline: 'Kota pegunungan berbudaya Maya dan kuil di tengah hutan hujan.',
      summary: 'San Cristóbal de las Casas adalah kota kolonial di dataran tinggi Chiapas pada ketinggian sekitar 2.200 m, dikelilingi desa-desa Maya Tzotzil seperti San Juan Chamula. Dari sana jalan turun ke dataran rendah berhutan menuju Palenque, kota Maya klasik yang kuil-kuilnya muncul dari balik hutan hujan. Di antara keduanya ada Ngarai Sumidero serta air terjun Agua Azul dan Misol-Ha.',
      bestTime: 'November–April',
      bestTimeNote: 'Musim kemarau; air terjun Agua Azul berwarna biru dan jalan lebih lancar. Mei–Oktober sering hujan dan air sungai keruh. Malam di San Cristóbal dingin sepanjang tahun.',
      days: [4, 6],
      gateway: 'Bandara Ángel Albino Corzo, Tuxtla Gutiérrez (TGZ) atau Bandara Internasional Villahermosa, Villahermosa (VSA)',
      access: 'Terbang dari Mexico City ke Tuxtla Gutiérrez sekitar 1,5 jam, lalu sekitar 1 jam dengan taksi atau van ke San Cristóbal. San Cristóbal–Palenque sekitar 5–6 jam lewat jalan berkelok; paling mudah ikut tur yang singgah di Agua Azul dan Misol-Ha. Dari Palenque, bus ADO ke Villahermosa sekitar 2,5 jam.',
      visa: MEXICO,
      currency: 'Peso Meksiko (MXN)',
      flight: 'Transit dua kali, total sekitar 30–34 jam',
      cost: { hemat: 600000, sedang: 1200000, nyaman: 3000000 },
      highlights: [
        { title: 'San Cristóbal de las Casas', text: 'Jalan berbatu, Gereja Santo Domingo, dan pasar kerajinan tenun Maya.' },
        { title: 'San Juan Chamula', text: 'Desa Tzotzil dengan gereja berlantai daun pinus, penuh lilin dan ritual penyembuhan tradisional.' },
        { title: 'Ngarai Sumidero', text: 'Tebing setinggi hingga sekitar 1.000 m dilihat dari perahu di Sungai Grijalva.' },
        { title: 'Palenque', text: 'Kuil Prasasti dan istana bermenara di kota Maya yang dikelilingi hutan hujan.' }
      ],
      itinerary: [
        'Tiba di Tuxtla Gutiérrez, ke San Cristóbal, sore di jalan pedestrian Real de Guadalupe dan alun-alun.',
        'Perahu di Ngarai Sumidero, lalu mampir ke kota kolonial Chiapa de Corzo.',
        'Desa San Juan Chamula dan Zinacantán, sore di pasar dan Gereja Santo Domingo.',
        'Perjalanan ke Palenque, singgah di Agua Azul dan Misol-Ha.',
        'Reruntuhan Palenque pagi saat buka, sore bersantai di kawasan hutan El Panchán.',
        'Ke Villahermosa untuk terbang pulang lewat Mexico City.'
      ],
      tips: [
        'Memotret di dalam gereja San Juan Chamula dilarang keras; minta izin juga sebelum memotret warga desa.',
        'Rute San Cristóbal–Palenque kadang ditutup blokade jalan; tanyakan kabar terbaru di penginapan dan pilih perjalanan siang hari.',
        'Bawa jaket untuk malam di San Cristóbal, serta pakaian ringan dan losion antinyamuk untuk Palenque.'
      ],
      photo: { path: 'f/f5/Palenque_temple_1.jpg', w: 2000, by: 'Jan Harenburg', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'piramida', palette: ['#a9d0e2', '#e6f2ee', '#fff4da', '#8fae7a', '#a49a86', '#6e6656', '#2f6a3e'], sun: [80, 58], temple: true }
    },
    {
      id: 'medellin',
      name: 'Medellín',
      place: 'Antioquia, Kolombia',
      country: 'Kolombia',
      region: 'amerika-selatan',
      coords: [6.2442, -75.5812],
      categories: ['kota', 'budaya'],
      tagline: 'Kota lembah bersuhu sejuk dengan kereta gantung di lereng bukit.',
      summary: 'Medellín terletak di Lembah Aburrá pada ketinggian sekitar 1.500 m, dengan suhu sejuk sepanjang tahun yang membuatnya dijuluki kota musim semi abadi. Kota ini dikenal dengan Metrocable yang menghubungkan permukiman di lereng, alun-alun berisi patung Fernando Botero, dan Comuna 13 yang kini penuh mural dan eskalator luar ruang. Sekitar 2 jam ke timur, batu raksasa El Peñol menjulang di atas waduk Guatapé.',
      bestTime: 'Desember–Februari, Juli–Agustus',
      bestTimeNote: 'Periode yang lebih kering. Awal Agustus ada Feria de las Flores dengan parade silleteros pembawa bunga. April–Mei dan Oktober–November paling sering hujan, meski suhu tetap sejuk.',
      days: [3, 4],
      gateway: 'Bandara José María Córdova, Medellín (MDE)',
      access: 'Bandara berada di Rionegro, sekitar 45–60 menit dari kota dengan taksi atau bus bandara ke pusat. Di dalam kota, Metro dan Metrocable murah dan mudah dipakai. Ke Guatapé, bus dari Terminal del Norte sekitar 2 jam.',
      visa: ask('Kolombia'),
      currency: 'Peso Kolombia (COP)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 750000, sedang: 1500000, nyaman: 3500000 },
      highlights: [
        { title: 'Comuna 13', text: 'Bekas kawasan rawan yang kini penuh mural dan eskalator luar ruang, paling baik dikunjungi bersama pemandu warga setempat.' },
        { title: 'Metrocable dan Parque Arví', text: 'Kereta gantung dari stasiun Metro naik ke lereng bukit, lalu ke hutan Parque Arví.' },
        { title: 'Plaza Botero', text: 'Alun-alun dengan 23 patung perunggu karya Fernando Botero di samping Museo de Antioquia.' },
        { title: 'Guatapé dan El Peñol', text: 'Naik sekitar 700 anak tangga batu raksasa untuk melihat waduk berpulau, lalu menjelajahi kota berhias relief warna-warni.' }
      ],
      itinerary: [
        'Tiba, sore di El Poblado dan Parque Lleras.',
        'Pusat kota: Plaza Botero dan Museo de Antioquia, lalu Metrocable ke Santo Domingo dan Parque Arví.',
        'Perjalanan sehari ke Guatapé dan El Peñol.',
        'Tur Comuna 13 pagi, Pueblito Paisa di Cerro Nutibara, lalu pulang.'
      ],
      tips: [
        'Jangan memamerkan ponsel dan barang berharga di jalan; warga menyebutnya "no dar papaya".',
        'Gunakan taksi resmi atau aplikasi transportasi, terutama pada malam hari.',
        'Tiket Metro sudah mencakup Metrocable jalur utama, tetapi jalur ke Parque Arví bertarif terpisah.'
      ],
      photo: { path: '7/79/Comuna_13%2C_Medell%C3%ADn_04.jpg', w: 5393, by: 'Bernard Gagnon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kota', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#a8c49a', '#6f8a6a', '#b8664a', '#4f8f7a'], sun: [80, 56], calm: true }
    },
    {
      id: 'bogota',
      name: 'Bogotá',
      place: 'Cundinamarca, Kolombia',
      country: 'Kolombia',
      region: 'amerika-selatan',
      coords: [4.5981, -74.0758],
      categories: ['kota', 'budaya'],
      tagline: 'Ibu kota di dataran tinggi Andes, dengan museum emas dan bukit Monserrate.',
      summary: 'Bogotá berada di dataran tinggi Andes pada ketinggian sekitar 2.640 m, sehingga udaranya sejuk dan sering berawan. Kawasan tua La Candelaria penuh rumah kolonial, mural, dan museum, termasuk Museo del Oro dengan puluhan ribu benda emas pra-Hispanik. Di atas kota, bukit Monserrate dicapai dengan kereta gantung, dan sekitar 1–1,5 jam ke utara terdapat Katedral Garam Zipaquirá di dalam bekas tambang.',
      bestTime: 'Desember–Februari, Juli–Agustus',
      bestTimeNote: 'Periode paling kering. Suhu siang sekitar 14–19°C sepanjang tahun; April–Mei dan Oktober–November paling sering hujan.',
      days: [3, 4],
      gateway: 'Bandara El Dorado, Bogotá (BOG)',
      access: 'Dari El Dorado ke La Candelaria sekitar 30–45 menit dengan taksi resmi atau aplikasi; bus TransMilenio lebih murah tetapi padat. Ke Monserrate, naik funicular atau kereta gantung dari kaki bukit. Ke Zipaquirá, bus dari Portal Norte sekitar 1 jam.',
      visa: ask('Kolombia'),
      currency: 'Peso Kolombia (COP)',
      flight: 'Transit sekali atau dua kali, total sekitar 28–34 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'La Candelaria', text: 'Kawasan kolonial dengan Plaza de Bolívar, rumah berbalkon, dan tur grafiti.' },
        { title: 'Museo del Oro', text: 'Koleksi emas pra-Hispanik dalam jumlah sangat besar, termasuk rakit Muisca dari kisah El Dorado.' },
        { title: 'Monserrate', text: 'Bukit setinggi lebih dari 3.100 m dengan gereja di puncak dan pemandangan seluruh kota.' },
        { title: 'Katedral Garam Zipaquirá', text: 'Gereja bawah tanah yang dipahat di bekas tambang garam, sekitar 180 m di bawah permukaan.' }
      ],
      itinerary: [
        'Tiba, sore santai di La Candelaria sambil menyesuaikan diri dengan ketinggian.',
        'Museo del Oro, Museo Botero, Plaza de Bolívar, dan tur grafiti.',
        'Monserrate pagi saat cerah, sore ke pasar Paloquemao atau kawasan Usaquén.',
        'Perjalanan ke Katedral Garam Zipaquirá, lalu pulang.'
      ],
      tips: [
        'Cuaca cepat berubah dari terik ke hujan; bawa jaket tahan air dan lapisan hangat.',
        'Museo Botero gratis, dan Museo del Oro gratis pada hari Minggu; cek jadwal sebelum datang.',
        'La Candelaria sepi setelah gelap; gunakan taksi aplikasi untuk pulang malam.'
      ],
      photo: { path: '1/10/Monserrate_y_centro_de_Bogota.jpg', w: 3791, by: 'Jos Cuevasc', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kota', palette: ['#a9c3d6', '#e4ecf0', '#fff3dc', '#8fa88a', '#5f7a5a', '#a8604a', '#5f8aa0'], sun: [80, 60], calm: true }
    },
    {
      id: 'eje-cafetero',
      name: 'Kawasan Kopi Kolombia: Salento & Lembah Cocora',
      place: 'Quindío, Kolombia',
      country: 'Kolombia',
      region: 'amerika-selatan',
      coords: [4.6378, -75.5703],
      categories: ['gunung', 'budaya'],
      tagline: 'Palem lilin setinggi puluhan meter dan kebun kopi di lereng Andes.',
      summary: 'Eje Cafetero adalah kawasan penghasil kopi di lereng Andes tengah yang lanskap budayanya masuk daftar Warisan Dunia UNESCO. Desa Salento dengan rumah berpintu warna-warni menjadi pangkalan ke Lembah Cocora, tempat palem lilin Quindío, pohon nasional Kolombia, tumbuh hingga sekitar 60 m. Di sekitarnya, banyak finca membuka tur kebun kopi dari biji hingga cangkir.',
      bestTime: 'Desember–Februari, Juli–Agustus',
      bestTimeNote: 'Lebih kering, jadi jalur Cocora tidak terlalu berlumpur. Hujan bisa turun kapan saja; April–Mei dan Oktober–November paling basah.',
      days: [3, 4],
      gateway: 'Bandara Matecaña, Pereira (PEI) atau Bandara El Edén, Armenia (AXM)',
      access: 'Terbang dari Bogotá atau Medellín sekitar 1 jam. Dari Pereira ke Salento sekitar 1 jam dengan taksi atau bus; dari Armenia sekitar 45 menit. Ke Lembah Cocora, naik jip Willys dari alun-alun Salento sekitar 20–30 menit.',
      visa: ask('Kolombia'),
      currency: 'Peso Kolombia (COP)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 600000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Lembah Cocora', text: 'Jalur melingkar sekitar 5–6 jam melewati hutan awan dan padang palem lilin yang menjulang.' },
        { title: 'Tur kebun kopi', text: 'Memetik, mengolah, dan mencicipi kopi di finca sekitar Salento.' },
        { title: 'Salento', text: 'Desa berbalkon warna-warni dengan Calle Real dan titik pandang Alto de la Cruz.' },
        { title: 'Filandia', text: 'Desa tetangga yang lebih tenang, dengan menara pandang Colina Iluminada.' }
      ],
      itinerary: [
        'Tiba di Pereira atau Armenia, ke Salento, sore di Calle Real dan Alto de la Cruz.',
        'Jip ke Lembah Cocora pagi, jalur melingkar lewat hutan awan dan padang palem.',
        'Tur kebun kopi pagi, sore ke desa Filandia.',
        'Pagi mencoba tejo, permainan lempar khas Kolombia, atau belanja kerajinan, lalu pulang.'
      ],
      tips: [
        'Berangkat ke Cocora pagi-pagi; kabut dan hujan biasanya datang sore hari.',
        'Pakai sepatu tahan air atau sewa sepatu bot karet di Salento; jalurnya berlumpur dan menyeberangi sungai lewat jembatan gantung.',
        'Bawa uang tunai; banyak finca dan warung di desa tidak menerima kartu.'
      ],
      photo: { path: '4/40/Valle_de_Cocora%2C_Colombia_03.jpg', w: 4804, by: 'Bernard Gagnon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'sawah', palette: ['#a8cfe0', '#e6f0ee', '#fff5d8', '#8fbf6a', '#5f9a46', '#3d6f2e', '#7fa88a'], sun: [80, 64] }
    },
    {
      id: 'quito',
      name: 'Quito & Cotopaxi',
      place: 'Pichincha, Ekuador',
      country: 'Ekuador',
      region: 'amerika-selatan',
      coords: [-0.2201, -78.5123],
      categories: ['kota', 'budaya', 'gunung'],
      tagline: 'Kota tua kolonial di ketinggian 2.850 m, berlatar gunung api bersalju.',
      summary: 'Quito adalah ibu kota Ekuador di lembah Andes pada ketinggian sekitar 2.850 m. Pusat sejarahnya termasuk yang terluas dan paling utuh di Amerika Latin, dan pada 1978 menjadi salah satu situs Warisan Dunia UNESCO pertama. Sekitar 1,5–2 jam ke selatan, Taman Nasional Cotopaxi mengelilingi gunung api bergletser setinggi 5.897 m, sedangkan monumen Mitad del Mundo di utara kota menandai garis khatulistiwa.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim kemarau dengan peluang terbaik melihat puncak Cotopaxi tanpa awan. Oktober–Mei lebih sering hujan sore, terutama Maret–April.',
      days: [3, 5],
      gateway: 'Bandara Mariscal Sucre, Quito (UIO)',
      access: 'Bandara berada di Tababela, sekitar 45–60 menit ke pusat kota dengan taksi bertarif tetap atau bus bandara. Di kota, gunakan taksi, aplikasi, atau Metro Quito. Ke Cotopaxi, ikut tur sehari atau sewa mobil dengan sopir, sekitar 1,5–2 jam.',
      visa: ask('Ekuador'),
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit dua kali, total sekitar 30–36 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3500000 },
      highlights: [
        { title: 'Centro Histórico', text: 'Gereja La Compañía berlapis emas, Plaza Grande, dan jalan La Ronda yang ramai pada malam hari.' },
        { title: 'TelefériQo', text: 'Kereta gantung ke lereng Pichincha di ketinggian sekitar 3.900 m, dengan pemandangan kota dan gunung api.' },
        { title: 'Taman Nasional Cotopaxi', text: 'Danau Limpiopungo dan pendakian dari tempat parkir ke pondok José Rivas di sekitar 4.800 m.' },
        { title: 'Mitad del Mundo', text: 'Monumen garis khatulistiwa, dengan Museo Intiñan di dekatnya.' }
      ],
      itinerary: [
        'Tiba, sore ringan di Plaza Grande sambil menyesuaikan diri dengan ketinggian.',
        'Centro Histórico: Basílica del Voto Nacional, La Compañía, Plaza San Francisco, malam di La Ronda.',
        'TelefériQo pagi saat cerah, sore ke Mitad del Mundo.',
        'Tur sehari ke Taman Nasional Cotopaxi: Danau Limpiopungo dan pendakian ke pondok José Rivas.',
        'Capilla del Hombre karya Oswaldo Guayasamín, lalu pulang.'
      ],
      tips: [
        'Cotopaxi jauh lebih tinggi dari Quito; tunda pendakian ke sana sampai badan sudah menyesuaikan diri beberapa hari.',
        'Matahari khatulistiwa di dataran tinggi sangat kuat; pakai tabir surya dan topi meski udara terasa sejuk.',
        'Di kota tua, simpan barang berharga dan gunakan taksi resmi atau aplikasi pada malam hari.'
      ],
      photo: { path: '4/44/Quito_as_from_panecillo_Basilica.jpg', w: 4170, by: 'Cayambe', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'gunung', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e9eef4', '#7a8a6a', '#4f5f42', '#6fa0b8'], sun: [300, 58] }
    },
    {
      id: 'trinidad-kuba',
      name: 'Trinidad',
      place: 'Sancti Spíritus, Kuba',
      country: 'Kuba',
      region: 'amerika-tengah',
      coords: [21.8045, -79.9847],
      categories: ['budaya', 'kota', 'pantai'],
      tagline: 'Kota kolonial berbatu yang seakan berhenti di abad ke-19.',
      summary: 'Trinidad adalah kota kolonial di pesisir selatan Kuba yang kaya dari perdagangan gula pada abad ke-18 dan ke-19. Rumah-rumah pastel, jalan berbatu, dan Plaza Mayor-nya masih terawat, dan bersama Valle de los Ingenios, lembah bekas perkebunan tebu, masuk daftar Warisan Dunia UNESCO. Pantai Ancón berjarak sekitar 15–20 menit, dan air terjun di pegunungan Topes de Collantes sekitar 45 menit.',
      bestTime: 'November–April',
      bestTimeNote: 'Kering dan lebih sejuk. Juni–November musim badai, dan Juli–Agustus panas serta lembap.',
      days: [2, 3],
      gateway: 'Bandara José Martí, Havana (HAV) atau Bandara Abel Santamaría, Santa Clara (SNU)',
      access: 'Dari Havana sekitar 5–6 jam dengan bus Víazul atau taksi kolektif; dari Santa Clara sekitar 2 jam. Kota tua dijelajahi dengan berjalan kaki; ke Pantai Ancón naik taksi, sepeda, atau bus wisata.',
      visa: 'Wajib memiliki kartu turis (tourist card) atau visa sesuai kewarganegaraan, serta mengisi formulir D’Viajeros sebelum tiba. ' + ask('Kuba'),
      currency: 'Peso Kuba (CUP); bawa uang tunai dalam euro atau dolar, kartu sering tidak bisa dipakai',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3500000 },
      highlights: [
        { title: 'Plaza Mayor', text: 'Alun-alun berbatu yang dikelilingi rumah bangsawan gula, kini museum, dan Iglesia de la Santísima Trinidad.' },
        { title: 'Valle de los Ingenios', text: 'Lembah bekas perkebunan tebu dengan Menara Manaca Iznaga setinggi sekitar 45 m.' },
        { title: 'Casa de la Música', text: 'Tangga di samping gereja tempat salsa dan son dimainkan setiap malam.' },
        { title: 'Topes de Collantes', text: 'Taman alam pegunungan dengan jalur hutan menuju air terjun Salto del Caburní.' }
      ],
      itinerary: [
        'Tiba dari Havana atau Santa Clara, sore di Plaza Mayor, malam musik di Casa de la Música.',
        'Valle de los Ingenios dan Menara Manaca Iznaga pagi, sore di Pantai Ancón.',
        'Pendakian ke Salto del Caburní di Topes de Collantes, lalu kembali ke Havana.'
      ],
      tips: [
        'Menginap di casa particular, rumah warga berizin, memberi pengalaman lokal dan sarapan rumahan.',
        'Batu jalanan besar dan tidak rata; pakai sepatu nyaman, bukan sandal tipis.',
        'Pesan tiket bus Víazul atau taksi kolektif sehari sebelumnya, dan bawa uang tunai secukupnya.'
      ],
      photo: { path: 'a/ac/Trinidad_vue_centre.jpg', w: 4000, by: 'Velvet', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'havana', palette: ['#8fcde8', '#e4f4f6', '#fff4d8', '#f2d27a', '#e89a8a', '#7fc4c0', '#3f8fb5'], sun: [300, 56], car: false }
    },
    {
      id: 'jasper',
      name: 'Jasper',
      place: 'Alberta, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [52.8737, -118.0814],
      categories: ['gunung', 'danau', 'satwa'],
      tagline: 'Taman nasional terluas di Rockies Kanada, dengan danau, gletser, dan langit gelap.',
      summary: 'Taman Nasional Jasper adalah taman nasional terluas di Pegunungan Rocky Kanada, di ujung utara jalan Icefields Parkway. Kota kecil Jasper menjadi pangkalan ke Danau Maligne dengan Pulau Spirit, Ngarai Maligne yang sempit, dan Gletser Athabasca di Columbia Icefield. Taman ini juga cagar langit gelap, sehingga bintang dan kadang aurora terlihat jelas.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Jalan dan jalur pendakian terbuka, kapal ke Pulau Spirit beroperasi. Juli–Agustus kadang berasap karena kebakaran hutan. Desember–Maret untuk ski di Marmot Basin.',
      days: [3, 5],
      gateway: 'Bandara Internasional Edmonton, Edmonton (YEG)',
      access: 'Dari Edmonton sekitar 4 jam berkendara lewat Highway 16 ke kota Jasper; kereta VIA Rail The Canadian juga berhenti di Jasper. Dari Banff sekitar 3,5–4 jam lewat Icefields Parkway. Di dalam taman, mobil sewaan paling praktis.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 1900000, sedang: 3700000, nyaman: 8000000 },
      highlights: [
        { title: 'Danau Maligne', text: 'Danau panjang di antara puncak bersalju, dengan kapal wisata ke Pulau Spirit.' },
        { title: 'Gletser Athabasca', text: 'Lidah Columbia Icefield yang bisa dijelajahi dengan bus salju, ditambah jembatan kaca Skywalk.' },
        { title: 'Air terjun Athabasca dan Sunwapta', text: 'Air terjun berarus deras di tepi Icefields Parkway.' },
        { title: 'Jasper SkyTram', text: 'Kereta gantung ke Gunung Whistlers dengan pemandangan Lembah Athabasca.' }
      ],
      itinerary: [
        'Tiba di Edmonton, berkendara ke Jasper.',
        'Ngarai Maligne, Danau Medicine, lalu kapal ke Pulau Spirit di Danau Maligne.',
        'Jasper SkyTram pagi, sore ke Danau Pyramid dan Patricia, malam melihat bintang.',
        'Icefields Parkway ke selatan: air terjun Athabasca dan Sunwapta, Gletser Athabasca dan Skywalk.',
        'Kembali ke Edmonton, pulang.'
      ],
      tips: [
        'Kebakaran hutan 2024 merusak sebagian kota dan beberapa jalur; cek status jalur dan fasilitas di situs Parks Canada sebelum berangkat.',
        'Jaga jarak dari satwa: minimal 30 m dari rusa elk dan 100 m dari beruang, dan jangan berhenti di tengah jalan untuk memotret.',
        'Sinyal ponsel hilang di sebagian besar Icefields Parkway; isi bensin di Jasper dan unduh peta luring.'
      ],
      photo: { path: '4/49/Spirit_Island%2C_Maligne_Lake%2C_Jasper_NP.jpg', w: 2968, by: 'Christian Abend', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'alpen', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#4f7a5a', '#2a4a34', '#3fa8c0'], sun: [300, 52], chalet: false }
    },
    {
      id: 'nova-scotia',
      name: 'Halifax & Nova Scotia',
      place: 'Nova Scotia, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [44.6488, -63.5752],
      categories: ['laut', 'kota', 'budaya'],
      tagline: 'Kota pelabuhan Atlantik, mercusuar di atas granit, dan lobster segar.',
      summary: 'Nova Scotia adalah provinsi semenanjung di pesisir Atlantik Kanada. Ibu kotanya, Halifax, punya tepi pelabuhan yang panjang dan benteng Citadel di atas bukit. Sekitar 45 menit dari kota, mercusuar Peggy’s Cove berdiri di atas batu granit, sementara Lunenburg, kota pelabuhan berumah kayu warna cerah, masuk daftar Warisan Dunia UNESCO. Di Teluk Fundy, pasang surutnya termasuk yang tertinggi di dunia.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Musim panas sejuk dan semua atraksi buka; awal Oktober daun memerah di Cabot Trail. November–April dingin, berangin, dan banyak atraksi tutup. Kabut sering turun di pesisir pada pagi hari.',
      days: [4, 6],
      gateway: 'Bandara Internasional Stanfield, Halifax (YHZ)',
      access: 'Dari bandara ke pusat Halifax sekitar 30–40 menit dengan bus MetroX 320 atau taksi. Halifax bisa dijelajahi dengan berjalan kaki; untuk Peggy’s Cove, Lunenburg, dan Cabot Trail, sewa mobil atau ikut tur.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit, total sekitar 24–30 jam',
      cost: { hemat: 1800000, sedang: 3400000, nyaman: 7000000 },
      highlights: [
        { title: 'Tepi pelabuhan Halifax', text: 'Boardwalk panjang dengan pasar, kapal bersejarah, dan Pier 21, museum imigrasi Kanada.' },
        { title: 'Peggy’s Cove', text: 'Desa nelayan kecil dengan mercusuar putih-merah di atas hamparan batu granit.' },
        { title: 'Lunenburg', text: 'Kota pelabuhan abad ke-18 berwarna cerah, rumah kapal sekunar Bluenose II.' },
        { title: 'Cabot Trail', text: 'Jalan pesisir melingkar di Pulau Cape Breton, dengan tebing, paus, dan jalur Skyline.' }
      ],
      itinerary: [
        'Tiba, sore di tepi pelabuhan Halifax.',
        'Citadel Hill, Pier 21, dan Halifax Public Gardens, malam makan lobster.',
        'Peggy’s Cove pagi, lanjut ke Mahone Bay dan menginap di Lunenburg.',
        'Berkendara ke Pulau Cape Breton, menginap di Baddeck atau Chéticamp.',
        'Cabot Trail dan jalur Skyline di Taman Nasional Cape Breton Highlands.',
        'Kembali ke Halifax, pulang.'
      ],
      tips: [
        'Harga di Kanada belum termasuk pajak; di Nova Scotia pajak penjualan (HST) sekitar 14%.',
        'Di Peggy’s Cove, jangan turun ke batu hitam yang basah dekat ombak; ombak besar bisa menyeret pengunjung.',
        'Bawa jaket berlapis meski musim panas; angin laut dan kabut membuat udara cepat dingin.'
      ],
      photo: { path: 'f/f9/Peggys_Cove_-_NS_-_Leuchtturm.jpg', w: 3685, by: 'Taxiarchos228', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#b9b0a0', '#7a8a6a', '#3f5a42', '#2f7fc0'], sun: [300, 60], palms: false }
    },
    {
      id: 'antartika',
      name: 'Antartika',
      place: 'Semenanjung Antartika',
      country: 'Antartika',
      region: 'amerika-selatan',
      coords: [-64.8253, -63.4946],
      categories: ['satwa', 'gunung'],
      tagline: 'Ekspedisi kapal dari Ushuaia ke benua es, koloni penguin, dan paus.',
      summary: 'Semenanjung Antartika adalah bagian benua es yang paling mudah dicapai, sekitar dua hari berlayar dari Ushuaia di ujung selatan Argentina melewati Selat Drake. Kapal ekspedisi membawa penumpang dengan perahu karet ke koloni penguin, stasiun riset, dan teluk yang dikelilingi gletser, sementara paus dan anjing laut sering terlihat dari kapal. Tidak ada hotel; seluruh perjalanan dilakukan dengan kapal dan diatur operator yang mengikuti aturan IAATO.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Satu-satunya musim kapal wisata. November salju masih tebal dan penguin mulai bertelur, Desember–Januari siang terpanjang, Februari–Maret paling sering melihat paus.',
      days: [10, 12],
      gateway: 'Bandara Ushuaia (USH)',
      access: 'Kapal ekspedisi berangkat dari Ushuaia, yang dicapai lewat Buenos Aires. Pelayaran paling umum 10–12 hari, termasuk sekitar dua hari menyeberangi Selat Drake di tiap arah. Ada juga paket terbang dari Punta Arenas di Chile ke Pulau King George.',
      visa: 'Ketentuan visa Argentina untuk paspor Indonesia sebaiknya dipastikan langsung ke Kedutaan Argentina sebelum memesan tiket, karena kapal ke Antartika berangkat dari Ushuaia. Antartika sendiri tidak memiliki pemeriksaan imigrasi.',
      currency: 'Dolar Amerika Serikat (USD) di kapal, Peso Argentina (ARS) di Ushuaia',
      flight: 'Transit dua kali atau lebih ke Ushuaia, total sekitar 32–38 jam, lalu sekitar dua hari berlayar',
      cost: { hemat: 9000000, sedang: 15000000, nyaman: 30000000 },
      highlights: [
        { title: 'Selat Lemaire', text: 'Kanal sempit di antara tebing es dan gunung yang menjulang, salah satu bagian pelayaran paling terkenal.' },
        { title: 'Paradise Harbour', text: 'Teluk tenang yang dikelilingi gletser, sering menjadi tempat pertama penumpang menginjak daratan benua.' },
        { title: 'Port Lockroy', text: 'Bekas pangkalan Inggris yang kini menjadi museum kecil dan kantor pos, dikelilingi koloni penguin gentoo.' },
        { title: 'Koloni penguin dan paus', text: 'Penguin gentoo, chinstrap, dan Adélie di darat, serta paus bungkuk dan anjing laut di perairan.' }
      ],
      itinerary: [
        'Tiba di Ushuaia, naik kapal sore hari dan berlayar melewati Kanal Beagle.',
        'Menyeberangi Selat Drake, kuliah tentang satwa dan sejarah Antartika di kapal.',
        'Hari kedua di Selat Drake, burung albatros mengikuti kapal.',
        'Tiba di Kepulauan Shetland Selatan, pendaratan pertama di koloni penguin.',
        'Paradise Harbour dan pendaratan di daratan benua.',
        'Selat Lemaire dan perahu karet di antara gunung es.',
        'Port Lockroy dan teluk di sekitarnya.',
        'Pendaratan atau kayak terakhir, mulai berlayar ke utara.',
        'Menyeberangi Selat Drake kembali.',
        'Tiba di Ushuaia pagi hari.'
      ],
      tips: [
        'Pilih operator anggota IAATO; mereka mengikuti aturan jarak dari satwa dan jumlah orang yang turun ke darat.',
        'Siapkan obat mabuk laut untuk Selat Drake, dan asuransi perjalanan yang menanggung evakuasi medis.',
        'Bersihkan sepatu dan pakaian sebelum turun ke darat agar tidak membawa benih atau tanah dari luar; ikuti pemeriksaan biosekuriti di kapal.'
      ],
      photo: { path: '6/60/Port_Lockroy_Antarctic_Peninsula_2.jpg', w: 3135, by: 'Butterfly voyages - Serge Ouachée', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'fjord', palette: ['#b4d0e6', '#e8f2f8', '#fff6e8', '#f4f8fb', '#9fb2c2', '#6f8294', '#3f7fae'], sun: [300, 40] }
    },
    {
      id: 'fernando-de-noronha',
      name: 'Fernando de Noronha',
      place: 'Pernambuco, Brasil',
      country: 'Brasil',
      region: 'amerika-selatan',
      coords: [-3.8537, -32.4198],
      categories: ['pantai', 'laut', 'satwa'],
      tagline: 'Kepulauan taman laut di Atlantik dengan Baía do Sancho dan lumba-lumba pemintal.',
      summary: 'Fernando de Noronha adalah kepulauan vulkanik sekitar 350 km dari pantai timur laut Brasil. Sebagian besar wilayahnya taman nasional laut dan situs Warisan Dunia UNESCO, dan jumlah pengunjung dibatasi dengan biaya lingkungan harian. Baía do Sancho sering masuk daftar pantai terindah di dunia, dan hampir setiap pagi kawanan lumba-lumba pemintal masuk ke Baía dos Golfinhos.',
      bestTime: 'Agustus–Januari',
      bestTimeNote: 'Musim kering dengan air paling jernih untuk snorkeling dan menyelam. Desember–Maret ombak besar di sisi utara untuk berselancar; Maret–Juli musim hujan.',
      days: [4, 5],
      gateway: 'Bandara Fernando de Noronha (FEN)',
      access: 'Penerbangan ke Noronha dari Recife atau Natal sekitar 1 jam. Di pulau, sewa buggy atau naik bus yang melintasi satu-satunya jalan utama.',
      visa: ask('Brasil'),
      currency: 'Real Brasil (BRL)',
      flight: 'Transit dua kali atau lebih, total sekitar 30–36 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 9000000 },
      highlights: [
        { title: 'Baía do Sancho', text: 'Pantai di bawah tebing yang dicapai lewat tangga di celah batu, dengan air jernih dan karang dekat pantai.' },
        { title: 'Baía dos Porcos', text: 'Teluk kecil berkolam batu dengan pemandangan bukit kembar Morro Dois Irmãos.' },
        { title: 'Baía dos Golfinhos', text: 'Titik pengamatan di tebing tempat kawanan lumba-lumba pemintal terlihat di pagi hari.' },
        { title: 'Kolam alam Atalaia', text: 'Kolam karang saat air surut yang penuh ikan, dengan kuota pengunjung harian.' }
      ],
      itinerary: [
        'Tiba di Noronha, bayar biaya lingkungan dan menikmati matahari terbenam di Forte do Boldró.',
        'Pagi di titik pengamatan lumba-lumba, siang di Baía do Sancho dan Baía dos Porcos.',
        'Kolam alam Atalaia atau menyelam.',
        'Pantai di sisi utara, lalu terbang kembali.'
      ],
      tips: [
        'Setiap pengunjung wajib membayar biaya lingkungan harian (TPA) dan membeli tiket taman nasional; bayar daring sebelum tiba.',
        'Kolam alam Atalaia dan beberapa jalur dibatasi kuota harian; daftar sebelumnya di pusat informasi taman nasional.',
        'Harga di pulau tinggi karena barang didatangkan dari daratan; bawa obat-obatan dan perlengkapan snorkeling sendiri.'
      ],
      photo: { path: '1/10/Vista_do_Mirante_do_Forte_dos_Rem%C3%A9dios_da_praia_de_Fernando_de_Noronha.jpg', w: 4247, by: 'Brunno Monteiro Lira', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#e9dcb8', '#5f9a5a', '#2f6a3e', '#1f9fc0'], sun: [80, 56] }
    },
    {
      id: 'haida-gwaii',
      name: 'Haida Gwaii',
      place: 'British Columbia, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
      coords: [53.2548, -132.1027],
      categories: ['budaya', 'satwa', 'pantai'],
      tagline: 'Hutan hujan berlumut dan tiang totem tua di tanah leluhur suku Haida.',
      summary: 'Haida Gwaii adalah gugusan sekitar 150 pulau di lepas pantai utara British Columbia, tanah leluhur suku Haida. Hutan hujan pesisirnya yang lebat, pantai panjang, dan satwa laut membuatnya dijuluki Galápagos-nya Kanada. Di selatan, Taman Nasional Gwaii Haanas melindungi desa Haida kuno seperti SG̱ang Gwaay, situs Warisan Dunia UNESCO dengan tiang totem yang masih berdiri.',
      bestTime: 'Juni–Agustus',
      bestTimeNote: 'Cuaca paling bersahabat dan kapal ke Gwaii Haanas beroperasi. Di luar musim panas sering hujan dan berangin.',
      days: [5, 6],
      gateway: 'Bandara Sandspit (YZP) atau Masset (ZMT)',
      access: 'Penerbangan dari Vancouver ke Sandspit atau Masset sekitar 2 jam, atau feri dari Prince Rupert sekitar 7 jam ke Skidegate. Gwaii Haanas hanya bisa dicapai dengan kapal atau pesawat amfibi, dan pengunjung wajib mengikuti orientasi taman nasional.',
      visa: CANADA,
      currency: 'Dolar Kanada (CAD)',
      flight: 'Transit, total sekitar 20–24 jam ke Vancouver, lalu penerbangan ke Sandspit',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 9000000 },
      highlights: [
        { title: 'Haida Heritage Centre', text: 'Museum dan pusat budaya di Kay Llnagaay, Skidegate, dengan tiang totem dan perahu kano Haida.' },
        { title: 'Gwaii Haanas dan SG̱ang Gwaay', text: 'Desa Haida kuno dengan tiang totem yang perlahan kembali ke alam, dijaga oleh Haida Watchmen.' },
        { title: 'Tow Hill dan pantai utara', text: 'Bukit batu di Taman Naikoon dengan pantai pasir yang membentang berkilometer.' },
        { title: 'Hutan hujan pesisir', text: 'Pohon cedar dan cemara raksasa yang diselimuti lumut di sepanjang jalur pendek.' }
      ],
      itinerary: [
        'Tiba di Sandspit, feri singkat ke Skidegate, Haida Heritage Centre.',
        'Ke utara: Tow Hill dan pantai Naikoon.',
        'Jalur hutan hujan dan desa Masset.',
        'Tur kapal atau pesawat amfibi ke Gwaii Haanas.',
        'Kembali ke Sandspit.'
      ],
      tips: [
        'Kunjungan ke Gwaii Haanas wajib reservasi dan orientasi; tur dengan operator berizin lebih mudah.',
        'Tanyakan izin sebelum memotret upacara atau memasuki situs desa; banyak situs dijaga oleh Haida Watchmen.',
        'Pesan mobil sewaan jauh hari; jumlahnya sedikit dan feri sering penuh di musim panas.'
      ],
      photo: { path: '1/16/Sgang_Gwaii_%2826924723123%29.jpg', w: 4000, by: 'Christine Rondeau from Vancouver, Canada', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'hutan', palette: ['#a9c3d0', '#e4ecee', '#fff4dc', '#4f7a5a', '#2f5a3e', '#1a3a28', '#4f7f8a'], sun: [300, 52] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
