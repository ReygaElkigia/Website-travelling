/* Destinasi di Indonesia. */
(function (TRAVEL) {
  'use strict';

  TRAVEL.add([
    {
      id: 'raja-ampat',
      name: 'Raja Ampat',
      place: 'Papua Barat Daya',
      region: 'papua',
      coords: [-0.4317, 130.8200],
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
      coords: [-8.4964, 119.8877],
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
      coords: [-7.9425, 112.9530],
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
      coords: [-7.6079, 110.2038],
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
      coords: [-7.7928, 110.3658],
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
      coords: [2.6650, 98.8480],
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
      coords: [-8.0583, 114.2422],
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
      coords: [-8.5069, 115.2625],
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
      coords: [-8.3500, 116.0400],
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
      coords: [1.6230, 124.7600],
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
      photo: { path: '5/5a/Sunset_at_Bunaken_Island%2C_Sulawesi%2C_2016.jpg', w: 5456, by: 'Niek van Son', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'laut', palette: ['#6cbde0', '#d6eef6', '#fff6dc', '#3f6f63', '#1d4f63', '#0b3350', '#1a8fb5'], sun: [330, 40], turtle: true }
    },
    {
      id: 'tana-toraja',
      name: 'Tana Toraja',
      place: 'Sulawesi Selatan',
      region: 'sulawesi',
      coords: [-2.9690, 119.8980],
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
      coords: [-2.5520, 107.6720],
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
      photo: { path: '4/40/Rocks%2C_Aerial_View_Lengkuas.jpg', w: 4912, by: 'Ayufib', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'granit', palette: ['#86cbe6', '#e0f3f6', '#fff7db', '#c9c1b4', '#9b9286', '#6f675d', '#3ab0c4'], sun: [90, 65] }
    },
    {
      id: 'derawan',
      name: 'Kepulauan Derawan',
      place: 'Berau, Kalimantan Timur',
      region: 'kalimantan',
      coords: [2.2870, 118.2470],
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
      photo: { path: 'c/c5/Aerial_of_Derawan_2017-09-16.jpg', w: 4000, by: 'consigliere ivan from Bontang, Indonesia', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'laut', palette: ['#8fd3e6', '#e4f6f4', '#fff8dc', '#4f7f5c', '#2a6a5a', '#0f4744', '#2bb3a8'], sun: [70, 40], jelly: true }
    },
    {
      id: 'tanjung-puting',
      name: 'Tanjung Puting',
      place: 'Kotawaringin Barat, Kalimantan Tengah',
      region: 'kalimantan',
      coords: [-2.7570, 111.9490],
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
    },
    {
      id: 'jakarta',
      name: 'Jakarta',
      place: 'DKI Jakarta',
      region: 'jawa',
      coords: [-6.1754, 106.8272],
      categories: ['kota', 'budaya'],
      tagline: 'Kota Tua, museum, dan kuliner dari seluruh Nusantara dalam satu kota.',
      summary: 'Ibu kota lama ini sering hanya jadi tempat transit, padahal sehari dua hari di sini cukup untuk menyusuri jejak Batavia di Kota Tua, melihat koleksi Museum Nasional, dan mencicipi masakan dari hampir semua daerah. MRT dan TransJakarta membuat banyak tempat mudah dijangkau tanpa terjebak macet.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Musim kemarau. Januari–Februari hujan deras dan sebagian kota rawan banjir.',
      days: [2, 3],
      gateway: 'Bandara Soekarno-Hatta (CGK) atau Halim Perdanakusuma (HLP)',
      access: 'Kereta bandara menghubungkan Soekarno-Hatta dengan pusat kota. Di dalam kota, MRT, LRT, KRL, dan TransJakarta menjangkau sebagian besar tempat wisata; kartu uang elektronik berlaku di semuanya.',
      cost: { hemat: 300000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Kota Tua', text: 'Alun-alun Fatahillah, gedung-gedung era Batavia, dan Pelabuhan Sunda Kelapa dengan kapal pinisi.' },
        { title: 'Monas dan Museum Nasional', text: 'Tugu di tengah Medan Merdeka dan museum dengan koleksi arca serta etnografi dari seluruh Indonesia.' },
        { title: 'Istiqlal dan Katedral', text: 'Masjid terbesar di Asia Tenggara berdiri berhadapan dengan Gereja Katedral bergaya neogotik.' },
        { title: 'Glodok', text: 'Pecinan tua dengan kelenteng, gang sempit, dan jajanan legendaris.' }
      ],
      itinerary: [
        'Monas, Museum Nasional, lalu Istiqlal dan Katedral; malam ke kawasan kuliner di Blok M atau Sabang.',
        'Kota Tua dan Sunda Kelapa pagi hari, siang ke Glodok.',
        'Hari santai: Taman Mini, atau kapal ke salah satu pulau di Kepulauan Seribu.'
      ],
      tips: [
        'Hindari jam sibuk pukul 07.00–09.00 dan 17.00–19.00 bila harus naik mobil.',
        'Kota Tua paling nyaman dikunjungi pagi sebelum panas terik.',
        'Banyak museum tutup pada hari Senin; cek jadwal sebelum datang.'
      ],
      photo: { path: '5/5b/City_activity_Jakarta_%28Unsplash%29.jpg', w: 5976, by: 'Bagus Ghufron', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#f2b48c', '#fbe0c8', '#fff2dc', '#b0a8b0', '#5a5a6e', '#363848', '#7f8aa0'], sun: [80, 70] }
    },
    {
      id: 'bandung',
      name: 'Bandung',
      place: 'Jawa Barat',
      region: 'jawa',
      coords: [-6.9175, 107.6191],
      categories: ['kota', 'gunung'],
      tagline: 'Udara sejuk, kawah berwarna toska, dan bangunan art deco.',
      summary: 'Bandung dikelilingi pegunungan, jadi dalam sehari kamu bisa sarapan di Jalan Braga lalu berdiri di tepi kawah. Kota ini juga punya deretan gedung art deco peninggalan 1920-an, kebun teh di selatan, dan pusat kuliner yang tak pernah sepi.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Lebih kering dan cerah. Di musim hujan kabut sering turun di kawah sejak siang.',
      days: [2, 3],
      gateway: 'Bandara Kertajati, Majalengka (KJT), atau kereta cepat dari Jakarta',
      access: 'Dari Jakarta, cara tercepat adalah kereta cepat Whoosh dari Halim ke Tegalluar atau Padalarang (sekitar 45 menit), lalu kereta pengumpan atau taksi ke pusat kota. Kereta biasa dari Gambir juga tersedia. Penerbangan dari luar Jawa umumnya mendarat di Kertajati, sekitar 1,5 jam berkendara.',
      cost: { hemat: 300000, sedang: 700000, nyaman: 1600000 },
      highlights: [
        { title: 'Kawah Putih', text: 'Danau kawah berwarna putih kehijauan di ketinggian Ciwidey, dikelilingi pohon kering.' },
        { title: 'Tangkuban Parahu', text: 'Kawah Ratu yang bisa didatangi dengan kendaraan sampai ke bibirnya.' },
        { title: 'Braga dan Gedung Sate', text: 'Jalan tua dengan bangunan art deco, kafe, dan galeri lukisan.' },
        { title: 'Saung Angklung Udjo', text: 'Pertunjukan angklung sore hari; penonton ikut memainkan alatnya.' }
      ],
      itinerary: [
        'Tiba, jalan kaki di Braga dan Asia Afrika, malam kuliner di Dago.',
        'Ke selatan: Kawah Putih, kebun teh Rancabali, dan pemandian air panas.',
        'Ke utara: Tangkuban Parahu dan Lembang, sore pertunjukan angklung.'
      ],
      tips: [
        'Akhir pekan dan libur panjang jalan ke Lembang dan Ciwidey sangat padat; berangkat pagi atau datang di hari kerja.',
        'Bawa jaket; suhu di kawah bisa sekitar 10°C.',
        'Di kawah, jangan berlama-lama bila bau belerang menyengat, dan ikuti larangan petugas.'
      ],
      photo: { path: '0/06/Tangkuban_Parahu.jpg', w: 2592, by: 'CHJL', license: 'Domain publik' },
      scene: { type: 'danau', palette: ['#b9d0dc', '#eaf0ee', '#fff4dc', '#8a9a8a', '#5c6e5a', '#3a4a3a', '#8fd0c4'], sun: [300, 60] }
    },
    {
      id: 'malang-batu',
      name: 'Malang & Batu',
      place: 'Jawa Timur',
      region: 'jawa',
      coords: [-7.9666, 112.6326],
      categories: ['kota', 'gunung'],
      tagline: 'Kota sejuk di kaki gunung, kebun apel, dan air terjun di hutan pinus.',
      summary: 'Malang adalah kota pelajar dengan bangunan kolonial dan kuliner murah, sedangkan Batu di sebelahnya penuh kebun apel, taman rekreasi, dan jalan menanjak ke air terjun. Keduanya juga jadi pangkalan yang nyaman sebelum atau sesudah ke Bromo.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau; pagi cerah dan malam dingin.',
      days: [2, 3],
      gateway: 'Bandara Abdulrachman Saleh, Malang (MLG) atau Juanda, Surabaya (SUB)',
      access: 'Ada penerbangan langsung dari Jakarta ke Malang. Dari Surabaya, perjalanan sekitar 2 jam lewat tol, atau naik kereta. Batu berjarak sekitar 40 menit dari pusat Malang.',
      cost: { hemat: 250000, sedang: 600000, nyaman: 1400000 },
      highlights: [
        { title: 'Kayutangan Heritage', text: 'Kampung dan jalan utama berisi rumah-rumah era kolonial yang kini jadi kafe dan galeri.' },
        { title: 'Kampung Warna-Warni Jodipan', text: 'Permukiman tepi Sungai Brantas yang dicat penuh warna.' },
        { title: 'Coban Rondo', text: 'Air terjun setinggi sekitar 80 meter di tengah hutan pinus lereng Panderman.' },
        { title: 'Petik apel di Batu', text: 'Memetik apel langsung dari kebun dengan latar gunung Arjuno dan Panderman.' }
      ],
      itinerary: [
        'Keliling kota Malang: Kayutangan, Jodipan, Alun-alun Tugu, kuliner bakso dan rawon.',
        'Ke Batu: petik apel, Coban Rondo, malam di alun-alun Batu.',
        'Opsional: tur jip Bromo dari Tumpang sebelum fajar.'
      ],
      tips: [
        'Jalan Malang–Batu macet di akhir pekan; berangkat pagi.',
        'Malam di Batu bisa dingin, bawa jaket.',
        'Bila ingin ke Bromo, pesan tur jip dengan jemputan dari Malang.'
      ],
      photo: { path: 'b/bd/Malang_-_Kampung_Warna-Warni_Jodipan_-_Dec_2024.jpg', w: 4451, by: 'Dominic Nelson', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'airterjun', palette: ['#b4cfe0', '#eaf2ee', '#fff4da', '#8f9c7a', '#5e7048', '#3c4c30', '#6f9c94'], sun: [80, 56], kota: false }
    },
    {
      id: 'bukittinggi',
      name: 'Bukittinggi & Ngarai Sianok',
      place: 'Sumatera Barat',
      region: 'sumatra',
      coords: [-0.3050, 100.3692],
      categories: ['budaya', 'danau', 'gunung'],
      tagline: 'Jam Gadang, ngarai hijau, dan rumah gadang beratap gonjong.',
      summary: 'Bukittinggi duduk di dataran tinggi Minangkabau, diapit Gunung Marapi dan Singgalang. Di tepi kota, Ngarai Sianok membelah lembah dengan tebing curam, dan satu jam ke barat, jalan berkelok 44 tikungan turun ke Danau Maninjau. Jangan pulang sebelum mencicipi nasi kapau.',
      bestTime: 'Juni–Agustus',
      bestTimeNote: 'Bulan-bulan paling kering. Sumatera Barat cukup sering hujan sepanjang tahun, terutama sore hari.',
      days: [3, 4],
      gateway: 'Bandara Internasional Minangkabau, Padang (PDG)',
      access: 'Dari bandara, perjalanan darat ke Bukittinggi sekitar 2,5–3 jam lewat Lembah Anai. Travel dan taksi tersedia di bandara.',
      cost: { hemat: 250000, sedang: 600000, nyaman: 1300000 },
      highlights: [
        { title: 'Jam Gadang', text: 'Menara jam ikon kota, dikelilingi pasar dan penjual kuliner Minang.' },
        { title: 'Ngarai Sianok', text: 'Lembah sedalam sekitar 100 meter dengan sawah dan sungai di dasarnya; bisa disusuri lewat Janjang Koto Gadang.' },
        { title: 'Danau Maninjau', text: 'Danau kaldera yang dicapai lewat Kelok 44, terbaik dilihat dari Puncak Lawang.' },
        { title: 'Istana Pagaruyung', text: 'Replika istana raja Minangkabau di Batusangkar, sekitar 1,5 jam dari kota.' }
      ],
      itinerary: [
        'Tiba di Padang, berhenti di Air Terjun Lembah Anai, sore di Jam Gadang.',
        'Ngarai Sianok, Lobang Jepang, dan Janjang Koto Gadang.',
        'Puncak Lawang dan Danau Maninjau lewat Kelok 44.',
        'Istana Pagaruyung atau Lembah Harau, lalu kembali ke Padang.'
      ],
      tips: [
        'Sumatera Barat kuat memegang adat dan agama; berpakaian sopan saat masuk nagari dan masjid.',
        'Di rumah makan Padang, kamu hanya membayar lauk yang disentuh atau dimakan.',
        'Jalur Padang–Bukittinggi rawan longsor saat hujan deras; cek kondisi jalan.'
      ],
      photo: { path: '9/90/Danau_Maninjau_dari_Lawang.jpg', w: 5349, by: 'seven red', license: 'CC0' },
      scene: { type: 'canyon', palette: ['#a9cbe0', '#e6f0ee', '#fff4da', '#6f8f5a', '#4f7040', '#34502a', '#5f8f6a'], sun: [300, 60] }
    },
    {
      id: 'sabang',
      name: 'Sabang & Pulau Weh',
      place: 'Aceh',
      region: 'sumatra',
      coords: [5.8930, 95.3190],
      categories: ['laut', 'pantai', 'budaya'],
      tagline: 'Titik Kilometer Nol Indonesia dan laut jernih di ujung barat.',
      summary: 'Pulau Weh adalah pulau vulkanik kecil di ujung utara Sumatera. Lautnya jernih dengan karang yang sehat dan ikan yang melimpah tepat di depan pantai Iboih dan Pulau Rubiah. Perjalanan ke sana biasanya dimulai dari Banda Aceh, kota yang menyimpan kisah tsunami 2004.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Laut umumnya lebih tenang. November–Januari hujan dan ombak lebih besar, jadwal kapal bisa terganggu.',
      days: [3, 4],
      gateway: 'Bandara Sultan Iskandar Muda, Banda Aceh (BTJ)',
      access: 'Dari bandara ke Pelabuhan Ulee Lheue sekitar 30 menit. Kapal cepat ke Balohan, Sabang, memakan waktu sekitar 45 menit; feri lambat sekitar 2 jam. Di pulau, sewa motor atau mobil.',
      cost: { hemat: 300000, sedang: 700000, nyaman: 1500000 },
      highlights: [
        { title: 'Tugu Kilometer Nol', text: 'Penanda titik paling barat Indonesia di tebing hutan dekat Iboih.' },
        { title: 'Pulau Rubiah', text: 'Taman laut tepat di seberang Iboih; snorkeling di antara karang dan ikan karang.' },
        { title: 'Danau Aneuk Laot', text: 'Danau air tawar di tengah pulau dengan bukit di sekelilingnya.' },
        { title: 'Banda Aceh', text: 'Masjid Raya Baiturrahman, Museum Tsunami, dan kapal PLTD Apung yang terseret ke daratan.' }
      ],
      itinerary: [
        'Tiba di Banda Aceh: Masjid Raya Baiturrahman, Museum Tsunami, PLTD Apung.',
        'Kapal ke Sabang, menuju Iboih, sore di Tugu Kilometer Nol.',
        'Snorkeling atau menyelam di Pulau Rubiah dan Gapang.',
        'Keliling pulau: Danau Aneuk Laot, Pantai Sumur Tiga, lalu kapal kembali.'
      ],
      tips: [
        'Aceh menerapkan syariat Islam: berpakaian sopan di tempat umum, dan tidak ada alkohol.',
        'Di pantai, pakaian renang terbuka sebaiknya hanya di area penginapan; di tempat umum gunakan pakaian renang yang tertutup.',
        'Beli tiket kapal lebih awal saat libur panjang; antrean di Ulee Lheue bisa panjang.'
      ],
      photo: { path: 'b/b9/Pulau_rubiah%2C_sabang%2C_Aceh%2C_Sumatra_Utara.jpg', w: 3456, by: 'Dewicilay', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#8fd0ea', '#e2f4f6', '#fff6dc', '#3f8f6f', '#1f9fb6', '#f2c14e', '#0f7f9a'], sun: [320, 50], turtle: true }
    },
    {
      id: 'dieng',
      name: 'Dataran Tinggi Dieng',
      place: 'Wonosobo dan Banjarnegara, Jawa Tengah',
      region: 'jawa',
      coords: [-7.2090, 109.9070],
      categories: ['gunung', 'budaya', 'danau'],
      tagline: 'Candi Hindu tertua di Jawa, telaga berwarna, dan kawah berasap di atas awan.',
      summary: 'Di ketinggian sekitar 2.000 meter, Dieng adalah kaldera tua yang dipenuhi kawah aktif, telaga, dan ladang kentang di lereng curam. Kompleks Candi Arjuna di sini termasuk candi Hindu tertua di Jawa. Pagi di Bukit Sikunir, matahari terbit di atas lautan awan dengan Sindoro dan Sumbing di kejauhan.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Paling cerah. Juli–Agustus pagi bisa di bawah 5°C, kadang muncul embun beku yang disebut embun upas.',
      days: [2, 2],
      gateway: 'Bandara Internasional Yogyakarta (YIA) atau Ahmad Yani, Semarang (SRG)',
      access: 'Dari Yogyakarta atau Semarang, perjalanan darat sekitar 3–4 jam lewat Wonosobo. Dari Wonosobo, minibus naik ke Dieng sekitar 1 jam.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Bukit Sikunir', text: 'Pendakian pendek sebelum fajar ke titik matahari terbit di atas awan.' },
        { title: 'Kompleks Candi Arjuna', text: 'Deretan candi Hindu dari abad ke-7–8 di tengah padang rumput.' },
        { title: 'Telaga Warna', text: 'Telaga yang airnya berubah hijau, biru, dan kuning karena kandungan belerang.' },
        { title: 'Kawah Sikidang', text: 'Kawah dengan lumpur mendidih yang bisa dilihat dari jalur kayu.' }
      ],
      itinerary: [
        'Perjalanan ke Dieng, sore ke Candi Arjuna dan Telaga Warna.',
        'Sikunir saat fajar, Kawah Sikidang, lalu turun ke Wonosobo.'
      ],
      tips: [
        'Siapkan jaket tebal, sarung tangan, dan kaus kaki; malam di Dieng sangat dingin.',
        'Dieng Culture Festival biasanya digelar sekitar Agustus dan penginapan cepat penuh.',
        'Beberapa kawah mengeluarkan gas beracun; patuhi area yang ditutup.'
      ],
      photo: { path: '1/10/Telaga_Warna_in_The_Dieng_Plateau.jpg', w: 6000, by: 'Tanpa nama', license: 'Domain publik' },
      scene: { type: 'danau', palette: ['#f2b48c', '#fbe0c8', '#fff3dc', '#7f8f7a', '#55684f', '#35463a', '#7fbfa4'], sun: [80, 64] }
    },
    {
      id: 'karimunjawa',
      name: 'Karimunjawa',
      place: 'Jepara, Jawa Tengah',
      region: 'jawa',
      coords: [-5.8580, 110.4250],
      categories: ['pantai', 'laut'],
      tagline: 'Gugusan pulau berpasir putih di Laut Jawa, beberapa jam dari Jepara.',
      summary: 'Karimunjawa adalah taman nasional laut dengan 27 pulau, sebagian besar tak berpenghuni. Hari-hari di sini diisi naik perahu dari satu pulau kecil ke pulau lain, snorkeling di karang dangkal, dan makan ikan bakar di pantai saat matahari terbenam.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Laut lebih tenang. Desember–Februari ombak tinggi dan kapal sering batal berangkat.',
      days: [3, 4],
      gateway: 'Bandara Ahmad Yani, Semarang (SRG)',
      access: 'Dari Semarang ke Pelabuhan Kartini, Jepara, sekitar 2 jam. Kapal cepat ke Karimunjawa sekitar 2 jam, kapal feri sekitar 4–5 jam. Jadwal tidak setiap hari, jadi cek dan pesan lebih dulu.',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1600000 },
      highlights: [
        { title: 'Tur pulau', text: 'Perahu ke Menjangan Kecil, Cemara Kecil, dan Tanjung Gelam dalam sehari.' },
        { title: 'Snorkeling', text: 'Karang dangkal dengan ikan badut dan kima di perairan yang jernih.' },
        { title: 'Bukit Love', text: 'Bukit kecil dengan pemandangan pelabuhan dan pulau-pulau sekitarnya.' },
        { title: 'Senja di Tanjung Gelam', text: 'Pantai pasir putih yang menghadap barat, ramai saat matahari terbenam.' }
      ],
      itinerary: [
        'Kapal dari Jepara, sore keliling desa dan alun-alun Karimunjawa.',
        'Tur pulau dan snorkeling seharian, makan siang ikan bakar di pulau.',
        'Pagi ke Bukit Love dan hutan mangrove, sore ke Tanjung Gelam.',
        'Kapal kembali ke Jepara.'
      ],
      tips: [
        'Jadwal kapal bergantung cuaca; sisakan satu hari cadangan sebelum penerbangan pulang.',
        'Listrik dan sinyal di pulau-pulau kecil terbatas; bawa uang tunai.',
        'Jangan menginjak atau memegang karang saat snorkeling.'
      ],
      photo: { path: '1/18/Paradise_island_of_Karimunjawa%2C_Indonesia.jpg', w: 2134, by: 'Tiket2.com', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#7fae7a', '#4f8a5a', '#2f6040', '#1fa3be'], sun: [90, 60] }
    },
    {
      id: 'nusa-penida',
      name: 'Nusa Penida',
      place: 'Klungkung, Bali',
      region: 'bali-nusa',
      coords: [-8.7275, 115.5444],
      categories: ['pantai', 'laut'],
      tagline: 'Tebing kapur raksasa, pantai tersembunyi, dan pari manta.',
      summary: 'Pulau di tenggara Bali ini jauh lebih kering dan terjal daripada Bali daratan. Tebing kapurnya menjulang di atas laut biru, membentuk pantai-pantai seperti Kelingking dan Diamond, sementara di sisi lain pulau pari manta berenang di perairan dangkal.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau. Juli–Oktober air lebih dingin dan kadang muncul ikan mola-mola di lokasi selam.',
      days: [2, 3],
      gateway: 'Bandara I Gusti Ngurah Rai, Denpasar (DPS)',
      access: 'Kapal cepat dari Sanur ke Nusa Penida sekitar 30–45 menit, berangkat beberapa kali sehari. Di pulau, sewa mobil dengan sopir lebih aman daripada motor karena jalan curam dan rusak.',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2000000 },
      highlights: [
        { title: 'Pantai Kelingking', text: 'Tanjung kapur berbentuk punggung dinosaurus di atas pantai pasir putih.' },
        { title: 'Pantai Diamond dan Atuh', text: 'Tangga batu menuruni tebing ke dua teluk biru di sisi timur.' },
        { title: 'Manta Point', text: 'Snorkeling atau menyelam bersama pari manta di selatan pulau.' },
        { title: 'Broken Beach', text: 'Lengkungan batu alami dengan laguna laut di bawahnya.' }
      ],
      itinerary: [
        'Kapal dari Sanur, sisi barat: Kelingking, Broken Beach, Angel\'s Billabong.',
        'Tur snorkeling: Manta Point, Crystal Bay, dan Gamat Bay.',
        'Sisi timur: Diamond, Atuh, lalu kembali ke Sanur.'
      ],
      tips: [
        'Turunan ke Pantai Kelingking curam dan licin; gunakan sepatu dan jangan memaksakan diri.',
        'Arus di sekitar pulau kuat; berenang hanya di tempat yang ditunjukkan pemandu.',
        'Datang ke tempat populer pagi hari sebelum rombongan tur tiba.'
      ],
      photo: { path: '5/57/Nusa_Penida_%28247339781%29.jpeg', w: 1920, by: 'Artem Kavalerov', license: 'CC0' },
      scene: { type: 'tafel', palette: ['#8fcfe8', '#e0f2f4', '#fff6dc', '#8fae6a', '#5f8a4a', '#3f6034', '#1f9fbe'], sun: [300, 56] }
    },
    {
      id: 'sumba',
      name: 'Sumba',
      place: 'Nusa Tenggara Timur',
      region: 'bali-nusa',
      coords: [-9.6560, 120.2640],
      categories: ['pantai', 'budaya'],
      tagline: 'Sabana bergelombang, kampung adat beratap menara, dan laguna biru.',
      summary: 'Sumba terasa berbeda dari pulau-pulau tetangganya: bukit sabana luas, kuda yang dilepas di padang, dan kampung adat dengan rumah beratap tinggi serta kubur batu megalitik di halamannya. Di pesisir, laguna Weekuri dan pantai-pantai sepi menunggu.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau; sabana menguning dan jalan lebih mudah dilalui. Festival Pasola biasanya digelar Februari–Maret di Sumba Barat.',
      days: [4, 5],
      gateway: 'Bandara Lede Kalumbang, Tambolaka (TMC) atau Umbu Mehang Kunda, Waingapu (WGP)',
      access: 'Terbang lewat Denpasar atau Kupang. Tambolaka di barat dekat laguna dan kampung adat, Waingapu di timur dekat bukit sabana. Perjalanan darat barat ke timur sekitar 4–5 jam, jadi sewa mobil dengan sopir.',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 3000000 },
      highlights: [
        { title: 'Danau Weekuri', text: 'Laguna air asin berwarna toska yang terlindung tebing karang.' },
        { title: 'Kampung Ratenggaro', text: 'Rumah adat beratap menara dan kubur batu di tepi laut.' },
        { title: 'Bukit Wairinding', text: 'Perbukitan sabana bergelombang di Sumba Timur, terbaik saat senja.' },
        { title: 'Pantai Walakiri', text: 'Pohon bakau kerdil yang siluetnya tampak menari saat matahari terbenam.' }
      ],
      itinerary: [
        'Tiba di Tambolaka, sore ke Danau Weekuri dan Pantai Mandorak.',
        'Kampung Ratenggaro, Pantai Pero, dan Air Terjun Lapopu.',
        'Perjalanan ke timur lewat bukit-bukit sabana, menginap di Waingapu.',
        'Bukit Wairinding pagi, sore di Pantai Walakiri.',
        'Terbang pulang dari Waingapu.'
      ],
      tips: [
        'Di kampung adat, minta izin sebelum memotret dan beri sumbangan sukarela di buku tamu.',
        'Jarak antarobjek jauh dan jalan sepi; isi bensin dan bawa makanan.',
        'Kartu ATM dan sinyal terbatas di luar kota; siapkan uang tunai.'
      ],
      photo: { path: '9/97/Rumah_Kampung_Adat_Ratenggaro_-_Sumba_Barat_Daya.jpg', w: 5184, by: 'Allwyn Wawyn', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'sabana', palette: ['#f5c38a', '#fbe8c8', '#fff0cc', '#b9a36e', '#d2b06a', '#7f6a3a', '#5f7a3a'], sun: [300, 76], horse: true }
    },
    {
      id: 'kelimutu',
      name: 'Kelimutu & Flores',
      place: 'Ende, Nusa Tenggara Timur',
      region: 'bali-nusa',
      coords: [-8.8440, 121.6560],
      categories: ['gunung', 'danau', 'budaya'],
      tagline: 'Tiga danau kawah yang warnanya bisa berubah.',
      summary: 'Di puncak Gunung Kelimutu ada tiga danau kawah bersebelahan dengan warna berbeda, dari toska, hijau tua, sampai cokelat kemerahan, dan warnanya bisa berganti dari tahun ke tahun. Bagi masyarakat Lio, danau ini adalah tempat bersemayam arwah. Desa Moni di kaki gunung jadi tempat menginap sebelum naik saat fajar.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau; pagi lebih sering cerah. Kabut biasanya naik menjelang siang.',
      days: [2, 3],
      gateway: 'Bandara H. Hasan Aroeboesman, Ende (ENE)',
      access: 'Terbang ke Ende lewat Kupang atau Denpasar, lalu sekitar 2 jam berkendara ke Moni. Alternatif: terbang ke Maumere (MOF), sekitar 3–4 jam ke Moni. Dari Moni ke parkiran Kelimutu sekitar 30 menit.',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1600000 },
      highlights: [
        { title: 'Matahari terbit di Kelimutu', text: 'Berangkat dari Moni sekitar pukul 04.00 untuk melihat ketiga danau muncul dari kabut.' },
        { title: 'Tiga danau', text: 'Tiwu Ata Polo, Tiwu Nuwa Muri Koo Fai, dan Tiwu Ata Mbupu dengan warna masing-masing.' },
        { title: 'Desa Moni', text: 'Desa sejuk di kaki gunung dengan air panas dan sawah berundak.' },
        { title: 'Rumah pengasingan Bung Karno', text: 'Rumah di Ende tempat Sukarno diasingkan dan merenungkan Pancasila.' }
      ],
      itinerary: [
        'Tiba di Ende, mampir ke rumah pengasingan Bung Karno, lalu ke Moni.',
        'Kelimutu saat fajar, siang berendam air panas dan jalan ke sawah Moni.',
        'Kembali ke Ende atau lanjut ke Maumere atau Bajawa.'
      ],
      tips: [
        'Bawa jaket; pagi di puncak dingin dan berangin.',
        'Jangan melewati pagar pembatas danau; tebingnya curam dan gembur.',
        'Kelimutu bisa disambung jalan darat lintas Flores sampai Labuan Bajo dalam 4–5 hari.'
      ],
      photo: { path: '8/83/Kelimutu_sunrise.jpg', w: 3648, by: 'Spencer Weart', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'danau', palette: ['#f0b08a', '#fbdcc4', '#fff2dc', '#8a8f7a', '#5c6a50', '#3a4636', '#4fbfb0'], sun: [80, 70] }
    },
    {
      id: 'wakatobi',
      name: 'Wakatobi',
      place: 'Sulawesi Tenggara',
      region: 'sulawesi',
      coords: [-5.3240, 123.5960],
      categories: ['laut', 'pantai'],
      tagline: 'Terumbu karang luas di empat pulau ujung tenggara Sulawesi.',
      summary: 'Nama Wakatobi berasal dari empat pulau utamanya: Wangi-Wangi, Kaledupa, Tomia, dan Binongko. Taman nasional lautnya menyimpan terumbu karang yang sangat luas, dengan dinding karang yang turun tajam tak jauh dari pantai. Di darat, kampung Suku Bajo berdiri di atas air.',
      bestTime: 'Maret–Juni dan September–Desember',
      bestTimeNote: 'Laut biasanya paling tenang. Juli–Agustus angin timur bisa membuat laut berombak.',
      days: [4, 6],
      gateway: 'Bandara Matahora, Wangi-Wangi (WNI)',
      access: 'Terbang ke Kendari atau Makassar, lalu lanjut ke Wangi-Wangi. Alternatif: kapal malam dari Kendari atau Baubau. Antarpulau dengan perahu reguler atau sewaan.',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 3500000 },
      highlights: [
        { title: 'Menyelam di Tomia', text: 'Dinding karang dan kebun karang lunak dengan jarak pandang jauh.' },
        { title: 'Pulau Hoga', text: 'Pulau kecil dekat Kaledupa dengan snorkeling langsung dari pantai.' },
        { title: 'Kampung Bajo Mola', text: 'Permukiman Suku Bajo di atas laut di Wangi-Wangi.' },
        { title: 'Puncak Kahyangan', text: 'Bukit di Tomia dengan pemandangan pulau dan laut di sekelilingnya.' }
      ],
      itinerary: [
        'Tiba di Wangi-Wangi, sore ke Kampung Bajo Mola.',
        'Perahu ke Kaledupa dan Pulau Hoga, snorkeling.',
        'Menyeberang ke Tomia, menyelam atau snorkeling di lokasi taman nasional.',
        'Hari selam kedua, sore ke Puncak Kahyangan.',
        'Kembali ke Wangi-Wangi dan terbang pulang.'
      ],
      tips: [
        'Jadwal penerbangan ke Wangi-Wangi tidak setiap hari; susun rencana dari jadwal itu.',
        'Perahu antarpulau berangkat sesuai pasang surut dan cuaca, jadi siapkan waktu longgar.',
        'Bawa uang tunai yang cukup dan obat-obatan pribadi.'
      ],
      photo: { path: 'f/fa/Taman-nasional-wakatobi.jpg', w: 1200, by: 'Kementerian Pariwisata dan Ekonomi Kreatif RI', license: 'Domain publik' },
      scene: { type: 'laut', palette: ['#8fd3ea', '#e2f4f6', '#fff6dc', '#3fa58a', '#1f9fb6', '#f28c6a', '#0f7f9a'], sun: [80, 50] }
    },
    {
      id: 'baliem',
      name: 'Lembah Baliem',
      place: 'Jayawijaya, Papua Pegunungan',
      region: 'papua',
      coords: [-4.0960, 138.9500],
      categories: ['budaya', 'gunung'],
      tagline: 'Lembah luas di pegunungan Papua, rumah honai dan budaya Suku Dani.',
      summary: 'Lembah Baliem terbentang di ketinggian sekitar 1.600 meter, dikelilingi pegunungan tinggi dan hanya bisa dicapai lewat udara. Di sini Suku Dani, Lani, dan Yali hidup di kampung honai beratap jerami. Setiap Agustus, Festival Lembah Baliem menampilkan tarian dan simulasi perang antarsuku.',
      bestTime: 'Juni–Agustus',
      bestTimeNote: 'Relatif lebih kering, dan Agustus bertepatan dengan Festival Lembah Baliem. Hujan tetap bisa turun kapan saja.',
      days: [4, 5],
      gateway: 'Bandara Wamena (WMX), lewat Sentani, Jayapura (DJJ)',
      access: 'Terbang ke Jayapura (Sentani), lalu penerbangan sekitar 45 menit ke Wamena. Tidak ada jalan darat yang praktis dari luar. Di lembah, sewa mobil dengan pemandu lokal.',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3500000 },
      highlights: [
        { title: 'Festival Lembah Baliem', text: 'Tarian, musik pikon, dan simulasi perang yang digelar setiap Agustus.' },
        { title: 'Kampung honai', text: 'Kampung adat seperti Obia atau Jiwika dengan rumah bulat beratap jerami.' },
        { title: 'Pasar Jibama', text: 'Pasar tradisional Wamena dengan ubi, noken, dan hasil kebun.' },
        { title: 'Trekking lembah', text: 'Jalan kaki melewati kebun, jembatan gantung, dan kampung di lereng.' }
      ],
      itinerary: [
        'Terbang Sentani–Wamena, istirahat untuk menyesuaikan diri, sore ke Pasar Jibama.',
        'Kampung adat di sekitar Kurulu bersama pemandu.',
        'Trekking setengah hari ke kampung di lereng lembah.',
        'Festival (bila Agustus) atau kunjungan ke danau dan telaga sekitar Wamena.',
        'Terbang kembali ke Sentani.'
      ],
      tips: [
        'Cek kondisi keamanan terbaru dan imbauan pemerintah sebelum berangkat, serta apakah perlu surat jalan.',
        'Pakai pemandu lokal; ia membantu soal izin, bahasa, dan tata krama di kampung.',
        'Harga barang tinggi karena semua dikirim lewat udara; minta izin dan sepakati tarif sebelum memotret warga.'
      ],
      photo: { path: 'e/ed/Vall%C3%A9e_de_Baliem_en_Papouasie_%28Indon%C3%A9sie%29_Village_le_matin.JPG', w: 4224, by: 'Philomène Martinelli Globe-Trotting.com', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'danau', palette: ['#b4c8d8', '#e6eef0', '#fff4dc', '#6f8a6a', '#4f6a4a', '#304a32', '#8fae7a'], sun: [300, 64] }
    },
    {
      id: 'togean',
      name: 'Kepulauan Togean',
      place: 'Tojo Una-Una, Sulawesi Tengah',
      region: 'sulawesi',
      coords: [-0.3670, 121.8670],
      categories: ['laut', 'pantai'],
      tagline: 'Pulau terpencil di Teluk Tomini, danau ubur-ubur, dan kampung Bajo.',
      summary: 'Togean berada di tengah Teluk Tomini dan butuh usaha untuk dicapai, tetapi itu yang membuatnya tenang. Penginapan berupa pondok kayu di pantai, listrik sering hanya menyala malam hari, dan karang sehat ada tepat di depan teras. Di Pulau Togean, ada danau berisi ubur-ubur yang tak menyengat.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Teluk Tomini relatif terlindung, tetapi laut lebih tenang di bulan-bulan ini.',
      days: [4, 6],
      gateway: 'Bandara Djalaluddin, Gorontalo (GTO)',
      access: 'Dari Gorontalo, feri malam ke Wakai berangkat beberapa kali seminggu. Alternatif: lewat Palu atau Poso ke Ampana, lalu kapal ke Wakai. Dari Wakai, penginapan biasanya menjemput dengan perahu.',
      cost: { hemat: 450000, sedang: 900000, nyaman: 2000000 },
      highlights: [
        { title: 'Danau ubur-ubur', text: 'Berenang di antara ubur-ubur tak menyengat di danau air asin Pulau Togean.' },
        { title: 'Pulau Kadidiri', text: 'Pantai pasir putih dan snorkeling dari dermaga penginapan.' },
        { title: 'Bangkai pesawat B-24', text: 'Pesawat pengebom Perang Dunia II di dasar laut, lokasi selam yang terkenal.' },
        { title: 'Kampung Bajo', text: 'Permukiman di atas air dengan rumah panggung dan perahu kayu.' }
      ],
      itinerary: [
        'Feri malam dari Gorontalo ke Wakai.',
        'Perahu ke Kadidiri, snorkeling di karang depan penginapan.',
        'Tur perahu: danau ubur-ubur dan kampung Bajo.',
        'Menyelam di bangkai B-24 atau santai di pantai.',
        'Kembali ke Wakai dan feri ke Gorontalo atau Ampana.'
      ],
      tips: [
        'Jadwal feri jarang dan bisa berubah; cek jadwal terbaru sebelum memesan penerbangan.',
        'Bawa uang tunai yang cukup; tidak ada ATM di pulau-pulau kecil.',
        'Di danau ubur-ubur, jangan memakai tabir surya dan jangan mengangkat ubur-ubur dari air.'
      ],
      photo: { path: 'd/dc/Kabalutan_Bajau_village.jpg', w: 5184, by: 'Benoît Vicart', license: 'CC0' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#4f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [300, 52] }
    },
    {
      id: 'banda-neira',
      name: 'Banda Neira',
      place: 'Maluku Tengah, Maluku',
      region: 'papua',
      coords: [-4.5250, 129.8960],
      categories: ['budaya', 'laut'],
      tagline: 'Pulau pala yang pernah diperebutkan dunia, dengan karang di atas lava.',
      summary: 'Kepulauan Banda dulu satu-satunya sumber pala di dunia, dan sejarah perebutannya masih tampak pada benteng, gedung kolonial, dan kebun pala di bawah pohon kenari. Di seberang Neira, Gunung Api berdiri dengan aliran lava tahun 1988 yang kini sudah ditumbuhi karang.',
      bestTime: 'Oktober–Desember dan Maret–April',
      bestTimeNote: 'Masa peralihan; laut paling tenang. Juni–Agustus Laut Banda berombak tinggi.',
      days: [4, 5],
      gateway: 'Bandara Pattimura, Ambon (AMQ)',
      access: 'Dari Ambon, kapal cepat ke Banda Neira sekitar 6–7 jam, berangkat beberapa kali seminggu. Kapal Pelni juga singgah. Penerbangan perintis Ambon–Banda ada, tetapi kursinya sedikit dan jadwalnya tidak tetap.',
      cost: { hemat: 450000, sedang: 900000, nyaman: 1800000 },
      highlights: [
        { title: 'Benteng Belgica', text: 'Benteng segi lima di atas bukit dengan pemandangan Gunung Api dan teluk.' },
        { title: 'Lava Flow', text: 'Karang meja yang tumbuh di atas aliran lava, bagus untuk snorkeling.' },
        { title: 'Kebun pala Lonthoir', text: 'Perkebunan pala di Pulau Banda Besar, dinaungi pohon kenari tua.' },
        { title: 'Rumah pengasingan', text: 'Rumah tempat Hatta dan Sjahrir diasingkan pada 1930-an.' }
      ],
      itinerary: [
        'Kapal dari Ambon, sore jalan kaki keliling Neira.',
        'Benteng Belgica, Istana Mini, dan rumah pengasingan Hatta dan Sjahrir.',
        'Snorkeling di Lava Flow, sore ke kebun pala Lonthoir.',
        'Mendaki Gunung Api saat fajar atau perahu ke Pulau Hatta.',
        'Kapal kembali ke Ambon.'
      ],
      tips: [
        'Susun rencana dari jadwal kapal Ambon–Banda; sisakan hari cadangan di Ambon.',
        'Pendakian Gunung Api curam dan berpasir; mulai sebelum terang dan bawa air.',
        'Sinyal dan ATM terbatas; siapkan uang tunai.'
      ],
      photo: { path: 'a/aa/Bandaneira-0039.JPG', w: 3537, by: 'Anton Leddin', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'gunung', palette: ['#9fcbe4', '#e4f0f2', '#fff4dc', '#6f7f6a', '#4a5a46', '#2f3a2c', '#2f9fb6'], sun: [80, 60] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
