/* Destinasi di Korea Selatan. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var KOREA = 'Perlu visa turis yang diajukan sebelum berangkat. Cek aturan terbaru di Kedutaan Korea.';

  TRAVEL.add([
    {
      id: 'seoul',
      name: 'Seoul',
      place: 'Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.5796, 126.9770],
      categories: ['kota', 'budaya'],
      tagline: 'Istana Joseon, pasar malam, dan budaya pop yang mendunia.',
      summary: 'Seoul memadukan istana dan desa hanok berusia ratusan tahun dengan distrik mode, kafe, dan K-pop. Gunung-gunung yang mengelilingi kota membuat pendakian ringan bisa dilakukan tanpa keluar dari jalur kereta bawah tanah.',
      bestTime: 'April–Juni, September–November',
      bestTimeNote: 'Musim semi dan gugur sejuk. Musim dingin bisa di bawah nol derajat.',
      days: [4, 5],
      gateway: 'Bandara Incheon (ICN)',
      access: 'AREX dari Incheon ke Stasiun Seoul sekitar 45–60 menit. Kartu T-money untuk kereta bawah tanah dan bus.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung',
      cost: { hemat: 900000, sedang: 1800000, nyaman: 4000000 },
      highlights: [
        { title: 'Gyeongbokgung', text: 'Istana utama Dinasti Joseon; masuk gratis jika memakai hanbok.' },
        { title: 'Bukchon Hanok Village', text: 'Permukiman rumah tradisional di lereng antara dua istana.' },
        { title: 'Myeongdong dan Gwangjang', text: 'Belanja kosmetik dan jajanan, lalu makan di pasar tradisional.' },
        { title: 'N Seoul Tower', text: 'Menara di Gunung Namsan dengan pemandangan kota di malam hari.' }
      ],
      itinerary: [
        'Tiba, malam di Myeongdong.',
        'Gyeongbokgung, Bukchon, Insadong.',
        'Pasar Gwangjang, Dongdaemun, malam di N Seoul Tower.',
        'Hongdae dan Sungai Han, atau perjalanan sehari ke Nami atau DMZ.',
        'Pulang.'
      ],
      tips: [
        'Aplikasi peta lokal (Naver Map atau KakaoMap) lebih akurat dibanding Google Maps.',
        'Tur DMZ harus lewat operator resmi dan membawa paspor.',
        'Banyak restoran menyajikan minimal dua porsi untuk menu barbeku.'
      ],
      photo: { path: 'f/fb/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%2C_Seoul%2C_South_Korea_%28Unsplash%29.jpg', w: 3264, by: 'Jenny Kim', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc3e6', '#e3eef6', '#fff3dc', '#8fa59a', '#52627a', '#323e54', '#6d8aa6'], sun: [80, 60], landmark: 'namsan' }
    },
    {
      id: 'jeju',
      name: 'Pulau Jeju',
      place: 'Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [33.4996, 126.5312],
      categories: ['pantai', 'gunung'],
      tagline: 'Pulau vulkanik dengan kawah matahari terbit dan penyelam haenyeo.',
      summary: 'Jeju adalah pulau vulkanik di selatan Semenanjung Korea. Gunung Hallasan berdiri di tengahnya, kawah Seongsan Ilchulbong menjulang dari laut di timur, dan pesisirnya penuh tebing basal, pantai, dan desa penyelam perempuan haenyeo. Pulau ini punya aturan masuk sendiri yang lebih longgar daripada daratan Korea.',
      bestTime: 'April–Mei, September–November',
      bestTimeNote: 'Sejuk dan cerah; April ladang canola menguning. Juli–Agustus panas dan musim topan.',
      days: [3, 4],
      gateway: 'Bandara Internasional Jeju (CJU)',
      access: 'Belum ada penerbangan langsung dari Jakarta; terbang ke Jeju lewat Singapura, Kuala Lumpur, atau Bangkok. Di pulau, sewa mobil (perlu SIM internasional) atau ikut tur harian.',
      visa: 'Bebas visa hingga 30 hari bila terbang langsung ke Jeju dari luar negeri tanpa singgah di bandara lain di Korea. Untuk ke daratan Korea tetap perlu visa Korea. Cek aturan terbaru sebelum berangkat.',
      currency: 'Won Korea (KRW)',
      flight: 'Transit via Singapura atau Kuala Lumpur, total sekitar 9–11 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Seongsan Ilchulbong', text: 'Kawah tuff di tepi laut; mendaki saat fajar untuk matahari terbit.' },
        { title: 'Gunung Hallasan', text: 'Gunung tertinggi Korea Selatan, dengan jalur pendakian sehari.' },
        { title: 'Manjanggul', text: 'Gua lava panjang yang terbentuk dari aliran lava purba.' },
        { title: 'Pulau Udo', text: 'Pulau kecil dengan pantai pasir karang dan es krim kacang lokal.' }
      ],
      itinerary: [
        'Tiba, sore ke pesisir Aewol dan kafe tepi laut.',
        'Timur: Seongsan saat fajar, Pulau Udo, Manjanggul.',
        'Selatan: Air Terjun Cheonjiyeon, tebing Jusangjeolli, Seogwipo.',
        'Hallasan (pendakian sehari) atau santai, lalu pulang.'
      ],
      tips: [
        'Untuk pendakian puncak Hallasan, reservasi daring diperlukan; cek kuota sebelum berangkat.',
        'Transportasi umum ada tetapi jarang; sewa mobil jauh lebih praktis.',
        'Pastikan rute penerbanganmu tidak transit di bandara Korea lain bila memakai bebas visa Jeju.'
      ],
      photo: { path: 'f/fc/Seongsan_Ilchulbong_01.jpg', w: 5084, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'gunung', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#7f9a84', '#55745c', '#34503c', '#3f9fb6'], sun: [80, 60], calm: true }
    },
    {
      id: 'busan',
      name: 'Busan',
      place: 'Gyeongsang Selatan, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [35.1796, 129.0756],
      categories: ['kota', 'pantai'],
      tagline: 'Kota pelabuhan dengan pantai, pasar ikan, dan kampung warna-warni di lereng bukit.',
      summary: 'Busan adalah kota terbesar kedua di Korea, terbentang di antara gunung dan laut. Pantai Haeundae dan Gwangalli ramai di musim panas, Pasar Ikan Jagalchi menyajikan seafood segar, dan Desa Budaya Gamcheon menuruni bukit dengan rumah-rumah berwarna pastel. Kuil Haedong Yonggungsa berdiri tepat di atas batu karang di tepi laut.',
      bestTime: 'April–Juni, September–November',
      bestTimeNote: 'Sejuk dan cerah. Juli–Agustus musim pantai yang panas dan lembap; awal Oktober ada Festival Film Internasional Busan.',
      days: [3, 4],
      gateway: 'Bandara Gimhae, Busan (PUS)',
      access: 'Kereta cepat KTX dari Seoul ke Busan sekitar 2,5 jam. Dari Bandara Gimhae ke pusat kota sekitar 40 menit dengan kereta ringan dan subway. Kartu T-money berlaku untuk subway dan bus.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Transit lewat Seoul atau kota Asia lain, total sekitar 9–12 jam; atau langsung ke Seoul lalu KTX',
      cost: { hemat: 850000, sedang: 1700000, nyaman: 3800000 },
      highlights: [
        { title: 'Haeundae dan Gwangalli', text: 'Pantai kota dengan jembatan Gwangan yang berlampu di malam hari.' },
        { title: 'Desa Budaya Gamcheon', text: 'Gang-gang menanjak dengan rumah pastel, mural, dan kafe.' },
        { title: 'Haedong Yonggungsa', text: 'Kuil Buddha di atas batu karang di tepi laut.' },
        { title: 'Pasar Jagalchi', text: 'Pasar ikan terbesar di Korea; pilih seafood di lantai bawah, dimasak di lantai atas.' }
      ],
      itinerary: [
        'Tiba, Pantai Haeundae dan Haeundae Blueline Park.',
        'Haedong Yonggungsa, lalu Gwangalli saat jembatan menyala.',
        'Gamcheon, Pasar Jagalchi, dan BIFF Square.',
        'Taejongdae atau Huinnyeoul, lalu pulang.'
      ],
      tips: [
        'Naik kereta pantai Haeundae Blueline Park perlu reservasi di akhir pekan.',
        'Gamcheon adalah permukiman warga; jaga suara dan jangan memotret ke dalam rumah.',
        'Kartu T-money bisa dipakai di Busan dan Seoul.'
      ],
      photo: { path: '1/1e/Gamcheon_Culture_Village.jpg', w: 5089, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#9fc8e6', '#e3eef6', '#fff3dc', '#a6b0be', '#56627a', '#323e54', '#2f8fb8'], sun: [300, 60], water: true }
    },
    {
      id: 'gyeongju',
      name: 'Gyeongju',
      place: 'Gyeongsang Utara, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [35.8562, 129.2247],
      categories: ['budaya'],
      tagline: 'Museum tanpa dinding: makam raja, kuil, dan istana Kerajaan Silla.',
      summary: 'Gyeongju adalah ibu kota Kerajaan Silla selama hampir seribu tahun, dan kini disebut museum tanpa dinding. Gundukan makam raja berumput hijau berdiri di tengah kota, Kuil Bulguksa dan Gua Seokguram adalah Situs Warisan Dunia, dan Kolam Donggung yang berlampu di malam hari memantulkan paviliun istana.',
      bestTime: 'April, Oktober–November',
      bestTimeNote: 'Sakura di awal April sangat terkenal; daun merah musim gugur di Bulguksa. Musim panas panas dan lembap.',
      days: [2, 3],
      gateway: 'Bandara Gimhae, Busan (PUS), atau Incheon (ICN) lalu KTX',
      access: 'KTX dari Seoul ke Stasiun Gyeongju sekitar 2 jam; dari Busan sekitar 30 menit. Di kota, sepeda sewaan atau bus cukup untuk tempat-tempat utama.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Langsung ke Seoul lalu KTX, atau transit ke Busan; total sekitar 9–12 jam',
      cost: { hemat: 750000, sedang: 1500000, nyaman: 3200000 },
      highlights: [
        { title: 'Bulguksa', text: 'Kuil abad ke-8 dengan tangga batu dan dua pagoda terkenal.' },
        { title: 'Gua Seokguram', text: 'Patung Buddha granit di dalam gua buatan di puncak bukit.' },
        { title: 'Taman Makam Daereungwon', text: 'Gundukan makam raja Silla, salah satunya bisa dimasuki.' },
        { title: 'Kolam Donggung dan Wolji', text: 'Paviliun istana yang terpantul di kolam saat lampu menyala.' }
      ],
      itinerary: [
        'Tiba, Daereungwon, Cheomseongdae, dan Kolam Donggung saat malam.',
        'Bulguksa dan Seokguram, sore di Hwangnidan-gil.',
        'Desa Yangdong atau Danau Bomun, lalu lanjut atau pulang.'
      ],
      tips: [
        'Sewa sepeda; banyak situs berdekatan di jalur datar.',
        'Datang ke Kolam Donggung tepat saat lampu menyala, sekitar senja.',
        'Bus 10 dan 11 melewati sebagian besar tempat utama.'
      ],
      photo: { path: 'a/a1/Donggung_Palace_01.jpg', w: 3528, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#f6c2b5', '#fde6dc', '#fff4e6', '#a9b39d', '#7f8a5a', '#5a5048', '#f2b8c6'], sun: [300, 64], torii: false }
    },
    {
      id: 'jeonju',
      name: 'Jeonju',
      place: 'Jeolla Utara, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [35.8150, 127.1530],
      categories: ['budaya', 'kota'],
      tagline: 'Desa hanok berisi ratusan rumah tradisional dan kampung halaman bibimbap.',
      summary: 'Jeonju adalah kota kuliner Korea, kampung halaman bibimbap, dan Desa Hanok-nya berisi lebih dari 700 rumah tradisional beratap genteng melengkung. Pengunjung berjalan di gang-gangnya memakai hanbok, mencoba jajanan kaki lima, dan menginap di hanok. Kuil Gyeonggijeon dan Katedral Jeondong berdiri berdampingan di pinggir desa.',
      bestTime: 'April–Mei, September–November',
      bestTimeNote: 'Sejuk untuk berjalan kaki. Awal Mei ada Festival Film Internasional Jeonju.',
      days: [1, 2],
      gateway: 'Bandara Incheon (ICN)',
      access: 'KTX dari Seoul ke Jeonju sekitar 1 jam 40 menit, atau bus ekspres sekitar 2,5 jam. Desa Hanok sekitar 15 menit dengan taksi dari stasiun.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3000000 },
      highlights: [
        { title: 'Desa Hanok Jeonju', text: 'Ratusan rumah tradisional dengan kedai teh, museum kecil, dan toko kerajinan.' },
        { title: 'Bibimbap Jeonju', text: 'Nasi campur khas kota ini, disajikan dalam mangkuk kuningan.' },
        { title: 'Gyeonggijeon', text: 'Kuil yang menyimpan potret raja pendiri Dinasti Joseon.' },
        { title: 'Omokdae', text: 'Bukit kecil dengan pemandangan atap-atap genteng desa.' }
      ],
      itinerary: [
        'Tiba, sewa hanbok dan jelajahi Desa Hanok, malam di pasar malam Nambu.',
        'Gyeonggijeon, Katedral Jeondong, dan Omokdae, lalu kembali ke Seoul.'
      ],
      tips: [
        'Menginap di hanok adalah pengalaman terbaik; pesan lebih dulu untuk akhir pekan.',
        'Pasar malam Nambu buka Jumat dan Sabtu malam.',
        'Coba juga kongnamul gukbap, sup tauge khas Jeonju untuk sarapan.'
      ],
      photo: { path: '2/22/Jeonju_Hanok_Maeul_02.jpg', w: 4666, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'kota', palette: ['#f6d2b5', '#fde9dc', '#fff4e6', '#a9b39d', '#7f8a6a', '#3e3a3a', '#c9a46a'], sun: [80, 64], calm: true }
    },
    {
      id: 'seoraksan-sokcho',
      name: 'Seoraksan & Sokcho',
      place: 'Gangwon, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [38.2070, 128.5918],
      categories: ['gunung', 'pantai'],
      tagline: 'Puncak granit berwarna merah di musim gugur dan kota pantai di Laut Timur.',
      summary: 'Taman Nasional Seoraksan punya puncak-puncak granit bergerigi, kuil Sinheungsa dengan patung Buddha perunggu besar, dan kereta gantung ke benteng Gwongeumseong. Saat musim gugur seluruh lerengnya merah dan kuning. Di kakinya, Sokcho adalah kota pantai dengan pasar ikan, danau, dan pemandian air panas.',
      bestTime: 'Oktober',
      bestTimeNote: 'Daun gugur memuncak pertengahan Oktober, dan juga sangat ramai. Musim panas untuk pantai; musim dingin bersalju.',
      days: [2, 3],
      gateway: 'Bandara Incheon (ICN)',
      access: 'Bus ekspres dari Seoul ke Sokcho sekitar 2,5 jam. Bus lokal 7 dan 7-1 dari Sokcho ke pintu masuk Seoraksan sekitar 30 menit.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 750000, sedang: 1500000, nyaman: 3200000 },
      highlights: [
        { title: 'Kereta gantung Seorak', text: 'Naik ke benteng Gwongeumseong dengan pemandangan puncak granit.' },
        { title: 'Ulsanbawi', text: 'Pendakian ke batu raksasa dengan tangga besi dan pemandangan hingga laut.' },
        { title: 'Sinheungsa', text: 'Kuil dengan patung Buddha duduk dari perunggu di pintu masuk taman.' },
        { title: 'Pasar Jungang Sokcho', text: 'Pasar dengan ayam goreng dakgangjeong dan sundae khas Abai.' }
      ],
      itinerary: [
        'Bus ke Sokcho, sore di Pantai Sokcho dan Desa Abai.',
        'Seoraksan: Sinheungsa, kereta gantung, dan Ulsanbawi.',
        'Danau Yeongnangho dan pasar, lalu kembali ke Seoul.'
      ],
      tips: [
        'Antre kereta gantung bisa sangat panjang di musim gugur; datang saat buka.',
        'Pendakian Ulsanbawi berat di bagian akhir; bawa air dan sepatu yang baik.',
        'Pesan tiket bus pulang di akhir pekan lebih dulu.'
      ],
      photo: { path: 'e/e4/Seoraksan%2C_Inje-gun%2C_South_Korea_%28Unsplash%29.jpg', w: 5184, by: 'Alexandre Chambon', license: 'CC0' },
      scene: { type: 'alpen', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#b8aca0', '#c96f3a', '#7a4a2a', '#3f8fb0'], sun: [300, 56], chalet: false }
    },
    {
      id: 'andong',
      name: 'Andong & Desa Hahoe',
      place: 'Gyeongsang Utara, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [36.5390, 128.5180],
      categories: ['budaya'],
      tagline: 'Desa bangsawan yang masih dihuni dan tari topeng tradisional.',
      summary: 'Desa Hahoe adalah desa klan berusia sekitar 600 tahun di lekukan Sungai Nakdong, dengan rumah bangsawan beratap genteng dan rumah rakyat beratap jerami yang masih dihuni. Desa ini Situs Warisan Dunia dan terkenal dengan tari topeng Hahoe. Di sekitar Andong ada akademi Konfusianisme Byeongsan dan Dosan Seowon.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Akhir September–awal Oktober ada Festival Tari Topeng Internasional Andong.',
      days: [1, 2],
      gateway: 'Bandara Incheon (ICN)',
      access: 'KTX-Eum dari Seoul ke Andong sekitar 2 jam. Bus 246 dari kota ke Desa Hahoe sekitar 50 menit.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 650000, sedang: 1300000, nyaman: 2800000 },
      highlights: [
        { title: 'Desa Hahoe', text: 'Rumah-rumah tradisional di tepi sungai yang masih ditinggali keluarga klan Ryu.' },
        { title: 'Tari topeng Hahoe', text: 'Pertunjukan tari topeng satire dari tradisi desa.' },
        { title: 'Tebing Buyongdae', text: 'Tebing di seberang sungai dengan pemandangan seluruh desa.' },
        { title: 'Ayam jjimdak Andong', text: 'Ayam rebus pedas-manis dengan soun, khas kota ini.' }
      ],
      itinerary: [
        'Ke Andong, Desa Hahoe dan pertunjukan tari topeng, menginap di rumah tradisional.',
        'Buyongdae pagi, Byeongsan Seowon, lalu kembali ke Seoul.'
      ],
      tips: [
        'Pertunjukan tari topeng gratis diadakan di desa pada hari tertentu; cek jadwalnya.',
        'Rumah-rumah di desa dihuni warga; masuk hanya ke rumah yang terbuka untuk umum.',
        'Bus ke desa jarang; catat jadwal pulang.'
      ],
      photo: { path: '9/99/Hahoe_Folk_Village_08.jpg', w: 4852, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'kota', palette: ['#c9d6b5', '#eef2e4', '#fff6ea', '#8fa07a', '#6f7d53', '#4a3a2a', '#7fa8a0'], sun: [80, 60], calm: true }
    },
    {
      id: 'suwon',
      name: 'Suwon',
      place: 'Gyeonggi, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.2871, 127.0119],
      categories: ['budaya', 'kota'],
      tagline: 'Benteng Hwaseong yang mengelilingi kota, satu jam dari Seoul.',
      summary: 'Suwon dikelilingi Benteng Hwaseong, tembok batu sepanjang hampir enam kilometer yang dibangun Raja Jeongjo pada akhir abad ke-18 dan kini Situs Warisan Dunia. Jalan di atas tembok melewati gerbang, menara pengawas, dan paviliun. Di dalam benteng ada istana sementara Hwaseong Haenggung dan jalan kafe Haenggung-dong.',
      bestTime: 'April–Mei, September–Oktober',
      bestTimeNote: 'Sejuk untuk berjalan di atas tembok. Awal Oktober ada Festival Budaya Suwon Hwaseong.',
      days: [1, 1],
      gateway: 'Bandara Incheon (ICN)',
      access: 'Subway Seoul jalur 1 atau kereta Sinbundang ke Suwon sekitar 1 jam dari pusat Seoul. Dari stasiun, bus ke gerbang Paldalmun sekitar 15 menit.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 600000, sedang: 1200000, nyaman: 2600000 },
      highlights: [
        { title: 'Tembok Hwaseong', text: 'Jalan kaki sekitar dua jam mengelilingi benteng di atas tembok.' },
        { title: 'Hwaseong Haenggung', text: 'Istana sementara raja dengan pertunjukan bela diri tradisional.' },
        { title: 'Panahan tradisional', text: 'Mencoba memanah gaya Korea di dekat gerbang Yeonmudae.' },
        { title: 'Ayam goreng Suwon', text: 'Jalan ayam goreng Tongdak dekat gerbang Paldalmun.' }
      ],
      itinerary: [
        'Ke Suwon, berjalan di atas tembok Hwaseong, Haenggung, makan ayam goreng, lalu kembali ke Seoul.'
      ],
      tips: [
        'Mulai dari gerbang Paldalmun dan naik ke Seonammun untuk pemandangan kota.',
        'Kereta wisata Hwaseong Eocha menghemat tenaga bila tidak ingin berjalan jauh.',
        'Cocok sebagai perjalanan sehari dari Seoul.'
      ],
      photo: { path: 'e/ed/Hwaseong_Fortress_01.jpg', w: 3656, by: 'Bernard Gagnon', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#a9cbe6', '#e6f0f6', '#fff6e0', '#a9b39d', '#8a8a7a', '#5a4a3a', '#9fbf7a'], sun: [80, 60], torii: false }
    },
    {
      id: 'dmz',
      name: 'DMZ & Paju',
      place: 'Perbatasan Korea Utara–Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.8920, 126.7420],
      categories: ['budaya'],
      tagline: 'Zona perbatasan paling dijaga di dunia, satu jam dari Seoul.',
      summary: 'Zona Demiliterisasi (DMZ) memisahkan Korea Selatan dan Korea Utara sejak gencatan senjata 1953. Tur dari Seoul membawa pengunjung ke Taman Imjingak, Terowongan Ketiga yang digali dari Utara, dan Observatorium Dora tempat Korea Utara terlihat dengan teropong. Di dekatnya, Paju punya desa seni Heyri dan kota buku.',
      bestTime: 'Sepanjang tahun',
      bestTimeNote: 'Musim semi dan gugur paling nyaman. Tur kadang dibatalkan mendadak karena alasan keamanan.',
      days: [1, 1],
      gateway: 'Bandara Incheon (ICN)',
      access: 'Kawasan DMZ hanya bisa dikunjungi lewat tur resmi yang berangkat dari Seoul, sekitar 1 jam perjalanan. Bawa paspor; tanpa paspor kamu tidak boleh ikut.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 800000, sedang: 1400000, nyaman: 2800000 },
      highlights: [
        { title: 'Terowongan Ketiga', text: 'Terowongan infiltrasi dari Korea Utara yang bisa dimasuki dengan berjalan kaki.' },
        { title: 'Observatorium Dora', text: 'Melihat desa dan bukit Korea Utara dengan teropong.' },
        { title: 'Taman Imjingak', text: 'Jembatan Kebebasan dan pita-pita harapan reunifikasi.' },
        { title: 'Desa Seni Heyri', text: 'Galeri, museum kecil, dan kafe di Paju.' }
      ],
      itinerary: [
        'Tur setengah atau satu hari ke DMZ dari Seoul, sore di Heyri, lalu kembali ke Seoul.'
      ],
      tips: [
        'Pesan tur jauh hari dan bawa paspor asli.',
        'Ikuti aturan memotret; di beberapa titik dilarang memotret ke arah tertentu.',
        'Area bersama Panmunjom (JSA) dibuka dan ditutup sesuai keadaan; cek sebelum memesan.'
      ],
      photo: { path: '3/33/Imjingak_pyunghwanuri.jpg', w: 7360, by: 'Korea Culture & Tourism Institute', license: 'CC0' },
      scene: { type: 'hutan', palette: ['#b9c7c6', '#e6ece8', '#f6f2e4', '#7f8a6a', '#5a6a4a', '#3a4a32', '#9aa88a'], sun: [80, 56] }
    },
    {
      id: 'nami-chuncheon',
      name: 'Pulau Nami & Chuncheon',
      place: 'Gangwon, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.7913, 127.5256],
      categories: ['danau', 'kota'],
      tagline: 'Jalan pohon metasequoia di pulau sungai dan dakgalbi di kota danau.',
      summary: 'Pulau Nami adalah pulau kecil berbentuk daun di Sungai Bukhan, terkenal dengan deretan pohon metasequoia dan ginkgo yang berubah warna di musim gugur dan tertutup salju di musim dingin. Di dekatnya, Chuncheon adalah kota danau yang terkenal dengan dakgalbi, ayam tumis pedas, dan jalur sepeda di tepi danau.',
      bestTime: 'Oktober–November',
      bestTimeNote: 'Daun ginkgo kuning dan metasequoia merah. Musim dingin cantik bersalju; musim panas hijau dan lebih sepi.',
      days: [1, 2],
      gateway: 'Bandara Incheon (ICN)',
      access: 'Kereta ITX-Cheongchun dari Seoul ke Gapyeong sekitar 1 jam, lalu taksi ke dermaga dan feri 5 menit ke Pulau Nami. Chuncheon sekitar 20 menit lagi dengan kereta.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 700000, sedang: 1300000, nyaman: 2800000 },
      highlights: [
        { title: 'Jalan metasequoia', text: 'Deretan pohon tinggi yang terkenal dari drama Korea.' },
        { title: 'Zip-wire ke Nami', text: 'Meluncur dari menara di daratan ke pulau, alternatif feri.' },
        { title: 'Garden of Morning Calm', text: 'Taman luas di pegunungan dengan festival lampu di musim dingin.' },
        { title: 'Dakgalbi Chuncheon', text: 'Ayam tumis pedas dengan kubis dan kue beras, dimasak di meja.' }
      ],
      itinerary: [
        'Ke Gapyeong, Pulau Nami seharian, sore ke Garden of Morning Calm.',
        'Chuncheon: dakgalbi dan jalur danau, lalu kembali ke Seoul.'
      ],
      tips: [
        'Datang pagi di hari kerja; akhir pekan musim gugur sangat ramai.',
        'Tiket masuk Pulau Nami termasuk feri pulang pergi.',
        'Bus wisata Gapyeong City Tour menghubungkan stasiun, dermaga Nami, dan taman.'
      ],
      photo: { path: '1/1c/0012-10-12_%282024-11-12%29_%2AGapyeong_-_Chuncheon_%2AGyeonggi_-_Gangwon.jpg', w: 4096, by: 'Katsujiro Maekawa', license: 'CC0' },
      scene: { type: 'danau', palette: ['#a9c7da', '#e8eeea', '#fff4dc', '#8fa39a', '#c99a3a', '#a0522d', '#5f9fb0'], sun: [300, 56] }
    },
    {
      id: 'gangneung',
      name: 'Gangneung',
      place: 'Gangwon, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.7519, 128.8761],
      categories: ['pantai', 'kota', 'budaya'],
      tagline: 'Pantai Laut Timur, jalan kafe kopi, dan matahari terbit di Jeongdongjin.',
      summary: 'Gangneung adalah kota pantai di pesisir timur Korea yang santai dan mudah dicapai dengan KTX. Pantai Anmok terkenal dengan deretan kafe kopi, Gyeongpodae punya danau dan pantai panjang, dan Jeongdongjin adalah tempat favorit melihat matahari terbit dari pantai di samping rel kereta. Rumah Ojukheon menyimpan sejarah keluarga yang wajahnya ada di uang kertas Korea.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Juli–Agustus musim berenang. Musim gugur sejuk; musim dingin dingin tapi cerah untuk matahari terbit.',
      days: [2, 2],
      gateway: 'Bandara Incheon (ICN)',
      access: 'KTX dari Seoul ke Gangneung sekitar 2 jam. Bus lokal ke Anmok, Gyeongpo, dan Jeongdongjin.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3000000 },
      highlights: [
        { title: 'Jalan kafe Anmok', text: 'Deretan kafe dengan jendela menghadap laut.' },
        { title: 'Jeongdongjin', text: 'Matahari terbit di pantai dekat stasiun kereta tepi laut.' },
        { title: 'Gyeongpodae', text: 'Paviliun, danau, dan pantai kota yang panjang.' },
        { title: 'Ojukheon', text: 'Rumah kelahiran sarjana Yi I dan ibunya, Sin Saimdang.' }
      ],
      itinerary: [
        'KTX ke Gangneung, Ojukheon, Gyeongpodae, sore di kafe Anmok.',
        'Matahari terbit di Jeongdongjin, Taman Haslla, lalu kembali ke Seoul.'
      ],
      tips: [
        'Cek waktu matahari terbit dan berangkat dengan taksi atau kereta pagi.',
        'Coba sundubu jjamppong, tahu lembut pedas khas Chodang.',
        'Gangneung bisa digabung dengan Sokcho dalam satu perjalanan pantai timur.'
      ],
      photo: { path: '8/8a/Gyeongpo_Lake_Cherry_Blossoms.JPG', w: 2592, by: 'Scroozle', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'pantai', palette: ['#9fc8e6', '#e3eef6', '#fff3dc', '#8f9fa8', '#4f7a5a', '#2f4a36', '#2f7fb0'], sun: [80, 60], palms: false }
    },
    {
      id: 'yeosu',
      name: 'Yeosu',
      place: 'Jeolla Selatan, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [34.7604, 127.6622],
      categories: ['kota', 'pantai'],
      tagline: 'Laut malam berlampu, kereta gantung di atas teluk, dan pulau-pulau kecil.',
      summary: 'Yeosu adalah kota pelabuhan di pesisir selatan yang terkenal dengan pemandangan laut malamnya, sampai ada lagu populer tentangnya. Kereta gantung melintasi teluk ke Pulau Dolsan, Odongdo adalah pulau kecil berhutan kamelia yang dihubungkan jalan di atas laut, dan pertapaan Hyangiram menempel di tebing menghadap matahari terbit.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Kamelia mekar di Odongdo sekitar Februari–Maret. Musim panas ramai dan lembap.',
      days: [2, 3],
      gateway: 'Bandara Yeosu (RSU), atau Incheon (ICN) lalu KTX',
      access: 'KTX dari Seoul ke Yeosu Expo sekitar 3 jam. Odongdo bisa dicapai dengan berjalan kaki dari stasiun; Hyangiram sekitar 1 jam dengan bus.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Langsung ke Seoul lalu KTX, total sekitar 11–13 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3000000 },
      highlights: [
        { title: 'Kereta gantung laut Yeosu', text: 'Kabin berlantai kaca di atas teluk, terindah saat malam.' },
        { title: 'Odongdo', text: 'Pulau kamelia dengan mercusuar dan jalur hutan.' },
        { title: 'Hyangiram', text: 'Pertapaan Buddha di tebing dengan pemandangan matahari terbit.' },
        { title: 'Pojangmacha Yeosu', text: 'Warung tenda tepi laut dengan seafood di malam hari.' }
      ],
      itinerary: [
        'KTX ke Yeosu, Odongdo, malam naik kereta gantung.',
        'Matahari terbit di Hyangiram, sore ke Suncheon atau pantai.',
        'Pulau Geumodo atau pasar ikan, lalu kembali ke Seoul.'
      ],
      tips: [
        'Yeosu mudah digabung dengan Suncheon yang hanya 20 menit dengan kereta.',
        'Coba gejang, kepiting mentah berbumbu kecap, khas wilayah Jeolla.',
        'Pesan penginapan dengan pemandangan teluk untuk akhir pekan.'
      ],
      photo: { path: '8/8b/Yeosu-si%2C_South_Korea_%28Unsplash%29.jpg', w: 5472, by: 'Ambir Tolang', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#5f6f9a', '#8f9fc6', '#f6d2a6', '#6f7a99', '#3a4466', '#252c48', '#2f4f7a'], sun: [80, 40], water: true }
    },
    {
      id: 'suncheon-boseong',
      name: 'Suncheon & Boseong',
      place: 'Jeolla Selatan, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [34.9507, 127.4872],
      categories: ['satwa', 'budaya'],
      tagline: 'Lahan basah ilalang keemasan dan kebun teh hijau di lereng bukit.',
      summary: 'Teluk Suncheon adalah lahan basah luas dengan padang ilalang yang berubah keemasan di musim gugur dan jalur papan untuk melihat burung, termasuk bangau kepala hitam di musim dingin. Taman Nasional Suncheonman Bay dan Desa Benteng Naganeupseong ada di dekatnya, dan satu jam dari sana, kebun teh Boseong menuruni bukit dalam baris-baris hijau yang rapi.',
      bestTime: 'Mei, Oktober–November',
      bestTimeNote: 'Ilalang keemasan Oktober–November dan matahari terbenam di teluk. Mei untuk daun teh hijau dan Festival Teh Hijau Boseong.',
      days: [2, 2],
      gateway: 'Bandara Yeosu (RSU), atau Incheon (ICN) lalu KTX',
      access: 'KTX dari Seoul ke Suncheon sekitar 2,5 jam. Bus ke Teluk Suncheon sekitar 30 menit; bus ke kebun teh Boseong sekitar 1,5 jam.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Langsung ke Seoul lalu KTX, total sekitar 11–13 jam',
      cost: { hemat: 650000, sedang: 1300000, nyaman: 2800000 },
      highlights: [
        { title: 'Lahan Basah Teluk Suncheon', text: 'Jalur papan di antara ilalang dan menara pandang matahari terbenam.' },
        { title: 'Kebun teh Daehan Dawon', text: 'Baris-baris teh hijau di lereng dengan jalan setapak cemara.' },
        { title: 'Naganeupseong', text: 'Desa benteng era Joseon yang masih dihuni warga.' },
        { title: 'Taman Nasional Suncheonman Bay', text: 'Taman taman dunia yang luas dengan kereta skycube ke lahan basah.' }
      ],
      itinerary: [
        'KTX ke Suncheon, Naganeupseong, sore di lahan basah hingga matahari terbenam.',
        'Kebun teh Boseong, lalu kembali lewat Suncheon atau lanjut ke Yeosu.'
      ],
      tips: [
        'Naik ke menara Yongsan di lahan basah sekitar satu jam sebelum matahari terbenam.',
        'Coba es krim dan makanan berbahan teh hijau di Boseong.',
        'Jalan di kebun teh menanjak; pakai sepatu nyaman.'
      ],
      photo: { path: 'f/f2/Boseong_-_Boseong3018.jpg', w: 5669, by: 'lumoplank', license: 'CC0' },
      scene: { type: 'sawah', palette: ['#a9cbe6', '#e6f0f6', '#fff6e0', '#7f9a6a', '#5f8a4a', '#3f6a32', '#d6b27a'], sun: [300, 56], palms: false }
    },
    {
      id: 'tongyeong-geoje',
      name: 'Tongyeong & Geoje',
      place: 'Gyeongsang Selatan, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [34.8544, 128.4331],
      categories: ['pantai', 'laut', 'kota'],
      tagline: 'Pelabuhan nelayan, kampung mural, dan pulau-pulau di laut selatan.',
      summary: 'Tongyeong dijuluki Napoli-nya Korea, kota pelabuhan di antara ratusan pulau di Taman Nasional Hallyeohaesang. Kereta gantung naik ke Gunung Mireuksan dengan pemandangan pulau-pulau, dan Desa Mural Dongpirang memenuhi bukit di atas pelabuhan. Di seberang jembatan, Pulau Geoje punya taman botani Pulau Oedo dan tebing Haegeumgang.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cerah dan laut tenang. Juli–Agustus musim pantai; awal musim gugur ada festival seni.',
      days: [2, 3],
      gateway: 'Bandara Gimhae, Busan (PUS)',
      access: 'Bus dari Busan ke Tongyeong sekitar 2 jam, atau dari Seoul sekitar 4 jam. Kapal ke Pulau Oedo berangkat dari pelabuhan-pelabuhan di Geoje.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Transit ke Busan, atau langsung ke Seoul lalu bus; total sekitar 11–14 jam',
      cost: { hemat: 700000, sedang: 1400000, nyaman: 3000000 },
      highlights: [
        { title: 'Kereta gantung Mireuksan', text: 'Pemandangan ratusan pulau di Laut Selatan dari puncak.' },
        { title: 'Desa Mural Dongpirang', text: 'Gang-gang bermural di bukit atas pelabuhan.' },
        { title: 'Pulau Oedo', text: 'Pulau taman botani dengan tanaman subtropis dan patung.' },
        { title: 'Pasar Jungang Tongyeong', text: 'Pasar ikan dan chungmu gimbap, nasi gulung khas kota ini.' }
      ],
      itinerary: [
        'Bus dari Busan, Dongpirang dan pasar, malam di pelabuhan.',
        'Kereta gantung Mireuksan dan luge, sore ke Geoje.',
        'Kapal ke Pulau Oedo dan Haegeumgang, lalu kembali ke Busan.'
      ],
      tips: [
        'Kapal ke Oedo bisa batal saat ombak besar; cek pagi harinya.',
        'Coba kkulppang, roti madu khas Tongyeong, sebagai oleh-oleh.',
        'Luge Tongyeong menyenangkan; beli tiket beberapa putaran sekaligus.'
      ],
      photo: { path: 'd/d2/Geoje_Coast.JPG', w: 3264, by: 'Paul Evans', license: 'Domain publik' },
      scene: { type: 'lagun', palette: ['#8ec3e6', '#e4f0f5', '#fff4da', '#4f7a5a', '#3fa8b4', '#e9e0c8', '#1f8fb0'], sun: [300, 52], peak: true, palms: false }
    },
    {
      id: 'ulleungdo',
      name: 'Pulau Ulleung',
      place: 'Laut Timur, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.4844, 130.9058],
      categories: ['gunung', 'laut', 'pantai'],
      tagline: 'Pulau gunung api terpencil dengan tebing, air jernih, dan cumi-cumi kering.',
      summary: 'Ulleungdo adalah pulau vulkanik terpencil di Laut Timur, sekitar tiga jam dengan kapal dari daratan. Tebing-tebing curam turun ke laut biru jernih, jalur pesisir Haengnam menempel di batu karang, dan desa-desa nelayan menjemur cumi-cumi di sepanjang dermaga. Pendaki bisa naik ke Seonginbong, puncak tertinggi pulau.',
      bestTime: 'Mei–Oktober',
      bestTimeNote: 'Laut lebih tenang dan kapal lebih jarang batal. Musim dingin bersalju tebal dan kapal sering tidak berlayar.',
      days: [3, 3],
      gateway: 'Bandara Incheon (ICN)',
      access: 'Kapal cepat dari Pohang, Gangneung, atau Mukho sekitar 3 jam. Di pulau, bus keliling dan taksi tur menjangkau desa-desa utama.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Langsung ke Seoul lalu kereta dan kapal, total sekitar 14–17 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3200000 },
      highlights: [
        { title: 'Jalur pesisir Haengnam', text: 'Jalan setapak di tebing pantai dengan jembatan dan mercusuar.' },
        { title: 'Seonginbong', text: 'Pendakian ke puncak gunung api tertinggi di pulau.' },
        { title: 'Tur kapal keliling pulau', text: 'Melihat tebing, gua, dan batu-batu laut dari air.' },
        { title: 'Desa Nari', text: 'Kaldera datar di tengah pulau dengan rumah tradisional.' }
      ],
      itinerary: [
        'Kapal dari Pohang atau Gangneung, sore di jalur Haengnam.',
        'Tur kapal keliling pulau dan Desa Nari, atau mendaki Seonginbong.',
        'Taman Bongnae atau kereta gantung Dokdo Observatory, lalu kapal pulang.'
      ],
      tips: [
        'Siapkan rencana cadangan; kapal sering batal karena ombak dan kamu bisa tertahan sehari.',
        'Minum obat antimabuk sebelum naik kapal.',
        'Coba bibimbap sanchae dari sayuran gunung khas pulau.'
      ],
      photo: { path: '9/91/KOCIS_Port_Taeha%2C_Ulleungdo_%284925990346%29.jpg', w: 1936, by: 'Korea.net / Korean Culture and Information Service', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      scene: { type: 'granit', palette: ['#8fc3e2', '#e2f0f6', '#fff6dc', '#5f6a5a', '#4a5248', '#e9dcc0', '#1f7fb0'], sun: [300, 56] }
    },
    {
      id: 'pyeongchang',
      name: 'Pyeongchang',
      place: 'Gangwon, Korea Selatan',
      country: 'Korea Selatan',
      region: 'asia-timur',
      coords: [37.6440, 128.6800],
      categories: ['gunung'],
      tagline: 'Resor ski tuan rumah Olimpiade dan padang domba di pegunungan.',
      summary: 'Pyeongchang adalah kawasan pegunungan yang menjadi tuan rumah Olimpiade Musim Dingin 2018. Resor Yongpyong dan Phoenix punya lereng ski untuk pemula sampai mahir dari Desember hingga Maret, dan di musim lain, peternakan domba Daegwallyeong dan kuil Woljeongsa di hutan cemara menarik pengunjung.',
      bestTime: 'Desember–Februari',
      bestTimeNote: 'Musim ski dengan salju buatan dan alami. Musim gugur cantik di Woljeongsa; musim panas sejuk di pegunungan.',
      days: [2, 3],
      gateway: 'Bandara Incheon (ICN)',
      access: 'KTX dari Seoul atau Bandara Incheon ke Jinbu atau Pyeongchang sekitar 1,5–2 jam, lalu shuttle resor. Banyak resor menyediakan bus langsung dari Seoul di musim ski.',
      visa: KOREA,
      currency: 'Won Korea (KRW)',
      flight: 'Sekitar 7 jam penerbangan langsung ke Seoul',
      cost: { hemat: 1000000, sedang: 2000000, nyaman: 4500000 },
      highlights: [
        { title: 'Resor Yongpyong', text: 'Resor ski terbesar di Korea dengan gondola ke Gunung Balwangsan.' },
        { title: 'Peternakan domba Daegwallyeong', text: 'Padang rumput berbukit tempat memberi makan domba.' },
        { title: 'Woljeongsa', text: 'Kuil di ujung jalan hutan cemara tua.' },
        { title: 'Taman Olimpiade', text: 'Bekas arena dan museum Olimpiade Musim Dingin 2018.' }
      ],
      itinerary: [
        'KTX ke Pyeongchang, sore bermain ski atau naik gondola.',
        'Ski seharian, atau Woljeongsa dan peternakan domba di musim lain.',
        'Pagi di lereng, lalu kembali ke Seoul.'
      ],
      tips: [
        'Sewa baju ski dan peralatan di resor atau di toko sewa sekitar lebih murah daripada membawa sendiri.',
        'Banyak resor punya kelas ski untuk pemula dengan instruktur berbahasa Inggris.',
        'Suhu bisa jauh di bawah nol; pakai lapisan pakaian hangat.'
      ],
      photo: { path: 'b/ba/Korea-Gangwon-Woljeongsa_Worship_Halls_1732%263-07.jpg', w: 1802, by: 'Steve46814', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      scene: { type: 'alpen', palette: ['#a9c7e2', '#e6eef6', '#fff6e8', '#eef2f6', '#e8eef2', '#9fb0b8', '#7f9fb8'], sun: [300, 50], chalet: false }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
