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
      coords: [31.6258, -7.9891],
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
      coords: [31.0994, -4.0123],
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
      coords: [29.9773, 31.1325],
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
      coords: [25.6989, 32.6421],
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
      photo: { path: '0/0f/Pylons_and_obelisk_Luxor_temple.JPG', w: 3604, by: 'Ad Meskens', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'luxor', palette: ['#f2b98a', '#f8e2c4', '#fff0d0', '#c9a06a', '#b38450', '#8a6238', '#5f8fa0'], sun: [310, 62] }
    },
    {
      id: 'serengeti',
      name: 'Serengeti & Ngorongoro',
      place: 'Tanzania',
      country: 'Tanzania',
      region: 'afrika-timur',
      coords: [-2.4500, 34.8333],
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
      coords: [-3.3349, 37.3404],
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
      coords: [-6.1630, 39.1880],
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
      coords: [-1.4986, 29.6340],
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
      photo: { path: 'd/dc/Mountain_gorilla_%28Gorilla_beringei_beringei%29_female_2.jpg', w: 5172, by: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'virunga', palette: ['#b7c9cf', '#e6ecea', '#fff4dc', '#7d8f88', '#4f6f52', '#2f4f36', '#6f9a5a'], sun: [310, 60] }
    },
    {
      id: 'cape-town',
      name: 'Cape Town',
      place: 'Afrika Selatan',
      country: 'Afrika Selatan',
      region: 'afrika-selatan',
      coords: [-33.9249, 18.4241],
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
      coords: [-24.9948, 31.5927],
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
      coords: [-17.9243, 25.8572],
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
      coords: [-24.7275, 15.3424],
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
      coords: [-20.1609, 57.4989],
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
      coords: [-20.2508, 44.4186],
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
      photo: { path: '8/8a/Baobabs_Avenue_Sunset_4.jpg', w: 3264, by: 'Zigomar', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'baobab', palette: ['#f2a76a', '#fbd9a8', '#ffe2b0', '#c98a5a', '#a8643a', '#4a2f22', '#d9a066'], sun: [200, 120] }
    },
    {
      id: 'fes-chefchaouen',
      name: 'Fes & Chefchaouen',
      place: 'Maroko',
      country: 'Maroko',
      region: 'afrika-utara',
      coords: [34.0640, -4.9730],
      categories: ['budaya', 'gunung'],
      tagline: 'Medina abad pertengahan dan kota biru di Pegunungan Rif.',
      summary: 'Fes el-Bali adalah salah satu medina abad pertengahan terbesar yang masih dihuni, dengan ribuan gang sempit, madrasah berukir, dan penyamakan kulit Chouara yang berwarna-warni. Beberapa jam ke utara, Chefchaouen adalah kota kecil di lereng Pegunungan Rif yang dinding dan tangganya dicat biru.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Hangat dan nyaman. Juli–Agustus panas di Fes; musim dingin di Chefchaouen dingin dan basah.',
      days: [4, 5],
      gateway: 'Bandara Fes–Saïss (FEZ)',
      access: 'Taksi dari bandara ke medina Fes sekitar 25 menit. Fes–Chefchaouen sekitar 4 jam dengan bus CTM atau mobil sewaan. Dari Casablanca atau Marrakech, ada kereta ke Fes.',
      visa: ask('Maroko'),
      currency: 'Dirham Maroko (MAD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3500000 },
      highlights: [
        { title: 'Medina Fes el-Bali', text: 'Labirin gang abad pertengahan dengan pasar, bengkel, dan gerbang Bab Bou Jeloud.' },
        { title: 'Penyamakan Chouara', text: 'Kolam-kolam pewarna kulit yang dilihat dari teras toko di sekitarnya.' },
        { title: 'Madrasah Al-Attarine dan Bou Inania', text: 'Madrasah dengan ukiran kayu, zellige, dan stuko yang halus.' },
        { title: 'Chefchaouen', text: 'Kota biru di lereng gunung, dengan pemandangan senja dari Masjid Spanyol.' }
      ],
      itinerary: [
        'Tiba di Fes, sore di sekitar Bab Bou Jeloud.',
        'Medina dengan pemandu lokal: madrasah, penyamakan, dan pasar.',
        'Ke Chefchaouen, senja di Masjid Spanyol.',
        'Jalan-jalan di kota biru atau mendaki ke air terjun Akchour.',
        'Kembali ke Fes dan pulang.'
      ],
      tips: [
        'Sewa pemandu resmi untuk hari pertama di medina Fes; gangnya sangat mudah membuat tersesat.',
        'Tolak dengan sopan tawaran "pemandu" tak resmi di jalan.',
        'Universitas dan Masjid Al-Qarawiyyin termasuk yang tertua di dunia; non-Muslim hanya bisa melihat dari pintu.'
      ],
      photo: { path: '9/95/Chefchaouen%2C_Morocco_%28Unsplash%29.jpg', w: 3447, by: 'Azer Koçulu', license: 'CC0' },
      scene: { type: 'medina', palette: ['#9cc6e6', '#e6eef4', '#fff2d6', '#e9eef4', '#5f8fc4', '#3f6a9a', '#5f7f4a'], sun: [80, 54] }
    },
    {
      id: 'tunisia',
      name: 'Tunis & Sidi Bou Said',
      place: 'Tunisia',
      country: 'Tunisia',
      region: 'afrika-utara',
      coords: [36.8700, 10.3474],
      categories: ['budaya', 'pantai'],
      tagline: 'Desa putih-biru di atas teluk dan reruntuhan Kartago.',
      summary: 'Tunisia memadukan medina Arab, peninggalan Romawi, dan pantai Mediterania dalam jarak yang dekat. Di luar Tunis, Sidi Bou Said adalah desa bertembok putih dan berpintu biru di atas teluk, tak jauh dari reruntuhan Kartago. Ke selatan, amfiteater El Djem termasuk yang terbesar peninggalan Romawi.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hangat dan cerah. Juli–Agustus panas dan pantai ramai.',
      days: [4, 5],
      gateway: 'Bandara Tunis–Carthage (TUN)',
      access: 'Taksi dari bandara ke pusat Tunis sekitar 20 menit. Kereta TGM menghubungkan Tunis dengan Kartago dan Sidi Bou Said. El Djem sekitar 3 jam dengan kereta atau louage (taksi bersama).',
      visa: ask('Tunisia'),
      currency: 'Dinar Tunisia (TND); dinar tidak boleh dibawa keluar negeri',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3500000 },
      highlights: [
        { title: 'Sidi Bou Said', text: 'Desa putih-biru dengan kafe teras menghadap Teluk Tunis.' },
        { title: 'Kartago', text: 'Reruntuhan kota Fenisia dan Romawi, termasuk Pemandian Antoninus.' },
        { title: 'Museum Bardo', text: 'Salah satu koleksi mosaik Romawi terbesar di dunia.' },
        { title: 'El Djem', text: 'Amfiteater Romawi raksasa yang masih utuh di tengah kota kecil.' }
      ],
      itinerary: [
        'Tiba, medina Tunis dan Masjid Zitouna.',
        'Museum Bardo, sore ke Kartago.',
        'Sidi Bou Said sepanjang hari, senja di Café des Délices.',
        'Perjalanan sehari ke El Djem.',
        'Pulang.'
      ],
      tips: [
        'Tukar uang secukupnya; dinar sisa sulit ditukar kembali dan tidak boleh dibawa keluar.',
        'Tawar harga di pasar medina dengan santai.',
        'Berpakaian sopan saat masuk masjid dan medina.'
      ],
      photo: { path: '7/78/Terrasses_de_la_m%C3%A9dina_de_Tunis.jpg', w: 2032, by: 'Raspail', license: 'Domain publik' },
      scene: { type: 'santorini', palette: ['#8ec5e8', '#e0f0f6', '#fff3d8', '#e8e2d4', '#2f6fb0', '#1f4f8a', '#2f8fbf'], sun: [300, 60] }
    },
    {
      id: 'laut-merah',
      name: 'Laut Merah: Sharm el-Sheikh & Dahab',
      place: 'Sinai Selatan, Mesir',
      country: 'Mesir',
      region: 'afrika-utara',
      coords: [27.9158, 34.3300],
      categories: ['laut', 'pantai', 'gunung'],
      tagline: 'Terumbu karang di tepi gurun dan matahari terbit di Gunung Sinai.',
      summary: 'Pesisir Sinai Selatan adalah tempat gurun cokelat bertemu Laut Merah yang jernih dan penuh terumbu karang. Sharm el-Sheikh punya resor dan Taman Nasional Ras Mohammed, sementara Dahab lebih santai, dengan Blue Hole dan snorkeling langsung dari pantai. Malamnya, kamu bisa mendaki Gunung Sinai untuk melihat matahari terbit.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Laut hangat dan udara tidak terlalu panas. Juni–Agustus sangat panas; musim dingin malamnya dingin.',
      days: [4, 6],
      gateway: 'Bandara Sharm el-Sheikh (SSH)',
      access: 'Taksi atau antar-jemput hotel dari bandara. Sharm–Dahab sekitar 1,5 jam. Gunung Sinai dan Biara St. Catherine sekitar 2,5 jam dari Sharm, biasanya lewat tur malam.',
      visa: EGYPT,
      currency: 'Pound Mesir (EGP); dolar AS dan euro diterima di kawasan wisata',
      flight: 'Transit, total sekitar 14–18 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 4500000 },
      highlights: [
        { title: 'Ras Mohammed', text: 'Taman nasional laut dengan dinding karang dan ikan yang melimpah.' },
        { title: 'Blue Hole Dahab', text: 'Lubang biru di karang yang bisa di-snorkel dari tepi pantai.' },
        { title: 'Gunung Sinai', text: 'Pendakian malam untuk melihat matahari terbit dari puncak.' },
        { title: 'Biara St. Catherine', text: 'Salah satu biara Kristen tertua di dunia di kaki Gunung Sinai.' }
      ],
      itinerary: [
        'Tiba di Sharm el-Sheikh, sore di pantai.',
        'Kapal snorkeling atau selam ke Ras Mohammed.',
        'Ke Dahab, sore snorkeling di Lighthouse Reef.',
        'Blue Hole dan Canyon, malam berangkat ke Gunung Sinai.',
        'Matahari terbit di Sinai dan Biara St. Catherine, kembali untuk istirahat.',
        'Pulang dari Sharm el-Sheikh.'
      ],
      tips: [
        'Jangan menginjak atau menyentuh karang; pakai sepatu air dan masuk lewat jalur yang ditandai.',
        'Bawa jaket hangat untuk pendakian Gunung Sinai; puncaknya dingin sebelum subuh.',
        'Cek ketentuan visa untuk Sinai; aturan untuk kunjungan yang hanya ke Sinai bisa berbeda.'
      ],
      photo: { path: '6/6d/Dahab_shoreline.jpg', w: 1632, by: 'SailorInTO', license: 'Domain publik' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#c9a67a', '#2f7a8a', '#0f4a6a', '#1fb0c8'], sun: [80, 40] }
    },
    {
      id: 'dakar',
      name: 'Dakar & Pulau Gorée',
      place: 'Senegal',
      country: 'Senegal',
      region: 'afrika-barat',
      coords: [14.6928, -17.4467],
      categories: ['budaya', 'kota', 'pantai'],
      tagline: 'Kota musik di ujung barat Afrika dan pulau saksi sejarah perbudakan.',
      summary: 'Dakar adalah kota pesisir yang hidup di ujung paling barat daratan Afrika, dikenal dengan musik, pasar, dan pantai selancar. Di depannya, Pulau Gorée dengan rumah-rumah kolonial berwarna menyimpan Maison des Esclaves, pengingat perdagangan budak lintas Atlantik. Danau Retba yang berwarna merah muda bisa dikunjungi dalam sehari.',
      bestTime: 'November–Mei',
      bestTimeNote: 'Musim kering dan sejuk berangin. Juli–Oktober musim hujan, panas dan lembap.',
      days: [3, 4],
      gateway: 'Bandara Blaise Diagne, Dakar (DSS)',
      access: 'Bandara sekitar 45–60 menit dari kota dengan kereta TER, bus, atau taksi. Feri ke Pulau Gorée sekitar 20 menit dari pelabuhan Dakar.',
      visa: ask('Senegal'),
      currency: 'Franc CFA Afrika Barat (XOF)',
      flight: 'Transit, total sekitar 20–26 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 4000000 },
      highlights: [
        { title: 'Pulau Gorée', text: 'Pulau tanpa mobil dengan Maison des Esclaves dan jalan berbunga bugenvil.' },
        { title: 'Danau Retba', text: 'Danau garam yang airnya tampak merah muda, tempat warga memanen garam.' },
        { title: 'Monumen Kebangkitan Afrika', text: 'Patung perunggu raksasa di atas bukit dengan pemandangan kota.' },
        { title: 'Masjid Ouakam dan Pantai Ngor', text: 'Masjid di tepi laut dan pulau kecil Ngor untuk berenang.' }
      ],
      itinerary: [
        'Tiba, sore di Corniche dan Monumen Kebangkitan Afrika.',
        'Feri ke Pulau Gorée.',
        'Danau Retba dan pasar Sandaga atau Soumbédioune.',
        'Pantai Ngor, lalu pulang.'
      ],
      tips: [
        'Siapkan sertifikat vaksin demam kuning; dokumen ini sering diperiksa di Afrika Barat.',
        'Bahasa Prancis dan Wolof dipakai sehari-hari; sapaan "Salaam aleekum" disambut hangat.',
        'Sepakati tarif taksi sebelum naik.'
      ],
      photo: { path: 'd/db/%C3%8Ele_de_Gor%C3%A9e_vue_du_large.jpg', w: 5184, by: 'Zythème', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fd0ea', '#e4f2f4', '#fff3d6', '#d6c4a2', '#a88a6a', '#6a5a4a', '#2f9fbf'], sun: [300, 60], landmark: 'masjid', water: true }
    },
    {
      id: 'ghana',
      name: 'Accra & Cape Coast',
      place: 'Ghana',
      country: 'Ghana',
      region: 'afrika-barat',
      coords: [5.6037, -0.1870],
      categories: ['budaya', 'pantai', 'satwa'],
      tagline: 'Benteng pesisir, hutan hujan dari jembatan gantung, dan kota yang ramah.',
      summary: 'Ghana sering disebut pintu masuk yang ramah ke Afrika Barat. Accra adalah ibu kota yang hidup dengan pasar, pantai, dan galeri seni. Pesisir ke arah barat dijajari benteng-benteng kolonial, termasuk Kastel Cape Coast dan Elmina yang menjadi saksi perdagangan budak, dan di pedalaman, jembatan gantung Kakum melintas di atas kanopi hutan.',
      bestTime: 'November–Maret',
      bestTimeNote: 'Musim kering. Desember–Februari angin harmattan membawa debu dan langit berkabut.',
      days: [4, 5],
      gateway: 'Bandara Kotoka, Accra (ACC)',
      access: 'Taksi atau taksi daring di Accra. Accra–Cape Coast sekitar 3 jam dengan bus atau mobil sewaan berpengemudi.',
      visa: ask('Ghana'),
      currency: 'Cedi Ghana (GHS)',
      flight: 'Transit, total sekitar 20–26 jam',
      cost: { hemat: 800000, sedang: 1700000, nyaman: 4000000 },
      highlights: [
        { title: 'Kastel Cape Coast dan Elmina', text: 'Benteng putih di tepi laut, situs UNESCO tentang perdagangan budak.' },
        { title: 'Taman Nasional Kakum', text: 'Jembatan gantung setinggi sekitar 40 meter di atas kanopi hutan hujan.' },
        { title: 'Jamestown dan Makola', text: 'Kawasan tua Accra dengan mercusuar, dan pasar terbesar di kota.' },
        { title: 'Monumen Kwame Nkrumah', text: 'Taman peringatan presiden pertama Ghana.' }
      ],
      itinerary: [
        'Tiba di Accra, Jamestown dan pantai Labadi.',
        'Monumen Nkrumah dan pasar Makola.',
        'Ke Cape Coast, kastel Cape Coast sore hari.',
        'Kakum pagi, Elmina sore.',
        'Kembali ke Accra dan pulang.'
      ],
      tips: [
        'Ghana mewajibkan sertifikat vaksin demam kuning saat masuk.',
        'Tur di kastel menyentuh sejarah yang berat; ikuti dengan hormat dan tanpa berfoto berpose.',
        'Lalu lintas Accra padat; berangkat pagi untuk perjalanan antarkota.'
      ],
      photo: { path: '0/02/Blick_auf_Cape_Coast_Castle_2025.jpg', w: 4032, by: 'Afus199620', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#9fd0ea', '#e4f2f4', '#fff3d6', '#e9d8b0', '#5f8a4a', '#2f5a2e', '#2f9fb8'], sun: [300, 56] }
    },
    {
      id: 'kap-verde',
      name: 'Tanjung Verde',
      place: 'Cabo Verde',
      country: 'Tanjung Verde',
      region: 'afrika-barat',
      coords: [16.6050, -22.9030],
      categories: ['pantai', 'gunung'],
      tagline: 'Pulau vulkanik di Atlantik, pantai berangin, dan lembah hijau.',
      summary: 'Tanjung Verde adalah kepulauan vulkanik di lepas pantai Senegal dengan budaya Kreol campuran Afrika dan Portugis. Pulau Sal dan Boa Vista punya pantai pasir putih yang panjang dan angin untuk kitesurf, Santo Antão menawarkan jalur pendakian di lembah curam, dan Fogo punya gunung api aktif yang bisa didaki.',
      bestTime: 'November–Juni',
      bestTimeNote: 'Kering dan hangat sepanjang tahun. Agustus–Oktober musim hujan pendek; Desember–Maret paling berangin.',
      days: [5, 7],
      gateway: 'Bandara Amílcar Cabral, Pulau Sal (SID)',
      access: 'Pesawat domestik dan feri menghubungkan pulau-pulau, tetapi jadwalnya terbatas; susun rute lebih dulu. Ke Santo Antão lewat feri dari Mindelo di São Vicente.',
      visa: ask('Tanjung Verde'),
      currency: 'Escudo Tanjung Verde (CVE); euro sering diterima',
      flight: 'Transit dua kali atau lebih, total sekitar 22–28 jam',
      cost: { hemat: 900000, sedang: 1900000, nyaman: 4500000 },
      highlights: [
        { title: 'Pantai Santa Maria, Sal', text: 'Pantai pasir putih panjang dengan dermaga nelayan dan kitesurf.' },
        { title: 'Lembah Santo Antão', text: 'Jalur kaki di punggung gunung hijau dan desa di lembah terjal.' },
        { title: 'Mindelo', text: 'Kota pelabuhan di São Vicente, pusat musik morna.' },
        { title: 'Gunung Fogo', text: 'Mendaki gunung api aktif dan menginap di desa di dalam kalderanya.' }
      ],
      itinerary: [
        'Tiba di Sal, sore di Santa Maria.',
        'Pantai dan kolam garam Pedra de Lume.',
        'Terbang ke São Vicente, malam musik di Mindelo.',
        'Feri ke Santo Antão, mendaki lembah Paul.',
        'Pendakian di Santo Antão.',
        'Kembali ke Mindelo.',
        'Terbang ke Sal dan pulang.'
      ],
      tips: [
        'Penerbangan antarpulau bisa berubah jadwal; sisakan satu hari cadangan sebelum pulang.',
        'Laut di beberapa pantai berarus kuat; berenanglah di area yang dijaga.',
        'Pengunjung biasanya perlu mendaftar daring dan membayar biaya keamanan bandara sebelum tiba; cek aturan terbaru.'
      ],
      photo: { path: '4/4e/20240101_123825_beach_near_Santa_Maria%2C_Sal%2C_Cabo_Verde.jpg', w: 5184, by: 'Tbo47', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#9fd0ea', '#e4f2f4', '#fff3d6', '#8a7f70', '#5f5a50', '#3a3632', '#2f8fbf'], sun: [80, 56] }
    },
    {
      id: 'masai-mara',
      name: 'Masai Mara',
      place: 'Kenya',
      country: 'Kenya',
      region: 'afrika-timur',
      coords: [-1.4061, 35.0089],
      categories: ['satwa'],
      tagline: 'Sabana tanpa batas, migrasi besar, dan desa suku Maasai.',
      summary: 'Masai Mara adalah kelanjutan ekosistem Serengeti di sisi Kenya, padang rumput terbuka yang dihuni singa, macan tutul, gajah, dan jerapah. Juli sampai Oktober, jutaan wildebeest dan zebra datang dalam migrasi besar dan menyeberangi Sungai Mara yang penuh buaya. Nairobi, titik berangkatnya, punya taman nasional di pinggir kota.',
      bestTime: 'Juli–Oktober',
      bestTimeNote: 'Musim migrasi dan musim kering. Januari–Februari juga kering dan lebih sepi; April–Mei hujan lebat.',
      days: [4, 5],
      gateway: 'Bandara Jomo Kenyatta, Nairobi (NBO)',
      access: 'Dari Nairobi ke Mara sekitar 5–6 jam lewat jalan darat dengan mobil safari, atau sekitar 45 menit dengan pesawat kecil dari Bandara Wilson.',
      visa: 'Kenya mewajibkan Electronic Travel Authorization (eTA) yang diajukan daring sebelum berangkat untuk hampir semua pengunjung. Cek aturan terbaru.',
      currency: 'Shilling Kenya (KES); dolar AS diterima untuk safari',
      flight: 'Transit (mis. di Timur Tengah), total sekitar 12–16 jam',
      cost: { hemat: 3000000, sedang: 6000000, nyaman: 15000000 },
      highlights: [
        { title: 'Game drive', text: 'Safari pagi dan sore mencari singa, macan tutul, gajah, dan cheetah.' },
        { title: 'Penyeberangan Sungai Mara', text: 'Ribuan wildebeest menyeberangi sungai saat musim migrasi.' },
        { title: 'Balon udara', text: 'Terbang di atas sabana saat matahari terbit, lalu sarapan di padang.' },
        { title: 'Pusat Gajah Sheldrick', text: 'Panti asuhan anak gajah di Nairobi, dilanjutkan Giraffe Centre.' }
      ],
      itinerary: [
        'Tiba di Nairobi, sore di Giraffe Centre.',
        'Ke Masai Mara, game drive sore.',
        'Game drive seharian, atau balon udara pagi.',
        'Game drive pagi, berkunjung ke desa Maasai.',
        'Kembali ke Nairobi dan pulang.'
      ],
      tips: [
        'Pesan safari dan penginapan musim migrasi berbulan-bulan sebelumnya.',
        'Kenya melarang kantong plastik sekali pakai; jangan membawanya di koper.',
        'Pakai baju warna netral; warna biru tua dan hitam menarik lalat tsetse.'
      ],
      photo: { path: '6/64/African_bush_elephant_%28Loxodonta_africana%29%2C_Masai_Mara.jpg', w: 5068, by: 'Hobbyfotowiki', license: 'CC0' },
      scene: { type: 'sabana', palette: ['#f5c38a', '#fbe8c8', '#fff0cc', '#b9a36e', '#d0ae6a', '#8a7040', '#6a7a3a'], sun: [80, 70] }
    },
    {
      id: 'lalibela',
      name: 'Lalibela & Simien',
      place: 'Ethiopia',
      country: 'Ethiopia',
      region: 'afrika-timur',
      coords: [12.0317, 39.0476],
      categories: ['budaya', 'gunung'],
      tagline: 'Gereja dipahat dari batu dan tebing dataran tinggi Afrika.',
      summary: 'Ethiopia adalah negara dataran tinggi dengan sejarah dan tradisi Kristen Ortodoks yang sangat tua. Di Lalibela, sebelas gereja abad ke-12 dipahat langsung ke dalam batuan, dan masih dipakai beribadah. Di utara, Pegunungan Simien menawarkan tebing dramatis dan kawanan babun gelada yang hanya ada di Ethiopia.',
      bestTime: 'Oktober–Maret',
      bestTimeNote: 'Musim kering dan hijau setelah hujan. Januari ada perayaan Timkat; Juni–September musim hujan di dataran tinggi.',
      days: [5, 7],
      gateway: 'Bandara Bole, Addis Ababa (ADD), lalu Lalibela (LLI)',
      access: 'Terbang Addis Ababa–Lalibela sekitar 1 jam. Ke Simien, terbang ke Gondar lalu sekitar 2,5 jam dengan mobil ke Debark, pintu masuk taman.',
      visa: 'Bisa mengajukan e-Visa turis lewat portal resmi pemerintah Ethiopia sebelum berangkat. Cek aturan terbaru dan situasi keamanan setempat.',
      currency: 'Birr Ethiopia (ETB)',
      flight: 'Transit, total sekitar 12–16 jam, lalu penerbangan domestik',
      cost: { hemat: 1000000, sedang: 2200000, nyaman: 5500000 },
      highlights: [
        { title: 'Gereja batu Lalibela', text: 'Sebelas gereja monolit, termasuk Bete Giyorgis yang berbentuk salib.' },
        { title: 'Pegunungan Simien', text: 'Pendakian di tepi tebing dengan pemandangan lembah sedalam ratusan meter.' },
        { title: 'Babun gelada', text: 'Kawanan primata endemik yang merumput di padang tinggi Simien.' },
        { title: 'Gondar', text: 'Kastel kerajaan abad ke-17 dan pemandian Fasilides.' }
      ],
      itinerary: [
        'Tiba di Addis Ababa, Museum Nasional dan kopi Ethiopia.',
        'Terbang ke Lalibela, kelompok gereja utara.',
        'Gereja selatan dan Bete Giyorgis.',
        'Terbang ke Gondar, kastel kerajaan.',
        'Ke Simien, pendakian dan babun gelada.',
        'Pendakian kedua di Simien.',
        'Kembali ke Gondar dan Addis Ababa, lalu pulang.'
      ],
      tips: [
        'Cek situasi keamanan terbaru sebelum berangkat; kondisi di beberapa wilayah bisa berubah.',
        'Lepas alas kaki di dalam gereja dan bawa kaus kaki.',
        'Addis Ababa di ketinggian sekitar 2.400 meter; beri waktu tubuh menyesuaikan diri.'
      ],
      photo: { path: 'c/cd/Bete_Giyorgis_06.jpg', w: 3153, by: 'Bernard Gagnon', license: 'Domain publik' },
      scene: { type: 'canyon', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#a88a6a', '#8a6a4a', '#5a4a32', '#6f8a4a'], sun: [80, 55] }
    },
    {
      id: 'uganda',
      name: 'Bwindi & Murchison Falls',
      place: 'Uganda',
      country: 'Uganda',
      region: 'afrika-timur',
      coords: [-1.0570, 29.7130],
      categories: ['satwa', 'danau'],
      tagline: 'Gorila gunung di hutan lebat dan Sungai Nil yang menyembur dari celah batu.',
      summary: 'Uganda adalah negara hijau di sumber Sungai Nil. Di barat daya, Hutan Bwindi menjadi rumah bagi hampir separuh gorila gunung yang tersisa di dunia. Di utara, Sungai Nil memaksa diri melewati celah selebar tujuh meter di Murchison Falls, dengan kuda nil, buaya, dan gajah di tepiannya.',
      bestTime: 'Juni–September, Desember–Februari',
      bestTimeNote: 'Musim kering, jalur hutan tidak terlalu licin. Maret–Mei dan Oktober–November lebih basah.',
      days: [6, 8],
      gateway: 'Bandara Internasional Entebbe (EBB)',
      access: 'Perjalanan darat panjang: Entebbe–Bwindi sekitar 9–10 jam, Kampala–Murchison sekitar 5 jam. Pesawat kecil domestik memangkas waktu tempuh.',
      visa: 'Perlu visa Uganda; ajukan e-Visa lewat portal resmi imigrasi Uganda sebelum berangkat. Cek aturan terbaru.',
      currency: 'Shilling Uganda (UGX); dolar AS dipakai untuk izin dan safari',
      flight: 'Transit, total sekitar 14–18 jam',
      cost: { hemat: 3500000, sedang: 6500000, nyaman: 15000000 },
      highlights: [
        { title: 'Trekking gorila Bwindi', text: 'Satu jam bersama keluarga gorila gunung setelah mendaki di hutan.' },
        { title: 'Puncak Murchison Falls', text: 'Berdiri di atas celah tempat Sungai Nil menyembur dengan dahsyat.' },
        { title: 'Kapal di Sungai Nil', text: 'Menyusuri sungai ke kaki air terjun melewati kuda nil dan buaya.' },
        { title: 'Simpanse Kibale', text: 'Trekking simpanse di hutan hujan di antara dua taman.' }
      ],
      itinerary: [
        'Tiba di Entebbe.',
        'Ke Murchison Falls, puncak air terjun sore hari.',
        'Game drive pagi, kapal di Sungai Nil sore.',
        'Perjalanan ke Kibale.',
        'Trekking simpanse, lanjut ke Bwindi.',
        'Trekking gorila di Bwindi.',
        'Desa Batwa atau Danau Bunyonyi.',
        'Kembali ke Entebbe dan pulang.'
      ],
      tips: [
        'Izin trekking gorila terbatas dan mahal; pesan berbulan-bulan sebelumnya lewat Uganda Wildlife Authority atau operator resmi.',
        'Uganda mewajibkan sertifikat vaksin demam kuning saat masuk.',
        'Pakai sepatu mendaki, celana panjang, dan sarung tangan kebun untuk jalur hutan yang berduri.'
      ],
      photo: { path: '6/6e/Murchison_Falls_from_above.jpg', w: 1760, by: 'Oliver Sedlacek', license: 'Domain publik' },
      scene: { type: 'airterjun', palette: ['#a9d2e2', '#e8f3ee', '#fff4da', '#7f9a6a', '#5f7a4a', '#3a5a2e', '#8a7a5a'], sun: [80, 56], kota: false }
    },
    {
      id: 'garden-route',
      name: 'Garden Route',
      place: 'Western Cape, Afrika Selatan',
      country: 'Afrika Selatan',
      region: 'afrika-selatan',
      coords: [-34.0350, 23.0465],
      categories: ['pantai', 'gunung', 'satwa'],
      tagline: 'Jalan pesisir berhutan, laguna, dan paus dari tebing.',
      summary: 'Garden Route adalah jalan pesisir sepanjang sekitar 300 km di selatan Afrika Selatan, antara Mossel Bay dan Storms River. Jalurnya melewati laguna Knysna, pantai Plettenberg Bay, dan hutan Tsitsikamma dengan jembatan gantung di muara sungai. Banyak pelancong menggabungkannya dengan Cape Town dan kawasan anggur Winelands.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Hangat untuk pantai. Juni–November musim paus di Hermanus dan Plettenberg Bay.',
      days: [4, 6],
      gateway: 'Bandara George (GRJ) atau Cape Town (CPT)',
      access: 'Paling enak dengan mobil sewaan (setir kanan, lajur kiri). Cape Town–Knysna sekitar 6 jam lewat jalan N2; bisa disinggahi bertahap.',
      visa: ask('Afrika Selatan'),
      currency: 'Rand Afrika Selatan (ZAR)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Tsitsikamma', text: 'Jembatan gantung Storms River di atas muara, dan jalur hutan pantai.' },
        { title: 'Knysna', text: 'Laguna besar yang diapit tebing The Heads.' },
        { title: 'Plettenberg Bay', text: 'Pantai, lumba-lumba, dan musim paus.' },
        { title: 'Oudtshoorn', text: 'Gua Cango dan peternakan burung unta di balik pegunungan.' }
      ],
      itinerary: [
        'Tiba di George, ke Wilderness.',
        'Oudtshoorn dan Gua Cango.',
        'Knysna: The Heads dan kapal di laguna.',
        'Plettenberg Bay, kapal lihat lumba-lumba atau paus.',
        'Tsitsikamma dan jembatan gantung.',
        'Kembali ke George atau lanjut ke Cape Town.'
      ],
      tips: [
        'Mengemudilah siang hari dan jangan tinggalkan barang terlihat di mobil.',
        'Air laut di sini dingin bahkan di musim panas.',
        'Sebagian taman nasional memungut biaya harian; Wild Card lebih hemat untuk banyak taman.'
      ],
      photo: { path: '5/58/South_Africa_The_Garden_Route.JPG', w: 1280, by: 'Dekokerd', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#4f7a5a', '#3fa8b4', '#e9e0c8', '#1f8fb0'], sun: [300, 52], peak: true }
    },
    {
      id: 'okavango',
      name: 'Delta Okavango',
      place: 'Botswana',
      country: 'Botswana',
      region: 'afrika-selatan',
      coords: [-19.3000, 22.8500],
      categories: ['satwa', 'danau'],
      tagline: 'Delta di tengah gurun, perahu mokoro, dan gajah di antara pulau.',
      summary: 'Delta Okavango adalah delta pedalaman yang tidak mengalir ke laut, membanjiri Gurun Kalahari dan membentuk labirin kanal, laguna, dan pulau. Pengunjung menyusurinya dengan mokoro, perahu kano tradisional, dan safari dari kamp terpencil. Di dekatnya, Taman Nasional Chobe dikenal dengan kawanan gajah terbesar di Afrika.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Air banjir tiba saat musim kering, dan satwa berkumpul di sekitarnya. November–Maret hijau, hujan, dan musim burung.',
      days: [4, 6],
      gateway: 'Bandara Maun (MUB)',
      access: 'Maun adalah gerbang delta. Kamp di dalam delta dicapai dengan pesawat kecil; alternatif hemat adalah tur mokoro sehari atau berkemah dari Maun.',
      visa: ask('Botswana'),
      currency: 'Pula Botswana (BWP); dolar AS diterima di kamp safari',
      flight: 'Transit dua kali, total sekitar 20–24 jam',
      cost: { hemat: 3000000, sedang: 7000000, nyaman: 20000000 },
      highlights: [
        { title: 'Mokoro', text: 'Meluncur pelan di kanal di antara bunga lili air dan papirus.' },
        { title: 'Safari di pulau', text: 'Berjalan kaki atau game drive mencari gajah, singa, dan kuda nil.' },
        { title: 'Penerbangan panorama', text: 'Pesawat kecil atau helikopter di atas labirin air delta.' },
        { title: 'Chobe', text: 'Kapal di Sungai Chobe bersama ratusan gajah yang datang minum.' }
      ],
      itinerary: [
        'Tiba di Maun, penerbangan panorama sore.',
        'Terbang ke kamp di delta, mokoro sore.',
        'Safari jalan kaki dan game drive.',
        'Kembali ke Maun, lanjut ke Kasane.',
        'Kapal di Sungai Chobe.',
        'Ke Victoria Falls, lalu pulang.'
      ],
      tips: [
        'Kamp di delta mahal tetapi biasanya sudah termasuk makan dan aktivitas; bandingkan dengan tur dari Maun.',
        'Pesawat kecil membatasi bagasi sekitar 20 kg dalam tas lunak.',
        'Delta mudah digabung dengan Victoria Falls dan Chobe dalam satu perjalanan.'
      ],
      photo: { path: 'c/c0/Okavango-delta-sunrise-april-2025.jpg', w: 5184, by: 'Richardk85', license: 'CC0' },
      scene: { type: 'sabana', palette: ['#f5c38a', '#fbe8c8', '#fff0cc', '#a8a36e', '#9ab06a', '#5a7040', '#3f8fa0'], sun: [300, 70], elephant: true }
    },
    {
      id: 'mozambik',
      name: 'Kepulauan Bazaruto',
      place: 'Mozambik',
      country: 'Mozambik',
      region: 'afrika-selatan',
      coords: [-21.7500, 35.4500],
      categories: ['pantai', 'laut'],
      tagline: 'Bukit pasir, laut toska, dan perahu dhow di Samudra Hindia.',
      summary: 'Pesisir Mozambik adalah salah satu yang paling sepi dan indah di Afrika. Kepulauan Bazaruto adalah taman nasional laut dengan bukit pasir putih, terumbu karang, dan dugong. Kota pantai Vilankulo menjadi pangkalannya, dengan perahu dhow tradisional yang berlayar ke pulau-pulau. Lebih ke selatan, Tofo terkenal dengan hiu paus dan pari manta.',
      bestTime: 'Mei–November',
      bestTimeNote: 'Kering dan sejuk. Desember–Maret panas dan hujan, dengan risiko siklon.',
      days: [4, 6],
      gateway: 'Bandara Vilankulo (VNX) atau Maputo (MPM)',
      access: 'Terbang dari Johannesburg atau Maputo ke Vilankulo. Pulau-pulau dicapai dengan kapal atau dhow sekitar 1 jam. Tofo sekitar 7 jam dengan mobil dari Maputo.',
      visa: ask('Mozambik'),
      currency: 'Metical Mozambik (MZN); rand dan dolar AS sering diterima',
      flight: 'Transit dua kali, total sekitar 20–24 jam',
      cost: { hemat: 1500000, sedang: 3500000, nyaman: 12000000 },
      highlights: [
        { title: 'Pulau Bazaruto', text: 'Bukit pasir raksasa dengan pemandangan laguna toska.' },
        { title: 'Snorkeling Two Mile Reef', text: 'Terumbu karang dengan ikan tropis, penyu, dan kadang lumba-lumba.' },
        { title: 'Pelayaran dhow', text: 'Berlayar dengan perahu kayu tradisional ke pulau-pulau.' },
        { title: 'Hiu paus di Tofo', text: 'Berenang bersama hiu paus dan menyelam dengan pari manta.' }
      ],
      itinerary: [
        'Tiba di Vilankulo, sore di pantai.',
        'Dhow ke Pulau Bazaruto dan bukit pasirnya.',
        'Snorkeling di Two Mile Reef.',
        'Bersantai atau lanjut ke Tofo.',
        'Pulang lewat Maputo atau Johannesburg.'
      ],
      tips: [
        'Minum obat atau ikuti saran dokter tentang pencegahan malaria sebelum berangkat.',
        'Bawa uang tunai; ATM jarang di luar kota besar.',
        'Biaya taman nasional laut Bazaruto biasanya dibayar terpisah dari tur.'
      ],
      photo: { path: 'a/a3/View_east_towards_a_Bazaruto_Archipelago_island.JPG', w: 1296, by: 'Brian Dell', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#e9dcb8', '#3fb7c4', '#f4ead2', '#1f9fb6'], sun: [300, 52], dhow: true }
    },
    {
      id: 'etosha',
      name: 'Etosha',
      place: 'Namibia',
      country: 'Namibia',
      region: 'afrika-selatan',
      coords: [-19.0000, 15.9200],
      categories: ['satwa', 'gurun'],
      tagline: 'Padang garam putih dan satwa yang berkumpul di sumber air.',
      summary: 'Taman Nasional Etosha berpusat pada padang garam putih yang luas, bekas danau yang mengering. Di musim kering, gajah, jerapah, zebra, singa, dan badak hitam berkumpul di sumber-sumber air di tepiannya, sehingga mudah dilihat bahkan dari mobil sendiri. Sumber air yang diterangi lampu di kamp memungkinkan pengamatan satwa sampai malam.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kering, satwa berkumpul di sumber air. Desember–Maret hijau, panas, dan satwa lebih tersebar.',
      days: [3, 4],
      gateway: 'Bandara Internasional Hosea Kutako, Windhoek (WDH)',
      access: 'Windhoek–Etosha sekitar 4,5–5 jam dengan mobil. Jalan di dalam taman berupa kerikil yang bisa dilalui mobil biasa; banyak pelancong menyetir sendiri.',
      visa: ask('Namibia'),
      currency: 'Dolar Namibia (NAD); rand Afrika Selatan juga berlaku',
      flight: 'Transit dua kali, total sekitar 20–24 jam',
      cost: { hemat: 1500000, sedang: 3000000, nyaman: 8000000 },
      highlights: [
        { title: 'Padang garam Etosha', text: 'Hamparan putih yang begitu luas sampai terlihat dari antariksa.' },
        { title: 'Sumber air Okaukuejo', text: 'Sumber air berlampu di kamp, tempat badak dan gajah datang malam hari.' },
        { title: 'Safari menyetir sendiri', text: 'Berpindah dari satu sumber air ke yang lain dengan peta taman.' },
        { title: 'Badak hitam', text: 'Salah satu tempat terbaik di Afrika untuk melihat badak hitam.' }
      ],
      itinerary: [
        'Tiba di Windhoek, menginap semalam.',
        'Ke Etosha, sore di sumber air Okaukuejo.',
        'Menyetir ke timur lewat Halali, menginap di Namutoni.',
        'Game drive pagi, kembali ke Windhoek atau lanjut ke Sossusvlei.'
      ],
      tips: [
        'Pesan penginapan di dalam taman jauh hari; kamp sering penuh di musim kering.',
        'Patuhi jam buka gerbang; mobil wajib berada di kamp sebelum matahari terbenam.',
        'Jangan turun dari mobil di luar area yang diizinkan.'
      ],
      photo: { path: '4/47/Waterhole_Okaukuejo_Camp_in_Etosha_National_Park.jpg', w: 4032, by: 'Hka1987', license: 'CC0' },
      scene: { type: 'sabana', palette: ['#9cc8e8', '#eef0e6', '#fff4d6', '#e8e4d8', '#c9b48a', '#8a7a52', '#6a6a3a'], sun: [80, 54] }
    },
    {
      id: 'seychelles',
      name: 'Seychelles',
      place: 'Mahé, Praslin, dan La Digue',
      country: 'Seychelles',
      region: 'samudra-hindia',
      coords: [-4.6191, 55.4513],
      categories: ['pantai', 'laut'],
      tagline: 'Batu granit raksasa di pantai pasir putih dan laut jernih.',
      summary: 'Seychelles adalah kepulauan granit di Samudra Hindia, dengan pantai yang dibingkai batu-batu besar berwarna merah muda keabuan, mirip pantai Belitung. Di Praslin ada hutan Vallée de Mai dengan palem coco de mer yang buahnya terbesar di dunia, dan di La Digue orang berkeliling dengan sepeda ke Anse Source d’Argent.',
      bestTime: 'April–Mei, Oktober–November',
      bestTimeNote: 'Peralihan musim: laut tenang dan jernih. Hangat sepanjang tahun; Desember–Februari lebih lembap dan sering hujan.',
      days: [5, 7],
      gateway: 'Bandara Internasional Seychelles, Mahé (SEZ)',
      access: 'Mahé–Praslin sekitar 1 jam dengan feri cepat atau 15 menit dengan pesawat kecil. Praslin–La Digue sekitar 15 menit dengan feri. Di La Digue, sewa sepeda.',
      visa: 'Seychelles tidak mewajibkan visa untuk semua kewarganegaraan; izin kunjungan diberikan saat tiba, tetapi wajib mengajukan Travel Authorization daring sebelum berangkat. Cek aturan terbaru.',
      currency: 'Rupee Seychelles (SCR)',
      flight: 'Transit (mis. di Timur Tengah), total sekitar 11–15 jam',
      cost: { hemat: 2000000, sedang: 4000000, nyaman: 12000000 },
      highlights: [
        { title: 'Anse Source d’Argent', text: 'Pantai La Digue dengan batu granit raksasa dan laut dangkal.' },
        { title: 'Vallée de Mai', text: 'Hutan palem coco de mer dan burung kakatua hitam di Praslin.' },
        { title: 'Anse Lazio', text: 'Pantai pasir putih di Praslin yang sering masuk daftar terbaik dunia.' },
        { title: 'Morne Seychellois', text: 'Jalur pendakian di hutan pegunungan Mahé dengan pemandangan pantai.' }
      ],
      itinerary: [
        'Tiba di Mahé, sore di Beau Vallon.',
        'Victoria dan pendakian Morne Blanc.',
        'Feri ke Praslin, sore di Anse Lazio.',
        'Vallée de Mai dan snorkeling di Pulau Curieuse.',
        'Feri ke La Digue, bersepeda ke Anse Source d’Argent.',
        'Grand Anse dan pantai lain di La Digue.',
        'Kembali ke Mahé dan pulang.'
      ],
      tips: [
        'Harga makan di resor mahal; warung takeaway Kreol jauh lebih hemat.',
        'Beberapa pantai berarus kuat di musim angin; perhatikan bendera peringatan.',
        'Anse Source d’Argent berada di dalam perkebunan L’Union yang memungut biaya masuk.'
      ],
      photo: { path: '6/6a/Heavenly_Seychelles_%28Unsplash%29.jpg', w: 2592, by: 'Yannick Bakker', license: 'CC0' },
      scene: { type: 'granit', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#c9a69a', '#9a7a72', '#f4ead2', '#1fb0c4'], sun: [80, 52] }
    },
    {
      id: 'essaouira',
      name: 'Essaouira',
      place: 'Maroko',
      country: 'Maroko',
      region: 'afrika-utara',
      coords: [31.5125, -9.7700],
      categories: ['pantai', 'budaya', 'kota'],
      tagline: 'Medina bertembok putih, perahu nelayan biru, dan angin Atlantik.',
      summary: 'Essaouira adalah kota pelabuhan di pesisir Atlantik dengan medina berdinding yang masuk daftar Warisan Dunia UNESCO. Benteng Skala de la Ville menghadap ombak, perahu nelayan biru berjajar di pelabuhan, dan angin yang hampir selalu bertiup membuat pantainya jadi tempat favorit selancar angin dan kitesurf. Suasananya jauh lebih santai daripada Marrakech.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim panas tetap sejuk karena angin laut, sekitar 22–26°C; Juni–Agustus anginnya paling kencang. November–Maret lebih dingin dan kadang hujan.',
      days: [2, 3],
      gateway: 'Bandara Menara, Marrakech (RAK) atau Bandara Mogador, Essaouira (ESU)',
      access: 'Dari Marrakech sekitar 3 jam dengan bus Supratours atau CTM, atau mobil sewaan. Bandara Essaouira kecil dan hanya melayani sedikit rute dari Eropa. Di dalam medina, cukup jalan kaki.',
      visa: ask('Maroko'),
      currency: 'Dirham Maroko (MAD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3500000 },
      highlights: [
        { title: 'Skala de la Ville', text: 'Benteng tepi laut abad ke-18 dengan deretan meriam perunggu menghadap Atlantik.' },
        { title: 'Pelabuhan nelayan', text: 'Perahu biru, lelang ikan pagi, dan kios ikan bakar segar di dekat dermaga.' },
        { title: 'Medina', text: 'Gang putih-biru dengan bengkel ukiran kayu thuya, galeri, dan pasar rempah.' },
        { title: 'Pantai Essaouira dan Sidi Kaouki', text: 'Pantai panjang berangin untuk kitesurf, selancar angin, atau berkuda di pasir.' }
      ],
      itinerary: [
        'Tiba dari Marrakech, sore di Skala de la Ville dan senja di benteng pelabuhan.',
        'Pagi di pelabuhan nelayan, siang menjelajah medina dan bengkel kayu thuya, sore di pantai.',
        'Kitesurf atau berkuda di Sidi Kaouki, mampir ke koperasi minyak argan, lalu kembali ke Marrakech.'
      ],
      tips: [
        'Bawa jaket tipis meski musim panas; angin dari laut membuat sore dan malam terasa dingin.',
        'Di kios ikan bakar pelabuhan, sepakati harga per kilo dan biaya memasak sebelum ikan dipilih.',
        'Festival Musik Gnaoua biasanya digelar akhir Juni; penginapan cepat penuh, jadi pesan jauh hari.'
      ],
      photo: { path: '2/26/Essaouira_Ramparts_-_February_2026.jpg', w: 7288, by: 'Christinagrabelusshaikh', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'medina', palette: ['#9cc6e6', '#e6eef4', '#fff2d6', '#f2ece2', '#4f86c0', '#2f5f96', '#2f8fbf'], sun: [300, 54] }
    },
    {
      id: 'atlas-imlil',
      name: 'Pegunungan Atlas & Imlil',
      place: 'Atlas Tinggi, Maroko',
      country: 'Maroko',
      region: 'afrika-utara',
      coords: [31.1372, -7.9196],
      categories: ['gunung', 'budaya'],
      tagline: 'Desa Berber, puncak tertinggi Afrika Utara, dan ksar tanah liat di tepi gurun.',
      summary: 'Imlil adalah desa Berber di Atlas Tinggi, sekitar satu setengah jam dari Marrakech, dan titik awal pendakian Gunung Toubkal (4.167 m), puncak tertinggi di Afrika Utara. Di seberang celah Tizi n’Tichka, Aït Benhaddou adalah ksar tanah liat Warisan Dunia UNESCO yang sering dipakai sebagai lokasi film. Gempa September 2023 merusak banyak desa di kawasan ini, dan sebagian masih dibangun kembali.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cuaca paling stabil untuk mendaki. November–Maret puncak Toubkal bersalju dan perlu crampon serta pengalaman; Juli–Agustus lembah panas tetapi puncaknya tetap dingin.',
      days: [3, 4],
      gateway: 'Bandara Menara, Marrakech (RAK)',
      access: 'Dari Marrakech ke Imlil sekitar 1,5 jam dengan taksi bersama lewat Asni atau mobil sewaan. Aït Benhaddou sekitar 4 jam dari Marrakech lewat jalan gunung Tizi n’Tichka; biasanya dengan mobil sewaan atau tur.',
      visa: ask('Maroko'),
      currency: 'Dirham Maroko (MAD)',
      flight: 'Transit, total sekitar 18–22 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3500000 },
      highlights: [
        { title: 'Gunung Toubkal', text: 'Pendakian dua hari dari Imlil, bermalam di pondok gunung sekitar 3.200 m, lalu ke puncak saat subuh.' },
        { title: 'Imlil dan Lembah Aït Mizane', text: 'Desa bertingkat di lereng, kebun kenari, dan jalan setapak ke desa Aroumd.' },
        { title: 'Tizi n’Tichka', text: 'Jalan berkelok melintasi celah sekitar 2.260 m dengan pemandangan lembah Atlas.' },
        { title: 'Aït Benhaddou', text: 'Ksar berbenteng dari tanah liat di atas bukit, paling indah saat matahari terbenam.' }
      ],
      itinerary: [
        'Dari Marrakech ke Imlil, sore jalan kaki ke desa Aroumd.',
        'Mendaki bersama pemandu ke pondok Toubkal, sekitar 5–6 jam.',
        'Ke puncak Toubkal saat subuh, lalu turun kembali ke Imlil.',
        'Melintasi Tizi n’Tichka ke Aït Benhaddou, lalu menginap di sana atau kembali ke Marrakech.'
      ],
      tips: [
        'Pendakian di Taman Nasional Toubkal wajib didampingi pemandu gunung berlisensi; atur lewat penginapan di Imlil.',
        'Bawa jaket tebal dan sarung tangan; suhu di puncak bisa di bawah nol meski musim semi.',
        'Menginap dan memakai pemandu dari desa setempat membantu warga yang masih memulihkan diri dari gempa 2023.'
      ],
      photo: { path: '2/21/%22Hervorragendes_Beispiel_marokkanischer_Lehmbauarchitektur%22._11.jpg', w: 5906, by: 'Holger Uwe Schmitt', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#9fcbe8', '#eaf0ee', '#fff3d6', '#b07a5a', '#8a5a3e', '#5a3a2a', '#6f8a4a'], sun: [80, 56], calm: true }
    },
    {
      id: 'casablanca-rabat',
      name: 'Casablanca & Rabat',
      place: 'Maroko',
      country: 'Maroko',
      region: 'afrika-utara',
      coords: [33.6084, -7.6325],
      categories: ['kota', 'budaya'],
      tagline: 'Masjid di atas ombak Atlantik dan ibu kota berkasbah biru-putih.',
      summary: 'Casablanca adalah kota terbesar Maroko dan gerbang utama penerbangan internasionalnya. Masjid Hassan II berdiri di atas laut dengan menara sekitar 210 m, dan termasuk sedikit masjid di Maroko yang bisa dikunjungi non-Muslim lewat tur. Satu jam ke utara dengan kereta, Rabat adalah ibu kota yang tenang dengan Kasbah Oudaya, Menara Hassan, dan reruntuhan Chellah.',
      bestTime: 'Maret–Juni, September–November',
      bestTimeNote: 'Pesisir Atlantik relatif sejuk sepanjang tahun. Juli–Agustus hangat dan ramai; Desember–Februari lebih sering hujan.',
      days: [2, 3],
      gateway: 'Bandara Mohammed V, Casablanca (CMN)',
      access: 'Kereta ONCF dari bandara ke stasiun Casa Voyageurs sekitar 40 menit. Casablanca–Rabat sekitar 1 jam dengan kereta ONCF biasa atau kereta cepat Al Boraq. Kedua kota punya trem.',
      visa: ask('Maroko'),
      currency: 'Dirham Maroko (MAD)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 4000000 },
      highlights: [
        { title: 'Masjid Hassan II', text: 'Masjid raksasa di tepi laut dengan ukiran kayu cedar, zellige, dan atap yang bisa dibuka.' },
        { title: 'Corniche dan Habous', text: 'Jalan tepi pantai Ain Diab dan kawasan Habous dengan pasar serta toko kue Maroko.' },
        { title: 'Kasbah Oudaya', text: 'Benteng di muara Sungai Bou Regreg dengan gang bercat biru-putih dan Taman Andalusia.' },
        { title: 'Menara Hassan dan Chellah', text: 'Menara masjid abad ke-12 yang tak pernah selesai, makam Mohammed V, dan reruntuhan Romawi-Merinid.' }
      ],
      itinerary: [
        'Tiba di Casablanca, sore di Masjid Hassan II dan Corniche.',
        'Tur Masjid Hassan II pagi, kawasan Habous dan pusat kota berarsitektur art deco, lalu kereta ke Rabat.',
        'Kasbah Oudaya, Menara Hassan, makam Mohammed V, dan Chellah, lalu kembali ke Casablanca untuk pulang.'
      ],
      tips: [
        'Tur Masjid Hassan II berlangsung beberapa kali sehari di luar waktu salat; pada hari Jumat jadwalnya lebih sedikit.',
        'Untuk kereta Al Boraq, beli tiket di aplikasi atau situs ONCF; harganya naik mendekati jam berangkat.',
        'Kenakan pakaian yang menutup bahu dan lutut saat tur masjid; sepatu dilepas dan dibawa dalam kantong.'
      ],
      photo: { path: '3/3e/%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%AD%D8%B3%D9%86_%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A.jpg', w: 4000, by: 'RIM 75', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'skyline', palette: ['#9fd0ea', '#e4f2f4', '#fff3d6', '#e8dcc4', '#b89a72', '#6a5a4a', '#2f8fbf'], sun: [300, 60], landmark: 'masjid', water: true }
    },
    {
      id: 'alexandria',
      name: 'Alexandria',
      place: 'Mesir',
      country: 'Mesir',
      region: 'afrika-utara',
      coords: [31.2001, 29.9187],
      categories: ['kota', 'budaya', 'pantai'],
      tagline: 'Kota Aleksander Agung di tepi Mediterania.',
      summary: 'Alexandria didirikan Aleksander Agung pada 331 SM dan pernah menjadi pusat ilmu dunia kuno, rumah Mercusuar Faros dan Perpustakaan Besar. Kini kota pelabuhan ini dikenal lewat Corniche yang memanjang di tepi Mediterania, Benteng Qaitbay di bekas lokasi mercusuar, dan Bibliotheca Alexandrina yang modern. Udaranya lebih sejuk dari Kairo, dan makanan lautnya terkenal.',
      bestTime: 'April–Juni, September–November',
      bestTimeNote: 'Hangat dan cerah. Juli–Agustus lembap dan pantai sangat ramai oleh wisatawan domestik; Desember–Februari berangin dan kadang hujan.',
      days: [2, 3],
      gateway: 'Bandara Borg el-Arab, Alexandria (HBE) atau Bandara Internasional Kairo (CAI)',
      access: 'Dari Bandara Borg el-Arab ke pusat kota sekitar 1 jam dengan taksi. Dari Kairo sekitar 2,5–3 jam dengan kereta dari Stasiun Ramses, atau sekitar 3 jam lewat jalan tol gurun. Di dalam kota, taksi daring dan trem tua.',
      visa: EGYPT,
      currency: 'Pound Mesir (EGP)',
      flight: 'Transit, total sekitar 14–18 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3500000 },
      highlights: [
        { title: 'Benteng Qaitbay', text: 'Benteng abad ke-15 di ujung semenanjung, dibangun di lokasi Mercusuar Faros.' },
        { title: 'Bibliotheca Alexandrina', text: 'Perpustakaan modern berbentuk piringan miring, dengan museum manuskrip dan barang antik.' },
        { title: 'Katakombe Kom el-Shoqafa', text: 'Makam bawah tanah abad ke-2 yang memadukan gaya Mesir, Yunani, dan Romawi.' },
        { title: 'Corniche dan Montaza', text: 'Jalan tepi laut belasan kilometer, berujung di taman Istana Montaza.' }
      ],
      itinerary: [
        'Tiba, sore menyusuri Corniche dan makan ikan bakar di dekat pelabuhan timur.',
        'Benteng Qaitbay pagi, Bibliotheca Alexandrina, sore di Pilar Pompey dan Katakombe Kom el-Shoqafa.',
        'Taman Istana Montaza, Museum Nasional Alexandria, lalu kembali ke Kairo atau pulang.'
      ],
      tips: [
        'Di restoran ikan, pilih ikan mentah dari etalase dan tanyakan harga per kilo sebelum dimasak.',
        'Menyeberang jalan Corniche ramai dan cepat; gunakan jembatan atau terowongan penyeberangan bila ada.',
        'Hindari datang saat libur Idulfitri dan musim panas bila ingin kota yang lebih lengang.'
      ],
      photo: { path: '7/79/Castle_of_Qitbay_-14.JPG', w: 6016, by: 'Ahmed Younis Sif Saad', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'skyline', palette: ['#9fd0ea', '#e4f2f4', '#fff3d6', '#e6d6b6', '#b89a6a', '#6a5a42', '#2f8fbf'], sun: [300, 60], water: true }
    },
    {
      id: 'siwa',
      name: 'Oasis Siwa & Gurun Putih',
      place: 'Gurun Barat, Mesir',
      country: 'Mesir',
      region: 'afrika-utara',
      coords: [29.2032, 25.5195],
      categories: ['gurun', 'budaya'],
      tagline: 'Oasis terpencil di tepi Laut Pasir Besar dan batu kapur putih di tengah gurun.',
      summary: 'Siwa adalah oasis di Gurun Barat dekat perbatasan Libya, dengan kebun kurma, danau garam, dan reruntuhan kota lumpur-garam Shali. Di sini berdiri Kuil Orakel Amun yang dikunjungi Aleksander Agung. Lebih jauh ke tenggara, Gurun Putih di dekat Farafra dipenuhi batu kapur putih berbentuk jamur yang dipahat angin, tempat berkemah di bawah langit penuh bintang.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Siang hangat dan nyaman. Desember–Februari malam di gurun bisa mendekati nol derajat; Mei–September terlalu panas untuk berkemah.',
      days: [6, 7],
      gateway: 'Bandara Internasional Kairo (CAI)',
      access: 'Dari Kairo ke Siwa sekitar 9–10 jam dengan bus malam lewat Marsa Matruh, atau dari Alexandria sekitar 8 jam. Siwa–Bahariya lewat jalur gurun perlu izin dan mobil 4x4, biasanya diatur operator tur. Bahariya ke Kairo sekitar 4–5 jam.',
      visa: EGYPT,
      currency: 'Pound Mesir (EGP)',
      flight: 'Transit, total sekitar 14–17 jam',
      cost: { hemat: 700000, sedang: 1600000, nyaman: 4500000 },
      highlights: [
        { title: 'Benteng Shali', text: 'Reruntuhan kota tua dari lumpur bercampur garam di tengah Siwa, dengan pemandangan oasis dari atas.' },
        { title: 'Kuil Orakel Amun', text: 'Kuil di bukit Aghurmi tempat Aleksander Agung meminta ramalan pada 331 SM.' },
        { title: 'Laut Pasir Besar', text: 'Safari 4x4 ke bukit pasir, sandboarding, dan berendam di mata air panas Bir Wahed.' },
        { title: 'Gurun Putih', text: 'Batu kapur putih berbentuk jamur dan ayam di dataran pasir, dilengkapi Gurun Hitam dan Gunung Kristal.' }
      ],
      itinerary: [
        'Bus atau mobil dari Kairo ke Siwa lewat Marsa Matruh.',
        'Benteng Shali, Kuil Orakel Amun, Mata Air Kleopatra, senja di Pulau Fatnas.',
        'Safari 4x4 ke Laut Pasir Besar, sandboarding, dan mata air panas Bir Wahed.',
        'Gunung Mati (Gebel al-Mawta), berendam di danau garam, malam bebas di pasar Siwa.',
        'Jalur gurun dengan 4x4 dari Siwa ke Oasis Bahariya.',
        'Gurun Hitam, Gunung Kristal, lalu berkemah di Gurun Putih.',
        'Matahari terbit di Gurun Putih, kembali ke Kairo.'
      ],
      tips: [
        'Siwa sangat konservatif; kenakan pakaian tertutup dan minta izin sebelum memotret warga.',
        'ATM di Siwa sedikit; bawa uang tunai cukup dari Kairo atau Alexandria.',
        'Bawa paspor dan salinannya; ada beberapa pos pemeriksaan di jalan gurun.'
      ],
      photo: { path: '4/4a/Al_Farafrah%2C_New_Valley_Governorate%2C_Egypt_-_panoramio_%2821%29.jpg', w: 5352, by: 'L-BBE', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'gurun', palette: ['#8fbfe6', '#f6ead6', '#fff2d8', '#f0e4cc', '#e2c79a', '#b89a6a', '#5f7f4a'], sun: [80, 60] }
    },
    {
      id: 'drakensberg',
      name: 'Drakensberg',
      place: 'KwaZulu-Natal, Afrika Selatan',
      country: 'Afrika Selatan',
      region: 'afrika-selatan',
      coords: [-28.6960, 28.9350],
      categories: ['gunung', 'budaya'],
      tagline: 'Dinding basal raksasa, air terjun tinggi, dan lukisan batu suku San.',
      summary: 'Drakensberg adalah barisan pegunungan tertinggi di Afrika Selatan, membentang di perbatasan Lesotho. Taman uKhahlamba-Drakensberg masuk daftar Warisan Dunia UNESCO karena lanskapnya dan ribuan lukisan batu suku San. Ikon utamanya Amphitheatre, dinding tebing sepanjang sekitar 5 km tempat Air Terjun Tugela jatuh bertingkat dari puncak.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Cuaca cerah dan nyaman untuk mendaki. Desember–Februari hijau tetapi sering badai petir sore; Juni–Agustus kering, dingin, dan kadang bersalju.',
      days: [3, 4],
      gateway: 'Bandara King Shaka, Durban (DBN) atau Johannesburg (JNB)',
      access: 'Dari Durban sekitar 3–4 jam berkendara ke Drakensberg Tengah atau Utara; dari Johannesburg sekitar 4–5 jam ke Royal Natal. Transportasi umum hampir tidak ada; sewa mobil.',
      visa: ask('Afrika Selatan'),
      currency: 'Rand Afrika Selatan (ZAR)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 5000000 },
      highlights: [
        { title: 'Amphitheatre dan Ngarai Tugela', text: 'Jalur sungai di Royal Natal menuju kaki dinding Amphitheatre.' },
        { title: 'Sentinel Peak', text: 'Pendakian dari Witsieshoek dengan tangga rantai ke puncak Amphitheatre dan bibir Air Terjun Tugela.' },
        { title: 'Giant’s Castle', text: 'Gua utama dengan lukisan batu suku San dan tempat mengamati burung nasar janggut.' },
        { title: 'Cathedral Peak', text: 'Lembah hijau dan puncak runcing dengan banyak jalur mendaki sehari.' }
      ],
      itinerary: [
        'Berkendara dari Durban ke Drakensberg Tengah, sore jalan pendek di Cathedral Peak.',
        'Ke Giant’s Castle, lukisan batu San di Main Caves, lalu pindah ke Royal Natal.',
        'Jalur Ngarai Tugela atau pendakian Sentinel Peak ke puncak Amphitheatre.',
        'Pagi santai di penginapan lereng gunung, lalu kembali ke Durban atau Johannesburg.'
      ],
      tips: [
        'Mulai mendaki pagi; di musim panas badai petir biasanya datang setelah tengah hari.',
        'Jangan menyentuh atau menyiram lukisan batu San; ikuti pemandu di situs yang dijaga.',
        'Untuk Sani Pass ke Lesotho, perlu mobil 4x4 dan paspor; cek ketentuan masuk Lesotho lebih dulu.'
      ],
      photo: { path: '2/22/South_Africa_-_Drakensberg_%2816261357780%29.jpg', w: 5313, by: 'Diriye Amey', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'gunung', palette: ['#a9d2e2', '#e8f3ee', '#fff4da', '#7f8f7a', '#5f7a52', '#3a5236', '#6f9a5a'], sun: [80, 60], calm: true }
    },
    {
      id: 'durban',
      name: 'Durban & iSimangaliso',
      place: 'KwaZulu-Natal, Afrika Selatan',
      country: 'Afrika Selatan',
      region: 'afrika-selatan',
      coords: [-29.8587, 31.0218],
      categories: ['kota', 'pantai', 'satwa'],
      tagline: 'Pantai Samudra Hindia yang hangat, kari India, dan kuda nil di muara.',
      summary: 'Durban adalah kota pantai terbesar di pesisir timur Afrika Selatan, dengan laut yang hangat sepanjang tahun dan komunitas keturunan India yang besar, asal hidangan bunny chow. Sekitar tiga jam ke utara, Taman Lahan Basah iSimangaliso, Warisan Dunia UNESCO, punya muara St Lucia yang dihuni kuda nil dan buaya. Di dekatnya, Hluhluwe-iMfolozi adalah taman Big Five yang terkenal dengan pelestarian badaknya.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim dingin yang kering dan tetap hangat, cocok untuk pantai dan safari. Desember–Februari panas, lembap, sering hujan, dan pantai penuh musim liburan.',
      days: [4, 5],
      gateway: 'Bandara King Shaka, Durban (DBN)',
      access: 'Taksi daring dari bandara ke pusat kota atau Umhlanga sekitar 30 menit. Ke St Lucia sekitar 3 jam berkendara; sewa mobil atau ikut tur untuk iSimangaliso dan Hluhluwe-iMfolozi.',
      visa: ask('Afrika Selatan'),
      currency: 'Rand Afrika Selatan (ZAR)',
      flight: 'Transit, total sekitar 16–20 jam',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 5000000 },
      highlights: [
        { title: 'Golden Mile', text: 'Promenade pantai berkilometer-kilometer dari uShaka Marine World sampai Stadion Moses Mabhida.' },
        { title: 'Bunny chow dan pasar rempah', text: 'Roti tawar berisi kari, lalu rempah dan kain di Victoria Street Market dekat Masjid Juma.' },
        { title: 'Muara St Lucia', text: 'Perahu menyusuri muara iSimangaliso melihat kuda nil, buaya, dan burung air.' },
        { title: 'Hluhluwe-iMfolozi', text: 'Taman berbukit yang dihuni badak putih dan hitam, gajah, kerbau, dan singa.' }
      ],
      itinerary: [
        'Tiba, sore di Golden Mile dan uShaka.',
        'Victoria Street Market, Masjid Juma, makan bunny chow, senja dari SkyCar Stadion Moses Mabhida.',
        'Berkendara ke St Lucia, perahu kuda nil sore di muara.',
        'Safari sehari di Hluhluwe-iMfolozi.',
        'Pantai Cape Vidal pagi, kembali ke Durban dan pulang.'
      ],
      tips: [
        'Berenang hanya di pantai yang dijaga, di antara bendera penjaga pantai.',
        'Di pusat kota Durban, gunakan taksi daring pada malam hari dan jangan memamerkan barang berharga.',
        'Di St Lucia, kuda nil sering berjalan di jalan kota pada malam hari; jaga jarak dan jangan mendekat.'
      ],
      photo: { path: 'c/cd/Addington_Beach%2C_Durban%2C_KwaZulu-Natal%2C_South_Africa_%2819892672743%29.jpg', w: 4608, by: 'South African Tourism', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'skyline', palette: ['#8fd0ea', '#e2f4f6', '#fff3d6', '#d6c8a8', '#8a8a7a', '#4a5a5a', '#1f9fc0'], sun: [80, 70], water: true }
    },
    {
      id: 'swakopmund',
      name: 'Swakopmund',
      place: 'Erongo, Namibia',
      country: 'Namibia',
      region: 'afrika-selatan',
      coords: [-22.6784, 14.5266],
      categories: ['pantai', 'gurun', 'kota'],
      tagline: 'Kota bergaya Jerman di tempat Gurun Namib bertemu Atlantik.',
      summary: 'Swakopmund adalah kota pantai yang tenang di pesisir Atlantik Namibia, dengan bangunan peninggalan kolonial Jerman dan kabut pagi yang dibawa arus dingin Benguela. Di sekelilingnya, bukit pasir Gurun Namib menjadi tempat sandboarding dan tur gurun, sementara di Walvis Bay di dekatnya ada flamingo, anjing laut, dan lumba-lumba. Di Sandwich Harbour, bukit pasir turun langsung ke laut.',
      bestTime: 'September–April',
      bestTimeNote: 'Pesisir sejuk dan sering berkabut pagi sepanjang tahun. Desember–Januari musim liburan warga Namibia, penginapan cepat penuh; Mei–Agustus kadang angin timur membawa hawa panas dan debu.',
      days: [3, 4],
      gateway: 'Bandara Walvis Bay (WVB) atau Windhoek (WDH)',
      access: 'Dari Bandara Walvis Bay ke Swakopmund sekitar 40 menit. Dari Windhoek sekitar 4 jam berkendara atau dengan shuttle bus. Swakopmund juga sering dicapai lewat jalan darat dari Sossusvlei, sekitar 5 jam.',
      visa: ask('Namibia'),
      currency: 'Dolar Namibia (NAD); rand Afrika Selatan juga berlaku',
      flight: 'Transit dua kali, total sekitar 20–24 jam',
      cost: { hemat: 1200000, sedang: 2500000, nyaman: 6000000 },
      highlights: [
        { title: 'Sandwich Harbour', text: 'Tur 4x4 di sepanjang pantai tempat bukit pasir tinggi bertemu ombak Atlantik.' },
        { title: 'Living Desert Tour', text: 'Mencari bunglon, ular, dan kadal gurun bersama pemandu di bukit pasir dekat kota.' },
        { title: 'Laguna Walvis Bay', text: 'Flamingo di laguna, lalu kayak atau katamaran bersama anjing laut dan lumba-lumba di Pelican Point.' },
        { title: 'Kota tua dan dermaga', text: 'Bangunan kolonial Jerman seperti Woermannhaus, dan dermaga panjang untuk senja.' }
      ],
      itinerary: [
        'Tiba, sore di kota tua dan senja di dermaga Swakopmund.',
        'Living Desert Tour pagi, sore sandboarding atau quad bike di bukit pasir.',
        'Katamaran atau kayak di Walvis Bay, lalu tur 4x4 ke Sandwich Harbour.',
        'Koloni anjing laut Cape Cross atau Moon Landscape, lalu pulang.'
      ],
      tips: [
        'Bawa jaket; pagi di pesisir sering dingin dan berkabut meski siangnya cerah.',
        'Tur Sandwich Harbour bergantung pada pasang surut; pesan lewat operator yang menyesuaikan jadwal dengan air laut.',
        'Jika menyetir sendiri di jalan kerikil, kurangi kecepatan; banyak kecelakaan terjadi karena mobil tergelincir.'
      ],
      photo: { path: 'a/a7/Mole%2C_Jetty_and_Lighthouse_Swakopmund%2C_Namibia.jpg', w: 4384, by: 'Olga Ernst', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gurun', palette: ['#9cc4e2', '#e4eff6', '#fff2d8', '#e8b47a', '#d08f52', '#a86a3a', '#4f8fb0'], sun: [300, 56] }
    },
    {
      id: 'diani-mombasa',
      name: 'Mombasa & Pantai Diani',
      place: 'Pesisir Kenya',
      country: 'Kenya',
      region: 'afrika-timur',
      coords: [-4.2800, 39.5900],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Benteng Portugis, kota tua Swahili, dan pasir putih di tepi Samudra Hindia.',
      summary: 'Mombasa adalah kota pelabuhan tertua Kenya, dengan Fort Jesus peninggalan Portugis abad ke-16 dan kota tua Swahili yang bergang sempit. Sekitar satu jam ke selatan, Pantai Diani punya pasir putih sepanjang belasan kilometer, laguna yang dilindungi karang, dan monyet colobus di hutan pesisirnya. Banyak pelancong menggabungkannya dengan safari di Masai Mara atau Amboseli.',
      bestTime: 'Desember–Maret, Juli–Oktober',
      bestTimeNote: 'Kering dan cerah; Desember–Maret paling panas dan anginnya cocok untuk kitesurf. April–Juni musim hujan panjang dan laut lebih keruh.',
      days: [4, 5],
      gateway: 'Bandara Moi, Mombasa (MBA)',
      access: 'Dari Bandara Moi ke Diani sekitar 1–2 jam dengan taksi, tergantung antrean feri Likoni; ada juga penerbangan domestik dari Nairobi ke landasan Ukunda dekat Diani. Kereta Madaraka Express menghubungkan Nairobi–Mombasa sekitar 5 jam.',
      visa: 'Kenya mewajibkan Electronic Travel Authorization (eTA) yang diajukan daring sebelum berangkat untuk hampir semua pengunjung. Cek aturan terbaru.',
      currency: 'Shilling Kenya (KES); dolar AS diterima di banyak hotel dan tur',
      flight: 'Transit (mis. di Timur Tengah), total sekitar 13–17 jam',
      cost: { hemat: 1000000, sedang: 2200000, nyaman: 6000000 },
      highlights: [
        { title: 'Fort Jesus', text: 'Benteng Portugis akhir abad ke-16 di tepi pelabuhan, Warisan Dunia UNESCO.' },
        { title: 'Kota Tua Mombasa', text: 'Gang Swahili dengan pintu kayu berukir, masjid tua, dan pelabuhan dhow.' },
        { title: 'Pantai Diani', text: 'Pasir putih panjang, laguna dangkal untuk berenang, dan hutan dengan monyet colobus.' },
        { title: 'Wasini dan Kisite-Mpunguti', text: 'Perahu dhow ke taman laut untuk snorkeling dan melihat lumba-lumba, makan siang hidangan laut di Wasini.' }
      ],
      itinerary: [
        'Tiba di Mombasa, sore di Fort Jesus.',
        'Kota tua Mombasa pagi, lalu ke Diani, sore di pantai.',
        'Perahu dhow ke Kisite-Mpunguti dan Pulau Wasini.',
        'Pagi di Colobus Conservation, sore kitesurf atau bersantai di pantai.',
        'Pagi terakhir di pantai, kembali ke Mombasa dan pulang.'
      ],
      tips: [
        'Cek tabel pasang surut; saat surut laguna Diani sangat dangkal dan karang terbuka.',
        'Tolak dengan sopan penjual dan "beach boy" yang menawarkan tur di pantai; pesan lewat penginapan atau operator resmi.',
        'Kenya melarang kantong plastik sekali pakai; jangan membawanya di koper.'
      ],
      photo: { path: '4/46/Diani_Beach_2013_-_panoramio_%28143%29.jpg', w: 4608, by: 'Roma Neus', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e6f6f4', '#fff6dc', '#e9dcb8', '#3fb7c4', '#f4ead2', '#1f9fb6'], sun: [80, 52], dhow: true }
    },
    {
      id: 'amboseli',
      name: 'Amboseli',
      place: 'Kajiado, Kenya',
      country: 'Kenya',
      region: 'afrika-timur',
      coords: [-2.6527, 37.2606],
      categories: ['satwa', 'gunung'],
      tagline: 'Kawanan gajah dengan latar Kilimanjaro bersalju.',
      summary: 'Taman Nasional Amboseli terletak di kaki Kilimanjaro, tepat di seberang perbatasan Tanzania, sehingga puncak bersaljunya menjadi latar hampir setiap pemandangan. Taman ini terkenal dengan kawanan gajahnya yang besar, termasuk gajah bergading panjang, yang berkumpul di rawa-rawa berair dari salju Kilimanjaro. Ukurannya kecil dan datar, sehingga satwa mudah terlihat.',
      bestTime: 'Juni–Oktober, Januari–Februari',
      bestTimeNote: 'Musim kering; satwa berkumpul di rawa. Kilimanjaro paling jelas saat subuh dan senja. Maret–Mei hujan panjang dan sebagian jalan becek.',
      days: [2, 3],
      gateway: 'Bandara Jomo Kenyatta, Nairobi (NBO)',
      access: 'Dari Nairobi sekitar 4–5 jam lewat jalan darat dengan mobil safari, atau sekitar 45 menit dengan pesawat kecil dari Bandara Wilson ke landasan Amboseli.',
      visa: 'Kenya mewajibkan Electronic Travel Authorization (eTA) yang diajukan daring sebelum berangkat untuk hampir semua pengunjung. Cek aturan terbaru.',
      currency: 'Shilling Kenya (KES); dolar AS diterima untuk safari',
      flight: 'Transit (mis. di Timur Tengah), total sekitar 12–16 jam',
      cost: { hemat: 3000000, sedang: 6000000, nyaman: 15000000 },
      highlights: [
        { title: 'Kilimanjaro saat subuh', text: 'Puncak bersalju yang biasanya terlihat jelas sebelum awan siang datang.' },
        { title: 'Kawanan gajah', text: 'Gajah dalam kelompok besar menyeberangi dataran dan berkubang di rawa.' },
        { title: 'Observation Hill', text: 'Bukit kecil tempat boleh turun dari mobil untuk melihat rawa dan dataran dari atas.' },
        { title: 'Rawa Enkongo Narok', text: 'Kuda nil, kerbau, pelikan, dan burung air di rawa hijau di tengah dataran kering.' }
      ],
      itinerary: [
        'Dari Nairobi ke Amboseli, game drive sore dengan latar Kilimanjaro.',
        'Game drive subuh, siang di penginapan, sore ke Observation Hill dan rawa, atau berkunjung ke desa Maasai.',
        'Game drive pagi terakhir, kembali ke Nairobi atau lanjut ke Tsavo dan Mombasa.'
      ],
      tips: [
        'Bangun sebelum subuh; Kilimanjaro sering tertutup awan setelah pukul 9 pagi.',
        'Dataran kering Amboseli sangat berdebu; bawa penutup kamera dan kacamata.',
        'Gabungkan dengan Masai Mara atau pantai Diani; banyak operator menawarkan paket rute ini.'
      ],
      photo: { path: '6/6c/Kilimanjaro_from_Amboseli.jpg', w: 3043, by: 'Sergey Pesterev', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'sabana', palette: ['#9cc8e8', '#e8f0ea', '#fff4d6', '#7f93a6', '#c9b07a', '#7f6a3a', '#5f7a3a'], sun: [80, 54], kili: true, elephant: true }
    },
    {
      id: 'rodrigues',
      name: 'Rodrigues',
      place: 'Rodrigues, Mauritius',
      country: 'Mauritius',
      region: 'samudra-hindia',
      coords: [-19.6808, 63.4221],
      categories: ['pantai', 'laut'],
      tagline: 'Pulau tenang di Samudra Hindia dengan laguna sekitar dua kali luas daratannya.',
      summary: 'Rodrigues adalah pulau otonom bagian Mauritius, sekitar 560 km di timur pulau utamanya. Pulau kecil ini dikelilingi laguna yang luasnya sekitar dua kali luas daratannya, dengan pulau-pulau karang seperti Île aux Cocos yang menjadi tempat bersarang burung laut. Jauh lebih sepi daripada Mauritius, Rodrigues dikenal dengan jalur pendakian pesisir, kampung nelayan, dan cagar kura-kura raksasa François Leguat.',
      bestTime: 'April–Desember',
      bestTimeNote: 'Di luar musim siklon Januari–Maret. September–November paling kering dan tenang, sementara Juni–Agustus angin pasat kencang cocok untuk kitesurfing.',
      days: [4, 5],
      gateway: 'Bandara Sir Charles Gaëtan Duval, Rodrigues (RRG)',
      access: 'Penerbangan dari Mauritius sekitar 1,5 jam. Di pulau, sewa mobil atau motor, atau naik bus lokal dari Port Mathurin.',
      visa: ask('Mauritius'),
      currency: 'Rupee Mauritius (MUR)',
      flight: 'Transit ke Mauritius (sekitar 12–16 jam), lalu penerbangan lanjutan ke Rodrigues',
      cost: { hemat: 1200000, sedang: 2400000, nyaman: 5500000 },
      highlights: [
        { title: 'Île aux Cocos', text: 'Pulau pasir di tepi laguna tempat burung laut bersarang, dicapai dengan perahu dari pesisir barat.' },
        { title: 'Cagar Alam François Leguat', text: 'Cagar dengan ratusan kura-kura raksasa dan gua kapur yang bisa dijelajahi bersama pemandu.' },
        { title: 'Jalur pesisir timur', text: 'Jalan kaki dari Graviers ke Saint François melewati teluk kecil seperti Trou d\'Argent.' },
        { title: 'Port Mathurin', text: 'Kota kecil dengan pasar yang paling ramai pada Sabtu pagi.' }
      ],
      itinerary: [
        'Tiba di Rodrigues, Port Mathurin.',
        'Perahu ke Île aux Cocos dan snorkeling di laguna.',
        'Jalur pesisir Graviers–Saint François dan Trou d\'Argent.',
        'Cagar Alam François Leguat, lalu terbang kembali.'
      ],
      tips: [
        'Kunjungan ke Île aux Cocos perlu izin dan biasanya diatur lewat operator perahu; pesan sehari sebelumnya.',
        'Pasar Port Mathurin paling ramai Sabtu pagi; datang awal.',
        'Bawa uang tunai rupee; tidak semua tempat menerima kartu.'
      ],
      photo: { path: '7/73/Rodrigues_CalcareniticShore.jpg', w: 2304, by: 'B.navez', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#6f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [80, 52] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
