# Singgah — Panduan Wisata Nusantara

Website panduan destinasi wisata di Indonesia. Untuk setiap destinasi ada waktu terbaik berkunjung, cara ke sana,
rencana perjalanan per hari, tips, dan kalkulator perkiraan biaya.

Dibuat dengan HTML, CSS, dan JavaScript biasa — tanpa framework dan tanpa proses build.

## Fitur

- 14 destinasi dari Sumatra sampai Papua, masing-masing dengan ilustrasi lanskap yang digambar dengan SVG
- Pencarian (nama tempat, provinsi, kegiatan) serta filter pulau dan jenis wisata
- Urutkan menurut pilihan, nama, biaya termurah, atau durasi tersingkat
- Filter dan pencarian tersimpan di alamat halaman, jadi hasilnya bisa dibagikan
- Simpan destinasi incaran (disimpan di browser) dan lihat daftarnya lewat menu **Tersimpan**
- Kalkulator biaya: lama perjalanan × jumlah orang × gaya perjalanan (hemat, sedang, nyaman)
- Tema terang dan gelap, nyaman di HP maupun komputer, bisa dicetak

## Menjalankan di komputer

Cara paling mudah: buka `index.html` langsung di browser.

Atau jalankan server lokal kecil (butuh Node.js, tanpa install paket apa pun):

```
node tools/serve.js
```

Lalu buka http://localhost:5174

## Menambah destinasi

Semua destinasi ada di [`js/data.js`](js/data.js). Tambahkan satu objek baru ke dalam daftar `DESTINATIONS`:

```js
{
  id: 'nama-tempat',               // dipakai di alamat: destinasi.html?id=nama-tempat (unik, huruf kecil, pakai -)
  name: 'Nama Tempat',
  place: 'Kabupaten, Provinsi',
  region: 'jawa',                  // sumatra, jawa, bali-nusa, kalimantan, sulawesi, papua
  categories: ['pantai', 'laut'],  // pantai, laut, gunung, danau, budaya, satwa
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
  scene: {
    type: 'pantai',  // pantai, karst, gunung, candi, danau, kawah, kota, rumah, sawah, granit, laut, hutan
    palette: ['#langitAtas', '#langitBawah', '#matahari', '#jauh', '#tengah', '#dekat', '#air'],
    sun: [300, 60]   // posisi matahari dalam kanvas 400 × 240
  }
}
```

Setelah menambah atau mengubah data, jalankan pemeriksaan:

```
node --test tests/
```

## Struktur

| Berkas | Isi |
|---|---|
| `index.html`, `js/home.js` | Halaman depan: daftar, pencarian, filter |
| `destinasi.html`, `js/destinasi.js` | Halaman detail dan kalkulator biaya |
| `js/data.js` | Semua data destinasi |
| `js/scene.js` | Ilustrasi lanskap SVG |
| `js/common.js` | Tema, penyimpanan di browser, format rupiah |
| `css/style.css` | Semua gaya tampilan |

## Catatan isi

Biaya adalah perkiraan kasar per orang per hari, di luar tiket pesawat atau kapal ke daerah tujuan.
Harga, jadwal, dan aturan masuk (misalnya kuota naik Candi Borobudur atau biaya masuk Raja Ampat) bisa berubah,
jadi selalu cek informasi resmi sebelum berangkat.
