/* Ilustrasi lanskap tiap destinasi, digambar dengan SVG.
 * scene.palette: [langit atas, langit bawah, matahari, jauh, tengah, dekat, air/tanah] */
(function (global) {
  'use strict';

  var W = 400, H = 240, uid = 0;

  function rng(str) {
    var s = 0;
    for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 2147483647;
    s = s || 1;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  function n(v) { return Math.round(v * 10) / 10; }

  // Punggung bukit bergelombang dari kiri ke kanan, ditutup ke bawah.
  function ridge(r, baseY, amp, step, color, extra) {
    var pts = [];
    for (var x = -40; x <= W + 40; x += step) pts.push([x, baseY - r() * amp]);
    var d = 'M-40 ' + H + ' L' + pts[0][0] + ' ' + n(pts[0][1]);
    for (var i = 1; i < pts.length; i++) {
      var mx = (pts[i - 1][0] + pts[i][0]) / 2, my = (pts[i - 1][1] + pts[i][1]) / 2;
      d += ' Q' + pts[i - 1][0] + ' ' + n(pts[i - 1][1]) + ' ' + n(mx) + ' ' + n(my);
    }
    d += ' L' + (W + 40) + ' ' + H + ' Z';
    return '<path d="' + d + '" fill="' + color + '"' + (extra || '') + '/>';
  }

  function sky(p, id) {
    return '<defs><linearGradient id="s' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/></linearGradient>' +
      '<linearGradient id="w' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + p[6] + '" stop-opacity=".75"/><stop offset="1" stop-color="' + p[6] + '"/></linearGradient></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#s' + id + ')"/>';
  }

  function sun(p, s, r) {
    return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + (r || 22) + '" fill="' + p[2] + '"/>';
  }

  function sea(id, y) {
    return '<rect y="' + y + '" width="' + W + '" height="' + (H - y) + '" fill="url(#w' + id + ')"/>';
  }

  function glints(s, y) {
    var out = '';
    for (var i = 0; i < 5; i++) {
      var w = 34 - i * 5, yy = y + 6 + i * 9;
      out += '<rect x="' + n(s[0] - w / 2 + (i % 2 ? 6 : -4)) + '" y="' + yy + '" width="' + w + '" height="2" rx="1" fill="#fff" opacity=".45"/>';
    }
    return out;
  }

  function palm(x, y, h, color, lean) {
    var tx = x + lean, ty = y - h;
    var d = '<path d="M' + x + ' ' + y + ' Q' + n(x + lean * 0.2) + ' ' + n(y - h * 0.5) + ' ' + tx + ' ' + ty + '" stroke="' + color + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    var fronds = [[-34, 8], [-26, -10], [-8, -20], [14, -18], [30, -4], [34, 12]];
    fronds.forEach(function (f) {
      d += '<path d="M' + tx + ' ' + ty + ' Q' + n(tx + f[0] * 0.5) + ' ' + n(ty + f[1] - 12) + ' ' + n(tx + f[0]) + ' ' + n(ty + f[1] + 6) +
        ' Q' + n(tx + f[0] * 0.55) + ' ' + n(ty + f[1] - 4) + ' ' + tx + ' ' + ty + 'Z" fill="' + color + '"/>';
    });
    return d;
  }

  function mushroom(cx, base, w, h, color) {
    return '<path d="M' + n(cx - w * 0.36) + ' ' + base +
      ' Q' + n(cx - w * 0.56) + ' ' + n(base - h * 0.3) + ' ' + n(cx - w * 0.5) + ' ' + n(base - h * 0.62) +
      ' Q' + n(cx - w * 0.42) + ' ' + n(base - h) + ' ' + cx + ' ' + n(base - h) +
      ' Q' + n(cx + w * 0.42) + ' ' + n(base - h) + ' ' + n(cx + w * 0.5) + ' ' + n(base - h * 0.62) +
      ' Q' + n(cx + w * 0.56) + ' ' + n(base - h * 0.3) + ' ' + n(cx + w * 0.36) + ' ' + base + 'Z" fill="' + color + '"/>' +
      '<rect x="' + n(cx - w * 0.38) + '" y="' + base + '" width="' + n(w * 0.76) + '" height="3" rx="1.5" fill="' + color + '" opacity=".35"/>';
  }

  function trees(r, y, count, minR, maxR, color) {
    var out = '';
    for (var i = 0; i < count; i++) {
      var x = -20 + (W + 40) * (i / (count - 1)) + (r() - 0.5) * 20;
      var rad = minR + r() * (maxR - minR);
      out += '<circle cx="' + n(x) + '" cy="' + n(y - rad * 0.4) + '" r="' + n(rad) + '" fill="' + color + '"/>';
    }
    return out;
  }

  function smoke(x, y, scale) {
    var s = scale || 1, out = '';
    [[0, 0, 10], [8, -12, 13], [-4, -28, 15], [10, -44, 17]].forEach(function (c) {
      out += '<circle cx="' + n(x + c[0] * s) + '" cy="' + n(y + c[1] * s) + '" r="' + n(c[2] * s) + '" fill="#fff" opacity=".5"/>';
    });
    return out;
  }

  var scenes = {
    pantai: function (p, s, r, id, sc) {
      return sun(p, s) + ridge(r, 150, 10, 60, p[3]) + sea(id, 150) + glints(s, 150) +
        '<path d="M290 152 Q330 108 372 124 Q410 132 440 152 Z" fill="' + p[4] + '"/>' +
        '<path d="M-10 240 L-10 196 Q110 182 230 240 Z" fill="#f4e6c8"/>' +
        '<path d="M-10 240 L-10 208 Q90 198 180 240 Z" fill="#ecd9b3"/>' +
        (sc && sc.palms === false ? '' : palm(58, 222, 98, p[5], 26) + palm(104, 230, 72, p[5], -18));
    },
    karst: function (p, s, r, id) {
      return sun(p, s) + sea(id, 148) + glints(s, 150) +
        mushroom(70, 152, 30, 20, p[3]) + mushroom(150, 151, 24, 16, p[3]) + mushroom(330, 152, 36, 22, p[3]) +
        mushroom(230, 172, 56, 40, p[4]) + mushroom(110, 178, 46, 34, p[4]) + mushroom(368, 176, 50, 38, p[4]) +
        mushroom(40, 232, 120, 88, p[5]) + mushroom(300, 240, 96, 70, p[5]);
    },
    // sc.calm: gunung tanpa asap, untuk gunung yang tidak aktif.
    gunung: function (p, s, r, id, sc) {
      var puff = sc && sc.calm ? function () { return ''; } : smoke;
      return sun(p, s) +
        '<path d="M250 150 L332 58 Q340 52 348 58 L430 150 Z" fill="' + p[3] + '" opacity=".8"/>' + puff(344, 50, 0.7) +
        ridge(r, 148, 22, 50, p[3]) +
        '<path d="M96 182 L170 118 Q200 128 230 118 L304 182 Z" fill="' + p[4] + '"/>' +
        '<path d="M170 118 Q200 134 230 118 Q200 124 170 118Z" fill="' + p[5] + '"/>' + puff(198, 112, 1) +
        '<rect y="176" width="' + W + '" height="64" fill="' + p[6] + '"/>' +
        '<path d="M0 196 Q120 188 220 200 T400 194" stroke="#fff" stroke-opacity=".25" fill="none" stroke-width="2"/>' +
        '<path d="M0 214 Q140 206 260 218 T400 210" stroke="#fff" stroke-opacity=".2" fill="none" stroke-width="2"/>' +
        '<path d="M-10 240 L-10 168 Q40 156 90 190 Q120 214 140 240 Z" fill="' + p[5] + '"/>';
    },
    candi: function (p, s, r, id) {
      var c = p[5], out = sun(p, s) + ridge(r, 132, 22, 70, p[3]) + ridge(r, 168, 14, 50, p[4]);
      out += '<rect y="146" width="' + W + '" height="30" fill="#fff" opacity=".35"/>';
      var tiers = [[160, 172], [140, 164], [120, 156], [100, 148], [82, 141]];
      tiers.forEach(function (t) { out += '<rect x="' + (200 - t[0] / 2) + '" y="' + t[1] + '" width="' + t[0] + '" height="9" fill="' + c + '"/>'; });
      [[66, 141, 9], [50, 134, 7], [34, 128, 5]].forEach(function (row) {
        for (var i = 0; i < row[2]; i++) {
          var x = 200 - row[0] + (row[0] * 2) * (i / (row[2] - 1));
          out += '<path d="M' + n(x - 5) + ' ' + row[1] + ' Q' + n(x - 5) + ' ' + (row[1] - 8) + ' ' + n(x) + ' ' + (row[1] - 9) + ' Q' + n(x + 5) + ' ' + (row[1] - 8) + ' ' + n(x + 5) + ' ' + row[1] + 'Z" fill="' + c + '"/>';
        }
        out += '<rect x="' + (200 - row[0] - 6) + '" y="' + row[1] + '" width="' + (row[0] * 2 + 12) + '" height="6" fill="' + c + '"/>';
      });
      out += '<path d="M186 128 Q186 108 200 106 Q214 108 214 128Z M198 106 L200 92 L202 106Z" fill="' + c + '"/>';
      out += '<rect y="194" width="' + W + '" height="46" fill="' + p[5] + '"/>' + trees(r, 200, 14, 10, 22, p[5]);
      return out;
    },
    danau: function (p, s, r, id, sc) {
      return sun(p, s) +
        (sc && sc.fuji ? '<path d="M84 152 L184 62 Q200 52 216 62 L316 152Z" fill="#7f93ab"/>' +
          '<path d="M184 62 Q200 52 216 62 L236 80 L222 76 L212 86 L200 77 L188 86 L178 76 L164 80Z" fill="#fff"/>' : '') +
        '<path d="M-20 152 L-20 70 Q60 64 120 110 Q160 140 200 152 Z" fill="' + p[3] + '"/>' +
        '<path d="M420 152 L420 82 Q350 76 300 116 Q270 140 236 152 Z" fill="' + p[3] + '"/>' +
        sea(id, 150) + glints(s, 152) +
        '<path d="M130 156 Q180 136 250 140 Q310 142 340 156 Z" fill="' + p[4] + '"/>' +
        '<path d="M260 240 L260 210 Q330 186 420 192 L420 240 Z" fill="' + p[5] + '"/>' +
        '<path d="M314 196 L322 178 Q338 184 354 178 L362 196 Z" fill="' + p[5] + '"/>' +
        '<path d="M310 182 Q338 194 366 182 L360 176 Q338 186 316 176 Z" fill="' + p[5] + '"/>' +
        '<path d="M-20 240 L-20 200 Q60 196 120 240 Z" fill="' + p[5] + '"/>';
    },
    kawah: function (p, s, r, id) {
      var out = sun(p, s, 9), i;
      for (i = 0; i < 40; i++) out += '<circle cx="' + n(r() * W) + '" cy="' + n(r() * 120) + '" r="' + n(0.6 + r()) + '" fill="#fff" opacity="' + n(0.4 + r() * 0.5) + '"/>';
      out += '<defs><radialGradient id="f' + id + '"><stop offset="0" stop-color="#6fc3ff" stop-opacity=".9"/><stop offset="1" stop-color="#6fc3ff" stop-opacity="0"/></radialGradient></defs>';
      out += '<path d="M-20 240 L-20 96 Q80 92 140 150 Q170 182 180 240 Z" fill="' + p[3] + '"/>';
      out += '<path d="M420 240 L420 104 Q320 100 270 156 Q240 188 236 240 Z" fill="' + p[3] + '"/>';
      out += '<ellipse cx="220" cy="214" rx="120" ry="22" fill="' + p[6] + '" opacity=".85"/>';
      out += '<circle cx="148" cy="186" r="46" fill="url(#f' + id + ')"/>';
      out += '<path d="M140 196 Q134 178 146 164 Q144 178 152 182 Q154 170 160 166 Q164 184 156 196Z" fill="#7fd0ff"/>';
      out += '<path d="M146 196 Q144 186 150 178 Q152 188 154 196Z" fill="#e3f6ff"/>';
      out += '<path d="M-20 240 L-20 160 Q60 170 120 240 Z" fill="' + p[5] + '"/>';
      out += '<path d="M420 240 L420 170 Q350 178 300 240 Z" fill="' + p[5] + '"/>';
      out += smoke(168, 150, 0.8).replace(/opacity=".5"/g, 'opacity=".18"');
      return out;
    },
    kota: function (p, s, r, id, sc) {
      return sun(p, s) +
        '<path d="M190 150 L282 62 Q292 56 302 62 L410 150 Z" fill="' + p[3] + '"/>' + (sc && sc.calm ? '' : smoke(296, 54, 0.7)) +
        ridge(r, 156, 14, 30, p[4]) +
        '<path d="M96 178 L150 146 L168 122 L232 122 L250 146 L304 178 Z" fill="' + p[5] + '"/>' +
        '<rect x="168" y="118" width="64" height="5" fill="' + p[5] + '"/>' +
        '<rect x="124" y="178" width="152" height="6" fill="' + p[5] + '"/>' +
        '<rect x="132" y="184" width="6" height="22" fill="' + p[5] + '"/><rect x="176" y="184" width="6" height="22" fill="' + p[5] + '"/>' +
        '<rect x="218" y="184" width="6" height="22" fill="' + p[5] + '"/><rect x="262" y="184" width="6" height="22" fill="' + p[5] + '"/>' +
        '<rect y="204" width="' + W + '" height="36" fill="' + p[5] + '"/>' +
        '<rect x="100" y="204" width="200" height="6" fill="' + p[6] + '" opacity=".6"/>';
    },
    rumah: function (p, s, r, id) {
      function tongkonan(x, y, k, c) {
        return '<path d="M' + n(x - 78 * k) + ' ' + n(y - 40 * k) + ' Q' + x + ' ' + n(y - 4 * k) + ' ' + n(x + 78 * k) + ' ' + n(y - 40 * k) +
          ' Q' + n(x + 66 * k) + ' ' + n(y - 12 * k) + ' ' + n(x + 46 * k) + ' ' + y + ' L' + n(x - 46 * k) + ' ' + y +
          ' Q' + n(x - 66 * k) + ' ' + n(y - 12 * k) + ' ' + n(x - 78 * k) + ' ' + n(y - 40 * k) + 'Z" fill="' + c + '"/>' +
          '<rect x="' + n(x - 40 * k) + '" y="' + y + '" width="' + n(80 * k) + '" height="' + n(26 * k) + '" fill="' + c + '" opacity=".85"/>' +
          '<rect x="' + n(x - 36 * k) + '" y="' + n(y + 26 * k) + '" width="' + n(5 * k) + '" height="' + n(16 * k) + '" fill="' + c + '"/>' +
          '<rect x="' + n(x + 31 * k) + '" y="' + n(y + 26 * k) + '" width="' + n(5 * k) + '" height="' + n(16 * k) + '" fill="' + c + '"/>';
      }
      var out = sun(p, s) + ridge(r, 120, 26, 70, p[3]) + ridge(r, 156, 16, 50, p[4]);
      out += tongkonan(300, 162, 0.6, p[5]) + tongkonan(150, 164, 1, p[5]);
      for (var i = 0; i < 4; i++) {
        var y = 200 + i * 12;
        out += '<path d="M-10 ' + y + ' Q200 ' + (y - 10) + ' 410 ' + (y + 2) + ' L410 240 L-10 240Z" fill="' + (i % 2 ? p[4] : p[6]) + '"/>';
      }
      return out;
    },
    sawah: function (p, s, r, id, sc) {
      var out = sun(p, s) +
        '<path d="M150 140 L262 60 Q272 54 282 60 L400 140 Z" fill="' + p[3] + '" opacity=".55"/>' +
        ridge(r, 140, 14, 40, p[4]);
      var colors = [p[3], p[4], p[3], p[5], p[4], p[5]];
      for (var i = 0; i < 6; i++) {
        var y = 150 + i * 16;
        out += '<path d="M-20 ' + (y + 6) + ' Q100 ' + (y - 8) + ' 200 ' + (y + 2) + ' T420 ' + (y - 4) + ' L420 240 L-20 240Z" fill="' + colors[i] + '"/>';
        out += '<path d="M-20 ' + (y + 6) + ' Q100 ' + (y - 8) + ' 200 ' + (y + 2) + ' T420 ' + (y - 4) + '" stroke="' + p[6] + '" stroke-width="1.5" fill="none" opacity=".7"/>';
      }
      if (sc && sc.palms === false) return out;
      return out + palm(330, 168, 70, p[5], 12) + palm(360, 172, 56, p[5], -10);
    },
    granit: function (p, s, r, id) {
      function rock(x, y, w, h, c) {
        return '<path d="M' + (x - w / 2) + ' ' + y + ' Q' + n(x - w / 2) + ' ' + n(y - h) + ' ' + x + ' ' + n(y - h) + ' Q' + n(x + w / 2) + ' ' + n(y - h * 0.9) + ' ' + (x + w / 2) + ' ' + y + 'Z" fill="' + c + '"/>';
      }
      return sun(p, s) + sea(id, 150) + glints(s, 150) +
        '<path d="M60 152 Q90 138 120 152Z" fill="' + p[4] + '"/>' +
        rock(300, 160, 70, 46, p[3]) + rock(350, 168, 60, 52, p[4]) + rock(262, 172, 44, 30, p[4]) +
        rock(400, 210, 110, 96, p[5]) + rock(320, 216, 70, 50, p[4]) +
        '<path d="M-10 240 L-10 192 Q120 180 250 240 Z" fill="#f5ead2"/>' +
        rock(40, 214, 90, 70, p[5]) + rock(100, 222, 50, 32, p[4]);
    },
    laut: function (p, s, r, id, sc) {
      // Setengah di atas, setengah di bawah permukaan laut.
      var out = sun(p, s, 18) + '<path d="M-10 84 Q60 70 120 84Z" fill="' + p[3] + '"/>' +
        '<path d="M250 84 Q300 58 350 70 Q380 74 410 84Z" fill="' + p[3] + '"/>';
      out += '<defs><linearGradient id="d' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p[6] + '"/><stop offset="1" stop-color="' + p[5] + '"/></linearGradient></defs>';
      out += '<rect y="84" width="' + W + '" height="156" fill="url(#d' + id + ')"/>';
      out += '<path d="M0 84 Q25 80 50 84 T100 84 T150 84 T200 84 T250 84 T300 84 T350 84 T400 84" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" fill="none"/>';
      var i;
      for (i = 0; i < 5; i++) out += '<path d="M' + n(170 + i * 34) + ' 86 L' + n(140 + i * 40) + ' 240" stroke="#fff" stroke-opacity=".07" stroke-width="14"/>';
      out += '<path d="M-10 240 L-10 112 Q30 104 52 120 Q70 140 62 170 Q80 196 70 240Z" fill="' + p[4] + '"/>';
      var coral = ['#f28c6b', '#f6c453', '#e86fa0', '#9bd36a'];
      for (i = 0; i < 9; i++) {
        out += '<circle cx="' + n(6 + r() * 56) + '" cy="' + n(120 + i * 13) + '" r="' + n(5 + r() * 6) + '" fill="' + coral[i % 4] + '" opacity=".9"/>';
      }
      out += '<path d="M300 240 Q320 208 344 214 Q360 196 384 206 Q404 210 410 240Z" fill="' + p[4] + '"/>';
      for (i = 0; i < 5; i++) out += '<circle cx="' + n(316 + r() * 80) + '" cy="' + n(218 + r() * 16) + '" r="' + n(4 + r() * 5) + '" fill="' + coral[(i + 1) % 4] + '" opacity=".9"/>';
      if (sc.jelly) {
        for (i = 0; i < 7; i++) {
          var jx = 110 + r() * 190, jy = 110 + r() * 80, js = 0.7 + r() * 0.7;
          out += '<g opacity=".85"><path d="M' + n(jx - 9 * js) + ' ' + n(jy) + ' Q' + n(jx) + ' ' + n(jy - 15 * js) + ' ' + n(jx + 9 * js) + ' ' + n(jy) + 'Z" fill="#fde7c8"/>' +
            '<path d="M' + n(jx - 5 * js) + ' ' + n(jy) + ' q-2 8 1 14 M' + n(jx) + ' ' + n(jy) + ' q2 9 -1 16 M' + n(jx + 5 * js) + ' ' + n(jy) + ' q-2 8 1 13" stroke="#fde7c8" stroke-width="1.2" fill="none"/></g>';
        }
      } else {
        for (i = 0; i < 9; i++) {
          var fx = 110 + r() * 230, fy = 110 + r() * 100, dir = r() > 0.5 ? 1 : -1, c = i % 3 ? '#ffd166' : '#ffffff';
          out += '<ellipse cx="' + n(fx) + '" cy="' + n(fy) + '" rx="7" ry="3.2" fill="' + c + '"/>' +
            '<path d="M' + n(fx - 7 * dir) + ' ' + n(fy) + ' l' + (-5 * dir) + ' -4 v8Z" fill="' + c + '"/>';
        }
      }
      if (sc.turtle) {
        out += '<g transform="translate(250 150) rotate(-12)"><path d="M8 -12 q10 -14 22 -12 q-8 8 -16 14Z M8 12 q10 14 22 12 q-8 -8 -16 -14Z M-14 -10 q-8 -8 -16 -6 q4 6 12 10Z M-14 10 q-8 8 -16 6 q4 -6 12 -10Z" fill="#4e6f3f"/>' +
          '<circle cx="26" cy="0" r="6" fill="#4e6f3f"/><ellipse rx="22" ry="15" fill="#4e6f3f"/><ellipse rx="16" ry="10" fill="#7a9b5c"/></g>';
      }
      return out;
    },
    wat: function (p, s, r, id, sc) {
      var gold = '#e2b04a', white = '#f3e7cf', base = sc.river ? 178 : 188;
      var out = sun(p, s) + ridge(r, sc.river ? 150 : 140, 28, 60, p[3]);
      if (sc.river) out += sea(id, 178) + glints(s, 178);
      else out += ridge(r, 186, 10, 60, p[6]) + '<rect y="188" width="' + W + '" height="52" fill="' + p[6] + '"/>';
      // aula kuil dengan atap bertingkat
      out += '<rect x="108" y="' + (base - 8) + '" width="128" height="8" fill="' + p[5] + '"/>';
      out += '<rect x="122" y="' + (base - 30) + '" width="100" height="22" fill="' + white + '"/>';
      for (var i = 0; i < 5; i++) out += '<rect x="' + (130 + i * 20) + '" y="' + (base - 30) + '" width="4" height="22" fill="' + p[5] + '" opacity=".35"/>';
      [[102, 242, base - 28, base - 62, 34], [124, 220, base - 56, base - 86, 30], [142, 202, base - 80, base - 104, 22]].forEach(function (t, k) {
        var midL = (t[0] + t[1]) / 2 - t[4], midR = (t[0] + t[1]) / 2 + t[4];
        out += '<path d="M' + t[0] + ' ' + t[2] + ' L' + midL + ' ' + t[3] + ' L' + midR + ' ' + t[3] + ' L' + t[1] + ' ' + t[2] + 'Z" fill="' + (k === 1 ? p[5] : p[4]) + '"/>';
        out += '<path d="M' + t[0] + ' ' + t[2] + ' L' + midL + ' ' + t[3] + ' M' + t[1] + ' ' + t[2] + ' L' + midR + ' ' + t[3] + '" stroke="' + gold + '" stroke-width="2"/>';
        out += '<path d="M' + t[0] + ' ' + t[2] + ' q-7 -3 -5 -12 M' + t[1] + ' ' + t[2] + ' q7 -3 5 -12" stroke="' + gold + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
      });
      out += '<path d="M172 ' + (base - 104) + ' q-3 -6 0 -12 q3 6 0 12Z" fill="' + gold + '"/>';
      // chedi
      out += '<rect x="282" y="' + (base - 16) + '" width="40" height="16" fill="' + white + '"/>';
      out += '<path d="M286 ' + (base - 16) + ' Q288 ' + (base - 52) + ' 302 ' + (base - 60) + ' Q316 ' + (base - 52) + ' 318 ' + (base - 16) + 'Z" fill="' + gold + '"/>';
      out += '<path d="M298 ' + (base - 58) + ' L302 ' + (base - 112) + ' L306 ' + (base - 58) + 'Z" fill="' + gold + '"/>';
      return out;
    },
    skyline: function (p, s, r, id, sc) {
      var b = (sc.water || sc.dunes) ? 180 : 196, out = sun(p, s), x, w, h, i;
      if (sc.fuji) {
        out += '<path d="M10 ' + b + ' L104 74 Q120 64 136 74 L240 ' + b + 'Z" fill="' + p[3] + '"/>' +
          '<path d="M104 74 Q120 64 136 74 L152 92 L140 88 L130 96 L120 88 L108 96 L98 88 L88 92Z" fill="#fff"/>';
      }
      if (sc.landmark === 'harbour') out += ridge(r, 128, 46, 70, p[3]);
      // gedung lapis belakang
      for (x = -10; x < W + 10; x += w + 2) {
        w = 14 + r() * 14; h = (sc.landmark === 'harbour' ? 50 : 30) + r() * 44;
        out += '<rect x="' + n(x) + '" y="' + n(b - h) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + p[3] + '" opacity=".9"/>';
      }
      var c = p[5];
      if (sc.landmark === 'namsan') {
        out += '<path d="M90 ' + b + ' Q200 ' + (b - 70) + ' 320 ' + b + 'Z" fill="' + p[4] + '"/>';
        out += '<rect x="198" y="' + (b - 104) + '" width="5" height="50" fill="' + c + '"/>' +
          '<ellipse cx="200.5" cy="' + (b - 96) + '" rx="10" ry="5" fill="' + c + '"/>' +
          '<rect x="199.5" y="' + (b - 124) + '" width="2" height="22" fill="' + c + '"/>';
      }
      if (sc.landmark === 'petronas') {
        [180, 222].forEach(function (tx) {
          out += '<path d="M' + (tx - 10) + ' ' + b + ' L' + (tx - 10) + ' ' + (b - 92) + ' L' + (tx - 7) + ' ' + (b - 104) + ' L' + (tx - 4) + ' ' + (b - 114) + ' L' + tx + ' ' + (b - 140) +
            ' L' + (tx + 4) + ' ' + (b - 114) + ' L' + (tx + 7) + ' ' + (b - 104) + ' L' + (tx + 10) + ' ' + (b - 92) + ' L' + (tx + 10) + ' ' + b + 'Z" fill="' + c + '"/>';
        });
        out += '<rect x="190" y="' + (b - 66) + '" width="22" height="4" fill="' + c + '"/>';
      }
      if (sc.landmark === 'mbs') {
        [176, 200, 224].forEach(function (tx) { out += '<rect x="' + (tx - 8) + '" y="' + (b - 72) + '" width="16" height="72" fill="' + c + '"/>'; });
        out += '<path d="M160 ' + (b - 72) + ' L248 ' + (b - 76) + ' Q260 ' + (b - 78) + ' 266 ' + (b - 72) + ' L160 ' + (b - 68) + 'Z" fill="' + c + '"/>';
      }
      if (sc.landmark === 'tokyo') {
        out += '<path d="M286 ' + b + ' L298 ' + (b - 70) + ' L300 ' + (b - 118) + ' L302 ' + (b - 70) + ' L314 ' + b + ' L308 ' + b + ' L300 ' + (b - 50) + ' L292 ' + b + 'Z" fill="#e0533b"/>' +
          '<rect x="293" y="' + (b - 56) + '" width="14" height="4" fill="#f4f1ea"/><rect x="296" y="' + (b - 86) + '" width="8" height="4" fill="#f4f1ea"/>';
      }
      if (sc.landmark === 'harbour') {
        out += '<path d="M150 ' + b + ' L150 ' + (b - 84) + ' L162 ' + (b - 118) + ' L174 ' + (b - 84) + ' L174 ' + b + 'Z" fill="' + c + '"/>' +
          '<rect x="286" y="' + (b - 122) + '" width="22" height="122" fill="' + c + '"/>';
      }
      if (sc.landmark === 'burj') {
        out += '<path d="M188 ' + b + ' L191 ' + (b - 60) + ' L194 ' + (b - 60) + ' L196 ' + (b - 112) + ' L198.5 ' + (b - 150) + ' L200 ' + (b - 176) +
          ' L201.5 ' + (b - 150) + ' L204 ' + (b - 112) + ' L206 ' + (b - 60) + ' L209 ' + (b - 60) + ' L212 ' + b + 'Z" fill="' + c + '"/>';
      }
      var skyFill = 'url(#s' + id + ')', after = '';
      if (sc.landmark === 'eiffel') {
        out += '<path d="M176 ' + b + ' Q190 ' + (b - 30) + ' 194 ' + (b - 62) + ' L197 ' + (b - 112) + ' L199 ' + (b - 150) + ' L201 ' + (b - 150) + ' L203 ' + (b - 112) + ' L206 ' + (b - 62) +
          ' Q210 ' + (b - 30) + ' 224 ' + b + ' L214 ' + b + ' Q200 ' + (b - 30) + ' 186 ' + b + 'Z" fill="' + c + '"/>' +
          '<rect x="187" y="' + (b - 63) + '" width="26" height="3" fill="' + c + '"/><rect x="194" y="' + (b - 113) + '" width="12" height="2.5" fill="' + c + '"/>' +
          '<rect x="199.4" y="' + (b - 162) + '" width="1.2" height="14" fill="' + c + '"/>';
      }
      if (sc.landmark === 'bigben') {
        out += '<rect x="170" y="' + (b - 30) + '" width="124" height="30" fill="' + c + '"/><rect x="162" y="' + (b - 62) + '" width="20" height="62" fill="' + c + '"/>';
        for (x = 186; x < 290; x += 12) out += '<path d="M' + x + ' ' + (b - 30) + ' l2 -9 l2 9Z" fill="' + c + '"/>';
        out += '<rect x="292" y="' + (b - 104) + '" width="16" height="104" fill="' + c + '"/><rect x="290" y="' + (b - 106) + '" width="20" height="8" fill="' + c + '"/>' +
          '<path d="M290 ' + (b - 106) + ' L300 ' + (b - 134) + ' L310 ' + (b - 106) + 'Z" fill="' + c + '"/><rect x="299.4" y="' + (b - 142) + '" width="1.2" height="10" fill="' + c + '"/>' +
          '<circle cx="300" cy="' + (b - 88) + '" r="5.5" fill="' + p[2] + '"/>';
      }
      if (sc.landmark === 'sagrada') {
        out += '<rect x="174" y="' + (b - 40) + '" width="52" height="40" fill="' + c + '"/>';
        [[182, 100], [194, 120], [206, 120], [218, 100]].forEach(function (t) {
          out += '<path d="M' + (t[0] - 4.5) + ' ' + (b - 40) + ' L' + (t[0] - 4.5) + ' ' + (b - t[1] + 16) + ' Q' + t[0] + ' ' + (b - t[1] - 4) + ' ' + (t[0] + 4.5) + ' ' + (b - t[1] + 16) + ' L' + (t[0] + 4.5) + ' ' + (b - 40) + 'Z" fill="' + c + '"/>';
        });
      }
      if (sc.landmark === 'colosseum') {
        out += '<path d="M118 ' + b + ' L118 ' + (b - 58) + ' L250 ' + (b - 58) + ' L260 ' + (b - 48) + ' L270 ' + (b - 40) + ' L282 ' + (b - 28) + ' L282 ' + b + 'Z" fill="' + c + '"/>';
        [[b - 50, 250], [b - 34, 268], [b - 18, 280]].forEach(function (row) {
          for (x = 124; x < row[1] - 8; x += 13) out += '<path d="M' + x + ' ' + (row[0] + 11) + ' L' + x + ' ' + (row[0] + 3) + ' Q' + (x + 4) + ' ' + (row[0] - 1) + ' ' + (x + 8) + ' ' + (row[0] + 3) + ' L' + (x + 8) + ' ' + (row[0] + 11) + 'Z" fill="' + skyFill + '" opacity=".85"/>';
        });
      }
      if (sc.landmark === 'praha') {
        out += '<path d="M10 ' + b + ' Q110 ' + (b - 64) + ' 210 ' + b + 'Z" fill="' + p[4] + '"/>' +
          '<rect x="58" y="' + (b - 52) + '" width="112" height="14" fill="' + c + '"/>' +
          '<rect x="108" y="' + (b - 82) + '" width="22" height="32" fill="' + c + '"/>' +
          '<path d="M108 ' + (b - 82) + ' L112 ' + (b - 112) + ' L116 ' + (b - 82) + 'Z M122 ' + (b - 82) + ' L126 ' + (b - 112) + ' L130 ' + (b - 82) + 'Z" fill="' + c + '"/>' +
          '<rect x="136" y="' + (b - 88) + '" width="10" height="36" fill="' + c + '"/><path d="M134 ' + (b - 88) + ' L141 ' + (b - 104) + ' L148 ' + (b - 88) + 'Z" fill="' + c + '"/>';
        after = '<rect y="' + (b + 12) + '" width="' + W + '" height="5" fill="' + c + '"/>';
        for (x = 20; x < W; x += 56) after += '<rect x="' + x + '" y="' + (b + 17) + '" width="7" height="22" fill="' + c + '"/>';
        after += '<rect x="322" y="' + (b - 14) + '" width="18" height="28" fill="' + c + '"/><path d="M320 ' + (b - 14) + ' L331 ' + (b - 34) + ' L342 ' + (b - 14) + 'Z" fill="' + c + '"/>';
      }
      if (sc.landmark === 'parlemen') {
        out += '<rect x="108" y="' + (b - 26) + '" width="204" height="26" fill="' + c + '"/>' +
          '<path d="M188 ' + (b - 26) + ' Q188 ' + (b - 64) + ' 210 ' + (b - 68) + ' Q232 ' + (b - 64) + ' 232 ' + (b - 26) + 'Z" fill="' + c + '"/><rect x="209" y="' + (b - 86) + '" width="2" height="20" fill="' + c + '"/>';
        for (x = 112; x < 310; x += 12) out += '<path d="M' + x + ' ' + (b - 26) + ' l2 -10 l2 10Z" fill="' + c + '"/>';
        [150, 270].forEach(function (tx) { out += '<rect x="' + (tx - 4) + '" y="' + (b - 46) + '" width="8" height="20" fill="' + c + '"/><path d="M' + (tx - 4) + ' ' + (b - 46) + ' l4 -14 l4 14Z" fill="' + c + '"/>'; });
        for (i = 0; i < 14; i++) out += '<rect x="' + (116 + i * 14) + '" y="' + (b - 18) + '" width="3" height="6" fill="' + p[2] + '" opacity=".8"/>';
      }
      if (sc.landmark === 'masjid') {
        out += '<rect x="140" y="' + (b - 24) + '" width="120" height="24" fill="' + c + '"/>' +
          '<path d="M166 ' + (b - 24) + ' A34 32 0 0 1 234 ' + (b - 24) + 'Z" fill="' + c + '"/><rect x="199" y="' + (b - 66) + '" width="2" height="12" fill="' + c + '"/>' +
          '<path d="M140 ' + (b - 24) + ' A14 12 0 0 1 168 ' + (b - 24) + 'Z M232 ' + (b - 24) + ' A14 12 0 0 1 260 ' + (b - 24) + 'Z" fill="' + c + '"/>';
        [128, 150, 250, 272].forEach(function (tx) {
          out += '<rect x="' + (tx - 2) + '" y="' + (b - 84) + '" width="4" height="84" fill="' + c + '"/><path d="M' + (tx - 2.5) + ' ' + (b - 84) + ' L' + tx + ' ' + (b - 100) + ' L' + (tx + 2.5) + ' ' + (b - 84) + 'Z" fill="' + c + '"/>' +
            '<rect x="' + (tx - 3.5) + '" y="' + (b - 60) + '" width="7" height="2" fill="' + c + '"/>';
        });
      }
      if (sc.landmark === 'nyc') {
        out += '<rect x="160" y="' + (b - 92) + '" width="20" height="92" fill="' + c + '"/><rect x="164" y="' + (b - 106) + '" width="12" height="16" fill="' + c + '"/>' +
          '<rect x="167" y="' + (b - 116) + '" width="6" height="12" fill="' + c + '"/><rect x="169.4" y="' + (b - 136) + '" width="1.2" height="22" fill="' + c + '"/>' +
          '<path d="M240 ' + b + ' L243 ' + (b - 124) + ' L257 ' + (b - 124) + ' L260 ' + b + 'Z" fill="' + c + '"/><rect x="249.4" y="' + (b - 154) + '" width="1.2" height="32" fill="' + c + '"/>';
        after = '<ellipse cx="44" cy="' + (b + 12) + '" rx="24" ry="5" fill="' + p[5] + '"/><rect x="38" y="' + (b - 8) + '" width="12" height="18" fill="' + p[5] + '"/>' +
          '<path d="M40.5 ' + (b - 8) + ' L47.5 ' + (b - 8) + ' L45.5 ' + (b - 28) + ' L42.5 ' + (b - 28) + 'Z" fill="#6fae9b"/><circle cx="44" cy="' + (b - 30) + '" r="2.2" fill="#6fae9b"/>' +
          '<path d="M45 ' + (b - 26) + ' L48 ' + (b - 38) + '" stroke="#6fae9b" stroke-width="1.6"/><circle cx="48.3" cy="' + (b - 39.5) + '" r="1.6" fill="#f2c94c"/>';
      }
      var clear = { nyc: [156, 266], eiffel: [170, 232], bigben: [150, 330], sagrada: [166, 234], colosseum: [104, 292], praha: [40, 210], parlemen: [96, 320], masjid: [116, 284] }[sc.landmark] || [160, 236];
      // gedung lapis depan
      for (x = -10; x < W + 10; x += w + 3) {
        w = 18 + r() * 20; h = 14 + r() * (sc.landmark === 'harbour' ? 60 : 34);
        if (x + w > clear[0] && x < clear[1] && sc.landmark !== 'harbour') h = Math.min(h, clear[1] - clear[0] > 80 ? 12 : 22);
        out += '<rect x="' + n(x) + '" y="' + n(b - h) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + p[4] + '"/>';
        for (i = 0; i < 3; i++) out += '<rect x="' + n(x + 4 + r() * (w - 8)) + '" y="' + n(b - h + 5 + r() * (h - 10)) + '" width="2.5" height="3" fill="' + p[2] + '" opacity=".7"/>';
      }
      if (sc.water) {
        out += sea(id, b) + glints(s, b);
        for (i = 0; i < 8; i++) out += '<rect x="' + n(20 + r() * 360) + '" y="' + n(b + 6 + r() * 40) + '" width="' + n(10 + r() * 20) + '" height="1.5" fill="' + p[2] + '" opacity=".5"/>';
      } else if (sc.dunes) {
        out += '<path d="M-10 ' + b + ' Q100 ' + (b - 10) + ' 200 ' + (b + 6) + ' T410 ' + (b - 4) + ' L410 240 L-10 240Z" fill="' + p[6] + '"/>' +
          '<path d="M-10 220 Q120 196 240 222 T410 212 L410 240 L-10 240Z" fill="#c99a67"/>';
      } else {
        out += '<rect y="' + b + '" width="' + W + '" height="' + (H - b) + '" fill="' + p[5] + '"/>';
      }
      return out + after;
    },
    angkor: function (p, s, r, id) {
      function tower(x, base, h, w) {
        return '<path d="M' + (x - w / 2) + ' ' + base + ' L' + (x - w / 2) + ' ' + n(base - h * 0.35) + ' Q' + n(x - w * 0.6) + ' ' + n(base - h * 0.78) + ' ' + x + ' ' + (base - h) +
          ' Q' + n(x + w * 0.6) + ' ' + n(base - h * 0.78) + ' ' + (x + w / 2) + ' ' + n(base - h * 0.35) + ' L' + (x + w / 2) + ' ' + base + 'Z"/>';
      }
      var temple = '<g fill="' + p[5] + '">' + '<rect x="70" y="156" width="260" height="16"/>' + '<rect x="120" y="146" width="160" height="12"/>' +
        tower(200, 148, 92, 34) + tower(150, 150, 62, 26) + tower(250, 150, 62, 26) + tower(108, 158, 42, 20) + tower(292, 158, 42, 20) + '</g>';
      return sun(p, s, 28) + ridge(r, 160, 10, 60, p[3]) +
        '<rect y="172" width="' + W + '" height="68" fill="url(#w' + id + ')"/>' +
        temple + '<g transform="translate(0 344) scale(1 -1)" opacity=".28">' + temple + '</g>' +
        '<rect y="172" width="' + W + '" height="3" fill="' + p[5] + '"/>' +
        palm(30, 176, 84, p[5], 8) + palm(372, 176, 76, p[5], -8);
    },
    pagoda: function (p, s, r, id, sc) {
      var c = p[5], out = sun(p, s) + ridge(r, 130, 30, 70, p[3]) + ridge(r, 170, 14, 50, p[4]);
      var x = 250, b = 196;
      out += '<rect x="' + (x - 3) + '" y="' + (b - 148) + '" width="6" height="30" fill="' + c + '"/>';
      for (var i = 0; i < 5; i++) {
        var w = 44 - i * 6, y = b - 14 - i * 24;
        out += '<rect x="' + (x - w * 0.5) + '" y="' + (y - 4) + '" width="' + w + '" height="14" fill="' + c + '" opacity=".85"/>';
        out += '<path d="M' + (x - w - 8) + ' ' + (y - 2) + ' Q' + x + ' ' + (y - 10) + ' ' + (x + w + 8) + ' ' + (y - 2) + ' L' + n(x + w * 0.6) + ' ' + (y - 12) + ' L' + n(x - w * 0.6) + ' ' + (y - 12) + 'Z" fill="' + c + '"/>';
      }
      out += '<rect y="' + b + '" width="' + W + '" height="' + (H - b) + '" fill="' + p[4] + '"/>';
      // torii (khas Jepang; matikan dengan torii: false)
      if (!sc || sc.torii !== false) out += '<g fill="#d2462f"><rect x="72" y="150" width="7" height="60"/><rect x="117" y="150" width="7" height="60"/>' +
        '<rect x="66" y="160" width="64" height="5"/><path d="M58 146 Q98 140 138 146 L136 152 Q98 147 60 152Z"/></g>';
      // pohon sakura
      [[20, 176, 30], [48, 190, 22], [350, 172, 32], [384, 188, 26], [320, 194, 18]].forEach(function (t) {
        out += '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + t[2] + '" fill="' + p[6] + '"/>';
      });
      return out;
    },
    himalaya: function (p, s, r, id) {
      var out = sun(p, s, 18);
      [[70, 60, 120], [170, 36, 140], [280, 52, 130], [370, 70, 110]].forEach(function (m) {
        out += '<path d="M' + (m[0] - m[2]) + ' 170 L' + m[0] + ' ' + m[1] + ' L' + (m[0] + m[2]) + ' 170Z" fill="' + p[3] + '"/>' +
          '<path d="M' + m[0] + ' ' + m[1] + ' L' + (m[0] + m[2]) + ' 170 L' + (m[0] + 10) + ' 170Z" fill="' + p[4] + '" opacity=".35"/>';
      });
      out += ridge(r, 168, 18, 50, p[4]) + sea(id, 190) + glints(s, 190);
      out += '<path d="M-10 240 L-10 196 Q60 184 130 210 Q160 224 170 240Z" fill="' + p[5] + '"/>';
      // bendera doa
      out += '<path d="M10 112 Q90 150 190 138" stroke="' + p[5] + '" stroke-width="1" fill="none"/>';
      var flags = ['#3b6fd8', '#f4f4f4', '#d9483b', '#3f9a5a', '#f2c230'];
      for (var i = 0; i < 12; i++) {
        var t = i / 11, fx = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 90 + t * t * 190, fy = (1 - t) * (1 - t) * 112 + 2 * (1 - t) * t * 150 + t * t * 138;
        out += '<rect x="' + n(fx - 4) + '" y="' + n(fy) + '" width="8" height="10" fill="' + flags[i % 5] + '"/>';
      }
      return out;
    },
    balon: function (p, s, r, id) {
      function balloon(x, y, k, col) {
        return '<path d="M' + x + ' ' + n(y + 22 * k) + ' Q' + n(x - 20 * k) + ' ' + n(y + 6 * k) + ' ' + n(x - 18 * k) + ' ' + n(y - 8 * k) + ' A' + n(18 * k) + ' ' + n(18 * k) + ' 0 0 1 ' + n(x + 18 * k) + ' ' + n(y - 8 * k) +
          ' Q' + n(x + 20 * k) + ' ' + n(y + 6 * k) + ' ' + x + ' ' + n(y + 22 * k) + 'Z" fill="' + col + '"/>' +
          '<path d="M' + x + ' ' + n(y - 26 * k) + ' L' + x + ' ' + n(y + 22 * k) + '" stroke="#fff" stroke-opacity=".5" stroke-width="' + n(3 * k) + '"/>' +
          '<rect x="' + n(x - 3 * k) + '" y="' + n(y + 26 * k) + '" width="' + n(6 * k) + '" height="' + n(5 * k) + '" fill="#5a3d2b"/>';
      }
      var out = sun(p, s) + ridge(r, 150, 8, 80, p[3]);
      var cols = ['#d9483b', '#f2b134', '#3d7ea6', '#5aa36b', '#e86f9a', '#8a5cc2'];
      [[60, 86, 0.6], [140, 72, 0.85], [250, 80, 0.7], [330, 70, 0.9], [200, 116, 0.5], [370, 118, 0.45], [100, 124, 0.4]].forEach(function (bl, i) {
        out += balloon(bl[0], bl[1], bl[2], cols[i % cols.length]);
      });
      [[40, 70, 16, p[4]], [96, 54, 12, p[4]], [300, 76, 18, p[4]], [356, 58, 13, p[4]], [180, 46, 11, p[4]]].forEach(function (f) {
        out += '<path d="M' + (f[0] - f[2]) + ' 200 L' + n(f[0] - f[2] * 0.35) + ' ' + (200 - f[1]) + ' L' + n(f[0] + f[2] * 0.35) + ' ' + (200 - f[1]) + ' L' + (f[0] + f[2]) + ' 200Z" fill="' + f[3] + '"/>' +
          '<ellipse cx="' + f[0] + '" cy="' + (200 - f[1]) + '" rx="' + n(f[2] * 0.6) + '" ry="' + n(f[2] * 0.3) + '" fill="' + p[5] + '"/>';
      });
      out += ridge(r, 204, 12, 50, p[5]) + '<rect y="206" width="' + W + '" height="34" fill="' + p[5] + '"/>';
      return out;
    },
    kanal: function (p, s, r, id) {
      var base = 168, cols = ['#8d5b45', '#a8463a', '#e6d6b8', '#5d4a3c', '#c9a27a', '#3f4f5e', '#b9855a'];
      var houses = '', x = -8, i = 0;
      while (x < W) {
        var w = 30 + r() * 10, h = 66 + r() * 30, c = cols[i % cols.length], top = base - h, kind = i % 3;
        houses += '<rect x="' + n(x) + '" y="' + n(top) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + c + '"/>';
        if (kind === 0) houses += '<path d="M' + n(x) + ' ' + n(top) + ' L' + n(x + w / 2) + ' ' + n(top - 16) + ' L' + n(x + w) + ' ' + n(top) + 'Z" fill="' + c + '"/>';
        else if (kind === 1) houses += '<rect x="' + n(x + w * 0.2) + '" y="' + n(top - 8) + '" width="' + n(w * 0.6) + '" height="8" fill="' + c + '"/><rect x="' + n(x + w * 0.35) + '" y="' + n(top - 15) + '" width="' + n(w * 0.3) + '" height="7" fill="' + c + '"/>';
        else houses += '<path d="M' + n(x + 4) + ' ' + n(top) + ' Q' + n(x + 4) + ' ' + n(top - 18) + ' ' + n(x + w / 2) + ' ' + n(top - 18) + ' Q' + n(x + w - 4) + ' ' + n(top - 18) + ' ' + n(x + w - 4) + ' ' + n(top) + 'Z" fill="' + c + '"/>';
        for (var fy = top + 8; fy < base - 18; fy += 16) {
          houses += '<rect x="' + n(x + w * 0.18) + '" y="' + n(fy) + '" width="' + n(w * 0.22) + '" height="9" fill="#f6efe2" opacity=".9"/>' +
            '<rect x="' + n(x + w * 0.6) + '" y="' + n(fy) + '" width="' + n(w * 0.22) + '" height="9" fill="#f6efe2" opacity=".9"/>';
        }
        x += w + 1; i++;
      }
      return sun(p, s) + houses + sea(id, base) +
        '<g transform="translate(0 ' + (base * 2) + ') scale(1 -1)" opacity=".25">' + houses + '</g>' +
        '<rect y="' + base + '" width="' + W + '" height="4" fill="' + p[5] + '"/>' +
        '<path d="M150 214 L250 214 L240 224 L160 224Z" fill="' + p[5] + '"/><rect x="176" y="206" width="40" height="8" fill="#e9e2d2"/>';
    },
    alpen: function (p, s, r, id, sc) {
      var out = sun(p, s);
      [[80, 64, 110], [200, 36, 120], [318, 52, 120], [400, 78, 90]].forEach(function (m) {
        out += '<path d="M' + (m[0] - m[2]) + ' 160 L' + (m[0] - 12) + ' ' + (m[1] + 10) + ' L' + m[0] + ' ' + m[1] + ' L' + (m[0] + 10) + ' ' + (m[1] + 14) + ' L' + (m[0] + m[2]) + ' 160Z" fill="' + p[3] + '"/>' +
          '<path d="M' + m[0] + ' ' + m[1] + ' L' + (m[0] + 10) + ' ' + (m[1] + 14) + ' L' + (m[0] + m[2]) + ' 160 L' + (m[0] + 6) + ' 160Z" fill="#9fb2c6" opacity=".45"/>';
      });
      out += ridge(r, 150, 16, 40, '#8796a4') + sea(id, 160) + glints(s, 160) + ridge(r, 186, 12, 60, p[4]) + '<rect y="184" width="' + W + '" height="56" fill="' + p[4] + '"/>';
      if (sc.chalet !== false) {
        out += '<rect x="276" y="180" width="32" height="20" fill="#8a5a36"/><path d="M268 182 L292 164 L316 182Z" fill="#5a3a24"/>' +
          '<rect x="282" y="186" width="6" height="6" fill="#f6efe2"/><rect x="296" y="186" width="6" height="6" fill="#f6efe2"/>';
      }
      var pines = sc.chalet === false ? [[20, 200], [40, 196], [58, 204], [76, 200], [300, 202], [322, 196], [350, 196], [370, 206], [392, 198]] : [[40, 196], [58, 204], [350, 196], [370, 206]];
      pines.forEach(function (t) { out += '<path d="M' + t[0] + ' ' + (t[1] - 28) + ' L' + (t[0] + 9) + ' ' + t[1] + ' L' + (t[0] - 9) + ' ' + t[1] + 'Z" fill="' + p[5] + '"/>'; });
      return out + ridge(r, 220, 8, 60, p[5]) + '<rect y="220" width="' + W + '" height="20" fill="' + p[5] + '"/>';
    },
    toskana: function (p, s, r, id, sc) {
      var out = sun(p, s) + ridge(r, 140, 12, 80, p[3]);
      if (!sc || sc.village !== false) out += '<path d="M304 136 Q304 112 320 108 Q336 112 336 136Z" fill="' + p[6] + '"/><rect x="318" y="100" width="4" height="9" fill="' + p[6] + '"/><rect x="342" y="106" width="6" height="30" fill="' + p[6] + '"/>';
      out += '<path d="M-10 240 L-10 158 Q80 138 170 160 Q260 182 410 150 L410 240Z" fill="' + p[4] + '"/>';
      out += '<rect x="96" y="134" width="34" height="18" fill="#e8d2a6"/><path d="M92 136 L113 124 L134 136Z" fill="' + p[6] + '"/>';
      out += '<path d="M-10 240 L-10 204 Q120 180 230 206 Q320 226 410 198 L410 240Z" fill="' + p[5] + '"/>';
      out += '<path d="M160 240 Q190 214 150 196 Q118 182 126 152" stroke="#ead9b0" stroke-width="5" fill="none" stroke-linecap="round"/>';
      [[176, 226], [168, 206], [148, 192], [132, 176], [126, 160]].forEach(function (t, k) {
        var h = 20 - k * 2.4;
        out += '<ellipse cx="' + (t[0] + 10) + '" cy="' + (t[1] - h / 2) + '" rx="' + n(h * 0.22) + '" ry="' + n(h / 2) + '" fill="#2f3f22"/>';
      });
      return out;
    },
    lisbon: function (p, s, r, id, sc) {
      var out = sun(p, s) + '<rect y="106" width="' + W + '" height="40" fill="' + p[6] + '"/>' + ridge(r, 104, 10, 80, '#b9c7c9');
      if (!sc || sc.bridge !== false) {
        out += '<rect x="60" y="78" width="6" height="40" fill="#b8432f"/><rect x="200" y="78" width="6" height="40" fill="#b8432f"/><rect x="-10" y="114" width="300" height="3" fill="#b8432f"/>' +
          '<path d="M-10 92 Q30 112 63 80 Q133 118 203 80 Q246 112 290 96" stroke="#b8432f" stroke-width="1.5" fill="none"/>';
      }
      // sc.houses: warna rumah sendiri (mis. batu untuk Matera); sc.tram: false untuk kota tanpa trem.
      var cols = (sc && sc.houses) || ['#e7b14a', '#f1e4cc', '#d98b5f', '#7fb1c9', '#e9d7a8', '#c96f5a', '#f4d27a'];
      for (var k = 0; k < 4; k++) {
        var y = 152 + k * 22, x = -10 + k * 7, i = k;
        while (x < W) {
          var w = 22 + r() * 10, h = 22 + r() * 8;
          out += '<rect x="' + n(x) + '" y="' + n(y - h) + '" width="' + n(w) + '" height="' + n(h + 22) + '" fill="' + cols[i % cols.length] + '"/>' +
            '<rect x="' + n(x - 1) + '" y="' + n(y - h - 4) + '" width="' + n(w + 2) + '" height="5" fill="' + p[5] + '"/>' +
            '<rect x="' + n(x + 5) + '" y="' + n(y - h + 6) + '" width="4" height="6" fill="#3e4a52" opacity=".6"/><rect x="' + n(x + w - 9) + '" y="' + n(y - h + 6) + '" width="4" height="6" fill="#3e4a52" opacity=".6"/>';
          x += w + 1; i++;
        }
      }
      out += '<rect y="214" width="' + W + '" height="26" fill="#8d8a84"/><rect y="226" width="' + W + '" height="2" fill="#5f5c57"/>';
      if (sc && sc.tram === false) return out;
      out += '<rect x="214" y="176" width="1.5" height="16" fill="#3a3a3a"/><rect x="176" y="190" width="76" height="30" rx="5" fill="' + p[4] + '"/><rect x="176" y="190" width="76" height="5" rx="2" fill="#f1e4cc"/>';
      for (var t = 0; t < 5; t++) out += '<rect x="' + (182 + t * 14) + '" y="198" width="10" height="9" fill="#e8f1f4"/>';
      return out + '<circle cx="192" cy="222" r="3.5" fill="#2e2e2e"/><circle cx="236" cy="222" r="3.5" fill="#2e2e2e"/>';
    },
    santorini: function (p, s, r, id) {
      var out = sun(p, s) + sea(id, 132) + glints(s, 132) + '<path d="M-10 134 Q40 124 90 134Z" fill="' + p[4] + '"/>';
      out += '<path d="M150 240 L174 176 Q204 128 262 116 L420 104 L420 240Z" fill="' + p[3] + '"/><path d="M150 240 L166 200 Q220 190 260 210 L270 240Z" fill="' + p[4] + '" opacity=".6"/>';
      var spots = [[214, 132], [236, 122], [262, 116], [290, 110], [318, 106], [346, 104], [374, 102], [228, 146], [254, 138], [282, 130], [310, 126], [338, 122], [366, 120], [396, 118], [270, 150], [300, 146], [330, 142], [360, 140], [390, 138]];
      spots.forEach(function (pt, k) {
        var w = 14 + (k % 3) * 4;
        out += '<rect x="' + pt[0] + '" y="' + (pt[1] - 12) + '" width="' + w + '" height="14" fill="#fbfbf8"/>' +
          '<rect x="' + (pt[0] + 4) + '" y="' + (pt[1] - 7) + '" width="3" height="4" fill="' + p[5] + '"/>';
        if (k % 5 === 2) out += '<path d="M' + (pt[0] + 1) + ' ' + (pt[1] - 12) + ' A' + (w / 2 - 1) + ' ' + (w / 2 - 1) + ' 0 0 1 ' + (pt[0] + w - 1) + ' ' + (pt[1] - 12) + 'Z" fill="' + p[5] + '"/>';
      });
      return out + '<path d="M60 196 L100 196 L94 202 L66 202Z" fill="#fbfbf8"/><rect x="72" y="190" width="14" height="6" fill="#fbfbf8"/>';
    },
    aurora: function (p, s, r, id) {
      var out = '', i;
      for (i = 0; i < 50; i++) out += '<circle cx="' + n(r() * W) + '" cy="' + n(r() * 140) + '" r="' + n(0.5 + r()) + '" fill="#fff" opacity="' + n(0.3 + r() * 0.6) + '"/>';
      out += '<defs><linearGradient id="a' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p[6] + '" stop-opacity="0"/><stop offset=".7" stop-color="' + p[6] + '" stop-opacity=".75"/><stop offset="1" stop-color="' + p[6] + '" stop-opacity="0"/></linearGradient></defs>';
      out += '<path d="M-10 40 Q90 0 190 50 T410 30 L410 80 Q300 110 190 96 T-10 100Z" fill="url(#a' + id + ')"/>';
      out += '<path d="M40 70 Q140 40 230 80 T410 70 L410 104 Q300 126 220 116 T40 112Z" fill="url(#a' + id + ')" opacity=".6"/>';
      out += '<path d="M-10 170 L50 110 L90 140 L140 96 L200 150 L250 118 L320 160 L370 120 L410 150 L410 240 L-10 240Z" fill="' + p[3] + '"/>';
      out += '<path d="M50 110 L64 124 L56 124 L70 136 L90 140 Z M140 96 L156 114 L146 112 L162 128Z M370 120 L384 134 L376 134 L390 144Z" fill="#dfe6f0" opacity=".7"/>';
      out += ridge(r, 186, 10, 60, p[4]) + '<path d="M-10 240 L-10 204 Q200 190 410 206 L410 240Z" fill="' + p[5] + '"/>';
      return out + '<rect x="284" y="194" width="22" height="14" fill="#a8322a"/><path d="M280 196 L295 184 L310 196Z" fill="#5b1d18"/><rect x="290" y="199" width="5" height="5" fill="#ffd27a"/>';
    },
    fjord: function (p, s, r, id) {
      var out = sun(p, s, 18);
      [[120, 70, 120], [260, 56, 130]].forEach(function (m) { out += '<path d="M' + (m[0] - m[2]) + ' 170 L' + m[0] + ' ' + m[1] + ' L' + (m[0] + m[2]) + ' 170Z" fill="' + p[3] + '"/>'; });
      out += sea(id, 166) + glints(s, 168);
      out += '<path d="M-10 240 L-10 46 Q60 56 110 120 Q146 164 182 170 L96 240Z" fill="' + p[4] + '"/>';
      out += '<path d="M410 240 L410 56 Q336 64 288 124 Q254 164 220 170 L304 240Z" fill="' + p[4] + '"/>';
      out += '<path d="M-10 240 L-10 120 Q40 150 80 200 L96 240Z M410 240 L410 130 Q360 160 330 206 L304 240Z" fill="' + p[5] + '" opacity=".7"/>';
      out += '<path d="M-10 240 L-10 214 Q50 206 112 240Z" fill="' + p[5] + '"/>';
      [[14, 214], [34, 216], [54, 220]].forEach(function (h) { out += '<rect x="' + h[0] + '" y="' + (h[1] - 8) + '" width="13" height="9" fill="#b03a2e"/><path d="M' + (h[0] - 2) + ' ' + (h[1] - 7) + ' L' + (h[0] + 6.5) + ' ' + (h[1] - 14) + ' L' + (h[0] + 15) + ' ' + (h[1] - 7) + 'Z" fill="#4a2a24"/>'; });
      return out + '<path d="M186 204 L222 204 L216 211 L192 211Z" fill="#f4f4f2"/><rect x="196" y="198" width="16" height="6" fill="#f4f4f2"/><rect x="200" y="192" width="3" height="6" fill="#c0392b"/>';
    },
    goldengate: function (p, s, r, id) {
      var red = p[5], out = sun(p, s) + '<path d="M-10 152 L-10 104 Q60 96 130 130 Q160 146 190 152Z" fill="' + p[3] + '"/>' +
        '<path d="M410 152 L410 118 Q350 114 300 140 L280 152Z" fill="' + p[4] + '"/>' + sea(id, 150) + glints(s, 150) +
        '<rect y="140" width="' + W + '" height="16" fill="#fff" opacity=".45"/>';
      [110, 290].forEach(function (x) {
        out += '<rect x="' + (x - 7) + '" y="70" width="4" height="122" fill="' + red + '"/><rect x="' + (x + 3) + '" y="70" width="4" height="122" fill="' + red + '"/>';
        [76, 98, 124].forEach(function (y) { out += '<rect x="' + (x - 7) + '" y="' + y + '" width="14" height="3" fill="' + red + '"/>'; });
      });
      out += '<rect x="-10" y="158" width="420" height="5" fill="' + red + '"/>';
      out += '<path d="M-10 124 Q50 166 110 72 Q200 172 290 72 Q350 166 410 124" stroke="' + red + '" stroke-width="2" fill="none"/>';
      for (var t = 0.05; t < 1; t += 0.05) {
        var y = (1 - t) * (1 - t) * 72 + 2 * (1 - t) * t * 172 + t * t * 72;
        out += '<rect x="' + n(110 + 180 * t) + '" y="' + n(y) + '" width=".8" height="' + n(158 - y) + '" fill="' + red + '"/>';
      }
      return out;
    },
    canyon: function (p, s, r, id) {
      function mesa(topY, var1, color) {
        var d = 'M-10 240 L-10 ' + topY, x = -10, y = topY;
        while (x < W + 10) {
          var flat = 30 + r() * 50, ny = topY + (r() - 0.5) * var1;
          d += ' L' + n(x + flat) + ' ' + n(y) + ' L' + n(x + flat + 8 + r() * 10) + ' ' + n(ny);
          x += flat + 14; y = ny;
        }
        return '<path d="' + d + ' L' + (W + 10) + ' 240Z" fill="' + color + '"/>';
      }
      var out = sun(p, s) + mesa(110, 14, p[3]) + mesa(146, 26, p[4]);
      for (var i = 0; i < 6; i++) out += '<rect y="' + (152 + i * 9) + '" width="' + W + '" height="2" fill="#fff" opacity=".12"/>';
      out += mesa(184, 34, p[5]);
      for (i = 0; i < 5; i++) out += '<rect y="' + (196 + i * 9) + '" width="' + W + '" height="2" fill="#000" opacity=".08"/>';
      return out + '<path d="M150 240 Q180 222 168 210 Q156 200 196 196 Q230 192 214 204 Q200 216 236 240Z" fill="' + p[6] + '"/>';
    },
    airterjun: function (p, s, r, id, sc) {
      var out = sun(p, s), city = sc.kota !== false;
      if (city) {
        for (var x = 250; x < 410; x += 18) { var h = 14 + r() * 30; out += '<rect x="' + x + '" y="' + n(112 - h) + '" width="14" height="' + n(h) + '" fill="' + p[3] + '"/>'; }
        out += '<rect x="296" y="56" width="3" height="56" fill="' + p[3] + '"/><ellipse cx="297.5" cy="58" rx="8" ry="4" fill="' + p[3] + '"/>';
      } else {
        out += trees(r, 112, 26, 7, 14, p[3]);
      }
      out += '<rect y="110" width="' + W + '" height="14" fill="' + p[4] + '"/><path d="M30 126 Q200 146 370 126 L370 124 L30 124Z" fill="' + p[6] + '"/>';
      out += '<path d="M30 126 Q200 146 370 126 L370 186 Q200 208 30 186Z" fill="#f2f7fa"/>';
      for (var i = 0; i < 22; i++) { var fx = 40 + i * 15; out += '<rect x="' + fx + '" y="' + n(132 + Math.sin(i / 3) * 3) + '" width="2" height="' + n(40 + r() * 14) + '" fill="#bcd6e6" opacity=".7"/>'; }
      out += '<rect y="186" width="' + W + '" height="54" fill="' + p[6] + '"/>';
      for (i = 0; i < 14; i++) out += '<circle cx="' + n(30 + i * 26 + r() * 10) + '" cy="' + n(188 + r() * 8) + '" r="' + n(12 + r() * 10) + '" fill="#fff" opacity=".55"/>';
      if (sc.rainbow) {
        ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#3498db', '#8e44ad'].forEach(function (c, k) {
          var rr = 124 - k * 3;
          out += '<path d="M' + (200 - rr) + ' 230 A' + rr + ' ' + rr + ' 0 0 1 ' + (200 + rr) + ' 230" stroke="' + c + '" stroke-width="3" fill="none" opacity=".35"/>';
        });
      }
      out += '<path d="M-10 240 L-10 110 L40 112 Q30 160 50 240Z" fill="' + p[5] + '"/><path d="M410 240 L410 110 L360 112 Q372 170 350 240Z" fill="' + p[5] + '"/>';
      if (!city) return out;
      return out + '<path d="M170 214 L230 214 L224 222 L176 222Z" fill="#2f5d8c"/><rect x="182" y="206" width="36" height="8" fill="#e9eef2"/>';
    },
    piramida: function (p, s, r, id, sc) {
      var out = sun(p, s), tiers = sc.temple ? 9 : 5, base = 196, top = sc.temple ? 92 : 100;
      out += sc.temple ? trees(r, 182, 24, 14, 24, p[3]) : ridge(r, 150, 40, 90, p[3]);
      var step = (base - top) / tiers;
      for (var i = 0; i < tiers; i++) {
        var w0 = 230 - i * (170 / tiers), w1 = 230 - (i + 1) * (170 / tiers) + 6, y0 = base - i * step, y1 = y0 - step + 1;
        out += '<path d="M' + n(200 - w0 / 2) + ' ' + n(y0) + ' L' + n(200 - w1 / 2) + ' ' + n(y1) + ' L' + n(200 + w1 / 2) + ' ' + n(y1) + ' L' + n(200 + w0 / 2) + ' ' + n(y0) + 'Z" fill="' + p[4] + '"/>' +
          '<path d="M200 ' + n(y0) + ' L200 ' + n(y1) + ' L' + n(200 + w1 / 2) + ' ' + n(y1) + ' L' + n(200 + w0 / 2) + ' ' + n(y0) + 'Z" fill="' + p[5] + '" opacity=".35"/>';
      }
      out += '<path d="M190 ' + base + ' L194 ' + top + ' L206 ' + top + ' L210 ' + base + 'Z" fill="' + p[5] + '" opacity=".55"/>';
      if (sc.temple) out += '<rect x="182" y="' + (top - 20) + '" width="36" height="20" fill="' + p[4] + '"/><rect x="196" y="' + (top - 14) + '" width="8" height="14" fill="' + p[5] + '"/>';
      out += '<rect y="' + base + '" width="' + W + '" height="' + (H - base) + '" fill="' + p[6] + '"/>';
      return out + (sc.temple ? trees(r, 236, 14, 14, 22, p[3]) : '');
    },
    havana: function (p, s, r, id, sc) {
      var cols = [p[3], p[4], p[5], '#f4efe6', '#c7d9a4', '#e9a87c'], out = sun(p, s), x = -10, i = 0, base = 194;
      while (x < W) {
        var w = 52 + r() * 18, h = 74 + r() * 26, c = cols[i % cols.length];
        out += '<rect x="' + n(x) + '" y="' + n(base - h) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + c + '"/>' +
          '<rect x="' + n(x - 2) + '" y="' + n(base - h - 4) + '" width="' + n(w + 4) + '" height="5" fill="#f8f4ec"/>';
        for (var k = 0; k < 3; k++) {
          var wx = x + 8 + k * (w - 16) / 3;
          out += '<rect x="' + n(wx) + '" y="' + n(base - h + 12) + '" width="8" height="18" fill="#3e4a52" opacity=".55"/>' +
            '<rect x="' + n(wx - 2) + '" y="' + n(base - h + 30) + '" width="12" height="2" fill="#3e4a52" opacity=".6"/>' +
            '<path d="M' + n(wx - 2) + ' ' + base + ' L' + n(wx - 2) + ' ' + (base - 20) + ' Q' + n(wx + 4) + ' ' + (base - 28) + ' ' + n(wx + 10) + ' ' + (base - 20) + ' L' + n(wx + 10) + ' ' + base + 'Z" fill="#000" opacity=".18"/>';
        }
        x += w + 1; i++;
      }
      out += '<rect y="' + base + '" width="' + W + '" height="' + (H - base) + '" fill="#9a958c"/>';
      if (sc && sc.car === false) return out;
      return out + '<path d="M140 214 L144 202 Q160 198 176 198 L188 188 L220 188 L232 198 Q252 200 258 206 L258 214Z" fill="#d9534f"/>' +
        '<path d="M192 191 L218 191 L226 198 L186 198Z" fill="#e8f1f4"/><rect x="138" y="212" width="122" height="3" fill="#dfe3e6"/>' +
        '<circle cx="164" cy="216" r="7" fill="#2e2e2e"/><circle cx="236" cy="216" r="7" fill="#2e2e2e"/><circle cx="164" cy="216" r="3" fill="#cfd4d8"/><circle cx="236" cy="216" r="3" fill="#cfd4d8"/>';
    },
    machupicchu: function (p, s, r, id) {
      var out = sun(p, s) + ridge(r, 110, 50, 70, p[3]);
      out += '<path d="M196 176 Q226 66 258 52 Q296 58 318 176Z" fill="' + p[4] + '"/><path d="M300 176 Q318 112 340 108 Q362 114 372 176Z" fill="' + p[4] + '"/>';
      out += '<ellipse cx="120" cy="120" rx="70" ry="10" fill="#fff" opacity=".5"/><ellipse cx="330" cy="136" rx="60" ry="8" fill="#fff" opacity=".45"/>';
      out += '<path d="M-10 240 L-10 168 Q100 150 220 170 Q300 182 410 176 L410 240Z" fill="' + p[5] + '"/>';
      for (var i = 0; i < 6; i++) out += '<path d="M-10 ' + (180 + i * 10) + ' Q100 ' + (164 + i * 10) + ' 220 ' + (184 + i * 10) + '" stroke="#9fbf8a" stroke-width="2" fill="none" opacity=".8"/>';
      for (i = 0; i < 14; i++) {
        var x = 60 + i * 12 + (r() - 0.5) * 6, y = 160 + (i % 3) * 6, w = 8 + r() * 6;
        out += '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="7" fill="' + p[6] + '"/><path d="M' + n(x) + ' ' + n(y) + ' L' + n(x + w / 2) + ' ' + n(y - 4) + ' L' + n(x + w) + ' ' + n(y) + 'Z" fill="' + p[6] + '" opacity=".8"/>';
      }
      return out;
    },
    rio: function (p, s, r, id) {
      var out = sun(p, s) + ridge(r, 132, 20, 70, p[3]) + sea(id, 150) + glints(s, 152);
      out += '<path d="M10 152 L62 90 Q72 84 82 92 L150 152Z" fill="' + p[4] + '"/>';
      out += '<path d="M69 86 L70.5 64 L73.5 64 L75 86Z" fill="#f2efe8"/><rect x="60" y="67" width="24" height="3" rx="1" fill="#f2efe8"/><circle cx="72" cy="61.5" r="2.6" fill="#f2efe8"/>';
      out += '<path d="M214 152 Q222 118 240 116 Q258 120 262 152Z" fill="' + p[4] + '"/><path d="M256 152 Q266 82 294 76 Q320 82 330 152Z" fill="' + p[4] + '"/>';
      out += '<path d="M240 116 L294 77" stroke="' + p[5] + '" stroke-width="1"/>';
      out += '<path d="M-10 240 L-10 206 Q140 188 300 204 Q360 210 410 202 L410 240Z" fill="#f2e2bf"/><path d="M-10 226 Q140 210 410 222" stroke="#2f2f2f" stroke-width="3" stroke-dasharray="8 6" fill="none" opacity=".5"/>';
      return out + palm(330, 214, 60, p[5], 10) + palm(360, 216, 48, p[5], -8);
    },
    patagonia: function (p, s, r, id) {
      var out = sun(p, s) + '<path d="M60 160 L130 104 L160 116 L200 96 L250 118 L280 104 L350 160Z" fill="' + p[3] + '"/>';
      [[172, 52, 16], [200, 40, 18], [228, 56, 15]].forEach(function (t) {
        out += '<path d="M' + (t[0] - t[2]) + ' 130 L' + (t[0] - t[2] * 0.6) + ' ' + (t[1] + 10) + ' Q' + t[0] + ' ' + (t[1] - 4) + ' ' + (t[0] + t[2] * 0.6) + ' ' + (t[1] + 8) + ' L' + (t[0] + t[2]) + ' 130Z" fill="' + p[4] + '"/>' +
          '<path d="M' + t[0] + ' ' + t[1] + ' Q' + (t[0] + t[2] * 0.6) + ' ' + (t[1] + 8) + ' ' + (t[0] + t[2]) + ' 130 L' + (t[0] + 3) + ' 130Z" fill="#000" opacity=".15"/>';
      });
      out += '<path d="M90 160 L140 126 L200 132 L260 124 L330 160Z" fill="#eef2f6"/>';
      out += sea(id, 160) + glints(s, 160);
      out += '<path d="M-10 240 L-10 196 Q120 178 240 196 Q330 208 410 192 L410 240Z" fill="' + p[5] + '"/>';
      for (var i = 0; i < 16; i++) out += '<ellipse cx="' + n(r() * W) + '" cy="' + n(204 + r() * 30) + '" rx="' + n(6 + r() * 6) + '" ry="3" fill="#c9b46a" opacity=".8"/>';
      return out;
    },
    cermin: function (p, s, r, id) {
      var hz = 132, out = '<defs><linearGradient id="m' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[0] + '"/></linearGradient></defs>';
      out += '<rect y="' + hz + '" width="' + W + '" height="' + (H - hz) + '" fill="url(#m' + id + ')"/>';
      var top = sun(p, s, 18);
      [[90, 70, 40], [260, 52, 54], [340, 84, 30]].forEach(function (c) { top += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + n(c[2] * 0.25) + '" fill="#fff" opacity=".8"/>'; });
      top += '<path d="M-10 ' + hz + ' L40 ' + (hz - 10) + ' L80 ' + (hz - 4) + ' L130 ' + (hz - 16) + ' L170 ' + (hz - 6) + ' L240 ' + (hz - 8) + ' L300 ' + (hz - 18) + ' L360 ' + (hz - 6) + ' L410 ' + hz + 'Z" fill="' + p[3] + '"/>';
      top += '<rect x="196" y="' + (hz - 16) + '" width="3" height="16" fill="' + p[4] + '"/><circle cx="197.5" cy="' + (hz - 18) + '" r="2.5" fill="' + p[4] + '"/>' +
        '<rect x="210" y="' + (hz - 14) + '" width="3" height="14" fill="' + p[4] + '"/><circle cx="211.5" cy="' + (hz - 16) + '" r="2.3" fill="' + p[4] + '"/>' +
        '<path d="M120 ' + hz + ' L122 ' + (hz - 10) + ' L144 ' + (hz - 10) + ' L150 ' + (hz - 5) + ' L150 ' + hz + 'Z" fill="' + p[4] + '"/>';
      return out + top + '<g transform="translate(0 ' + (hz * 2) + ') scale(1 -1)" opacity=".55">' + top + '</g>' +
        '<rect y="' + hz + '" width="' + W + '" height="1.5" fill="' + p[6] + '" opacity=".8"/>';
    },
    medina: function (p, s, r, id) {
      var out = sun(p, s), x, i;
      var peaks = [[40, 108], [130, 90], [230, 98], [340, 100]];
      out += '<path d="M-10 140 L40 108 L80 122 L130 90 L180 116 L230 98 L290 122 L340 100 L410 128 L410 160 L-10 160Z" fill="#b8a5a0"/>';
      peaks.forEach(function (k) { out += '<path d="M' + k[0] + ' ' + k[1] + ' L' + (k[0] + 13) + ' ' + (k[1] + 7) + ' L' + (k[0] + 6) + ' ' + (k[1] + 5) + ' L' + k[0] + ' ' + (k[1] + 9) + ' L' + (k[0] - 6) + ' ' + (k[1] + 5) + ' L' + (k[0] - 13) + ' ' + (k[1] + 7) + 'Z" fill="' + p[3] + '"/>'; });
      for (x = -10; x < W; x += 0) {
        var w = 18 + r() * 22, h = 14 + r() * 22;
        out += '<rect x="' + n(x) + '" y="' + n(176 - h) + '" width="' + n(w) + '" height="' + n(h + 10) + '" fill="' + p[4] + '"/>';
        x += w;
      }
      out += '<rect x="240" y="80" width="24" height="110" fill="' + p[4] + '"/><rect x="246" y="66" width="12" height="15" fill="' + p[4] + '"/>' +
        '<path d="M247 66 Q252 58 257 66Z" fill="' + p[4] + '"/><rect x="251.5" y="50" width="1" height="10" fill="#d9a441"/>' +
        '<circle cx="252" cy="58" r="1.6" fill="#d9a441"/><circle cx="252" cy="54.5" r="1.3" fill="#d9a441"/><circle cx="252" cy="51.5" r="1" fill="#d9a441"/>';
      for (i = 0; i < 5; i++) out += '<rect x="' + (240 + i * 5) + '" y="76" width="3" height="4" fill="' + p[4] + '"/>';
      out += '<path d="M246 100 L246 92 Q252 86 258 92 L258 100Z M246 124 L246 116 Q252 110 258 116 L258 124Z" fill="' + p[5] + '" opacity=".6"/>' +
        '<rect x="242" y="84" width="20" height="2" fill="#4f8f7a" opacity=".7"/>';
      out += '<rect y="174" width="' + W + '" height="30" fill="' + p[5] + '"/>';
      for (x = -6; x < W; x += 12) out += '<rect x="' + x + '" y="168" width="7" height="7" fill="' + p[5] + '"/>';
      out += '<path d="M180 204 L180 188 Q192 176 204 188 L204 204Z" fill="#5a2f1f"/>';
      out += '<rect y="200" width="' + W + '" height="40" fill="#d9b58a"/>';
      return out + palm(60, 206, 64, p[6], -8) + palm(84, 208, 50, p[6], 6) + palm(350, 206, 58, p[6], 8);
    },
    gurun: function (p, s, r, id, sc) {
      function dune(cx, top, w, base, color) {
        return '<path d="M' + (cx - w) + ' ' + base + ' Q' + n(cx - w * 0.3) + ' ' + top + ' ' + cx + ' ' + top + ' Q' + n(cx + w * 0.4) + ' ' + n(top + (base - top) * 0.3) + ' ' + (cx + w) + ' ' + base + 'Z" fill="' + color + '"/>' +
          '<path d="M' + cx + ' ' + top + ' Q' + n(cx + w * 0.4) + ' ' + n(top + (base - top) * 0.3) + ' ' + (cx + w) + ' ' + base + ' L' + n(cx + w * 0.15) + ' ' + base + ' Q' + n(cx + w * 0.05) + ' ' + n((top + base) / 2) + ' ' + cx + ' ' + top + 'Z" fill="#000" opacity=".14"/>';
      }
      function camel(x, y) {
        var c = p[6];
        return '<ellipse cx="' + (x + 8) + '" cy="' + (y - 10) + '" rx="8" ry="4" fill="' + c + '"/><ellipse cx="' + (x + 8) + '" cy="' + (y - 13.5) + '" rx="4" ry="3" fill="' + c + '"/>' +
          '<path d="M' + (x + 14) + ' ' + (y - 12) + ' L' + (x + 19) + ' ' + (y - 19) + ' L' + (x + 21) + ' ' + (y - 18) + ' L' + (x + 16) + ' ' + (y - 9) + 'Z" fill="' + c + '"/><ellipse cx="' + (x + 21) + '" cy="' + (y - 19) + '" rx="2.8" ry="1.6" fill="' + c + '"/>' +
          [2, 5, 11, 14].map(function (lx) { return '<rect x="' + (x + lx) + '" y="' + (y - 8) + '" width="1.3" height="8" fill="' + c + '"/>'; }).join('');
      }
      function dead(x, y, h) {
        var c = '#2a1d16';
        return '<path d="M' + x + ' ' + y + ' L' + (x + 2) + ' ' + (y - h) + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M' + (x + 1) + ' ' + n(y - h * 0.55) + ' L' + (x - 10) + ' ' + n(y - h * 0.9) + ' M' + (x + 1.5) + ' ' + n(y - h * 0.7) + ' L' + (x + 13) + ' ' + n(y - h * 1.02) + ' M' + (x + 2) + ' ' + (y - h) + ' L' + (x - 4) + ' ' + (y - h - 7) +
          ' M' + (x + 2) + ' ' + n(y - h * 0.85) + ' L' + (x + 9) + ' ' + n(y - h * 1.18) + ' M' + (x - 5) + ' ' + n(y - h * 0.72) + ' L' + (x - 12) + ' ' + n(y - h * 0.7) + '" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
      }
      var out = sun(p, s) + '<rect y="150" width="' + W + '" height="90" fill="' + p[3] + '"/>';
      out += dune(80, 104, 140, 160, p[3]) + dune(250, 92, 170, 160, p[3]) + dune(390, 110, 120, 160, p[3]);
      out += dune(140, 124, 170, 200, p[4]) + dune(330, 130, 150, 200, p[4]);
      if (sc.deadvlei) {
        out += '<path d="M-10 240 L-10 176 Q120 164 240 174 Q330 182 410 170 L410 240Z" fill="' + p[5] + '"/>' +
          '<path d="M-10 240 L-10 186 Q200 172 410 188 L410 240Z" fill="' + p[6] + '"/>';
        return out + dead(80, 196, 34) + dead(196, 186, 26) + dead(304, 198, 38) + dead(360, 186, 18);
      }
      out += '<path d="M-10 240 L-10 186 Q100 170 220 188 Q320 200 410 182 L410 240Z" fill="' + p[5] + '"/>';
      if (sc.camel) out += camel(222, 190) + camel(248, 192) + camel(274, 193) + '<rect x="225" y="170" width="3" height="5" fill="' + p[6] + '"/>';
      return out;
    },
    giza: function (p, s, r, id) {
      function pyr(cx, apex, half, base, cap) {
        return '<path d="M' + (cx - half) + ' ' + base + ' L' + cx + ' ' + apex + ' L' + (cx + half) + ' ' + base + 'Z" fill="' + p[4] + '"/>' +
          '<path d="M' + cx + ' ' + apex + ' L' + (cx + half) + ' ' + base + ' L' + n(cx + half * 0.12) + ' ' + base + 'Z" fill="' + p[5] + '"/>' +
          (cap ? '<path d="M' + cx + ' ' + apex + ' L' + n(cx + half * 0.16) + ' ' + n(apex + (base - apex) * 0.16) + ' L' + n(cx - half * 0.16) + ' ' + n(apex + (base - apex) * 0.16) + 'Z" fill="' + p[3] + '"/>' : '');
      }
      var out = sun(p, s) + '<rect y="182" width="' + W + '" height="58" fill="' + p[6] + '"/>';
      out += pyr(372, 146, 38, 190) + pyr(290, 82, 90, 192, true) + pyr(168, 74, 104, 194);
      out += '<path d="M-10 240 L-10 196 Q120 186 260 198 Q340 204 410 192 L410 240Z" fill="' + p[3] + '"/>';
      out += '<path d="M40 200 L40 190 Q42 184 56 184 L92 184 L96 174 Q98 164 108 164 Q118 164 118 176 L118 200Z" fill="' + p[5] + '"/>' +
        '<path d="M100 172 L98 184 L118 184 L116 172Z" fill="' + p[4] + '" opacity=".6"/>';
      return out;
    },
    luxor: function (p, s, r, id) {
      var out = sun(p, s), i;
      out += '<path d="M220 76 Q220 62 230 62 Q240 62 240 76 Q236 86 230 88 Q224 86 220 76Z" fill="#c0392b"/><rect x="227" y="90" width="6" height="4" fill="#5a3a24"/>' +
        '<path d="M344 98 Q344 89 350 89 Q356 89 356 98 Q354 104 350 105 Q346 104 344 98Z" fill="#e8b04a"/><rect x="348" y="106" width="4" height="3" fill="#5a3a24"/>';
      out += ridge(r, 150, 26, 40, p[3]);
      out += '<rect y="164" width="' + W + '" height="30" fill="' + p[4] + '"/>';
      out += '<rect x="22" y="114" width="150" height="8" fill="' + p[5] + '"/>';
      for (i = 0; i < 8; i++) {
        var x = 28 + i * 18;
        out += '<rect x="' + (x - 3) + '" y="122" width="16" height="7" fill="' + p[5] + '"/><rect x="' + x + '" y="128" width="10" height="62" fill="' + p[5] + '"/>' +
          '<rect x="' + (x + 6) + '" y="128" width="4" height="62" fill="#000" opacity=".12"/>';
      }
      out += '<path d="M190 190 L192 98 L196 90 L200 98 L202 190Z" fill="' + p[5] + '"/><path d="M196 90 L200 98 L202 190 L197 190Z" fill="#000" opacity=".12"/>';
      [[250, 60, -6], [280, 52, 5], [320, 58, -4], [362, 48, 7], [392, 56, -5]].forEach(function (t) { out += palm(t[0], 190, t[1], '#3f5a32', t[2]); });
      out += sea(id, 188) + glints(s, 190);
      return out + '<path d="M268 200 L330 200 L320 208 L276 208Z" fill="#5a3a24"/><path d="M300 200 L304 128" stroke="#5a3a24" stroke-width="1.5"/>' +
        '<path d="M304 128 Q336 158 332 196 L282 196 Q300 164 304 128Z" fill="#f6efe2"/>';
    },
    sabana: function (p, s, r, id, sc) {
      function acacia(x, y, h, w) {
        var c = p[5];
        return '<path d="M' + x + ' ' + y + ' L' + x + ' ' + n(y - h * 0.55) + ' L' + n(x - w * 0.28) + ' ' + (y - h) + ' M' + x + ' ' + n(y - h * 0.55) + ' L' + n(x + w * 0.25) + ' ' + (y - h) + '" stroke="' + c + '" stroke-width="' + n(Math.max(1.5, h * 0.05)) + '" fill="none" stroke-linecap="round"/>' +
          '<ellipse cx="' + x + '" cy="' + (y - h) + '" rx="' + n(w / 2) + '" ry="' + n(h * 0.11) + '" fill="' + c + '"/>' +
          '<ellipse cx="' + n(x - w * 0.18) + '" cy="' + n(y - h * 1.06) + '" rx="' + n(w * 0.22) + '" ry="' + n(h * 0.08) + '" fill="' + c + '"/>';
      }
      function giraffe(x, y, k) {
        var c = p[5];
        return [-8, -4, 5, 9].map(function (lx) { return '<rect x="' + n(x + lx * k) + '" y="' + n(y - 26 * k) + '" width="' + n(1.6 * k) + '" height="' + n(26 * k) + '" fill="' + c + '"/>'; }).join('') +
          '<ellipse cx="' + x + '" cy="' + n(y - 29 * k) + '" rx="' + n(11 * k) + '" ry="' + n(5.5 * k) + '" fill="' + c + '"/>' +
          '<path d="M' + n(x + 6 * k) + ' ' + n(y - 33 * k) + ' L' + n(x + 15 * k) + ' ' + n(y - 62 * k) + ' L' + n(x + 19 * k) + ' ' + n(y - 61 * k) + ' L' + n(x + 11 * k) + ' ' + n(y - 28 * k) + 'Z" fill="' + c + '"/>' +
          '<ellipse cx="' + n(x + 20 * k) + '" cy="' + n(y - 62 * k) + '" rx="' + n(5 * k) + '" ry="' + n(2.4 * k) + '" fill="' + c + '"/>' +
          '<rect x="' + n(x + 16 * k) + '" y="' + n(y - 67 * k) + '" width="' + n(1 * k) + '" height="' + n(4 * k) + '" fill="' + c + '"/>';
      }
      function elephant(x, y, k) {
        var c = p[5];
        return [-12, -5, 4, 10].map(function (lx) { return '<rect x="' + n(x + lx * k) + '" y="' + n(y - 13 * k) + '" width="' + n(5 * k) + '" height="' + n(13 * k) + '" fill="' + c + '"/>'; }).join('') +
          '<ellipse cx="' + x + '" cy="' + n(y - 17 * k) + '" rx="' + n(16 * k) + '" ry="' + n(11 * k) + '" fill="' + c + '"/>' +
          '<circle cx="' + n(x + 15 * k) + '" cy="' + n(y - 21 * k) + '" r="' + n(8 * k) + '" fill="' + c + '"/>' +
          '<path d="M' + n(x + 21 * k) + ' ' + n(y - 19 * k) + ' Q' + n(x + 27 * k) + ' ' + n(y - 8 * k) + ' ' + n(x + 24 * k) + ' ' + n(y - 1 * k) + '" stroke="' + c + '" stroke-width="' + n(3.2 * k) + '" fill="none" stroke-linecap="round"/>' +
          '<ellipse cx="' + n(x + 10 * k) + '" cy="' + n(y - 21 * k) + '" rx="' + n(6 * k) + '" ry="' + n(8.5 * k) + '" fill="#000" opacity=".12"/>';
      }
      // Kuda lepas di padang, untuk sabana Sumba.
      function horse(x, y, k) {
        var c = p[5];
        return [-10, -6, 7, 11].map(function (lx) { return '<rect x="' + n(x + lx * k) + '" y="' + n(y - 15 * k) + '" width="' + n(1.8 * k) + '" height="' + n(15 * k) + '" fill="' + c + '"/>'; }).join('') +
          '<ellipse cx="' + x + '" cy="' + n(y - 18 * k) + '" rx="' + n(13 * k) + '" ry="' + n(5.5 * k) + '" fill="' + c + '"/>' +
          '<path d="M' + n(x + 8 * k) + ' ' + n(y - 21 * k) + ' L' + n(x + 15 * k) + ' ' + n(y - 33 * k) + ' L' + n(x + 19 * k) + ' ' + n(y - 31 * k) + ' L' + n(x + 13 * k) + ' ' + n(y - 16 * k) + 'Z" fill="' + c + '"/>' +
          '<path d="M' + n(x + 14 * k) + ' ' + n(y - 34 * k) + ' L' + n(x + 24 * k) + ' ' + n(y - 28 * k) + ' L' + n(x + 22 * k) + ' ' + n(y - 25 * k) + ' L' + n(x + 15 * k) + ' ' + n(y - 29 * k) + 'Z" fill="' + c + '"/>' +
          '<path d="M' + n(x - 12 * k) + ' ' + n(y - 20 * k) + ' Q' + n(x - 18 * k) + ' ' + n(y - 14 * k) + ' ' + n(x - 16 * k) + ' ' + n(y - 6 * k) + '" stroke="' + c + '" stroke-width="' + n(2 * k) + '" fill="none" stroke-linecap="round"/>';
      }
      var out = sun(p, s, sc.kili ? 20 : 30);
      if (sc.kili) {
        out += '<path d="M-10 172 Q90 152 150 98 Q170 82 200 80 Q240 80 262 98 Q320 150 410 168 L410 180 L-10 180Z" fill="' + p[3] + '"/>' +
          '<path d="M164 92 Q178 82 200 80 Q234 80 256 94 L244 99 L232 92 L218 101 L204 93 L190 101 L178 94Z" fill="#f4f6f8"/>';
      } else {
        out += ridge(r, 168, 10, 70, p[3]);
      }
      out += '<rect y="172" width="' + W + '" height="68" fill="' + p[4] + '"/>';
      for (var i = 0; i < 40; i++) out += '<rect x="' + n(r() * W) + '" y="' + n(176 + r() * 40) + '" width="6" height="1.2" fill="' + p[5] + '" opacity=".25"/>';
      out += acacia(386, 180, 22, 40) + acacia(70, 200, 54, 92) + acacia(300, 204, 40, 70);
      out += '<path d="M-10 240 L-10 214 Q200 200 410 216 L410 240Z" fill="' + p[6] + '"/>';
      if (sc.elephant) out += elephant(180, 204, 1) + elephant(222, 206, 0.9) + elephant(250, 207, 0.55);
      else if (sc.horse) out += horse(170, 204, 1) + horse(214, 206, 0.85) + horse(262, 207, 0.6);
      else out += giraffe(170, 200, sc.kili ? 0.8 : 1) + giraffe(206, 202, sc.kili ? 0.65 : 0.85);
      return out;
    },
    virunga: function (p, s, r, id) {
      function cone(cx, top, w, base, c) {
        return '<path d="M' + (cx - w) + ' ' + base + ' Q' + n(cx - w * 0.25) + ' ' + n(top + (base - top) * 0.25) + ' ' + (cx - 8) + ' ' + top + ' L' + (cx + 8) + ' ' + top + ' Q' + n(cx + w * 0.25) + ' ' + n(top + (base - top) * 0.25) + ' ' + (cx + w) + ' ' + base + 'Z" fill="' + c + '"/>';
      }
      var out = sun(p, s) + cone(110, 72, 130, 170, p[3]) + cone(270, 56, 150, 170, p[3]) + cone(380, 92, 90, 170, p[3]);
      out += '<ellipse cx="90" cy="118" rx="110" ry="9" fill="#fff" opacity=".55"/><ellipse cx="300" cy="104" rx="120" ry="8" fill="#fff" opacity=".5"/>';
      out += ridge(r, 162, 14, 50, p[4]) + trees(r, 170, 30, 7, 14, p[4]);
      out += '<rect y="168" width="' + W + '" height="72" fill="' + p[4] + '"/><ellipse cx="200" cy="168" rx="240" ry="8" fill="#fff" opacity=".35"/>';
      out += '<path d="M-10 240 L-10 196 Q80 178 170 196 Q260 214 410 190 L410 240Z" fill="' + p[5] + '"/>';
      for (var i = 0; i < 5; i++) out += '<path d="M-10 ' + (206 + i * 8) + ' Q80 ' + (190 + i * 8) + ' 170 ' + (208 + i * 8) + ' Q260 ' + (226 + i * 8) + ' 410 ' + (202 + i * 8) + '" stroke="' + p[6] + '" stroke-width="2.5" fill="none" opacity=".7"/>';
      return out;
    },
    tafel: function (p, s, r, id) {
      var out = sun(p, s), x, i;
      out += '<path d="M-10 182 L-10 120 L30 84 L44 70 L58 84 L70 78 L82 66 L262 64 L274 74 L298 112 L318 122 L340 98 L354 76 L366 72 L378 82 L394 116 L410 128 L410 182Z" fill="' + p[4] + '"/>';
      for (x = 92; x < 260; x += 9) out += '<rect x="' + x + '" y="' + (68 + (x % 3)) + '" width="1.5" height="' + (22 + (x % 5) * 2) + '" fill="' + p[5] + '" opacity=".5"/>';
      out += '<path d="M78 70 Q110 54 160 60 Q210 50 268 68 L264 76 Q240 72 220 80 Q200 72 170 78 Q140 72 120 80 Q100 72 80 78Z" fill="#fff" opacity=".85"/>';
      out += '<path d="M-10 190 L-10 150 Q60 140 140 160 Q240 176 410 150 L410 190Z" fill="' + p[3] + '"/>';
      var cols = ['#ece6da', '#d6dde0', '#f2efe8', '#c9d3d6', '#e3d8c6'];
      for (x = 30, i = 0; x < 330; i++) {
        var w = 8 + r() * 12, h = 6 + r() * (x > 140 && x < 220 ? 30 : 14);
        out += '<rect x="' + n(x) + '" y="' + n(192 - h) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + cols[i % cols.length] + '"/>';
        x += w + 1;
      }
      out += sea(id, 190) + glints(s, 194);
      return out + '<path d="M300 214 L340 214 L334 220 L306 220Z" fill="#f4f4f2"/><rect x="314" y="206" width="12" height="8" fill="#f4f4f2"/>';
    },
    lagun: function (p, s, r, id, sc) {
      function dhow(x, y, k) {
        return '<path d="M' + (x - 18 * k) + ' ' + y + ' Q' + x + ' ' + (y + 7 * k) + ' ' + (x + 20 * k) + ' ' + (y - 3 * k) + ' L' + (x + 14 * k) + ' ' + y + 'Z" fill="#6b4a2e"/>' +
          '<path d="M' + (x - 2 * k) + ' ' + (y + 1) + ' L' + (x + 2 * k) + ' ' + (y - 34 * k) + '" stroke="#6b4a2e" stroke-width="' + n(1.4 * k) + '"/>' +
          '<path d="M' + (x - 16 * k) + ' ' + (y - 20 * k) + ' L' + (x + 4 * k) + ' ' + (y - 40 * k) + ' L' + (x + 4 * k) + ' ' + (y - 3 * k) + 'Z" fill="#f6efe2"/>';
      }
      var out = sun(p, s) + sea(id, 126);
      if (sc.peak) out += '<path d="M230 140 L262 104 Q282 72 304 72 L326 72 Q346 82 362 112 L404 140Z" fill="' + p[3] + '"/><path d="M304 72 L326 72 Q346 82 362 112 L404 140 L330 140 Q326 100 304 72Z" fill="#000" opacity=".15"/>';
      out += '<rect y="138" width="' + W + '" height="4" fill="#fff" opacity=".7"/>';
      out += '<rect y="141" width="' + W + '" height="60" fill="' + p[4] + '"/><rect y="141" width="' + W + '" height="20" fill="#fff" opacity=".12"/>';
      out += glints(s, 150);
      if (sc.dhow) out += dhow(140, 172, 1) + dhow(270, 158, 0.6);
      out += '<path d="M-10 240 L-10 200 Q160 186 300 204 Q360 212 410 206 L410 240Z" fill="' + p[5] + '"/>';
      out += '<path d="M-10 202 Q160 188 300 206 Q360 214 410 208" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>';
      if (sc.palms === false) return out;
      return out + palm(330, 222, 76, '#2f4f36', -14) + palm(358, 224, 60, '#2f4f36', -4) + palm(40, 222, 52, '#2f4f36', 10);
    },
    baobab: function (p, s, r, id) {
      function tree(x, y, h) {
        var w = h * 0.2, c = p[5], top = y - h, sw = n(Math.max(1.2, h * 0.035));
        var out = '<path d="M' + n(x - w / 2) + ' ' + y + ' Q' + n(x - w * 0.62) + ' ' + n(y - h * 0.5) + ' ' + n(x - w * 0.34) + ' ' + n(top) + ' L' + n(x + w * 0.34) + ' ' + n(top) + ' Q' + n(x + w * 0.62) + ' ' + n(y - h * 0.5) + ' ' + n(x + w / 2) + ' ' + y + 'Z" fill="' + c + '"/>';
        [[-0.9, 0.12], [-0.35, 0.18], [0.3, 0.16], [0.95, 0.1]].forEach(function (b) {
          var bx = x + w * b[0], by = top - h * b[1];
          out += '<path d="M' + x + ' ' + n(top + 2) + ' L' + n(bx) + ' ' + n(by) + '" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round"/><ellipse cx="' + n(bx) + '" cy="' + n(by) + '" rx="' + n(h * 0.05) + '" ry="' + n(h * 0.025) + '" fill="' + c + '"/>';
        });
        return out;
      }
      var out = sun(p, s, 26) + ridge(r, 152, 6, 30, p[3]) + '<rect y="150" width="' + W + '" height="90" fill="' + p[4] + '"/>';
      out += '<path d="M196 150 L204 150 L290 240 L110 240Z" fill="' + p[6] + '"/>';
      [[180, 158, 28], [218, 158, 30], [160, 170, 56], [238, 170, 52], [120, 194, 96], [272, 192, 92], [56, 236, 150], [334, 234, 142]].forEach(function (t) { out += tree(t[0], t[1], t[2]); });
      return out;
    },
    hutan: function (p, s, r, id) {
      var out = sun(p, s, 18);
      out += '<rect y="120" width="' + W + '" height="40" fill="' + p[3] + '"/>' + trees(r, 128, 26, 9, 16, p[3]);
      out += '<rect y="154" width="' + W + '" height="86" fill="' + p[6] + '"/>';
      for (var i = 0; i < 6; i++) out += '<rect x="' + n(130 + r() * 120) + '" y="' + (164 + i * 12) + '" width="' + n(20 + r() * 40) + '" height="2" rx="1" fill="#fff" opacity=".22"/>';
      out += '<path d="M-20 240 L-20 140 Q60 150 110 176 Q150 200 120 240 Z" fill="' + p[4] + '"/>';
      out += '<path d="M420 240 L420 140 Q340 150 290 176 Q250 200 300 240 Z" fill="' + p[4] + '"/>';
      out += '<circle cx="20" cy="140" r="40" fill="' + p[5] + '"/><circle cx="70" cy="170" r="30" fill="' + p[5] + '"/><circle cx="-10" cy="200" r="50" fill="' + p[5] + '"/>';
      out += '<circle cx="380" cy="138" r="42" fill="' + p[5] + '"/><circle cx="330" cy="172" r="28" fill="' + p[5] + '"/><circle cx="410" cy="196" r="46" fill="' + p[5] + '"/>';
      out += '<path d="M172 196 L232 196 L224 206 L180 206Z" fill="#3b2a1c"/>';
      out += '<rect x="186" y="184" width="32" height="12" fill="#f0e4cc"/><rect x="182" y="181" width="40" height="4" fill="#5a3f2a"/>';
      out += '<rect x="176" y="208" width="52" height="2" rx="1" fill="#fff" opacity=".3"/>';
      return out;
    }
  };

  function scene(dest, label) {
    var sc = dest.scene, id = ++uid;
    var draw = scenes[sc.type] || scenes.pantai;
    var body = draw(sc.palette, sc.sun, rng(dest.id), id, sc);
    var aria = label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="scene" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice"' + aria + '>' +
      sky(sc.palette, id) + body + '</svg>';
  }

  global.Scene = { render: scene, types: Object.keys(scenes) };
})(this);
