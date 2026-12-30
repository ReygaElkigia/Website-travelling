# Singgah — Panduan Wisata Nusantara

Website panduan destinasi wisata di Indonesia dan luar negeri. Untuk setiap destinasi ada waktu terbaik berkunjung,
cara ke sana, rencana perjalanan per hari, tips, dan kalkulator perkiraan biaya. Destinasi luar negeri juga
mencantumkan info visa untuk paspor Indonesia, mata uang, dan lama penerbangan dari Jakarta.

Live: https://reygaelkigia.github.io/Website-travelling/

Dibuat dengan HTML, CSS, dan JavaScript biasa — tanpa framework dan tanpa proses build.

## Fitur

- 507 destinasi di 113 negara dan wilayah: 69 di Indonesia, 168 di Asia, 127 di Eropa, 67 di Amerika, 39 di Afrika, dan 37 di Oseania. Negara dengan destinasi terbanyak: Jepang (24), Amerika Serikat (20), Italia, Korea Selatan, Thailand, dan Tiongkok (masing-masing 16), Prancis (15), Malaysia, Australia, Spanyol, dan Vietnam (masing-masing 14), India dan Inggris (masing-masing 12), serta Selandia Baru (11). Termasuk tempat terpencil seperti Teluk Cenderawasih, Asmat, Tanimbar, Svalbard, Kepulauan Faroe, Antartika, dan Upper Mustang
- Foto destinasi dari Wikimedia Commons berlisensi CC0, domain publik, CC BY, atau CC BY-SA, lengkap dengan kredit pemotret
  dan tautan lisensi di halaman detail serta di halaman Kredit foto (`kredit.html`).
  Jika foto gagal dimuat, halaman memakai ilustrasi lanskap SVG sebagai gantinya
- Kartu destinasi bergaya kartu pos: stiker syarat masuk (tanpa paspor, bebas visa, visa saat tiba, visa daring,
  perlu visa, atau cek visa), label kategori berwarna, dan tombol Sekilas yang membalik kartu untuk melihat tempat
  unggulan, waktu terbaik, biaya harian, serta tips dari Lala. Menyimpan destinasi memunculkan animasi dan pesan singkat
- Foto & video di halaman detail: hingga 12 foto. Foto utama dan foto tempat yang jangan dilewatkan tersimpan di data
  situs, jadi langsung tampil. Foto tambahan dicari langsung dari Wikimedia Commons di browser pengunjung (hanya CC0, domain
  publik, CC BY, atau CC BY-SA) dan disimpan 7 hari di perangkat. Tampil sebagai slideshow di atas, galeri, dan penampil
  layar penuh. Video berlisensi bebas dari Commons tampil bila ada yang cocok, dengan tautan pencarian YouTube untuk
  semua destinasi. Nama pembuat dan lisensi tampil di setiap foto dan video
- Maskot Lala, burung layang-layang yang berkedip dan mengepakkan sayap, menjadi logo dan menyapa di panduan
  pemula (animasi mati otomatis bila pengguna memilih gerakan dikurangi)
- Bola dunia "Sejauh mana budgetmu?" di beranda: geser budget dan tempat yang terjangkau dari kota asal menyala di peta.
  Bola bisa diputar, diperbesar, dan dikendalikan dengan keyboard; ketuk satu titik dan Lala terbang ke sana. Sisi malam
  mengikuti waktu sebenarnya. Digambar sendiri dengan WebGL2 (tanpa pustaka), baru dimuat saat bagiannya
  hampir terlihat, dan hanya menggambar saat ada yang bergerak
- Saran pencarian langsung dengan foto dan perkiraan harga (panah atas/bawah dan Enter, tekan / untuk mulai mengetik),
  serta daftar destinasi yang terakhir dibuka
- Foto kartu membesar menjadi foto utama saat destinasi dibuka (View Transitions; browser lama membuka halaman biasa)
- Halaman destinasi: pilih bulan berangkat dari grafik 12 bulan (waktu terbaik dan harga tiket), pita komposisi biaya,
  rencana harian dengan Lala yang mengikuti hari yang sedang dibaca, dan foto di daftar tempat unggulan
- Pencarian (nama tempat, negara, kegiatan) serta filter wilayah, daerah, negara, dan jenis wisata
- Urutkan menurut pilihan, nama, biaya termurah, atau durasi tersingkat
- Filter dan pencarian tersimpan di alamat halaman, jadi hasilnya bisa dibagikan
- Simpan destinasi incaran (disimpan di browser) dan lihat daftarnya lewat menu **Tersimpan**
- Latar beranda berupa foto destinasi yang berbeda setiap hari. Di layar lebar menjadi slideshow 14 foto yang berganti
  tiap 7 detik (bisa dipilih lewat titik di bawahnya),
  berhenti saat pengguna mengisi kotak pencarian
- Beranda untuk pemula: kotak pencarian berlabel (mau ke mana, berangkat dari, budget per orang),
  pilihan suasana berikon, dua deretan rekomendasi (paling hemat dan jauh dari keramaian), ubin foto enam negara dengan
  destinasi terbanyak (negara lain di daftar yang dilipat), lalu semua destinasi, 12 kartu dulu dan sisanya lewat tombol.
  Tiap kartu menampilkan perkiraan total per orang termasuk tiket pesawat termurah, dan filter yang aktif tampil
  sebagai label yang bisa dihapus satu per satu
- Halaman detail punya navigasi isi yang menempel di atas (Ringkasan, Rencana, Biaya, Tiket & hotel, Foto,
  Info lain) dan ringkasan total biaya di bawah layar yang membuka rincian perencana biaya
- Bila bandara utama belum punya harga, harga ke bandara alternatif di teks gateway dipakai (misalnya Kualanamu
  untuk Danau Toba) dengan keterangan bahwa perjalanan lanjutan belum termasuk
- Perencana biaya: pilih lama liburan, jumlah orang, dan gaya (hemat, sedang, nyaman), lalu lihat rincian lengkap:
  tiket pesawat pulang pergi termurah bulan itu dari kota asal, akomodasi per malam, makan, transport lokal, serta tiket
  masuk dan aktivitas. Di HP perencana tampil setelah rencana harian
- Tiket & penginapan: mengikuti rencana di perencana biaya, buka pencarian yang sudah terisi di Google Flights, Skyscanner, Traveloka, tiket.com, Trip.com, Agoda, Booking.com, dan Expedia (khusus luar negeri) untuk tiket pesawat, serta Traveloka, tiket.com, Agoda, Trip.com, Google Hotels, Hotels.com, Expedia, Skyscanner, Booking.com (hotel, guesthouse
  dan homestay, hostel) dan Airbnb untuk penginapan di sekitar titik destinasi (Booking.com, tiket.com, Agoda, Hotels.com, Expedia, dan Skyscanner diurutkan dari harga termurah)
- Harga tiket pesawat termurah (pulang pergi, per orang) untuk bulan yang dipilih, dengan maskapai, jumlah transit,
  dan grafik harga termurah per bulan. Pilih bulan atau tombol **Pakai tanggal ini** untuk memakai tanggal tarif itu.
  Tersedia dari Jakarta, Bandung, Surabaya, Denpasar, Medan, Makassar, Yogyakarta, Balikpapan, dan Batam
- Perkiraan kendaraan lain untuk destinasi di Indonesia yang bisa dicapai lewat darat: kereta api (di Jawa), bus atau travel,
  dan mobil pribadi (bensin, tol, kapal penyeberangan Merak–Bakauheni, Ketapang–Gilimanuk, Padangbai–Lembar). Pilih
  kendaraannya di perencana biaya; kereta atau bus dipakai otomatis bila sekali jalan paling lama 8 jam (misalnya Jakarta ke Bandung)
- Yang jarang dibutuhkan dilipat dan dibuka dengan satu ketukan: situs pemesanan selain tiga teratas, detail penerbangan
  dan harga tiap bulan, video, cara ke sana, visa, tips, dan peta
- Peta interaktif di setiap halaman destinasi (Leaflet dan ubin OpenStreetMap) yang bisa digeser dan diperbesar,
  dengan fasilitas terdekat dari data OpenStreetMap: toilet, air minum, masjid dan musala, ATM dan tukar uang, apotek,
  rumah sakit dan klinik, polisi, serta kantor informasi wisata. Daftar diurutkan dari yang terdekat dengan tengah peta
  atau dengan lokasi pengunjung (tombol **Lokasi saya**), dan tiap tempat punya tautan rute jalan kaki di OpenStreetMap
- Hemat data di HP: foto kartu 500 piksel, latar beranda satu foto diam, foto slideshow dan foto tambahan baru diunduh
  saat dibutuhkan, dan sisi belakang kartu baru dimuat saat kartu dibalik
- Tema terang dan gelap, nyaman di HP maupun komputer, bisa dicetak

## Menjalankan di komputer

Cara paling mudah: buka `index.html` langsung di browser.

Atau jalankan server lokal kecil (butuh Node.js, tanpa install paket apa pun):

```
node tools/serve.js
```

Lalu buka http://localhost:5174

## Menambah destinasi

Destinasi dikelompokkan per wilayah di folder [`js/data/`](js/data/): `indonesia.js`, `asia.js`, `eropa.js`, dan seterusnya.
Negara yang destinasinya banyak punya berkas sendiri, misalnya `jepang.js`, `korea.js`, `tiongkok.js`, `thailand.js`, `vietnam.js`, `malaysia.js`, `prancis.js`, `italia.js`, `spanyol.js`, `inggris.js`, dan `amerika-serikat.js`.
Tambahkan satu objek baru ke daftar `TRAVEL.add([...])` di berkas wilayah atau negaranya:

```js
{
  id: 'nama-tempat',               // dipakai di alamat: destinasi.html?id=nama-tempat (unik, huruf kecil, pakai -)
  name: 'Nama Tempat',
  place: 'Kabupaten, Provinsi',
  region: 'jawa',                  // lihat REGIONS di js/data.js, mis. jawa, asia-tenggara, asia-timur
  categories: ['pantai', 'laut'],  // pantai, laut, gunung, danau, gurun, budaya, kota, satwa
  tagline: 'Satu kalimat pendek.',
  summary: 'Satu paragraf tentang tempat ini.',
  bestTime: 'Mei–September',
  bestTimeNote: 'Alasan singkat.',
  days: [2, 3],                    // durasi ideal: minimal, maksimal
  gateway: 'Bandara terdekat (kode)',
  access: 'Cara ke sana dari bandara atau kota terdekat.',
  cost: { hemat: 300000, sedang: 600000, nyaman: 1300000 }, // per orang per hari, rupiah
  highlights: [{ title: '...', text: '...' }],             // minimal 3
  itinerary: ['Hari 1 ...', 'Hari 2 ...'],
  tips: ['...', '...'],                                    // minimal 2
  coords: [-8.5069, 115.2625],     // lintang, bujur titik pusat peta, sebaiknya kota atau desa utama tempat wisatawan singgah
  zoom: 14,                        // opsional, perbesaran awal peta (3–18, bawaan 14)
  // Wajib untuk destinasi luar negeri:
  country: 'Jepang',
  visa: 'Ketentuan visa untuk paspor Indonesia.',
  currency: 'Yen Jepang (JPY)',
  flight: 'Sekitar 7 jam penerbangan langsung',
  // Foto dari Wikimedia Commons: CC0, domain publik, CC BY, atau CC BY-SA. path = bagian alamat setelah /wikipedia/commons/
  // CC BY dan CC BY-SA wajib punya licenseUrl, misalnya 'https://creativecommons.org/licenses/by-sa/4.0/'
  photo: { path: '9/9e/Nama_berkas.jpg', w: 4032, by: 'Nama pemotret', license: 'CC0' }, // w = lebar asli foto
  // Ilustrasi cadangan bila foto gagal dimuat:
  scene: {
    type: 'pantai',  // pantai, karst, gunung, candi, danau, kawah, kota, rumah, sawah, granit, laut, hutan,
                     // wat, skyline, angkor, pagoda, himalaya, balon, kanal, alpen, toskana,
                     // lisbon, santorini, aurora, fjord, goldengate, canyon, airterjun,
                     // piramida, havana, machupicchu, rio, patagonia, cermin, medina, gurun,
                     // giza, luxor, sabana, virunga, tafel, lagun, baobab
    palette: ['#langitAtas', '#langitBawah', '#matahari', '#jauh', '#tengah', '#dekat', '#air'],
    sun: [300, 60]   // posisi matahari dalam kanvas 400 × 240
  }
}
```

Wilayah baru: tambahkan wilayahnya ke `AREAS` dan daerahnya ke `REGIONS` di [`js/data.js`](js/data.js), buat berkas baru di `js/data/`,
lalu tambahkan nama berkasnya ke daftar `FILES` di [`tools/ringkas.js`](tools/ringkas.js) (urutannya menentukan urutan "Pilihan kami").
Wilayah otomatis muncul di filter begitu punya destinasi.

Destinasi di Indonesia yang bisa dicapai lewat jalan darat (dengan kapal penyeberangan bila perlu) diberi bidang
`island` (`jawa`, `bali`, `lombok`, `sumbawa`, `flores`, `sumatra`, `kalimantan`, `sulawesi`). Pulau kecil yang butuh
kapal lain dibiarkan tanpa `island`. Jarak jalan diperkirakan dari jarak garis lurus × 1,3 (rel × 1,25); tarif per km,
harga Pertalite, tol, dan ongkos kapal ada di bagian atas [`js/darat.js`](js/darat.js) dan sebaiknya diperiksa ulang sesekali.

Browser tidak memuat `js/data/*.js` langsung. Setelah menambah atau mengubah destinasi, buat ulang berkas data ringan:

```
node tools/ringkas.js
```

Perintah ini membuat `js/ringkas.js` (data kartu semua destinasi, dimuat setiap halaman), `data/detail/<id>.json`
(isi lengkap satu destinasi, dimuat halaman destinasi), `data/cari.json` (ringkasan dan tempat unggulan untuk pencarian, dimuat saat kotak cari dipakai),
dan `data/scene.json` (warna ilustrasi cadangan). Tes gagal bila berkas ini belum dibuat ulang.

Foto tempat unggulan ada di `data/unggulan.json`: `{ "id-destinasi": { "Judul tempat": { path, w, by, license, licenseUrl } } }`,
dengan aturan lisensi yang sama seperti foto utama. Judulnya harus sama persis dengan `highlights`, dan setiap tempat wajib punya entri.
Dua bidang tambahan boleh dipakai: `note` untuk keterangan yang tampil di atas foto, wajib diisi bila fotonya bukan persis di tempat itu
(misalnya "Pantai lain di Tioman"), dan `y` (0 sampai 100) untuk bagian foto tegak yang harus tetap terlihat saat dipotong melebar.
Lebar foto minimal 600 piksel. Jalankan `node tools/ringkas.js` setelah mengubahnya.

Peta dasar bola dunia (`data/dunia.json`) dibuat dari Natural Earth (domain publik) dengan [`tools/dunia.js`](tools/dunia.js);
cara pakainya ada di bagian atas berkas itu. Tidak perlu dibuat ulang saat menambah destinasi.

Setiap kali mengubah berkas CSS, JS, atau data, naikkan nomor `?v=` di `index.html`, `destinasi.html`, dan `kredit.html` (semua berkas memakai nomor yang sama, juga berkas JSON yang dimuat belakangan).
Ini memaksa browser pengunjung mengambil versi terbaru, bukan salinan lama dari cache.

Setelah menambah atau mengubah data, jalankan pemeriksaan:

```
node --test tests/
```

## Struktur

| Berkas | Isi |
|---|---|
| `index.html`, `js/home.js` | Halaman depan: daftar, pencarian, filter |
| `destinasi.html`, `js/destinasi.js` | Halaman detail dan perencana biaya |
| `js/data.js` | Daftar wilayah, daerah, jenis wisata, gaya perjalanan |
| `js/data/*.js` | Destinasi per wilayah, atau per negara untuk negara yang destinasinya banyak (sumber; tempat mengubah data) |
| `tools/ringkas.js` | Membuat `js/ringkas.js`, `data/detail/`, `data/cari.json`, dan `data/scene.json` dari `js/data/*.js` |
| `js/scene.js` | Ilustrasi lanskap SVG, dimuat oleh `common.js` hanya bila sebuah foto gagal tampil |
| `js/peta.js` | Peta destinasi dan pencarian fasilitas terdekat (Overpass API) |
| `js/globe.js`, `data/dunia.json` | Bola dunia interaktif di beranda dan peta dasarnya |
| `tools/dunia.js` | Membuat `data/dunia.json` dari Natural Earth |
| `js/pesan.js` | Rencana perjalanan bersama, rincian biaya, harga tiket termurah, tautan tiket dan penginapan |
| `js/darat.js` | Perkiraan kasar kereta, bus, dan mobil pribadi dari kota asal, termasuk kapal penyeberangan |
| `tools/harga.js`, `data/harga/*.json` | Pengambil harga tiket dari Travelpayouts dan hasilnya per kota asal |
| `.github/workflows/harga.yml` | Jadwal harian (03.00 WIB) yang memperbarui `data/harga` |
| `js/common.js` | Tema, penyimpanan di browser, format rupiah |
| `css/style.css` | Semua gaya tampilan |

## Catatan isi

Biaya harian adalah perkiraan kasar per orang, di luar tiket pesawat atau kapal ke daerah tujuan. Perencana membaginya
menurut `split` tiap gaya di `js/data.js` (akomodasi per malam; makan, transport, dan aktivitas per hari).
Harga, jadwal, aturan visa, dan aturan masuk (misalnya kuota naik Candi Borobudur atau biaya masuk Raja Ampat) bisa berubah,
jadi selalu cek informasi resmi sebelum berangkat.

Data fasilitas di peta berasal dari OpenStreetMap dan diambil langsung dari server Overpass publik saat pengunjung membuka peta.
Kelengkapannya bergantung pada kontributor setempat, jadi bisa saja ada tempat yang belum tercatat.

Harga tiket berasal dari Travelpayouts (data pencarian pengguna Aviasales beberapa hari terakhir), bukan harga detik ini.
GitHub Actions mengambilnya setiap hari memakai secret repositori `TRAVELPAYOUTS_TOKEN`, jadi token tidak ikut terbit di situs.
Untuk mengambil manual: `TP_TOKEN=... node tools/harga.js [ASAL ...]`, atau tambah `--tambah` untuk hanya mengambil bandara
yang belum ada di berkas lama, atau `--ulang=BTH,TNJ` untuk mengambil ulang bandara tertentu saja. Pencarian memakai kode kota (Tokyo mencakup HND
dan NRT) dan menggabungkan tiga sumber: tiket pulang pergi, dua tiket sekali jalan, dan tiket terpisah lewat kota transit
(`Pesan.HUBS`, misalnya Singapura, Doha, Dubai) untuk rute yang tidak tercatat langsung. Penerbangan transit ikut
dihitung, dan situs menampilkan keterangan jenis tiket, jumlah transit, serta lama perjalanannya. Tiket terpisah baru
dipilih bila lebih dari 15% lebih murah. Rute yang tetap kosong diisi bertahap: (0) perkiraan dari
tarif satu arah, yaitu tiket pulang pergi arah sebaliknya atau dua kali tiket sekali jalan (misalnya Jakarta–Tanjung Pinang
yang hanya tercatat dari Tanjung Pinang); (1) gabungan dua tiket pulang pergi lewat
kota besar terdekat dari tujuan (misalnya Jakarta–Los Angeles lalu Los Angeles–Hawaii), dengan tiket kedua 0–3 hari di dalam
tanggal tiket pertama, atau ditandai perkiraan kasar bila tanggalnya belum tentu cocok; (2) dari kota asal selain Jakarta,
tiket ke Jakarta ditambah harga Jakarta ke tujuan; (3) bandara terdekat di negara yang sama (maksimal 600 km) yang punya
harga, dengan keterangan bahwa perjalanan lanjutannya belum termasuk. Yang tetap tanpa data hanya menampilkan tautan
pencarian. Kota asal dengan sedikit penerbangan tercatat (`Pesan.GROUND`, saat ini Bandung) memakai tiap bulan yang lebih murah
antara terbang langsung dan terbang dari bandara besar terdekat (Soekarno-Hatta) ditambah perkiraan ongkos darat pulang pergi;
kota itu diambil setelah bandara besarnya di `Pesan.PRICE_ORIGINS`. Harga penginapan
tetap berupa tautan ke situs pemesanan.
Tautan tidak memakai kode afiliasi.
