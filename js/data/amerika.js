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
    },
    {
      id: 'los-angeles',
      name: 'Los Angeles',
      place: 'California, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['kota', 'pantai'],
      tagline: 'Hollywood, pantai Pasifik, dan matahari hampir sepanjang tahun.',
      summary: 'Los Angeles adalah kota yang luas dan cerah, tempat industri film Hollywood bertemu pantai Pasifik. Harinya bisa diisi dari tanda Hollywood dan observatorium di bukit, ke museum seni di atas kota, lalu senja di dermaga Santa Monica. Taman hiburan seperti Universal Studios dan Disneyland ada di sekitarnya.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Hangat dan cerah. Juni sering berkabut di pesisir; Juli–Agustus panas di pedalaman.',
      days: [4, 5],
      gateway: 'Bandara Internasional Los Angeles (LAX)',
      access: 'Kota ini sangat luas dan transportasi umumnya terbatas, jadi kebanyakan pengunjung menyewa mobil atau memakai taksi daring. Metro menjangkau Hollywood, pusat kota, dan Santa Monica.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 17–20 jam',
      cost: { hemat: 2400000, sedang: 4500000, nyaman: 10000000 },
      highlights: [
        { title: 'Griffith Observatory', text: 'Observatorium di bukit dengan pemandangan tanda Hollywood dan lampu kota.' },
        { title: 'Santa Monica dan Venice', text: 'Dermaga dengan bianglala, jalur sepeda tepi pantai, dan kanal Venice.' },
        { title: 'Getty Center', text: 'Museum seni di atas bukit dengan taman dan arsitektur putih; masuknya gratis.' },
        { title: 'Universal Studios dan Disneyland', text: 'Taman hiburan film di Hollywood dan Disneyland pertama di Anaheim.' }
      ],
      itinerary: [
        'Tiba, sore di Santa Monica dan Venice Beach.',
        'Hollywood Walk of Fame, lalu senja di Griffith Observatory.',
        'Universal Studios Hollywood seharian.',
        'Getty Center pagi, pusat kota dan Grand Central Market sore.',
        'Malibu atau Disneyland, lalu pulang.'
      ],
      tips: [
        'Hindari jalan tol pada jam sibuk; perjalanan 20 km bisa makan lebih dari satu jam.',
        'Jangan tinggalkan barang terlihat di mobil yang diparkir.',
        'Tip 18–20% di restoran adalah kebiasaan; pajak belum termasuk di harga menu.'
      ],
      photo: { path: '5/5e/Downtown_Los_Angeles_at_night_%28Unsplash%29.jpg', w: 4272, by: 'Jeremy Bishop', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f4c08e', '#fde3c4', '#fff3d8', '#c9a98a', '#8a6f5f', '#5a4840', '#4f9fc0'], sun: [80, 70], water: true }
    },
    {
      id: 'hawaii',
      name: 'Hawaii',
      place: 'Oʻahu dan Maui, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['pantai', 'gunung'],
      tagline: 'Pantai Pasifik, gunung api, dan budaya Polinesia.',
      summary: 'Hawaii adalah gugusan pulau vulkanik di tengah Samudra Pasifik. Di Oʻahu ada Waikiki, kawah Diamond Head, dan Pearl Harbor. Maui menawarkan jalan pesisir ke Hana dan matahari terbit di puncak Haleakalā, sementara Pulau Besar punya gunung api yang masih aktif.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Cuaca hangat sepanjang tahun. Bulan-bulan ini lebih sepi dan murah; Desember–Maret ombak besar di pantai utara dan musim paus.',
      days: [5, 7],
      gateway: 'Bandara Honolulu (HNL) atau Kahului, Maui (OGG)',
      access: 'Di Oʻahu, bus kota cukup untuk Waikiki dan sekitarnya. Di Maui dan Pulau Besar perlu sewa mobil. Antarpulau dengan pesawat sekitar 40 menit.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit (mis. di Tokyo atau Seoul), total sekitar 15–20 jam',
      cost: { hemat: 2800000, sedang: 5000000, nyaman: 12000000 },
      highlights: [
        { title: 'Waikiki dan Diamond Head', text: 'Pantai kota yang terkenal, dengan jalur pendakian ke tepi kawah Diamond Head.' },
        { title: 'Pearl Harbor', text: 'Memorial USS Arizona dan museum Perang Pasifik.' },
        { title: 'Haleakalā', text: 'Matahari terbit di atas awan dari puncak gunung api Maui.' },
        { title: 'Jalan ke Hana', text: 'Jalan pesisir berkelok dengan air terjun, hutan, dan pantai pasir hitam.' }
      ],
      itinerary: [
        'Tiba di Honolulu, sore di Waikiki.',
        'Diamond Head pagi, Pearl Harbor siang.',
        'Keliling pantai utara Oʻahu.',
        'Terbang ke Maui, sore di pantai Kaʻanapali.',
        'Matahari terbit di Haleakalā.',
        'Jalan ke Hana seharian.',
        'Snorkeling di Molokini, lalu pulang.'
      ],
      tips: [
        'Masuk Haleakalā untuk matahari terbit perlu reservasi daring beberapa minggu sebelumnya.',
        'Tiket memorial USS Arizona gratis tetapi perlu dipesan daring.',
        'Pakai tabir surya yang ramah terumbu karang; beberapa jenis tabir surya dilarang di Hawaii.'
      ],
      photo: { path: 'd/d6/Maui%2C_Hawaii_%28Unsplash%29.jpg', w: 4896, by: 'Luca Bravo', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#e9dcb8', '#5f9a5a', '#2f6a3e', '#1f9fc0'], sun: [80, 56] }
    },
    {
      id: 'yellowstone',
      name: 'Yellowstone',
      place: 'Wyoming, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['satwa', 'gunung'],
      tagline: 'Geiser, mata air panas berwarna, dan bison di padang terbuka.',
      summary: 'Yellowstone adalah taman nasional pertama di dunia, berdiri di atas kaldera gunung api raksasa. Di sini ada lebih banyak geiser daripada di tempat lain di Bumi, termasuk Old Faithful, serta mata air panas Grand Prismatic yang berwarna pelangi. Bison, rusa wapiti, dan kadang beruang serta serigala terlihat di lembahnya.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Semua jalan dibuka. Sebagian besar jalan ditutup untuk mobil dari November sampai April.',
      days: [3, 5],
      gateway: 'Bandara Bozeman (BZN) atau Jackson Hole (JAC)',
      access: 'Perlu sewa mobil. Dari Bozeman sekitar 1,5 jam ke gerbang utara atau barat. Taman Nasional Grand Teton bersebelahan di selatan.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit dua kali, total sekitar 24–28 jam',
      cost: { hemat: 2200000, sedang: 4000000, nyaman: 8500000 },
      highlights: [
        { title: 'Old Faithful', text: 'Geiser yang menyembur kira-kira setiap 60–110 menit, dengan jadwal perkiraan di pusat pengunjung.' },
        { title: 'Grand Prismatic Spring', text: 'Mata air panas terbesar di AS dengan cincin warna biru, hijau, dan jingga.' },
        { title: 'Grand Canyon of the Yellowstone', text: 'Ngarai berbatu kuning dengan air terjun Lower Falls.' },
        { title: 'Lembah Lamar dan Hayden', text: 'Tempat terbaik melihat bison, rusa wapiti, dan serigala pagi atau senja.' }
      ],
      itinerary: [
        'Tiba di Bozeman, berkendara ke West Yellowstone.',
        'Old Faithful dan Upper Geyser Basin, sore ke Grand Prismatic.',
        'Grand Canyon of the Yellowstone dan Lembah Hayden.',
        'Lembah Lamar subuh untuk satwa, Mammoth Hot Springs siang.',
        'Ke selatan lewat Grand Teton, pulang dari Jackson Hole.'
      ],
      tips: [
        'Tetap di jalur papan di area termal; tanahnya rapuh dan airnya bisa membakar.',
        'Jaga jarak minimal 25 meter dari bison dan rusa, dan 100 meter dari beruang dan serigala.',
        'Penginapan di dalam taman cepat habis; pesan berbulan-bulan sebelumnya.'
      ],
      photo: { path: '5/5e/Yellowstone-geyser-trees_%28Unsplash%29.jpg', w: 4886, by: 'Ashley Knedler', license: 'CC0' },
      scene: { type: 'kawah', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#c9b48a', '#8a7a5a', '#4a5a3e', '#3fb0c0'], sun: [80, 56] }
    },
    {
      id: 'florida',
      name: 'Orlando & Miami',
      place: 'Florida, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['pantai', 'kota'],
      tagline: 'Taman hiburan, pantai Art Deco, dan jalan di atas laut ke Key West.',
      summary: 'Florida adalah tujuan liburan keluarga yang klasik. Orlando punya taman hiburan terbesar di dunia, dari Walt Disney World sampai Universal. Tiga jam ke selatan, Miami Beach dikenal dengan bangunan Art Deco dan pantainya, dan dari sana jalan raya di atas laut membentang ke Florida Keys.',
      bestTime: 'November–April',
      bestTimeNote: 'Kering dan hangat. Juni–November musim badai; musim panas sangat lembap dengan hujan sore.',
      days: [6, 8],
      gateway: 'Bandara Orlando (MCO) atau Miami (MIA)',
      access: 'Perlu sewa mobil, kecuali hanya tinggal di kawasan taman hiburan yang punya bus antar-jemput. Orlando–Miami sekitar 3,5 jam dengan mobil atau kereta Brightline.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 2400000, sedang: 4800000, nyaman: 11000000 },
      highlights: [
        { title: 'Walt Disney World', text: 'Empat taman tema Disney di Orlando, masing-masing butuh satu hari.' },
        { title: 'Universal Orlando', text: 'Taman tema film dengan wahana dunia sihir Harry Potter.' },
        { title: 'Miami Beach', text: 'Pantai South Beach dan deretan hotel Art Deco berwarna pastel.' },
        { title: 'Florida Keys', text: 'Jalan raya di atas laut sampai Key West, dan Everglades di tengah perjalanan.' }
      ],
      itinerary: [
        'Tiba di Orlando.',
        'Magic Kingdom seharian.',
        'Universal Studios dan Islands of Adventure.',
        'Satu taman Disney lagi atau Kennedy Space Center.',
        'Ke Miami, sore di South Beach.',
        'Little Havana dan Wynwood Walls.',
        'Ke Key West lewat Seven Mile Bridge.',
        'Everglades dalam perjalanan kembali, lalu pulang.'
      ],
      tips: [
        'Tiket taman hiburan lebih murah dibeli daring dan untuk beberapa hari sekaligus.',
        'Pesan wahana populer lewat aplikasi taman agar tidak antre berjam-jam.',
        'Di musim badai, cek prakiraan cuaca dan pilih tiket yang bisa diubah.'
      ],
      photo: { path: '9/9e/Miami_waterfront_skyline_%28Unsplash%29.jpg', w: 5923, by: 'Gaetano Cessati', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#f0e2c0', '#6fa87a', '#3f7a4e', '#2fb0c4'], sun: [300, 56] }
    },
    {
      id: 'washington-dc',
      name: 'Washington, D.C.',
      place: 'Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      categories: ['budaya', 'kota'],
      tagline: 'Monumen nasional dan museum kelas dunia yang gratis.',
      summary: 'Ibu kota Amerika Serikat tertata di sekitar National Mall, taman panjang yang diapit Gedung Capitol, Monumen Washington, dan Lincoln Memorial. Di sepanjangnya berdiri museum-museum Smithsonian, dari antariksa sampai sejarah alam, dan semuanya bisa dimasuki tanpa tiket.',
      bestTime: 'Akhir Maret–Mei, September–Oktober',
      bestTimeNote: 'Akhir Maret–awal April bunga sakura mekar di Tidal Basin. Musim panas panas dan lembap.',
      days: [3, 4],
      gateway: 'Bandara Dulles (IAD) atau Reagan National (DCA)',
      access: 'Metro dari kedua bandara ke pusat kota. Kawasan monumen cukup dijelajahi dengan berjalan kaki, sepeda sewaan, atau bus Circulator.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 2400000, sedang: 4500000, nyaman: 9500000 },
      highlights: [
        { title: 'National Mall', text: 'Lincoln Memorial, Monumen Washington, dan kolam pantul di antaranya.' },
        { title: 'Museum Smithsonian', text: 'Museum Udara dan Antariksa, Sejarah Alam, dan Sejarah Afrika-Amerika, semuanya gratis.' },
        { title: 'Gedung Capitol', text: 'Tur gedung parlemen dengan kubahnya, bisa dipesan gratis.' },
        { title: 'Georgetown', text: 'Kawasan tua dengan rumah bata, kanal, dan tepi Sungai Potomac.' }
      ],
      itinerary: [
        'Tiba, malam berkeliling monumen yang diterangi lampu.',
        'Gedung Capitol dan Library of Congress, sore di museum Smithsonian.',
        'Dua museum Smithsonian lagi, sore di Georgetown.',
        'Pemakaman Nasional Arlington, lalu pulang.'
      ],
      tips: [
        'Tur Capitol dan beberapa museum populer butuh tiket masuk berjam gratis; pesan daring.',
        'Berjalan di National Mall jauh lebih panjang dari kelihatannya; pakai sepatu nyaman.',
        'Washington cocok digabung dengan New York, sekitar 3 jam dengan kereta.'
      ],
      photo: { path: '0/09/Washington_Monument_and_the_National_Mall.jpg', w: 4608, by: 'Kurt Kaiser', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#a9c8e6', '#e6eff6', '#fff4de', '#d6d4cc', '#9a9a94', '#6a6a66', '#6f9ab0'], sun: [300, 64], water: true }
    },
    {
      id: 'vancouver',
      name: 'Vancouver & Whistler',
      place: 'British Columbia, Kanada',
      country: 'Kanada',
      region: 'amerika-utara',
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
      scene: { type: 'havana', palette: ['#8fcde8', '#e4f4f6', '#fff4d8', '#f2c46a', '#e8806a', '#5fa8c8', '#2f9fbf'], sun: [80, 56], car: false }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
