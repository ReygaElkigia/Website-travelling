/* Daftar wilayah, jenis wisata, dan gaya perjalanan. Destinasinya ada di js/data/<wilayah>.js.
 * Biaya per hari adalah perkiraan kasar per orang, di luar tiket pesawat/kapal ke daerah tujuan. */
(function (global) {
  'use strict';

  // Benua atau kelompok besar. Wilayah yang belum punya destinasi tidak ditampilkan.
  var AREAS = [
    { id: 'indonesia', name: 'Indonesia' },
    { id: 'asia', name: 'Asia' },
    { id: 'eropa', name: 'Eropa' },
    { id: 'amerika', name: 'Amerika' },
    { id: 'afrika', name: 'Afrika' },
    { id: 'oseania', name: 'Oseania' }
  ];

  var REGIONS = [
    { id: 'sumatra', area: 'indonesia', name: 'Sumatra' },
    { id: 'jawa', area: 'indonesia', name: 'Jawa' },
    { id: 'bali-nusa', area: 'indonesia', name: 'Bali & Nusa Tenggara' },
    { id: 'kalimantan', area: 'indonesia', name: 'Kalimantan' },
    { id: 'sulawesi', area: 'indonesia', name: 'Sulawesi' },
    { id: 'papua', area: 'indonesia', name: 'Maluku & Papua' },
    { id: 'asia-tenggara', area: 'asia', name: 'Asia Tenggara' },
    { id: 'asia-timur', area: 'asia', name: 'Asia Timur' },
    { id: 'asia-selatan', area: 'asia', name: 'Asia Selatan' },
    { id: 'asia-barat', area: 'asia', name: 'Asia Barat' },
    { id: 'asia-tengah', area: 'asia', name: 'Asia Tengah' },
    { id: 'eropa-barat', area: 'eropa', name: 'Eropa Barat' },
    { id: 'eropa-selatan', area: 'eropa', name: 'Eropa Selatan' },
    { id: 'eropa-tengah-timur', area: 'eropa', name: 'Eropa Tengah & Timur' },
    { id: 'eropa-utara', area: 'eropa', name: 'Eropa Utara' },
    { id: 'amerika-utara', area: 'amerika', name: 'Amerika Utara' },
    { id: 'amerika-tengah', area: 'amerika', name: 'Amerika Tengah & Karibia' },
    { id: 'amerika-selatan', area: 'amerika', name: 'Amerika Selatan' },
    { id: 'afrika-utara', area: 'afrika', name: 'Afrika Utara' },
    { id: 'afrika-barat', area: 'afrika', name: 'Afrika Barat' },
    { id: 'afrika-timur', area: 'afrika', name: 'Afrika Timur' },
    { id: 'afrika-selatan', area: 'afrika', name: 'Afrika Selatan' },
    { id: 'samudra-hindia', area: 'afrika', name: 'Kepulauan Samudra Hindia' },
    { id: 'australia', area: 'oseania', name: 'Australia' },
    { id: 'selandia-baru', area: 'oseania', name: 'Selandia Baru' },
    { id: 'kepulauan-pasifik', area: 'oseania', name: 'Kepulauan Pasifik' }
  ];

  var CATEGORIES = [
    { id: 'pantai', name: 'Pantai' },
    { id: 'laut', name: 'Snorkeling & selam' },
    { id: 'gunung', name: 'Gunung' },
    { id: 'danau', name: 'Danau' },
    { id: 'gurun', name: 'Gurun' },
    { id: 'budaya', name: 'Budaya' },
    { id: 'kota', name: 'Kota' },
    { id: 'satwa', name: 'Satwa liar' }
  ];

  // split: pembagian biaya harian per orang untuk rincian di perencana biaya.
  // stay dihitung per malam, sisanya per hari. Jumlah keempatnya 1.
  // items: keterangan isi tiap pos biaya yang ditampilkan di rincian.
  var STYLES = [
    { id: 'hemat', name: 'Hemat', note: 'Homestay, makan di warung, transport umum atau berbagi.',
      split: { stay: 0.35, food: 0.30, transport: 0.15, activity: 0.20 },
      items: {
        stay: 'Homestay, hostel, atau guesthouse sederhana dengan fasilitas dasar.',
        food: 'Warung, kaki lima, pasar, atau food court, sudah termasuk air minum dan camilan.',
        transport: 'Transportasi umum, ojek, atau berbagi kendaraan dan perahu dengan pelancong lain.',
        activity: 'Tiket masuk tempat wisata dan tur bersama (open trip).'
      } },
    { id: 'sedang', name: 'Sedang', note: 'Hotel atau guesthouse nyaman, sesekali sewa kendaraan dan tur.',
      split: { stay: 0.45, food: 0.25, transport: 0.15, activity: 0.15 },
      items: {
        stay: 'Hotel bintang 3 atau guesthouse nyaman dengan kamar mandi dalam.',
        food: 'Rumah makan dan kafe lokal, sesekali restoran untuk makan malam.',
        transport: 'Taksi atau taksi online, sesekali sewa mobil, motor, atau perahu.',
        activity: 'Tiket masuk, tur kelompok kecil, dan sewa alat seperti perlengkapan snorkel.'
      } },
    { id: 'nyaman', name: 'Nyaman', note: 'Resor atau hotel berbintang, sopir pribadi, tur privat.',
      split: { stay: 0.55, food: 0.20, transport: 0.12, activity: 0.13 },
      items: {
        stay: 'Hotel bintang 4 sampai 5 atau resor, biasanya sudah dengan sarapan.',
        food: 'Restoran pilihan, termasuk makan malam spesial dan minuman.',
        transport: 'Mobil dengan sopir pribadi atau transfer privat.',
        activity: 'Tiket masuk, tur privat dengan pemandu, dan pengalaman khusus.'
      } }
  ];

  var DESTINATIONS = [];

  var data = {
    AREAS: AREAS, REGIONS: REGIONS, CATEGORIES: CATEGORIES, STYLES: STYLES, DESTINATIONS: DESTINATIONS,
    add: function (list) { Array.prototype.push.apply(DESTINATIONS, list); },
    areaOf: function (d) {
      for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].id === d.region) return REGIONS[i].area;
      return null;
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  else global.TRAVEL = data;
})(this);
