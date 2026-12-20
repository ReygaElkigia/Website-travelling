/* Destinasi di Amerika Serikat. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var USA = 'Perlu visa turis Amerika Serikat (B1/B2) yang diajukan sebelum berangkat, termasuk wawancara di kedutaan atau konsulat AS.';

  TRAVEL.add([
    {
      id: 'new-york',
      name: 'New York',
      place: 'Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [40.7580, -73.9855],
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
      coords: [37.7955, -122.3937],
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
      coords: [36.0570, -112.1401],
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
      id: 'los-angeles',
      name: 'Los Angeles',
      place: 'California, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [34.0522, -118.2437],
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
      coords: [21.2793, -157.8292],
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
      coords: [44.4605, -110.8281],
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
      coords: [25.7907, -80.1300],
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
      coords: [38.8899, -77.0091],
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
      id: 'chicago',
      name: 'Chicago',
      place: 'Illinois, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [41.8781, -87.6298],
      categories: ['kota', 'budaya'],
      tagline: 'Kota gedung pencakar langit pertama, arsitektur di tepi sungai, dan danau seluas laut.',
      summary: 'Chicago adalah tempat lahirnya gedung pencakar langit, dan tur perahu arsitektur di Sungai Chicago adalah cara terbaik melihat karya-karya terkenal di sepanjang tepinya. Millennium Park dengan patung Cloud Gate yang mengilap, Art Institute dengan koleksi impresionisnya, dan pantai di tepi Danau Michigan membuat kota ini nyaman dijelajahi, terutama di musim panas.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim panas hangat dengan banyak festival. Musim dingin sangat dingin dan berangin.',
      days: [3, 4],
      gateway: 'Bandara O’Hare (ORD)',
      access: 'Kereta L jalur biru dari O’Hare ke pusat kota sekitar 45 menit. Kereta L dan bus menjangkau sebagian besar tempat wisata.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 20–24 jam',
      cost: { hemat: 2300000, sedang: 4200000, nyaman: 9000000 },
      highlights: [
        { title: 'Tur perahu arsitektur', text: 'Menyusuri Sungai Chicago sambil mendengar kisah gedung-gedungnya.' },
        { title: 'Millennium Park', text: 'Cloud Gate, air mancur wajah, dan konser gratis di musim panas.' },
        { title: 'Skydeck Willis Tower', text: 'Kotak kaca yang menjorok dari lantai 103.' },
        { title: 'Art Institute of Chicago', text: 'Koleksi seni kelas dunia, termasuk karya Seurat dan Hopper.' }
      ],
      itinerary: [
        'Tiba, Millennium Park dan Riverwalk.',
        'Tur perahu arsitektur dan Art Institute.',
        'Willis Tower, Navy Pier, dan pantai Danau Michigan.',
        'Deep-dish pizza dan pulang.'
      ],
      tips: [
        'Tur perahu arsitektur Chicago Architecture Center paling direkomendasikan.',
        'CityPASS menghemat biaya beberapa atraksi utama.',
        'Bawa jaket bahkan di musim panas; angin dari danau bisa dingin.'
      ],
      photo: { path: '7/72/Chicago_at_sunset_from_Willis_Tower.jpg', w: 5760, by: 'Kevin Young', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#8fb8de', '#dbe8f2', '#fff3da', '#a7b4c6', '#4d5d74', '#2f3c52', '#3f7fb0'], sun: [300, 60], water: true }
    },
    {
      id: 'las-vegas',
      name: 'Las Vegas',
      place: 'Nevada, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [36.1147, -115.1728],
      categories: ['kota', 'gurun'],
      tagline: 'Kota lampu di tengah gurun, pertunjukan besar, dan gerbang ke taman nasional.',
      summary: 'Las Vegas adalah kota hiburan di tengah Gurun Mojave dengan hotel-hotel raksasa bertema di sepanjang The Strip, air mancur Bellagio yang menari, dan pertunjukan kelas dunia. Di luar kasino, kota ini adalah basis yang praktis untuk Grand Canyon, Taman Nasional Zion, Lembah Api, dan Bendungan Hoover.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Hangat dan nyaman. Juni–Agustus sangat panas, bisa di atas 40°C.',
      days: [2, 4],
      gateway: 'Bandara Harry Reid (LAS)',
      access: 'Taksi atau rideshare dari bandara ke The Strip sekitar 15 menit. Monorail dan bus Deuce di sepanjang The Strip; sewa mobil untuk taman nasional.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 20–24 jam',
      cost: { hemat: 2200000, sedang: 4000000, nyaman: 9000000 },
      highlights: [
        { title: 'The Strip malam hari', text: 'Hotel bertema, air mancur Bellagio, dan lampu neon.' },
        { title: 'Valley of Fire', text: 'Batu pasir merah menyala satu jam dari kota.' },
        { title: 'Bendungan Hoover', text: 'Bendungan beton raksasa di Sungai Colorado.' },
        { title: 'Pertunjukan', text: 'Sirkus, sulap, dan konser dari artis dunia.' }
      ],
      itinerary: [
        'Tiba, The Strip dan air mancur Bellagio.',
        'Valley of Fire dan Bendungan Hoover.',
        'Perjalanan sehari ke Grand Canyon West atau Zion.',
        'Pulang.'
      ],
      tips: [
        'Hotel sering mengenakan resort fee tambahan per malam.',
        'Banyak minum air saat ke gurun dan jangan mendaki siang hari di musim panas.',
        'Wisata kasino tidak wajib; banyak hiburan keluarga dan alam.'
      ],
      photo: { path: '6/69/The_Strip_%2844239202551%29.jpg', w: 5472, by: 'Daniel Lobo', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f6b98a', '#fde4c8', '#fff2d6', '#d9a46a', '#8a5a6a', '#4a3a4a', '#c8865a'], sun: [300, 70] }
    },
    {
      id: 'yosemite',
      name: 'Yosemite',
      place: 'California, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [37.7456, -119.5936],
      categories: ['gunung', 'satwa'],
      tagline: 'Dinding granit raksasa, air terjun tertinggi Amerika Utara, dan pohon sequoia raksasa.',
      summary: 'Taman Nasional Yosemite di Pegunungan Sierra Nevada adalah lembah glasial yang diapit dinding granit El Capitan dan Half Dome. Air Terjun Yosemite, salah satu yang tertinggi di dunia, mengalir deras di musim semi, padang rumput lembah dihuni rusa, dan hutan Mariposa Grove menyimpan pohon sequoia raksasa berusia ribuan tahun.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Air terjun paling deras di akhir musim semi. Jalan Tioga dan Glacier Point biasanya tutup November–Mei karena salju.',
      days: [2, 3],
      gateway: 'Bandara San Francisco (SFO) atau Fresno (FAT)',
      access: 'Mobil dari San Francisco sekitar 4 jam. Bus YARTS dari Merced. Di dalam lembah ada bus antar-jemput gratis.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 2300000, sedang: 4200000, nyaman: 9000000 },
      highlights: [
        { title: 'Tunnel View', text: 'Pemandangan klasik El Capitan, Bridalveil Fall, dan Half Dome.' },
        { title: 'Air Terjun Yosemite', text: 'Air terjun bertingkat setinggi 739 m.' },
        { title: 'Glacier Point', text: 'Titik pandang di atas lembah dengan Half Dome di depan.' },
        { title: 'Mariposa Grove', text: 'Ratusan sequoia raksasa, termasuk Grizzly Giant.' }
      ],
      itinerary: [
        'Perjalanan dari San Francisco, Tunnel View dan lembah.',
        'Mist Trail ke Vernal Fall, Glacier Point saat senja.',
        'Mariposa Grove, lalu kembali.'
      ],
      tips: [
        'Di musim ramai, masuk dengan kendaraan mungkin perlu reservasi; cek situs NPS.',
        'Simpan makanan di loker antiberuang; beruang hitam aktif di taman.',
        'Penginapan di dalam taman habis berbulan-bulan sebelumnya.'
      ],
      photo: { path: 'd/d5/Green_Yosemite_floor_%28Unsplash%29.jpg', w: 4000, by: 'Preston Pownell', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#9fc6e4', '#e6f0f6', '#fff4dc', '#c9c6be', '#6f8a5a', '#3f5a3a', '#8fb0b8'], sun: [300, 56], chalet: false }
    },
    {
      id: 'new-orleans',
      name: 'New Orleans',
      place: 'Louisiana, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [29.9511, -90.0715],
      categories: ['kota', 'budaya'],
      tagline: 'Kota jazz, balkon besi tempa, dan masakan Kreol yang kaya rasa.',
      summary: 'New Orleans adalah kota paling unik di Amerika Serikat, perpaduan budaya Prancis, Spanyol, Afrika, dan Karibia. French Quarter punya rumah berbalkon besi tempa, musik jazz terdengar dari jalanan dan klub di Frenchmen Street, dan masakan Kreol serta Cajun seperti gumbo, jambalaya, dan beignet terkenal di seluruh negeri. Mardi Gras setiap Februari atau Maret adalah pesta terbesarnya.',
      bestTime: 'Februari–Mei, Oktober–November',
      bestTimeNote: 'Hangat dan banyak festival. Juni–September panas, lembap, dan musim badai.',
      days: [3, 4],
      gateway: 'Bandara Louis Armstrong New Orleans (MSY)',
      access: 'Taksi dari bandara ke French Quarter sekitar 25 menit. Trem St. Charles dan berjalan kaki cukup untuk pusat kota.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 2200000, sedang: 4000000, nyaman: 8500000 },
      highlights: [
        { title: 'French Quarter', text: 'Jackson Square, Katedral St. Louis, dan rumah berbalkon.' },
        { title: 'Jazz di Frenchmen Street', text: 'Klub-klub kecil dengan musik langsung setiap malam.' },
        { title: 'Trem St. Charles', text: 'Trem tua melewati rumah-rumah besar di Garden District.' },
        { title: 'Rawa bayou', text: 'Tur perahu rawa dengan buaya dan pohon cemara berlumut.' }
      ],
      itinerary: [
        'Tiba, French Quarter dan beignet di Café du Monde.',
        'Garden District dengan trem, malam di Frenchmen Street.',
        'Tur rawa dan Museum Perang Dunia II.',
        'Pulang.'
      ],
      tips: [
        'Banyak masakan Kreol memakai babi; gumbo seafood dan jambalaya ayam juga umum.',
        'Hati-hati di jalanan sepi pada malam hari; tetap di kawasan ramai.',
        'Pesan hotel jauh hari untuk Mardi Gras dan Jazz Fest.'
      ],
      photo: { path: '9/9d/Aerial_photograph_of_Jackson_Square%2C_New_Orleans%2C_Louisiana.jpg', w: 3872, by: 'Mark Westguard', license: 'CC0' },
      scene: { type: 'havana', palette: ['#f6c29a', '#fde2c8', '#fff2d6', '#e8b48a', '#7fa38a', '#5a3a2a', '#c8865a'], sun: [300, 64], car: false }
    },
    {
      id: 'boston',
      name: 'Boston',
      place: 'Massachusetts, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [42.3601, -71.0589],
      categories: ['kota', 'budaya'],
      tagline: 'Kota sejarah revolusi Amerika, rumah bata merah, dan kampus Harvard.',
      summary: 'Boston adalah salah satu kota tertua di Amerika Serikat dan tempat lahirnya Revolusi Amerika. Freedom Trail, garis bata merah sepanjang 4 km, menghubungkan 16 situs bersejarah, Beacon Hill punya jalan berbatu dan rumah bata, dan Cambridge di seberang sungai adalah rumah Harvard serta MIT. Lobster roll dan clam chowder adalah makanan khasnya.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Musim gugur dengan daun merah di New England sangat indah. Musim dingin bersalju dan dingin.',
      days: [2, 3],
      gateway: 'Bandara Logan (BOS)',
      access: 'Silver Line atau kereta T dari bandara ke pusat kota sekitar 20 menit. Kereta Amtrak dari New York sekitar 4 jam.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 20–24 jam',
      cost: { hemat: 2500000, sedang: 4500000, nyaman: 9500000 },
      highlights: [
        { title: 'Freedom Trail', text: 'Jalur bersejarah dari Boston Common ke kapal USS Constitution.' },
        { title: 'Harvard dan MIT', text: 'Kampus terkenal di Cambridge dengan museum terbuka.' },
        { title: 'Beacon Hill', text: 'Jalan berbatu dengan lampu gas dan rumah bata.' },
        { title: 'Quincy Market', text: 'Pasar bersejarah dengan clam chowder dan lobster roll.' }
      ],
      itinerary: [
        'Tiba, Boston Common dan Beacon Hill.',
        'Freedom Trail dan Quincy Market.',
        'Harvard dan MIT, lalu pulang atau lanjut ke New York.'
      ],
      tips: [
        'Kartu CharlieCard menghemat ongkos kereta T.',
        'Musim gugur ramai wisatawan daun; pesan hotel lebih awal.',
        'Boston mudah digabung dengan New York lewat kereta.'
      ],
      photo: { path: 'f/fe/2010_BowdoinSt_Boston2.jpg', w: 3648, by: 'M2545', license: 'Domain publik' },
      scene: { type: 'skyline', palette: ['#b7c3cf', '#e6e9ec', '#fff3de', '#b8604a', '#6b6f7a', '#3f434d', '#6f8394'], sun: [80, 64], water: true }
    },
    {
      id: 'seattle',
      name: 'Seattle',
      place: 'Washington, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [47.6062, -122.3321],
      categories: ['kota', 'gunung'],
      tagline: 'Space Needle, pasar ikan legendaris, dan gunung bersalju di cakrawala.',
      summary: 'Seattle adalah kota hijau di Pacific Northwest yang dikelilingi air dan pegunungan, dengan Gunung Rainier bersalju menjulang di kejauhan. Pike Place Market terkenal dengan pedagang ikan yang melempar ikan, Space Needle memberi pemandangan kota, dan budaya kopinya melahirkan banyak kedai terkenal. Taman nasional Rainier dan Olympic bisa dicapai dalam beberapa jam.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim panas kering dan cerah. Oktober–April sering gerimis dan mendung.',
      days: [3, 4],
      gateway: 'Bandara Seattle-Tacoma (SEA)',
      access: 'Kereta Link Light Rail dari bandara ke pusat kota sekitar 40 menit. Mobil untuk ke Gunung Rainier sekitar 2,5 jam.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 2400000, sedang: 4300000, nyaman: 9000000 },
      highlights: [
        { title: 'Pike Place Market', text: 'Pasar tepi laut dengan ikan, bunga, dan kedai makanan.' },
        { title: 'Space Needle', text: 'Menara ikonik dengan lantai kaca berputar.' },
        { title: 'Gunung Rainier', text: 'Gunung api bersalju dengan padang bunga liar di musim panas.' },
        { title: 'Feri Teluk Puget', text: 'Feri ke Pulau Bainbridge dengan pemandangan kota.' }
      ],
      itinerary: [
        'Tiba, Pike Place Market dan tepi laut.',
        'Space Needle, Chihuly Garden, dan feri Bainbridge.',
        'Taman Nasional Gunung Rainier.',
        'Pulang atau lanjut ke Vancouver.'
      ],
      tips: [
        'Seattle punya banyak restoran Asia, termasuk halal.',
        'Bawa jaket hujan ringan di luar musim panas.',
        'Vancouver di Kanada hanya 3–4 jam, tetapi butuh visa Kanada.'
      ],
      photo: { path: '4/45/Pike_Place_Market_sign_and_downtown_towers_from_a_rooftop%2C_Seattle.jpg', w: 3932, by: 'Z3lvs', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fb8d6', '#e2eaf2', '#fff4e0', '#e8eef4', '#4d5d74', '#2f3c52', '#4f7fa8'], sun: [80, 56], water: true }
    },
    {
      id: 'zion-bryce',
      name: 'Zion & Bryce Canyon',
      place: 'Utah, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [37.2982, -113.0263],
      categories: ['gunung', 'gurun'],
      tagline: 'Ngarai batu merah setinggi ratusan meter dan hutan menara batu jingga.',
      summary: 'Taman Nasional Zion di Utah selatan adalah ngarai sempit dengan dinding batu pasir merah dan krem yang menjulang. Jalur Angels Landing menyusuri punggung batu yang curam, dan The Narrows mengajak berjalan di dalam sungai di antara tebing. Dua jam ke timur laut, Bryce Canyon dipenuhi ribuan hoodoo, menara batu jingga yang menyala saat matahari terbit.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Hangat dan nyaman. Musim panas sangat panas di Zion; Bryce lebih tinggi dan sejuk, bersalju di musim dingin.',
      days: [3, 4],
      gateway: 'Bandara Harry Reid, Las Vegas (LAS)',
      access: 'Mobil dari Las Vegas ke Zion sekitar 2,5 jam, lalu ke Bryce sekitar 2 jam. Di Zion, bus taman wajib di jalan ngarai utama.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit ke Las Vegas, total sekitar 20–24 jam',
      cost: { hemat: 2200000, sedang: 4000000, nyaman: 8500000 },
      highlights: [
        { title: 'The Narrows', text: 'Berjalan di sungai di antara tebing setinggi ratusan meter.' },
        { title: 'Angels Landing', text: 'Pendakian menantang di punggung batu dengan rantai pegangan.' },
        { title: 'Bryce Amphitheater', text: 'Ribuan hoodoo jingga dilihat dari Sunrise dan Sunset Point.' },
        { title: 'Navajo Loop', text: 'Jalur menurun di antara menara batu Bryce.' }
      ],
      itinerary: [
        'Perjalanan dari Las Vegas ke Zion, Riverside Walk.',
        'The Narrows atau Angels Landing.',
        'Ke Bryce Canyon, Navajo Loop dan matahari terbenam.',
        'Matahari terbit di Bryce, kembali ke Las Vegas.'
      ],
      tips: [
        'Angels Landing perlu izin lotre; ajukan daring.',
        'The Narrows ditutup saat debit sungai tinggi atau risiko banjir bandang.',
        'America the Beautiful Pass hemat bila mengunjungi beberapa taman nasional.'
      ],
      photo: { path: 'c/cb/Canyon_Overlook_Trail_%285946832741%29.jpg', w: 1600, by: 'ZionNPS', license: 'Domain publik' },
      scene: { type: 'canyon', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e0904a', '#c06a3a', '#8a4a2a', '#d9a46a'], sun: [300, 56] }
    },
    {
      id: 'arches-moab',
      name: 'Arches & Moab',
      place: 'Utah, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [38.7331, -109.5925],
      categories: ['gurun', 'gunung'],
      tagline: 'Lebih dari 2.000 lengkung batu alami dan ngarai di atas Sungai Colorado.',
      summary: 'Taman Nasional Arches di dekat kota Moab punya lebih dari 2.000 lengkung batu pasir alami, termasuk Delicate Arch yang menjadi simbol Utah. Di sebelahnya, Canyonlands menawarkan pemandangan ngarai berlapis di atas Sungai Colorado dan Green River, dengan Mesa Arch yang membingkai matahari terbit. Moab sendiri adalah basis untuk bersepeda gunung, arung jeram, dan jip.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Hangat dan cerah. Musim panas sangat panas; musim dingin sepi dan kadang bersalju.',
      days: [2, 3],
      gateway: 'Bandara Canyonlands Field, Moab (CNY) atau Salt Lake City (SLC)',
      access: 'Mobil dari Salt Lake City sekitar 4 jam, atau dari Las Vegas sekitar 6,5 jam. Mobil wajib untuk menjelajah taman.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 22–26 jam',
      cost: { hemat: 2200000, sedang: 4000000, nyaman: 8500000 },
      highlights: [
        { title: 'Delicate Arch', text: 'Lengkung batu ikonik yang dicapai dengan pendakian 5 km.' },
        { title: 'Windows dan Double Arch', text: 'Lengkung-lengkung besar dekat jalan, mudah dijangkau.' },
        { title: 'Mesa Arch, Canyonlands', text: 'Lengkung yang membingkai matahari terbit di atas ngarai.' },
        { title: 'Dead Horse Point', text: 'Titik pandang lekukan Sungai Colorado.' }
      ],
      itinerary: [
        'Tiba di Moab, Windows dan Double Arch.',
        'Delicate Arch pagi, Canyonlands sore.',
        'Mesa Arch saat fajar dan Dead Horse Point, lalu lanjut.'
      ],
      tips: [
        'Masuk Arches di musim ramai perlu reservasi waktu; cek situs NPS.',
        'Bawa air minimal 3 liter per orang untuk pendakian.',
        'Moab dan Arches mudah digabung dengan Monument Valley dan Antelope Canyon.'
      ],
      photo: { path: '7/7a/Arches_National_Park_-_HCP_-_November_10%2C_2022_-_050.jpg', w: 4032, by: 'Vulturesong', license: 'CC0' },
      scene: { type: 'canyon', palette: ['#9cc4e2', '#e4eff6', '#fff2d8', '#d9804a', '#b85a32', '#7a3a22', '#e0a06a'], sun: [80, 56] }
    },
    {
      id: 'antelope-canyon',
      name: 'Antelope Canyon & Monument Valley',
      place: 'Arizona & Utah, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [36.8619, -111.3743],
      categories: ['gurun', 'budaya'],
      tagline: 'Ngarai celah bercahaya di tanah Navajo dan menara batu Wild West.',
      summary: 'Antelope Canyon di dekat Page, Arizona, adalah ngarai celah yang dibentuk banjir, dengan dinding batu pasir berlekuk yang menyala jingga dan ungu saat cahaya masuk dari atas. Horseshoe Bend, lekukan Sungai Colorado berbentuk tapal kuda, ada di dekatnya. Dua jam ke timur, Monument Valley dengan menara-menara batu merahnya adalah latar film koboi klasik, semuanya di tanah Bangsa Navajo.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Berkas cahaya di Antelope Canyon paling terlihat sekitar tengah hari dari April hingga September.',
      days: [2, 3],
      gateway: 'Bandara Page (PGA) atau Las Vegas (LAS)',
      access: 'Mobil dari Las Vegas ke Page sekitar 4,5 jam, lalu ke Monument Valley sekitar 2 jam. Antelope Canyon hanya bisa dimasuki dengan tur pemandu Navajo.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit ke Las Vegas atau Phoenix, total sekitar 20–24 jam',
      cost: { hemat: 2300000, sedang: 4200000, nyaman: 9000000 },
      highlights: [
        { title: 'Upper dan Lower Antelope Canyon', text: 'Ngarai celah berdinding gelombang yang bercahaya.' },
        { title: 'Horseshoe Bend', text: 'Lekukan Sungai Colorado dari tebing setinggi 300 m.' },
        { title: 'Monument Valley', text: 'Menara batu merah di Navajo Tribal Park, dijelajahi dengan tur jip.' },
        { title: 'Danau Powell', text: 'Danau biru di antara tebing batu merah.' }
      ],
      itinerary: [
        'Perjalanan ke Page, Horseshoe Bend saat senja.',
        'Tur Antelope Canyon, lalu ke Monument Valley.',
        'Matahari terbit dan tur jip Monument Valley, lalu lanjut.'
      ],
      tips: [
        'Tur Antelope Canyon harus dipesan jauh hari, terutama jam tengah hari.',
        'Arizona tidak memakai waktu musim panas, tetapi Bangsa Navajo memakainya; cek jam tur.',
        'Hormati aturan Navajo: jangan memotret warga tanpa izin.'
      ],
      photo: { path: '9/95/Lower_Antelope_Canyon_November_2018_017.jpg', w: 5000, by: 'King of Hearts', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'canyon', palette: ['#9cc4e2', '#e4eff6', '#fff2d8', '#e8904a', '#c86a3a', '#8a4a32', '#d98a5a'], sun: [300, 56] }
    },
    {
      id: 'alaska',
      name: 'Alaska',
      place: 'Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [63.1148, -151.1926],
      categories: ['gunung', 'satwa', 'laut'],
      tagline: 'Puncak tertinggi Amerika Utara, gletser yang runtuh ke laut, dan beruang grizzly.',
      summary: 'Alaska adalah negara bagian terbesar Amerika Serikat dan salah satu kawasan liar terakhir di dunia. Taman Nasional Denali punya puncak tertinggi Amerika Utara dan satwa seperti grizzly, rusa besar, dan karibu, sementara kapal di Kenai Fjords dan Glacier Bay mendekati gletser yang runtuh ke laut serta paus bungkuk. Di musim dingin, aurora menari di langit Fairbanks.',
      bestTime: 'Juni–Agustus, Februari–Maret',
      bestTimeNote: 'Musim panas dengan siang hampir 20 jam untuk satwa dan gletser. Akhir musim dingin untuk aurora.',
      days: [6, 8],
      gateway: 'Bandara Ted Stevens Anchorage (ANC)',
      access: 'Kereta Alaska Railroad dari Anchorage ke Denali sekitar 8 jam dan ke Seward sekitar 4 jam. Sewa mobil atau ikut tur; di Denali, jalan taman dilalui bus taman.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit lewat Seattle atau kota lain, total sekitar 22–28 jam',
      cost: { hemat: 3000000, sedang: 5500000, nyaman: 12000000 },
      highlights: [
        { title: 'Taman Nasional Denali', text: 'Bus taman ke pedalaman untuk melihat grizzly dan gunung Denali.' },
        { title: 'Kenai Fjords', text: 'Kapal ke gletser, paus, berang-berang laut, dan puffin.' },
        { title: 'Kereta Alaska Railroad', text: 'Kereta panorama melintasi lembah dan gletser.' },
        { title: 'Aurora di Fairbanks', text: 'Cahaya utara di langit musim dingin.' }
      ],
      itinerary: [
        'Tiba di Anchorage.',
        'Kereta ke Seward, kapal Kenai Fjords.',
        'Kembali ke Anchorage, Jalan Seward Highway.',
        'Kereta ke Denali.',
        'Bus taman Denali seharian.',
        'Denali atau Talkeetna.',
        'Kembali ke Anchorage dan pulang.'
      ],
      tips: [
        'Pesan penginapan dan kereta musim panas berbulan-bulan sebelumnya.',
        'Gunung Denali sering tertutup awan; hanya terlihat jelas sekitar sepertiga waktu.',
        'Bawa pakaian berlapis dan obat nyamuk untuk musim panas.'
      ],
      photo: { path: '6/6b/A_view_of_Denali_from_Stony_Dome%2C_about_35_miles_away._%28f5e006e8-864d-42d9-8a8f-6f659b5d157a%29.jpg', w: 6000, by: 'Mary Lewandowski', license: 'Domain publik' },
      scene: { type: 'fjord', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#e8eef4', '#5f7a6a', '#2f4a42', '#3f7fa8'], sun: [300, 50] }
    },
    {
      id: 'san-diego',
      name: 'San Diego',
      place: 'California, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [32.7157, -117.1611],
      categories: ['pantai', 'kota', 'satwa'],
      tagline: 'Cuaca terbaik Amerika, singa laut di pantai, dan kebun binatang terkenal di dunia.',
      summary: 'San Diego di ujung selatan California punya cuaca hangat dan cerah hampir sepanjang tahun. Balboa Park dengan museum dan Kebun Binatang San Diego yang terkenal, singa laut dan anjing laut di La Jolla Cove, kapal induk USS Midway yang menjadi museum, dan pantai-pantai selancar membuat kota ini santai dan cocok untuk keluarga.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Suhu nyaman sepanjang tahun. Mei–Juni sering berawan pagi hari ("June Gloom").',
      days: [3, 4],
      gateway: 'Bandara San Diego (SAN)',
      access: 'Bandara hanya 10 menit dari pusat kota. Trem San Diego Trolley dan bus; mobil memudahkan ke La Jolla.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 2300000, sedang: 4200000, nyaman: 9000000 },
      highlights: [
        { title: 'La Jolla Cove', text: 'Singa laut dan anjing laut berjemur di batu dan pantai.' },
        { title: 'Kebun Binatang San Diego', text: 'Kebun binatang luas di Balboa Park.' },
        { title: 'USS Midway', text: 'Kapal induk museum dengan pesawat di dek.' },
        { title: 'Coronado', text: 'Pantai pasir lebar dan Hotel del Coronado yang bersejarah.' }
      ],
      itinerary: [
        'Tiba, Gaslamp Quarter dan tepi laut.',
        'Balboa Park dan kebun binatang.',
        'La Jolla Cove dan Torrey Pines.',
        'USS Midway dan Coronado, lalu pulang.'
      ],
      tips: [
        'Jaga jarak dari singa laut; mereka bisa agresif.',
        'Old Town San Diego punya banyak restoran Meksiko.',
        'San Diego mudah digabung dengan Los Angeles lewat kereta Pacific Surfliner.'
      ],
      photo: { path: 'a/a1/La_Jolla_Cove_2020.jpg', w: 4032, by: 'Mollymcc', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8d8b0', '#b8a88a', '#5a7a5a', '#2f8fc4'], sun: [300, 60] }
    },
    {
      id: 'big-sur',
      name: 'Big Sur & Pantai California',
      place: 'California, Amerika Serikat',
      country: 'Amerika Serikat',
      region: 'amerika-utara',
      coords: [36.2704, -121.8081],
      categories: ['pantai', 'gunung'],
      tagline: 'Jalan pesisir paling indah di Amerika, tebing di atas Pasifik, dan hutan redwood.',
      summary: 'Highway 1 di sepanjang pantai California adalah salah satu jalan paling indah di dunia. Di Big Sur, jalan menempel di tebing di atas Samudra Pasifik, melewati Jembatan Bixby, air terjun McWay yang jatuh ke pantai, dan hutan redwood. Monterey dengan akuarium terkenal, desa Carmel-by-the-Sea, dan pantai-pantai yang dihuni anjing laut gajah melengkapi perjalanan antara San Francisco dan Los Angeles.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Cerah dan tidak berkabut. Musim panas sering berkabut di pagi hari; musim dingin bisa ada longsor yang menutup jalan.',
      days: [2, 4],
      gateway: 'Bandara San Francisco (SFO) atau Los Angeles (LAX)',
      access: 'Mobil dari San Francisco ke Monterey sekitar 2 jam, lalu Big Sur sekitar 1 jam. Tidak ada transportasi umum yang memadai di Big Sur.',
      visa: USA,
      currency: 'Dolar Amerika Serikat (USD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 2400000, sedang: 4400000, nyaman: 9500000 },
      highlights: [
        { title: 'Jembatan Bixby', text: 'Jembatan beton melengkung di atas ngarai di tepi laut.' },
        { title: 'McWay Falls', text: 'Air terjun yang jatuh langsung ke teluk berpasir.' },
        { title: 'Akuarium Teluk Monterey', text: 'Hutan kelp raksasa dan berang-berang laut.' },
        { title: 'Anjing laut gajah Piedras Blancas', text: 'Ratusan anjing laut gajah di pantai.' }
      ],
      itinerary: [
        'Dari San Francisco ke Monterey, akuarium dan Cannery Row.',
        'Carmel, 17-Mile Drive, dan Big Sur.',
        'McWay Falls, Piedras Blancas, dan Hearst Castle.',
        'Lanjut ke Los Angeles.'
      ],
      tips: [
        'Cek status Highway 1 sebelum berangkat; longsor sering menutup sebagian jalan.',
        'Isi bensin sebelum masuk Big Sur; pom bensin langka dan mahal.',
        'Sinyal ponsel lemah; unduh peta luring.'
      ],
      photo: { path: 'd/dc/Beachside_Bridge_%28Unsplash%29.jpg', w: 3861, by: 'James Besser', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#c8b89a', '#5f7a5a', '#3a4a36', '#2f7fa8'], sun: [300, 56], palms: false }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
