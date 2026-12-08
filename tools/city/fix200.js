/* ---------- update 200: fixes ---------- */
/* ---- update 200 (his ask: "theres alot of foliage on the road and all over ejaculand which shouldnt be there, and the
   grass could look much much better and placed way better"): the ULTRA foliage is rebuilt. Nothing grows on or near a
   road or pavement, on a park path, inside a building's footprint or anywhere in Ejaculand. The grass grows in clumps
   and patches (thick in places, thin in others, never an even spray) and each clump is a painted tuft of fine blades
   instead of two flat green cards. Flowers come in little patches of one colour, ferns and bushes keep to the woods and
   the edges. The ground grass is repainted at full resolution: fine blades, clover and dry strands. ---- */
(function () {
  function wrapX(c, f) { [-64, 0, 64].forEach(function (ox) { [-64, 0, 64].forEach(function (oy) { c.save(); c.translate(ox, oy); f(); c.restore(); }); }); }
  HIPAINT.grass = function (c, r) { c.fillStyle = '#35602a'; c.fillRect(0, 0, 64, 64);
    for (var i = 0; i < 26; i++) { var x = r() * 64, y = r() * 64, rr = 6 + r() * 12, col = ['rgba(30,70,24,0.35)', 'rgba(70,110,40,0.3)', 'rgba(90,100,40,0.22)'][i % 3]; wrapX(c, function () { c.fillStyle = col; c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.fill(); }); }
    for (var k = 0; k < 900; k++) { var bx = r() * 64, by = r() * 64, h = 2 + r() * 4, lean = (r() - 0.5) * 2.5, g = r(), col2 = g < 0.08 ? '#8a8a3a' : g < 0.45 ? '#2a5220' : g < 0.8 ? '#4a8034' : '#62983e';
      wrapX(c, function () { c.strokeStyle = col2; c.lineWidth = 0.8; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + lean, by - h); c.stroke(); }); }
    for (var q = 0; q < 10; q++) { var cx = r() * 64, cy = r() * 64; wrapX(c, function () { c.fillStyle = '#3e7a2e'; for (var l = 0; l < 3; l++) { c.beginPath(); c.arc(cx + Math.cos(l * 2.1) * 1.3, cy + Math.sin(l * 2.1) * 1.3, 1.3, 0, 6.283); c.fill(); } }); } };
  function tuftPaint(cols, dry, flower) { return function (c, r) { c.clearRect(0, 0, 64, 64);
    for (var i = 0; i < 46; i++) { var x0 = 8 + r() * 48, h = 26 + r() * 36, lean = (x0 - 32) * 0.5 + (r() - 0.5) * 14, w = 1.6 + r() * 2.2, col = r() < dry ? '#a8984a' : cols[Math.floor(r() * cols.length)];
      c.fillStyle = col; c.beginPath(); c.moveTo(x0 - w, 64); c.quadraticCurveTo(x0 + lean * 0.4, 64 - h * 0.6, x0 + lean, 64 - h); c.quadraticCurveTo(x0 + lean * 0.4 + w * 0.5, 64 - h * 0.55, x0 + w, 64); c.fill(); }
    if (flower) for (var f = 0; f < 6; f++) { var fx = 10 + r() * 44, fy = 10 + r() * 24; c.strokeStyle = '#2a5a22'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + (r() - 0.5) * 6, 64); c.stroke(); c.fillStyle = flower; for (var p = 0; p < 5; p++) { c.beginPath(); c.arc(fx + Math.cos(p * 1.26) * 2.4, fy + Math.sin(p * 1.26) * 2.4, 2.1, 0, 6.283); c.fill(); } c.fillStyle = '#ffe36a'; c.beginPath(); c.arc(fx, fy, 1.4, 0, 6.283); c.fill(); } }; }
  HIPAINT.fol200_a = tuftPaint(['#2a5220', '#3a6a2a', '#4a8034', '#5a9440', '#24481c'], 0.04);
  HIPAINT.fol200_b = tuftPaint(['#3a6a2a', '#5a8a3a', '#6a9440', '#4a7a30'], 0.25);
  HIPAINT.fol200_c = tuftPaint(['#6a6a2a', '#8a8a3a', '#a89a48', '#7a7034'], 0.5);
  ['#ff7ab0', '#ffe36a', '#f1e7d0', '#c04aff', '#ff4a3a'].forEach(function (fc, i) { HIPAINT['fol200_f' + i] = tuftPaint(['#2a5220', '#3a6a2a', '#4a8034'], 0.05, fc); });
  HIPAINT.fol200_fern = function (c, r) { c.clearRect(0, 0, 64, 64); for (var k = 0; k < 7; k++) { var a = -1.3 + k * 0.43, L = 30 + r() * 8; c.strokeStyle = '#1e3a18'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(32, 64); c.quadraticCurveTo(32 + Math.sin(a) * L * 0.6, 64 - Math.cos(a) * L * 0.7, 32 + Math.sin(a) * L, 64 - Math.cos(a) * L * 0.9); c.stroke();
      for (var t = 0.2; t < 1; t += 0.1) { var px = 32 + Math.sin(a) * L * t, py = 64 - Math.cos(a) * L * 0.9 * t - Math.sin(t * 3) * 4, s = (1 - t) * 7 + 1.5; c.fillStyle = t < 0.5 ? '#2a5a22' : '#3e7a2e'; c.beginPath(); c.ellipse(px, py, s, 1.4, a + 1.2, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(px, py, s, 1.4, a - 1.2 + 3.14, 0, 6.283); c.fill(); } } };
  // a smooth patchiness field: 0 bare .. 1 thick
  function vn(x, z, s, sd) { var fx = x / s, fz = z / s, i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j; tx = tx * tx * (3 - 2 * tx); tz = tz * tz * (3 - 2 * tz);
    var a = hash2(i, j, sd), b = hash2(i + 1, j, sd), c = hash2(i, j + 1, sd), d = hash2(i + 1, j + 1, sd); return a + (b - a) * tx + (c - a) * tz + (a - b - c + d) * tx * tz; }
  var EJ = null; function ejId() { if (EJ === null) EJ = DISTID.ejac === undefined ? -1 : DISTID.ejac; return EJ; }
  function blocked(x, z) { var t = Math.floor(z / CT) * MW + Math.floor(x / CT); if (DM[t] === ejId()) return true; var k = KM[t]; if (!(k === K_GRASS || k === K_PARK || k === K_FIELD || k === K_FOREST)) return true;
    if (roadF(x, z) < 3.4) return true; if (typeof onParkPath === 'function' && onParkPath(x, z, 1.0)) return true;
    var B = near(BGRID, x, z, 3); for (var i = 0; i < B.length; i++) { var b = B[i]; if (x > b.x0 - 1.2 && x < b.x1 + 1.2 && z > b.z0 - 1.2 && z < b.z1 + 1.2) return true; }
    var S = near(SOLID, x, z, 1.5); for (var s = 0; s < S.length; s++) { var o = S[s]; if (o.post ? Math.hypot(x - o.x, z - o.z) < o.r + 0.4 : (x > o.x0 - 0.4 && x < o.x1 + 0.4 && z > o.z0 - 0.4 && z < o.z1 + 0.4)) return true; }
    return false; }
  /* update 200 (his ask: no more sprites, real 3D, and it was slowing down): each tuft is real blades of grass now
     (thin bent 3D blades, no see-through cards to draw over each other), flowers have a stem and petals, ferns have fronds */
  var FCOL = null; function fcol(T) { if (!FCOL) { FCOL = []; ['#ff7ab0', '#ffe36a', '#f1e7d0', '#c04aff', '#ff4a3a'].forEach(function (c, i) { FCOL.push([TL('fol200_f' + i), rgb01(c)]); }); } for (var i = 0; i < FCOL.length; i++) if (FCOL[i][0] === T) return FCOL[i][1]; return null; }
  function blade(m, x, y, z, ux, uz, h, lean, w, c0, c1) { var mx = x + ux * lean * 0.45, mz = z + uz * lean * 0.45, tx = x + ux * lean, tz = z + uz * lean, px = -uz * w, pz = ux * w, W = TL('white'), cm = [(c0[0] + c1[0]) / 2, (c0[1] + c1[1]) / 2, (c0[2] + c1[2]) / 2];
    m.quad([x - px, y, z - pz], [x + px, y, z + pz], [mx + px * 0.6, y + h * 0.55, mz + pz * 0.6], [mx - px * 0.6, y + h * 0.55, mz - pz * 0.6], UV1, W, [c0, c0, cm, cm], [0, 1, 0]); m.tri([mx - px * 0.6, y + h * 0.55, mz - pz * 0.6], [mx + px * 0.6, y + h * 0.55, mz + pz * 0.6], [tx, y + h, tz], [0, 0, 1, 0, 0, 1], W, c1, [0, 1, 0]); }
  function card(m, x, y, z, w, h, a, T, sh) { var fc = fcol(T), fern = T === TL('fol200_fern'), dry = T === TL('fol200_c'), mid = T === TL('fol200_b'), k = sh * 0.5;
    var c0 = dry ? [0.32 * k, 0.3 * k, 0.12 * k] : [0.1 * k, 0.2 * k, 0.07 * k], c1 = dry ? [0.62 * k, 0.56 * k, 0.26 * k] : mid ? [0.36 * k, 0.56 * k, 0.2 * k] : [0.26 * k, 0.5 * k, 0.16 * k], ca = Math.cos(a), sa = Math.sin(a);
    if (fern) { for (var f = 0; f < 3; f++) { var fa = a + f * 2.1, ux = Math.cos(fa), uz = Math.sin(fa); blade(m, x, y, z, ux, uz, h * 0.7, w * 0.55, 0.09, [0.06 * k, 0.14 * k, 0.05 * k], [0.18 * k, 0.4 * k, 0.12 * k]); } return; }
    if (fc) { blade(m, x, y, z, ca, sa, h * 0.9, 0.04, 0.012, c0, [0.2 * k, 0.4 * k, 0.12 * k]); var py = y + h * 0.9, px = x + ca * 0.04, pz = z + sa * 0.04, r = 0.07, col = [fc[0] * 0.5 * sh, fc[1] * 0.5 * sh, fc[2] * 0.5 * sh], W = TL('white');
      m.quad([px - r, py, pz], [px, py, pz - r], [px + r, py, pz], [px, py, pz + r], UV1, W, col, [0, 1, 0]); m.quad([px - r * 0.7, py + 0.01, pz - r * 0.7], [px + r * 0.7, py + 0.01, pz - r * 0.7], [px + r * 0.7, py + 0.01, pz + r * 0.7], [px - r * 0.7, py + 0.01, pz + r * 0.7], UV1, W, col, [0, 1, 0]); return; }
    for (var b = -1; b <= 1; b++) { var ox = x + ca * b * w * 0.28, oz = z + sa * b * w * 0.28, hh = h * (0.75 + 0.25 * ((b + 2) % 2)), la = (b * 0.5 + 0.3) * h * 0.6; blade(m, ox, y, oz, ca * (b || 0.4) + sa * 0.3, sa * (b || 0.4) - ca * 0.3, hh, la, 0.018 + h * 0.012, c0, c1); } }
  window.buildFol200 = function (ci, cj) { var m = new R3.Mesh(), x0 = ci * CS, z0 = cj * CS, n = 0, TA = [TL('fol200_a'), TL('fol200_b'), TL('fol200_c')];
    for (var tz = 0; tz < CS; tz += CT) for (var tx = 0; tx < CS; tx += CT) { var cx = x0 + tx + CT / 2, cz = z0 + tz + CT / 2, t = Math.floor(cz / CT) * MW + Math.floor(cx / CT), k = KM[t]; if (DM[t] === ejId()) continue; if (!(k === K_GRASS || k === K_PARK || k === K_FIELD || k === K_FOREST)) continue; if (roadF(cx, cz) < 2) continue;
      var dens = vn(cx, cz, 14, 61) * 0.7 + vn(cx, cz, 5, 62) * 0.3; dens = Math.max(0, (dens - 0.3) / 0.7); if (k === K_FIELD) dens = 0.4 + dens * 0.6; var cnt = Math.round(dens * (k === K_FOREST ? 7 : 11)); if (!cnt) continue;
      var clumps = 1 + Math.floor(hash2(t, 3, 70) * 3);
      for (var i = 0; i < cnt; i++) { var cl = i % clumps, ccx = x0 + tx + 0.6 + hash2(t, cl, 71) * (CT - 1.2), ccz = z0 + tz + 0.6 + hash2(t, cl, 72) * (CT - 1.2), rr = 0.25 + hash2(t, i, 73) * 0.9, aa = hash2(t, i, 74) * 6.283, x = ccx + Math.cos(aa) * rr, z = ccz + Math.sin(aa) * rr;
        if (blocked(x, z)) continue; var y = groundY(x, z) - 0.03, r3 = hash2(t, i, 75), a = hash2(t, i, 76) * 3.1416, sh = 0.85 + hash2(t, i, 77) * 0.3;
        if (k === K_FOREST && r3 < 0.35) { var T2 = TL('fol200_fern'), s2 = 0.9 + r3; card(m, x, y, z, s2, s2 * 0.8, a, T2, sh); card(m, x, y, z, s2, s2 * 0.8, a + 1.571, T2, sh); n++; continue; }
        if (r3 < 0.07 && k !== K_FOREST) { var fT = TL('fol200_f' + Math.floor(vn(cx, cz, 9, 63) * 5) % 5); card(m, x, y, z, 0.7, 0.55, a, fT, sh); card(m, x, y, z, 0.7, 0.55, a + 1.571, fT, sh); n++; continue; }
        var T = TA[k === K_FIELD ? 2 : (vn(x, z, 7, 64) > 0.68 ? 1 : 0)], h = (k === K_FIELD ? 0.7 : 0.35) + hash2(t, i, 78) * (k === K_FIELD ? 0.5 : 0.35), w = h * 1.5;
        card(m, x, y, z, w, h, a, T, sh); card(m, x, y, z, w * 0.8, h * 0.85, a + 1.57, T, sh); n++; } }
    return n ? m.upload() : null; };
})();
/* ---- update 200 (his ask: "ejaculand needs to feel more like a theme park"): the big empty lawns between the rides are
   filled. Picnic courts (a food kiosk, picnic tables under red and cream parasols), bouncy castles, little carousels
   that turn with their horses going up and down, giant inflatable Cumheads bobbing on their ropes with bunches of
   balloons, Ejaculand photo boards, ticket booths with queue rails, bandstands with speakers and coloured lights, and
   topiary gardens with flower beds. Each one is placed on open lawn, clear of the paths, the rides, the lake and each
   other, with the trees cleared from under it, and they are solid. ---- */
(function () {
  var EJ = DISTID.ejac; if (EJ === undefined) return;
  [['pk_cones', 'CREAM CONES', '#ff9ab4', '#12040a'], ['pk_fries', 'LOADED FRIES', '#ffe36a', '#c4121c'], ['pk_slush', 'SPUNKY SLUSH', '#4adfff', '#12040a'], ['pk_donut', 'DOUGHNUTS', '#c4121c', '#f1e7d0'], ['pk_bouncy', 'BOUNCY CASTLE', '#12040a', '#ffe36a'], ['pk_ticket', 'TICKETS', '#c4121c', '#ffe36a']].forEach(function (s) { HIPAINT[s[0]] = parkSign(s[1], s[2], s[3]); });
  HIPAINT.ej200_photo = function (c) { var g = c.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#ff4a8a'); g.addColorStop(1, '#c4121c'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); c.fillStyle = '#ffe36a'; c.font = '13px "Pirata One", serif'; c.textAlign = 'center'; c.fillText('EJACULAND', 32, 14); c.fillStyle = '#12040a'; c.beginPath(); c.ellipse(32, 38, 9, 11, 0, 0, 6.283); c.fill(); c.fillStyle = '#f1e7d0'; c.font = '7px "Archivo Narrow", sans-serif'; c.fillText('PUT YOUR FACE HERE', 32, 60); };
  var PL = [], R = { x0: 1e9, z0: 1e9, x1: 0, z1: 0 };
  for (var t = 0; t < KM.length; t++) if (DM[t] === EJ) { var i = t % MW, j = (t / MW) | 0; R.x0 = Math.min(R.x0, i * CT); R.x1 = Math.max(R.x1, i * CT); R.z0 = Math.min(R.z0, j * CT); R.z1 = Math.max(R.z1, j * CT); }
  var BIG = { coaster: 70, flume: 50, ferris: 26, bigtop: 26, dropper: 14, carousel: 16, clock: 14, gate: 26 };
  function clearOf(x, z, r) { for (var dz = -r; dz <= r; dz += CT) for (var dx = -r; dx <= r; dx += CT) { var tt = Math.floor((z + dz) / CT) * MW + Math.floor((x + dx) / CT), k = KM[tt]; if (DM[tt] !== EJ || !(k === K_PARK || k === K_GRASS)) return false; }
    for (var q = 0; q < POIS.length; q++) { var p = POIS[q]; if (Math.abs(p.x - x) > 120 || Math.abs(p.z - z) > 120) continue; if (p.park) { if (Math.abs(p.x - x) < (p.w || 24) / 2 + r + 4 && Math.abs(p.z - z) < (p.d || 16) / 2 + r + 4) return false; } else if (Math.hypot(p.x - x, p.z - z) < (BIG[p.k] || 12) + r) return false; }
    if (x > 2028 && x < 2068 && z > 2550 && z < 2575) return false; // the lakeside stall row
    for (var s = 0; s < PL.length; s++) if (Math.hypot(PL[s].x - x, PL[s].z - z) < PL[s].r + r + 5) return false; return true; }
  var KINDS = ['picnic', 'bouncy', 'minicar', 'inflate', 'topiary', 'photo', 'ticket', 'stage', 'picnic', 'minicar', 'inflate', 'bouncy'], n = 0;
  for (var z = R.z0 + 10; z < R.z1 - 10; z += 13) for (var x = R.x0 + 10; x < R.x1 - 10; x += 13) { var jx = x + (hash2(x, z, 81) - 0.5) * 6, jz = z + (hash2(x, z, 82) - 0.5) * 6, kind = KINDS[(n + Math.floor(hash2(x, z, 83) * 5)) % KINDS.length], r = kind === 'picnic' || kind === 'topiary' ? 8 : kind === 'bouncy' || kind === 'stage' ? 7 : 6;
    if (!clearOf(jx, jz, r)) continue; var pq = POIS.filter(function (p) { return p.park && Math.abs(p.x - jx) < 200 && Math.abs(p.z - jz) < 200; }), face = 0, bd = 1e9; // face the nearest path
    for (var a = 0; a < 8; a++) { var ang = a * Math.PI / 4; for (var d = 4; d < 40; d += 2) { var tt = Math.floor((jz + Math.cos(ang) * d) / CT) * MW + Math.floor((jx + Math.sin(ang) * d) / CT); if (PARKPATH[tt]) { if (d < bd) { bd = d; face = ang; } break; } } }
    PL.push({ x: jx, z: jz, r: r, k: kind, a: face, s: n }); n++;
    for (var dz2 = -r; dz2 <= r; dz2 += CT) for (var dx2 = -r; dx2 <= r; dx2 += CT) { var ct = Math.floor((jz + dz2) / CT) * MW + Math.floor((jx + dx2) / CT); CLR[ct] = 1; } }
  window.EJ200 = PL;
  var M = null;
  function build() { var m = new R3.Mesh(), g = new R3.Mesh(), parts = [];
    PL.forEach(function (o) { var x = o.x, z = o.z, y = groundY(x, z), a = o.a, c = Math.cos(a), s = Math.sin(a); function L(u, v) { return [x + u * c + v * s, z - u * s + v * c]; }
      if (o.k === 'picnic') { var sg = ['pk_cones', 'pk_fries', 'pk_slush', 'pk_donut'][o.s % 4], f = L(0, 3.5); parkStall(m, g, f[0], groundY(f[0], f[1]), f[1], a, sg, ['#ff7ab0', '#ffe36a', '#4adfff', '#c4121c'][o.s % 4]); addBox(f[0] - 1.7, f[1] - 1.7, f[0] + 1.7, f[1] + 1.7, y - 1, y + 2.6);
        [[-4, -2], [0, -3], [4, -2]].forEach(function (q, i) { var p = L(q[0], q[1]), py = groundY(p[0], p[1]); boxR(m, p[0], p[1], a, 0.9, 0.4, py + 0.7, py + 0.78, '#7a5030', 'plank'); [-0.7, 0.7].forEach(function (u) { var b = [p[0] + c * u, p[1] - s * u]; boxR(m, b[0], b[1], a, 0.08, 0.35, py, py + 0.7, '#5a3a20'); });
          [-0.65, 0.65].forEach(function (v) { var b = [p[0] + s * v, p[1] + c * v]; boxR(m, b[0], b[1], a, 0.9, 0.15, py + 0.42, py + 0.48, '#7a5030', 'plank'); }); tub(m, [p[0], py + 0.78, p[1]], [p[0], py + 2.4, p[1]], 0.04, 0.04, '#f1e7d0', 5);
          for (var w = 0; w < 8; w++) { var a0 = w / 8 * 6.283, a1 = (w + 1) / 8 * 6.283; m.tri([p[0], py + 2.7, p[1]], [p[0] + Math.cos(a1) * 1.4, py + 2.25, p[1] + Math.sin(a1) * 1.4], [p[0] + Math.cos(a0) * 1.4, py + 2.25, p[1] + Math.sin(a0) * 1.4], [0, 0, 1, 0, 0, 1], TL('white'), litc(w % 2 ? '#f1e7d0' : '#c4121c', [0, 1, 0]), [0, 1, 0]); }
          addBox(p[0] - 1, p[1] - 0.9, p[0] + 1, p[1] + 0.9, py, py + 0.8); }); }
      else if (o.k === 'bouncy') { boxR(m, x, z, a, 4, 4, y, y + 0.7, '#c4121c'); [[-1, 0], [1, 0], [0, -1]].forEach(function (q) { var p = L(q[0] * 3.7, q[1] * 3.7); boxR(m, p[0], p[1], a + (q[1] ? Math.PI / 2 : 0), q[1] ? 0.35 : 0.35, q[1] ? 4 : 4, y + 0.7, y + 2.6, q[0] ? '#ffe36a' : '#4adfff'); });
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { var p = L(q[0] * 3.7, q[1] * 3.7); tub(m, [p[0], y, p[1]], [p[0], y + 3.6, p[1]], 0.65, 0.65, '#ff4a8a', 10, { cap: 1 }); tub(m, [p[0], y + 3.6, p[1]], [p[0], y + 5, p[1]], 0.8, 0.02, '#ffe36a', 10); });
        var sgp = L(0, -4.1); standQ(g, sgp[0], sgp[1], a + Math.PI, 5, y + 2.7, y + 3.7, TL('pk_bouncy'), 1.2, 0.4, [0, 0.69, 1, 0.69, 1, 0.31, 0, 0.31]); addBox(x - 4.5, z - 4.5, x + 4.5, z + 4.5, y - 1, y + 0.7); }
      else if (o.k === 'minicar') { tub(m, [x, y, z], [x, y + 0.4, z], 4.2, 4.2, '#c4121c', 16, { cap: 1 }); var tp = new R3.Mesh(); tub(tp, [0, 0.4, 0], [0, 3.4, 0], 0.25, 0.25, '#ffe36a', 8); tub(tp, [0, 0.4, 0], [0, 0.45, 0], 4, 4, '#f1e7d0', 16, { cap: 1 }); tub(tp, [0, 3.4, 0], [0, 4.6, 0], 4.4, 0.2, '#ff4a8a', 16); tub(tp, [0, 3.35, 0], [0, 3.45, 0], 4.4, 4.4, '#ffe36a', 16, { cap0: 1 });
        var hs = new R3.Mesh(); for (var h = 0; h < 6; h++) { var ha = h / 6 * 6.283, hx = Math.cos(ha) * 3, hz = Math.sin(ha) * 3; tub(tp, [hx, 0.45, hz], [hx, 3.35, hz], 0.04, 0.04, '#c8c8d0', 4); }
        for (var h2 = 0; h2 < 6; h2++) { var hb = h2 / 6 * 6.283, mx = Math.cos(hb) * 3, mz = Math.sin(hb) * 3, hc = ['#f1e7d0', '#ffe36a', '#ff7ab0', '#4adfff', '#c04aff', '#7aff6a'][h2], hm = new R3.Mesh(), ta = -hb;
          ell(hm, 0, 0, 0, 0.25, 0.3, 0.6, hc, 8, 5); ell(hm, 0, 0.35, 0.55, 0.15, 0.25, 0.2, hc, 6, 4); [[-0.15, -0.35], [0.15, -0.35], [-0.15, 0.35], [0.15, 0.35]].forEach(function (l) { tub(hm, [l[0], -0.1, l[1]], [l[0], -0.6, l[1] * 1.3], 0.05, 0.04, hc, 4); }); var hmu = hm.upload();
          (function (mx, mz, ta, k) { parts.push({ m: hmu, f: function (T) { var sp = T * 0.6, cx2 = Math.cos(sp), sx2 = Math.sin(sp), wx = x + mx * cx2 - mz * sx2, wz = z + mx * sx2 + mz * cx2; return MD(wx, y + 1.5 + Math.sin(T * 2 + k) * 0.35, wz, ta - sp, 0, 0); } }); })(mx, mz, ta + Math.PI / 2, h2); }
        var tpu = tp.upload(); parts.push({ m: tpu, f: function (T) { return MD(x, y, z, -T * 0.6, 0, 0); } }); addPost(x, z, 4.2, y, y + 4.5); }
      else if (o.k === 'inflate') { var im = new R3.Mesh(); ell(im, 0, 3.2, 0, 2.4, 2.6, 2.4, '#f1e7d0', 14, 10, { tip: 3 }); ell(im, -0.8, 3.6, 2.1, 0.45, 0.6, 0.2, '#12040a', 8, 5); ell(im, 0.8, 3.6, 2.1, 0.45, 0.6, 0.2, '#12040a', 8, 5); ell(im, -0.7, 3.75, 2.25, 0.14, 0.18, 0.08, '#ffffff', 6, 3); ell(im, 0.9, 3.75, 2.25, 0.14, 0.18, 0.08, '#ffffff', 6, 3); ell(im, 0, 2.5, 2.3, 0.5, 0.2, 0.15, '#c4121c', 8, 4);
        var imu = im.upload(); parts.push({ m: imu, f: function (T) { return MD(x, y + 3 + Math.sin(T * 0.9 + o.s) * 0.4, z, a + Math.sin(T * 0.4 + o.s) * 0.25, 0, Math.sin(T * 0.7 + o.s) * 0.06); } });
        [-1.6, 1.6].forEach(function (u) { var p = L(u, 0); boxR(m, p[0], p[1], a, 0.3, 0.3, y, y + 0.4, '#3a3a3e'); tub(m, [p[0], y + 0.4, p[1]], [x + (p[0] - x) * 0.3, y + 3.6, z + (p[1] - z) * 0.3], 0.02, 0.02, '#c8c8d0', 4); });
        for (var b = 0; b < 9; b++) { var bp = L(3 + Math.cos(b) * 0.6, 1 + Math.sin(b * 1.7) * 0.6), by = y + 2.6 + (b % 3) * 0.45; tub(m, [bp[0], y + 1, bp[1]], [bp[0], by, bp[1]], 0.01, 0.01, '#c8c8d0', 3); ell(m, bp[0], by + 0.25, bp[1], 0.24, 0.3, 0.24, ['#c4121c', '#ffe36a', '#4adfff', '#ff7ab0', '#7aff6a', '#c04aff'][b % 6], 8, 5); }
        var cp = L(3, 1); boxR(m, cp[0], cp[1], a, 0.6, 0.4, y, y + 1, '#c4121c'); addBox(x - 2, z - 2, x + 2, z + 2, y, y + 7); addPost(cp[0], cp[1], 0.6, y, y + 1); }
      else if (o.k === 'topiary') { for (var q2 = 0; q2 < 14; q2++) { var qa = q2 / 14 * 6.283; if (Math.abs(Math.sin((qa - a) / 2)) < 0.18) continue; var hx2 = x + Math.sin(qa) * 6.5, hz2 = z + Math.cos(qa) * 6.5; boxR(m, hx2, hz2, qa, 1.5, 0.45, groundY(hx2, hz2), groundY(hx2, hz2) + 1.1, '#2a5a22', 'hedge'); addBox(hx2 - 0.8, hz2 - 0.8, hx2 + 0.8, hz2 + 0.8, y, y + 1.1); }
        tub(m, [x, y, z], [x, y + 0.6, z], 1.6, 1.6, '#c8c0b0', 12, { cap: 1 }); ell(m, x, y + 2.2, z, 1.2, 1.5, 1.2, '#2e6a26', 10, 8, { tip: 1.6 }); addPost(x, z, 1.7, y, y + 4);
        [[-3.2, 0], [3.2, 0], [0, 3.2], [0, -3.2]].forEach(function (q, i) { var p = L(q[0], q[1]); tub(m, [p[0], y, p[1]], [p[0], y + 0.3, p[1]], 1.1, 1.1, '#5a3a20', 10, { cap: 1 }); for (var fl = 0; fl < 7; fl++) ell(m, p[0] + Math.cos(fl) * 0.6, y + 0.42, p[1] + Math.sin(fl * 1.3) * 0.6, 0.18, 0.12, 0.18, ['#ff7ab0', '#ffe36a', '#c04aff', '#ff4a3a'][(i + fl) % 4], 6, 3); });
        [[-1, 1], [1, 1]].forEach(function (q) { var p = L(q[0] * 4.6, q[1] * 4.6); sfDraw(m, 'bench', p[0], groundY(p[0], p[1]), p[1], a + Math.PI, g); }); }
      else if (o.k === 'photo') { boxR(m, x, z, a, 1.6, 0.1, y, y + 2.6, '#3a2418'); var fp = L(0, 0.12); standQ(g, fp[0], fp[1], a, 3, y + 0.1, y + 2.5, TL('ej200_photo'), 1.2, 0.3); var bp2 = L(0, -0.12); standQ(m, bp2[0], bp2[1], a + Math.PI, 3, y + 0.1, y + 2.5, TL('pk_ticket'), 1.0); addBox(x - 1.7, z - 0.4, x + 1.7, z + 0.4, y, y + 2.6);
        for (var fq = 0; fq < 4; fq++) { var fp2 = L(-3 + fq * 2, -2.5); tub(m, [fp2[0], y, fp2[1]], [fp2[0], y + 5, fp2[1]], 0.05, 0.05, '#c8c8d0', 5); m.quad([fp2[0], y + 5, fp2[1]], [fp2[0], y + 4.2, fp2[1]], [fp2[0] + c * 1.2, y + 4.6, fp2[1] - s * 1.2], [fp2[0] + c * 1.2, y + 4.6, fp2[1] - s * 1.2], UV1, TL('white'), litc(['#c4121c', '#ffe36a', '#4adfff', '#ff7ab0'][fq], [s, 0, c]), [s, 0, c]); addPost(fp2[0], fp2[1], 0.1, y, y + 5); } }
      else if (o.k === 'ticket') { boxR(m, x, z, a, 1.3, 1.1, y, y + 2.4, '#c4121c'); var w0 = L(0, 1.12); boxR(m, w0[0], w0[1], a, 0.9, 0.02, y + 1.0, y + 1.9, '#2a3a4a'); boxR(m, x, z, a, 1.5, 1.3, y + 2.4, y + 2.6, '#ffe36a'); tub(m, [x, y + 2.6, z], [x, y + 3.6, z], 1.3, 0.05, '#c4121c', 8); var sg2 = L(0, 1.32); standQ(g, sg2[0], sg2[1], a, 2.4, y + 2.6, y + 3.2, TL('pk_ticket'), 1.2, 0.4, [0, 0.69, 1, 0.69, 1, 0.31, 0, 0.31]); addBox(x - 1.4, z - 1.4, x + 1.4, z + 1.4, y, y + 2.6);
        for (var rq = 0; rq < 4; rq++) [-0.9, 0.9].forEach(function (u) { var p0 = L(u, 2 + rq * 1.5), p1 = L(u, 3.5 + rq * 1.5); tub(m, [p0[0], y, p0[1]], [p0[0], y + 1, p0[1]], 0.04, 0.04, '#c8c8d0', 5); if (rq < 3) tub(m, [p0[0], y + 0.95, p0[1]], [p1[0], y + 0.95, p1[1]], 0.05, 0.05, '#c4121c', 5); }); }
      else if (o.k === 'stage') { tub(m, [x, y, z], [x, y + 1, z], 5, 5, '#f1e7d0', 8, { cap: 1 }); for (var pq2 = 0; pq2 < 8; pq2++) { var pa = pq2 / 8 * 6.283, px = x + Math.cos(pa) * 4.6, pz = z + Math.sin(pa) * 4.6; tub(m, [px, y + 1, pz], [px, y + 4.5, pz], 0.12, 0.12, '#f1e7d0', 6); ell(g, px, y + 4.3, pz, 0.15, 0.15, 0.15, ['#c4121c', '#ffe36a', '#4adfff', '#ff7ab0'][pq2 % 4], 6, 3); addPost(px, pz, 0.15, y, y + 4.5); }
        tub(m, [x, y + 4.5, z], [x, y + 6.5, z], 5.4, 0.2, '#c4121c', 8); tub(m, [x, y + 6.5, z], [x, y + 7.2, z], 0.25, 0.05, '#ffe36a', 6); [-2, 2].forEach(function (u) { var p = L(u, -2.5); boxR(m, p[0], p[1], a, 0.5, 0.4, y + 1, y + 2.6, '#12040a'); var sp = L(u, -2.08); ell(m, sp[0], y + 2.1, sp[1], 0.3, 0.3, 0.05, '#3a3a3e', 8, 3); ell(m, sp[0], y + 1.4, sp[1], 0.2, 0.2, 0.05, '#3a3a3e', 8, 3); });
        addBox(x - 3.6, z - 3.6, x + 3.6, z + 3.6, y - 1, y + 1); }
    });
    M = { m: m.upload(), g: g.upload(), parts: parts }; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !PL.length || !P) return; if (Math.abs(P.x - 2080) > 520 || Math.abs(P.z - 2600) > 520) { if (!(Math.abs(CAM.x - 2080) < 520 && Math.abs(CAM.z - 2600) < 520)) return; }
    if (!M) build(); R3.draw(M.m, ATT); R3.draw(M.g, ATT, { lit: false }); var T = G.t; M.parts.forEach(function (q) { R3.draw(q.m, ATT, { m: q.f(T) }); }); };
})();
/* ---- update 200 (his ask: "these signs are a bit low quality and this ones going through a door ... we need high res
   textures"): the big signs along the dock sheds are painted onto their own sheet at 1024 x 112 pixels each (they were
   stretched from a little square), the lettering is sharp at any distance. They sit above the roller doors now, or up
   on the roof on two posts when the shed is too low for both. The skyscraper's CUM CITY sign and the mall's sign use the
   same sheet. ---- */
(function () {
  var SW = 1024, SH = 112, ROWS = 18, cv = null, TEX = null, slots = {}, nslot = 0, LIST = {}, MESH = null, dirty = true;
  function sheet() { if (cv) return cv; cv = document.createElement("canvas"); cv.width = SW; cv.height = 2048; return cv; }
  function slot(key, paint) { if (slots[key]) return slots[key]; var i = nslot++; if (i >= ROWS) i = ROWS - 1; var c = sheet().getContext('2d'); c.save(); c.translate(0, i * SH); c.beginPath(); c.rect(0, 0, SW, SH); c.clip(); paint(c, SW, SH); c.restore(); TEX = null;
    slots[key] = [1 / SW, (i * SH + 1) / 2048, (SW - 2) / SW, (SH - 2) / 2048]; return slots[key]; }
  function wordSign(txt, bg, fg, font) { return function (c, w, h) { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.fillRect(0, 6, w, 8); c.fillRect(0, h - 14, w, 8); c.font = (font || 'bold 64px "Archivo Narrow", sans-serif'); c.textAlign = 'center'; c.textBaseline = 'middle'; var tw = c.measureText(txt).width, k = Math.min(1.6, (w - 60) / tw); c.save(); c.translate(w / 2, h / 2 + 2); c.scale(k, 1.15); c.fillText(txt, 0, 0); c.restore();
    var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.18)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }; }
  window.dkSign200 = function (id, x, z, a, w, y0, y1, ni, N) { var T = slot('dk' + ni, wordSign(N[0], N[1], N[2])); LIST[id] = { x: x, z: z, a: a, w: w, y0: y0, y1: y1, T: T }; dirty = true; };
  function build() { if (MESH) MESH.free(); var m = new R3.Mesh(); Object.keys(LIST).forEach(function (k) { var q = LIST[k], c = Math.cos(q.a), s = Math.sin(q.a), dx = c * q.w / 2, dz = -s * q.w / 2, n = [s, 0, c], T = q.T, U = [0, 1, 1, 1, 1, 0, 0, 0];
      m.quad([q.x - dx, q.y0, q.z - dz], [q.x + dx, q.y0, q.z + dz], [q.x + dx, q.y1, q.z + dz], [q.x - dx, q.y1, q.z - dz], U, [T[0], T[1], T[2], T[3]], lit(n, 1.15), n); }); MESH = m.n ? m.upload() : null; dirty = false; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; if (dirty) build(); if (!MESH) return; if (!TEX) TEX = R3.texture(sheet(), true); R3.draw(MESH, TEX); };
})();
/* ---- update 200 (his ask: "the bridges still have weird mechanics and cars are driving through them sometimes"): a car
   could drop under a deck where the ramp rose more than a step in one frame (and then drove along under it, through
   the bridge). Anything standing or driving inside a bridge's width now takes the deck's height straight from the
   bridge's own centre line, so cars, bikes, people and the traffic always ride on top of it, and the ramps are smooth. ---- */
(function () {
  var SP = null; function spans() { if (SP) return SP; SP = []; BSPAN.forEach(function (S) { var P2 = S.pts; if (!P2 || P2.length < 2) return; var x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; P2.forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }); SP.push({ P: P2, hw: S.hw || 5, x0: x0 - 8, z0: z0 - 8, x1: x1 + 8, z1: z1 + 8 }); }); return SP; }
  window.bridgeY200 = function (x, z) { var L = spans(), best = null, bd = 1e9; for (var i = 0; i < L.length; i++) { var S = L[i]; if (x < S.x0 || x > S.x1 || z < S.z0 || z > S.z1) continue; var P2 = S.P;
      for (var k = 0; k < P2.length - 1; k++) { var a = P2[k], b = P2[k + 1], vx = b.x - a.x, vz = b.z - a.z, l2 = vx * vx + vz * vz || 1, t = ((x - a.x) * vx + (z - a.z) * vz) / l2; if (t < -0.02 || t > 1.02) continue; t = clamp(t, 0, 1);
        var px = a.x + vx * t, pz = a.z + vz * t, d = Math.hypot(x - px, z - pz); if (d > S.hw + 0.4 || d >= bd) continue; var y = a.y + (b.y - a.y) * t + 0.05; if (isNaN(y)) continue; bd = d; best = y; } } return best; };
  var mv = makeVeh; makeVeh = function () { var v = mv.apply(this, arguments); if (v && v.t && v.t.cls !== 'boat' && v.t.cls !== 'heli') { var b = bridgeY200(v.x, v.z); if (b !== null && b > v.y) v.y = b; } return v; };
  var sy = standY; standY = function (x, z, y) { var g = sy.apply(this, arguments); if (G.interior) return g; var b = bridgeY200(x, z); return b !== null && b > g - 0.05 && (y === undefined || y > b - 6) ? Math.max(g, b) : g; };
})();
/* ---- update 200 (from his list: "the plane models are entirely too basic and the hitboxes need updating"):
   - the Skyload (the little prop plane) is rebuilt: a rounded fuselage that narrows to the tail, a cheat line down
     each side, a bubble canopy and side windows, tapered wings with a little dihedral, ailerons and red and green
     wingtip lights, a tailplane, a swept fin, a spinner on the nose, exhaust stubs and proper landing gear legs.
   - the Cumcorde (the jet) is rebuilt: a long pointed fuselage with a row of cabin windows each side, a cockpit, delta
     wings, four engines under them with dark intakes, a tall swept fin and its own gear legs.
   - hitboxes: a plane is no longer one 2.5 m circle. Its nose, tail and both wingtips are checked against buildings,
     posts and trees (a wing clipping a lamp on the taxiway stops you; a wing into a building at flying speed is a crash),
     and cars can no longer drive through a parked plane (its fuselage and wings are solid to them), and a plane
     taxiing into a car stops. ---- */
(function () {
  function loft(m, secs, segs, colF) { for (var i = 0; i < secs.length - 1; i++) { var A = secs[i], B = secs[i + 1]; for (var k = 0; k < segs; k++) { var a0 = k / segs * 6.2832, a1 = (k + 1) / segs * 6.2832;
        function V(S, a) { return [Math.cos(a) * S[1], S[2] + Math.sin(a) * S[1] * (S[3] || 1), S[0]]; } function N(a) { return [Math.cos(a), Math.sin(a), 0]; }
        var am = (a0 + a1) / 2, col = colF(Math.sin(am), (A[0] + B[0]) / 2); m.quadN([V(A, a0), V(A, a1), V(B, a1), V(B, a0)], [0, 1, 1, 1, 1, 0, 0, 0], TL('white'), C(col), [N(a0), N(a1), N(a1), N(a0)]); } } }
  function wing(m, x0, x1, zf0, zb0, zf1, zb1, y0, y1, th0, th1, col, side) { // a tapered slab from root (x0) to tip (x1)
    var P = [[x0, y0 + th0 / 2, zf0], [x1, y1 + th1 / 2, zf1], [x1, y1 + th1 / 2, zb1], [x0, y0 + th0 / 2, zb0]], Q = P.map(function (p, i) { return [p[0], p[1] - (i === 1 || i === 2 ? th1 : th0), p[2]]; });
    var ct = litc(col, [0, 1, 0]), cb = litc(col, [0, -1, 0]), cf = litc(col, [0, 0.3, 1]); m.quad(P[0], P[1], P[2], P[3], UV1, TL('white'), ct, [0, 1, 0]); m.quad(Q[3], Q[2], Q[1], Q[0], UV1, TL('white'), cb, [0, -1, 0]);
    m.quad(Q[0], Q[1], P[1], P[0], UV1, TL('white'), cf, [0, 0.3, 1]); m.quad(P[3], P[2], Q[2], Q[3], UV1, TL('white'), cb, [0, 0, -1]); m.quad(P[1], Q[1], Q[2], P[2], UV1, TL('white'), cf, [side, 0, 0]); }
  function prop(m, c, L, Wd, glass, D) {
    var stripe = '#c4121c'; loft(m, [[-L, 0.16, 1.9, 0.9], [-L + 1, 0.34, 1.78], [-1.6, 0.62, 1.62], [0, 0.74, 1.56], [1.8, 0.74, 1.55], [3.0, 0.62, 1.55], [L - 0.15, 0.34, 1.56]], 12, function (sy, z) { return Math.abs(sy) < 0.18 && z > -L + 0.6 ? stripe : sy < -0.25 ? '#e8e0d0' : c; });
    tub(m, [0, 1.56, L - 0.15], [0, 1.56, L + 0.5], 0.3, 0.02, stripe, 10, { cap0: 1 }); [-1, 1].forEach(function (s) { tub(m, [s * 0.5, 1.25, L - 0.8], [s * 0.62, 1.15, L - 1.5], 0.06, 0.05, '#2a2a2e', 6); });
    ell(m, 0, 2.05, 0.9, 0.52, 0.4, 1.25, glass, 10, 5, { b1: 1.62 }); [-1, 1].forEach(function (s) { for (var w = 0; w < 3; w++) { var z = -0.4 - w * 0.8; m.quad([s * 0.75, 1.62, z], [s * 0.75, 1.62, z + 0.55], [s * 0.72, 1.95, z + 0.5], [s * 0.72, 1.95, z + 0.05], UV1, TL('white'), litc(glass, [s, 0.2, 0]), [s, 0.2, 0]); } });
    [-1, 1].forEach(function (s) { wing(m, s * 0.6, s * Wd, 1.9, 0.1, 1.45, 0.45, 1.25, 1.58, 0.2, 0.08, c, s); wing(m, s * Wd * 0.5, s * Wd * 0.97, 0.3, 0.08, 0.55, 0.42, 1.25 + 0.33 * 0.5 + 0.06, 1.58 + 0.04, 0.04, 0.03, stripe, s); ell(m, s * Wd, 1.6, 1.0, 0.08, 0.08, 0.14, s > 0 ? '#3aff7a' : '#ff2630', 6, 3);
      wing(m, s * 0.15, s * 1.75, -L + 1.0, -L + 0.15, -L + 0.75, -L + 0.3, 1.86, 1.95, 0.08, 0.05, c, s); });
    var fin = [[0, 1.95, -L + 1.3], [0, 3.15, -L + 0.45], [0, 3.15, -L - 0.05], [0, 1.95, -L + 0.05]]; [-0.04, 0.04].forEach(function (o, i) { m.quad(fin[0].map(function (v, j) { return j ? v : o; }), fin[1].map(function (v, j) { return j ? v : o; }), fin[2].map(function (v, j) { return j ? v : o; }), fin[3].map(function (v, j) { return j ? v : o; }), UV1, TL('white'), litc(stripe, [i ? 1 : -1, 0, 0]), [i ? 1 : -1, 0, 0]); });
    [-1, 1].forEach(function (s) { tub(m, [s * 1.2, 1.3, -0.2], [s * 1.2, 0.35, -0.2], 0.05, 0.05, D, 5); tub(m, [s * 0.5, 1.15, -0.2], [s * 1.2, 0.5, -0.2], 0.035, 0.035, D, 4); ell(m, s * 1.2, 0.42, -0.2, 0.14, 0.32, 0.36, c, 8, 4); }); tub(m, [0, 1.1, L * 0.6], [0, 0.35, L * 0.6], 0.05, 0.05, D, 5); }
  function jet(m, c, L, Wd, glass, D) {
    var stripe = '#c4121c'; loft(m, [[-L, 0.3, 2.1], [-L + 1.5, 0.75, 1.95], [-L + 4, 0.95, 1.9], [L - 4, 0.95, 1.9], [L - 2.2, 0.75, 1.88], [L - 1, 0.4, 1.78], [L, 0.05, 1.7]], 14, function (sy, z) { return Math.abs(sy - 0.1) < 0.1 ? stripe : sy < -0.3 ? '#d8d4cc' : c; });
    [-1, 1].forEach(function (s) { for (var w = 0; w < 14; w++) { var z = -L + 3.2 + w * 0.62; m.quad([s * 0.955, 2.12, z], [s * 0.955, 2.12, z + 0.3], [s * 0.94, 2.38, z + 0.3], [s * 0.94, 2.38, z], UV1, TL('white'), litc('#1a2a3a', [s, 0, 0]), [s, 0, 0]); } });
    ell(m, 0, 2.3, L - 1.7, 0.6, 0.32, 0.9, glass, 10, 4, { b1: 1.62 });
    [-1, 1].forEach(function (s) { wing(m, s * 0.85, s * Wd, 1.8, -5.6, -4.3, -5.4, 1.6, 1.75, 0.3, 0.08, c, s); wing(m, s * 0.2, s * 2.1, -L + 1.6, -L + 0.3, -L + 0.8, -L + 0.4, 2.3, 2.35, 0.1, 0.05, c, s); ell(m, s * Wd, 1.76, -5.0, 0.08, 0.08, 0.14, s > 0 ? '#3aff7a' : '#ff2630', 6, 3);
      [1.8, 3.0].forEach(function (x) { boxC(m, s * x - 0.42, 0.95, -5.2, s * x + 0.42, 1.45, -2.4, '#b8b4ae'); boxC(m, s * x - 0.36, 1.0, -2.39, s * x + 0.36, 1.4, -2.37, '#12040a'); boxC(m, s * x - 0.36, 1.0, -5.22, s * x + 0.36, 1.4, -5.2, '#3a3a3e'); }); });
    var fin = [[0, 2.7, -L + 4.5], [0, 5.6, -L + 1.2], [0, 5.6, -L + 0.3], [0, 2.6, -L + 0.4]]; [-0.06, 0.06].forEach(function (o, i) { m.quad(fin[0].map(function (v, j) { return j ? v : o; }), fin[1].map(function (v, j) { return j ? v : o; }), fin[2].map(function (v, j) { return j ? v : o; }), fin[3].map(function (v, j) { return j ? v : o; }), UV1, TL('white'), litc(stripe, [i ? 1 : -1, 0, 0]), [i ? 1 : -1, 0, 0]); });
    [-1, 1].forEach(function (s) { tub(m, [s * 1.2, 1.2, -0.2], [s * 1.2, 0.35, -0.2], 0.07, 0.07, D, 5); }); tub(m, [0, 1.0, L * 0.6], [0, 0.35, L * 0.6], 0.06, 0.06, D, 5); }
  var vmw = vmesh; vmesh = function (type, colI) { var t = VT[type]; if (!t || (t.body !== 'plane' && t.body !== 'jet')) return vmw.apply(this, arguments); var key = type + ':' + colI; if (VMESH[key] && VMESH[key].p200) return VMESH[key];
    var c = t.col[colI % t.col.length], m = new R3.Mesh(), wh = new R3.Mesh(), L = t.len / 2, Wd = t.wid / 2, glass = '#1a2a3a', D = '#12040a';
    if (t.body === 'jet') jet(m, c, L, Wd, glass, D); else { prop(m, c, L, Wd, glass, D); var pr = new R3.Mesh(); [0, 1].forEach(function (k) { var a = k * Math.PI; pr.quad([0, 0, 0.02], [Math.cos(a) * 1.15 - Math.sin(a) * 0.09, Math.sin(a) * 1.15 + Math.cos(a) * 0.09, 0.02], [Math.cos(a) * 1.15 + Math.sin(a) * 0.09, Math.sin(a) * 1.15 - Math.cos(a) * 0.09, 0.02], [0, 0, 0.02], UV1, TL('white'), [0.12, 0.12, 0.13], [0, 0, 1]); }); VMESH[key + 'r'] = pr.upload(); }
    tub(wh, [-0.1, 0, 0], [0.1, 0, 0], 0.3, 0.3, '#1a1a1c', 10, { T: TL('tyre'), cap: 1, cap0: 1 });
    var sh = new R3.Mesh(); sh.quad([-Wd, 0.02, -L], [-Wd, 0.02, L], [Wd, 0.02, L], [Wd, 0.02, -L], UV1, TL('shadow'), [0.5, 0.5, 0.5], [0, 1, 0]);
    VMESH[key] = { body: m.upload(), wheel: wh.upload(), wr: 0.3, sh: sh.upload(), p200: 1 }; return VMESH[key]; };
  /* the hitboxes */
  function rects(v) { var t = v.t, L = t.len / 2, W = t.wid / 2, j = t.body === 'jet'; return j ? [[0, 0, L, 1.0, 0.4, 3.0], [0, -3.5, 2.6, W, 1.0, 2.0]] : [[0, 0, L, 0.8, 0.4, 2.4], [0, 1.0, 0.85, W, 1.1, 1.75], [0, -L + 0.6, 0.6, 1.8, 1.6, 2.1]]; } // [x, z, half length, half width, y0, y1] in the plane's own frame
  window.planeHit200 = function (pl, x, z, r, y0, y1) { var c = Math.cos(pl.a), s = Math.sin(pl.a), dx = x - pl.x, dz = z - pl.z, lx = dx * c - dz * s, lz = dx * s + dz * c, R = rects(pl);
    for (var i = 0; i < R.length; i++) { var q = R[i]; if (Math.abs(lx - q[0]) < q[3] + r && Math.abs(lz - q[1]) < q[2] + r && y1 > pl.y + q[4] && y0 < pl.y + q[5]) return true; } return false; };
  var sp = stepPlane; stepPlane = function (v, inp, dt) { var ox = v.x, oz = v.z, oy = v.y, r = sp.apply(this, arguments); if (v.dead) return r; var t = v.t, L = t.len / 2, W = t.wid / 2 * 0.95, c = Math.cos(v.a), s = Math.sin(v.a), fly = !v.ground, bad = false, hitAny = false;
    [[W, 0.6, 1.5], [-W, 0.6, 1.5], [0, L * 0.95, 1.6], [0, -L * 0.9, 2.6]].forEach(function (q) { var px = v.x + q[0] * c + q[1] * s, pz = v.z - q[0] * s + q[1] * c, py = v.y + q[2] + (q[0] ? Math.sin(-v.roll || 0) * q[0] : 0) + Math.sin(v.pitch || 0) * q[1];
      if (collide(px, pz, 0.45, py - 0.3, 0.6).hit) { hitAny = true; if (fly && v.spd > 22) bad = true; } });
    VEH.forEach(function (o) { if (o === v || o.dead || !o.t || o.t.cls === 'plane' || o.t.cls === 'heli' || Math.abs(o.x - v.x) > 16 || Math.abs(o.z - v.z) > 16) return; if (planeHit200(v, o.x, o.z, o.t.wid / 2, o.y, o.y + (o.t.hgt || 1.4))) { hitAny = true; if (v.spd > 6) { hurtVeh(o, v.spd * 3, null); o.vx += Math.sin(v.a) * v.spd * 0.4; o.vz += Math.cos(v.a) * v.spd * 0.4; } } });
    if (bad) hurtVeh(v, 999, null); else if (hitAny) { v.x = ox; v.z = oz; v.y = Math.max(oy, v.y); hurtVeh(v, Math.min(25, v.spd), null); v.spd *= 0.3; } return r; };
  var sv = stepVehicle; stepVehicle = function (v, inp, dt) { var ox = v.x, oz = v.z, r = sv.apply(this, arguments); if (!v.t || v.t.cls === 'plane' || v.t.cls === 'heli' || v.t.cls === 'boat') return r;
    for (var i = 0; i < VEH.length; i++) { var o = VEH[i]; if (o.t.cls !== 'plane' || o.dead || Math.abs(o.x - v.x) > 16 || Math.abs(o.z - v.z) > 16) continue; if (planeHit200(o, v.x, v.z, v.t.wid / 2, v.y, v.y + (v.t.hgt || 1.4)) && !planeHit200(o, ox, oz, v.t.wid / 2, v.y, v.y + (v.t.hgt || 1.4))) { v.x = ox; v.z = oz; var spd = Math.abs(v.sp || 0); if (spd > 8) { hurtVeh(v, spd, null); hurtVeh(o, spd * 0.5, null); } v.sp = -(v.sp || 0) * 0.2; v.vx *= -0.2; v.vz *= -0.2; break; } } return r; };
})();
/* ---- update 200 (from his list: the mall building needed more detail): Sperm World's outside gets cladding panels and
   pilasters down every wall, a band of dark shop windows along the ground floor with canopies, the names of the big
   stores across the side walls (sharp, from the sign sheet), roof plant (air handling boxes, ducts, vents, a lift
   housing) and skylights, side doors with their own canopies, a loading bay at the back, a tall pylon sign by the road,
   trees in planters, lamp posts and trolley shelters in the car park. ---- */
(function () {
  var X = null; function build() { var M0 = mallSite(), m = new R3.Mesh(), g = new R3.Mesh(), x0 = M0.x0, z0 = M0.z0, x1 = M0.x1, z1 = M0.z1, y = M0.y, H = 16, cx = (x0 + x1) / 2;
    function wallAlong(ax, az, bx, bz, nx, nz, skip) { var L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, a = Math.atan2(nx, nz);
      for (var d = 3; d < L - 1; d += 6) { var px = ax + ux * d + nx * 0.15, pz = az + uz * d + nz * 0.15; if (skip && skip(px, pz)) continue; var under = Math.abs(d - L / 2) < 16.5; boxR(m, px, pz, a, 0.35, 0.18, y, under ? y + 10.6 : y + H, '#d8d2c8'); if (under) boxR(m, px, pz, a, 0.35, 0.18, y + 14.8, y + H, '#d8d2c8'); } // pilasters (update 221: broken under the store-name signs, so nothing runs through them)
      for (var k = 0; k < 3; k++) { var hy = y + 5.5 + k * 3.6; boxR(m, (ax + bx) / 2 + nx * 0.1, (az + bz) / 2 + nz * 0.1, a, L / 2, 0.08, hy, hy + 0.25, '#3a3a40'); } // cladding bands
      for (var d2 = 1.5; d2 < L - 1.5; d2 += 6) { var wx = ax + ux * (d2 + 1.5) + nx * 0.06, wz = az + uz * (d2 + 1.5) + nz * 0.06; if (skip && skip(wx, wz)) continue; standQ(m, wx, wz, a, 4.6, y + 0.6, y + 3.6, TL('glasspane'), 1.0); boxR(m, wx + nx * 0.8, wz + nz * 0.8, a, 2.6, 0.8, y + 3.8, y + 4.0, '#c4121c'); boxR(g, wx + nx * 1.55, wz + nz * 1.55, a, 2.6, 0.03, y + 3.75, y + 3.82, '#ff7ab0'); } }
    var nearDoor = function (px, pz) { return Math.abs(px - cx) < 15 && pz > z1 - 1; };
    wallAlong(x0, z1, x1, z1, 0, 1, nearDoor); wallAlong(x1, z1, x1, z0, 1, 0); wallAlong(x0, z0, x0, z1, -1, 0); wallAlong(x1, z0, x0, z0, 0, -1);
    // store names on the sides
    if (window.dkSign200) { dkSign200('mall-e', x1 + 0.45, (z0 + z1) / 2, Math.PI / 2, 30, y + 11, y + 14.4, 'mall1', ['SPUNK & SPENCER', '#12040a', '#f1e7d0']); dkSign200('mall-w', x0 - 0.45, (z0 + z1) / 2, -Math.PI / 2, 30, y + 11, y + 14.4, 'mall2', ['LOADS OF STUFF', '#c4121c', '#ffe36a']); dkSign200('mall-n', cx, z0 - 0.45, Math.PI, 30, y + 11, y + 14.4, 'mall3', ['CREAMARKS', '#1a3a6a', '#f1e7d0']); }
    boxC(m, x1, y + 10.8, (z0 + z1) / 2 - 15.2, x1 + 0.43, y + 14.6, (z0 + z1) / 2 + 15.2, '#12040a'); boxC(m, x0 - 0.43, y + 10.8, (z0 + z1) / 2 - 15.2, x0, y + 14.6, (z0 + z1) / 2 + 15.2, '#12040a'); boxC(m, cx - 15.2, y + 10.8, z0 - 0.43, cx + 15.2, y + 14.6, z0, '#12040a'); /* update 221: each name sign on its own board, clear of the pilasters */
    // the roof
    for (var r = 0; r < 6; r++) { var rx = x0 + 10 + r * 13, rz = z0 + 10 + (r % 2) * 18; boxC(m, rx, y + H, rz, rx + 5, y + H + 2.2, rz + 3.5, '#9a9a9e'); for (var f = 0; f < 2; f++) tub(m, [rx + 1.2 + f * 2.5, y + H + 2.2, rz + 1.75], [rx + 1.2 + f * 2.5, y + H + 2.4, rz + 1.75], 0.9, 0.9, '#5a5a5e', 10, { cap: 1 }); boxC(m, rx + 5, y + H + 0.6, rz + 1.2, rx + 9, y + H + 1.6, rz + 2.2, '#8a8a8e'); }
    for (var s = 0; s < 4; s++) { var sx = x0 + 14 + s * 18; m.quad([sx, y + H + 1.4, z0 + 30], [sx + 8, y + H + 1.4, z0 + 30], [sx + 8, y + H + 0.1, z0 + 22], [sx, y + H + 0.1, z0 + 22], UV1, TL('glasspane'), [0.5, 0.55, 0.6], [0, 0.8, -0.6]); boxC(m, sx, y + H, z0 + 22, sx + 8, y + H + 0.1, z0 + 30, '#5a5a5e'); }
    boxC(m, x1 - 12, y + H, z0 + 4, x1 - 6, y + H + 4, z0 + 9, '#bab4aa');
    // side doors and the loading bay
    [[x1, (z0 + z1) / 2 + 12, Math.PI / 2], [x0, (z0 + z1) / 2 + 12, -Math.PI / 2]].forEach(function (q) { var nx = Math.sin(q[2]), nz = Math.cos(q[2]); standQ(m, q[0] + nx * 0.07, q[1] + nz * 0.07, q[2], 3.2, y, y + 3, TL('glasspane'), 1.1); boxR(m, q[0] + nx * 1.4, q[1] + nz * 1.4, q[2], 2.4, 1.4, y + 3.3, y + 3.55, '#1a1a1e'); boxR(g, q[0] + nx * 2.78, q[1] + nz * 2.78, q[2], 2.4, 0.03, y + 3.25, y + 3.32, '#4adfff'); });
    for (var b = 0; b < 3; b++) { var bx = cx - 12 + b * 12; boxC(m, bx - 2.2, y, z0 - 0.15, bx + 2.2, y + 4.2, z0 - 0.05, '#7a7a7e'); for (var k2 = 0; k2 < 9; k2++) boxC(m, bx - 2.15, y + 0.2 + k2 * 0.45, z0 - 0.2, bx + 2.15, y + 0.26 + k2 * 0.45, z0 - 0.14, '#5a5a5e'); boxC(m, bx - 2.6, y, z0 - 3.2, bx + 2.6, y + 1.1, z0 - 0.1, '#6a6a66'); addBox(bx - 2.6, z0 - 3.2, bx + 2.6, z0 - 0.1, y - 1, y + 1.1); }
    // the pylon sign
    var px = cx + 34, pz = z1 + 22; (function () { var best = null; for (var dz = 6; dz < 40 && !best; dz += 2) for (var dx = 0; dx < 60 && !best; dx += 3) [1, -1].forEach(function (sd) { if (best) return; var x = cx + sd * (16 + dx), z = z1 + dz, ok = true; for (var a = 0; a < 8; a++) { var k = kAt(x + Math.cos(a) * 4, z + Math.sin(a) * 4); if (k === K_ROAD || k === K_BRIDGE || isWaterK(k) || k === K_PAVE) ok = false; } if (ok && roadF(x, z) > 4) best = [x, z]; }); if (best) { px = best[0]; pz = best[1]; } })(); /* update 200: clear of the roads and the bridge */ var py = groundY(px, pz); [-2.2, 2.2].forEach(function (o) { boxC(m, px + o - 0.25, py, pz - 0.25, px + o + 0.25, py + 8, pz + 0.25, '#2a2a2e'); }); boxC(m, px - 3.2, py + 8, pz - 0.5, px + 3.2, py + 13, pz + 0.5, '#12040a'); /* update 202: two legs under the sign, nothing through it */ standQ(g, px, pz + 0.52, 0, 6, py + 8.3, py + 12.7, TL('sg_mall'), 1.2, 0, SGUV); standQ(g, px, pz - 0.52, Math.PI, 6, py + 8.3, py + 12.7, TL('sg_mall'), 1.2, 0, SGUV); addPost(px, pz, 0.7, py, py + 12);
    /* update 200: the car park is across the road now (fix201), nothing stands in the road */
    X = { m: m.upload(), g: g.upload() }; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var M0 = mallSite(); if (dist2((M0.x0 + M0.x1) / 2, M0.z1, CAM.x, CAM.z) > 600 * 600) return; if (!X) build(); R3.draw(X.m, ATT); R3.draw(X.g, ATT, { lit: false }); };
})();
/* ---- update 200 (his asks: "this phone box is infront of the bench, so you need to make sure nothing like that is over
   lapping, also the the vending machines and news stands needs to be by the wall facing the road"): every thing on the
   pavement now keeps its own space (a bench needs the most, a bus stop more still), so nothing stands in front of or
   inside anything else. Vending machines, news stands, kiosks, cabinets and map boards stand back against the wall of
   the building behind them, facing the road. ---- */
(function () {
  var SPOT = {}, SR = { bus: 2.4, bench: 1.4, phone: 0.75, kiosk: 1.1, vend: 0.65, news: 0.55, bike: 1.5, wbins: 1.1, flowerbox: 1.25, mapboard: 0.95, cones: 1.0, planter: 0.8, tree: 0.8, aboard: 0.5 }, WALL = { vend: 0.5, news: 0.45, kiosk: 0.95, cabinet: 0.3, mapboard: 0.25 };
  window.sfSpot200 = function (t, kind, px, pz, nx, nz, off, r, fixed) { var ci = Math.floor(px / 4), cj = Math.floor(pz / 4), di, dj, L, k;
    for (dj = -2; dj <= 2; dj++) for (di = -2; di <= 2; di++) { L = SPOT[(ci + di) + ',' + (cj + dj)]; if (L) for (k = 0; k < L.length; k++) if (L[k].t === t) return [L[k].x, L[k].z]; }
    if (WALL[kind] !== undefined && !fixed) { var hit = null; for (var s = off + 0.25; s < off + 9; s += 0.25) { var x = r.x + nx * s, z = r.z + nz * s; if (kAt(x, z) !== K_PAVE || bldAt(x, z)) { hit = s; break; } }
      if (hit !== null) { var s2 = Math.max(off - 0.3, hit - WALL[kind] - 0.2); px = r.x + nx * s2; pz = r.z + nz * s2;
        /* update 212 (his ask: "the news stands and vending machines are in front of store fronts too much they need to be off to the side"): slide along the wall to the end of the shop front, where two shops meet or at the corner */
        var bq = bldAt(r.x + nx * (hit + 0.4), r.z + nz * (hit + 0.4)), SIDE = { vend: 0.5, news: 0.3, kiosk: 0.92, cabinet: 0.48, mapboard: 0.75 };
        if (bq && SIDE[kind]) { var ax = Math.abs(nx) < Math.abs(nz), p0 = ax ? px : pz, e0 = ax ? bq.x0 : bq.z0, e1 = ax ? bq.x1 : bq.z1, e = Math.abs(p0 - e0) < Math.abs(p0 - e1) ? e0 : e1, out = e === e0 ? -1 : 1, dx2 = r.x + nx * (hit + 0.4), dz2 = r.z + nz * (hit + 0.4);
          var nb = ax ? bldAt(e + out * 0.7, dz2) : bldAt(dx2, e + out * 0.7), tgt = nb && nb !== bq ? e : e - out * (SIDE[kind] + 0.2);
          if (Math.abs(tgt - p0) < 7) { var qx = ax ? tgt : px, qz = ax ? pz : tgt; if (kAt(qx, qz) === K_PAVE && !bldAt(qx, qz)) { px = qx; pz = qz; } } }
        ci = Math.floor(px / 4); cj = Math.floor(pz / 4); } }
    var rr = SR[kind] || 0.6; for (dj = -2; dj <= 2; dj++) for (di = -2; di <= 2; di++) { L = SPOT[(ci + di) + ',' + (cj + dj)]; if (L) for (k = 0; k < L.length; k++) if (Math.hypot(L[k].x - px, L[k].z - pz) < L[k].r + rr) return null; }
    (SPOT[ci + ',' + cj] = SPOT[ci + ',' + cj] || []).push({ t: t, x: px, z: pz, r: rr }); return [px, pz]; };
})();
/* ---- update 200 (his ask: "continue with the models and the interiors cause theyre the most basic right now"):
   - every car gets its small parts: wing mirrors, door handles and door shut lines, a grille with chrome bars,
     number plates front and back (white and yellow, unless you have your own from Cream Customs), indicators,
     black wheel arch trims, an exhaust pipe and fog lights.
   - every room gets finished properly: skirting boards and a cornice round the walls, hanging lights with glowing
     bulbs, framed pictures and wall lights down the side walls, radiators, plants in pots by the door, a rug in the
     middle when the floor is free, a smoke alarm and an air vent on the ceiling. Nothing is put where furniture is. ---- */
(function () {
  var CD = {}; function carDet(type) { if (CD[type]) return CD[type]; var t = VT[type], lo = LOFT[t.body], m = new R3.Mesh(), g = new R3.Mesh(); if (!lo || (window.CARDET230 && CARDET230(type))) return (CD[type] = null);
    var L = t.len / 2, Wd = t.wid / 2, low = lo.low, belt = lo.belt, gz = L * 0.4; for (var i = 0; i < lo.st.length; i++) if (lo.st[i][3] === 'g') { gz = lo.st[i][0] * L; break; }
    [-1, 1].forEach(function (s) { var x = s * (Wd + 0.01); boxC(m, x - (s > 0 ? 0 : 0.14), belt + 0.02, gz - 0.25, x + (s > 0 ? 0.14 : 0), belt + 0.16, gz - 0.08, '#12040a'); boxC(m, x + s * 0.1 - 0.02, belt + 0.03, gz - 0.24, x + s * 0.1 + 0.02, belt + 0.15, gz - 0.09, '#8a9aaa'); // mirrors
      [gz - 0.5, gz - 1.6].forEach(function (z) { if (z < -L * 0.7) return; boxC(m, x - 0.012, belt - 0.12, z - 0.12, x + 0.012, belt - 0.08, z, '#c8ccd0'); }); // handles
      [gz - 0.05, gz - 1.15, -L * 0.45].forEach(function (z) { boxC(m, x - 0.008, low + 0.14, z - 0.012, x + 0.008, belt - 0.02, z + 0.012, '#1a1416'); }); // shut lines
      [L * 0.66, -L * 0.66].forEach(function (z) { for (var k = 0; k < 7; k++) { var a0 = k / 7 * Math.PI, a1 = (k + 1) / 7 * Math.PI; m.quad([x, 0.36 + Math.sin(a0) * 0.46, z + Math.cos(a0) * 0.46], [x, 0.36 + Math.sin(a1) * 0.46, z + Math.cos(a1) * 0.46], [x, 0.36 + Math.sin(a1) * 0.52, z + Math.cos(a1) * 0.52], [x, 0.36 + Math.sin(a0) * 0.52, z + Math.cos(a0) * 0.52], UV1, TL('white'), [0.05, 0.04, 0.04], [s, 0, 0]); } }); // arch trims
      boxC(g, x - 0.01, low + 0.3, L - 0.42, x + 0.01, low + 0.36, L - 0.3, '#ffb030'); });
    boxC(m, -Wd * 0.5, low + 0.12, L + 0.01, Wd * 0.5, low + 0.32, L + 0.03, '#12040a'); for (var b = 0; b < 4; b++) boxC(m, -Wd * 0.48, low + 0.15 + b * 0.045, L + 0.03, Wd * 0.48, low + 0.165 + b * 0.045, L + 0.04, '#c8ccd0'); // grille
    [-1, 1].forEach(function (s) { ell(g, s * Wd * 0.7, low - 0.02, L + 0.02, 0.06, 0.04, 0.02, '#fff6d0', 6, 3); }); tub(m, [Wd * 0.5, low - 0.08, -L + 0.2], [Wd * 0.5, low - 0.08, -L - 0.08], 0.045, 0.045, '#8a8a90', 6, { cap: 1 }); // fog lights, exhaust
    var pf = new R3.Mesh(), pr = new R3.Mesh(); pf.quad([-0.26, low - 0.02, L + 0.045], [0.26, low - 0.02, L + 0.045], [0.26, low + 0.11, L + 0.045], [-0.26, low + 0.11, L + 0.045], [0, 1, 1, 1, 1, 0, 0, 0], TL('plate200f'), [0.5, 0.5, 0.5], [0, 0, 1]); pr.quad([0.26, low + 0.06, -L - 0.035], [-0.26, low + 0.06, -L - 0.035], [-0.26, low + 0.19, -L - 0.035], [0.26, low + 0.19, -L - 0.035], [0, 1, 1, 1, 1, 0, 0, 0], TL('plate200r'), [0.5, 0.5, 0.5], [0, 0, -1]);
    return (CD[type] = { m: m.upload(), g: g.upload(), pf: pf.upload(), pr: pr.upload() }); }
  function plateP(bg) { return function (c) { c.fillStyle = '#12040a'; c.fillRect(0, 18, 64, 28); c.fillStyle = bg; c.fillRect(1, 19, 62, 26); c.fillStyle = '#12040a'; c.font = 'bold 15px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CC69 LDZ', 32, 33); }; }
  HIPAINT.plate200f = plateP('#f4f0e0'); HIPAINT.plate200r = plateP('#ffd23a');
  var dv = drawVeh; drawVeh = function (v) { dv(v); if (!v.t || v.t.cls !== 'car' || v.dead) return; var d2 = (v.x - CAM.x) * (v.x - CAM.x) + (v.z - CAM.z) * (v.z - CAM.z); if (d2 > 45 * 45) return; var D = carDet(v.type); if (!D) return;
    var M2 = MD(v.x, v.y, v.z, v.a, v.pitch, v.roll); R3.draw(D.m, ATT, { m: M2, tint: [0.82, 0.82, 0.82] }); R3.draw(D.g, ATT, { m: M2, lit: false }); if (!(v.cust && v.cust.plate)) { R3.draw(D.pf, ATT, { m: M2, tint: [0.85, 0.85, 0.85] }); R3.draw(D.pr, ATT, { m: M2, tint: [0.85, 0.85, 0.85] }); } };
  /* the rooms */
  function free(B, x0, z0, x1, z1) { for (var i = 0; i < B.length; i++) { var b = B[i]; if (x1 > b[0] && x0 < b[2] && z1 > b[1] && z0 < b[3]) return false; } return true; }
  var rm = roomMesh; roomMesh = function (id) { var RM = rm.apply(this, arguments); try { var R0 = ROOMS[id] || ROOMS.home; if (!RM || RM.dec200 || R0.place === 'mall' || !RM.w) return RM; var w = RM.w, d = RM.d, h = R0.h || 4, B = RM.boxes || [], m = new R3.Mesh(), g = new R3.Mesh(), wood = '#3a2416', dg = w / 2;
    // skirting and cornice (a gap for the door)
    boxC(m, 0, 0, d - 0.06, w, 0.14, d, wood); boxC(m, 0, 0, 0, 0.06, 0.14, d, wood); boxC(m, w - 0.06, 0, 0, w, 0.14, d, wood); boxC(m, 0, 0, 0, dg - 0.85, 0.14, 0.06, wood); boxC(m, dg + 0.85, 0, 0, w, 0.14, 0.06, wood);
    boxC(m, 0, h - 0.12, 0, w, h, 0.1, '#e8e0d0'); boxC(m, 0, h - 0.12, d - 0.1, w, h, d, '#e8e0d0'); boxC(m, 0, h - 0.12, 0, 0.1, h, d, '#e8e0d0'); boxC(m, w - 0.1, h - 0.12, 0, w, h, d, '#e8e0d0');
    // hanging lights
    var nx = w > 12 ? 3 : 2, nz = d > 11 ? 2 : 1; for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) { var lx = w * (i + 0.5) / nx, lz = d * (j + 0.5) / nz; tub(m, [lx, h, lz], [lx, h - 0.6, lz], 0.01, 0.01, '#12040a', 3); tub(m, [lx, h - 0.6, lz], [lx, h - 0.9, lz], 0.08, 0.32, '#2a2a2e', 10, { cap0: 1 }); ell(g, lx, h - 0.88, lz, 0.1, 0.1, 0.1, '#fff2c8', 6, 4); }
    // pictures, wall lights and radiators down the side walls
    var pics = (window.POSTERS || []).map(function (q, i) { return 'pp_' + i; }).filter(function (k, i, A) { return ATL && ATL.slots[k] && (i < 43 || i < 51); }); if (!pics.length) pics = ['n_heart']; /* update 239: every poster (the games, the covers, the businesses, the channels), a different run in each room, none twice in a room */ var ph = 0; String(id).split('').forEach(function (ch) { ph = (ph * 31 + ch.charCodeAt(0)) % 9973; }); var pk = 0;
    [[0.02, Math.PI / 2], [w - 0.02, -Math.PI / 2]].forEach(function (sd, si) { for (var z = 2; z < d - 1.5; z += 3.2) { var x = sd[0], s = si ? -1 : 1; if (!free(B, Math.min(x, x + s * 0.9), z - 0.8, Math.max(x, x + s * 0.9), z + 0.8)) continue; if (R0.noPic && R0.noPic(si, z)) continue; (RM.picB || (RM.picB = [])).push([Math.min(x, x + s * 1.0), z - 0.9, Math.max(x, x + s * 1.0), z + 0.9]); /* update 219: remembered, so nothing is put in front of it later */
        var pic = pics[(ph + (pk++) * 7) % pics.length]; if (id === 'club' && /^pp_(4[3-9]|50)$/.test(pic)) pic = 'pp_0'; /* update 240: his own Twitch in the Clubhouse, not someone else's channel */ boxC(m, x - (si ? 0.05 : 0), 1.1, z - 0.45, x + (si ? 0 : 0.05), 2.6, z + 0.45, '#5a3a20'); standQ(m, x + s * 0.06, z, sd[1], 0.78, 1.18, 2.52, TL(pic), 1.1); /* update 240: the frame is the shape of the poster (portrait), so nothing is squashed or cut off */
        if (z + 1.6 < d - 1) { ell(g, x + s * 0.08, 2.6, z + 1.6, 0.08, 0.12, 0.05, '#ffd890', 6, 3); boxC(m, x - (si ? 0.04 : 0), 2.45, z + 1.5, x + (si ? 0 : 0.04), 2.5, z + 1.7, '#c8a040'); }
        if (free(B, Math.min(x, x + s * 0.5), z - 0.7, Math.max(x, x + s * 0.5), z + 0.7)) for (var f = 0; f < 8; f++) boxC(m, x + s * 0.05 - 0.04, 0.3, z - 0.55 + f * 0.15, x + s * 0.05 + 0.04, 0.85, z - 0.47 + f * 0.15, '#e8e4dc'); } });
    // plants by the door
    [[0.7, 0.8], [w - 0.7, 0.8]].forEach(function (p) { if (!free(B, p[0] - 0.4, p[1] - 0.4, p[0] + 0.4, p[1] + 0.4) || Math.abs(p[0] - dg) < 1.3) return; tub(m, [p[0], 0, p[1]], [p[0], 0.5, p[1]], 0.22, 0.28, '#8a4a2a', 8, { cap: 1 }); for (var k = 0; k < 7; k++) { var a = k * 0.9; tub(m, [p[0], 0.5, p[1]], [p[0] + Math.cos(a) * 0.35, 1.2 + (k % 3) * 0.15, p[1] + Math.sin(a) * 0.35], 0.03, 0.01, '#2e6a26', 4); ell(m, p[0] + Math.cos(a) * 0.38, 1.22 + (k % 3) * 0.15, p[1] + Math.sin(a) * 0.38, 0.12, 0.05, 0.2, '#3a7a2e', 6, 3); } B.push([p[0] - 0.35, p[1] - 0.35, p[0] + 0.35, p[1] + 0.35]); });
    // a rug, a smoke alarm, a vent
    var rw = Math.min(4, w * 0.4), rd = Math.min(3, d * 0.3), rx = w / 2, rz = d / 2; if (free(B, rx - rw / 2, rz - rd / 2, rx + rw / 2, rz + rd / 2) && !/marble|arcarpet|carpet/.test(R0.floor || '')) { m.quad([rx - rw / 2, 0.012, rz - rd / 2], [rx - rw / 2, 0.012, rz + rd / 2], [rx + rw / 2, 0.012, rz + rd / 2], [rx + rw / 2, 0.012, rz - rd / 2], UV1, TL('velvet'), [0.42, 0.22, 0.24], [0, 1, 0]); m.quad([rx - rw / 2 + 0.15, 0.014, rz - rd / 2 + 0.15], [rx - rw / 2 + 0.15, 0.014, rz + rd / 2 - 0.15], [rx + rw / 2 - 0.15, 0.014, rz + rd / 2 - 0.15], [rx + rw / 2 - 0.15, 0.014, rz - rd / 2 + 0.15], UV1, TL('white'), [0.3, 0.06, 0.08], [0, 1, 0]); }
    tub(m, [w * 0.25, h, d * 0.3], [w * 0.25, h - 0.05, d * 0.3], 0.1, 0.1, '#f1e7d0', 8, { cap: 1 }); boxC(m, w * 0.75 - 0.3, h - 0.02, d * 0.7 - 0.3, w * 0.75 + 0.3, h, d * 0.7 + 0.3, '#8a8a8e');
    RM.dec200 = { m: m.upload(), g: g.upload() }; } catch (e) {} return RM; };
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); var I = G.interior; if (!I || !I.RM || !I.RM.dec200) return; R3.draw(I.RM.dec200.m, ATT); R3.draw(I.RM.dec200.g, ATT, { lit: false }); };
})();
/* ---- update 200 (his ask: "can you place the houses better ... the houses should be facing the road really, makes
   more sence rather than the weird grid mode youve done ... you should do the house layouts aswell"): Cum Hills is laid
   out again. The old houses scattered over the lawns on a grid are gone (the ones you can buy, the shops and anything
   used by a mission stay where they are). New houses go up in rows along both sides of every street in the district:
   set back behind the pavement and a front garden, facing the road, sideways on to it where the street runs that way,
   with room beside each one for its drive, and never on a road, a pavement, a path, water or anyone else's plot. ---- */
(function () {
  var keep = {}; (HOUSES || []).forEach(function (h) { if (h.b) keep[h.b.i] = 1; }); Object.keys(SHOPS || {}).forEach(function (k) { var s = SHOPS[k]; if (s && s.b && s.b.i !== undefined) keep[s.b.i] = 1; });
  function inSub(x, z) { return dAt(x, z).style === 'suburb'; }
  function gridDel(b) { for (var k in BGRID) { var L = BGRID[k]; if (!L || !L.indexOf) continue; var i = L.indexOf(b); if (i >= 0) L.splice(i, 1); } }
  BLD.forEach(function (b) { if (!b.solid || (b.style !== 'house' && b.style !== 'suburb') || keep[b.i] || b.shop || !inSub((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2)) return; b.solid = false; b.gone200 = 1; gridDel(b); });
  var NAT = {}; [K_GRASS, K_PARK, K_FIELD, K_FOREST, K_DIRT].forEach(function (k) { NAT[k] = 1; });
  window.REJ200 = {}; function rj(k) { REJ200[k] = (REJ200[k] || 0) + 1; return false; } function ok(x0, z0, x1, z1) { for (var x = x0 - 1.5; x <= x1 + 1.5; x += 1.5) for (var z = z0 - 1.5; z <= z1 + 1.5; z += 1.5) { var kq = kAt(x, z); if (!NAT[kq] && !(kq === K_PAVE && roadF(x, z) > 3.6)) return rj('k' + kq); if (roadF(x, z) < 2.6) return rj('road'); if (!inSub(x, z)) return rj('sub'); if (typeof onParkPath === 'function' && onParkPath(x, z, 1)) return rj('path'); }
    var cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, r = Math.max(x1 - x0, z1 - z0); if (near(BGRID, cx, cz, r + 8).some(function (b) { return b.x1 > x0 - 4 && b.x0 < x1 + 4 && b.z1 > z0 - 4 && b.z0 < z1 + 4; })) return rj('bld');
    if (near(SOLID, cx, cz, r + 4).some(function (b) { return b.x1 > x0 - 1 && b.x0 < x1 + 1 && b.z1 > z0 - 1 && b.z0 < z1 + 1; })) return rj('solid');
    for (var i = 0; i < POIS.length; i++) { var p = POIS[i], pr = (p.R || 0) + 6; if (Math.abs(p.x - cx) < pr + r / 2 && Math.abs(p.z - cz) < pr + r / 2) return rj('poi'); } /* update 223: room round each place */
    if (typeof mallSite === 'function') { var Ml = mallSite(); if (x1 > Ml.x0 - 6 && x0 < Ml.x1 + 6 && z1 > Ml.z0 - 6 && z0 < Ml.z1 + 12) return rj('mall'); } /* update 221: no house in the mall */ return true; }
  var n = 0; RE.forEach(function (E, ei) { if (E.off || E.len < 20) return; for (var s = 9; s < E.len - 9; s += 4) { var p = edgeAt(E, s, false, 0); if (!inSub(p.x, p.z)) continue;
    [1, -1].forEach(function (sd) { var key = ei + ':' + sd; if ((E['nx200' + sd] || -99) > s) return; var nx = -p.dz * sd, nz = p.dx * sd, alongX = Math.abs(p.dx) > Math.abs(p.dz), hs = hash2(ei, Math.round(s), sd + 5), w = 9 + hs * 3, dep = 7 + hash2(ei, Math.round(s), 9) * 1.5, hx = alongX ? w / 2 : dep / 2, hz = alongX ? dep / 2 : w / 2;
      var off = E.w / 2 + 2.6 + 6 + (alongX ? hz : hx) * 1.0, cx = p.x + nx * off, cz = p.z + nz * off, x0 = cx - hx, x1 = cx + hx, z0 = cz - hz, z1 = cz + hz; if (!ok(x0, z0, x1, z1)) return;
      var y0 = Math.min(groundY(x0 + 0.5, z0 + 0.5), groundY(x1 - 0.5, z0 + 0.5), groundY(x0 + 0.5, z1 - 0.5), groundY(x1 - 0.5, z1 - 0.5)), front = alongX ? (-nz < 0 ? 0 : 2) : (-nx > 0 ? 1 : 3);
      var b = { i: BLD.length, x0: x0, z0: z0, x1: x1, z1: z1, h: 5.6 + hash2(ei, Math.round(s), 11) * 1.4, style: 'suburb', front: front, shop: null, y0: y0, solid: true, new200: 1 }; BLD.push(b); gridAdd(BGRID, b.x0, b.z0, b.x1, b.z1, b); n++; E['nx200' + sd] = s + w + 5; }); } });
  window.HOUSES200 = n;
})();
