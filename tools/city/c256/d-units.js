/* ---------- update 256: the little shops along every street (the kebab shops, bookies, launderettes, chippies...) get
   the same treatment as the named ones: real pilasters, a deep fascia with the name painted sharp on it (each trade in its
   own colours and lettering), a display window you can see into with the stock inside and glass in front, a recessed
   door, 3D striped awnings, and roller shutters with their housing on the shut ones. ---------- */
(function () {
  var PT = window.PAINT256, AW = 2048, AH = 1024;
  /* each trade: colours, lettering, an emblem, what is in the window */
  var TR = {
    'KEBAB KING': { bg: '#c41a10', fg: '#ffd23a', st: 'enamel', f: 'block', emb: 'crown', ec: '#ffd23a', wall: '#8a0c08', items: ['meat', 'plate', 'bottle'], wb: '#6a2a14', aw: ['#c41a10', '#ffd23a'] },
    'PAWN SHOP': { bg: '#12201a', fg: '#e8c060', st: 'gilt', f: 'serif', emb: 'coin', wall: '#1a2a20', items: ['ring', 'phone', 'coins', 'trophy'], wb: '#3a2e22' },
    'LAUNDRETTE': { bg: '#2a6ac8', fg: '#ffffff', st: 'flat', f: 'sans', emb: 'bubbles', ec: '#ffffff', wall: '#1a4a8a', items: ['washer', 'washer', 'washer'], wb: '#c8d8e8', light: '#ffffff' },
    'VAPE CLOUD': { bg: '#1a0e2a', fg: '#c890ff', st: 'neonfill', f: 'narrow', emb: 'bubbles', ec: '#c890ff', wall: '#24123a', items: ['bottle', 'phone', 'bottle'], wb: '#2a1a3a', glow: 1 },
    'BOOKIES': { bg: '#1a6a2a', fg: '#ffffff', st: 'flat', f: 'block', emb: 'star', ec: '#ffd23a', wall: '#14501e', items: ['screen', 'screen'], wb: '#1a2a1a', blinds: 1 },
    'TATTOOS': { bg: '#0c0809', fg: '#ff2630', st: 'neonfill', f: 'goth', emb: 'rose', ec: '#e81a2a', wall: '#14080a', items: ['flash', 'flash'], wb: '#1a1012', glow: 1 },
    'CHIPPY': { bg: '#1a4a9a', fg: '#ffffff', st: 'enamel', f: 'serif', emb: 'plate', wall: '#163a7a', items: ['plate', 'bottle', 'plate'], wb: '#d8e0e8', tiles: 1, aw: ['#1a4a9a', '#ffffff'] },
    'NAILS': { bg: '#ff9ac8', fg: '#ffffff', st: 'flat', f: 'script', emb: 'diamond', ec: '#ffffff', wall: '#c86a9a', items: ['bottle', 'flower', 'bottle'], wb: '#f8e0ec', light: '#ffffff' },
    'BARBER': { bg: '#f4f0e8', fg: '#c41a10', st: 'flat', f: 'serif', emb: 'tophat', ec: '#1a1a1e', wall: '#1a1a1e', items: ['bottle', 'mug', 'bottle'], wb: '#3a3a40', pole: 1 },
    'OFF LICENCE': { bg: '#0e3018', fg: '#e8c060', st: 'gilt', f: 'serif', emb: 'glass', ec: '#c4121c', wall: '#0a2410', items: ['bottle', 'bottle', 'glass'], wb: '#2a1a12' },
    'PHONE FIX': { bg: '#0a5ac8', fg: '#ffffff', st: 'flat', f: 'sans', emb: 'bolt', ec: '#ffd23a', wall: '#0a3a8a', items: ['phone', 'phone', 'phone'], wb: '#e8ecf0', light: '#ffffff' },
    'CASH 4 CUM': { bg: '#12100a', fg: '#ffd23a', st: 'gilt', f: 'block', emb: 'drop', ec: '#f1e7d0', wall: '#12100a', items: ['coins', 'bottle', 'coins'], cols: ['#f1e7d0', '#e8dcc0'], wb: '#2a2418' },
    'POUND SHOP': { bg: '#ffd23a', fg: '#c41a10', st: 'enamel', f: 'block', emb: 'coin', wall: '#c41a10', items: ['box', 'bag', 'box'], wb: '#f4ecd8', light: '#ffffff', aw: ['#c41a10', '#ffd23a'] },
    'TANNING': { bg: '#e8641a', fg: '#fff4d0', st: 'flat', f: 'script', emb: 'star', ec: '#ffd23a', wall: '#a8400a', items: ['bottle', 'flower'], wb: '#ffb060', light: '#ffe0a0' },
    'NOODLES': { bg: '#12040a', fg: '#ff2630', st: 'neonfill', f: 'block', emb: 'plate', wall: '#7a0c08', items: ['plate', 'plate', 'bottle'], wb: '#3a1a10', glow: 1, aw: ['#c41a10', '#12040a'] },
    'ADULT VIDEO': { bg: '#0a0608', fg: '#ff3aa0', st: 'neonfill', f: 'block', emb: 'lips', ec: '#ff3aa0', wall: '#0e060a', frost: 1, items: false, wb: '#2a0a1a', glow: 1 },
    'BINGO': { bg: '#c040ff', fg: '#ffd23a', st: 'enamel', f: 'block', emb: 'star', ec: '#ffd23a', wall: '#7a1aaa', items: ['chips', 'card', 'chips'], wb: '#3a1a4a', glow: 1 },
    'LOANS': { bg: '#f4f0e8', fg: '#c41a10', st: 'flat', f: 'sans', emb: 'coin', wall: '#5a5a60', items: ['coins', 'coins'], wb: '#e8e8ec', blinds: 1 },
    'CHICKEN SHOP': { bg: '#c41a10', fg: '#ffffff', st: 'enamel', f: 'block', emb: 'star', ec: '#ffd23a', wall: '#8a0c08', items: ['plate', 'bottle', 'plate'], wb: '#f4e8d8', light: '#ffffff', aw: ['#c41a10', '#ffffff'] },
    'BUTCHER': { bg: '#f4f0e8', fg: '#8a0c14', st: 'flat', f: 'serif', emb: 'meat', wall: '#8a0c14', items: ['meat', 'meat', 'plate'], wb: '#f0f0f0', tiles: 1, light: '#ffffff', aw: ['#8a0c14', '#f4f0e8'] },
    'NEWSAGENT': { bg: '#14204a', fg: '#ffffff', st: 'flat', f: 'sans', emb: 'star', ec: '#c41a10', wall: '#14204a', items: ['book', 'bottle', 'book'], wb: '#e8e4dc', light: '#ffffff' },
    'DRY CLEANER': { bg: '#e8f0f8', fg: '#1a4a8a', st: 'flat', f: 'serif', emb: 'bubbles', ec: '#3a8aff', wall: '#1a4a8a', items: ['dress', 'dress', 'dress'], wb: '#dce4ec', light: '#ffffff' },
    'PIERCINGS': { bg: '#0c0c10', fg: '#d8dce4', st: 'chrome', f: 'goth', emb: 'ring', wall: '#14141a', items: ['ring', 'skull', 'ring'], wb: '#1a1a20' },
    'RECORDS': { bg: '#12100c', fg: '#ffb030', st: 'neonfill', f: 'block', emb: 'record', ec: '#ffb030', wall: '#1e1810', items: ['record', 'record', 'speaker'], wb: '#2a2018', glow: 1 } };
  var NAMES = window.GSHOPS || Object.keys(TR);
  // window glyphs the painter does not have yet
  var it0 = PT.item; PT.item = function (g, k, x, y, s, W) { if (k === 'washer') { g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.fillStyle = '#f4f4f8'; g.fillRect(-40, -96, 80, 96); g.fillStyle = '#c8ccd4'; g.fillRect(-40, -96, 80, 14); g.beginPath(); g.arc(0, -40, 26, 0, 6.3); g.fillStyle = '#2a3a4a'; g.fill(); g.beginPath(); g.arc(0, -40, 20, 0, 6.3); g.fillStyle = 'rgba(120,180,255,.8)'; g.fill(); g.restore(); return; } return it0.apply(this, arguments); };
  var TEX = null, CV = null; function atlas() { if (CV) return CV; var cv = document.createElement('canvas'); cv.width = AW; cv.height = AH; var g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, AW, AH);
    NAMES.forEach(function (n, i) { var T = TR[n] || TR.NEWSAGENT, sx = (i % 4) * 512, sy = Math.floor(i / 4) * 96, d = n.length > 9;
      PT.sign(g, [sx, sy, sx + 512, sy + 96], { seed: n, bg: { k: T.glow ? 'black' : 'board', c: T.bg, e: T.fg, lw: 3, inset: 6 }, emb: T.emb, embC: T.ec || T.fg, embC2: T.bg, embS: 62, embW: 60, pad: 16, lines: [{ t: n, f: T.f, px: d ? 56 : 64, style: T.st, c: T.fg, c2: T.st === 'enamel' ? '#12040a' : '#12040a', shadow: !T.glow }] });
      var wx = (i % 8) * 256, wy = 576 + Math.floor(i / 8) * 112; PT.win(g, [wx, wy, wx + 256, wy + 112], { seed: n + 'w', bg: T.wb, items: T.items, posters: null, tiles: T.tiles, blinds: T.blinds ? '#e8ecf0' : null, frost: T.frost ? 'rgba(235,225,245,.8)' : null, frostT: T.frost ? 'OVER 18s' : null, shelves: 1, per: 3, light: T.light, cols: [T.bg, T.fg, '#2a2a30'] }); });
    // spare slots: a TO LET board, and the inside of a door's glass
    PT.sign(g, [0, 912, 512, 1008], { seed: 'tolet', bg: { k: 'light', c: '#f4f0e8', e: '#c41a10', lw: 3, inset: 6 }, lines: [{ t: 'TO LET', f: 'sans', px: 60, c: '#c41a10', shadow: false }] });
    PT.win(g, [512, 912, 768, 1024], { seed: 'door', bg: '#4a3a2e', items: ['box', 'bottle'], shelves: 0, per: 2 });
    CV = cv; return cv; }
  function tex() { if (!TEX) TEX = R3.texture(atlas(), true); return TEX; }
  function T(px, py, pw, ph) { return [px / AW, py / AH, pw / AW, ph / AH]; }
  var UVQ = [0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001];

  /* the shop units, built into each street's square of the city as it is made */
  var BN = null, BG = null; // the painted faces and the glass for the square being built
  var gf0 = genericFronts; genericFronts = function (m, glow, night, b, F, fw, gh) { if (!BN || !gh || fw < 6 || (window.CH196 && (CH196.ruined(b) || CH196.boarded(b)))) return gf0.apply(this, arguments);
    var dx = (F.R[0] - F.L[0]) / fw, dz = (F.R[1] - F.L[1]) / fw, units = Math.max(1, Math.floor(fw / 6.5)), uw = fw / units, n = F.n, y0 = b.y0;
    for (var u = 0; u < units; u++) { var c = (u + 0.5) * uw, cx = F.L[0] + dx * c, cz = F.L[1] + dz * c, h = hash2(b.i, u, 31), ni = Math.floor(hash2(b.i, u, 32) * NAMES.length), name = NAMES[ni], Tr = TR[name] || TR.NEWSAGENT;
      unit(m, glow, cx, cz, dx, dz, n, y0, uw, h, ni, Tr, b, u); } };
  function unit(m, glow, cx, cz, dx, dz, n, y0, uw, h, ni, Tr, b, ui) { var W = uw - 0.3, wall = Tr.wall, trim = '#d8d0c0', shut = h < 0.15, fy0 = 2.72, fy1 = 3.62, fd = 0.3, rv = 0.26;
    function P(u, v, y) { return [cx + dx * u + n[0] * v, y0 + y, cz + dz * u + n[2] * v]; } function N(u, v) { return [dx * u + n[0] * v, 0, dz * u + n[2] * v]; }
    function q(mm, a, bq, c, d, nn, hex) { mm.quad(a, bq, c, d, UV1, TL('white'), litc(hex, nn), nn); }
    function box(mm, u0, u1, v0, v1, ya, yb, hex, nb) { q(mm, P(u0, v1, ya), P(u1, v1, ya), P(u1, v1, yb), P(u0, v1, yb), N(0, 1), hex); q(mm, P(u1, v0, ya), P(u1, v1, ya), P(u1, v1, yb), P(u1, v0, yb), N(1, 0), hex); q(mm, P(u0, v1, ya), P(u0, v0, ya), P(u0, v0, yb), P(u0, v1, yb), N(-1, 0), hex); q(mm, P(u0, v0, yb), P(u0, v1, yb), P(u1, v1, yb), P(u1, v0, yb), [0, 1, 0], hex); if (!nb) q(mm, P(u0, v1, ya), P(u0, v0, ya), P(u1, v0, ya), P(u1, v1, ya), [0, -1, 0], hex); }
    function face(u0, u1, ya, yb, v, Tq) { BN.quad(P(u0, v, ya), P(u1, v, ya), P(u1, v, yb), P(u0, v, yb), UVQ, Tq, [0.5, 0.5, 0.5], N(0, 1)); }
    function glass(u0, u1, ya, yb, v) { BG.quad(P(u0, v, ya), P(u1, v, ya), P(u1, v, yb), P(u0, v, yb), UV1, TL('white'), [0.16, 0.22, 0.26], N(0, 1)); }
    var L = -W / 2, R = W / 2;
    // pilasters each end, the fascia, its cornice
    [L, R - 0.22].forEach(function (a) { box(m, a, a + 0.22, 0, rv - 0.02, 0, fy0, wall); box(m, a - 0.02, a + 0.24, 0, rv, 0, 0.35, '#2a2a2e', 1); });
    box(m, L, R, 0, fd, fy0, fy1, wall); box(m, L - 0.05, R + 0.05, 0, fd + 0.08, fy1, fy1 + 0.1, trim); box(m, L, R, 0, fd + 0.02, fy0 - 0.04, fy0, trim);
    var sw = Math.min(W - 0.6, 4.6); if (shut) face(-sw / 2, sw / 2, fy0 + 0.1, fy1 - 0.1, fd + 0.006, T(0, 912, 512, 96)); else face(-sw / 2, sw / 2, fy0 + 0.08, fy1 - 0.08, fd + 0.006, T((ni % 4) * 512, Math.floor(ni / 4) * 96, 512, 96));
    var innerL = L + 0.22, innerR = R - 0.22;
    if (shut) { // a roller shutter, and its box above it
      box(m, innerL, innerR, 0.02, 0.12, 0, fy0 - 0.35, '#6a6a70', 1); for (var y = 0.15; y < fy0 - 0.4; y += 0.16) box(m, innerL, innerR, 0.12, 0.15, y, y + 0.05, '#5a5a60', 1); box(m, innerL, innerR, 0.02, 0.32, fy0 - 0.38, fy0, '#4a4a50');
      if (hash2(b.i, ui, 40) < 0.6) { var gx = innerL + 0.4 + hash2(b.i, ui, 41) * (innerR - innerL - 2.2); box(glow, gx, gx + 1.6, 0.155, 0.16, 0.8, 1.5, ['#c4121c', '#3a9a3a', '#c040ff', '#ffd23a'][Math.floor(hash2(b.i, ui, 42) * 4)], 1); } // a tag sprayed on it
      return; }
    // the door on one side, the window filling the rest
    var dw = 1.0, dl = innerR - dw - 0.18, dr = innerR, wl = innerL, wr = dl - 0.1;
    box(m, wr, dl, 0, rv - 0.02, 0, fy0, wall); // a pier between the window and the door
    box(m, dl, dr, 0.02, 0.06, 2.3, fy0, wall); box(m, dl + 0.06, dr - 0.06, 0.03, 0.09, 0, 2.3, Tr.door || '#3a2a20'); face(dl + 0.18, dr - 0.18, 1.1, 2.12, 0.095, T(512, 912, 256, 112)); glass(dl + 0.18, dr - 0.18, 1.1, 2.12, 0.1); tub(m, P(dr - 0.18, 0.13, 1.0), P(dr - 0.18, 0.13, 1.1), 0.02, 0.02, '#c8ccd2', 5);
    box(m, dl - 0.05, dr + 0.05, 0, 0.4, -0.05, 0.06, '#5a5456'); // the step
    if (wr - wl > 0.6) { box(m, wl, wr, 0, rv - 0.02, 0, 0.55, Tr.riser || '#2a2a2e'); box(m, wl - 0.02, wr + 0.02, 0, rv + 0.06, 0.55, 0.61, trim); box(m, wl, wr, 0, rv - 0.02, fy0 - 0.16, fy0, wall);
      face(wl, wr, 0.61, fy0 - 0.16, 0.04, T((ni % 8) * 256, 576 + Math.floor(ni / 8) * 112, 256, 112)); glass(wl, wr, 0.61, fy0 - 0.16, rv - 0.03);
      var nb = Math.max(1, Math.round((wr - wl) / 1.3)); for (var i = 1; i < nb; i++) { var bu = wl + (wr - wl) * i / nb; box(m, bu - 0.025, bu + 0.025, rv - 0.05, rv - 0.01, 0.61, fy0 - 0.16, wall, 1); } }
    // a striped awning on some
    if (h > 0.7 || (Tr.aw && h > 0.45)) { var A = Tr.aw || (h > 0.85 ? ['#c4121c', '#f1e7d0'] : ['#1a1a1e', '#3a3a40']), ns = Math.max(4, Math.round(W / 0.42)), ya = fy0 - 0.05, yb = 2.3, d = 1.25, sl = N(0, 1); sl = [sl[0] * 0.45, 0.89, sl[2] * 0.45];
      for (var s = 0; s < ns; s++) { var a0 = L + 0.05 + (W - 0.1) * s / ns, a1 = L + 0.05 + (W - 0.1) * (s + 1) / ns, col = A[s % 2]; m.quad(P(a0, 0.1, ya), P(a0, d, yb), P(a1, d, yb), P(a1, 0.1, ya), UV1, TL('white'), litc(col, sl), sl); m.quad(P(a1, 0.1, ya - 0.004), P(a1, d, yb - 0.004), P(a0, d, yb - 0.004), P(a0, 0.1, ya - 0.004), UV1, TL('white'), litc(col, [0, -1, 0]), [0, -1, 0]);
        var va = N(0, 1); m.quad(P(a0, d, yb - 0.22), P(a1, d, yb - 0.22), P(a1, d, yb), P(a0, d, yb), UV1, TL('white'), litc(col, va), va); m.quad(P(a1, d - 0.004, yb - 0.22), P(a0, d - 0.004, yb - 0.22), P(a0, d - 0.004, yb), P(a1, d - 0.004, yb), UV1, TL('white'), litc(col, [0, -1, 0]), [0, -1, 0]); } }
    // a barber's pole
    if (Tr.pole) { var pp0 = P(L + 0.11, 0.42, 1.6), pp1 = P(L + 0.11, 0.42, 2.5); tub(glow, pp0, pp1, 0.08, 0.08, '#f4f0e8', 8); for (var k = 0; k < 4; k++) { tub(glow, P(L + 0.11, 0.43, 1.65 + k * 0.22), P(L + 0.11, 0.43, 1.75 + k * 0.22), 0.085, 0.085, k % 2 ? '#1a4a9a' : '#c4121c', 8); } tub(m, P(L + 0.11, 0.0, 2.05), P(L + 0.11, 0.42, 2.05), 0.02, 0.02, '#c8ccd2', 4); } }

  var bc = buildChunk; buildChunk = function () { var on = BN, og = BG; BN = new R3.Mesh(); BG = new R3.Mesh(); var C; try { C = bc.apply(this, arguments); } finally { var a = BN, g2 = BG; BN = on; BG = og; if (C) { var up = C.__up253 || (C.__up253 = []); if (a.n) { C.u256 = a.upload(); up.push(C.u256); } if (g2.n) { C.u256g = g2.upload(); up.push(C.u256g); } } } return C; };
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var night = worldLook().dl < 0.45, t = null;
    for (var k in CHUNKS) { var C = CHUNKS[k]; if (!C || (!C.u256 && !C.u256g)) continue; var d = Math.hypot(C.x - CAM.x, C.z - CAM.z); if (d > (window.PQ258 ? PQ258.units : 420) || (typeof inView === 'function' && !inView(C.x, C.z, C.r || 60))) continue; if (!t) t = tex();
      if (C.u256 && C.u256.count) R3.draw(C.u256, t, { lit: false, offset: 2, tint: night ? [1.05, 1.05, 1.05] : [0.86, 0.86, 0.86] }); if (C.u256g && C.u256g.count && d < (window.PQ258 ? PQ258.glass : 200)) R3.draw(C.u256g, ATT, { lit: false, alpha: night ? 0.22 : 0.42, offset: 1 }); } };
})();
