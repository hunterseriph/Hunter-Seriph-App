/* ---------- update 305 (his ask: "skateboard tricks ... add a few skate parks and tony hawks style challenges where you
   have a list of things to do within a couple minutes, it needs to control like tony hawks"; THPS 3 + 4 style; three
   parks; goals: score goals, S-E-R-I-P-H letters, collect items, gaps and named tricks; rewards: cash and XP, new boards,
   stat points, a secret tape, extra decorations for your homes) ----------
   On the skateboard it now skates like Tony Hawk's Pro Skater 3 + 4, anywhere in the city:
     X / A (Z, Space)      hold to crouch, let go to ollie
     Square / X (C)        flip trick, with a direction for a different one (tap again in the air for a double)
     Circle / B (X key)    grab trick, with a direction (hold it for more points, let go before you land)
     Triangle / Y (V)      grind or slide on rails, ledges, kerbs and coping (direction picks the grind); lip tricks at
                           the top of a quarter pipe; wallride when you jump into a wall; hold it on the ground to get off
     Up then Down          manual (Down then Up: nose manual), on the ground or just before you land
     R2 (E)                revert as you land from a quarter pipe, to keep the combo going
     Left / Right          turn; in the air, spin
     Square + Circle       special trick, when the special meter is full
   Balance meters for grinds, manuals and lips: push the needle back to the middle.
   Three parks: Cum City Skate Plaza, Spunk Beach Bowl and the Ejaculand Skate Park. At each one start a two-minute run
   with ten goals. Goals pay cash and XP and give a stat point (Air, Speed, Spin, Balance). Boards unlock with goals,
   the secret tapes and full parks give decorations for your homes. ---------- */
(function () {
  if (!window.VT || !VT.skate || !window.R3 || !R3.ok) return;
  var SK = window.SK305 = {};
  function S() { var s = SV.sk305 = SV.sk305 || {}; s.st = s.st || { air: 3, spd: 3, spin: 3, bal: 3 }; s.pts = s.pts || 0; s.boards = s.boards || { seriph: 1 }; s.board = s.board || 'seriph'; s.goals = s.goals || {}; s.best = s.best || {}; s.combo = s.combo || 0; return s; }
  function save() { try { persist(); } catch (e) {} }
  function cur(n) { return '$' + Math.floor(n).toLocaleString('en-GB'); }
  function num(n) { return Math.floor(n).toLocaleString('en-GB'); }

  /* ================= boards ================= */
  var BASECOL = VT.skate.col.length;
  var BOARDS = [
    { k: 'seriph', n: 'Seriph Deck', c: '#c4121c', st: {}, how: 'Your first board.' },
    { k: 'cream', n: 'Cream Machine', c: '#f1e7d0', st: { spd: 1 }, how: '5 goals at Cum City Skate Plaza' },
    { k: 'bearer', n: 'Load Bearer', c: '#12040a', st: { air: 1 }, how: 'All 10 goals at Cum City Skate Plaza' },
    { k: 'tide', n: 'Spermaid Tide', c: '#2ab8b0', st: { bal: 1 }, how: '5 goals at Spunk Beach Bowl' },
    { k: 'sunburn', n: 'Sunburn', c: '#ff7a1a', st: { spin: 1 }, how: 'All 10 goals at Spunk Beach Bowl' },
    { k: 'steve', n: 'Steve Deck', c: '#1a0a0e', st: { air: 1, bal: 1 }, how: '5 goals at the Ejaculand Skate Park' },
    { k: 'flume', n: 'Flume Rider', c: '#3a6aff', st: { spd: 1, spin: 1 }, how: 'All 10 goals at the Ejaculand Skate Park' },
    { k: 'golden', n: 'Golden Load', c: '#e8c040', st: { air: 2, spd: 2, spin: 2, bal: 2 }, how: 'Every goal at all three parks' }
  ];
  BOARDS.forEach(function (b, i) { b.ci = BASECOL + i; VT.skate.col.push(b.c); });
  function boardOf(k) { for (var i = 0; i < BOARDS.length; i++) if (BOARDS[i].k === k) return BOARDS[i]; return BOARDS[0]; }
  function stat(k) { var s = S(); return Math.min(12, (s.st[k] || 3) + (boardOf(s.board).st[k] || 0)); }

  /* ================= the parks (local metres from the north-west corner, +x east, +z south) ================= */
  var PARKS = [
    { id: 'plaza', n: 'Cum City Skate Plaza', x0: 1779, z0: 1189, S: 40, start: [20, 10, 0], item: 'Loads', itemK: 'sk_load',
      scores: [8000, 20000, 50000], combo: 4000,
      pieces: [
        { k: 'qp', ax: 'x', c: 4, a0: 6, a1: 34, s: 1, R: 2.5, deck: 2.5 }, { k: 'qp', ax: 'x', c: 36, a0: 6, a1: 34, s: -1, R: 2.5, deck: 2.5 },
        { k: 'fun', x0: 15, z0: 17, x1: 25, z1: 23, H: 1.0, w: 2.5 }, { k: 'rail', a: [16, 20], b: [24, 20], h0: 1.45, h1: 1.45, id: 'funrail', n: 'Funbox Rail' },
        { k: 'ledge', x0: 4, z0: 12, x1: 10, z1: 13.5, H: 0.45 }, { k: 'ledge', x0: 30, z0: 26, x1: 36, z1: 27.5, H: 0.45 },
        { k: 'rail', a: [29, 14], b: [37, 14], h0: 0.6, h1: 0.6, id: 'plazarail', n: 'Plaza Rail' },
        { k: 'kick', x0: 2.5, z0: 27.5, x1: 6, z1: 31, dir: 'x', H: 1.1 }, { k: 'ledge', x0: 7.5, z0: 28, x1: 9, z1: 30.5, H: 0.7, planter: 1 }],
      gaps: [{ id: 'plazagap', n: 'Plaza Gap', pts: 500, box: [7.5, 27.5, 9, 31], y: 1.25 }],
      letters: [[12, 4.3, 4.1], [20, 20, 2.1], [33, 14, 1.25], [8.2, 29.2, 2.0], [33, 26.7, 1.1], [28, 35.7, 4.1]],
      items: [[5, 20, 0.8], [35, 20, 0.8], [20, 15.2, 1.4], [20, 30, 0.8], [12, 34.2, 1.2]], tape: [31, 4.3, 5.1],
      gGap: { gap: 'plazagap', n: 'Ollie the Plaza Gap (the kicker over the planter)' }, gGrind: { rail: 'funrail', n: 'Grind the Funbox Rail end to end' },
      gTrick: { trick: 'Kickflip', gap: 'plazagap', n: 'Kickflip over the Plaza Gap' }, tapeN: 'Way up above the north quarter pipe', deco: 'sk_deckwall', trophy: 'sk_trophy1', sign: 'CUM CITY SKATE PLAZA' },
    { id: 'beach', n: 'Spunk Beach Bowl', x0: 2544, z0: 2546, S: 40, start: [14, 12, -Math.PI / 2], item: 'Pearls', itemK: 'sk_pearl',
      scores: [12000, 30000, 75000], combo: 7500,
      pieces: [
        { k: 'qp', ax: 'z', c: 6, a0: 4, a1: 20, s: 1, R: 3.5, deck: 2.5 }, { k: 'qp', ax: 'z', c: 22, a0: 4, a1: 20, s: -1, R: 3.5, deck: 2.5 },
        { k: 'fun', x0: 29, z0: 8, x1: 33, z1: 12, H: 1.2, w: 2 }, { k: 'kick', x0: 24.5, z0: 8.5, x1: 27, z1: 11.5, dir: 'x', H: 1.0 },
        { k: 'rail', a: [4, 28], b: [16, 28], h0: 0.5, h1: 0.5, id: 'beachrail', n: 'Long Beach Rail' },
        { k: 'rail', a: [20, 33], b: [34, 33], h0: 1.2, h1: 0.45, id: 'downrail', n: 'Down Rail' },
        { k: 'ledge', x0: 26, z0: 20, x1: 36, z1: 21.5, H: 0.5 }],
      gaps: [{ id: 'pyrhop', n: 'Pyramid Hop', pts: 600, box: [29, 8, 33, 12], y: 2.0 }],
      letters: [[6.3, 7, 5.1], [21.7, 16, 5.1], [10, 28, 1.1], [31, 10, 2.6], [30, 20.7, 1.0], [27, 33, 1.45]],
      items: [[14, 6, 0.6], [14, 18, 0.6], [8.2, 12, 1.6], [36, 26, 0.6], [3, 33, 0.6]], tape: [21.7, 5, 6.3],
      gGap: { gap: 'pyrhop', n: 'Pyramid Hop: clear the pyramid' }, gGrind: { rail: 'beachrail', n: 'Grind the Long Beach Rail end to end' },
      gTrick: { spin: 540, vert: 1, n: 'Spin a 540 in the bowl' }, tapeN: 'High above the east wall of the bowl', deco: 'sk_ramp', trophy: 'sk_trophy2', sign: 'SPUNK BEACH BOWL' },
    { id: 'ejac', n: 'Ejaculand Skate Park', x0: 1839, z0: 2387, S: 40, start: [13, 12, Math.PI], item: 'Steve Plushies', itemK: 'sk_steve',
      scores: [20000, 50000, 120000], combo: 12000,
      pieces: [
        { k: 'qp', ax: 'x', c: 5, a0: 4, a1: 22, s: 1, R: 4, deck: 2.5 }, { k: 'qp', ax: 'x', c: 19, a0: 4, a1: 22, s: -1, R: 4, deck: 2.5 },
        { k: 'kick', x0: 24, z0: 10.5, x1: 27, z1: 13.5, dir: 'x', H: 1.3 }, { k: 'kick', x0: 34, z0: 10.5, x1: 37, z1: 13.5, dir: '-x', H: 1.3 },
        { k: 'steve', x: 30.5, z: 12, H: 2.6 },
        { k: 'rail', a: [4, 30], b: [20, 30], h0: 0.7, h1: 0.7, id: 'flumerail', n: 'Flume Rail' },
        { k: 'fun', x0: 25, z0: 27, x1: 35, z1: 33, H: 0.9, w: 2 }, { k: 'rail', a: [26, 30], b: [34, 30], h0: 1.3, h1: 1.3, id: 'boxrail', n: 'Box Rail' },
        { k: 'ledge', x0: 4, z0: 35, x1: 14, z1: 36.5, H: 0.5 }],
      gaps: [{ id: 'stevegap', n: 'Steve Gap', pts: 800, box: [29.3, 10.8, 31.7, 13.2], y: 3.0 }],
      letters: [[8, 5.3, 5.6], [16, 18.7, 5.6], [12, 30, 1.3], [30.5, 12, 3.9], [30, 30, 1.9], [9, 35.7, 1.0]],
      items: [[2, 12, 0.6], [37, 20, 0.6], [30, 24, 0.6], [20, 37, 0.6], [13, 3.5, 4.6]], tape: [18, 18.7, 7.0],
      gGap: { gap: 'stevegap', n: 'Steve Gap: jump right over Steve' }, gGrind: { rail: 'flumerail', n: 'Grind the Flume Rail end to end' },
      gTrick: { trick: 'Indy', gap: 'stevegap', n: 'Indy over Steve' }, tapeN: 'Way above the south wall of the halfpipe', deco: 'sk_stevesk8', trophy: 'sk_trophy3', sign: 'EJACULAND SKATE PARK' }
  ];
  SK.PARKS = PARKS;
  // no trees, bushes or benches inside the parks
  if (window.CLR) PARKS.forEach(function (P0) { for (var z = P0.z0 - 2; z <= P0.z0 + P0.S + 2; z += CT) for (var x = P0.x0 - 2; x <= P0.x0 + P0.S + 2; x += CT) { var i = Math.floor(x / CT), j = Math.floor(z / CT); if (i >= 0 && j >= 0 && i < MW && j < MH) CLR[j * MW + i] = 1; } });
  function goalsOf(P0) { return [
    { id: 'score1', n: 'Score ' + num(P0.scores[0]) + ' points' }, { id: 'score2', n: 'Pro score: ' + num(P0.scores[1]) + ' points' }, { id: 'score3', n: 'Sick score: ' + num(P0.scores[2]) + ' points' },
    { id: 'combo', n: 'Sick combo: ' + num(P0.combo) + ' in one combo' }, { id: 'letters', n: 'Collect S-E-R-I-P-H' }, { id: 'items', n: 'Collect 5 ' + P0.item },
    { id: 'gap', n: P0.gGap.n }, { id: 'grind', n: P0.gGrind.n }, { id: 'trick', n: P0.gTrick.n }, { id: 'tape', n: 'Find the secret tape' }]; }
  function done(P0) { var g = S().goals[P0.id] || {}; return Object.keys(g).length; }

  /* ---- piece heights (local) ---- */
  function qpU(p, lx, lz) { var along = p.ax === 'x' ? lx : lz, c = p.ax === 'x' ? lz : lx; if (along < p.a0 || along > p.a1) return null; return (c - p.c) * p.s; }
  function qpH(p, u) { if (u < -p.deck || u > p.R) return -1; if (u <= 0) return p.R; var d = p.R - u; return p.R - Math.sqrt(Math.max(0, p.R * p.R - d * d)); }
  function pieceH(p, lx, lz) {
    if (p.k === 'qp') { var u = qpU(p, lx, lz); return u === null ? -1 : qpH(p, u); }
    if (p.k === 'fun') { var dx = Math.max(p.x0 - lx, lx - p.x1, 0), dz = Math.max(p.z0 - lz, lz - p.z1, 0), o = Math.max(dx, dz); if (o > p.w) return -1; return p.H * (1 - o / p.w); }
    if (p.k === 'kick') { if (lx < p.x0 || lx > p.x1 || lz < p.z0 || lz > p.z1) return -1; var t = p.dir === 'x' ? (lx - p.x0) / (p.x1 - p.x0) : p.dir === '-x' ? (p.x1 - lx) / (p.x1 - p.x0) : p.dir === 'z' ? (lz - p.z0) / (p.z1 - p.z0) : (p.z1 - lz) / (p.z1 - p.z0); return p.H * t; }
    return -1; }
  function parkH(P0, x, z) { var lx = x - P0.x0, lz = z - P0.z0; if (lx < 0 || lz < 0 || lx > P0.S || lz > P0.S) return -999; var h = 0; for (var i = 0; i < P0.pieces.length; i++) { var q = pieceH(P0.pieces[i], lx, lz); if (q > h) h = q; } return P0.Y + h; }
  function parkAt(x, z, m) { m = m || 0; for (var i = 0; i < PARKS.length; i++) { var p = PARKS[i]; if (p.built && x > p.x0 - m && z > p.z0 - m && x < p.x0 + p.S + m && z < p.z0 + p.S + m) return p; } return null; }
  /* the quarter pipe under (x, z), with u (metres out from the coping) */
  function qpAt(x, z) { var P0 = parkAt(x, z, 0.5); if (!P0) return null; var lx = x - P0.x0, lz = z - P0.z0; for (var i = 0; i < P0.pieces.length; i++) { var p = P0.pieces[i]; if (p.k !== 'qp') continue; var u = qpU(p, lx, lz); if (u !== null && u >= -0.05 && u <= p.R + 0.05) return { p: p, P0: P0, u: u, n: p.ax === 'x' ? [0, p.s] : [p.s, 0] }; } return null; }

  /* ================= building the parks ================= */
  var LINES = [], MESHES = [], SKBOX = [];
  function W3(P0, lx, ly, lz) { return [P0.x0 + lx, P0.Y + ly, P0.z0 + lz]; }
  function quadN(m, a, b, c, d, col, n, T) { var e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - b[0], c[1] - b[1], c[2] - b[2]], cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { var t = a; a = d; d = t; t = b; b = c; c = t; } m.quad(a, b, c, d, UV1, T || TL('white'), litc(col, n), n, 0); }
  function line(P0, a, b, kind, id, n) { var L = { a: a, b: b, kind: kind, id: id, n: n, park: P0 }; L.len = Math.hypot(b[0] - a[0], b[2] - a[2]); LINES.push(L); return L; }
  function build(P0) {
    if (P0.built) return; var ymax = -99, ymin = 99; for (var z = 0; z <= P0.S; z += 2) for (var x = 0; x <= P0.S; x += 2) { var gy = groundY(P0.x0 + x, P0.z0 + z); ymax = Math.max(ymax, gy); ymin = Math.min(ymin, gy); }
    P0.Y = ymax + 0.2; P0.ymin = ymin; var m = new R3.Mesh(), g = new R3.Mesh(), C = '#4a4a50', C2 = '#5c5a62', CH = '#a8acb0', RED = '#c4121c', B = '#12040a';
    // the concrete pad, its edges and painted lines
    quadN(m, W3(P0, 0, 0, 0), W3(P0, P0.S, 0, 0), W3(P0, P0.S, 0, P0.S), W3(P0, 0, 0, P0.S), C, [0, 1, 0]);
    [[[0, 0], [P0.S, 0], [0, 0, -1]], [[P0.S, 0], [P0.S, P0.S], [1, 0, 0]], [[P0.S, P0.S], [0, P0.S], [0, 0, 1]], [[0, P0.S], [0, 0], [-1, 0, 0]]].forEach(function (e) { var a = e[0], b = e[1]; quadN(m, W3(P0, a[0], 0, a[1]), W3(P0, b[0], 0, b[1]), [P0.x0 + b[0], ymin - 0.4, P0.z0 + b[1]], [P0.x0 + a[0], ymin - 0.4, P0.z0 + a[1]], '#38383e', e[2]); });
    for (var i = 1; i < 8; i++) { var q = i * P0.S / 8; quadN(m, W3(P0, q - 0.03, 0.005, 0), W3(P0, q + 0.03, 0.005, 0), W3(P0, q + 0.03, 0.005, P0.S), W3(P0, q - 0.03, 0.005, P0.S), '#3a3a40', [0, 1, 0]); quadN(m, W3(P0, 0, 0.005, q - 0.03), W3(P0, P0.S, 0.005, q - 0.03), W3(P0, P0.S, 0.005, q + 0.03), W3(P0, 0, 0.005, q + 0.03), '#3a3a40', [0, 1, 0]); }
    P0.pieces.forEach(function (p) {
      if (p.k === 'qp') { var N = 12, pt = function (al, u, h) { return p.ax === 'x' ? W3(P0, al, h, p.c + p.s * u) : W3(P0, p.c + p.s * u, h, al); }, nr = function (nu, nh) { return p.ax === 'x' ? [0, nh, p.s * nu] : [p.s * nu, nh, 0]; };
        for (var j = 0; j < N; j++) { var t0 = j / N * Math.PI / 2, t1 = (j + 1) / N * Math.PI / 2, u0 = p.R - p.R * Math.sin(t0), h0 = p.R - p.R * Math.cos(t0), u1 = p.R - p.R * Math.sin(t1), h1 = p.R - p.R * Math.cos(t1), tm = (t0 + t1) / 2;
          quadN(m, pt(p.a0, u0, h0), pt(p.a1, u0, h0), pt(p.a1, u1, h1), pt(p.a0, u1, h1), C2, nr(Math.sin(tm), Math.cos(tm)));
          [p.a0, p.a1].forEach(function (al, si) { var sn = p.ax === 'x' ? [si ? 1 : -1, 0, 0] : [0, 0, si ? 1 : -1]; quadN(m, pt(al, u0, 0), pt(al, u1, 0), pt(al, u1, h1), pt(al, u0, h0), '#3e3e44', sn); }); }
        [p.a0, p.a1].forEach(function (al, si) { var sn = p.ax === 'x' ? [si ? 1 : -1, 0, 0] : [0, 0, si ? 1 : -1]; quadN(m, pt(al, -p.deck, 0), pt(al, 0, 0), pt(al, 0, p.R), pt(al, -p.deck, p.R), '#3e3e44', sn); });
        quadN(m, pt(p.a0, -p.deck, p.R), pt(p.a1, -p.deck, p.R), pt(p.a1, 0, p.R), pt(p.a0, 0, p.R), '#4a3a2a', [0, 1, 0]);
        quadN(m, pt(p.a0, -p.deck, 0), pt(p.a1, -p.deck, 0), pt(p.a1, -p.deck, p.R), pt(p.a0, -p.deck, p.R), '#3a3a40', nr(-1, 0));
        quadN(m, pt(p.a0, 0.002, p.R - 0.5), pt(p.a1, 0.002, p.R - 0.5), pt(p.a1, 0.002, p.R - 0.02), pt(p.a0, 0.002, p.R - 0.02), RED, nr(1, 0));
        tub(m, pt(p.a0, 0.02, p.R), pt(p.a1, 0.02, p.R), 0.06, 0.06, CH, 8);
        line(P0, pt(p.a0, 0.03, p.R + 0.06), pt(p.a1, 0.03, p.R + 0.06), 'coping', null, 'Coping');
        // something solid behind and in the steep part, so people and cars can't walk into it
        var u1b = p.R - Math.sqrt(2 * p.R - 1), dk = p.ax === 'x' ? [P0.x0 + p.a0, P0.z0 + p.c - p.s * p.deck, P0.x0 + p.a1, P0.z0 + p.c] : [P0.x0 + p.c - p.s * p.deck, P0.z0 + p.a0, P0.x0 + p.c, P0.z0 + p.a1];
        var bd = addBox(dk[0], dk[1], dk[2], dk[3], P0.Y - 0.5, P0.Y + p.R, { sk305: 1, qp: p }); bd.top = 1; SKBOX.push(bd);
        var up = p.ax === 'x' ? [P0.x0 + p.a0, P0.z0 + p.c, P0.x0 + p.a1, P0.z0 + p.c + p.s * u1b] : [P0.x0 + p.c, P0.z0 + p.a0, P0.x0 + p.c + p.s * u1b, P0.z0 + p.a1];
        var bu = addBox(up[0], up[1], up[2], up[3], P0.Y - 0.5, P0.Y + p.R - 0.3, { sk305: 1, qp: p }); SKBOX.push(bu); }
      else if (p.k === 'fun') { var w = p.w, H = p.H;
        quadN(m, W3(P0, p.x0, H, p.z0), W3(P0, p.x1, H, p.z0), W3(P0, p.x1, H, p.z1), W3(P0, p.x0, H, p.z1), C2, [0, 1, 0]);
        var sl = Math.atan2(H, w), cs = Math.cos(sl), sn = Math.sin(sl);
        quadN(m, W3(P0, p.x0 - w, 0, p.z0 - w), W3(P0, p.x1 + w, 0, p.z0 - w), W3(P0, p.x1, H, p.z0), W3(P0, p.x0, H, p.z0), '#545258', [0, cs, -sn]);
        quadN(m, W3(P0, p.x1 + w, 0, p.z1 + w), W3(P0, p.x0 - w, 0, p.z1 + w), W3(P0, p.x0, H, p.z1), W3(P0, p.x1, H, p.z1), '#545258', [0, cs, sn]);
        quadN(m, W3(P0, p.x0 - w, 0, p.z1 + w), W3(P0, p.x0 - w, 0, p.z0 - w), W3(P0, p.x0, H, p.z0), W3(P0, p.x0, H, p.z1), '#58565c', [-sn, cs, 0]);
        quadN(m, W3(P0, p.x1 + w, 0, p.z0 - w), W3(P0, p.x1 + w, 0, p.z1 + w), W3(P0, p.x1, H, p.z1), W3(P0, p.x1, H, p.z0), '#58565c', [sn, cs, 0]);
        [[p.x0, p.z0, p.x1, p.z0], [p.x1, p.z0, p.x1, p.z1], [p.x1, p.z1, p.x0, p.z1], [p.x0, p.z1, p.x0, p.z0]].forEach(function (e) { tub(m, W3(P0, e[0], H, e[1]), W3(P0, e[2], H, e[3]), 0.04, 0.04, CH, 6); line(P0, W3(P0, e[0], H + 0.04, e[1]), W3(P0, e[2], H + 0.04, e[3]), 'ledge', null, 'Funbox'); }); }
      else if (p.k === 'kick') { var a0 = function (t, side, h) { return p.dir === 'x' ? W3(P0, p.x0 + (p.x1 - p.x0) * t, h, side ? p.z1 : p.z0) : p.dir === '-x' ? W3(P0, p.x1 - (p.x1 - p.x0) * t, h, side ? p.z1 : p.z0) : p.dir === 'z' ? W3(P0, side ? p.x1 : p.x0, h, p.z0 + (p.z1 - p.z0) * t) : W3(P0, side ? p.x1 : p.x0, h, p.z1 - (p.z1 - p.z0) * t); };
        var L2 = p.dir === 'x' || p.dir === '-x' ? p.x1 - p.x0 : p.z1 - p.z0, ang = Math.atan2(p.H, L2), fd = p.dir === 'x' ? [1, 0] : p.dir === '-x' ? [-1, 0] : p.dir === 'z' ? [0, 1] : [0, -1];
        quadN(m, a0(0, 0, 0), a0(0, 1, 0), a0(1, 1, p.H), a0(1, 0, p.H), '#6a4a2a', [-fd[0] * Math.sin(ang), Math.cos(ang), -fd[1] * Math.sin(ang)], TL('plank'));
        quadN(m, a0(1, 0, 0), a0(1, 1, 0), a0(1, 1, p.H), a0(1, 0, p.H), '#5a4024', [fd[0], 0, fd[1]]);
        [0, 1].forEach(function (sd) { var sn2 = p.dir === 'x' || p.dir === '-x' ? [0, 0, sd ? 1 : -1] : [sd ? 1 : -1, 0, 0]; quadN(m, a0(0, sd, 0), a0(1, sd, 0), a0(1, sd, p.H), a0(1, sd, p.H * 0.999), '#5a4024', sn2); });
        tub(m, a0(1, 0, p.H), a0(1, 1, p.H), 0.03, 0.03, CH, 6); }
      else if (p.k === 'ledge') { var y1 = p.H; boxC(m, P0.x0 + p.x0, P0.Y, P0.z0 + p.z0, P0.x0 + p.x1, P0.Y + y1, P0.z0 + p.z1, p.planter ? '#3a2a1a' : '#45454c');
        if (p.planter) { boxC(m, P0.x0 + p.x0 + 0.1, P0.Y + y1, P0.z0 + p.z0 + 0.1, P0.x0 + p.x1 - 0.1, P0.Y + y1 + 0.05, P0.z0 + p.z1 - 0.1, '#2a1a10'); ell(m, P0.x0 + (p.x0 + p.x1) / 2, P0.Y + y1 + 0.5, P0.z0 + (p.z0 + p.z1) / 2, 0.6, 0.5, 1.0, '#1a3a1a', 8, 4); }
        var lb = addBox(P0.x0 + p.x0, P0.z0 + p.z0, P0.x0 + p.x1, P0.z0 + p.z1, P0.Y - 0.3, P0.Y + y1, { sk305: 1, ledge: 1 }); lb.top = 1;
        var lng = p.x1 - p.x0 >= p.z1 - p.z0;
        (lng ? [[p.x0, p.z0, p.x1, p.z0], [p.x0, p.z1, p.x1, p.z1]] : [[p.x0, p.z0, p.x0, p.z1], [p.x1, p.z0, p.x1, p.z1]]).forEach(function (e) { tub(m, W3(P0, e[0], y1, e[1]), W3(P0, e[2], y1, e[3]), 0.03, 0.03, CH, 6); line(P0, W3(P0, e[0], y1 + 0.03, e[1]), W3(P0, e[2], y1 + 0.03, e[3]), 'ledge', null, p.planter ? 'Planter' : 'Ledge'); }); }
      else if (p.k === 'rail') { var A = W3(P0, p.a[0], p.h0, p.a[1]), Bq = W3(P0, p.b[0], p.h1, p.b[1]); tub(m, A, Bq, 0.045, 0.045, RED, 8);
        var nP = Math.max(2, Math.ceil(Math.hypot(Bq[0] - A[0], Bq[2] - A[2]) / 2.5)); for (var k = 0; k <= nP; k++) { var t2 = k / nP, x2 = A[0] + (Bq[0] - A[0]) * t2, y2 = A[1] + (Bq[1] - A[1]) * t2, z2 = A[2] + (Bq[2] - A[2]) * t2; tub(m, [x2, P0.Y, z2], [x2, y2, z2], 0.03, 0.03, B, 6); }
        line(P0, [A[0], A[1] + 0.05, A[2]], [Bq[0], Bq[1] + 0.05, Bq[2]], 'rail', p.id, p.n); }
      else if (p.k === 'steve') { var sx = P0.x0 + p.x, sz = P0.z0 + p.z, sy = P0.Y; boxC(m, sx - 1, sy, sz - 1, sx + 1, sy + 0.5, sz + 1, '#2a2a2e'); ell(m, sx, sy + 1.45, sz, 0.85, 0.95, 0.85, B, 12, 8); tub(m, [sx, sy + 2.3, sz], [sx, sy + 2.75, sz], 0.35, 0.02, B, 10);
        ell(g, sx - 0.28, sy + 1.6, sz - 0.72, 0.12, 0.14, 0.08, '#ff2630', 8, 4); ell(g, sx + 0.28, sy + 1.6, sz - 0.72, 0.12, 0.14, 0.08, '#ff2630', 8, 4); ell(g, sx - 0.28, sy + 1.6, sz + 0.72, 0.12, 0.14, 0.08, '#ff2630', 8, 4); ell(g, sx + 0.28, sy + 1.6, sz + 0.72, 0.12, 0.14, 0.08, '#ff2630', 8, 4);
        var sb = addBox(sx - 1, sz - 1, sx + 1, sz + 1, sy - 0.3, sy + p.H, { sk305: 1 }); sb.top = 1; }
    });
    // lamp posts at the corners and the park's sign
    [[0.6, 0.6], [P0.S - 0.6, 0.6], [0.6, P0.S - 0.6], [P0.S - 0.6, P0.S - 0.6]].forEach(function (q) { tub(m, W3(P0, q[0], 0, q[1]), W3(P0, q[0], 6, q[1]), 0.08, 0.06, B, 6); ell(g, P0.x0 + q[0], P0.Y + 6.1, P0.z0 + q[1], 0.25, 0.18, 0.25, '#ffe8b0', 8, 4); });
    var sg = 'sk305_sign_' + P0.id; boxC(m, P0.x0 + P0.S / 2 - 6, P0.Y + 6.2, P0.z0 + P0.S - 0.25, P0.x0 + P0.S / 2 + 6, P0.Y + 8.2, P0.z0 + P0.S - 0.15, B);
    tub(m, W3(P0, P0.S / 2 - 5.5, 0, P0.S - 0.2), W3(P0, P0.S / 2 - 5.5, 6.2, P0.S - 0.2), 0.08, 0.08, B, 6); tub(m, W3(P0, P0.S / 2 + 5.5, 0, P0.S - 0.2), W3(P0, P0.S / 2 + 5.5, 6.2, P0.S - 0.2), 0.08, 0.08, B, 6);
    P0.signT = sg; P0.signQ = [P0.x0 + P0.S / 2, P0.Y + 6.25, P0.z0 + P0.S - 0.27];
    // the height of everything (pad, quarter pipes, funboxes, kickers) for feet, wheels and the board
    var rb = addBox(P0.x0 - 0.2, P0.z0 - 0.2, P0.x0 + P0.S + 0.2, P0.z0 + P0.S + 0.2, P0.Y - 2, P0.Y + 6, { sk305: 1, deck: 0 }); rb.y1 = -999; rb.ramp = function (x, z) { return parkH(P0, x, z); };
    P0.mesh = { m: m.upload(), g: g.upload() }; P0.built = 1; P0.cx = P0.x0 + P0.S / 2; P0.cz = P0.z0 + P0.S / 2;
  }

  /* ================= billboards: letters, items, the tape, the signs ================= */
  var TILES = {};
  function tile(k, fn) { if (TILES[k]) return; TILES[k] = 1; HIPAINT[k] = fn; HIPAINT[k].big = true; }
  'SERIPH'.split('').forEach(function (L) { tile('sk305_' + L, function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#12040a'; g.beginPath(); g.arc(32, 32, 30, 0, 6.3); g.fill(); g.fillStyle = '#c4121c'; g.beginPath(); g.arc(32, 32, 26, 0, 6.3); g.fill(); g.font = 'bold 40px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#12040a'; g.fillText(L, 33, 35); g.fillStyle = '#f1e7d0'; g.fillText(L, 32, 33); }); });
  tile('sk_load', function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#12040a'; g.beginPath(); g.moveTo(32, 2); g.quadraticCurveTo(58, 34, 52, 46); g.arc(32, 44, 20, 0.1, Math.PI - 0.1); g.quadraticCurveTo(6, 34, 32, 2); g.fill(); g.fillStyle = '#f1e7d0'; g.beginPath(); g.moveTo(32, 8); g.quadraticCurveTo(53, 34, 48, 45); g.arc(32, 44, 16, 0.1, Math.PI - 0.1); g.quadraticCurveTo(11, 34, 32, 8); g.fill(); g.fillStyle = '#fff'; g.fillRect(22, 34, 4, 8); });
  tile('sk_pearl', function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#12040a'; g.beginPath(); g.arc(32, 32, 24, 0, 6.3); g.fill(); var gr = g.createRadialGradient(26, 24, 2, 32, 32, 22); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#e8e0f4'); gr.addColorStop(1, '#9a90b8'); g.fillStyle = gr; g.beginPath(); g.arc(32, 32, 20, 0, 6.3); g.fill(); });
  tile('sk_steve', function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#f1e7d0'; g.beginPath(); g.moveTo(32, 0); g.quadraticCurveTo(62, 36, 54, 48); g.arc(32, 46, 22, 0.1, Math.PI - 0.1); g.quadraticCurveTo(2, 36, 32, 0); g.fill(); g.fillStyle = '#12040a'; g.beginPath(); g.moveTo(32, 5); g.quadraticCurveTo(57, 36, 50, 47); g.arc(32, 46, 18, 0.1, Math.PI - 0.1); g.quadraticCurveTo(7, 36, 32, 5); g.fill(); g.fillStyle = '#ff2630'; g.fillRect(23, 36, 6, 7); g.fillRect(35, 36, 6, 7); });
  tile('sk_tape', function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#12040a'; g.fillRect(4, 14, 56, 36); g.fillStyle = '#2a2a2e'; g.fillRect(7, 17, 50, 30); g.fillStyle = '#ffe36a'; g.fillRect(10, 20, 44, 10); g.fillStyle = '#12040a'; g.font = 'bold 9px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.fillText('SECRET TAPE', 32, 28); g.fillStyle = '#f1e7d0'; g.beginPath(); g.arc(22, 38, 5, 0, 6.3); g.arc(42, 38, 5, 0, 6.3); g.fill(); g.fillStyle = '#12040a'; g.beginPath(); g.arc(22, 38, 2, 0, 6.3); g.arc(42, 38, 2, 0, 6.3); g.fill(); });
  PARKS.forEach(function (P0) { tile('sk305_sign_' + P0.id, function (g) { g.clearRect(0, 0, 64, 64); g.save(); g.scale(1, 64 / 11); g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 11); g.fillStyle = '#c4121c'; g.fillRect(0, 0, 64, 0.8); g.fillRect(0, 10.2, 64, 0.8); g.font = 'bold 7px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var t = P0.sign, k = Math.min(1, 60 / g.measureText(t).width); g.translate(32, 5.8); g.scale(k, 1); g.fillStyle = '#f1e7d0'; g.fillText(t, 0, 0); g.restore(); }); });
  var tilesIn = false;
  function addTiles() { if (tilesIn || !window.ATL || !ATL.add) return; var n = 0; Object.keys(TILES).forEach(function (k) { if (!ATL.slots[k]) { ATL.add(k, HIPAINT[k], { hi: true, flat: true }); n++; } }); if (n) try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} tilesIn = true; }
  var BB = {};
  function bbMesh(k, w) { if (BB[k]) return BB[k]; var m = new R3.Mesh(); standQ(m, 0, 0, 0, w, -w / 2, w / 2, TL(k), 1.6); return (BB[k] = m.upload()); }
  function signMesh(P0) { if (P0.signM) return P0.signM; var m = new R3.Mesh(); standQ(m, P0.signQ[0], P0.signQ[2], Math.PI, 11.6, P0.signQ[1], P0.signQ[1] + 1.9, TL(P0.signT), 1.6); return (P0.signM = m.upload()); }

  /* ================= grind lines: the parks', plus the city's kerbs and low walls ================= */
  function cityLines(x, z, y) {
    var out = [];
    // low walls, benches and planters you can stand on
    near(SOLID, x, z, 2.5).forEach(function (b) { if (!b.top || b.post || (b.o && b.o.sk305)) return; var top = b.y1, gy = groundY((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2); if (top - gy < 0.25 || top - gy > 1.6) return;
      [[b.x0, b.z0, b.x1, b.z0], [b.x1, b.z0, b.x1, b.z1], [b.x1, b.z1, b.x0, b.z1], [b.x0, b.z1, b.x0, b.z0]].forEach(function (e) { if (Math.hypot(e[2] - e[0], e[3] - e[1]) < 1) return; out.push({ a: [e[0], top + 0.03, e[1]], b: [e[2], top + 0.03, e[3]], kind: 'ledge', n: 'Ledge', len: Math.hypot(e[2] - e[0], e[3] - e[1]), tmp: 1 }); }); });
    // kerbs: the edge of the road nearest to you
    if (!G.interior && window.EGRID) { var best = null, bd = 0.9; near(EGRID, x, z, 16).forEach(function (E) { if (E.off) return; for (var k = 0; k < E.pts.length - 1; k++) { var a = E.pts[k], b = E.pts[k + 1], vx = b[0] - a[0], vz = b[1] - a[1], l = Math.hypot(vx, vz) || 1, t = clamp(((x - a[0]) * vx + (z - a[1]) * vz) / (l * l), 0, 1), px = a[0] + vx * t, pz = a[1] + vz * t, d = Math.hypot(x - px, z - pz), e = Math.abs(d - E.w / 2);
        if (e < bd && t > 0.001 && t < 0.999) { bd = e; var nx = -vz / l, nz = vx / l, sd = (x - px) * nx + (z - pz) * nz > 0 ? 1 : -1, o = E.w / 2 * sd; best = { a: [a[0] + nx * o, 0, a[1] + nz * o], b: [b[0] + nx * o, 0, b[1] + nz * o], kx: px + nx * (o + sd * 0.15), kz: pz + nz * (o + sd * 0.15) }; } } });
      if (best) { var gy2 = groundY(best.kx, best.kz) + (window.PRAISE || 0.15) + 0.02; if (kerbStone294 && kerbStone294(best.kx, best.kz)) { best.a[1] = gy2; best.b[1] = gy2; best.kind = 'kerb'; best.n = 'Kerb'; best.len = Math.hypot(best.b[0] - best.a[0], best.b[2] - best.a[2]); best.tmp = 1; best.kerb = 1; out.push(best); } } }
    return out;
  }
  function nearestLine(x, y, z, maxD, needAbove) { var best = null, bd = maxD, L = LINES.filter(function (l) { return l.park && Math.abs(x - l.park.cx) < 30 && Math.abs(z - l.park.cz) < 30; }).concat(parkAt(x, z, 2) ? [] : cityLines(x, z, y));
    L.forEach(function (l) { var vx = l.b[0] - l.a[0], vz = l.b[2] - l.a[2], l2 = vx * vx + vz * vz || 1, t = clamp(((x - l.a[0]) * vx + (z - l.a[2]) * vz) / l2, 0, 1), px = l.a[0] + vx * t, pz = l.a[2] + vz * t, py = l.a[1] + (l.b[1] - l.a[1]) * t, d = Math.hypot(x - px, z - pz);
      if (d > bd) return; if (needAbove ? (y < py - 0.45 || y > py + 1.6) : Math.abs(y - py) > 0.7) return; bd = d; best = { l: l, t: t, x: px, y: py, z: pz, d: d }; }); return best; }

  /* ================= tricks ================= */
  var FLIPS = { '': ['Kickflip', 100, 0.42, 1, 0], l: ['Kickflip', 100, 0.42, 1, 0], r: ['Heelflip', 100, 0.42, -1, 0], u: ['Impossible', 150, 0.48, 0, 0, 1], d: ['Pop Shove-It', 100, 0.4, 0, 1],
    ul: ['Varial Kickflip', 200, 0.5, 1, 1], ur: ['Varial Heelflip', 200, 0.5, -1, -1], dl: ['360 Shove-It', 200, 0.5, 0, 2], dr: ['Hardflip', 250, 0.5, 1, 0, 1] };
  var GRABS = { '': ['Nosegrab', 150], u: ['Nosegrab', 150], d: ['Tailgrab', 150], l: ['Melon', 200], r: ['Indy', 200], ul: ['Madonna', 300], ur: ['Benihana', 300], dl: ['Japan Air', 300], dr: ['Crossbone', 300] };
  var GRINDS = { '': ['50-50', 100], u: ['Nosegrind', 150], d: ['5-0', 150], l: ['Boardslide', 150], r: ['Lipslide', 200], ul: ['Crooked', 200], ur: ['Overcrook', 250], dl: ['Smith', 250], dr: ['Feeble', 250] };
  var LIPS = { '': ['Rock to Fakie', 200], u: ['Axle Stall', 250], d: ['Disaster', 250], l: ['Blunt to Fakie', 300], r: ['Nosepick', 300], ul: ['Invert', 400], ur: ['Eggplant', 400], dl: ['Nose Stall', 250], dr: ['Tail Stall', 250] };
  var SPECIAL = ['The Seriph', 2000];

  /* ================= input ================= */
  var BTN = { ollie: 0, grab: 0, flip: 0, grind: 0, rev: 0 }, PREV = {}, EDGE = {}, HIST = [];
  function readInput() {
    var gp = KIT.gamepad, ax = gp && gp.axes ? gp.axes[0] || 0 : 0, ay = gp && gp.axes ? gp.axes[1] || 0 : 0, st;
    if (Math.hypot(ax, ay) >= 0.25) st = { x: ax, y: ay }; else if (gp && gp.buttons && [12, 13, 14, 15].some(function (i) { return gp.buttons[i] && gp.buttons[i].pressed; })) st = { x: (gpHeld(15) ? 1 : 0) - (gpHeld(14) ? 1 : 0), y: (gpHeld(13) ? 1 : 0) - (gpHeld(12) ? 1 : 0) }; else { var k = KIT.stick(0); st = { x: k.x || 0, y: k.y || 0 }; }
    BTN.ollie = KIT.held('a') || gpHeld(0); BTN.grab = KIT.held('b') || gpHeld(1); BTN.flip = KIT.held('x') || gpHeld(2); BTN.grind = KIT.held('y') || gpHeld(3); BTN.rev = KIT.held('rb') || gpHeld(7) || gpHeld(5);
    for (var b in BTN) { EDGE[b] = BTN[b] && !PREV[b]; EDGE[b + 'Up'] = !BTN[b] && PREV[b]; PREV[b] = BTN[b]; }
    var d = (st.y < -0.45 ? 'u' : st.y > 0.45 ? 'd' : '') + (st.x < -0.45 ? 'l' : st.x > 0.45 ? 'r' : '');
    if (d !== SK.lastDir) { if (d === 'u' || d === 'd') HIST.push([d, G.t]); SK.lastDir = d; } HIST = HIST.filter(function (h) { return G.t - h[1] < 0.45; });
    return { x: st.x, y: st.y, d: d }; }
  function manualInput() { if (HIST.length < 2) return null; var a = HIST[HIST.length - 2], b = HIST[HIST.length - 1]; if (a[0] === 'u' && b[0] === 'd') { HIST = []; return 'Manual'; } if (a[0] === 'd' && b[0] === 'u') { HIST = []; return 'Nose Manual'; } return null; }

  /* ================= the combo ================= */
  var C = SK.C = { list: [], base: 0, mult: 0, on: 0, show: 0, last: null, lastT: 0, bail: 0 };
  function addTrick(n, pts, kind) { var rep = C.list.filter(function (t) { return t.n === n; }).length, p = Math.round(pts * Math.pow(0.5, rep)); var t = { n: n, p: p, k: kind || 'air' }; C.list.push(t); C.base += p; C.mult += 1; C.on = 1; C.show = 2; SK.special = Math.min(1, (SK.special || 0) + p / 3000); return t; }
  function growTrick(t, add) { t.p += add; C.base += add; }
  function comboScore() { return Math.round(C.base * Math.max(1, C.mult)); }
  function bank() { if (!C.on) return; var sc = comboScore(); C.last = { s: sc, n: C.list.length, ok: 1 }; C.lastT = 2.2; if (RUN) { RUN.score += sc; if (sc > RUN.bestCombo) RUN.bestCombo = sc; checkGoals(); } var s = S(); if (sc > (s.combo || 0)) s.combo = sc; if (sc >= 1500) sfx.play('coin'); C.list = []; C.base = 0; C.mult = 0; C.on = 0; }
  function bail(why) { var sk = SK.v; C.last = { s: comboScore(), n: C.list.length, ok: 0 }; C.lastT = 2.2; C.list = []; C.base = 0; C.mult = 0; C.on = 0; SK.special = 0;
    if (sk) { sk.st = 'bail'; sk.bailT = 1.4; sk.s = 0; sk.vy = 0; sk.air = 0; sk.grind = null; sk.manual = null; sk.lip = null; sk.wall = null; sk.flip = null; sk.grab = null; sk.vert = null; sk.airG = null; } sfx.play('hurt'); CAM.shake = 0.3; }

  /* ================= the skater ================= */
  function onSkate() { return P && P.state === 'car' && P.veh && P.veh.type === 'skate' && !P.veh.dead; }
  SK.on = function () { return onSkate(); };
  function gH(x, z, y) { return standY(x, z, y + 0.55); }
  function grad(x, z, y) { var q = qpAt(x, z); if (q && q.u > 0.02 && q.u < q.p.R) { var d = q.p.R - q.u, sq = Math.sqrt(Math.max(1e-4, q.p.R * q.p.R - d * d)), dh = -d / sq; return [q.n[0] * dh, q.n[1] * dh]; } var e = 0.2; return [(gH(x + e, z, y) - gH(x - e, z, y)) / (2 * e), (gH(x, z + e, y) - gH(x, z - e, y)) / (2 * e)]; }
  /* the slope along the way he's going, measured from just behind him (so the lip of a kicker still reads as going up) */
  function slopeAlong(v, f) { var q = qpAt(v.x, v.z); if (q && q.u > 0.02 && q.u < q.p.R) { var gq = grad(v.x, v.z, v.y); return gq[0] * f[0] + gq[1] * f[1]; } var e = 0.3, h0 = gH(v.x, v.z, v.y), hb = gH(v.x - f[0] * e, v.z - f[1] * e, v.y); if (Math.abs(h0 - hb) > 0.6) return 0; return (h0 - hb) / e; }
  function newState(v) { return { st: 'ground', s: Math.abs(v.sp || 0), vx: 0, vz: 0, vy: 0, air: 0, crouch: 0, spin: 0, spinA: 0, flip: null, grab: null, grind: null, manual: null, lip: null, wall: null, vert: null, airT: 0, landT: 9, fakie: 0, gaps: {}, airTricks: [], holdY: 0, bailT: 0, revT: 0, roll: 0, flipA: 0, flipY: 0, sinceAir: 9 }; }
  function wallBoxes(on) { SKBOX.forEach(function (b) { if (!b.o.qp) return; if (on) { if (b._y1 !== undefined) { b.y1 = b._y1; delete b._y1; } } else if (b._y1 === undefined) { b._y1 = b.y1; b.y1 = -999; } }); }
  function skateStep(v, dt) {
    var sk = v.sk || (v.sk = newState(v)); SK.v = sk; var inp = readInput(), air = stat('air'), spd = stat('spd'), spn = stat('spin'), bal = stat('bal');
    var top = 7 + spd * 0.4, ollieV = 5.0 + air * 0.18, spinR = 5.2 + spn * 0.35, balK = 1.25 - bal * 0.06, gA = 11, gR = 6;
    sk.landT += dt; sk.sinceAir += dt; if (sk.revT > 0) sk.revT -= dt;
    var inPark = parkAt(v.x, v.z, 0.5), q0 = qpAt(v.x, v.z); wallBoxes(!(sk.vert || (q0 && q0.u > -0.4)));
    // getting off: hold Triangle on the ground
    if (sk.st === 'ground' && !sk.manual && BTN.grind) { sk.holdY += dt; if (sk.holdY > 0.55 && !RUN) { sk.holdY = 0; wallBoxes(true); if (G.carUse && !G.mission) G.carUse.fn(); else exitVehicle(); return; } } else sk.holdY = 0;
    if (sk.st === 'bail') { sk.bailT -= dt; v.sp = 0; v.vx = v.vz = 0; v.y = gH(v.x, v.z, v.y); v.pitch = 0; v.roll = 0; if (sk.bailT <= 0) { sk.st = 'ground'; } return; }
    var f = [Math.sin(v.a), Math.cos(v.a)];
    /* ---------- grinding ---------- */
    if (sk.grind) { var gq = sk.grind, L = gq.l, dx = L.b[0] - L.a[0], dz = L.b[2] - L.a[2], ll = Math.hypot(dx, dz) || 1;
      gq.t += gq.dir * sk.s * dt / ll; gq.dist += sk.s * dt; gq.time += dt; sk.s = Math.max(3, sk.s - (L.b[1] - L.a[1]) / ll * gq.dir * 6 * dt);
      gq.bal += (gq.bal * 1.5 + gq.side * 0.32 * (1 + gq.time * 0.3)) * balK * dt; gq.bal += inp.x * 2.7 * dt; if (Math.random() < dt * 0.6) gq.side = -gq.side;
      growTrick(gq.trick, Math.round(110 * dt * (gq.trick.p > 0 ? 1 : 0)));
      if (EDGE.grind && inp.d !== gq.d) { gq.d = inp.d; var G2 = GRINDS[inp.d]; gq.trick = addTrick(G2[0], G2[1], 'grind'); }
      if (Math.abs(gq.bal) > 1) { sk.grind = null; v.x += Math.cos(v.a) * gq.bal * 0.3; bail('balance'); return; }
      var tt = gq.t; if (tt < 0 || tt > 1 || EDGE.ollie) { var jump = EDGE.ollie; if (L.id && gq.dist >= L.len * 0.7) railDone(L); sk.grind = null; sk.st = 'air'; sk.air = 1; sk.airT = 0; sk.sinceAir = 0; sk.vx = f[0] * sk.s; sk.vz = f[1] * sk.s; sk.vy = jump ? ollieV * 0.9 : 1.2; sk.spin = 0; sk.airTricks = []; sk.gaps = {}; v.y += 0.05; if (jump) sfx.play('jump'); return; }
      tt = clamp(tt, 0, 1); v.x = L.a[0] + dx * tt; v.z = L.a[2] + dz * tt; v.y = L.a[1] + (L.b[1] - L.a[1]) * tt; v.a = Math.atan2(dx * gq.dir, dz * gq.dir); v.sp = sk.s; v.vx = Math.sin(v.a) * sk.s; v.vz = Math.cos(v.a) * sk.s;
      v.pitch = 0; v.roll = gq.bal * 0.25; sk.boardYaw = /l|r/.test(gq.d) ? Math.PI / 2 : 0; collect(v); return; }
    /* ---------- lip trick ---------- */
    if (sk.lip) { var lp = sk.lip; lp.time += dt; lp.bal += (lp.bal * 1.5 + lp.side * 0.32 * (1 + lp.time * 0.4)) * balK * dt; lp.bal += inp.y * 2.7 * dt; growTrick(lp.trick, Math.round(120 * dt));
      if (Math.abs(lp.bal) > 1) { sk.lip = null; bail('lip'); return; }
      if (EDGE.ollie || lp.time > 3.5) { sk.lip = null; sk.st = 'air'; sk.air = 1; sk.vert = { q: lp.q, u: lp.q.p.R * 0.012 }; sk.vy = 0.5; sk.airT = 0; sk.spin = 0; sk.airTricks = []; sk.gaps = {}; v.a += Math.PI; return; }
      v.pitch = -0.9; v.roll = lp.bal * 0.2; return; }
    /* ---------- wallride ---------- */
    if (sk.wall) { var wr = sk.wall; wr.time += dt; v.x += wr.dx * sk.s * dt; v.z += wr.dz * sk.s * dt; v.y += (0.6 - wr.time * 4) * dt; growTrick(wr.trick, Math.round(150 * dt));
      if (EDGE.ollie || wr.time > 0.9 || collide(v.x + wr.dx * 0.4, v.z + wr.dz * 0.4, 0.25, v.y, 1).hit) { sk.wall = null; sk.st = 'air'; sk.air = 1; sk.vx = wr.dx * sk.s - wr.nx * 2.5; sk.vz = wr.dz * sk.s - wr.nz * 2.5; sk.vy = EDGE.ollie ? ollieV * 0.8 : 0; if (EDGE.ollie) addTrick('Wallie', 250, 'air'); return; }
      v.roll = 1.2 * wr.side; return; }
    /* ---------- in the air ---------- */
    if (sk.st === 'air') {
      sk.airT += dt; var vt = sk.vert; if (sk.late > 0) { sk.late -= dt; if (EDGE.ollieUp || EDGE.ollie) { sk.vy += ollieV * 0.7; sk.late = 0; sfx.play('jump'); } }
      if (Math.abs(inp.x) > 0.3) { var da = -inp.x * spinR * dt; v.a += da; sk.spin += da; } else if (vt) { /* nothing */ }
      if (EDGE.flip && BTN.grab && SK.special >= 1 || EDGE.grab && BTN.flip && SK.special >= 1) { if (sk.grab && sk.grab.time < 0.2 && C.list[C.list.length - 1] === sk.grab.trick) { C.list.pop(); C.base -= sk.grab.trick.p; C.mult--; } sk.flip = { n: SPECIAL[0], t: 0.9, T: 0.9, roll: 2, yaw: 2, spec: 1 }; sk.grab = null; addTrick(SPECIAL[0], SPECIAL[1], 'air'); sk.airTricks.push(SPECIAL[0]); SK.special = 0; sfx.play('win'); }
      else if (EDGE.flip) { if (sk.flip && sk.flip.t > 0.05 && !sk.flip.spec && sk.flip.mult < 3) { var F0 = sk.flip; F0.mult++; F0.t += F0.T * 0.8; var nm = (F0.mult === 2 ? 'Double ' : 'Triple ') + F0.base; growTrick(F0.trick, Math.round(F0.trick.p * 0.8)); F0.trick.n = nm; sk.airTricks.push(F0.base); }
        else { var Fd = FLIPS[inp.d]; sk.flip = { n: Fd[0], base: Fd[0], t: Fd[2], T: Fd[2], roll: Fd[3], yaw: Fd[4], pit: Fd[5] || 0, mult: 1 }; sk.flip.trick = addTrick(Fd[0], Fd[1], 'air'); sk.airTricks.push(Fd[0]); sfx.play('tick'); } }
      if (EDGE.grab && !sk.flip) { var Gd = GRABS[inp.d]; sk.grab = { n: Gd[0], time: 0, trick: addTrick(Gd[0], Gd[1], 'air') }; sk.airTricks.push(Gd[0]); }
      if (sk.grab) { if (BTN.grab) { sk.grab.time += dt; growTrick(sk.grab.trick, Math.round(160 * dt)); } else sk.grab.rel = (sk.grab.rel || 0) + dt; if (sk.grab.rel > 0.15) sk.grab = null; }
      if (sk.flip) { sk.flip.t -= dt; if (sk.flip.t <= 0) sk.flip = null; }
      var mi = manualInput(); if (mi) sk.manBuf = [mi, G.t];
      if (vt) { /* vert: straight up and down at the coping */ var qp = vt.q;
        sk.vy -= gA * dt; v.y += sk.vy * dt; var tn = qp.p.ax === 'x' ? [1, 0] : [0, 1], tv = sk.vx * tn[0] + sk.vz * tn[1]; v.x += tn[0] * tv * dt; v.z += tn[1] * tv * dt;
        var lx = v.x - qp.P0.x0, lz = v.z - qp.P0.z0, al = qp.p.ax === 'x' ? lx : lz; if (al < qp.p.a0 + 0.3 || al > qp.p.a1 - 0.3) { sk.vx -= tn[0] * tv; sk.vz -= tn[1] * tv; }
        // lip trick: Triangle while near the coping going up
        if (EDGE.grind && sk.vy > -1 && Math.abs(v.y - (qp.P0.Y + qp.p.R)) < 0.9) { var Ld = LIPS[inp.d]; sk.lip = { q: qp, time: 0, bal: 0, side: Math.random() < 0.5 ? -1 : 1, trick: addTrick(Ld[0], Ld[1], 'lip') }; sk.st = 'lip'; v.y = qp.P0.Y + qp.p.R + 0.05; sk.vy = 0; sk.flip = null; sk.grab = null; v.a = Math.atan2(-qp.n[0], -qp.n[1]); return; }
        var hq = qp.P0.Y + qpH(qp.p, vt.u); if (sk.vy < 0 && v.y <= hq) { landVert(v, sk, qp, hq); return; }
        gapCheck(v, sk); collect(v); v.pitch = -0.2; v.roll = 0; boardAnim(v, sk, dt); return; }
      // ordinary air
      sk.vy -= gA * dt; var nx = v.x + sk.vx * dt, nz = v.z + sk.vz * dt;
      var c = collide(nx, nz, 0.28, v.y + 0.1, 1.5); if (c.hit) { var hl = Math.hypot(c.x, c.z) || 1, wnx = -c.x / hl, wnz = -c.z / hl, into = sk.vx * wnx + sk.vz * wnz;
        if (BTN.grind && into > 1 && !sk.wall && sk.airT > 0.1) { var tx2 = -wnz, tz2 = wnx, al2 = sk.vx * tx2 + sk.vz * tz2; if (al2 < 0) { tx2 = -tx2; tz2 = -tz2; al2 = -al2; } sk.wall = { time: 0, dx: tx2, dz: tz2, nx: wnx, nz: wnz, side: (tx2 * wnz - tz2 * wnx) > 0 ? 1 : -1, trick: addTrick('Wallride', 250, 'wall') }; sk.s = Math.max(4, Math.hypot(sk.vx, sk.vz)); sk.st = 'wall'; v.a = Math.atan2(tx2, tz2); v.x = nx + c.x; v.z = nz + c.z; sfx.play('hit'); return; }
        nx += c.x; nz += c.z; sk.vx -= wnx * into * 1.3; sk.vz -= wnz * into * 1.3; }
      v.x = clamp(nx, 4, WX - 4); v.z = clamp(nz, 4, WZ - 4); v.y += sk.vy * dt;
      // grind: Triangle near a rail, ledge, kerb or coping
      if ((BTN.grind && sk.airT > 0.08) || (EDGE.grind)) { var nl = nearestLine(v.x, v.y, v.z, 0.75, 1); if (nl && sk.vy < 3) { startGrind(v, sk, nl, inp); return; } }
      var g = gH(v.x, v.z, v.y);
      if (v.y <= g) { landAir(v, sk, g, inp); return; }
      gapCheck(v, sk); collect(v); boardAnim(v, sk, dt); v.pitch += (clamp(-sk.vy * 0.03, -0.25, 0.25) - v.pitch) * Math.min(1, dt * 4);
      var wy = waterY(v.x, v.z); if (wy > -50 && v.y < wy - 0.3) { wallBoxes(true); exitVehicle(true); P.swim = 1; bail('water'); }
      return; }
    /* ---------- on the ground (and manuals) ---------- */
    var mi2 = manualInput(); var m = slopeAlong(v, f), th = Math.atan(m), cth = Math.cos(th), sth = Math.sin(th);
    // pushing, coasting, braking, turning
    if (!sk.manual) { if (inp.y < -0.4 && sk.s < top && Math.abs(th) < 0.35) sk.s += (3.2 + spd * 0.15) * dt; else if (inp.y > 0.5 && !mi2 && HIST.length < 2) sk.s = Math.max(0, sk.s - 7 * dt); }
    sk.s -= (inPark ? sk.s * 0.02 + 0.04 : sk.s * 0.06 + 0.12) * dt; sk.s -= (inPark || q0 ? gR : 9.8) * sth * dt; if (inp.y < -0.4 && sth < -0.15) sk.s += 2.2 * -sth * dt; sk.s = Math.min(sk.s, 17);
    if (sk.s < 0) { sk.s = -sk.s; v.a += Math.PI; sk.fakie = !sk.fakie; f = [Math.sin(v.a), Math.cos(v.a)]; }
    if (!sk.manual) v.a -= inp.x * (2.6 - Math.min(1, sk.s / 18)) * dt; else v.a -= inp.x * 1.4 * dt;
    // manual
    if (!sk.manual && mi2 && sk.s > 1) startManual(sk, mi2); if (sk.manual) { var mn = sk.manual; mn.time += dt; mn.bal += (mn.bal * 1.5 + mn.side * 0.32 * (1 + mn.time * 0.3)) * balK * dt; mn.bal += inp.y * 2.7 * dt; growTrick(mn.trick, Math.round(90 * dt)); if (Math.random() < dt * 0.5) mn.side = -mn.side; if (Math.abs(mn.bal) > 1) { sk.manual = null; bail('manual'); return; } }
    // ollie (from flat, ramps or a manual)
    if (BTN.ollie) sk.crouch = Math.min(0.5, sk.crouch + dt); 
    if (EDGE.ollieUp) { var vy0 = ollieV * (1 + sk.crouch * 0.2), rs = Math.max(0, sk.s * sth); sk.st = 'air'; sk.air = 1; sk.airT = 0; sk.sinceAir = 0; sk.vx = f[0] * sk.s * cth; sk.vz = f[1] * sk.s * cth; sk.vy = vy0 + rs; sk.spin = 0; sk.airTricks = []; sk.gaps = {}; sk.crouch = 0; if (sk.manual) { sk.manual = null; } if (C.on) addTrick('Ollie', 25, 'ollie'); sk.takeoff = [v.x, v.z]; v.y += 0.05; sfx.play('jump'); return; }
    if (!BTN.ollie) sk.crouch = 0;
    // Triangle on the ground beside a ledge or rail: pop onto it
    if (EDGE.grind && sk.s > 2) { var nl2 = nearestLine(v.x, v.y, v.z, 0.9, 0); if (nl2 && nl2.y - v.y < 1.0 && nl2.y - v.y > -0.3) { startGrind(v, sk, nl2, inp); return; } }
    // move along the ground
    var hx = f[0] * sk.s * cth * dt, hz = f[1] * sk.s * cth * dt, nx2 = v.x + hx, nz2 = v.z + hz, cc = collide(nx2, nz2, 0.28, v.y + 0.2, 1.5);
    if (cc.hit) { var hl2 = Math.hypot(cc.x, cc.z) || 1, into2 = (hx * -cc.x + hz * -cc.z) / hl2 / Math.max(1e-4, Math.hypot(hx, hz)); nx2 += cc.x; nz2 += cc.z; if (into2 > 0.75 && sk.s > 9.5) { bail('wall'); return; } sk.s *= into2 > 0.75 ? 0.2 : 0.85; }
    var pred = v.y + sk.s * sth * dt, g2 = gH(nx2, nz2, Math.max(v.y, pred));
    var q1 = qpAt(nx2, nz2);
    // up the quarter pipe and out over the coping: vert air
    if (q1 && q1.u < q1.p.R * 0.012 && q1.u > -0.2 && (f[0] * q1.n[0] + f[1] * q1.n[1]) < -0.3 && sk.s > 0.5) { var nn = q1.n, tn2 = q1.p.ax === 'x' ? [1, 0] : [0, 1], along = (f[0] * tn2[0] + f[1] * tn2[1]) * sk.s * 0.5;
      var uL = q1.p.R * 0.012, cxp = q1.p.ax === 'x' ? nx2 : q1.P0.x0 + q1.p.c + q1.p.s * uL, czp = q1.p.ax === 'x' ? q1.P0.z0 + q1.p.c + q1.p.s * uL : nz2;
      v.x = cxp; v.z = czp; sk.st = 'air'; sk.air = 1; sk.airT = 0; sk.sinceAir = 0; sk.vert = { q: q1, u: uL }; sk.vy = sk.s * (1 + air * 0.035) + (inp.y < -0.4 ? 1.2 : 0.3); sk.vy = Math.min(sk.vy, 11); sk.vx = tn2[0] * along; sk.vz = tn2[1] * along; sk.spin = 0; sk.airTricks = []; sk.gaps = {}; sk.manual = null; v.y = q1.P0.Y + qpH(q1.p, uL) + 0.02; v.a = Math.atan2(-nn[0], -nn[1]); if (!C.on) { C.list = []; C.base = 0; C.mult = 0; } return; }
    if (g2 < pred - 0.12 && sk.s > 1.5) { /* the ground falls away: a lip, a kicker or a drop */ v.x = nx2; v.z = nz2; v.y = pred; sk.st = 'air'; sk.air = 1; sk.airT = 0; sk.sinceAir = 0; sk.vx = f[0] * sk.s * cth; sk.vz = f[1] * sk.s * cth; sk.vy = sth > 0.08 ? sk.s * sth * 1.7 + 1.2 : Math.max(0, sk.s * sth); sk.late = sth > 0.08 ? 0.22 : 0; sk.spin = 0; sk.airTricks = []; sk.gaps = {}; sk.takeoff = [v.x, v.z]; if (sk.manual) { /* keep the manual's combo */ sk.manual = null; } return; }
    if (g2 > v.y + 0.3 + Math.max(0, sk.s * sth * dt)) { /* a step too high to roll up */ if (sk.s > 9.5) { bail('step'); return; } sk.s *= 0.1; return; }
    v.x = clamp(nx2, 4, WX - 4); v.z = clamp(nz2, 4, WZ - 4); v.y = g2; sk.st = 'ground'; sk.air = 0;
    // a combo ends when you've been rolling a moment without a manual or a revert
    if (C.on && !sk.manual && sk.landT > 0.45 && sk.revT <= 0) bank();
    if (sk.revT > 0 && EDGE.rev && sk.canRev) { sk.canRev = 0; addTrick('Revert', 100, 'revert'); v.a += Math.PI; sk.fakie = !sk.fakie; sk.landT = 0; sk.revT = 0.5; sfx.play('tick'); }
    v.sp = sk.s; v.vx = Math.sin(v.a) * sk.s; v.vz = Math.cos(v.a) * sk.s; v.pitch += ((sk.manual ? (sk.manual.nose ? 0.32 : -0.32) : -th) - v.pitch) * Math.min(1, dt * 10); v.roll += (inp.x * -0.15 * Math.min(1, sk.s / 8) - v.roll) * Math.min(1, dt * 6); sk.boardYaw = 0; sk.flipA = 0; sk.flipY = 0;
    v.wheelA = (v.wheelA || 0) + sk.s * dt / 0.035; collect(v);
  }
  function startManual(sk, n) { sk.manual = { nose: n === 'Nose Manual', time: 0, bal: 0, side: Math.random() < 0.5 ? -1 : 1, trick: addTrick(n, 100, 'manual') }; sk.landT = 0; }
  function startGrind(v, sk, nl, inp) { var L = nl.l, dx = L.b[0] - L.a[0], dz = L.b[2] - L.a[2], ll = Math.hypot(dx, dz) || 1, hv = [sk.st === 'air' ? sk.vx : Math.sin(v.a) * sk.s, sk.st === 'air' ? sk.vz : Math.cos(v.a) * sk.s], dot = (hv[0] * dx + hv[1] * dz) / ll, dir = dot >= 0 ? 1 : -1;
    var G2 = GRINDS[inp.d]; sk.grind = { l: L, t: nl.t, dir: dir, d: inp.d, bal: 0, side: Math.random() < 0.5 ? -1 : 1, time: 0, dist: 0, trick: addTrick((L.kind === 'coping' ? '' : '') + G2[0], G2[1], 'grind') };
    if (!C.on || C.mult === 1) { /* keep it */ } sk.s = Math.max(4.5, Math.abs(dot) + 0.5); sk.st = 'grind'; sk.air = 0; sk.vert = null; sk.flip = null; sk.grab = null; sk.manual = null; sfx.play('hit');
    if (sk.airTricks && sk.airTricks.length) landingGoals(v, sk); }
  function landAir(v, sk, g, inp) {
    v.y = g; var hv = Math.hypot(sk.vx, sk.vz), vd = Math.atan2(sk.vx, sk.vz), diff = Math.abs(angDiff(v.a, vd)), spinDeg = Math.abs(sk.spin) * 180 / Math.PI;
    var bad = (sk.flip && sk.flip.t > 0.08) || (sk.grab && BTN.grab && sk.grab.time > 0.05 && sk.airT > 0.35) || (hv > 2 && diff > 0.75 && diff < Math.PI - 0.75);
    if (bad) { bail('land'); return; }
    if (hv > 1 && diff >= Math.PI - 0.75) { v.a = vd; sk.fakie = !sk.fakie; } else if (hv > 1) v.a = vd;
    if (spinDeg >= 150) addSpin(spinDeg);
    var f = [Math.sin(v.a), Math.cos(v.a)], th = Math.atan(slopeAlong(v, f)); sk.s = hv * Math.cos(th) + Math.max(0, -sk.vy * -Math.sin(th)) * 0.6; sk.s = Math.max(0, sk.s);
    sk.st = 'ground'; sk.air = 0; sk.vy = 0; sk.landT = 0; sk.flip = null; sk.grab = null; landingGoals(v, sk);
    if (sk.manBuf && G.t - sk.manBuf[1] < 0.45 && sk.s > 1) startManual(sk, sk.manBuf[0]); sk.manBuf = null;
    if (sk.airT > 0.25) sfx.play('land'); }
  function landVert(v, sk, qp, hq) {
    var spinDeg = Math.abs(sk.spin) * 180 / Math.PI, rem = spinDeg % 360; if ((sk.flip && sk.flip.t > 0.08) || (sk.grab && BTN.grab && sk.grab.time > 0.05) || (rem > 60 && rem < 120) || (rem > 240 && rem < 300)) { sk.vert = null; v.y = hq; bail('vert'); return; }
    if (spinDeg >= 150) addSpin(spinDeg);
    v.a = Math.atan2(qp.n[0], qp.n[1]); sk.s = Math.max(1, -sk.vy * 0.95); sk.vert = null; sk.st = 'ground'; sk.air = 0; v.y = hq; sk.vy = 0; sk.landT = 0; sk.revT = 0.32; sk.canRev = 1; sk.flip = null; sk.grab = null;
    landingGoals(v, sk, 1); if (sk.manBuf && G.t - sk.manBuf[1] < 0.45) { sk.manBuf = null; } sfx.play('land'); }
  function addSpin(deg) { var s180 = Math.round(deg / 180) * 180; if (s180 < 180) return; var pts = { 180: 50, 360: 200, 540: 400, 720: 700, 900: 1100, 1080: 1600 }[s180] || 2000; addTrick(s180 + ' Spin', pts, 'spin'); }
  function boardAnim(v, sk, dt) { if (sk.flip) { var k = 1 - Math.max(0, sk.flip.t) / sk.flip.T, mu = sk.flip.mult || 1; sk.flipA = (sk.flip.roll || 0) * Math.PI * 2 * mu * k; sk.flipY = (sk.flip.yaw || 0) * Math.PI * k * mu; sk.flipP = (sk.flip.pit || 0) * Math.PI * 2 * k; } else { sk.flipA = 0; sk.flipY = 0; sk.flipP = 0; } }
  function railDone(L) { if (RUN && RUN.P0 === L.park && L.id && L.id === RUN.P0.gGrind.rail) goal('grind'); if (L.id) addTrick(L.n, 300, 'gap'); }

  /* ---------- gaps and pickups ---------- */
  function gapCheck(v, sk) { var P0 = parkAt(v.x, v.z, 3); if (!P0) return; P0.gaps.forEach(function (gp) { if (sk.gaps[gp.id]) return; var lx = v.x - P0.x0, lz = v.z - P0.z0; if (lx > gp.box[0] && lx < gp.box[2] && lz > gp.box[1] && lz < gp.box[3] && v.y > P0.Y + gp.y) sk.gaps[gp.id] = gp; }); }
  function landingGoals(v, sk, vert) { var P0 = parkAt(v.x, v.z, 3); Object.keys(sk.gaps || {}).forEach(function (id) { var gp = sk.gaps[id]; addTrick(gp.n, gp.pts, 'gap'); if (RUN && RUN.P0 === P0) { if (P0.gGap.gap === id) goal('gap'); var gt = P0.gTrick; if (gt.gap === id && sk.airTricks.some(function (n) { return n === gt.trick || n === 'Double ' + gt.trick; })) goal('trick'); } }); sk.gaps = {};
    if (vert && RUN && RUN.P0 === P0 && P0 && P0.gTrick.spin && Math.abs(sk.spin) * 180 / Math.PI >= P0.gTrick.spin - 25) goal('trick'); sk.airTricks = []; }
  function collect(v) { if (!RUN) return; var y = v.y + 0.9; RUN.pick.forEach(function (it) { if (it.got) return; if (Math.hypot(v.x - it.x, v.z - it.z) < 1.25 && Math.abs(y - it.y) < 1.4) { it.got = 1; sfx.play('coin');
    if (it.k === 'letter') { RUN.letters[it.i] = 1; if (RUN.letters.every(function (q) { return q; })) goal('letters'); else toast('Letter ' + it.L + ' (' + RUN.letters.filter(function (q) { return q; }).length + ' of 6)', 1.5); }
    else if (it.k === 'item') { RUN.items++; if (RUN.items >= 5) goal('items'); else toast(RUN.P0.item + ': ' + RUN.items + ' of 5', 1.5); }
    else if (it.k === 'tape') goal('tape'); } }); }

  /* ================= the runs ================= */
  var RUN = null; SK.run = function () { return RUN; };
  function goal(id) { if (!RUN) return; var P0 = RUN.P0, s = S(), gl = s.goals[P0.id] = s.goals[P0.id] || {}; if (RUN.got[id]) return; RUN.got[id] = 1; var first = !gl[id], G0 = goalsOf(P0).filter(function (g) { return g.id === id; })[0];
    if (!first) { toast('Goal done again: ' + G0.n, 2); return; }
    gl[id] = 1; var i = PARKS.indexOf(P0), cash = 1000 * (i + 1) + (id === 'tape' ? 1500 : 0); money(cash); try { if (window.XPADD282) XPADD282(400 + i * 150, 'Skate goal'); } catch (e) {} s.pts++;
    RUN.newGoals.push(G0.n); bigText('GOAL!', G0.n + ' · ' + cur(cash) + ' · +1 stat point', '#ffe36a', 2.6); sfx.play('win');
    if (id === 'tape') giveDeco(P0.deco); rewards(); save(); }
  function rewards() { var s = S(), got = [];
    PARKS.forEach(function (P0, i) { var n = done(P0), b5 = BOARDS[1 + i * 2], b10 = BOARDS[2 + i * 2]; if (n >= 5 && !s.boards[b5.k]) { s.boards[b5.k] = 1; got.push('board: ' + b5.n); } if (n >= 10 && !s.boards[b10.k]) { s.boards[b10.k] = 1; got.push('board: ' + b10.n); } if (n >= 10 && !s['troph_' + P0.id]) { s['troph_' + P0.id] = 1; giveDeco(P0.trophy); got.push('decoration: ' + ITEMS[P0.trophy].n); } });
    if (PARKS.every(function (P0) { return done(P0) >= 10; }) && !s.boards.golden) { s.boards.golden = 1; giveDeco('sk_golden'); got.push('board: Golden Load'); got.push('decoration: ' + ITEMS.sk_golden.n); }
    if (got.length) { setTimeout(function () { bigText('UNLOCKED', got.join(' · '), '#c4121c', 4); }, 2800); if (RUN) RUN.unlocks = RUN.unlocks.concat(got); } }
  function startRun(P0) {
    build(P0); addTiles(); var st = P0.start, x = P0.x0 + st[0], z = P0.z0 + st[1], a = st[2], v;
    if (onSkate()) { v = P.veh; } else { if (P.state === 'car' && P.veh) exitVehicle(true); v = makeVeh('skate', x, z, a, { col: boardOf(S().board).ci }); v.keep = 1; v.mine = 1; v.owned = 1; P.x = x; P.z = z; takeSeat(v, true); }
    v.col = boardOf(S().board).ci; v.x = x; v.z = z; v.y = P0.Y; v.a = a; v.sk = newState(v); v.sk.s = 0; CAM.yaw = a; CAM.snap = 1; P.x = x; P.z = z; P.y = v.y;
    RUN = { P0: P0, t: 120, score: 0, bestCombo: 0, got: {}, newGoals: [], unlocks: [], letters: [0, 0, 0, 0, 0, 0], items: 0, pick: [] };
    P0.letters.forEach(function (q, i) { RUN.pick.push({ k: 'letter', i: i, L: 'SERIPH'[i], x: P0.x0 + q[0], z: P0.z0 + q[1], y: P0.Y + q[2], tk: 'sk305_' + 'SERIPH'[i] }); });
    P0.items.forEach(function (q) { RUN.pick.push({ k: 'item', x: P0.x0 + q[0], z: P0.z0 + q[1], y: P0.Y + q[2], tk: P0.itemK }); });
    RUN.pick.push({ k: 'tape', x: P0.x0 + P0.tape[0], z: P0.z0 + P0.tape[1], y: P0.Y + P0.tape[2], tk: 'sk_tape' });
    C.list = []; C.base = 0; C.mult = 0; C.on = 0; KIT.closeMenu(); bigText(P0.n.toUpperCase(), 'Two minutes. Go!', '#ffe36a', 2.2); sfx.play('bell'); try { music.play && music.play('chase'); } catch (e) {} }
  function endRun(why) { if (!RUN) return; var R0 = RUN, P0 = R0.P0, s = S(); if (C.on) bank(); RUN = null; if (R0.score > (s.best[P0.id] || 0)) s.best[P0.id] = R0.score; save(); try { music.stop && music.stop(); } catch (e) {}
    KIT.menu({ title: why || 'Time up', sub: P0.n + ' · ' + num(R0.score) + ' points · best combo ' + num(R0.bestCombo),
      html: '<p style="text-align:center;margin:0">' + (R0.newGoals.length ? '<b>New goals:</b> ' + R0.newGoals.join(' · ') : 'No new goals this run.') + '</p>' + (R0.unlocks.length ? '<p style="text-align:center;margin:4px 0 0;color:#ffe36a">Unlocked ' + R0.unlocks.join(' · ') + '</p>' : '') + '<p style="text-align:center;margin:4px 0 0;color:#a6968f">' + done(P0) + ' of 10 goals done here · best score ' + num(s.best[P0.id] || 0) + '</p>',
      items: [{ label: 'GO AGAIN', cls: 'hot', def: true, fn: function () { startRun(P0); } }, { label: 'PARK MENU', fn: function () { parkMenu(P0); } }, { label: 'KEEP SKATING', back: true, fn: KIT.closeMenu }] }); }
  function stepRun(dt) { if (!RUN) return; if (!onSkate()) { endRun('You got off your board'); return; } var P0 = RUN.P0; if (Math.hypot(P.x - P0.cx, P.z - P0.cz) > 75) { endRun('You left the park'); return; }
    RUN.t -= dt; if (RUN.t <= 0) { RUN.t = 0; var sk = SK.v; if (!sk || (sk.st !== 'air' && sk.st !== 'grind' && !sk.manual && sk.st !== 'lip' && sk.st !== 'wall') || RUN.t < -6) endRun(); } }
  function checkGoals() { if (!RUN) return; var P0 = RUN.P0; if (RUN.score >= P0.scores[0]) goal('score1'); if (RUN.score >= P0.scores[1]) goal('score2'); if (RUN.score >= P0.scores[2]) goal('score3'); if (RUN.bestCombo >= P0.combo) goal('combo'); }

  /* ================= menus ================= */
  function parkMenu(P0) { var s = S(), n = done(P0);
    KIT.menu({ title: P0.n, sub: n + ' of 10 goals · best score ' + num(s.best[P0.id] || 0) + ' · ' + s.pts + ' stat point' + (s.pts === 1 ? '' : 's') + ' to spend',
      items: [{ label: 'START A 2-MINUTE RUN', cls: 'hot', def: true, fn: function () { startRun(P0); } }, { label: 'GOALS (' + n + '/10)', fn: function () { goalMenu(P0); } }, { label: 'SKATE STATS' + (s.pts ? ' (' + s.pts + ' TO SPEND)' : ''), fn: function () { statMenu(function () { parkMenu(P0); }); } },
        { label: 'BOARDS', fn: function () { boardMenu(function () { parkMenu(P0); }); } }, { label: 'HOW TO SKATE', fn: function () { helpMenu(function () { parkMenu(P0); }); } }, { label: 'BACK', back: true, fn: KIT.closeMenu }] }); }
  function goalMenu(P0) { var gl = S().goals[P0.id] || {}; KIT.menu({ title: P0.n + ' goals', sub: 'Do them in a 2-minute run. Each pays ' + cur(1000 * (PARKS.indexOf(P0) + 1)) + ', XP and a stat point.',
    html: '<div style="text-align:left;line-height:1.55">' + goalsOf(P0).map(function (g) { return (gl[g.id] ? '<span style="color:#7dff3a">\u2714</span> ' : '<span style="color:#a6968f">\u25cb</span> ') + g.n + (g.id === 'tape' && !gl.tape ? ' <span style="color:#a6968f">(' + P0.tapeN + ')</span>' : ''); }).join('<br>') + '</div>',
    items: [{ label: 'BACK', back: true, def: true, fn: function () { parkMenu(P0); } }] }); }
  function statMenu(back) { var s = S(), N = { air: 'AIR', spd: 'SPEED', spin: 'SPIN', bal: 'BALANCE' }, D = { air: 'Higher ollies and more air out of quarter pipes', spd: 'A faster push', spin: 'Spin faster in the air', bal: 'Steadier grinds, manuals and lips' };
    KIT.menu({ title: 'Skate stats', sub: s.pts + ' point' + (s.pts === 1 ? '' : 's') + ' to spend · finish goals for more · your board adds its own', items: ['air', 'spd', 'spin', 'bal'].map(function (k) { var v = s.st[k], b = boardOf(s.board).st[k] || 0;
      return { label: N[k] + '  ' + '\u25cf'.repeat(v) + '\u25cb'.repeat(10 - v) + (b ? '  +' + b : ''), sub: D[k] + (v >= 10 ? ' · maxed' : ''), dis: !s.pts || v >= 10, fn: function () { s.st[k]++; s.pts--; save(); sfx.play('select'); statMenu(back); } }; }).concat([{ label: 'BACK', back: true, def: true, fn: back }]) }); }
  function boardMenu(back) { var s = S(); KIT.menu({ title: 'Boards', sub: 'Riding: ' + boardOf(s.board).n, items: BOARDS.map(function (b) { var got = s.boards[b.k], st = Object.keys(b.st).map(function (k) { return '+' + b.st[k] + ' ' + { air: 'Air', spd: 'Speed', spin: 'Spin', bal: 'Balance' }[k]; }).join(', ');
    return { label: (s.board === b.k ? '\u2714 ' : '') + (got ? b.n : '\u{1F512} ' + b.n), sub: got ? (st || 'No bonus') : 'Unlock: ' + b.how, dis: !got, fn: function () { s.board = b.k; if (onSkate()) P.veh.col = b.ci; save(); sfx.play('select'); boardMenu(back); } }; }).concat([{ label: 'BACK', back: true, def: true, fn: back }]) }); }
  function helpMenu(back) { KIT.menu({ title: 'How to skate', html: '<div style="text-align:left;line-height:1.5;font-size:0.95em">' +
    '<b>Push</b> Up · <b>Brake</b> Down · <b>Turn / spin</b> Left and Right<br><b>Ollie</b> hold \u2715 (A, Z, Space) and let go<br><b>Flip tricks</b> \u25a1 (X, C) with a direction · tap again in the air for a double<br>' +
    '<b>Grabs</b> \u25cb (B, X key) with a direction · hold it longer for more points, let go before you land<br><b>Grind</b> \u25b3 (Y, V) near a rail, ledge, kerb or coping · the direction picks the grind<br><b>Lip trick</b> \u25b3 at the top of a quarter pipe · <b>Wallride</b> \u25b3 as you jump into a wall<br>' +
    '<b>Manual</b> Up then Down · <b>Nose manual</b> Down then Up (on the ground, or just before you land)<br><b>Revert</b> R2 (E) as you land from a quarter pipe<br><b>Special</b> \u25a1 + \u25cb together when the meter is full<br>' +
    '<b>Balance</b>: push the needle back to the middle · <b>Get off</b>: hold \u25b3 on the ground<br>Tricks chain into combos: every trick adds to the multiplier. Land clean to bank it, bail and it\'s gone.</div>', items: [{ label: 'BACK', back: true, def: true, fn: back }] }); }
  SK.parkMenu = parkMenu; SK.startRun = startRun; SK.endRun = endRun;

  /* ================= decorations for your homes ================= */
  var ITEMS = {
    sk_deckwall: { k: 'sk_deckwall', n: 'Seriph Deck (wall mount)', c: 'wall', p: 0, ic: '🛹', d: 'Your board, up on the wall. From the Cum City Skate Plaza tape.', wall: 1 },
    sk_ramp: { k: 'sk_ramp', n: 'Mini Ramp Model', c: 'deco', p: 0, f: [0.5, 0.3], ic: '🛹', d: 'A little halfpipe for the shelf. From the Spunk Beach Bowl tape.' },
    sk_stevesk8: { k: 'sk_stevesk8', n: 'Steve on a Skateboard', c: 'deco', p: 0, f: [0.35, 0.35], ic: '🛹', d: 'He is skating. He says nothing. From the Ejaculand tape.' },
    sk_trophy1: { k: 'sk_trophy1', n: 'Skate Plaza Trophy', c: 'deco', p: 0, f: [0.25, 0.25], ic: '🏆', d: 'Every goal at the Cum City Skate Plaza.' },
    sk_trophy2: { k: 'sk_trophy2', n: 'Beach Bowl Trophy', c: 'deco', p: 0, f: [0.25, 0.25], ic: '🏆', d: 'Every goal at the Spunk Beach Bowl.' },
    sk_trophy3: { k: 'sk_trophy3', n: 'Ejaculand Skate Trophy', c: 'deco', p: 0, f: [0.25, 0.25], ic: '🏆', d: 'Every goal at the Ejaculand Skate Park.' },
    sk_golden: { k: 'sk_golden', n: 'Golden Load Deck (wall mount)', c: 'wall', p: 0, ic: '🛹', d: 'Every goal at every park. Solid gold, probably.', wall: 1 } };
  SK.ITEMS = ITEMS;
  function giveDeco(k) { var s = SV.st264 = SV.st264 || {}; s.inv = s.inv || {}; s.inv[k] = (s.inv[k] || 0) + 1; toast('Decoration for your home: ' + ITEMS[k].n + ' (in your storage)', 4); }
  if (window.ITEM264) { var it0 = ITEM264; window.ITEM264 = function (k) { return ITEMS[k] || it0(k); }; }
  var DMS = {};
  if (window.MESH264) { var ms0 = MESH264; window.MESH264 = function (k) { if (!ITEMS[k]) return ms0(k); if (DMS[k]) return DMS[k]; var m = new R3.Mesh(), g = new R3.Mesh(), B = '#12040a';
    if (k === 'sk_deckwall' || k === 'sk_golden') { var col = k === 'sk_golden' ? '#e8c040' : '#c4121c'; boxC(m, -0.12, 1.0, -0.05, 0.12, 1.85, 0.0, col); ell(m, 0, 1.0, -0.025, 0.12, 0.06, 0.025, col, 8, 3); ell(m, 0, 1.85, -0.025, 0.12, 0.06, 0.025, col, 8, 3); boxC(m, -0.06, 1.05, -0.07, 0.06, 1.8, -0.05, B); [1.15, 1.7].forEach(function (y) { tub(m, [-0.09, y, -0.07], [0.09, y, -0.07], 0.025, 0.025, '#c8ccd0', 6); }); }
    else if (k === 'sk_ramp') { for (var i = 0; i < 6; i++) { var a0 = i / 6 * Math.PI / 2, a1 = (i + 1) / 6 * Math.PI / 2; [-1, 1].forEach(function (sd) { var z0 = sd * (0.45 - 0.3 * Math.sin(a0)), z1 = sd * (0.45 - 0.3 * Math.sin(a1)); boxC(m, -0.35, 0, Math.min(z0, z1), 0.35, 0.3 - 0.3 * Math.cos(a1), Math.max(z0, z1), '#a8a6ae'); }); } boxC(m, -0.35, 0, -0.15, 0.35, 0.02, 0.15, '#8c8c94'); boxC(m, -0.06, 0.03, -0.04, 0.06, 0.05, 0.12, '#c4121c'); }
    else if (k === 'sk_stevesk8') { boxC(m, -0.1, 0.06, -0.32, 0.1, 0.09, 0.32, '#c4121c'); [[-0.2], [0.2]].forEach(function (q) { tub(m, [-0.08, 0.03, q[0]], [0.08, 0.03, q[0]], 0.03, 0.03, '#f1e7d0', 6); }); ell(m, 0, 0.45, 0, 0.26, 0.3, 0.26, B, 10, 6); tub(m, [0, 0.72, 0], [0, 0.88, 0], 0.11, 0.01, B, 8); ell(g, -0.09, 0.5, -0.22, 0.04, 0.05, 0.03, '#ff2630', 6, 3); ell(g, 0.09, 0.5, -0.22, 0.04, 0.05, 0.03, '#ff2630', 6, 3); }
    else { var tc = '#e8c040'; boxC(m, -0.14, 0, -0.14, 0.14, 0.12, 0.14, B); tub(m, [0, 0.12, 0], [0, 0.32, 0], 0.03, 0.03, tc, 6); ell(m, 0, 0.45, 0, 0.13, 0.14, 0.13, tc, 10, 6); boxC(m, -0.05, 0.6, -0.16, 0.05, 0.62, 0.16, k === 'sk_trophy1' ? '#c4121c' : k === 'sk_trophy2' ? '#2ab8b0' : '#12040a'); }
    return (DMS[k] = { m: m.n ? m.upload() : null, g: g.n ? g.upload() : null }); }; }

  /* ================= hooks into the game ================= */
  var sv = stepVehicle; stepVehicle = function (v, inp, dt) { if (v === (P && P.veh) && v.type === 'skate' && P.state === 'car' && !v.dead) { try { skateStep(v, dt); } catch (e) { if (!SK.err) { SK.err = 1; console.error(e); } } finally { if (!(SK.v && (SK.v.vert))) wallBoxes(true); } return; } return sv.apply(this, arguments); };
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); try { PARKS.forEach(build); addTiles(); PARKS.forEach(function (P0) { G.uses.push({ x: P0.x0 + P0.S / 2, z: P0.z0 + P0.S + 2.5, r: 5, label: P0.n.toUpperCase() + ': SKATE (' + done(P0) + '/10 GOALS)', blip: 'skate', icon: 'S', car: 1, fn: function () { parkMenu(P0); } }); }); } catch (e) { console.error(e); } return r; };
  if (window.BLIPS) BLIPS.skate = '#ff7ab8';
  var dws = drawWorldStuff; drawWorldStuff = function () { var r = dws.apply(this, arguments); if (G.interior) return r; try {
    PARKS.forEach(function (P0) { if (!P0.built || dist2(P0.cx, P0.cz, CAM.x, CAM.z) > 230 * 230) return; R3.draw(P0.mesh.m, ATT); R3.draw(P0.mesh.g, ATT, { lit: false }); if (tilesIn) R3.draw(signMesh(P0), ATT, { lit: false }); });
    if (RUN && tilesIn) RUN.pick.forEach(function (it) { if (it.got) return; var bob = Math.sin(G.t * 3 + it.x) * 0.12; R3.draw(bbMesh(it.tk, it.k === 'tape' ? 1.0 : 0.9), ATT, { m: MD(it.x, it.y + bob, it.z, CAM.yaw + Math.PI, 0, 0), lit: false }); });
  } catch (e) {} return r; };
  // the board: flips, shove-its and slides turn the board under him
  var dv = drawVeh; drawVeh = function (v) { var sk = v.sk; if (!sk || v !== (P && P.veh) || P.state !== 'car') return dv.apply(this, arguments); var a = v.a, r = v.roll, p = v.pitch, y = v.y;
    v.a += (sk.flipY || 0) + (sk.boardYaw || 0); v.roll += sk.flipA || 0; v.pitch += sk.flipP || 0; if (sk.flip) v.y += 0.18; if (sk.st === 'bail') { v.roll += 1.4; }
    try { return dv.apply(this, arguments); } finally { v.a = a; v.roll = r; v.pitch = p; v.y = y; } };
  // him on it: side-on like a skater, crouching, grabbing, arms out on grinds, falling when he bails
  var STANCE = 1.15;
  var dp = drawPlayer; drawPlayer = function () { var v = P && P.veh, sk = v && v.sk; if (!sk || !onSkate()) return dp.apply(this, arguments); var a = v.a, y = v.y, x = v.x, z = v.z;
    v.a += STANCE * (sk.fakie ? -1 : 1) + (sk.grind && /l|r/.test(sk.grind.d) ? -0.6 : 0); if (sk.st === 'air' || sk.flip) v.y += sk.flip ? 0.25 : 0.08; if (sk.st === 'bail') v.y -= 0.35;
    try { return dp.apply(this, arguments); } finally { v.a = a; v.y = y; v.x = x; v.z = z; } };
  var prs = poseRideStand; poseRideStand = function (Q) { prs(Q); var sk = P && P.veh && P.veh.sk; if (!sk || !onSkate()) return; var t = G.t;
    Q.hy = (Q.hy || 0) - STANCE * 0.8; Q.twist = (Q.twist || 0) - 0.35; Q.hip = [0.35, 0.05]; Q.kn = [0.45, 0.5];
    if (sk.crouch > 0 || sk.lip) { Q.kn = [1.1, 1.1]; Q.hip = [0.9, 0.9]; Q.y = -0.28; Q.lean = 0.35; }
    if (sk.st === 'air') { Q.kn = [0.9, 0.9]; Q.hip = [0.8, 0.8]; Q.y = -0.15; Q.sh[0] = [1.0, 0.9, 0]; Q.sh[1] = [1.0, 0.9, 0]; }
    if (sk.grab) { Q.kn = [1.5, 1.5]; Q.hip = [1.3, 1.3]; Q.y = -0.4; Q.lean = 0.6; Q.sh[1] = [0.3, 0.3, 0]; Q.el[1] = 0.2; Q.sh[0] = [1.7, 1.2, 0]; }
    if (sk.flip) { Q.kn = [1.2, 1.2]; Q.hip = [1.0, 1.0]; Q.y = -0.2; Q.sh[0] = [1.3, 1.3, 0]; Q.sh[1] = [1.3, 1.3, 0]; }
    if (sk.grind || sk.wall) { Q.kn = [0.6, 0.6]; Q.hip = [0.5, 0.5]; Q.y = -0.12; Q.sh[0] = [1.4, 1.5, 0]; Q.sh[1] = [1.4, 1.5, 0]; Q.el[0] = Q.el[1] = 0.2; Q.roll = (sk.grind ? sk.grind.bal : 0) * 0.3; }
    if (sk.manual) { Q.lean = sk.manual.nose ? 0.35 : -0.25; Q.sh[0] = [1.2, 1.4, 0]; Q.sh[1] = [1.2, 1.4, 0]; Q.roll = sk.manual.bal * 0.3; }
    if (sk.st === 'bail') { Q.lean = 1.35; Q.y = -0.55; Q.kn = [1.4, 0.6]; Q.hip = [1.2, 0.3]; Q.sh[0] = [2.2, 0.6, 0.4]; Q.sh[1] = [2.0, 0.6, -0.4]; } };
  // the camera follows where he's going, not where he's spinning
  var sc = stepCamera; stepCamera = function (dt) { if (G.mode === 'play' && !KIT.menuOpen()) SK.tick(dt); var v = P && P.veh, sk = v && v.sk; if (!sk || !onSkate()) return sc.apply(this, arguments);
    var mv = Math.hypot(v.vx || 0, v.vz || 0), want = sk.vert ? sk.camA : sk.st === 'air' ? Math.atan2(sk.vx, sk.vz) : sk.grind ? v.a : mv > 0.8 ? Math.atan2(v.vx, v.vz) : v.a; if (sk.camA === undefined) sk.camA = v.a; if (!sk.vert) sk.camA += angDiff(sk.camA, want) * Math.min(1, dt * (sk.st === 'air' ? 2 : 3.5));
    var a = v.a, h = v.t.hgt; v.a = sk.camA; VT.skate.hgt = 1.0; try { return sc.apply(this, arguments); } finally { v.a = a; VT.skate.hgt = h; } };
  SK.tick = function (dt) { try { stepRun(dt); if (C.lastT > 0) C.lastT -= dt; if (C.show > 0) C.show -= dt; } catch (e) {} };

  /* ================= the HUD ================= */
  var dh = drawHud; drawHud = function () { var r = dh.apply(this, arguments); try { hud(); } catch (e) {} return r; };
  function hud() { if (G.mode !== 'play' || !onSkate()) { if (RUN && G.mode === 'play') {} return; } var c = KIT.ctx, W = KIT.W, H = KIT.H, sk = P.veh.sk; if (!sk) return; var F = '"Archivo Narrow", sans-serif';
    c.save(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    function txt(s, x, y, sz, col, al) { c.font = 'bold ' + sz + 'px ' + F; c.textAlign = al || 'center'; c.lineWidth = Math.max(2, sz / 5); c.strokeStyle = '#12040a'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); }
    // the combo
    if (C.on && C.list.length) { var names = C.list.filter(function (t) { return t.k !== 'ollie' || C.list.length === 1; }).map(function (t) { return t.n; }); var str = names.slice(-4).join(' + '); if (names.length > 4) str = '... + ' + str; txt(str, W / 2, H * 0.78, 11, '#f1e7d0'); txt(num(C.base) + ' \u00d7 ' + Math.max(1, C.mult), W / 2, H * 0.78 + 15, 13, '#ffe36a'); }
    else if (C.lastT > 0 && C.last && C.last.s > 0) { var a = Math.min(1, C.lastT); c.globalAlpha = a; txt(C.last.ok ? '+' + num(C.last.s) : 'BAILED', W / 2, H * 0.8, C.last.ok ? 15 : 14, C.last.ok ? '#7dff3a' : '#ff2630'); c.globalAlpha = 1; }
    // balance meters
    var bm = sk.grind ? sk.grind.bal : sk.lip ? sk.lip.bal : sk.manual ? sk.manual.bal : null;
    if (bm !== null) { var vertM = !!(sk.manual || sk.lip); if (!vertM) { var bw = 90, bx = W / 2 - bw / 2, by = H * 0.62; c.fillStyle = 'rgba(7,4,5,0.75)'; c.fillRect(bx - 3, by - 3, bw + 6, 12); c.fillStyle = '#3a1a1c'; c.fillRect(bx, by, bw, 6); c.fillStyle = '#2a6a3a'; c.fillRect(bx + bw * 0.35, by, bw * 0.3, 6); c.fillStyle = '#ffe36a'; c.fillRect(bx + bw / 2 + clamp(bm, -1, 1) * bw / 2 - 2, by - 3, 4, 12); }
      else { var bh = 70, bx2 = W / 2 + 34, by2 = H * 0.42; c.fillStyle = 'rgba(7,4,5,0.75)'; c.fillRect(bx2 - 3, by2 - 3, 12, bh + 6); c.fillStyle = '#3a1a1c'; c.fillRect(bx2, by2, 6, bh); c.fillStyle = '#2a6a3a'; c.fillRect(bx2, by2 + bh * 0.35, 6, bh * 0.3); c.fillStyle = '#ffe36a'; c.fillRect(bx2 - 3, by2 + bh / 2 + clamp(bm, -1, 1) * bh / 2 - 2, 12, 4); } }
    // special meter
    var sp = SK.special || 0, sw = 70, sx = W - sw - 12, sy = 64; c.fillStyle = 'rgba(7,4,5,0.75)'; c.fillRect(sx - 2, sy - 2, sw + 4, 9); c.fillStyle = sp >= 1 ? (Math.sin(G.t * 10) > 0 ? '#ffe36a' : '#ff2630') : '#c4121c'; c.fillRect(sx, sy, sw * Math.min(1, sp), 5); txt(sp >= 1 ? 'SPECIAL! \u25a1+\u25cb' : 'SPECIAL', sx, sy - 4, 8, sp >= 1 ? '#ffe36a' : '#a6968f', 'left');
    // the run
    if (RUN) { var tt = Math.max(0, Math.ceil(RUN.t)), mm = Math.floor(tt / 60) + ':' + ('0' + tt % 60).slice(-2); txt(mm, W / 2, 26, 18, tt <= 10 ? '#ff2630' : '#f1e7d0'); txt(num(RUN.score + (C.on ? 0 : 0)), W / 2, 42, 12, '#ffe36a');
      var L = 'SERIPH'; for (var i = 0; i < 6; i++) { var lx = W / 2 - 37 + i * 15; c.fillStyle = RUN.letters[i] ? '#c4121c' : 'rgba(7,4,5,0.7)'; c.beginPath(); c.arc(lx, 56, 6.5, 0, 6.3); c.fill(); txt(L[i], lx, 59.5, 9, RUN.letters[i] ? '#f1e7d0' : '#5a4a4a'); }
      var gl = S().goals[RUN.P0.id] || {}; txt(Object.keys(gl).length + '/10 goals · ' + RUN.P0.item + ' ' + RUN.items + '/5', W / 2, 76, 8, '#a6968f'); }
    c.restore(); }
  if (typeof padMode === 'function') { var pm = padMode; padMode = function () { if (onSkate() && G.mode === 'play') { if (PADMODE === 'skate') return; PADMODE = 'skate'; try { var L = ['GRAB', 'OLLIE', 'FLIP', 'GRIND', 'AIM', 'REVERT'], b = document.querySelectorAll('#acts .pbtn small'); for (var i = 0; i < b.length && i < L.length; i++) b[i].textContent = L[i]; } catch (e) {} return; } if (PADMODE === 'skate') PADMODE = ''; return pm.apply(this, arguments); }; }
  var ex = exitVehicle; exitVehicle = function () { var v = P && P.veh; if (v && v.sk) { v.sk = null; wallBoxes(true); } return ex.apply(this, arguments); };
})();
