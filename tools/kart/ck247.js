/* ---------- update 247 (his ask: the new cast in every game, with the passives he approved): Jizzelle, Big Wad and Dribbles
   race. Each one sits in the kart as their 3D self, built the way Cumhead is (a cream droplet head, the tip curling over
   to the left as you face them, the little drop above it), dressed as they are in Cum City Nights.
   Jizzelle (black and pink kart): 20% of item boxes give her the better version of what she rolled.
   Big Wad (black and red kart): bumps throw the other kart aside, and he barely moves.
   Dribbles (black and green kart): drift boosts charge 25% faster. ---------- */
(function () {
  var X = KIT.SPR, IMG = new Image(), SP = __CK247_SPR__; IMG.src = '__CK247_SHEET__';
  Object.keys(SP).forEach(function (n) { var r = SP[n]; X[n] = [r[0], r[1], r[2], r[3], IMG]; });
  CHARS.push(
    { id: 'jizzelle', n: 'Jizzelle', f: 'chjz_d0', side: 'chjz_s0', sc: 0.62, kart: ['#16121a', '#ff6ab4', '#ffe0ec'], st: [3, 4, 3, 2], from: 'Runs The Drop. Her Spunkster GT is black and pink, and so is the kart.' },
    { id: 'bigwad', n: 'Big Wad', f: 'chbw_d0', side: 'chbw_s0', sc: 0.58, kart: ['#141216', '#d4141e', '#c8ccd4'], st: [4, 1, 2, 5], from: "Spermaid's brother. Runs Cum Motors. Gets out of nobody's way." },
    { id: 'dribbles', n: 'Dribbles', f: 'chdb_d0', side: 'chdb_s0', sc: 0.64, kart: ['#16121a', '#9aff2a', '#c8ccd4'], st: [4, 4, 3, 1], from: "Cumhead's cousin from the customs shop. Goggles down, foot down." });
  CHARS.forEach(function (c) { CH[c.id] = c; });
  KPAS.jizzelle = ['Guest List', '20% of item boxes give her the better version of what she rolled'];
  KPAS.bigwad = ['Mosh Pit', 'Bumps throw the other kart aside, and he barely moves'];
  KPAS.dribbles = ['Hyper', 'Drift boosts charge 25% faster'];
  SAYS.jizzelle = ['"You are not on the list, darling."', '"Pink means go."', '"Eat my glitter."'];
  SAYS.bigwad = ['"Move."', '"Mind the paint."', '"That was my bumper. That was your face."'];
  SAYS.dribbles = ['"Cuz! Watch this drift!"', '"Underglow fixes everything."', '"Goggles down, foot down!"'];
  /* Jizzelle: the better version of what she rolled */
  var UP = { pie: 'pie3', pill: 'sperm', goo: 'pie3', cracker: 'cuppa3', bubble: 'balloon', cuppa: 'cuppa3', egg: 'beat', magnet: 'beat', sperm: 'meatnado', beat: 'meatnado', balloon: 'meatnado', pie3: 'sirj', cuppa3: 'meatnado' };
  var ri = rollItem; rollItem = function (k) { var it = ri(k); if (k && k.ch === 'jizzelle' && !RACE.tt && UP[it] && ITEMS[UP[it]] && Math.random() < 0.2) { it = UP[it]; if (k === RACE.me) { RACE.bannerTxt = 'UPGRADED'; RACE.lapBanner = 1; } RACE.fx.push({ k: 'pop', x: k.x, y: k.y + 1.4, z: k.z, t: 0.5, col: '#ff6ab4' }); } return it; };
  /* the drivers: shared bits */
  var CR = '#f3dfa8', GLV = '#fffaf0', SLV = '#c8ccd4';
  function dropHead(m, fr, W, id, col, o) { o = o || {}; var t = RACE ? RACE.t : 0, lo = DLOD < 1, hf = -0.24, hu = o.hu || 1.36, R0 = o.r || 0.42;
    tube(m, fr, W, [hf, 0, 0.98], [hf, 0, 1.1], 0.12, 0.12, col, 9);
    ball(m, fr, W, hf, 0, hu, R0, R0, R0 * 0.95, col, lo ? 8 : 12, { rings: lo ? 5 : 8, face: FACES[id] ? { T: FACES[id], fz: 0.12, w: 0.9, h: 0.92, dv: 0.0 } : null, tip: 0.45 });
    var tu = hu + R0 * 0.86;
    tube(m, fr, W, [hf - 0.02, 0, tu], [hf - 0.04, 0.06, tu + 0.18], 0.12, 0.065, col, 10);
    tube(m, fr, W, [hf - 0.04, 0.06, tu + 0.18], [hf - 0.04, 0.22, tu + 0.24], 0.065, 0.024, col, 8);
    ball2(m, fr, W, hf - 0.04, 0.22, tu + 0.24, 0.024, 0.022, 0.022, col, 6, { rings: 3 });
    var b = Math.sin(t * 3) * 0.025, ds = 0.36, du = tu + 0.5 + b;
    ball2(m, fr, W, hf - 0.04, ds, du, 0.085, 0.085, 0.09, col, 9, { rings: 5 });
    tube(m, fr, W, [hf - 0.04, ds - 0.035, du - 0.06], [hf - 0.04, ds - 0.08, du - 0.14], 0.055, 0.03, col, 8);
    tube(m, fr, W, [hf - 0.04, ds - 0.08, du - 0.14], [hf - 0.04, ds - 0.1, du - 0.2], 0.03, 0.0, col, 6);
    return { hf: hf, hu: hu, R: R0 }; }
  function legsBoots(m, fr, W, pants, boot, welt, o) { o = o || {}; [-1, 1].forEach(function (sd) {
      tube(m, fr, W, [-0.18, sd * 0.15, 0.5], [0.2, sd * 0.17, 0.64], 0.125, 0.115, o.thigh || pants, 9); ball2(m, fr, W, 0.2, sd * 0.17, 0.64, 0.12, 0.12, 0.12, o.thigh || pants, 9, { rings: 4 });
      tube(m, fr, W, [0.2, sd * 0.17, 0.64], [0.36, sd * 0.18, 0.4], 0.11, 0.1, o.shin || pants, 9);
      if (o.boot) tube(m, fr, W, [0.24, sd * 0.175, 0.6], [0.35, sd * 0.18, 0.4], 0.118, 0.112, boot, 9);
      ball2(m, fr, W, 0.44, sd * 0.18, 0.34, 0.12, 0.085, 0.08, boot, 9, { rings: 4 });
      tube(m, fr, W, [0.32, sd * 0.18, 0.27], [0.56, sd * 0.18, 0.27], 0.075, 0.07, boot, 8, { cap: boot, cap0: boot });
      tube(m, fr, W, [0.33, sd * 0.18, 0.3], [0.55, sd * 0.18, 0.3], 0.078, 0.074, welt, 8); if (o.leg) o.leg(sd); }); }
  function gloves(m, fr, W, wob) { [-1, 1].forEach(function (sd) { var E = [0.04, sd * 0.26, 0.66], H = [0.4, sd * 0.15 + sd * wob, 0.64 + sd * wob], a = 0.7, b = 0.86;
    tube(m, fr, W, [E[0] + (H[0] - E[0]) * a, E[1] + (H[1] - E[1]) * a, E[2] + (H[2] - E[2]) * a], [E[0] + (H[0] - E[0]) * b, E[1] + (H[1] - E[1]) * b, E[2] + (H[2] - E[2]) * b], 0.064, 0.09, GLV, 9, { cap: '#e8e2d6' }); }); }
  /* ---------- Jizzelle: pink cream head, the red bow, silver earrings, a black corset jacket with red trim, a ruffled
     black skirt over a red underskirt, pink fishnet thighs, knee boots with red laces on platform soles ---------- */
  var JZ = '#f4c6cc', BLK = '#16121a', RED = '#c4121c';
  function jizzKart(m, k, fr) { var W = DRVT.white, wob = Math.sin((k.steerVis || 0) * 1.2) * 0.06;
    ball2(m, fr, W, -0.25, 0, 0.5, 0.26, 0.32, 0.16, BLK, 12, { rings: 5 }); // the skirt over the seat
    tube(m, fr, W, [-0.05, -0.3, 0.53], [-0.05, 0.3, 0.53], 0.06, 0.06, RED, 8);
    legsBoots(m, fr, W, BLK, '#141016', RED, { thigh: '#d8aab2', shin: '#141016', boot: 1, leg: function (sd) { for (var i = 0; i < 3; i++) tube(m, fr, W, [0.26 + i * 0.03, sd * 0.24, 0.56 - i * 0.05], [0.26 + i * 0.03, sd * 0.12, 0.56 - i * 0.05], 0.012, 0.012, RED, 4); } });
    ball(m, fr, W, -0.26, 0, 0.74, 0.2, 0.25, 0.27, BLK, 12, { rings: 6, face: FACES.jzcorset ? { T: FACES.jzcorset, fz: 0.35, w: 0.78, h: 0.82, dv: 0.04 } : null });
    tube(m, fr, W, [-0.25, 0, 0.94], [-0.25, 0, 1.0], 0.13, 0.12, BLK, 10); tube(m, fr, W, [-0.25, 0, 0.99], [-0.25, 0, 1.01], 0.125, 0.125, RED, 10); // the choker
    ball2(m, fr, W, -0.12, 0, 1.0, 0.03, 0.03, 0.03, RED, 6, { rings: 3 });
    arms(m, fr, W, 0.26, BLK, BLK, GLV, wob); gloves(m, fr, W, wob);
    [-1, 1].forEach(function (sd) { tube(m, fr, W, [-0.24, sd * 0.26, 0.9], [-0.2, sd * 0.27, 0.86], 0.12, 0.11, RED, 8); }); // red trim at the shoulders
    var h = dropHead(m, fr, W, 'jizzelle', JZ);
    // the bow on her right (the left as you face her), two loops and the knot
    var bf = h.hf - 0.06, bs = 0.36, bu = h.hu + 0.24; ball2(m, fr, W, bf, bs, bu, 0.06, 0.05, 0.06, RED, 7, { rings: 4 });
    [-1, 1].forEach(function (q) { ball2(m, fr, W, bf + q * 0.12, bs + 0.02, bu + 0.04, 0.1, 0.05, 0.08, RED, 8, { rings: 4 }); });
    [-1, 1].forEach(function (sd) { ball2(m, fr, W, h.hf + 0.02, sd * 0.42, h.hu - 0.16, 0.025, 0.025, 0.035, SLV, 6, { rings: 3 }); }); }
  /* ---------- Big Wad: bigger grey cream head with the red mohawk down the middle and a cigarette, the leather jacket
     with silver studs over the skull tee, the plaid shirt tied round his waist, black jeans and boots ---------- */
  var BW = '#e2d6c2', LTH = '#18141a', MOH = '#d4141e';
  function wadKart(m, k, fr) { var W = DRVT.white, wob = Math.sin((k.steerVis || 0) * 1.2) * 0.06, t = RACE ? RACE.t : 0;
    ball2(m, fr, W, -0.25, 0, 0.5, 0.26, 0.33, 0.17, '#141216', 12, { rings: 5 });
    legsBoots(m, fr, W, '#141216', '#100c10', '#3a2a2c', { boot: 1 });
    tube(m, fr, W, [-0.2, -0.33, 0.58], [-0.2, 0.33, 0.58], 0.08, 0.08, '#b0141e', 8); // the plaid shirt round his waist
    [-1, 1].forEach(function (sd) { tube(m, fr, W, [-0.05, sd * 0.1, 0.58], [0.12, sd * 0.06, 0.5], 0.05, 0.03, '#8a1018', 6); });
    ball(m, fr, W, -0.26, 0, 0.76, 0.24, 0.31, 0.3, LTH, 12, { rings: 6 }); // the jacket
    ball(m, fr, W, -0.2, 0, 0.76, 0.2, 0.16, 0.26, '#e4ded0', 10, { rings: 6, face: FACES.wadtee ? { T: FACES.wadtee, fz: 0.3, w: 0.8, h: 0.85, dv: 0.02 } : null }); // the tee between the lapels
    tube(m, fr, W, [-0.26, 0, 0.96], [-0.26, 0, 1.02], 0.17, 0.15, LTH, 10);
    arms(m, fr, W, 0.31, LTH, LTH, GLV, wob, 1.18); gloves(m, fr, W, wob);
    [-1, 1].forEach(function (sd) { for (var i = 0; i < 3; i++) ball2(m, fr, W, -0.3 + i * 0.07, sd * 0.33, 0.95, 0.022, 0.022, 0.022, SLV, 5, { rings: 3 }); }); // studs on the shoulders
    var h = dropHead(m, fr, W, 'bigwad', BW, { r: 0.47, hu: 1.42 });
    // the mohawk: clumps along the top from the brow back over the crown
    for (var i = 0; i < 9; i++) { var a = -0.9 + i * 0.24, f = h.hf + Math.sin(a) * h.R * 0.98, u = h.hu + Math.cos(a) * h.R * 0.93 + (a > -0.3 && a < 0.3 ? 0.05 : 0); ball2(m, fr, W, f, 0, u + 0.05, 0.06, 0.045, 0.1 + (i % 2) * 0.03, i % 3 ? MOH : '#a00a14', 6, { rings: 3 }); }
    // the cigarette in the corner of his mouth, the end glowing
    var cf = h.hf + h.R * 0.86, cs = -0.12, cu = h.hu - 0.2; tube(m, fr, W, [cf - 0.02, cs, cu], [cf + 0.14, cs - 0.06, cu - 0.02], 0.018, 0.018, '#f6f2ea', 6); ball2(m, fr, W, cf + 0.15, cs - 0.065, cu - 0.02, 0.02, 0.02, 0.02, Math.sin(t * 6) > 0 ? '#ff5a20' : '#ff8a30', 5, { rings: 3 });
    [-1, 1].forEach(function (sd) { ball2(m, fr, W, h.hf + 0.02, sd * 0.47, h.hu - 0.12, 0.022, 0.022, 0.022, SLV, 5, { rings: 3 }); }); }
  /* ---------- Dribbles: tan cream head, the spiral goggles up on his forehead on a strap, the baggy black tee with the
     green smiley, green striped sleeves, black trousers with green, chunky trainers ---------- */
  var DB = '#f2cf9e', LIME = '#9aff2a';
  function dribKart(m, k, fr) { var W = DRVT.white, wob = Math.sin((k.steerVis || 0) * 1.2) * 0.06;
    ball2(m, fr, W, -0.25, 0, 0.5, 0.24, 0.3, 0.16, BLK, 12, { rings: 5 });
    legsBoots(m, fr, W, BLK, '#16121a', LIME, { leg: function (sd) { tube(m, fr, W, [-0.1, sd * 0.27, 0.56], [0.16, sd * 0.29, 0.66], 0.02, 0.02, LIME, 5); } });
    ball(m, fr, W, -0.26, 0, 0.74, 0.22, 0.29, 0.28, BLK, 12, { rings: 6, face: FACES.dribtee ? { T: FACES.dribtee, fz: 0.35, w: 0.78, h: 0.82, dv: 0.04 } : null });
    tube(m, fr, W, [-0.25, 0, 0.94], [-0.25, 0, 1.0], 0.14, 0.12, LIME, 10);
    arms(m, fr, W, 0.28, BLK, BLK, GLV, wob); gloves(m, fr, W, wob);
    [-1, 1].forEach(function (sd) { [0.25, 0.5, 0.75].forEach(function (q) { var S = [-0.24, sd * 0.28, 0.88], E = [0.04, sd * 0.26, 0.66], p = [S[0] + (E[0] - S[0]) * q, S[1] + (E[1] - S[1]) * q, S[2] + (E[2] - S[2]) * q];
      tube(m, fr, W, [p[0] - 0.015, p[1], p[2] + 0.012], [p[0] + 0.015, p[1], p[2] - 0.012], 0.1, 0.1, LIME, 8); }); }); // the stripes on his sleeves
    var h = dropHead(m, fr, W, 'dribbles', DB);
    // the goggles: a strap right round the head, two lenses up on his forehead facing forward
    var gu = h.hu + 0.24, gr = Math.sqrt(h.R * h.R - 0.24 * 0.24); tube(m, fr, W, [h.hf, 0, gu - 0.03], [h.hf, 0, gu + 0.03], gr + 0.012, gr - 0.005, '#16121a', 14);
    [-1, 1].forEach(function (sd) { var s = sd * 0.15, f = h.hf + Math.sqrt(Math.max(0, h.R * h.R - s * s - 0.24 * 0.24)) * 0.98;
      tube(m, fr, W, [f - 0.02, s, gu + 0.02], [f + 0.05, s, gu + 0.02], 0.11, 0.105, '#4a4a54', 10, { cap: '#4a4a54' });
      ball2(m, fr, W, f + 0.055, s, gu + 0.02, 0.02, 0.085, 0.085, LIME, 9, { rings: 4 });
      ball2(m, fr, W, f + 0.07, s, gu + 0.02, 0.012, 0.035, 0.035, '#12040a', 6, { rings: 3 }); });
    ball2(m, fr, W, h.hf + h.R * 0.9, 0, gu + 0.02, 0.03, 0.04, 0.03, '#4a4a54', 6, { rings: 3 }); }
  var BUILD = { jizzelle: jizzKart, bigwad: wadKart, dribbles: dribKart };
  var db0 = _drvBuild; _drvBuild = function (m, k, fr) { if (k && k.c && BUILD[k.c.id]) return BUILD[k.c.id](m, k, fr); return db0.apply(this, arguments); };
  DRV3D.jizzelle = { kind: 'drop', col: JZ, body: BLK, arm: BLK, hand: GLV, tip: 0.45 };
  DRV3D.bigwad = { kind: 'drop', col: BW, body: LTH, arm: LTH, hand: GLV, tip: 0.45 };
  DRV3D.dribbles = { kind: 'drop', col: DB, body: BLK, arm: BLK, hand: GLV, tip: 0.45 };
  /* their faces and shirt prints */
  FACEPAINT.jizzelle = { bg: JZ, f: function (g) {
    g.globalAlpha = 0.55; fEll(g, 44, 50, 18, 9, '#ff86c4'); fEll(g, 86, 48, 18, 9, '#ff86c4'); g.globalAlpha = 1; // eyeshadow
    [[44, 62], [86, 60]].forEach(function (e, i) { fEll(g, e[0], e[1], 14, 17, '#fffaf0', K0, 4); fEll(g, e[0] + 4, e[1] + 4, 9, 11, '#5a2a4a'); fEll(g, e[0] + 4, e[1] + 5, 5, 6, K0); fEll(g, e[0], e[1] - 4, 3, 3, '#ffffff');
      fLine(g, [[e[0] - 16, e[1] - 8], [e[0], e[1] - 20, e[0] + 16, e[1] - 8]], 5); var sx = i ? 1 : -1; for (var l = 0; l < 3; l++) fLine(g, [[e[0] + sx * (8 + l * 4), e[1] - 14 + l * 3], [e[0] + sx * (14 + l * 5), e[1] - 22 + l * 3]], 2.5); });
    fShape(g, [[50, 92], [58, 88, 64, 91], [70, 88, 78, 92], [64, 100, 50, 92]], '#c4121c', K0, 2.5); fLine(g, [[51, 93], [64, 95, 77, 93]], 2, '#7a0a14'); // lips
    fBlush(g, 28, 82, '#ff8aa8'); fBlush(g, 100, 80, '#ff8aa8'); } };
  FACEPAINT.bigwad = { bg: BW, f: function (g) {
    fShape(g, [[24, 40], [58, 50], [56, 58], [24, 48]], K0); fShape(g, [[104, 38], [70, 50], [72, 58], [104, 46]], K0); // the brows, down at the middle
    [[44, 64], [84, 64]].forEach(function (e) { fEll(g, e[0], e[1], 12, 11, '#fffaf0', K0, 4); fEll(g, e[0] + 2, e[1] + 2, 6, 7, K0); fEll(g, e[0] - 1, e[1] - 1, 2, 2, '#ffffff'); g.fillStyle = BW; g.fillRect(e[0] - 14, e[1] - 13, 28, 7); fLine(g, [[e[0] - 13, e[1] - 6], [e[0] + 13, e[1] - 6]], 3.5); });
    fLine(g, [[46, 100], [64, 94, 84, 100]], 4.5); fLine(g, [[46, 100], [42, 104]], 3); // the scowl
    fLine(g, [[96, 74], [106, 90]], 2.5, '#8a6050'); fLine(g, [[98, 80], [104, 78]], 2, '#8a6050'); fLine(g, [[100, 86], [106, 84]], 2, '#8a6050'); // a stitched scar
    g.fillStyle = 'rgba(60,40,30,0.3)'; for (var s = 0; s < 60; s++) g.fillRect(34 + (s * 37) % 62, 104 + (s * 13) % 16, 2, 2); } }; // stubble
  FACEPAINT.dribbles = { bg: DB, f: function (g) {
    fEye(g, 46, 66, 14, 16, '#2a6a14', 0.3); fEye(g, 84, 64, 14, 16, '#2a6a14', 0.3);
    fLine(g, [[32, 44], [46, 38, 58, 44]], 4); fLine(g, [[72, 42], [84, 36, 96, 42]], 4);
    fSmile(g, 64, 92, 20, true, true);
    g.fillStyle = '#c8905a'; [[30, 84], [36, 88], [26, 90], [100, 82], [94, 86], [104, 88]].forEach(function (p) { g.fillRect(p[0], p[1], 3, 3); }); } }; // freckles
  FACEPAINT.jzcorset = { bg: BLK, f: function (g) { g.strokeStyle = '#c4121c'; g.lineWidth = 3; for (var i = 0; i < 5; i++) { var y = 34 + i * 14; g.beginPath(); g.moveTo(54, y); g.lineTo(74, y + 10); g.moveTo(74, y); g.lineTo(54, y + 10); g.stroke(); }
    g.fillStyle = '#f4c6cc'; g.beginPath(); g.moveTo(52, 20); g.lineTo(76, 20); g.lineTo(64, 36); g.fill(); g.fillStyle = '#d8b050'; g.fillRect(24, 38, 16, 10); g.fillStyle = '#ff6ab4'; g.font = 'bold 7px sans-serif'; g.textAlign = 'center'; g.fillText('DROP', 32, 46); } };
  FACEPAINT.wadtee = { bg: '#e4ded0', f: function (g) { fEll(g, 64, 56, 24, 22, K0); fEll(g, 54, 56, 7, 8, '#e4ded0'); fEll(g, 74, 56, 7, 8, '#e4ded0'); g.fillStyle = K0; g.fillRect(50, 72, 28, 14); g.fillStyle = '#e4ded0'; for (var i = 0; i < 4; i++) g.fillRect(53 + i * 6, 74, 3, 9);
    fShape(g, [[64, 62], [60, 68], [68, 68]], '#e4ded0'); } };
  FACEPAINT.dribtee = { bg: '#141016', f: function (g) { fEll(g, 64, 64, 26, 26, '#9aff2a', K0, 3); fEll(g, 54, 56, 4, 7, K0); fEll(g, 74, 56, 4, 7, K0); fLine(g, [[48, 70], [64, 86, 80, 70]], 5); fShape(g, [[58, 80], [62, 96], [66, 82]], '#9aff2a', K0, 2); } }; // the smiley, dripping
})();
