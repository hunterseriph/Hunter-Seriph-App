/* ---- update 219 (his asks): "people repeat themselves a lot and too rapidly, they need to speak less, it gets annoying
   standing near people for too long" ...
   - Chatter: the passing lines people say when you stand near them (and the knights, and the shopkeepers' idle lines) are
     rationed. One person talks at a time (at least 8 seconds between any two), each person waits 30 to 45 seconds before
     saying anything else, and nobody says the same line again until they have gone through the others. Lines in
     missions, cutscenes, robberies and menus are not touched. ---- */
(function () {
  var CHAT = { t: 0 }, AMB = null;
  var lf = lineFor; lineFor = function (p) { var L = lf.apply(this, arguments); AMB = p; return L; };
  function poolOf(p, txt) { if (!window.CASTLINES) return null; var k = p.who && CASTLINES[p.who] && CASTLINES[p.who].indexOf(txt) >= 0 ? p.who : null; if (k) return CASTLINES[k];
    for (var key in CASTLINES) { var L = CASTLINES[key]; if (L && L.indexOf && L.indexOf(txt) >= 0) return L; } return null; }
  var sy = say; say = function (p, txt) { if (!p) return sy.apply(this, arguments); var amb = AMB === p; AMB = null; var pool = txt ? poolOf(p, txt) : null;
    if ((amb || pool) && !G.cut && !G.talk) { var now = G.t || 0; if ((p.quietT || 0) > now || CHAT.t > now) return;
      p.recent = p.recent || []; if (pool && pool.length > 1 && p.recent.indexOf(txt) >= 0) { var fresh = pool.filter(function (l) { return p.recent.indexOf(l) < 0; }); if (!fresh.length) { p.recent = []; fresh = pool; } txt = fresh[Math.floor(Math.random() * fresh.length)]; }
      if (txt) { p.recent.push(txt); if (pool && p.recent.length >= pool.length) p.recent = p.recent.slice(-1); } p.quietT = now + 30 + Math.random() * 15; CHAT.t = now + 8; }
    return sy.call(this, p, txt); };
})();
/* ---- update 219 (his ask): "TB's Gimps need to be at TB's suck n fuck getting drunk, the interior needs to be bigger with
   a stage on the left and the brothers load piggys playing live to the music. and the place needs to look cooler, no
   furniture should be blocking a poster either"
   - TB's is bigger (22 by 16 m, 5 m high). On the left as you come in there is a stage: a black platform with a neon edge,
     a BROTHERS LOAD LIVE backdrop in neon, speaker stacks, amps, a drum kit, mic stands and a lighting truss with
     coloured beams swinging over it.
   - Brothers Load play on it: three pigs in cowboy hats. Two on guitar and banjo at the mics, one on the drums. They
     strum, stamp, nod and play the drums in time with the songs coming out of the speakers.
   - In front of the stage, a dance floor whose squares light up to the beat and a mirror ball throwing spots round it.
     The room is darker and redder, with the stage lights doing the lighting.
   - TB's boys are in, getting drunk: the Gimp on a bar stool knocking back a pint, a second Gimp dancing badly on the
     dance floor, the Butcher face down on a table, and the Pusher by the stage nodding along with a pint.
   - Pictures on the walls: nothing is put in front of one any more, in any room (the shelves, fridges and fruit
     machines pick another spot), and none go on the wall behind the stage. ---- */
(function () {
  var W = 22, D = 16, X0 = W - 5.4, Z0 = 6.2, Z1 = D - 0.6, SY = 0.7;
  if (ROOMS.tb) { ROOMS.tb.w = W; ROOMS.tb.d = D; ROOMS.tb.h = 5; ROOMS.tb.keepOut = [[X0 - 0.8, Z0 - 0.8, W, D]]; ROOMS.tb.noPic = function (si, z) { return si === 1 && z > Z0 - 1.6; }; }
  function down() { var I = G.interior; return I && I.id === 'tb' && !I.flat && I.RM && I.RM.w === W; }
  /* the pigs */
  function pigHead(hd, hat) { ell(hd, 0, 0.22, 0, 0.22, 0.21, 0.21, '#ff9ab4', 12, 8, { face: 'f_pig', fz: 0.25, fw: 0.82, fh: 0.8, fdv: 0.02 }); tub(hd, [0, 0.17, 0.18], [0, 0.17, 0.27], 0.075, 0.07, '#ff86a6', 10, { cap: 1 });
    ell(hd, -0.03, 0.17, 0.272, 0.014, 0.022, 0.005, '#7a2a3a', 5, 3); ell(hd, 0.03, 0.17, 0.272, 0.014, 0.022, 0.005, '#7a2a3a', 5, 3);
    [-1, 1].forEach(function (s) { tub(hd, [s * 0.13, 0.36, 0], [s * 0.2, 0.46, 0.04], 0.06, 0.01, '#ff86a6', 6); });
    tub(hd, [0, 0.38, 0], [0, 0.4, 0], 0.38, 0.38, hat, 14, { cap: 1 }); ell(hd, 0, 0.48, 0, 0.19, 0.14, 0.17, hat, 10, 5); tub(hd, [0, 0.42, 0], [0, 0.46, 0], 0.195, 0.195, '#c4121c', 12); }
  function pig(shirt, hat, legs) { return person({ shirt: shirt, legs: legs || '#2a3a5a', skin: '#ff9ab4', hand: '#ff9ab4', boot: '#5a3a1a', headFn: function (hd) { pigHead(hd, hat); } }); }
  var BAND = null; function band() { if (BAND) return BAND; BAND = [pig('#c4121c', '#5a3a1a'), pig('#f1e7d0', '#2a1a10', '#3a2a5a'), pig('#12040a', '#8a6a3a', '#2a2a2e')]; return BAND; }
  /* meshes: guitar, banjo, pint, the stage itself */
  var MS = null; function meshes() { if (MS) return MS; MS = {};
    function guitar(body, banjo) { var m = new R3.Mesh(); if (banjo) { tub(m, [0, 0, -0.03], [0, 0, 0.03], 0.17, 0.17, '#c8a060', 14, { cap: 1, cap0: 1 }); tub(m, [0, 0, 0.031], [0, 0, 0.034], 0.15, 0.15, '#f1e7d0', 14, { cap: 1 }); }
      else { ell(m, 0, 0, 0, 0.2, 0.17, 0.05, body, 12, 6); ell(m, 0.17, 0.02, 0, 0.14, 0.12, 0.05, body, 10, 5); tub(m, [-0.02, 0, 0.045], [-0.02, 0, 0.05], 0.045, 0.045, '#12040a', 10, { cap: 1 }); }
      tub(m, [0.12, 0, 0.02], [0.72, 0, 0.02], 0.022, 0.02, '#3a2416', 6); boxC(m, 0.72, -0.035, 0.0, 0.86, 0.035, 0.035, '#2a1a10'); for (var s = 0; s < 4; s++) tub(m, [-0.05, -0.02 + s * 0.013, 0.055], [0.8, -0.02 + s * 0.013, 0.045], 0.002, 0.002, '#e8e8f0', 3); return m.upload(); }
    MS.gtr = guitar('#8a1a10'); MS.banjo = guitar(null, 1);
    var pt = new R3.Mesh(); tub(pt, [0, -0.04, 0], [0, 0.12, 0], 0.045, 0.052, '#d8901a', 8, { cap: 1, cap0: 1 }); tub(pt, [0, 0.12, 0], [0, 0.15, 0], 0.053, 0.053, '#f6f0e0', 8, { cap: 1 }); MS.pint = pt.upload();
    var st = new R3.Mesh(), gl = new R3.Mesh(), w = W, X = X0;
    boxC(st, X, 0, Z0, w - 0.05, SY, Z1, '#0c0a0c'); boxC(st, X - 0.02, SY - 0.04, Z0 - 0.02, w - 0.05, SY, Z1 + 0.02, '#1a1418'); for (var k = 0; k < 3; k++) boxC(st, X - 0.35 - k * 0.0, 0, Z0 + 0.4 + k * 0.0, X, SY * (k + 1) / 4, Z0 + 1.4, '#141014'); // steps
    tub(gl, [X - 0.02, SY + 0.01, Z0], [X - 0.02, SY + 0.01, Z1], 0.025, 0.025, '#ff2630', 6); tub(gl, [X, 0.04, Z0 - 0.01], [w, 0.04, Z0 - 0.01], 0.02, 0.02, '#ff2630', 6); tub(gl, [X, 0.04, Z1 + 0.01], [w, 0.04, Z1 + 0.01], 0.02, 0.02, '#ff2630', 6);
    // speaker stacks at the front corners, amps behind the guitars
    [[X + 0.5, Z0 + 0.5], [X + 0.5, Z1 - 0.5]].forEach(function (q) { for (var k = 0; k < 2; k++) { var y0 = SY + k * 0.95; boxC(st, q[0] - 0.45, y0, q[1] - 0.42, q[0] + 0.45, y0 + 0.92, q[1] + 0.42, '#141216'); [0.28, 0.66].forEach(function (yy) { tub(st, [q[0] - 0.455, y0 + yy, q[1]], [q[0] - 0.46, y0 + yy, q[1]], 0.16, 0.16, '#2a2a30', 12, { cap: 1 }); tub(st, [q[0] - 0.46, y0 + yy, q[1]], [q[0] - 0.47, y0 + yy, q[1]], 0.06, 0.06, '#5a5a64', 8, { cap: 1 }); }); } });
    [[w - 1.0, 8.2], [w - 1.0, 12.8]].forEach(function (q) { boxC(st, q[0] - 0.3, SY, q[1] - 0.45, q[0] + 0.3, SY + 0.75, q[1] + 0.45, '#1a1418'); boxC(st, q[0] - 0.31, SY + 0.12, q[1] - 0.4, q[0] - 0.3, SY + 0.55, q[1] + 0.4, '#3a3036'); boxC(gl, q[0] - 0.32, SY + 0.62, q[1] - 0.3, q[0] - 0.31, SY + 0.68, q[1] + 0.3, '#ffb030'); });
    // the drum kit (behind, in the middle)
    var dx = w - 1.9, dz = 10.5; tub(st, [dx - 0.25, SY + 0.32, dz], [dx - 0.6, SY + 0.32, dz], 0.32, 0.32, '#c4121c', 16, { cap: 1, cap0: 1 }); tub(st, [dx - 0.605, SY + 0.32, dz], [dx - 0.61, SY + 0.32, dz], 0.29, 0.29, '#f1e7d0', 16, { cap: 1 });
    [[dx - 0.75, dz - 0.45, 0.62, 0.17], [dx - 0.7, dz + 0.42, 0.55, 0.2], [dx - 0.85, dz - 0.15, 0.82, 0.14], [dx - 0.85, dz + 0.18, 0.82, 0.14]].forEach(function (q) { tub(st, [q[0], SY, q[1]], [q[0], SY + q[2] - 0.1, q[1]], 0.012, 0.012, '#8a8a90', 4); tub(st, [q[0], SY + q[2] - 0.1, q[1]], [q[0], SY + q[2], q[1]], q[3], q[3], '#c4121c', 12, { cap: 1 }); tub(st, [q[0], SY + q[2], q[1]], [q[0], SY + q[2] + 0.005, q[1]], q[3] * 0.95, q[3] * 0.95, '#f1e7d0', 12, { cap: 1 }); });
    [[dx - 0.95, dz - 0.7, 1.15], [dx - 0.95, dz + 0.75, 1.25], [dx - 0.4, dz - 0.85, 1.35]].forEach(function (q) { tub(st, [q[0], SY, q[1]], [q[0], SY + q[2], q[1]], 0.012, 0.012, '#8a8a90', 4); tub(st, [q[0], SY + q[2], q[1]], [q[0], SY + q[2] + 0.01, q[1]], 0.24, 0.24, '#d8b040', 14, { cap: 1, cap0: 1 }); });
    tub(st, [dx, SY, dz], [dx, SY + 0.5, dz], 0.03, 0.03, '#8a8a90', 4); tub(st, [dx, SY + 0.5, dz], [dx, SY + 0.56, dz], 0.18, 0.18, '#12040a', 10, { cap: 1 }); MS.drum = { x: dx, z: dz };
    // mic stands
    [[w - 3.0, 8.5], [w - 3.0, 12.5]].forEach(function (q) { tub(st, [q[0] - 0.25, SY, q[1]], [q[0] - 0.25, SY + 1.5, q[1]], 0.012, 0.012, '#8a8a90', 4); tub(st, [q[0] - 0.25, SY, q[1]], [q[0] - 0.25, SY + 0.02, q[1]], 0.16, 0.16, '#2a2a2e', 10, { cap: 1 }); tub(st, [q[0] - 0.25, SY + 1.5, q[1]], [q[0] - 0.45, SY + 1.56, q[1]], 0.01, 0.01, '#8a8a90', 4); ell(st, q[0] - 0.48, SY + 1.57, q[1], 0.04, 0.03, 0.03, '#3a3a40', 6, 3); });
    // the lighting truss over the stage and its cans
    var ty = 4.4; [[X + 0.2, Z0], [X + 0.2, Z1], [w - 0.2, Z0], [w - 0.2, Z1]].forEach(function (q) { tub(st, [q[0], SY, q[1]], [q[0], ty, q[1]], 0.05, 0.05, '#3a3a40', 6); });
    [[X + 0.2, Z0, X + 0.2, Z1], [w - 0.2, Z0, w - 0.2, Z1], [X + 0.2, Z0, w - 0.2, Z0], [X + 0.2, Z1, w - 0.2, Z1]].forEach(function (q) { [ty, ty - 0.3].forEach(function (yy) { tub(st, [q[0], yy, q[1]], [q[2], yy, q[3]], 0.035, 0.035, '#5a5a64', 6); }); });
    MS.cans = []; for (var c = 0; c < 6; c++) { var cz = Z0 + 0.8 + c * (Z1 - Z0 - 1.6) / 5, cx = X + 0.2; tub(st, [cx, ty - 0.35, cz], [cx - 0.05, ty - 0.6, cz], 0.1, 0.12, '#12040a', 8, { cap: 1 }); MS.cans.push([cx - 0.06, ty - 0.62, cz, ['#ff2630', '#ff3aa0', '#ffb030', '#c04aff', '#ff2630', '#4adfff'][c]]); }
    // the dance floor tiles (each its own little mesh so it can light up)
    MS.tiles = []; var fx0 = 11.2, fz0 = 7.6, ts = 0.9; for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) { var t = new R3.Mesh(), x0 = fx0 + i * ts, z0 = fz0 + j * ts; t.quad([x0 + 0.03, 0.02, z0 + 0.03], [x0 + 0.03, 0.02, z0 + ts - 0.03], [x0 + ts - 0.03, 0.02, z0 + ts - 0.03], [x0 + ts - 0.03, 0.02, z0 + 0.03], UV1, TL('white'), [1, 1, 1], [0, 1, 0]); MS.tiles.push({ m: t.upload(), i: i, j: j }); }
    var fl = new R3.Mesh(); fl.quad([fx0 - 0.05, 0.015, fz0 - 0.05], [fx0 - 0.05, 0.015, fz0 + 5 * ts + 0.05], [fx0 + 5 * ts + 0.05, 0.015, fz0 + 5 * ts + 0.05], [fx0 + 5 * ts + 0.05, 0.015, fz0 - 0.05], UV1, TL('white'), [0.03, 0.02, 0.03], [0, 1, 0]); MS.floor = fl.upload(); MS.fl = [fx0, fz0, ts];
    // the mirror ball
    var mb = new R3.Mesh(); ell(mb, 0, 0, 0, 0.32, 0.32, 0.32, '#c8ccd8', 12, 8); for (var k = 0; k < 40; k++) { var a = k * 2.4, b = Math.acos(1 - 2 * (k + 0.5) / 40); ell(mb, Math.cos(a) * Math.sin(b) * 0.32, Math.cos(b) * 0.32, Math.sin(a) * Math.sin(b) * 0.32, 0.035, 0.035, 0.035, '#ffffff', 4, 2); } MS.ball = mb.upload();
    var sp = new R3.Mesh(); for (var k = 0; k < 8; k++) { var a0 = k / 8 * 6.283, a1 = (k + 1) / 8 * 6.283; sp.quad([0, 0, 0], [Math.cos(a1) * 0.16, 0, Math.sin(a1) * 0.16], [Math.cos(a0) * 0.16, 0, Math.sin(a0) * 0.16], [0, 0, 0], UV1, TL('white'), [1, 1, 1], [0, 1, 0]); } MS.spot = sp.upload();
    var cone = new R3.Mesh(); tub(cone, [0, 0, 0], [0, -1, 0], 0.03, 0.17, '#ffffff', 14); MS.cone = cone.upload();
    MS.st = st.upload(); MS.gl = gl.upload();
    // the backdrop: BROTHERS LOAD LIVE in neon on the wall behind the stage
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; var g = cv.getContext('2d'); g.fillStyle = '#060305'; g.fillRect(0, 0, 1024, 512);
    function neon(draw, col, core, wd) { g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = 30; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = wd * 2.2; g.globalAlpha = 0.6; draw(); g.globalAlpha = 1; g.shadowBlur = 12; g.lineWidth = wd; draw(); g.shadowBlur = 0; g.strokeStyle = core; g.lineWidth = wd * 0.4; draw(); g.restore(); }
    function T(s, x, y, f) { return function () { g.font = f; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.strokeText(s, x, y); }; }
    neon(T('BROTHERS', 512, 170, 'bold 150px Georgia, "Times New Roman", serif'), '#ffb030', '#fff4dc', 6); neon(T('LOAD', 512, 330, 'bold 170px Georgia, "Times New Roman", serif'), '#ff2630', '#ffe0e4', 7);
    neon(T('LIVE AT TB\'S', 512, 440, 'italic bold 70px "Archivo Narrow", Impact, sans-serif'), '#ff3aa0', '#fff0f6', 4);
    neon(function () { g.strokeRect(30, 26, 964, 460); }, '#ff2630', '#ffd6dc', 4); [[110, 250], [914, 250]].forEach(function (p) { neon(function () { g.beginPath(); for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 22 : 54; g.lineTo(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r); } g.closePath(); g.stroke(); }, '#ffb030', '#fff4dc', 4); });
    MS.tex = R3.texture(cv, true); var bd = new R3.Mesh(), bh = 2.5, bw = bh * 2, bz = (Z0 + Z1) / 2; bd.quad([w - 0.06, SY + 1.2, bz - bw / 2], [w - 0.06, SY + 1.2, bz + bw / 2], [w - 0.06, SY + 1.2 + bh, bz + bw / 2], [w - 0.06, SY + 1.2 + bh, bz - bw / 2], [0, 1, 1, 1, 1, 0, 0, 0], [0, 0, 1, 1], [0.5, 0.5, 0.5], [-1, 0, 0]); MS.bd = bd.upload();
    return MS; }
  /* the stage, the gimps' spots and the room's new keep-out boxes */
  var rm = roomMesh; roomMesh = function (id) { var RM = rm.apply(this, arguments); if (id === 'tb' && RM && RM.w === W && !RM.stage219) { RM.stage219 = 1; RM.boxes.push([X0 - 0.35, Z0, W, Z1], [13.6, 10.3, 14.0, 10.7], [15.4, 12.6, 15.8, 13.0]); } return RM; };
  /* the lights: darker and redder, the stage lights doing the work */
  var sc = R3.scene; R3.scene = function (o) { if (o && down()) { var t = G.t, b = 0.75 + 0.25 * Math.abs(Math.sin(t * Math.PI * 140 / 60)); o.amb = [0.3, 0.22, 0.25];
      o.lights = [{ x: W - 3, y: 3.6, z: 8.5, r: 9, c: [1, 0.18, 0.22], k: 1.3 * b }, { x: W - 3, y: 3.6, z: 12.5, r: 9, c: [1, 0.5, 0.15], k: 1.2 * b }, { x: 13.5, y: 3.8, z: 11, r: 8, c: [0.8, 0.3, 1], k: 0.8 }, { x: W / 2, y: 3.6, z: D - 3, r: 9, c: [1, 0.7, 0.5], k: 0.9 }, { x: 5, y: 3.4, z: 5, r: 10, c: [1, 0.4, 0.4], k: 0.8 }]; }
    return sc.apply(this, arguments); };
  /* drawing it all */
  function seatQ(rig) { var Q = pose0(); poseSit(Q); Q.y = -(rig.D.lu + rig.D.ll); Q.kn[0] = Q.kn[1] = 1.5; Q.hip[0] = Q.hip[1] = 1.45; return Q; }
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); if (!down()) return; var S = meshes(), t = G.t, bt = t * 140 / 60, bph = bt % 1, hit = Math.pow(1 - bph, 3), w = W;
    R3.draw(S.st, ATT); R3.draw(S.gl, ATT, { lit: false }); R3.draw(S.bd, S.tex, { lit: false, offset: 2 }); R3.draw(S.floor, ATT, { lit: false, offset: 1 });
    S.tiles.forEach(function (q) { var on = hash2(q.i, q.j, Math.floor(bt)) > 0.55, c = [[1, 0.15, 0.2], [1, 0.25, 0.65], [1, 0.65, 0.15], [0.7, 0.25, 1]][(q.i + q.j + Math.floor(bt / 2)) % 4], k = on ? 0.55 + 0.45 * hit : 0.08; R3.draw(q.m, ATT, { lit: false, offset: 2, tint: [c[0] * k, c[1] * k, c[2] * k] }); });
    // the beams from the cans, swinging
    S.cans.forEach(function (c, i) { var sw = Math.sin(t * 0.9 + i * 1.3) * 0.5, tl = Math.cos(t * 0.7 + i) * 0.25, col = rgb01(c[3]); R3.draw(S.cone, ATT, { m: MD(c[0], c[1], c[2], -Math.PI / 2 + sw * 0.6, 0.3 + tl, 0, 3.6), lit: false, add: true, alpha: 0.07 + 0.06 * hit, tint: col }); });
    // the mirror ball and its spots
    var bx = 13.4, by = 4.4, bz = 9.9; R3.draw(S.ball, ATT, { m: MD(bx, by, bz, t * 0.8, 0, 0) }); for (var k = 0; k < 14; k++) { var a = t * 0.8 + k * 2.39, r = 1.2 + (k * 1.7) % 4.2; R3.draw(S.spot, ATT, { m: MD(bx + Math.cos(a) * r, 0.03, bz + Math.sin(a) * r, 0, 0, 0), lit: false, add: true, alpha: 0.5, tint: k % 3 ? [1, 0.85, 0.9] : [1, 0.4, 0.5] }); }
    // Brothers Load
    var B = band(), yaw = -Math.PI / 2; [[0, w - 2.6, 8.5, S.gtr], [1, w - 2.6, 12.5, S.banjo]].forEach(function (q, n) { var R = B[q[0]], Q = pose0(), st = Math.sin(bt * Math.PI * 2 + n), nod = Math.max(0, Math.sin(bt * Math.PI * 2)) * 0.18;
        Q.sh[1] = [0.55 + 0.22 * st, 0.45, 0.2]; Q.el[1] = 1.45; Q.sh[0] = [1.05, -0.6, -0.3]; Q.el[0] = 1.1; Q.hp = -nod; Q.lean = 0.05; Q.y = -0.02 * Math.abs(st); Q.kn[n] = 0.15 * Math.max(0, Math.sin(bt * Math.PI)); Q.hip[n] = Q.kn[n] * 0.6;
        drawRig(R, q[1], SY, q[2], yaw, Q, { noShadow: 1 }); R3.draw(q[3], ATT, { m: MM(MD(q[1], SY + 1.02, q[2], yaw, 0, 0), MD(0.05, 0, 0.2, 0, 0, 0.45)) }); });
    var Rd = B[2], Qd = seatQ(Rd), a1 = Math.sin(bt * Math.PI * 2), a2 = Math.sin(bt * Math.PI * 2 + Math.PI); Qd.sh[0] = [1.0 + 0.35 * a1, -0.25, 0]; Qd.sh[1] = [1.0 + 0.35 * a2, -0.25, 0]; Qd.el[0] = Qd.el[1] = 0.9; Qd.hp = -Math.max(0, a1) * 0.15; Qd.kn[0] = 1.5 - hit * 0.3;
    drawRig(Rd, S.drum.x, SY + 0.56, S.drum.z, yaw, Qd, { noShadow: 1 });
    // TB's boys, getting drunk
    var gimp = RIGS.gimp, butch = RIGS.butcher, push = RIGS.pusher; if (gimp) { var Q1 = seatQ(gimp), sip = Math.max(0, Math.sin(t * 0.6)); Q1.sh[1] = [0.6 + 1.6 * sip, 0.2, 0]; Q1.el[1] = 1.2 + 0.6 * sip; Q1.hp = -0.35 * sip + 0.1 * Math.sin(t * 1.3); Q1.roll = 0.06 * Math.sin(t * 0.8);
        drawRig(gimp, 9.8, 0.78, D - 3.55, 0, Q1, { noShadow: 1, held: S.pint, heldP: -Math.PI / 2 });
        var Q2 = pose0(), sw = Math.sin(bt * Math.PI); Q2.sh[0] = [2.6 + 0.3 * sw, 0.3, 0]; Q2.sh[1] = [2.4 - 0.3 * sw, 0.3, 0]; Q2.el[0] = Q2.el[1] = 0.4; Q2.roll = 0.18 * sw; Q2.lean = 0.12 * Math.sin(t * 0.5); Q2.hip[0] = 0.3 * Math.max(0, sw); Q2.kn[0] = Q2.hip[0] * 1.2; Q2.hy = 0.3 * Math.sin(bt * Math.PI * 0.5);
        drawRig(gimp, 13.8, 0, 10.5, Math.PI / 2 + 0.4 * Math.sin(t * 0.4), Q2, { noShadow: 1 }); }
    if (butch) { var Q3 = seatQ(butch); Q3.lean = 0.95; Q3.hp = 0.5; Q3.sh[0] = [1.5, 0.4, 0]; Q3.sh[1] = [1.5, 0.4, 0]; Q3.el[0] = Q3.el[1] = 1.8; Q3.y -= 0.05; drawRig(butch, 5.7, 0.5, 3.6, Math.PI / 2, Q3, { noShadow: 1 }); }
    if (push) { var Q4 = pose0(), nd = Math.max(0, Math.sin(bt * Math.PI * 2)); Q4.hp = -0.25 * nd; Q4.sh[1] = [1.1, 0.25, 0]; Q4.el[1] = 1.6; Q4.lean = 0.04; Q4.roll = 0.05 * Math.sin(t * 0.7); drawRig(push, 15.6, 0, 12.8, Math.PI / 2, Q4, { noShadow: 1, held: S.pint, heldP: -Math.PI / 2 }); } };
})();
/* ---- update 219 (his ask: "have an option for mouse and keyboard aswell toggleable in the settings"): Options has
   MOUSE AND KEYBOARD: ON / OFF. When it is on, click the game and the mouse is captured: moving it looks round (in
   first person and third, on foot and in cars), the left button shoots (or hits) and the right button aims. Esc lets the
   mouse go (and pauses, as before); click the game again to carry on. It is remembered. Mouse speed has its own row. ---- */
(function () {
  var ML = { on: false, sens: 1 }; try { ML.on = localStorage.getItem('ccn-mouse') === '1'; ML.sens = +localStorage.getItem('ccn-msens') || 1; } catch (e) {}
  window.ML219 = ML;
  function cv() { return document.getElementById('c') || document.querySelector('canvas'); }
  function live() { return ML.on && window.G && G.mode === 'play' && P && !KIT.menuOpen() && !G.phone && !G.spray && !G.cut && !window.DIR198 && !(window.SB198 && SB198.on) && !G.bigMap; }
  function locked() { return document.pointerLockElement === cv(); }
  document.addEventListener('mousedown', function (e) { if (!live()) return; var c = cv(); if (!locked()) { if (e.target === c) { try { c.requestPointerLock(); } catch (x) {} } return; }
    var code = e.button === 2 ? 'KeyQ' : e.button === 0 ? (P.state === 'car' && !P.aim ? null : 'KeyC') : null; if (!code) return; e.preventDefault(); window.dispatchEvent(new KeyboardEvent('keydown', { code: code, key: code === 'KeyQ' ? 'q' : 'c' })); }, true);
  document.addEventListener('mouseup', function (e) { if (!locked()) return; var code = e.button === 2 ? 'KeyQ' : e.button === 0 ? 'KeyC' : null; if (code) window.dispatchEvent(new KeyboardEvent('keyup', { code: code, key: code === 'KeyQ' ? 'q' : 'c' })); }, true);
  document.addEventListener('contextmenu', function (e) { if (ML.on && locked()) e.preventDefault(); }, true);
  document.addEventListener('mousemove', function (e) { if (!locked() || !live()) return; var k = 0.0024 * ML.sens; CAM.yaw -= (e.movementX || 0) * k; CAM.pit = clamp(CAM.pit - (e.movementY || 0) * k, -1.1, 0.7); CAM.free = Math.max(CAM.free || 0, 1.2); });
  setInterval(function () { if (locked() && !live()) { try { document.exitPointerLock(); } catch (e) {} } }, 200);
  function save() { try { localStorage.setItem('ccn-mouse', ML.on ? '1' : '0'); localStorage.setItem('ccn-msens', String(ML.sens)); } catch (e) {} }
  var om = optsMenu; optsMenu = function () { var km = KIT.menu; KIT.menu = function (o) { KIT.menu = km; if (o && o.title === 'Options' && o.items) { var at = o.items.length - 1;
        o.items.splice(at, 0, { label: 'MOUSE AND KEYBOARD: ' + (ML.on ? 'ON' : 'OFF'), fn: function () { ML.on = !ML.on; save(); if (!ML.on && locked()) document.exitPointerLock(); if (ML.on) toast('Click the game to use the mouse. Esc lets it go.'); optsMenu(); } },
          { label: 'MOUSE SPEED: ' + ML.sens.toFixed(1), fn: function () { ML.sens = ML.sens >= 2.4 ? 0.4 : Math.round((ML.sens + 0.2) * 10) / 10; save(); optsMenu(); } },
          { label: 'FIRST PERSON: ' + (window.FP213 && FP213() ? 'ON' : 'OFF'), fn: function () { if (window.FPTOG213) FPTOG213(); optsMenu(); } }); }
      return km.apply(this, arguments); }; try { return om.apply(this, arguments); } finally { KIT.menu = km; } };
})();
/* ---- the camera and the fences: the bits of fence (and anything else you can knock over) no longer pull the camera in
   when you drive through them ---- */
(function () { var rb = rayBlock; rayBlock = function (ax, ay, az, bx, by, bz) { if (G.interior) return rb.apply(this, arguments); var hid = [], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), st = Math.max(1, Math.ceil(L / 8));
    for (var s = 0; s <= st; s++) near(SOLID, ax + dx * s / st, az + dz * s / st, 4).forEach(function (b) { if (b.o && (b.o.kp || b.o.kind) && hid.indexOf(b) < 0) hid.push(b); });
    hid.forEach(function (b) { b.__k0 = b.x0; b.__k1 = b.x1; b.x0 = 1e9; b.x1 = 1e9 + 1; }); try { return rb.apply(this, arguments); } finally { hid.forEach(function (b) { b.x0 = b.__k0; b.x1 = b.__k1; }); } }; })();
/* ---- update 219 (his ask: "the neon bars need to trace the bottom of the car and loop over the tires, not dragging along
   the road and going through tires"): the underglow tubes run along the bottom edge of the body on both sides, arch up
   and over each wheel following the wheel arch, and cross under the front and back bumpers. Bikes keep a short pair
   under the frame. The light it throws on the road is the same. ---- */
(function () { var TB = {};
  neonMesh = function (type, hex) { var key = type + ':' + hex; if (TB[key]) return TB[key]; var t = VT[type], lo = t && LOFT[t.body], m = new R3.Mesh(), r = 0.022;
    if (!t || t.cls !== 'car' || !lo) { var L0 = (t ? t.len : 2) / 2 - 0.3; [-0.12, 0.12].forEach(function (x) { tub(m, [x, 0.22, -L0], [x, 0.22, L0], r, r, hex, 6, { cap: 1, cap0: 1 }); }); return (TB[key] = m.upload()); }
    var L = t.len / 2, Wd = t.wid / 2, low = lo.low, y = low - 0.012, cy = 0.36, R = 0.57, st = lo.st, zf = st[0][0] * L - 0.1, zb = st[st.length - 1][0] * L + 0.1, ax = [L * 0.66, -L * 0.66]; if (lo.cab) ax = [L * 0.66, -L * 0.15, -L * 0.66];
    var dz = Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy))), f0 = Math.asin(clamp((y - cy) / R, -1, 1)), pts = [[zf, y]];
    ax.sort(function (a, b) { return b - a; }).forEach(function (a) { pts.push([a + dz, y]); for (var k = 1; k < 14; k++) { var ph = f0 + (Math.PI - 2 * f0) * k / 14; pts.push([a + R * Math.cos(ph), cy + R * Math.sin(ph)]); } pts.push([a - dz, y]); }); pts.push([zb, y]);
    [-1, 1].forEach(function (s) { var x = s * (Wd + 0.012); for (var i = 0; i < pts.length - 1; i++) tub(m, [x, pts[i][1], pts[i][0]], [x, pts[i + 1][1], pts[i + 1][0]], r, r, hex, 6, { cap: 1 }); });
    [zf, zb].forEach(function (z) { tub(m, [-(Wd + 0.012), y, z], [Wd + 0.012, y, z], r, r, hex, 6, { cap: 1, cap0: 1 }); });
    return (TB[key] = m.upload()); }; })();
/* ---- update 219 (his asks): "the customs shop, theres a lot of flickering in there, and the cutscene needs a garage
   door that opens and you drive in to the garage, because currently the car is driving through the door"
   - Cream Customs has a real garage door on its front: a steel roller shutter in a hazard-striped frame, with the dark
     workshop behind it. When you pull in it rolls up, the car drives in through it into the dark, and the screen goes
     black inside. Driving out, it is already up, the car comes out and it rolls back down behind you.
   - Inside the workshop the picture is drawn with its own close-range depth, so the turntable, the floor lines, the
     signs and the tool chests no longer flicker. ---- */
(function () {
  var GM = null; function gm() { if (GM) return GM; var f = new R3.Mesh(), sl = new R3.Mesh(), dk = new R3.Mesh(), Wd = 1.75, H = 2.75;
    for (var k = 0; k < 8; k++) { var y0 = k * H / 8, y1 = (k + 1) * H / 8; [-1, 1].forEach(function (s) { boxC(f, s * (Wd + 0.06) - 0.09, y0, -0.02, s * (Wd + 0.06) + 0.09, y1, 0.14, k % 2 ? '#12040a' : '#ffd23a'); }); }
    for (var k2 = 0; k2 < 10; k2++) { var x0 = -Wd - 0.15 + k2 * (2 * Wd + 0.3) / 10; boxC(f, x0, H, -0.02, x0 + (2 * Wd + 0.3) / 10, H + 0.2, 0.14, k2 % 2 ? '#12040a' : '#ffd23a'); }
    boxC(f, -Wd, H - 0.02, 0.02, Wd, H + 0.02, 0.3, '#3a3a40'); tub(f, [-Wd, H - 0.2, 0.2], [Wd, H - 0.2, 0.2], 0.17, 0.17, '#4a4a52', 12, { cap: 1, cap0: 1 }); // the drum
    boxC(sl, -Wd, 0, 0, Wd, 0.135, 0.04, '#7a7a80'); boxC(sl, -Wd, 0.125, 0.035, Wd, 0.137, 0.05, '#5a5a60');
    dk.quad([Wd, 0, 0], [-Wd, 0, 0], [-Wd, H, 0], [Wd, H, 0], UV1, TL('white'), [0.02, 0.015, 0.02], [0, 0, 1]);
    return (GM = { f: f.upload(), sl: sl.upload(), dk: dk.upload(), Wd: Wd, H: H }); }
  var OPEN = 0, OUTT = 0; function want() { var B = window.BAY200 && BAY200(); if (!B) { if (OUTT > 0) return 1; return 0; } if (B.ph === 'in') return 1; if (B.ph === 'out') { OUTT = 2.4; return 1; } return 0; }
  var df = drawFx; drawFx = function () { df.apply(this, arguments); if (G.interior || !window.SHOPS || !SHOPS.custom) return; var D = doorOf(SHOPS.custom.b); if (!D || dist2(D.x, D.z, CAM.x, CAM.z) > 120 * 120) return;
    var dt = Math.min(0.1, G.dtLast || 0.016); OUTT = Math.max(0, OUTT - dt); var w = want(); OPEN += ((w ? 1 : 0) - OPEN) * Math.min(1, dt * (w ? 2.4 : 1.6)); if (Math.abs(OPEN) < 0.002) OPEN = 0;
    var M = gm(), nx = Math.sin(D.a), nz = Math.cos(D.a), fx = D.x - nx * 1.2, fz = D.z - nz * 1.2, y = groundY(D.x, D.z), Mf = MD(fx + nx * 0.02, y, fz + nz * 0.02, D.a, 0, 0);
    if (!GAR) R3.draw(M.dk, ATT, { m: Mf, lit: false, offset: 3 }); R3.draw(M.f, ATT, { m: Mf });
    var up = OPEN * M.H, n = Math.ceil((M.H - up) / 0.135); for (var k = 0; k < n; k++) { var sy = up + k * 0.135; if (sy > M.H - 0.02) break; R3.draw(M.sl, ATT, { m: MM(Mf, MD(0, sy, 0.03, 0, 0, 0)) }); } };
  var st = stepCamera; stepCamera = function (dt) { G.dtLast = dt; return st.apply(this, arguments); };
  /* update 236 (his report: "the garage door opens but its a wall behind it and you just drive in to a wall, instead of
     a garage"): there is a real workshop behind the door now. The doorway is a window into it: a 9m deep garage, lit,
     with a painted floor and bay lines, tool racks and tyre stacks on the walls, strip lights, a car lift, and the big
     glowing CREAM CUSTOMS sign on the back wall. It is drawn straight after the town, so the car (and you) drive into it
     and are seen inside it, and the shop's front wall still hides it everywhere but through the doorway. */
  var GAR = null; function garMesh() { if (GAR) return GAR; var m = new R3.Mesh(), g = new R3.Mesh(), p = new R3.Mesh(), W = 4.6, H = 4.2, D = 9.5, Wd = gm().Wd, Hd = gm().H;
    function q(mm, a, b, c, d, hex, k) { mm.quad(a, b, c, d, UV1, TL('white'), C(hex, k || 1), [0, 1, 0]); }
    q(m, [-W, 0.005, 0], [W, 0.005, 0], [W, 0.005, -D], [-W, 0.005, -D], '#3a3a40'); for (var z = -1; z > -D; z -= 1.5) q(m, [-W, 0.01, z], [W, 0.01, z], [W, 0.01, z - 0.04], [-W, 0.01, z - 0.04], '#2e2e34');
    [-1.9, 1.9].forEach(function (x) { q(m, [x - 0.06, 0.012, -0.3], [x + 0.06, 0.012, -0.3], [x + 0.06, 0.012, -D + 0.6], [x - 0.06, 0.012, -D + 0.6], '#ffd23a', 1.4); });
    for (var k = 0; k < 4; k++) q(m, [-0.5, 0.012, -2.2 - k * 1.6], [0.5, 0.012, -2.2 - k * 1.6], [0.5, 0.012, -2.5 - k * 1.6], [-0.5, 0.012, -2.5 - k * 1.6], '#ffd23a', 1.4);
    q(m, [-W, 0, -D], [-W, H, -D], [W, H, -D], [W, 0, -D], '#4a4448', 0.9); q(m, [-W, 0, 0], [-W, H, 0], [-W, H, -D], [-W, 0, -D], '#3e383c', 0.8); q(m, [W, 0, -D], [W, H, -D], [W, H, 0], [W, 0, 0], '#3e383c', 0.8); q(m, [-W, H, 0], [W, H, 0], [W, H, -D], [-W, H, -D], '#26262a', 0.7);
    [[-W, 1], [W, -1]].forEach(function (sd) { var x = sd[0]; q(m, [x + sd[1] * 0.01, 0, -0.2], [x + sd[1] * 0.01, 1.1, -0.2], [x + sd[1] * 0.01, 1.1, -D + 0.2], [x + sd[1] * 0.01, 0, -D + 0.2], '#c4121c', 0.9); q(m, [x + sd[1] * 0.012, 1.1, -0.2], [x + sd[1] * 0.012, 1.18, -0.2], [x + sd[1] * 0.012, 1.18, -D + 0.2], [x + sd[1] * 0.012, 1.1, -D + 0.2], '#ffd23a', 1.2); });
    for (var t = 0; t < 4; t++) { var cz = -2 - t * 2; boxC(m, -W + 0.05, 0, cz - 0.8, -W + 0.75, 1.0, cz + 0.8, '#c4121c'); for (var dr = 0; dr < 4; dr++) boxC(m, -W + 0.75, 0.12 + dr * 0.22, cz - 0.75, -W + 0.77, 0.3 + dr * 0.22, cz + 0.75, '#8a0c12'); }
    for (var h = 0; h < 22; h++) { var hz = -1.2 - h * 0.36, hy = 1.6 + (h % 3) * 0.42; boxC(m, -W + 0.01, hy, hz - 0.03, -W + 0.06, hy + 0.3, hz + 0.03, h % 4 ? '#8a8e96' : '#ffd23a'); }
    for (var s = 0; s < 3; s++) for (var tt = 0; tt < 4; tt++) tub(m, [W - 0.5, 0.18 + tt * 0.36, -2.5 - s * 2.2], [W - 0.5, 0.18 + tt * 0.36 + 0.3, -2.5 - s * 2.2], 0.38, 0.38, '#17161a', 12, { cap: 1, cap0: 1 });
    [[-2.4, -6.5], [2.4, -6.5]].forEach(function (c) { boxC(m, c[0] - 0.18, 0, c[1] - 0.18, c[0] + 0.18, 3.4, c[1] + 0.18, '#ffd23a'); }); boxC(m, -2.4, 3.3, -6.6, 2.4, 3.45, -6.4, '#ffd23a');
    for (var l = 0; l < 3; l++) { var lz = -1.5 - l * 3; boxC(m, -1.6, H - 0.12, lz - 0.14, 1.6, H - 0.04, lz + 0.14, '#2a2a2e'); boxC(g, -1.5, H - 0.16, lz - 0.08, 1.5, H - 0.12, lz + 0.08, '#f4f8ff'); }
    standQ(g, 0, -D + 0.02, 0, 4.2, 2.3, 3.7, TL('sign_custom'), 1.3);
    var dW = Wd, dH = Hd; p.quad([-dW, 0, 0], [dW, 0, 0], [dW, dH, 0], [-dW, dH, 0], UV1, TL('white'), [1, 1, 1], [0, 0, 1]);
    return (GAR = { m: m.upload(), g: g.upload(), p: p.upload() }); }
  var dwg = drawWorld; drawWorld = function (look) { var r = dwg.apply(this, arguments); try { if (!G.interior && window.SHOPS && SHOPS.custom) { var D = doorOf(SHOPS.custom.b); if (D && dist2(D.x, D.z, CAM.x, CAM.z) < 90 * 90 && ((CAM.x - D.x) * Math.sin(D.a) + (CAM.z - D.z) * Math.cos(D.a)) > -1) {
      var Gm = garMesh(), nx = Math.sin(D.a), nz = Math.cos(D.a), y = groundY(D.x, D.z), Mp = MD(D.x - nx * 1.2 + nx * 0.02, y, D.z - nz * 1.2 + nz * 0.02, D.a, 0, 0), Mg = MD(D.x - nx * 1.2, y, D.z - nz * 1.2, D.a, 0, 0);
      R3.draw(Gm.p, ATT, { m: Mp, portal: 1 }); R3.draw(Gm.m, ATT, { m: Mg, lit: false }); R3.draw(Gm.g, ATT, { m: Mg, lit: false }); } } } catch (e) {} return r; };
  var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); var B = window.BAY200 && BAY200(); if (B && B.on) { window.GLNEAR = 0.25; window.GLFAR = 90; } return L; };
})();
/* ---- update 220 (his ask: "you got rid of a bunch of sidewalks again so you will need to redo all of the sidewalks,
   make them raised, dont have any part you can clip through"): along a lot of town streets the strip between the road
   and the shop fronts was yard ground (flat concrete) rather than pavement, so it sat level with the road with no kerb.
   Every such strip in town (the first 5 m back from the road's edge, in the town districts) is pavement now: raised
   15 cm, cut along the road with the kerb stone, with a face down to the yard behind it where there is one. ---- */
(function () { var TOWN = /^(downtown|redlight|cafe|labs|industrial|docks|site|suburb)$/, n = 0;
  for (var j = 1; j < MH - 1; j++) for (var i = 1; i < MW - 1; i++) { var id = j * MW + i; if (KM[id] !== K_YARD) continue; var x = i * CT + CT / 2, z = j * CT + CT / 2, d = dAt(x, z); if (!TOWN.test(d.style || d.id || '')) continue;
    var near = false; for (var q = -1; q <= 1 && !near; q++) for (var r = -1; r <= 1; r++) { var k2 = KM[(j + q) * MW + i + r]; if (k2 === K_ROAD || k2 === K_PAVE) { near = true; break; } } if (!near) continue;
    if (roadFU(x, z) > 6.5) continue; KM[id] = K_PAVE; n++; }
  window.PAVE220 = n; })();

/* ---- update 220: the kerb, done properly for everyone and everything
   - People in the street find the kerb with their feet the way you do: standing or walking half on it, the body sits on
     the lower foot and the other leg bends at the hip and knee up onto the step.
   - Cars ride up onto the pavement on the wheels that are on it: a wheel on the kerb lifts its corner 15 cm, so a car
     with two wheels up leans, one fully on it sits level on top, and nothing sinks into the stone. It eases up and down
     over the edge instead of jumping. ---- */
(function () {
  var CUR = null; var dpd = drawPed; drawPed = function (p) { CUR = p; try { return dpd.apply(this, arguments); } finally { CUR = null; } };
  var dps = drawPerson; drawPerson = function (rig, x, y, z, yaw, Q, o) { var p = CUR; CUR = null;
    if (p && Q && !p.dead && !(p.downT > 0) && !p.sitting && !p.inVeh && !G.interior && dist2(x, z, CAM.x, CAM.z) < 30 * 30) { try {
      var R = typeof rig === 'string' ? rigOf(rig) : rig, L = (R && R.D ? (R.D.lu + R.D.ll) / 2 : 0.33) * (o && o.sc || 1), c = Math.cos(yaw), s = Math.sin(yaw), g = [];
      for (var k = 0; k < 2; k++) { var side = (k ? -0.105 : 0.105) * (o && o.sc || 1), fw = L * Math.sin(Q.hip[k]) + L * Math.sin(Q.hip[k] - Q.kn[k]), fx = x + c * side + s * fw, fz = z - s * side + c * fw; g.push(standY(fx, fz, y + 0.45)); }
      var lo = Math.min(g[0], g[1]), hi = Math.max(g[0], g[1]);
      if (hi - lo > 0.015 && hi - lo < 0.5) { var drop = y - lo; if (drop > 0.01 && drop < 0.5) { Q.y = (Q.y || 0) - drop; }
        for (var k2 = 0; k2 < 2; k2++) { var d = g[k2] - lo; if (d < 0.015) continue; d = Math.min(d, 0.45); var th = Math.acos(clamp(1 - d / (2 * L), -1, 1)); Q.hip[k2] += th; Q.kn[k2] += th * 2; } } } catch (e) {} }
    return dps.apply(this, arguments); };
  function kerbUnder(v) { var t = v.t; if (!t || G.interior) return null; var cl = t.cls; if (cl !== 'car' && cl !== 'bike' && cl !== 'board') return null; if (v.air || v.ground === 0) return null;
    var c = Math.cos(v.a), s = Math.sin(v.a), Lf = (t.len || 4) / 2 * 0.66, Wd = cl === 'car' ? (t.wid || 1.8) / 2 * 0.86 : 0, pts = cl === 'car' ? [[Wd, Lf], [-Wd, Lf], [Wd, -Lf], [-Wd, -Lf]] : [[0, Lf], [0, -Lf]], r = [];
    pts.forEach(function (q) { var x = v.x + q[0] * c + q[1] * s, z = v.z - q[0] * s + q[1] * c; r.push(raisedPt(x, z) ? PRAISE : 0); });
    if (cl !== 'car') return { y: (r[0] + r[1]) / 2, p: (r[0] - r[1]) / (2 * Lf), r: 0 };
    var front = (r[0] + r[1]) / 2, back = (r[2] + r[3]) / 2, left = (r[0] + r[2]) / 2, right = (r[1] + r[3]) / 2;
    return { y: (r[0] + r[1] + r[2] + r[3]) / 4, p: (front - back) / (2 * Lf), r: (left - right) / (2 * Wd) }; }
  var sv = stepVehicle; stepVehicle = function (v, inp, dt) { var K = v.kerb220; if (K) { v.y -= K.y; v.pitch = (v.pitch || 0) - K.p; v.roll = (v.roll || 0) - K.r; }
    var res = sv.apply(this, arguments); var want = kerbUnder(v) || { y: 0, p: 0, r: 0 }; K = K || { y: 0, p: 0, r: 0 }; var k = Math.min(1, (dt || 0.016) * 14);
    K = { y: K.y + (want.y - K.y) * k, p: K.p + (want.p - K.p) * k, r: K.r + (want.r - K.r) * k }; if (Math.abs(K.y) < 0.001 && Math.abs(K.p) < 0.0005 && Math.abs(K.r) < 0.0005) K = null;
    v.kerb220 = K; if (K) { v.y += K.y; v.pitch = (v.pitch || 0) + K.p; v.roll = (v.roll || 0) + K.r; } return res; };
})();
/* ---- update 220 (his ask: "the Slot machines seem to be bugged, flickering and not working, so make some real, good
   looking, interactable slots"): CUM CASH slot machines, two in each pub (Uncle Beeb's, TB's, the Clubhouse).
   - The machine: a rounded red and black cabinet with chrome trim, a lit CUM CASH marquee with chasing bulbs round it,
     three real spinning reels behind glass with a payline, the pay table under them, SPIN and STAKE buttons, a coin
     slot, a payout tray and a chrome lever with a red ball on the side. Nothing sits on top of anything else, so no
     flicker.
   - Walk up and press the use button: you are asked once whether to play, then you step up and the camera moves in
     to the reels. A, Enter, Space or the SPIN button pulls the lever and spins (the stake comes off each spin);
     left/right (stick, d-pad, arrows or the − and + buttons) change the stake between $1, $5, $10, $25 and $100; B or Esc
     walks away. The reels stop one after another, wins light the machine up and pay out with a jingle and coins in the
     tray.
   - Pays (times the stake): three 7s 50, three drops 25, three BARs 15, three bells 10, three pills 8, three cherries
     5, two cherries 2, one cherry 1. ---- */
(function () {
  var SYM = ['seven', 'drop', 'bar', 'bell', 'pill', 'cherry'], PAY3 = { seven: 50, drop: 25, bar: 15, bell: 10, pill: 8, cherry: 5 };
  var STRIP = [5, 3, 1, 4, 5, 2, 3, 4, 0, 5, 1, 4, 2, 5, 3, 4]; // each reel: 16 stops, cherries common, sevens rare
  var NST = STRIP.length, STAKES = [1, 5, 10, 25, 100];
  /* the reel strip, painted once */
  var TEX = null; function reelTex() { if (TEX) return TEX; var c = document.createElement('canvas'); c.width = 128; c.height = 128 * NST; var g = c.getContext('2d');
    function drawSym(s, y) { g.save(); g.translate(64, y + 64);
      if (s === 'seven') { g.font = 'bold 96px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = '#12040a'; g.strokeText('7', 0, 6); g.fillStyle = '#e8101c'; g.fillText('7', 0, 6); }
      else if (s === 'drop') { g.beginPath(); g.moveTo(0, -46); g.bezierCurveTo(16, -20, 38, -4, 38, 16); g.arc(0, 16, 38, 0, Math.PI); g.bezierCurveTo(-38, -4, -16, -20, 0, -46); g.fillStyle = '#f3dfa8'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#12040a'; g.stroke(); g.fillStyle = '#12040a'; g.beginPath(); g.arc(-12, 10, 6, 0, 6.3); g.arc(12, 10, 6, 0, 6.3); g.fill(); g.beginPath(); g.arc(0, 22, 12, 0.2, Math.PI - 0.2); g.stroke(); }
      else if (s === 'bar') { g.fillStyle = '#12040a'; g.fillRect(-52, -26, 104, 52); g.fillStyle = '#ffd23a'; g.fillRect(-46, -20, 92, 40); g.font = 'bold 34px "Archivo Narrow", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#12040a'; g.fillText('BAR', 0, 2); }
      else if (s === 'bell') { g.beginPath(); g.moveTo(-34, 28); g.quadraticCurveTo(-34, -40, 0, -40); g.quadraticCurveTo(34, -40, 34, 28); g.closePath(); g.fillStyle = '#ffc020'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#7a4a08'; g.stroke(); g.beginPath(); g.arc(0, 34, 9, 0, 6.3); g.fillStyle = '#7a4a08'; g.fill(); }
      else if (s === 'pill') { g.rotate(-0.6); g.beginPath(); g.arc(-20, 0, 22, Math.PI / 2, Math.PI * 1.5); g.lineTo(0, -22); g.lineTo(0, 22); g.closePath(); g.fillStyle = '#ff3aa0'; g.fill(); g.beginPath(); g.arc(20, 0, 22, -Math.PI / 2, Math.PI / 2); g.lineTo(0, 22); g.lineTo(0, -22); g.closePath(); g.fillStyle = '#f6f0e4'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#12040a'; g.beginPath(); g.arc(-20, 0, 22, Math.PI / 2, Math.PI * 1.5); g.lineTo(20, -22); g.arc(20, 0, 22, -Math.PI / 2, Math.PI / 2); g.closePath(); g.stroke(); }
      else { [[-18, 14], [18, 18]].forEach(function (q) { g.beginPath(); g.arc(q[0], q[1], 20, 0, 6.3); g.fillStyle = '#d0101c'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#5a0408'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(q[0] - 7, q[1] - 7, 5, 0, 6.3); g.fill(); }); g.strokeStyle = '#2a6a1a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-18, -4); g.quadraticCurveTo(-4, -40, 6, -42); g.quadraticCurveTo(14, -30, 18, -2); g.stroke(); g.fillStyle = '#3a8a2a'; g.beginPath(); g.ellipse(14, -40, 14, 7, -0.4, 0, 6.3); g.fill(); }
      g.restore(); }
    for (var i = 0; i < NST; i++) { var y = i * 128; var gr = g.createLinearGradient(0, y, 0, y + 128); gr.addColorStop(0, '#e8e2d4'); gr.addColorStop(0.5, '#fffaf0'); gr.addColorStop(1, '#e8e2d4'); g.fillStyle = gr; g.fillRect(0, y, 128, 128); g.fillStyle = '#d8d0c0'; g.fillRect(0, y, 128, 2); drawSym(SYM[STRIP[i]], y); }
    TEX = R3.texture(c, true); return TEX; }
  /* the marquee and the pay table */
  var MTX = null; function marqTex() { if (MTX) return MTX; var c = document.createElement('canvas'); c.width = 512; c.height = 256; var g = c.getContext('2d');
    g.fillStyle = '#12040a'; g.fillRect(0, 0, 512, 256); var gr = g.createLinearGradient(0, 0, 0, 120); gr.addColorStop(0, '#4a0a12'); gr.addColorStop(1, '#12040a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 128);
    g.save(); g.font = 'bold 84px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2630'; g.shadowBlur = 24; g.fillStyle = '#ffd23a'; g.fillText('CUM CASH', 256, 64); g.shadowBlur = 0; g.lineWidth = 3; g.strokeStyle = '#7a0a10'; g.strokeText('CUM CASH', 256, 64); g.restore();
    // the pay table (bottom half)
    g.fillStyle = '#1a0a0e'; g.fillRect(0, 128, 512, 128); g.font = 'bold 19px "Archivo Narrow", sans-serif'; g.textBaseline = 'middle'; var rows = [['7 7 7', '50x'], ['DROP x3', '25x'], ['BAR x3', '15x'], ['BELL x3', '10x'], ['PILL x3', '8x'], ['CHERRY x3', '5x'], ['2 CHERRIES', '2x'], ['1 CHERRY', '1x']];
    rows.forEach(function (r, i) { var col = i % 2, row = Math.floor(i / 2), x = 24 + col * 250, y = 146 + row * 28; g.textAlign = 'left'; g.fillStyle = '#f1e7d0'; g.fillText(r[0], x, y); g.textAlign = 'right'; g.fillStyle = '#ffd23a'; g.fillText(r[1], x + 220, y); });
    MTX = R3.texture(c, true); return MTX; }
  /* the meshes (local: the machine's front faces +z, it stands on y = 0, centred on x = 0) */
  var MS = null; function meshes() { if (MS) return MS; MS = {}; var m = new R3.Mesh(), g = new R3.Mesh(), RED = '#8a0a14', BLK = '#14080c', CHR = '#c8ccd4';
    // the cabinet: base, belly, reel housing, head; rounded with chrome edges
    boxC(m, -0.38, 0, -0.32, 0.38, 0.86, 0.28, BLK); boxC(m, -0.37, 0.02, 0.28, 0.37, 0.84, 0.3, RED);
    boxC(m, -0.4, 0.86, -0.32, 0.4, 0.92, 0.36, CHR); // the shelf with the buttons
    boxC(m, -0.38, 0.92, -0.32, 0.38, 1.08, 0.16, RED); boxC(m, -0.38, 1.5, -0.32, 0.38, 1.62, 0.16, RED); [-1, 1].forEach(function (s) { boxC(m, s > 0 ? 0.29 : -0.38, 1.08, -0.32, s > 0 ? 0.38 : -0.29, 1.5, 0.16, RED); }); boxC(m, -0.29, 1.08, -0.34, 0.29, 1.5, -0.3, '#0a0406'); /* the housing is open at the window so the reels show */ boxC(m, -0.39, 1.62, -0.33, 0.39, 1.66, 0.2, CHR);
    boxC(m, -0.38, 1.66, -0.3, 0.38, 2.02, 0.1, BLK); tub(m, [-0.38, 2.02, -0.1], [0.38, 2.02, -0.1], 0.2, 0.2, BLK, 14, { cap: 1, cap0: 1 });
    [-1, 1].forEach(function (s) { tub(m, [s * 0.385, 0.02, 0.29], [s * 0.385, 1.62, 0.17], 0.022, 0.022, CHR, 6); tub(m, [s * 0.385, 1.66, 0.1], [s * 0.385, 2.0, 0.1], 0.02, 0.02, CHR, 6); });
    // the reel window: a black bezel round three openings, the payline
    boxC(m, -0.33, 1.08, 0.16, 0.33, 1.12, 0.2, CHR); boxC(m, -0.33, 1.46, 0.16, 0.33, 1.5, 0.2, CHR); boxC(m, -0.33, 1.08, 0.16, -0.29, 1.5, 0.2, CHR); boxC(m, 0.29, 1.08, 0.16, 0.33, 1.5, 0.2, CHR);
    [-0.105, 0.105].forEach(function (x) { boxC(m, x - 0.012, 1.1, 0.16, x + 0.012, 1.48, 0.19, BLK); });
    boxC(g, -0.29, 1.287, 0.195, 0.29, 1.293, 0.2, '#ff2630'); // the payline
    // buttons on the shelf, the coin slot, the tray
    [[-0.24, '#ffd23a'], [-0.08, '#ff2630'], [0.08, '#4adfff'], [0.24, '#f1e7d0']].forEach(function (q) { boxC(m, q[0] - 0.06, 0.92, 0.22, q[0] + 0.06, 0.95, 0.33, '#2a2a30'); boxC(g, q[0] - 0.045, 0.95, 0.235, q[0] + 0.045, 0.975, 0.315, q[1]); });
    boxC(m, 0.22, 0.7, 0.3, 0.3, 0.8, 0.31, CHR); boxC(m, 0.245, 0.73, 0.31, 0.275, 0.77, 0.312, '#0a0406');
    boxC(m, -0.26, 0.18, 0.3, 0.26, 0.2, 0.46, CHR); boxC(m, -0.26, 0.2, 0.44, 0.26, 0.32, 0.46, CHR); [-1, 1].forEach(function (s) { boxC(m, s * 0.26 - 0.01, 0.2, 0.3, s * 0.26 + 0.01, 0.32, 0.46, CHR); }); boxC(m, -0.24, 0.2, 0.3, 0.24, 0.22, 0.44, '#0a0406');
    // the side mount for the lever
    tub(m, [0.38, 1.2, 0], [0.47, 1.2, 0], 0.07, 0.07, CHR, 10, { cap: 1 });
    MS.m = m.upload(); MS.g = g.upload();
    // the lever (it pivots at the mount)
    var lv = new R3.Mesh(); tub(lv, [0, 0, 0], [0, 0.42, 0], 0.016, 0.016, CHR, 6); ell(lv, 0, 0.47, 0, 0.055, 0.055, 0.055, '#e01020', 10, 6); MS.lever = lv.upload();
    // the marquee picture and the pay table (each on its own face, 1 cm proud)
    var mq = new R3.Mesh(); mq.quad([-0.36, 1.7, 0.111], [0.36, 1.7, 0.111], [0.36, 1.98, 0.111], [-0.36, 1.98, 0.111], [0, 0.5, 1, 0.5, 1, 0, 0, 0], [0, 0, 1, 1], [0.5, 0.5, 0.5], [0, 0, 1]);
    var pt = new R3.Mesh(); pt.quad([-0.34, 0.44, 0.302], [0.34, 0.44, 0.302], [0.34, 0.8, 0.302], [-0.34, 0.8, 0.302], [0, 1, 1, 1, 1, 0.5, 0, 0.5], [0, 0, 1, 1], [0.45, 0.45, 0.45], [0, 0, 1]);
    MS.mq = mq.upload(); MS.pt = pt.upload();
    // the bulbs round the marquee
    var bl = []; for (var i = 0; i < 22; i++) { var t = i / 22, x, y; if (t < 0.35) { x = -0.37 + t / 0.35 * 0.74; y = 2.0; } else if (t < 0.5) { x = 0.37; y = 2.0 - (t - 0.35) / 0.15 * 0.32; } else if (t < 0.85) { x = 0.37 - (t - 0.5) / 0.35 * 0.74; y = 1.68; } else { x = -0.37; y = 1.68 + (t - 0.85) / 0.15 * 0.32; } bl.push([x, y]); }
    var bm = new R3.Mesh(); ell(bm, 0, 0, 0, 0.018, 0.018, 0.012, '#ffffff', 6, 3); MS.bulb = bm.upload(); MS.bulbs = bl;
    // one reel: a drum round the x axis, 16 faces, the strip round it (stop 0 at the front at angle 0)
    var R = 0.2, w = 0.088, rl = new R3.Mesh(); for (var k = 0; k < NST; k++) { var a0 = (k - 0.5) / NST * 6.2832, a1 = (k + 0.5) / NST * 6.2832, v0 = k / NST, v1 = (k + 1) / NST;
      rl.quad([-w, -Math.sin(a0) * R, Math.cos(a0) * R], [w, -Math.sin(a0) * R, Math.cos(a0) * R], [w, -Math.sin(a1) * R, Math.cos(a1) * R], [-w, -Math.sin(a1) * R, Math.cos(a1) * R], [0, v0, 1, v0, 1, v1, 0, v1], [0, 0, 1, 1], [0.5, 0.5, 0.5], [0, 0, 1]); }
    MS.reel = rl.upload(); var cn = new R3.Mesh(); tub(cn, [0, 0, 0], [0, 0.006, 0], 0.02, 0.02, '#ffd23a', 8, { cap: 1 }); MS.coin = cn.upload(); return MS; }
  /* the state of each machine (by room and spot) */
  var ST = {}; function stOf(k) { return ST[k] || (ST[k] = { pos: [Math.floor(Math.random() * NST), Math.floor(Math.random() * NST), Math.floor(Math.random() * NST)], spin: null, lever: 0, win: 0, winT: 0, coins: [] }); }
  function keyOf(I, i) { return (I.key || I.id) + ':' + i; }
  /* drawing */
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); var I = G.interior; if (!I || !I.RM || !I.RM.slots || I.flat) return; var S = meshes(), t = G.t;
    I.RM.slots.forEach(function (sp, i) { var s = stOf(keyOf(I, i)), M = MD(sp.x, 0, sp.z, sp.a, 0, 0); R3.draw(S.m, ATT, { m: M }); R3.draw(S.g, ATT, { m: M, lit: false });
      R3.draw(S.mq, marqTex(), { m: M, lit: false }); R3.draw(S.pt, marqTex(), { m: M, lit: false, tint: [0.85, 0.85, 0.85] });
      var chase = Math.floor(t * (s.winT > 0 ? 14 : 5)); S.bulbs.forEach(function (b, k) { var on = s.winT > 0 ? (k + chase) % 2 === 0 : (k + chase) % 4 === 0, c = on ? [1, 0.9, 0.45] : [0.35, 0.18, 0.1]; R3.draw(S.bulb, ATT, { m: MM(M, MD(b[0], b[1], 0.118, 0, 0, 0)), lit: false, tint: c }); });
      for (var r = 0; r < 3; r++) { var ang = reelAngle(s, r); R3.draw(S.reel, reelTex(), { m: MM(M, MD(-0.2 + r * 0.2, 1.29, -0.06, 0, -ang, 0)), tint: [0.95, 0.95, 0.95] }); }
      R3.draw(S.lever, ATT, { m: MM(M, MD(0.47, 1.2, 0, 0, -1.1 * s.lever, 0)) });
      s.coins.forEach(function (c) { R3.draw(S.coin, ATT, { m: MM(M, MD(c[0], 0.21 + c[2], 0.38 + c[1], 0, 0, 0)) }); }); }); };
  function reelAngle(s, r) { var p = s.spin && s.spin.p ? s.spin.p[r] : s.pos[r]; return p / NST * 6.2832; }
  /* the game */
  var SL = { on: 0, I: null, i: 0, stake: 1, el: null, msg: '', last: 0, pad: {} };
  function ui() { if (SL.el) return SL.el; var el = document.createElement('div'); el.id = 'slots220';
    el.style.cssText = 'position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;display:none;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(180deg,rgba(26,6,10,.94),rgba(10,3,5,.94));border:2px solid #c4121c;border-radius:14px;box-shadow:0 0 30px rgba(196,18,28,.35);font:600 14px "Archivo Narrow",sans-serif;color:#f1e7d0;touch-action:none;user-select:none';
    el.innerHTML = '<div style="min-width:118px"><div style="font:22px \'Pirata One\',serif;color:#ffd23a;line-height:1">CUM CASH</div><div id="sl2c" style="color:#c8b8a8">CREDIT $0</div></div>'
      + '<div style="display:flex;align-items:center;gap:6px"><b class="sl2b" data-k="dn" style="width:40px">−</b><div style="text-align:center;min-width:70px"><div style="font-size:10px;color:#a6968f;letter-spacing:1px">STAKE</div><div id="sl2s" style="font-size:22px;color:#ffd23a">$1</div></div><b class="sl2b" data-k="up" style="width:40px">+</b></div>'
      + '<b class="sl2b" data-k="spin" style="width:96px;height:52px;font-size:18px;background:#c4121c;border-color:#ff6a70">SPIN</b><div id="sl2m" style="min-width:150px;max-width:200px;color:#f1e7d0;text-align:center;font-size:13px"></div><b class="sl2b" data-k="leave" style="width:64px;font-size:12px">LEAVE</b>';
    var css = document.createElement('style'); css.textContent = '.sl2b{display:flex;align-items:center;justify-content:center;height:40px;border:2px solid #5a1a1e;border-radius:10px;background:#2a0c10;color:#f1e7d0;font:700 16px "Archivo Narrow",sans-serif;cursor:pointer}.sl2b:active{transform:scale(.96)}@media (max-width:640px){#slots220{flex-wrap:wrap;justify-content:center;width:92vw}}'; document.head.appendChild(css);
    document.body.appendChild(el); el.addEventListener('pointerdown', function (e) { var b = e.target.closest('.sl2b'); if (!b) return; e.preventDefault(); e.stopPropagation(); act(b.getAttribute('data-k')); }); SL.el = el; return el; }
  function refresh() { if (!SL.el) return; SL.el.querySelector('#sl2c').textContent = 'CREDIT $' + Math.floor(SV.money).toLocaleString('en-GB'); SL.el.querySelector('#sl2s').textContent = '$' + SL.stake; SL.el.querySelector('#sl2m').innerHTML = SL.msg; }
  var AC = null; function tone(f, d, type, vol, when) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime + (when || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'square'; o.frequency.value = f; g.gain.setValueAtTime((vol || 0.05) * (sfx.muted ? 0 : 1), t); g.gain.exponentialRampToValueAtTime(0.0005, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} }
  function jingle(big) { var n = big ? [523, 659, 784, 1047, 784, 1047, 1319] : [659, 784, 1047]; n.forEach(function (f, i) { tone(f, 0.16, 'triangle', 0.08, i * 0.11); }); }
  function geo() { var sp = SL.I.RM.slots[SL.i], f = [Math.sin(sp.a), Math.cos(sp.a)]; return { sp: sp, f: f, S: [sp.x + f[0] * 0.95, sp.z + f[1] * 0.95] }; }
  function start(I, i) { if (SL.on || !I || !I.RM || !I.RM.slots) return; KIT.confirm({ title: 'CUM CASH', sub: 'Each spin costs your stake ($1 to $100). Win up to 50 times it.', price: 1, have: Math.floor(SV.money), unit: '$', yes: function () { KIT.closeMenu(); begin(I, i); } }); }
  function begin(I, i) { SL.on = 1; SL.I = I; SL.i = i; SL.msg = 'Press SPIN (A) to play.'; var K = geo(), sp = K.sp, sc = [sp.x + K.f[0] * 1.15, 1.5, sp.z + K.f[1] * 1.15], lk = [sp.x + K.f[0] * 0.1, 1.12, sp.z + K.f[1] * 0.1], side = [sp.x + K.f[0] * 2.4 + K.f[1] * 1.2, 1.9, sp.z + K.f[1] * 2.4 - K.f[0] * 1.2];
    P.x = K.S[0]; P.z = K.S[1]; P.a = sp.a + Math.PI; P.vx = P.vz = 0;
    window.DIR198 = { t: 0, slots: 1, cam: function (t) { return DIRMIX198([side[0], side[1], side[2], [sp.x, 1.2, sp.z]], [sc[0], sc[1], sc[2], lk], Math.min(1, t / 1.0)); }, pose: function () { var Q = pose0(), s = stOf(keyOf(SL.I, SL.i)); Q.sh[1] = [0.9 + s.lever * 0.6, -0.5, 0]; Q.el[1] = 0.4; Q.sh[0] = [0.8, 0.2, 0]; Q.el[0] = 1.0; return Q; }, step: function () { P.x = K.S[0]; P.z = K.S[1]; P.a = sp.a + Math.PI; } };
    ui().style.display = 'flex'; refresh(); }
  function end() { if (!SL.on) return; var K = geo(), sp = K.sp, from = [sp.x + K.f[0] * 1.15, 1.5, sp.z + K.f[1] * 1.15, [sp.x, 1.12, sp.z]], to = [sp.x + K.f[0] * 3.2, 2.4, sp.z + K.f[1] * 3.2, [sp.x, 1.0, sp.z]]; SL.on = 0; if (SL.el) SL.el.style.display = 'none';
    window.DIR198 = { t: 0, cam: function (t) { return DIRMIX198(from, to, Math.min(1, t / 0.7)); }, step: function (t) { if (t > 0.75) { window.DIR198 = null; CAM.yaw = P.a; CAM.snap = 1; } } }; }
  function act(k) { if (!SL.on) return; var s = stOf(keyOf(SL.I, SL.i));
    if (k === 'leave') { if (s.spin) return; end(); return; }
    if (k === 'up' || k === 'dn') { if (s.spin) return; var ix = STAKES.indexOf(SL.stake); ix = clamp(ix + (k === 'up' ? 1 : -1), 0, STAKES.length - 1); SL.stake = STAKES[ix]; tone(k === 'up' ? 880 : 660, 0.05); refresh(); return; }
    if (k === 'spin') { if (s.spin) return; if (SV.money < SL.stake) { SL.msg = 'Not enough cash for a $' + SL.stake + ' spin.'; tone(180, 0.2, 'sawtooth', 0.05); refresh(); return; }
      money(-SL.stake); SL.msg = 'Spinning...'; s.lever = 1; tone(220, 0.12, 'sawtooth', 0.04);
      var tgt = [0, 1, 2].map(function () { return Math.floor(Math.random() * NST); }), from = s.pos.slice();
      s.spin = { t: 0, from: from, tgt: tgt, p: from.slice(), stop: [1.0, 1.45, 1.9], done: [0, 0, 0], tick: 0 }; refresh(); } }
  function result(s) { var a = s.pos.map(function (p) { return SYM[STRIP[p]]; }), win = 0, why = '';
    if (a[0] === a[1] && a[1] === a[2]) { win = PAY3[a[0]] * SL.stake; why = 'THREE ' + (a[0] === 'seven' ? '7s' : a[0] === 'drop' ? 'DROPS' : a[0].toUpperCase() + 'S'); }
    else { var ch = a.filter(function (x) { return x === 'cherry'; }).length; if (ch === 2) { win = 2 * SL.stake; why = 'TWO CHERRIES'; } else if (ch === 1) { win = SL.stake; why = 'A CHERRY'; } }
    if (win > 0) { money(win); s.win = win; s.winT = win >= 10 * SL.stake ? 4 : 2; SL.msg = '<span style="color:#ffd23a;font-size:16px">' + why + '! WON $' + win.toLocaleString('en-GB') + '</span>'; jingle(win >= 10 * SL.stake); for (var c = 0; c < Math.min(24, 2 + win / SL.stake); c++) s.coins.push([(Math.random() - 0.5) * 0.4, Math.random() * 0.1, c * 0.006]); if (s.coins.length > 40) s.coins.splice(0, s.coins.length - 40); }
    else SL.msg = 'No luck. Spin again?'; refresh(); }
  /* the clock: the reels, the lever, the input */
  var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); var I = G.interior; if (I && I.RM && I.RM.slots) I.RM.slots.forEach(function (sp, i) { var s = stOf(keyOf(I, i)); s.lever = Math.max(0, s.lever - dt * 2.2); s.winT = Math.max(0, s.winT - dt);
      var sn = s.spin; if (!sn) return; sn.t += dt; var all = true; for (var r = 0; r < 3; r++) { if (sn.done[r]) continue; var T = sn.stop[r], turns = 3 + r, total = turns * NST + ((sn.tgt[r] - sn.from[r]) % NST + NST) % NST, u = Math.min(1, sn.t / T), e = 1 - Math.pow(1 - u, 3), back = u >= 1 ? 0 : Math.sin(u * Math.PI) * 0;
        sn.p[r] = sn.from[r] + total * e + back; if (Math.floor(sn.p[r]) !== Math.floor(sn.p[r] - 0.001) || sn.tick++ % 4 === 0) {} if (u >= 1) { sn.done[r] = 1; s.pos[r] = sn.tgt[r]; sn.p[r] = sn.tgt[r]; if (SL.on && SL.I === I && SL.i === i) tone(320 + r * 80, 0.08, 'square', 0.05); } else all = false; }
      if (SL.on && SL.I === I && SL.i === i && Math.floor(sn.t * 14) !== Math.floor((sn.t - dt) * 14) && !all) tone(1200, 0.015, 'square', 0.015);
      if (all) { s.spin = null; if (SL.on && SL.I === I && SL.i === i) result(s); } });
    if (SL.on) { if (G.interior !== SL.I || KIT.menuOpen() || G.mode !== 'play') { SL.on = 0; if (SL.el) SL.el.style.display = 'none'; if (window.DIR198 && DIR198.slots) window.DIR198 = null; return; }
      var gp = []; try { gp = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) {} var any = {}; for (var q = 0; q < gp.length; q++) { var p = gp[q]; if (!p) continue; var ax = p.axes[0] || 0; if (ax < -0.55 || p.buttons[14] && p.buttons[14].pressed) any.dn = 1; if (ax > 0.55 || p.buttons[15] && p.buttons[15].pressed) any.up = 1; if (p.buttons[0] && p.buttons[0].pressed || p.buttons[7] && p.buttons[7].pressed) any.spin = 1; if (p.buttons[1] && p.buttons[1].pressed) any.leave = 1; }
      ['dn', 'up', 'spin', 'leave'].forEach(function (k) { if (any[k] && !SL.pad[k]) act(k); SL.pad[k] = any[k]; }); } };
  window.addEventListener('keydown', function (e) { if (!SL.on) return; var k = e.key, a = k === 'ArrowLeft' || k === 'a' || k === 'A' ? 'dn' : k === 'ArrowRight' || k === 'd' || k === 'D' ? 'up' : k === 'Enter' || k === ' ' || k === 'z' || k === 'Z' ? 'spin' : k === 'Escape' || k === 'Backspace' || k === 'x' || k === 'X' ? 'leave' : null; e.stopImmediatePropagation(); e.preventDefault(); if (a && !e.repeat) act(a); }, true);
  window.addEventListener('keyup', function (e) { if (SL.on) e.stopImmediatePropagation(); }, true);
  /* the use points: walk up to a machine */
  var es = enterShop; enterShop = function () { var r = es.apply(this, arguments); var I = G.interior; if (I && I.RM && I.RM.slots && !I.flat && G.indoorUses) I.RM.slots.forEach(function (sp, i) { G.indoorUses.push({ x: sp.x + Math.sin(sp.a) * 0.95, z: sp.z + Math.cos(sp.a) * 0.95, r: 0.85, label: 'PLAY CUM CASH (SLOTS)', fn: function () { start(G.interior, i); } }); }); return r; };
  window.SLOTS220 = SL; window.SLOTST220 = ST;
})();
/* ---- update 221 (his asks: "the auto aim is a bit too aggressive, can you tune it down a bit please also can we have an
   option to turn off aim assist, also sometimes when i manually aim it doesnt hit the target correctly")
   - Aim assist only picks someone near the middle of the screen now (within about 20 degrees instead of 50), the
     nearest to the middle first, and lets go once they drift out of that.
   - Options has AIM ASSIST: ON / OFF (remembered). Off, nothing is locked on: the shot goes where the crosshair is.
   - Aiming by hand: the shot used to leave the gun along the camera's line, which sits beside and behind your
     character, so it landed off to one side of the crosshair. It now goes from the gun to whatever is under the
     crosshair (a person, a car, a wall), so it hits what you are pointing at. ---- */
(function () {
  var AA = true; try { AA = localStorage.getItem('ccn-aimassist') !== '0'; } catch (e) {} window.AA221 = function () { return AA; };
  findTarget = function (range) { if (!AA) return null; var best = null, bs = -1e9, f = [Math.sin(CAM.yaw), Math.cos(CAM.yaw)];
    PEDS.forEach(function (p) { if (p.dead || p === P || p.inVeh) return; var dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz); if (d > range || d < 0.5) return; var dot = (dx * f[0] + dz * f[1]) / d; if (dot < 0.94) return;
      var s = dot * 6 - d / range + (p.hostile ? 0.3 : 0) + (p.cop ? 0.15 : 0); if (s > bs) { bs = s; best = p; } }); return best; };
  var sw = stepWeapon; stepWeapon = function (dt, mi) { var r = sw.apply(this, arguments); var t = P && P.target; if (t && !t.dead) { var dx = t.x - P.x, dz = t.z - P.z, d = Math.hypot(dx, dz) || 1; if ((dx * Math.sin(CAM.yaw) + dz * Math.cos(CAM.yaw)) / d < 0.86) P.target = null; } return r; };
  /* manual aim: from the gun to what the crosshair is on */
  var sh = shoot; shoot = function (who, W0) { if (who !== P || P.target || !R3.cam || !R3.cam.fwd || !R3.cam.eye) return sh.apply(this, arguments);
    var e = R3.cam.eye, f = R3.cam.fwd, R = (W0 && W0.range) || 60, far = [e[0] + f[0] * R * 1.5, e[1] + f[1] * R * 1.5, e[2] + f[2] * R * 1.5], wt = rayBlock(e[0], e[1], e[2], far[0], far[1], far[2]), hit = rayHit(e, f, R * 1.5 * wt, P), T = hit ? hit.t : R * 1.5 * wt;
    if (T < 1.2) return sh.apply(this, arguments); var aim = [e[0] + f[0] * T, e[1] + f[1] * T, e[2] + f[2] * T], m = muzzle(P), d = [aim[0] - m[0], aim[1] - m[1] - 0.03 * Math.hypot(aim[0] - m[0], aim[2] - m[2]), aim[2] - m[2]], l = Math.hypot(d[0], d[1], d[2]) || 1;
    var keep = R3.cam.fwd; R3.cam.fwd = [d[0] / l, d[1] / l, d[2] / l]; try { return sh.apply(this, arguments); } finally { R3.cam.fwd = keep; } };
  var km = KIT.menu; KIT.menu = function (o) { if (o && o.title === 'Options' && o.items && !o.items.some(function (it) { return it.aa221; })) { o.items.splice(Math.max(0, o.items.length - 1), 0, { aa221: 1, label: 'AIM ASSIST: ' + (AA ? 'ON' : 'OFF'), fn: function () { AA = !AA; try { localStorage.setItem('ccn-aimassist', AA ? '1' : '0'); } catch (e) {} if (!AA && P) P.target = null; optsMenu(); } }); } return km.apply(this, arguments); };
})();
/* ---- update 221 (his ask: "when entering a vehicle the player is running through the car, they should run round the car
   because cars are meant to be solid"): walking up to get in, if the straight line to the door goes through the car you
   go round its front or back corner (whichever end is nearer) and then along the side to the door. ---- */
(function () {
  function loc(v, x, z) { var c = Math.cos(v.a), s = Math.sin(v.a), dx = x - v.x, dz = z - v.z; return [dx * c - dz * s, dx * s + dz * c]; }
  function wld(v, lx, lz) { var c = Math.cos(v.a), s = Math.sin(v.a); return [v.x + lx * c + lz * s, v.z - lx * s + lz * c]; }
  function blocked(v, A, B, hw, hl) { for (var k = 1; k < 12; k++) { var t = k / 12 * 0.88, x = A[0] + (B[0] - A[0]) * t, z = A[1] + (B[1] - A[1]) * t; if (Math.abs(x) < hw && Math.abs(z) < hl) return true; } return false; }
  /* update 222 (his report: "the path finding broke when trying to get in the car and it stopped my character being able to
     move"): the route is planned once when you start (round the nearer end of the car, corner by corner), followed with
     the walls in mind, and if anything stops you for a moment you are put at the door. B (or C on a keyboard), or pushing
     the stick hard away, lets you stop trying to get in. */
  function plan(v, from, door) { var Lp = loc(v, from[0], from[1]), Ld = loc(v, door[0], door[1]), hw = v.t.wid / 2 + 0.3, hl = v.t.len / 2 + 0.3; if (!blocked(v, Lp, Ld, hw, hl)) return [];
    var HW = v.t.wid / 2 + 0.8, HL = v.t.len / 2 + 0.8, ds = Ld[0] >= 0 ? 1 : -1, zs = Lp[1] >= 0 ? 1 : -1, ps = Lp[0] >= 0 ? 1 : -1, pts = [];
    if (Math.abs(Lp[0]) >= hw && ps !== ds) pts.push([ps * HW, zs * HL]); pts.push([ds * HW, zs * HL]); return pts; }
  var se = stepEnter; stepEnter = function (dt) { var E = P.ent, v = E && E.v;
    if (E) { E.all = (E.all || 0) + dt; if (E.all > 12) { P.state = 'foot'; P.ent = null; if (v && v.ai) v.ai.hold = 0; return; } } /* never stuck getting in */
    if (E && v && !v.dead && E.ph === 'walk' && v.t) {
      if (E.t > 0.15 && (gpPressed(1) || KIT.pressed('x'))) { P.state = 'foot'; P.ent = null; P.sp = 0; if (v.ai) v.ai.hold = 0; toast('Stopped.'); return; }
      if (v.t.cls === 'car' || v.t.cls === 'heli' || v.t.cls === 'plane') { if (!E.path) { var D0 = doorPt(v); E.path = plan(v, [P.x, P.z], [D0.x, D0.z]); E.pv = [v.x, v.z, v.a]; E.round = 0; E.stuck = 0; }
        if (Math.hypot(v.x - E.pv[0], v.z - E.pv[1]) > 1.5 || Math.abs(angDiff(v.a, E.pv[2])) > 0.4) { var D1 = doorPt(v); E.path = plan(v, [P.x, P.z], [D1.x, D1.z]); E.pv = [v.x, v.z, v.a]; }
        E.round += dt; if (E.path.length && E.round < 5) { var wp = E.path[0], W = wld(v, wp[0], wp[1]), dx = W[0] - P.x, dz = W[1] - P.z, d = Math.hypot(dx, dz);
          if (d < 0.3) { E.path.shift(); return; } var spd = Math.min(d / dt, 5.2), k = Math.pow(0.03, dt); v.vx *= k; v.vz *= k; v.sp *= k; var nx = P.x + dx / d * spd * dt, nz = P.z + dz / d * spd * dt;
          if (collide(nx, nz, 0.3, P.y, 1.7).hit) { E.stuck += dt; if (E.stuck > 0.6) E.path = []; } else { E.stuck = 0; P.x = nx; P.z = nz; }
          P.a = Math.atan2(dx, dz); P.sp = spd; P.ph += dt * spd * 2.4; P.y = standY(P.x, P.z, P.y + 1); E.t = 0.3; return; }
        if (E.round > 7) { var D2 = doorPt(v); P.x = D2.x; P.z = D2.z; } } }
    return se.apply(this, arguments); };
  /* the Fapling Hook: B (or C) lets go */
  var sfh = stepFoot; stepFoot = function (dt) { var H = window.HOOK; if (H && H.mode !== 'fly' && (gpPressed(1) || KIT.pressed('x'))) { if (H.hit && H.hit.ped && H.mode === 'yank') H.hit.ped.ctl = null; window.HOOK = null; P.hookPull = 0; P.roofV = null; P.vy = Math.min(P.vy || 0, 0); P.ground = 0; return sfh.call(this, dt); } return sfh.apply(this, arguments); };
})();
/* ---- update 221 (his ask, his screenshot by the Ejaculand station: "this section is really poorly done and should be neater
   with no stray bits and no overlapping, you seem to just put straight bits when paths can bend"): the paths from the
   SpuzzRail station and the car park to the gate are laid again. Each one is a single smooth ribbon: every corner is a
   curve, the pieces share their edges (no two pieces lying over each other), the short stub from each stair joins its
   path with a curve, and the kerb along the edges stops where one path runs into another or into the square, so there
   are no stray lips across a path. ---- */
(function () { if (typeof ejPaths !== 'function') return; var MSH = null;
  function smooth(pts, r) { if (pts.length < 3) return pts.slice(); var out = [pts[0]];
    for (var i = 1; i < pts.length - 1; i++) { var A = pts[i - 1], B = pts[i], C = pts[i + 1], la = Math.hypot(B[0] - A[0], B[1] - A[1]), lc = Math.hypot(C[0] - B[0], C[1] - B[1]), rr = Math.min(r, la * 0.45, lc * 0.45);
      var P0 = [B[0] + (A[0] - B[0]) / la * rr, B[1] + (A[1] - B[1]) / la * rr], P2 = [B[0] + (C[0] - B[0]) / lc * rr, B[1] + (C[1] - B[1]) / lc * rr]; out.push(P0); for (var k = 1; k < 10; k++) { var t = k / 10, it = 1 - t; out.push([it * it * P0[0] + 2 * it * t * B[0] + t * t * P2[0], it * it * P0[1] + 2 * it * t * B[1] + t * t * P2[1]]); } out.push(P2); }
    out.push(pts[pts.length - 1]); var res = []; out.forEach(function (p) { var q = res[res.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.05) res.push(p); }); return res; }
  function dens(pts, step) { var out = [pts[0]]; for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / step)); for (var k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return out; }
  function segD(x, z, pts) { var best = 1e9; for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], vx = b[0] - a[0], vz = b[1] - a[1], l2 = vx * vx + vz * vz || 1, t = clamp(((x - a[0]) * vx + (z - a[1]) * vz) / l2, 0, 1), d = Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t); if (d < best) best = d; } return best; }
  ejPaths = function () { if (MSH) return MSH; var m = new R3.Mesh(), gl = new R3.Mesh(), T = TL('paver'), TK = TL('kerb'), g = ejGate(), L = spzBuild().lines[1], S = L.st[L.st.length - 1], W = [], up = [0, 1, 0], Lu = lit(up), WID = 3.2;
    [-1, 1].forEach(function (sg) { var Sd = S.side[sg], st = Sd.stairIn, lg = Sd.ground, x = sg > 0 ? 2072 : 2104; W.push([[lg[0], lg[1]], [x, lg[1] + 1.5], [x, 2392], [g.x + (sg > 0 ? -6 : 6), 2395]]); W.push([[st[0], st[1]], [st[0] + (x - st[0]) * 0.5, st[1] + 0.3], [x, st[1] + 3.5]]); });
    W.push([[EJCP_RECT.x1 + 0.5, 2297], [2072, 2297]]);
    var SQ = { x0: g.x - 16, x1: g.x + 16, z0: 2388, z1: 2399.5 }; function inSq(x, z, pad) { return x > SQ.x0 - pad && x < SQ.x1 + pad && z > SQ.z0 - pad && z < SQ.z1 + pad; }
    var PATHS = W.map(function (pts) { return dens(smooth(pts, 5), 1.0); });
    PATHS.forEach(function (pts, pi) { var h = 0.09 + pi * 0.004, n = pts.length, Lp = [], Rp = [], acc = 0, U = [];
      for (var i = 0; i < n; i++) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l; Lp.push([pts[i][0] - nx * WID / 2, pts[i][1] - nz * WID / 2]); Rp.push([pts[i][0] + nx * WID / 2, pts[i][1] + nz * WID / 2]); if (i) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); U.push(acc / 2); }
      function Y(p) { return groundY(p[0], p[1]) + h; }
      for (var i2 = 0; i2 < n - 1; i2++) { var mid = [(pts[i2][0] + pts[i2 + 1][0]) / 2, (pts[i2][1] + pts[i2 + 1][1]) / 2]; if (inSq(mid[0], mid[1], -0.2)) continue;
        m.quad([Lp[i2][0], Y(Lp[i2]), Lp[i2][1]], [Lp[i2 + 1][0], Y(Lp[i2 + 1]), Lp[i2 + 1][1]], [Rp[i2 + 1][0], Y(Rp[i2 + 1]), Rp[i2 + 1][1]], [Rp[i2][0], Y(Rp[i2]), Rp[i2][1]], [0, U[i2], 0, U[i2 + 1], WID / 2, U[i2 + 1], WID / 2, U[i2]], T, Lu, up);
        [[Lp, -1], [Rp, 1]].forEach(function (E) { var A = E[0][i2], B = E[0][i2 + 1], cx = (A[0] + B[0]) / 2, cz = (A[1] + B[1]) / 2; if (inSq(cx, cz, 0.3)) return; for (var o = 0; o < PATHS.length; o++) if (o !== pi && segD(cx, cz, PATHS[o]) < WID / 2 + 0.25) return;
          var ox = (B[1] - A[1]), oz = -(B[0] - A[0]), ol = Math.hypot(ox, oz) || 1; ox = ox / ol * 0.12 * E[1]; oz = oz / ol * 0.12 * E[1]; if (segD(A[0] + ox, A[1] + oz, pts) < WID / 2) { ox = -ox; oz = -oz; }
          m.quad([A[0], Y(A) - 0.1, A[1]], [B[0], Y(B) - 0.1, B[1]], [B[0], Y(B) + 0.03, B[1]], [A[0], Y(A) + 0.03, A[1]], UV1, TK, lit([ox, 0, oz], 0.9), [0, 1, 0]);
          m.quad([A[0], Y(A) + 0.03, A[1]], [B[0], Y(B) + 0.03, B[1]], [B[0] + ox, Y(B) + 0.03, B[1] + oz], [A[0] + ox, Y(A) + 0.03, A[1] + oz], UV1, TK, lit(up, 1.1), up); }); } });
    // the square in front of the gate, with its own kerb round the open sides
    for (var x = SQ.x0; x < SQ.x1; x += 2) for (var z = SQ.z0; z < SQ.z1; z += 2) { var z2 = Math.min(SQ.z1, z + 2), y00 = groundY(x, z) + 0.1, y10 = groundY(x + 2, z) + 0.1, y01 = groundY(x, z2) + 0.1, y11 = groundY(x + 2, z2) + 0.1; m.quad([x, y00, z], [x, y01, z2], [x + 2, y11, z2], [x + 2, y10, z], [0, 0, 0, 1, 1, 1, 1, 0], T, Lu, up); }
    // lamps beside the long paths, on the outside of the curves
    PATHS.forEach(function (pts) { var acc = 9; for (var i = 1; i < pts.length; i++) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc < 18) continue; acc = 0; var a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, px = b[0] - dz / l * (WID / 2 + 0.5), pz = b[1] + dx / l * (WID / 2 + 0.5);
        if (inSq(px, pz, 1) || PATHS.some(function (o) { return o !== pts && segD(px, pz, o) < WID / 2 + 0.6; })) continue; var y = groundY(px, pz);
        tub(m, [px, y, pz], [px, y + 4.4, pz], 0.07, 0.06, '#1a1416', 6); ell(gl, px, y + 4.5, pz, 0.28, 0.32, 0.28, '#fff0c8', 6, 4); ell(m, px, y + 4.75, pz, 0.32, 0.1, 0.32, '#c4121c', 6, 3); addPost(px, pz, 0.12, y, y + 4.5); } });
    var rz = null; for (var z3 = 2320; z3 < 2350; z3 += 0.5) if (kAt(2072, z3) === K_ROAD) { if (rz === null) rz = [z3, z3]; rz[1] = z3; }
    if (rz) for (var x2 = 2070.6; x2 < 2073.6; x2 += 0.6) { var y2 = groundY(x2, rz[0]); m.quad([x2, y2 + 0.07, rz[0] - 0.5], [x2, y2 + 0.07, rz[1] + 0.5], [x2 + 0.35, y2 + 0.07, rz[1] + 0.5], [x2 + 0.35, y2 + 0.07, rz[0] - 0.5], UV1, TL('white'), [0.6, 0.6, 0.58], [0, 1, 0]); }
    MSH = { m: m.upload(), gl: gl.upload() }; return MSH; };
})();
/* ---- update 221 (his asks, Cum City Online): "remove the pausing the game when pressing start or opening the phone, it
   needs to be always running for everyone. there needs to be a text service to text your friends and manage the party,
   and a mobile notification, and hide the apps that havent been unlocked yet"
   - Online, the world never stops: the pause menu, the phone and every other menu sit over a game that keeps going (for
     you and for everyone else). Your character stands still while a menu is up; the controls go to the menu.
   - TEXTS on the phone: everyone in your world is listed. Pick someone and you see your messages with them; type a
     message (keyboard) or pick a quick one (controller or touch: On my way / Where are you? / Help! / Meet at the
     Clubhouse / Nice one / Not now). A PARTY thread goes to everyone in your party at once.
   - THE PARTY: invite anyone from TEXTS; they get a text with JOIN and a notification. The party shows who is in it and
     how far away they are, puts a waypoint on any of them, and the leader can remove people. Anyone can leave.
     Party members are marked on your map and minimap.
   - Notifications: a new text or invite slides down from the top of the screen like a phone alert, with a buzz and a
     ping. Tap it (or open the phone) to read it. The phone's TEXTS icon shows how many you have not read.
   - The phone only shows the apps you have: games you have not unlocked yet no longer show as Locked squares. ---- */
(function () {
  var O = window.ONL; function online() { return !!(O && O.on && O.me); }
  window.KEEPRUN = function () { return online() && window.G && G.mode === 'play' && !!P && !G.cut; };
  /* no input reaches the game while it runs under a menu */
  ['stick'].forEach(function (k) { var f = KIT[k]; KIT[k] = function () { if (window.NOINPUT) return { x: 0, y: 0, on: false }; return f.apply(this, arguments); }; });
  ['held', 'pressed'].forEach(function (k) { var f = KIT[k]; KIT[k] = function () { if (window.NOINPUT) return false; return f.apply(this, arguments); }; });
  var gh = gpHeld, gpr = gpPressed; gpHeld = function () { return window.NOINPUT ? false : gh.apply(this, arguments); }; gpPressed = function () { return window.NOINPUT ? false : gpr.apply(this, arguments); };
  /* ---- texts and the party ---- */
  var TX = { th: {}, unread: {}, party: null }; window.TEXTS221 = TX; // th[id] = [{me, s, t, inv}]
  function nm(id) { if (id === 'party') return 'Party'; var p = O.players && O.players[id]; return p ? p.name : (TX.names && TX.names[id]) || 'Someone'; }
  function push(id, e) { (TX.th[id] = TX.th[id] || []).push(e); if (TX.th[id].length > 60) TX.th[id].shift(); }
  var BAN = null; function banner(title, s, id, kind) { if (!BAN) { BAN = document.createElement('div'); BAN.id = 'notif221'; BAN.style.cssText = 'position:fixed;left:50%;top:-120px;transform:translateX(-50%);z-index:70;width:min(380px,88vw);padding:10px 14px;border-radius:16px;background:rgba(20,10,14,.95);border:1px solid #5a1a1e;box-shadow:0 8px 30px rgba(0,0,0,.6);font:13px "Archivo Narrow",sans-serif;color:#f1e7d0;transition:top .35s cubic-bezier(.2,1.3,.4,1);cursor:pointer;display:flex;gap:10px;align-items:center'; document.body.appendChild(BAN); BAN.addEventListener('click', function () { BAN.style.top = '-120px'; if (BAN.__id) openThread(BAN.__id); }); }
    BAN.__id = id; BAN.innerHTML = '<div style="width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,#2ad06a,#118a3a);display:flex;align-items:center;justify-content:center;font-size:18px">💬</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b style="color:#fff">' + esc(title) + '</b><span style="color:#a6968f;font-size:11px">now</span></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#d8cfc8">' + (window.RICH227 ? RICH227(s) : esc(s)) + '</div></div>';
    requestAnimationFrame(function () { BAN.style.top = 'calc(10px + env(safe-area-inset-top,0px))'; }); clearTimeout(banner.t); banner.t = setTimeout(function () { BAN.style.top = '-120px'; }, 4500);
    if (window.PTONE229) { PTONE229(kind === 'ring' ? 'ring' : 'msg'); return; } /* update 229: your own ringtone and message tone (Settings) */ try { if (navigator.vibrate) navigator.vibrate([60, 40, 60]); } catch (e) {} try { sfx.play('blip'); setTimeout(function () { sfx.play('select'); }, 140); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function partyIds() { return TX.party ? Object.keys(TX.party.m).filter(function (k) { return k !== O.me.id; }) : []; }
  function sendPState() { if (!TX.party || TX.party.lead !== O.me.id) return; partyIds().forEach(function (id) { O.sendTo(id, { t: 'p221s', lead: TX.party.lead, m: TX.party.m }); }); }
  window.ONLMSG = window.ONLMSG || {};
  ONLMSG.txt221 = function (m) { TX.names = TX.names || {}; TX.names[m.from] = m.fromName; var th = m.party ? 'party' : m.from; push(th, { me: false, s: m.s, who: m.fromName, t: G.t }); TX.unread[th] = (TX.unread[th] || 0) + 1; if (!(G.phone && TX.open === th)) banner(m.party ? m.fromName + ' (party)' : m.fromName, m.s, th); else refreshThread(); };
  ONLMSG.p221i = function (m) { TX.names = TX.names || {}; TX.names[m.from] = m.fromName; push(m.from, { me: false, s: m.fromName + ' invited you to their party.', inv: m.from, t: G.t }); TX.unread[m.from] = (TX.unread[m.from] || 0) + 1; banner(m.fromName, 'Invited you to their party. Open TEXTS to join.', m.from, 'ring'); };
  ONLMSG.p221j = function (m) { if (!TX.party || TX.party.lead !== O.me.id) return; TX.party.m[m.from] = m.fromName; push('party', { me: false, s: m.fromName + ' joined the party.', t: G.t }); banner('Party', m.fromName + ' joined your party.', 'party'); sendPState(); };
  ONLMSG.p221s = function (m) { var was = TX.party; TX.party = m.m[O.me.id] ? { lead: m.lead, m: m.m } : null; if (!TX.party && was) banner('Party', 'You are not in the party any more.', null); };
  ONLMSG.p221l = function (m) { if (!TX.party) return; if (TX.party.lead === O.me.id) { delete TX.party.m[m.from]; push('party', { me: false, s: m.fromName + ' left the party.', t: G.t }); sendPState(); } };
  function send(to, s) { s = String(s || '').trim().slice(0, 140); if (!s) return; if (to === 'party') { var ids = partyIds(); if (!ids.length) { toast('No one else is in your party.'); return; } ids.forEach(function (id) { O.sendTo(id, { t: 'txt221', s: s, party: 1 }); }); } else if (!O.sendTo(to, { t: 'txt221', s: s })) { toast('Not sent: no connection.'); return; } push(to, { me: true, s: s, t: G.t }); sfx.play('blip'); refreshThread(); }
  function invite(id) { if (!TX.party) TX.party = { lead: O.me.id, m: {} }; TX.party.m[O.me.id] = O.me.name; if (TX.party.lead !== O.me.id) { toast('Only the party leader can invite.'); return; } O.sendTo(id, { t: 'p221i' }); push(id, { me: true, s: 'You invited ' + nm(id) + ' to your party.', t: G.t }); toast('Invite sent to ' + nm(id) + '.'); }
  function join(id) { O.sendTo(id, { t: 'p221j' }); toast('Joining ' + nm(id) + '\'s party...'); }
  function leave() { if (!TX.party) return; if (TX.party.lead === O.me.id) { var ids = partyIds(); TX.party.m = {}; ids.forEach(function (i) { O.sendTo(i, { t: 'p221s', lead: O.me.id, m: {} }); }); } else O.sendTo(TX.party.lead, { t: 'p221l' }); TX.party = null; toast('You left the party.'); }
  function kick(id) { if (!TX.party || TX.party.lead !== O.me.id) return; delete TX.party.m[id]; O.sendTo(id, { t: 'p221s', lead: O.me.id, m: {} }); sendPState(); toast(nm(id) + ' removed from the party.'); }
  /* ---- the screens ---- */
  function others() { return O && O.players ? Object.keys(O.players).filter(function (k) { return k !== O.me.id; }) : []; }
  function distTo(id) { var p = O.players[id], s = p && p.s; if (!s || !P) return ''; return Math.round(Math.hypot(s.x - P.x, s.z - P.z)) + ' m'; }
  function textsApp() { if (!online()) { KIT.menu({ cls: 'phone', title: 'Texts', sub: 'Texts work in Cum City Online. There is no one to text here.', items: [{ label: 'BACK', back: true, fn: phoneOpen }] }); return; } TX.open = null;
    var L = others(), items = [];
    if (TX.party) items.push({ label: 'PARTY  (' + (partyIds().length + 1) + ')' + (TX.unread.party ? '  ●' + TX.unread.party : ''), fn: function () { openThread('party'); } });
    L.forEach(function (id) { var u = TX.unread[id], inP = TX.party && TX.party.m[id]; items.push({ label: nm(id) + (inP ? '  ★' : '') + (u ? '  ●' + u : ''), sub: (CAST[O.players[id].char] ? CAST[O.players[id].char].name : '') + ' · ' + distTo(id), fn: function () { openThread(id); } }); });
    items.push({ label: TX.party ? 'MANAGE THE PARTY' : 'START A PARTY', fn: partyMenu }); items.push({ label: 'BACK', back: true, fn: phoneOpen });
    KIT.menu({ cls: 'phone', title: 'Texts', sub: L.length ? L.length + ' in your world' : 'No one else is in your world yet.', items: items }); }
  /* ---- update 227 (his ask): the conversation is the whole phone screen, like a real phone: a top bar (back, who it is,
     invite to the party, waypoint), the messages filling the screen, and a bar at the bottom to type in with a send
     button. No suggested texts. Typing goes only into the text box (it sits in its own little frame, so no key you type
     reaches the game: your character does not move and the phone does not close). Cumhead emojis: the face button opens
     a sheet of little Cumhead droplets; tapping one sends it straight away (with a controller too). ---- */
  var EMO = {
    grin: ['#f1e7d0', 'eyes', '<path d="M7.5 15.2q4.5 4.4 9 0q-4.5 1.6-9 0z" fill="#12040a"/><path d="M10 17q2 1.2 4 0q-2-1-4 0z" fill="#c4121c"/>'],
    lol: ['#f1e7d0', '<path d="M7.6 11.4q1.4-1.6 2.8 0M13.6 11.4q1.4-1.6 2.8 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>', '<path d="M7.6 14q4.4 5.4 8.8 0z" fill="#12040a"/><path d="M9.8 16.4q2.2 1.4 4.4 0q-2.2-.9-4.4 0z" fill="#c4121c"/><path d="M6.2 12.4q-.8 1.6.2 2.4q1-.8.2-2.4z" fill="#4adfff"/><path d="M17.8 12.4q.8 1.6-.2 2.4q-1-.8-.2-2.4z" fill="#4adfff"/>'],
    wink: ['#f1e7d0', '<ellipse cx="9.2" cy="11.4" rx="1.5" ry="2" fill="#fff" stroke="#12040a" stroke-width=".7"/><circle cx="9.5" cy="11.8" r=".8" fill="#12040a"/><path d="M13.4 11.6q1.5-1.2 3 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>', '<path d="M8.4 15q3.8 3 7.4-.6" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>'],
    love: ['#f1e7d0', '<path d="M9.2 13.4l-2-2a1.15 1.15 0 0 1 2-1.4a1.15 1.15 0 0 1 2 1.4z" fill="#ff2630"/><path d="M14.8 13.4l-2-2a1.15 1.15 0 0 1 2-1.4a1.15 1.15 0 0 1 2 1.4z" fill="#ff2630"/>', '<path d="M8.6 15.4q3.4 3.2 6.8 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>'],
    cool: ['#f1e7d0', '<path d="M6.4 10.4h11.2l-.4 1.2q-.4 1.8-2.4 1.8h-1.2q-1.4 0-1.6-1.4q-.2 1.4-1.6 1.4H9.2q-2 0-2.4-1.8z" fill="#12040a"/><path d="M8 11h1.4" stroke="#fff" stroke-width=".5"/>', '<path d="M9 16q3.4 1.4 6.2-.8" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>'],
    shock: ['#f1e7d0', '<circle cx="9.3" cy="11.2" r="1.9" fill="#fff" stroke="#12040a" stroke-width=".7"/><circle cx="14.7" cy="11.2" r="1.9" fill="#fff" stroke="#12040a" stroke-width=".7"/><circle cx="9.3" cy="11.2" r=".7" fill="#12040a"/><circle cx="14.7" cy="11.2" r=".7" fill="#12040a"/>', '<ellipse cx="12" cy="16.4" rx="1.6" ry="2" fill="#12040a"/>'],
    sad: ['#f1e7d0', '<path d="M7.6 9.4l2.6 1M16.4 9.4l-2.6 1" stroke="#12040a" stroke-width=".9" stroke-linecap="round"/><ellipse cx="9.4" cy="12" rx="1.2" ry="1.5" fill="#12040a"/><ellipse cx="14.6" cy="12" rx="1.2" ry="1.5" fill="#12040a"/><path d="M15.4 13.6q.9 1.8 0 2.6q-.9-.8 0-2.6z" fill="#4adfff"/>', '<path d="M9 17.4q3-2.6 6 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>'],
    angry: ['#ff8a7a', '<path d="M7.4 9.6l3 1.4M16.6 9.6l-3 1.4" stroke="#12040a" stroke-width="1.1" stroke-linecap="round"/><ellipse cx="9.6" cy="12.4" rx="1.1" ry="1.2" fill="#12040a"/><ellipse cx="14.4" cy="12.4" rx="1.1" ry="1.2" fill="#12040a"/>', '<path d="M8.8 17.2q3.2-2.2 6.4 0" stroke="#12040a" stroke-width="1.2" fill="none" stroke-linecap="round"/>'],
    devil: ['#f1e7d0', 'eyes', '<path d="M8 14.6q4 3.6 8 0q-4 1.4-8 0z" fill="#12040a"/><path d="M7.4 7.6l-1.2-2.8l2.8 1.6zM16.6 7.6l1.2-2.8l-2.8 1.6z" fill="#c4121c"/>'],
    sleepy: ['#f1e7d0', '<path d="M7.8 12q1.4.9 2.8 0M13.4 12q1.4.9 2.8 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>', '<ellipse cx="12" cy="16.2" rx="1" ry=".8" fill="#12040a"/><text x="16.4" y="7.6" font-size="4.4" font-weight="700" fill="#4adfff" font-family="sans-serif">z</text><text x="19" y="5" font-size="3.4" font-weight="700" fill="#4adfff" font-family="sans-serif">z</text>'],
    kiss: ['#f1e7d0', '<path d="M7.8 11.6q1.4-1.2 2.8 0M13.4 11.6q1.4-1.2 2.8 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/>', '<path d="M11 15.2q1.8.4 1 1.2q.9.6-.2 1.4" stroke="#12040a" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M17 15l-1.1-1.1a.65.65 0 0 1 1.1-.8a.65.65 0 0 1 1.1.8z" fill="#ff2630"/>'],
    drool: ['#f1e7d0', 'eyes', '<path d="M8 15q4 2.8 8 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M14.4 16.2q.9 2.4 0 3.4q-.9-1-0-3.4z" fill="#bfe8ff"/>'],
    splash: ['#f1e7d0', 'eyes', '<path d="M8 15q4 3.4 8 0q-4 1.2-8 0z" fill="#12040a"/><circle cx="4" cy="6" r="1.1" fill="#f1e7d0" stroke="#12040a" stroke-width=".5"/><circle cx="20.2" cy="7.4" r=".9" fill="#f1e7d0" stroke="#12040a" stroke-width=".5"/><circle cx="3.2" cy="11" r=".7" fill="#f1e7d0" stroke="#12040a" stroke-width=".5"/>'],
    thumbs: ['#f1e7d0', 'eyes', '<path d="M8.4 15q3.6 2.6 7.2 0" stroke="#12040a" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M17.6 19.6h2.6v-3h-1.6l.6-2q.2-1-.8-1l-1.6 2.8v3.2z" fill="#f1e7d0" stroke="#12040a" stroke-width=".6"/>'],
    eggplant: ['#f1e7d0', 'eyes', '<path d="M8.4 15q3.6 3 7.2 0q-3.6 1.2-7.2 0z" fill="#12040a"/><path d="M18.6 13.4q2.6 2 1.6 5q-1.4 2-3 .4q-1-1.6.4-3.6z" fill="#7a3a9a"/><path d="M18.4 13.4l.8-.8.6 1z" fill="#3a8a3a"/>'],
    skull: ['#d8cfc8', '<ellipse cx="9.4" cy="12" rx="1.7" ry="1.9" fill="#12040a"/><ellipse cx="14.6" cy="12" rx="1.7" ry="1.9" fill="#12040a"/>', '<path d="M11.4 14.6l.6-1l.6 1z" fill="#12040a"/><path d="M9 17h6M10.4 16.2v1.6M12 16.2v1.6M13.6 16.2v1.6" stroke="#12040a" stroke-width=".7"/>']
  };
  var EMOK = Object.keys(EMO), EMOC = {};
  function emoSrc(k) { if (EMOC[k]) return EMOC[k]; var e = EMO[k]; if (!e) return ''; var eyes = e[1] === 'eyes' ? '<ellipse cx="9.3" cy="11.4" rx="1.6" ry="2.1" fill="#fff" stroke="#12040a" stroke-width=".7"/><ellipse cx="14.7" cy="11.4" rx="1.6" ry="2.1" fill="#fff" stroke="#12040a" stroke-width=".7"/><circle cx="9.7" cy="11.9" r=".85" fill="#12040a"/><circle cx="14.3" cy="11.9" r=".85" fill="#12040a"/>' : e[1];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 1.6C10.6 4.6 4.2 10.4 4.2 15.2a7.8 7.8 0 0 0 15.6 0C19.8 10.4 13.4 4.6 12 1.6z" fill="' + e[0] + '" stroke="#12040a" stroke-width="1"/><path d="M8.2 7.4q1-1.6 2-2.6" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".8"/>' + eyes + e[2] + '</svg>';
    return (EMOC[k] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); }
  window.EMO227 = emoSrc; window.RICH227 = function (s) { return rich(s, false); };
  // text with the emoji codes ([:grin:]) drawn as little Cumheads; a message that is only emojis is drawn big
  function rich(s, big) { var t = esc(s), only = String(s).replace(/\[:[a-z]+:\]/g, '').trim() === '', n = (String(s).match(/\[:[a-z]+:\]/g) || []).length, sz = big !== false && only && n && n <= 3 ? 44 : 18;
    return t.replace(/\[:([a-z]+):\]/g, function (m, k) { return EMO[k] ? '<img src="' + emoSrc(k) + '" alt="' + k + '" style="width:' + sz + 'px;height:' + sz + 'px;vertical-align:' + (sz > 20 ? 'middle' : '-4px') + ';margin:0 1px">' : m; }); }
  function plain(s) { return String(s).replace(/\[:([a-z]+):\]/g, function (m, k) { return EMO[k] ? '(' + k + ')' : m; }); }
  (function () { var st = document.createElement('style'); st.textContent = [
    '#menu.tx227 .mbox{padding:0!important;gap:0!important;overflow:hidden}#menu.tx227 .mbox::after{display:none!important}#menu.tx227 .mbox>h1,#menu.tx227 .mbox>.msub,#menu.tx227 .mclose{display:none!important}',
    '#menu.tx227 .mhtml{flex:1;display:flex;flex-direction:column;min-height:0;position:static!important}#menu.tx227 .mlist{position:absolute!important;left:0;bottom:0;width:1px;height:1px;overflow:hidden;opacity:0}',
    '.t7{flex:1;display:flex;flex-direction:column;min-height:0;font-family:"Archivo Narrow",sans-serif}',
    '.t7h{display:flex;align-items:center;gap:8px;padding:calc(26px + env(safe-area-inset-top,0px)) 10px 8px;background:rgba(18,8,11,.96);border-bottom:1px solid #3a1315}',
    '.t7h button,.t7c button,.t7e button,.t7j button{appearance:none;border:0;background:none;color:#f1e7d0;cursor:pointer;font:inherit}',
    '.t7h .t7bk{font-size:26px;line-height:1;padding:0 6px;color:#ff2630}.t7h img{width:34px;height:34px;border-radius:50%;background:#2a1216;padding:3px;box-sizing:border-box}',
    '.t7h .t7nm{flex:1;min-width:0;line-height:1.15}.t7h .t7nm b{display:block;color:#fff;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.t7h .t7nm small{color:#a6968f;font-size:11px}',
    '.t7h .t7ic{width:34px;height:34px;border-radius:50%;background:#2a1216!important;font-size:15px!important}',
    '.t7m{flex:1;overflow-y:auto;padding:10px 10px 6px;min-height:0;background:radial-gradient(circle at 70% 10%,rgba(90,10,16,.35),transparent 60%)}',
    '.t7j{padding:6px 10px;background:#1a0a0e;border-top:1px solid #3a1315}.t7j button{width:100%;padding:9px;border-radius:12px;background:#c4121c!important;font-weight:700;letter-spacing:.08em}',
    '.t7e{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;padding:8px;background:#12080a;border-top:1px solid #3a1315}.t7e[hidden]{display:none}.t7e button{padding:4px;border-radius:10px}.t7e button img{width:100%;max-width:34px;display:block;margin:auto}',
    '.t7c{display:flex;align-items:center;gap:6px;padding:8px 8px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(18,8,11,.96);border-top:1px solid #3a1315}',
    '.t7c iframe{flex:1;height:38px;border:1px solid #5a1a1e;border-radius:19px;background:#0a0406;min-width:0}',
    '.t7c .t7emo img{width:28px;height:28px}.t7c .t7send{width:38px;height:38px;border-radius:50%;background:#c4121c!important;font-size:17px!important}',
    '.t7 .hs-focus{outline:2px solid #ffe36a!important}',
    /* on a phone held upright: the phone and the pause menu fill the whole screen */
    '@media (orientation:portrait) and (max-width:760px){#menu.phone,#menu.pause227{position:fixed!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;z-index:60;padding:0!important;align-items:stretch!important;justify-content:stretch!important}',
    '#menu.phone .mbox,#menu.pause227 .mbox{width:100vw!important;max-width:100vw!important;height:100vh!important;height:100dvh!important;max-height:none!important;min-height:0!important;border-radius:0!important;box-shadow:none!important;margin:0!important}',
    '#menu.phone .mbox{padding-top:calc(34px + env(safe-area-inset-top,0px))!important;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))!important}#menu.phone .mbox::after{display:none!important}#menu.phone .pbar{top:calc(8px + env(safe-area-inset-top,0px))!important}',
    '#menu.phone.tx227 .mbox{padding:0!important}#menu.pause227 .mbox{padding-top:calc(24px + env(safe-area-inset-top,0px))!important;justify-content:center;overflow-y:auto}}'
  ].join('\n'); document.head.appendChild(st); })();
  var kmP = KIT.menu; KIT.menu = function (o) { if (o && o.title === 'Paused' && !/pause227/.test(o.cls || '')) o.cls = ((o.cls || '') + ' pause227').trim(); return kmP.apply(this, arguments); };
  function refreshThread() { if (G.phone && TX.open && KIT.menuOpen()) { var el = document.getElementById('tx221'); if (el) { el.innerHTML = bubbles(TX.open); el.scrollTop = 1e6; } } }
  function bubbles(id) { var th = TX.th[id] || []; if (!th.length) return '<div style="color:#a6968f;text-align:center;padding:30px 12px;font-size:13px">No messages yet. Say hello.</div>';
    return th.map(function (e) { var only = String(e.s).replace(/\[:[a-z]+:\]/g, '').trim() === ''; return '<div style="display:flex;justify-content:' + (e.me ? 'flex-end' : 'flex-start') + ';margin:5px 0"><div style="max-width:78%;padding:' + (only ? '2px 4px' : '7px 12px') + ';border-radius:18px;' + (only ? 'background:none' : e.me ? 'background:#c4121c;color:#fff;border-bottom-right-radius:5px' : 'background:#2a2226;color:#f1e7d0;border-bottom-left-radius:5px') + ';font:14px \'Archivo Narrow\',sans-serif;line-height:1.3;word-wrap:break-word">' + (id === 'party' && !e.me && e.who ? '<b style="color:#ffe36a;font-size:12px">' + esc(e.who) + '</b><br>' : '') + rich(e.s) + '</div></div>'; }).join(''); }
  function openThread(id) { if (!online()) return; if (!G.phone) { G.phone = 1; } TX.open = id; TX.unread[id] = 0; var th = TX.th[id] || [], inv = th.filter(function (e) { return e.inv; }).pop(), pl = O.players[id];
    var showJoin = inv && !(TX.party && TX.party.m[O.me.id] && TX.party.lead === inv.inv), face = pl && CAST[pl.char] ? CAST[pl.char].name : '';
    var html = '<div class="t7"><div class="t7h"><button class="t7bk" data-a="back" aria-label="Back">‹</button><img src="' + emoSrc(id === 'party' ? 'splash' : 'grin') + '" alt=""><div class="t7nm"><b>' + esc(id === 'party' ? 'Party' : nm(id)) + '</b><small>' + esc(id === 'party' ? partyIds().map(nm).join(', ') : (face ? face + ' · ' : '') + distTo(id) + ' away') + '</small></div>' +
      (id !== 'party' && pl ? '<button class="t7ic" data-a="inv" aria-label="Invite to the party" title="Invite to the party">👥</button><button class="t7ic" data-a="way" aria-label="Waypoint" title="Waypoint">📍</button>' : '') + '</div>' +
      '<div class="t7m" id="tx221">' + bubbles(id) + '</div>' + (showJoin ? '<div class="t7j"><button data-a="join">JOIN ' + esc(nm(inv.inv).toUpperCase()) + '\'S PARTY</button></div>' : '') +
      '<div class="t7e" id="t7e" hidden>' + EMOK.map(function (k) { return '<button data-e="' + k + '" aria-label="' + k + '"><img src="' + emoSrc(k) + '" alt=""></button>'; }).join('') + '</div>' +
      '<div class="t7c"><button class="t7emo" data-a="emo" aria-label="Emojis"><img src="' + emoSrc('grin') + '" alt=""></button><iframe id="t7if" title="Message"></iframe><button class="t7send" data-a="send" aria-label="Send">➤</button></div></div>';
    KIT.menu({ cls: 'phone tx227', html: html, items: [{ label: 'BACK', back: true, fn: textsApp }] });
    var root = document.querySelector('#menu .t7'), lst = document.querySelector('#menu .mlist'); if (lst) lst.setAttribute('data-pad-skip', ''); if (!root) return;
    var box = document.getElementById('tx221'); if (box) box.scrollTop = 1e6;
    // the text box lives in its own little frame: what you type never reaches the game
    var fr = document.getElementById('t7if'), inp = null; function sendNow() { if (!inp) return; var v = inp.value; if (!String(v).trim()) return; send(id, v); inp.value = ''; try { inp.focus(); } catch (e) {} }
    try { var d = fr.contentDocument; d.open(); d.write('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#0a0406;overflow:hidden}input{box-sizing:border-box;width:100%;height:100%;border:0;outline:0;background:transparent;color:#f1e7d0;font:15px "Archivo Narrow",Arial,sans-serif;padding:0 14px}input::placeholder{color:#7a6a66}</style></head><body><input id="i" maxlength="140" placeholder="Text message" autocomplete="off" enterkeyhint="send"></body></html>'); d.close();
      inp = d.getElementById('i'); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); sendNow(); } else if (e.key === 'Escape') { inp.blur(); window.focus(); } }); } catch (e) {}
    root.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var a = b.getAttribute('data-a'), k = b.getAttribute('data-e'); try { sfx.play('select'); } catch (x) {}
      if (k) { send(id, '[:' + k + ':]'); return; }
      if (a === 'back') textsApp(); else if (a === 'send') sendNow(); else if (a === 'emo') { var em = document.getElementById('t7e'); em.hidden = !em.hidden; var bx = document.getElementById('tx221'); if (bx) bx.scrollTop = 1e6; }
      else if (a === 'inv') invite(id); else if (a === 'way') { var s = O.players[id] && O.players[id].s; if (s) { SV.way = [s.x, s.z]; toast('Waypoint set.'); } } else if (a === 'join') { join(inv.inv); textsApp(); } }); }
  function partyMenu() { if (!TX.party) { TX.party = { lead: O.me.id, m: {} }; TX.party.m[O.me.id] = O.me.name; toast('Party started. Invite people from TEXTS.'); }
    var lead = TX.party.lead === O.me.id, items = [];
    Object.keys(TX.party.m).forEach(function (id) { if (id === O.me.id) { items.push({ label: O.me.name + ' (you)' + (lead ? '  · leader' : ''), dis: true }); return; } items.push({ label: TX.party.m[id] + (id === TX.party.lead ? '  · leader' : ''), sub: distTo(id), fn: function () { var sub = [{ label: 'TEXT', fn: function () { openThread(id); } }, { label: 'WAYPOINT', fn: function () { var s = O.players[id] && O.players[id].s; if (s) { SV.way = [s.x, s.z]; toast('Waypoint set.'); } } }]; if (lead) sub.push({ label: 'REMOVE FROM PARTY', fn: function () { kick(id); partyMenu(); } }); sub.push({ label: 'BACK', back: true, fn: partyMenu }); KIT.menu({ cls: 'phone', title: TX.party.m[id], items: sub }); } }); });
    if (lead) others().filter(function (id) { return !TX.party.m[id]; }).forEach(function (id) { items.push({ label: 'INVITE ' + nm(id).toUpperCase(), fn: function () { invite(id); partyMenu(); } }); });
    items.push({ label: 'PARTY CHAT', fn: function () { openThread('party'); } }); items.push({ label: 'LEAVE THE PARTY', fn: function () { leave(); textsApp(); } }); items.push({ label: 'BACK', back: true, fn: textsApp });
    KIT.menu({ cls: 'phone', title: 'The Party', sub: lead ? 'You lead it.' : 'Led by ' + (TX.party.m[TX.party.lead] || 'someone'), items: items }); }
  /* the phone: the TEXTS app, and no locked apps */
  PIC2.texts221 = ['#2ad06a', '#0e5a2a', '<path d="M12 16 h36 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-20 l-10 8 v-8 h-6 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#fff"/>'];
  var km = KIT.menu; KIT.menu = function (o) { if (o && /(^| )phone( |$)/.test(o.cls || '') && /home/.test(o.cls || '') && o.items && !o.tx221) { o.tx221 = 1;
      o.items = o.items.filter(function (it) { return !(it && /Locked/.test(it.label || '')); });
      var n = 0; for (var k in TX.unread) n += TX.unread[k] || 0; o.items.unshift({ label: picon2('texts221') + 'Texts' + (n ? ' (' + n + ')' : ''), cls: 'app', fn: textsApp }); } return km.apply(this, arguments); };
  /* party members on the map and the minimap */
  var dm = typeof drawMinimap === 'function' ? drawMinimap : null;
  setInterval(function () { if (!online() || !TX.party || !P) { TX.blips = null; return; } TX.blips = partyIds().map(function (id) { var s = O.players[id] && O.players[id].s; return s ? { x: s.x, z: s.z, n: nm(id) } : null; }).filter(Boolean); }, 500);
  window.PARTYBLIPS221 = function () { return TX.blips || []; };
})();
(function () { var bl = blipList; blipList = function () { var L = bl.apply(this, arguments); try { (window.PARTYBLIPS221 ? PARTYBLIPS221() : []).forEach(function (b) { L.push({ x: b.x, z: b.z, c: '#2ad06a', icon: 'P', big: 1 }); }); } catch (e) {} return L; }; })();
/* ---- update 223 (his report: "signs are flickering a lot more now"): the camera's near limit follows how far the camera is
   from you (up to 1.2 m), which gives the depth test three times the precision at a distance, so faces close together
   (signs on walls, windows, kerbs) stop fighting. ---- */
(function () { var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); try { if (P && G.mode === 'play' && !G.interior && !(window.FP213 && FP213())) { var t = P.state === 'car' && P.veh ? P.veh : P, d = Math.hypot(CAM.x - t.x, CAM.y - ((t.y || 0) + 1.4), CAM.z - t.z), air = P.state === 'car' && P.veh && (P.veh.t.cls === 'plane' || P.veh.t.cls === 'heli'); window.GLNEAR = air ? 1.5 : clamp(d * 0.3, 0.4, 1.2); } } catch (e) {} return L; }; })();
/* ---- update 223 (his asks: "greebos grotto looks too basic too, jonathan is invisible")
   - Outside the Grotto: a cobbled path from the cave mouth with lanterns along it, GREEBO'S GROTTO on a carved sign, a
     pie stall with a striped awning and pies on the counter, picnic tables with pies on them, flower beds, a huge cream
     pie with a cherry sat on top of the hill, fairy lights over the mouth, and Sir Johnathan's own little cat flap door
     at the bottom of his scratching tower. Warm light round it at night.
   - Sir Johnathan shows: curled up asleep on his bed in the Grotto (tail swishing), and sat at the foot of his
     scratching tower outside. ---- */
(function () {
  HIPAINT.sg_grotto223 = parkSign("GREEBO'S GROTTO", '#3a2410', '#ffe36a');
  var gb = LMBUILD.grotto; LMBUILD.grotto = function (o, p) { gb.apply(this, arguments); var m = o.m, g = o.glow, y = p.h, X = p.x, Z = p.z;
    function G(x, z) { return groundY(x, z); }
    // the path
    for (var k = 0; k < 12; k++) { var pz = Z + 7 + k * 1.1, px = X + Math.sin(k * 0.5) * 0.6; for (var c = -1; c <= 1; c++) { var sx = px + c * 0.75 + (k % 2) * 0.3, sy = G(sx, pz); ell(m, sx, sy + 0.02, pz, 0.36, 0.06, 0.42, ['#8a8478', '#9a9488', '#7a746a'][(k + c + 3) % 3], 6, 2); } }
    // lanterns
    [8.5, 12.5, 16.5].forEach(function (dz) { [-1, 1].forEach(function (s) { var lx = X + s * 2.0, lz = Z + dz, ly = G(lx, lz); tub(m, [lx, ly, lz], [lx, ly + 1.6, lz], 0.05, 0.05, '#2a1a12', 5); boxC(m, lx - 0.16, ly + 1.6, lz - 0.16, lx + 0.16, ly + 1.65, lz + 0.16, '#2a1a12'); boxC(g, lx - 0.12, ly + 1.65, lz - 0.12, lx + 0.12, ly + 1.95, lz + 0.12, '#ffc860'); tub(m, [lx, ly + 1.95, lz], [lx, ly + 2.1, lz], 0.2, 0.02, '#2a1a12', 6, { cap0: 1 }); addPost(lx, lz, 0.12, ly, ly + 2); }); });
    // the sign
    sign(m, g, X - 5.5, Z + 15, 0, G(X - 5.5, Z + 15), 'sg_grotto223', 4.2);
    // fairy lights over the mouth
    for (var f = 0; f <= 16; f++) { var t = f / 16, a = Math.PI * t; ell(g, X - Math.cos(a) * 4.6, y + 4.1 + Math.sin(a) * 2.6, Z + 6.55, 0.07, 0.07, 0.07, ['#ff2630', '#ffe36a', '#7aff6a', '#4adfff'][f % 4], 4, 2); }
    // the pie stall
    var sx0 = X - 11, sz0 = Z + 9, sy0 = G(sx0, sz0); boxC(m, sx0 - 1.8, sy0, sz0 - 0.7, sx0 + 1.8, sy0 + 1.05, sz0 + 0.7, '#7a4a24'); boxC(m, sx0 - 1.9, sy0 + 1.05, sz0 - 0.8, sx0 + 1.9, sy0 + 1.12, sz0 + 0.8, '#c8a878');
    [-1.7, 1.7].forEach(function (u) { [-0.6, 0.6].forEach(function (v) { tub(m, [sx0 + u, sy0 + 1.1, sz0 + v], [sx0 + u, sy0 + 2.6, sz0 + v], 0.05, 0.05, '#5a3a1a', 5); }); });
    for (var st = 0; st < 8; st++) { var ax = sx0 - 2 + st * 0.5; m.quad([ax, sy0 + 2.6, sz0 - 0.9], [ax + 0.5, sy0 + 2.6, sz0 - 0.9], [ax + 0.5, sy0 + 2.35, sz0 + 1.3], [ax, sy0 + 2.35, sz0 + 1.3], UV1, TL('white'), st % 2 ? [0.62, 0.06, 0.08] : [0.62, 0.6, 0.55], [0, 0.95, 0.3]); }
    for (var pi = 0; pi < 5; pi++) { var qx = sx0 - 1.4 + pi * 0.7; tub(m, [qx, sy0 + 1.12, sz0], [qx, sy0 + 1.22, sz0], 0.26, 0.24, '#d8a050', 10, { cap: 1 }); ell(m, qx, sy0 + 1.25, sz0, 0.2, 0.08, 0.2, '#fff6dc', 8, 3); } addBox(sx0 - 1.9, sz0 - 0.8, sx0 + 1.9, sz0 + 0.8, sy0, sy0 + 1.1);
    // picnic tables
    [[X + 6, Z + 11], [X + 9, Z + 15], [X + 5, Z + 18]].forEach(function (q) { var ty = G(q[0], q[1]); boxC(m, q[0] - 1.1, ty + 0.72, q[1] - 0.45, q[0] + 1.1, ty + 0.78, q[1] + 0.45, '#8a5a2a'); [-0.8, 0.8].forEach(function (s) { boxC(m, q[0] - 1.1, ty + 0.42, q[1] + s - 0.15, q[0] + 1.1, ty + 0.47, q[1] + s + 0.15, '#7a4a24'); boxC(m, q[0] + s * 1.1 - 0.06, ty, q[1] - 0.9, q[0] + s * 1.1 + 0.06, ty + 0.72, q[1] + 0.9, '#5a3a1a'); }); tub(m, [q[0] + 0.3, ty + 0.78, q[1]], [q[0] + 0.3, ty + 0.86, q[1]], 0.22, 0.2, '#d8a050', 10, { cap: 1 }); ell(m, q[0] + 0.3, ty + 0.88, q[1], 0.17, 0.06, 0.17, '#fff6dc', 8, 3); addBox(q[0] - 1.1, q[1] - 0.95, q[0] + 1.1, q[1] + 0.95, ty, ty + 0.8); });
    // flower beds along the path
    [[-3.6, 10], [3.6, 10], [-3.6, 14.5], [3.6, 14.5]].forEach(function (q) { var fx = X + q[0], fz = Z + q[1], fy = G(fx, fz); boxC(m, fx - 0.7, fy, fz - 1.4, fx + 0.7, fy + 0.25, fz + 1.4, '#5a3a24'); for (var fl = 0; fl < 10; fl++) { var ox = fx - 0.5 + (fl % 3) * 0.5, oz = fz - 1.2 + Math.floor(fl / 3) * 0.75; tub(m, [ox, fy + 0.25, oz], [ox, fy + 0.5, oz], 0.015, 0.015, '#2e6a26', 3); ell(m, ox, fy + 0.53, oz, 0.09, 0.06, 0.09, ['#ff2630', '#ffe36a', '#ff7ab0', '#f1e7d0'][fl % 4], 5, 3); } });
    // the giant pie on the hill
    var hy = y + 9.4, hz = Z - 6; tub(m, [X, hy, hz], [X, hy + 1.4, hz], 4.2, 3.9, '#d8a050', 18, { cap: 1 }); for (var r = 0; r < 18; r++) { var ra = r / 18 * 6.283; ell(m, X + Math.cos(ra) * 4.1, hy + 1.35, hz + Math.sin(ra) * 4.1, 0.55, 0.4, 0.55, '#b8803a', 6, 3); } ell(m, X, hy + 1.6, hz, 3.6, 0.7, 3.6, '#fff6dc', 14, 5); ell(m, X, hy + 2.5, hz, 0.6, 0.6, 0.6, '#c4121c', 10, 6); tub(m, [X, hy + 3, hz], [X + 0.3, hy + 3.8, hz], 0.05, 0.03, '#3a6a2a', 4);
    // Sir Johnathan's cat flap
    var tx = X + 12, tz = Z + 4, ty2 = G(tx, tz); boxC(m, tx - 0.4, ty2, tz + 0.55, tx + 0.4, ty2 + 0.6, tz + 0.65, '#3a2410'); ell(m, tx, ty2 + 0.3, tz + 0.66, 0.25, 0.25, 0.02, '#12040a', 10, 4);
    o.lights = (o.lights || []).concat([{ x: X, y: y + 3, z: Z + 12, c: [1, 0.75, 0.4], r: 16 }]); p.cat223 = { x: tx + 0.2, z: tz + 1.3, y: ty2 }; o.r = Math.max(o.r || 0, 60); };
  // the cat: outside at his tower, inside on his bed
  var dws = drawWorldStuff; drawWorldStuff = function () { dws.apply(this, arguments); if (G.interior || typeof drawCat !== 'function' || G.catGone) return; POIS.forEach(function (p) { if (p.k !== 'grotto' || !p.cat223 || dist2(p.x, p.z, CAM.x, CAM.z) > 90 * 90) return; var c = p.cat223; drawCat(c.x, c.y, c.z, 0.4 + Math.sin(G.t * 0.3) * 0.3, 0, 0, 1); }); };
  var di = drawInterior; drawInterior = function (look) { di.apply(this, arguments); var I = G.interior, R0 = I && ROOMS[I.key]; if (!R0 || R0.place !== 'grotto' || typeof drawCat !== 'function') return; var C = HOM3D.cat(); R3.draw(C.mesh, ATT, { m: MD(3, 0.32, 5, G.t * 0.05 + Math.sin(G.t * 0.7) * 0.08, -0.12, 0, CATSC * 0.8) }); };
})();
/* ---- update 223 (his report: the Bone Pit clinic is underwater, "in fact this whole area could look a lot better"): about
   a third of the Bone Pit's dry ground sat below the water line, so the lake drowned it. All of that ground is lifted
   clear of the water (keeping its shape, just higher), and the pit is dressed: giant rib cages arching out of the dirt,
   skulls, scattered bones and leg bones, bone fences and a few smoking bonfires. ---- */
(function () { var d = DIST.filter(function (q) { return q.id === 'bone'; })[0]; if (!d) return; var id = DIST.indexOf(d), n = 0;
  for (var j = 0; j < MH; j++) for (var i = 0; i < MW; i++) { var t = j * MW + i; if (DM[t] !== id || isWaterK(KM[t])) continue; var h = HT[t]; if (h < WATERY + 0.5) { HT[t] = WATERY + 0.5 + Math.max(0, h + 4) * 0.08; n++; } }
  window.BONE223 = { n: n, d: d }; })();
(function () { var B = window.BONE223; if (!B) return; var MESH = null, d = B.d;
  function bone(m, x, y, z, a, L, r) { var c = Math.cos(a), s = Math.sin(a); tub(m, [x - c * L / 2, y, z + s * L / 2], [x + c * L / 2, y, z - s * L / 2], r, r, '#e8dcc0', 6); [-1, 1].forEach(function (e) { ell(m, x + e * c * L / 2, y, z - e * s * L / 2, r * 1.9, r * 1.6, r * 1.9, '#efe4c8', 6, 4); }); }
  function skull(m, x, y, z, a, k) { ell(m, x, y + 0.9 * k, z, 1.1 * k, 0.95 * k, 1.2 * k, '#efe4c8', 10, 7); ell(m, x + Math.sin(a) * 0.8 * k, y + 0.45 * k, z + Math.cos(a) * 0.8 * k, 0.7 * k, 0.45 * k, 0.6 * k, '#e8dcc0', 8, 4); [-1, 1].forEach(function (e) { ell(m, x + Math.sin(a) * 1.0 * k + Math.cos(a) * e * 0.42 * k, y + 1.0 * k, z + Math.cos(a) * 1.0 * k - Math.sin(a) * e * 0.42 * k, 0.28 * k, 0.3 * k, 0.12 * k, '#12040a', 6, 4); }); }
  function ribs(m, x, y, z, a, k) { var c = Math.cos(a), s = Math.sin(a); tub(m, [x - c * 4 * k, y + 0.3, z + s * 4 * k], [x + c * 4 * k, y + 0.5, z - s * 4 * k], 0.35 * k, 0.3 * k, '#e8dcc0', 8); for (var r = 0; r < 7; r++) { var u = -3.3 + r * 1.1, bx = x + c * u * k, bz = z - s * u * k; [-1, 1].forEach(function (e) { var prev = [bx, y + 0.4, bz]; for (var q = 1; q <= 5; q++) { var an = q / 5 * Math.PI * 0.55, px = bx + s * e * Math.sin(an) * 3 * k, pz = bz + c * e * Math.sin(an) * 3 * k, py = y + 0.4 + (1 - Math.cos(an)) * 0.2 + Math.sin(an * 1.6) * 3.2 * k; tub(m, prev, [px, py, pz], 0.16 * k, 0.14 * k, '#efe4c8', 5); prev = [px, py, pz]; } }); } }
  function build() { var m = new R3.Mesh(), g = new R3.Mesh(), rs = 0; function rnd() { rs++; return hash2(rs, 77, 223); }
    function spot(R) { for (var k = 0; k < 40; k++) { var a = rnd() * 6.283, r = rnd() * R, x = d.cx + Math.cos(a) * r, z = d.cz + Math.sin(a) * r, kk = kAt(x, z); if (kk === K_ROAD || kk === K_BRIDGE || isWaterK(kk) || roadF(x, z) < 4 || near(BGRID, x, z, 6).length || CLINICS.some(function (c) { return dist2(c.x, c.z, x, z) < 22 * 22; }) || POIS.some(function (p) { return p.k !== 'clinic' && dist2(p.x, p.z, x, z) < 16 * 16; })) continue; return [x, z]; } return null; }
    for (var i = 0; i < 5; i++) { var p = spot(150); if (p) { var y = groundY(p[0], p[1]); ribs(m, p[0], y - 0.3, p[1], rnd() * 6.283, 0.8 + rnd() * 0.6); addPost(p[0], p[1], 2.5, y, y + 3); } }
    for (var i2 = 0; i2 < 7; i2++) { var p2 = spot(170); if (p2) { var y2 = groundY(p2[0], p2[1]); skull(m, p2[0], y2 - 0.2, p2[1], rnd() * 6.283, 0.8 + rnd() * 1.6); addPost(p2[0], p2[1], 1.2, y2, y2 + 2); } }
    for (var i3 = 0; i3 < 90; i3++) { var p3 = spot(190); if (p3) bone(m, p3[0], groundY(p3[0], p3[1]) + 0.08, p3[1], rnd() * 6.283, 0.7 + rnd() * 1.4, 0.06 + rnd() * 0.06); }
    for (var i4 = 0; i4 < 4; i4++) { var p4 = spot(140); if (!p4) continue; var y4 = groundY(p4[0], p4[1]); for (var b = 0; b < 8; b++) { var ab = b / 8 * 6.283; tub(m, [p4[0] + Math.cos(ab) * 0.8, y4, p4[1] + Math.sin(ab) * 0.8], [p4[0] + Math.cos(ab) * 0.1, y4 + 0.9, p4[1] + Math.sin(ab) * 0.1], 0.07, 0.05, '#e8dcc0', 5); } ell(g, p4[0], y4 + 0.35, p4[1], 0.45, 0.6, 0.45, '#ff6a10', 8, 5); ell(g, p4[0], y4 + 0.6, p4[1], 0.25, 0.4, 0.25, '#ffe36a', 6, 4); (B.fires = B.fires || []).push([p4[0], y4 + 1.2, p4[1]]); }
    // bone fences along the roads through the pit
    RE.forEach(function (E) { if (E.off) return; for (var s = 6; s < E.len - 6; s += 2.2) { [-1, 1].forEach(function (sd) { var q = edgeAt(E, s, sd > 0, E.w / 2 + 1.6); if (DIST[DM[Math.floor(q.z / CT) * MW + Math.floor(q.x / CT)]] !== d) return; var kq = kAt(q.x, q.z); if (kq === K_ROAD || kq === K_BRIDGE || isWaterK(kq)) return; var y = groundY(q.x, q.z); tub(m, [q.x, y, q.z], [q.x, y + 1.1, q.z], 0.07, 0.06, '#e8dcc0', 5); ell(m, q.x, y + 1.15, q.z, 0.12, 0.12, 0.12, '#efe4c8', 6, 3); if (Math.floor(s / 2.2) % 3 === 0) skull(m, q.x, y + 0.85, q.z, q.a || 0, 0.15); }); } });
    MESH = { m: m.upload(), g: g.upload() }; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || dist2(d.cx, d.cz, CAM.x, CAM.z) > 420 * 420) return; if (!MESH) { if (typeof placeClinics === 'function') placeClinics(); build(); } R3.draw(MESH.m, ATT); R3.draw(MESH.g, ATT, { lit: false, tint: [1, 0.8 + 0.2 * Math.sin(G.t * 9), 0.8] }); if (G.dynLights && (G.time < 7 || G.time > 19)) (B.fires || []).forEach(function (f) { if (dist2(f[0], f[2], CAM.x, CAM.z) < 90 * 90) G.dynLights.push({ x: f[0], y: f[1], z: f[2], r: 9, c: [1, 0.5, 0.15], k: 1.2, life: 0.02 }); }); };
})();
