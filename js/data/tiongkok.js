/* Destinasi di Tiongkok. Negara dengan banyak destinasi punya berkas sendiri agar berkas wilayah tetap ringkas.
 * visa: ketentuan umum untuk pemegang paspor Indonesia.
 * flight: perkiraan lama perjalanan udara dari Jakarta. */
(function (TRAVEL) {
  'use strict';

  var CHINA = 'Umumnya perlu visa turis Tiongkok (visa L) yang diajukan lewat pusat layanan visa. Cek kebijakan bebas visa dan bebas visa transit terbaru sebelum berangkat.';

  TRAVEL.add([
    {
      id: 'beijing',
      name: 'Beijing & Tembok Besar',
      place: 'Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [39.9163, 116.3972],
      categories: ['budaya', 'kota'],
      tagline: 'Kota Terlarang, hutong, dan Tembok Besar di punggung bukit.',
      summary: 'Beijing adalah ibu kota kekaisaran Tiongkok selama berabad-abad. Kota Terlarang dan Kuil Surga masih berdiri di tengah kota modern, gang-gang hutong menyimpan kehidupan sehari-hari warga, dan satu sampai dua jam ke utara, Tembok Besar meliuk di punggung pegunungan.',
      bestTime: 'September–Oktober, April–Mei',
      bestTimeNote: 'Sejuk dan cerah. Musim dingin sangat dingin, musim panas panas dan lembap; awal Oktober libur nasional sangat ramai.',
      days: [4, 5],
      gateway: 'Bandara Beijing Capital (PEK) atau Daxing (PKX)',
      access: 'Kereta bandara menghubungkan kedua bandara dengan jaringan subway kota. Untuk Tembok Besar Mutianyu, naik bus wisata atau mobil sewaan sekitar 1,5 jam.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Sekitar 7 jam penerbangan langsung',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Tembok Besar Mutianyu', text: 'Bagian tembok yang sudah dipugar, dengan kereta gantung dan seluncuran turun.' },
        { title: 'Kota Terlarang', text: 'Istana kekaisaran dengan ratusan bangunan beratap kuning.' },
        { title: 'Kuil Surga', text: 'Altar kekaisaran di taman tempat warga senam dan bermain musik setiap pagi.' },
        { title: 'Hutong', text: 'Bersepeda di gang-gang tua di sekitar Houhai dan Nanluoguxiang.' }
      ],
      itinerary: [
        'Tiba, Lapangan Tiananmen dan Jalan Qianmen.',
        'Kota Terlarang, lalu Taman Jingshan untuk melihat atapnya dari atas.',
        'Seharian ke Tembok Besar Mutianyu.',
        'Kuil Surga pagi, Istana Musim Panas siang, malam di hutong.',
        'Belanja dan pulang.'
      ],
      tips: [
        'Pasang Alipay atau WeChat Pay dan hubungkan kartu luar negeri; banyak tempat tidak menerima tunai atau kartu fisik.',
        'Google, WhatsApp, dan Instagram diblokir; siapkan aplikasi alternatif sebelum berangkat.',
        'Tiket Kota Terlarang dipesan dengan nomor paspor beberapa hari sebelumnya dan sering habis.'
      ],
      photo: { path: 'f/fa/Great_Wall_of_China_July_2006.JPG', w: 2288, by: 'Velatrix', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#b9c8d8', '#e8eef2', '#fff3dc', '#9a8f8a', '#8a3a2a', '#5a2a20', '#c9a46a'], sun: [80, 70], torii: false }
    },
    {
      id: 'zhangjiajie',
      name: 'Zhangjiajie',
      place: 'Hunan, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [29.3249, 110.4343],
      categories: ['gunung'],
      tagline: 'Ribuan pilar batu menjulang dari kabut.',
      summary: 'Taman Nasional Hutan Zhangjiajie dipenuhi ribuan pilar batu pasir yang menjulang ratusan meter, sering diselimuti kabut. Pemandangan inilah yang mengilhami gunung melayang di film Avatar. Di dekatnya, Gunung Tianmen punya kereta gantung panjang, jalan kaca di tebing, dan Gerbang Surga.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Hijau dan sejuk. Juli–Agustus dan awal Oktober sangat ramai.',
      days: [3, 4],
      gateway: 'Bandara Zhangjiajie Hehua (DYG)',
      access: 'Terbang ke Zhangjiajie lewat kota besar di Tiongkok, atau ke Changsha lalu kereta cepat ke Zhangjiajie Barat sekitar 3 jam. Dari kota ke gerbang taman nasional sekitar 1 jam.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit di kota besar Tiongkok, total sekitar 9–12 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2700000 },
      highlights: [
        { title: 'Yuanjiajie', text: 'Area pilar batu paling terkenal, termasuk "Gunung Halleluya".' },
        { title: 'Lift Bailong', text: 'Lift kaca di sisi tebing setinggi lebih dari 300 meter.' },
        { title: 'Gunung Tianmen', text: 'Kereta gantung panjang, jalan kaca di tebing, dan 999 anak tangga ke Gerbang Surga.' },
        { title: 'Sungai Jinbian', text: 'Jalan setapak datar di dasar lembah di antara pilar batu.' }
      ],
      itinerary: [
        'Tiba di Zhangjiajie, menuju Desa Wulingyuan.',
        'Taman nasional: Sungai Jinbian, Lift Bailong, Yuanjiajie.',
        'Taman nasional: Tianzi Shan dan sisi lain yang belum dikunjungi.',
        'Gunung Tianmen, lalu pulang.'
      ],
      tips: [
        'Tiket taman nasional berlaku beberapa hari; menginap di Wulingyuan agar bisa masuk pagi.',
        'Datang di hari kerja dan pagi hari untuk menghindari antrean shuttle.',
        'Pasang Alipay atau WeChat Pay dan siapkan aplikasi peta lokal.'
      ],
      photo: { path: '7/77/1_tianzishan_wulingyuan_zhangjiajie_2012.jpg', w: 8841, by: 'chensiyuan', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'karst', palette: ['#c4d4dc', '#eef2f0', '#fff4dc', '#7f9a84', '#55745c', '#34503c', '#8fae9a'], sun: [300, 60] }
    },
    {
      id: 'shanghai',
      name: 'Shanghai',
      place: 'Tiongkok Timur',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [31.2397, 121.4998],
      categories: ['kota', 'budaya'],
      tagline: 'Tepi sungai kolonial di satu sisi, gedung pencakar langit futuristis di sisi lain.',
      summary: 'Shanghai adalah kota terbesar Tiongkok dan pusat bisnisnya. Dari The Bund, deretan gedung kolonial di tepi Sungai Huangpu, terlihat menara-menara Lujiazui yang berlampu di seberang. Di antaranya ada Taman Yu bergaya klasik, gang-gang shikumen di Tianzifang, dan kawasan Konsesi Prancis yang teduh. Kota air Zhujiajiao bisa dicapai dalam satu jam.',
      bestTime: 'April–Mei, Oktober–November',
      bestTimeNote: 'Sejuk dan cerah. Juni–Juli musim hujan plum; Juli–Agustus panas dan lembap; musim dingin dingin dan lembap.',
      days: [3, 4],
      gateway: 'Bandara Pudong (PVG) atau Hongqiao (SHA)',
      access: 'Kereta Maglev dari Pudong ke Longyang Road sekitar 8 menit, lalu subway. Subway Shanghai sangat luas; bayar dengan Alipay atau kartu transportasi.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Sekitar 6 jam penerbangan langsung',
      cost: { hemat: 750000, sedang: 1600000, nyaman: 4000000 },
      highlights: [
        { title: 'The Bund', text: 'Promenade tepi sungai dengan gedung kolonial dan pemandangan Lujiazui di malam hari.' },
        { title: 'Shanghai Tower', text: 'Salah satu gedung tertinggi di dunia dengan dek pandang di lantai 118.' },
        { title: 'Taman Yu', text: 'Taman klasik Dinasti Ming dengan paviliun, kolam, dan bazar di sekitarnya.' },
        { title: 'Zhujiajiao', text: 'Kota air kuno dengan jembatan batu dan perahu dayung.' }
      ],
      itinerary: [
        'Tiba, malam di The Bund.',
        'Taman Yu, Kota Tua, lalu Lujiazui dan Shanghai Tower saat senja.',
        'Konsesi Prancis, Tianzifang, dan Jalan Nanjing.',
        'Perjalanan setengah hari ke Zhujiajiao, lalu pulang.'
      ],
      tips: [
        'Pasang Alipay atau WeChat Pay dan hubungkan kartu internasional sebelum berangkat; banyak tempat tidak menerima tunai.',
        'Google, WhatsApp, dan Instagram diblokir; siapkan eSIM roaming atau aplikasi alternatif.',
        'Pakai aplikasi peta lokal seperti Amap; Google Maps kurang akurat di Tiongkok.'
      ],
      photo: { path: '6/6b/Shanghai%2C_China_%28Unsplash_kDpUZy7PaXM%29.jpg', w: 5669, by: 'Adam Morse', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#c9b8c6', '#ece2e6', '#fff2e4', '#a6a8b8', '#525a73', '#323a50', '#7a8aa6'], sun: [300, 64], water: true }
    },
    {
      id: 'xian',
      name: 'Xi’an',
      place: 'Shaanxi, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [34.2658, 108.9541],
      categories: ['budaya', 'kota'],
      tagline: 'Pasukan Terakota, tembok kota kuno, dan ujung timur Jalur Sutra.',
      summary: 'Xi’an adalah ibu kota Tiongkok selama lebih dari sepuluh dinasti dan titik awal Jalur Sutra. Ribuan patung Pasukan Terakota menjaga makam kaisar pertama di luar kota, tembok kota Dinasti Ming yang utuh bisa dikelilingi dengan sepeda, dan Kawasan Muslim di dekat Menara Lonceng penuh jajanan halal dan masjid tua bergaya Tiongkok.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Sejuk dan kering. Musim panas panas; musim dingin dingin dan kadang berpolusi.',
      days: [2, 3],
      gateway: 'Bandara Xianyang, Xi’an (XIY)',
      access: 'Kereta cepat dari Beijing sekitar 4,5–6 jam. Bus 306 dari Stasiun Xi’an ke Pasukan Terakota sekitar 1 jam. Subway menghubungkan bandara dan pusat kota.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat kota besar Tiongkok, total sekitar 9–12 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Pasukan Terakota', text: 'Ribuan prajurit tanah liat seukuran manusia di tiga lubang penggalian.' },
        { title: 'Tembok kota Xi’an', text: 'Tembok sepanjang 14 km yang bisa dikelilingi dengan sepeda sewaan.' },
        { title: 'Kawasan Muslim', text: 'Jalan jajanan halal dengan roujiamo, biangbiang mian, dan sate kambing.' },
        { title: 'Masjid Agung Xi’an', text: 'Masjid berusia lebih dari seribu tahun dengan arsitektur kuil Tiongkok.' }
      ],
      itinerary: [
        'Tiba, malam di Kawasan Muslim dan Menara Lonceng.',
        'Pasukan Terakota seharian.',
        'Bersepeda di tembok kota, Pagoda Angsa Liar Besar, lalu lanjut atau pulang.'
      ],
      tips: [
        'Kawasan Muslim adalah tempat paling mudah mencari makanan halal di Tiongkok.',
        'Bawa paspor; tiket objek wisata besar didaftarkan dengan nomor paspor.',
        'Sewa pemandu di Pasukan Terakota agar paham sejarahnya.'
      ],
      photo: { path: '4/43/Qin_Shihuang_Terracotta_Army%2C_Pit_1.jpg', w: 1600, by: 'Gary Todd', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#f0c8a8', '#fbe4d2', '#fff4e4', '#b8a88a', '#8a7a5a', '#5a4632', '#d9b27a'], sun: [80, 64], torii: false }
    },
    {
      id: 'guilin-yangshuo',
      name: 'Guilin & Yangshuo',
      place: 'Guangxi, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [24.7781, 110.4966],
      categories: ['gunung', 'budaya'],
      tagline: 'Bukit kapur seperti lukisan tinta di sepanjang Sungai Li.',
      summary: 'Pemandangan di sekitar Guilin adalah gambaran Tiongkok klasik: ratusan bukit kapur runcing berdiri di sepanjang Sungai Li dan sawah hijau. Kapal menyusuri sungai dari Guilin ke Yangshuo, kota kecil yang santai dengan rakit bambu di Sungai Yulong, jalur sepeda di antara bukit, dan pertunjukan cahaya di atas air.',
      bestTime: 'April–Oktober',
      bestTimeNote: 'Hijau dan sungai berair cukup. Mei–Agustus hujan dan lembap; September–Oktober paling nyaman.',
      days: [3, 4],
      gateway: 'Bandara Guilin Liangjiang (KWL)',
      access: 'Kereta cepat dari Guangzhou ke Guilin sekitar 2,5–3 jam. Kapal Sungai Li dari Guilin ke Yangshuo sekitar 4 jam; bus atau kereta cepat juga tersedia.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat Guangzhou atau kota lain, total sekitar 8–11 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Kapal Sungai Li', text: 'Menyusuri sungai di antara bukit kapur, termasuk pemandangan di uang kertas 20 yuan.' },
        { title: 'Rakit bambu Sungai Yulong', text: 'Rakit yang didayung pelan melewati sawah dan jembatan batu.' },
        { title: 'Sawah terasering Longji', text: 'Terasering "Punggung Naga" di pegunungan utara Guilin.' },
        { title: 'Puncak Xianggong', text: 'Titik pandang matahari terbit di atas lekukan Sungai Li.' }
      ],
      itinerary: [
        'Tiba di Guilin, Bukit Belalai Gajah dan Danau Dua Sungai saat malam.',
        'Kapal Sungai Li ke Yangshuo, sore di West Street.',
        'Bersepeda dan rakit bambu Sungai Yulong.',
        'Sawah Longji atau Puncak Xianggong, lalu pulang.'
      ],
      tips: [
        'Pesan kapal Sungai Li lewat agen atau hotel; tiket resmi terbatas.',
        'Musim libur nasional Tiongkok (awal Mei dan awal Oktober) sangat ramai.',
        'Sewa skuter listrik di Yangshuo untuk menjelajah desa-desa sekitar.'
      ],
      photo: { path: '8/8c/Li_River_cruise_from_Guilin_to_Yangshuo.JPG', w: 3648, by: 'Flora-Victoria', license: 'CC0' },
      scene: { type: 'karst', palette: ['#a9cbd6', '#e6f0ee', '#fff6e0', '#5f8a6a', '#3f6a4a', '#2a4a32', '#5fa8a0'], sun: [300, 56] }
    },
    {
      id: 'chengdu',
      name: 'Chengdu',
      place: 'Sichuan, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [30.6586, 104.0647],
      categories: ['satwa', 'kota', 'budaya'],
      tagline: 'Panda raksasa, hotpot pedas, dan kedai teh yang santai.',
      summary: 'Chengdu adalah ibu kota Sichuan yang santai dan terkenal dengan makanannya yang pedas menggigit. Pusat Penangkaran Panda Raksasa di pinggir kota adalah tempat terbaik melihat panda, dan kedai teh di Taman Rakyat penuh warga bermain mahjong. Patung Buddha Raksasa Leshan, yang terbesar di dunia, bisa dikunjungi dalam sehari.',
      bestTime: 'Maret–Juni, September–November',
      bestTimeNote: 'Sejuk dan nyaman. Musim panas panas dan lembap; langit Chengdu sering berawan sepanjang tahun.',
      days: [3, 4],
      gateway: 'Bandara Tianfu, Chengdu (TFU)',
      access: 'Subway dari Bandara Tianfu ke pusat kota sekitar 50 menit. Pusat panda sekitar 40 menit dari pusat kota. Kereta cepat ke Leshan sekitar 1 jam.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit, total sekitar 8–11 jam',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Pusat Penangkaran Panda Raksasa', text: 'Panda dewasa dan anak panda di kandang berhutan bambu, paling aktif di pagi hari.' },
        { title: 'Buddha Raksasa Leshan', text: 'Patung Buddha setinggi 71 meter yang dipahat di tebing sungai.' },
        { title: 'Hotpot Sichuan', text: 'Kuah merah berlada sichuan yang membuat lidah kebas.' },
        { title: 'Jalan Jinli dan Kuanzhai Xiangzi', text: 'Gang-gang tua dengan jajanan dan rumah teh.' }
      ],
      itinerary: [
        'Tiba, malam di Kuanzhai Xiangzi.',
        'Pusat panda pagi-pagi, sore di kedai teh Taman Rakyat.',
        'Perjalanan sehari ke Buddha Raksasa Leshan.',
        'Kuil Wenshu dan Jalan Jinli, lalu pulang.'
      ],
      tips: [
        'Datang ke pusat panda saat buka; panda tidur sepanjang siang.',
        'Minta "wei la" (sedikit pedas) bila tidak tahan pedas Sichuan.',
        'Chengdu juga gerbang ke Jiuzhaigou dan wilayah Tibet di Sichuan barat.'
      ],
      photo: { path: '8/82/Chengdu_Panda_Breeding_Research_Center%2C_Chengdu%2C_China_%28Unsplash%29.jpg', w: 4000, by: 'Chester Ho', license: 'CC0' },
      scene: { type: 'hutan', palette: ['#b9c7c6', '#e6ece8', '#f6f2e4', '#7f9a5a', '#5f7a3a', '#3a5a2a', '#9aa86a'], sun: [80, 56] }
    },
    {
      id: 'jiuzhaigou',
      name: 'Jiuzhaigou',
      place: 'Sichuan, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [33.2600, 103.9186],
      categories: ['danau', 'gunung'],
      tagline: 'Danau toska sejernih kaca dan air terjun bertingkat di lembah pegunungan.',
      summary: 'Lembah Jiuzhaigou di pegunungan Sichuan utara adalah Situs Warisan Dunia dengan danau-danau berwarna toska, biru, dan hijau yang sangat jernih hingga batang pohon di dasarnya terlihat. Air terjun Nuorilang dan Pearl Shoal mengalir di antara hutan, dan desa-desa Tibet dengan bendera doa tersebar di lembah. Di dekatnya, Huanglong punya kolam-kolam travertin keemasan.',
      bestTime: 'September–Oktober',
      bestTimeNote: 'Daun gugur membuat danau semakin berwarna. Musim panas hijau dan ramai; musim dingin sepi dan sebagian danau membeku.',
      days: [2, 3],
      gateway: 'Bandara Jiuzhai Huanglong (JZH)',
      access: 'Kereta cepat dari Chengdu ke Stasiun Huanglong Jiuzhai sekitar 1,5–2 jam, lalu bus ke pintu masuk. Di dalam taman, bus taman menghubungkan semua danau.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat Chengdu, total sekitar 10–14 jam',
      cost: { hemat: 800000, sedang: 1600000, nyaman: 3500000 },
      highlights: [
        { title: 'Danau Lima Bunga', text: 'Danau berwarna toska dan hijau dengan batang pohon di dasarnya.' },
        { title: 'Air Terjun Nuorilang', text: 'Air terjun lebar yang mengalir di antara pepohonan.' },
        { title: 'Pearl Shoal', text: 'Air yang mengalir di atas batu dangkal seperti butiran mutiara.' },
        { title: 'Huanglong', text: 'Kolam travertin keemasan bertingkat di bawah puncak bersalju.' }
      ],
      itinerary: [
        'Kereta dari Chengdu, sore tiba di desa Jiuzhaigou.',
        'Taman Jiuzhaigou seharian dari atas ke bawah.',
        'Huanglong, lalu kembali ke Chengdu.'
      ],
      tips: [
        'Jumlah pengunjung per hari dibatasi; beli tiket daring lebih dulu.',
        'Ketinggian sekitar 2.000–3.000 m; Huanglong lebih tinggi, jadi berjalanlah pelan.',
        'Naik bus ke danau paling atas lalu berjalan turun.'
      ],
      photo: { path: '7/7d/Five_color_pond_Jiuzhaigou.jpg', w: 5696, by: 'Benjamin Ceci', license: 'Domain publik' },
      scene: { type: 'danau', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#5f7a5a', '#c9863a', '#3a5236', '#2fb8b0'], sun: [300, 50] }
    },
    {
      id: 'huangshan',
      name: 'Huangshan',
      place: 'Anhui, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [30.1327, 118.1665],
      categories: ['gunung', 'budaya'],
      tagline: 'Puncak granit di atas lautan awan, pinus yang berpilin, dan desa Hui yang tenang.',
      summary: 'Huangshan, Gunung Kuning, adalah pegunungan granit yang menginspirasi lukisan dan puisi Tiongkok selama berabad-abad. Puncak-puncaknya menembus lautan awan, pinus-pinus berpilin tumbuh dari celah batu, dan tangga batu ribuan anak menghubungkan titik-titik pandang. Di kakinya, desa Hongcun dan Xidi punya rumah bergaya Hui dengan dinding putih dan atap hitam.',
      bestTime: 'April–Mei, September–November',
      bestTimeNote: 'Lautan awan paling sering muncul setelah hujan. Musim dingin bersalju dan cantik, tetapi dingin.',
      days: [2, 3],
      gateway: 'Bandara Huangshan Tunxi (TXN)',
      access: 'Kereta cepat dari Shanghai ke Huangshan North sekitar 3 jam, atau dari Hangzhou sekitar 1,5 jam. Bus ke kaki gunung, lalu kereta gantung ke atas.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Langsung ke Shanghai lalu kereta cepat, total sekitar 10–12 jam',
      cost: { hemat: 700000, sedang: 1500000, nyaman: 3200000 },
      highlights: [
        { title: 'Lautan awan', text: 'Puncak-puncak granit menyembul di atas awan saat matahari terbit.' },
        { title: 'Ngarai Xihai', text: 'Jalur tangga batu di tebing curam dengan pemandangan dalam.' },
        { title: 'Pinus Penyambut Tamu', text: 'Pohon pinus berusia ratusan tahun yang menjadi simbol gunung ini.' },
        { title: 'Desa Hongcun', text: 'Desa Hui dengan kolam bulan sabit dan rumah bercermin di air.' }
      ],
      itinerary: [
        'Kereta ke Huangshan, sore di Desa Hongcun.',
        'Kereta gantung ke atas, jalur puncak, menginap di hotel gunung.',
        'Matahari terbit, Ngarai Xihai, turun dan kembali ke Shanghai atau Hangzhou.'
      ],
      tips: [
        'Menginap di atas gunung untuk melihat matahari terbit; pesan jauh hari.',
        'Bawa barang seringan mungkin; semua perjalanan di atas lewat tangga.',
        'Hotel dan makanan di atas gunung jauh lebih mahal karena diangkut dengan tenaga manusia.'
      ],
      photo: { path: '9/90/Mount_Huangshan_%2820241002_~_Image_2%29.jpg', w: 4624, by: 'Fumikas Sagisavas', license: 'CC0' },
      scene: { type: 'karst', palette: ['#c9d2da', '#eef2f4', '#fff6ea', '#7f8a86', '#5f6a66', '#3a4a42', '#e8eef2'], sun: [80, 50] }
    },
    {
      id: 'hangzhou',
      name: 'Hangzhou',
      place: 'Zhejiang, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [30.2460, 120.1500],
      categories: ['danau', 'budaya', 'kota'],
      tagline: 'Danau Barat yang puitis, pagoda di bukit, dan kebun teh Longjing.',
      summary: 'Hangzhou disebut salah satu kota terindah di Tiongkok karena Danau Barat, danau tenang yang dikelilingi bukit, pagoda, taman, dan tanggul berjalur pohon willow. Kuil Lingyin menyimpan pahatan Buddha di tebing batu, dan di perbukitan sekitar kota tumbuh kebun teh hijau Longjing yang terkenal.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Bunga persik dan willow di musim semi; osmanthus harum di bulan September. Musim panas panas dan lembap.',
      days: [2, 3],
      gateway: 'Bandara Xiaoshan, Hangzhou (HGH)',
      access: 'Kereta cepat dari Shanghai sekitar 1 jam. Subway dan sepeda sewaan cukup untuk keliling Danau Barat.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Langsung ke Shanghai lalu kereta cepat, atau transit; total sekitar 8–10 jam',
      cost: { hemat: 650000, sedang: 1400000, nyaman: 3200000 },
      highlights: [
        { title: 'Danau Barat', text: 'Bersepeda di tanggul Su dan Bai, lalu naik perahu ke pulau di tengah danau.' },
        { title: 'Kuil Lingyin', text: 'Salah satu kuil Buddha terbesar di Tiongkok dengan pahatan batu di gua.' },
        { title: 'Desa teh Longjing', text: 'Kebun teh hijau di lereng bukit, tempat mencicipi teh segar.' },
        { title: 'Pagoda Leifeng', text: 'Pagoda di tepi danau dengan pemandangan matahari terbenam.' }
      ],
      itinerary: [
        'Kereta dari Shanghai, bersepeda di Danau Barat, senja di Pagoda Leifeng.',
        'Kuil Lingyin dan desa teh Longjing.',
        'Jalan Hefang dan Museum Teh, lalu lanjut ke Huangshan atau kembali.'
      ],
      tips: [
        'Hindari akhir pekan dan libur nasional; tepi danau sangat padat.',
        'Sepeda sewaan bisa dibuka lewat Alipay.',
        'Teh Longjing asli mahal; beli langsung dari petani di desa teh.'
      ],
      photo: { path: '8/87/2014.11.21.124710_Pagoda_Xihu_Hangzhou.jpg', w: 2736, by: 'Hermann Luyken', license: 'CC0' },
      scene: { type: 'pagoda', palette: ['#c9d6d2', '#eef2ee', '#fff6ea', '#8fa39a', '#6f8a7a', '#4a4240', '#a9c99a'], sun: [300, 64], torii: false }
    },
    {
      id: 'suzhou',
      name: 'Suzhou',
      place: 'Jiangsu, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [31.3236, 120.6280],
      categories: ['budaya', 'kota'],
      tagline: 'Taman klasik, kanal berjembatan batu, dan sutra, setengah jam dari Shanghai.',
      summary: 'Suzhou dijuluki Venesia dari Timur karena kanal-kanalnya, dan taman-taman klasiknya adalah Situs Warisan Dunia. Taman Pengurus Sederhana dan Taman Tinggal dirancang dengan kolam, batu, dan paviliun seperti lukisan tiga dimensi. Jalan Pingjiang dan Shantang menyusuri kanal tua dengan rumah putih beratap hitam, dan kota air Tongli serta Zhouzhuang ada di sekitarnya.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Taman paling indah di musim semi dan gugur. Musim panas panas dan lembap.',
      days: [1, 2],
      gateway: 'Bandara Pudong (PVG) atau Hongqiao (SHA), Shanghai',
      access: 'Kereta cepat dari Shanghai Hongqiao ke Suzhou sekitar 30 menit. Subway dan bus menjangkau taman-taman utama.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Sekitar 6 jam penerbangan langsung ke Shanghai',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Taman Pengurus Sederhana', text: 'Taman klasik terbesar di Suzhou dengan kolam teratai dan paviliun.' },
        { title: 'Jalan Pingjiang', text: 'Gang tepi kanal dengan kedai teh dan pertunjukan opera Kunqu.' },
        { title: 'Museum Suzhou', text: 'Museum rancangan I. M. Pei yang memadukan gaya Suzhou dan modern.' },
        { title: 'Kota air Tongli', text: 'Kota kanal kuno dengan perahu dan jembatan batu.' }
      ],
      itinerary: [
        'Taman Pengurus Sederhana, Museum Suzhou, dan Jalan Pingjiang saat senja.',
        'Taman Jala Nelayan, kota air Tongli, lalu kembali ke Shanghai.'
      ],
      tips: [
        'Beli tiket taman secara daring; jumlah pengunjung dibatasi di musim ramai.',
        'Taman-taman kecil seperti Jala Nelayan lebih tenang di pagi hari.',
        'Suzhou mudah dikunjungi sebagai perjalanan sehari dari Shanghai.'
      ],
      photo: { path: '9/9c/Classical_Gardens_of_Suzhou_pavilion%2C_August_2016.jpg', w: 4208, by: 'Jason Zhang', license: 'CC0' },
      scene: { type: 'kota', palette: ['#c9d6d2', '#eef2ee', '#fff6ea', '#9fb0a8', '#7f8f88', '#3a3a3a', '#7fa8b0'], sun: [80, 60], calm: true }
    },
    {
      id: 'lijiang-dali',
      name: 'Lijiang & Dali',
      place: 'Yunnan, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [26.8721, 100.2340],
      categories: ['budaya', 'gunung', 'danau'],
      tagline: 'Kota tua di kaki gunung bersalju, danau Erhai, dan budaya Naxi serta Bai.',
      summary: 'Yunnan adalah provinsi pegunungan di barat daya Tiongkok dengan banyak suku minoritas. Kota Tua Lijiang, Situs Warisan Dunia, punya kanal dan rumah kayu suku Naxi di bawah Gunung Salju Naga Giok. Dali, beberapa jam ke selatan, adalah kota tua suku Bai di tepi Danau Erhai dengan tiga pagoda putih, dan Ngarai Lompatan Harimau adalah salah satu jalur pendakian terindah di Tiongkok.',
      bestTime: 'Maret–Mei, September–November',
      bestTimeNote: 'Cerah dan sejuk. Juni–Agustus musim hujan; musim dingin cerah tapi dingin di malam hari.',
      days: [4, 6],
      gateway: 'Bandara Lijiang Sanyi (LJG) atau Kunming Changshui (KMG)',
      access: 'Kereta cepat dari Kunming ke Dali sekitar 2 jam dan ke Lijiang sekitar 3 jam. Dali–Lijiang sekitar 1,5 jam dengan kereta. Ngarai Lompatan Harimau sekitar 2 jam dari Lijiang.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat Kunming, total sekitar 8–12 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Kota Tua Lijiang', text: 'Gang batu, kanal, dan rumah kayu Naxi, ramai di malam hari.' },
        { title: 'Gunung Salju Naga Giok', text: 'Kereta gantung ke ketinggian sekitar 4.500 m dengan gletser.' },
        { title: 'Danau Erhai', text: 'Bersepeda di tepi danau dan desa-desa Bai di Dali.' },
        { title: 'Ngarai Lompatan Harimau', text: 'Jalur pendakian dua hari di tebing di atas Sungai Jinsha.' }
      ],
      itinerary: [
        'Tiba di Dali, Kota Tua dan Tiga Pagoda.',
        'Bersepeda di tepi Danau Erhai dan Desa Xizhou.',
        'Kereta ke Lijiang, Kota Tua saat malam.',
        'Gunung Salju Naga Giok dan Lembah Bulan Biru.',
        'Ngarai Lompatan Harimau atau Desa Baisha, lalu pulang.'
      ],
      tips: [
        'Ketinggian Lijiang sekitar 2.400 m dan gunung saljunya jauh lebih tinggi; istirahat cukup di hari pertama.',
        'Tiket kereta gantung gunung salju terbatas; pesan lebih dulu.',
        'Kota tua Lijiang sangat komersial; Shuhe dan Baisha di dekatnya lebih tenang.'
      ],
      photo: { path: 'c/c2/Yulong_Xueshan_05.JPG', w: 3328, by: 'Brücke-Osteuropa', license: 'Domain publik' },
      scene: { type: 'kota', palette: ['#9fc3e2', '#e2eef4', '#fff3dc', '#e8eef4', '#6f8a6a', '#3a3a3a', '#4fa8b0'], sun: [80, 56], calm: true }
    },
    {
      id: 'chongqing',
      name: 'Chongqing',
      place: 'Tiongkok Barat Daya',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [29.5630, 106.5772],
      categories: ['kota'],
      tagline: 'Kota gunung berlapis-lapis, kereta menembus gedung, dan hotpot paling pedas.',
      summary: 'Chongqing adalah kota raksasa yang dibangun di perbukitan di pertemuan Sungai Yangtze dan Jialing, sehingga jalan, jembatan, dan gedungnya bertumpuk-tumpuk. Kereta monorel Liziba menembus sebuah gedung apartemen, Hongyadong menyala seperti istana di tebing pada malam hari, dan kapal pesiar Tiga Ngarai Yangtze berangkat dari sini.',
      bestTime: 'Maret–Mei, Oktober–November',
      bestTimeNote: 'Sejuk. Musim panas sangat panas, Chongqing termasuk "kota tungku" Tiongkok; musim dingin berkabut.',
      days: [2, 3],
      gateway: 'Bandara Jiangbei, Chongqing (CKG)',
      access: 'Subway dari bandara ke pusat kota sekitar 45 menit. Kereta cepat dari Chengdu sekitar 1–1,5 jam.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit, total sekitar 8–11 jam',
      cost: { hemat: 550000, sedang: 1200000, nyaman: 2800000 },
      highlights: [
        { title: 'Hongyadong', text: 'Kompleks rumah panggung bertingkat di tebing yang berlampu emas di malam hari.' },
        { title: 'Stasiun Liziba', text: 'Monorel yang melintas menembus gedung apartemen.' },
        { title: 'Kereta gantung Sungai Yangtze', text: 'Kereta gantung tua melintasi sungai di tengah kota.' },
        { title: 'Kapal Tiga Ngarai', text: 'Pelayaran beberapa hari di Sungai Yangtze menuju Bendungan Tiga Ngarai.' }
      ],
      itinerary: [
        'Tiba, malam di Hongyadong dan Jiefangbei.',
        'Liziba, kereta gantung Yangtze, dan Ciqikou.',
        'Perjalanan sehari ke Wulong Karst atau mulai pelayaran Tiga Ngarai.'
      ],
      tips: [
        'Aplikasi peta kesulitan menentukan lantai di kota bertingkat ini; tanyakan arah bila bingung.',
        'Hotpot Chongqing lebih pedas daripada Chengdu; pesan kuah setengah pedas.',
        'Banyak tangga; pakai sepatu nyaman.'
      ],
      photo: { path: '9/9c/Chongqing%2C_China.jpg', w: 3936, by: 'Ming Chen', license: 'CC0' },
      scene: { type: 'skyline', palette: ['#c9b8a8', '#ece2d6', '#ffe8c4', '#a69a8a', '#5a5248', '#3a342e', '#8a7a5a'], sun: [80, 56], water: true }
    },
    {
      id: 'harbin',
      name: 'Harbin',
      place: 'Heilongjiang, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [45.7731, 126.6167],
      categories: ['kota', 'budaya'],
      tagline: 'Festival patung es raksasa dan arsitektur Rusia di kota beku.',
      summary: 'Harbin di timur laut Tiongkok terkenal dengan Festival Es dan Salju setiap musim dingin, ketika istana dan patung es raksasa berlampu warna-warni dibangun dari balok es Sungai Songhua. Kota ini juga punya jejak Rusia yang kuat, seperti Katedral Saint Sophia berkubah hijau dan Jalan Zhongyang berbatu dengan bangunan bergaya Eropa.',
      bestTime: 'Desember–Februari',
      bestTimeNote: 'Festival Es biasanya dibuka awal Januari. Suhu bisa turun hingga -25°C. Musim panas sejuk dan ada festival musik.',
      days: [3, 4],
      gateway: 'Bandara Taiping, Harbin (HRB)',
      access: 'Kereta cepat dari Beijing sekitar 5–6 jam. Bus bandara dan subway ke pusat kota.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat Beijing atau kota lain, total sekitar 10–13 jam',
      cost: { hemat: 650000, sedang: 1400000, nyaman: 3200000 },
      highlights: [
        { title: 'Dunia Es dan Salju Harbin', text: 'Istana es raksasa berlampu dengan perosotan es, paling indah di malam hari.' },
        { title: 'Pameran Patung Salju Pulau Matahari', text: 'Patung-patung salju raksasa karya seniman dunia.' },
        { title: 'Katedral Saint Sophia', text: 'Gereja Ortodoks Rusia berkubah hijau di tengah kota.' },
        { title: 'Jalan Zhongyang', text: 'Jalan berbatu dengan bangunan Eropa dan es loli Modern yang terkenal.' }
      ],
      itinerary: [
        'Tiba, Jalan Zhongyang dan Katedral Saint Sophia.',
        'Pulau Matahari siang, Dunia Es dan Salju saat malam.',
        'Taman Harimau Siberia dan Sungai Songhua yang membeku.',
        'Pulang.'
      ],
      tips: [
        'Pakaian musim dingin sangat penting: jaket tebal, lapisan dalam termal, topi, sarung tangan, dan sepatu bot.',
        'Baterai ponsel cepat habis dalam dingin; bawa power bank di saku dalam.',
        'Pesan hotel jauh hari untuk musim festival.'
      ],
      photo: { path: 'b/b7/Snow_and_Ice_World_festival_in_Harbin%2C_China_%283237641193%29.jpg', w: 2622, by: 'Rincewind42 from China', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      scene: { type: 'skyline', palette: ['#b9c7d6', '#e8eef4', '#f6f2ea', '#d6dde4', '#7f8a99', '#4f5a6a', '#9fb2c6'], sun: [80, 60] }
    },
    {
      id: 'lhasa',
      name: 'Lhasa',
      place: 'Tibet, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [29.6578, 91.1170],
      categories: ['budaya', 'gunung'],
      tagline: 'Istana Potala di atap dunia dan kuil-kuil Buddha Tibet yang hidup.',
      summary: 'Lhasa berada di ketinggian 3.650 m dan menjadi pusat budaya dan agama Tibet. Istana Potala berwarna putih dan merah menjulang di atas kota, Kuil Jokhang dikelilingi peziarah yang berjalan memutar sambil memutar roda doa, dan biara Sera serta Drepung masih ramai dengan biksu. Danau Yamdrok yang biru toska ada beberapa jam dari kota.',
      bestTime: 'April–Juni, September–Oktober',
      bestTimeNote: 'Cerah dan tidak terlalu dingin. Juli–Agustus hujan sesekali; Tibet kadang ditutup bagi wisatawan asing sekitar Maret.',
      days: [4, 6],
      gateway: 'Bandara Lhasa Gonggar (LXA)',
      access: 'Terbang dari Chengdu sekitar 2 jam, atau kereta Qinghai–Tibet dari Xining sekitar 21 jam. Wisatawan asing wajib ikut tur berpemandu berizin.',
      visa: 'Perlu visa Tiongkok dan Izin Masuk Tibet yang hanya bisa diurus agen tur berlisensi. Bebas visa transit tidak berlaku untuk Tibet. Cek aturan terbaru.',
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat Chengdu atau kota lain, total sekitar 11–15 jam',
      cost: { hemat: 1500000, sedang: 2500000, nyaman: 5000000 },
      highlights: [
        { title: 'Istana Potala', text: 'Bekas istana Dalai Lama dengan ratusan ruangan di atas bukit.' },
        { title: 'Kuil Jokhang dan Barkhor', text: 'Kuil paling suci di Tibet, dikelilingi jalur ziarah dan pasar.' },
        { title: 'Biara Sera', text: 'Debat filsafat para biksu di halaman biara setiap sore.' },
        { title: 'Danau Yamdrok', text: 'Danau suci berwarna toska di antara pegunungan.' }
      ],
      itinerary: [
        'Tiba dan beristirahat untuk menyesuaikan diri dengan ketinggian.',
        'Kuil Jokhang dan Barkhor.',
        'Istana Potala.',
        'Biara Sera dan Drepung.',
        'Perjalanan sehari ke Danau Yamdrok, lalu pulang.'
      ],
      tips: [
        'Penyakit ketinggian umum terjadi; jangan berolahraga berat di dua hari pertama dan banyak minum air.',
        'Izin Tibet perlu diurus beberapa minggu sebelumnya lewat agen; rencana harus mengikuti tur.',
        'Berjalan searah jarum jam di sekitar kuil dan stupa, seperti para peziarah.'
      ],
      photo: { path: '9/91/Lhassa_Potala.jpg', w: 4384, by: 'Royonx', license: 'CC0' },
      scene: { type: 'himalaya', palette: ['#8ec3ea', '#e1f0f8', '#fff6df', '#e9eef3', '#b8a88a', '#8a5a3a', '#c9a46a'], sun: [80, 50] }
    },
    {
      id: 'dunhuang',
      name: 'Dunhuang',
      place: 'Gansu, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [40.1421, 94.6620],
      categories: ['gurun', 'budaya'],
      tagline: 'Gua-gua Buddha penuh lukisan dan bukit pasir bernyanyi di Jalur Sutra.',
      summary: 'Dunhuang adalah kota oasis di tepi Gurun Gobi yang dulu menjadi persinggahan penting Jalur Sutra. Gua Mogao menyimpan ratusan gua berisi lukisan dinding dan patung Buddha berusia lebih dari seribu tahun, sementara bukit pasir Mingsha menjulang di pinggir kota dengan Danau Bulan Sabit di tengahnya. Di dekatnya, bukit warna-warni Danxia Zhangye menjadi tujuan lanjutan.',
      bestTime: 'Mei–Juni, September–Oktober',
      bestTimeNote: 'Hangat di siang hari dan sejuk di malam hari. Juli–Agustus sangat panas; musim dingin dingin dan kering.',
      days: [2, 3],
      gateway: 'Bandara Dunhuang Mogao (DNH)',
      access: 'Kereta cepat dari Lanzhou sekitar 6–7 jam, atau terbang dari Xi’an dan Beijing. Bus atau taksi ke Gua Mogao dan Mingsha.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Transit lewat Xi’an atau Beijing, total sekitar 11–15 jam',
      cost: { hemat: 650000, sedang: 1400000, nyaman: 3200000 },
      highlights: [
        { title: 'Gua Mogao', text: 'Gua-gua Buddha dengan lukisan dinding dari abad ke-4 hingga ke-14.' },
        { title: 'Bukit Pasir Mingsha', text: 'Bukit pasir tinggi untuk naik unta dan menyaksikan matahari terbenam.' },
        { title: 'Danau Bulan Sabit', text: 'Mata air berbentuk bulan sabit dengan paviliun di tengah gurun.' },
        { title: 'Pasar Malam Shazhou', text: 'Pasar dengan jajanan khas Gansu dan mi daging sapi.' }
      ],
      itinerary: [
        'Tiba, pasar malam Shazhou.',
        'Gua Mogao pagi, sore naik unta di Mingsha hingga matahari terbenam.',
        'Gerbang Yumen dan Yadan, lalu lanjut ke Zhangye atau pulang.'
      ],
      tips: [
        'Tiket Gua Mogao dibatasi dan sering habis di musim ramai; pesan daring jauh hari.',
        'Memotret di dalam gua dilarang.',
        'Gansu punya banyak makanan halal, termasuk mi daging sapi Lanzhou.'
      ],
      photo: { path: '3/3f/Dunhuang_Mogao_Ku_2013.12.31_12-30-18.jpg', w: 5472, by: 'Zhangzhugang', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      scene: { type: 'gurun', palette: ['#9cc4e2', '#e4eff6', '#fff2d8', '#e2b47a', '#c98f52', '#a06a3a', '#d9a46a'], sun: [300, 56] }
    },
    {
      id: 'xiamen',
      name: 'Xiamen & Gulangyu',
      place: 'Fujian, Tiongkok',
      country: 'Tiongkok',
      region: 'asia-timur',
      coords: [24.4475, 118.0653],
      categories: ['kota', 'pantai', 'budaya'],
      tagline: 'Pulau tanpa mobil dengan vila kolonial, dan rumah tanah tulou yang bundar.',
      summary: 'Xiamen adalah kota pesisir yang hijau dan santai di selatan Tiongkok, dengan banyak keluarga Tionghoa Indonesia berakar dari wilayah Fujian ini. Pulau Gulangyu, lima menit dengan feri, bebas mobil dan penuh vila kolonial, taman, serta museum piano. Di pedalaman Fujian, rumah tanah tulou yang bundar dan raksasa adalah Situs Warisan Dunia.',
      bestTime: 'Oktober–Desember, Maret–Mei',
      bestTimeNote: 'Hangat dan cerah. Juni–September panas dengan risiko topan.',
      days: [3, 4],
      gateway: 'Bandara Gaoqi, Xiamen (XMN)',
      access: 'Ada penerbangan langsung dari Jakarta. Feri ke Gulangyu dari Terminal Feri Internasional Dongdu. Tulou Yongding atau Nanjing sekitar 3 jam dengan bus atau tur.',
      visa: CHINA,
      currency: 'Yuan Tiongkok (CNY)',
      flight: 'Sekitar 4,5–5 jam penerbangan langsung',
      cost: { hemat: 600000, sedang: 1300000, nyaman: 3000000 },
      highlights: [
        { title: 'Pulau Gulangyu', text: 'Pulau bebas mobil dengan vila kolonial, Batu Matahari, dan Taman Shuzhuang.' },
        { title: 'Kuil Nanputuo', text: 'Kuil Buddha di kaki bukit dekat Universitas Xiamen.' },
        { title: 'Tulou Fujian', text: 'Rumah tanah bundar raksasa yang dihuni puluhan keluarga Hakka.' },
        { title: 'Jalan Zengcuo’an', text: 'Desa nelayan yang kini penuh kafe dan jajanan.' }
      ],
      itinerary: [
        'Tiba, Jalan Zhongshan dan tepi laut.',
        'Gulangyu seharian.',
        'Tur sehari ke tulou Fujian.',
        'Kuil Nanputuo dan Zengcuo’an, lalu pulang.'
      ],
      tips: [
        'Feri ke Gulangyu perlu tiket dengan nama dan paspor; pesan daring lebih dulu.',
        'Xiamen termasuk kota paling mudah di Tiongkok bagi wisatawan Indonesia karena ada penerbangan langsung.',
        'Coba lumpia dan sate Xiamen, mirip dengan masakan peranakan di Indonesia.'
      ],
      photo: { path: '8/87/Gulangyu_15.jpg', w: 4000, by: 'H2v5o68z', license: 'CC0' },
      scene: { type: 'pantai', palette: ['#9fc8e6', '#e3eef6', '#fff3dc', '#8fa39a', '#5f8a6a', '#2f5a3a', '#2f8fb8'], sun: [80, 60] }
    }
  ]);
})(typeof module !== 'undefined' && module.exports ? require('../data.js') : this.TRAVEL);
