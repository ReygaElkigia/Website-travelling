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
    pantai: function (p, s, r, id) {
      return sun(p, s) + ridge(r, 150, 10, 60, p[3]) + sea(id, 150) + glints(s, 150) +
        '<path d="M290 152 Q330 108 372 124 Q410 132 440 152 Z" fill="' + p[4] + '"/>' +
        '<path d="M-10 240 L-10 196 Q110 182 230 240 Z" fill="#f4e6c8"/>' +
        '<path d="M-10 240 L-10 208 Q90 198 180 240 Z" fill="#ecd9b3"/>' +
        palm(58, 222, 98, p[5], 26) + palm(104, 230, 72, p[5], -18);
    },
    karst: function (p, s, r, id) {
      return sun(p, s) + sea(id, 148) + glints(s, 150) +
        mushroom(70, 152, 30, 20, p[3]) + mushroom(150, 151, 24, 16, p[3]) + mushroom(330, 152, 36, 22, p[3]) +
        mushroom(230, 172, 56, 40, p[4]) + mushroom(110, 178, 46, 34, p[4]) + mushroom(368, 176, 50, 38, p[4]) +
        mushroom(40, 232, 120, 88, p[5]) + mushroom(300, 240, 96, 70, p[5]);
    },
    gunung: function (p, s, r, id) {
      return sun(p, s) +
        '<path d="M250 150 L332 58 Q340 52 348 58 L430 150 Z" fill="' + p[3] + '" opacity=".8"/>' + smoke(344, 50, 0.7) +
        ridge(r, 148, 22, 50, p[3]) +
        '<path d="M96 182 L170 118 Q200 128 230 118 L304 182 Z" fill="' + p[4] + '"/>' +
        '<path d="M170 118 Q200 134 230 118 Q200 124 170 118Z" fill="' + p[5] + '"/>' + smoke(198, 112, 1) +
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
    danau: function (p, s, r, id) {
      return sun(p, s) +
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
    kota: function (p, s, r, id) {
      return sun(p, s) +
        '<path d="M190 150 L282 62 Q292 56 302 62 L410 150 Z" fill="' + p[3] + '"/>' + smoke(296, 54, 0.7) +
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
    sawah: function (p, s, r, id) {
      var out = sun(p, s) +
        '<path d="M150 140 L262 60 Q272 54 282 60 L400 140 Z" fill="' + p[3] + '" opacity=".55"/>' +
        ridge(r, 140, 14, 40, p[4]);
      var colors = [p[3], p[4], p[3], p[5], p[4], p[5]];
      for (var i = 0; i < 6; i++) {
        var y = 150 + i * 16;
        out += '<path d="M-20 ' + (y + 6) + ' Q100 ' + (y - 8) + ' 200 ' + (y + 2) + ' T420 ' + (y - 4) + ' L420 240 L-20 240Z" fill="' + colors[i] + '"/>';
        out += '<path d="M-20 ' + (y + 6) + ' Q100 ' + (y - 8) + ' 200 ' + (y + 2) + ' T420 ' + (y - 4) + '" stroke="' + p[6] + '" stroke-width="1.5" fill="none" opacity=".7"/>';
      }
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
      // gedung lapis depan
      for (x = -10; x < W + 10; x += w + 3) {
        w = 18 + r() * 20; h = 14 + r() * (sc.landmark === 'harbour' ? 60 : 34);
        if (x > 160 && x < 236 && sc.landmark !== 'harbour') h = Math.min(h, 22);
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
      return out;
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
    pagoda: function (p, s, r, id) {
      var c = p[5], out = sun(p, s) + ridge(r, 130, 30, 70, p[3]) + ridge(r, 170, 14, 50, p[4]);
      var x = 250, b = 196;
      out += '<rect x="' + (x - 3) + '" y="' + (b - 148) + '" width="6" height="30" fill="' + c + '"/>';
      for (var i = 0; i < 5; i++) {
        var w = 44 - i * 6, y = b - 14 - i * 24;
        out += '<rect x="' + (x - w * 0.5) + '" y="' + (y - 4) + '" width="' + w + '" height="14" fill="' + c + '" opacity=".85"/>';
        out += '<path d="M' + (x - w - 8) + ' ' + (y - 2) + ' Q' + x + ' ' + (y - 10) + ' ' + (x + w + 8) + ' ' + (y - 2) + ' L' + n(x + w * 0.6) + ' ' + (y - 12) + ' L' + n(x - w * 0.6) + ' ' + (y - 12) + 'Z" fill="' + c + '"/>';
      }
      out += '<rect y="' + b + '" width="' + W + '" height="' + (H - b) + '" fill="' + p[4] + '"/>';
      // torii
      out += '<g fill="#d2462f"><rect x="72" y="150" width="7" height="60"/><rect x="117" y="150" width="7" height="60"/>' +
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
