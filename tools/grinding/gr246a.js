/* =====================================================================================================
   update 246 (his ask: a character select screen, hundreds of completion rewards, a progression system like
   the Binding of Isaac's, hundreds of power ups that start locked, the dungeon getting longer the more you finish
   it, alternate paths, and every character unique).
   - Seven playable characters, each with their own health, damage, tears, speed, range, tears that look their
     own, and passives: Cumhead, Shithead Laboozie, Spermaid, Greebo, Jizzelle, Big Wad and Dribbles. Five of
     them start locked.
   - 247 secrets to unlock: 16 completion marks per character (each boss, Blumhead, an alt floor's boss,
     Super Blumhead, the Pale Moon, the Almighty Egg, a fast win, a boss without a hit, 99 coins) and 135 more
     for everything else you do. 241 new items, every one locked until its secret is done.
   - The way splits: after a win, every boss leaves a second, darker trapdoor down to an alternate floor
     with champion bosses. After three wins Blumhead leaves two ways on: down to the Underlair (Super
     Blumhead) or up into the Cream Cathedral (the Pale Moon). Beat both and two more floors open below
     them: the Shell and the Yolk, and the Almighty Egg. Six floors, then eight, then ten.
   ===================================================================================================== */
(function () {
  'use strict';
  var X = KIT.SPR, OUTC = [18, 4, 10];
  /* ---------- the new cast's sprite sheet ---------- */
  var CIMG = new Image(), CSPR = __GR246_SPR__; CIMG.src = '__GR246_SHEET__';
  Object.keys(CSPR).forEach(function (n) { var r = CSPR[n]; X[n] = [r[0], r[1], r[2], r[3], CIMG]; });
  /* ---------- a little pixel painter for icons: paint with canvas shapes, then cut the edges hard and outline them ---------- */
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'); g.imageSmoothingEnabled = false; return { c: c, g: g }; }
  function crisp(c, outline) {
    var g = c.getContext('2d'), id = g.getImageData(0, 0, c.width, c.height), d = id.data, w = c.width, h = c.height, i;
    for (i = 3; i < d.length; i += 4) d[i] = d[i] >= 110 ? 255 : 0;
    if (outline) { var src = new Uint8ClampedArray(d);
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { i = (y * w + x) * 4; if (src[i + 3]) continue;
        var n = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (o) { var xx = x + o[0], yy = y + o[1]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) return false; var j = (yy * w + xx) * 4; return src[j + 3] && !(src[j] === OUTC[0] && src[j + 1] === OUTC[1] && src[j + 2] === OUTC[2]); });
        if (n) { d[i] = OUTC[0]; d[i + 1] = OUTC[1]; d[i + 2] = OUTC[2]; d[i + 3] = 255; } } }
    g.putImageData(id, 0, 0); return c;
  }
  function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  function mix(a, b, k) { var x = hx(a), y = hx(b); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(x[i] + (y[i] - x[i]) * k).toString(16)).slice(-2); }).join(''); }
  /* g: context; a: main colour; b: accent */
  var SH = {
    drop: function (g, a, b) { E(g, 9, 11.5, 5.5, 5.5, a); P(g, [[3.8, 10], [14.2, 10], [9, 1.5]], a); E(g, 6.5, 10, 1.4, 2.2, mix(a, '#ffffff', 0.55)); },
    pill: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(-0.7); RR(g, -7, -3.5, 7, 7, a); RR(g, 0, -3.5, 7, 7, b); E(g, -7, 0, 3.5, 3.5, a); E(g, 7, 0, 3.5, 3.5, b); g.restore(); },
    bottle: function (g, a, b) { RR(g, 7, 1, 4, 3, '#8a6a4a'); RR(g, 7.5, 4, 3, 4, a); E(g, 9, 12, 5, 5, a); RR(g, 4, 10, 10, 3, b); RR(g, 6, 9, 1, 5, mix(a, '#ffffff', 0.5)); },
    heart: function (g, a, b) { E(g, 6, 7, 4, 4, a); E(g, 12, 7, 4, 4, a); P(g, [[2.2, 8.5], [15.8, 8.5], [9, 16]], a); E(g, 5, 6, 1.5, 1.2, mix(a, '#ffffff', 0.6)); },
    ring: function (g, a, b) { g.lineWidth = 2.4; g.strokeStyle = a; g.beginPath(); g.arc(9, 11, 5, 0, 6.3); g.stroke(); P(g, [[6, 5], [12, 5], [9, 1.5]], b); RR(g, 6, 4, 6, 2, b); },
    gem: function (g, a, b) { P(g, [[4, 6], [14, 6], [16, 8], [9, 16], [2, 8]], a); P(g, [[4, 6], [14, 6], [12, 3], [6, 3]], mix(a, '#ffffff', 0.4)); P(g, [[7, 8], [11, 8], [9, 14]], b); },
    skull: function (g, a, b) { E(g, 9, 8, 6, 6, a); RR(g, 6, 11, 6, 5, a); E(g, 6.5, 8, 1.8, 2, '#12040a'); E(g, 11.5, 8, 1.8, 2, '#12040a'); RR(g, 7, 14, 1, 2, '#12040a'); RR(g, 10, 14, 1, 2, '#12040a'); if (b) E(g, 6.5, 8, 0.8, 0.8, b); },
    shroom: function (g, a, b) { RR(g, 7, 9, 4, 7, '#f1e7d0'); g.fillStyle = a; g.beginPath(); g.ellipse(9, 9, 8, 6.5, 0, Math.PI, 0); g.fill(); E(g, 6, 6, 1.4, 1.4, b); E(g, 11, 5, 1.6, 1.6, b); E(g, 13, 8, 1, 1, b); },
    key: function (g, a, b) { g.lineWidth = 2.2; g.strokeStyle = a; g.beginPath(); g.arc(5, 9, 3.3, 0, 6.3); g.stroke(); RR(g, 8, 8, 9, 2.4, a); RR(g, 13, 10, 2, 3, a); RR(g, 15.5, 10, 1.5, 2, a); E(g, 5, 9, 1, 1, b); },
    coin: function (g, a, b) { E(g, 9, 9, 7, 7, a); E(g, 9, 9, 5, 5, mix(a, '#000000', 0.18)); E(g, 9, 9, 4, 4, a); RR(g, 8, 5.5, 2, 7, b); E(g, 6, 6, 1.2, 1.2, mix(a, '#ffffff', 0.6)); },
    star: function (g, a, b) { var p = []; for (var i = 0; i < 10; i++) { var r = i % 2 ? 3.4 : 8, t = -Math.PI / 2 + i * Math.PI / 5; p.push([9 + Math.cos(t) * r, 9.5 + Math.sin(t) * r]); } P(g, p, a); E(g, 9, 9.5, 2, 2, b); },
    eye: function (g, a, b) { E(g, 9, 9, 7.5, 5, '#f6f2ea'); E(g, 9, 9, 3.6, 3.6, a); E(g, 9, 9, 1.8, 1.8, '#12040a'); E(g, 8, 8, 0.8, 0.8, '#ffffff'); if (b) { RR(g, 3, 4, 12, 1, b); } },
    bone: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(-0.78); RR(g, -6, -1.6, 12, 3.2, a); E(g, -6.5, -2, 2.2, 2.2, a); E(g, -6.5, 2, 2.2, 2.2, a); E(g, 6.5, -2, 2.2, 2.2, a); E(g, 6.5, 2, 2.2, 2.2, a); g.restore(); },
    feather: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(0.7); E(g, 0, -1, 3.6, 7.5, a); RR(g, -0.5, -7, 1, 15, b); g.restore(); },
    cup: function (g, a, b) { RR(g, 4, 6, 9, 10, a); g.lineWidth = 2; g.strokeStyle = a; g.beginPath(); g.arc(13, 10, 2.6, -1.4, 1.4); g.stroke(); RR(g, 5, 6, 7, 2, b); RR(g, 6, 2, 1, 3, '#d8d0c8'); RR(g, 9, 1, 1, 3, '#d8d0c8'); },
    can: function (g, a, b) { RR(g, 5, 3, 8, 13, a); E(g, 9, 3, 4, 1.5, '#c8ccd4'); RR(g, 5, 7, 8, 4, b); RR(g, 6, 4, 1, 11, mix(a, '#ffffff', 0.4)); },
    orb: function (g, a, b) { E(g, 9, 9, 7, 7, a); E(g, 10.5, 10.5, 4, 4, b || mix(a, '#000000', 0.25)); E(g, 6.5, 6.5, 2, 1.6, mix(a, '#ffffff', 0.7)); },
    tooth: function (g, a, b) { P(g, [[3, 4], [15, 4], [14, 9], [12, 16], [10.5, 11], [7.5, 11], [6, 16], [4, 9]], a); E(g, 6, 5.5, 1.5, 1, '#ffffff'); if (b) RR(g, 8, 6, 2, 2, b); },
    badge: function (g, a, b) { P(g, [[5, 11], [8, 11], [6, 17], [3, 15]], b); P(g, [[10, 11], [13, 11], [15, 15], [12, 17]], b); E(g, 9, 7.5, 6, 6, a); E(g, 9, 7.5, 3.5, 3.5, mix(a, '#ffffff', 0.35)); },
    book: function (g, a, b) { RR(g, 4, 2, 11, 14, a); RR(g, 4, 2, 2, 14, b); RR(g, 13, 3, 2, 12, '#f1e7d0'); RR(g, 8, 6, 4, 4, b); },
    card: function (g, a, b) { RR(g, 4, 2, 10, 14, a); RR(g, 5, 3, 8, 12, mix(a, '#ffffff', 0.3)); P(g, [[9, 5], [12, 9], [9, 13], [6, 9]], b); },
    die: function (g, a, b) { RR(g, 3, 3, 12, 12, a); RR(g, 3, 3, 12, 2, mix(a, '#ffffff', 0.4)); [[6, 7], [9, 10], [12, 13], [12, 7], [6, 13]].forEach(function (p) { E(g, p[0], p[1], 1.2, 1.2, b); }); },
    glove: function (g, a, b) { E(g, 9, 11, 5.5, 5, a); for (var i = 0; i < 4; i++) RR(g, 4.5 + i * 2.6, 3 + (i === 0 || i === 3 ? 2 : 0), 2.3, 7, a); E(g, 3.5, 11, 2, 1.6, a); RR(g, 5, 14, 9, 2, b); },
    hat: function (g, a, b) { RR(g, 1, 13, 16, 2.5, a); RR(g, 4.5, 3, 9, 10.5, a); RR(g, 4.5, 10, 9, 2.5, b); RR(g, 5.5, 4, 1, 6, mix(a, '#ffffff', 0.35)); },
    shoe: function (g, a, b) { P(g, [[2, 13], [3, 7], [8, 7], [11, 10], [16, 11], [16, 14], [2, 14]], a); RR(g, 2, 14, 14, 2.5, b); RR(g, 5, 8, 2, 1, '#ffffff'); RR(g, 7, 9.5, 2, 1, '#ffffff'); },
    spanner: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(-0.78); RR(g, -1.6, -3, 3.2, 11, a); E(g, 0, -5, 4, 4, a); g.globalCompositeOperation = 'destination-out'; RR(g, -1.3, -10, 2.6, 6, '#000'); g.globalCompositeOperation = 'source-over'; E(g, 0, 7, 2.6, 2.6, b || a); g.restore(); },
    cork: function (g, a, b) { P(g, [[5, 15], [13, 15], [12, 6], [6, 6]], a); E(g, 9, 6, 3.2, 1.8, mix(a, '#ffffff', 0.3)); RR(g, 5, 4, 8, 2, b); RR(g, 8, 1, 2, 3, b); },
    sausage: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(-0.6); RR(g, -6, -2.8, 12, 5.6, a); E(g, -6, 0, 2.8, 2.8, a); E(g, 6, 0, 2.8, 2.8, a); RR(g, -4, -2, 7, 1, mix(a, '#ffffff', 0.35)); if (b) RR(g, -6, 2.4, 12, 1, b); g.restore(); },
    pie: function (g, a, b) { for (var i = 0; i < 12; i++) { var t = i / 12 * 6.283; E(g, 9 + Math.cos(t) * 6.5, 9 + Math.sin(t) * 6.5, 1.8, 1.8, a); } E(g, 9, 9, 6.5, 6.5, a); E(g, 9, 9, 4.5, 4.5, b); E(g, 7.5, 7.5, 1, 1, '#ffffff'); },
    pint: function (g, a, b) { RR(g, 4, 4, 9, 12, a); RR(g, 4, 2, 9, 3, b); E(g, 6, 2.5, 2, 1.6, b); E(g, 10, 2, 2, 1.6, b); g.lineWidth = 2; g.strokeStyle = '#d8d0c8'; g.beginPath(); g.arc(13.5, 10, 2.5, -1.4, 1.4); g.stroke(); RR(g, 5, 6, 1, 8, mix(a, '#ffffff', 0.4)); },
    note: function (g, a, b) { E(g, 6, 13.5, 3.4, 2.6, a); RR(g, 8.4, 3, 1.6, 11, a); P(g, [[10, 3], [15, 6], [15, 8], [10, 6]], b || a); },
    moon: function (g, a, b) { E(g, 9, 9, 7, 7, a); g.globalCompositeOperation = 'destination-out'; E(g, 12.5, 6.5, 5.6, 5.6, '#000'); g.globalCompositeOperation = 'source-over'; E(g, 5, 11, 1, 1, b || mix(a, '#000000', 0.3)); },
    crown: function (g, a, b) { P(g, [[2, 15], [2, 5], [6, 10], [9, 3], [12, 10], [16, 5], [16, 15]], a); RR(g, 2, 13, 14, 2, mix(a, '#000000', 0.2)); E(g, 9, 11, 1.5, 1.5, b); E(g, 5, 12, 1, 1, b); E(g, 13, 12, 1, 1, b); },
    bomb: function (g, a, b) { E(g, 8.5, 11, 6, 6, a); RR(g, 7.5, 4, 3, 2, '#6a5a5e'); g.lineWidth = 1.2; g.strokeStyle = '#c8a070'; g.beginPath(); g.moveTo(9, 4); g.quadraticCurveTo(11, 1, 14, 2); g.stroke(); E(g, 14, 2, 1.8, 1.8, b); E(g, 6, 8.5, 1.5, 1.2, mix(a, '#ffffff', 0.5)); },
    flame: function (g, a, b) { E(g, 9, 12, 5.5, 5, a); P(g, [[3.5, 12], [14.5, 12], [11, 4], [9, 7], [7, 1]], a); E(g, 9, 13, 2.8, 2.8, b); P(g, [[6.5, 13], [11.5, 13], [9, 7.5]], b); },
    leaf: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(-0.7); E(g, 0, 0, 4.5, 8, a); RR(g, -0.5, -8, 1, 16, b || mix(a, '#000000', 0.3)); g.restore(); },
    fish: function (g, a, b) { E(g, 8, 9, 6, 4, a); P(g, [[13, 9], [17, 5], [17, 13]], b || a); E(g, 5, 8, 1, 1, '#12040a'); },
    egg: function (g, a, b) { E(g, 9, 10, 6, 7, a); E(g, 9, 7, 4.6, 5, a); E(g, 7, 6, 1.4, 2, mix(a, '#ffffff', 0.6)); if (b) { E(g, 11, 11, 1.2, 1.2, b); E(g, 7, 13, 1, 1, b); E(g, 12, 7, 0.9, 0.9, b); } },
    candle: function (g, a, b) { RR(g, 6, 7, 6, 10, a); E(g, 9, 7, 3, 1, mix(a, '#ffffff', 0.3)); RR(g, 8.5, 4, 1, 3, '#12040a'); E(g, 9, 3, 1.6, 2.4, b); },
    chain: function (g, a, b) { g.lineWidth = 2; g.strokeStyle = a; [[5, 5], [9, 9], [13, 13]].forEach(function (p, i) { g.beginPath(); g.ellipse(p[0], p[1], 3.4, 2, i % 2 ? -0.78 : 0.78, 0, 6.3); g.stroke(); }); },
    goggles: function (g, a, b) { RR(g, 1, 8, 16, 2, '#16121a'); E(g, 5.5, 9, 4, 4, a); E(g, 12.5, 9, 4, 4, a); E(g, 5.5, 9, 2.6, 2.6, b); E(g, 12.5, 9, 2.6, 2.6, b); E(g, 4.5, 8, 0.8, 0.8, '#ffffff'); E(g, 11.5, 8, 0.8, 0.8, '#ffffff'); },
    lips: function (g, a, b) { E(g, 9, 8, 7.5, 3, a); E(g, 9, 11, 6.5, 3, mix(a, '#000000', 0.15)); RR(g, 2.5, 9, 13, 1, '#12040a'); E(g, 7, 7.5, 1.4, 0.8, '#ffffff'); },
    bow: function (g, a, b) { P(g, [[9, 9], [2, 4], [2, 14]], a); P(g, [[9, 9], [16, 4], [16, 14]], a); E(g, 9, 9, 2.4, 2.4, b || mix(a, '#000000', 0.3)); },
    cig: function (g, a, b) { g.save(); g.translate(9, 10); g.rotate(-0.5); RR(g, -7, -1.6, 10, 3.2, '#f6f2ea'); RR(g, 3, -1.6, 4, 3.2, a); RR(g, -8, -1.6, 1.5, 3.2, b); g.restore(); E(g, 3, 5, 1.6, 1.6, '#a6968f'); E(g, 4, 2, 1.2, 1.2, '#a6968f'); },
    bag: function (g, a, b) { E(g, 9, 11.5, 6.5, 5.5, a); P(g, [[6, 8], [12, 8], [13, 3], [5, 3]], a); RR(g, 5.5, 6, 7, 2, b); E(g, 7, 10, 1.4, 1.4, mix(a, '#ffffff', 0.4)); },
    fork: function (g, a, b) { RR(g, 8, 8, 2, 9, b || a); RR(g, 4.5, 6, 9, 3, a); for (var i = 0; i < 4; i++) RR(g, 4.5 + i * 2.6, 1, 1.6, 6, a); },
    bolt: function (g, a, b) { P(g, [[10, 1], [4, 10], [8.5, 10], [6.5, 17], [14, 7], [9.5, 7], [12, 1]], a); if (b) P(g, [[10, 3], [7, 9], [9, 9]], b); },
    shield: function (g, a, b) { P(g, [[3, 3], [15, 3], [15, 9], [9, 16], [3, 9]], a); RR(g, 8, 4, 2, 10, b); RR(g, 4, 7, 10, 2, b); },
    sword: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(0.78); RR(g, -1.4, -8.5, 2.8, 11, a); P(g, [[-1.4, -8.5], [1.4, -8.5], [0, -10.5]], a); RR(g, -4, 2.5, 8, 2, b); RR(g, -1, 4.5, 2, 4, '#6a3a1a'); g.restore(); },
    wand: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(0.78); RR(g, -1, -3, 2, 12, a); g.restore(); SH.star(g, b, '#ffffff'); },
    bell: function (g, a, b) { P(g, [[3, 14], [5, 6], [9, 3], [13, 6], [15, 14]], a); RR(g, 2, 13, 14, 2, mix(a, '#000000', 0.2)); E(g, 9, 15.5, 1.8, 1.8, b); },
    disc: function (g, a, b) { E(g, 9, 9, 7.5, 7.5, a); g.lineWidth = 0.7; g.strokeStyle = mix(a, '#ffffff', 0.2); g.beginPath(); g.arc(9, 9, 5.5, 0, 6.3); g.stroke(); E(g, 9, 9, 2.8, 2.8, b); E(g, 9, 9, 0.7, 0.7, '#12040a'); },
    sock: function (g, a, b) { P(g, [[6, 1], [12, 1], [12, 11], [15, 14], [13, 17], [6, 14]], a); RR(g, 6, 1, 6, 3, b); RR(g, 6, 6, 6, 1, b); },
    jar: function (g, a, b) { RR(g, 4, 5, 10, 11, mix(a, '#ffffff', 0.45)); RR(g, 5, 8, 8, 7, a); RR(g, 4, 2, 10, 3, b); RR(g, 5, 6, 1, 8, '#ffffff'); },
    scroll: function (g, a, b) { RR(g, 4, 4, 10, 10, a); E(g, 4, 9, 2, 5.5, mix(a, '#000000', 0.2)); E(g, 14, 9, 2, 5.5, mix(a, '#000000', 0.2)); RR(g, 6, 6, 6, 1, b); RR(g, 6, 9, 5, 1, b); RR(g, 6, 12, 6, 1, b); },
    lipstick: function (g, a, b) { RR(g, 6, 9, 6, 8, b || '#1a161a'); RR(g, 7, 5, 4, 5, '#d8b050'); P(g, [[7, 5], [11, 5], [11, 1], [7, 3]], a); },
    glass: function (g, a, b) { P(g, [[5, 1], [13, 1], [11, 9], [7, 9]], mix(a, '#ffffff', 0.5)); P(g, [[5.6, 3], [12.4, 3], [10.8, 8.5], [7.2, 8.5]], a); RR(g, 8.5, 9, 1, 6, '#e8e2d4'); RR(g, 6, 15, 6, 1.5, '#e8e2d4'); E(g, 8, 5, 0.6, 0.6, '#ffffff'); E(g, 10, 4, 0.6, 0.6, '#ffffff'); if (b) E(g, 13.5, 2, 1.5, 1.5, b); },
    boot: function (g, a, b) { P(g, [[6, 1], [11, 1], [11, 12], [15, 14], [15, 16], [6, 16]], a); RR(g, 6, 15, 10, 2, b); RR(g, 10, 2, 1, 9, b); },
    comb: function (g, a, b) { RR(g, 2, 5, 14, 4, a); for (var i = 0; i < 7; i++) RR(g, 2.5 + i * 2, 9, 1.2, 6, a); RR(g, 3, 6, 12, 1, b || mix(a, '#ffffff', 0.4)); },
    tail: function (g, a, b) { P(g, [[5, 1], [13, 1], [12, 9], [10, 12], [8, 12], [6, 9]], a); P(g, [[9, 11], [2, 17], [8, 15]], b); P(g, [[9, 11], [16, 17], [10, 15]], b); },
    anchor: function (g, a, b) { RR(g, 8, 4, 2, 11, a); g.lineWidth = 2; g.strokeStyle = a; g.beginPath(); g.arc(9, 10, 6, 0.3, 2.84); g.stroke(); RR(g, 5, 6, 8, 2, a); g.beginPath(); g.arc(9, 3, 1.8, 0, 6.3); g.stroke(); if (b) E(g, 9, 15, 1, 1, b); },
    cheese: function (g, a, b) { P(g, [[2, 14], [16, 14], [16, 8], [2, 10]], a); P(g, [[2, 10], [16, 8], [13, 4]], mix(a, '#ffffff', 0.35)); E(g, 6, 12, 1.4, 1.2, b || mix(a, '#000000', 0.25)); E(g, 12, 11, 1, 1, b || mix(a, '#000000', 0.25)); },
    cloud: function (g, a, b) { E(g, 6, 11, 4, 3.5, a); E(g, 11, 9, 5, 5, a); E(g, 14, 12, 3, 3, a); RR(g, 4, 11, 12, 3.5, a); if (b) { RR(g, 6, 15, 1, 2, b); RR(g, 10, 15, 1, 3, b); RR(g, 13, 15, 1, 2, b); } },
    sun: function (g, a, b) { for (var i = 0; i < 8; i++) { var t = i / 8 * 6.283; P(g, [[9 + Math.cos(t - 0.25) * 5, 9 + Math.sin(t - 0.25) * 5], [9 + Math.cos(t + 0.25) * 5, 9 + Math.sin(t + 0.25) * 5], [9 + Math.cos(t) * 8.5, 9 + Math.sin(t) * 8.5]], b); } E(g, 9, 9, 5, 5, a); },
    amp: function (g, a, b) { RR(g, 3, 2, 12, 15, a); E(g, 9, 11, 4, 4, '#2a242c'); E(g, 9, 11, 1.6, 1.6, b); RR(g, 4, 3, 10, 3, mix(a, '#ffffff', 0.25)); E(g, 6, 4.5, 0.8, 0.8, b); E(g, 9, 4.5, 0.8, 0.8, b); },
    mask: function (g, a, b) { E(g, 9, 9, 7.5, 6, a); E(g, 6, 8, 2, 1.6, '#12040a'); E(g, 12, 8, 2, 1.6, '#12040a'); RR(g, 6, 12, 6, 1, b || '#12040a'); },
    smiley: function (g, a, b) { E(g, 9, 9, 7, 7, a); E(g, 6.5, 7, 1, 1.6, b); E(g, 11.5, 7, 1, 1.6, b); g.lineWidth = 1.3; g.strokeStyle = b; g.beginPath(); g.arc(9, 9, 4, 0.4, 2.74); g.stroke(); },
    hand: function (g, a, b) { RR(g, 5, 8, 8, 8, a); for (var i = 0; i < 4; i++) RR(g, 5 + i * 2.1, 2 + (i === 0 ? 2 : 0), 1.8, 7, a); P(g, [[13, 10], [16, 6], [17, 8], [13, 13]], a); if (b) RR(g, 5, 14, 8, 2, b); },
    rose: function (g, a, b) { RR(g, 8.5, 9, 1.4, 8, '#3a8a2a'); E(g, 11, 13, 2, 1, '#3a8a2a'); E(g, 9, 6, 5, 4.6, a); g.lineWidth = 1; g.strokeStyle = mix(a, '#000000', 0.35); g.beginPath(); g.arc(9, 6, 2.4, 0, 4.5); g.stroke(); },
    pad: function (g, a, b) { RR(g, 2, 6, 14, 8, a); E(g, 3, 11, 3, 4, a); E(g, 15, 11, 3, 4, a); RR(g, 4, 9, 4, 1.4, b); RR(g, 5.3, 7.6, 1.4, 4, b); E(g, 12, 8.5, 1, 1, b); E(g, 14, 10.5, 1, 1, b); },
    syrup: function (g, a, b) { SH.bottle(g, a, b); },
    hammer: function (g, a, b) { g.save(); g.translate(9, 9); g.rotate(-0.6); RR(g, -1, -3, 2, 11, '#8a5a30'); RR(g, -5, -7, 10, 5, a); RR(g, -5, -7, 10, 1.5, b || mix(a, '#ffffff', 0.4)); g.restore(); }
  };
  function E(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, 6.2832); g.fill(); }
  function RR(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  function P(g, pts, c) { g.fillStyle = c; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); g.fill(); }
  function icon(name, shape, a, b) { var q = cv(18, 18); (SH[shape] || SH.orb)(q.g, a, b || mix(a, '#000000', 0.35)); crisp(q.c, true); X[name] = [0, 0, 18, 18, q.c]; return q.c; }
  /* tears that look like who fired them */
  function tearIcon(name, fn) { var q = cv(10, 10); fn(q.g); crisp(q.c, true); X[name] = [0, 0, 10, 10, q.c]; }
  tearIcon('gr6_pearl', function (g) { E(g, 5, 5, 3.6, 3.6, '#f6eef0'); E(g, 6, 6, 1.8, 1.8, '#ffb0d0'); E(g, 4, 4, 1, 1, '#ffffff'); });
  tearIcon('gr6_pie', function (g) { E(g, 5, 5, 3.8, 3.8, '#d88a3a'); E(g, 5, 5, 2.3, 2.3, '#f2dea0'); E(g, 4, 4, 0.7, 0.7, '#ffffff'); });
  tearIcon('gr6_cork', function (g) { P(g, [[2.5, 7.5], [7.5, 7.5], [6.8, 3], [3.2, 3]], '#c89060'); RR(g, 2.5, 1.5, 5, 2, '#e8c040'); E(g, 5, 7.5, 2.5, 1, '#a87040'); });
  tearIcon('gr6_nut', function (g) { P(g, [[5, 1], [8.6, 3], [8.6, 7], [5, 9], [1.4, 7], [1.4, 3]], '#b8bcc4'); E(g, 5, 5, 1.6, 1.6, '#4a4a54'); RR(g, 3, 2, 2, 1, '#ffffff'); });
  tearIcon('gr6_gflame', function (g) { E(g, 5, 6, 3.4, 3, '#5ad81a'); P(g, [[1.8, 6], [8.2, 6], [6, 1], [5, 3], [3.5, 0.5]], '#5ad81a'); E(g, 5, 6.5, 1.6, 1.6, '#d8ff9a'); });
  KIT.grIcon = icon; KIT.grMix = mix;
  window.__gr246 = { SH: SH, icon: icon, crisp: crisp, cv: cv, E: E, RR: RR, P: P, mix: mix };
})();
