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
      island: 'flores',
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
      island: 'jawa',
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
      island: 'jawa',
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
      island: 'jawa',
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
      island: 'sumatra',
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
      island: 'jawa',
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
      island: 'bali',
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
      island: 'lombok',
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
      island: 'sulawesi',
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
      island: 'kalimantan',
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
      island: 'jawa',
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
      island: 'jawa',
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
      island: 'jawa',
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
      island: 'sumatra',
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
      island: 'jawa',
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
      island: 'flores',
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
    },
    {
      id: 'bali-selatan',
      name: 'Bali Selatan',
      place: 'Badung, Bali',
      region: 'bali-nusa',
      island: 'bali',
      coords: [-8.7400, 115.1680],
      categories: ['pantai', 'budaya'],
      tagline: 'Pantai senja, pura di ujung tebing, dan kecak saat matahari turun.',
      summary: 'Bali Selatan adalah kawasan Kuta, Seminyak, Canggu, Jimbaran, dan Semenanjung Bukit dengan Uluwatu di ujungnya. Pantainya beragam, dari pasir panjang Kuta yang ramai peselancar pemula hingga teluk-teluk kecil di bawah tebing kapur. Senja di sini biasanya ditutup dengan tari kecak di Pura Uluwatu atau makan ikan bakar di pasir Jimbaran.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau, langit cerah dan ombak bagus di pantai barat. Juli–Agustus dan akhir tahun paling ramai dan mahal; Desember–Maret sering hujan dan sampah kiriman bisa terdampar di Kuta.',
      days: [3, 4],
      gateway: 'Bandara I Gusti Ngurah Rai, Denpasar (DPS)',
      access: 'Bandara ada di tengah kawasan ini: Kuta sekitar 15–20 menit, Seminyak 30–45 menit, Jimbaran 20 menit, Uluwatu dan Canggu sekitar 1 jam, tergantung macet. Untuk berkeliling, sewa motor atau mobil dengan sopir, atau pakai taksi dan ojek daring.',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2500000 },
      highlights: [
        { title: 'Pura Luhur Uluwatu dan kecak', text: 'Pura di bibir tebing setinggi sekitar 70 meter; tari kecak digelar di panggung terbuka setiap sore menjelang matahari terbenam.' },
        { title: 'Pantai Melasti dan Padang Padang', text: 'Melasti dicapai lewat jalan yang membelah tebing kapur; Padang Padang adalah teluk kecil yang dimasuki lewat celah batu.' },
        { title: 'Jimbaran', text: 'Teluk berpasir tempat warung-warung menata meja di pantai untuk makan ikan bakar saat senja.' },
        { title: 'Canggu dan Tanah Lot', text: 'Pantai berpasir hitam untuk berselancar dan kafe, lalu pura di atas batu karang laut di Tabanan, sekitar 30–45 menit dari Canggu.' }
      ],
      itinerary: [
        'Tiba, menginap di Kuta atau Seminyak, sore jalan di pantai sampai senja.',
        'Semenanjung Bukit: Pantai Melasti dan Padang Padang, sore ke Pura Uluwatu dan menonton kecak.',
        'Canggu pagi untuk kelas selancar atau kafe, sore ke Tanah Lot.',
        'Pagi santai di Sanur atau belanja oleh-oleh, makan ikan bakar di Jimbaran, lalu pulang.'
      ],
      tips: [
        'Di Kuta dan Seminyak, berenang hanya di antara bendera merah-kuning; arus balik di pantai barat kuat.',
        'Kera di Pura Uluwatu suka merebut kacamata, topi, dan ponsel; simpan di tas tertutup.',
        'Jalan di Canggu dan Uluwatu sempit dan sering macet sore hari; atur rute per kawasan, jangan bolak-balik utara–selatan dalam sehari.'
      ],
      photo: { path: 'a/ae/Pura_Luhur_Uluwatu%2C_Bali%2C_20220826_0939_0983.jpg', w: 6016, by: 'Jakub Hałun', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#f2a679', '#fbd8bc', '#fff0d6', '#d9c49a', '#6f8a5a', '#3f5a36', '#2f8fb0'], sun: [300, 70] }
    },
    {
      id: 'semarang',
      name: 'Semarang',
      place: 'Jawa Tengah',
      region: 'jawa',
      island: 'jawa',
      coords: [-6.9840, 110.4150],
      categories: ['kota', 'budaya'],
      tagline: 'Kota pelabuhan dengan gedung kolonial, klenteng Cheng Ho, dan lumpia.',
      summary: 'Semarang tumbuh sebagai kota pelabuhan, dan jejaknya masih terlihat di Kota Lama yang penuh gedung abad ke-18 dan 19 serta di Lawang Sewu, bekas kantor perusahaan kereta api Hindia Belanda. Klenteng Sam Poo Kong mengenang persinggahan Laksamana Cheng Ho, sementara udara sejuk Bandungan dan Ambarawa hanya sekitar satu jam ke selatan.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau, meski siang di pusat kota panas. Desember–Februari hujan deras dan sebagian kawasan pesisir rawan banjir dan rob.',
      days: [2, 3],
      gateway: 'Bandara Jenderal Ahmad Yani, Semarang (SRG)',
      access: 'Bandara sekitar 15–20 menit dari pusat kota. Semarang juga dilalui kereta dari Jakarta (sekitar 5–6 jam) dan Surabaya; Stasiun Tawang ada di tepi Kota Lama. Di dalam kota, bus Trans Semarang dan taksi daring menjangkau tempat wisata utama.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Kota Lama', text: 'Kawasan gedung kolonial yang sudah dipugar, dengan Gereja Blenduk berkubah dari abad ke-18 di tengahnya.' },
        { title: 'Lawang Sewu', text: 'Gedung bekas kantor kereta api awal 1900-an dengan ratusan pintu dan jendela tinggi, serta pameran sejarah perkeretaapian.' },
        { title: 'Sam Poo Kong', text: 'Kompleks klenteng merah di sekitar gua batu yang dikaitkan dengan persinggahan Cheng Ho pada abad ke-15.' },
        { title: 'Ambarawa dan Bandungan', text: 'Museum Kereta Api Ambarawa dengan lokomotif uap, lalu Candi Gedong Songo di lereng Gunung Ungaran.' }
      ],
      itinerary: [
        'Kota Lama dan Gereja Blenduk pagi hari, siang ke Lawang Sewu, malam kuliner di Simpang Lima.',
        'Ke selatan: Museum Kereta Api Ambarawa, lalu Candi Gedong Songo dan pasar sayur Bandungan.',
        'Sam Poo Kong pagi, belanja lumpia dan bandeng presto di Jalan Pandanaran, lalu pulang.'
      ],
      tips: [
        'Datang ke Kota Lama pagi atau sore; siang hari terik dan gedung-gedungnya lebih cantik dengan cahaya miring.',
        'Kereta wisata uap di Ambarawa hanya beroperasi pada jadwal tertentu; cek dan pesan lebih dulu.',
        'Cicipi tahu gimbal, lumpia, dan wingko babat; banyak toko oleh-oleh berkumpul di Jalan Pandanaran.'
      ],
      photo: { path: '2/2f/Semarang_-_Lawang_Sewu_01.jpg', w: 6048, by: 'P. Hughes', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'kota', palette: ['#f0b98a', '#fbe2c6', '#fff3da', '#b8a48c', '#8a6f5a', '#5a4436', '#c9b59a'], sun: [80, 80] }
    },
    {
      id: 'solo',
      name: 'Solo',
      place: 'Surakarta, Jawa Tengah',
      region: 'jawa',
      island: 'jawa',
      coords: [-7.5705, 110.8280],
      categories: ['budaya', 'kota', 'gunung'],
      tagline: 'Dua istana Jawa, pasar batik, dan candi kuno di lereng Lawu.',
      summary: 'Solo atau Surakarta punya dua istana yang masih dihuni keluarga bangsawan, Keraton Kasunanan dan Pura Mangkunegaran, dan suasananya lebih tenang daripada Yogyakarta. Kota ini juga pusat batik dengan kampung-kampung perajin di Laweyan dan Kauman. Sekitar 1–2 jam ke timur, Candi Sukuh dan Candi Cetho berdiri di lereng Gunung Lawu yang sejuk.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau, jalan ke lereng Lawu lebih aman dan pemandangan dari Cetho lebih jernih. Musim hujan kabut sering turun di candi sejak siang.',
      days: [2, 3],
      gateway: 'Bandara Adi Soemarmo, Solo (SOC)',
      access: 'Bandara sekitar 30 menit dari pusat kota, dan ada kereta bandara ke Stasiun Solo Balapan. Dari Yogyakarta, KRL ke Solo sekitar 1 jam. Untuk ke Sukuh, Cetho, dan Tawangmangu, sewa mobil atau motor karena jalannya menanjak dan angkutan umum jarang.',
      cost: { hemat: 220000, sedang: 500000, nyaman: 1100000 },
      highlights: [
        { title: 'Keraton Kasunanan dan Pura Mangkunegaran', text: 'Dua istana dengan pendapa besar, museum pusaka, dan tur berpemandu tentang tradisi istana Jawa.' },
        { title: 'Pasar Gede dan kampung batik', text: 'Pasar tradisional berarsitektur 1930-an untuk jajan dawet dan tahok, lalu perajin batik di Laweyan dan Kauman.' },
        { title: 'Candi Sukuh dan Candi Cetho', text: 'Candi Hindu abad ke-15 berbentuk teras berundak di lereng Lawu, dengan pemandangan lembah dan awan.' },
        { title: 'Tawangmangu', text: 'Kawasan sejuk dengan air terjun Grojogan Sewu dan kebun sayur di kaki Gunung Lawu.' }
      ],
      itinerary: [
        'Keraton Kasunanan dan Pura Mangkunegaran, sore ke Pasar Gede, malam kuliner di Galabo.',
        'Ke lereng Lawu: Candi Sukuh, Candi Cetho, lalu Grojogan Sewu di Tawangmangu.',
        'Kampung Batik Laweyan pagi, makan selat solo atau nasi liwet, lalu pulang.'
      ],
      tips: [
        'Kenakan pakaian sopan saat masuk keraton dan candi; di Cetho pengunjung biasanya diminta memakai kain poleng yang disediakan.',
        'Jalan ke Cetho sangat menanjak; pastikan kendaraan dan rem dalam kondisi baik.',
        'Coba serabi Notosuman, timlo, dan tengkleng; banyak warung legendaris buka sejak pagi.'
      ],
      photo: { path: '0/01/Candi_Ceto_Terraces%2C_Surakarta_1281.jpg', w: 3072, by: 'Michael Gunther', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'candi', palette: ['#e8b48a', '#f6dcc4', '#fff0d8', '#94a08a', '#677560', '#3d4a38', '#c6bca8'], sun: [100, 95] }
    },
    {
      id: 'bogor-puncak',
      name: 'Bogor & Puncak',
      place: 'Kabupaten dan Kota Bogor, Jawa Barat',
      region: 'jawa',
      island: 'jawa',
      coords: [-6.5975, 106.7990],
      categories: ['gunung', 'kota', 'satwa'],
      tagline: 'Kebun raya dua abad dan kebun teh berkabut di selatan Jakarta.',
      summary: 'Bogor adalah tujuan akhir pekan klasik warga Jakarta. Kebun Raya Bogor yang dibuka pada 1817 menyimpan ribuan jenis tanaman di samping Istana Bogor, sementara jalan menanjak ke Puncak melewati kebun teh, curug, dan Taman Safari Indonesia di Cisarua.',
      bestTime: 'Juni–September',
      bestTimeNote: 'Paling kering, meski Bogor dijuluki Kota Hujan dan hujan sore tetap bisa turun. Hindari akhir pekan panjang; jalur Puncak sangat macet dan sering diberlakukan sistem satu arah.',
      days: [2, 3],
      gateway: 'Bandara Soekarno-Hatta, Jakarta (CGK)',
      access: 'Dari Soekarno-Hatta, bus bandara ke Bogor sekitar 2 jam, atau kereta bandara lalu KRL dari Manggarai. Dari Jakarta, KRL ke Stasiun Bogor sekitar 1–1,5 jam. Dari Bogor ke kawasan Puncak sekitar 1–2 jam berkendara, tergantung macet.',
      cost: { hemat: 250000, sedang: 600000, nyaman: 1400000 },
      highlights: [
        { title: 'Kebun Raya Bogor', text: 'Kebun botani seluas sekitar 87 hektare dengan pohon-pohon raksasa, kolam teratai, dan rumah anggrek.' },
        { title: 'Istana Bogor', text: 'Istana putih bergaya kolonial dengan rusa di halamannya; tur ke dalam hanya dibuka pada waktu tertentu.' },
        { title: 'Kebun teh Puncak', text: 'Hamparan teh di perbukitan Gunung Mas dan Telaga Warna, sejuk dan sering berkabut.' },
        { title: 'Taman Safari dan curug', text: 'Taman satwa yang dijelajahi dengan kendaraan di Cisarua, serta air terjun seperti Curug Cilember.' }
      ],
      itinerary: [
        'KRL ke Bogor, seharian di Kebun Raya dan melihat Istana dari luar, malam kuliner soto mie dan toge goreng.',
        'Berangkat pagi ke Puncak: kebun teh Gunung Mas dan Telaga Warna, menginap di Cisarua.',
        'Taman Safari atau Curug Cilember pagi, lalu kembali ke Jakarta sebelum macet sore.'
      ],
      tips: [
        'Datang ke Puncak di hari kerja atau berangkat sebelum pukul 07.00 pada akhir pekan.',
        'Bawa payung atau jas hujan meski di musim kemarau.',
        'Pendaftaran tur Istana Bogor dibuka pada periode tertentu; cek pengumuman resmi jika ingin masuk.'
      ],
      photo: { path: 'e/e4/Istana_Kepresidenan_Bogor_%28Photos_by_Apri_DAV%29.jpg', w: 4160, by: 'Apri DAV', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'sawah', palette: ['#b9d4e2', '#eaf2ee', '#fff4dc', '#8fb46a', '#5f8f4a', '#3a6434', '#6fa88a'], sun: [80, 62] }
    },
    {
      id: 'pangandaran',
      name: 'Pangandaran',
      place: 'Kabupaten Pangandaran, Jawa Barat',
      region: 'jawa',
      island: 'jawa',
      coords: [-7.6990, 108.6530],
      categories: ['pantai', 'laut', 'satwa'],
      tagline: 'Pantai dua sisi, cagar alam berkera, dan sungai hijau di antara tebing.',
      summary: 'Pangandaran terletak di tanah genting yang diapit dua pantai: sisi barat untuk senja dan berenang, sisi timur untuk kapal nelayan dan pasar ikan. Di ujungnya ada Cagar Alam Pananjung dengan hutan, gua, dan rusa. Sekitar satu jam ke barat, perahu menyusuri Green Canyon di Cijulang dan ombak landai Batu Karas cocok untuk belajar berselancar.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau, air Green Canyon lebih jernih. Setelah hujan deras sungainya keruh dan wisata perahu bisa ditutup. Libur Lebaran dan akhir tahun sangat ramai.',
      days: [2, 3],
      gateway: 'Bandara Nusawiru, Pangandaran (CJN) atau Kertajati, Majalengka (KJT)',
      access: 'Penerbangan ke Nusawiru di Cijulang sangat terbatas dan tidak selalu ada; cek jadwal lebih dulu. Dari Kertajati sekitar 4–5 jam berkendara. Cara paling umum adalah bus atau travel dari Bandung (sekitar 6 jam) atau Jakarta (8–10 jam), atau kereta ke Banjar lalu bus sekitar 2 jam. Di Pangandaran, sewa motor untuk ke Green Canyon dan Batu Karas.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Pantai Barat dan Pantai Timur', text: 'Pasir panjang untuk senja di sisi barat, kapal nelayan dan pasar ikan segar di sisi timur.' },
        { title: 'Cagar Alam Pananjung', text: 'Semenanjung berhutan dengan rusa, kera, gua bekas peninggalan Jepang, dan Pantai Pasir Putih.' },
        { title: 'Green Canyon', text: 'Perahu menyusuri sungai hijau di antara tebing batu, berakhir di gua dengan tetesan air.' },
        { title: 'Batu Karas', text: 'Desa nelayan dengan ombak landai, tempat populer untuk kelas selancar pemula.' }
      ],
      itinerary: [
        'Tiba, sore di Pantai Barat sampai senja, makan seafood di pasar ikan Pantai Timur.',
        'Pagi ke Cagar Alam Pananjung dan Pantai Pasir Putih, siang ke Green Canyon.',
        'Kelas selancar di Batu Karas, lalu perjalanan pulang.'
      ],
      tips: [
        'Pantai selatan Jawa berombak dan berarus kuat; berenang hanya di area yang dijaga.',
        'Di pasar ikan, pilih ikan sendiri dan tanyakan harga masak per kilo sebelum memesan.',
        'Ke Green Canyon pagi hari untuk menghindari antrean perahu, dan bawa kantong kedap air.'
      ],
      photo: { path: '3/36/Pangandaran_beach.jpg', w: 3072, by: 'Kondephy', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#f2b07f', '#fbdcc2', '#fff2d8', '#dcc8a0', '#5f8a4a', '#2f5a2e', '#2f8fb0'], sun: [300, 66] }
    },
    {
      id: 'kepulauan-seribu',
      name: 'Kepulauan Seribu',
      place: 'Kabupaten Kepulauan Seribu, DKI Jakarta',
      region: 'jawa',
      coords: [-5.7960, 106.5050],
      categories: ['pantai', 'laut'],
      tagline: 'Pulau berpasir putih dan snorkeling, beberapa jam naik kapal dari Jakarta.',
      summary: 'Kepulauan Seribu adalah gugusan lebih dari seratus pulau kecil di Teluk Jakarta, sebagian masuk taman nasional laut. Pulau berpenduduk seperti Tidung, Pari, dan Harapan punya homestay murah, pantai pasir putih, dan perahu untuk snorkeling ke pulau-pulau tak berpenghuni di sekitarnya.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Laut lebih tenang. Desember–Februari angin barat membuat ombak tinggi dan kapal sering batal. Akhir pekan dan libur sekolah kapal cepat penuh.',
      days: [2, 2],
      gateway: 'Bandara Soekarno-Hatta, Jakarta (CGK)',
      access: 'Dari bandara ke Dermaga Kali Adem, Muara Angke, sekitar 45 menit–1 jam. Kapal dari Muara Angke ke Tidung atau Pari sekitar 2–3 jam; kapal cepat dari Marina Ancol sekitar 1–1,5 jam. Kapal umumnya berangkat pagi dan kembali siang, jadi datang ke dermaga sebelum pukul 07.00.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1500000 },
      highlights: [
        { title: 'Pulau Tidung', text: 'Jembatan Cinta yang menghubungkan Tidung Besar dan Tidung Kecil, tempat warga dan wisatawan melompat ke laut.' },
        { title: 'Pulau Pari', text: 'Pantai Pasir Perawan dengan air dangkal, hutan bakau, dan laguna yang bisa disusuri dengan kano.' },
        { title: 'Pulau Harapan', text: 'Gerbang ke pulau-pulau taman nasional di utara, dengan snorkeling di karang yang lebih sehat.' },
        { title: 'Pulau Pramuka', text: 'Pusat pemerintahan kabupaten dengan penangkaran penyu sisik dan penanaman bakau.' }
      ],
      itinerary: [
        'Kapal pagi ke Tidung atau Pari, sewa sepeda keliling pulau, senja di dermaga atau Jembatan Cinta.',
        'Snorkeling pagi ke pulau sekitar, lalu kapal siang kembali ke Jakarta.'
      ],
      tips: [
        'Bawa kartu identitas; nama penumpang dicatat di manifes kapal.',
        'Paket homestay biasanya sudah termasuk makan, sepeda, dan alat snorkeling; bandingkan sebelum memesan.',
        'Pergi di hari kerja jika bisa; akhir pekan pulau dan kapal sangat padat.'
      ],
      photo: { path: 'f/f2/East_side_of_Pari_Island%2C_Kepulauan_Seribu_National_Park.jpg', w: 3968, by: 'Lucky Christiawan', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#6fa878', '#2f9fb6', '#f2c14e', '#0f7f9a'], sun: [80, 50], turtle: true }
    },
    {
      id: 'bangka',
      name: 'Bangka',
      place: 'Kepulauan Bangka Belitung',
      region: 'sumatra',
      coords: [-1.8550, 106.1200],
      categories: ['pantai', 'budaya'],
      tagline: 'Pantai granit, pagoda di tepi laut, dan semangkuk mie Bangka.',
      summary: 'Bangka adalah pulau timah yang lebih besar dan lebih jarang dikunjungi daripada tetangganya, Belitung. Pantai-pantainya di sekitar Sungailiat juga dihiasi batu granit, dan budaya Tionghoa terasa di vihara serta kedai-kedai kopi tuanya. Jejak tambang timah terlihat di danau-danau kaolin dan Museum Timah di Pangkalpinang.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Lebih kering dan laut tenang. November–Februari sering hujan. Saat Imlek dan Cap Go Meh, vihara ramai dengan perayaan.',
      days: [3, 3],
      gateway: 'Bandara Depati Amir, Pangkalpinang (PGK)',
      access: 'Penerbangan sekitar 1 jam dari Jakarta. Bandara sekitar 15 menit dari pusat Pangkalpinang dan 45 menit dari pantai-pantai Sungailiat. Sewa mobil atau motor, karena angkutan umum ke pantai hampir tidak ada.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1400000 },
      highlights: [
        { title: 'Pantai Parai Tenggiri', text: 'Teluk berpasir putih dengan batu granit besar dan air tenang, di utara Sungailiat.' },
        { title: 'Pagoda Puri Tri Agung', text: 'Pagoda bertingkat di kompleks vihara tepi Pantai Tikus Emas, berlatar laut.' },
        { title: 'Danau Kaolin', text: 'Bekas galian tambang dengan air biru kehijauan di antara tanah putih.' },
        { title: 'Pangkalpinang', text: 'Museum Timah Indonesia, Kelenteng Kwan Tie Miaw, dan kedai mie Bangka serta otak-otak.' }
      ],
      itinerary: [
        'Tiba di Pangkalpinang, Museum Timah, sore kuliner mie Bangka dan martabak.',
        'Pantai-pantai Sungailiat: Parai Tenggiri, Pantai Tikus, dan Pagoda Puri Tri Agung saat senja.',
        'Danau Kaolin pagi, belanja kemplang dan getas untuk oleh-oleh, lalu pulang.'
      ],
      tips: [
        'Sebagian pantai seperti Parai berada di area resor dan memungut tiket masuk.',
        'Danau kaolin adalah bekas tambang yang bisa dalam dan curam; nikmati dari tepi.',
        'Bangka dan Belitung bisa digabung dalam satu perjalanan; kapal cepat dari Pelabuhan Pangkalbalam ke Tanjung Pandan berangkat hampir setiap hari, cek jadwalnya lebih dulu.'
      ],
      photo: { path: '8/8a/Pantai_Parai_Tenggiri_Bangka.jpg', w: 3264, by: '02Wahyudi', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'granit', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#c9c1b4', '#9b9286', '#6f675d', '#2fb0c4'], sun: [80, 60] }
    },
    {
      id: 'bintan-batam',
      name: 'Bintan & Batam',
      place: 'Kepulauan Riau',
      region: 'sumatra',
      coords: [1.0650, 104.2200],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Jembatan Barelang, resor pantai Lagoi, dan gonggong di tepi laut.',
      summary: 'Batam dan Bintan berhadapan dengan Singapura dan dihubungkan kapal feri sekitar satu jam. Batam terkenal dengan Jembatan Barelang dan restoran seafood di atas laut, sedangkan Bintan menawarkan pantai berbatu granit di Trikora, kawasan resor Lagoi, dan sejarah Melayu di Pulau Penyengat.',
      bestTime: 'Maret–Oktober',
      bestTimeNote: 'Laut lebih tenang. November–Februari angin utara membawa ombak besar ke pantai timur Bintan seperti Trikora.',
      days: [3, 4],
      gateway: 'Bandara Hang Nadim, Batam (BTH) atau Raja Haji Fisabilillah, Tanjung Pinang (TNJ)',
      access: 'Penerbangan ke Batam sekitar 1,5 jam dari Jakarta. Dari Pelabuhan Telaga Punggur di Batam, feri ke Tanjung Pinang sekitar 1 jam atau ke Tanjung Uban sekitar 45 menit. Dari Tanjung Pinang ke Trikora sekitar 1 jam dan ke Lagoi sekitar 1–1,5 jam. Sewa mobil karena jarak antarobjek jauh.',
      cost: { hemat: 400000, sedang: 850000, nyaman: 2000000 },
      highlights: [
        { title: 'Jembatan Barelang', text: 'Rangkaian enam jembatan yang menghubungkan Batam, Rempang, dan Galang, paling cantik saat senja.' },
        { title: 'Pantai Trikora dan Lagoi', text: 'Pantai panjang dengan batu granit di timur Bintan, dan kawasan resor di utara dengan pantai berpasir putih.' },
        { title: 'Pulau Penyengat', text: 'Pulau kecil di depan Tanjung Pinang dengan Masjid Raya Sultan Riau yang kuning dan makam raja-raja Riau-Lingga.' },
        { title: 'Gurun Pasir Busung', text: 'Hamparan pasir putih bekas tambang dengan danau biru di tengahnya.' }
      ],
      itinerary: [
        'Tiba di Batam, sore ke Jembatan Barelang, makan seafood di restoran atas laut.',
        'Feri ke Tanjung Pinang, pompong ke Pulau Penyengat, malam kuliner gonggong dan otak-otak.',
        'Pantai Trikora dan Gurun Pasir Busung, menginap di Trikora atau Lagoi.',
        'Pagi di pantai Lagoi, lalu feri atau penerbangan pulang dari Tanjung Pinang atau Batam.'
      ],
      tips: [
        'Cek jadwal feri terakhir antarpulau; umumnya tidak ada kapal setelah sore.',
        'Lagoi adalah kawasan resor dengan harga lebih mahal; penginapan di Trikora atau Tanjung Pinang jauh lebih hemat.',
        'Sisihkan waktu untuk Gurun Pasir Busung pagi atau sore; siang pasirnya sangat panas dan silau.'
      ],
      photo: { path: '8/89/Barelang_Bridge_in_Indonesia.jpg', w: 5184, by: 'Cabajar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'granit', palette: ['#f2b48c', '#fbe0c8', '#fff3dc', '#c9b8a6', '#9a8676', '#6a5a4e', '#2f9fb8'], sun: [290, 60] }
    },
    {
      id: 'banyuwangi-baluran',
      name: 'Banyuwangi & Baluran',
      place: 'Banyuwangi dan Situbondo, Jawa Timur',
      region: 'jawa',
      island: 'jawa',
      coords: [-8.2190, 114.3690],
      categories: ['satwa', 'pantai'],
      tagline: 'Savana dengan banteng dan rusa, hutan trembesi, dan pantai di selatan.',
      summary: 'Di ujung timur Jawa, Taman Nasional Baluran punya savana Bekol yang dijuluki Africa van Java, tempat banteng, rusa, dan merak merumput dengan Gunung Baluran di latarnya. Ke selatan, Banyuwangi menyimpan hutan trembesi De Djawatan, pantai berombak Pulau Merah, dan Teluk Hijau di Taman Nasional Meru Betiri. Kawah Ijen bisa ditambahkan sebagai pendakian dini hari.',
      bestTime: 'Juli–Oktober',
      bestTimeNote: 'Puncak kemarau, savana menguning dan satwa berkumpul di sekitar kubangan sehingga lebih mudah terlihat. Desember–Maret savana menghijau tetapi jalan ke pantai selatan bisa licin.',
      days: [3, 4],
      gateway: 'Bandara Banyuwangi (BWX)',
      access: 'Bandara di Blimbingsari sekitar 30–40 menit dari kota Banyuwangi. Kota ini juga dilalui kereta dari Surabaya dan Malang. Gerbang Baluran di Batangan sekitar 1–1,5 jam ke utara, lalu 12 km jalan di dalam taman ke Bekol. Pulau Merah dan Teluk Hijau sekitar 2–3 jam ke selatan. Sewa mobil dengan sopir paling praktis.',
      cost: { hemat: 280000, sedang: 600000, nyaman: 1300000 },
      highlights: [
        { title: 'Savana Bekol', text: 'Padang rumput luas di Baluran dengan banteng, rusa, kerbau liar, dan merak, terbaik pagi atau sore.' },
        { title: 'De Djawatan', text: 'Hutan pohon trembesi tua dengan cabang lebar berselimut tanaman paku di Cluring.' },
        { title: 'Pantai Pulau Merah', text: 'Pantai pasir putih dengan bukit kecil berbatu di depannya, populer untuk selancar dan senja.' },
        { title: 'Teluk Hijau', text: 'Teluk berair hijau di Meru Betiri, dicapai lewat jalan setapak di hutan atau perahu dari Rajegwesi.' }
      ],
      itinerary: [
        'Tiba di Banyuwangi, sore ke Desa Kemiren untuk mengenal budaya Osing dan kopi lokal.',
        'Berangkat subuh ke Baluran: savana Bekol dan Pantai Bama, kembali ke kota sore hari.',
        'Ke selatan: De Djawatan, Teluk Hijau, lalu senja di Pantai Pulau Merah.',
        'Opsional mendaki Kawah Ijen dini hari, atau pagi santai di kota lalu pulang.'
      ],
      tips: [
        'Masuk Baluran sepagi mungkin; satwa paling aktif sebelum pukul 09.00 dan siang savana sangat panas.',
        'Kera di Pantai Bama suka mengambil makanan dan tas; jangan tinggalkan barang tanpa penjagaan.',
        'Jalan ke Teluk Hijau dan Pulau Merah panjang; berangkat pagi dan bawa air serta uang tunai.'
      ],
      photo: { path: '5/5c/Africa_Van_Java_di_Savana_Baluran%2C_Situbondo%2C_Jawa_Timur.jpg', w: 4000, by: 'EkoKintokoKusumo', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'sabana', palette: ['#f5c38a', '#fbe8c8', '#fff0cc', '#8f9a7a', '#c9a560', '#6f5a32', '#5f7a3a'], sun: [80, 70], horse: true }
    },
    {
      id: 'medan-berastagi',
      name: 'Medan & Berastagi',
      place: 'Sumatera Utara',
      region: 'sumatra',
      island: 'sumatra',
      coords: [3.5952, 98.6722],
      categories: ['kota', 'budaya', 'gunung'],
      tagline: 'Istana Melayu, kuliner kota, lalu udara sejuk di kaki Sibayak.',
      summary: 'Medan adalah kota terbesar di Sumatera, dengan Istana Maimun dan Masjid Raya Al-Mashun peninggalan Kesultanan Deli serta deretan rumah makan dari banyak suku. Sekitar 2–3 jam ke selatan, Berastagi di dataran tinggi Karo menawarkan pasar buah, pendakian subuh ke kawah Gunung Sibayak, dan Air Terjun Sipiso-piso di tepi utara Danau Toba.',
      bestTime: 'Mei–Agustus',
      bestTimeNote: 'Relatif lebih kering. September–Desember curah hujan paling tinggi dan jalur Sibayak licin.',
      days: [3, 4],
      gateway: 'Bandara Kualanamu, Medan (KNO)',
      access: 'Kereta bandara dari Kualanamu ke Stasiun Medan sekitar 30–45 menit. Dari Medan ke Berastagi sekitar 2–3 jam lewat jalan berkelok, dengan travel, bus, atau mobil sewaan.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1300000 },
      highlights: [
        { title: 'Istana Maimun dan Masjid Raya', text: 'Istana Kesultanan Deli dari 1888 dan masjid berkubah hitam di dekatnya, keduanya di pusat kota.' },
        { title: 'Kuliner Medan', text: 'Soto Medan, mi Aceh, bika ambon, dan durian, ditambah jajanan malam di sekitar Kesawan.' },
        { title: 'Gunung Sibayak', text: 'Pendakian sekitar 2–3 jam dari Berastagi ke kawah berasap, biasanya dimulai sebelum subuh.' },
        { title: 'Air Terjun Sipiso-piso', text: 'Air terjun setinggi sekitar 120 meter yang jatuh ke ngarai di ujung utara Danau Toba.' }
      ],
      itinerary: [
        'Tiba di Medan: Istana Maimun, Masjid Raya, dan Rumah Tjong A Fie, malam berburu kuliner.',
        'Perjalanan ke Berastagi, sore di Pasar Buah dan Bukit Gundaling.',
        'Mendaki Gunung Sibayak saat subuh, siang berendam air panas di kaki gunung.',
        'Air Terjun Sipiso-piso dan Desa Dokan, lalu kembali ke Medan atau lanjut ke Danau Toba.'
      ],
      tips: [
        'Pendakian Sibayak sebaiknya bersama pemandu lokal; jalur bercabang dan kabut sering turun.',
        'Gunung Sinabung di dekat Berastagi masih aktif; patuhi radius aman yang diumumkan.',
        'Medan–Berastagi–Sipiso-piso bisa disambung ke Danau Toba lewat Tongging atau Kabanjahe.'
      ],
      photo: { path: 'e/e8/Sipiso-piso_Waterfalls.jpg', w: 4208, by: 'Hendypernando', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#a9cbe0', '#e6f0ee', '#fff4da', '#7f8f6a', '#56704a', '#34502e', '#8fae7a'], sun: [80, 62] }
    },
    {
      id: 'padang-mentawai',
      name: 'Padang & Mentawai',
      place: 'Sumatera Barat',
      region: 'sumatra',
      island: 'sumatra',
      coords: [-0.9471, 100.4172],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Kota rendang di pesisir barat dan ombak panjang di Kepulauan Mentawai.',
      summary: 'Padang adalah pintu masuk Sumatera Barat dan tempat terbaik untuk makan masakan Minang langsung di asalnya. Di sekitarnya ada Pantai Air Manis dengan legenda Malin Kundang dan pulau-pulau kecil seperti Pasumpahan. Sekitar 3–4 jam naik kapal cepat ke barat, Kepulauan Mentawai dikenal di kalangan peselancar, dan di Siberut masyarakat adat masih tinggal di rumah panjang uma.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Ombak selancar paling konsisten April–Oktober. Oktober–Desember hujan lebat dan laut bisa berbahaya untuk kapal kecil.',
      days: [3, 5],
      gateway: 'Bandara Internasional Minangkabau, Padang (PDG)',
      access: 'Dari bandara ke pusat Padang sekitar 45 menit. Kapal cepat dari Pelabuhan Muaro Padang ke Tuapejat (Sipora) atau Siberut sekitar 3–4 jam, beberapa kali seminggu. Ke Pasumpahan, perahu dari Sungai Pisang atau Bungus sekitar 30 menit.',
      cost: { hemat: 300000, sedang: 700000, nyaman: 2500000 },
      highlights: [
        { title: 'Pantai Air Manis', text: 'Pantai landai di selatan kota dengan batu yang dikisahkan sebagai Malin Kundang dan Pulau Pisang Kecil di depannya.' },
        { title: 'Jembatan Siti Nurbaya', text: 'Jembatan di atas muara Batang Arau, ramai saat senja dengan pemandangan kota tua dan perahu nelayan.' },
        { title: 'Pulau Pasumpahan', text: 'Pulau kecil berpasir putih dengan snorkeling di karang dangkal, sekitar setengah jam dari pesisir selatan Padang.' },
        { title: 'Mentawai', text: 'Selancar di titik-titik ombak kelas dunia, atau tinggal beberapa hari bersama keluarga adat di pedalaman Siberut.' }
      ],
      itinerary: [
        'Tiba di Padang, Jembatan Siti Nurbaya dan kota tua, malam makan rendang dan sate Padang.',
        'Pantai Air Manis dan Bukit Gado-Gado, sore di Pantai Padang.',
        'Perahu ke Pulau Pasumpahan dan Sirandah untuk snorkeling.',
        'Kapal cepat ke Mentawai, sore di pantai Tuapejat atau Siberut.',
        'Selancar, atau kunjungan ke kampung adat Siberut bersama pemandu.'
      ],
      tips: [
        'Mentawai butuh waktu lebih panjang dari jadwal; kapal bisa batal karena cuaca, jadi sisakan hari cadangan di Padang.',
        'Kunjungan ke uma di Siberut sebaiknya lewat pemandu lokal yang mengatur izin dan buah tangan.',
        'Di rumah makan Padang, kamu hanya membayar lauk yang disentuh atau dimakan.'
      ],
      photo: { path: 'e/e4/View_of_the_Batang_Arau_River_and_the_Siti_Nurbaya_Bridge.jpg', w: 8064, by: 'Afdhal Sy', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#7fae7a', '#4f8a5a', '#2f6040', '#1fa3be'], sun: [300, 56] }
    },
    {
      id: 'makassar-bira',
      name: 'Makassar & Tanjung Bira',
      place: 'Sulawesi Selatan',
      region: 'sulawesi',
      island: 'sulawesi',
      coords: [-5.1477, 119.4327],
      categories: ['kota', 'pantai', 'budaya'],
      tagline: 'Benteng tua, karst Maros, dan pantai tempat kapal pinisi dibuat.',
      summary: 'Makassar adalah kota pelabuhan terbesar di Indonesia timur, dengan Fort Rotterdam di tepi laut dan Pantai Losari yang ramai saat senja. Di Maros, perahu menyusuri sungai di antara menara karst Rammang-Rammang. Sekitar 5 jam ke selatan, Tanjung Bira punya pantai pasir putih, dan di Tana Beru di dekatnya perajin masih membangun kapal pinisi dari kayu.',
      bestTime: 'Juni–Oktober',
      bestTimeNote: 'Musim kemarau, laut tenang untuk ke pulau. Desember–Februari hujan deras dan ombak di Bira lebih besar.',
      days: [3, 5],
      gateway: 'Bandara Sultan Hasanuddin, Makassar (UPG)',
      access: 'Dari bandara ke pusat kota sekitar 30–45 menit lewat tol. Rammang-Rammang sekitar 30 menit dari bandara. Ke Tanjung Bira sekitar 5 jam lewat darat dengan mobil sewaan atau travel.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1500000 },
      highlights: [
        { title: 'Fort Rotterdam', text: 'Benteng Kerajaan Gowa yang dibangun ulang Belanda pada abad ke-17, kini berisi museum.' },
        { title: 'Rammang-Rammang', text: 'Naik perahu di Sungai Pute di antara tebing karst menuju Kampung Berua yang dikelilingi sawah.' },
        { title: 'Pantai Losari', text: 'Tepi laut tempat warga menunggu matahari terbenam sambil makan pisang epe.' },
        { title: 'Tanjung Bira dan Tana Beru', text: 'Pantai pasir putih, snorkeling di Pulau Liukang Loe, dan galangan pinisi di tepi pantai.' }
      ],
      itinerary: [
        'Tiba di Makassar, Fort Rotterdam, sore di Pantai Losari, malam coto Makassar atau konro.',
        'Rammang-Rammang pagi, lalu gua prasejarah Leang-Leang di Maros.',
        'Perjalanan ke Bira, mampir galangan pinisi Tana Beru.',
        'Perahu ke Pulau Liukang Loe untuk snorkeling, sore di Pantai Bira.',
        'Kembali ke Makassar, belanja oleh-oleh di Jalan Somba Opu.'
      ],
      tips: [
        'Datang ke Rammang-Rammang pagi hari, sebelum panas dan saat air sungai tenang.',
        'Tana Toraja bisa disambung dari Makassar dengan bus malam sekitar 8–9 jam.',
        'Galangan pinisi adalah tempat kerja; minta izin sebelum masuk dan memotret.'
      ],
      photo: { path: 'c/cc/Tanjung_Bira_Beach.jpg', w: 4608, by: 'Superhickish', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'karst', palette: ['#9fcbe4', '#e4f2f2', '#fff4da', '#6f8f6a', '#4a6a4a', '#2f4a32', '#8fb46a'], sun: [80, 60] }
    },
    {
      id: 'ambon-lease',
      name: 'Ambon & Kepulauan Lease',
      place: 'Maluku',
      region: 'papua',
      coords: [-3.6954, 128.1814],
      categories: ['laut', 'pantai', 'budaya'],
      tagline: 'Kota musik di teluk dalam, benteng rempah, dan pulau-pulau Lease.',
      summary: 'Ambon adalah ibu kota Maluku, kota di tepi teluk yang dikenal dengan tradisi musiknya. Pulau Ambon menyimpan pantai berpasir putih, benteng dari masa perdagangan cengkih, dan Teluk Ambon yang terkenal di kalangan penyelam makro. Satu jam naik kapal cepat, Saparua dan pulau-pulau Lease lain menyimpan kisah perlawanan Pattimura.',
      bestTime: 'Oktober–Maret',
      bestTimeNote: 'Pola musim Ambon terbalik dari Jawa: Mei–Agustus justru puncak hujan dan laut berombak, sedangkan akhir tahun lebih kering.',
      days: [3, 5],
      gateway: 'Bandara Pattimura, Ambon (AMQ)',
      access: 'Bandara berada di seberang teluk; ke pusat kota sekitar 30–45 menit lewat Jembatan Merah Putih. Kapal cepat dari Pelabuhan Tulehu ke Saparua sekitar 1 jam. Di pulau, sewa mobil atau motor.',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1600000 },
      highlights: [
        { title: 'Pantai Liang', text: 'Pantai pasir putih berair dangkal dan jernih di pesisir timur laut Pulau Ambon.' },
        { title: 'Pintu Kota', text: 'Lengkungan batu karang besar yang menjorok ke laut di selatan pulau.' },
        { title: 'Benteng Amsterdam', text: 'Benteng di Hila dari abad ke-17, dekat Gereja Tua Immanuel dan Masjid Wapauwe.' },
        { title: 'Saparua', text: 'Benteng Duurstede yang direbut Pattimura pada 1817, kampung tua, dan pantai yang sepi.' }
      ],
      itinerary: [
        'Tiba di Ambon, Gong Perdamaian Dunia, sore rujak di Pantai Natsepa.',
        'Pintu Kota dan Pantai Santai, sore menyusuri pesisir selatan.',
        'Benteng Amsterdam, Masjid Wapauwe, lalu berenang di Pantai Liang.',
        'Kapal cepat ke Saparua: Benteng Duurstede dan kampung sekitar.',
        'Menyelam atau snorkeling di Teluk Ambon, lalu pulang.'
      ],
      tips: [
        'Coba papeda dengan ikan kuah kuning, makanan sehari-hari orang Maluku.',
        'Teluk Ambon dikenal untuk selam makro; pilih operator yang punya pemandu lokal berpengalaman.',
        'Kapal ke Banda Neira berangkat dari Ambon, jadi kedua tempat ini mudah disambung.'
      ],
      photo: { path: 'd/d0/Dermaga_Desa_Liang.jpg', w: 4272, by: 'Sitanalarenny', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6dc', '#5f9a6a', '#3f7a4f', '#2a5a3a', '#1aa3be'], sun: [80, 56] }
    },
    {
      id: 'ternate-tidore',
      name: 'Ternate & Tidore',
      place: 'Maluku Utara',
      region: 'papua',
      coords: [0.7893, 127.3770],
      categories: ['gunung', 'budaya', 'danau'],
      tagline: 'Dua pulau gunung api, dua kesultanan, dan pemandangan uang seribu.',
      summary: 'Ternate dan Tidore adalah pulau kerucut yang dulu menjadi pusat perdagangan cengkih dan diperebutkan Portugis, Spanyol, dan Belanda. Ternate dikelilingi jalan lingkar sekitar 45 km, sehingga Gunung Gamalama, Danau Tolire, benteng tua, dan bekas aliran lava bisa dijelajahi dalam sehari. Tidore hanya sekitar 10 menit naik speedboat, lebih tenang, dengan kedaton kesultanannya sendiri.',
      bestTime: 'September–November',
      bestTimeNote: 'Umumnya lebih kering dan laut tenang. Hujan bisa turun sepanjang tahun, dan Desember–Februari angin utara membuat penyeberangan lebih berombak.',
      days: [3, 4],
      gateway: 'Bandara Sultan Babullah, Ternate (TTE)',
      access: 'Bandara berada di pinggir kota; ke pusat Ternate sekitar 15 menit. Speedboat dari Pelabuhan Bastiong ke Rum di Tidore sekitar 10 menit. Di kedua pulau, sewa mobil atau motor untuk keliling.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1400000 },
      highlights: [
        { title: 'Gunung Gamalama', text: 'Gunung api aktif setinggi sekitar 1.715 meter yang mendominasi Ternate; kebun cengkih tua di lerengnya.' },
        { title: 'Danau Tolire', text: 'Danau kawah hijau di kaki Gamalama dengan dinding curam dan legenda kampung yang tenggelam.' },
        { title: 'Benteng Tolukko dan Kedaton', text: 'Benteng Portugis kecil di atas tebing dan istana Kesultanan Ternate yang kini jadi museum.' },
        { title: 'Panorama Maitara', text: 'Pemandangan Pulau Maitara dengan Tidore di belakangnya, gambar yang dipakai di uang seribu rupiah lama.' }
      ],
      itinerary: [
        'Tiba di Ternate, Kedaton Kesultanan dan Benteng Oranje, sore di tepi laut kota.',
        'Keliling pulau: Benteng Tolukko, Batu Angus, Danau Tolire, dan Pantai Sulamadaha.',
        'Speedboat ke Tidore: Kedaton Kesultanan Tidore, Benteng Tahula, dan pantai sekitarnya.',
        'Panorama Maitara dari Pantai Fitu, lalu pulang.'
      ],
      tips: [
        'Pendakian Gamalama hanya dibuka bila status gunung aman; cek informasi terbaru dan naik bersama pemandu.',
        'Coba gohu ikan, ikan mentah berbumbu jeruk dan kenari khas Maluku Utara.',
        'Jaga kesopanan di kedaton; tanyakan jam buka dan aturan berpakaian sebelum datang.'
      ],
      photo: { path: '3/39/Ternate%2C_Maluku_Islands%2C_Indonesia_2.jpg', w: 2042, by: 'Eustaquio Santimano', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'gunung', palette: ['#9fcbe4', '#e4f0f2', '#fff4dc', '#6f7f6a', '#4a5a46', '#2f3a2c', '#2f9fb6'], sun: [300, 60] }
    },
    {
      id: 'kepulauan-kei',
      name: 'Kepulauan Kei',
      place: 'Maluku Tenggara, Maluku',
      region: 'papua',
      coords: [-5.6540, 132.7340],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pasir putih yang sangat halus dan laguna biru di tenggara Maluku.',
      summary: 'Kepulauan Kei terletak di Laut Banda bagian tenggara, jauh dari jalur wisata utama. Pantai Ngurbloat di Kei Kecil membentang beberapa kilometer dengan pasir putih yang terasa seperti tepung, dan di utara, Pulau Bair menyimpan laguna berair hijau toska di antara tebing karang. Kehidupan desa masih diatur hukum adat Larvul Ngabal.',
      bestTime: 'Oktober–Desember dan Maret–April',
      bestTimeNote: 'Masa peralihan; laut paling tenang. Juni–Agustus angin timur membuat laut berombak tinggi dan banyak perahu tidak berangkat.',
      days: [4, 5],
      gateway: 'Bandara Karel Sadsuitubun, Langgur (LUV)',
      access: 'Terbang lewat Ambon, sekitar 1,5 jam. Dari bandara ke Langgur atau Tual sekitar 20–30 menit. Di Kei Kecil, sewa mobil dengan sopir; ke Pulau Bair dan Ngurtafur dengan perahu sewaan.',
      cost: { hemat: 450000, sedang: 900000, nyaman: 1800000 },
      highlights: [
        { title: 'Pantai Ngurbloat', text: 'Pantai panjang berpasir putih sangat halus dengan air jernih yang landai.' },
        { title: 'Pulau Bair', text: 'Laguna sempit berair tenang di antara tebing karang berhutan, bagus untuk berenang dan snorkeling.' },
        { title: 'Ohoidertawun', text: 'Desa dengan hamparan pasir luas saat surut dan lukisan cadas kuno di tebing di dekatnya.' },
        { title: 'Goa Hawang', text: 'Gua kapur dengan kolam air tawar biru jernih di dalamnya.' }
      ],
      itinerary: [
        'Tiba di Langgur, sore di Pantai Ngurbloat.',
        'Perahu ke Pulau Bair dan gosong pasir Ngurtafur.',
        'Goa Hawang, lalu Ohoidertawun saat air surut dan lukisan cadasnya.',
        'Pantai Ngursarnadan atau menyeberang ke Kei Besar untuk melihat desa dan tebingnya.',
        'Terbang kembali lewat Ambon.'
      ],
      tips: [
        'Jadwal penerbangan ke Langgur terbatas; pesan pesawat lebih dulu, baru penginapan.',
        'Tanyakan jadwal pasang surut ke penginapan; Ohoidertawun dan Ngurtafur bergantung pada air surut.',
        'Bawa uang tunai yang cukup; ATM hanya ada di Langgur dan Tual.'
      ],
      photo: { path: 'd/d4/Clouds_At_Ngurbloat.jpg', w: 4928, by: 'Miranda Rachellina', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#4f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [80, 52] }
    },
    {
      id: 'alor',
      name: 'Alor',
      place: 'Alor, Nusa Tenggara Timur',
      region: 'bali-nusa',
      coords: [-8.2186, 124.5181],
      categories: ['laut', 'budaya'],
      tagline: 'Arus deras dan karang sehat di Selat Pantar, kampung adat di perbukitan.',
      summary: 'Alor adalah gugusan pulau di ujung timur Nusa Tenggara Timur, berhadapan dengan Timor Leste. Arus di Selat Pantar membawa air dingin yang kaya nutrien, sehingga karangnya rapat dan ikannya melimpah. Di darat, Desa Takpala menjaga rumah adat suku Abui, dan moko, nekara perunggu kecil, masih dipakai sebagai mas kawin.',
      bestTime: 'April–November',
      bestTimeNote: 'Musim kemarau dan musim selam utama. Desember–Maret hujan, angin kencang, dan penerbangan lebih sering terganggu.',
      days: [4, 5],
      gateway: 'Bandara Mali, Kalabahi (ARD)',
      access: 'Terbang lewat Kupang, sekitar 1 jam. Dari bandara ke Kalabahi sekitar 20 menit. Feri dari Kupang juga ada, sekitar 15–18 jam. Operator selam biasanya menjemput di bandara.',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2500000 },
      highlights: [
        { title: 'Menyelam di Selat Pantar', text: 'Dinding karang dan arus kuat di titik seperti Kal’s Dream dan The Boardroom, cocok untuk penyelam berpengalaman.' },
        { title: 'Desa Takpala', text: 'Kampung adat Abui di bukit dengan rumah beratap ilalang dan tarian lego-lego.' },
        { title: 'Museum Seribu Moko', text: 'Museum di Kalabahi tentang moko, kain tenun ikat, dan budaya Alor.' },
        { title: 'Pulau Kepa', text: 'Pulau kecil di depan Alor Kecil dengan pantai putih dan snorkeling.' }
      ],
      itinerary: [
        'Tiba di Kalabahi, Museum Seribu Moko, sore di tepi teluk.',
        'Desa Takpala, lalu pantai di sekitar Alor Kecil.',
        'Hari selam atau snorkeling di Selat Pantar.',
        'Hari selam kedua, atau Pulau Kepa dan desa penenun ikat.',
        'Kembali ke Kalabahi dan terbang pulang lewat Kupang.'
      ],
      tips: [
        'Air di Selat Pantar bisa sangat dingin dan arusnya kuat; pakai wetsuit tebal dan selam bersama operator setempat.',
        'Di Takpala, beri sumbangan dan minta izin sebelum memotret; tarian biasanya perlu diatur lebih dulu.',
        'Penerbangan Kupang–Alor kecil dan sedikit; sisakan hari cadangan sebelum penerbangan pulang.'
      ],
      photo: { path: '2/23/Wonderful_Indonesia_-_Alor.jpg', w: 4032, by: 'Sims8899', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#8fd3ea', '#e2f4f6', '#fff6dc', '#3fa58a', '#1f9fb6', '#f28c6a', '#0f7f9a'], sun: [300, 50] }
    },
    {
      id: 'lampung-way-kambas',
      name: 'Lampung & Way Kambas',
      place: 'Lampung',
      region: 'sumatra',
      island: 'sumatra',
      coords: [-5.4292, 105.2610],
      categories: ['satwa', 'pantai', 'laut'],
      tagline: 'Gajah sumatra, snorkeling di Pahawang, dan lumba-lumba di Teluk Kiluan.',
      summary: 'Lampung adalah ujung selatan Sumatera, dekat dari Jakarta lewat udara atau jalan darat dan feri. Taman Nasional Way Kambas melindungi gajah dan badak sumatra, dan pusat latihan gajahnya bisa dikunjungi. Di pesisir, pulau-pulau kecil di Teluk Lampung seperti Pahawang punya karang dangkal, sementara di Teluk Kiluan kawanan lumba-lumba muncul di pagi hari.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau, laut tenang untuk snorkeling dan mencari lumba-lumba. Desember–Februari hujan deras dan ombak tinggi.',
      days: [3, 4],
      gateway: 'Bandara Radin Inten II, Bandar Lampung (TKG)',
      access: 'Dari bandara ke Bandar Lampung sekitar 45 menit. Way Kambas sekitar 2,5–3 jam ke arah timur. Ke Pahawang, sekitar 1 jam ke Dermaga Ketapang lalu perahu 20–30 menit. Teluk Kiluan sekitar 3 jam lewat jalan pesisir. Dari Jakarta juga bisa lewat tol dan feri Merak–Bakauheni.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1400000 },
      highlights: [
        { title: 'Way Kambas', text: 'Pusat Latihan Gajah di taman nasional dataran rendah, tempat melihat gajah sumatra dan pawangnya.' },
        { title: 'Pulau Pahawang', text: 'Snorkeling di karang dangkal Pahawang Kecil dan Pahawang Besar dengan perahu sewaan.' },
        { title: 'Teluk Kiluan', text: 'Perahu jukung keluar teluk saat pagi untuk melihat kawanan lumba-lumba.' },
        { title: 'Bandar Lampung', text: 'Menara Siger, kopi robusta Lampung, dan keripik pisang untuk oleh-oleh.' }
      ],
      itinerary: [
        'Tiba di Bandar Lampung, lanjut ke Way Kambas, menginap di dekat taman nasional.',
        'Pusat Latihan Gajah pagi, lalu kembali ke Bandar Lampung.',
        'Tur perahu ke Pulau Pahawang untuk snorkeling.',
        'Teluk Kiluan: lumba-lumba saat fajar, lalu kembali ke kota dan pulang.'
      ],
      tips: [
        'Untuk Teluk Kiluan, menginap semalam di sana; perahu berangkat sekitar pukul 06.00 dan lumba-lumba tidak muncul setiap hari.',
        'Suaka Rhino Sumatera di Way Kambas tidak terbuka untuk pengunjung umum.',
        'Hindari menunggang gajah; lihat gajah dari jarak aman dan ikuti arahan pawang.'
      ],
      photo: { path: '4/4c/Elephant_bath_time.jpg', w: 2937, by: 'Jinda Zain', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#7fae7a', '#4f8a5a', '#2f6040', '#1fa3be'], sun: [90, 60] }
    },
    {
      id: 'gorontalo',
      name: 'Gorontalo',
      place: 'Gorontalo',
      region: 'sulawesi',
      island: 'sulawesi',
      coords: [0.5435, 123.0568],
      categories: ['laut', 'pantai', 'satwa'],
      tagline: 'Hiu paus dekat pantai, pulau pasir putih, dan benteng di atas danau.',
      summary: 'Gorontalo adalah provinsi kecil di lengan utara Sulawesi, berhadapan dengan Teluk Tomini di selatan dan Laut Sulawesi di utara. Di Desa Botubarani, hiu paus sering datang dekat pantai, cukup dekat untuk dilihat dengan snorkel. Pantai utara punya Pulau Saronde berpasir putih, dan di atas bukit, Benteng Otanaha menghadap Danau Limboto.',
      bestTime: 'Agustus–November',
      bestTimeNote: 'Gorontalo termasuk kering dibanding wilayah Sulawesi lain, dan laut paling tenang di bulan-bulan ini. Kemunculan hiu paus tidak menentu, jadi tanyakan kabar terbaru ke warga.',
      days: [3, 4],
      gateway: 'Bandara Djalaluddin, Gorontalo (GTO)',
      access: 'Dari bandara di Isimu ke kota sekitar 45–60 menit. Botubarani sekitar 20 menit dari kota. Ke Pulau Saronde, sekitar 2–3 jam ke Kwandang lalu perahu 30–45 menit. Sewa mobil dengan sopir paling praktis.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1400000 },
      highlights: [
        { title: 'Hiu paus Botubarani', text: 'Snorkeling atau naik perahu kecil untuk melihat hiu paus yang mendekat ke pantai desa.' },
        { title: 'Pulau Saronde', text: 'Pulau kecil berpasir putih di pantai utara dengan air jernih untuk berenang.' },
        { title: 'Benteng Otanaha', text: 'Benteng batu di puncak bukit dengan pemandangan Danau Limboto dan kota.' },
        { title: 'Taman Laut Olele', text: 'Karang dan spons di perairan Teluk Tomini, untuk snorkeling atau menyelam.' }
      ],
      itinerary: [
        'Tiba, Benteng Otanaha dan Danau Limboto, malam binte biluhuta.',
        'Pagi ke Botubarani melihat hiu paus, siang snorkeling di Olele.',
        'Perjalanan ke Kwandang dan perahu ke Pulau Saronde, menginap atau kembali sore.',
        'Kembali ke kota, belanja kain karawo, lalu pulang.'
      ],
      tips: [
        'Hiu paus paling sering terlihat pagi hari; jangan menyentuh, mengejar, atau memakai lampu kilat.',
        'Kepulauan Togean bisa disambung dengan feri malam dari Gorontalo ke Wakai.',
        'Bawa uang tunai untuk retribusi desa dan sewa perahu di pantai.'
      ],
      photo: { path: 'e/e6/Pantai_Pulau_Saronde.jpg', w: 3264, by: 'Ridwan Djafar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#6cbde0', '#d6eef6', '#fff6dc', '#3f6f63', '#1d4f63', '#0b3350', '#1a8fb5'], sun: [80, 46] }
    },
    {
      id: 'bali-utara',
      name: 'Bali Utara: Lovina & Munduk',
      place: 'Buleleng, Bali',
      region: 'bali-nusa',
      island: 'bali',
      coords: [-8.1610, 115.0270],
      categories: ['pantai', 'danau', 'satwa'],
      tagline: 'Lumba-lumba saat fajar, air terjun berlapis, dan desa sejuk di atas danau kembar.',
      summary: 'Pesisir utara Bali jauh lebih sepi daripada selatan. Lovina, deretan desa pantai berpasir gelap di dekat Singaraja, dikenal dengan jukung yang berangkat sebelum fajar untuk melihat lumba-lumba. Sekitar satu jam ke arah pegunungan, Munduk berdiri di punggung bukit berkebun cengkih dan kopi, di atas Danau Tamblingan dan Buyan, dengan air terjun di lembah-lembah sekitarnya.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau; laut Lovina paling tenang pada pagi hari. Desember–Februari jalur ke air terjun licin dan kabut sering menutup Munduk sejak siang.',
      days: [3, 4],
      gateway: 'Bandara I Gusti Ngurah Rai, Denpasar (DPS)',
      access: 'Dari bandara ke Lovina sekitar 3 jam lewat Bedugul, atau lebih lama lewat pantai barat. Munduk sekitar 2,5 jam dari bandara dan 45–60 menit dari Lovina. Angkutan umum tidak praktis; sewa mobil dengan sopir atau motor.',
      cost: { hemat: 300000, sedang: 700000, nyaman: 1600000 },
      highlights: [
        { title: 'Lumba-lumba Lovina', text: 'Jukung berangkat sekitar pukul 06.00 menuju kawanan lumba-lumba yang biasa muncul di lepas pantai.' },
        { title: 'Air Terjun Sekumpul', text: 'Kumpulan air terjun di lembah hijau dekat Desa Sekumpul, dicapai lewat ratusan anak tangga dan jalan setapak menyeberangi sungai.' },
        { title: 'Danau Tamblingan', text: 'Danau berhutan di bawah Munduk dengan pura tua di tepinya; warga setempat menyewakan perahu lesung untuk menyusurinya.' },
        { title: 'Air terjun Munduk', text: 'Jalan kaki di antara kebun cengkih dan kopi ke Air Terjun Melanting dan Air Terjun Munduk.' }
      ],
      itinerary: [
        'Perjalanan dari bandara lewat Bedugul, singgah di Air Terjun Gitgit, sore di pantai Lovina.',
        'Lumba-lumba saat fajar, siang ke vihara Brahmavihara-Arama dan pemandian air panas Banjar.',
        'Ke Sekumpul pagi hari, lalu pindah ke Munduk dan menikmati senja di atas danau kembar.',
        'Trekking ke air terjun Munduk dan berperahu di Tamblingan, lalu kembali ke selatan.'
      ],
      tips: [
        'Tur lumba-lumba ramai dan perahu sering berebut mendekat; pilih operator yang menjaga jarak dan tidak mengepung kawanan.',
        'Jalur ke dasar Sekumpul curam dan licin; pakai sandal gunung, dan pemandu desa tersedia di loket masuk.',
        'Munduk berada di atas 800 meter dan malamnya dingin; bawa jaket tipis.'
      ],
      photo: { path: '5/51/Dolphins_and_Sunrise_in_Lovina%2C_Indonesia_Bali_-_panoramio.jpg', w: 5184, by: 'Michelle Maria', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      scene: { type: 'laut', palette: ['#c9b4dc', '#ecdff0', '#fff2dc', '#3f7f6a', '#2f6f9a', '#f2a07a', '#1f6fa0'], sun: [80, 40] }
    },
    {
      id: 'flores-bajawa',
      name: 'Bajawa & Riung, Flores',
      place: 'Ngada, Nusa Tenggara Timur',
      region: 'bali-nusa',
      island: 'flores',
      coords: [-8.7860, 120.9760],
      categories: ['budaya', 'pantai', 'gunung'],
      tagline: 'Kampung megalitik di kaki Inerie, sungai air panas, dan pulau-pulau Riung.',
      summary: 'Bajawa adalah kota sejuk di dataran tinggi Flores tengah dan pusat budaya masyarakat Ngada. Di sekitarnya, kampung adat seperti Bena masih menyusun rumah beratap ilalang mengelilingi batu-batu megalitik, dengan kerucut Gunung Inerie menjulang di belakangnya. Sekitar dua jam ke utara, Taman Wisata Alam Laut 17 Pulau Riung menawarkan pulau pasir putih dan karang dangkal.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau; jalan lintas Flores lebih lancar dan laut Riung tenang. Juli–Agustus malam di Bajawa sangat dingin. Desember–Maret jalan rawan longsor.',
      days: [3, 4],
      gateway: 'Bandara Turelelo Soa, Bajawa (BJW) atau H. Hasan Aroeboesman, Ende (ENE)',
      access: 'Penerbangan ke Soa, sekitar 40 menit dari Bajawa, sedikit dan umumnya dari Kupang. Cara yang lebih umum: terbang ke Ende lalu 4–5 jam jalan darat, atau dari Labuan Bajo sekitar 9–10 jam lewat Ruteng. Bena sekitar 45 menit dari Bajawa, Riung 2–3 jam. Sewa mobil dengan sopir atau ojek.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1400000 },
      highlights: [
        { title: 'Kampung Bena', text: 'Rumah adat beratap ilalang berjajar di teras batu, dengan ngadhu dan bhaga, lambang leluhur laki-laki dan perempuan, di tengah kampung.' },
        { title: '17 Pulau Riung', text: 'Tur perahu ke pulau-pulau pasir putih seperti Pulau Rutong, snorkeling di karang dangkal, dan koloni kalong di Pulau Ontoloe.' },
        { title: 'Air panas Soa dan Malanage', text: 'Kolam air panas Mengeruda di Soa, dan sungai Malanage dekat Bena tempat aliran panas dan dingin bertemu.' },
        { title: 'Bukit Wolobobo', text: 'Bukit pandang dekat Bajawa untuk melihat Gunung Inerie dan lautan kabut saat matahari terbit.' }
      ],
      itinerary: [
        'Tiba di Bajawa, sore berkeliling pasar dan kota yang sejuk.',
        'Matahari terbit di Wolobobo, lalu Kampung Bena dan Luba, sore berendam di Malanage.',
        'Ke Riung, tur perahu 17 Pulau dan snorkeling, menginap di Riung.',
        'Kembali lewat Soa dan berendam di Mengeruda, lalu terbang dari Soa atau lanjut ke Ende.'
      ],
      tips: [
        'Di kampung adat, isi buku tamu dan beri kontribusi masuk; minta izin sebelum memotret warga atau masuk ke rumah.',
        'Bajawa berada di ketinggian sekitar 1.100 meter; bawa jaket hangat untuk malam dan pagi hari.',
        'Wae Rebo di Manggarai bisa disinggahi dalam perjalanan darat ke Labuan Bajo; siapkan 2 hari tambahan karena harus mendaki sekitar 3–4 jam dari Denge.'
      ],
      photo: { path: 'f/fd/BTV_-_Panorama_of_Bena_traditional_village%2C_Flores%2C_Indonesia%2C_2019.jpg', w: 4288, by: 'Josep M. Gracia', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'rumah', palette: ['#b9d6df', '#eef2e8', '#fff5dc', '#7c9a6a', '#5a7a4d', '#33452c', '#a7b88c'], sun: [300, 80] }
    },
    {
      id: 'sumbawa',
      name: 'Sumbawa: Pulau Moyo & Lakey',
      place: 'Sumbawa, Nusa Tenggara Barat',
      region: 'bali-nusa',
      island: 'sumbawa',
      coords: [-8.2500, 118.0000],
      categories: ['pantai', 'laut', 'gunung'],
      tagline: 'Air terjun di pulau berhutan, ombak karang, dan kaldera gunung yang meletus pada 1815.',
      summary: 'Sumbawa lebih luas dari gabungan Bali dan Lombok tetapi jauh lebih jarang dikunjungi. Di lepas pantai utaranya, Pulau Moyo berhutan lebat dengan air terjun berundak yang jatuh ke kolam toska. Di timur, Gunung Tambora menyimpan kaldera selebar sekitar 6 kilometer sisa letusan 1815, sementara Pantai Lakey di Hu’u menjadi tujuan peselancar dari banyak negara.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau; ombak Lakey paling konsisten dan jalur Tambora kering. Desember–Maret hujan deras membuat jalan dan pendakian berat.',
      days: [5, 7],
      gateway: 'Bandara Sultan Muhammad Kaharuddin, Sumbawa Besar (SWQ) atau Sultan Muhammad Salahuddin, Bima (BMU)',
      access: 'Penerbangan ke Sumbawa Besar dan Bima umumnya lewat Lombok atau Denpasar. Dari Lombok juga bisa naik feri Kayangan–Poto Tano sekitar 2 jam. Ke Moyo, perahu dari pelabuhan dekat Sumbawa Besar sekitar 1–2 jam. Lakey sekitar 2,5–3 jam dari Bima, sedangkan Sumbawa Besar ke Dompu sekitar 5–6 jam. Sewa mobil dengan sopir untuk lintas pulau.',
      cost: { hemat: 350000, sedang: 800000, nyaman: 2500000 },
      highlights: [
        { title: 'Air Terjun Mata Jitu', text: 'Air terjun berundak di hutan Pulau Moyo yang jatuh ke kolam-kolam toska, enak untuk berenang.' },
        { title: 'Hiu paus Teluk Saleh', text: 'Hiu paus sering berkumpul di sekitar bagan nelayan di Labuhan Jambu dan bisa didekati dengan snorkel.' },
        { title: 'Pantai Lakey', text: 'Teluk di Hu’u dengan beberapa titik ombak di atas karang, ramai peselancar pada musim kemarau.' },
        { title: 'Kaldera Tambora', text: 'Mendaki dari Desa Pancasila, atau naik jip lewat savana Doro Ncanga hingga dekat bibir kaldera.' }
      ],
      itinerary: [
        'Tiba di Sumbawa Besar, Istana Dalam Loka, malam mencicipi sepat ikan.',
        'Perahu ke Pulau Moyo, Air Terjun Mata Jitu dan snorkeling, menginap di Moyo.',
        'Pagi di Moyo, kembali ke daratan dan menyusuri pantai utara ke Labuhan Jambu.',
        'Hiu paus pagi hari, lalu perjalanan ke savana Doro Ncanga di kaki Tambora.',
        'Jip ke jalur atas dan mendaki ke bibir kaldera Tambora, turun sore.',
        'Ke Pantai Lakey, berselancar atau menonton ombak sampai senja.',
        'Ke Bima, mampir ke Museum Asi Mbojo, lalu terbang pulang.'
      ],
      tips: [
        'Jarak antarlokasi jauh dan jalan sepi; isi bensin dan siapkan uang tunai sebelum meninggalkan kota.',
        'Ombak Lakey pecah di atas karang dangkal dan lebih cocok untuk peselancar berpengalaman; pemula sebaiknya ikut pemandu.',
        'Pendakian Tambora lewat jalur Pancasila biasanya 2–3 hari; daftar di pos pendakian dan gunakan pemandu atau porter lokal.'
      ],
      photo: { path: 'b/bb/Sumbawa_Adventour_-_Moyo_Island_Mata_Jitu_Waterfall.jpg', w: 3024, by: 'Egaryan Saadi', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#c9b48a', '#7f8a5a', '#4f5a36', '#1fa3be'], sun: [90, 60] }
    },
    {
      id: 'kerinci',
      name: 'Kerinci',
      place: 'Kerinci, Jambi',
      region: 'sumatra',
      island: 'sumatra',
      coords: [-1.9000, 101.3000],
      categories: ['gunung', 'danau'],
      tagline: 'Gunung api tertinggi di Indonesia, kebun teh tua, dan danau di kaldera berhutan.',
      summary: 'Gunung Kerinci, setinggi 3.805 meter, adalah gunung api tertinggi di Indonesia dan jantung Taman Nasional Kerinci Seblat, rumah harimau Sumatra. Di kakinya terbentang kebun teh Kayu Aro yang dibuka pada masa kolonial. Di sekitar lembah ada Danau Gunung Tujuh di kaldera berhutan dan Danau Kaco yang airnya biru bening.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim yang lebih kering; jalur pendakian tidak terlalu becek dan puncak lebih sering cerah. Oktober–Januari hujan deras dan jalur hutan licin.',
      days: [4, 5],
      gateway: 'Bandara Minangkabau, Padang (PDG)',
      access: 'Dari Padang ke Kersik Tuo, desa di kaki Kerinci, sekitar 6–7 jam lewat Solok dan Muara Labuh dengan travel atau mobil sewa. Bandara Depati Parbo di Sungai Penuh pernah melayani penerbangan perintis dari Jambi; cek apakah rutenya sedang aktif. Di lembah, sewa mobil atau ojek.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Puncak Kerinci', text: 'Pendakian 2–3 hari dari Kersik Tuo melewati hutan lumut hingga puncak berpasir dengan kawah berasap.' },
        { title: 'Kebun teh Kayu Aro', text: 'Hamparan teh di ketinggian sekitar 1.400–1.600 meter dengan latar Kerinci dan pabrik teh dari zaman Belanda.' },
        { title: 'Danau Gunung Tujuh', text: 'Danau kaldera di ketinggian sekitar 1.950 meter, dicapai lewat pendakian hutan sekitar 3 jam dari Pelompek.' },
        { title: 'Danau Kaco', text: 'Danau kecil berair biru bening di tengah hutan dekat Lempur, dicapai dengan berjalan kaki sekitar 3 jam.' }
      ],
      itinerary: [
        'Perjalanan darat dari Padang ke Kersik Tuo, sore di kebun teh Kayu Aro.',
        'Mulai mendaki Kerinci, berkemah di Shelter 2 atau 3.',
        'Puncak saat fajar, lalu turun ke Kersik Tuo.',
        'Pendakian ke Danau Gunung Tujuh, sore ke Air Terjun Telun Berasap.',
        'Ke selatan lewat Sungai Penuh, jalan kaki ke Danau Kaco, lalu bermalam di Sungai Penuh sebelum pulang.'
      ],
      tips: [
        'Daftar di pos Taman Nasional Kerinci Seblat dan gunakan pemandu atau porter; aktivitas gunung dan cuaca bisa membuat jalur puncak ditutup.',
        'Puncak bisa mendekati titik beku dan berangin; bawa jaket tebal, sarung tangan, dan senter kepala.',
        'Teh Kayu Aro dan kopi Kerinci lebih murah di toko dekat pabrik dan di pasar Sungai Penuh.'
      ],
      photo: { path: '5/56/Gunung_Kerinci_dari_kebun_teh_4.jpg', w: 5356, by: 'Muhamad Izzul Fiqih', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gunung', palette: ['#a9cbe0', '#e6f0ee', '#fff4da', '#7f9a6a', '#4f7a4a', '#2f4f30', '#8fbf6a'], sun: [80, 64] }
    },
    {
      id: 'palembang',
      name: 'Palembang',
      place: 'Sumatera Selatan',
      region: 'sumatra',
      island: 'sumatra',
      coords: [-2.9917, 104.7631],
      categories: ['kota', 'budaya'],
      tagline: 'Kota sungai Sriwijaya dengan Jembatan Ampera, pagoda di pulau, dan pempek.',
      summary: 'Palembang adalah salah satu kota tertua di Indonesia, pernah menjadi pusat Kerajaan Sriwijaya dan kemudian Kesultanan Palembang Darussalam. Kehidupannya berpusat di Sungai Musi, yang dibentangi Jembatan Ampera sejak 1965 dan dilayari perahu ketek menuju kampung tepi sungai dan Pulau Kemaro. Pempek, tekwan, dan pindang patin jadi alasan lain untuk datang.',
      bestTime: 'Mei–Agustus',
      bestTimeNote: 'Musim kemarau. Pada tahun-tahun kering, kabut asap dari kebakaran lahan bisa turun sekitar September–Oktober. November–Maret hujan deras. Lomba perahu bidar di Musi biasanya digelar sekitar 17 Agustus.',
      days: [2, 3],
      gateway: 'Bandara Sultan Mahmud Badaruddin II, Palembang (PLM)',
      access: 'LRT Sumatera Selatan menghubungkan bandara dengan pusat kota dekat Jembatan Ampera dalam sekitar 40 menit. Di kota, naik LRT, bus Trans Musi, atau taksi daring. Untuk menyusuri sungai, sewa perahu ketek dari dermaga Benteng Kuto Besak.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Jembatan Ampera dan Benteng Kuto Besak', text: 'Jembatan merah di atas Musi, paling cantik saat lampunya menyala, dilihat dari pelataran benteng keraton abad ke-18.' },
        { title: 'Pulau Kemaro', text: 'Pulau di hilir Musi dengan pagoda sembilan tingkat dan klenteng, terkait legenda Siti Fatimah dan Tan Bun An; paling ramai saat Cap Go Meh.' },
        { title: 'Kampung Al-Munawar dan Kampung Kapitan', text: 'Dua permukiman tua di tepi sungai: kampung keturunan Arab dengan rumah panggung kayu, dan bekas kediaman kapitan Tionghoa.' },
        { title: 'Museum Sultan Mahmud Badaruddin II', text: 'Gedung kolonial di bekas lokasi keraton, dengan koleksi peninggalan Sriwijaya dan kesultanan.' }
      ],
      itinerary: [
        'Masjid Agung dan Museum Sultan Mahmud Badaruddin II, sore di Benteng Kuto Besak sampai lampu Ampera menyala.',
        'Perahu ketek ke Pulau Kemaro, singgah di Kampung Al-Munawar dan Kampung Kapitan, malam pempek di kedai lama.',
        'Bukit Siguntang dan Taman Purbakala Kerajaan Sriwijaya, belanja songket dan kemplang, lalu pulang.'
      ],
      tips: [
        'Sepakati harga sewa ketek per jam atau per tujuan sebelum naik, dan pastikan ada jaket pelampung.',
        'Pesan pempek kapal selam dan lenjer di kedai yang ramai warga; pempek beku berkemas vakum tahan dibawa pulang.',
        'Bila datang September–Oktober, cek kualitas udara; kabut asap bisa mengganggu pandangan dan penerbangan.'
      ],
      photo: { path: '0/0e/Ampera_Bridge_at_Late_Afternoon%2C_Palembang.jpg', w: 1984, by: 'Gunawan Kartapranata', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'kota', palette: ['#f0b98a', '#fbe2c6', '#fff3da', '#c98a6a', '#9a5a46', '#5a3a30', '#8a9aa0'], sun: [290, 70] }
    },
    {
      id: 'singkawang-pontianak',
      name: 'Pontianak & Singkawang',
      place: 'Kalimantan Barat',
      region: 'kalimantan',
      island: 'kalimantan',
      coords: [-0.0263, 109.3425],
      categories: ['kota', 'budaya'],
      tagline: 'Kota di garis khatulistiwa dan kota seribu kelenteng di pesisir barat Kalimantan.',
      summary: 'Pontianak dilintasi garis khatulistiwa dan dibelah Sungai Kapuas, yang bertemu Sungai Landak di dekat Keraton Kadriah. Sekitar 3–4 jam ke utara, Singkawang dikenal dengan masyarakat Tionghoa Hakka yang besar, ratusan kelenteng, dan perayaan Cap Go Meh dengan arak-arakan tatung. Pantai dan pulau kecil di sepanjang pesisir bisa disinggahi di antara keduanya.',
      bestTime: 'Februari–Maret, Juni–Agustus',
      bestTimeNote: 'Cap Go Meh jatuh 15 hari setelah Imlek; Singkawang sangat ramai dan penginapan harus dipesan jauh hari. Juni–Agustus lebih kering, tetapi pada tahun kering kabut asap bisa muncul sekitar Agustus–September. Sekitar 21–23 Maret dan September ada kulminasi matahari di Tugu Khatulistiwa.',
      days: [3, 4],
      gateway: 'Bandara Supadio, Pontianak (PNK)',
      access: 'Bandara sekitar 30–40 menit dari pusat Pontianak. Ke Singkawang sekitar 3–4 jam lewat jalan pesisir dengan travel, bus, atau mobil sewa. Di Pontianak, menyeberang Kapuas dengan perahu tambang, dan gunakan taksi daring atau motor sewaan.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Tugu Khatulistiwa', text: 'Monumen penanda garis lintang nol di Siantan; saat kulminasi pada Maret dan September, benda tegak tidak berbayang di tengah hari.' },
        { title: 'Keraton Kadriah dan Masjid Jami', text: 'Keraton kayu Kesultanan Pontianak dan masjid tertua di kota, di dekat pertemuan Kapuas dan Landak.' },
        { title: 'Cap Go Meh Singkawang', text: 'Arak-arakan tatung, orang yang dipercaya dirasuki roh, di atas tandu berpaku atau bilah tajam di pusat kota.' },
        { title: 'Vihara Tri Dharma Bumi Raya', text: 'Salah satu kelenteng tertua di pusat Singkawang, kota yang dijuluki Kota Seribu Kelenteng.' }
      ],
      itinerary: [
        'Tiba di Pontianak, Tugu Khatulistiwa, sore di tepian Kapuas sampai senja.',
        'Keraton Kadriah dan Masjid Jami dengan perahu tambang, lalu ke Singkawang lewat jalan pesisir.',
        'Vihara Bumi Raya dan kelenteng-kelenteng sekitarnya pagi hari, sore ke Pantai Pasir Panjang.',
        'Sarapan choi pan dan bakmi, lalu kembali ke Pontianak untuk terbang pulang.'
      ],
      tips: [
        'Saat Cap Go Meh, cari tempat menonton sejak pagi; jangan menghalangi jalur tatung dan ikuti arahan panitia.',
        'Cicipi kopi di warung tepi Kapuas, bubur pedas, dan choi pan; jeruk Pontianak dan lidah buaya jadi oleh-oleh khas.',
        'Untuk snorkeling, perahu ke Pulau Lemukutan dan Randayan berangkat dari Teluk Suak di Bengkayang, di selatan Singkawang.'
      ],
      photo: { path: '3/31/Tugu_Khatulistiwa_Pontianak_2024_03.jpg', w: 6000, by: 'Zhilal Darma', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kota', palette: ['#f0c08c', '#fbe6c8', '#fff4dc', '#c96a4a', '#9a4a36', '#5a3026', '#d8a84a'], sun: [80, 90] }
    },
    {
      id: 'banjarmasin-loksado',
      name: 'Banjarmasin & Loksado',
      place: 'Kalimantan Selatan',
      region: 'kalimantan',
      island: 'kalimantan',
      coords: [-3.3194, 114.5908],
      categories: ['budaya', 'kota'],
      tagline: 'Pasar di atas perahu saat subuh dan rakit bambu di sungai Pegunungan Meratus.',
      summary: 'Banjarmasin dijuluki Kota Seribu Sungai, dan kehidupan sungainya paling terasa di Pasar Terapung Lok Baintan, tempat pedagang berjualan dari jukung sejak subuh. Sekitar satu jam ke timur, Martapura dikenal dengan pasar intan dan batu permata. Lebih jauh ke pedalaman, di Pegunungan Meratus, Loksado menawarkan arung sungai dengan rakit bambu dan desa-desa masyarakat Dayak Meratus.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Lebih kering dan jalan ke Loksado lebih mudah. Pada musim hujan Sungai Amandit bisa terlalu deras untuk rakit bambu, dan sebagian Banjarmasin tergenang.',
      days: [3, 4],
      gateway: 'Bandara Syamsudin Noor, Banjarmasin (BDJ)',
      access: 'Bandara berada di Banjarbaru, sekitar 45–60 menit dari Banjarmasin dan sekitar 15 menit dari Martapura. Ke Loksado sekitar 4–5 jam lewat Kandangan dengan mobil sewa atau travel. Ke Lok Baintan, sewa perahu klotok dari dermaga Siring Menara Pandang sekitar pukul 05.00.',
      cost: { hemat: 250000, sedang: 550000, nyaman: 1200000 },
      highlights: [
        { title: 'Pasar Terapung Lok Baintan', text: 'Pedagang bertopi tanggui menjual buah, sayur, dan kue dari jukung di Sungai Martapura, ramai sampai sekitar pukul 08.00.' },
        { title: 'Rakit bambu Loksado', text: 'Rakit bambu panjang yang dikemudikan joki lokal menyusuri Sungai Amandit selama sekitar 2–3 jam.' },
        { title: 'Pasar intan Martapura', text: 'Deretan toko intan, batu permata, dan perhiasan; pendulangan intan tradisional Cempaka di Banjarbaru ada di dekatnya.' },
        { title: 'Masjid Sultan Suriansyah', text: 'Masjid kayu tertua di Kalimantan Selatan, dibangun pada masa raja Banjar pertama yang memeluk Islam.' }
      ],
      itinerary: [
        'Tiba, Masjid Sultan Suriansyah dan Kampung Sasirangan, sore di Siring Menara Pandang.',
        'Klotok ke Lok Baintan saat subuh, siang ke Martapura dan pendulangan Cempaka.',
        'Perjalanan ke Loksado lewat Kandangan, sore rakit bambu di Sungai Amandit.',
        'Pagi jalan kaki ke Air Terjun Haratai, lalu kembali ke bandara.'
      ],
      tips: [
        'Bawa uang kecil untuk membeli kue dan buah di pasar terapung; pedagang akan merapat ke perahu.',
        'Di Loksado, bawa kantong kedap air untuk ponsel; rakit bambu rendah dan sering kecipratan.',
        'Cicipi soto Banjar dan ketupat Kandangan; di Martapura, beli permata mahal hanya di toko yang memberi sertifikat.'
      ],
      photo: { path: '9/9a/Kegiatan_Jual_Beli_di_Pasar_Terapung_Lok_Baintan.jpg', w: 5165, by: 'Marwan Mohamad', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kota', palette: ['#f0b98a', '#fbe2c6', '#fff3da', '#a3907c', '#7a6655', '#4b3c30', '#8a7a5a'], sun: [80, 70] }
    },
    {
      id: 'ciletuh',
      name: 'Ciletuh & Pelabuhan Ratu',
      place: 'Sukabumi, Jawa Barat',
      region: 'jawa',
      island: 'jawa',
      coords: [-7.2400, 106.4500],
      categories: ['pantai', 'gunung'],
      tagline: 'Teluk berbentuk amfiteater, air terjun di tebing, dan batuan tertua di Jawa bagian barat.',
      summary: 'Geopark Ciletuh–Palabuhanratu di pesisir selatan Sukabumi diakui sebagai UNESCO Global Geopark sejak 2018. Perbukitannya membentuk lengkung raksasa seperti amfiteater yang menghadap Teluk Ciletuh, dengan air terjun seperti Cimarinjung dan Awang jatuh dari dindingnya. Di sini juga tersingkap batuan dari zaman Kapur, salah satu yang tertua di Jawa. Kota nelayan Pelabuhan Ratu berjarak sekitar 1,5–2 jam ke timur.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Musim kemarau; jalan berkelok ke Ciletuh lebih aman. Air terjun paling deras di awal kemarau dan mengecil di puncaknya. Hindari libur panjang karena jalan sempit cepat macet.',
      days: [2, 3],
      gateway: 'Bandara Soekarno-Hatta, Jakarta (CGK)',
      access: 'Dari Jakarta ke Pelabuhan Ratu sekitar 4–5 jam lewat Tol Bocimi dan Cibadak, lalu 1,5–2 jam lagi ke Ciletuh lewat jalan pesisir yang berkelok. Bus dari Jakarta dan Bogor melayani Pelabuhan Ratu, tetapi di kawasan geopark kendaraan pribadi atau motor sewaan jauh lebih praktis.',
      cost: { hemat: 250000, sedang: 500000, nyaman: 1100000 },
      highlights: [
        { title: 'Puncak Darma', text: 'Bukit pandang di atas Teluk Ciletuh untuk melihat lengkung amfiteater, sawah, dan garis pantai, terutama saat senja.' },
        { title: 'Curug Cimarinjung dan Curug Awang', text: 'Air terjun di dinding amfiteater; Cimarinjung jatuh dari tebing setinggi puluhan meter, Awang lebar seperti tirai.' },
        { title: 'Pantai Palangpang dan Pulau Kunti', text: 'Pantai nelayan di Teluk Ciletuh, tempat perahu berangkat ke Pulau Kunti dengan singkapan batuan purbanya.' },
        { title: 'Pelabuhan Ratu', text: 'Pantai Karang Hawu dengan karang bolong dan legenda Nyi Roro Kidul, serta pelelangan ikan untuk makan hidangan laut.' }
      ],
      itinerary: [
        'Perjalanan dari Jakarta ke Pelabuhan Ratu, sore di Karang Hawu dan makan ikan di pelelangan.',
        'Ke Ciletuh, Curug Cimarinjung dan Curug Awang, senja di Puncak Darma.',
        'Perahu ke Pulau Kunti dari Palangpang pagi hari, lalu kembali ke Jakarta.'
      ],
      tips: [
        'Pantai selatan Jawa berarus kuat; jangan berenang di luar area yang diizinkan.',
        'Jalan ke Ciletuh menanjak dan berkelok tajam; pastikan rem kendaraan prima dan hindari menyetir malam.',
        'Peselancar berpengalaman bisa mampir ke Cimaja dekat Pelabuhan Ratu, ombak karang yang terkenal di Jawa Barat.'
      ],
      photo: { path: 'c/ca/Waterfall_cileteuh.jpg', w: 3000, by: 'Muhyiddin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'airterjun', palette: ['#a9cfe2', '#eef4ee', '#fff4da', '#8f9c7a', '#6f7f52', '#4a5a36', '#5f8f8a'], sun: [80, 56], kota: false }
    },
    {
      id: 'garut',
      name: 'Garut',
      place: 'Jawa Barat',
      region: 'jawa',
      island: 'jawa',
      coords: [-7.2167, 107.9000],
      categories: ['gunung', 'danau', 'budaya'],
      tagline: 'Kawah yang bisa didaki santai, candi di pulau danau, dan kolam air panas.',
      summary: 'Garut berada di cekungan yang dikelilingi gunung api, dan pada masa kolonial dijuluki Swiss van Java. Kawah Papandayan bisa dicapai dengan berjalan kaki sekitar satu jam, dengan hutan mati dan padang edelweis di atasnya. Di dataran rendahnya, Candi Cangkuang berdiri di pulau kecil di tengah situ, sementara kolam air panas Cipanas dan Darajat jadi tempat berendam setelah mendaki.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim kemarau; jalur Papandayan kering dan kawah lebih sering cerah. Pada musim hujan kabut turun sejak siang. Hindari libur panjang karena jalan dari Bandung macet.',
      days: [2, 3],
      gateway: 'Bandara Kertajati, Majalengka (KJT) atau Soekarno-Hatta, Jakarta (CGK)',
      access: 'Dari Jakarta sekitar 4–5 jam berkendara lewat Tol Cipularang dan Cileunyi, atau bus langsung dari Jakarta. Kereta dari Jakarta juga sudah kembali melayani Stasiun Garut. Dari Kertajati sekitar 2,5–3 jam lewat Tol Cisumdawu. Papandayan sekitar 1 jam dari kota; sewa mobil atau ojek.',
      cost: { hemat: 250000, sedang: 500000, nyaman: 1100000 },
      highlights: [
        { title: 'Kawah Papandayan', text: 'Lapangan kawah berasap dengan endapan belerang kuning, dicapai lewat jalur landai dari Camp David sekitar satu jam.' },
        { title: 'Hutan Mati dan Tegal Alun', text: 'Batang pohon menghitam sisa letusan 2002 dan padang edelweis luas di atasnya.' },
        { title: 'Candi Cangkuang dan Kampung Pulo', text: 'Candi Hindu abad ke-8 di pulau kecil Situ Cangkuang, dicapai dengan rakit bambu, bersebelahan dengan kampung adat berisi enam rumah dan satu musala.' },
        { title: 'Air panas Cipanas dan Darajat', text: 'Kolam-kolam air panas di kaki Gunung Guntur dan di kawasan panas bumi Darajat.' }
      ],
      itinerary: [
        'Tiba, Candi Cangkuang dan Kampung Pulo, sore berendam di Cipanas.',
        'Berangkat pagi ke Papandayan: kawah, Hutan Mati, dan Tegal Alun, turun sore.',
        'Situ Bagendit pagi hari, belanja dodol dan jaket kulit Sukaregang, lalu pulang.'
      ],
      tips: [
        'Papandayan dikelola swasta dengan tiket dan tarif parkir tersendiri; cek tarif terbaru, dan bawa masker untuk bau belerang.',
        'Edelweis di Tegal Alun dilindungi; jangan dipetik atau dibawa pulang.',
        'Dodol dan jaket kulit Sukaregang adalah oleh-oleh khas; bandingkan beberapa toko sebelum membeli jaket.'
      ],
      photo: { path: '1/19/Afternoon_in_papandayan.jpg', w: 5328, by: 'Ghifari Dermatiar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'kawah', palette: ['#9cc4e2', '#e4eff6', '#fff5dc', '#c9b48a', '#8a7a5a', '#4a5a3e', '#3fb0c0'], sun: [80, 56] }
    },
    {
      id: 'pacitan',
      name: 'Pacitan',
      place: 'Jawa Timur',
      region: 'jawa',
      island: 'jawa',
      coords: [-8.2065, 111.0927],
      categories: ['pantai', 'laut'],
      tagline: 'Gua kapur berornamen, pantai karang dengan seruling samudra, dan ombak selancar.',
      summary: 'Pacitan berada di ujung barat daya Jawa Timur, di bentang karst Gunung Sewu yang sama dengan Gunungkidul, dan dijuluki Kota 1001 Gua. Goa Gong menyimpan ruang-ruang besar penuh stalaktit, sementara pantai-pantainya diapit tebing kapur, dari Klayar dengan semburan air di celah karangnya hingga Srau dan Watu Karung yang didatangi peselancar.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau; jalan ke pantai kering dan ombak selancar paling konsisten. Libur Lebaran dan akhir tahun Goa Gong sangat padat.',
      days: [2, 3],
      gateway: 'Bandara Adi Soemarmo, Solo (SOC) atau Yogyakarta International Airport, Yogyakarta (YIA)',
      access: 'Dari Solo sekitar 3 jam lewat Wonogiri; dari Yogyakarta sekitar 3–4 jam lewat Wonosari. Bus dari Solo melayani Pacitan, tetapi gua dan pantai tersebar sehingga perlu sewa mobil atau motor. Goa Gong dan Klayar sekitar 45–60 menit dari kota.',
      cost: { hemat: 200000, sedang: 450000, nyaman: 1000000 },
      highlights: [
        { title: 'Goa Gong', text: 'Gua kapur dengan stalaktit dan stalagmit besar, diterangi lampu warna-warni dan dilengkapi jalur tangga.' },
        { title: 'Pantai Klayar', text: 'Pasir putih di antara tebing, dengan seruling samudra, semburan air dari celah karang saat ombak besar.' },
        { title: 'Pantai Srau', text: 'Beberapa teluk kecil berpasir putih yang dipisah bukit karang, bagus untuk senja.' },
        { title: 'Watu Karung', text: 'Desa nelayan dengan ombak karang yang terkenal di kalangan peselancar dan penginapan sederhana di tepi pantai.' }
      ],
      itinerary: [
        'Tiba, Museum dan Galeri SBY-ANI, sore di Pantai Teleng Ria.',
        'Goa Gong pagi sebelum ramai, Goa Tabuhan, lalu Pantai Klayar sampai senja.',
        'Pantai Srau dan Watu Karung, lalu pulang.'
      ],
      tips: [
        'Ombak dan arus pantai selatan berbahaya; di Klayar jangan mendekati seruling samudra saat ombak besar.',
        'Goa Gong padat pada akhir pekan; datang saat buka pagi, dan siapkan diri untuk udara gua yang panas dan lembap.',
        'Ombak Watu Karung cocok untuk peselancar menengah ke atas; pemula sebaiknya belajar dengan pemandu di ombak yang lebih kecil.'
      ],
      photo: { path: '4/43/Pantai_Klayar_Pacitan.jpg', w: 4928, by: 'Noer Fitria Putra Setyono', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'karst', palette: ['#9fcbe4', '#e4f2f2', '#fff4da', '#6f8f6a', '#4a6a4a', '#2f4a32', '#1fa3be'], sun: [300, 60] }
    },
    {
      id: 'anambas',
      name: 'Kepulauan Anambas',
      place: 'Kepulauan Riau',
      region: 'sumatra',
      coords: [3.2160, 106.2210],
      categories: ['pantai', 'laut'],
      tagline: 'Gugusan pulau terpencil di Laut Natuna dengan pantai pasir putih dan laut jernih.',
      summary: 'Anambas adalah gugusan lebih dari 200 pulau di Laut Natuna, di antara Semenanjung Malaysia dan Kalimantan. Ibu kotanya, Tarempa di Pulau Siantan, adalah kota kecil di tepi teluk yang dikelilingi bukit. Daya tariknya adalah pulau-pulau kecil berpasir putih, karang yang masih sehat, dan suasana sepi karena perjalanan ke sini tidak mudah.',
      bestTime: 'Maret–September',
      bestTimeNote: 'Laut paling tenang. November–Februari angin utara membuat ombak tinggi, kapal sering batal, dan penerbangan kecil terganggu cuaca.',
      days: [5, 6],
      gateway: 'Bandara Raja Haji Fisabilillah, Tanjung Pinang (TNJ)',
      access: 'Dari Tanjung Pinang ada penerbangan kecil ke Bandara Matak (lalu speedboat ke Tarempa) dan ke Letung di Pulau Jemaja, tetapi jadwalnya terbatas dan sering berubah. Alternatif: kapal cepat Tanjung Pinang–Letung–Tarempa sekitar 8–10 jam, tidak setiap hari. Antarpulau, sewa pompong atau speedboat.',
      cost: { hemat: 450000, sedang: 950000, nyaman: 2200000 },
      highlights: [
        { title: 'Pantai Padang Melang', text: 'Pantai pasir putih yang memanjang beberapa kilometer di Pulau Jemaja, tidak jauh dari Letung.' },
        { title: 'Air Terjun Temburun', text: 'Air terjun bertingkat di Pulau Siantan, tidak jauh dari Tarempa, yang airnya mengalir hingga dekat laut.' },
        { title: 'Tur pompong antarpulau', text: 'Perahu kayu ke pulau-pulau kecil di sekitar Siantan dengan pasir putih dan karang dangkal untuk snorkeling.' },
        { title: 'Tarempa', text: 'Kota kecil di tepi teluk dengan rumah panggung di atas air dan kedai kopi tempat warga berkumpul.' }
      ],
      itinerary: [
        'Terbang atau berlayar dari Tanjung Pinang ke Jemaja, sore di Pantai Padang Melang.',
        'Seharian di Jemaja: pantai, berenang, dan kampung nelayan Letung.',
        'Kapal ke Tarempa, sore jalan kaki di tepi teluk.',
        'Air Terjun Temburun pagi hari, siang tur pompong ke pulau-pulau terdekat.',
        'Snorkeling dan berenang di pulau-pulau kecil sekitar Siantan.',
        'Kembali ke Tanjung Pinang lewat Matak atau kapal cepat.'
      ],
      tips: [
        'Jadwal kapal dan pesawat kecil sering berubah; sisakan satu hari cadangan sebelum penerbangan pulang dari Tanjung Pinang atau Batam.',
        'Siapkan uang tunai; ATM hanya ada di kota seperti Tarempa dan Letung, dan sinyal di pulau kecil lemah.',
        'Pulau Bawah adalah resor eksklusif yang dicapai dengan pesawat amfibi dari Batam; di luar itu, penginapan berupa hotel sederhana dan homestay.'
      ],
      photo: { path: 'f/f6/A_view_from_Nyamuk%2C_Siantan_Timur%2C_Riau_Islands_Province%2C_Indonesia.jpg', w: 4000, by: 'a_rabin', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#4f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [80, 52] }
    },
    {
      id: 'morotai',
      name: 'Morotai',
      place: 'Pulau Morotai, Maluku Utara',
      region: 'papua',
      coords: [2.0333, 128.3000],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Bekas pangkalan Sekutu di tepi Pasifik, kini dikenal dengan pulau pasir putih dan bangkai perang di dasar laut.',
      summary: 'Pada September 1944, pasukan Sekutu di bawah Jenderal Douglas MacArthur mendarat di Morotai dan menjadikannya pangkalan udara untuk merebut kembali Filipina. Sisa-sisanya masih ada: landasan Pitu, benda peninggalan di museum, serta bangkai pesawat dan kendaraan di dasar laut yang kini menjadi lokasi selam. Di depan Daruba, Pulau Dodola Besar dan Dodola Kecil tersambung gosong pasir putih saat air surut.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Masa peralihan; laut umumnya tenang untuk menyeberang dan menyelam. Desember–Februari angin utara dari Pasifik membuat laut berombak.',
      days: [3, 4],
      gateway: 'Bandara Leo Wattimena, Morotai (OTI) atau Sultan Babullah, Ternate (TTE)',
      access: 'Penerbangan ke Morotai umumnya lewat Ternate dan jadwalnya terbatas. Alternatif: ke Tobelo di Halmahera Utara, lalu speedboat ke Daruba sekitar 1,5–2 jam. Di Morotai, sewa motor atau mobil; perahu ke Dodola sekitar 30 menit dari Daruba.',
      cost: { hemat: 400000, sedang: 850000, nyaman: 1800000 },
      highlights: [
        { title: 'Pulau Dodola', text: 'Dua pulau berpasir putih yang tersambung gosong pasir saat surut, dengan air dangkal yang jernih.' },
        { title: 'Jejak Perang Dunia II', text: 'Landasan Pitu bekas pangkalan Sekutu, Museum Perang Dunia II di Daruba, dan Pulau Zum Zum yang dikaitkan dengan markas MacArthur.' },
        { title: 'Selam bangkai perang', text: 'Bangkai pesawat, kendaraan amfibi, dan peralatan Sekutu di perairan sekitar Daruba.' },
        { title: 'Pulau Kolorai', text: 'Pulau kecil berpenduduk dengan kampung pesisir dan karang di depan dermaga, mudah digabung dengan Dodola.' }
      ],
      itinerary: [
        'Tiba di Daruba, Museum Perang Dunia II dan landasan Pitu.',
        'Perahu ke Dodola saat surut, singgah di Kolorai dan Zum Zum.',
        'Menyelam di bangkai pesawat dan kendaraan perang, atau snorkeling di karang dekat Daruba.',
        'Pagi santai di pantai, lalu terbang ke Ternate.'
      ],
      tips: [
        'Datang ke Dodola saat surut agar bisa berjalan di gosong pasir di antara kedua pulau; cek jadwal pasang surut.',
        'Selam bangkai di Morotai sebaiknya dengan operator setempat yang paham lokasi dan arus; sebagian bangkai berada di kedalaman lebih dari 30 meter.',
        'Jangan mengambil benda peninggalan perang di darat maupun laut; selain dilindungi, sebagian masih berupa amunisi aktif.'
      ],
      photo: { path: '4/48/A_beach_on_dodola_island.jpg', w: 5184, by: 'M.akbar.raf', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#4f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [300, 52] }
    },
    {
      id: 'likupang',
      name: 'Likupang',
      place: 'Minahasa Utara, Sulawesi Utara',
      region: 'sulawesi',
      island: 'sulawesi',
      coords: [1.6750, 125.0800],
      categories: ['pantai', 'laut', 'satwa'],
      tagline: 'Pantai pasir putih, pulau tak berpenghuni, dan bukit savana di ujung utara Sulawesi.',
      summary: 'Likupang di ujung timur laut Minahasa Utara ditetapkan sebagai salah satu destinasi pariwisata super prioritas. Pantai Paal di Marinsow punya pasir putih dan air dangkal yang tenang, Pulau Lihaga dikelilingi laut toska, dan Bukit Pulisan menawarkan padang rumput dengan pemandangan teluk di bawahnya. Cagar Alam Tangkoko, rumah tarsius dan yaki, sekitar satu jam dari sini.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Laut lebih tenang dan langit lebih cerah untuk menyeberang ke pulau. Desember–Februari hujan dan angin barat bisa membuat perahu batal.',
      days: [2, 3],
      gateway: 'Bandara Sam Ratulangi, Manado (MDC)',
      access: 'Dari bandara ke Likupang sekitar 1–1,5 jam berkendara. Angkutan umum terbatas, jadi sewa mobil dengan sopir. Ke Pulau Lihaga, perahu dari Desa Serei atau Likupang sekitar 30–45 menit; Pantai Paal dan Bukit Pulisan dicapai lewat jalan darat.',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Pantai Paal', text: 'Pasir putih halus dan laut dangkal yang tenang di Desa Marinsow, cocok untuk berenang.' },
        { title: 'Pulau Lihaga', text: 'Pulau tak berpenghuni dengan pasir putih dan air toska, untuk snorkeling dan piknik.' },
        { title: 'Bukit Pulisan', text: 'Padang rumput di atas teluk dengan pemandangan pantai dan tebing, bagus saat matahari terbit dan terbenam.' },
        { title: 'Cagar Alam Tangkoko', text: 'Jalan bersama pemandu untuk melihat kawanan yaki berwajah hitam dan tarsius yang keluar saat senja.' }
      ],
      itinerary: [
        'Tiba di Manado, langsung ke Likupang, sore di Pantai Paal.',
        'Perahu ke Pulau Lihaga untuk snorkeling, senja di Bukit Pulisan.',
        'Pagi di Cagar Alam Tangkoko melihat yaki, lalu kembali ke Manado.'
      ],
      tips: [
        'Bawa bekal dan air minum ke Lihaga; fasilitas di pulau terbatas.',
        'Di Tangkoko, pakai pemandu resmi, jaga jarak dari satwa, dan jangan memakai lampu kilat ke arah tarsius.',
        'Likupang mudah digabung dengan Bunaken atau Selat Lembeh dalam satu perjalanan ke Sulawesi Utara.'
      ],
      photo: { path: 'e/ea/Panorama_Pantai_Paal_Likupang.jpg', w: 4000, by: 'Malesung', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#dcc8a0', '#5f8a4a', '#2f5a2e', '#1fa3be'], sun: [90, 60] }
    },
    {
      id: 'nias',
      name: 'Pulau Nias',
      place: 'Sumatra Utara',
      region: 'sumatra',
      coords: [0.5650, 97.7500],
      categories: ['pantai', 'budaya'],
      tagline: 'Ombak kelas dunia di Sorake dan desa batu tempat tradisi lompat batu masih hidup.',
      summary: 'Nias adalah pulau di Samudra Hindia, sekitar 125 km dari pantai barat Sumatra. Teluk Lagundri dan Pantai Sorake di selatan pulau dikenal peselancar dari berbagai negara sejak 1970-an karena ombaknya yang panjang dan konsisten. Di desa adat seperti Bawömataluo, rumah-rumah tradisional berjajar di atas bukit dan hombo batu, melompati tumpukan batu setinggi sekitar dua meter, masih dipertunjukkan.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim ombak besar untuk berselancar dan cuaca lebih kering. Oktober–Desember lebih sering hujan.',
      days: [4, 5],
      gateway: 'Bandara Binaka, Gunungsitoli (GNS)',
      access: 'Penerbangan ke Gunungsitoli dari Medan (Kualanamu) sekitar 1 jam. Dari Gunungsitoli ke Teluk Dalam dan Sorake sekitar 3 jam dengan mobil sewaan atau travel. Ada juga kapal malam dari Sibolga.',
      cost: { hemat: 350000, sedang: 750000, nyaman: 1800000 },
      highlights: [
        { title: 'Pantai Sorake dan Teluk Lagundri', text: 'Ombak kanan yang panjang untuk peselancar berpengalaman, dan matahari terbenam di tepi teluk.' },
        { title: 'Bawömataluo', text: 'Desa adat di atas bukit dengan rumah raja omo sebua dan halaman batu tempat lompat batu dipertunjukkan.' },
        { title: 'Hilisimaetano', text: 'Desa adat lain di Nias Selatan dengan deretan rumah tradisional yang masih dihuni.' },
        { title: 'Museum Pusaka Nias', text: 'Museum di Gunungsitoli dengan koleksi patung batu, perhiasan, dan rumah adat Nias.' }
      ],
      itinerary: [
        'Tiba di Gunungsitoli, Museum Pusaka Nias, lalu perjalanan ke Sorake.',
        'Bawömataluo dan pertunjukan lompat batu.',
        'Berselancar atau belajar berselancar di Sorake, matahari terbenam di Lagundri.',
        'Hilisimaetano, lalu kembali ke Gunungsitoli.'
      ],
      tips: [
        'Pertunjukan lompat batu biasanya diatur untuk rombongan dengan biaya; tanyakan harganya di desa sebelum menonton.',
        'Ombak Sorake untuk peselancar berpengalaman; pemula sebaiknya belajar bersama pemandu lokal di bagian yang lebih landai.',
        'Bawa uang tunai secukupnya; ATM terbatas di luar Gunungsitoli dan Teluk Dalam.'
      ],
      photo: { path: '3/31/Unnamed_Road%2C_Kabupaten_Nias_Selatan%2C_Sumatra_Utara_22881%2C_Indonesia_-_panoramio_%284%29.jpg', w: 3557, by: 'Snshiny', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#7fae7a', '#4f8a5a', '#2f6040', '#1fa3be'], sun: [300, 56] }
    },
    {
      id: 'rote',
      name: 'Pulau Rote',
      place: 'Nusa Tenggara Timur',
      region: 'bali-nusa',
      coords: [-10.8841, 122.8452],
      categories: ['pantai', 'budaya'],
      tagline: 'Pulau paling selatan Indonesia dengan ombak Nemberala, pantai sepi, dan pohon lontar.',
      summary: 'Rote adalah pulau di ujung selatan Indonesia, di barat daya Timor. Desa Nemberala di pesisir barat menjadi tujuan peselancar karena ombak di depan desanya, sementara pantai-pantai lain sepi dan berpasir putih. Rote juga dikenal sebagai asal sasando, alat musik petik dari daun lontar, dan hamparan pohon lontar yang menjadi sumber gula dan minuman bagi warga.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim kemarau dan musim ombak. Desember–Maret hujan, dan laut di Selat Pukuafu lebih berombak untuk penyeberangan.',
      days: [4, 5],
      gateway: 'Bandara El Tari, Kupang (KOE) atau D.C. Saudale, Rote (RTI)',
      access: 'Kapal cepat dari Pelabuhan Tenau, Kupang, ke Ba\'a sekitar 2 jam, lalu sekitar 1,5 jam dengan mobil ke Nemberala. Ada juga penerbangan kecil Kupang–Rote.',
      cost: { hemat: 350000, sedang: 750000, nyaman: 2000000 },
      highlights: [
        { title: 'Nemberala', text: 'Desa pantai di pesisir barat dengan ombak untuk berselancar dan laut dangkal untuk berenang.' },
        { title: 'Pantai Bo\'a', text: 'Teluk berpasir putih di dekat Nemberala yang sepi dan cocok untuk menikmati matahari terbenam.' },
        { title: 'Batu Termanu', text: 'Dua bukit batu di tepi laut dekat Ba\'a yang menjadi penanda pulau.' },
        { title: 'Sasando dan lontar', text: 'Melihat cara warga menyadap lontar dan mendengar sasando dimainkan di desa.' }
      ],
      itinerary: [
        'Kapal dari Kupang ke Ba\'a, Batu Termanu, lalu ke Nemberala.',
        'Berselancar atau berenang di Nemberala.',
        'Pantai Bo\'a dan desa penyadap lontar.',
        'Kembali ke Ba\'a dan Kupang.'
      ],
      tips: [
        'Jadwal kapal cepat Kupang–Rote bisa batal saat ombak tinggi; sisakan satu hari cadangan sebelum penerbangan pulang.',
        'Sewa motor di Nemberala untuk menjelajah pantai; jalan antardesa sepi, jadi isi bensin penuh sebelum berangkat.',
        'Bawa uang tunai; ATM hanya ada di Ba\'a.'
      ],
      photo: { path: 'e/e6/Boa_Beach%2C_Rote_Ndao_Regency%2C_East_Nusa_Tenggara_-_panoramio.jpg', w: 2048, by: 'Mujiono Leo', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#e9dcb8', '#9a9a5a', '#5f6a3e', '#1f9fc0'], sun: [300, 56] }
    },
    {
      id: 'selayar',
      name: 'Selayar dan Taka Bonerate',
      place: 'Sulawesi Selatan',
      region: 'sulawesi',
      coords: [-6.1182, 120.4581],
      categories: ['laut', 'pantai'],
      tagline: 'Pulau panjang di selatan Sulawesi dan Taka Bonerate, salah satu atol terbesar di dunia.',
      summary: 'Kepulauan Selayar terbentang di selatan jazirah Sulawesi Selatan. Pulau utamanya memiliki pantai pasir putih dan kampung nelayan, dan di sana disimpan gendang perunggu kuno yang disebut-sebut terbesar di Asia Tenggara. Di tenggaranya terdapat Taman Nasional Taka Bonerate, atol yang sering disebut terbesar ketiga di dunia, dengan karang dan pulau-pulau kecil yang jarang dikunjungi.',
      bestTime: 'April–Juni, September–November',
      bestTimeNote: 'Laut paling tenang di masa peralihan musim. Juli–Agustus angin timur kencang, dan Desember–Februari hujan serta ombak tinggi sehingga perahu ke Taka Bonerate sering tidak berangkat.',
      days: [4, 6],
      gateway: 'Bandara H. Aroeppala, Selayar (KSR) atau Sultan Hasanuddin, Makassar (UPG)',
      access: 'Dari Makassar ke Pelabuhan Bira sekitar 5 jam dengan mobil, lalu feri ke Pamatata di Selayar sekitar 2 jam dan lanjut ke Benteng. Ada juga penerbangan kecil Makassar–Selayar. Ke Taka Bonerate perlu menyewa perahu, biasanya diatur lewat pemandu atau penginapan di Benteng.',
      cost: { hemat: 400000, sedang: 900000, nyaman: 2200000 },
      highlights: [
        { title: 'Taman Nasional Taka Bonerate', text: 'Atol dengan puluhan pulau karang, laguna dangkal, dan terumbu untuk snorkeling dan menyelam.' },
        { title: 'Gendang Nekara', text: 'Gendang perunggu dari masa prasejarah yang disimpan di bagian tengah pulau dan dianggap pusaka warga.' },
        { title: 'Benteng', text: 'Kota pelabuhan kecil dengan pasar ikan dan dermaga tempat menikmati matahari terbenam.' },
        { title: 'Pantai dan kampung nelayan', text: 'Pantai pasir putih yang sepi di sepanjang pesisir barat Pulau Selayar.' }
      ],
      itinerary: [
        'Makassar ke Bira, feri ke Selayar, lalu ke Benteng.',
        'Berkeliling pulau: gendang nekara dan pantai di pesisir barat.',
        'Berangkat dengan perahu ke Taka Bonerate.',
        'Snorkeling atau menyelam di atol.',
        'Kembali ke Benteng dan Makassar.'
      ],
      tips: [
        'Taka Bonerate adalah taman nasional; bayar tiket masuk dan gunakan pemandu atau operator setempat.',
        'Bawa perlengkapan snorkeling sendiri dan uang tunai; fasilitas di pulau-pulau atol sangat terbatas.',
        'Cek jadwal feri Bira–Pamatata sehari sebelumnya, terutama di musim angin.'
      ],
      photo: { path: 'd/d3/Keindahan_Taman_Nasional_Takabonerate.jpg', w: 4288, by: 'RaiyaniM', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#8fd3ea', '#e2f4f6', '#fff6dc', '#3fa58a', '#1f9fb6', '#f28c6a', '#0f7f9a'], sun: [80, 50] }
    },
    {
      id: 'seram-ora',
      name: 'Pantai Ora, Seram',
      place: 'Maluku',
      region: 'papua',
      coords: [-2.9573, 129.1156],
      categories: ['laut', 'pantai'],
      tagline: 'Pondok di atas air jernih di kaki tebing Seram, dengan hutan Manusela di belakangnya.',
      summary: 'Pantai Ora di pesisir utara Pulau Seram terletak di Teluk Sawai, diapit tebing kapur dan hutan lebat. Air di depannya sangat jernih sehingga karang terlihat dari pondok-pondok penginapan yang berdiri di atas air. Di sekitarnya ada Desa Sawai dengan rumah panggung di atas laut, mata air berair biru, dan Taman Nasional Manusela yang meliputi pegunungan tengah Seram.',
      bestTime: 'Oktober–April',
      bestTimeNote: 'Musim yang lebih kering di Maluku Tengah. Mei–Agustus musim hujan dan laut di selatan Seram berombak, sehingga penyeberangan dari Ambon lebih sering terganggu.',
      days: [3, 4],
      gateway: 'Bandara Pattimura, Ambon (AMQ)',
      access: 'Dari Pelabuhan Tulehu di Ambon, kapal cepat ke Amahai di Seram sekitar 2 jam. Lanjut sekitar 2–3 jam dengan mobil ke Saleman atau Sawai, lalu perahu singkat ke Pantai Ora.',
      cost: { hemat: 500000, sedang: 1100000, nyaman: 2500000 },
      highlights: [
        { title: 'Pantai Ora', text: 'Snorkeling langsung dari depan pondok, di atas karang dan ikan yang terlihat jelas dari permukaan.' },
        { title: 'Mata Air Belanda', text: 'Kolam mata air berwarna biru jernih di tepi laut yang dicapai dengan perahu.' },
        { title: 'Desa Sawai', text: 'Kampung nelayan dengan rumah panggung di atas laut dan tebing kapur di belakangnya.' },
        { title: 'Taman Nasional Manusela', text: 'Hutan hujan dan pegunungan tengah Seram, termasuk Gunung Binaiya, puncak tertinggi di Maluku.' }
      ],
      itinerary: [
        'Ambon ke Tulehu, kapal ke Seram, lalu ke Pantai Ora.',
        'Snorkeling di depan pondok dan perahu ke Mata Air Belanda.',
        'Desa Sawai dan tebing di sekitar teluk.',
        'Kembali ke Ambon.'
      ],
      tips: [
        'Penginapan di Ora sedikit dan sering penuh; pesan jauh hari dan tanyakan apakah penjemputan dari pelabuhan termasuk.',
        'Listrik dan sinyal terbatas; bawa power bank dan senter.',
        'Bawa uang tunai dari Ambon atau Masohi.'
      ],
      photo: { path: 'b/b9/Manusela_National_park.jpg', w: 4000, by: 'Chikicaca', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'karst', palette: ['#7cc6e4', '#d9f1f4', '#fff6d6', '#2f8f7f', '#1f6f60', '#164f45', '#1595a8'], sun: [80, 60] }
    },
    {
      id: 'teluk-cenderawasih',
      name: 'Teluk Cenderawasih',
      place: 'Papua Tengah',
      region: 'papua',
      coords: [-3.2500, 134.9500],
      categories: ['laut', 'satwa'],
      tagline: 'Berenang bersama hiu paus yang datang ke bagan nelayan di Kwatisore.',
      summary: 'Taman Nasional Teluk Cenderawasih adalah taman laut terluas di Indonesia, membentang di teluk besar di utara Papua. Di Kwatisore, dekat Nabire, hiu paus datang hampir sepanjang tahun ke bagan, anjungan penangkap ikan milik nelayan, untuk memakan ikan-ikan kecil. Pengunjung bisa snorkeling di dekat mereka di air yang tenang, lalu menjelajahi karang dan pulau di sekitarnya.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Hiu paus terlihat hampir sepanjang tahun, tetapi laut biasanya lebih tenang di bulan-bulan ini. Kemunculan mereka tidak dijamin karena bergantung pada bagan dan ikan.',
      days: [3, 4],
      gateway: 'Bandara Douw Aturure, Nabire (NBX)',
      access: 'Penerbangan ke Nabire biasanya lewat Jayapura, Timika, atau Makassar. Dari Nabire ke Kwatisore sekitar 2–3 jam dengan mobil dan perahu, biasanya diatur oleh operator atau penginapan.',
      cost: { hemat: 900000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Hiu paus di bagan', text: 'Snorkeling di samping hiu paus yang bisa sepanjang lebih dari lima meter, biasanya di pagi hari.' },
        { title: 'Karang Teluk Cenderawasih', text: 'Terumbu dan pulau kecil di taman laut terluas di Indonesia, dengan sedikit penyelam lain.' },
        { title: 'Kampung pesisir Kwatisore', text: 'Kampung nelayan di tepi teluk yang menjadi titik berangkat ke bagan.' }
      ],
      itinerary: [
        'Tiba di Nabire, lalu perjalanan ke Kwatisore.',
        'Pagi ke bagan untuk snorkeling bersama hiu paus, siang di karang sekitar.',
        'Kesempatan kedua ke bagan, lalu kembali ke Nabire.'
      ],
      tips: [
        'Ikuti aturan taman nasional: jangan menyentuh hiu paus, jaga jarak, dan jangan memakai lampu kilat.',
        'Hiu paus paling sering muncul pagi hari saat nelayan menarik jaring; berangkat sedini mungkin.',
        'Pilih operator yang membayar retribusi taman nasional dan bekerja sama dengan nelayan setempat.'
      ],
      photo: { path: '1/12/Aku_dan_Alamku.jpg', w: 19200, by: 'Rogistira', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'laut', palette: ['#8fd0e6', '#e2f4f4', '#fff6da', '#5f6a5c', '#3d5a6a', '#123c52', '#1f8fb0'], sun: [80, 46] }
    },
    {
      id: 'asmat',
      name: 'Agats dan Asmat',
      place: 'Papua Selatan',
      region: 'papua',
      coords: [-5.5408, 138.1363],
      categories: ['budaya'],
      tagline: 'Kota di atas papan kayu di tengah rawa, kampung para pemahat kayu Asmat.',
      summary: 'Agats, ibu kota Kabupaten Asmat, dibangun di atas rawa di pesisir selatan Papua. Jalan-jalannya berupa papan kayu dan beton di atas tiang, dan warga bepergian dengan perahu menyusuri sungai. Suku Asmat terkenal di dunia karena ukiran kayunya, seperti tiang bis dan perisai, yang bisa dilihat di Museum Kebudayaan dan Kemajuan Asmat dan di kampung-kampung sekitar.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Musim yang lebih kering. Festival Budaya Asmat dengan pameran ukiran dan lomba perahu biasanya diadakan di Agats sekitar Oktober; cek tanggalnya sebelum berangkat.',
      days: [4, 5],
      gateway: 'Bandara Ewer, Asmat (EWE) atau Mozes Kilangin, Timika (TIM)',
      access: 'Penerbangan kecil dari Timika ke Ewer, lalu perahu singkat ke Agats. Ada juga kapal dari Timika. Ke kampung-kampung di sepanjang sungai memakai perahu sewaan.',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3500000 },
      highlights: [
        { title: 'Museum Kebudayaan dan Kemajuan Asmat', text: 'Koleksi tiang bis, perisai, dayung, dan topeng di Agats.' },
        { title: 'Agats', text: 'Kota tanpa jalan tanah, dengan jembatan papan yang menghubungkan rumah, pasar, dan dermaga.' },
        { title: 'Kampung pemahat', text: 'Perahu menyusuri sungai ke kampung tempat ukiran kayu dibuat dan dijual langsung oleh pemahatnya.' },
        { title: 'Festival Budaya Asmat', text: 'Pameran dan lelang ukiran, tarian, dan lomba perahu yang mempertemukan kampung-kampung Asmat.' }
      ],
      itinerary: [
        'Timika ke Ewer, perahu ke Agats, berjalan di kota papan.',
        'Museum Kebudayaan dan Kemajuan Asmat dan pasar.',
        'Perahu ke kampung pemahat di sepanjang sungai.',
        'Kembali ke Ewer dan Timika.'
      ],
      tips: [
        'Mintalah izin sebelum memotret warga, dan beli ukiran langsung dari pemahat atau koperasi setempat.',
        'Sewa perahu mahal karena bahan bakar mahal; bergabung dengan wisatawan lain atau sepakati harga di awal.',
        'Konsultasikan obat antimalaria dengan dokter sebelum berangkat, dan bawa losion antinyamuk.'
      ],
      photo: { path: 'c/cc/Canoe_Warriers_in_West_Papua.jpg', w: 6428, by: 'photobom', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'hutan', palette: ['#b4ccd8', '#e8eef0', '#fff4dc', '#5f7f5a', '#3f5f3e', '#243c26', '#6f8a8a'], sun: [300, 60] }
    },
    {
      id: 'biak',
      name: 'Biak dan Kepulauan Padaido',
      place: 'Papua',
      region: 'papua',
      coords: [-1.1836, 136.0816],
      categories: ['pantai', 'laut', 'budaya'],
      tagline: 'Pulau karang di mulut Teluk Cenderawasih dengan gua Perang Dunia II dan pulau-pulau Padaido.',
      summary: 'Biak adalah pulau di mulut Teluk Cenderawasih, di utara Papua. Selama Perang Dunia II pulau ini menjadi medan pertempuran sengit antara Jepang dan Sekutu, dan jejaknya masih terlihat di Gua Jepang serta bangkai pesawat dan kapal di perairan sekitarnya. Di tenggaranya terdapat Kepulauan Padaido dengan pantai pasir putih dan karang untuk snorkeling dan menyelam.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Laut lebih tenang untuk menyeberang ke Kepulauan Padaido. Biak cukup basah sepanjang tahun, jadi hujan singkat bisa turun kapan saja.',
      days: [3, 4],
      gateway: 'Bandara Frans Kaisiepo, Biak (BIK)',
      access: 'Penerbangan ke Biak dari Jakarta atau Makassar biasanya transit, dan dari Jayapura sekitar 1 jam. Sewa mobil atau motor untuk berkeliling pulau; ke Padaido dengan perahu sewaan.',
      cost: { hemat: 450000, sedang: 1000000, nyaman: 2400000 },
      highlights: [
        { title: 'Gua Jepang', text: 'Gua alam yang dipakai tentara Jepang sebagai markas, dengan peninggalan perang di sekitarnya.' },
        { title: 'Kepulauan Padaido', text: 'Gugusan pulau kecil berpasir putih dengan karang dan desa nelayan.' },
        { title: 'Pantai Bosnik', text: 'Pantai di timur kota Biak yang menjadi tempat berangkat perahu ke Padaido.' },
        { title: 'Monumen Perang Dunia II Parai', text: 'Monumen peringatan korban perang di tepi laut di barat kota Biak.' }
      ],
      itinerary: [
        'Tiba di Biak, Gua Jepang dan Monumen Parai.',
        'Perahu dari Bosnik ke Kepulauan Padaido, snorkeling dan pantai.',
        'Pantai sekitar kota, lalu kembali.'
      ],
      tips: [
        'Untuk menyelam di bangkai pesawat dan kapal, gunakan operator selam setempat yang tahu arusnya.',
        'Bawa uang tunai untuk perahu ke Padaido; sewa perahu bisa ditawar dan dibagi beramai-ramai.',
        'Hormati tempat bersejarah dan peringatan perang; jangan mengambil benda apa pun dari gua atau bangkai.'
      ],
      photo: { path: '5/58/Raiyani_Muharramah_Snap_mor-2290.jpg', w: 6016, by: 'RaiyaniM', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#4f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [80, 52] }
    },
    {
      id: 'lembata',
      name: 'Lembata dan Lamalera',
      place: 'Nusa Tenggara Timur',
      region: 'bali-nusa',
      coords: [-8.5759, 123.4170],
      categories: ['budaya', 'pantai'],
      tagline: 'Desa Lamalera, tempat warga masih berburu paus dengan perahu kayu dan tombak tangan.',
      summary: 'Lembata adalah pulau di timur Flores, dengan gunung api Ile Lewotolok di semenanjung Ile Ape di utaranya. Di pesisir selatan, warga Desa Lamalera masih menjalankan perburuan paus tradisional dengan perahu kayu dan tombak tangan, sebagai sumber pangan yang dibagi ke seluruh desa dan ditukar di pasar barter. Tradisi ini diakui sebagai perburuan subsisten, bukan untuk dijual, dan dilakukan terutama di musim melaut Mei–September.',
      bestTime: 'Mei–September',
      bestTimeNote: 'Musim melaut (lefa) di Lamalera dan musim kemarau. Perburuan tidak bisa dijadwalkan dan tidak dilakukan untuk wisatawan; banyak hari perahu kembali tanpa hasil.',
      days: [3, 4],
      gateway: 'Bandara Wunopito, Lewoleba (LWE)',
      access: 'Penerbangan kecil ke Lewoleba dari Kupang. Bisa juga kapal dari Larantuka di Flores sekitar 4 jam. Dari Lewoleba ke Lamalera sekitar 3 jam dengan truk atau mobil sewaan melewati jalan pegunungan.',
      cost: { hemat: 300000, sedang: 650000, nyaman: 1500000 },
      highlights: [
        { title: 'Lamalera', text: 'Desa di tebing pantai dengan rumah perahu tempat perahu kayu peledang disimpan.' },
        { title: 'Pasar barter Wulandoni', text: 'Pasar tempat warga pesisir menukar ikan dan daging paus dengan hasil kebun warga gunung.' },
        { title: 'Semenanjung Ile Ape', text: 'Desa-desa tenun di kaki gunung api Ile Lewotolok, di utara Lewoleba.' },
        { title: 'Tenun ikat Lembata', text: 'Kain tenun dengan motif yang berbeda di tiap desa, dibuat dengan pewarna alami.' }
      ],
      itinerary: [
        'Tiba di Lewoleba, lalu perjalanan ke Lamalera.',
        'Pagi melihat perahu berangkat, siang ke pasar barter Wulandoni.',
        'Kembali ke Lewoleba lewat desa-desa tenun Ile Ape.'
      ],
      tips: [
        'Hormati perburuan sebagai tradisi pangan: tanyakan dulu sebelum ikut melaut atau memotret, dan jangan memperlakukannya sebagai tontonan.',
        'Penginapan di Lamalera berupa homestay sederhana; bawa uang tunai, senter, dan obat-obatan pribadi.',
        'Kendaraan ke Lamalera terbatas; atur kendaraan pulang sejak awal.'
      ],
      photo: { path: '3/34/Keagungan_Ile_Ape.jpg', w: 3264, by: 'Yohanes Ama Kayowuan', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'pantai', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#d8c7a0', '#7f8a5a', '#4f5a3a', '#1f8fb8'], sun: [80, 56] }
    },
    {
      id: 'natuna',
      name: 'Kepulauan Natuna',
      place: 'Kepulauan Riau',
      region: 'sumatra',
      coords: [3.9383, 108.3801],
      categories: ['pantai'],
      tagline: 'Batu granit raksasa di tepi laut biru, di ujung utara Indonesia.',
      summary: 'Natuna adalah gugusan pulau di Laut Natuna Utara, wilayah paling utara Indonesia di antara Semenanjung Malaysia dan Kalimantan. Pesisir Pulau Bunguran Besar dihiasi bongkahan granit besar seperti di Belitung, dan bersama pulau-pulau sekitarnya ditetapkan sebagai Geopark Natuna. Ibu kotanya, Ranai, berada di kaki Gunung Ranai.',
      bestTime: 'Maret–September',
      bestTimeNote: 'Laut paling tenang. November–Februari angin utara membuat ombak tinggi, kapal sering batal, dan penerbangan kecil terganggu cuaca.',
      days: [3, 4],
      gateway: 'Bandara Raden Sadjad, Ranai (NTX)',
      access: 'Penerbangan ke Ranai biasanya lewat Batam atau Tanjung Pinang. Ada juga kapal Pelni dari Tanjung Pinang yang memakan waktu lebih dari sehari. Di Natuna, sewa mobil atau motor untuk berkeliling.',
      cost: { hemat: 400000, sedang: 850000, nyaman: 1800000 },
      highlights: [
        { title: 'Batu Alif', text: 'Kawasan batu granit raksasa di tepi laut yang menjadi ikon Natuna.' },
        { title: 'Pantai Senubing', text: 'Pantai dengan bongkahan granit dan air jernih tidak jauh dari Ranai.' },
        { title: 'Masjid Agung Natuna', text: 'Masjid besar berkubah di Ranai dengan latar Gunung Ranai.' },
        { title: 'Gunung Ranai', text: 'Gunung granit di tengah pulau dengan jalur pendakian dan pemandangan ke laut.' }
      ],
      itinerary: [
        'Tiba di Ranai, Masjid Agung Natuna dan pantai sekitar kota.',
        'Batu Alif dan Pantai Senubing.',
        'Pendakian pagi di Gunung Ranai atau pantai di pesisir timur, lalu kembali.'
      ],
      tips: [
        'Penerbangan ke Natuna sedikit dan sering penuh; pesan jauh hari dan siapkan rencana cadangan saat cuaca buruk.',
        'Kegiatan di laut bisa terbatas di musim angin utara; cek cuaca sebelum menyewa perahu.',
        'Bawa uang tunai; pembayaran nontunai belum umum di luar Ranai.'
      ],
      photo: { path: '4/48/Mount_Ranai_in_Natuna.jpg', w: 4000, by: 'a_rabin', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'granit', palette: ['#8fd0ea', '#e2f4f6', '#fff6da', '#c9c1b4', '#9b9286', '#6f675d', '#2fb0c4'], sun: [80, 60] }
    },
    {
      id: 'tanimbar',
      name: 'Kepulauan Tanimbar',
      place: 'Maluku',
      region: 'papua',
      coords: [-7.9742, 131.3049],
      categories: ['pantai', 'budaya'],
      tagline: 'Pantai sepi di tepi Laut Arafura, tenun ikat, dan perahu batu di desa adat.',
      summary: 'Kepulauan Tanimbar berada di tenggara Maluku, di antara Laut Banda dan Laut Arafura, tidak jauh dari Australia utara. Saumlaki di Pulau Yamdena adalah pintu masuknya, kota kecil di tepi teluk dengan pantai pasir putih di sekitarnya. Tanimbar dikenal dengan kain tenun ikatnya dan perahu batu di Desa Sangliat Dol, monumen adat berbentuk perahu di atas bukit yang dicapai lewat tangga batu panjang.',
      bestTime: 'September–November',
      bestTimeNote: 'Masa peralihan dengan laut paling tenang. Juni–Agustus angin timur kencang dan Desember–Maret musim hujan, sehingga kapal antarpulau lebih sering terganggu.',
      days: [3, 4],
      gateway: 'Bandara Mathilda Batlayeri, Saumlaki (SXK)',
      access: 'Penerbangan ke Saumlaki dari Ambon sekitar 1,5 jam. Di Yamdena, sewa mobil atau motor untuk ke desa-desa; pulau lain seperti Larat dicapai dengan kapal atau penerbangan kecil.',
      cost: { hemat: 400000, sedang: 850000, nyaman: 1800000 },
      highlights: [
        { title: 'Perahu batu Sangliat Dol', text: 'Monumen batu berbentuk perahu di puncak bukit desa adat, tempat upacara dan pertemuan warga.' },
        { title: 'Tenun ikat Tanimbar', text: 'Kain tenun dengan motif khas tiap desa, dibuat dan dijual langsung oleh penenun di Saumlaki dan desa sekitarnya.' },
        { title: 'Pantai sekitar Saumlaki', text: 'Pantai pasir putih yang sepi dan laut jernih di pesisir selatan Yamdena.' },
        { title: 'Pantai Amalmoli, Larat', text: 'Pantai berpasir putih di Pulau Larat di utara Tanimbar.' }
      ],
      itinerary: [
        'Tiba di Saumlaki, pasar dan penenun di kota.',
        'Perahu batu Sangliat Dol dan desa-desa di pesisir timur Yamdena.',
        'Pantai di sekitar Saumlaki, lalu terbang kembali.'
      ],
      tips: [
        'Penerbangan ke Saumlaki sedikit; pesan jauh hari dan sisakan waktu cadangan saat cuaca buruk.',
        'Mintalah izin sebelum memasuki situs adat seperti perahu batu, dan ikuti arahan warga atau tetua desa.',
        'Bawa uang tunai; ATM hanya ada di Saumlaki.'
      ],
      photo: { path: '4/40/Pantai-Amalmoli.jpg', w: 4000, by: 'Dustin Ivander', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'lagun', palette: ['#8fd3ea', '#e4f5f6', '#fff6dc', '#4f8a5a', '#3fb7c4', '#f4ead2', '#1aa3c4'], sun: [300, 52] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
