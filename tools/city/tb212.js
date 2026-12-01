/* ---------- update 212d: TB'S SUCK N' FUCK (his ask: "needs a huge update, try and replicate the picture with red neon
   lights, make it a cool smooth look, high quality visuals, brothers load songs on a crackly radio on the inside, you can
   hear it a little outside the building, really do it up and make it look cool, the coolest building in cum city")
   - The flat picture on the front is gone; the front is built for real after it: glossy black cladding, a deep sign
     box across the top with TB'S and SUCK 'N' FUCK in red neon (painted sharp at 1024 pixels, with the glow round the
     tubes) and the lightning bolts, the BAR box by the door, the door outlined in neon, DON'T MIND THE STAINS under it.
   - 3D neon tubes on top of that: round the sign box, up both sides of the front, the door frame, a strip along the roof
     line, and a vertical BAR blade sign sticking out from the wall, lit on both sides. Each tube has a soft red halo.
   - A black canopy over the door with a neon rim and downlights, a red carpet out to the pavement between brass posts
     and red velvet ropes, and a BROTHERS LOAD LIVE neon in the window.
   - At night the pavement in front glows red, and the neon buzzes now and then.
   - Inside: the neon sign over the bar, red neon strips round the walls, and Brothers Load songs on an old crackly radio
     (Piggy Bussy and Shot Rope). You can hear it faintly from the street outside. ---- */
(function () {
  var cv = null, TEX = null; function canvas() { if (cv) return cv; cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; var g = cv.getContext('2d');
    g.fillStyle = '#050304'; g.fillRect(0, 0, 1024, 512);
    function neon(fn, col, core, w) { g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = 34; g.strokeStyle = col; g.lineWidth = w * 2.2; g.globalAlpha = 0.55; fn(); g.globalAlpha = 1; g.shadowBlur = 16; g.lineWidth = w; fn(); g.shadowBlur = 4; g.strokeStyle = core; g.lineWidth = Math.max(1.5, w * 0.38); fn(); g.restore(); }
    function txt(s, x, y, font, al, maxW) { return function () { g.font = font; g.textAlign = al || 'left'; g.textBaseline = 'alphabetic'; var w = g.measureText(s).width; if (maxW && w > maxW) { g.save(); var ox = al === 'center' ? x : x; g.translate(ox, y); g.scale(maxW / w, 1); g.strokeText(s, 0, 0); g.restore(); } else g.strokeText(s, x, y); }; }
    function bolt(x, y, k) { return function () { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34 * k, y + 62 * k); g.lineTo(x + 12 * k, y + 64 * k); g.lineTo(x + 42 * k, y + 132 * k); g.lineTo(x - 4 * k, y + 56 * k); g.lineTo(x + 18 * k, y + 54 * k); g.lineTo(x - 6 * k, y); g.closePath(); g.stroke(); }; }
    // the main sign (0..1024 x 0..300)
    neon(bolt(34, 52, 1.35), '#ff1a2a', '#ffd6dc', 7); neon(bolt(950, 70, 1.05), '#ff1a2a', '#ffd6dc', 6);
    neon(txt("TB'S", 112, 212, 'bold 170px Georgia, "Times New Roman", serif', 'left', 370), '#ff1a2a', '#ffe0e4', 9);
    neon(txt('SUCK', 530, 140, 'italic bold 118px "Archivo Narrow", Impact, sans-serif', 'left', 380), '#ff1a2a', '#ffe0e4', 7);
    neon(txt("'N' FUCK", 530, 252, 'italic bold 118px "Archivo Narrow", Impact, sans-serif', 'left', 390), '#ff1a2a', '#ffe0e4', 7);
    neon(function () { g.beginPath(); g.moveTo(530, 164); g.lineTo(920, 164); g.stroke(); }, '#ff1a2a', '#ffd6dc', 4);
    neon(txt("DON'T MIND THE STAINS", 512, 292, 'bold 30px "Archivo Narrow", sans-serif', 'center'), '#ff6a8a', '#fff0f2', 2.4);
    // BAR in its box (0..512 x 300..512)
    neon(function () { var x = 40, y = 330, w = 430, h = 160, r = 34; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.stroke(); }, '#ff1a2a', '#ffd6dc', 6);
    neon(txt('BAR', 255, 465, 'bold 128px Georgia, serif', 'center'), '#ff1a2a', '#ffe0e4', 7);
    // BROTHERS LOAD LIVE (512..1024 x 300..512)
    neon(txt('BROTHERS', 768, 385, 'bold 62px "Archivo Narrow", sans-serif', 'center'), '#ffb030', '#fff4d0', 4);
    neon(txt('LOAD', 768, 452, 'bold 62px "Archivo Narrow", sans-serif', 'center'), '#ffb030', '#fff4d0', 4);
    neon(txt('~ LIVE ~', 768, 500, 'italic bold 40px "Archivo Narrow", sans-serif', 'center'), '#ff1a2a', '#ffd6dc', 3);
    return cv; }
  function tex() { if (!TEX) TEX = R3.texture(canvas(), true); return TEX; }
  function band(y0, y1, x0, x1) { return [x0 / 1024, y1 / 512, x1 / 1024, y1 / 512, x1 / 1024, y0 / 512, x0 / 1024, y0 / 512]; }
  var FULL = [0, 0, 1, 1];
  /* ---- the front ---- */
  var BLADE = [], BLT = null; function bladeTex() { if (BLT) return BLT; var c = document.createElement('canvas'); c.width = 512; c.height = 512; var g = c.getContext('2d'); g.fillStyle = '#050304'; g.fillRect(0, 0, 512, 512);
    function neon(t, x, y, f, col, core, w) { g.save(); g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 30; g.strokeStyle = col; g.lineWidth = w * 2.2; g.globalAlpha = 0.6; g.strokeText(t, x, y); g.globalAlpha = 1; g.shadowBlur = 12; g.lineWidth = w; g.strokeText(t, x, y); g.shadowBlur = 0; g.strokeStyle = core; g.lineWidth = w * 0.4; g.strokeText(t, x, y); g.restore(); }
    neon("TB'S", 256, 120, 'bold 150px Georgia, "Times New Roman", serif', '#ff1a2a', '#ffe0e4', 7); neon('BAR', 256, 340, 'bold 190px Georgia, serif', '#ff1a2a', '#ffe0e4', 8);
    g.save(); g.shadowColor = '#ff1a2a'; g.shadowBlur = 24; g.strokeStyle = '#ff6a7a'; g.lineWidth = 6; g.strokeRect(22, 22, 468, 468); g.restore(); BLT = R3.texture(c, true); return BLT; }
  var B = null, MS = null; function front() { var b = SHOPS.tb && SHOPS.tb.b; if (!b) return null; var d = doorOf(b), a = d.a, nx = Math.sin(a), nz = Math.cos(a), alongX = Math.abs(nz) > Math.abs(nx);
    var wall = alongX ? (nz < 0 ? b.z0 : b.z1) : (nx < 0 ? b.x0 : b.x1), cx = alongX ? d.x : wall, cz = alongX ? wall : d.z, wid = alongX ? b.x1 - b.x0 : b.z1 - b.z0; return { b: b, a: a, nx: nx, nz: nz, ux: Math.cos(a), uz: -Math.sin(a), cx: cx, cz: cz, W: Math.min(wid - 1.2, 13), y: b.y0, h: b.h }; }
  function build() { var F = front(); if (!F) return null; var m = new R3.Mesh(), g = new R3.Mesh(), halo = new R3.Mesh(), n = new R3.Mesh(), y0 = F.y, W = F.W, H = Math.min(F.h - 0.6, 7.8);
    function P(u, v, y) { return [F.cx + F.ux * u + F.nx * v, y0 + y, F.cz + F.uz * u + F.nz * v]; }
    function box(mm, u0, u1, v0, v1, ya, yb, hex) { var a = P((u0 + u1) / 2, (v0 + v1) / 2, 0); boxR(mm, a[0], a[2], F.a, (u1 - u0) / 2, (v1 - v0) / 2, y0 + ya, y0 + yb, hex); }
    function face(mm, u0, u1, ya, yb, v, uv, col) { var nn = [F.nx, 0, F.nz]; mm.quad(P(u0, v, ya), P(u1, v, ya), P(u1, v, yb), P(u0, v, yb), uv, FULL, col || [0.5, 0.5, 0.5], nn); }
    function tube(pts, r) { for (var i = 0; i < pts.length - 1; i++) { var A = P(pts[i][0], pts[i][1], pts[i][2]), Bq = P(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]); tub(g, A, Bq, r, r, '#ffc8d0', 6); tub(halo, A, Bq, r * 3.2, r * 3.2, '#ff1a2a', 6); } }
    // cladding and the sign box
    box(m, -W / 2, W / 2, 0, 0.32, -0.4, H * 0.52, '#0a0709'); var sy0 = H * 0.52, sy1 = H; box(m, -W / 2 + 0.15, W / 2 - 0.15, 0, 1.1, sy0, sy1, '#08060a'); /* update 221: the sign box stands 1.1 m out, clear of the ledges on the floors above (they cut across it) */
    box(m, -W / 2 + 0.1, W / 2 - 0.1, 1.05, 1.14, sy0 - 0.06, sy0, '#8a8e96'); box(m, -W / 2 + 0.1, W / 2 - 0.1, 1.05, 1.14, sy1, sy1 + 0.06, '#8a8e96');
    face(n, -W / 2 + 0.4, W / 2 - 0.4, sy0 + 0.15, sy1 - 0.15, 1.13, band(0, 300, 0, 1024)); // TB'S SUCK 'N' FUCK
    tube([[-W / 2 + 0.2, 1.18, sy0 + 0.08], [W / 2 - 0.2, 1.18, sy0 + 0.08], [W / 2 - 0.2, 1.18, sy1 - 0.08], [-W / 2 + 0.2, 1.18, sy1 - 0.08], [-W / 2 + 0.2, 1.18, sy0 + 0.08]], 0.03);
    [-1, 1].forEach(function (s) { tube([[s * (W / 2 - 0.08), 0.36, 0.1], [s * (W / 2 - 0.08), 0.36, sy0 - 0.1]], 0.028); });
    // the door: dark glass, chrome, the neon frame; BAR in its box beside it; the window neon on the other side
    box(m, -1.2, 1.2, 0.32, 0.36, 0, 2.7, '#1a1016'); box(m, -1.1, -0.02, 0.36, 0.38, 0.05, 2.6, '#120a10'); box(m, 0.02, 1.1, 0.36, 0.38, 0.05, 2.6, '#120a10'); box(m, -0.1, -0.06, 0.4, 0.46, 0.9, 1.6, '#c8ccd0'); box(m, 0.06, 0.1, 0.4, 0.46, 0.9, 1.6, '#c8ccd0');
    box(g, -1.0, -0.12, 0.38, 0.395, 0.18, 2.44, '#3a0610'); box(g, 0.12, 1.0, 0.38, 0.395, 0.18, 2.44, '#3a0610'); /* update 221: the glass stands proud of the door panels (they fought at an angle) */
    tube([[-1.32, 0.42, 0.05], [-1.32, 0.42, 2.84], [1.32, 0.42, 2.84], [1.32, 0.42, 0.05]], 0.028);
    var bu = -W / 4 - 0.6; box(m, bu - 1.45, bu + 1.45, 0.32, 0.4, 1.0, 2.4, '#060405'); face(n, bu - 1.4, bu + 1.4, 1.03, 2.37, 0.43, band(320, 500, 30, 480));
    var wu = W / 4 + 0.6; box(m, wu - 1.6, wu + 1.6, 0.32, 0.36, 0.7, 2.6, '#0e0c12'); face(n, wu - 1.3, wu + 1.3, 0.9, 2.45, 0.39, band(305, 510, 560, 980)); box(g, wu - 1.6, wu + 1.6, 0.36, 0.4, 0.7, 0.74, '#5a0a14');
    // the canopy
    box(m, -2.0, 2.0, 0.32, 2.2, 2.95, 3.2, '#060405'); tube([[-2.0, 2.24, 2.95], [2.0, 2.24, 2.95]], 0.026); tube([[-2.0, 0.4, 2.93], [-2.0, 2.2, 2.93]], 0.022); tube([[2.0, 0.4, 2.93], [2.0, 2.2, 2.93]], 0.022);
    [-1.2, 0, 1.2].forEach(function (u) { var q = P(u, 1.4, 2.93); ell(g, q[0], q[1], q[2], 0.12, 0.02, 0.12, '#fff0e0', 8, 2); });
    // the blade sign (update 221, his ask: "the smaller bar sign at TB's is backwards and narrow, so redo the whole sign"): a
    // proper wide blade sticking 2.6 m out from the wall on brackets, TB'S over BAR in neon, reading the right way round on both sides
    var bl = W / 2 - 0.6, by0 = sy1 + 0.3, by1 = Math.min(F.h - 0.3, sy1 + 4.6); box(m, bl - 0.1, bl + 0.1, 0.4, 2.9, by0, by1, '#060405'); box(m, bl - 0.12, bl + 0.12, 0, 0.42, by0 + 0.3, by0 + 0.45, '#8a8e96'); box(m, bl - 0.12, bl + 0.12, 0, 0.42, by1 - 0.45, by1 - 0.3, '#8a8e96');
    [1, -1].forEach(function (s) { var Q = function (v, y) { return P(bl + s * 0.115, v, y); }, nn = [F.ux * s, 0, F.uz * s], ya = by0 + 0.08, yb = by1 - 0.08, vn = 0.48, vf = 2.82;
      BLADE.push(s > 0 ? [Q(vf, ya), Q(vn, ya), Q(vn, yb), Q(vf, yb), nn] : [Q(vn, ya), Q(vf, ya), Q(vf, yb), Q(vn, yb), nn]); });
    tube([[bl, 2.95, by0], [bl, 2.95, by1], [bl, 0.42, by1]], 0.026); tube([[bl, 2.95, by0], [bl, 0.42, by0]], 0.026);
    // the roof line
    tube([[-W / 2, 0.08, F.h - 0.25], [W / 2, 0.08, F.h - 0.25]], 0.03);
    // the red carpet, brass posts and velvet ropes
    var rd = nearestRoad(F.cx + F.nx * 3, F.cz + F.nz * 3, 20), cl = rd ? Math.max(1.5, Math.min(4.5, rd.d - rd.E.w / 2 - 0.6 + 3)) : 3.2;
    for (var v = 0.45; v < cl; v += 0.5) { var A0 = P(-0.85, v, 0), A1 = P(0.85, v, 0), A2 = P(0.85, v + 0.5, 0), A3 = P(-0.85, v + 0.5, 0); [A0, A1, A2, A3].forEach(function (q) { q[1] = standY(q[0], q[2], q[1] + 1) + 0.035; }); m.quad(A0, A1, A2, A3, [0, 0, 1, 0, 1, 1, 0, 1], TL('velvet'), [0.62, 0.08, 0.1], [0, 1, 0]); }
    var posts = []; [-1.25, 1.25].forEach(function (u) { [0.9, cl - 0.2].forEach(function (v) { var q = P(u, v, 0); q[1] = standY(q[0], q[2], q[1] + 1); tub(m, [q[0], q[1], q[2]], [q[0], q[1] + 0.95, q[2]], 0.035, 0.035, '#c8a040', 6); tub(m, [q[0], q[1], q[2]], [q[0], q[1] + 0.04, q[2]], 0.16, 0.16, '#a88030', 8, { cap: 1 }); ell(m, q[0], q[1] + 0.99, q[2], 0.06, 0.06, 0.06, '#e0c060', 6, 3); posts.push(q); }); });
    [[0, 1], [2, 3]].forEach(function (pr) { var a = posts[pr[0]], b = posts[pr[1]], prev = null; for (var k = 0; k <= 8; k++) { var t = k / 8, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.86 - Math.sin(t * Math.PI) * 0.22, a[2] + (b[2] - a[2]) * t]; if (prev) tub(m, prev, q, 0.03, 0.03, '#a00a18', 5); prev = q; } });
    var bm = new R3.Mesh(); BLADE.forEach(function (q) { bm.quad(q[0], q[1], q[2], q[3], [0, 1, 1, 1, 1, 0, 0, 0], FULL, [0.5, 0.5, 0.5], q[4]); }); BLADE = [];
    var c1 = P(0, 0.2, 0); return { m: m.upload(), g: g.upload(), halo: halo.upload(), n: n.upload(), bl: bm.upload(), x: c1[0], z: c1[2], y: c1[1], F: F }; }
  /* hide the old flat picture (and its sign) on TB's front */
  var bd = building; building = function (m, night, fr, glow, b, lamps) { if (b && b.shop === 'tb' && typeof FACOF !== 'undefined') { var keep = FACOF.tb; FACOF.tb = null; try { return bd.apply(this, arguments); } finally { FACOF.tb = keep; } } return bd.apply(this, arguments); };
  function buzz(t) { var s = Math.sin(t * 0.7) + Math.sin(t * 1.9); return s > 1.85 ? (Math.sin(t * 60) > 0 ? 0.35 : 1) : 1; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !P) return; if (!B) { if (!SHOPS.tb) return; var F0 = front(); if (!F0 || Math.hypot(P.x - F0.cx, P.z - F0.cz) > 260) return; B = build(); if (!B) return; }
    if ((B.x - CAM.x) * (B.x - CAM.x) + (B.z - CAM.z) * (B.z - CAM.z) > 300 * 300) return; var k = buzz(G.t), night = G.time < 6.5 || G.time > 19.5;
    R3.draw(B.m, ATT); R3.draw(B.g, ATT, { lit: false, tint: [k * 1.1, k, k] }); R3.draw(B.halo, ATT, { lit: false, add: true, alpha: (night ? 0.28 : 0.14) * k }); R3.draw(B.n, tex(), { lit: false, offset: 2, tint: [k * (night ? 1.25 : 1.05), k, k] }); R3.draw(B.bl, bladeTex(), { lit: false, offset: 2, tint: [k * (night ? 1.25 : 1.05), k, k] });
    if (night && G.dynLights) G.dynLights.push({ x: B.x + B.F.nx * 2.5, y: B.y + 2.6, z: B.z + B.F.nz * 2.5, r: 11, c: [1, 0.12, 0.18], k: 1.3 * k }); };
  /* ---- inside ---- */
  var IM = {}; function inside(RM) { var key = RM.w + 'x' + RM.d; if (IM[key]) return IM[key]; var g = new R3.Mesh(), halo = new R3.Mesh(), n = new R3.Mesh(), w = RM.w, d = RM.d, h = (RM.R && RM.R.h) || RM.h || 3.6, yt = Math.min(h - 0.25, 3.3);
    [[[0.08, yt, 0.08], [w - 0.08, yt, 0.08]], [[w - 0.08, yt, 0.08], [w - 0.08, yt, d - 0.08]], [[w - 0.08, yt, d - 0.08], [0.08, yt, d - 0.08]], [[0.08, yt, d - 0.08], [0.08, yt, 0.08]]].forEach(function (s) { tub(g, s[0], s[1], 0.025, 0.025, '#ffc8d0', 6); tub(halo, s[0], s[1], 0.09, 0.09, '#ff1a2a', 6); });
    var sw = Math.min(4.4, w - 1), z = d - 0.8, y0 = 1.72; n.quad([w / 2 + sw / 2, y0, z], [w / 2 - sw / 2, y0, z], [w / 2 - sw / 2, y0 + sw / 3.4, z], [w / 2 + sw / 2, y0 + sw / 3.4, z], band(0, 300, 0, 1024), FULL, [0.5, 0.5, 0.5], [0, 0, -1]);
    return (IM[key] = { g: g.upload(), halo: halo.upload(), n: n.upload() }); }
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); var I = G.interior; if (!I || I.id !== 'tb' || !I.RM) return; var M2 = inside(I.RM), k = buzz(G.t);
    R3.draw(M2.g, ATT, { lit: false, tint: [k * 1.1, k, k] }); R3.draw(M2.halo, ATT, { lit: false, add: true, alpha: 0.3 * k }); R3.draw(M2.n, tex(), { lit: false, offset: 2 }); };
  /* ---- the crackly radio: Brothers Load ---- */
  var AU = null; function radio() { if (AU) return AU; var L = window.CCNRADIO && CCNRADIO.bl; if (!L || !L.length) return null; var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { var ctx = new AC(), el = new Audio(), src = ctx.createMediaElementSource(el), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), sh = ctx.createWaveShaper(), gain = ctx.createGain(), ng = ctx.createGain();
      hp.type = 'highpass'; hp.frequency.value = 320; lp.type = 'lowpass'; lp.frequency.value = 3400; var cur = new Float32Array(256); for (var i = 0; i < 256; i++) { var x = i / 128 - 1; cur[i] = Math.tanh(x * 2.2); } sh.curve = cur;
      src.connect(gain); /* update 217 (his ask): a clean signal, no crackle */ gain.connect(ctx.destination); gain.gain.value = 0;
      var nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), dd = nb.getChannelData(0); for (var j = 0; j < dd.length; j++) { dd[j] = (Math.random() * 2 - 1) * 0.035 + (Math.random() < 0.0009 ? (Math.random() * 2 - 1) * 0.9 : 0); }
      var ns = ctx.createBufferSource(); ns.buffer = nb; ns.loop = true; var nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 2200; ng.gain.value = 0;
      var order = L.slice().sort(function () { return Math.random() - 0.5; }), idx = 0; function next() { el.src = order[idx++ % order.length]; el.play().catch(function () {}); } el.addEventListener('ended', next); el.addEventListener('error', function () { setTimeout(next, 500); });
      AU = { ctx: ctx, el: el, gain: gain, ng: ng, next: next, on: false }; } catch (e) { AU = false; } return AU; }
  setInterval(function () { if (!window.G || !P || !SHOPS.tb) return; var F = front(); if (!F) return; var I = G.interior, inTB = I && I.id === 'tb' && !I.flat, /* update 217: off upstairs */ d = Math.hypot(P.x - F.cx, P.z - F.cz), vol = inTB ? 0.42 : !I && d < 32 ? 0.1 * (1 - d / 32) : 0;
    if (sfx.muted || document.hidden || G.mode === 'title') vol = 0; if (vol <= 0 && !(AU && AU.on)) return; var A = radio(); if (!A) return;
    if (vol > 0 && !A.on) { A.on = true; try { A.ctx.resume(); } catch (e) {} if (!A.el.src) A.next(); else A.el.play().catch(function () {}); }
    if (vol <= 0 && A.on && !(d < 45 && !I && !inTB)) { A.on = false; A.el.pause(); }
    var t = A.ctx.currentTime; A.gain.gain.setTargetAtTime(vol, t, 0.4); A.ng.gain.setTargetAtTime(vol * 0.9, t, 0.4); }, 250);
})();
