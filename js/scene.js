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
