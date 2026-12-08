/* =====================================================================================================
   BATTLE LOADS: a 3D hover racer. You are Cumhead in a sperm-shaped hover pod, racing seven others of his kind
   down long, twisting, fleshy tunnels to reach the Almighty Egg. It plays like F-Zero or the pod races: no laps,
   one long run from the start to the end of the tunnel. The pods ride round the inside of the tunnel wall: steer
   left and right to go round it, and on a bend the pod slides to the outside unless you hold it in.
   - 25 levels, each longer than the last: the first takes about 2 minutes, the last about 10. Come in the top three
     to open the next one. The 25th ends at the Almighty Egg.
   - Item pods (the glowing orbs): Spermicide (homes in on the racer ahead), Triple Spermicide (three straight
     shots), Load Boost, a Condom (stops the next hit) and the Sticky Glob (left behind you).
   - The red chevrons on the wall are boost pads. The little cream drops fill your SPURT bar: hold B to spend it.
   - In the way: flesh folds, polyps, white blood cells that drift round the tunnel and, later, muscle rings that
     close round the tunnel and turn: get through the gap.
   - Online: up to 8 players (a five-letter room code), AI racers fill the empty places. The host runs the race.
   Controls: steer with the stick, the d-pad or A/D (arrows). A (Z, Space): use your item. B (X, Shift): SPURT.
   X (C): air brake (tighter turns). Pause: Start / Esc.
   ===================================================================================================== */
var W = 480, H = 270;
var SV = KIT.load('bl-save', null) || {};
if (!SV.best) SV.best = {}; if (!SV.place) SV.place = {}; if (!SV.open) SV.open = 1; if (!SV.ch) SV.ch = 'cumhead'; if (!SV.opt) SV.opt = {};
function persist() { KIT.save('bl-save', SV); }
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function wrapA(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fmtT(t) { if (!isFinite(t)) return '--:--.--'; var m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(2); }
function ord(n) { return n + (n % 10 === 1 && n % 100 !== 11 ? 'ST' : n % 10 === 2 && n % 100 !== 12 ? 'ND' : n % 10 === 3 && n % 100 !== 13 ? 'RD' : 'TH'); }

/* ---------- the racers: all droplets like Cumhead ---------- */
var RACERS = [
  { id: 'cumhead', n: 'Cumhead', head: '#f1e7d0', pod: '#c4121c', trim: '#12040a', glow: '#ff2630', st: [3, 3, 3, 3], face: 'cum', d: 'Our hero, on his way to the Egg. All-rounder.' },
  { id: 'spermaid', n: 'Spermaid', head: '#f4ece0', pod: '#3ab4c8', trim: '#f1e7d0', glow: '#ff6ab4', st: [2, 5, 4, 1], face: 'maid', hair: '#c4121c', d: 'Quick off the line, handles like a dream, gets shoved about.' },
  { id: 'blumhead', n: 'Blumhead', head: '#6a2a8a', pod: '#2a0a2a', trim: '#7aff3a', glow: '#c040ff', st: [5, 2, 3, 4], face: 'blum', crown: 1, big: 1.15, d: 'He wants the Egg for himself. Fast and heavy.' },
  { id: 'lab', n: 'Shithead Laboozie', head: '#7a4a22', pod: '#5a3010', trim: '#ff7a1a', glow: '#ffb040', st: [3, 3, 4, 3], face: 'lab', hat: 'sheriff', d: 'The Sheriff of Cum City, sunglasses on, in the tunnel.' },
  { id: 'greebo', n: 'Greebo', head: '#f1e7d0', pod: '#f1e7d0', trim: '#c8903a', glow: '#ffe36a', st: [4, 2, 2, 5], face: 'greebo', beard: '#c86a2a', hat: 'chef', d: 'Heavy as a cream pie. Hard to stop once he gets going.' },
  { id: 'jizzelle', n: 'Jizzelle', head: '#f4c6cc', pod: '#ff3aa0', trim: '#12040a', glow: '#ff7ab0', st: [3, 4, 4, 2], face: 'jizz', bow: '#ff2630', d: 'New in town. Lashes like spiders, drives like the devil.' },
  { id: 'bigwad', n: 'Big Wad', head: '#ddd0bc', pod: '#3a3a42', trim: '#ffe36a', glow: '#ffe36a', st: [5, 1, 2, 5], face: 'wad', mohawk: '#c4121c', big: 1.2, d: 'The biggest load in the tunnel. Turns like a fridge.' },
  { id: 'dribbles', n: 'Dribbles', head: '#f2cf9e', pod: '#3a8a2a', trim: '#ffe36a', glow: '#7aff6a', st: [2, 4, 5, 1], face: 'drib', goggles: 1, small: 1, big: 0.85, d: 'Tiny, twitchy, goggles on. Corners like nothing else.' }
];
var RC = {}; RACERS.forEach(function (r) { RC[r.id] = r; });

/* ---------- the 25 levels: a journey up to the Egg ---------- */
var LVN = ['The Shaft', 'Prostate Pass', 'The Vas Deferens', 'Seminal Straits', 'The Ejaculatory Duct', 'Urethra Express', 'Cervix Gate', 'The Mucus Maze', 'Crypt of the Cervix',
  'Uterine Underpass', 'The Endometrium', 'Fundus Falls', 'The Fallopian Run', 'Ampulla Alley', 'Isthmus Rapids', 'The Fimbriae', 'Antibody Ambush', 'Leucocyte Lanes', 'The Acid Wash',
  'The Pulsing Deep', 'Blumhead\'s Bypass', 'The Long Swim', 'The Last Stretch', 'The Zona Pellucida', 'The Almighty Egg'];
var THEMES = [ // fog, wall tint, vein glow, light colour
  { fog: [0.16, 0.03, 0.05], wall: [0.95, 0.55, 0.55], vein: '#ff3a50', lc: [1, 0.35, 0.4] },
  { fog: [0.18, 0.06, 0.12], wall: [1.0, 0.6, 0.75], vein: '#ff6ab4', lc: [1, 0.45, 0.7] },
  { fog: [0.1, 0.02, 0.06], wall: [0.8, 0.4, 0.55], vein: '#c040ff', lc: [0.8, 0.35, 1] },
  { fog: [0.14, 0.08, 0.04], wall: [0.95, 0.7, 0.5], vein: '#ffb040', lc: [1, 0.6, 0.3] },
  { fog: [0.06, 0.1, 0.08], wall: [0.7, 0.8, 0.6], vein: '#7aff6a', lc: [0.5, 1, 0.5] }
];
function levelInfo(i) { var t = 120 + 480 * i / 24; return { i: i, n: 'Level ' + (i + 1), name: LVN[i], len: Math.round(t * 105), th: THEMES[i % THEMES.length], twist: 0.0006 + i * 0.00012, bend: 0.006 + i * 0.0005, hz: 0.6 + i * 0.06, gates: i >= 3, cells: i >= 1, egg: i === 24, secs: t }; }

/* ---------- textures ---------- */
var PAINT = {
  white: function (p) { p.fill('#ffffff'); }, black: function (p) { p.fill('#000000'); }, glow: function (p) { p.fill('#ffffff'); },
  flesh: function (p) { p.fill('#b04050'); p.speck(['#9a3444', '#c25060', '#a83a4c', '#d06070', '#8a2a3a'], 420); for (var k = 0; k < 4; k++) { var x = Math.floor(p.rnd() * 32), y = 0; for (var j = 0; j < 34; j++) { p.px(x, y, '#6a1424'); p.px(x + 1, y, '#e07080'); y += 1; x += Math.round(p.rnd() * 2 - 1); } } for (var r = 0; r < 6; r++) p.rect(Math.floor(p.rnd() * 30), Math.floor(p.rnd() * 30), 2, 1, '#f0a0a8'); },
  flesh2: function (p) { p.fill('#9a3446'); p.speck(['#802a3a', '#b04456', '#6a1e2e', '#c25a6a'], 380); for (var y = 2; y < 32; y += 8) for (var x = 0; x < 32; x++) { if (Math.sin(x * 0.4 + y) > 0.2) p.px(x, y + Math.round(Math.sin(x * 0.5) * 1.5), '#5a1222'); } },
  ridge: function (p) { p.fill('#d07080'); p.speck(['#e090a0', '#b85868', '#f0b0b8'], 300); for (var y = 0; y < 32; y += 4) p.rect(0, y, 32, 1, '#a04050'); },
  cell: function (p) { p.fill('#f0ece8'); p.speck(['#e0d8e0', '#ffffff', '#d8d0e8'], 200); },
  egg: function (p) { p.fill('#ffe36a'); p.speck(['#fff6c0', '#ffd23a', '#f0c030'], 300); },
  pod: function (p) { p.fill('#ffffff'); p.speck(['#f4f4f4', '#e8e8e8'], 120); }
};
var HIPAINT = {
  chev: function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = 'rgba(255,40,50,1)'; for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(8, 56 - i * 18); g.lineTo(32, 40 - i * 18); g.lineTo(56, 56 - i * 18); g.lineTo(56, 64 - i * 18 - 0); g.lineTo(32, 48 - i * 18); g.lineTo(8, 64 - i * 18); g.fill(); } },
  orb: function (g) { g.clearRect(0, 0, 64, 64); var gr = g.createRadialGradient(28, 26, 2, 32, 32, 30); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#7adfff'); gr.addColorStop(0.8, '#3a6aff'); gr.addColorStop(1, 'rgba(40,60,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(32, 32, 30, 0, 6.283); g.fill(); g.fillStyle = '#12040a'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 32, 34); },
  drop: function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#f4f0e0'; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(52, 28, 52, 58, 32, 60); g.bezierCurveTo(12, 58, 12, 28, 32, 4); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(25, 36, 4, 8, 0.3, 0, 6.283); g.fill(); },
  glob: function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = '#c8ff5a'; for (var i = 0; i < 9; i++) { g.beginPath(); g.arc(32 + Math.cos(i * 0.7) * 14, 32 + Math.sin(i * 1.3) * 12, 10 + (i % 3) * 3, 0, 6.283); g.fill(); } g.fillStyle = '#eaffb0'; g.beginPath(); g.arc(26, 24, 5, 0, 6.283); g.fill(); },
  shot: function (g) { g.clearRect(0, 0, 64, 64); var gr = g.createRadialGradient(32, 32, 1, 32, 32, 30); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#9aff3a'); gr.addColorStop(1, 'rgba(60,255,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); },
  spark: function (g) { g.clearRect(0, 0, 64, 64); var gr = g.createRadialGradient(32, 32, 1, 32, 32, 30); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#ffd080'); gr.addColorStop(1, 'rgba(255,80,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); },
  halo: function (g) { g.clearRect(0, 0, 64, 64); var gr = g.createRadialGradient(32, 32, 4, 32, 32, 31); gr.addColorStop(0, 'rgba(255,240,200,0.9)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); },
  shield: function (g) { g.clearRect(0, 0, 64, 64); g.strokeStyle = 'rgba(255,180,220,0.9)'; g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 27, 0, 6.283); g.stroke(); g.fillStyle = 'rgba(255,150,200,0.18)'; g.beginPath(); g.arc(32, 32, 27, 0, 6.283); g.fill(); },
  finish: function (g) { for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#12040a' : '#f1e7d0'; g.fillRect(x * 8, y * 8, 8, 8); } }
};
// the faces: big cartoon eyes on the droplets
function faceP(o) { return function (g) { g.clearRect(0, 0, 64, 64); if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, 64, 64); }
  function eye(x, y, rx, ry) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.283); g.fill(); g.strokeStyle = '#12040a'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#12040a'; g.beginPath(); g.ellipse(x + rx * 0.2, y + ry * 0.15, rx * 0.5, ry * 0.55, 0, 0, 6.283); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + rx * 0.35, y - ry * 0.15, rx * 0.18, 0, 6.283); g.fill(); }
  if (o.shades) { g.fillStyle = '#12040a'; g.beginPath(); g.ellipse(21, 28, 11, 7, 0, 0, 6.283); g.ellipse(43, 28, 11, 7, 0, 0, 6.283); g.fill(); g.fillRect(28, 26, 8, 3); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(14, 24, 6, 2); g.fillRect(36, 24, 6, 2); }
  else { eye(21, 28, o.er || 9, o.ery || 11); eye(43, 28, o.er || 9, o.ery || 11); }
  if (o.brow) { g.strokeStyle = '#12040a'; g.lineWidth = 3; g.beginPath(); g.moveTo(11, 14); g.lineTo(28, 20); g.moveTo(53, 14); g.lineTo(36, 20); g.stroke(); }
  if (o.lash) { g.strokeStyle = '#12040a'; g.lineWidth = 2; [[13, 18], [17, 15], [22, 14], [42, 14], [47, 15], [51, 18]].forEach(function (q) { g.beginPath(); g.moveTo(q[0], q[1] + 4); g.lineTo(q[0] - (q[0] < 32 ? 3 : -3), q[1] - 2); g.stroke(); }); }
  if (o.goggles) { g.strokeStyle = '#3a3a42'; g.lineWidth = 4; g.beginPath(); g.arc(21, 28, 12, 0, 6.283); g.stroke(); g.beginPath(); g.arc(43, 28, 12, 0, 6.283); g.stroke(); g.fillStyle = 'rgba(120,220,255,0.25)'; g.beginPath(); g.arc(21, 28, 11, 0, 6.283); g.arc(43, 28, 11, 0, 6.283); g.fill(); }
  g.strokeStyle = '#12040a'; g.lineWidth = 2.5; g.beginPath(); if (o.grin) { g.moveTo(18, 46); g.quadraticCurveTo(32, 58, 46, 46); } else if (o.sneer) { g.moveTo(20, 50); g.lineTo(44, 46); } else { g.moveTo(20, 47); g.quadraticCurveTo(32, 55, 44, 47); } g.stroke();
  if (o.grin) { g.fillStyle = '#ffffff'; g.fillRect(24, 48, 16, 3); }
  if (o.beard) { g.fillStyle = o.beard; g.beginPath(); g.moveTo(8, 40); g.quadraticCurveTo(32, 76, 56, 40); g.quadraticCurveTo(32, 58, 8, 40); g.fill(); }
  if (o.lips) { g.fillStyle = '#ff2630'; g.beginPath(); g.ellipse(32, 49, 7, 3.5, 0, 0, 6.283); g.fill(); }
}; }
HIPAINT.f_cum = faceP({ grin: 1, bg: '#f1e7d0' }); HIPAINT.f_maid = faceP({ lash: 1, lips: 1, bg: '#f4ece0' }); HIPAINT.f_blum = faceP({ brow: 1, sneer: 1, er: 8, ery: 8, bg: '#6a2a8a' }); HIPAINT.f_lab = faceP({ shades: 1, grin: 1, bg: '#7a4a22' });
HIPAINT.f_greebo = faceP({ beard: '#c86a2a', bg: '#f1e7d0' });
/* update 243: Jizzelle, Big Wad and Dribbles have the faces from their Cum City Nights models, and every face is painted on
   its head's own colour and wrapped round the head (no flat patch on the front any more) */
var K0 = '#12040a';
function fEll(g, x, y, rx, ry, fill, line, lw) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.lineWidth = lw || 3; g.strokeStyle = line; g.stroke(); } }
function fLine(g, pts, w, col) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) { var p = pts[i]; if (p.length === 4) g.quadraticCurveTo(p[0], p[1], p[2], p[3]); else g.lineTo(p[0], p[1]); } g.lineWidth = w; g.strokeStyle = col || K0; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function fShape(g, pts, fill, line, lw) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) { var p = pts[i]; if (p.length === 4) g.quadraticCurveTo(p[0], p[1], p[2], p[3]); else g.lineTo(p[0], p[1]); } g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.lineWidth = lw || 3; g.strokeStyle = line; g.lineJoin = 'round'; g.stroke(); } }
function face2(fn, bg) { return function (g) { g.fillStyle = bg; g.fillRect(0, 0, 64, 64); g.save(); g.scale(0.5, 0.5); fn(g); g.restore(); }; }
var K = K0, JZ = '#f4c6cc', BW = '#ddd0bc', DB = '#f2cf9e';
function bigEye(g, x, y, rx, ry, px, py) { fEll(g, x, y, rx, ry, '#fffaf0', K, 5); fEll(g, x + px, y + py, rx * 0.66, ry * 0.66, K); g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(x + px, y + py); g.lineTo(x + px - rx * 0.6, y + py - ry * 0.45); g.lineTo(x + px - rx * 0.05, y + py - ry * 0.62); g.closePath(); g.fill(); }
function sweat(g, x, y, col, line) { g.globalAlpha = 0.6; fShape(g, [[x, y], [x - 6, y + 14, x, y + 20], [x + 6, y + 14, x, y]], col, line, 2); g.globalAlpha = 1; }
HIPAINT.f_jizz = face2(function (g) {
    g.globalAlpha = 0.85; fShape(g, [[28, 52], [44, 30, 62, 46], [50, 50, 28, 52]], '#ff86c4'); fShape(g, [[68, 44], [86, 28, 102, 48], [86, 46, 68, 44]], '#ff86c4'); g.globalAlpha = 1;
    bigEye(g, 46, 62, 14, 18, 4, 4); bigEye(g, 84, 60, 14, 18, 4, 4);
    [[32, 52, 22, 44], [30, 58, 20, 54], [33, 46, 26, 36]].forEach(function (l) { fLine(g, [[l[0], l[1]], [l[2], l[3]]], 3.2); });
    [[98, 50, 108, 42], [100, 56, 110, 52], [96, 44, 102, 34]].forEach(function (l) { fLine(g, [[l[0], l[1]], [l[2], l[3]]], 3.2); });
    fLine(g, [[34, 32], [46, 24, 58, 30]], 2.6); fLine(g, [[72, 28], [86, 22, 98, 30]], 2.6);
    fLine(g, [[50, 92], [66, 104, 86, 92]], 4.2); fLine(g, [[84, 88], [90, 90, 88, 96]], 3);
    fLine(g, [[104, 70], [113, 76, 106, 84]], 3.5);
    sweat(g, 20, 58, '#ffeef0', '#d89aa0');
    g.globalAlpha = 0.4; fEll(g, 30, 84, 9, 5, '#ff7aa0'); fEll(g, 100, 80, 9, 5, '#ff7aa0'); g.globalAlpha = 1;
    g.fillStyle = 'rgba(220,120,130,.55)'; [[24, 92], [30, 96], [22, 98]].forEach(function (d) { g.beginPath(); g.arc(d[0], d[1], 1.6, 0, 6.3); g.fill(); });
  }, JZ);
HIPAINT.f_wad = face2(function (g) {
    function eye(x, y, ang) { fEll(g, x, y, 13, 15, '#fffaf0', K, 4.5); fEll(g, x + 3, y + 4, 8, 10, K); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(x - 1, y, 2.6, 0, 6.3); g.fill();
      g.fillStyle = BW; g.beginPath(); g.moveTo(x - 18, y - 20); g.lineTo(x + 18, y - 20); g.lineTo(x + 18, y - 4 + ang); g.lineTo(x - 18, y - 4 - ang); g.closePath(); g.fill(); fLine(g, [[x - 14, y - 4 - ang * 0.8], [x + 14, y - 4 + ang * 0.8]], 4.5); }
    eye(46, 62, 6); eye(84, 62, -6);
    fShape(g, [[26, 34], [44, 36], [62, 50], [58, 54], [42, 44], [24, 40]], K); fShape(g, [[104, 34], [86, 36], [68, 50], [72, 54], [88, 44], [106, 40]], K);
    fLine(g, [[60, 30], [62, 40]], 2.4); fLine(g, [[68, 30], [66, 40]], 2.4); fLine(g, [[54, 26], [74, 26]], 2, '#a89a88');
    fLine(g, [[50, 98], [62, 90, 78, 96]], 4.6); fLine(g, [[48, 100], [44, 104]], 3); fLine(g, [[80, 97], [86, 100]], 3);
    fLine(g, [[106, 68], [116, 76, 108, 86]], 3.5); fLine(g, [[100, 92], [106, 98]], 2, '#a89a88');
    fLine(g, [[22, 76], [34, 88]], 2.6, '#6a4a40'); fLine(g, [[34, 76], [22, 88]], 2.6, '#6a4a40');
    sweat(g, 22, 46, '#f6f2ea', '#a89a88');
    g.fillStyle = 'rgba(90,70,60,.55)'; for (var i = 0; i < 26; i++) { var x = 40 + (i * 37) % 52, y = 104 + (i * 23) % 18; g.fillRect(x, y, 1.6, 1.6); }
    g.fillStyle = 'rgba(150,120,100,.35)'; [[30, 50], [98, 50], [40, 110], [90, 110], [70, 112]].forEach(function (d) { g.beginPath(); g.arc(d[0], d[1], 2, 0, 6.3); g.fill(); });
  }, BW);
HIPAINT.f_drib = face2(function (g) {
    bigEye(g, 46, 64, 14, 17, -5, 2); bigEye(g, 84, 62, 14, 17, -5, 2);
    fLine(g, [[30, 44], [44, 30, 60, 38]], 4); fLine(g, [[70, 42], [84, 38, 98, 42]], 4); fLine(g, [[62, 34], [66, 30]], 2);
    fLine(g, [[44, 94], [50, 88], [56, 94], [62, 88], [68, 94], [74, 88], [80, 94], [86, 90]], 4);
    fShape(g, [[54, 94], [52, 108, 61, 110], [70, 108, 68, 94]], '#ff8aa8', K, 3); fLine(g, [[61, 96], [61, 104]], 1.6, '#c44a6a');
    fLine(g, [[104, 70], [114, 76, 106, 84]], 3.5);
    sweat(g, 20, 54, '#fff4e4', '#c8a070');
    g.fillStyle = 'rgba(200,130,90,.6)'; [[26, 80], [32, 84], [24, 86], [100, 78]].forEach(function (d) { g.beginPath(); g.arc(d[0], d[1], 1.7, 0, 6.3); g.fill(); });
    g.globalAlpha = 0.35; fEll(g, 28, 84, 8, 5, '#e8906a'); fEll(g, 100, 82, 8, 5, '#e8906a'); g.globalAlpha = 1;
  }, DB);
HIPAINT.spiral = face2(function (g) { g.strokeStyle = '#10180a'; g.lineWidth = 7; [52, 34, 16].forEach(function (r) { g.beginPath(); g.arc(64, 64, r, 0, 6.3); g.stroke(); }); g.fillStyle = '#10180a'; g.beginPath(); g.arc(64, 64, 6, 0, 6.3); g.fill(); }, '#9aff2a');
var ATL = null, ATT = null;
function buildAtlas() { if (ATL) return; ATL = Atlas(91, 1024);
  Object.keys(PAINT).forEach(function (k) { ATL.add(k, PAINT[k], { flat: k === 'white' || k === 'black' || k === 'glow' || k === 'pod' }); });
  Object.keys(HIPAINT).forEach(function (k) { ATL.add(k, HIPAINT[k], { hi: true, flat: true, soft: /orb|shot|spark|halo|shield|glob|drop/.test(k) }); });
  ATT = R3.texture(ATL.canvas, true); }
function TL(n) { return ATL.tile(n); }
var UV1 = [0, 1, 1, 1, 1, 0, 0, 0];

/* ---------- small vector helpers ---------- */
function v3(x, y, z) { return [x, y, z]; } function vadd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function vsc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
function vdot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function vcross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vnorm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
// a model matrix from a position and three axes (right, up, forward), uniform scale
function basisM(p, r, u, f, sc) { sc = sc || 1; var m = new Float32Array(16); m[0] = r[0] * sc; m[1] = r[1] * sc; m[2] = r[2] * sc; m[4] = u[0] * sc; m[5] = u[1] * sc; m[6] = u[2] * sc; m[8] = f[0] * sc; m[9] = f[1] * sc; m[10] = f[2] * sc; m[12] = p[0]; m[13] = p[1]; m[14] = p[2]; m[15] = 1; return m; }
var MMul = function (a, b) { return R3.mul(a, b); };

/* ---------- mesh builders ---------- */
function lcol(c, k) { var a = rgb01(c); k = k || 1; return [a[0] * 0.5 * k, a[1] * 0.5 * k, a[2] * 0.5 * k]; }
function ellM(m, cx, cy, cz, rx, ry, rz, col, T, seg, rings, g) { seg = seg || 10; rings = rings || 6; T = T || TL('white'); var C = lcol(col);
  for (var i = 0; i < rings; i++) for (var j = 0; j < seg; j++) { var a0 = i / rings * Math.PI, a1 = (i + 1) / rings * Math.PI, b0 = j / seg * 6.2832, b1 = (j + 1) / seg * 6.2832;
    function P(a, b) { return [cx + rx * Math.sin(a) * Math.cos(b), cy + ry * Math.cos(a), cz + rz * Math.sin(a) * Math.sin(b)]; } function N(a, b) { return vnorm([Math.sin(a) * Math.cos(b) / rx, Math.cos(a) / ry, Math.sin(a) * Math.sin(b) / rz]); }
    m.quadN([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], UV1, T, C, [N(a0, b0), N(a1, b0), N(a1, b1), N(a0, b1)], g); } }
/* a droplet head: the face wrapped on the front, the top rising into the tip and curling over (update 243) */
function ellF(m, cx, cy, cz, rx, ry, rz, col, face, tip, curl, seg, rings) { var C = lcol(col), T = TL('white'), F = face ? TL(face) : null, TB = 0.75;
  function V(a, b) { var nx = Math.sin(a) * Math.sin(b), nz = Math.cos(a) * Math.sin(b), ny = Math.cos(b), u = b < TB ? (TB - b) / TB : 0, sq = 1 - 0.35 * u * u; return { p: [cx + nx * rx * sq - curl * u * u * u, cy + ny * ry + u * TB * tip * (1 + 0.25 * u), cz + nz * rz * sq], n: vnorm([nx - u * u * 0.8 * (curl ? 1 : 0), ny, nz]), nx: nx, ny: ny, nz: nz }; }
  function bAt(r) { var t = r / rings; return t < 0.5 ? Math.pow(t / 0.5, 1.6) * 0.5 * Math.PI : t * Math.PI; }
  for (var r = 0; r < rings; r++) for (var i = 0; i < seg; i++) { var q = [V(i / seg * 6.2832, bAt(r)), V((i + 1) / seg * 6.2832, bAt(r)), V((i + 1) / seg * 6.2832, bAt(r + 1)), V(i / seg * 6.2832, bAt(r + 1))], mz = (q[0].nz + q[1].nz + q[2].nz + q[3].nz) / 4;
    if (F && mz > 0.22) { var uv = []; q.forEach(function (v) { uv.push(Math.max(0.01, Math.min(0.99, 0.5 + v.nx * 0.5 / 0.82)), Math.max(0.01, Math.min(0.99, 0.5 - v.ny * 0.5 / 0.82 + 0.02))); }); m.quadN(q.map(function (v) { return v.p; }), uv, F, [0.5, 0.5, 0.5], q.map(function (v) { return v.n; })); }
    else m.quadN(q.map(function (v) { return v.p; }), UV1, T, C, q.map(function (v) { return v.n; })); } }
function tubM(m, a, b, r0, r1, col, seg, cap, g) { seg = seg || 8; var C = lcol(col), T = TL('white'), d = vnorm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), up = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = vnorm(vcross(d, up)), v = vcross(d, u);
  for (var j = 0; j < seg; j++) { var t0 = j / seg * 6.2832, t1 = (j + 1) / seg * 6.2832, n0 = vadd(vsc(u, Math.cos(t0)), vsc(v, Math.sin(t0))), n1 = vadd(vsc(u, Math.cos(t1)), vsc(v, Math.sin(t1)));
    m.quadN([vadd(a, vsc(n0, r0)), vadd(b, vsc(n0, r1)), vadd(b, vsc(n1, r1)), vadd(a, vsc(n1, r0))], UV1, T, C, [n0, n0, n1, n1], g);
    if (cap) m.tri(b, vadd(b, vsc(n1, r1)), vadd(b, vsc(n0, r1)), [0, 0, 0, 0, 0, 0], T, C, d, g); } }
function boxM(m, x0, y0, z0, x1, y1, z1, col, g) { var C = lcol(col), T = TL('white');
  m.quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], UV1, T, C, [0, 1, 0], g); m.quad([x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0], UV1, T, C, [0, -1, 0], g);
  m.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], UV1, T, C, [0, 0, 1], g); m.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], UV1, T, C, [0, 0, -1], g);
  m.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], UV1, T, C, [1, 0, 0], g); m.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], UV1, T, C, [-1, 0, 0], g); }

/* the pod and its driver, in model space: forward +z, up +y. One mesh per racer (the tail is drawn apart, it swims) */
var PODM = {}, TAILM = {};
function podMesh(r) { if (PODM[r.id]) return PODM[r.id]; var m = new R3.Mesh(), g = new R3.Mesh(), b = r.big || 1;
  ellM(m, 0, 0.0, 0.2, 0.92, 0.5, 1.5, r.pod, null, 16, 9); // the hull: a sperm's head, long and round
  ellM(m, 0, -0.06, 0.2, 0.95, 0.26, 1.53, r.trim, null, 16, 4); // the belly band
  tubM(m, [0, 0.02, 1.45], [0, 0.04, 2.15], 0.42, 0.05, r.trim, 12, 1); ellM(g, 0, 0.05, 2.12, 0.09, 0.09, 0.09, r.glow, null, 8, 4, 1); // the nose and its light
  [-1, 1].forEach(function (sd) { var x = sd * 1.2; tubM(m, [x, -0.02, -1.0], [x, -0.02, 0.95], 0.3, 0.24, r.trim, 12, 0); ellM(m, x, -0.02, 0.95, 0.24, 0.24, 0.12, '#12040a', null, 10, 4); ellM(g, x, -0.02, 1.0, 0.17, 0.17, 0.06, r.glow, null, 10, 4, 1); // the engines
    tubM(g, [x, -0.02, -1.15], [x, -0.02, -1.0], 0.22, 0.3, r.glow, 12, 0, 1); boxM(m, sd * 0.55, -0.12, -0.45, sd * 1.05, -0.02, 0.45, r.pod); boxM(m, x - 0.04, 0.2, -0.9, x + 0.04, 0.55, -0.4, r.pod); }); // struts and fins
  ellM(m, 0, 0.36, -0.25, 0.5, 0.18, 0.6, '#12040a', null, 10, 4); // the cockpit rim
  boxM(m, -0.03, 0.35, -1.3, 0.03, 0.85, -0.7, r.trim); // the tail fin
  // the driver: a droplet head poking out of the cockpit
  var hy = 0.5, hs = 0.6 * b, H = r.head;
  ellF(m, 0, hy + hs * 0.65, -0.1, hs, hs * 0.95, hs, H, 'f_' + r.face, hs * 0.95, hs * 0.4, 16, 16);
  if (r.hair) { ellM(m, 0, hy + hs * 1.05, -0.2, hs * 1.08, hs * 0.7, hs * 1.05, r.hair, null, 10, 5); tubM(m, [0, hy + hs * 1.0, -0.2 - hs], [0, hy + 0.1, -0.2 - hs * 1.6], hs * 0.5, hs * 0.2, r.hair, 8); }
  if (r.crown) { tubM(m, [0, hy + hs * 1.45, -0.12], [0, hy + hs * 1.75, -0.12], hs * 0.55, hs * 0.55, '#ffe36a', 8); for (var k = 0; k < 5; k++) { var a = k / 5 * 6.283; tubM(m, [Math.sin(a) * hs * 0.5, hy + hs * 1.75, -0.12 + Math.cos(a) * hs * 0.5], [Math.sin(a) * hs * 0.5, hy + hs * 2.05, -0.12 + Math.cos(a) * hs * 0.5], 0.06, 0.005, '#ffe36a', 4); } [[0.4, 0.5], [-0.5, 0.9], [0.2, 1.1]].forEach(function (q) { ellM(m, q[0] * hs, hy + hs * q[1], -0.1 + hs * 0.78, hs * 0.12, hs * 0.12, hs * 0.12, '#7aff3a', null, 6, 3); }); }
  if (r.hat === 'sheriff') { ellM(m, 0, hy + hs * 1.55, -0.12, hs * 1.4, hs * 0.12, hs * 1.3, '#3a2010', null, 12, 3); ellM(m, 0, hy + hs * 1.75, -0.12, hs * 0.65, hs * 0.38, hs * 0.65, '#3a2010', null, 10, 4); ellM(g, 0, hy + hs * 1.45, -0.1 + hs * 0.7, hs * 0.14, hs * 0.14, hs * 0.04, '#ffe36a', null, 6, 3, 1); }
  if (r.hat === 'chef') { tubM(m, [0, hy + hs * 1.45, -0.12], [0, hy + hs * 1.95, -0.12], hs * 0.5, hs * 0.55, '#ffffff', 10); ellM(m, 0, hy + hs * 2.05, -0.12, hs * 0.75, hs * 0.35, hs * 0.75, '#ffffff', null, 10, 4); }
  var hc = [0, hy + hs * 0.65, -0.1];
  if (r.bow) { var kn = [hc[0] - hs * 0.72, hc[1] + hs * 0.62, hc[2] + hs * 0.3]; ellM(m, kn[0], kn[1], kn[2], hs * 0.14, hs * 0.14, hs * 0.12, r.bow, null, 8, 4); tubM(m, kn, [kn[0] - hs * 0.25, kn[1] + hs * 0.38, kn[2]], hs * 0.1, hs * 0.22, r.bow, 9, 1); tubM(m, kn, [kn[0] - hs * 0.42, kn[1] - hs * 0.05, kn[2] - hs * 0.05], hs * 0.1, hs * 0.2, r.bow, 9, 1);
    [-1, 1].forEach(function (sd) { for (var k = 0; k < 10; k++) { var a0 = k / 10 * 6.283, a1 = (k + 1) / 10 * 6.283, c = [sd * hs * 0.97, hc[1] - hs * 0.55, hc[2] + hs * 0.05]; tubM(m, [c[0], c[1] + Math.cos(a0) * hs * 0.15, c[2] + Math.sin(a0) * hs * 0.15], [c[0], c[1] + Math.cos(a1) * hs * 0.15, c[2] + Math.sin(a1) * hs * 0.15], hs * 0.025, hs * 0.025, '#cfd0d8', 5); } }); }
  if (r.id === 'bigwad') { tubM(m, [hc[0] + hs * 0.3, hc[1] - hs * 0.45, hc[2] + hs * 0.88], [hc[0] + hs * 0.8, hc[1] - hs * 0.55, hc[2] + hs * 1.0], hs * 0.04, hs * 0.04, '#f6f2ea', 6, 1); ellM(g, hc[0] + hs * 0.82, hc[1] - hs * 0.55, hc[2] + hs * 1.0, hs * 0.04, hs * 0.04, hs * 0.04, '#ff5a20', null, 6, 3, 1); }
  if (r.mohawk) for (var q = 0; q < 18; q++) { var tq = q / 17, ang = 0.8 - tq * 2.35, bb = Math.abs(ang), uu = bb < 0.75 ? (0.75 - bb) / 0.75 : 0, px = -hs * 0.4 * uu * uu * uu, py = hc[1] + Math.cos(bb) * hs * 0.95 + uu * 0.75 * hs * 0.95 * (1 + 0.25 * uu), pz = hc[2] + Math.sin(ang) * hs * (1 - 0.35 * uu * uu), ln = hs * (0.3 + Math.sin(Math.min(1, tq * 1.4) * Math.PI) * 0.45);
    [-1, 0, 1].forEach(function (sd) { var d = vnorm([sd * 0.35, Math.cos(ang) + 0.25, Math.sin(ang) * (ang < 0 ? 1.2 : 0.8) - 0.2]); tubM(m, [px + sd * hs * 0.06, py - hs * 0.05, pz], [px + sd * hs * 0.06 + d[0] * ln, py + d[1] * ln, pz + d[2] * ln], hs * (sd ? 0.06 : 0.085), 0.005, (q + sd) % 3 ? r.mohawk : '#a00c16', 6); }); }
  if (r.goggles) { var gy = hc[1] + hs * 0.42; for (var k2 = 0; k2 < 24; k2++) { var b0 = k2 / 24 * 6.283, b1 = (k2 + 1) / 24 * 6.283, kk = 0.92; tubM(m, [Math.sin(b0) * hs * kk + hc[0], gy + Math.cos(b0) * hs * 0.12, Math.cos(b0) * hs * kk + hc[2]], [Math.sin(b1) * hs * kk + hc[0], gy + Math.cos(b1) * hs * 0.12, Math.cos(b1) * hs * kk + hc[2]], hs * 0.07, hs * 0.07, '#1a1a1c', 5); }
    [-1, 1].forEach(function (sd) { var c = [sd * hs * 0.37, gy + hs * 0.2, hc[2] + hs * 0.78], n = vnorm([sd * 0.35, 0.4, 1]), e = vadd(c, vsc(n, hs * 0.22)); tubM(m, c, e, hs * 0.3, hs * 0.33, '#3c3c44', 14); var u = vnorm(vcross([0, 1, 0], n)), v = vcross(n, u), F2 = TL('spiral');
      for (var k3 = 0; k3 < 14; k3++) { var a0 = k3 / 14 * 6.283, a1 = (k3 + 1) / 14 * 6.283, R2 = hs * 0.27; m.tri(vadd(e, vsc(n, 0.005)), vadd(vadd(e, vsc(u, Math.cos(a1) * R2)), vsc(v, Math.sin(a1) * R2)), vadd(vadd(e, vsc(u, Math.cos(a0) * R2)), vsc(v, Math.sin(a0) * R2)), [0.5, 0.5, 0.5 + Math.cos(a1) * 0.5, 0.5 - Math.sin(a1) * 0.5, 0.5 + Math.cos(a0) * 0.5, 0.5 - Math.sin(a0) * 0.5], F2, [0.5, 0.5, 0.5], n);
        tubM(m, vadd(vadd(e, vsc(u, Math.cos(a0) * hs * 0.31)), vsc(v, Math.sin(a0) * hs * 0.31)), vadd(vadd(e, vsc(u, Math.cos(a1) * hs * 0.31)), vsc(v, Math.sin(a1) * hs * 0.31)), hs * 0.05, hs * 0.05, '#4a4a52', 5); } }); }
  PODM[r.id] = { m: m.upload(), g: g.upload() };
  var t = new R3.Mesh(); tubM(t, [0, 0, 0], [0, 0, -1], 0.16, 0.13, r.pod, 8); TAILM[r.id] = t.upload(); return PODM[r.id]; }

/* ---------- the tunnel: a winding centre line, its frames and its radius ---------- */
var DS = 3, TR = null;
function makeTrack(lv, seed) { var L = levelInfo(lv), n = Math.ceil(L.len / DS) + 60, rnd = srand(seed || (lv * 7919 + 13)), cx = new Float32Array(n), cy = new Float32Array(n), cz = new Float32Array(n),
    T = new Float32Array(n * 3), N = new Float32Array(n * 3), B = new Float32Array(n * 3), K = new Float32Array(n * 3), R = new Float32Array(n);
  var yaw = 0, pitch = 0, yr = 0, pr = 0, tyr = 0, tpr = 0, nextC = 0, x = 0, y = 0, z = 0, rcur = 12, rt = 12, nextR = 0;
  for (var i = 0; i < n; i++) {
    if (i >= nextC) { nextC = i + 30 + Math.floor(rnd() * 70); var bend = L.bend * (i < 40 ? 0.2 : 1); tyr = (rnd() * 2 - 1) * bend; tpr = clamp((rnd() * 2 - 1) * bend * 0.8 - pitch * 0.01, -bend, bend); if (rnd() < 0.18) tyr *= 0.1; }
    if (i >= nextR) { nextR = i + 40 + Math.floor(rnd() * 80); rt = rnd() < 0.15 && lv > 0 ? 8 : 10.5 + rnd() * 4; }
    yr += (tyr - yr) * 0.04; pr += (tpr - pr) * 0.04; yaw += yr * DS; pitch = clamp(pitch + pr * DS, -0.6, 0.6); rcur += (rt - rcur) * 0.03;
    var dx = Math.sin(yaw) * Math.cos(pitch), dy = Math.sin(pitch), dz = Math.cos(yaw) * Math.cos(pitch);
    cx[i] = x; cy[i] = y; cz[i] = z; T[i * 3] = dx; T[i * 3 + 1] = dy; T[i * 3 + 2] = dz; R[i] = rcur; x += dx * DS; y += dy * DS; z += dz * DS; }
  // frames: carried along the line without spin (parallel transport), then twisted round it slowly
  var nx = 0, ny = 1, nz = 0, roll = 0;
  for (i = 0; i < n; i++) { var tx = T[i * 3], ty = T[i * 3 + 1], tz = T[i * 3 + 2], d = nx * tx + ny * ty + nz * tz; nx -= tx * d; ny -= ty * d; nz -= tz * d; var l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    var bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx; roll += L.twist * DS * Math.sin(i * 0.004 + seed % 7);
    var c = Math.cos(roll), s = Math.sin(roll); N[i * 3] = nx * c + bx * s; N[i * 3 + 1] = ny * c + by * s; N[i * 3 + 2] = nz * c + bz * s; B[i * 3] = -nx * s + bx * c; B[i * 3 + 1] = -ny * s + by * c; B[i * 3 + 2] = -nz * s + bz * c; }
  for (i = 1; i < n - 1; i++) for (var k = 0; k < 3; k++) K[i * 3 + k] = (T[(i + 1) * 3 + k] - T[(i - 1) * 3 + k]) / (2 * DS);
  var tr = { L: L, lv: lv, n: n, len: L.len, cx: cx, cy: cy, cz: cz, T: T, N: N, B: B, K: K, R: R, seed: seed, chunks: {}, hz: [], pods: [], drops: [] };
  hazards(tr, rnd); return tr; }
// where things are: s (distance along) and a (angle round the tunnel)
function fr(tr, s) { var f = clamp(s / DS, 0, tr.n - 1.001), i = Math.floor(f), u = f - i, j = i + 1; function g(A, k) { return A[i * 3 + k] * (1 - u) + A[j * 3 + k] * u; }
  return { c: [tr.cx[i] * (1 - u) + tr.cx[j] * u, tr.cy[i] * (1 - u) + tr.cy[j] * u, tr.cz[i] * (1 - u) + tr.cz[j] * u], t: [g(tr.T, 0), g(tr.T, 1), g(tr.T, 2)], n: [g(tr.N, 0), g(tr.N, 1), g(tr.N, 2)], b: [g(tr.B, 0), g(tr.B, 1), g(tr.B, 2)], k: [g(tr.K, 0), g(tr.K, 1), g(tr.K, 2)], r: tr.R[i] * (1 - u) + tr.R[j] * u }; }
function dirA(F, a) { return [F.n[0] * Math.cos(a) + F.b[0] * Math.sin(a), F.n[1] * Math.cos(a) + F.b[1] * Math.sin(a), F.n[2] * Math.cos(a) + F.b[2] * Math.sin(a)]; }
function tanA(F, a) { return [-F.n[0] * Math.sin(a) + F.b[0] * Math.cos(a), -F.n[1] * Math.sin(a) + F.b[1] * Math.cos(a), -F.n[2] * Math.sin(a) + F.b[2] * Math.cos(a)]; }
function posA(F, a, h) { var d = dirA(F, a), r = F.r - (h || 0); return [F.c[0] + d[0] * r, F.c[1] + d[1] * r, F.c[2] + d[2] * r]; }
// what lies in the tunnel
function hazards(tr, rnd) { var L = tr.L, s = 260, id = 0;
  while (s < tr.len - 200) { var gap = (70 + rnd() * 90) / L.hz, k = rnd();
    if (k < 0.34) tr.hz.push({ id: id++, k: 'ridge', s: s, a: rnd() * 6.283, w: 0.7 + rnd() * (0.6 + L.i * 0.04), h: 1.3 });
    else if (k < 0.56) { var a0 = rnd() * 6.283; for (var q = 0; q < 1 + Math.floor(rnd() * 3); q++) tr.hz.push({ id: id++, k: 'polyp', s: s + q * 9, a: a0 + q * 0.5, w: 0.22, h: 1.8 }); }
    else if (k < 0.72 && L.cells) tr.hz.push({ id: id++, k: 'cell', s: s, a: rnd() * 6.283, w: 0.3, h: 2.2, sp: (rnd() < 0.5 ? -1 : 1) * (0.3 + rnd() * 0.5) });
    else if (k < 0.82 && L.gates) tr.hz.push({ id: id++, k: 'gate', s: s, a: rnd() * 6.283, w: 6.283 - (1.4 - Math.min(0.5, L.i * 0.02)), gap: 1.4 - Math.min(0.5, L.i * 0.02), sp: (rnd() < 0.5 ? -1 : 1) * (0.15 + rnd() * 0.25), h: 2.4 });
    else tr.hz.push({ id: id++, k: 'boost', s: s, a: rnd() * 6.283, w: 0.5, h: 0 });
    s += gap; }
  for (s = 180; s < tr.len - 150; s += 320 + rnd() * 160) { var a1 = rnd() * 6.283; for (var p = -2; p <= 2; p++) tr.pods.push({ s: s, a: a1 + p * 0.9, t: 0 }); }
  for (s = 120; s < tr.len - 100; s += 90 + rnd() * 120) { var a2 = rnd() * 6.283, da = (rnd() - 0.5) * 0.08; for (var q2 = 0; q2 < 6; q2++) tr.drops.push({ s: s + q2 * 5, a: a2 + q2 * da, got: {} }); }
  tr.hz.sort(function (x, y) { return x.s - y.s; }); }
function hzAngle(h, t) { return h.k === 'cell' || h.k === 'gate' ? h.a + h.sp * t : h.a; }

/* the tunnel's mesh, built in 120 m pieces as you get near (the ridges, polyps and boost pads are part of it) */
var SEG = 22, CH = 40;
function chunk(tr, ci) { if (tr.chunks[ci]) return tr.chunks[ci]; var m = new R3.Mesh(), g = new R3.Mesh(), i0 = ci * CH, i1 = Math.min(tr.n - 1, i0 + CH), th = tr.L.th, Tf = TL('flesh'), Tf2 = TL('flesh2');
  function P(i, j) { var a = j / SEG * 6.2832, nx = tr.N[i * 3] * Math.cos(a) + tr.B[i * 3] * Math.sin(a), ny = tr.N[i * 3 + 1] * Math.cos(a) + tr.B[i * 3 + 1] * Math.sin(a), nz = tr.N[i * 3 + 2] * Math.cos(a) + tr.B[i * 3 + 2] * Math.sin(a), r = tr.R[i] * (1 + 0.07 * (1 + Math.sin(a * 3 + i * 0.09)) * 0.5 + 0.05 * (1 + Math.sin(i * 0.23 + a * 5)) * 0.5); return { p: [tr.cx[i] + nx * r, tr.cy[i] + ny * r, tr.cz[i] + nz * r], n: [-nx, -ny, -nz], sh: 0.75 + 0.25 * Math.sin(a * 3 + i * 0.09) }; }
  for (var i = i0; i < i1; i++) for (var j = 0; j < SEG; j++) { var a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1), k = (a.sh + c.sh) * 0.5, col = [th.wall[0] * 0.5 * k, th.wall[1] * 0.5 * k, th.wall[2] * 0.5 * k];
    m.quadN([a.p, b.p, c.p, d.p], [j * 0.5, i * 0.5, j * 0.5, (i + 1) * 0.5, (j + 1) * 0.5, (i + 1) * 0.5, (j + 1) * 0.5, i * 0.5], ((Math.floor(i / 3) + j) % 7 === 0) ? Tf2 : Tf, col, [a.n, b.n, c.n, d.n]); }
  // the veins that glow (a ring of light every so often)
  for (i = i0; i < i1; i++) if (i % 23 === 0) for (j = 0; j < SEG; j++) { var e = P(i, j), f = P(i, j + 1); var o = vsc(e.n, 0.08), o2 = vsc(f.n, 0.08); g.quad(vadd(e.p, o), vadd(f.p, o2), vadd(vadd(f.p, o2), vsc(vnorm([tr.T[i * 3], tr.T[i * 3 + 1], tr.T[i * 3 + 2]]), 0.3)), vadd(vadd(e.p, o), vsc(vnorm([tr.T[i * 3], tr.T[i * 3 + 1], tr.T[i * 3 + 2]]), 0.3)), UV1, TL('glow'), lcol(th.vein, 0.9), e.n, 1); }
  // the hazards that never move
  var s0 = i0 * DS, s1 = i1 * DS;
  tr.hz.forEach(function (h) { if (h.s < s0 || h.s >= s1) return; var F = fr(tr, h.s);
    if (h.k === 'ridge') { var n = Math.max(3, Math.round(h.w / 0.12)); for (var q = 0; q < n; q++) { var a0 = h.a + (q / n - 0.5) * h.w, a1 = h.a + ((q + 1) / n - 0.5) * h.w, bump = function (aa, ds) { var u = Math.abs((aa - h.a) / (h.w / 2)), hh = h.h * Math.sqrt(Math.max(0, 1 - u * u)) * Math.cos(ds / 2.4 * 1.5708); var F2 = fr(tr, h.s + ds); return posA(F2, aa, hh); };
        for (var dsI = 0; dsI < 4; dsI++) { var d0 = -2.4 + dsI * 1.2, d1 = d0 + 1.2; m.quad(bump(a0, d0), bump(a1, d0), bump(a1, d1), bump(a0, d1), UV1, TL('ridge'), lcol('#e07080'), vsc(dirA(F, (a0 + a1) / 2), -1)); } } }
    else if (h.k === 'polyp') { var c = posA(F, h.a, 0.9), up = vsc(dirA(F, h.a), -1), lm = new R3.Mesh(); ellM(lm, 0, 0, 0, 1.0, 1.1, 1.0, '#d86878', TL('ridge'), 10, 6); ellM(lm, 0, 0.8, 0, 0.6, 0.6, 0.6, '#f090a0', TL('ridge'), 8, 4);
      var Mx = basisM(c, vcross(up, F.t), up, F.t, 1); for (var v = 0; v < lm.a.length; v += 16) { var x = lm.a[v], y = lm.a[v + 1], z = lm.a[v + 2], X = Mx[0] * x + Mx[4] * y + Mx[8] * z + Mx[12], Y = Mx[1] * x + Mx[5] * y + Mx[9] * z + Mx[13], Z = Mx[2] * x + Mx[6] * y + Mx[10] * z + Mx[14], nx2 = lm.a[v + 12], ny2 = lm.a[v + 13], nz2 = lm.a[v + 14];
        m.a.push(X, Y, Z, lm.a[v + 3], lm.a[v + 4], lm.a[v + 5], lm.a[v + 6], lm.a[v + 7], lm.a[v + 8], lm.a[v + 9], lm.a[v + 10], lm.a[v + 11], Mx[0] * nx2 + Mx[4] * ny2 + Mx[8] * nz2, Mx[1] * nx2 + Mx[5] * ny2 + Mx[9] * nz2, Mx[2] * nx2 + Mx[6] * ny2 + Mx[10] * nz2, lm.a[v + 15]); m.n++; } }
    else if (h.k === 'boost') { var bw = 1.6; for (var bq = 0; bq < 3; bq++) { var Fa = fr(tr, h.s + bq * 3), A = posA(Fa, h.a - 0.12, 0.06), Bp = posA(Fa, h.a + 0.12, 0.06), Fb = fr(tr, h.s + bq * 3 + 2.6), Cp = posA(Fb, h.a + 0.12, 0.06), Dp = posA(Fb, h.a - 0.12, 0.06); g.quad(A, Bp, Cp, Dp, [0, 1, 1, 1, 1, 0, 0, 0], TL('chev'), [0.5, 0.5, 0.5], vsc(dirA(Fa, h.a), -1), 1); } }
  });
  // the end of the tunnel: a ring of chequers, and on the last level, the Egg
  if (i1 >= tr.n - 1 - 60 && i0 <= Math.floor(tr.len / DS) && Math.floor(tr.len / DS) < i1) { var Fe = fr(tr, tr.len); for (j = 0; j < SEG; j++) { var a0e = j / SEG * 6.283, a1e = (j + 1) / SEG * 6.283; g.quad(posA(Fe, a0e, 0.1), posA(Fe, a1e, 0.1), posA(fr(tr, tr.len + 3), a1e, 0.1), posA(fr(tr, tr.len + 3), a0e, 0.1), UV1, TL('finish'), [0.5, 0.5, 0.5], vsc(dirA(Fe, a0e), -1), 0.8); } }
  var ch = { m: m.n ? m.upload() : null, g: g.n ? g.upload() : null }; tr.chunks[ci] = ch; return ch; }
function freeChunks(tr, keep) { Object.keys(tr.chunks).forEach(function (k) { if (keep[k]) return; var c = tr.chunks[k]; if (c.m) c.m.free(); if (c.g) c.g.free(); delete tr.chunks[k]; }); }

/* ---------- items ---------- */
var ITEMS = {
  shot: { n: 'Spermicide', d: 'Homes in on the racer ahead and spins them out.' },
  shot3: { n: 'Triple Spermicide', d: 'Three shots straight ahead, one per press.' },
  boost: { n: 'Load Boost', d: 'A big push of speed.' },
  condom: { n: 'Condom', d: 'Stops the next thing that hits you.' },
  glob: { n: 'Sticky Glob', d: 'Leave it behind you. It sticks whoever drives into it.' }
};
function rollItem(place, n) { var k = place / Math.max(1, n - 1), r = Math.random(); if (k > 0.6) return r < 0.35 ? 'boost' : r < 0.7 ? 'shot' : r < 0.85 ? 'shot3' : 'condom'; if (k > 0.25) return r < 0.3 ? 'shot' : r < 0.5 ? 'boost' : r < 0.65 ? 'shot3' : r < 0.82 ? 'glob' : 'condom'; return r < 0.4 ? 'glob' : r < 0.65 ? 'condom' : r < 0.85 ? 'shot' : 'boost'; }

/* ---------- the race ---------- */
var RACE = null, G = { t: 0, mode: 'title' }, P = null;
function newCraft(r, i, human) { var st = r.st; return { r: r, i: i, human: human, s: 6 + Math.floor(i / 2) * -7 + 0, a: (i % 2 ? 0.35 : -0.35) + Math.PI, v: 0, lv: 0, sp: 0, boost: 0.5, item: null, n3: 0, shield: 0, spin: 0, sticky: 0, bump: 0, kick: 0, done: false, ft: 0, place: i + 1, ai: !human, plan: { t: 0, a: 0 }, hit: {}, vmax: 90 + st[0] * 3.2, acc: 16 + st[1] * 4, turn: 15 + st[2] * 2.2, wt: st[3], tail: 0, sk: 0.94 + Math.random() * 0.05, spurt: 0, use: 0 }; }
function startRace(o) { // o: { lv, seed, grid: [racer ids], humans: {idx: name}, me: idx, net }
  buildAtlas(); if (TR) freeChunks(TR, {}); TR = makeTrack(o.lv, o.seed || (o.lv * 7919 + 13)); var L = TR.L;
  var grid = o.grid || [SV.ch].concat(RACERS.map(function (r) { return r.id; }).filter(function (id) { return id !== SV.ch; })).slice(0, 8);
  var cs = grid.map(function (id, i) { var c = newCraft(RC[id] || RACERS[0], i, o.humans ? !!o.humans[i] : i === (o.me || 0)); c.name = o.humans && o.humans[i] ? o.humans[i] : c.r.n; c.s = 8 + (grid.length - 1 - i) * 0 + Math.floor((grid.length - i) / 2) * 6; c.a = Math.PI + (i % 2 ? 0.35 : -0.35); return c; });
  // the back of the grid starts further back
  cs.forEach(function (c, i) { c.s = 30 - Math.floor(i / 2) * 7; c.sk = 0.9 + o.lv * 0.0035 + Math.random() * 0.06; });
  RACE = { L: L, lv: o.lv, cs: cs, me: o.me || 0, t: -4.2, proj: [], fx: [], net: o.net || null, over: false, msg: [], humans: o.humans || null };
  P = cs[RACE.me]; P.ai = false; G.mode = 'race'; G.t = 0; KIT.closeMenu(); music.play('blrace'); engineOn(true); sfx.play('blip'); }
function placeSort() { var cs = RACE.cs.slice().sort(function (a, b) { if (a.done && b.done) return a.ft - b.ft; if (a.done) return -1; if (b.done) return 1; return b.s - a.s; }); cs.forEach(function (c, i) { c.place = i + 1; }); return cs; }
function hurt(c, kind, by) { if (c.done) return; if (c.shield > 0 && kind !== 'bump') { c.shield = 0; sfxAt(c, 'pop'); return; }
  if (kind === 'shot') { c.spin = 1.2; c.v *= 0.45; } else if (kind === 'glob') { c.sticky = 2.2; c.v *= 0.6; if (c === P) G.splat = 2; } else if (kind === 'wall') { c.v *= 0.55; c.bump = 0.4; }
  if (c === P) { KIT.shake(kind === 'wall' ? 3 : 5); sfx.play(kind === 'wall' ? 'splat' : 'boom'); }
  if (RACE.net === 'host' && c.netIdx) netSendTo(c.netIdx, { t: 'ev', k: 'hit', kind: kind }); }
function sfxAt(c, n) { if (c === P) sfx.play(n === 'pop' ? 'magic' : n); }
function useItem(c) { var it = c.item; if (!it || c.done) return; if (RACE.net === 'client' && c === P) netSend({ t: 'use', it: it, s: c.s, a: c.a, v: c.v });
  if (it === 'shot' || it === 'shot3') { fire(c, it === 'shot'); if (it === 'shot3') { c.n3 = (c.n3 || 3) - 1; if (c.n3 <= 0) { c.item = null; c.n3 = 0; } } else c.item = null; }
  else if (it === 'boost') { c.kick = 2.6; c.item = null; if (c === P) sfx.play('power'); }
  else if (it === 'condom') { c.shield = 12; c.item = null; if (c === P) sfx.play('magic'); }
  else if (it === 'glob') { RACE.proj.push({ k: 'glob', s: c.s - 5, a: c.a, v: 0, owner: c, life: 40 }); c.item = null; if (c === P) sfx.play('splat'); } }
function fire(c, homing) { if (RACE.net === 'client' && c === P) { if (c === P) sfx.play('shoot'); return; } var tgt = null; if (homing) { var best = 1e9; RACE.cs.forEach(function (o) { if (o === c || o.done) return; var d = o.s - c.s; if (d > 0 && d < 400 && d < best) { best = d; tgt = o; } }); }
  RACE.proj.push({ k: 'shot', s: c.s + 3, a: c.a, v: Math.max(c.v, 60) + 55, owner: c, tgt: tgt, life: homing ? 7 : 3.5 }); sfxAt(c, 'shoot'); }
function steerOf(c, dt) { // the AI: look ahead for what is in the way, pick the clearest line, use items
  var pl = c.plan; pl.t -= dt; var F = fr(TR, c.s), Rr = F.r;
  if (pl.t <= 0) { pl.t = 0.18 + Math.random() * 0.1; var look = Math.max(40, c.v * 1.4), best = -1e9, bestA = c.a;
    for (var k = -7; k <= 7; k++) { var a = c.a + k * 0.28, sc = -Math.abs(k) * 1.2;
      for (var q = hzFrom(c.s); q < TR.hz.length; q++) { var h = TR.hz[q]; if (h.s > c.s + look) break; if (h.s < c.s) continue; var ha = hzAngle(h, RACE.t + (h.s - c.s) / Math.max(20, c.v)), d = Math.abs(wrapA(a - ha)), near = 1 - (h.s - c.s) / look;
        if (h.k === 'gate') { if (d > h.gap / 2 - 0.12) sc -= 120 * (0.5 + near); } else if (h.k === 'boost') { if (d < 0.3) sc += 25 * c.sk; } else if (d < h.w / 2 + 0.25) sc -= 90 * (0.4 + near); }
      if (!c.item) TR.pods.forEach(function (p) { if (p.s > c.s + 20 && p.s < c.s + look && Math.abs(wrapA(a - p.a)) < 0.3) sc += 14; });
      var kk = vdot(F.k, dirA(F, a)); sc += kk * 600 * c.sk; // keep to the inside of the bend
      if (sc > best) { best = sc; bestA = a; } }
    pl.a = bestA; }
  var da = wrapA(pl.a - c.a); return clamp(da * Rr / 3.2, -1, 1); }
var _hzI = 0; function hzFrom(s) { var lo = 0, hi = TR.hz.length; while (lo < hi) { var mid = (lo + hi) >> 1; if (TR.hz[mid].s < s - 4) lo = mid + 1; else hi = mid; } return lo; }
function stepCraft(c, dt, inp) { if (c.remote) { remoteStep(c, dt); return; }
  var F = fr(TR, c.s), Rr = F.r, go = RACE.t > 0 && !c.done, st = inp.steer, brake = inp.brake, spurt = inp.spurt && c.boost > 0.02;
  if (c.spin > 0) { c.spin -= dt; st = 0; spurt = false; }
  if (c.sticky > 0) c.sticky -= dt; if (c.bump > 0) c.bump -= dt; if (c.kick > 0) c.kick -= dt; if (c.shield > 0) c.shield -= dt;
  var top = c.vmax * (c.ai ? c.sk * aiBand(c) : 1) * (G.cls || 1);
  if (spurt) { top += 32; c.boost = Math.max(0, c.boost - dt * 0.32); } else c.boost = Math.min(1, c.boost + dt * 0.012);
  if (c.kick > 0) top += 45; if (c.sticky > 0) top *= 0.55; if (brake) top *= 0.62; if (c.spin > 0) top *= 0.35; if (!go) top = 0; if (c.done) top = c.vmax * 0.5;
  c.v += clamp(top - c.v, -60 * dt, (c.v < top ? (c.acc + (c.kick > 0 ? 60 : spurt ? 25 : 0)) : 0) * dt);
  c.spurt = spurt ? 1 : 0;
  // steering round the wall, and the bend throwing you outwards
  var turn = c.turn * (brake ? 1.55 : 1), want = st * turn, t = tanA(F, c.a), cen = -vdot(F.k, t) * c.v * c.v * 0.42;
  c.lv += (want - c.lv) * Math.min(1, dt * (5 + c.r.st[2])) + cen * dt; c.lv *= (1 - dt * 0.6);
  if (c.spin > 0) c.sp += dt * 14; else c.sp *= 0.85;
  c.a = wrapA(c.a + c.lv / Rr * dt); var s0 = c.s; c.s += c.v * dt; c.tail += dt * (6 + c.v * 0.08);
  // what you hit or drive over
  for (var q = hzFrom(s0); q < TR.hz.length; q++) { var h = TR.hz[q]; if (h.s > c.s + 2) break; if (c.hit[h.id] || h.s < s0 - 2) continue; var ha = hzAngle(h, RACE.t), d = Math.abs(wrapA(c.a - ha)), crossed = h.s <= c.s + 1 && h.s >= s0 - 1;
    if (!crossed) continue;
    if (h.k === 'boost') { if (d < h.w / 2 + 0.06) { c.hit[h.id] = 1; c.kick = Math.max(c.kick, 1.2); if (c === P) sfx.play('power'); } continue; }
    if (h.k === 'gate') { if (d > h.gap / 2) { c.hit[h.id] = 1; hurt(c, 'wall'); c.lv += (wrapA(ha - c.a) > 0 ? 1 : -1) * 6; } continue; }
    var hw = h.w / 2 + 0.9 / Rr; if (d < hw) { c.hit[h.id] = 1; hurt(c, 'wall'); c.lv += (wrapA(c.a - ha) > 0 ? 1 : -1) * 9; } }
  // the item pods and the drops
  TR.pods.forEach(function (p) { if (p.t > 0 || Math.abs(p.s - c.s) > 2.5 || Math.abs(wrapA(p.a - c.a)) * Rr > 1.6) return; p.t = 4; if (!c.item) { c.item = rollItem(c.place - 1, RACE.cs.length); if (c.item === 'shot3') c.n3 = 3; if (c === P) sfx.play('coin'); } });
  for (var di = 0; di < TR.drops.length; di++) { var dr = TR.drops[di]; if (dr.s > c.s + 2) break; if (dr.got[c.i] || dr.s < c.s - 3) continue; if (Math.abs(wrapA(dr.a - c.a)) * Rr < 1.4 && Math.abs(dr.s - c.s) < 2.5) { dr.got[c.i] = 1; c.boost = Math.min(1, c.boost + 0.06); if (c === P) sfx.play('tick'); } }
  if (!c.done && c.s >= TR.len) { c.done = true; c.ft = RACE.t; if (c === P) finishMe(); } }
function aiBand(c) { if (!P || c === P) return 1; var lead = RACE.cs.filter(function (o) { return !o.ai; }), ref = lead.length ? Math.max.apply(null, lead.map(function (o) { return o.s; })) : P.s, gap = ref - c.s; return 1 + clamp(gap / 900, -0.07, 0.08) + (G.diff || 0); }
function aiItems(c, dt) { if (!c.item || RACE.t < 3) return; c.use -= dt; if (c.use > 0) return; c.use = 0.5 + Math.random();
  var ahead = RACE.cs.some(function (o) { return o !== c && !o.done && o.s > c.s && o.s - c.s < 220; }), behind = RACE.cs.some(function (o) { return o !== c && o.s < c.s && c.s - o.s < 50; });
  if ((c.item === 'shot' || c.item === 'shot3') && ahead) useItem(c); else if (c.item === 'glob' && behind) useItem(c); else if (c.item === 'boost' || c.item === 'condom') useItem(c); else if (Math.random() < 0.08) useItem(c); }
function stepRace(dt) { var R = RACE; if (!R) return; R.t += dt;
  if (R.t > -3 && R.t - dt <= -3) sfx.play('tick'); if (R.t > -2 && R.t - dt <= -2) sfx.play('tick'); if (R.t > -1 && R.t - dt <= -1) sfx.play('tick'); if (R.t > 0 && R.t - dt <= 0) sfx.play('bell');
  var stk = KIT.stick(0), inp = { steer: stk.x || ((KIT.held('right') ? 1 : 0) - (KIT.held('left') ? 1 : 0)), spurt: KIT.held('b') || KIT.held('run'), brake: KIT.held('x') };
  if (SV.opt.inv) inp.steer = -inp.steer;
  if (KIT.pressed('a') && R.t > 0) useItem(P);
  R.cs.forEach(function (c) { if (c.remote) return stepCraft(c, dt, {});
    if (c === P) return stepCraft(c, dt, inp);
    if (c.ai && (!R.net || R.net === 'host')) { var st2 = steerOf(c, dt), straight = Math.abs(vdot(fr(TR, c.s).k, [1, 1, 1])) < 0.002; stepCraft(c, dt, { steer: st2, spurt: c.boost > 0.4 && Math.random() < 0.9 && straight, brake: false }); aiItems(c, dt); } });
  // racers bump each other
  for (var i = 0; i < R.cs.length; i++) for (var j = i + 1; j < R.cs.length; j++) { var a = R.cs[i], b = R.cs[j]; if (Math.abs(a.s - b.s) > 2.6) continue; var Rr = fr(TR, a.s).r, d = wrapA(b.a - a.a) * Rr; if (Math.abs(d) > 1.9) continue;
    var push = (d > 0 ? 1 : -1) * 7, wa = a.wt / (a.wt + b.wt); a.lv -= push * (1 - wa) * 1.4; b.lv += push * wa * 1.4; if (a.s < b.s) a.v *= 0.985; else b.v *= 0.985; if (a === P || b === P) { if (!G.bumpT || G.t - G.bumpT > 0.4) { G.bumpT = G.t; sfx.play('hit'); } } }
  // shots and globs
  R.proj = R.proj.filter(function (p) { p.life -= dt; if (p.life <= 0) return false;
    if (p.k === 'shot') { p.s += p.v * dt; if (p.tgt && !p.tgt.done) { var da = wrapA(p.tgt.a - p.a); p.a += clamp(da, -2.4 * dt, 2.4 * dt); } }
    var Rr2 = fr(TR, p.s).r, hitAny = false;
    R.cs.forEach(function (c) { if (hitAny || c === p.owner && p.k === 'shot' || c.done) return; if (Math.abs(c.s - p.s) < 2.6 && Math.abs(wrapA(c.a - p.a)) * Rr2 < 1.6) { hitAny = true; if (!R.net || R.net === 'host') hurt(c, p.k, p.owner); } });
    if (hitAny) { R.fx.push({ s: p.s, a: p.a, t: 0.5, k: 'spark' }); return false; }
    if (p.k === 'shot') { var q = hzFrom(p.s - 2); var h = TR.hz[q]; if (h && Math.abs(h.s - p.s) < 2 && h.k !== 'boost' && Math.abs(wrapA(p.a - hzAngle(h, R.t))) < h.w / 2) { R.fx.push({ s: p.s, a: p.a, t: 0.5, k: 'spark' }); return false; } }
    return true; });
  TR.pods.forEach(function (p) { if (p.t > 0) p.t -= dt; });
  R.fx = R.fx.filter(function (f) { f.t -= dt; return f.t > 0; });
  placeSort();
  if (R.net) netTick(dt);
  if (P.done && !R.over && (R.t - P.ft > 4 || R.cs.every(function (c) { return c.done || c.remote; }))) { R.over = true; resultsMenu(); }
  if (!P.done && R.net !== 'client' && R.t > 0 && RACE.cs.filter(function (c) { return c.ai; }).every(function (c) { return c.done; }) && R.t > 60 && P.s < TR.len * 0.2) { } }
function finishMe() { var R = RACE, place = P.place; sfx.play(place <= 3 ? 'win' : 'lose'); G.banner = { a: ord(place), b: place === 1 ? 'YOU WON!' : place <= 3 ? 'ON THE PODIUM' : 'FINISHED', t: 4 };
  if (!R.net) { var k = String(R.lv); if (!SV.best[k] || P.ft < SV.best[k]) SV.best[k] = P.ft; if (!SV.place[k] || place < SV.place[k]) SV.place[k] = place; if (place <= 3 && SV.open < R.lv + 2) SV.open = Math.min(25, R.lv + 2); persist(); }
  if (R.net === 'client') netSend({ t: 'fin', ft: P.ft }); }

/* ---------- the engine noise ---------- */
var ENG = null; function engineOn(on) { var A = sfx.audio(); if (!A) return; if (on && !ENG) { var o = A.ctx.createOscillator(), o2 = A.ctx.createOscillator(), f = A.ctx.createBiquadFilter(), g = A.ctx.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 600; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(A.master); o.start(); o2.start(); ENG = { o: o, o2: o2, f: f, g: g }; }
  if (!on && ENG) { try { ENG.o.stop(); ENG.o2.stop(); } catch (e) {} ENG = null; } }
function engineTick() { if (!ENG || !P) return; var k = clamp(P.v / 150, 0, 1.4); ENG.o.frequency.value = 50 + k * 110 + (P.spurt ? 30 : 0); ENG.o2.frequency.value = 25 + k * 55; ENG.f.frequency.value = 300 + k * 900; ENG.g.gain.value = (G.mode === 'race' && !KIT.menuOpen() ? 0.05 : 0) * (sfx.muted ? 0 : 1); }

/* ---------- drawing ---------- */
var DYN = null, CAMS = { a: 0, up: null };
function draw() { var ctx = KIT.ctx;
  if (!R3.ok) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, KIT.W, KIT.H); KIT.text('THIS DEVICE CANNOT DRAW 3D (NO WEBGL)', KIT.W / 2, KIT.H / 2, { align: 'center', size: 8 }); return; }
  if (!RACE) { drawTitle(); return; }
  ctx.clearRect(0, 0, KIT.W, KIT.H); var L = TR.L, th = L.th;
  // the camera: behind and above the pod (towards the middle of the tunnel), rolling with it
  var c = P, back = c.done ? 11 : 7.5 + c.v * 0.012, F = fr(TR, c.s), Fb = fr(TR, c.s - back);
  CAMS.a += wrapA(c.a - CAMS.a) * Math.min(1, 0.12 + Math.abs(c.lv) * 0.003); var ca = CAMS.a - c.lv * 0.004;
  var eye = posA(Fb, ca, 3.4 + c.v * 0.006), at = posA(fr(TR, c.s + 12), c.a, 1.6), up = vsc(dirA(F, ca), -1);
  if (G.shk) { eye = vadd(eye, [Math.random() * 0.2, Math.random() * 0.2, Math.random() * 0.2]); }
  if (G.camO) { var co = G.camO(); eye = co[0]; at = co[1]; up = co[2]; }
  R3.begin(th.fog); R3.setCam(eye, at, 1.15 + clamp(c.v / 160, 0, 0.6) * 0.35 + (c.kick > 0 ? 0.12 : 0), up);
  var lights = []; RACE.cs.forEach(function (o) { var d = Math.abs(o.s - c.s); if (d < 80) lights.push({ x: 0, y: 0, z: 0, p: posA(fr(TR, o.s - 1), o.a, 1.2), r: 9, c: rgb01(o.r.glow), k: 1.1, d: d }); }); lights.sort(function (a, b) { return a.d - b.d; });
  for (var q = 0; q < 3; q++) { var Fq = fr(TR, c.s + 30 + q * 60), pl = Math.sin(G.t * 2.4 + q) * 0.2 + 0.8; lights.push({ p: Fq.c, r: 40, c: th.lc, k: 0.9 * pl }); }
  lights = lights.slice(0, 8).map(function (Lq) { return { x: Lq.p[0], y: Lq.p[1], z: Lq.p[2], r: Lq.r, c: Lq.c, k: Lq.k }; });
  var hl = posA(F, c.a, 1.1); R3.scene({ fog: th.fog, fogR: [40, 260], amb: [th.fog[0] + 0.34, th.fog[1] + 0.26, th.fog[2] + 0.26], lights: lights, torch: { p: hl, d: F.t, c: [1.4, 1.25, 1.1] }, t: G.t });
  // the tunnel pieces in sight
  var i0 = Math.floor(Math.max(0, c.s - 40) / DS / CH), i1 = Math.floor(Math.min(TR.len + 60, c.s + 300) / DS / CH), keep = {};
  for (var ci = i0; ci <= i1; ci++) { var chk = chunk(TR, ci); keep[ci] = 1; if (chk.m) R3.draw(chk.m, ATT); if (chk.g) R3.draw(chk.g, ATT, { lit: false, tint: [1 + 0.25 * Math.sin(G.t * 3), 1, 1] }); }
  if (G.t % 1 < 0.02) freeChunks(TR, keep);
  // the racers
  RACE.cs.forEach(function (o) { var d = o.s - c.s; if (d < -40 || d > 300) return; drawCraft(o); });
  if (!DYN) DYN = new R3.Mesh(); DYN.clear();
  // what moves: gates, cells, item pods, drops, shots, globs, sparks
  var hq = hzFrom(c.s - 20); for (; hq < TR.hz.length; hq++) { var h = TR.hz[hq]; if (h.s > c.s + 260) break; if (h.k === 'gate') drawGate(h); else if (h.k === 'cell') drawCell(h); }
  TR.pods.forEach(function (p) { if (p.t > 0 || p.s < c.s - 10 || p.s > c.s + 220) return; var Fp = fr(TR, p.s), pp = posA(Fp, p.a, 1.3 + Math.sin(G.t * 3 + p.a) * 0.2); billQ(DYN, pp, 0.9, TL('orb'), [0.6, 0.6, 0.6]); });
  for (var di = 0; di < TR.drops.length; di++) { var dr = TR.drops[di]; if (dr.s < c.s - 5) continue; if (dr.s > c.s + 160) break; if (dr.got[RACE.me]) continue; billQ(DYN, posA(fr(TR, dr.s), dr.a, 0.9), 0.42, TL('drop'), [0.55, 0.55, 0.55]); }
  RACE.proj.forEach(function (p) { var Fp = fr(TR, p.s); billQ(DYN, posA(Fp, p.a, p.k === 'glob' ? 0.4 : 1.0), p.k === 'glob' ? 1.3 : 0.7, TL(p.k === 'glob' ? 'glob' : 'shot'), [0.6, 0.6, 0.6]); });
  RACE.fx.forEach(function (f) { billQ(DYN, posA(fr(TR, f.s), f.a, 1.2), 1.4 * (1 - f.t), TL('spark'), [0.6, 0.6, 0.6]); });
  RACE.cs.forEach(function (o) { if (o.shield > 0 && Math.abs(o.s - c.s) < 120) billQ(DYN, posA(fr(TR, o.s), o.a, 0.9), 1.9, TL('shield'), [0.6, 0.6, 0.6]); });
  if (TR.L.egg) { var Fe = fr(TR, TR.len + 40); if (c.s > TR.len - 600) { if (!EGGM) { EGGM = new R3.Mesh(); ellM(EGGM, 0, 0, 0, 1, 1.25, 1, '#ffe36a', TL('egg'), 20, 12); EGGM = EGGM.upload(); } var es = 9 + Math.sin(G.t * 1.5) * 0.3; R3.draw(EGGM, ATT, { m: basisM(Fe.c, Fe.b, Fe.n, Fe.t, es), lit: false, tint: [1.2, 1.1, 0.9] }); billQ(DYN, Fe.c, 26, TL('halo'), [0.6, 0.6, 0.6]); } }
  R3.draw(DYN, ATT, { soft: true, lit: false });
  if (G.splat > 0) { ctx.fillStyle = 'rgba(200,255,90,' + Math.min(0.55, G.splat * 0.3) + ')'; for (var k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(KIT.W * ((k * 37) % 100) / 100, KIT.H * ((k * 61) % 100) / 100, 30 + (k % 3) * 18, 0, 6.283); ctx.fill(); } }
  if (!G.nohud) hud(); }
var EGGM = null;
function billQ(m, p, s, T, col) { var R = R3.cam.right, U = R3.cam.up; m.quad([p[0] - R[0] * s - U[0] * s, p[1] - R[1] * s - U[1] * s, p[2] - R[2] * s - U[2] * s], [p[0] + R[0] * s - U[0] * s, p[1] + R[1] * s - U[1] * s, p[2] + R[2] * s - U[2] * s], [p[0] + R[0] * s + U[0] * s, p[1] + R[1] * s + U[1] * s, p[2] + R[2] * s + U[2] * s], [p[0] - R[0] * s + U[0] * s, p[1] - R[1] * s + U[1] * s, p[2] - R[2] * s + U[2] * s], [0, 1, 1, 1, 1, 0, 0, 0], T, col, [0, 0, 1]); }
function drawCraft(o) { var F = fr(TR, o.s), up = vsc(dirA(F, o.a), -1), fw = F.t, rt = vcross(up, fw), hov = 0.95 + Math.sin(G.t * 5 + o.i) * 0.08, p = posA(F, o.a, hov);
  var roll = clamp(-o.lv * 0.05, -0.6, 0.6) + o.sp, cr = Math.cos(roll), sr = Math.sin(roll), r2 = vadd(vsc(rt, cr), vsc(up, sr)), u2 = vadd(vsc(up, cr), vsc(rt, -sr)), M = podMesh(o.r), sc = 0.95 * (o.r.big || 1) * 0.9 + 0.1;
  var m = basisM(p, r2, u2, fw, sc); R3.draw(M.m, ATT, { m: m, rim: 0.4 }); R3.draw(M.g, ATT, { m: m, lit: false, tint: o.spurt || o.kick > 0 ? [2, 2, 2] : [1, 1, 1] });
  // the tail swims behind
  var prev = vadd(p, vsc(fw, -1.4 * sc)); for (var k = 0; k < 7; k++) { var w = Math.sin(o.tail - k * 0.9) * (0.15 + k * 0.08), nxt = vadd(vadd(prev, vsc(fw, -0.75)), vsc(r2, w * 0.6)); var f2 = vnorm([prev[0] - nxt[0], prev[1] - nxt[1], prev[2] - nxt[2]]), r3 = vnorm(vcross(u2, f2)), u3 = vcross(f2, r3);
    R3.draw(TAILM[o.r.id], ATT, { m: basisM(prev, r3, u3, f2, 0.75 * (1 - k * 0.1)) }); prev = nxt; }
  if (o.spurt || o.kick > 0) { var e1 = vadd(vadd(p, vsc(fw, -1.1 * sc)), vsc(r2, 1.05 * sc)), e2 = vadd(vadd(p, vsc(fw, -1.1 * sc)), vsc(r2, -1.05 * sc)); if (!DYN) DYN = new R3.Mesh(); FLAMES.push(e1, e2); } }
var FLAMES = [];
function drawGate(h) { var F = fr(TR, h.s), ha = hzAngle(h, RACE.t), n = 30, gap = h.gap; if (!GATEM) { GATEM = 1; }
  for (var k = 0; k < n; k++) { var a0 = ha + gap / 2 + k / n * (6.283 - gap), a1 = ha + gap / 2 + (k + 1) / n * (6.283 - gap); var A = posA(F, a0, 0), B = posA(F, a1, 0), C = posA(F, a1, h.h), D = posA(F, a0, h.h); DYN.quad(A, B, C, D, UV1, TL('ridge'), [0.5, 0.3, 0.32], F.t); DYN.quad(D, C, posA(fr(TR, h.s + 0.8), a1, h.h), posA(fr(TR, h.s + 0.8), a0, h.h), UV1, TL('ridge'), [0.6, 0.35, 0.38], F.t); }
  // the gap glows
  var g0 = posA(F, ha - gap / 2, 0.1), g1 = posA(F, ha + gap / 2, 0.1); DYN.quad(g0, g1, posA(F, ha + gap / 2, h.h), posA(F, ha - gap / 2, h.h), UV1, TL('glow'), [0.1, 0.45, 0.2], F.t); }
var GATEM = null;
function drawCell(h) { var F = fr(TR, h.s), a = hzAngle(h, RACE.t); billQ(DYN, posA(F, a, 1.6), 1.9, TL('cell'), [0.5, 0.5, 0.52]); billQ(DYN, posA(F, a, 1.6), 0.8, TL('ridge'), [0.5, 0.35, 0.45]); }

/* ---------- the HUD ---------- */
var IC = { shot: '#9aff3a', shot3: '#9aff3a', boost: '#ff2630', condom: '#ff9ad0', glob: '#c8ff5a' };
function hud() { var ctx = KIT.ctx, Wd = KIT.W, Hd = KIT.H, R = RACE, c = P;
  // the flames of anyone spurting (drawn here as glows, cheap)
  FLAMES.length = 0;
  KIT.panel(6, 6, 96, 44); KIT.text(ord(c.place), 14, 12, { font: 'title', size: 26, col: c.place <= 3 ? '#ffe36a' : '#f1e7d0', outline: 1 }); KIT.text('OF ' + R.cs.length, 66, 22, { size: 6, col: '#a6968f' }); KIT.text(fmtT(Math.max(0, R.t)), 14, 40, { size: 6, col: '#f1e7d0' });
  // the run to the egg: a strip with everyone on it
  var bx = 112, bw = Wd - 224, by = 12; KIT.R('#12040a', bx - 1, by - 1, bw + 2, 6); KIT.R('#3a0a10', bx, by, bw, 4); KIT.R('#c4121c', bx, by, bw * clamp(c.s / TR.len, 0, 1), 4);
  R.cs.forEach(function (o) { var x = bx + bw * clamp(o.s / TR.len, 0, 1); KIT.R(o.r.glow, Math.round(x) - 1, by - 3, 3, 10); }); KIT.R('#ffffff', Math.round(bx + bw * clamp(c.s / TR.len, 0, 1)) - 1, by - 5, 3, 14);
  KIT.text(R.L.egg ? 'THE EGG' : 'EXIT', bx + bw + 4, by - 1, { size: 6, col: '#ffe36a' }); KIT.text(R.L.name.toUpperCase(), Wd / 2, by + 12, { align: 'center', size: 6, col: '#a6968f' });
  // speed, spurt, item
  var sy = 30; KIT.panel(Wd - 104, sy, 98, 40); KIT.text(Math.round(c.v * 3.6) + '', Wd - 96, sy + 5, { font: 'title', size: 20, col: c.kick > 0 || c.spurt ? '#ff2630' : '#f1e7d0' }); KIT.text('KM/H', Wd - 46, sy + 12, { size: 6, col: '#a6968f' });
  KIT.text('SPURT', Wd - 96, sy + 28, { size: 6, col: '#a6968f' }); KIT.bar(Wd - 66, sy + 29, 54, 5, c.boost, '#f1e7d0');
  var iy = 54; KIT.panel(6, iy, 98, 34); KIT.text('ITEM', 14, iy + 6, { size: 6, col: '#a6968f' }); if (c.item) { KIT.R(IC[c.item], 14, iy + 15, 8, 8); KIT.text(ITEMS[c.item].n.toUpperCase() + (c.item === 'shot3' ? ' x' + (c.n3 || 3) : ''), 26, iy + 16, { size: 6, col: '#f1e7d0' }); KIT.text('A TO USE', 52, iy + 6, { size: 6, col: '#ffe36a' }); } else KIT.text('-', 14, iy + 16, { size: 6, col: '#4a1a1c' });
  if (c.shield > 0) KIT.text('CONDOM ON', Wd / 2, 40, { align: 'center', size: 6, col: '#ff9ad0' });
  if (R.t < 0.8) { var n = Math.ceil(-R.t); KIT.text(R.t < 0 ? (n > 3 ? '' : String(n)) : 'GO!', Wd / 2, Hd * 0.32, { align: 'center', font: 'title', size: 54, col: R.t < 0 ? '#f1e7d0' : '#7aff6a', outline: 1 }); if (R.t < -3.2) KIT.text(R.L.n.toUpperCase() + ': ' + R.L.name.toUpperCase(), Wd / 2, Hd * 0.32, { align: 'center', size: 8, col: '#ffe36a', outline: 1 }); }
  if (G.banner) { G.banner.t -= 1 / 60; var al = clamp(G.banner.t, 0, 1); KIT.text(G.banner.a, Wd / 2, Hd * 0.28, { align: 'center', font: 'title', size: 44, col: '#ffe36a', alpha: al, outline: 1 }); KIT.text(G.banner.b, Wd / 2, Hd * 0.28 + 40, { align: 'center', size: 8, col: '#f1e7d0', alpha: al, outline: 1 }); if (G.banner.t <= 0) G.banner = null; }
  if (c.spin > 0) KIT.text('SPUN OUT!', Wd / 2, Hd * 0.6, { align: 'center', size: 8, col: '#9aff3a', outline: 1 });
  if (c.sticky > 0) KIT.text('STUCK IN GLOB!', Wd / 2, Hd * 0.6, { align: 'center', size: 8, col: '#c8ff5a', outline: 1 });
  // who is close behind or ahead
  var near = R.cs.filter(function (o) { return o !== c && Math.abs(o.s - c.s) < 60; }); near.slice(0, 3).forEach(function (o, k) { KIT.text((o.s > c.s ? '▲ ' : '▼ ') + (o.name || o.r.n).toUpperCase() + ' ' + Math.round(Math.abs(o.s - c.s)) + 'M', Wd - 8, 76 + k * 9, { align: 'right', size: 6, col: o.r.glow }); });
  if (R.net && G.netMsg) KIT.text(G.netMsg, Wd / 2, Hd - 8, { align: 'center', size: 6, col: '#ffe36a' }); }

/* ---------- the title screen: pods flying down a tunnel behind the menu ---------- */
var TT0 = null;
function drawTitle() { buildAtlas(); if (!TT0) TT0 = makeTrack(4, 777); var tr = TT0, s = (G.t * 60) % (tr.len - 400) + 50, F = fr(tr, s), ctx = KIT.ctx; ctx.clearRect(0, 0, KIT.W, KIT.H);
  var a = G.t * 0.2, eye = posA(fr(tr, s - 6), a, 3), at = posA(fr(tr, s + 14), a, 1.5); R3.begin([0.16, 0.03, 0.05]); R3.setCam(eye, at, 1.3, vsc(dirA(F, a), -1));
  R3.scene({ fog: [0.16, 0.03, 0.05], fogR: [30, 200], amb: [0.4, 0.2, 0.22], lights: [{ x: F.c[0], y: F.c[1], z: F.c[2], r: 40, c: [1, 0.4, 0.45], k: 1 }], torch: { p: eye, d: F.t, c: [0.6, 0.5, 0.45] }, t: G.t });
  var TRs = TR; TR = tr; var i0 = Math.floor((s - 20) / DS / CH), i1 = Math.floor((s + 220) / DS / CH), keep = {}; for (var ci = i0; ci <= i1; ci++) { var ch = chunk(tr, ci); keep[ci] = 1; if (ch.m) R3.draw(ch.m, ATT); if (ch.g) R3.draw(ch.g, ATT, { lit: false }); } if (G.t % 2 < 0.02) freeChunks(tr, keep);
  var fake = { cs: [] }; for (var k = 0; k < 4; k++) { var r = RACERS[(k * 3) % RACERS.length]; drawCraft({ r: r, i: k, s: s + 10 + k * 8 + Math.sin(G.t + k) * 3, a: a + (k - 1.5) * 0.5, lv: Math.sin(G.t * 2 + k) * 8, sp: 0, tail: G.t * 9, kick: 0, spurt: 0 }); }
  TR = TRs; }

/* ---------- menus ---------- */
function resultsMenu() { var cs = placeSort(), R = RACE; engineOn(false);
  var html = '<div style="display:flex;flex-direction:column;gap:3px">' + cs.map(function (c) { return '<div style="display:flex;justify-content:space-between;gap:12px;padding:3px 8px;background:' + (c === P ? '#3a0a10' : '#12040a') + ';border-left:4px solid ' + c.r.glow + '"><span>' + ord(c.place) + '  ' + esc(c.name || c.r.n) + '</span><span style="color:#a6968f">' + (c.done ? fmtT(c.ft) : 'still swimming') + '</span></div>'; }).join('') + '</div>';
  var me = P.place, k = String(R.lv);
  if (R.net) { KIT.menu({ title: 'Results', sub: R.L.n + ': ' + R.L.name, html: html, items: [{ label: NET.role === 'host' ? 'BACK TO THE ROOM' : 'WAIT FOR THE HOST', def: true, fn: function () { if (NET.role === 'host') { RACE = null; netBroadcast({ t: 'lobby2' }); lobbyMenu(); } else { RACE = null; lobbyMenu(); } } }] }); return; }
  var next = me <= 3 && R.lv < 24;
  KIT.menu({ title: me <= 3 ? (R.lv === 24 && me === 1 ? 'The Egg is Yours' : 'You made it!') : 'Not quite', sub: R.L.n + ': ' + R.L.name + ' · best ' + fmtT(SV.best[k]), html: (R.lv === 24 && me === 1 ? '<p>Cumhead reaches the Almighty Egg first. The tunnel goes quiet. The Egg glows. It is his.</p>' : me > 3 ? '<p style="color:#a6968f">Come in the top three to open the next level.</p>' : '') + html,
    items: [next ? { label: 'NEXT: ' + LVN[R.lv + 1].toUpperCase(), def: true, fn: function () { startRace({ lv: R.lv + 1 }); } } : null, { label: 'RACE AGAIN', def: !next, fn: function () { startRace({ lv: R.lv }); } }, { label: 'LEVELS', fn: levelsMenu }, { label: 'TITLE', back: true, fn: titleMenu }] }); }
function levelsMenu() { RACE = null; engineOn(false); G.mode = 'title'; music.play('bltitle');
  KIT.menu({ title: 'The Journey', sub: 'Come in the top three to open the next level.', wide: true, items: LVN.map(function (nm, i) { var k = String(i), op = i < SV.open, L = levelInfo(i);
    return { label: (i + 1) + '. ' + (op ? nm.toUpperCase() : '???'), sub: op ? (SV.place[k] ? ord(SV.place[k]) + ' · ' + fmtT(SV.best[k]) : 'about ' + Math.round(L.secs / 60) + ' min') : 'Locked', dis: !op, def: i === SV.open - 1, fn: function () { startRace({ lv: i }); } }; }).concat([{ label: 'BACK', back: true, fn: titleMenu }]) }); }
function racersMenu() { KIT.menu({ title: 'The Racers', wide: true, html: RACERS.map(function (r) { return '<div style="display:flex;gap:10px;align-items:center;margin:4px 0"><span style="width:14px;height:14px;border-radius:50%;background:' + r.head + ';box-shadow:0 0 0 2px ' + r.glow + '"></span><b style="color:' + r.glow + '">' + esc(r.n) + '</b><span style="color:#a6968f;font-size:13px">' + esc(r.d) + '</span></div>'; }).join(''), items: [{ label: 'BACK', back: true, fn: titleMenu }] }); }
function helpMenu(from) { KIT.menu({ title: 'How to Play', html: '<p><b>Steer</b>: the stick, the d-pad or A/D. The pod rides round the inside of the tunnel; on a bend it slides to the outside unless you hold it in.</p><p><b>A</b> (Z, Space): use your item. <b>B</b> (X, Shift): SPURT, burns the cream bar for speed (the little drops fill it). <b>X</b> (C): air brake for tight turns.</p><p>Fly through the glowing <b>?</b> orbs for items: Spermicide homes in on whoever is ahead, Triple Spermicide fires three straight shots, the Load Boost pushes you on, the Condom stops one hit and the Sticky Glob is left behind for whoever is following. Red chevrons are boost pads. Muscle rings close round the tunnel: aim for the green gap.</p><p>No laps: get from the start to the end of the tunnel first. Top three opens the next level. The 25th ends at the Almighty Egg.</p>', items: [{ label: 'BACK', back: true, fn: from || titleMenu }] }); }
function optsMenu(from) { KIT.menu({ title: 'Options', items: [{ label: 'STEERING: ' + (SV.opt.inv ? 'REVERSED' : 'NORMAL'), fn: function () { SV.opt.inv = !SV.opt.inv; persist(); optsMenu(from); } }, R3.ok ? R3.resItem(function () { optsMenu(from); }) : null, { label: 'BACK', back: true, fn: from || titleMenu }] }); }
function pauseMenu() { if (!RACE || G.mode !== 'race' || KIT.menuOpen()) return; if (RACE.net) { KIT.menu({ title: 'Paused (online, the race carries on)', items: [{ label: 'CARRY ON', def: true, fn: KIT.closeMenu }, { label: 'LEAVE THE RACE', fn: function () { netLeave(); RACE = null; titleMenu(); } }] }); return; }
  G.paused = true; KIT.menu({ title: 'Paused', sub: RACE.L.n + ': ' + RACE.L.name, items: [{ label: 'CARRY ON', def: true, fn: function () { G.paused = false; KIT.closeMenu(); } }, { label: 'START AGAIN', fn: function () { G.paused = false; startRace({ lv: RACE.lv }); } }, { label: 'HOW TO PLAY', fn: function () { helpMenu(pauseMenu2); } }, { label: 'OPTIONS', fn: function () { optsMenu(pauseMenu2); } }, { label: 'QUIT TO TITLE', back: true, fn: function () { G.paused = false; RACE = null; titleMenu(); } }] }); }
function pauseMenu2() { G.paused = false; KIT.closeMenu(); pauseMenu(); }
function titleMenu() { G.mode = 'title'; RACE = null; engineOn(false); music.play('bltitle');
  KIT.menu({ cls: 'clear', logo: '../assets/bl-logo.webp', title: 'Battle Loads', items: [{ label: SV.open > 1 ? 'CARRY ON: ' + LVN[Math.min(24, SV.open - 1)].toUpperCase() : 'START THE JOURNEY', cls: 'hot', def: true, fn: function () { startRace({ lv: Math.min(24, SV.open - 1) }); } }, { label: 'THE JOURNEY (25 LEVELS)', fn: levelsMenu }, { label: 'ONLINE (UP TO 8)', fn: function () { onlineMenu(); } }, { label: 'THE RACERS', fn: racersMenu }, { label: 'HOW TO PLAY', fn: function () { helpMenu(titleMenu); } }, { label: 'OPTIONS', fn: function () { optsMenu(titleMenu); } }] }); }

/* ---------- the loop ---------- */
function update(dt) { G.t += dt; if (G.splat > 0) G.splat -= dt; engineTick(); if (G.mode === 'race' && RACE && !G.paused) stepRace(dt); }
music.songs.bltitle = { bpm: 96, beats: 4, vol: 0.85, wet: 0.45, lead: 'fm', fmbass: 1, bass: 'drone', acc: 'arp8', drums: 'slow', chords: 'Em C G D Em C B B', mel: 'e5 - - - g5 - b5 - | c6 - - - b5 - g5 - | d6 - - - b5 - g5 - | f#5 - - - a5 - d6 - | e6 - - - b5 - g5 - | c6 - e6 - g6 - e6 - | d#6 - - - b5 - f#5 - | d#5 - - - b4 - - -' };
music.songs.blrace = { bpm: 168, beats: 4, vol: 0.9, wet: 0.2, lead: 'pulse', bass: 'pulse16', acc: 'arp16', drums: 'fast', chords: 'Am F G Em Am F E E Dm Am F G Am F E Am',
  mel: 'a5 . a5 c6 e6 - c6 a5 | f5 - a5 - c6 - a5 - | g5 . g5 b5 d6 - b5 g5 | e5 - g5 - b5 - e6 - | a5 - c6 - e6 - a6 - | f6 - e6 - c6 - a5 - | g#5 - b5 - e6 - g#6 - | e6 - - - b5 - - - | d6 - f6 - a6 - f6 d6 | c6 - e6 - a6 - e6 c6 | a5 - c6 - f6 - c6 a5 | b5 - d6 - g6 - d6 b5 | c6 - - b5 a5 - - g5 | f5 - a5 c6 f6 - e6 d6 | e6 - g#6 - b6 - g#6 e6 | a6 - - - - - - -' };
KIT.start({ w: W, h: H, flex: 720, update: update, draw: draw, onPause: pauseMenu, startPauses: true,
  pad: { btns: [{ k: 'x', label: 'X', sub: 'BRAKE' }, { k: 'b', label: 'B', sub: 'SPURT', cls: 'big' }, { k: 'a', label: 'A', sub: 'ITEM', cls: 'gold' }] },
  padKeys: { l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown', a: 'z', b: 'x', x: 'c', y: 'v', lb: 'q', rb: 'e' } });
KIT.setKeymap({ ShiftLeft: 'b', ShiftRight: 'b' });
