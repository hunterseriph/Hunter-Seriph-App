/* ---------- update 241 (his asks: "the phone is floating in the wrong place when youre taking a call, the bed is the wrong
   way round theres a big red box for some reason and a plant inside the box, and a table in the way ... it needs to be
   black with bits of red and have gothic feel to it, with some red neon light. the clubhouse needs to look way cooler"):
   - The phone sits in Cumhead's hand at his ear on a call (it was put where the hand used to be and floated beside his
     head).
   - The Clubhouse, made over: black damask walls with a dark red pattern, a black and oxblood marble floor, a black
     ceiling, black wainscoting with a red trim, a red neon strip round the top of the room, THE CLUBHOUSE in red neon
     over the bar, two tall gothic arched windows of red stained glass either side of the door with red velvet curtains,
     a black iron chandelier of candles, tall iron candelabras, skull candles on the bar, and red light everywhere.
   - The old red jukebox box (the one with the plant inside it) and the table in the middle are gone.
   - The bed is a black gothic four-poster with its head against the wall: black posts with spires, a canopy, red
     velvet drapes and valance, a black duvet with the red sheet turned down, black and red pillows and a red buttoned
     headboard. ---------- */
(function () {
  /* ================= the phone in his hand ================= */
  var dp = drawPlayer; drawPlayer = function () { window.__drawP241 = 1; window.PHANDL241 = null; try { return dp.apply(this, arguments); } finally { window.__drawP241 = 0; } };
  var PHM = null; drawPhoneProp = function () { var S = PHONE; if (!S || S.st !== 'call' || P.state !== 'foot') return; var H = window.PHANDL241; if (!H) return;
    if (!PHM) { var m = new R3.Mesh(); boxC(m, -0.035, -0.07, -0.01, 0.035, 0.07, 0.01, '#12040a'); boxC(m, -0.03, -0.06, 0.011, 0.03, 0.06, 0.013, '#4adfff'); PHM = m.upload(); }
    var a = P.a, rx = Math.cos(a), rz = -Math.sin(a), hx = H[12] - P.x, hz = H[14] - P.z, side = hx * rx + hz * rz >= 0 ? 1 : -1, fx = Math.sin(a), fz = Math.cos(a); R3.draw(PHM, ATT, { m: MD(P.x + rx * side * 0.36 + fx * 0.03, H[13] + 0.12, P.z + rz * side * 0.36 + fz * 0.03, a + Math.PI / 2, 0.12, 0, 1.3) }); }; // against the side of his head, on the side of the hand that holds it // in his hand, held against his cheek

  /* ================= the Clubhouse ================= */
  if (window.ROOMS && ROOMS.club) { ROOMS.club.props = ['bar', 'bed', 'spraystation', 'stims']; ROOMS.club.wall = 'goth241_wall'; ROOMS.club.floor = 'goth241_floor'; }
  HIPAINT.goth241_wall = function (g) { g.fillStyle = '#0d0a0c'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#2a080d';
    function fleur(x, y, s) { g.beginPath(); g.moveTo(x, y - 9 * s); g.bezierCurveTo(x + 4 * s, y - 5 * s, x + 4 * s, y - 1 * s, x, y + 2 * s); g.bezierCurveTo(x - 4 * s, y - 1 * s, x - 4 * s, y - 5 * s, x, y - 9 * s); g.fill(); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 8 * s, y - 6 * s, x + 10 * s, y + 2 * s, x + 3 * s, y + 4 * s); g.lineTo(x, y + 3 * s); g.fill(); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 8 * s, y - 6 * s, x - 10 * s, y + 2 * s, x - 3 * s, y + 4 * s); g.lineTo(x, y + 3 * s); g.fill(); g.fillRect(x - 5 * s, y + 4 * s, 10 * s, 1.5 * s); g.beginPath(); g.moveTo(x - 2 * s, y + 5 * s); g.lineTo(x + 2 * s, y + 5 * s); g.lineTo(x, y + 9 * s); g.fill(); }
    [[16, 16], [48, 48], [48, -16], [-16, 48], [16, 80], [80, 16]].forEach(function (q) { fleur(q[0], q[1], 1.15); });
    g.strokeStyle = 'rgba(70,10,18,.55)'; g.lineWidth = 1; for (var i = -64; i < 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.stroke(); g.beginPath(); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); } };
  HIPAINT.goth241_floor = function (g) { for (var y = 0; y < 2; y++) for (var x = 0; x < 2; x++) { var dkk = (x + y) % 2 === 0; g.fillStyle = dkk ? '#0c0a0b' : '#3a0810'; g.fillRect(x * 32, y * 32, 32, 32);
      g.strokeStyle = dkk ? 'rgba(90,80,85,.35)' : 'rgba(150,40,50,.4)'; g.lineWidth = 0.7; g.beginPath(); var sx = x * 32 + 3 + (x * 7 + y * 13) % 20, sy = y * 32; g.moveTo(sx, sy); g.bezierCurveTo(sx + 8, sy + 10, sx - 4, sy + 18, sx + 10, sy + 32); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(0, 0, 64, 1); g.fillRect(0, 32, 64, 1); g.fillRect(0, 0, 1, 64); g.fillRect(32, 0, 1, 64); };
  HIPAINT.goth241_neon = function (g) { g.clearRect(0, 0, 64, 64); g.save(); g.scale(1, 64 / 13); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '8px "Pirata One", serif'; var t = 'The Clubhouse', w = g.measureText(t).width, k = Math.min(1, 58 / w);
    g.translate(32, 6.8); g.scale(k, 1); g.shadowColor = '#ff2630'; g.shadowBlur = 3; g.fillStyle = '#ff4a50'; g.fillText(t, 0, 0); g.shadowBlur = 0; g.fillStyle = '#ffd0d0'; g.fillText(t, 0, 0); g.restore(); };
  HIPAINT.goth241_neon.big = true;
  HIPAINT.goth241_glass = function (g) { g.clearRect(0, 0, 64, 64); g.save(); g.beginPath(); g.moveTo(6, 64); g.lineTo(6, 26); g.quadraticCurveTo(8, 6, 32, 1); g.quadraticCurveTo(56, 6, 58, 26); g.lineTo(58, 64); g.closePath(); g.clip();
    var cols = ['#8a0c18', '#c4121c', '#5a0a14', '#ff2630', '#3a0810']; for (var y = 0; y < 64; y += 8) for (var x = 0; x < 64; x += 8) { g.fillStyle = cols[(x * 3 + y * 5 + (x * y) % 7) % cols.length]; g.fillRect(x, y, 8, 8); }
    g.fillStyle = '#f1e7d0'; g.beginPath(); g.moveTo(32, 18); g.bezierCurveTo(42, 30, 42, 42, 32, 44); g.bezierCurveTo(22, 42, 22, 30, 32, 18); g.fill(); g.fillStyle = '#12040a'; g.fillRect(28, 32, 2, 3); g.fillRect(34, 32, 2, 3);
    g.strokeStyle = '#0a0606'; g.lineWidth = 1.6; for (var i = 0; i < 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); } g.lineWidth = 2.5; g.beginPath(); g.moveTo(32, 1); g.lineTo(32, 64); g.stroke(); g.restore();
    g.strokeStyle = '#0a0606'; g.lineWidth = 3; g.beginPath(); g.moveTo(6, 64); g.lineTo(6, 26); g.quadraticCurveTo(8, 6, 32, 1); g.quadraticCurveTo(56, 6, 58, 26); g.lineTo(58, 64); g.stroke(); };
  (function addNow() { if (!window.ATL || !ATL.add) return; var n = 0; ['goth241_wall', 'goth241_floor', 'goth241_neon', 'goth241_glass'].forEach(function (k) { if (!ATL.slots[k]) { ATL.add(k, HIPAINT[k], { hi: true, flat: true }); n++; } }); if (n) try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} })();
  // the four-poster
  window.BEDCLUB241 = function (m, w) { var x0 = w - 2.6, x1 = w - 0.3, z0 = 1.2, z1 = 3.4, blk = '#141012', red = '#8a0c18';
    BED240(m, null, x0, z0, x1, z1, 'x', '#141014', { wood: blk, dark: '#0a0808', cream: '#8a0c18', pillow: '#5a0a14', head: '#5a0a14', btn: '#12040a', throwc: '#c4121c' });
    [[x0 + 0.02, z0 - 0.06], [x0 + 0.02, z1 - 0.02], [x1 - 0.06, z0 - 0.06], [x1 - 0.06, z1 - 0.02]].forEach(function (q) { boxC(m, q[0], 0, q[1], q[0] + 0.08, 2.35, q[1] + 0.08, blk); tub(m, [q[0] + 0.04, 2.35, q[1] + 0.04], [q[0] + 0.04, 2.6, q[1] + 0.04], 0.05, 0.005, blk, 6); ell(m, q[0] + 0.04, 2.36, q[1] + 0.04, 0.06, 0.04, 0.06, blk, 6, 3); });
    boxC(m, x0 + 0.02, 2.25, z0 - 0.06, x1 - 0.02, 2.35, z0 + 0.02, blk); boxC(m, x0 + 0.02, 2.25, z1 - 0.02, x1 - 0.02, 2.35, z1 + 0.06, blk); boxC(m, x0 + 0.02, 2.25, z0 - 0.06, x0 + 0.1, 2.35, z1 + 0.06, blk); boxC(m, x1 - 0.1, 2.25, z0 - 0.06, x1 - 0.02, 2.35, z1 + 0.06, blk);
    // the valance and the drapes at the head
    boxC(m, x0 - 0.01, 2.0, z0 - 0.08, x1, 2.25, z0 - 0.05, red); boxC(m, x0 - 0.01, 2.0, z1 + 0.05, x1, 2.25, z1 + 0.08, red); boxC(m, x0 - 0.04, 2.0, z0 - 0.08, x0 - 0.01, 2.25, z1 + 0.08, red);
    for (var k = 0; k < 6; k++) { var zz = z0 - 0.05 + k * 0.05, ok = k % 2; boxC(m, x1 - 0.5, 0.25 + ok * 0.05, zz, x1 - 0.12, 2.25, zz + 0.05, ok ? '#5a0a14' : red); var z2 = z1 + 0.05 - (k + 1) * 0.05; boxC(m, x1 - 0.5, 0.25 + ok * 0.05, z2, x1 - 0.12, 2.25, z2 + 0.05, ok ? '#5a0a14' : red); }
    boxC(m, x1 - 0.06, 0, z0 - 0.1, x1 + 0.25, 2.6, z1 + 0.1, '#2a080d'); };
  // the extra pieces of the room (built once per visit of the mesh)
  function gothMesh(RM) { if (RM.goth241) return RM.goth241; var w = RM.w, d = RM.d, h = (ROOMS.club && ROOMS.club.h) || 4, m = new R3.Mesh(), g = new R3.Mesh(), L = [], blk = '#0e0b0d', trim = '#5a0a14', iron = '#1a1618';
    m.quad([0, h - 0.006, 0], [w, h - 0.006, 0], [w, h - 0.006, d], [0, h - 0.006, d], [0, 0, 1, 0, 1, 1, 0, 1], TL('black'), [0.2, 0.2, 0.2], [0, -1, 0]); // the black ceiling
    // cornice, skirting, wainscot with a red trim (the door gap kept)
    var dg = w / 2;
    [[0, 0, 0.13, d], [w - 0.13, 0, w, d], [0, d - 0.13, w, d]].forEach(function (q) { boxC(m, q[0], h - 0.16, q[1], q[2], h - 0.006, q[3], blk); });
    boxC(m, 0, h - 0.16, 0, dg - 0.9, h - 0.006, 0.13, blk); boxC(m, dg + 0.9, h - 0.16, 0, w, h - 0.006, 0.13, blk); boxC(m, dg - 0.9, h - 0.16, 0, dg + 0.9, h - 0.006, 0.13, blk);
    [[0, 0.06, 0.08, d - 0.06, 'x'], [w - 0.08, 0.06, w, d - 0.06, 'x'], [0.06, d - 0.08, w - 0.06, d, 'z']].forEach(function (q) { boxC(m, q[0], 0, q[1], q[2], 0.18, q[3], blk); boxC(m, q[0], 1.02, q[1], q[2], 1.08, q[3], trim); });
    boxC(m, 0.06, 0, 0, dg - 0.85, 0.18, 0.08, blk); boxC(m, dg + 0.85, 0, 0, w - 0.06, 0.18, 0.08, blk);
    // the red neon round the top of the room
    var ny = h - 0.28; boxC(g, 0.14, ny, 0.14, 0.17, ny + 0.03, d - 0.14, '#ff2630'); boxC(g, w - 0.17, ny, 0.14, w - 0.14, ny + 0.03, d - 0.14, '#ff2630'); boxC(g, 0.14, ny, d - 0.17, w - 0.14, ny + 0.03, d - 0.14, '#ff2630'); boxC(g, 0.14, ny, 0.14, dg - 1.0, ny + 0.03, 0.17, '#ff2630'); boxC(g, dg + 1.0, ny, 0.14, w - 0.14, ny + 0.03, 0.17, '#ff2630');
    [[1, 1], [w - 1, 1], [1, d - 1], [w - 1, d - 1]].forEach(function (q) { L.push({ x: q[0], y: ny, z: q[1], r: 7, c: [1, 0.12, 0.16], k: 1.0 }); });
    // THE CLUBHOUSE in neon over the bar, on a black board
    boxC(m, dg - 2.3, h - 1.15, d - 0.08, dg + 2.3, h - 0.35, d - 0.02, '#080607'); boxC(g, dg - 2.3, h - 1.15, d - 0.085, dg + 2.3, h - 1.13, d - 0.08, '#ff2630'); boxC(g, dg - 2.3, h - 0.37, d - 0.085, dg + 2.3, h - 0.35, d - 0.08, '#ff2630');
    standQ(g, dg, d - 0.09, Math.PI, 4.2, h - 1.15, h - 0.35, TL('goth241_neon'), 1.6); L.push({ x: dg, y: h - 0.8, z: d - 1.2, r: 8, c: [1, 0.15, 0.2], k: 1.2 });
    // the gothic windows of red glass either side of the door, with curtains
    [dg - 3.0, dg + 3.0].forEach(function (x) { boxC(m, x - 0.85, 0.85, 0.0, x + 0.85, 0.98, 0.16, '#1a1416'); boxC(m, x - 0.85, 0.98, 0.0, x - 0.72, 3.35, 0.12, '#1a1416'); boxC(m, x + 0.72, 0.98, 0.0, x + 0.85, 3.35, 0.12, '#1a1416'); boxC(m, x - 0.85, 3.35, 0.0, x + 0.85, 3.5, 0.12, '#1a1416'); ell(m, x, 3.5, 0.06, 0.12, 0.16, 0.08, '#1a1416', 6, 3);
      standQ(g, x, 0.03, 0, 1.44, 0.98, 3.35, TL('goth241_glass'), 1.3); L.push({ x: x, y: 2.2, z: 0.8, r: 4.5, c: [1, 0.15, 0.18], k: 0.9 });
      [-1, 1].forEach(function (sd) { for (var k = 0; k < 5; k++) { var cx = x + sd * (0.92 + k * 0.08); boxC(m, cx - 0.04, 0.05, 0.05 + (k % 2) * 0.04, cx + 0.04, 3.6, 0.13 + (k % 2) * 0.04, k % 2 ? '#5a0a14' : '#8a0c18'); } }); boxC(m, x - 1.4, 3.6, 0.0, x + 1.4, 3.68, 0.2, iron); });
    // the chandelier
    var cx0 = w / 2, cz0 = d / 2, cy = h - 1.25; [0, 2.094, 4.189].forEach(function (a) { tub(m, [cx0 + Math.sin(a) * 0.55, cy, cz0 + Math.cos(a) * 0.55], [cx0, h - 0.01, cz0], 0.008, 0.008, iron, 4); });
    for (var i = 0; i < 16; i++) { var a0 = i / 16 * 6.283, a1 = (i + 1) / 16 * 6.283; tub(m, [cx0 + Math.sin(a0) * 0.6, cy, cz0 + Math.cos(a0) * 0.6], [cx0 + Math.sin(a1) * 0.6, cy, cz0 + Math.cos(a1) * 0.6], 0.025, 0.025, iron, 5); }
    for (var c = 0; c < 8; c++) { var ac = c / 8 * 6.283, px = cx0 + Math.sin(ac) * 0.6, pz = cz0 + Math.cos(ac) * 0.6; tub(m, [px, cy, pz], [px, cy + 0.16, pz], 0.025, 0.025, '#f1e7d0', 6, { cap: 1 }); ell(g, px, cy + 0.21, pz, 0.022, 0.045, 0.022, '#ffb040', 5, 3); }
    tub(m, [cx0, cy - 0.25, cz0], [cx0, cy + 0.05, cz0], 0.03, 0.12, iron, 8); L.push({ x: cx0, y: cy, z: cz0, r: 9, c: [1, 0.62, 0.35], k: 0.9 });
    // candelabras: two tall ones on the floor, two on the bar, skull candles
    function cand(x, z, y0, s) { tub(m, [x, y0, z], [x, y0 + 0.03 * s, z], 0.14 * s, 0.14 * s, iron, 8, { cap: 1 }); tub(m, [x, y0, z], [x, y0 + 1.0 * s, z], 0.025 * s, 0.025 * s, iron, 5); ell(m, x, y0 + 0.5 * s, z, 0.05 * s, 0.06 * s, 0.05 * s, iron, 6, 3);
      [-1, 0, 1].forEach(function (k) { var ax = x + k * 0.22 * s, ay = y0 + (k ? 1.1 : 1.22) * s; if (k) tub(m, [x, y0 + 0.95 * s, z], [ax, ay, z], 0.015 * s, 0.015 * s, iron, 4); ell(m, ax, ay, z, 0.04 * s, 0.015 * s, 0.04 * s, iron, 6, 2); tub(m, [ax, ay, z], [ax, ay + 0.14 * s, z], 0.02 * s, 0.02 * s, '#f1e7d0', 6, { cap: 1 }); ell(g, ax, ay + 0.19 * s, z, 0.018 * s, 0.04 * s, 0.018 * s, '#ffb040', 5, 3); });
      L.push({ x: x, y: y0 + 1.3 * s, z: z, r: 4, c: [1, 0.55, 0.25], k: 0.8 }); }
    cand(w - 0.55, 4.3, 0, 1.4); cand(0.55, 1.0, 0, 1.4);
    var bz = d - 2.6; cand(dg - 2.6, bz, 1.1, 0.55); cand(dg + 2.6, bz, 1.1, 0.55);
    [dg - 1.9, dg + 1.9].forEach(function (x) { ell(m, x, 1.18, bz, 0.08, 0.075, 0.08, '#e8e0c8', 8, 5); ell(m, x, 1.12, bz + 0.03, 0.06, 0.04, 0.06, '#e8e0c8', 6, 3); ell(m, x - 0.03, 1.19, bz + 0.07, 0.022, 0.026, 0.01, '#12040a', 5, 3); ell(m, x + 0.03, 1.19, bz + 0.07, 0.022, 0.026, 0.01, '#12040a', 5, 3); tub(m, [x, 1.24, bz], [x, 1.33, bz], 0.02, 0.02, '#c4121c', 6, { cap: 1 }); ell(g, x, 1.37, bz, 0.016, 0.035, 0.016, '#ffb040', 5, 3); });
    // a red neon strip along the front of the bar
    boxC(g, dg - 3, 0.12, d - 2.21, dg + 3, 0.15, d - 2.18, '#ff2630');
    RM.goth241 = { m: m.upload(), g: g.upload(), L: L }; return RM.goth241; }
  var di = drawInterior; drawInterior = function (look) { var r = di.apply(this, arguments); var I = G.interior; if (I && I.id === 'club' && !I.home && !I.flat && I.RM && I.RM.w) { var X = gothMesh(I.RM); R3.draw(X.m, ATT); R3.draw(X.g, ATT, { lit: false, tint: [1, 0.92 + 0.08 * Math.sin(G.t * 9), 0.92 + 0.08 * Math.sin(G.t * 9)] }); } return r; };
  // the light: dark, red, candlelit
  var sc = R3.scene; R3.scene = function (o) { var I = G.interior; if (I && I.id === 'club' && !I.home && !I.flat && I.RM && I.RM.goth241 && o) { var X = I.RM.goth241; o = Object.assign({}, o, { amb: [0.34, 0.26, 0.28], lights: X.L.slice(0, 8) }); } return sc.call(this, o); };
})();
