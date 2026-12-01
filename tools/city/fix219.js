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
