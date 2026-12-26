/* Pemeriksaan tautan tiket dan penginapan. Jalankan: node --test tests/ */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
global.window = {};
require('../js/pesan.js');
const P = global.window.Pesan;

const trip = { place: 'Venesia, Italia', from: 'SUB', to: 'VCE', depart: '2027-02-10', ret: '2027-02-17', people: 2, coords: [45.4371, 12.3326] };
const byId = (list, id) => list.find((x) => x.id === id);

const allNotes = (f, data) => P.fareNotes(f, data).all.join(' ');

test('tanggal dihitung tanpa geser zona waktu', () => {
  assert.strictEqual(P.addDays('2027-02-27', 3), '2027-03-02');
  assert.strictEqual(P.addDays('2028-02-28', 1), '2028-02-29');
  assert.strictEqual(P.nights('2027-02-10', '2027-02-17'), 7);
  assert.strictEqual(P.dateLabel('2027-08-01'), '1 Agu 2027');
  assert.strictEqual(P.isoDate(new Date(2027, 0, 5)), '2027-01-05');
});

test('bandara di kota yang sama dikenali', () => {
  assert.ok(P.sameCity('CGK', 'HLP'));
  assert.ok(P.sameCity('DPS', 'DPS'));
  assert.ok(!P.sameCity('CGK', 'DPS'));
});

test('tautan pesawat membawa rute, tanggal, dan jumlah orang', () => {
  const links = P.flightLinks({ ...trip, abroad: true });
  assert.deepStrictEqual(links.map((l) => l.id), ['traveloka', 'tiket', 'trip', 'agoda', 'booking', 'expedia', 'skyscanner', 'google']);

  const g = new URL(byId(links, 'google').links[0].url);
  assert.strictEqual(g.searchParams.get('q'), 'Flights to VCE from SUB on 2027-02-10 through 2027-02-17 for 2 adults');
  assert.strictEqual(g.searchParams.get('curr'), 'IDR');

  assert.strictEqual(byId(links, 'skyscanner').links[0].url,
    'https://www.skyscanner.co.id/transport/flights/sub/vce/270210/270217/?adultsv2=2&cabinclass=economy&rtn=1');

  assert.strictEqual(byId(links, 'trip').links[0].url,
    'https://id.trip.com/flights/showfarefirst?dcity=sub&acity=vce&ddate=2027-02-10&rdate=2027-02-17&triptype=rt&class=y&quantity=2&locale=id-ID&curr=IDR');

  const a = new URL(byId(links, 'agoda').links[0].url).searchParams;
  assert.deepStrictEqual(['departureFrom', 'arrivalTo', 'departDate', 'returnDate', 'adults', 'searchType', 'sort'].map((k) => a.get(k)),
    ['SUB', 'VCE', '2027-02-10', '2027-02-17', '2', '2', '1']);

  const b = new URL(byId(links, 'booking').links[0].url);
  assert.strictEqual(b.pathname, '/flights/SUB.AIRPORT-VCE.AIRPORT/');
  assert.deepStrictEqual(['type', 'from', 'to', 'depart', 'return', 'adults', 'sort'].map((k) => b.searchParams.get(k)),
    ['ROUNDTRIP', 'SUB.AIRPORT', 'VCE.AIRPORT', '2027-02-10', '2027-02-17', '2', 'CHEAPEST']);

  assert.strictEqual(byId(links, 'expedia').links[0].url,
    'https://www.expedia.co.id/Flights-Search?trip=roundtrip&leg1=from:SUB,to:VCE,departure:10/2/2027TANYT&leg2=from:VCE,to:SUB,departure:17/2/2027TANYT&passengers=adults:2&options=cabinclass:economy&mode=search');

  const [go, back] = byId(links, 'traveloka').links.map((l) => new URL(l.url));
  assert.strictEqual(go.searchParams.get('ap'), 'SUB.VCE');
  assert.strictEqual(go.searchParams.get('dt'), '10-02-2027.NA');
  assert.strictEqual(back.searchParams.get('ap'), 'VCE.SUB');
  assert.strictEqual(back.searchParams.get('dt'), '17-02-2027.NA');
  assert.strictEqual(go.searchParams.get('ps'), '2.0.0');

  const t = new URL(byId(links, 'tiket').links[1].url);
  assert.strictEqual(t.searchParams.get('d'), 'VCE');
  assert.strictEqual(t.searchParams.get('date'), '2027-02-17');
  assert.strictEqual(t.searchParams.get('adult'), '2');
});

test('Expedia hanya muncul untuk tujuan luar negeri', () => {
  assert.ok(!byId(P.flightLinks({ ...trip, to: 'DPS' }), 'expedia'));
  assert.ok(byId(P.flightLinks({ ...trip, abroad: true }), 'expedia'));
});

test('satu orang memakai kata adult tunggal', () => {
  const g = new URL(byId(P.flightLinks({ ...trip, people: 1 }), 'google').links[0].url);
  assert.match(g.searchParams.get('q'), /for 1 adult$/);
});

test('tautan penginapan mencari di sekitar koordinat destinasi', () => {
  const s = P.stayLinks(trip);
  const hotel = new URL(s.hotel[0].links[0].url);
  assert.strictEqual(hotel.hostname, 'www.booking.com');
  assert.strictEqual(hotel.searchParams.get('latitude'), '45.4371');
  assert.strictEqual(hotel.searchParams.get('checkin'), '2027-02-10');
  assert.strictEqual(hotel.searchParams.get('checkout'), '2027-02-17');
  assert.strictEqual(hotel.searchParams.get('order'), 'price');
  assert.strictEqual(hotel.searchParams.get('nflt'), 'ht_id=204');
  assert.strictEqual(new URL(byId(s.other, 'booking-homestay').links[0].url).searchParams.get('nflt'), 'ht_id=216;ht_id=222');
  assert.strictEqual(new URL(byId(s.other, 'booking-hostel').links[0].url).searchParams.get('nflt'), 'ht_id=203');

  const a = new URL(byId(s.other, 'airbnb').links[0].url);
  assert.ok(+a.searchParams.get('sw_lat') < 45.4371 && +a.searchParams.get('ne_lat') > 45.4371);
  assert.ok(+a.searchParams.get('sw_lng') < 12.3326 && +a.searchParams.get('ne_lng') > 12.3326);
  assert.strictEqual(a.searchParams.get('adults'), '2');
});

test('Google Hotels dan Hotels.com membawa tempat, tanggal, dan jumlah orang', () => {
  const s = P.stayLinks(trip);
  const g = new URL(byId(s.hotel, 'google-hotels').links[0].url);
  assert.strictEqual(g.searchParams.get('q'), 'hotel di Venesia, Italia');
  // Pesan yang dibuka dan dicek di Google Hotels: 21–24 Januari 2027, 3 orang.
  const ts = (t) => new URL(byId(P.stayLinks({ ...trip, ...t }).hotel, 'google-hotels').links[0].url).searchParams.get('ts');
  assert.strictEqual(ts({ depart: '2027-01-21', ret: '2027-01-24', people: 3 }), 'CAESDgoCCAMKAggDCgIIAxAAGisKAhoAEhoSFAoHCOsPEAEYFRIHCOsPEAEYGBgDMgIIASoJCgU6A0lEUhoA');
  assert.notStrictEqual(ts({ people: 1 }), ts({ people: 2 }));
  const h = new URL(byId(s.hotel, 'hotels-com').links[0].url).searchParams;
  assert.deepStrictEqual([h.get('latLong'), h.get('startDate'), h.get('endDate'), h.get('adults')], ['45.4371,12.3326', '2027-02-10', '2027-02-17', '2']);
});

test('Skyscanner hotel punya nomor tempat untuk setiap destinasi', () => {
  assert.ok(!byId(P.stayLinks(trip).hotel, 'skyscanner-hotel'));
  const q = new URL(byId(P.stayLinks({ ...trip, people: 3, skyscannerCity: 27548351 }).hotel, 'skyscanner-hotel').links[0].url).searchParams;
  assert.deepStrictEqual(['entity_id', 'checkin', 'checkout', 'adults', 'rooms'].map((k) => q.get(k)), ['27548351', '2027-02-10', '2027-02-17', '3', '2']);
  const known = require('../data/cari.json');
  assert.deepStrictEqual(Object.keys(known).filter((id) => !P.SKYSCANNER_CITIES[id]), []);
  Object.entries(P.SKYSCANNER_CITIES).forEach(([id, city]) => {
    assert.ok(known[id], id);
    const [no, town] = [].concat(city);
    assert.ok(Number.isInteger(no), id);
    assert.ok(town === undefined || (typeof town === 'string' && town), id);
  });
  const note = (id, coords) => byId(P.stayFor({ id, name: id, coords }, trip).hotel, 'skyscanner-hotel').note;
  assert.match(note('bromo', [-7.94, 112.95]), /^Hotel di Probolinggo /);
  assert.match(note('kyoto', [35.01, 135.77]), /^Membandingkan /);
});

test('Expedia hotel membagi orang per kamar', () => {
  const q = (people) => new URL(byId(P.stayLinks({ ...trip, people }).hotel, 'expedia-hotel').links[0].url).searchParams;
  assert.deepStrictEqual(['latLong', 'startDate', 'endDate'].map((k) => q(2).get(k)), ['45.4371,12.3326', '2027-02-10', '2027-02-17']);
  assert.deepStrictEqual([1, 2, 3, 4].map((n) => q(n).get('adults') + '/' + q(n).get('rooms')), ['1/1', '2/1', '2,1/2', '2,2/2']);
});

test('Traveloka hotel mencari di sekitar koordinat', () => {
  const spec = (t) => new URL(byId(P.stayLinks({ ...trip, ...t }).hotel, 'traveloka-hotel').links[0].url).searchParams.get('spec');
  assert.strictEqual(spec({}), '10-02-2027.17-02-2027.7.1.PROVIDER_AUTOCOMPLETE.45,4371_12,3326.Venesia, Italia.2');
  // Titik di nama akan menggeser isian berikutnya.
  assert.strictEqual(spec({ place: 'St. Moritz, Swiss', people: 3 }).split('.').length, 8);
});

test('tiket.com hotel memakai bujur lalu lintang', () => {
  const p = new URL(byId(P.stayLinks({ ...trip, people: 3 }).hotel, 'tiket-hotel').links[0].url).searchParams;
  assert.deepStrictEqual(['id', 'type', 'checkin', 'checkout', 'adult', 'room', 'sort'].map((k) => p.get(k)),
    ['12.3326,45.4371', 'COORDINATE', '2027-02-10', '2027-02-17', '3', '2', 'lowest_price']);
});

test('Agoda mencari di sekitar koordinat', () => {
  const p = new URL(byId(P.stayLinks({ ...trip, people: 3 }).hotel, 'agoda').links[0].url).searchParams;
  // 'longtitude' memang ejaan yang dibaca Agoda.
  assert.deepStrictEqual(['searchType', 'latitude', 'longtitude', 'checkIn', 'checkOut', 'adults', 'rooms', 'sort'].map((k) => p.get(k)),
    ['9', '45.4371', '12.3326', '2027-02-10', '2027-02-17', '3', '2', 'priceLowToHigh']);
});

test('Agoda memakai nomor kota kalau ada, dan memberi catatan kalau tidak', () => {
  const kota = byId(P.stayLinks({ ...trip, agodaCity: 1784 }).hotel, 'agoda');
  assert.strictEqual(new URL(kota.links[0].url).searchParams.get('city'), '1784');
  assert.doesNotMatch(kota.note, /Di HP/);
  const tanpa = byId(P.stayLinks(trip).hotel, 'agoda');
  assert.ok(!new URL(tanpa.links[0].url).searchParams.has('city'));
  assert.match(tanpa.note, /Di HP/);
});

test('Trip.com mencari di sekitar koordinat dengan nomor negara', () => {
  const link = (t) => byId(P.stayLinks({ ...trip, people: 3, tripCountry: 106, ...t }).hotel, 'trip-hotel');
  const p = new URL(link({}).links[0].url).searchParams;
  assert.deepStrictEqual(['cityId', 'countryId', 'searchType', 'searchValue', 'checkin', 'checkout', 'adult', 'crn'].map((k) => p.get(k)),
    ['0', '106', 'LM', '131|0*131*45.4371|12.3326|Venesia|0*1', '2027-02-10', '2027-02-17', '3', '2']);
  assert.strictEqual(link({ tripCountry: undefined }), undefined);
  const country = (d) => { const x = byId(P.stayFor({ coords: [1, 2], name: 'X', ...d }, trip).hotel, 'trip-hotel'); return x && new URL(x.links[0].url).searchParams.get('countryId'); };
  assert.strictEqual(country({ id: 'x', place: 'Bali' }), '108');
  assert.strictEqual(country({ id: 'x', country: 'Jepang' }), '78');
  assert.strictEqual(country({ id: 'antartika', country: 'Antartika' }), '8');
  assert.strictEqual(country({ id: 'x', country: 'Kuba' }), undefined);
});

test('semua negara destinasi dikenal Trip.com, kecuali Kuba dan Antartika', () => {
  const fs = require('node:fs'), dir = require('node:path').join(__dirname, '../js/data');
  const names = new Set(fs.readdirSync(dir).flatMap((f) => [...fs.readFileSync(dir + '/' + f, 'utf8').matchAll(/^\s+country: '([^']+)'/gm)].map((m) => m[1])));
  assert.ok(names.size > 100);
  assert.deepStrictEqual([...names].filter((n) => !P.TRIP_COUNTRIES[n]).sort(), ['Antartika', 'Kuba']);
});

test('nama pencarian hotel memakai satu tempat dan negaranya', () => {
  const nama = (id, name, place, country) => P.stayPlace({ id, name, place, country });
  assert.strictEqual(nama('a', 'Bajawa & Riung, Flores', 'Ngada, Nusa Tenggara Timur'), 'Bajawa, Nusa Tenggara Timur, Indonesia');
  assert.strictEqual(nama('b', 'Laut Merah: Sharm el-Sheikh & Dahab', 'Sinai Selatan, Mesir', 'Mesir'), 'Sharm el-Sheikh, Mesir');
  assert.strictEqual(nama('c', 'Selayar dan Taka Bonerate', 'Sulawesi Selatan'), 'Selayar, Sulawesi Selatan, Indonesia');
  assert.strictEqual(nama('d', 'Singapura', 'Singapura', 'Singapura'), 'Singapura');
  assert.strictEqual(new URL(P.stayFor({ id: 'antartika', name: 'Antartika', coords: [-64.8, -63.4] }, trip).hotel[0].links[0].url).searchParams.get('latitude'), '-54.8019');
  assert.strictEqual(nama('petra', 'Petra & Wadi Rum', 'Yordania', 'Yordania'), 'Wadi Musa, Yordania');
});

test('kamar Booking.com bertambah setiap dua orang', () => {
  const rooms = (n) => new URL(P.stayLinks({ ...trip, people: n }).hotel[0].links[0].url).searchParams.get('no_rooms');
  assert.strictEqual(rooms(1), '1');
  assert.strictEqual(rooms(2), '1');
  assert.strictEqual(rooms(5), '3');
});

test('semua kota asal punya kode bandara tiga huruf yang unik', () => {
  const codes = P.ORIGINS.map((o) => o[0]);
  codes.forEach((c) => assert.match(c, /^[A-Z]{3}$/));
  assert.strictEqual(new Set(codes).size, codes.length);
});

test('harga per bulan diurutkan, tarif lewat dibuang, dan termurah ditandai', () => {
  const months = {
    '2027-02': [2742755, '2027-02-20', '2027-02-22', '8B', 0],
    '2026-12': [2282934, '2026-12-01', '2026-12-04', 'JT', 0],
    '2027-01': [2590006, '2027-01-16', '2027-01-22', 'IP', 0],
    '2027-03': [0, '2027-03-02', '2027-03-05', 'JT', 0]
  };
  const list = P.priceMonths(months, '2026-12-20');
  assert.deepStrictEqual(list.map((f) => f.month), ['2027-01', '2027-02']);
  assert.deepStrictEqual(list.filter((f) => f.cheapest).map((f) => f.month), ['2027-01']);
  assert.strictEqual(list[0].airline, 'IP');
  assert.strictEqual(P.fareFor(list, '2027-02-03').price, 2742755);
  assert.strictEqual(P.fareFor(list, '2027-05-01'), null);
  assert.deepStrictEqual(P.priceMonths(undefined, '2026-12-20'), []);
});

test('label bulan dan rentang tanggal', () => {
  assert.strictEqual(P.monthLabel('2027-01'), 'Jan 2027');
  assert.strictEqual(P.monthLabel('2027-08', true), 'Agustus 2027');
  assert.strictEqual(P.rangeLabel('2027-01-16', '2027-01-22'), '16 Jan – 22 Jan 2027');
  assert.strictEqual(P.rangeLabel('2026-12-28', '2027-01-03'), '28 Des 2026 – 3 Jan 2027');
});

test('setiap kota asal berharga juga ada di daftar kota asal', () => {
  const codes = P.ORIGINS.map((o) => o[0]);
  P.PRICE_ORIGINS.forEach((c) => assert.ok(codes.includes(c), c));
});

const { STYLES } = require('../js/data.js');

test('pembagian biaya tiap gaya berjumlah 1', () => {
  STYLES.forEach((s) => {
    const sum = s.split.stay + s.split.food + s.split.transport + s.split.activity;
    assert.ok(Math.abs(sum - 1) < 1e-9, s.id + ' = ' + sum);
  });
});

test('rincian biaya menghitung malam, orang, dan tiket pesawat', () => {
  const split = { stay: 0.45, food: 0.25, transport: 0.15, activity: 0.15 };
  const b = P.breakdown(1000000, split, 5, 2, 2590006);
  assert.strictEqual(b.nights, 4);
  assert.strictEqual(b.stay, 3600000);      // 450 rb × 2 orang × 4 malam
  assert.strictEqual(b.food, 2500000);      // 250 rb × 2 orang × 5 hari
  assert.strictEqual(b.transport, 1500000);
  assert.strictEqual(b.activity, 1500000);
  assert.strictEqual(b.flight, 5180000);    // dibulatkan ke ribuan
  assert.strictEqual(b.total, 3600000 + 2500000 + 1500000 + 1500000 + 5180000);
});

test('tanpa harga tiket, total hanya biaya di tujuan; satu hari tetap satu malam', () => {
  const split = { stay: 0.35, food: 0.30, transport: 0.15, activity: 0.20 };
  const b = P.breakdown(500000, split, 1, 1, null);
  assert.strictEqual(b.flight, null);
  assert.strictEqual(b.nights, 1);
  assert.strictEqual(b.total, b.stay + b.food + b.transport + b.activity);
});

function memStore() {
  const m = {};
  return { get: (k, f) => (k in m ? m[k] : f), set: (k, v) => { m[k] = v; }, m };
}

test('rencana bersama menjaga batas isian dan memberi tahu pendengar', () => {
  const store = memStore();
  const trip = P.createTrip({ days: [4, 6] }, { store }, STYLES);
  const t0 = trip.get();
  assert.strictEqual(t0.days, 4);
  assert.strictEqual(t0.nights, 3);
  assert.strictEqual(t0.ret, P.addDays(t0.depart, 3));
  assert.strictEqual(t0.style, 'sedang');
  assert.strictEqual(t0.from, 'CGK');

  let seen = null;
  trip.on((t) => { seen = t; });
  trip.set({ days: 40, people: 0, style: 'mewah', from: 'XXX' });
  assert.strictEqual(seen.days, 21);
  assert.strictEqual(seen.people, 1);
  assert.strictEqual(seen.style, 'sedang');
  assert.strictEqual(seen.from, 'CGK');

  trip.set({ depart: '2001-01-01', style: 'hemat', from: 'SUB' });
  assert.strictEqual(seen.depart, seen.today);
  assert.strictEqual(store.m.style, 'hemat');
  assert.strictEqual(store.m.origin, 'SUB');
});

test('harga tiket: kota asal sama atau tanpa data harga dikenali tanpa memuat berkas', async () => {
  const t = { from: 'CGK', depart: '2027-01-10', today: '2026-12-20' };
  assert.strictEqual((await P.quote('HLP', t)).kind, 'same');
  assert.strictEqual((await P.quote('', t)).kind, 'nocode');
  assert.strictEqual((await P.quote('DPS', { ...t, from: 'SOC' })).kind, 'no-origin');
});

test('rencana harian dipendekkan dengan tetap menyimpan hari tiba dan pulang', () => {
  const it = ['Tiba', 'A', 'B', 'C', 'Kembali ke bandara'];
  const r = P.planItinerary(it, [], 3);
  assert.deepStrictEqual(r.plan.map((p) => p.text), ['Tiba', 'A', 'Kembali ke bandara']);
  assert.deepStrictEqual(r.skipped, ['B', 'C']);
  assert.deepStrictEqual(P.planItinerary(it, [], 1).plan.map((p) => p.text), ['Tiba']);
  assert.deepStrictEqual(P.planItinerary(it, [], 5).skipped, []);
});

test('rencana harian diperpanjang dengan tempat unggulan sebelum hari pulang', () => {
  const it = ['Tiba', 'A', 'Pulang'];
  const hl = [{ title: 'Pantai', text: 'Pasir putih.' }];
  const r = P.planItinerary(it, hl, 5);
  assert.strictEqual(r.plan.length, 5);
  assert.strictEqual(r.plan[4].text, 'Pulang');
  assert.ok(r.plan[2].extra && r.plan[2].text.includes('Pantai'));
  assert.ok(r.plan[3].extra && /santai/i.test(r.plan[3].text));
});

test('rencana tanpa hari pulang dipotong dari belakang', () => {
  const r = P.planItinerary(['Tiba', 'A', 'Lanjut ke kota lain'], [], 2);
  assert.deepStrictEqual(r.plan.map((p) => p.text), ['Tiba', 'A']);
  assert.deepStrictEqual(r.skipped, ['Lanjut ke kota lain']);
});

test('setiap gaya punya keterangan untuk tiap pos biaya', () => {
  STYLES.forEach((s) => ['stay', 'food', 'transport', 'activity'].forEach((k) => assert.ok(s.items && s.items[k], s.id + '.' + k)));
});

test('biaya makan terbagi ke tiga waktu makan', () => {
  const m = P.mealSplit(200000);
  assert.strictEqual(m.breakfast + m.lunch + m.dinner, 200000);
});

test('data harga lama (5 kolom) tetap terbaca sebagai satu tiket', () => {
  const [f] = P.priceMonths({ '2027-02': [3000000, '2027-02-10', '2027-02-15', 'GA', 1] }, '2026-12-20');
  assert.strictEqual(f.kind, 0);
  assert.strictEqual(f.transfersBack, 1);
  assert.strictEqual(f.airlineBack, 'GA');
  assert.strictEqual(f.hubTo, '');
});

test('label transit membedakan pergi dan pulang', () => {
  assert.strictEqual(P.transfersLabel(0), 'Langsung');
  assert.strictEqual(P.transfersLabel(1, 1), '1 transit');
  assert.strictEqual(P.transfersLabel(1, 0), 'Pergi 1 transit, pulang langsung');
  assert.strictEqual(P.hoursLabel(975), '16 jam 15 menit');
  assert.strictEqual(P.hoursLabel(60), '1 jam');
});

test('keterangan tarif menjelaskan transit dan tiket terpisah', () => {
  const data = { airlines: { EK: 'Emirates', QR: 'Qatar Airways' } };
  const [hub] = P.priceMonths({ '2027-03': [21000000, '2027-03-01', '2027-03-09', 'EK', 2, 1, 1500, 1200, 2, 'QR', 'DXB', ''] }, '2026-12-20');
  assert.match(P.fareSummary(hub, data), /Emirates \/ Qatar Airways · Pergi 2 transit, pulang 1 transit · lewat Dubai/);
  const notes = allNotes(hub, data);
  assert.match(notes, /tiket terpisah/);
  assert.match(notes, /check-in ulang/);
  assert.match(notes, /25 jam/);
  const [one] = P.priceMonths({ '2027-03': [2000000, '2027-03-01', '2027-03-05', 'JT', 0, 0, 120, 120, 1, 'QG', '', ''] }, '2026-12-20');
  assert.match(allNotes(one, {}), /Dua tiket sekali jalan/);
  assert.doesNotMatch(allNotes(one, {}), /Ada transit/);
});

test('kota transit punya nama tampilan', () => {
  ['JKT', 'SIN', 'DXB', 'IST'].forEach((c) => assert.ok(P.HUBS[c]));
});

test('bandara alternatif dibaca dari teks gateway', () => {
  assert.deepStrictEqual(P.airports({ gateway: 'Bandara Silangit (DTB) atau Kualanamu, Medan (KNO)' }),
    [{ code: 'DTB', name: 'Silangit' }, { code: 'KNO', name: 'Kualanamu, Medan' }]);
  assert.deepStrictEqual(P.airports({ gateway: 'Bandara Wamena (WMX), lewat Sentani, Jayapura (DJJ)' })[1], { code: 'DJJ', name: 'Sentani, Jayapura' });
  assert.deepStrictEqual(P.airports({}), []);
});

test('harga memakai bandara alternatif bila bandara utama belum punya data', async () => {
  const saved = global.fetch;
  global.fetch = async () => ({ ok: true, status: 200, json: async () => ({ updated: '2026-12-20', airlines: {}, routes: { KNO: { '2027-02': [1500000, '2027-02-10', '2027-02-14', 'QG', 0] } } }) });
  try {
    const q = await P.quote({ gateway: 'Bandara Silangit (DTB) atau Kualanamu, Medan (KNO)' }, { from: 'SUB', depart: '2027-02-05', today: '2026-12-20' });
    assert.strictEqual(q.kind, 'ok');
    assert.strictEqual(q.code, 'KNO');
    assert.strictEqual(q.alt.code, 'KNO');
    assert.match(P.altNote(q), /Belum ada harga ke Silangit \(DTB\)\. Harga ini ke Kualanamu, Medan \(KNO\)/);
  } finally { global.fetch = saved; }
});

test('perkiraan beranda: biaya di tujuan ditambah tiket termurah, atau tanpa tiket di kota asal', () => {
  const style = STYLES.find((s) => s.id === 'sedang');
  const d = { cost: { sedang: 1000000 }, gateway: 'Bandara Ngurah Rai (DPS)' };
  const local = P.breakdown(1000000, style.split, 4, 1, null).total;
  const data = { routes: { DPS: { '2027-01': [1800000, '2027-01-10', '2027-01-14', 'JT', 0], '2027-02': [1500400, '2027-02-10', '2027-02-14', 'QG', 0] } } };
  const e = P.estimate(d, style, 4, data, 'CGK', '2026-12-20');
  assert.strictEqual(e.status, 'ok');
  assert.strictEqual(e.flight, 1500000);
  assert.strictEqual(e.total, local + 1500000);
  assert.strictEqual(P.estimate(d, style, 4, null, 'CGK', '2026-12-20').status, 'none');
  assert.strictEqual(P.estimate(d, style, 4, data, 'DPS', '2026-12-20').status, 'same');
});

test('gabungan dua tiket pulang pergi dijelaskan, termasuk perkiraan kasar', () => {
  const data = { airlines: { JT: 'Lion Air', AS: 'Alaska Airlines' }, hubs: { LAX: 'Los Angeles' } };
  const row = [22600000, '2027-01-05', '2027-01-20', 'JT', 2, 2, 0, 0, 3, 'JT', 'LAX', 'LAX', 1, 'AS', 'AS'];
  const [f] = P.priceMonths({ '2027-01': row }, '2026-12-20');
  assert.strictEqual(f.kind, 3);
  assert.ok(f.approx);
  assert.match(P.fareSummary(f, data), /lewat Los Angeles/);
  const notes = allNotes(f, data);
  assert.match(notes, /dua tiket pulang pergi/);
  assert.match(notes, /Alaska Airlines/);
  assert.match(notes, /Perkiraan kasar/);
  const [exact] = P.priceMonths({ '2027-01': row.slice(0, 12).concat([0, 'AS', 'AS']) }, '2026-12-20');
  assert.doesNotMatch(allNotes(exact, data), /Perkiraan kasar/);
});

test('perkiraan dari tarif satu arah dijelaskan sesuai dasarnya', () => {
  const data = { airlines: { QG: 'Citilink', IP: 'Pelita Air' } };
  const oneWay = [2398042, '2027-01-06', '2027-01-09', 'QG', 0, 0, 100, 100, 4, 'QG', '', '', 1, '', '', 2];
  const [f] = P.priceMonths({ '2027-01': oneWay }, '2026-12-20');
  assert.strictEqual(f.kind, 4);
  assert.strictEqual(f.basis, 2);
  const notes = allNotes(f, data);
  assert.match(notes, /dua kali harga tiket sekali jalan dari tujuan ke kota asal dengan Citilink/);
  assert.match(notes, /Tanggal pulang hanya contoh/);
  assert.doesNotMatch(notes, /tiket terpisah/);
  const back = [3220976, '2026-12-21', '2027-01-02', 'IP', 0, 0, 105, 95, 4, 'IP', '', '', 1, '', '', 0];
  const [r] = P.priceMonths({ '2026-12': back }, '2026-12-20');
  assert.match(allNotes(r, data), /arah sebaliknya \(dari tujuan ke kota asal\) dengan Pelita Air/);
});

test('tanpa harga sama sekali memakai bandara terdekat yang dicatat', () => {
  const months = { '2027-01': [7000000, '2027-01-05', '2027-01-10', 'GA', 1] };
  const data = { routes: { ENE: months }, near: { ARD: { code: 'ENE', name: 'Ende', km: 318 } } };
  const r = P.pickRoute(data, [{ code: 'ARD', name: 'Mali, Kalabahi' }], 'CGK', '2026-12-20');
  assert.strictEqual(r.code, 'ENE');
  assert.strictEqual(r.list.length, 1);
  assert.match(P.altNote(r), /Ende \(ENE\), bandara terdekat sekitar 320 km/);
  // Bandara utama yang punya harga tidak memakai bandara terdekat.
  const own = P.pickRoute({ routes: { ARD: months, ENE: months }, near: data.near }, [{ code: 'ARD', name: 'Alor' }], 'CGK', '2026-12-20');
  assert.strictEqual(own.code, 'ARD');
  assert.strictEqual(own.alt, null);
});

test('dari Bandung: tarif lewat Jakarta menyebut ongkos darat ke Soekarno-Hatta', () => {
  assert.ok(P.PRICE_ORIGINS.indexOf('BDO') > P.PRICE_ORIGINS.indexOf('CGK'), 'Bandung diambil setelah Jakarta');
  assert.ok(P.sameCity('BDO', 'KJT'), 'Kertajati melayani Bandung');
  const data = { airlines: { QZ: 'Indonesia AirAsia' } };
  const via = [1900000, '2027-02-03', '2027-02-07', 'QZ', 0, 0, 110, 110, 0, 'QZ', null, null, null, null, null, null, 'CGK'];
  const [f] = P.priceMonths({ '2027-02': via }, '2026-12-20');
  assert.strictEqual(f.via, 'CGK');
  assert.match(P.fareSummary(f, data), /^Terbang dari CGK · Indonesia AirAsia/);
  const notes = allNotes(f, data);
  assert.match(notes, /terbang dari Jakarta \(CGK\)/);
  assert.match(notes, /Bandung–Bandara Soekarno-Hatta pulang pergi Rp360 rb/);
  const direct = [1487497, '2027-02-03', '2027-02-07', 'QZ', 0, 0, 110, 110, 0];
  assert.doesNotMatch(allNotes(P.priceMonths({ '2027-02': direct }, '2026-12-20')[0], data), /Soekarno-Hatta/);
});

test('dari Bandung: tujuan dekat dihitung lewat darat, tanpa tiket pesawat', () => {
  global.window.TRAVEL = undefined;
  const T = require('../js/data.js');
  require('fs').readdirSync(require('path').join(__dirname, '../js/data')).forEach((f) => require('../js/data/' + f));
  const d = (id) => T.DESTINATIONS.find((x) => x.id === id);
  ['garut', 'pangandaran', 'bandung'].forEach((id) => assert.ok(P.byLand('BDO', d(id)), id));
  ['yogyakarta', 'bali', 'raja-ampat'].forEach((id) => assert.ok(!P.byLand('BDO', d(id)), id));
  assert.ok(!P.byLand('CGK', d('pangandaran')), 'hanya untuk kota di Pesan.GROUND');
  const style = T.STYLES[0];
  assert.strictEqual(P.estimate(d('pangandaran'), style, 3, { routes: {}, near: {} }, 'BDO', '2026-12-20').status, 'same');
});

test('hal yang mengubah arti harga tidak ikut dilipat', () => {
  const key = (f) => P.fareNotes(f, {}).key.join(' ');
  assert.match(key({ kind: 2, hubTo: 'SIN', airline: 'QZ', airlineBack: 'MM' }), /Dengan tiket terpisah/);
  assert.match(key({ kind: 3, hubTo: 'SIN', airline: 'QZ', airline2: 'MM', approx: true }), /Perkiraan kasar.*Dengan tiket terpisah/);
  assert.match(key({ kind: 4, basis: 0, airline: 'QZ' }), /diperkirakan/);
  assert.match(key({ kind: 0, via: 'CGK', airline: 'QZ' }), /Soekarno-Hatta|CGK/);
  assert.equal(key({ kind: 0, airline: 'QZ', transfers: 1 }), '');
});
