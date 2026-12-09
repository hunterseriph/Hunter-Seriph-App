/* ---------- update 256: every named shop's own front. Each keeps the look its old picture or board had (its colours,
   its lettering) and is built out in 3D in its own style. TB's Suck n' Fuck already has its own (update 212d). ---------- */
(function () {
  var S = window.SPEC256, KIT = window.FRONTKIT256, dk = KIT.dk;
  function L(t, f, px, style, c, o) { var l = { t: t, f: f, px: px, style: style, c: c }; for (var k in o || {}) l[k] = o[k]; return l; }

  /* ===== the food and drink ===== */
  S.ali = { W: 12, wall: '#1e3a1c', trim: '#d8b860', riser: '#14281a', frame: '#1e3a1c', door: '#1e3a1c', glow: [1, 0.85, 0.55],
    sign: { bg: { k: 'board', c: '#1e4020', e: '#d8b860', double: 1, corners: 1 }, emb: 'garlic', embC: '#f4ecd8', lines: [L("ALI'S", 'serif', 118, 'gilt', '#e8c060'), L('GARLIC GRUB', 'serif', 62, 'gilt', '#e8c060', { lh: 1.25 })] },
    win: { bg: '#5a3a22', tiles: 1, items: ['garlic', 'jar', 'bread', 'plate'], cols: ['#e8e0c8', '#c8a040', '#8a5a2a'], shelf: '#3a2614', counter: '#2a1a10', card: { t: 'GARLIC BREAD £2', px: 26, c: '#1e4020', e: '#1e4020' } },
    winB: { bg: '#5a3a22', tiles: 1, items: ['plate', 'pot', 'garlic'], cols: ['#c86a2a', '#e8b040'], shelf: '#3a2614', neon: 'Open', neonC: '#3aff6a', neonF: 'script' },
    awning: { c: '#1e5a22', c2: '#f1e7d0', d: 1.5, drop: 0.8, scallop: 1 }, lamps: 'goose', lampC: '#1e3a1c', blade: { emb: 'garlic', embC: '#f4ecd8', bg: { k: 'board', c: '#1e4020', e: '#d8b860', double: 1 }, lines: [L("ALI'S", 'serif', 80, 'gilt', '#e8c060')] } };

  S.cafe = { W: 16, wall: '#7a0c12', trim: '#e8c878', riser: '#5a080c', frame: '#7a0c12', door: '#5a080c', doorK: 'double', glow: [1, 0.8, 0.55],
    sign: { bg: { k: 'board', c: '#8a1018', e: '#e8c878', double: 1 }, emb: 'cup', embC: '#c4121c', embC2: '#fff6e8', lines: [L("Kaya & Elden's", 'script', 66, 'gilt', '#f0d080'), L('CUM CAFÉ', 'serif', 112, 'gilt', '#f0d080', { lh: 1.0 })] },
    win: { bg: '#6a3a22', paper: 'rgba(255,220,180,.05)', items: ['cake', 'cup', 'cake', 'bread'], cols: ['#ff7ab0', '#6a3a1a', '#c4121c', '#f1e7d0'], shelf: '#e8e0d0', counter: '#3a1a10', card: { t: 'CUMPUCCINO', px: 30, c: '#8a1018', e: '#8a1018' } },
    winB: { bg: '#6a3a22', items: ['cup', 'cake', 'mug'], ic: '#c4121c', shelf: '#e8e0d0', neon: 'Coffee', neonC: '#ffb030' },
    awning: { c: '#a8101a', c2: '#f6ecd8', d: 1.8, drop: 0.95, scallop: 1, sw: 0.5 }, lamps: 'goose', lampC: '#3a0a0e',
    blade: { emb: 'cup', embC: '#c4121c', embC2: '#fff6e8', bg: { k: 'board', c: '#8a1018', e: '#e8c878', double: 1 }, lines: [L('CAFÉ', 'serif', 86, 'gilt', '#f0d080')] },
    panA: { bg: { k: 'board', c: '#1a1a18', e: '#8a6a3a', lw: 12, inset: 6 }, lines: [L("TODAY'S SPECIALS", 'narrow', 40, 'flat', '#ffffff', { shadow: false }), L('Cumpuccino ..... £3', 'script', 34, 'flat', '#f1e7d0', { shadow: false }), L('Cream Horn ..... £2', 'script', 34, 'flat', '#f1e7d0', { shadow: false }), L('Load of Toast ..... £1', 'script', 34, 'flat', '#f1e7d0', { shadow: false })], y0: 50 },
    extra: function (K, F, I) { var u = I.dr + 0.55, w = 1.0; K.box(K.m, u - 0.06, u + w + 0.06, 0.42, 0.47, 0.95, 2.2, '#3a1a10'); K.face(K.nl, u, u + w, 1.0, 2.15, 0.475, 'panA'); } };

  S.greebo = { W: 14, wall: '#3a0a14', trim: '#d8a840', riser: '#24060c', frame: '#2a0810', door: '#2a0810', doorK: 'double', glow: [1, 0.78, 0.5],
    sign: { bg: { k: 'board', c: '#4a0c18', e: '#d8a840', double: 1, corners: 1 }, lines: [L("Greebo's", 'script', 104, 'gilt', '#f0c060'), L('GOURMET GOONERY', 'serif', 58, 'gilt', '#f0c060', { lh: 1.2 })] },
    win: { bg: '#3a1a14', paper: 'rgba(255,200,150,.05)', items: ['plate', 'glass', 'candle', 'glass'], cols: ['#c4121c', '#8a3a1a', '#e8b040'], shelves: 1, counter: '#1a0a08', card: { t: 'TASTING MENU', px: 26, c: '#4a0c18', e: '#d8a840' } },
    canopy: { d: 1.6, c: '#14060a', edge: '#d8a840', lights: 4 }, lamps: 'globe', lampC: '#d8a840', lampG: '#fff0d0',
    panA: { bg: { k: 'board', c: '#f4ecd8', e: '#4a0c18', double: 1 }, lines: [L('MENU', 'serif', 46, 'flat', '#4a0c18', { shadow: false }), L('Goon Bourguignon', 'script', 30, 'flat', '#2a0a10', { shadow: false }), L('Crème Brûlée de Load', 'script', 30, 'flat', '#2a0a10', { shadow: false }), L('Chef\'s Special .... £69', 'script', 30, 'flat', '#2a0a10', { shadow: false })], y0: 48 },
    extra: function (K, F, I) { var u = I.dl - 1.25; K.box(K.m, u - 0.05, u + 0.75, 0.42, 0.52, 1.1, 2.1, '#d8a840'); K.face(K.n, u, u + 0.7, 1.15, 2.05, 0.525, 'panA'); K.glass(u, u + 0.7, 1.15, 2.05, 0.53); } };

  S.amy = { W: 15, wall: '#c41a10', trim: '#ffd23a', riser: '#2a7a2a', frame: '#7a0c08', door: '#2a7a2a', glow: [1, 0.6, 0.3],
    sign: { bg: { k: 'board', c: '#ffd23a', e: '#c41a10', lw: 8, double: 1 }, emb: 'chilli', embC: '#d81a10', lines: [L("Amy's", 'script', 72, 'flat', '#c41a10', { shadow: false }), L('WILLY CHILLI', 'block', 108, 'enamel', '#d81a10', { c2: '#5a0a04', lh: 1.0 })] },
    win: { bg: '#8a3a1a', paper: 'rgba(255,220,0,.07)', items: ['pot', 'chilli', 'plate', 'chilli'], cols: ['#c86a2a', '#8a3a1a'], shelf: '#2a7a2a', counter: '#3a1a0a', card: { t: 'HOT AS F*CK', px: 28, c: '#c41a10', e: '#2a7a2a' } },
    winB: { bg: '#8a3a1a', items: ['chilli', 'bottle', 'chilli'], cols: ['#c41a10', '#e8641a'], neon: 'Caliente', neonC: '#ff4a1a' },
    awning: { c: '#c41a10', c2: '#ffd23a', d: 1.6, drop: 0.8, scallop: 1, sw: 0.36 }, lamps: 'bulbs', lampG: '#fff0a0', blade: { emb: 'chilli', embC: '#d81a10', bg: { k: 'board', c: '#ffd23a', e: '#c41a10', lw: 8 }, lines: [L('CHILLI', 'block', 76, 'enamel', '#d81a10', { c2: '#5a0a04' })] },
    extra: function (K, F, I) { // festoon lights strung along the awning
      var W = F.W, n = Math.round(W / 0.55), y = 2.3; for (var i = 0; i <= n; i++) { var u = -W / 2 + 0.1 + (W - 0.2) * i / n, sag = Math.sin((i % 6) / 6 * Math.PI) * 0.18; K.bulb(u, 1.62, y - sag - 0.12, ['#ff4a2a', '#ffd23a', '#3aff6a', '#ff7ab0'][i % 4], 0.055, i % 2); } } };

  S.joff = { W: 15, wall: '#1e6a2a', trim: '#f4ecd8', riser: '#c41a10', frame: '#1e5a22', door: '#c41a10', glow: [1, 0.72, 0.4],
    sign: { bg: { k: 'board', c: '#f4ecd8', e: '#1e6a2a', lw: 9, double: 1 }, emb: 'pizza', emb2: 'pineapple', lines: [L("JOFF'S", 'serif', 92, 'enamel', '#c41a10', { c2: '#5a0a04' }), L('PINEAPPLE PIZZARIA', 'narrow', 64, 'flat', '#1e6a2a', { shadow: false, lh: 1.25 })] },
    win: { bg: '#6a2a14', tiles: 1, items: ['pizza', 'bottle', 'pizza'], cols: ['#2a6a2a', '#6a2a1a'], shelves: 1, counter: '#3a1a0a', card: { t: 'PINEAPPLE BELONGS', px: 24, c: '#c41a10', e: '#1e6a2a', w: 230 } },
    winB: { bg: '#3a1a0e', items: ['pizza', 'plate', 'pizza'], shelves: 1, neon: 'Hot Slices', neonC: '#ffb030', paint: 1 },
    awning: { c: '#ffb020', c2: '#f4ecd8', d: 1.5, drop: 0.8, scallop: 0, sw: 0.38 }, lamps: 'goose', lampC: '#1e6a2a', blade: { emb: 'pineapple', bg: { k: 'board', c: '#f4ecd8', e: '#1e6a2a', lw: 9 }, lines: [L('PIZZA', 'serif', 76, 'enamel', '#c41a10', { c2: '#5a0a04' })] },
    extra: function (K, F, I) { // an oven glowing through the right-hand window
      var w = I.wins[I.wins.length - 1]; if (!w) return; var u = (w[0] + w[1]) / 2, p = K.P(u, 0.12, 1.1); ell(K.g, p[0], p[1], p[2], 0.45, 0.32, 0.06, '#ff7a20', 10, 3, { b0: 0, b1: Math.PI * 0.5 }); } };

  S.beebs = { W: 14, wall: '#3a2614', trim: '#c8a040', riser: '#2a1a0c', frame: '#2a1a0c', door: '#4a2a14', doorK: 'double', glow: [1, 0.7, 0.35], bars: [3, 3],
    sign: { bg: { k: 'wood', c: '#5a3818', e: '#c8a040', lw: 6 }, emb: 'horns', embC: '#c41a10', lines: [L("UNCLE BEEB'S", 'goth', 92, 'gilt', '#f0c050'), L('TAVERN', 'goth', 76, 'gilt', '#f0c050', { lh: 1.1 })] },
    win: { bg: '#4a2a14', items: ['mug', 'bottle', 'mug', 'candle'], cols: ['#6a2a1a', '#2a4a1a', '#c8a040'], shelf: '#2a1a0c', counter: '#1a0e06', light: '#ffc870' },
    lamps: 'lantern', lampC: '#1a120a', lampG: '#ffb050', blade: { emb: 'mug', bg: { k: 'wood', c: '#5a3818', e: '#c8a040', lw: 6 }, lines: [L('ALE', 'goth', 80, 'gilt', '#f0c050')] },
    extra: function (K, F, I) { // great horns over the sign and timber framing
      var y = I.fy1 + 0.25, v = 0.3; [-1, 1].forEach(function (s) { var pts = [[s * 0.4, v, y], [s * 1.1, v + 0.1, y + 0.15], [s * 1.6, v + 0.18, y + 0.55], [s * 1.75, v + 0.2, y + 1.05], [s * 1.6, v + 0.2, y + 1.4]]; for (var i = 0; i < pts.length - 1; i++) { var r0 = 0.2 * (1 - i / 4.2), r1 = 0.2 * (1 - (i + 1) / 4.2); tub(K.m, K.P(pts[i][0], pts[i][1], pts[i][2]), K.P(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]), r0, Math.max(0.02, r1), '#e8dcc0', 8, { cap: 1 }); } });
      var c = K.P(0, v, y + 0.1); ell(K.m, c[0], c[1], c[2], 0.6, 0.4, 0.35, '#5a3818', 10, 5); K.box(K.m, -0.7, 0.7, 0.1, 0.55, y - 0.1, y + 0.05, '#8a8e96');
      for (var u = -F.W / 2 + 0.6; u < F.W / 2 - 0.3; u += 1.6) K.box(K.m, u - 0.06, u + 0.06, 0.38, 0.44, I.fy1 + 0.2, I.fy1 + 1.4, '#2a1a0c'); } };

  S.harold = { W: 16, wall: '#4a0c14', trim: '#e8c040', riser: '#2a0a10', frame: '#4a0c14', door: '#2a5a3a', glow: [1, 0.8, 0.6],
    sign: { bg: { k: 'board', c: '#5a0c18', e: '#e8c040', double: 1, corners: 1 }, emb: 'teapot', emb2: 'tophat', embC: '#5a1a8a', embC2: '#e8c040', lines: [L("HAROLD'S MAD", 'serif', 68, 'gilt', '#f0c850'), L('TEA PARTY', 'serif', 100, 'gilt', '#f0c850', { lh: 1.05 })] },
    win: { bg: '#2a3a4a', paper: 'rgba(255,255,255,.06)', items: ['teapot', 'cake', 'hat', 'teapot'], cols: ['#5a1a8a', '#c4121c', '#2a6a8a', '#f1e7d0'], shelf: '#e8c040', card: { t: "IT'S ALWAYS SIX O'CLOCK", px: 22, c: '#5a0c18', e: '#e8c040', w: 260 } },
    awning: { c: '#5a1a8a', c2: '#e8c040', d: 1.4, drop: 0.7, scallop: 1, sw: 0.5 }, lamps: 'globe', lampC: '#e8c040', blade: { emb: 'tophat', embC: '#5a1a8a', embC2: '#f1e7d0', bg: { k: 'board', c: '#5a0c18', e: '#e8c040', double: 1 }, lines: [L('TEA', 'serif', 80, 'gilt', '#f0c850')] },
    extra: function (K, F, I) { // a giant teapot sat on the cornice
      var y = I.fy1 + 0.2, c = K.P(0, 0.35, y + 0.55); ell(K.m, c[0], c[1], c[2], 0.75, 0.55, 0.45, '#5a1a8a', 12, 6); var t = K.P(0, 0.35, y + 1.15); ell(K.m, t[0], t[1], t[2], 0.35, 0.12, 0.25, '#4a1270', 10, 3); ell(K.m, t[0], t[1] + 0.15, t[2], 0.1, 0.1, 0.1, '#e8c040', 8, 3);
      tub(K.m, K.P(0.65, 0.35, y + 0.5), K.P(1.15, 0.35, y + 0.95), 0.1, 0.06, '#5a1a8a', 8); tub(K.m, K.P(-0.7, 0.35, y + 0.8), K.P(-0.95, 0.35, y + 0.55), 0.06, 0.06, '#5a1a8a', 6); tub(K.m, K.P(-0.95, 0.35, y + 0.55), K.P(-0.7, 0.35, y + 0.3), 0.06, 0.06, '#5a1a8a', 6);
      K.box(K.m, -0.5, 0.5, 0.1, 0.6, y, y + 0.1, '#e8c040'); } };

  /* ===== the nights out ===== */
  S.t = { W: 13, wall: '#1a0408', trim: '#c4121c', riser: '#12030a', frame: '#2a060c', door: '#8a0a1a', doorK: 'double', glow: [1, 0.2, 0.35], buzz: 1, slim: 0,
    sign: { bg: { k: 'black', c: '#0e0306', e: '#c4121c' }, emb: 'heart', embC: '#ff2a5a', lines: [L("T's", 'script', 112, 'neonfill', '#ff3a6a', { core: '#ffe0e8' }), L('HUSSY HOUSE', 'serif', 72, 'neon', '#ff2a4a', { lh: 1.15 })] },
    win: { bg: '#3a0812', paper: 'rgba(255,0,60,.08)', items: ['lingerie', 'heart', 'shoe'], cols: ['#c4121c', '#12040a', '#ff7ab0'], shelves: 1, scale: 1.2, per: 3, light: '#ff8090' },
    winB: { bg: '#3a0812', items: false, neon: 'Open Late', neonC: '#ff2a5a', neonY: 120, neonPx: 80 },
    canopy: { d: 1.8, c: '#0e0306', neon: '#ff2a5a', lights: 3, lc: '#ff90a8' }, neon: { door: '#ff2a5a', pilasters: '#ff2a5a' }, winNeon: '#ff2a5a' };

  S.drop = { W: 11, wall: '#0b080b', trim: '#ff3aa0', riser: '#08060a', frame: '#14080e', door: '#0b080b', doorK: 'double', glow: [1, 0.25, 0.65], buzz: 1, slim: 1,
    sign: { bg: { k: 'black', c: '#08050a', e: '#ff3aa0', line: false }, emb: 'drop', embC: '#ff5ab4', embC2: '#2a0418', lines: [L('THE', 'goth', 56, 'neonfill', '#ffd0ea', { core: '#ffffff' }), L('DROP', 'goth', 128, 'neon', '#ff3aa0', { lh: 0.95 }), L('N I G H T C L U B', 'narrow', 40, 'neonfill', '#ff2630', { lh: 1.2 })] },
    win: { posters: [{ bg: '#14040e', emb: 'drop', embC: '#ff5ab4', embC2: '#2a0418', lines: [L('JIZZELLE', 'goth', 44, 'neonfill', '#ff5ab4'), L('PRESENTS', 'narrow', 28, 'flat', '#ffffff')] }, { bg: '#ff3aa0', lines: [L('LIVE', 'block', 70, 'flat', '#14040e', { shadow: false }), L('DJ', 'block', 70, 'flat', '#14040e', { shadow: false }), L('PULSAR', 'narrow', 36, 'flat', '#ffffff')] }], bg: '#08050a' },
    canopy: { d: 2.4, c: '#08050a', neon: '#ff3aa0', lights: 4, lc: '#ffb0e0' }, neon: { door: '#ff3aa0', fascia: '#ff3aa0' }, winNeon: '#c02a80' };

  S.club = { W: 10, wall: '#0a0608', trim: '#c4121c', riser: '#060405', frame: '#14080c', door: '#0a0608', doorK: 'glass2', glow: [1, 0.15, 0.2], slim: 1, buzz: 1,
    sign: { bg: { k: 'black', c: '#060405', e: '#c4121c', line: false }, emb: 'cumhead', lines: [L("CUMHEAD'S", 'goth', 84, 'neon', '#ff2630'), L('CLUBHOUSE', 'goth', 104, 'neon', '#ff2630', { lh: 1.0 })] },
    win: { bg: '#2a0a10', items: ['bottle', 'glass', 'record', 'glass'], cols: ['#c4121c', '#ffd23a', '#12040a'], shelves: 1, light: '#ff6070', counter: '#0a0406' },
    canopy: { d: 2.2, c: '#060405', neon: '#ff2630', lights: 4, lc: '#ffb0b0' }, neon: { fascia: '#ff2630', door: '#ff2630' },
    paint: function (g, R) { var x = 0, y = 768, w = 512, h = 256; window.PAINT256.bg(g, x, y, w, h, { k: 'black', c: '#060405', e: '#c4121c', line: false }); g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(-Math.PI / 2); window.PAINT256.txt(g, { t: 'CLUBHOUSE', f: 'goth', px: 170, style: 'neon', c: '#ff2630' }, 0, 0, 240); g.restore(); },
    extra: function (K, F, I) { // a tall blade up the tower
      var u = F.W / 2 - 0.4, ya = I.fy1 + 0.6, yb = Math.min(F.h - 1, ya + 7.5); if (yb - ya < 3) return; K.box(K.m, u - 0.05, u + 0.05, 0.3, 1.5, ya, yb, '#060405'); [1, -1].forEach(function (s) { var P = K.P, nn = K.N(s, 0, 0), q0 = 0.36, q1 = 1.44, a = ya + 0.1, b = yb - 0.1, Tq = window.FRONTKIT256.T('panA'); /* painted sideways: the long way up */
        var A = P(u + s * 0.055, s > 0 ? q1 : q0, a), B = P(u + s * 0.055, s > 0 ? q0 : q1, a), C = P(u + s * 0.055, s > 0 ? q0 : q1, b), D = P(u + s * 0.055, s > 0 ? q1 : q0, b); K.n.quad(A, B, C, D, s > 0 ? [0.999, 0.999, 0.999, 0.001, 0.001, 0.001, 0.001, 0.999] : [0.999, 0.001, 0.999, 0.999, 0.001, 0.999, 0.001, 0.001], Tq, [0.5, 0.5, 0.5], nn); });
      K.neon([[u, 1.52, ya], [u, 1.52, yb]], '#ff2630', 0.03); K.tube(K.m, [[u, 0.02, ya + 0.4], [u, 0.3, ya + 0.4]], 0.04, '#2a2a2e'); K.tube(K.m, [[u, 0.02, yb - 0.4], [u, 0.3, yb - 0.4]], 0.04, '#2a2a2e'); } };

  S.fate = { W: 12, wall: '#0a2010', trim: '#c8a040', riser: '#06140a', frame: '#0a2010', door: '#0a2010', doorK: 'double', glow: [0.5, 1, 0.55], buzz: 1,
    sign: { bg: { k: 'black', c: '#04100a', e: '#3aff6a' }, emb: 'cards', lines: [L('STACKED', 'serif', 100, 'neon', '#3aff6a'), L("FATE'S TABLE", 'serif', 66, 'neonfill', '#8aff9a', { lh: 1.2 })] },
    win: { bg: '#0e3a1a', items: ['card', 'chips', 'card', 'chips'], shelves: 1, counter: '#0a2010', neon: 'Poker', neonC: '#3aff6a', light: '#c0ffb0' },
    canopy: { d: 1.6, c: '#0a2010', edge: '#c8a040', lights: 3, lc: '#e8ffd0' }, lamps: 'bulbs', lampG: '#fff0b0', neon: { door: '#3aff6a' } };

  S.bates = { W: 16, wall: '#2a1034', trim: '#e8c040', riser: '#1a0a22', frame: '#2a1034', door: '#3a1448', doorK: 'double', glow: [0.9, 0.4, 1],
    sign: { bg: { k: 'board', c: '#3a1448', e: '#e8c040', double: 1, corners: 1 }, emb: 'lips', embC: '#ff2a8a', lines: [L('MASTER BATES', 'serif', 86, 'gilt', '#f0c850'), L('EMPORIUM', 'serif', 98, 'gilt', '#f0c850', { lh: 1.05 })] },
    win: { bg: '#3a1448', frost: 'rgba(235,225,245,.78)', frostT: 'ADULTS ONLY', items: false },
    winB: { bg: '#3a1448', frost: 'rgba(235,225,245,.78)', frostT: 'OVER 18s', items: false, neon: 'XXX', neonC: '#ff2a8a', neonF: 'block', neonY: 70 },
    canopy: { d: 1.5, c: '#2a1034', edge: '#e8c040', neon: '#ff2a8a', lights: 4 }, neon: { door: '#ff2a8a' }, blade: { emb: 'lips', embC: '#ff2a8a', glow: 1, bg: { k: 'black', c: '#1a0a22', e: '#e8c040', neon: '#ff2a8a' }, lines: [L('OPEN', 'narrow', 70, 'neonfill', '#ff2a8a')] } };

  S.tattoo = { W: 10, wall: '#0c0809', trim: '#c4121c', riser: '#080506', frame: '#0c0809', door: '#14080a', glow: [1, 0.2, 0.2], buzz: 1,
    sign: { bg: { k: 'black', c: '#0a0607', e: '#c4121c' }, emb: 'rose', emb2: 'needle', embC: '#e81a2a', lines: [L('INKED LOADS', 'goth', 104, 'neon', '#ff2630'), L('TATTOOS & PIERCINGS', 'narrow', 44, 'neonfill', '#f1e7d0', { lh: 1.3 })] },
    win: { bg: '#1a1012', items: ['flash', 'flash', 'flash'], shelves: 0, per: 3, scale: 1.1, neon: 'Tattoo', neonC: '#ff2630', neonY: 60 },
    neon: { pilasters: '#ff2630', door: '#ff2630' }, blade: { emb: 'needle', embC: '#ff2630', glow: 1, bg: { k: 'black', c: '#0a0607', e: '#c4121c', neon: '#ff2630' }, lines: [L('INK', 'goth', 80, 'neonfill', '#ff2630')] } };

  function arcade(sub) { return { W: 12, wall: '#1a0406', trim: '#ffb030', riser: '#120306', frame: '#2a060a', door: '#2a060a', doorK: 'glass2', glow: [1, 0.45, 0.2], slim: 1, buzz: 1, fy0: 3.0, fy1: 4.15,
    sign: { bg: { k: 'black', c: '#120306', e: '#ffb030', bulbs: '#ffd070', line: false }, emb: 'joy', embC: '#ff2630', lines: [L("Potbelly's", 'script', 64, 'neonfill', '#ffb030', { core: '#fff4d0' }), L('ARCADE', 'block', 100, 'neon', '#ff2630', { lh: 1.0 })].concat(sub ? [L(sub, 'narrow', 34, 'neonfill', '#ffffff', { lh: 1.2 })] : []) },
    win: { bg: '#0a0610', items: ['screen', 'screen', 'screen'], shelves: 0, per: 3, scale: 1.25, light: '#8a6aff', counter: false },
    canopy: { d: 2.0, c: '#c4121c', edge: '#ffb030', lights: 5, lc: '#fff0c0' }, bulbs: '#ffe0a0', neon: { door: '#ffb030' } }; }
  S.arcade = arcade(''); S.arcade2 = arcade('RED LIGHT'); S.arcade3 = arcade('EJACULAND'); S.arcade4 = arcade('THE DOCKS');
  // Ejaculand's arcade is a hall in the park: its old picture front goes too
  if (window.LMBUILD && LMBUILD.arcadehall) { var ah = LMBUILD.arcadehall; LMBUILD.arcadehall = function (o, p) { ah.apply(this, arguments); if (o.fr && S.arcade3) { if (o.fr.free) o.fr.free(); o.fr = null; } }; }

  S.pulsar = { W: 10, wall: '#120a1e', trim: '#b060ff', riser: '#0a0614', frame: '#120a1e', door: '#1a0e2a', glow: [0.7, 0.4, 1], buzz: 1, slim: 1,
    sign: { bg: { k: 'black', c: '#0a0614', e: '#b060ff', line: false }, emb: 'octo', embC: '#c070ff', embC2: '#fff', lines: [L('PULSAROCTOPUS', 'block', 78, 'neon', '#c070ff'), L('B E A T S', 'narrow', 52, 'neonfill', '#4ae0ff', { lh: 1.3 })] },
    win: { bg: '#1a0e2a', items: ['record', 'speaker', 'record', 'record'], cols: ['#c040ff', '#4ae0ff', '#ffb030'], shelves: 1, light: '#b080ff', neon: 'Vinyl', neonC: '#4ae0ff' },
    winB: { bg: '#1a0e2a', items: ['speaker', 'record', 'speaker'], cols: ['#c040ff', '#ff3a8a'], shelves: 1, light: '#b080ff' },
    neon: { fascia: '#b060ff', pilasters: '#4ae0ff' },
    extra: function (K, F, I) { // a big record on the wall above the shop, spinning label lit up
      var y = I.fy1 + 1.4; if (F.h < I.fy1 + 2.6) return; var c0 = K.P(F.W / 2 - 1.4, 0.04, y), c1 = K.P(F.W / 2 - 1.4, 0.1, y); tub(K.m, c0, c1, 1.0, 1.0, '#111114', 20, { cap: 1 }); var l = K.P(F.W / 2 - 1.4, 0.11, y); ell(K.g, l[0], l[1], l[2], 0.32 * Math.abs(F.ux) + 0.02, 0.32, 0.32 * Math.abs(F.uz) + 0.02, '#c040ff', 12, 3); } };

  S.sanct = { W: 12, wall: '#1a2a5a', trim: '#5ae8e0', riser: '#101a3a', frame: '#1a2a5a', door: '#2a1a5a', glow: [0.5, 0.95, 1],
    sign: { bg: { k: 'black', c: '#0e1430', e: '#5ae8e0' }, emb: 'shell', embC: '#ff8ac8', lines: [L('SPERMAID', 'serif', 92, 'neon', '#5ae8e0'), L('SANCTUM', 'serif', 92, 'neon', '#ff7ab8', { lh: 1.05 })] },
    win: { bg: '#1a3a6a', items: ['shell', 'potion', 'shell', 'crystal'], cols: ['#5ae8e0', '#ff8ac8', '#c48aff'], light: '#a0f0ff', shelf: '#e8e0d0' },
    awning: { c: '#ff6ab0', c2: '#f4f0f8', d: 1.5, drop: 0.75, scallop: 1, sw: 0.4 }, neon: { door: '#5ae8e0' }, blade: { emb: 'shell', embC: '#ff8ac8', glow: 1, bg: { k: 'black', c: '#0e1430', e: '#5ae8e0', neon: '#5ae8e0' }, lines: [L('STALL', 'serif', 70, 'neonfill', '#5ae8e0')] } };

  S.bonjo = { W: 10, wall: '#2a1a34', trim: '#e8c8f0', riser: '#1e1226', frame: '#2a1a34', door: '#3a1a4a', glow: [0.95, 0.6, 1],
    sign: { bg: { k: 'black', c: '#120a18', e: '#c890ff' }, lines: [L("Bonjo's", 'script', 128, 'neonfill', '#d070ff', { core: '#ffe8ff' }), L('B J   B O U T I Q U E', 'narrow', 44, 'neonfill', '#ffffff', { core: '#ffffff' })] },
    win: { bg: '#3a1a3a', paper: 'rgba(255,200,240,.06)', items: ['dress', 'shoe', 'bag', 'lingerie'], cols: ['#c040ff', '#12040a', '#ff7ab0', '#c4121c'], shelves: 1, scale: 1.25, per: 3, card: { t: 'NEW IN', px: 30, c: '#7a1a8a', e: '#c040ff' } },
    awning: { c: '#8a3ac8', c2: '#f4ecf8', d: 1.4, drop: 0.7, scallop: 1 }, lamps: 'bulbs', lampG: '#ffe0ff', neon: { door: '#d070ff' } };

  S.bank = { W: 16, wall: '#bcb4a4', trim: '#a89878', riser: '#8a8478', frame: '#1a3a24', door: '#1a3a24', doorK: 'double', fy0: 3.3, fy1: 4.3, fd: 0.4, glow: [1, 0.9, 0.7], bay: 2.6,
    sign: { bg: { k: 'stone', c: '#c8c0ae', e: 'rgba(0,0,0,.25)', lw: 3 }, lines: [L('BANK OF CUM CITY', 'serif', 120, 'gilt', '#d8a830')] },
    win: { bg: '#2a3a2e', blinds: '#d8d0b8', items: false, card: { t: 'LOANS 69% APR', px: 24, c: '#1a3a24', e: '#c8a040' } },
    columns: { n: 4, v: 1.1, r: 0.3, c: '#c8c0ae', pediment: 1.3 }, lamps: 'lantern', lampC: '#1a1a1e' };

  /* ===== the magic and the odd ===== */
  S.natty = { W: 12, wall: '#24123a', trim: '#c890ff', riser: '#160a26', frame: '#24123a', door: '#2a1448', glow: [0.75, 0.5, 1], bars: [2, 3],
    sign: { bg: { k: 'board', c: '#1a0c2c', e: '#c890ff', double: 1, corners: 1 }, emb: 'moon', embC: '#e8d8ff', embC2: '#ffe36a', lines: [L('NATTYBORO', 'serif', 92, 'lit', '#d0a0ff', { c2: '#2a0a4a' }), L('ENCHANTING', 'serif', 78, 'lit', '#d0a0ff', { c2: '#2a0a4a', lh: 1.1 })] },
    win: { bg: '#2a1440', items: ['potion', 'crystal', 'candle', 'book'], cols: ['#c040ff', '#3affc0', '#ff3a8a', '#3a8aff'], light: '#c8a0ff', shelf: '#3a2414' },
    lamps: 'lantern', lampC: '#1a0c2c', lampG: '#c8a0ff', blade: { emb: 'moon', embC: '#e8d8ff', embC2: '#ffe36a', glow: 1, bg: { k: 'board', c: '#1a0c2c', e: '#c890ff', double: 1 }, lines: [L('MAGIC', 'serif', 66, 'lit', '#d0a0ff', { c2: '#2a0a4a' })] } };

  S.judge = { W: 10, wall: '#2a2622', trim: '#c8a040', riser: '#1a1614', frame: '#2a2622', door: '#3a1a10', glow: [1, 0.85, 0.6], bars: [2, 3],
    sign: { bg: { k: 'board', c: '#efe4cc', e: '#2a2622', double: 1 }, emb: 'scales', embC: '#3a2a1a', lines: [L('JUDGEMENT', 'serif', 92, 'flat', '#1e1a16', { shadow: false }), L('SPELLS', 'serif', 104, 'flat', '#1e1a16', { shadow: false, lh: 1.05 })] },
    win: { bg: '#3a2a1e', items: ['potion', 'book', 'candle', 'jar'], cols: ['#8a1a1a', '#2a5a2a', '#c8a040', '#3a1a5a'], shelf: '#2a1a10', light: '#ffd890', card: { t: 'CURSES LIFTED', px: 24, c: '#2a2622', e: '#8a1a1a' } },
    lamps: 'lantern', lampC: '#1a1614', blade: { emb: 'scales', embC: '#3a2a1a', bg: { k: 'board', c: '#efe4cc', e: '#2a2622', double: 1 }, lines: [L('SPELLS', 'serif', 64, 'flat', '#1e1a16', { shadow: false })] } };

  S.jessiah = { W: 14, wall: '#1e140e', trim: '#d8b060', riser: '#140c08', frame: '#b89040', door: '#1e140e', doorK: 'glass2', glow: [1, 0.85, 0.6], slim: 1, fy0: 3.4, fy1: 4.4,
    sign: { bg: { k: 'stone', c: '#2a1e16', e: '#d8b060', lw: 3 }, lines: [L("JESSIAH'S", 'serif', 150, 'gilt', '#e8c070')] },
    win: { bg: '#3a2a1e', items: ['flower', 'trophy', 'flower'], shelves: 0, per: 3, light: '#ffe0b0', counter: '#1a100a' },
    canopy: { d: 2.6, c: '#140c08', edge: '#d8b060', lights: 5, lc: '#fff0d0', y: 3.35 } };

  /* ===== the shops ===== */
  S.saba = { W: 12, wall: '#3a2414', trim: '#7ac040', riser: '#2a1a0c', frame: '#3a2414', door: '#2a5a1a', glow: [0.7, 1, 0.5], bars: [2, 2],
    sign: { bg: { k: 'wood', c: '#4a2e16', e: '#7ac040', lw: 6 }, emb: 'leaf', embC: '#5ac03a', lines: [L("SABA'S", 'serif', 92, 'enamel', '#8ae04a', { c2: '#1a3a0a', c3: '#f1e7d0' }), L('HITLESS HEMPORIUM', 'narrow', 58, 'flat', '#f1e7d0', { lh: 1.25 })] },
    win: { bg: '#2a3a1a', items: ['leaf', 'jar', 'bottle', 'leaf'], cols: ['#3a8a2a', '#8a5a2a', '#c8a040'], shelf: '#4a2e16', light: '#e0ffc0', card: { t: 'HITLESS RUNS ONLY', px: 22, c: '#2a5a1a', e: '#7ac040', w: 220 } },
    awning: { c: '#3a9a2a', c2: '#f1e7d0', d: 1.5, drop: 0.8, scallop: 0 }, lamps: 'globe', lampC: '#2a1a0c', blade: { emb: 'leaf', embC: '#5ac03a', bg: { k: 'wood', c: '#4a2e16', e: '#7ac040', lw: 6 }, lines: [L('HEMP', 'serif', 72, 'enamel', '#8ae04a', { c2: '#1a3a0a' })] } };

  S.estate = { W: 12, wall: '#3a3a3e', trim: '#efe4cc', riser: '#2a2a2e', frame: '#2a2a2e', door: '#1e1e22', doorK: 'glass', glow: [1, 0.95, 0.85], slim: 1,
    sign: { bg: { k: 'light', c: '#efe4cc', e: '#1e1e22', lw: 3 }, emb: 'house', embC: '#1e1e22', embC2: '#efe4cc', embAt: 'left', lines: [L('LOAD ESTATES', 'serif', 108, 'flat', '#1e1e22', { shadow: false })], glow: 1 },
    win: { bg: '#e8e4dc', items: ['listing', 'listing', 'listing', 'listing'], shelves: 1, per: 4, scale: 1.3, light: '#ffffff', floor: '#d8d4cc' },
    lamps: 'goose', lampC: '#1e1e22', blade: { emb: 'house', embC: '#1e1e22', embC2: '#efe4cc', glow: 1, bg: { k: 'light', c: '#efe4cc', e: '#1e1e22', lw: 3 }, lines: [L('TO LET', 'narrow', 64, 'flat', '#c4121c', { shadow: false })] } };

  S.gym = { W: 10, wall: '#1a1a1e', trim: '#ffd23a', riser: '#ffd23a', frame: '#2a2a30', door: '#2a2a30', doorK: 'glass', glow: [1, 0.9, 0.4], slim: 1,
    sign: { bg: { k: 'black', c: '#121216', e: '#ffd23a', lw: 6 }, emb: 'dumbbell', embC: '#ffd23a', lines: [L('IRON LOADS', 'block', 104, 'enamel', '#ffd23a', { c2: '#000000', c3: '#2a2a30' }), L('G Y M', 'block', 56, 'flat', '#ffffff', { lh: 1.2 })] },
    win: { bg: '#2a2a30', items: ['dumbbell', 'trophy', 'dumbbell'], shelves: 1, light: '#f0f8ff', floor: '#1a1a1e', card: { t: 'NO PAIN NO LOAD', px: 24, c: '#121216', e: '#ffd23a', bg: '#ffd23a' } },
    neon: { fascia: '#ffd23a' },
    extra: function (K, F, I) { var y = I.fy1 + 0.75, v = 0.45; K.tube(K.m, [[-1.0, v, y], [1.0, v, y]], 0.07, '#9aa0aa'); [-1, 1].forEach(function (s) { [0.75, 0.95].forEach(function (u, i) { tub(K.m, K.P(s * u - s * 0.06, v, y), K.P(s * u + s * 0.06, v, y), 0.36 - i * 0.08, 0.36 - i * 0.08, '#1a1a1e', 14, { cap: 1, cap0: 1 }); }); }); K.tube(K.m, [[0, 0.02, y], [0, v, y]], 0.05, '#2a2a30'); } };

  S.motors = { W: 26, wall: '#e8e4e0', trim: '#c4121c', riser: '#2a2a2e', frame: '#2a2a2e', door: '#2a2a2e', doorK: 'glass2', doorW: 2.4, glow: [1, 0.9, 0.85], slim: 1, bay: 4.2, riserH: 0.25, fy0: 3.3, fy1: 4.5,
    sign: { bg: { k: 'light', c: '#f4f2f0', e: '#c4121c', lw: 10 }, emb: 'car', embC: '#c4121c', lines: [L('CUM MOTORS', 'block', 150, 'flat', '#c4121c', { shadow: false })], glow: 1 },
    win: { bg: '#d8d8dc', items: ['car', 'car'], cols: ['#c4121c', '#12040a', '#f1e7d0', '#ffd23a', '#2a4a8a'], shelves: 0, per: 2, scale: 1.6, light: '#ffffff', floor: '#bcbcc4', card: { t: '0% FINANCE*', px: 28, c: '#c4121c', e: '#c4121c' } },
    winB: { bg: '#d8d8dc', items: ['car', 'car'], cols: ['#3a9a3a', '#c040ff', '#e8641a'], shelves: 0, per: 2, scale: 1.6, light: '#ffffff', floor: '#bcbcc4', card: { t: 'NO CREDIT? NO PROBLEM', px: 22, c: '#c4121c', e: '#c4121c', w: 240 } },
    canopy: { d: 2.4, c: '#c4121c', u0: -3.2, u1: 3.2, lights: 4, edge: '#f4f2f0' } };

  /* ===== the working ones ===== */
  S.custom = { W: 13, wall: '#12040a', trim: '#c4121c', riser: '#c4121c', frame: '#12040a', doorK: 'portal', doorW: 3.6, doorH: 2.8, glow: [1, 0.8, 0.3], slim: 1, fy0: 3.15, fy1: 4.25,
    sign: { bg: { k: 'black', c: '#12040a', e: '#c4121c', lw: 10 }, emb: 'wrench', embC: '#ffe36a', lines: [L('CREAM CUSTOMS', 'goth', 112, 'gilt', '#ffe36a'), L('PIMP YOUR LOAD', 'narrow', 46, 'flat', '#f1e7d0', { lh: 1.25 })] },
    win: { bg: '#2a2a30', items: ['car', 'bottle', 'car'], cols: ['#c4121c', '#ffd23a', '#12040a'], shelves: 0, per: 2, scale: 1.3, light: '#ffffff', floor: '#3a3a40' },
    neon: { roof: '#ff2630' },
    extra: function (K, F, I) { // hazard stripes round the bay
      var h = 2.8, half = 1.8, n = 0; for (var y = 0; y < h; y += 0.3) { [-1, 1].forEach(function (s) { K.box(K.m, s > 0 ? half : -half - 0.22, s > 0 ? half + 0.22 : -half, 0.36, 0.44, y, Math.min(h, y + 0.3), n % 2 ? '#12040a' : '#ffd23a'); }); n++; }
      for (var u = -half - 0.22; u < half + 0.22; u += 0.3) { K.box(K.m, u, Math.min(half + 0.22, u + 0.3), 0.36, 0.46, h, h + 0.22, n % 2 ? '#12040a' : '#ffd23a'); n++; } } };

  function wash(w) { return { W: w, wall: '#f1e7d0', trim: '#c4121c', riser: '#2a4a8a', frame: '#2a4a8a', doorK: 'bay', doorW: 3.6, doorH: 3.0, glow: [0.7, 0.85, 1], slim: 1, fy0: 3.25, fy1: 4.3,
    sign: { bg: { k: 'light', c: '#ffffff', e: '#2a4a8a', lw: 8 }, emb: 'bubbles', embC: '#3a8aff', lines: [L('THE CREAM WASH', 'serif', 96, 'flat', '#c4121c', { shadow: false }), L('LOSE THE HEAT', 'narrow', 52, 'flat', '#2a4a8a', { shadow: false, lh: 1.25 })], glow: 1 },
    win: { bg: '#8ab8e8', items: ['bubbles', 'bottle'], shelves: 0, light: '#ffffff' },
    paint: function (g, R) { var P2 = window.PAINT256, x = 512, y = 768, w = 512, h = 256; var gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#1a2a3a'); gr.addColorStop(1, '#0a1218'); g.fillStyle = gr; g.fillRect(x, y, w, h);
      [0.22, 0.78].forEach(function (fx) { for (var i = 0; i < 40; i++) { g.strokeStyle = ['#3a8aff', '#ff3a8a', '#ffd23a'][i % 3]; g.globalAlpha = 0.6; g.lineWidth = 3; g.beginPath(); g.moveTo(x + w * fx - 40 + i * 2, y + 20); g.lineTo(x + w * fx - 40 + i * 2 + (Math.sin(i) * 10), y + h - 30); g.stroke(); } }); g.globalAlpha = 1;
      for (var b = 0; b < 30; b++) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x + Math.random() * w, y + h * 0.5 + Math.random() * h * 0.5, 4 + Math.random() * 12, 0, 6.3); g.fill(); }
      P2.txt(g, { t: 'DRIVE IN', f: 'block', px: 40, style: 'lit', c: '#3aff6a' }, x + w / 2, y + 40, 300); },
    extra: function (K, F, I) { var h = 3.0, half = 1.8, n = 0; for (var u = -half - 0.25; u < half + 0.25; u += 0.3) { K.box(K.m, u, Math.min(half + 0.25, u + 0.3), 0.36, 0.46, h, h + 0.2, n % 2 ? '#c4121c' : '#f1e7d0'); n++; } } }; }
  S.wash = wash(14); S.wash2 = wash(10);

  S.cops = { W: 14, wall: '#2a2a36', trim: '#e8e8ee', riser: '#1e1e28', frame: '#1a2a5a', door: '#1a2a5a', doorK: 'glass2', glow: [0.5, 0.65, 1], slim: 1, fy0: 3.2, fy1: 4.3,
    sign: { bg: { k: 'light', c: '#1a2a6a', e: '#e8e8ee', lw: 6 }, emb: 'badge', embC: '#e8e8ee', embC2: '#1a2a6a', lines: [L('CUM CITY POLICE', 'sans', 110, 'flat', '#ffffff', { shadow: false })], glow: 1 },
    win: { bg: '#d8dce4', blinds: '#e8ecf0', items: false, card: { t: 'WANTED: CUMHEAD', px: 24, c: '#1a2a6a', e: '#1a2a6a', w: 230 } },
    extra: function (K, F, I) { // the blue lamp, and the chequered band
      var y = I.fy0 - 0.45; K.tube(K.m, [[0, 0.02, y + 1.6], [0, 0.6, y + 1.6]], 0.035, '#1a1a1e'); var p = K.P(0, 0.62, y + 1.2); K.box(K.m, -0.22, 0.22, 0.4, 0.84, y + 0.82, y + 0.88, '#1a1a1e'); K.box(K.m, -0.24, 0.24, 0.38, 0.86, y + 1.48, y + 1.56, '#1a1a1e'); ell(K.g, p[0], p[1] + 0.02, p[2], 0.2, 0.3, 0.2, '#4a7aff', 10, 5);
      var W = F.W, n = Math.round(W / 0.3); for (var i = 0; i < n; i++) { var u0 = -W / 2 + W * i / n, u1 = -W / 2 + W * (i + 1) / n; K.box(K.m, u0, u1, 0.52, 0.53, I.fy0 - 0.02, I.fy0 + 0.1, i % 2 ? '#1a2a6a' : '#f4f4f8'); K.box(K.m, u0, u1, 0.52, 0.53, I.fy0 + 0.1, I.fy0 + 0.2, i % 2 ? '#f4f4f8' : '#1a2a6a'); } } };

  S.hosp = { W: 14, wall: '#e8ecf0', trim: '#c4121c', riser: '#b8bcc4', frame: '#8a929e', door: '#8a929e', doorK: 'glass2', doorW: 2.4, glow: [1, 1, 1], slim: 1, fy0: 3.3, fy1: 4.4,
    sign: { bg: { k: 'light', c: '#ffffff', e: '#c4121c', lw: 8 }, emb: 'cross', embC: '#d8101a', lines: [L('CUM CITY HOSPITAL', 'sans', 84, 'flat', '#c4121c', { shadow: false }), L('A&E   EMERGENCY', 'sans', 54, 'flat', '#1e2a4a', { shadow: false, lh: 1.25 })], glow: 1 },
    win: { bg: '#dce8ec', blinds: '#f0f4f6', items: false },
    canopy: { d: 3.2, c: '#f4f6f8', edge: '#c4121c', lights: 5, lc: '#ffffff', u0: -4, u1: 4, rods: false },
    extra: function (K, F, I) { [-3.7, 3.7].forEach(function (u) { K.tube(K.m, [[u, 0.03, I.fy0 + 1.2], [u, 3.05, I.fy0 + 0.02]], 0.03, '#8a929e'); }); } };
})();
