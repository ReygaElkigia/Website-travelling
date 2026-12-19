/* Destinasi di Benua Amerika.
 * visa: ketentuan umum untuk pemegang paspor Indonesia. Untuk negara yang aturannya belum pasti,
 * teks mengarahkan pembaca ke kedutaan, bukan menebak aturannya.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var USA = 'Perlu visa turis Amerika Serikat (B1/B2) yang diajukan sebelum berangkat, termasuk wawancara di kedutaan atau konsulat AS.';
  var CANADA = 'Perlu visa kunjungan Kanada (TRV) yang diajukan sebelum berangkat, termasuk perekaman biometrik.';
  var MEXICO = 'Perlu visa Meksiko, kecuali memiliki visa Amerika Serikat, Kanada, Inggris, Jepang, atau Schengen yang masih berlaku. Cek aturan terbaru.';
  function ask(country) {
    return 'Ketentuan visa untuk paspor Indonesia sebaiknya dipastikan langsung ke Kedutaan ' + country + ' sebelum memesan tiket.';
  }

  TRAVEL.add([
    {
      id: 'new-york',
      name: 'New York',
      place: 'Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['kota', 'budaya'],
      tagline: 'Gedung pencakar langit, Central Park, dan museum di setiap blok.',
      summary: 'New York adalah kota yang tidak pernah tidur: Times Square yang terang, Central Park yang luas, dan lingkungan yang berbeda karakter di tiap blok. Museum kelas dunia, pertunjukan Broadway, dan kuliner dari seluruh dunia ada di satu pulau.',
      bestTime: 'April–Juni, September–November',
      bestTimeNote: 'Sejuk dan nyaman. Desember meriah dengan dekorasi Natal, tapi dingin.',
      days: [4, 6],
      gateway: 'Bandara JFK atau Newark (EWR)',
      access: 'Dari JFK, AirTrain lalu subway ke Manhattan sekitar 1 jam. Subway beroperasi 24 jam dan bisa dibayar dengan kartu contactless.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 20–24 jam',
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Central Park', text: 'Taman kota seluas 341 hektare untuk berjalan, bersepeda, atau piknik.' },
        { title: 'Patung Liberty', text: 'Naik feri ke Liberty Island, atau lihat gratis dari Staten Island Ferry.' },
        { title: 'Metropolitan Museum of Art', text: 'Salah satu museum seni terbesar di dunia.' },
        { title: 'Times Square dan Broadway', text: 'Lampu-lampu raksasa dan pertunjukan teater musikal.' }
      ],
      itinerary: [
        'Tiba, malam di Times Square.',
        'Patung Liberty, Wall Street, 9/11 Memorial, Brooklyn Bridge.',
        'Central Park dan Metropolitan Museum of Art.',
        'Observatorium gedung tinggi, High Line, Chelsea Market.',
        'Brooklyn (DUMBO dan Williamsburg), malam Broadway.',
        'Pulang.'
      ],
      tips: [
        'Staten Island Ferry gratis dan melewati Patung Liberty.',
        'Di restoran, tip 18–20% sudah lazim dan tidak termasuk di harga menu.',
        'Pesan tiket Broadway lewat loket TKTS untuk diskon hari yang sama.'
      ],
      photo: { path: 'a/af/Manhattan_Bridge_sunset._%28Unsplash%29.jpg', w: 5577, by: 'Luca Bravo', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9ec0e0', '#e3edf5', '#fff2da', '#a6b0be', '#4d586b', '#2e3648', '#5f7d9a'], sun: [70, 60], landmark: 'nyc', water: true }
    },
    {
      id: 'san-francisco',
      name: 'San Francisco',
      place: 'California, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['kota'],
      tagline: 'Jembatan merah di balik kabut, trem kabel, dan bukit-bukit curam.',
      summary: 'San Francisco adalah kota kecil yang berbukit di ujung semenanjung, dikelilingi teluk dan Samudra Pasifik. Golden Gate Bridge, trem kabel bersejarah, dan Pulau Alcatraz menjadi ikonnya, dengan kebun anggur Napa hanya sekitar satu jam berkendara.',
      bestTime: 'September–November',
      bestTimeNote: 'Paling cerah dan hangat. Musim panas justru sering berkabut dan dingin.',
      days: [3, 4],
      gateway: 'Bandara Internasional San Francisco (SFO)',
      access: 'Kereta BART dari bandara ke pusat kota sekitar 30 menit. Di kota, gunakan Muni, trem kabel, dan jalan kaki.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 17–20 jam',
      cost: { hemat: 2400000, sedang: 4300000, nyaman: 9500000 },
      highlights: [
        { title: 'Golden Gate Bridge', text: 'Jalan kaki atau bersepeda menyeberangi jembatan ke Sausalito.' },
        { title: 'Alcatraz', text: 'Bekas penjara federal di tengah teluk; tur audionya sangat bagus.' },
        { title: 'Trem kabel', text: 'Naik trem bersejarah melintasi bukit-bukit curam.' },
        { title: 'Chinatown dan Mission', text: 'Pecinan tertua di Amerika Utara dan mural warna-warni di Mission.' }
      ],
      itinerary: [
        'Tiba, Fisherman’s Wharf dan Pier 39.',
        'Alcatraz pagi, trem kabel, Lombard Street, Chinatown.',
        'Bersepeda melintasi Golden Gate ke Sausalito, kembali naik feri.',
        'Perjalanan sehari ke Napa atau Muir Woods, lalu pulang.'
      ],
      tips: [
        'Tiket Alcatraz sering habis berminggu-minggu; pesan lewat operator resmi.',
        'Bawa jaket berlapis; cuaca bisa berubah dari cerah ke berkabut dalam satu jam.',
        'Jangan tinggalkan barang terlihat di dalam mobil; pembobolan mobil sering terjadi.'
      ],
      photo: { path: 'd/d0/Golden_Gate_Purple_Sunset._%28Unsplash%29.jpg', w: 5332, by: 'Umer Sayyam', license: 'CC0' },
      scene: { type: 'goldengate', palette: ['#b9d3e6', '#eef3f5', '#fff4e0', '#8fa59a', '#5f7a6c', '#c0392b', '#4f7f9c'], sun: [320, 60] }
    },
    {
      id: 'grand-canyon',
      name: 'Grand Canyon',
      place: 'Arizona, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['gunung'],
      tagline: 'Ngarai raksasa berlapis merah yang dipahat Sungai Colorado.',
      summary: 'Grand Canyon membentang sekitar 446 km dengan kedalaman lebih dari 1,6 km. Lapisan batuannya menyimpan sejarah geologi hampir dua miliar tahun, dan warnanya berubah dari jingga ke ungu seiring pergerakan matahari.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Suhu nyaman untuk berjalan. Musim panas terik di dasar ngarai; North Rim tutup di musim dingin.',
      days: [2, 3],
      gateway: 'Bandara Las Vegas (LAS) atau Phoenix (PHX)',
      access: 'Dari Las Vegas sekitar 4,5 jam berkendara ke South Rim, atau dari Phoenix sekitar 3,5 jam. Sewa mobil adalah pilihan paling fleksibel.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 20–24 jam',
      cost: { hemat: 1800000, sedang: 3500000, nyaman: 7000000 },
      highlights: [
        { title: 'Mather Point dan Rim Trail', text: 'Jalur datar di tepi ngarai dengan titik pandang yang memukau.' },
        { title: 'Matahari terbenam di Hopi Point', text: 'Lapisan batuan berubah warna saat senja.' },
        { title: 'Bright Angel Trail', text: 'Menuruni sebagian ngarai; ingat, naiknya dua kali lebih berat.' },
        { title: 'Horseshoe Bend', text: 'Kelokan Sungai Colorado berbentuk tapal kuda, sekitar 2,5 jam dari South Rim.' }
      ],
      itinerary: [
        'Berkendara dari Las Vegas atau Phoenix, senja di Hopi Point.',
        'Matahari terbit di Mather Point, jalan sebagian Bright Angel Trail, Desert View.',
        'Horseshoe Bend dan Antelope Canyon di Page, lalu kembali.'
      ],
      tips: [
        'Jangan mencoba turun ke dasar dan naik lagi dalam satu hari.',
        'Bawa air lebih banyak dari perkiraan; udaranya sangat kering.',
        'Tur Antelope Canyon wajib bersama pemandu Navajo; pesan lebih dulu.'
      ],
      photo: { path: '4/4b/Colorful_Grand_Canyon_%28Unsplash%29.jpg', w: 4272, by: 'Quinn Nietfeld', license: 'CC0' },
      scene: { type: 'canyon', palette: ['#8fbde0', '#e4eef4', '#fff3dc', '#c98b5e', '#a8643f', '#7a4128', '#5f8f7a'], sun: [80, 55] }
    },
    {
      id: 'banff',
      name: 'Banff & Rocky Mountains',
      place: 'Alberta, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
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
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
