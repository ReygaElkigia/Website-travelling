/* Destinasi di Benua Afrika dan kepulauan Samudra Hindia.
 * visa: ketentuan umum untuk pemegang paspor Indonesia. Untuk negara yang aturannya belum pasti,
 * teks mengarahkan pembaca ke kedutaan, bukan menebak aturannya.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  function ask(country) {
    return 'Ketentuan visa untuk paspor Indonesia sebaiknya dipastikan langsung ke Kedutaan ' + country + ' sebelum memesan tiket.';
  }
  var EGYPT = 'Bisa mengajukan e-Visa turis lewat portal resmi pemerintah Mesir sebelum berangkat. Cek aturan terbaru, termasuk pilihan visa saat tiba.';
  var TANZANIA = 'Perlu visa Tanzania; ajukan e-Visa lewat portal resmi imigrasi Tanzania beberapa minggu sebelum berangkat. Cek aturan terbaru.';

  TRAVEL.add([
    {
      id: 'marrakech',
      name: 'Marrakech',
      place: 'Maroko',
      country: 'Maroko',
      region: 'afrika-utara',
      categories: ['kota', 'budaya'],
      tagline: 'Pasar labirin, riad bertaman, dan alun-alun yang hidup sampai malam.',
      summary: 'Marrakech adalah kota merah di kaki Pegunungan Atlas. Medinanya yang berdinding penuh lorong pasar (souk), riad dengan taman di tengahnya, dan alun-alun Jemaa el-Fnaa yang berubah menjadi pasar makanan raksasa setiap senja.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus bisa di atas 40°C.',
      days: [3, 4],
      gateway: 'Bandara Marrakech Menara (RAK)',
      access: 'Taksi atau bus bandara ke medina sekitar 20 menit. Di dalam medina, jalan kaki; banyak lorong terlalu sempit untuk mobil.',
      visa: ask('Maroko'),
      currency: 'Dirham Maroko (MAD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 4000000 },
      highlights: [
        { title: 'Jemaa el-Fnaa', text: 'Alun-alun dengan penjual jus, pemusik, dan warung makan yang ramai setiap malam.' },
        { title: 'Souk', text: 'Lorong pasar karpet, lampu, rempah, dan kerajinan kulit.' },
        { title: 'Jardin Majorelle', text: 'Taman kaktus dan vila berwarna biru terang.' },
        { title: 'Istana Bahia', text: 'Istana abad ke-19 dengan ukiran kayu dan ubin zellige.' }
      ],
      itinerary: [
        'Tiba, malam di Jemaa el-Fnaa.',
        'Souk, Masjid Koutoubia (dari luar), Istana Bahia, Makam Saadian.',
        'Jardin Majorelle, hammam tradisional, makan malam di atap riad.',
        'Perjalanan sehari ke Pegunungan Atlas atau Lembah Ourika, lalu pulang.'
      ],
      tips: [
        'Tawar harga di souk; harga awal bisa dua sampai tiga kali harga wajar.',
        'Tolak dengan sopan orang yang menawarkan jadi penunjuk jalan tanpa diminta.',
        'Masjid di Maroko umumnya tertutup bagi pengunjung non-Muslim; Masjid Hassan II di Casablanca pengecualiannya.'
      ],
      photo: { path: 'f/f8/Marrakesh%2C_Morocco_%28Unsplash_bnXUaEq9xYQ%29.jpg', w: 4256, by: 'Florian Bernhardt', license: 'CC0' },
      scene: { type: 'medina', palette: ['#9cc6e6', '#f2e6d4', '#fff2d6', '#e9eef4', '#c9764f', '#9a4f33', '#5f7f4a'], sun: [320, 54] }
    },
    {
      id: 'sahara-merzouga',
      name: 'Gurun Sahara, Merzouga',
      place: 'Maroko',
      country: 'Maroko',
      region: 'afrika-utara',
      categories: ['gurun', 'budaya'],
      tagline: 'Naik unta ke bukit pasir jingga dan bermalam di tenda Berber.',
      summary: 'Erg Chebbi di dekat desa Merzouga adalah lautan bukit pasir yang tingginya bisa sekitar 150 m. Perjalanan ke sana dari Marrakech melewati celah Pegunungan Atlas, kota benteng Aït Benhaddou, dan ngarai Todra.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Siang hangat, malam dingin. Musim panas terlalu terik untuk bergerak siang hari.',
      days: [3, 3],
      gateway: 'Bandara Marrakech Menara (RAK) atau Errachidia (ERH)',
      access: 'Kebanyakan orang ikut tur 3 hari dari Marrakech (sekitar 9–10 jam berkendara per arah, dipecah dua hari). Alternatifnya terbang ke Errachidia, lalu sekitar 2 jam ke Merzouga.',
      visa: ask('Maroko'),
      currency: 'Dirham Maroko (MAD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4500000 },
      highlights: [
        { title: 'Unta saat senja', text: 'Menyusuri bukit pasir ke perkemahan saat pasir berubah warna.' },
        { title: 'Malam di tenda Berber', text: 'Makan malam tajine, musik drum, dan langit penuh bintang.' },
        { title: 'Aït Benhaddou', text: 'Kota benteng tanah liat yang sering dipakai untuk syuting film.' },
        { title: 'Ngarai Todra', text: 'Tebing setinggi ratusan meter yang mengapit sungai kecil.' }
      ],
      itinerary: [
        'Marrakech – celah Tizi n’Tichka – Aït Benhaddou – menginap di Dadès.',
        'Ngarai Todra – Merzouga, unta saat senja, malam di tenda.',
        'Matahari terbit di bukit pasir, kembali ke Marrakech.'
      ],
      tips: [
        'Bawa jaket hangat; malam di gurun bisa mendekati nol derajat di musim dingin.',
        'Pilih tur kecil dengan perkemahan yang jelas fasilitasnya (kamar mandi, listrik).',
        'Bungkus kamera dan ponsel dari pasir halus.'
      ],
      photo: { path: '8/80/This_is_not_a_Windows_desktop-_%28Unsplash%29.jpg', w: 3872, by: 'Rubén Bagüés', license: 'CC0' },
      scene: { type: 'gurun', palette: ['#8fbfe6', '#f6e4c8', '#fff0d0', '#e7a462', '#d98a46', '#b8682f', '#6f4a2e'], sun: [80, 60], camel: true }
    },
    {
      id: 'kairo-giza',
      name: 'Kairo & Piramida Giza',
      place: 'Mesir',
      country: 'Mesir',
      region: 'afrika-utara',
      categories: ['kota', 'budaya'],
      tagline: 'Satu-satunya keajaiban dunia kuno yang masih berdiri.',
      summary: 'Piramida Agung Giza dibangun sekitar 4.500 tahun lalu dan masih menjulang di pinggir Kairo, kota terbesar di dunia Arab. Di dalam kota, ada Kairo Islam yang penuh masjid bersejarah, pasar Khan el-Khalili, dan Grand Egyptian Museum yang menyimpan harta Tutankhamun.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Sejuk dan kering. Mei–September sangat panas.',
      days: [3, 4],
      gateway: 'Bandara Internasional Kairo (CAI)',
      access: 'Taksi daring atau mobil hotel dari bandara ke pusat kota sekitar 45 menit, ke Giza sekitar 1–1,5 jam tergantung macet.',
      visa: EGYPT,
      currency: 'Pound Mesir (EGP)',
      flight: 'Transit, total sekitar 14–17 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3500000 },
      highlights: [
        { title: 'Piramida dan Sphinx', text: 'Datang saat buka untuk melihat piramida sebelum terik dan ramai.' },
        { title: 'Grand Egyptian Museum', text: 'Museum raksasa dekat Giza dengan koleksi lengkap Tutankhamun.' },
        { title: 'Khan el-Khalili', text: 'Pasar bersejarah untuk lampu, rempah, dan teh di kedai lama.' },
        { title: 'Kairo Islam', text: 'Masjid Sultan Hassan, Benteng Saladin, dan Masjid Muhammad Ali.' }
      ],
      itinerary: [
        'Tiba, sore di Sungai Nil dan Zamalek.',
        'Piramida Giza dan Sphinx pagi, siang Grand Egyptian Museum.',
        'Benteng Saladin, Kairo Islam, sore di Khan el-Khalili.',
        'Saqqara dan Piramida Bengkok di Dahshur, lalu pulang.'
      ],
      tips: [
        'Sepakati harga naik unta atau kuda di Giza sebelum naik, termasuk harga turun.',
        'Siapkan uang kecil untuk tip (bakshish); ini bagian dari budaya sehari-hari.',
        'Kenakan pakaian yang menutup bahu dan lutut, terutama saat masuk masjid.'
      ],
      photo: { path: 'e/e3/Les_Anderson_2016-11-26_%28Unsplash%29.jpg', w: 8234, by: 'Les Anderson', license: 'CC0' },
      scene: { type: 'giza', palette: ['#a9cde6', '#f4e7cf', '#fff3d6', '#d9b98a', '#c89a62', '#a8783f', '#e5cf9e'], sun: [80, 56] }
    },
    {
      id: 'luxor-aswan',
      name: 'Luxor & Sungai Nil',
      place: 'Mesir',
      country: 'Mesir',
      region: 'afrika-utara',
      categories: ['budaya'],
      tagline: 'Kuil raksasa, makam firaun, dan pelayaran di Sungai Nil.',
      summary: 'Luxor, bekas kota Thebes, sering disebut museum terbuka terbesar di dunia. Di tepi timur berdiri Kuil Karnak dan Kuil Luxor, sementara di tepi barat ada Lembah Para Raja tempat makam firaun dipahat di tebing. Dari sini, kapal pesiar menyusuri Nil ke Aswan.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Siang hangat, pagi sejuk. Musim panas bisa di atas 40°C.',
      days: [3, 5],
      gateway: 'Bandara Luxor (LXR)',
      access: 'Terbang dari Kairo sekitar 1 jam, atau kereta tidur semalam. Kapal pesiar Nil Luxor–Aswan umumnya 3–4 malam.',
      visa: EGYPT,
      currency: 'Pound Mesir (EGP)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 4000000 },
      highlights: [
        { title: 'Kuil Karnak', text: 'Aula hipostil dengan 134 tiang batu raksasa.' },
        { title: 'Lembah Para Raja', text: 'Makam firaun dengan lukisan dinding yang warnanya masih terang.' },
        { title: 'Balon udara saat fajar', text: 'Melayang di atas kuil dan ladang di tepi barat.' },
        { title: 'Abu Simbel', text: 'Kuil Ramses II yang dipindahkan seutuhnya, perjalanan sehari dari Aswan.' }
      ],
      itinerary: [
        'Tiba, sore di Kuil Luxor yang diterangi lampu.',
        'Balon udara, Lembah Para Raja, Kuil Hatshepsut.',
        'Kuil Karnak, mulai berlayar ke selatan.',
        'Kom Ombo dan Edfu, tiba di Aswan.',
        'Abu Simbel, lalu kembali ke Kairo.'
      ],
      tips: [
        'Tiket masuk Lembah Para Raja hanya mencakup beberapa makam; makam Tutankhamun dan Seti I bertiket terpisah.',
        'Datang ke situs saat buka untuk menghindari panas dan rombongan tur.',
        'Pilih operator balon dengan catatan keselamatan yang baik.'
      ],
      scene: { type: 'luxor', palette: ['#f2b98a', '#f8e2c4', '#fff0d0', '#c9a06a', '#b38450', '#8a6238', '#5f8fa0'], sun: [310, 62] }
    },
    {
      id: 'serengeti',
      name: 'Serengeti & Ngorongoro',
      place: 'Tanzania',
      country: 'Tanzania',
      region: 'afrika-timur',
      categories: ['satwa'],
      tagline: 'Migrasi jutaan wildebeest di padang rumput tanpa batas.',
      summary: 'Taman Nasional Serengeti adalah panggung Migrasi Besar, ketika lebih dari satu juta wildebeest dan zebra bergerak mengikuti hujan. Di dekatnya, Kawah Ngorongoro adalah kaldera gunung api raksasa yang dihuni hampir semua satwa besar Afrika.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Musim kemarau, satwa mudah terlihat. Januari–Februari musim kelahiran anak wildebeest di Serengeti selatan.',
      days: [4, 6],
      gateway: 'Bandara Internasional Kilimanjaro (JRO), dekat Arusha',
      access: 'Safari dimulai dari Arusha dengan mobil 4x4 dan pemandu. Ke Serengeti sekitar 7–8 jam berkendara lewat Ngorongoro, atau pesawat kecil sekitar 1 jam.',
      visa: TANZANIA,
      currency: 'Shilling Tanzania (TZS); dolar AS diterima luas untuk safari',
      flight: 'Transit, total sekitar 14–18 jam',
      cost: { hemat: 3500000, sedang: 7000000, nyaman: 15000000 },
      highlights: [
        { title: 'Migrasi Besar', text: 'Kawanan wildebeest dan zebra yang memenuhi padang sejauh mata memandang.' },
        { title: 'Kawah Ngorongoro', text: 'Safari sehari di dasar kaldera, salah satu tempat terbaik melihat badak hitam.' },
        { title: 'Big Five', text: 'Singa, macan tutul, gajah, kerbau, dan badak dalam satu perjalanan.' },
        { title: 'Balon udara', text: 'Terbang di atas padang Serengeti saat matahari terbit.' }
      ],
      itinerary: [
        'Tiba di Arusha.',
        'Taman Nasional Tarangire: kawanan gajah dan pohon baobab.',
        'Berkendara ke Serengeti tengah, safari sore.',
        'Safari seharian di Serengeti.',
        'Kawah Ngorongoro.',
        'Kembali ke Arusha, pulang.'
      ],
      tips: [
        'Biaya taman nasional di Tanzania tinggi; pastikan paket safari sudah mencakup tiket masuk.',
        'Tanyakan ke dokter soal vaksin demam kuning dan obat malaria sebelum berangkat.',
        'Pakai pakaian berwarna netral; warna biru tua dan hitam menarik lalat tsetse.'
      ],
      photo: { path: '7/71/Serengeti%2C_Tanzania_%28Unsplash_HZrraBFLS20%29.jpg', w: 6000, by: 'Ryan Al Bishri', license: 'CC0' },
      scene: { type: 'sabana', palette: ['#f5c38a', '#fbe8c8', '#fff0cc', '#b9a36e', '#c9a560', '#7f6a3a', '#5f7a3a'], sun: [300, 70] }
    },
    {
      id: 'kilimanjaro',
      name: 'Gunung Kilimanjaro',
      place: 'Tanzania',
      country: 'Tanzania',
      region: 'afrika-timur',
      categories: ['gunung'],
      tagline: 'Mendaki atap Afrika tanpa perlu keahlian panjat tebing.',
      summary: 'Kilimanjaro setinggi 5.895 m adalah gunung tertinggi di Afrika dan gunung berdiri sendiri tertinggi di dunia. Pendakiannya melewati lima zona iklim, dari hutan hujan sampai gurun alpin dan gletser di puncak Uhuru.',
      bestTime: 'Januari–Maret, Juni–Oktober',
      bestTimeNote: 'Musim kemarau. April–Mei hujan deras dan jalur licin.',
      days: [7, 9],
      gateway: 'Bandara Internasional Kilimanjaro (JRO)',
      access: 'Dari bandara ke Moshi sekitar 1 jam. Pendakian wajib bersama operator berizin, pemandu, dan porter.',
      visa: TANZANIA,
      currency: 'Shilling Tanzania (TZS); dolar AS diterima luas',
      flight: 'Transit, total sekitar 14–18 jam',
      cost: { hemat: 3000000, sedang: 4500000, nyaman: 8000000 },
      highlights: [
        { title: 'Puncak Uhuru', text: 'Tiba di titik tertinggi Afrika saat matahari terbit.' },
        { title: 'Jalur Machame atau Lemosho', text: 'Jalur yang lebih panjang tapi memberi waktu tubuh menyesuaikan diri.' },
        { title: 'Barranco Wall', text: 'Dinding batu yang dipanjat dengan tangan dan kaki, seru tapi aman.' },
        { title: 'Lima zona iklim', text: 'Hutan hujan, padang semak, gurun alpin, hingga salju di puncak.' }
      ],
      itinerary: [
        'Tiba di Moshi, pengecekan perlengkapan.',
        'Mulai mendaki, hutan hujan.',
        'Padang semak dan dataran tinggi Shira.',
        'Lava Tower, turun ke Barranco untuk aklimatisasi.',
        'Barranco Wall ke Karanga.',
        'Ke kamp Barafu.',
        'Pendakian malam ke puncak, turun ke Mweka.',
        'Turun ke gerbang, kembali ke Moshi.',
        'Pulang.'
      ],
      tips: [
        'Pilih rute 7–8 hari; peluang sampai puncak jauh lebih tinggi daripada rute 5 hari.',
        'Jalan pelan (pole pole) dan minum 3–4 liter air sehari untuk mencegah penyakit ketinggian.',
        'Anggarkan tip untuk pemandu dan porter; ini bagian penting dari penghasilan mereka.'
      ],
      photo: { path: 'b/bd/Monte_Kilimanjaro%2C_Tanz%C3%A2nia.jpeg', w: 2000, by: 'Antônio Soletti', license: 'CC0' },
      scene: { type: 'sabana', palette: ['#9cc8e8', '#e8f0ea', '#fff4d6', '#7f93a6', '#b9a36e', '#6f6a3a', '#5f7a3a'], sun: [80, 54], kili: true }
    },
    {
      id: 'zanzibar',
      name: 'Zanzibar',
      place: 'Tanzania',
      country: 'Tanzania',
      region: 'afrika-timur',
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pantai putih, perahu dhow, dan kota tua para pedagang rempah.',
      summary: 'Zanzibar adalah kepulauan di lepas pantai Tanzania yang dulu menjadi pusat perdagangan rempah di Samudra Hindia. Stone Town, kota tuanya yang masuk daftar Warisan Dunia UNESCO, memadukan pengaruh Swahili, Arab, India, dan Eropa, sementara pantainya berpasir putih dengan laut toska.',
      bestTime: 'Juni–Oktober, Desember–Februari',
      bestTimeNote: 'Kering dan cerah. Maret–Mei musim hujan lebat.',
      days: [4, 5],
      gateway: 'Bandara Internasional Abeid Amani Karume (ZNZ)',
      access: 'Terbang langsung ke Zanzibar lewat Doha, Dubai, atau Addis Ababa, atau terbang/feri dari Dar es Salaam. Ke pantai utara Nungwi sekitar 1 jam.',
      visa: TANZANIA,
      currency: 'Shilling Tanzania (TZS); dolar AS diterima luas',
      flight: 'Transit, total sekitar 13–17 jam',
      cost: { hemat: 900000, sedang: 2000000, nyaman: 5500000 },
      highlights: [
        { title: 'Stone Town', text: 'Lorong kota tua dengan pintu kayu berukir dan pasar Darajani.' },
        { title: 'Pantai Nungwi dan Kendwa', text: 'Pantai yang tidak terlalu terpengaruh pasang surut, cocok berenang.' },
        { title: 'Tur rempah', text: 'Mengenal cengkih, pala, dan kayu manis langsung di kebunnya.' },
        { title: 'Mnemba Atoll', text: 'Snorkeling di terumbu karang dan kadang bertemu lumba-lumba.' }
      ],
      itinerary: [
        'Tiba, sore di Stone Town dan pasar malam Forodhani.',
        'Tur rempah dan Hutan Jozani (monyet colobus merah).',
        'Pindah ke Nungwi, senja dengan perahu dhow.',
        'Snorkeling di Mnemba Atoll.',
        'Santai di pantai, lalu pulang.'
      ],
      tips: [
        'Zanzibar mayoritas Muslim; kenakan pakaian sopan di luar area pantai.',
        'Di pantai timur, air surut sangat jauh; cek jadwal pasang sebelum memilih penginapan.',
        'Sebagian penginapan mewajibkan asuransi perjalanan; simpan polisnya.'
      ],
      photo: { path: 'b/b6/Nungwi_Beach%2C_Zanzibar%2C_Tanzania_%28south_view_from_Z_Hotel%29.jpg', w: 4032, by: 'Paul W', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#7fbf9a', '#3fb7c4', '#f4ead2', '#1f9fb6'], sun: [80, 52], dhow: true }
    },
    {
      id: 'rwanda-gorila',
      name: 'Gorila Gunung, Rwanda',
      place: 'Taman Nasional Volcanoes, Rwanda',
      country: 'Rwanda',
      region: 'afrika-timur',
      categories: ['satwa', 'gunung'],
      tagline: 'Satu jam bersama keluarga gorila di hutan gunung api berkabut.',
      summary: 'Taman Nasional Volcanoes di barat laut Rwanda adalah rumah bagi gorila gunung yang terancam punah. Pengunjung mendaki hutan bambu di lereng gunung api Virunga bersama penjejak, lalu menghabiskan satu jam mengamati satu keluarga gorila dari dekat.',
      bestTime: 'Juni–September, Desember–Februari',
      bestTimeNote: 'Musim kemarau, jalur tidak terlalu licin. Trekking tetap berjalan sepanjang tahun.',
      days: [3, 4],
      gateway: 'Bandara Internasional Kigali (KGL)',
      access: 'Dari Kigali ke Musanze sekitar 2,5 jam berkendara. Trekking dimulai pagi hari dari markas taman di Kinigi.',
      visa: 'Rwanda umumnya memberikan visa saat tiba untuk semua kewarganegaraan, dan e-Visa bisa diajukan lebih dulu. Cek aturan terbaru sebelum berangkat.',
      currency: 'Franc Rwanda (RWF); dolar AS diterima untuk izin dan penginapan',
      flight: 'Transit, total sekitar 15–19 jam',
      cost: { hemat: 2500000, sedang: 5000000, nyaman: 12000000 },
      highlights: [
        { title: 'Trekking gorila', text: 'Satu jam bersama satu keluarga gorila gunung, termasuk silverback.' },
        { title: 'Monyet emas', text: 'Trekking lebih santai untuk melihat monyet emas di hutan bambu.' },
        { title: 'Danau Kivu', text: 'Danau besar di perbatasan untuk beristirahat setelah trekking.' },
        { title: 'Kigali Genocide Memorial', text: 'Tempat mengenang sejarah Rwanda, penting untuk memahami negaranya.' }
      ],
      itinerary: [
        'Tiba di Kigali, Kigali Genocide Memorial, berkendara ke Musanze.',
        'Trekking gorila.',
        'Trekking monyet emas atau pendakian ke makam Dian Fossey.',
        'Kembali ke Kigali, pulang.'
      ],
      tips: [
        'Izin trekking gorila berharga sekitar USD 1.500 per orang dan belum termasuk di biaya harian; pesan berbulan-bulan sebelumnya.',
        'Usia minimal peserta 15 tahun, dan jangan ikut jika sedang flu karena gorila bisa tertular.',
        'Bawa sarung tangan berkebun, sepatu mendaki tahan air, dan jas hujan.'
      ],
      scene: { type: 'virunga', palette: ['#b7c9cf', '#e6ecea', '#fff4dc', '#7d8f88', '#4f6f52', '#2f4f36', '#6f9a5a'], sun: [310, 60] }
    },
    {
      id: 'cape-town',
      name: 'Cape Town',
      place: 'Afrika Selatan',
      country: 'Afrika Selatan',
      region: 'afrika-selatan',
      categories: ['kota', 'pantai', 'satwa'],
      tagline: 'Gunung berpuncak datar di atas kota, pantai, dan kebun anggur.',
      summary: 'Cape Town terletak di antara Gunung Table yang berpuncak rata dan Samudra Atlantik. Dalam beberapa hari, kamu bisa naik kereta gantung ke puncak gunung, melihat penguin Afrika di Boulders Beach, berkendara ke Tanjung Harapan, dan mencicipi kebun anggur Stellenbosch.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Musim panas yang kering dan cerah. Juni–Agustus musim dingin yang hujan.',
      days: [4, 5],
      gateway: 'Bandara Internasional Cape Town (CPT)',
      access: 'Taksi daring atau bus MyCiTi dari bandara ke pusat kota sekitar 25 menit. Untuk Semenanjung Cape dan kebun anggur, sewa mobil.',
      visa: ask('Afrika Selatan'),
      currency: 'Rand Afrika Selatan (ZAR)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 5000000 },
      highlights: [
        { title: 'Gunung Table', text: 'Kereta gantung berputar ke puncak, atau mendaki jalur Platteklip Gorge.' },
        { title: 'Boulders Beach', text: 'Koloni penguin Afrika di antara batu-batu granit.' },
        { title: 'Tanjung Harapan', text: 'Ujung barat daya Afrika dengan tebing dan mercusuar.' },
        { title: 'Bo-Kaap dan V&A Waterfront', text: 'Rumah-rumah berwarna cerah dan pelabuhan yang ramai.' }
      ],
      itinerary: [
        'Tiba, sore di V&A Waterfront.',
        'Gunung Table pagi, Bo-Kaap, senja di Signal Hill.',
        'Semenanjung Cape: Chapman’s Peak, Tanjung Harapan, Boulders Beach.',
        'Kebun anggur Stellenbosch dan Franschhoek.',
        'Pulau Robben, lalu pulang.'
      ],
      tips: [
        'Kereta gantung Gunung Table tutup saat angin kencang; cek statusnya pagi hari.',
        'Hindari berjalan sendirian di area sepi pada malam hari, dan gunakan taksi daring.',
        'Tiket feri ke Pulau Robben sering habis; pesan beberapa hari sebelumnya.'
      ],
      photo: { path: '3/35/Table_Mountain_%28Unsplash%29.jpg', w: 4912, by: 'Bruno Wolff', license: 'CC0' },
      scene: { type: 'tafel', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#7f8f8a', '#5f6f66', '#3f4a52', '#2f7fa8'], sun: [330, 50] }
    },
    {
      id: 'kruger',
      name: 'Taman Nasional Kruger',
      place: 'Afrika Selatan',
      country: 'Afrika Selatan',
      region: 'afrika-selatan',
      categories: ['satwa'],
      tagline: 'Safari Big Five dengan mobil sendiri di jalan beraspal.',
      summary: 'Kruger adalah salah satu taman nasional terbesar di Afrika, hampir 20.000 km². Jalannya beraspal dan kampnya tertata, sehingga kamu bisa safari dengan mobil sewaan sendiri, atau menginap di cagar alam pribadi di perbatasannya untuk safari dengan jip terbuka.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim dingin yang kering; rumput pendek dan satwa berkumpul di sumber air.',
      days: [3, 5],
      gateway: 'Bandara Kruger Mpumalanga (MQP) atau Johannesburg (JNB)',
      access: 'Dari Johannesburg sekitar 5–6 jam berkendara ke gerbang selatan, atau terbang 1 jam ke Kruger Mpumalanga lalu sekitar 1 jam ke gerbang.',
      visa: ask('Afrika Selatan'),
      currency: 'Rand Afrika Selatan (ZAR)',
      flight: 'Transit, total sekitar 17–21 jam',
      cost: { hemat: 1500000, sedang: 3500000, nyaman: 12000000 },
      highlights: [
        { title: 'Big Five', text: 'Singa, macan tutul, gajah, kerbau, dan badak di satu taman.' },
        { title: 'Safari mandiri', text: 'Menyetir sendiri di jalan beraspal dengan peta penampakan satwa di tiap kamp.' },
        { title: 'Safari malam', text: 'Jip bersama ranger untuk melihat satwa malam seperti hyena dan musang.' },
        { title: 'Panorama Route', text: 'Ngarai Blyde River dan air terjun dalam perjalanan ke Kruger.' }
      ],
      itinerary: [
        'Tiba, berkendara lewat Panorama Route ke dekat gerbang.',
        'Safari pagi dan sore di Kruger selatan.',
        'Pindah ke kamp di tengah taman, safari sepanjang jalan.',
        'Safari jalan kaki bersama ranger.',
        'Keluar dari taman, pulang.'
      ],
      tips: [
        'Patuhi jam buka gerbang; terlambat keluar dari taman bisa didenda.',
        'Jangan keluar dari mobil kecuali di tempat yang ditandai.',
        'Tanyakan ke dokter soal obat malaria, terutama untuk musim hujan.'
      ],
      photo: { path: '9/9e/Kruger_National_Park%2C_South_Africa_%28Unsplash_iBO2m_ZWpeo%29.jpg', w: 3456, by: 'Rachel Fortner', license: 'CC0' },
      scene: { type: 'sabana', palette: ['#e8a070', '#f8d8b8', '#ffe8c4', '#9c8a5a', '#b39a5a', '#6a5a32', '#4f6a32'], sun: [100, 76], elephant: true }
    },
    {
      id: 'victoria-falls',
      name: 'Air Terjun Victoria',
      place: 'Zambia & Zimbabwe',
      country: 'Zambia & Zimbabwe',
      region: 'afrika-selatan',
      categories: ['danau', 'satwa'],
      tagline: 'Asap yang bergemuruh dan pelangi di atas Sungai Zambezi.',
      summary: 'Air Terjun Victoria, atau Mosi-oa-Tunya ("asap yang bergemuruh"), lebarnya sekitar 1,7 km dan jatuh lebih dari 100 m ke ngarai sempit di perbatasan Zambia dan Zimbabwe. Kabut airnya terlihat dari jauh, dan saat musim kemarau kamu bisa berenang di Devil’s Pool tepat di bibir air terjun.',
      bestTime: 'Februari–Mei, Agustus–Desember',
      bestTimeNote: 'Februari–Mei debit air paling deras; Agustus–Desember lebih kering, pemandangan jelas, dan Devil’s Pool dibuka.',
      days: [3, 4],
      gateway: 'Bandara Livingstone, Zambia (LVI) atau Victoria Falls, Zimbabwe (VFA)',
      access: 'Terbang lewat Johannesburg atau Addis Ababa. Kedua kota kecil di sisi air terjun hanya sekitar 10–20 menit dari situs.',
      visa: 'Perlu visa untuk masing-masing negara yang dimasuki, kecuali bisa mendapat KAZA UniVisa untuk Zambia dan Zimbabwe sekaligus. ' + ask('Zambia dan Zimbabwe'),
      currency: 'Kwacha Zambia (ZMW) dan dolar AS; dolar AS dipakai luas di Zimbabwe',
      flight: 'Transit dua kali, total sekitar 20–24 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 8000000 },
      highlights: [
        { title: 'Jalur sisi Zimbabwe', text: 'Pemandangan paling lengkap ke tirai air terjun.' },
        { title: 'Devil’s Pool', text: 'Berenang di kolam alami tepat di bibir air terjun (sekitar Agustus–Januari).' },
        { title: 'Pelayaran senja di Zambezi', text: 'Melihat kuda nil dan gajah di tepi sungai saat matahari terbenam.' },
        { title: 'Chobe, Botswana', text: 'Safari sehari ke taman dengan kawanan gajah terbesar di Afrika.' }
      ],
      itinerary: [
        'Tiba, pelayaran senja di Sungai Zambezi.',
        'Jalur air terjun sisi Zambia dan Devil’s Pool (musimnya).',
        'Menyeberang ke sisi Zimbabwe, jalur air terjun dan Jembatan Victoria Falls.',
        'Safari sehari ke Chobe, lalu pulang.'
      ],
      tips: [
        'Saat debit tinggi, kabutnya membuat basah kuyup; sewa jas hujan dan lindungi kamera.',
        'Hanya ikut ke Devil’s Pool bersama operator resmi.',
        'Siapkan uang tunai dolar AS dalam pecahan kecil.'
      ],
      photo: { path: '5/5d/Zambia_victoria_falls_footbridge.jpg', w: 1600, by: 'Inas66', license: 'CC0' },
      scene: { type: 'airterjun', palette: ['#a9cfe2', '#eef4ee', '#fff4da', '#8f9c7a', '#6f7f52', '#4a5a36', '#5f8f8a'], sun: [80, 56], kota: false, rainbow: true }
    },
    {
      id: 'sossusvlei',
      name: 'Sossusvlei, Gurun Namib',
      place: 'Namibia',
      country: 'Namibia',
      region: 'afrika-selatan',
      categories: ['gurun'],
      tagline: 'Bukit pasir merah tertinggi di dunia dan pohon mati berusia ratusan tahun.',
      summary: 'Gurun Namib adalah salah satu gurun tertua di dunia. Di Sossusvlei, bukit pasir merah menjulang lebih dari 300 m, dan di dataran Deadvlei berdiri pohon-pohon akasia hitam yang sudah mati ratusan tahun di atas tanah liat putih.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Siang lebih sejuk dan langit cerah. Desember–Februari sangat panas.',
      days: [2, 3],
      gateway: 'Bandara Internasional Hosea Kutako, Windhoek (WDH)',
      access: 'Dari Windhoek sekitar 5 jam berkendara ke Sesriem, gerbang Sossusvlei. Sebagian jalan berupa kerikil; sewa mobil 4x4.',
      visa: ask('Namibia'),
      currency: 'Dolar Namibia (NAD); rand Afrika Selatan juga berlaku',
      flight: 'Transit dua kali, total sekitar 20–24 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 8000000 },
      highlights: [
        { title: 'Deadvlei', text: 'Pohon-pohon mati di atas dataran putih, berlatar bukit pasir merah.' },
        { title: 'Dune 45', text: 'Bukit pasir yang paling mudah didaki untuk melihat matahari terbit.' },
        { title: 'Big Daddy', text: 'Salah satu bukit pasir tertinggi di kawasan ini.' },
        { title: 'Sesriem Canyon', text: 'Ngarai sempit yang dipahat sungai kuno.' }
      ],
      itinerary: [
        'Berkendara dari Windhoek ke Sesriem, senja di Elim Dune.',
        'Matahari terbit di Dune 45, Deadvlei dan Big Daddy, Sesriem Canyon.',
        'Kembali ke Windhoek atau lanjut ke Swakopmund.'
      ],
      tips: [
        'Menginap di dalam gerbang taman memberi akses lebih awal sebelum matahari terbit.',
        'Bawa air minimal 3 liter per orang; tidak ada toko di area bukit pasir.',
        'Mobil 2x4 tidak boleh melewati 5 km terakhir yang berpasir; gunakan shuttle dari parkiran.'
      ],
      photo: { path: '7/7f/Deadvlei%2C_Sossusvlei_%28Unsplash%29.jpg', w: 3872, by: 'Marcelo Novais', license: 'CC0' },
      scene: { type: 'gurun', palette: ['#5f9fd6', '#d8e8f2', '#fff2d8', '#d9663a', '#c4532e', '#9a3f22', '#efe6d6'], sun: [330, 50], deadvlei: true }
    },
    {
      id: 'mauritius',
      name: 'Mauritius',
      place: 'Mauritius',
      country: 'Mauritius',
      region: 'samudra-hindia',
      categories: ['pantai', 'laut'],
      tagline: 'Laguna toska, gunung Le Morne, dan tanah tujuh warna.',
      summary: 'Mauritius adalah pulau vulkanik di Samudra Hindia yang dikelilingi terumbu karang, sehingga lagunanya tenang dan berwarna toska. Di balik pantainya ada gunung Le Morne yang dramatis, hutan Black River Gorges, dan bukit pasir tujuh warna di Chamarel.',
      bestTime: 'Mei–Desember',
      bestTimeNote: 'Kering dan sejuk. Januari–Maret musim siklon.',
      days: [5, 7],
      gateway: 'Bandara Sir Seewoosagur Ramgoolam (MRU)',
      access: 'Transit lewat Singapura, Kuala Lumpur, atau Dubai. Di pulau, sewa mobil atau taksi; jalan menyetir di sisi kiri.',
      visa: ask('Mauritius'),
      currency: 'Rupee Mauritius (MUR)',
      flight: 'Transit, total sekitar 12–16 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 9000000 },
      highlights: [
        { title: 'Le Morne Brabant', text: 'Gunung di semenanjung barat daya, Warisan Dunia UNESCO.' },
        { title: 'Chamarel', text: 'Bukit pasir tujuh warna dan air terjun setinggi sekitar 100 m.' },
        { title: 'Île aux Cerfs', text: 'Pulau kecil berpasir putih di laguna timur.' },
        { title: 'Snorkeling dan lumba-lumba', text: 'Terumbu Blue Bay dan lumba-lumba di pantai barat saat pagi.' }
      ],
      itinerary: [
        'Tiba, santai di pantai.',
        'Le Morne dan pantainya.',
        'Chamarel dan Black River Gorges.',
        'Île aux Cerfs.',
        'Blue Bay dan snorkeling.',
        'Port Louis dan Pamplemousses.',
        'Pulang.'
      ],
      tips: [
        'Mauritius menerapkan aturan masuk yang ketat soal tiket pulang dan bukti penginapan; siapkan keduanya.',
        'Berenang dengan lumba-lumba ramai dan bisa mengganggu satwa; pilih operator yang menjaga jarak.',
        'Bawa sandal air; ada karang dan bulu babi di sebagian laguna.'
      ],
      photo: { path: '4/4c/Le_Morne%2C_Mauritius_%28Unsplash%29.jpg', w: 4928, by: 'Xavier Coiffic', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8ed0ee', '#e4f5f6', '#fff6dc', '#4f7a5a', '#45c3c9', '#f6eed8', '#1aa3c4'], sun: [330, 50], peak: true }
    },
    {
      id: 'madagaskar',
      name: 'Madagaskar',
      place: 'Madagaskar',
      country: 'Madagaskar',
      region: 'samudra-hindia',
      categories: ['satwa', 'budaya'],
      tagline: 'Jalan pohon baobab dan lemur yang hanya ada di pulau ini.',
      summary: 'Madagaskar terpisah dari daratan lain selama jutaan tahun, sehingga sebagian besar satwa dan tumbuhannya tidak ditemukan di tempat lain, termasuk lebih dari seratus jenis lemur. Ikon paling terkenalnya adalah Avenue of the Baobabs, deretan pohon baobab raksasa di dekat Morondava.',
      bestTime: 'April–November',
      bestTimeNote: 'Musim kemarau; jalan lebih mudah dilewati. Desember–Maret hujan dan rawan siklon.',
      days: [7, 10],
      gateway: 'Bandara Internasional Ivato, Antananarivo (TNR)',
      access: 'Jarak antar tempat jauh dan jalan lambat. Gunakan penerbangan domestik dan sewa mobil dengan sopir.',
      visa: 'Madagaskar umumnya memberikan visa saat tiba untuk turis, dan e-Visa bisa diajukan lebih dulu. Cek aturan terbaru sebelum berangkat.',
      currency: 'Ariary Madagaskar (MGA)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 900000, sedang: 2000000, nyaman: 5500000 },
      highlights: [
        { title: 'Avenue of the Baobabs', text: 'Jalan tanah diapit baobab raksasa, paling indah saat senja.' },
        { title: 'Andasibe-Mantadia', text: 'Mendengar nyanyian lemur indri, lemur terbesar, di hutan hujan.' },
        { title: 'Tsingy de Bemaraha', text: 'Hutan batu kapur runcing dengan jembatan gantung.' },
        { title: 'Nosy Be', text: 'Pulau dengan pantai, snorkeling, dan hiu paus di musimnya.' }
      ],
      itinerary: [
        'Tiba di Antananarivo.',
        'Ke Andasibe, tur malam mencari bunglon dan lemur kecil.',
        'Lemur indri di Andasibe-Mantadia, kembali ke ibu kota.',
        'Terbang ke Morondava, senja di Avenue of the Baobabs.',
        'Perjalanan ke Bekopaka.',
        'Tsingy de Bemaraha.',
        'Kembali ke Morondava.',
        'Terbang ke Nosy Be.',
        'Snorkeling di Nosy Be.',
        'Pulang lewat Antananarivo.'
      ],
      tips: [
        'Beri waktu cadangan; penerbangan domestik sering berubah jadwal.',
        'Sewa pemandu lokal di taman nasional; ini wajib di banyak tempat dan membantu menemukan lemur.',
        'Tanyakan ke dokter soal obat malaria sebelum berangkat.'
      ],
      scene: { type: 'baobab', palette: ['#f2a76a', '#fbd9a8', '#ffe2b0', '#c98a5a', '#a8643a', '#4a2f22', '#d9a066'], sun: [200, 120] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
