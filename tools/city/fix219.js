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
    R3.draw(M.dk, ATT, { m: Mf, lit: false, offset: 3 }); R3.draw(M.f, ATT, { m: Mf });
    var up = OPEN * M.H, n = Math.ceil((M.H - up) / 0.135); for (var k = 0; k < n; k++) { var sy = up + k * 0.135; if (sy > M.H - 0.02) break; R3.draw(M.sl, ATT, { m: MM(Mf, MD(0, sy, 0.03, 0, 0, 0)) }); } };
  var st = stepCamera; stepCamera = function (dt) { G.dtLast = dt; return st.apply(this, arguments); };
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
