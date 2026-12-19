/* Destinasi di Indonesia. */
(function (TRAVEL) {
  'use strict';

  TRAVEL.add([
    {
      id: 'raja-ampat',
      name: 'Raja Ampat',
      place: 'Papua Barat Daya',
      region: 'papua',
      categories: ['laut', 'pantai'],
      tagline: 'Gugusan pulau karst di atas terumbu karang paling beragam di dunia.',
      summary: 'Ratusan pulau batu kapur berselimut hutan berdiri di atas laut biru jernih. Raja Ampat dikenal sebagai salah satu pusat keanekaragaman karang dan ikan terkaya di bumi, jadi bahkan snorkeling di depan dermaga desa pun sudah memukau.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Laut umumnya lebih tenang; Juli–Agustus ombak bisa tinggi.',
      days: [5, 7],
      gateway: 'Bandara Domine Eduard Osok, Sorong (SOQ)',
      access: 'Terbang ke Sorong, lalu naik kapal cepat ke Waisai, Pulau Waigeo (sekitar 2 jam). Dari Waisai, pindah antarpulau dengan perahu sewaan atau jemputan homestay.',
      cost: { hemat: 800000, sedang: 1500000, nyaman: 3500000 },
      highlights: [
        { title: 'Puncak Piaynemo', text: 'Naik tangga kayu untuk melihat pulau-pulau karst yang tersebar seperti jamur di laguna.' },
        { title: 'Desa Arborek', text: 'Kampung wisata dengan karang dan kawanan ikan tepat di bawah dermaga.' },
        { title: 'Pasir Timbul', text: 'Gosong pasir putih yang muncul di tengah laut saat air surut.' },
        { title: 'Burung cenderawasih', text: 'Pengamatan cenderawasih di hutan Sawinggrai pada pagi hari, ditemani pemandu lokal.' }
      ],
      itinerary: [
        'Tiba di Sorong, kapal cepat ke Waisai, bayar biaya jasa lingkungan, menuju homestay.',
        'Snorkeling di Arborek dan sekitar Pulau Mansuar.',
        'Tur perahu ke Piaynemo dan Telaga Bintang.',
        'Pengamatan cenderawasih pagi hari, siang ke Pasir Timbul.',
        'Kembali ke Waisai dan menyeberang ke Sorong.'
      ],
      tips: [
        'Pengunjung wajib membayar biaya jasa lingkungan (kartu pin). Tarifnya bisa berubah, jadi cek angka terbaru sebelum berangkat.',
        'Biaya perahu antarpulau adalah pengeluaran terbesar. Bergabung dengan tamu lain menghemat banyak.',
        'Bawa uang tunai secukupnya; ATM hanya ada di Waisai dan sinyal di pulau terbatas.',
        'Gunakan tabir surya yang ramah terumbu dan jangan menginjak karang.'
      ],
      photo: { path: '5/5e/Piaynemo%2C_Raja_Ampat_%2839660320633%29.jpg', w: 4032, by: 'peter harris', license: 'CC0' },
      scene: { type: 'karst', palette: ['#7cc6e4', '#d9f1f4', '#fff6d6', '#2f8f7f', '#1f6f60', '#164f45', '#1595a8'], sun: [300, 60] }
    },
    {
      id: 'labuan-bajo',
      name: 'Labuan Bajo & Komodo',
      place: 'Manggarai Barat, Nusa Tenggara Timur',
      region: 'bali-nusa',
      categories: ['satwa', 'pantai', 'laut'],
      tagline: 'Rumah komodo, bukit savana, dan pantai berpasir merah muda.',
      summary: 'Labuan Bajo adalah pintu masuk Taman Nasional Komodo. Dari pelabuhannya, kapal berangkat menyusuri pulau-pulau berbukit kering, tempat komodo hidup di alam liar dan pari manta melintas di selat berarus.',
      bestTime: 'April–Desember',
      bestTimeNote: 'Musim kemarau; bukit kecokelatan, langit cerah, laut lebih bersahabat.',
      days: [3, 4],
      gateway: 'Bandara Komodo, Labuan Bajo (LBJ)',
      access: 'Penerbangan langsung dari Jakarta dan Denpasar. Bandara hanya beberapa menit dari pelabuhan, tempat tur kapal harian maupun menginap di kapal (liveaboard) berangkat.',
      cost: { hemat: 600000, sedang: 1200000, nyaman: 3000000 },
      highlights: [
        { title: 'Pulau Padar', text: 'Mendaki bukit saat matahari terbit untuk melihat tiga teluk berbentuk lengkung.' },
        { title: 'Melihat komodo', text: 'Jalan kaki bersama ranger di Pulau Komodo atau Rinca.' },
        { title: 'Pink Beach', text: 'Pasir merah muda dari serpihan karang merah, bagus untuk snorkeling.' },
        { title: 'Manta Point', text: 'Berenang bersama pari manta di perairan berarus.' }
      ],
      itinerary: [
        'Tiba di Labuan Bajo, senja di Bukit Sylvia atau Bukit Cinta.',
        'Tur kapal: Padar saat fajar, Pink Beach, Pulau Komodo, Manta Point.',
        'Gua Batu Cermin dan kuliner ikan bakar di Kampung Ujung.',
        'Pulang.'
      ],
      tips: [
        'Pilih kapal dengan jaket pelampung dan izin berlayar yang jelas, terutama untuk menginap di kapal.',
        'Jaga jarak dan ikuti arahan ranger: komodo adalah predator.',
        'Pendakian Padar terik dan berdebu; mulai sebelum fajar dan bawa air minum.'
      ],
      photo: { path: 'e/e3/Padar_Island_%28Unsplash%29.jpg', w: 2800, by: 'Vinh Pham', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#f5b77a', '#fde3c0', '#fff1d0', '#b98a5e', '#8c6544', '#5f4430', '#2a8ca0'], sun: [90, 120] }
    },
    {
      id: 'bromo',
      name: 'Gunung Bromo',
      place: 'Jawa Timur',
      region: 'jawa',
      categories: ['gunung'],
      tagline: 'Matahari terbit di atas lautan pasir dan kawah yang masih berasap.',
      summary: 'Bromo berdiri di tengah kaldera luas yang dikelilingi lautan pasir. Sebelum fajar, jip-jip berangkat ke titik pandang agar pengunjung bisa melihat Bromo, Batok, dan Semeru muncul dari balik kabut.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim kemarau, langit pagi paling sering cerah. Udara dini hari sangat dingin.',
      days: [2, 2],
      gateway: 'Bandara Abdulrachman Saleh, Malang (MLG) atau Juanda, Surabaya (SUB)',
      access: 'Dari Malang atau Probolinggo, lanjut ke Cemoro Lawang atau Tumpang. Tur jip biasanya menjemput pukul 02.00–03.00 untuk mengejar matahari terbit.',
      cost: { hemat: 350000, sedang: 700000, nyaman: 1500000 },
      highlights: [
        { title: 'Penanjakan', text: 'Titik pandang matahari terbit dengan latar Semeru yang mengepulkan asap.' },
        { title: 'Kawah Bromo', text: 'Menyeberangi lautan pasir lalu naik tangga ke bibir kawah.' },
        { title: 'Bukit Teletubbies', text: 'Padang rumput hijau yang bergelombang di sisi selatan kaldera.' },
        { title: 'Pasir Berbisik', text: 'Hamparan pasir luas yang berdesir saat angin bertiup.' }
      ],
      itinerary: [
        'Perjalanan ke Cemoro Lawang, istirahat lebih awal.',
        'Jip ke Penanjakan untuk matahari terbit, kawah Bromo, Pasir Berbisik, Bukit Teletubbies, lalu pulang.'
      ],
      tips: [
        'Bawa jaket tebal, sarung tangan, dan penutup kepala; suhu dini hari bisa mendekati 5°C.',
        'Gunakan masker atau buff untuk debu pasir.',
        'Cek status aktivitas gunung sebelum berangkat; akses ke kawah bisa ditutup.'
      ],
      photo: { path: 'a/a9/Mt._Bromo%2C_Indonesia.jpg', w: 2037, by: 'BentheCM', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#f4a877', '#fbe0c4', '#fff3d9', '#8d7f8f', '#5f566a', '#3c3646', '#d8c3a5'], sun: [70, 70] }
    },
    {
      id: 'borobudur',
      name: 'Borobudur',
      place: 'Magelang, Jawa Tengah',
      region: 'jawa',
      categories: ['budaya'],
      tagline: 'Candi Buddha terbesar di dunia di tengah lembah yang berkabut.',
      summary: 'Dibangun pada abad ke-8 dan ke-9, Borobudur tersusun dari ribuan panel relief dan ratusan stupa. Lanskap sekitarnya, dengan perbukitan Menoreh dan gunung-gunung di kejauhan, sama menariknya dengan candinya.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau, peluang kabut pagi yang cantik dan langit cerah lebih besar.',
      days: [1, 2],
      gateway: 'Yogyakarta International Airport, Kulon Progo (YIA)',
      access: 'Sekitar 1–1,5 jam berkendara dari bandara atau kota Yogyakarta. Bisa menginap di desa sekitar candi agar mudah mengejar pagi.',
      cost: { hemat: 300000, sedang: 600000, nyaman: 1300000 },
      highlights: [
        { title: 'Punthuk Setumbu', text: 'Bukit kecil untuk melihat Borobudur muncul dari kabut saat matahari terbit.' },
        { title: 'Relief candi', text: 'Ribuan panel yang bercerita, dibaca searah jarum jam dari tingkat bawah.' },
        { title: 'Mendut dan Pawon', text: 'Dua candi kecil yang segaris dengan Borobudur.' },
        { title: 'Desa wisata', text: 'Berkeliling desa dengan andong atau VW, mampir ke perajin gerabah.' }
      ],
      itinerary: [
        'Tiba, sore ke Candi Mendut dan Pawon, menginap di desa sekitar.',
        'Matahari terbit di Punthuk Setumbu, lalu masuk kompleks Borobudur.'
      ],
      tips: [
        'Naik ke badan candi dibatasi kuota harian dan harus dipesan lebih dulu. Aturannya bisa berubah, cek situs resmi sebelum berangkat.',
        'Datang pagi untuk menghindari terik dan keramaian.',
        'Kenakan pakaian sopan; jangan duduk di atas stupa atau menyentuh relief.'
      ],
      photo: { path: 'a/a5/Borobudur_temple_from_the_west%2C_September_2026.jpg', w: 4032, by: 'Mcbobgorge', license: 'CC0' },
      scene: { type: 'candi', palette: ['#e9b27f', '#f8dcc0', '#fff0d6', '#9aa58a', '#6e7c62', '#3f4d39', '#c9c3b0'], sun: [110, 105] }
    },
    {
      id: 'yogyakarta',
      name: 'Yogyakarta',
      place: 'Daerah Istimewa Yogyakarta',
      region: 'jawa',
      categories: ['budaya', 'kota'],
      tagline: 'Kota keraton, batik, gudeg, dan candi Hindu yang menjulang.',
      summary: 'Yogyakarta masih dipimpin oleh seorang sultan, dan budaya Jawa terasa di keseharian kotanya. Dalam beberapa hari, kamu bisa berpindah dari keraton ke Prambanan, lalu menutup hari dengan sendratari di bawah langit malam.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'April–Oktober lebih kering; hindari libur panjang jika tak suka ramai.',
      days: [3, 4],
      gateway: 'Yogyakarta International Airport, Kulon Progo (YIA)',
      access: 'Kereta bandara menghubungkan YIA ke pusat kota. Yogyakarta juga mudah dicapai dengan kereta dari Jakarta, Bandung, dan Surabaya.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Keraton dan Taman Sari', text: 'Istana Sultan dan bekas taman air kerajaan dengan lorong-lorong bawah tanah.' },
        { title: 'Candi Prambanan', text: 'Kompleks candi Hindu terbesar di Indonesia, indah saat sore.' },
        { title: 'Sendratari Ramayana', text: 'Pertunjukan tari di panggung terbuka dengan Prambanan sebagai latar.' },
        { title: 'Malioboro', text: 'Jalan legendaris untuk batik, jajanan, dan suasana kota di malam hari.' }
      ],
      itinerary: [
        'Keraton, Taman Sari, sore di Malioboro.',
        'Prambanan sore hari, lanjut menonton Sendratari Ramayana.',
        'Wisata kuliner gudeg dan kopi joss, belanja batik sebelum pulang.'
      ],
      tips: [
        'Banyak tempat tutup lebih awal; keraton umumnya hanya buka sampai siang.',
        'Tawar harga becak dan andong sebelum naik.',
        'Kereta antarkota sering penuh saat libur; pesan tiket lebih awal.'
      ],
      photo: { path: '2/2e/Prambanan_Temple_Yogyakarta.jpg', w: 4272, by: 'manggaliretno368', license: 'CC0' },
      scene: { type: 'kota', palette: ['#f0c08c', '#fbe6c8', '#fff4dc', '#a3907c', '#7a6655', '#4b3c30', '#c8b49a'], sun: [80, 90] }
    },
    {
      id: 'danau-toba',
      name: 'Danau Toba',
      place: 'Sumatera Utara',
      region: 'sumatra',
      categories: ['danau', 'budaya'],
      tagline: 'Danau vulkanik raksasa dengan pulau Samosir di tengahnya.',
      summary: 'Danau Toba terbentuk dari letusan supervulkan puluhan ribu tahun lalu dan menjadi danau vulkanik terbesar di dunia. Di tengahnya ada Pulau Samosir, pusat budaya Batak dengan rumah adat, makam batu, dan pertunjukan sigale-gale.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Lebih kering dan cerah. Udara sejuk sepanjang tahun.',
      days: [3, 4],
      gateway: 'Bandara Silangit (DTB) atau Kualanamu, Medan (KNO)',
      access: 'Dari Silangit sekitar 1,5 jam ke Parapat atau Ajibata. Dari Kualanamu sekitar 4–5 jam lewat darat. Lalu naik feri ke Tuktuk atau Tomok di Samosir.',
      cost: { hemat: 300000, sedang: 600000, nyaman: 1300000 },
      highlights: [
        { title: 'Tuktuk Siadong', text: 'Semenanjung kecil di Samosir yang penuh penginapan menghadap danau.' },
        { title: 'Huta Siallagan', text: 'Kampung Batak dengan kursi batu tempat persidangan adat masa lalu.' },
        { title: 'Bukit Holbung', text: 'Perbukitan hijau dengan pemandangan danau yang luas.' },
        { title: 'Air Terjun Sipiso-piso', text: 'Air terjun tinggi di tepi utara kaldera.' }
      ],
      itinerary: [
        'Perjalanan ke Parapat, feri ke Tuktuk.',
        'Keliling Samosir dengan motor: Tomok, Huta Siallagan, Pangururan.',
        'Bukit Holbung dan berenang di danau.',
        'Kembali ke daratan, mampir Sipiso-piso jika lewat utara.'
      ],
      tips: [
        'Sewa motor adalah cara paling praktis berkeliling Samosir.',
        'Jadwal feri terakhir biasanya sore; cek sebelum menyeberang.',
        'Cicipi ikan arsik, masakan khas Batak.'
      ],
      photo: { path: 'd/d4/Lake_Toba%2C_Indonesia_%28Unsplash%29.jpg', w: 4357, by: 'Dio Nando Hasibuan', license: 'CC0' },
      scene: { type: 'danau', palette: ['#9ccbe0', '#e2f0f2', '#fff6dd', '#6f9e88', '#4c7c66', '#2f5644', '#4f8fa8'], sun: [290, 70] }
    },
    {
      id: 'kawah-ijen',
      name: 'Kawah Ijen',
      place: 'Banyuwangi & Bondowoso, Jawa Timur',
      region: 'jawa',
      categories: ['gunung', 'danau'],
      tagline: 'Api biru menyala sebelum fajar di samping danau kawah toska.',
      summary: 'Ijen terkenal dengan api biru, gas belerang yang menyala dan hanya terlihat dalam gelap. Setelah terang, tampak danau kawah berwarna toska yang sangat asam dan penambang belerang yang memikul beban berat.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau, jalur pendakian tidak licin.',
      days: [1, 2],
      gateway: 'Bandara Banyuwangi (BWX)',
      access: 'Dari kota Banyuwangi sekitar 1–1,5 jam ke Paltuding, titik awal pendakian. Pendakian sekitar 3 km dan biasanya dimulai dini hari.',
      cost: { hemat: 300000, sedang: 600000, nyaman: 1200000 },
      highlights: [
        { title: 'Api biru', text: 'Hanya terlihat sebelum fajar, dari jalur menurun ke dasar kawah.' },
        { title: 'Danau kawah', text: 'Danau asam berwarna toska yang luas, paling cantik setelah matahari terbit.' },
        { title: 'Taman Nasional Baluran', text: 'Savana dengan banteng dan rusa, sekitar 1,5 jam dari Banyuwangi.' },
        { title: 'Pantai Pulau Merah', text: 'Pantai berombak dengan bukit kecil di depannya, cocok untuk senja.' }
      ],
      itinerary: [
        'Tiba di Banyuwangi, sore ke Pantai Pulau Merah, tidur lebih awal.',
        'Pendakian dini hari ke Ijen, pagi melihat danau kawah, siang ke Baluran.'
      ],
      tips: [
        'Gunakan masker gas (bisa disewa di Paltuding); asap belerang menyesakkan.',
        'Jalur bisa ditutup jika gas berbahaya. Cek informasi pengelola sebelum berangkat.',
        'Bawa senter kepala, jaket hangat, dan sepatu bersol bagus.'
      ],
      photo: { path: '2/28/Kawah_Ijen_Acid_Lake_3.jpg', w: 4096, by: 'Aditya Suseno', license: 'CC0' },
      scene: { type: 'kawah', palette: ['#1b2440', '#3b4a72', '#e8ecff', '#3a3f52', '#2a2e3d', '#1a1d27', '#3fc2b5'], sun: [320, 55] }
    },
    {
      id: 'ubud-bali',
      name: 'Ubud & Bali tengah',
      place: 'Gianyar, Bali',
      region: 'bali-nusa',
      categories: ['budaya', 'danau'],
      tagline: 'Sawah berundak, pura air, dan pusat seni Bali.',
      summary: 'Ubud adalah sisi Bali yang lebih tenang: desa-desa seniman, sawah berundak, dan upacara yang berlangsung hampir setiap hari. Dari sini, mudah menjelajah pura di danau pegunungan hingga tebing di selatan.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau. Juli–Agustus dan akhir tahun paling ramai.',
      days: [4, 5],
      gateway: 'Bandara I Gusti Ngurah Rai, Denpasar (DPS)',
      access: 'Sekitar 1–1,5 jam berkendara dari bandara ke Ubud, tergantung macet. Sewa mobil dengan sopir atau motor untuk berkeliling.',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2000000 },
      highlights: [
        { title: 'Sawah Tegallalang', text: 'Terasering sawah dengan sistem pengairan subak.' },
        { title: 'Pura Tirta Empul', text: 'Pura dengan kolam mata air suci untuk ritual penyucian.' },
        { title: 'Pura Ulun Danu Beratan', text: 'Pura di tepi Danau Beratan, Bedugul, yang sejuk dan berkabut.' },
        { title: 'Tari kecak di Uluwatu', text: 'Pertunjukan senja di tepi tebing di ujung selatan pulau.' }
      ],
      itinerary: [
        'Tiba, menginap di Ubud, sore jalan di Monkey Forest.',
        'Tegallalang pagi, Tirta Empul, kelas memasak atau melukis.',
        'Bedugul: Ulun Danu Beratan dan pasar buah.',
        'Ke selatan: pantai, lalu kecak di Uluwatu saat senja.',
        'Pulang.'
      ],
      tips: [
        'Siapkan sarung dan selendang untuk masuk pura (biasanya bisa dipinjam).',
        'Jalanan sempit dan macet; berangkat pagi untuk tempat populer.',
        'Simpan barang di Monkey Forest; kera suka merebut kacamata dan ponsel.'
      ],
      photo: { path: '7/72/Ubud%2C_Indonesia_%28Unsplash_vBm6PhJVLz4%29.jpg', w: 5200, by: 'Marvin Meyer', license: 'CC0' },
      scene: { type: 'sawah', palette: ['#a8d4e6', '#e8f4ee', '#fff5d8', '#8fbf6a', '#5f9a46', '#3d6f2e', '#7fb0a0'], sun: [80, 70] }
    },
    {
      id: 'lombok-gili',
      name: 'Lombok & Gili',
      place: 'Nusa Tenggara Barat',
      region: 'bali-nusa',
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pulau tanpa kendaraan bermotor dan penyu di perairan dangkal.',
      summary: 'Tiga pulau kecil Gili Trawangan, Meno, dan Air tak mengizinkan kendaraan bermotor; orang berkeliling dengan sepeda atau cidomo. Di daratan Lombok, ada pantai selatan berbukit, air terjun, dan desa adat Sasak.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau, laut jernih untuk snorkeling.',
      days: [4, 5],
      gateway: 'Bandara Internasional Lombok, Praya (LOP)',
      access: 'Dari bandara ke Pelabuhan Bangsal sekitar 2 jam, lalu perahu ke Gili (15–30 menit). Kapal cepat juga tersedia langsung dari Bali.',
      cost: { hemat: 350000, sedang: 800000, nyaman: 1800000 },
      highlights: [
        { title: 'Snorkeling dengan penyu', text: 'Penyu hijau sering terlihat di perairan dangkal sekitar Gili.' },
        { title: 'Bukit Merese', text: 'Bukit rumput di Kuta Mandalika dengan pemandangan teluk saat senja.' },
        { title: 'Air Terjun Tiu Kelep', text: 'Air terjun di kaki Rinjani, dekat Senaru.' },
        { title: 'Desa Sade', text: 'Kampung Sasak dengan rumah beratap ilalang dan tenun tradisional.' }
      ],
      itinerary: [
        'Tiba, menuju Bangsal dan menyeberang ke Gili.',
        'Tur snorkeling tiga Gili, sepeda keliling pulau.',
        'Kembali ke Lombok, ke Senaru dan Tiu Kelep.',
        'Selatan: Desa Sade, Pantai Tanjung Aan, senja di Bukit Merese.',
        'Pulang.'
      ],
      tips: [
        'Beli tiket perahu umum di loket resmi Bangsal agar tidak kena harga calo.',
        'Bawa uang tunai; ATM di Gili Meno dan Gili Air terbatas.',
        'Hormati adat setempat di luar kawasan wisata; berpakaian sopan di desa.'
      ],
      photo: { path: '0/07/Rinjani_massif_seen_from_Gili_Trawangan.jpg', w: 2816, by: 'HannoSEA', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#7fd0e4', '#dcf4f4', '#fff6d6', '#79a86b', '#4f8048', '#2f5a2e', '#18a2b8'], sun: [310, 60] }
    },
    {
      id: 'bunaken',
      name: 'Bunaken',
      place: 'Manado, Sulawesi Utara',
      region: 'sulawesi',
      categories: ['laut'],
      tagline: 'Dinding karang yang curam, beberapa meter dari bibir pantai.',
      summary: 'Taman Nasional Laut Bunaken terkenal dengan dinding karang yang turun tegak lurus ke laut dalam, dihuni penyu, ikan karang, dan sesekali lumba-lumba. Manado sendiri punya kuliner pedas yang layak dikejar.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Laut lebih tenang dan jarak pandang bawah air lebih baik.',
      days: [3, 4],
      gateway: 'Bandara Sam Ratulangi, Manado (MDC)',
      access: 'Dari pelabuhan Manado, perahu ke Pulau Bunaken sekitar 45 menit. Banyak resor menyediakan jemputan.',
      cost: { hemat: 400000, sedang: 800000, nyaman: 1800000 },
      highlights: [
        { title: 'Dinding karang Lekuan', text: 'Snorkeling di tepi dinding karang yang tiba-tiba menghilang ke biru gelap.' },
        { title: 'Pulau Siladen', text: 'Pulau kecil berpasir putih, tenang dan cocok untuk bersantai.' },
        { title: 'Tomohon', text: 'Kota di pegunungan dengan Danau Linow dan pasar tradisional.' },
        { title: 'Kuliner Manado', text: 'Tinutuan, cakalang fufu, dan sambal dabu-dabu.' }
      ],
      itinerary: [
        'Tiba di Manado, menyeberang ke Bunaken.',
        'Snorkeling atau menyelam di beberapa titik dinding karang.',
        'Pulau Siladen pagi, kembali ke Manado sore.',
        'Tomohon dan Danau Linow sebelum pulang.'
      ],
      tips: [
        'Arus di dinding karang bisa kuat; snorkeling bersama pemandu.',
        'Pengunjung membayar tiket masuk taman nasional; simpan bukti bayar.',
        'Hindari musim angin barat (sekitar Desember–Februari) jika ingin laut tenang.'
      ],
      scene: { type: 'laut', palette: ['#6cbde0', '#d6eef6', '#fff6dc', '#3f6f63', '#1d4f63', '#0b3350', '#1a8fb5'], sun: [330, 40], turtle: true }
    },
    {
      id: 'tana-toraja',
      name: 'Tana Toraja',
      place: 'Sulawesi Selatan',
      region: 'sulawesi',
      categories: ['budaya'],
      tagline: 'Rumah tongkonan, makam di tebing batu, dan upacara adat yang megah.',
      summary: 'Di dataran tinggi Sulawesi Selatan, masyarakat Toraja menjaga tradisi rumah tongkonan beratap melengkung dan upacara pemakaman Rambu Solo yang bisa berlangsung berhari-hari. Lanskapnya berupa sawah, bambu, dan bukit batu.',
      bestTime: 'Juni–Agustus',
      bestTimeNote: 'Musim kemarau dan masa yang sering dipilih keluarga untuk menggelar upacara adat.',
      days: [3, 4],
      gateway: 'Bandara Sultan Hasanuddin, Makassar (UPG)',
      access: 'Bus malam dari Makassar ke Rantepao sekitar 8–9 jam. Ada juga penerbangan perintis ke Bandara Toraja dengan jadwal terbatas.',
      cost: { hemat: 300000, sedang: 600000, nyaman: 1300000 },
      highlights: [
        { title: 'Kete Kesu', text: 'Deretan tongkonan dan lumbung padi berukir, dengan makam tua di belakangnya.' },
        { title: 'Londa dan Lemo', text: 'Makam gua dan makam tebing yang dijaga patung kayu tau-tau.' },
        { title: 'Negeri di atas awan Lolai', text: 'Bukit tempat melihat lautan awan saat pagi.' },
        { title: 'Pasar Bolu', text: 'Pasar kerbau dan babi di Rantepao, ramai pada hari pasar.' }
      ],
      itinerary: [
        'Tiba di Rantepao dengan bus malam, istirahat, sore ke Kete Kesu.',
        'Londa, Lemo, dan desa sekitarnya bersama pemandu lokal.',
        'Fajar di Lolai, siang ke Pasar Bolu atau menghadiri upacara jika ada.'
      ],
      tips: [
        'Gunakan pemandu lokal; mereka tahu jadwal upacara dan tata kramanya.',
        'Jika diundang ke upacara, bawa buah tangan seperti gula atau rokok, sesuai saran pemandu.',
        'Minta izin sebelum memotret orang dan makam.'
      ],
      photo: { path: 'd/d3/Tongkonan_traditionnal_Toraja_house.jpg', w: 5184, by: 'Benoît Vicart', license: 'CC0' },
      scene: { type: 'rumah', palette: ['#b9d6df', '#eef2e8', '#fff5dc', '#7c9a6a', '#5a7a4d', '#33452c', '#a7b88c'], sun: [300, 80] }
    },
    {
      id: 'belitung',
      name: 'Belitung',
      place: 'Kepulauan Bangka Belitung',
      region: 'sumatra',
      categories: ['pantai', 'laut'],
      tagline: 'Pantai pasir putih yang dijaga batu granit raksasa.',
      summary: 'Pantai-pantai Belitung dihiasi bongkahan granit sebesar rumah, dengan air tenang dan dangkal yang jernih. Pulau-pulau kecil di lepas pantainya cocok untuk island hopping sehari.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Laut lebih tenang untuk menyeberang antarpulau.',
      days: [3, 3],
      gateway: 'Bandara H.A.S. Hanandjoeddin, Tanjung Pandan (TJQ)',
      access: 'Penerbangan sekitar 1 jam dari Jakarta. Di pulau, sewa mobil atau motor karena transport umum jarang.',
      cost: { hemat: 350000, sedang: 700000, nyaman: 1500000 },
      highlights: [
        { title: 'Tanjung Tinggi', text: 'Pantai dengan batu granit raksasa yang terkenal lewat film Laskar Pelangi.' },
        { title: 'Pulau Lengkuas', text: 'Mercusuar tua yang bisa dinaiki, dengan snorkeling di sekitarnya.' },
        { title: 'Danau Kaolin', text: 'Bekas galian tambang dengan air biru di antara tanah putih.' },
        { title: 'Museum Kata', text: 'Museum sastra di Gantong, Belitung Timur.' }
      ],
      itinerary: [
        'Tiba, Danau Kaolin, senja di Tanjung Tinggi.',
        'Island hopping dari Tanjung Kelayang: Pulau Batu Berlayar, Lengkuas, Kepayang.',
        'Belitung Timur: Museum Kata dan replika sekolah Laskar Pelangi, lalu pulang.'
      ],
      tips: [
        'Sewa kendaraan sejak hari pertama; jarak antarobjek cukup jauh.',
        'Coba mie Belitung dan kopi di kedai-kedai tua Tanjung Pandan.',
        'Danau Kaolin adalah bekas tambang: nikmati dari tepi, jangan berenang.'
      ],
      scene: { type: 'granit', palette: ['#86cbe6', '#e0f3f6', '#fff7db', '#c9c1b4', '#9b9286', '#6f675d', '#3ab0c4'], sun: [90, 65] }
    },
    {
      id: 'derawan',
      name: 'Kepulauan Derawan',
      place: 'Berau, Kalimantan Timur',
      region: 'kalimantan',
      categories: ['laut', 'pantai', 'satwa'],
      tagline: 'Danau ubur-ubur tak menyengat, penyu, dan pari manta.',
      summary: 'Derawan, Maratua, Kakaban, dan Sangalaki membentuk gugusan pulau di lepas pantai Berau. Penyu hijau sering berenang di bawah dermaga, dan Danau Kakaban menyimpan jutaan ubur-ubur yang hampir tak menyengat.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Laut lebih tenang untuk perjalanan perahu antarpulau.',
      days: [4, 4],
      gateway: 'Bandara Kalimarau, Berau (BEJ)',
      access: 'Dari Berau, perjalanan darat ke Tanjung Batu sekitar 2,5–3 jam, lalu speedboat ke Pulau Derawan sekitar 30 menit.',
      cost: { hemat: 500000, sedang: 1000000, nyaman: 2200000 },
      highlights: [
        { title: 'Danau Kakaban', text: 'Danau payau di tengah pulau, tempat berenang bersama ubur-ubur tak menyengat.' },
        { title: 'Penyu di Derawan', text: 'Penyu hijau mencari makan di sekitar dermaga penginapan.' },
        { title: 'Pari manta Sangalaki', text: 'Pari manta sering terlihat di perairan sekitar Sangalaki.' },
        { title: 'Maratua', text: 'Pulau atol dengan laguna dan penginapan di atas air.' }
      ],
      itinerary: [
        'Terbang ke Berau, darat ke Tanjung Batu, speedboat ke Derawan.',
        'Tur perahu: Kakaban, Sangalaki, Gosong Pasir.',
        'Maratua: laguna dan snorkeling.',
        'Kembali ke Berau dan pulang.'
      ],
      tips: [
        'Di Danau Kakaban, jangan pakai sunscreen dan jangan menendang; ubur-uburnya rapuh.',
        'Biaya terbesar adalah sewa speedboat; berbagi dengan rombongan lain.',
        'Penerbangan ke Berau terbatas; pesan jauh hari.'
      ],
      scene: { type: 'laut', palette: ['#8fd3e6', '#e4f6f4', '#fff8dc', '#4f7f5c', '#2a6a5a', '#0f4744', '#2bb3a8'], sun: [70, 40], jelly: true }
    },
    {
      id: 'tanjung-puting',
      name: 'Tanjung Puting',
      place: 'Kotawaringin Barat, Kalimantan Tengah',
      region: 'kalimantan',
      categories: ['satwa'],
      tagline: 'Menyusuri sungai hutan dengan kapal klotok untuk bertemu orangutan.',
      summary: 'Taman Nasional Tanjung Puting adalah salah satu tempat terbaik untuk melihat orangutan di alam. Perjalanan dilakukan dengan klotok, kapal kayu yang menjadi tempat makan dan tidur selama menyusuri Sungai Sekonyer.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim kemarau; jalur hutan lebih kering.',
      days: [3, 3],
      gateway: 'Bandara Iskandar, Pangkalan Bun (PKN)',
      access: 'Dari Pangkalan Bun sekitar 30 menit ke Pelabuhan Kumai, tempat klotok menjemput.',
      cost: { hemat: 600000, sedang: 1100000, nyaman: 2000000 },
      highlights: [
        { title: 'Camp Leakey', text: 'Pusat penelitian orangutan yang didirikan pada 1971.' },
        { title: 'Waktu makan orangutan', text: 'Di pos pemberian makan, orangutan datang dari hutan.' },
        { title: 'Malam di klotok', text: 'Tidur di dek kapal ditemani suara hutan dan kunang-kunang.' },
        { title: 'Bekantan', text: 'Monyet berhidung panjang yang sering terlihat di tepi sungai sore hari.' }
      ],
      itinerary: [
        'Terbang ke Pangkalan Bun, naik klotok dari Kumai, Tanjung Harapan.',
        'Pondok Tanggui dan Camp Leakey.',
        'Kembali menyusuri sungai ke Kumai, pulang.'
      ],
      tips: [
        'Pesan klotok lewat operator berizin; paket umumnya sudah termasuk makan dan pemandu.',
        'Jaga jarak dari orangutan dan jangan membawa makanan ke jalur.',
        'Bawa lotion anti nyamuk, pakaian lengan panjang, dan sepatu jalan.'
      ],
      photo: { path: '9/98/Orangutan_head_%28Unsplash%29.jpg', w: 4928, by: 'Albert Augustin', license: 'CC0' },
      scene: { type: 'hutan', palette: ['#c9dcc8', '#eef3e6', '#fff4d8', '#5f7f4f', '#3f6236', '#253f22', '#6f7a55'], sun: [300, 70] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
