/* Halaman detail destinasi, termasuk kalkulator perkiraan biaya. */
(function () {
  'use strict';

  var T = window.TRAVEL, App = window.App, esc = App.esc;

  function notFound(main) {
    document.title = 'Destinasi tidak ditemukan — Singgah';
    main.innerHTML =
      '<div class="empty empty-page">' +
        '<h1>Destinasi tidak ditemukan</h1>' +
        '<p>Alamatnya mungkin salah ketik, atau destinasi ini sudah tidak ada.</p>' +
        '<a class="btn" href="index.html">Lihat semua destinasi</a>' +
      '</div>';
  }

  function saveLabel(isSaved) {
    return App.SAVE_ICON + '<span>' + (isSaved ? 'Tersimpan' : 'Simpan') + '</span>';
  }

  function stepper(id, label, value, min, max, unit) {
    return '<div class="field">' +
      '<label for="' + id + '">' + label + '</label>' +
      '<div class="stepper">' +
        '<button type="button" class="step" data-for="' + id + '" data-step="-1" aria-label="Kurangi ' + label.toLowerCase() + '">−</button>' +
        '<input id="' + id + '" type="number" inputmode="numeric" min="' + min + '" max="' + max + '" value="' + value + '">' +
        '<button type="button" class="step" data-for="' + id + '" data-step="1" aria-label="Tambah ' + label.toLowerCase() + '">+</button>' +
        '<span class="unit" aria-hidden="true">' + unit + '</span>' +
      '</div>' +
    '</div>';
  }

  /* Perencana biaya: lama liburan, jumlah orang, dan gaya menghasilkan rincian lengkap,
   * termasuk tiket pesawat termurah bulan itu bila datanya ada. */
  function calculator(d, t) {
    var styles = T.STYLES.map(function (s) {
      return '<label class="seg-option"><input type="radio" name="style" value="' + s.id + '"' + (s.id === t.style ? ' checked' : '') + '>' +
        '<span>' + s.name + '</span></label>';
    }).join('');
    var tripFields = '<div class="calc-trip">' +
      '<div class="field"><label for="calc-from">Berangkat dari</label><select id="calc-from" class="input">' + Pesan.originOptions(t.from) + '</select></div>' +
      '<div class="field"><label for="calc-depart">Tanggal berangkat</label><input id="calc-depart" class="input" type="date" value="' + t.depart + '" min="' + t.today + '"></div>' +
    '</div>' +
    // Pilihan kendaraan muncul bila destinasi bisa dicapai lewat darat dari kota asal (diisi oleh draw).
    '<fieldset class="field calc-mode" id="calc-mode-field" hidden><legend>Kendaraan</legend><div class="seg" id="calc-mode"></div>' +
    '<p class="style-note" id="calc-mode-note"></p></fieldset>';
    return '<section class="calc" id="calc" aria-labelledby="calc-title"><div class="calc-form">' +
      '<h2 id="calc-title">Rencanakan biaya</h2>' +
      stepper('calc-days', 'Lama liburan', t.days, 1, 21, 'hari') +
      stepper('calc-people', 'Jumlah orang', t.people, 1, 20, 'orang') +
      '<fieldset class="field"><legend>Gaya liburan</legend><div class="seg">' + styles + '</div>' +
      '<p class="style-note" id="style-note"></p></fieldset>' +
      tripFields +
      '</div>' +
      '<div class="ticket" aria-live="polite">' +
        '<p class="ticket-head"><span id="calc-total-label">Total sekitar</span><span id="calc-route">' + App.route(d, '', t.from) + '</span></p>' +
        '<p class="calc-total" id="calc-total"></p>' +
        '<p class="calc-breakdown" id="calc-breakdown"></p>' +
        '<div class="cost-strip" id="cost-strip" aria-hidden="true"></div>' +
        '<ul class="calc-lines" id="calc-lines"></ul>' +
        '<p class="calc-note" id="calc-note"></p>' +
      '</div>' +
    '</section>';
  }

  function bindCalculator(d, trip) {
    var days = document.getElementById('calc-days');
    var people = document.getElementById('calc-people');
    var from = document.getElementById('calc-from');
    var depart = document.getElementById('calc-depart');
    var seq = 0;

    function clamp(input) {
      var min = +input.min, max = +input.max, v = parseInt(input.value, 10);
      if (isNaN(v)) return min;
      return Math.min(max, Math.max(min, v));
    }
    // Pos yang sedang dibuka tetap terbuka saat angka dihitung ulang.
    var open = {};
    /* Tautan langsung ke pencarian penginapan, dengan tanggal dan jumlah orang dari rencana ini. */
    function stayLine(t) {
      if (!d.coords) return '';
      var s = Pesan.stayFor(d, t), all = s.hotel.concat(s.other.filter(function (x) { return x.id === 'airbnb'; }));
      return '<p>Cari kamar ' + (s.town ? 'di ' + App.esc(s.town) + ' lewat ' : 'di ') + all.map(function (x) {
        return '<a href="' + App.esc(x.links[0].url) + '" target="_blank" rel="noopener noreferrer">' + App.esc(x.name) + '</a>';
      }).join(' · ') + '</p>';
    }
    function line(key, label, detail, value, more, cls) {
      var head = '<span class="calc-lbl"><span class="calc-name">' + label + '</span>' + (detail ? '<span class="calc-sub">' + detail + '</span>' : '') + '</span><span class="calc-val">' + value + '</span>';
      if (!more) return '<li data-part="' + key + '" class="' + (cls || '') + '"><div class="calc-row">' + head + '</div></li>';
      return '<li data-part="' + key + '" class="' + (cls || '') + '"><details data-key="' + key + '"' + (open[key] ? ' open' : '') + '><summary>' + head + '</summary>' +
        '<div class="calc-more">' + more + '</div></details></li>';
    }
    /* Pita komposisi biaya: lebar tiap pos mengikuti porsinya. Menyorot satu pos menyorot baris rinciannya, dan sebaliknya. */
    var PARTS = ['flight', 'stay', 'food', 'transport', 'activity'];
    function drawStrip(b) {
      var box = document.getElementById('cost-strip'), at = 0;
      if (!box.children.length) box.innerHTML = PARTS.map(function (k) { return '<span data-part="' + k + '"></span>'; }).join('');
      PARTS.forEach(function (k, i) {
        var share = b.total ? (b[k] || 0) / b.total : 0;
        box.children[i].style.transform = 'translateX(' + (at * 100).toFixed(2) + '%) scaleX(' + share.toFixed(4) + ')';
        at += share;
      });
    }
    function spotlight(key) {
      document.querySelectorAll('#cost-strip [data-part], #calc-lines > li').forEach(function (el) {
        el.classList.toggle('is-dim', !!key && el.getAttribute('data-part') !== key);
      });
    }
    ['cost-strip', 'calc-lines'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('pointerover', function (e) {
        if (e.pointerType !== 'mouse') return;
        var p = e.target.closest('[data-part]'); spotlight(p && p.getAttribute('data-part'));
      });
      el.addEventListener('pointerleave', function () { spotlight(''); });
    });
    function ul(items) { return '<ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    var costTips = d.tips.filter(function (x) { return /Rp|biaya|tiket|tarif|bayar/i.test(x); }).slice(0, 2);
    var place = App.esc(d.name.split(/ & |, /)[0]);

    // Kendaraan yang bisa dipilih: pesawat (bila ada bandara dan bukan kota yang sama atau dekat) dan pilihan darat.
    function modeChoices(t) {
      var tv = Pesan.travel(d, t.from), code = App.airport(d), list = [];
      if (code && !Pesan.sameCity(t.from, code) && !Pesan.byLand(t.from, d)) list.push({ id: 'pesawat', name: 'Pesawat' });
      if (tv.opt) tv.opt.modes.forEach(function (m) { list.push(m); });
      var ids = list.map(function (m) { return m.id; });
      var id = ids.indexOf(t.mode) !== -1 ? t.mode : ids.indexOf(tv.auto) !== -1 ? tv.auto : ids[0];
      return { list: list, mode: id, land: id && id !== 'pesawat' ? App.byId(list, id) : null, opt: tv.opt };
    }
    function drawModes(t, mc) {
      var field = document.getElementById('calc-mode-field');
      field.hidden = mc.list.length < 2;
      if (field.hidden) return;
      document.getElementById('calc-mode').innerHTML = mc.list.map(function (m) {
        return '<label class="seg-option"><input type="radio" name="mode" value="' + m.id + '"' + (m.id === mc.mode ? ' checked' : '') + '>' +
          '<span>' + App.esc(m.id === 'bus' ? 'Bus' : m.id === 'mobil' ? 'Mobil' : m.id === 'kereta' ? 'Kereta' : m.name) + '</span></label>';
      }).join('');
      document.getElementById('calc-mode-note').textContent = mc.land
        ? mc.land.name + ' dari ' + Pesan.ORIGINS.filter(function (o) { return o[0] === t.from; })[0][1].split(',')[0] + ': ' + Darat.hoursLabel(mc.land.hours) + ' sekali jalan, sekitar ' + mc.opt.km + ' km.'
        : 'Tiket pesawat termurah bulan itu dari data pencarian Aviasales.';
    }

    function draw(t, q) {
      var style = App.byId(T.STYLES, t.style), it = style.items, sp = style.split, perDay = d.cost[t.style];
      var mc = modeChoices(t), land = mc.land;
      drawModes(t, mc);
      var fare = !land && q && q.kind === 'ok' ? q.fare : null;
      // Biaya kendaraan darat pulang pergi: mobil dibagi rata, kereta dan bus per orang.
      var landTotal = land ? (land.car != null ? Math.round(land.car * 2 / 1000) * 1000 : Darat.perPerson(land, 1) * t.people) : 0;
      var b = Pesan.breakdown(perDay, sp, t.days, t.people, land ? landTotal / t.people : fare ? fare.price : null);
      var r = function (v) { return App.rupiah(Math.round(v / 1000) * 1000); };
      document.getElementById('style-note').textContent = style.note;
      var label = document.getElementById('calc-total-label');
      var total = document.getElementById('calc-total');
      var sub = document.getElementById('calc-breakdown');
      var lines = document.getElementById('calc-lines');
      var note = document.getElementById('calc-note');
      var who = t.people + ' orang, ' + t.days + ' hari' + (t.days > 1 ? ' ' + b.nights + ' malam' : '');
      var times = function (unit, n) { return n + ' ' + unit + (t.people > 1 ? ' × ' + t.people + ' orang' : ''); };

      // Baris tiket pesawat menurut keadaan datanya.
      var flight, needsFlight = true, title = 'Tiket pesawat pulang pergi';
      if (land) {
        needsFlight = false;
        var rp = function (v) { return App.rupiah(v); };
        var notes = land.car != null
          ? ['Bensin sekitar ' + rp(land.fuel) + ' (Pertalite ' + rp(Darat.FUEL) + ' per liter, sekitar ' + Darat.KM_PER_L + ' km per liter)',
            land.toll ? 'Tol sekitar ' + rp(land.toll) : 'Tanpa tol']
              .concat(land.ferry ? ['Kapal penyeberangan untuk mobil ' + rp(land.ferry) + ' (' + mc.opt.ferries.join(', ') + ')'] : [])
              .concat(['Sekali jalan sekitar ' + rp(land.car) + ' per mobil' + (t.people > 1 ? ', dibagi ' + t.people + ' orang' : '')])
          : ['Sekali jalan ' + rp(land.low) + '–' + rp(land.high) + ' per orang, ' + (land.id === 'kereta' ? 'dari kelas ekonomi sampai eksekutif' : 'dari bus biasa sampai travel atau shuttle') +
              (mc.opt.ferries.length ? ', termasuk kapal ' + mc.opt.ferries.join(', ') : ''),
            'Dihitung dari tengah kisaran, pulang pergi' + (t.people > 1 ? ' × ' + t.people + ' orang' : '')]
              .concat(land.id === 'kereta' ? ['Kereta sampai stasiun terdekat; lanjutkan dengan kendaraan lokal bila tujuannya jauh dari stasiun'] : []);
        flight = line('flight', land.name + ' pulang pergi',
          'Perkiraan kasar · ' + Darat.hoursLabel(land.hours) + ' sekali jalan', App.rupiah(landTotal),
          ul(notes.map(App.esc)) +
          '<p>Jarak jalan sekitar ' + mc.opt.km + ' km. Harga dan jadwal sebenarnya bisa berbeda. ' +
            Darat.links(land, t.from, d).map(function (l) { return '<a href="' + App.esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + App.esc(l.label) + '</a>'; }).join(' · ') + '</p>');
      }
      else if (!q) flight = line('flight', title, 'Memuat harga…', '…', null, 'is-loading');
      else if (q.kind === 'same' || q.kind === 'nocode') { needsFlight = false; flight = ''; }
      else if (fare) {
        var fd = Pesan.nights(fare.depart, fare.ret) + 1;
        if (fare.via) title = 'Tiket pesawat dan perjalanan ke bandara';
        flight = line('flight', title,
          (q.alt ? 'Ke ' + q.alt.code + ' · ' : '') + 'Termurah ' + Pesan.monthLabel(fare.month) + ' · ' + App.esc(Pesan.fareSummary(fare, q.data)),
          App.rupiah(b.flight),
          '<p>Harga termurah yang tercatat untuk berangkat di ' + Pesan.monthLabel(fare.month, true) + ': ' + Pesan.rangeLabel(fare.depart, fare.ret) +
            ' (' + fd + ' hari), ' + App.rupiah(fare.price) + ' per orang pulang pergi' + (t.people > 1 ? ' × ' + t.people + ' orang' : '') + ', kelas ekonomi.</p>' +
          (q.alt ? '<p class="calc-tip">' + App.esc(Pesan.altNote(q)) + '</p>' : '') +
          ul(Pesan.fareNotes(fare, q.data).all.map(App.esc).concat(['Tanggal lain bisa berbeda harga. Bagasi dan kursi mengikuti aturan tarif maskapai.'])) +
          '<p><a href="#pesan">Lihat harga per bulan dan pesan</a></p>');
      } else {
        var why = q.kind === 'missing'
          ? 'Belum ada harga untuk ' + Pesan.monthLabel(t.depart.slice(0, 7), true) + '. <button type="button" class="link-btn calc-month" data-dep="' + q.list.filter(function (f) { return f.cheapest; })[0].depart + '">Pakai bulan termurah</button>'
          : q.kind === 'no-origin' ? 'Harga tersedia dari ' + Pesan.priceOriginNames() + '.'
          : q.kind === 'empty' ? 'Belum ada data harga untuk rute ini.'
          : 'Harga gagal dimuat.';
        flight = line('flight', title, why + ' <a href="#pesan">Cek harga tiket</a>', '—', null, 'is-missing');
      }

      var flightOk = !needsFlight || !!fare;
      label.textContent = flightOk || !q ? 'Total sekitar' : 'Total sekitar, belum termasuk tiket pesawat';
      App.tween(total, b.total, App.rupiah);
      drawStrip(b);
      sub.textContent = 'Untuk ' + who + (t.people > 1 ? ' · ' + App.rupiah(Math.round(b.total / t.people / 1000) * 1000) + ' per orang' : '');
      document.getElementById('calc-route').innerHTML = App.route(d, '', t.from);
      var barTotal = document.getElementById('cost-bar-total');
      if (barTotal) {
        App.tween(barTotal, b.total, App.rupiah);
        document.getElementById('cost-bar-sub').textContent = who + (flightOk || !q ? '' : ', belum termasuk tiket');
      }

      var meal = Pesan.mealSplit(perDay * sp.food);
      lines.innerHTML = flight +
        line('stay', 'Akomodasi', b.nights + ' malam, gaya ' + style.name.toLowerCase(), App.rupiah(b.stay),
          '<p>' + it.stay + '</p>' +
          ul(['Sekitar ' + r(perDay * sp.stay) + ' per orang per malam',
            'Kamar berdua sekitar ' + r(perDay * sp.stay * 2) + ' per malam',
            'Dihitung ' + times('malam', b.nights)]) + stayLine(t)) +
        line('food', 'Makan', t.days + ' hari', App.rupiah(b.food),
          '<p>' + it.food + '</p>' +
          ul(['Sarapan sekitar ' + App.rupiah(meal.breakfast), 'Makan siang sekitar ' + App.rupiah(meal.lunch), 'Makan malam sekitar ' + App.rupiah(meal.dinner)]) +
          '<p>Sekitar ' + r(perDay * sp.food) + ' per orang per hari, dihitung ' + times('hari', t.days) + '.</p>') +
        line('transport', 'Transport lokal', 'Selama di ' + place, App.rupiah(b.transport),
          '<p>' + it.transport + '</p>' +
          ul(['Sekitar ' + r(perDay * sp.transport) + ' per orang per hari',
            'Juga untuk perjalanan dari bandara ke penginapan, rutenya ada di bagian Cara ke sana',
            'Dihitung ' + times('hari', t.days)])) +
        line('activity', 'Tiket masuk & aktivitas', t.days + ' hari', App.rupiah(b.activity),
          '<p>' + it.activity + ' Untuk tempat dan kegiatan seperti:</p>' +
          ul(d.highlights.map(function (h) { return App.esc(h.title); })) +
          (costTips.length ? '<p class="calc-tip">Catatan biaya: ' + costTips.map(App.esc).join(' ') + '</p>' : '') +
          '<p>Sekitar ' + r(perDay * sp.activity) + ' per orang per hari, dihitung ' + times('hari', t.days) + '.</p>');
      note.innerHTML = 'Ketuk tiap pos untuk melihat isinya. Akomodasi, makan, transport, dan aktivitas adalah perkiraan kasar dari biaya harian gaya ' + style.name.toLowerCase() +
        (needsFlight ? '. Tiket pesawat memakai harga termurah bulan itu, kelas ekonomi, dari data pencarian Aviasales.' :
          land ? '. ' + App.esc(land.name) + ' adalah perkiraan kasar dari jarak, bukan harga tiket sebenarnya.' : '.') +
        ' Semua angka bisa berubah. <a href="#pesan">Cek tiket dan penginapan</a>';
    }

    document.getElementById('calc-lines').addEventListener('toggle', function (e) {
      if (e.target.dataset && e.target.dataset.key) open[e.target.dataset.key] = e.target.open;
    }, true);

    function compute(t) {
      var mine = ++seq;
      draw(t, null);
      Pesan.quote(d, t).then(function (q) { if (mine === seq) draw(t, q); });
    }

    document.querySelector('.calc').addEventListener('click', function (e) {
      var b = e.target.closest('.step');
      if (b) {
        var input = document.getElementById(b.getAttribute('data-for'));
        input.value = Math.min(+input.max, Math.max(+input.min, clamp(input) + (+b.getAttribute('data-step'))));
        trip.set(input === days ? { days: input.value } : { people: input.value });
        return;
      }
      var m = e.target.closest('.calc-month');
      if (m) trip.set({ depart: m.getAttribute('data-dep') });
    });
    [days, people].forEach(function (input) {
      input.addEventListener('input', function () {
        if (input.value === '') return;
        trip.set(input === days ? { days: clamp(input) } : { people: clamp(input) });
      });
      input.addEventListener('blur', function () { input.value = clamp(input); });
    });
    document.querySelectorAll('input[name="style"]').forEach(function (r) {
      r.addEventListener('change', function () { trip.set({ style: r.value }); });
    });
    from.addEventListener('change', function () { trip.set({ from: from.value }); });
    depart.addEventListener('change', function () { trip.set({ depart: depart.value }); });
    document.getElementById('calc-mode').addEventListener('change', function (e) {
      if (e.target.name === 'mode') trip.set({ mode: e.target.value });
    });

    // Isian ikut berubah bila rencana diubah dari bagian lain, misalnya tombol bulan termurah.
    trip.on(function (t) {
      if (document.activeElement !== days) days.value = t.days;
      if (document.activeElement !== people) people.value = t.people;
      from.value = t.from;
      depart.value = t.depart;
      document.querySelectorAll('input[name="style"]').forEach(function (r) { r.checked = r.value === t.style; });
      compute(t);
    });
    compute(trip.get());
  }

  /* Dua belas bulan ke depan: warna untuk waktu terbaik, tinggi batang untuk harga tiket termurah bulan itu.
   * Memilih bulan mengubah tanggal berangkat di perencana biaya. */
  function bindKapan(d, trip) {
    var list = document.getElementById('kapan-list'), now = document.getElementById('kapan-now'), go = document.getElementById('kapan-best');
    var best = Pesan.bestMonths(d.bestTime), months = [], fares = {}, seq = 0, bestYm = '';
    var today = trip.get().today, y = +today.slice(0, 4), m = +today.slice(5, 7) - 1;
    for (var i = 0; i < 12; i++) months.push((y + Math.floor((m + i) / 12)) + '-' + ('0' + ((m + i) % 12 + 1)).slice(-2));
    list.innerHTML = months.map(function (ym) {
      var on = best[+ym.slice(5) - 1];
      return '<button type="button" data-ym="' + ym + '" class="kapan-m' + (on ? ' is-best' : '') + '" aria-pressed="false"><span class="kapan-bar"><span></span></span>' +
        '<span class="kapan-name">' + Pesan.monthLabel(ym).split(' ')[0] + '</span></button>';
    }).join('');
    function departFor(ym) {
      if (fares[ym]) return fares[ym].depart;
      var mid = ym + '-15', soon = Pesan.addDays(today, 3);
      return mid < soon ? soon : mid;
    }
    function draw(t) {
      var ym = t.depart.slice(0, 7), prices = months.map(function (x) { return fares[x] ? fares[x].price : 0; }).filter(Boolean);
      var lo = Math.min.apply(null, prices), hi = Math.max.apply(null, prices);
      [].forEach.call(list.children, function (b, i) {
        var f = fares[months[i]], ok = best[+months[i].slice(5) - 1];
        // Tanpa harga, semua batang sama tinggi; dengan harga, yang termurah paling pendek.
        var h = !prices.length ? 0.5 : !f ? 0.12 : hi === lo ? 0.6 : 0.32 + 0.68 * (f.price - lo) / (hi - lo);
        b.querySelector('.kapan-bar span').style.transform = 'scaleY(' + h.toFixed(3) + ')';
        b.classList.toggle('is-empty', !!prices.length && !f);
        b.setAttribute('aria-pressed', String(months[i] === ym));
        b.setAttribute('aria-label', Pesan.monthLabel(months[i], true) + (ok ? ', waktu terbaik' : '') + (f ? ', tiket pesawat mulai ' + App.rupiahShort(f.price) : ''));
      });
      var on = best[+ym.slice(5) - 1], f = fares[ym];
      now.innerHTML = '<strong>' + Pesan.monthLabel(ym, true) + '</strong> ' + (on ? 'termasuk waktu terbaik' : 'di luar waktu terbaik') + (f ? ', tiket pesawat mulai <span class="num">' + App.rupiahShort(f.price) + '</span>' : '');
      document.querySelector('.kapan-tall').hidden = prices.length < 2;
      // Saran: bulan terbaik dengan tiket termurah.
      bestYm = months.filter(function (x) { return best[+x.slice(5) - 1] && (fares[x] || !prices.length); })
        .sort(function (a, b) { return prices.length ? fares[a].price - fares[b].price : 0; })[0] || '';
      go.hidden = !bestYm || bestYm === ym;
      if (bestYm) go.textContent = prices.length ? 'Paling pas: ' + Pesan.monthLabel(bestYm, true) + ', tiket ' + App.rupiahShort(fares[bestYm].price) : 'Pilih ' + Pesan.monthLabel(bestYm, true);
    }
    function load(t) {
      var mine = ++seq;
      Pesan.quote(d, t).then(function (q) {
        if (mine !== seq) return;
        fares = {};
        (q.list || []).forEach(function (f) { var k = f.depart.slice(0, 7); if (!fares[k] || f.price < fares[k].price) fares[k] = f; });
        draw(trip.get());
      });
    }
    list.addEventListener('click', function (e) { var b = e.target.closest('[data-ym]'); if (b) trip.set({ depart: departFor(b.getAttribute('data-ym')) }); });
    go.addEventListener('click', function () { if (bestYm) trip.set({ depart: departFor(bestYm) }); });
    trip.on(function (t, patch) { draw(t); if ('from' in patch) load(t); });
    draw(trip.get()); load(trip.get());
  }

  /* Lala berjalan di garis rencana harian mengikuti hari yang sedang dibaca. */
  function bindTrail(list) {
    var bird = document.createElement('div'), fill = document.createElement('div'), near = false, queued = false, last = -1, idle = 0;
    bird.className = 'trail-bird'; bird.innerHTML = App.maskot('is-lively is-paused');
    fill.className = 'trail-fill';
    list.parentNode.classList.add('has-trail');
    list.parentNode.appendChild(fill); list.parentNode.appendChild(bird);
    function update() {
      queued = false;
      var items = list.children, n = items.length; if (!n) return;
      var line = window.innerHeight * 0.55, a = items[0].getBoundingClientRect(), z = items[n - 1].getBoundingClientRect();
      var top = a.top + 13, len = Math.max(1, z.top + 13 - top), p = Math.min(1, Math.max(0, (line - top) / len)), y = p * len;
      var base = top - list.parentNode.getBoundingClientRect().top;
      fill.style.top = bird.style.top = base + 'px'; fill.style.height = len + 'px';
      fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
      bird.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
      if (Math.abs(p - last) > 0.0005) {
        last = p;
        for (var i = 0; i < n; i++) items[i].classList.toggle('is-past', items[i].getBoundingClientRect().top + 13 <= top + y + 1);
        // Sayap mengepak hanya selama halaman bergerak.
        bird.firstChild.classList.remove('is-paused');
        clearTimeout(idle); idle = setTimeout(function () { bird.firstChild.classList.add('is-paused'); }, 500);
      }
    }
    function ask() { if (near && !queued) { queued = true; requestAnimationFrame(update); } }
    new IntersectionObserver(function (en) { near = en[en.length - 1].isIntersecting; ask(); }, { rootMargin: '100px' }).observe(list);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return function () { last = -1; if (near) ask(); else update(); };
  }

  /* Rencana harian yang mengikuti lama liburan pilihan. */
  function bindItinerary(d, trip) {
    var title = document.getElementById('rencana-title');
    var list = document.getElementById('itinerary');
    var more = document.getElementById('itinerary-more');
    var lastDays = null, moveTrail = null;
    function draw(t) {
      if (t.days === lastDays) return;
      lastDays = t.days;
      var r = Pesan.planItinerary(d.itinerary, d.highlights, t.days);
      title.textContent = 'Rencana ' + t.days + ' hari';
      list.innerHTML = r.plan.map(function (p, i) {
        return '<li' + (p.extra ? ' class="is-extra"' : '') + '><span class="day">Hari ' + (i + 1) + '</span><p>' + esc(p.text) +
          (p.extra ? ' <span class="itin-tag">Tambahan</span>' : '') + '</p></li>';
      }).join('');
      if (r.skipped.length) {
        more.innerHTML = '<p class="itin-note">Belum muat dalam ' + t.days + ' hari. Tambah lama liburan untuk memasukkan:</p>' +
          '<ul class="itin-skip">' + r.skipped.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      } else if (r.plan.some(function (p) { return p.extra; })) {
        more.innerHTML = '<p class="itin-note">Hari tambahan disusun dari tempat unggulan destinasi ini. Atur sesuai minatmu.</p>';
      } else more.innerHTML = '';
      if (moveTrail) moveTrail();
    }
    trip.on(draw);
    draw(trip.get());
    if ('IntersectionObserver' in window) { moveTrail = bindTrail(list); moveTrail(); }
  }

  function related(d) {
    var area = T.areaOf(d);
    function shares(x) { return x.categories.some(function (c) { return d.categories.indexOf(c) !== -1; }); }
    var others = T.DESTINATIONS.filter(function (x) { return x.id !== d.id; });
    var sameRegion = others.filter(function (x) { return x.region === d.region; });
    var sameArea = others.filter(function (x) { return x.region !== d.region && T.areaOf(x) === area && shares(x); });
    var elsewhere = others.filter(function (x) { return T.areaOf(x) !== area && shares(x); });
    return sameRegion.concat(sameArea, elsewhere).slice(0, 3);
  }

  /* Bagian yang dilipat: judulnya selalu terlihat, isinya dibuka saat perlu. */
  function lipat(id, title, body) {
    return '<details class="lipat"' + (id ? ' id="' + id + '"' : '') + '><summary>' + esc(title) + '</summary><div class="lipat-isi">' + body + '</div></details>';
  }

  function prep(d) {
    if (!d.visa) return '';
    return lipat('persiapan', 'Visa, mata uang, dan penerbangan', '<dl class="prep">' +
      '<div><dt>Visa (paspor Indonesia)</dt><dd>' + esc(d.visa) + '</dd></div>' +
      '<div><dt>Mata uang</dt><dd>' + esc(d.currency) + '</dd></div>' +
      '<div><dt>Penerbangan dari Jakarta</dt><dd>' + esc(d.flight) + '</dd></div>' +
      '</dl><p class="prep-note">Aturan visa dan masuk negara bisa berubah sewaktu-waktu. Pastikan lagi di situs kedutaan atau imigrasi negara tujuan sebelum memesan tiket.</p>');
  }

  function render(main, d) {
    var region = App.byId(T.REGIONS, d.region);
    var cats = d.categories.map(function (c) { return '<li>' + esc(App.byId(T.CATEGORIES, c).name) + '</li>'; }).join('');
    var isSaved = App.saved.has(d.id);
    document.title = d.name + ' — Singgah';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', d.tagline);

    var more = related(d).map(function (x) {
      return '<li class="mini"><a href="destinasi.html?id=' + x.id + '">' +
        '<span class="mini-media photo">' + App.photo(x, { alt: '', widths: [500, 960], sizes: '(min-width: 720px) 380px, 100vw' }) + '</span>' +
        '<span class="mini-text"><span class="mini-name">' + esc(x.name) + '</span>' +
        '<span class="mini-place">' + esc(x.place) + '</span></span></a></li>';
    }).join('');

    var trip = Pesan.createTrip(d, App, T.STYLES);
    var credit = d.photo ? '<p class="photo-credit" id="slide-credit">Foto: ' + App.photoCredit(d) + '</p>' : '';
    main.innerHTML =
      '<nav class="crumbs" aria-label="Navigasi"><a href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Semua destinasi</a></nav>' +
      '<header class="dest-hero">' +
        '<div class="slides" id="slides"><div class="slide is-active"><div class="photo">' + App.photo(d, { alt: 'Foto ' + d.name, widths: [960, 1280, 1920], sizes: '(min-width: 1240px) 1180px, 100vw', eager: true }) + '</div></div></div>' +
        '<span id="hero-route">' + App.route(d, 'tag', trip.get().from) + '</span>' +
        '<div class="dest-hero-text">' +
          '<p class="dest-place">' + esc(d.place) + (d.place.indexOf(region.name) === -1 ? ' · ' + esc(region.name) : '') + '</p>' +
          '<h1>' + esc(d.name) + '</h1>' +
          '<p class="lede">' + esc(d.tagline) + '</p>' +
        '</div>' +
        credit +
      '</header>' +
      '<div class="dest-actions">' +
        '<ul class="tags" aria-label="Jenis wisata">' + cats + '</ul>' +
        '<button type="button" class="btn btn-save" id="save" aria-pressed="' + isSaved + '">' + saveLabel(isSaved) + '</button>' +
      '</div>' +
      '<dl class="facts">' +
        '<div><dt>' + App.icon('kalender') + 'Waktu terbaik</dt><dd>' + esc(d.bestTime) + '<span>' + esc(d.bestTimeNote) + '</span></dd></div>' +
        '<div><dt>' + App.icon('jam') + 'Lama ideal</dt><dd>' + App.daysLabel(d.days) + '</dd></div>' +
        '<div><dt>' + App.icon('dompet') + 'Biaya di tempat</dt><dd>mulai ' + App.rupiahShort(d.cost.hemat) + '<span>per orang per hari, gaya hemat, di luar tiket pesawat</span></dd></div>' +
        '<div><dt>' + App.icon('pesawat') + 'Bandara terdekat</dt><dd class="dd-small">' + esc(d.gateway) + '</dd></div>' +
      '</dl>' +
      '<section class="kapan" id="kapan" aria-labelledby="kapan-title"><div class="kapan-head"><h2 id="kapan-title">Kapan berangkat?</h2>' +
        '<p class="kapan-now" id="kapan-now" aria-live="polite"></p></div>' +
        '<div class="kapan-list" id="kapan-list" role="group" aria-label="Pilih bulan berangkat"></div>' +
        '<div class="kapan-foot"><p class="kapan-key"><span class="is-best">Waktu terbaik</span><span>Bulan lain</span><span class="kapan-tall" hidden>Makin tinggi, tiket makin mahal</span></p>' +
          '<button type="button" class="link-btn" id="kapan-best" hidden></button></div></section>' +
      '<nav class="toc" aria-label="Isi halaman"><div class="toc-inner">' +
        '<a href="#tentang">Ringkasan</a><a href="#rencana">Rencana</a><a href="#calc">Biaya</a><a href="#pesan">Tiket & hotel</a>' +
        (d.photo ? '<a href="#galeri">Foto</a>' : '') + '<a href="#info">Info lain</a>' +
      '</div></nav>' +
      '<div class="dest-layout">' +
        '<div class="dest-main">' +
          '<section id="tentang"><h2>Tentang ' + esc(d.name) + '</h2><p class="summary">' + esc(d.summary) + '</p></section>' +
          '<section><h2>Yang jangan dilewatkan</h2><ul class="highlights">' +
            d.highlights.map(function (h, i) { return '<li><span class="hl-num" aria-hidden="true">' + (i + 1) + '</span><div><h3>' + esc(h.title) + '</h3><p>' + esc(h.text) + '</p></div></li>'; }).join('') +
          '</ul></section>' +
          '<section id="rencana" aria-labelledby="rencana-title"><h2 id="rencana-title"></h2>' +
            '<p class="itin-intro">Mengikuti lama liburan di <a href="#calc">perencana biaya</a>.</p>' +
            '<ol class="itinerary" id="itinerary"></ol><div id="itinerary-more"></div></section>' +
        '</div>' +
        // Di HP perencana biaya berada di antara rencana harian dan tiket; di layar lebar menjadi kolom samping.
        '<aside class="dest-aside">' + calculator(d, trip.get()) + '</aside>' +
        '<div class="dest-main dest-rest">' +
          Pesan.section() +
          (d.photo ? '<section id="galeri" class="galeri" aria-labelledby="galeri-title"><h2 id="galeri-title">Foto & video</h2>' +
            '<ul class="galeri-grid" id="galeri-grid"></ul>' +
            '<button type="button" class="btn btn-quiet" id="galeri-semua" hidden></button>' +
            lipat('', 'Video', '<div class="video" id="video"></div>') + '</section>' : '') +
          '<section id="info"><h2>Info lain</h2>' +
            lipat('cara', 'Cara ke sana', '<p>' + esc(d.access) + '</p>') +
            prep(d) +
            lipat('tips', 'Tips', '<ul class="tips">' + d.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>') +
            (window.Peta && d.coords ? lipat('peta', 'Peta dan fasilitas terdekat', Peta.section()) : '') +
          '</section>' +
        '</div>' +
      '</div>' +
      (more ? '<section class="more"><h2>Destinasi lain yang mirip</h2><ul class="mini-list">' + more + '</ul></section>' : '') +
      '<div class="cost-bar" id="cost-bar" hidden><div class="cost-bar-text"><span class="cost-bar-label">Perkiraan total</span>' +
        '<strong class="num" id="cost-bar-total"></strong><span class="cost-bar-sub" id="cost-bar-sub"></span></div>' +
        '<a class="btn" href="#calc">Lihat rincian</a></div>';

    Pesan.mount(d, trip, App);
    if (window.Peta && d.coords) Peta.mount(d);

    var save = document.getElementById('save');
    save.addEventListener('click', function () {
      var now = App.saved.toggle(d.id);
      save.setAttribute('aria-pressed', String(now));
      save.innerHTML = saveLabel(now);
    });
    document.addEventListener('saved-change', function (e) {
      if (e.detail.id) return;
      var now = App.saved.has(d.id);
      save.setAttribute('aria-pressed', String(now));
      save.innerHTML = saveLabel(now);
    });

    bindKapan(d, trip);
    bindItinerary(d, trip);
    bindCalculator(d, trip);
    trip.on(function (t) { document.getElementById('hero-route').innerHTML = App.route(d, 'tag', t.from); });
    bindToc();
    if (d.photo) { bindSlides(d); bindVideos(d); }
  }

  /* ---- Galeri foto dari Wikimedia Commons ----
   * Foto pertama tiap tempat yang jangan dilewatkan sudah tersimpan di data situs (h.photo, dari data/unggulan.json).
   * Foto tambahannya dicari langsung dari browser pengunjung (satu permintaan per tempat) dan disimpan 7 hari di perangkat. Hanya foto lanskap besar dengan lisensi
   * CC0, domain publik, CC BY, atau CC BY-SA, dan nama berkasnya harus memuat nama tempat itu. */
  var GALLERY_DAYS = 7;
  var EN = [['air terjun', 'waterfall'], ['kota tua', 'old town'], ['taman nasional', 'national park'], ['pantai', 'beach'], ['gunung', 'mount'], ['danau', 'lake'],
    ['kepulauan', 'islands'], ['pulau', 'island'], ['kuil', 'temple'], ['masjid', 'mosque'], ['benteng', 'fort'], ['kastel', 'castle'], ['istana', 'palace'],
    ['taman', 'park'], ['pasar', 'market'], ['desa', 'village'], ['sungai', 'river'], ['teluk', 'bay'], ['gereja', 'church'], ['jembatan', 'bridge'],
    ['lembah', 'valley'], ['bukit', 'hill'], ['hutan', 'forest'], ['ngarai', 'gorge'], ['goa', 'cave'], ['gua', 'cave'], ['kawah', 'crater'],
    ['biara', 'monastery'], ['katedral', 'cathedral'], ['menara', 'tower'], ['gurun', 'desert'], ['tebing', 'cliffs'], ['kebun', 'garden']];
  var STOP = ['dan', 'di', 'ke', 'dari', 'yang', 'serta', 'atau', 'untuk', 'dengan', 'the', 'of', 'tur', 'jalan', 'kaki', 'malam', 'pagi', 'sore', 'hari',
    'naik', 'kuliner', 'makan', 'wisata', 'kota', 'sekitar', 'perjalanan', 'sehari', 'menyelam', 'snorkeling', 'selam', 'berenang', 'melihat',
    'pemandangan', 'matahari', 'terbit', 'terbenam', 'kapal', 'perahu', 'pusat', 'lama', 'baru', 'besar', 'kecil'];
  var GENERIC = ['beach', 'mount', 'lake', 'islands', 'island', 'temple', 'mosque', 'fort', 'castle', 'palace', 'park', 'market', 'village', 'river', 'bay',
    'church', 'old', 'town', 'bridge', 'valley', 'hill', 'forest', 'gorge', 'cave', 'crater', 'monastery', 'cathedral', 'tower', 'desert', 'cliffs',
    'garden', 'national', 'waterfall', 'new', 'great', 'grand'];
  var LICENSE_OK = /^(CC0|Public domain|PD|CC BY(-SA)? (2\.0|2\.5|3\.0|4\.0))$/i;
  function fold(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function terms(title) {
    var t = fold(title).replace(/[’'()]/g, ' ');
    EN.forEach(function (p) { t = t.replace(new RegExp('\\b' + p[0] + '\\b', 'g'), p[1]); });
    return t.split(/[\s,&\/:;.–-]+/).filter(function (w) { return w.length >= 3 && STOP.indexOf(w) === -1; });
  }
  function stripHtml(h) { var el = document.createElement('div'); el.innerHTML = String(h || ''); return el.textContent.replace(/\s+/g, ' ').trim(); }
  // Satu pencarian Commons; mengembalikan foto yang lolos saringan, yang berlabel Quality image didahulukan.
  function commonsSearch(q, key, used, caption, limit) {
    var url = 'https://commons.wikimedia.org/w/api.php?origin=*&format=json&action=query&generator=search&gsrnamespace=6&gsrlimit=' + (limit || 20) +
      '&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap') + '&prop=imageinfo|categories&clcategories=Category:Quality_images|Category:Featured_pictures_on_Wikimedia_Commons' +
      '&iiprop=url|size|extmetadata&iiextmetadatafilter=LicenseShortName|LicenseUrl|Artist';
    function attempt(left) {
      return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
        if (j.error && left) return new Promise(function (res) { setTimeout(res, 1500); }).then(function () { return attempt(left - 1); });
        var pages = Object.keys((j.query && j.query.pages) || {}).map(function (k) { return j.query.pages[k]; }).sort(function (a, b) { return a.index - b.index; });
        var out = [];
        pages.forEach(function (p) {
          var ii = p.imageinfo && p.imageinfo[0]; if (!ii) return;
          var m = ii.extmetadata || {}, lic = stripHtml(m.LicenseShortName && m.LicenseShortName.value);
          var path = ii.url.split('?')[0].replace('https://upload.wikimedia.org/wikipedia/commons/', '');
          if (!LICENSE_OK.test(lic) || used.indexOf(path) !== -1 || ii.width < 1500 || ii.width < ii.height * 1.25 || !/\.jpe?g$/i.test(path)) return;
          var name = fold(p.title);
          if (!key.some(function (w) { return name.indexOf(w) !== -1; })) return;
          out.push({ path: path, w: ii.width, by: stripHtml(m.Artist && m.Artist.value).replace(/\s*\(talk\)$/i, '').slice(0, 60) || 'Wikimedia Commons',
            license: lic.replace(/^(Public domain|PD)$/i, 'Domain publik'),
            licenseUrl: /^CC BY/i.test(lic) && m.LicenseUrl ? m.LicenseUrl.value.replace(/^http:/, 'https:') : '', caption: caption, quality: !!p.categories });
        });
        return out.sort(function (a, b) { return b.quality - a.quality; });
      }).catch(function () { return []; });
    }
    return attempt(1);
  }
  // Foto untuk satu tempat: cari dengan nama destinasi dulu, lalu tanpa nama destinasi bila tidak ketemu.
  function searchPhotos(h, place, used) {
    var ts = terms(h.title), key = ts.filter(function (w) { return GENERIC.indexOf(w) === -1; });
    if (!key.length) return Promise.resolve([]);
    var extra = place.filter(function (w) { return ts.indexOf(w) === -1; });
    return commonsSearch(ts.concat(extra).join(' '), key, used, h.title).then(function (list) {
      if (list.length || !extra.length) return list;
      return commonsSearch(ts.join(' '), key, used, h.title);
    });
  }
  // Nama berkas tanpa angka dan tanda baca, agar foto berurutan dari satu sesi ("X 01", "X 02") tidak tampil dua kali.
  function stem(path) {
    return fold(decodeURIComponent(path.split('/').pop())).replace(/\.[a-z]+$/, '').replace(/[\d_().,\s-]+/g, ' ').trim();
  }
  var GALLERY_MAX = 11; // ditambah foto utama, paling banyak 12 foto
  // Foto tetap dari data situs, berurutan sesuai daftar tempat unggulan. Selalu tampil paling depan setelah foto utama.
  function fixedPhotos(d) {
    return d.highlights.filter(function (h) { return h.photo; }).map(function (h) {
      var p = { caption: h.title }; Object.keys(h.photo).forEach(function (k) { p[k] = h.photo[k]; });
      return p;
    });
  }
  function loadGallery(d) {
    var key = 'galeri:' + d.id, cached = App.store.get(key);
    var fixed = fixedPhotos(d);
    var fresh = cached && cached.v === 5 && cached.t > Date.now() - GALLERY_DAYS * 864e5;
    // Simpanan lama tidak dipakai bila foto tetap di data situs sudah berganti.
    if (fresh && fixed.every(function (f) { return cached.list.some(function (x) { return x.path === f.path && x.caption === f.caption && x.note === f.note; }); })) return Promise.resolve(cached.list);
    var nameTerms = terms(d.name).filter(function (w) { return GENERIC.indexOf(w) === -1; });
    var place = nameTerms.slice(0, 1);
    var used = [d.photo.path];
    var list = [], seen = used.slice(), stems = [stem(d.photo.path)];
    function add(x) {
      if (!x || list.length >= GALLERY_MAX || seen.indexOf(x.path) !== -1 || stems.indexOf(stem(x.path)) !== -1) return false;
      seen.push(x.path); stems.push(stem(x.path)); list.push(x);
      return true;
    }
    fixed.forEach(add);
    return Promise.all(d.highlights.map(function (h) { return searchPhotos(h, place, used); })).then(function (found) {
      // Tempat yang belum punya foto didahulukan, lalu foto kedua tiap tempat.
      found.forEach(function (r, i) { if (!d.highlights[i].photo) r.some(add); });
      found.forEach(function (r) { r.some(add); });
      if (list.length >= GALLERY_MAX || !nameTerms.length) return list;
      // Ditambah foto destinasi itu secara umum, hanya yang berlabel Quality image atau Featured picture di Commons.
      return commonsSearch(nameTerms.slice(0, 2).join(' '), nameTerms.slice(0, 1), seen, d.name, 40).then(function (more) {
        more.filter(function (x) { return x.quality; }).forEach(add);
        return list;
      });
    }).then(function (list) {
      // Hasil tanpa foto tambahan (mis. server sibuk) tidak disimpan agar dicoba lagi di kunjungan berikutnya.
      if (list.length > fixed.length) App.store.set(key, { v: 5, t: Date.now(), list: list });
      return list;
    });
  }

  /* ---- Video dari Wikimedia Commons ----
   * Dicari hanya saat bagian Foto & video mulai terlihat. Saringannya ketat karena pencarian video Commons
   * juga memuat animasi ilmiah dan berita lama: nama destinasi harus ada di judul berkas, lisensinya bebas,
   * resolusi minimal 720p, dan durasinya 15 detik sampai 15 menit. Tautan pencarian YouTube selalu tersedia. */
  var NOT_TRAVEL = /\b(regulation|protein|cell|cells|molecul|simulation|journal|study|patients|experiment|lecture|interview|conference|webinar|nieuws|customs|bea cukai|pidato|rapat)\b/;
  function loadVideos(d) {
    var key = 'video:' + d.id, cached = App.store.get(key);
    if (cached && cached.v === 1 && cached.t > Date.now() - GALLERY_DAYS * 864e5) return Promise.resolve(cached.list);
    var nameTerms = terms(d.name).filter(function (w) { return GENERIC.indexOf(w) === -1; });
    if (!nameTerms.length) return Promise.resolve([]);
    var keyWord = nameTerms[0];
    var url = 'https://commons.wikimedia.org/w/api.php?origin=*&format=json&action=query&generator=search&gsrnamespace=6&gsrlimit=20' +
      '&gsrsearch=' + encodeURIComponent(nameTerms.slice(0, 2).join(' ') + ' filetype:video') +
      '&prop=videoinfo&viprop=url|size|extmetadata|derivatives&viurlwidth=960&viextmetadatafilter=LicenseShortName|LicenseUrl|Artist';
    function attempt(left) {
      return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
        if (j.error && left) return new Promise(function (res) { setTimeout(res, 1500); }).then(function () { return attempt(left - 1); });
        var pages = Object.keys((j.query && j.query.pages) || {}).map(function (k) { return j.query.pages[k]; }).sort(function (a, b) { return a.index - b.index; });
        var out = [];
        pages.forEach(function (p) {
          var v = p.videoinfo && p.videoinfo[0]; if (!v) return;
          var m = v.extmetadata || {}, lic = stripHtml(m.LicenseShortName && m.LicenseShortName.value);
          var title = fold(p.title.replace(/^File:/, '')).replace(/\.[a-z0-9]+$/, '');
          var dur = v.duration || 0, big = Math.max(v.width, v.height);
          if (!LICENSE_OK.test(lic) || big < 1280 || dur < 15 || dur > 900) return;
          if (!new RegExp('\\b' + keyWord + '\\b').test(title) || NOT_TRAVEL.test(title) || (title.match(/-/g) || []).length > 4) return;
          var srcs = (v.derivatives || []).filter(function (x) { return /(720p|480p)\.vp9\.webm|360p\.mpeg4\.mov|480p\.mpeg4|720p\.mpeg4/.test(x.transcodekey || ''); })
            .sort(function (a, b) { return (b.height || 0) - (a.height || 0); }).map(function (x) { return { src: x.src, type: x.type }; });
          if (!srcs.length) return;
          out.push({ title: p.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '), page: v.descriptionurl, poster: v.thumburl,
            srcs: srcs.slice(0, 3), portrait: v.height > v.width, dur: Math.round(dur),
            by: stripHtml(m.Artist && m.Artist.value).replace(/\s*\(talk\)$/i, '').slice(0, 60) || 'Wikimedia Commons',
            license: lic.replace(/^(Public domain|PD)$/i, 'Domain publik'),
            licenseUrl: /^CC BY/i.test(lic) && m.LicenseUrl ? m.LicenseUrl.value.replace(/^http:/, 'https:') : '' });
        });
        // Video mendatar didahulukan.
        return out.sort(function (a, b) { return a.portrait - b.portrait; }).slice(0, 2);
      }).catch(function () { return null; });
    }
    return attempt(1).then(function (list) {
      if (list) App.store.set(key, { v: 1, t: Date.now(), list: list });
      return list || [];
    });
  }
  function youtubeUrl(d) {
    var q = d.country ? d.name + ' ' + d.country + ' travel' : d.name + ' wisata';
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  }
  function durLabel(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function bindVideos(d) {
    var box = document.getElementById('video'); if (!box) return;
    var yt = '<p class="video-yt"><a href="' + esc(youtubeUrl(d)) + '" target="_blank" rel="noopener noreferrer">' + App.icon('play') +
      'Tonton video di YouTube<span class="visually-hidden">: ' + esc(d.name) + ' (tab baru)</span></a></p>';
    box.innerHTML = '<p class="video-status">Mencari video…</p>' + yt;
    function run() {
      loadVideos(d).then(function (list) {
        box.innerHTML = list.map(function (v) {
          return '<figure class="video-item' + (v.portrait ? ' is-portrait' : '') + '">' +
            '<video controls preload="none" playsinline' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + '>' +
              v.srcs.map(function (x) { return '<source src="' + esc(x.src) + '" type="' + esc(x.type) + '">'; }).join('') +
            '</video>' +
            '<figcaption><span class="video-title">' + esc(v.title) + '</span> <span class="num">' + durLabel(v.dur) + '</span><br>Video: <a href="' + esc(v.page) + '" target="_blank" rel="noopener noreferrer">' + esc(v.by) + '</a> · ' +
              (v.licenseUrl ? '<a href="' + esc(v.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(v.license) + '</a>' : esc(v.license)) + '</figcaption>' +
          '</figure>';
        }).join('') + (list.length ? '' : '<p class="video-status">Belum ada video berlisensi bebas untuk ' + esc(d.name) + ' di Wikimedia Commons.</p>') + yt;
      });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); run(); } }, { rootMargin: '400px' });
      io.observe(box);
    } else run();
  }

  /* ---- Penampil foto layar penuh ---- */
  function viewer(d, slides) {
    var dlg = document.createElement('dialog');
    dlg.className = 'viewer';
    dlg.setAttribute('aria-label', 'Foto ' + d.name);
    dlg.innerHTML = '<div class="viewer-stage"></div>' +
      '<button type="button" class="viewer-close" aria-label="Tutup">' + App.icon('tutup') + '</button>' +
      '<button type="button" class="slide-nav slide-prev" aria-label="Foto sebelumnya">' + App.icon('kiri') + '</button>' +
      '<button type="button" class="slide-nav slide-next" aria-label="Foto berikutnya">' + App.icon('kanan') + '</button>' +
      '<p class="viewer-info"><span class="viewer-count num"></span> <span class="viewer-cap"></span></p>';
    document.body.appendChild(dlg);
    var stage = dlg.querySelector('.viewer-stage'), at = 0;
    function show(i) {
      at = (i + slides.length) % slides.length;
      var x = slides[at];
      stage.innerHTML = App.photo(x, { alt: 'Foto ' + x.caption + ', ' + d.name, widths: [1280, 1920], sizes: '100vw', eager: true });
      dlg.querySelector('.viewer-count').textContent = (at + 1) + ' / ' + slides.length;
      dlg.querySelector('.viewer-cap').innerHTML = '<strong>' + esc(x.caption) + '</strong> · Foto: ' + App.photoCredit(x);
    }
    /* Foto kecil membesar ke layar penuh dan kembali ke tempatnya saat ditutup. Nama transisi dipinjam dari foto utama,
     * jadi foto utama melepasnya sementara. */
    var from = null, hero = document.querySelector('.dest-hero .slides');
    function morph(before, change, after) {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || calm || !from) { change(); return; }
      if (hero) hero.style.viewTransitionName = 'none';
      before.style.viewTransitionName = 'foto-layar';
      var other = null, clean = function () {
        before.style.viewTransitionName = ''; if (other) other.style.viewTransitionName = ''; if (hero) hero.style.viewTransitionName = '';
      };
      document.startViewTransition(function () {
        change(); before.style.viewTransitionName = ''; other = after();
        if (other) other.style.viewTransitionName = 'foto-layar';
        var img = stage.querySelector('img');
        // Tunggu fotonya siap sebentar supaya yang membesar bukan kotak kosong.
        return dlg.open && img && !img.complete ? Promise.race([img.decode().catch(function () {}), new Promise(function (r) { setTimeout(r, 350); })]) : null;
      }).finished.then(clean, clean);
    }
    function shut() {
      var img = stage.querySelector('img'), r = from && from.getBoundingClientRect();
      // Bila sudah pindah ke foto lain atau asalnya tidak terlihat, tutup biasa.
      if (!img || at !== opened || !r || r.bottom < 0 || r.top > window.innerHeight) { dlg.close(); return; }
      morph(img, function () { dlg.close(); }, function () { return from; });
    }
    var opened = 0;
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); shut(); });
    dlg.querySelector('.viewer-close').addEventListener('click', shut);
    dlg.querySelector('.slide-prev').addEventListener('click', function () { show(at - 1); });
    dlg.querySelector('.slide-next').addEventListener('click', function () { show(at + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      else if (e.key === 'ArrowRight') show(at + 1);
    });
    var startX = null;
    stage.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
      else if (e.target === stage) shut();
      stage.style.transform = '';
    });
    // Foto ikut bergeser bersama jari.
    stage.addEventListener('pointermove', function (e) { if (startX !== null) stage.style.transform = 'translateX(' + (e.clientX - startX) * 0.6 + 'px)'; });
    stage.addEventListener('pointercancel', function () { startX = null; stage.style.transform = ''; });
    return { open: function (i, thumb) {
      from = thumb || null; opened = i;
      var reveal = function () { show(i); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
      if (from) morph(from, reveal, function () { return stage.querySelector('img'); }); else reveal();
    } };
  }

  /* Slideshow foto di hero dan galeri Foto & video. Di layar lebar slideshow berganti sendiri tiap 6 detik sampai pengguna
   * menyentuhnya; bisa digeser, diklik panahnya, atau dengan tombol panah keyboard. Ketuk foto untuk layar penuh. */
  function bindSlides(d) {
    var grid = document.getElementById('galeri-grid');
    var first = [{ id: d.id, name: d.name, caption: d.name, photo: d.photo, scene: d.scene }];
    function renderGrid(slides, view) {
      grid.innerHTML = slides.map(function (x, i) {
        return '<li><button type="button" data-i="' + i + '" aria-label="Lihat foto ' + esc(x.caption) + ' layar penuh">' +
          '<span class="photo">' + App.photo(x, { alt: '', widths: [500, 960], sizes: i === 0 ? '(min-width: 980px) 480px, 100vw' : '(min-width: 980px) 240px, 50vw' }) + '</span>' +
          '<span class="galeri-cap">' + esc(x.caption) + '</span></button></li>';
      }).join('');
      // Tiga foto dulu; sisanya dibuka lewat tombol.
      var all = document.getElementById('galeri-semua');
      all.hidden = slides.length <= 3 || grid.classList.contains('is-all');
      all.textContent = 'Lihat semua ' + slides.length + ' foto';
      all.onclick = function () {
        grid.classList.add('is-all'); all.hidden = true;
        grid.children[3].querySelector('button').focus({ preventScroll: true });
      };
      grid.onclick = function (e) { var b = e.target.closest('button[data-i]'); if (b) view.open(+b.getAttribute('data-i'), b.querySelector('.photo')); };
    }
    function toSlides(list) {
      return first.concat(list.map(function (g) {
        // note = keterangan jujur bila foto bukan persis di tempat itu, mis. 'Pantai lain di Tioman'.
        return { id: d.id, name: g.note || g.caption, caption: g.note || g.caption, place: g.caption, photo: g, scene: d.scene };
      }));
    }
    // Foto dari data situs langsung tampil; foto tambahan menyusul setelah pencarian selesai.
    var early = toSlides(fixedPhotos(d)), earlyView = viewer(d, early);
    renderGrid(early, earlyView);
    dressHighlights(d, early, earlyView);
    /* Slideshow di foto utama. Tiap foto baru dimuat menjelang gilirannya, bukan semuanya sekaligus. */
    var started = false;
    function slideshow(slides, view) {
      if (started || slides.length < 2) return;
      started = true;
      var hero = document.querySelector('.dest-hero'), box = document.getElementById('slides');
      var credit = document.getElementById('slide-credit');
      slides.slice(1).forEach(function () { box.insertAdjacentHTML('beforeend', '<div class="slide"></div>'); });
      function fill(i) {
        var x = slides[i], el = box.children[i];
        if (!el.firstChild) el.innerHTML = '<div class="photo">' + App.photo(x, { alt: 'Foto ' + x.caption + ', ' + d.name, widths: [960, 1280, 1920], sizes: '(min-width: 1240px) 1180px, 100vw', eager: true }) + '</div>';
      }
      hero.classList.add('has-slides');
      hero.setAttribute('aria-roledescription', 'slideshow');
      hero.insertAdjacentHTML('beforeend',
        '<button type="button" class="slide-nav slide-prev" aria-label="Foto sebelumnya">' + App.icon('kiri') + '</button>' +
        '<button type="button" class="slide-nav slide-next" aria-label="Foto berikutnya">' + App.icon('kanan') + '</button>' +
        '<a class="slide-count num" href="#galeri" aria-live="polite"></a>');
      var els = box.children, count = hero.querySelector('.slide-count'), at = 0, timer = null, stopped = false;
      function show(i) {
        at = (i + slides.length) % slides.length;
        fill(at);
        [].forEach.call(els, function (el, j) { el.classList.toggle('is-active', j === at); });
        var x = slides[at];
        credit.innerHTML = (at ? '<span class="slide-caption">' + esc(x.caption) + '</span> · ' : '') + 'Foto: ' + App.photoCredit(x);
        count.innerHTML = (at + 1) + ' / ' + slides.length + '<span class="visually-hidden"> foto, lihat semua</span>';
        // Muat foto berikutnya lebih dulu agar pergantian mulus. Di HP menunggu sampai pengguna mulai menggeser foto.
        if (!App.PHONE || stopped) fill((at + 1) % slides.length);
      }
      function stop() { stopped = true; clearInterval(timer); }
      function go(step) { stop(); show(at + step); }
      hero.querySelector('.slide-prev').addEventListener('click', function () { go(-1); });
      hero.querySelector('.slide-next').addEventListener('click', function () { go(1); });
      hero.tabIndex = -1;
      hero.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'ArrowRight') go(1);
      });
      // Geser dengan jari atau tetikus; ketukan biasa membuka layar penuh.
      var startX = null;
      box.addEventListener('pointerdown', function (e) { startX = e.clientX; });
      box.addEventListener('pointerup', function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX; startX = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        else if (Math.abs(dx) < 6) { stop(); view.open(at); }
      });
      box.style.cursor = 'zoom-in';
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function tick() { if (!stopped && !document.hidden && !hero.matches(':hover, :focus-within')) show(at + 1); }
      if (!calm && !App.PHONE) timer = setInterval(tick, 6000);
      show(0);
    }
    function more() {
      loadGallery(d).then(function (list) {
        if (!list || !list.length) return;
        var slides = toSlides(list), view = viewer(d, slides);
        renderGrid(slides, view);
        dressHighlights(d, slides, view);
        slideshow(slides, view);
      });
    }
    // Di HP slideshow memakai foto dari data situs, dan foto tambahan baru dicari saat galeri hampir terlihat.
    if (App.PHONE && 'IntersectionObserver' in window) {
      slideshow(early, earlyView);
      var near = new IntersectionObserver(function (en) { if (en[en.length - 1].isIntersecting) { near.disconnect(); more(); } }, { rootMargin: '600px' });
      near.observe(grid);
    } else more();
  }

  /* Tempat unggulan yang fotonya ketemu mendapat foto, dan bisa diketuk untuk melihatnya layar penuh. */
  function dressHighlights(d, slides, view) {
    [].forEach.call(document.querySelectorAll('.highlights li'), function (li) {
      var h3 = li.querySelector('h3'), at = -1, title = d.highlights[+li.querySelector('.hl-num').textContent - 1].title;
      slides.some(function (x, i) { if (i && x.place === title) { at = i; return true; } return false; });
      if (at === -1) return;
      var open = function () { view.open(at, li.querySelector('.hl-photo')); };
      // Sudah berfoto dari data situs: cukup sambungkan ke penampil yang baru.
      if (li.classList.contains('has-photo')) { li.querySelector('.hl-open').onclick = open; return; }
      li.classList.add('has-photo');
      li.insertAdjacentHTML('afterbegin', '<span class="photo hl-photo">' + App.photo(slides[at], { alt: '', widths: [500, 960], sizes: '(min-width: 600px) 340px, 100vw' }) +
        (slides[at].photo.note ? '<span class="galeri-cap">' + esc(slides[at].photo.note) + '</span>' : '') + '</span>');
      h3.innerHTML = '<button type="button" class="hl-open">' + h3.innerHTML + '<span class="visually-hidden">, lihat foto</span></button>';
      h3.firstChild.onclick = open;
    });
  }

  /* Navigasi isi halaman: tandai bagian yang sedang dibaca, dan tampilkan ringkasan biaya
   * di bawah layar ponsel saat perencana biaya tidak terlihat. */
  function bindToc() {
    var links = [].slice.call(document.querySelectorAll('.toc a'));
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    function mark() {
      // Di layar lebar perencana biaya ada di kolom samping, jadi tidak ikut menentukan bagian yang sedang dibaca.
      var wide = window.innerWidth >= 980, current = 0, best = -Infinity;
      targets.forEach(function (el, i) {
        if (!el || (wide && el.id === 'calc')) return;
        var top = el.getBoundingClientRect().top;
        if (top <= 160 && top > best) { best = top; current = i; }
      });
      // Hanya ubah tanda saat bagiannya berganti, supaya menggeser tidak memicu hitung ulang gaya tiap bingkai.
      if (current === mark.last) return;
      mark.last = current;
      links.forEach(function (a, i) {
        if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      var active = links[current], box = active && active.parentNode;
      if (box && box.scrollWidth > box.clientWidth &&
        (active.offsetLeft < box.scrollLeft || active.offsetLeft + active.offsetWidth > box.scrollLeft + box.clientWidth)) {
        box.scrollTo({ left: active.offsetLeft - 24 });
      }
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; mark(); });
    }, { passive: true });
    mark();

    // Tautan ke bagian yang dilipat (misalnya #tips) langsung membukanya.
    var openHash = function () {
      var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
    };
    window.addEventListener('hashchange', openHash);
    openHash();
    window.addEventListener('beforeprint', function () { document.querySelectorAll('#info details').forEach(function (x) { x.open = true; }); });

    var bar = document.getElementById('cost-bar'), calc = document.getElementById('calc');
    if (bar && calc && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var e = entries[0];
        bar.hidden = e.isIntersecting;
      }).observe(calc);
    }
  }

  function loadFailed(main) {
    document.title = 'Gagal memuat — Singgah';
    main.innerHTML =
      '<div class="empty empty-page">' +
        '<h1>Halaman belum bisa dimuat</h1>' +
        '<p>Periksa koneksi internet, lalu coba lagi.</p>' +
        '<button type="button" class="btn" onclick="location.reload()">Coba lagi</button>' +
      '</div>';
  }

  /* Data kartu sudah ada di js/ringkas.js; isi lengkapnya (rencana, tips, visa, dan lainnya) dimuat dari
   * data/detail/<id>.json. Halaman sudah mulai memuatnya lewat skrip kecil di <head> (window.DETAIL). */
  document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main');
    var id = new URLSearchParams(location.search).get('id');
    var d = id && App.byId(T.DESTINATIONS, id);
    if (!d) { notFound(main); return; }
    var detail = window.DETAIL || App.getJson('data/detail/' + d.id + '.json');
    // Riwayat singkat untuk saran di kotak cari beranda.
    App.store.set('dilihat', [d.id].concat(App.store.get('dilihat', []).filter(function (x) { return x !== d.id; })).slice(0, 8));
    // Bila sedang ada transisi foto dari halaman sebelumnya, isi halaman dipasang setelah transisinya selesai.
    var ready = window.VT ? window.VT.catch(function () {}) : Promise.resolve();
    Promise.all([detail, ready]).then(function (r) {
      var full = r[0];
      Object.keys(full).forEach(function (k) { d[k] = full[k]; });
      render(main, d);
      // Foto kecil yang sudah tampil menjadi latar sampai foto besarnya selesai dimuat.
      if (window.MASUK) document.querySelector('.dest-hero .photo').style.backgroundImage = 'url("' + window.MASUK.src.replace(/["\\]/g, '') + '")';
    }, function () { loadFailed(main); });
  });
})();
