/* Bola dunia interaktif di beranda, tanpa pustaka tambahan. Dimuat oleh home.js saat bagiannya hampir terlihat.
 *
 * Dua kanvas bertumpuk: WebGL2 menggambar bola (daratan dari data/dunia.json, perairan dangkal, garis lintang bujur,
 * dan sisi malam menurut waktu sekarang), kanvas 2D menggambar titik destinasi, rute, dan nama tempat.
 * Bila WebGL2 tidak ada, bola polos digambar di kanvas 2D dan semua interaksi tetap jalan.
 * Kanvas hanya digambar ulang selama ada yang bergerak, jadi tidak memakan baterai saat diam. */
(function (global) {
  'use strict';

  var RAD = Math.PI / 180, TAU = Math.PI * 2;
  var MIN_ZOOM = 1, MAX_ZOOM = 6, BASE = 0.88;   // jari-jari bola dibanding setengah lebar kanvas
  var calm = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wrap(l) { return ((l + Math.PI) % TAU + TAU) % TAU - Math.PI; }
  function vec(lat, lon) { var c = Math.cos(lat); return [c * Math.sin(lon), Math.sin(lat), c * Math.cos(lon)]; }
  function angle(a, b) { return Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)); }
  function slerp(a, b, w, t) {
    if (w < 1e-4) return a;
    var s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s;
    return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
  }

  /* Titik pandang untuk rute a–b: tengah rute yang digeser tegak lurus ke sisi selatannya, karena busur yang dilihat
   * tepat dari atasnya tampak seperti garis lurus. w = sudut antara a dan b. */
  function beside(a, b, w) {
    var mid = slerp(a, b, w, 0.56), s = Math.sin(w);
    if (s < 1e-3) return mid;
    var n = [(a[1] * b[2] - a[2] * b[1]) / s, (a[2] * b[0] - a[0] * b[2]) / s, (a[0] * b[1] - a[1] * b[0]) / s];
    var off = Math.min(0.42, w * 0.34) * (n[1] > 0 ? -1 : 1), c = Math.cos(off), k = Math.sin(off);
    return [mid[0] * c + n[0] * k, mid[1] * c + n[1] * k, mid[2] * c + n[2] * k];
  }

  // Arah matahari saat ini (cukup teliti untuk batas siang dan malam).
  function sun(date) {
    var day = (date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5;
    var decl = -23.44 * Math.cos(TAU * (day + 10) / 365.25);
    var hours = date.getUTCHours() + date.getUTCMinutes() / 60;
    return vec(decl * RAD, wrap((12 - hours) * 15 * RAD));
  }

  /* Titik satu cincin daratan tanpa lompatan di garis tanggal. Cincin yang mengelilingi kutub (Antartika) ditutup lewat
   * tepi bawah peta. arcs berisi titik dalam piksel, w lebar peta. */
  function ringPoints(ring, arcs, w) {
    var out = [], px = null, shift = 0;
    ring.forEach(function (i) {
      var a = arcs[i < 0 ? ~i : i], n = a.length / 2;
      for (var j = 0; j < n; j++) {
        var m = (i < 0 ? n - 1 - j : j) * 2, ax = a[m];
        if (px !== null) { if (ax - px > w / 2) shift -= w; else if (px - ax > w / 2) shift += w; }
        px = ax; out.push(ax + shift, a[m + 1]);
      }
    });
    var gap = out[out.length - 2] - out[0];
    if (Math.abs(gap) > w / 2) out.push(out[out.length - 2], w / 2, out[0], w / 2);
    return out;
  }

  /* ---- Peta dasar: daratan putih di atas hitam, batas negara abu-abu, proyeksi equirectangular ---- */
  function drawMap(world, w) {
    var c = document.createElement('canvas'); c.width = w; c.height = w / 2;
    var x = c.getContext('2d', { alpha: false });
    var k = w / 360 / world.q, ox = w / 2, oy = w / 4;
    var arcs = world.arcs.map(function (a) {
      var out = new Float32Array(a.length), px = 0, py = 0;
      for (var i = 0; i < a.length; i += 2) { px += a[i]; py += a[i + 1]; out[i] = ox + px * k; out[i + 1] = oy - py * k; }
      return out;
    });
    x.fillStyle = '#000'; x.fillRect(0, 0, w, w / 2);
    x.beginPath();
    world.rings.forEach(function (r) {
      // Daratan yang melewati garis tanggal internasional diluruskan dulu, lalu digambar di kedua tepi peta.
      var pts = ringPoints(r, arcs, w), wide = false, n = pts.length;
      for (var i = 0; i < n; i += 2) if (pts[i] < 0 || pts[i] > w) { wide = true; break; }
      (wide ? [-w, 0, w] : [0]).forEach(function (dx) {
        for (var i = 0; i < n; i += 2) if (i) x.lineTo(pts[i] + dx, pts[i + 1]); else x.moveTo(pts[i] + dx, pts[i + 1]);
        x.closePath();
      });
    });
    x.fillStyle = '#fff'; x.fill('evenodd');
    x.beginPath();
    world.borders.forEach(function (i) {
      var a = arcs[i];
      for (var j = 0; j < a.length; j += 2) if (j) x.lineTo(a[j], a[j + 1]); else x.moveTo(a[j], a[j + 1]);
    });
    x.strokeStyle = '#a8a8a8'; x.lineWidth = w / 2900; x.lineJoin = 'round'; x.stroke();
    return c;
  }

  var VERT = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = '#version 300 es\n' + [
    'precision highp float;',
    'uniform vec2 c;uniform float R,clipR,texW;uniform mat3 M;uniform vec3 sun;uniform sampler2D map;',
    'uniform vec3 sea,shallow,land,line,night;uniform float nightMix;out vec4 o;',
    'void main(){',
    '  vec2 q=gl_FragCoord.xy-c;vec2 p=q/R;float r=length(p),aa=1.2/R;',
    '  float edge=(1.-smoothstep(1.-aa,1.+aa,r))*(1.-smoothstep(clipR-1.2,clipR+1.2,length(q)));',
    '  if(edge<=0.){o=vec4(0.);return;}',
    '  float z=sqrt(max(0.,1.-r*r));vec3 w=M*vec3(p,z);',
    '  float lat=asin(clamp(w.y,-1.,1.)),lon=atan(w.x,w.z);',
    '  vec2 uv=vec2(lon/6.28318531+.5,.5-lat/3.14159265);',
    '  float texel=texW/6.28318531/R;',
    '  float lod=max(0.,log2(texel/max(z,.12)));',
    '  float v=textureLod(map,uv,lod).r;',
    '  float k=clamp(texel*.7,.1,.5);',
    '  float isLand=smoothstep(.5-k,.5+k,v);',
    '  float near=textureLod(map,uv,log2(texW)-7.2).r*.6+textureLod(map,uv,log2(texW)-8.4).r*.4;',
    '  vec3 water=mix(sea,shallow,smoothstep(.02,.6,near));',
    // Garis lintang dan bujur tiap 15 derajat, hanya di laut.
    '  vec2 g=vec2(lon,lat)*3.81971863;vec2 d=abs(fract(g-.5)-.5)/max(fwidth(g),vec2(1e-5));',
    '  float grid=1.-min(min(d.x+step(1.3,abs(lat))*9.,d.y),1.);',
    '  water=mix(water,line,grid*.3);',
    '  vec3 ground=mix(line,land,smoothstep(.66,.97,v));',
    '  vec3 col=mix(water,ground,isLand);',
    '  float day=smoothstep(-.3,.16,dot(w,sun));',
    '  col=mix(mix(col,night,nightMix),col,day);',
    '  col*=mix(.7,1.,pow(z,.45));',
    '  col+=.05*pow(max(0.,dot(normalize(vec3(p,z)),normalize(vec3(-.45,.6,.65)))),3.);',
    '  o=vec4(col*edge,edge);',
    '}'].join('\n');

  function makeGl(canvas) {
    var gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return null;
    function shader(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    }
    var pr = gl.createProgram();
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    var u = {};
    ['c', 'R', 'clipR', 'texW', 'M', 'sun', 'map', 'sea', 'shallow', 'land', 'line', 'night', 'nightMix'].forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); });
    return {
      gl: gl, u: u, texW: 0,
      map: function (world) {
        var w = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
        var src = drawMap(world, w);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, src);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        this.texW = w; src.width = 0;
      }
    };
  }

  function hex(v) {
    var m = /^#([0-9a-f]{6})$/i.exec(String(v).trim()); if (!m) return [0.5, 0.5, 0.5];
    var n = parseInt(m[1], 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }

  /* opts: places [{ id, name, coords }], origin { name, coords }, world (data/dunia.json), bird (HTML maskot),
   *       tip(id) → HTML, onSelect(id), onReady() */
  function mount(box, opts) {
    var glCanvas = document.createElement('canvas'), canvas = document.createElement('canvas');
    glCanvas.className = 'globe-gl'; canvas.className = 'globe-top';
    glCanvas.setAttribute('aria-hidden', 'true');
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'application');
    canvas.setAttribute('aria-label', 'Bola dunia destinasi. Tombol panah untuk memutar, tambah dan kurang untuk memperbesar.');
    var tip = document.createElement('div'); tip.className = 'globe-tip'; tip.hidden = true;
    var bird = document.createElement('div'); bird.className = 'globe-bird'; bird.innerHTML = opts.bird || ''; bird.hidden = true;
    [glCanvas, canvas, bird, tip].forEach(function (el) { box.appendChild(el); });
    var x = canvas.getContext('2d'), g = null;
    try { g = makeGl(glCanvas); if (g) g.map(opts.world); } catch (e) { g = null; }
    if (g) glCanvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); g = null; glCanvas.hidden = true; kick(); });

    var dots = opts.places.map(function (p) {
      return { id: p.id, name: p.name, v: vec(p.coords[0] * RAD, p.coords[1] * RAD), lat: p.coords[0] * RAD, lon: p.coords[1] * RAD,
        lit: false, a: 0, wait: 0, sx: 0, sy: 0, z: -1 };
    });
    var byId = {}; dots.forEach(function (d) { byId[d.id] = d; });
    var origin = null, sel = null, hover = null, route = null, color = {}, sunV = sun(new Date());
    var lat = 0, lon = 0, zoom = 1, vLat = 0, vLon = 0, fly = null, zoomTo = null;
    var size = 0, dpr = 1, m = null, raf = 0, last = 0, seen = true;

    function theme() {
      var s = getComputedStyle(box);
      ['sea', 'shallow', 'land', 'line', 'night', 'dot', 'off', 'ink', 'halo'].forEach(function (n) { color[n] = s.getPropertyValue('--globe-' + n).trim(); });
      color.nightMix = parseFloat(s.getPropertyValue('--globe-night-mix')) || 0.5;
      kick();
    }
    function resize() {
      var w = box.clientWidth; if (!w) return;
      size = w; dpr = Math.min(global.devicePixelRatio || 1, 2);
      [glCanvas, canvas].forEach(function (c) { c.width = c.height = Math.round(w * dpr); });
      kick();
    }
    function radius() { return size / 2 * BASE * zoom; }
    function clipR() { return size / 2 - 1; }

    // Matriks pandang: sumbu z menghadap pembaca, tepat di atas titik (lat, lon).
    function view() {
      var sl = Math.sin(lon), cl = Math.cos(lon), sp = Math.sin(lat), cp = Math.cos(lat);
      m = [cl, 0, -sl, -sp * sl, cp, -sp * cl, cp * sl, sp, cp * cl];
    }
    function project(v, lift) {
      var R = radius() * (1 + (lift || 0));
      return [size / 2 + (m[0] * v[0] + m[1] * v[1] + m[2] * v[2]) * R, size / 2 - (m[3] * v[0] + m[4] * v[1] + m[5] * v[2]) * R,
        m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
    }

    function drawSphere() {
      if (!g) {
        x.beginPath(); x.arc(size / 2, size / 2, Math.min(radius(), clipR()), 0, TAU); x.fillStyle = color.sea; x.fill();
        return;
      }
      var gl = g.gl, u = g.u, w = glCanvas.width;
      gl.viewport(0, 0, w, w);
      gl.uniform2f(u.c, w / 2, w / 2); gl.uniform1f(u.R, radius() * dpr); gl.uniform1f(u.clipR, clipR() * dpr); gl.uniform1f(u.texW, g.texW);
      gl.uniformMatrix3fv(u.M, false, m); gl.uniform3fv(u.sun, sunV); gl.uniform1i(u.map, 0);
      ['sea', 'shallow', 'land', 'line', 'night'].forEach(function (n) { gl.uniform3fv(u[n], hex(color[n])); });
      gl.uniform1f(u.nightMix, color.nightMix);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // Busur rute: terangkat dari permukaan, makin jauh makin tinggi.
    function arcAt(t) { return project(slerp(route.a, route.b, route.w, t), Math.sin(Math.PI * t) * route.lift); }
    function hidden(p) { var dx = p[0] - size / 2, dy = p[1] - size / 2; return p[2] < 0 && dx * dx + dy * dy < radius() * radius(); }
    function drawRoute() {
      var n = Math.max(2, Math.ceil(64 * route.t));
      x.lineWidth = 2; x.lineCap = 'round'; x.strokeStyle = color.dot;
      x.beginPath();
      var pen = false;
      for (var i = 0; i <= n; i++) {
        var p = arcAt(route.t * i / n);
        if (hidden(p)) { pen = false; continue; }
        if (pen) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]);
        pen = true;
      }
      x.stroke();
    }
    function placeBird() {
      var on = route && opts.bird;
      if (on) {
        var p = arcAt(route.t), q = arcAt(Math.max(0, route.t - 0.03));
        var dx = p[0] - size / 2, dy = p[1] - size / 2;
        on = !hidden(p) && dx * dx + dy * dy < clipR() * clipR();
        if (route.t < 1) route.left = p[0] < q[0] - 0.05 ? true : p[0] > q[0] + 0.05 ? false : route.left;
        bird.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px) scaleX(' + (route.left ? -1 : 1) + ')';
        bird.classList.toggle('is-flying', route.t < 1);
      }
      bird.hidden = !on;
    }

    function drawDots() {
      var s = Math.pow(zoom, 0.45), i, d, p;
      for (i = 0; i < dots.length; i++) { d = dots[i]; p = project(d.v); d.sx = p[0]; d.sy = p[1]; d.z = p[2]; }
      // Yang belum terjangkau: titik kecil redup.
      x.fillStyle = color.off;
      for (i = 0; i < dots.length; i++) {
        d = dots[i]; if (d.z < 0.02 || d.a > 0.98) continue;
        x.globalAlpha = Math.min(1, d.z * 5) * (1 - d.a) * 0.6;
        x.beginPath(); x.arc(d.sx, d.sy, 1.4 * s, 0, TAU); x.fill();
      }
      x.fillStyle = color.dot; x.strokeStyle = color.halo; x.lineWidth = 1;
      for (i = 0; i < dots.length; i++) {
        d = dots[i]; if (d.z < 0.02 || d.a < 0.02) continue;
        x.globalAlpha = Math.min(1, d.z * 5) * Math.min(1, d.a * 1.4);
        // Titik yang baru menyala membesar sebentar lalu mengecil ke ukuran biasa.
        x.beginPath(); x.arc(d.sx, d.sy, (2.5 + Math.sin(Math.min(1, d.a) * Math.PI) * 2.4) * s, 0, TAU); x.fill(); x.stroke();
      }
      x.globalAlpha = 1;
      [hover, sel].forEach(function (h) {
        if (!h || h.z < 0.02) return;
        x.beginPath(); x.arc(h.sx, h.sy, 5 * s + 2, 0, TAU); x.lineWidth = 2; x.strokeStyle = color.ink; x.stroke();
        x.beginPath(); x.arc(h.sx, h.sy, 3.4 * s, 0, TAU); x.fillStyle = h.lit ? color.dot : color.off; x.fill();
      });
    }

    function label(text, px, py, boxes) {
      var w = x.measureText(text).width, r = [px + 8, py - 8, px + 12 + w, py + 8];
      if (r[2] > size - 6) r = [px - 12 - w, py - 8, px - 8, py + 8];
      if (boxes.some(function (b) { return r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]; })) return false;
      boxes.push(r);
      x.lineWidth = 3; x.strokeStyle = color.halo; x.lineJoin = 'round';
      x.strokeText(text, r[0] + 2, py + 4); x.fillStyle = color.ink; x.fillText(text, r[0] + 2, py + 4);
      return true;
    }
    function drawLabels() {
      var boxes = [];
      x.font = '600 13px "Instrument Sans", system-ui, sans-serif';
      if (origin) {
        var o = project(origin.v);
        if (o[2] > 0.05) {
          x.beginPath(); x.arc(o[0], o[1], 5.5, 0, TAU); x.fillStyle = color.ink; x.fill();
          x.beginPath(); x.arc(o[0], o[1], 2.2, 0, TAU); x.fillStyle = color.halo; x.fill();
          label(origin.name, o[0], o[1], boxes);
        }
      }
      if (sel && sel.z > 0.05) label(sel.name, sel.sx, sel.sy, boxes);
      if (zoom < 1.8) return;
      x.font = '500 12px "Instrument Sans", system-ui, sans-serif';
      var near = dots.filter(function (d) { return d.lit && d !== sel && d.z > 0.3 && Math.hypot(d.sx - size / 2, d.sy - size / 2) < clipR() * 0.86; })
        .sort(function (a, b) { return b.z - a.z; });
      var max = Math.round(5 + zoom * 3), n = 0;
      for (var i = 0; i < near.length && n < max; i++) if (label(near[i].name, near[i].sx, near[i].sy, boxes)) n++;
    }

    function draw() {
      view();
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, size, size);
      drawSphere();
      x.save();
      x.beginPath(); x.arc(size / 2, size / 2, clipR(), 0, TAU); x.clip();
      drawDots();
      if (route) drawRoute();
      drawLabels();
      x.restore();
      x.beginPath(); x.arc(size / 2, size / 2, Math.min(radius(), clipR()) - 0.5, 0, TAU); x.lineWidth = 1; x.strokeStyle = color.line; x.stroke();
      placeBird();
      if (hover) placeTip();
    }

    function step(now) {
      raf = 0;
      if (!size) return;
      var dt = Math.min(0.05, (now - (last || now)) / 1000), busy = false;
      last = now;
      if (fly) {
        var t = clamp((now - fly.t0) / fly.ms, 0, 1), k = ease(t);
        lat = fly.lat0 + (fly.lat1 - fly.lat0) * k; lon = wrap(fly.lon0 + fly.dLon * k);
        zoom = Math.exp(Math.log(fly.z0) + (Math.log(fly.z1) - Math.log(fly.z0)) * k - Math.sin(Math.PI * k) * fly.dip);
        zoom = Math.max(MIN_ZOOM * 0.9, zoom);
        if (t >= 1) { fly = null; zoom = Math.max(MIN_ZOOM, zoom); }
        busy = true;
      } else if (!drag && (Math.abs(vLat) > 0.002 || Math.abs(vLon) > 0.002)) {
        lat = clamp(lat + vLat * dt, -1.35, 1.35); lon = wrap(lon + vLon * dt);
        var f = Math.exp(-dt * 3.2); vLat *= f; vLon *= f; busy = true;
      }
      if (zoomTo !== null) {
        zoom += (zoomTo - zoom) * (1 - Math.exp(-dt * 10));
        if (Math.abs(zoomTo - zoom) < 0.004) { zoom = zoomTo; zoomTo = null; }
        busy = true;
      }
      if (route && route.t < 1) {
        route.t = calm ? 1 : clamp((now - route.t0) / route.ms, 0, 1); busy = true;
      }
      dots.forEach(function (d) {
        var to = d.lit ? 1 : 0;
        if (d.a === to) return;
        busy = true;
        if (d.wait > now) return;
        d.a = calm ? to : clamp(d.a + (to ? 1 : -1) * dt * (to ? 2.6 : 4), 0, 1);
      });
      draw();
      if (busy) kick(); else last = 0;
    }
    function kick() { if (!raf && seen) raf = requestAnimationFrame(step); }

    function flyTo(la, lo, z, ms) {
      zoomTo = null; vLat = vLon = 0;
      var d = wrap(lo - lon), far = Math.hypot(d, la - lat);
      if (calm) { lat = la; lon = lo; zoom = z; fly = null; kick(); return; }
      fly = { t0: performance.now(), ms: ms || clamp(700 + far * 500, 800, 1900), lat0: lat, lat1: la, lon0: lon, dLon: d, z0: zoom, z1: z,
        dip: Math.max(0, Math.log(Math.min(zoom, z)) * Math.min(1, far)) };
      kick();
    }

    /* ---- Putar, perbesar, dan pilih ---- */
    var drag = null, pointers = {};
    function hit(px, py, reach) {
      var best = null, bd = reach * reach;
      dots.forEach(function (d) {
        if (d.z < 0.05) return;
        var dx = d.sx - px, dy = d.sy - py, q = dx * dx + dy * dy;
        // Titik yang menyala lebih mudah kena daripada yang redup.
        if (!d.lit) q *= 2.2;
        if (q < bd) { bd = q; best = d; }
      });
      return best;
    }
    function at(e) { var r = canvas.getBoundingClientRect(), k = size / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }
    function setHover(d) {
      if (hover === d) return;
      hover = d; canvas.style.cursor = d ? 'pointer' : '';
      tip.hidden = !d;
      if (d) tip.innerHTML = opts.tip ? opts.tip(d.id) : '';
      kick();
    }
    function placeTip() {
      if (hover.z < 0.02) { setHover(null); return; }
      var w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.transform = 'translate(' + clamp(hover.sx - w / 2, 4, size - w - 4).toFixed(0) + 'px,' + (hover.sy - h - 16 < 0 ? hover.sy + 16 : hover.sy - h - 16).toFixed(0) + 'px)';
    }
    function spread() {
      var k = Object.keys(pointers); if (k.length < 2) return 0;
      var a = pointers[k[0]], b = pointers[k[1]]; return Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
    canvas.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var p = at(e); pointers[e.pointerId] = p;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* pointer sudah lepas */ }
      fly = null; vLat = vLon = 0;
      drag = { x: p[0], y: p[1], sx: p[0], sy: p[1], t: performance.now(), moved: false, pinch: spread(), z: zoom };
      box.classList.add('is-touched');
    });
    canvas.addEventListener('pointermove', function (e) {
      var p = at(e);
      if (!drag) { if (e.pointerType === 'mouse') setHover(hit(p[0], p[1], 14)); return; }
      if (!(e.pointerId in pointers)) return;
      pointers[e.pointerId] = p;
      if (drag.pinch) { zoomTo = null; zoom = clamp(drag.z * spread() / drag.pinch, MIN_ZOOM, MAX_ZOOM); drag.moved = true; kick(); return; }
      if (!drag.moved && Math.hypot(p[0] - drag.sx, p[1] - drag.sy) < 5) return;
      drag.moved = true; setHover(null); canvas.style.cursor = 'grabbing';
      var now = performance.now(), dt = Math.max(0.008, (now - drag.t) / 1000), R = radius();
      var dLon = -(p[0] - drag.x) / R / Math.max(0.35, Math.cos(lat)), dLat = (p[1] - drag.y) / R;
      lon = wrap(lon + dLon); lat = clamp(lat + dLat, -1.35, 1.35);
      vLon = vLon * 0.6 + dLon / dt * 0.4; vLat = vLat * 0.6 + dLat / dt * 0.4;
      drag.x = p[0]; drag.y = p[1]; drag.t = now;
      kick();
    });
    function up(e) {
      delete pointers[e.pointerId];
      if (!drag) return;
      var d = drag, p = at(e);
      if (Object.keys(pointers).length) return;
      drag = null; canvas.style.cursor = '';
      if (e.type === 'pointerup' && !d.moved) {
        var h = hit(p[0], p[1], e.pointerType === 'mouse' ? 16 : 26);
        if (h && opts.onSelect) opts.onSelect(h.id);
      }
      if (d.pinch || performance.now() - d.t > 90 || calm) vLat = vLon = 0;
      vLon = clamp(vLon, -5, 5); vLat = clamp(vLat, -5, 5);
      kick();
    }
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', function () { if (!drag) setHover(null); });
    canvas.addEventListener('dblclick', function (e) {
      var p = at(e), r = radius(), px = (p[0] - size / 2) / r, py = -(p[1] - size / 2) / r, q = px * px + py * py;
      if (q > 1) return;
      var z = Math.sqrt(1 - q);
      var w = [m[0] * px + m[3] * py + m[6] * z, m[1] * px + m[4] * py + m[7] * z, m[2] * px + m[5] * py + m[8] * z];
      flyTo(clamp(Math.asin(w[1]), -1.3, 1.3), Math.atan2(w[0], w[2]), clamp(zoom * 1.9, MIN_ZOOM, MAX_ZOOM), 700);
    });
    // Gulir biasa tetap menggeser halaman; cubit di touchpad (ctrl + gulir) memperbesar bola.
    canvas.addEventListener('wheel', function (e) {
      if (!e.ctrlKey) return;
      e.preventDefault(); zoomBy(Math.exp(-e.deltaY * 0.012));
    }, { passive: false });
    canvas.addEventListener('keydown', function (e) {
      var s = 0.35 / zoom, k = e.key;
      if (k === 'ArrowLeft') flyTo(lat, lon - s, zoom, 260);
      else if (k === 'ArrowRight') flyTo(lat, lon + s, zoom, 260);
      else if (k === 'ArrowUp') flyTo(clamp(lat + s, -1.35, 1.35), lon, zoom, 260);
      else if (k === 'ArrowDown') flyTo(clamp(lat - s, -1.35, 1.35), lon, zoom, 260);
      else if (k === '+' || k === '=') zoomBy(1.5);
      else if (k === '-') zoomBy(1 / 1.5);
      else return;
      e.preventDefault();
    });
    function zoomBy(f) { fly = null; zoomTo = clamp((zoomTo || zoom) * f, MIN_ZOOM, MAX_ZOOM); if (calm) { zoom = zoomTo; zoomTo = null; } kick(); }

    var api = {
      zoomBy: zoomBy,
      setOrigin: function (o, animate) {
        origin = { name: o.name, v: vec(o.coords[0] * RAD, o.coords[1] * RAD), lat: o.coords[0] * RAD, lon: o.coords[1] * RAD };
        dots.forEach(function (d) { d.far = angle(origin.v, d.v); });
        if (animate) flyTo(origin.lat + 0.12, origin.lon, Math.min(zoom, 1.35)); else { lat = origin.lat + 0.12; lon = origin.lon; }
        kick();
      },
      // Tempat yang terjangkau menyala berurutan, menyebar dari kota asal.
      setLit: function (test, slow) {
        var now = performance.now();
        dots.forEach(function (d) {
          var on = test(d.id);
          if (on !== d.lit) { d.lit = on; d.wait = now + (d.far || 0) * (on ? (slow ? 620 : 150) : 60); }
        });
        kick();
      },
      select: function (id) {
        var d = byId[id]; if (!d) { sel = null; route = null; kick(); return; }
        sel = d; setHover(null);
        var w = angle(origin.v, d.v);
        route = w < 0.004 ? null : { a: origin.v, b: d.v, w: w, t: 0, t0: performance.now() + (calm ? 0 : 250), ms: clamp(1100 + w * 650, 1200, 2600), lift: Math.min(0.32, w * 0.16), left: false };
        // Kamera diarahkan ke tengah rute, dengan perbesaran yang memuat kota asal dan tujuan.
        var mid = beside(origin.v, d.v, w);
        flyTo(clamp(Math.asin(clamp(mid[1], -1, 1)), -1.2, 1.2), Math.atan2(mid[0], mid[2]), w > 1.9 ? 1 : clamp(0.56 / BASE / Math.sin(Math.max(0.05, w / 2)), 1, 4.6), clamp(900 + w * 500, 1000, 2200));
      },
      reset: function () { sel = null; route = null; flyTo(origin.lat + 0.12, origin.lon, 1); },
      intro: function () { if (calm) return; lon = wrap(origin.lon - 1.7); lat = origin.lat + 0.5; zoom = 1; flyTo(origin.lat + 0.12, origin.lon, 1, 2000); },
      state: function () { return { lat: lat / RAD, lon: lon / RAD, zoom: zoom, gl: !!g, busy: !!raf, selected: sel && sel.id, lit: dots.filter(function (d) { return d.lit; }).length }; },
      point: function (id) { var d = byId[id]; return d && { x: d.sx, y: d.sy, z: d.z }; }
    };

    if ('ResizeObserver' in global) new ResizeObserver(resize).observe(box); else global.addEventListener('resize', resize);
    if ('IntersectionObserver' in global) new IntersectionObserver(function (en) { seen = en[en.length - 1].isIntersecting; if (seen) { last = 0; kick(); } }).observe(box);
    new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (global.matchMedia) global.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
    setInterval(function () { sunV = sun(new Date()); if (!document.hidden) kick(); }, 300000);

    api.setOrigin(opts.origin, false);
    theme(); resize();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(kick);
    return api;
  }

  global.Globe = { mount: mount, ringPoints: ringPoints, vec: vec, angle: angle, slerp: slerp, beside: beside, wrap: wrap, sun: sun };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.Globe;
})(typeof window !== 'undefined' ? window : this);
