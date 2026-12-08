/* ---------- update 243 (his ask: "we need to implement these characters in to the rest of the games, especially cum city
   nights ... these characters need a passive in all games and they need good models based off cumheads model, really
   really focus on this one"): Jizzelle, Big Wad and Dribbles, the same species as Cumhead, built the way his model is
   (a droplet head with the tip curling over and the little drop flicking off above it, white cartoon gloves, chunky boots),
   from his three pictures:
   - JIZZELLE: pale pink droplet, big lashed eyes with pink eye shadow, a red bow, silver hoops, a black cropped jacket with
     red trim and her THE DROP badge, a black corset with red lacing, a chain choker with a red gem, a black ruffled skirt
     with a red underskirt and chains, garter straps, fishnets, knee high platform boots with red laces and buckles, chain
     bracelets.
   - BIG WAD: a big grey cream droplet with a red mohawk, a scowl, a scar, stubble, rings in his ear and a cigarette, a
     spiked and studded leather jacket with badges over a ripped skull tee, a red plaid shirt round his waist, ripped black
     trousers with plaid patches, safety pins and a chain, combat boots with red laces.
   - DRIBBLES: a small peach droplet with goggles and green spiral lenses up on his forehead, tongue out, a baggy black
     tee with a green dripping smiley over green striped sleeves, black trip pants with green straps, pouches and a chain,
     platform shoes with green laces.
   The faces are painted on the colour of the head, so the face is part of the head (no patch). The tip of every droplet
   head (Cumhead's too) is one smooth piece that curls over, with no crooked join or gap by the drip.
   In the city: THE DROP, Jizzelle's nightclub in the red light district (neon sign, a lit dance floor, a DJ booth with
   PulsarOctopus on the decks, VIP booths, podiums, a mirror ball, dancers, its own drinks); Big Wad runs Cum Motors (Saba
   keeps his Hemporium); Dribbles works the bays at Cream Customs; their cars are parked outside their places (Jizzelle's
   black and pink Spunkster GT, Big Wad's black Load Bearer pickup, Dribbles' black and green Cumborghini with green
   underglow); two jobs each, with their friends in them; they walk their districts with their own lines and voices;
   and they are playable in Cum City Online with their stats, passives and lore. ---------- */
(function () {
  var K = '#12040a', SLV = '#cfd0d8', GLV = '#f4efe6';
  var JZ = '#f4c6cc', BW = '#ddd0bc', DB = '#f2cf9e';
  /* ================= the faces (painted mirrored, as the head shows its texture mirrored) ================= */
  function mirror(g) { g.translate(128, 0); g.scale(-1, 1); }
  function bigEye(g, x, y, rx, ry, px, py) { fEll(g, x, y, rx, ry, '#fffaf0', K, 5); fEll(g, x + px, y + py, rx * 0.66, ry * 0.66, K);
    g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(x + px, y + py); g.lineTo(x + px - rx * 0.6, y + py - ry * 0.45); g.lineTo(x + px - rx * 0.05, y + py - ry * 0.62); g.closePath(); g.fill(); }
  function sweat(g, x, y, col, line) { g.globalAlpha = 0.6; fShape(g, [[x, y], [x - 6, y + 14, x, y + 20], [x + 6, y + 14, x, y]], col, line, 2); g.globalAlpha = 1; }
  HIPAINT.f_jizz243 = face(function (g) { mirror(g);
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
  HIPAINT.f_wad243 = face(function (g) { mirror(g);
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
  HIPAINT.f_drib243 = face(function (g) { mirror(g);
    bigEye(g, 46, 64, 14, 17, -5, 2); bigEye(g, 84, 62, 14, 17, -5, 2);
    fLine(g, [[30, 44], [44, 30, 60, 38]], 4); fLine(g, [[70, 42], [84, 38, 98, 42]], 4); fLine(g, [[62, 34], [66, 30]], 2);
    fLine(g, [[44, 94], [50, 88], [56, 94], [62, 88], [68, 94], [74, 88], [80, 94], [86, 90]], 4);
    fShape(g, [[54, 94], [52, 108, 61, 110], [70, 108, 68, 94]], '#ff8aa8', K, 3); fLine(g, [[61, 96], [61, 104]], 1.6, '#c44a6a');
    fLine(g, [[104, 70], [114, 76, 106, 84]], 3.5);
    sweat(g, 20, 54, '#fff4e4', '#c8a070');
    g.fillStyle = 'rgba(200,130,90,.6)'; [[26, 80], [32, 84], [24, 86], [100, 78]].forEach(function (d) { g.beginPath(); g.arc(d[0], d[1], 1.7, 0, 6.3); g.fill(); });
    g.globalAlpha = 0.35; fEll(g, 28, 84, 8, 5, '#e8906a'); fEll(g, 100, 82, 8, 5, '#e8906a'); g.globalAlpha = 1;
  }, DB);
  /* the prints and little textures */
  HIPAINT.fishnet243 = function (c) { c.fillStyle = '#e8c4c4'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#140a0e'; c.lineWidth = 2.2; for (var i = -64; i < 128; i += 16) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 64, 64); c.stroke(); c.beginPath(); c.moveTo(i + 64, 0); c.lineTo(i, 64); c.stroke(); } };
  HIPAINT.dropbadge243 = function (c) { c.fillStyle = '#12040a'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#d8b050'; c.lineWidth = 3; c.strokeRect(3, 12, 58, 40); c.fillStyle = '#e8c060'; c.textAlign = 'center'; c.font = 'bold 9px "Archivo Narrow", sans-serif'; c.save(); c.translate(64, 0); c.scale(-1, 1); c.fillText('THE', 32, 24); c.font = 'bold 13px "Archivo Narrow", sans-serif'; c.fillText('DROP', 34, 38); c.font = 'bold 6px "Archivo Narrow", sans-serif'; c.fillText('NIGHTCLUB', 32, 48); c.restore(); };
  HIPAINT.skulltee243 = face(function (g) { mirror(g); g.fillStyle = '#12040a'; fEll(g, 64, 56, 26, 24, '#12040a'); g.fillRect(50, 70, 28, 18); fEll(g, 54, 56, 7, 8, '#e8e0d0'); fEll(g, 74, 56, 7, 8, '#e8e0d0'); fShape(g, [[64, 64], [60, 72], [68, 72]], '#e8e0d0');
    g.fillStyle = '#e8e0d0'; for (var i = 0; i < 4; i++) g.fillRect(53 + i * 6.5, 80, 3, 7); g.fillStyle = '#2a2422'; [[30, 100, 10, 6], [96, 92, 8, 5], [70, 112, 12, 5]].forEach(function (h) { g.beginPath(); g.ellipse(h[0], h[1], h[2], h[3], 0.4, 0, 6.3); g.fill(); }); }, '#e4ded0');
  HIPAINT.smiley243 = face(function (g) { mirror(g); g.strokeStyle = '#9aff2a'; g.lineWidth = 5; g.beginPath(); g.arc(64, 58, 26, 0, 6.3); g.stroke(); for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g.beginPath(); g.moveTo(64 + Math.cos(a) * 28, 58 + Math.sin(a) * 28); g.lineTo(64 + Math.cos(a) * 34, 58 + Math.sin(a) * 34); g.stroke(); }
    g.lineWidth = 4; [[52, 50], [76, 50]].forEach(function (e) { g.beginPath(); g.moveTo(e[0] - 5, e[1] - 5); g.lineTo(e[0] + 5, e[1] + 5); g.moveTo(e[0] + 5, e[1] - 5); g.lineTo(e[0] - 5, e[1] + 5); g.stroke(); });
    g.beginPath(); g.moveTo(48, 68); g.lineTo(54, 63); g.lineTo(60, 69); g.lineTo(66, 63); g.lineTo(72, 69); g.lineTo(78, 64); g.stroke(); g.fillStyle = '#9aff2a'; [[46, 82, 18], [62, 84, 26], [80, 82, 14]].forEach(function (d) { g.fillRect(d[0] - 2.5, d[1], 5, d[2]); g.beginPath(); g.arc(d[0], d[1] + d[2], 4, 0, 6.3); g.fill(); }); }, '#141016');
  HIPAINT.spiral243 = face(function (g) { g.strokeStyle = '#10180a'; g.lineWidth = 7; [52, 34, 16].forEach(function (r) { g.beginPath(); g.arc(64, 64, r, 0, 6.3); g.stroke(); }); g.fillStyle = '#10180a'; g.beginPath(); g.arc(64, 64, 6, 0, 6.3); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(46, 40, 10, 6, -0.6, 0, 6.3); g.fill(); }, '#9aff2a');
  HIPAINT.plaid243 = function (c) { c.fillStyle = '#a8141e'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(10,4,6,.55)'; for (var i = 0; i < 64; i += 16) { c.fillRect(i, 0, 6, 64); c.fillRect(0, i, 64, 6); } c.fillStyle = 'rgba(255,200,200,.25)'; for (i = 8; i < 64; i += 16) { c.fillRect(i, 0, 1.5, 64); c.fillRect(0, i, 64, 1.5); } };
  HIPAINT.star243 = function (c) { c.fillStyle = '#1c171c'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#9aff2a'; c.lineWidth = 5; c.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 11 : 26; c.lineTo(32 + Math.cos(a) * r, 34 + Math.sin(a) * r); } c.closePath(); c.stroke(); };
  HIPAINT.check243 = function (c) { c.fillStyle = '#1c171c'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#9aff2a'; for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) if ((x + y) % 2) c.fillRect(8 + x * 12, 8 + y * 12, 12, 12); };

  /* ================= pieces ================= */
  function ring(m, c, r, axis, col, n, rad) { n = n || 10; for (var i = 0; i < n; i++) { var a0 = i / n * 6.2832, a1 = (i + 1) / n * 6.2832; function P(a) { var u = Math.cos(a) * r, v = Math.sin(a) * r; return axis === 'x' ? [c[0], c[1] + u, c[2] + v] : axis === 'z' ? [c[0] + u, c[1] + v, c[2]] : [c[0] + u, c[1], c[2] + v]; } tub(m, P(a0), P(a1), rad, rad, col, 5); } }
  function chainArc(m, a, b, sag, n, col, sz) { sz = sz || 1; for (var k = 0; k <= n; k++) { var t = k / n, s = Math.sin(t * Math.PI) * sag; ell(m, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - s, a[2] + (b[2] - a[2]) * t + s * 0.25, 0.011 * sz, k % 2 ? 0.016 * sz : 0.009 * sz, k % 2 ? 0.009 * sz : 0.016 * sz, col || SLV, 6, 3); } }
  function stud(m, x, y, z, r) { ell(m, x, y, z, r || 0.012, r || 0.012, r || 0.012, SLV, 6, 3); }
  function spike(m, p, d, l, r) { tub(m, p, [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l], r, 0, SLV, 6, { cap0: 1 }); }
  function glove(al, sd, D, cuffCol) { var s = sd === 'L' ? 1 : -1, A = D.arm, H2 = D.hand;
    tub(al, [0, -D.al + 0.01, 0], [0, -D.al - 0.04, 0], A * 1.25, A * 1.4, GLV, 10, { cap: 1 }); if (cuffCol) tub(al, [0, -D.al + 0.012, 0], [0, -D.al - 0.006, 0], A * 1.32, A * 1.36, cuffCol, 10);
    var hy = -D.al - 0.04 - H2 * 0.55;
    if (sd === 'R') { var fy0 = -D.al - 0.04 - H2 * 0.6; ell(al, 0, fy0 + H2 * 0.15, 0, H2 * 0.82, H2 * 0.8, H2 * 0.95, GLV, 12, 7);
      for (var f = 0; f < 4; f++) { var fz = (f - 1.5) * H2 * 0.48; ell(al, s * -H2 * 0.62, fy0 - H2 * 0.2, fz, H2 * 0.36, H2 * 0.38, H2 * 0.26, GLV, 8, 5); ell(al, s * -H2 * 0.25, fy0 - H2 * 0.62, fz, H2 * 0.34, H2 * 0.3, H2 * 0.25, GLV, 8, 4); }
      tub(al, [s * H2 * 0.75, fy0 + H2 * 0.25, H2 * 0.3], [s * H2 * 0.35, fy0 - H2 * 0.55, H2 * 0.55], H2 * 0.32, H2 * 0.26, GLV, 7, { cap: 1 });
      [-1, 0, 1].forEach(function (k) { bxp(al, s * H2 * 0.78, fy0 + H2 * 0.1, k * H2 * 0.3 - 0.003, s * H2 * 0.82, fy0 + H2 * 0.6, k * H2 * 0.3 + 0.003, '#bdb6aa'); }); }
    else { ell(al, 0, hy, 0.005, H2 * 0.9, H2 * 0.95, H2 * 0.62, GLV, 10, 6);
      for (var f2 = 0; f2 < 3; f2++) { var fx = (f2 - 1) * H2 * 0.55, fy = hy - H2 * 0.6; tub(al, [fx, fy + H2 * 0.15, 0.02], [fx, fy - H2 * 0.55, 0.05], H2 * 0.3, H2 * 0.27, GLV, 6, { cap: 1 }); }
      tub(al, [s * H2 * 0.7, hy + H2 * 0.15, 0.03], [s * H2 * 1.15, hy - H2 * 0.35, 0.08], H2 * 0.3, H2 * 0.24, GLV, 6, { cap: 1 });
      [-1, 0, 1].forEach(function (k) { bxp(al, k * H2 * 0.3 - 0.003, hy + H2 * 0.3, H2 * 0.6, k * H2 * 0.3 + 0.003, hy + H2 * 0.75, H2 * 0.63, '#bdb6aa'); }); } }
  /* the droplet head the way Cumhead's is: the tip curling over (to the left as you face them), the drop above */
  /* update 243 (his ask: the tip of Cumhead's head near the drip had a crooked bit and a chunk missing): the tip is no longer
     a cone with two tubes stuck on for the curl (they met at an angle and left a gap); the head's own surface rises into the
     tip and bends over to the left as one smooth piece, with more rings near the top so the bend is round */
  function ellD(m, cx, cy, cz, rx, ry, rz, col, seg, rings, o) { o = o || {}; var T = TL('white'), c = C(col), fc = o.face ? TL(o.face) : null, fz = o.fz === undefined ? 0.3 : o.fz, TIPB = 0.75;
    function V(a, b) { var nx = Math.sin(a) * Math.sin(b), nz = Math.cos(a) * Math.sin(b), ny = Math.cos(b), u = b < TIPB ? (TIPB - b) / TIPB : 0, tip = u * TIPB * (o.tip || 0) * (1 + 0.25 * u), bend = (o.curl || 0) * u * u * u;
      var sq = 1 - 0.35 * u * u; return { p: [cx + nx * rx * sq - bend, cy + ny * ry + tip, cz + nz * rz * sq], n: [nx - (o.curl ? u * u * 0.8 : 0), ny, nz], nx: nx, ny: ny, nz: nz }; }
    function bAt(r) { var t = r / rings; return t < 0.5 ? Math.pow(t / 0.5, 1.6) * 0.5 * Math.PI : t * Math.PI; }
    for (var r = 0; r < rings; r++) for (var i = 0; i < seg; i++) { var ba = bAt(r), bb = bAt(r + 1), aa = i / seg * Math.PI * 2, ab = (i + 1) / seg * Math.PI * 2;
      var q = [V(aa, ba), V(ab, ba), V(ab, bb), V(aa, bb)], mz = (q[0].nz + q[1].nz + q[2].nz + q[3].nz) / 4, ns = q.map(function (v) { var n = v.n, l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; });
      if (fc && mz > fz) { var uv = []; q.forEach(function (v) { uv.push(Math.max(0.01, Math.min(0.99, 0.5 - v.nx * 0.5 / (o.fw || 0.85))), Math.max(0.01, Math.min(0.99, 0.5 - v.ny * 0.5 / (o.fh || 0.85) + (o.fdv || 0)))); }); m.quadN(q.map(function (v) { return v.p; }), uv, fc, [0.5, 0.5, 0.5], ns); }
      else m.quadN(q.map(function (v) { return v.p; }), [0.1, 0.1, 0.9, 0.1, 0.9, 0.9, 0.1, 0.9], T, c, ns); } }
  window.ELLD243 = ellD;
  /* the droplet head the way Cumhead's is: the tip rising and curling over (to the left as you face them), the drop above */
  function dropHead(hd, col, fc, r) { ellD(hd, 0, r * 0.95, 0, r * 1.06, r, r * 0.97, col, 18, 18, { face: fc, fz: 0.22, fw: 0.82, fh: 0.82, fdv: 0.02, tip: r * 0.95, curl: r * 0.4 });
    ell(hd, r * 0.44, r * 1.3, r * 0.75, 0.035, 0.05, 0.02, '#ffffff', 6, 3); }
  function dripM(col, k) { var dr = M(); ell(dr, 0, 0, 0, 0.068 * k, 0.072 * k, 0.064 * k, col, 12, 7); tub(dr, [0.025 * k, -0.045 * k, 0], [0.055 * k, -0.1 * k, 0], 0.045 * k, 0.024 * k, col, 8); tub(dr, [0.055 * k, -0.1 * k, 0], [0.07 * k, -0.15 * k, 0], 0.024 * k, 0.004, col, 6); ell(dr, -0.022 * k, 0.03 * k, 0.05 * k, 0.018 * k, 0.024 * k, 0.01 * k, '#ffffff', 5, 3); return dr.upload(); }

  /* ================= JIZZELLE ================= */
  function buildJizz() { var D = { lu: 0.37, ll: 0.34, tor: 0.37, shW: 0.17, hipW: 0.09, au: 0.215, al: 0.19, arm: 0.04, hand: 0.072, leg: 0.06, neck: 0.03 }, P = {}, BLK = '#151116', RED = '#c4121c', SK = JZ;
    // hips: a black ruffled skirt over a red underskirt, chains across it, O-rings
    var hp = M(); ell(hp, 0, 0.0, 0, 0.15, 0.11, 0.12, BLK, 10, 5);
    lathe(hp, [[0.11, 0.135, 0.11], [0.05, 0.165, 0.135], [-0.02, 0.21, 0.17], [-0.08, 0.245, 0.2]], BLK, 16); lathe(hp, [[-0.06, 0.24, 0.195], [-0.12, 0.27, 0.225]], RED, 16);
    for (var r = 0; r < 18; r++) { var a = r / 18 * 6.2832; ell(hp, Math.sin(a) * 0.248, -0.085, Math.cos(a) * 0.205, 0.045, 0.02, 0.04, BLK, 6, 3); }
    tub(hp, [0, 0.105, 0], [0, 0.11, 0], 0.137, 0.137, RED, 14); /* the waist trim */
    [-1, 1].forEach(function (s) { ring(hp, [s * 0.15, 0.04, 0.12], 0.022, 'z', SLV, 8, 0.005); });
    chainArc(hp, [0.15, 0.025, 0.12], [-0.15, 0.025, 0.12], 0.09, 15); chainArc(hp, [0.17, 0.02, 0.1], [0.215, -0.07, 0.06], 0.03, 6);
    P.hips = hp.upload();
    // torso: the corset (red piping and lacing), her chest, the cropped jacket open at the front with red trim, the badge, the choker
    var to = M(), T = D.tor; ell(to, 0, T * 0.42, 0, 0.14, T * 0.5, 0.11, BLK, 12, 7);
    [-1, 1].forEach(function (s) { ell(to, s * 0.068, T * 0.74, 0.07, 0.083, 0.075, 0.07, BLK, 10, 6); tub(to, [s * 0.14, T * 0.74, 0.04], [s * 0.02, T * 0.83, 0.12], 0.009, 0.009, RED, 5); tub(to, [s * 0.02, T * 0.83, 0.12], [0, T * 0.78, 0.13], 0.009, 0.009, RED, 5);
      tub(to, [s * 0.045, T * 0.08, 0.105], [s * 0.04, T * 0.7, 0.135], 0.008, 0.008, RED, 5); tub(to, [s * 0.12, T * 0.1, 0.07], [s * 0.13, T * 0.66, 0.1], 0.007, 0.007, RED, 5); });
    ell(to, 0, T * 0.9, 0.045, 0.12, 0.06, 0.08, SK, 10, 5); ell(to, 0, T * 0.96, 0.0, 0.1, 0.05, 0.08, SK, 8, 4); /* her chest above the corset */
    for (var l = 0; l < 5; l++) { var y = T * (0.16 + l * 0.11); tub(to, [0.04, y, 0.122], [-0.04, y + T * 0.08, 0.128], 0.006, 0.006, RED, 4); tub(to, [-0.04, y, 0.122], [0.04, y + T * 0.08, 0.128], 0.006, 0.006, RED, 4); stud(to, 0.045, y, 0.12, 0.007); stud(to, -0.045, y, 0.12, 0.007); }
    ell(to, 0, T * 0.66, -0.015, 0.185, T * 0.42, 0.15, BLK, 12, 7, { only: 'back' }); /* the jacket */
    tub(to, [0, T * 0.1, -0.11], [0, T * 0.1, -0.08], 0.17, 0.17, BLK, 12);
    [-1, 1].forEach(function (s) { var x0 = s * 0.13, x1 = s * 0.185; bxp(to, Math.min(x0, x1), T * 0.38, 0.06, Math.max(x0, x1), T * 1.0, 0.115, BLK); bxp(to, Math.min(x0, x1) + (s > 0 ? -0.006 : 0.05), T * 0.38, 0.105, Math.min(x0, x1) + (s > 0 ? 0.0 : 0.056), T * 1.0, 0.121, RED);
      bxp(to, Math.min(x0, x1), T * 0.35, 0.06, Math.max(x0, x1), T * 0.39, 0.12, RED);
      tub(to, [s * 0.1, T * 1.02, 0.07], [s * 0.2, T * 0.86, 0.12], 0.018, 0.03, BLK, 6, { cap: 1 }); /* the lapel */ });
    ell(to, 0, T * 1.04, -0.05, 0.15, 0.07, 0.1, BLK, 12, 5, { only: 'back' }); ell(to, 0, T * 1.1, -0.065, 0.152, 0.012, 0.102, RED, 12, 3, { only: 'back' }); /* the turned up collar, at the back */
    bxp(to, -0.19, T * 0.68, 0.1, -0.135, T * 0.78, 0.128, '#d8b050', TL('dropbadge243'));
    for (var c = 0; c < 14; c++) { var ca = c / 14 * 6.2832; ell(to, Math.sin(ca) * 0.075, T * 1.06 + (Math.cos(ca) > 0.5 ? -0.012 : 0), Math.cos(ca) * 0.065, 0.012, c % 2 ? 0.014 : 0.008, 0.01, SLV, 5, 3); }
    ell(to, 0, T * 0.97, 0.115, 0.018, 0.022, 0.012, '#d0101c', 7, 4); ell(to, 0, T * 0.97, 0.104, 0.024, 0.028, 0.01, SLV, 7, 4);
    P.torso = to.upload();
    // the head: pale pink, the bow on her right, silver hoops
    var hd = M(); dropHead(hd, JZ, 'f_jizz243', 0.31);
    var kn = [-0.22, 0.5, 0.11]; ell(hd, kn[0], kn[1], kn[2], 0.045, 0.045, 0.04, RED, 8, 5);
    tub(hd, kn, [-0.3, 0.62, 0.12], 0.035, 0.075, RED, 9, { cap: 1 }); tub(hd, kn, [-0.36, 0.48, 0.08], 0.035, 0.07, RED, 9, { cap: 1 }); ell(hd, -0.31, 0.61, 0.11, 0.05, 0.075, 0.05, RED, 8, 5); ell(hd, -0.36, 0.48, 0.08, 0.045, 0.07, 0.05, RED, 8, 5);
    tub(hd, kn, [-0.28, 0.36, 0.14], 0.022, 0.01, '#a00c16', 5, { cap: 1 }); tub(hd, kn, [-0.33, 0.38, 0.1], 0.022, 0.01, '#a00c16', 5, { cap: 1 });
    [-1, 1].forEach(function (s) { ring(hd, [s * 0.3, 0.1, 0.02], 0.045, 'x', SLV, 12, 0.007); });
    P.head = hd.upload(); P.drip = dripM(JZ, 0.85);
    ['L', 'R'].forEach(function (sd) { var s = sd === 'L' ? 1 : -1, A = D.arm;
      var au = M(); ell(au, 0, -0.01, 0, A * 1.45, A * 1.35, A * 1.4, BLK, 10, 5); lathe(au, [[0, A * 1.3], [-D.au * 0.4, A * 1.15], [-D.au, A * 1.05]], BLK, 10); P['au' + sd] = au.upload();
      var al = M(); ell(al, 0, 0, 0, A * 1.05, A * 1.05, A * 1.05, BLK, 8, 4); lathe(al, [[0, A * 1.05], [-D.al * 0.5, A * 1.0], [-D.al * 0.62, A * 0.98]], BLK, 10); tub(al, [0, -D.al * 0.58, 0], [0, -D.al * 0.68, 0], A * 1.08, A * 1.12, RED, 10);
      lathe(al, [[-D.al * 0.62, A * 0.82], [-D.al, A * 0.7]], SK, 8); glove(al, sd, D); for (var k = 0; k < 10; k++) { var b = k / 10 * 6.2832; ell(al, Math.sin(b) * A * 1.45, -D.al - 0.012 + (k % 2) * 0.008, Math.cos(b) * A * 1.45, 0.009, 0.011, 0.009, SLV, 5, 3); }
      P['al' + sd] = al.upload();
      // the thigh in fishnets, a garter strap and its ring, the top band
      var L = D.leg, lu = M(), net = { T: TL('fishnet243') }; ell(lu, 0, -0.02, 0, L * 1.3, L * 1.2, L * 1.25, '#e8c4c4', 10, 5, net); lathe(lu, [[0, L * 1.28], [-D.lu * 0.4, L * 1.22], [-D.lu * 0.8, L * 1.0], [-D.lu, L * 0.92]], '#e8c4c4', 12, net);
      tub(lu, [0, -D.lu * 0.42, 0], [0, -D.lu * 0.5, 0], L * 1.24, L * 1.22, BLK, 12); bxp(lu, -0.012, -D.lu * 0.45, L * 1.15, 0.012, 0.0, L * 1.3, BLK); ring(lu, [0, -D.lu * 0.43, L * 1.28], 0.016, 'z', SLV, 8, 0.004);
      P['lu' + sd] = lu.upload();
      // the shin: a knee high platform boot, red laces up the front, two buckled straps
      var ll = M(), y0 = -D.ll + 0.08; ell(ll, 0, 0.02, 0.01, L * 1.12, L * 1.0, L * 1.12, '#0e0b0e', 10, 5);
      lathe(ll, [[0.06, L * 1.2], [-D.ll * 0.2, L * 1.12, L * 1.18], [-D.ll * 0.5, L * 1.05], [y0 + 0.02, L * 0.95]], '#0e0b0e', 12);
      for (var x = 0; x < 6; x++) { var ly = -0.01 - x * (D.ll - 0.1) / 6; tub(ll, [0.03, ly, L * 1.13], [-0.03, ly - 0.03, L * 1.13], 0.0045, 0.0045, RED, 4); tub(ll, [-0.03, ly, L * 1.13], [0.03, ly - 0.03, L * 1.13], 0.0045, 0.0045, RED, 4); }
      [0.03, -D.ll * 0.45].forEach(function (y) { tub(ll, [0, y, 0], [0, y - 0.03, 0], L * 1.26, L * 1.22, '#1c181c', 12); bxp(ll, s * L * 1.1, y - 0.035, -0.015, s * L * 1.25, y + 0.005, 0.02, SLV); });
      cumBoot(ll, y0, RED); bxp(ll, -L * 0.75, -D.ll, -L * 1.2, L * 0.75, -D.ll + 0.1, -L * 0.25, '#0c0a0c'); bxp(ll, -L * 0.77, -D.ll + 0.04, -L * 1.22, L * 0.77, -D.ll + 0.052, -L * 0.24, RED); /* the heel */
      P['ll' + sd] = ll.upload(); });
    return { P: P, D: D, eyeY: 1.48, drip: 1, dripAt: [-0.25, 1.08, -0.02], v243: 1 }; }

  /* ================= BIG WAD ================= */
  function buildWad() { var D = { lu: 0.37, ll: 0.37, tor: 0.47, shW: 0.25, hipW: 0.125, au: 0.27, al: 0.24, arm: 0.066, hand: 0.092, leg: 0.088, neck: 0.035 }, P = {}, LTH = '#18141a', RED = '#b0141e', TEE = '#e4ded0', PANT = '#141216';
    var hp = M(); ell(hp, 0, 0, 0, 0.24, 0.15, 0.18, PANT, 10, 5); ell(hp, 0, 0.11, 0, 0.245, 0.04, 0.185, '#0a080a', 14, 5); bxp(hp, -0.05, 0.08, 0.172, 0.05, 0.145, 0.195, SLV); bxp(hp, -0.03, 0.095, 0.19, 0.03, 0.13, 0.2, '#141216');
    ell(hp, 0, 0.02, -0.06, 0.26, 0.1, 0.17, RED, 10, 5, { T: TL('plaid243'), only: 'back' }); tub(hp, [0.24, 0.06, 0.0], [0.3, -0.25, -0.03], 0.06, 0.09, RED, 8, { T: TL('plaid243') }); tub(hp, [0.2, 0.06, 0.08], [0.24, -0.2, 0.1], 0.04, 0.07, RED, 8, { T: TL('plaid243') }); /* the plaid shirt round his waist */
    chainArc(hp, [-0.16, 0.08, 0.16], [-0.24, 0.02, 0.06], 0.16, 12, SLV, 1.4); P.hips = hp.upload();
    var to = M(), T = D.tor; ell(to, 0, T * 0.52, 0, 0.27, T * 0.58, 0.19, TEE, 12, 7, { face: 'skulltee243', fz: 0.35, fw: 0.7, fh: 0.85, fdv: 0.05 });
    ell(to, 0, T * 0.55, -0.015, 0.29, T * 0.6, 0.2, LTH, 14, 8, { only: 'back' });
    [-1, 1].forEach(function (s) { var xa = s * 0.12, xb = s * 0.29; bxp(to, Math.min(xa, xb), T * 0.0, 0.08, Math.max(xa, xb), T * 0.98, 0.17, LTH); for (var k = 0; k < 6; k++) stud(to, s * 0.125, T * (0.08 + k * 0.15), 0.17, 0.011);
      tub(to, [s * 0.1, T * 1.04, 0.08], [s * 0.27, T * 0.78, 0.2], 0.025, 0.05, LTH, 6, { cap: 1 }); for (var j = 0; j < 3; j++) spike(to, [s * (0.13 + j * 0.05), T * (1.0 - j * 0.08), 0.13 + j * 0.02], [s * 0.3, 0.6, 0.75], 0.06, 0.016);
      bxp(to, Math.min(xa, xb), T * 0.0, 0.08, Math.max(xa, xb), T * 0.07, 0.175, '#0a080a'); });
    ell(to, 0.2, T * 0.72, 0.18, 0.03, 0.03, 0.012, '#c4121c', 8, 3); ell(to, 0.2, T * 0.72, 0.19, 0.016, 0.016, 0.008, '#f1e7d0', 6, 3); ell(to, -0.22, T * 0.74, 0.18, 0.028, 0.028, 0.012, '#1a2a6a', 8, 3); bxp(to, -0.235, T * 0.735, 0.19, -0.205, T * 0.745, 0.193, '#f1e7d0'); bxp(to, -0.225, T * 0.715, 0.19, -0.215, T * 0.765, 0.193, '#c4121c');
    ell(to, -0.2, T * 0.56, 0.18, 0.026, 0.026, 0.012, '#f1e7d0', 8, 3); bxp(to, -0.17, T * 0.15, 0.17, -0.13, T * 0.18, 0.18, SLV); /* the badges, the zip pull */
    [-1, 1].forEach(function (s) { for (var k = 0; k < 4; k++) spike(to, [s * (0.18 + k * 0.03), T * 0.98 - k * 0.012, -0.02 + k * 0.03], [s * 0.4, 1, 0], 0.075, 0.02); });
    tub(to, [0, T * 0.97, -0.04], [0, T * 1.08, -0.07], 0.14, 0.16, LTH, 12); P.torso = to.upload();
    var hd = M(); dropHead(hd, BW, 'f_wad243', 0.36);
    for (var m = 0; m < 22; m++) { var t = m / 21, ang = 0.8 - t * 2.35, bb = Math.abs(ang), R0 = 0.36, uu = bb < 0.75 ? (0.75 - bb) / 0.75 : 0, px = -R0 * 0.4 * uu * uu * uu, py = R0 * 0.95 + Math.cos(bb) * R0 + uu * 0.75 * R0 * 0.95 * (1 + 0.25 * uu), pz = Math.sin(ang) * R0 * 0.97 * (1 - 0.35 * uu * uu), nrm = [0, Math.cos(ang), Math.sin(ang)], len = 0.1 + Math.sin(Math.min(1, t * 1.4) * Math.PI) * 0.16 + (m % 2) * 0.03;
      ell(hd, px, py - 0.015, pz, 0.032, 0.022, 0.032, '#9a0c18', 6, 3);
      [-2, -1, 0, 1, 2].forEach(function (s) { if (Math.abs(s) === 2 && m % 2) return; var base = [px + s * 0.022, py - 0.02 - Math.abs(s) * 0.01, pz], l2 = len * (1 - Math.abs(s) * 0.18), d = [s * 0.35, nrm[1] + 0.25, nrm[2] * (ang < 0 ? 1.2 : 0.8) - 0.2], dl = Math.hypot(d[0], d[1], d[2]);
        tub(hd, base, [base[0] + d[0] / dl * l2, base[1] + d[1] / dl * l2, base[2] + d[2] / dl * l2], Math.abs(s) ? 0.022 : 0.03, 0.0, ['#d01422', '#a00c16', '#e8202e'][(m + s + 3) % 3], 6, { cap0: 1 }); }); }
    ring(hd, [-0.37, 0.28, 0.02], 0.038, 'x', SLV, 10, 0.008); ring(hd, [-0.36, 0.42, -0.02], 0.03, 'x', SLV, 10, 0.007); ring(hd, [-0.37, 0.18, 0.06], 0.026, 'x', SLV, 10, 0.006);
    tub(hd, [0.12, 0.2, 0.32], [0.3, 0.16, 0.36], 0.014, 0.014, '#f6f2ea', 6, { cap: 1 }); tub(hd, [0.12, 0.2, 0.32], [0.155, 0.193, 0.327], 0.0145, 0.0145, '#d88a3a', 6); ell(hd, 0.302, 0.16, 0.36, 0.012, 0.012, 0.012, '#ff5a20', 6, 3);
    P.head = hd.upload(); P.drip = dripM(BW, 1.05);
    ['L', 'R'].forEach(function (sd) { var s = sd === 'L' ? 1 : -1, A = D.arm;
      var au = M(); ell(au, 0, -0.01, 0, A * 1.6, A * 1.45, A * 1.5, LTH, 10, 5); lathe(au, [[0, A * 1.45], [-D.au * 0.4, A * 1.3], [-D.au, A * 1.15]], LTH, 10); [0.3, 0.55].forEach(function (y) { tub(au, [0, -D.au * y, 0], [0, -D.au * y - 0.015, 0], A * 1.36, A * 1.36, '#0a080a', 10); }); P['au' + sd] = au.upload();
      var al = M(); ell(al, 0, 0, 0, A * 1.15, A * 1.15, A * 1.15, LTH, 8, 4); lathe(al, [[0, A * 1.15], [-D.al * 0.6, A * 1.05], [-D.al * 0.78, A * 1.0]], LTH, 10);
      tub(al, [0, -D.al * 0.75, 0], [0, -D.al * 0.95, 0], A * 1.08, A * 1.06, RED, 10, { T: TL('plaid243') }); glove(al, sd, D);
      if (sd === 'R') { tub(al, [0, -D.al * 0.82, 0], [0, -D.al - 0.0, 0], A * 1.28, A * 1.28, '#0e0b0e', 10); for (var k = 0; k < 8; k++) { var b = k / 8 * 6.2832; ell(al, Math.sin(b) * A * 1.3, -D.al * 0.91, Math.cos(b) * A * 1.3, 0.009, 0.009, 0.009, SLV, 5, 3); } }
      P['al' + sd] = al.upload();
      var L = D.leg, lu = M(); ell(lu, 0, -0.02, 0, 0.15, 0.13, 0.15, PANT, 10, 5); lathe(lu, [[0, 0.145], [-D.lu * 0.4, 0.14], [-D.lu * 0.8, 0.13], [-D.lu, 0.125]], PANT, 12);
      bxp(lu, s * 0.02 - 0.05, -D.lu * 0.6, 0.125, s * 0.02 + 0.05, -D.lu * 0.3, 0.142, RED, TL('plaid243')); spike(lu, [s * 0.14, -D.lu * 0.3, 0.05], [s, 0, 0], 0.0, 0.0);
      if (sd === 'L') { ell(lu, 0.0, -D.lu * 0.75, 0.13, 0.04, 0.012, 0.006, '#2a2426', 6, 3); [-1, 1].forEach(function (k) { tub(lu, [0.02 + k * 0.03, -D.lu * 0.2, 0.135], [0.02 + k * 0.03, -D.lu * 0.36, 0.135], 0.004, 0.004, SLV, 4); }); } else ell(lu, 0.03, -D.lu * 0.25, 0.128, 0.05, 0.016, 0.008, '#3a3436', 6, 3);
      P['lu' + sd] = lu.upload();
      var ll = M(), y0 = -D.ll + 0.1; ell(ll, 0, 0, 0.01, 0.13, 0.13, 0.13, PANT, 10, 4); lathe(ll, [[0, 0.128], [-D.ll * 0.4, 0.13], [-D.ll * 0.62, 0.13]], PANT, 12);
      bxp(ll, -0.04, -D.ll * 0.3, 0.122, 0.04, -D.ll * 0.1, 0.136, RED, TL('plaid243')); ell(ll, -s * 0.05, -D.ll * 0.45, 0.124, 0.03, 0.01, 0.005, '#3a3436', 6, 3);
      lathe(ll, [[-D.ll * 0.6, 0.12], [y0 + 0.02, 0.105]], '#0e0b0e', 12); tub(ll, [0, -D.ll * 0.62, 0], [0, -D.ll * 0.68, 0], 0.13, 0.125, '#1c181c', 12); bxp(ll, s * 0.105, -D.ll * 0.69, -0.02, s * 0.135, -D.ll * 0.61, 0.025, SLV);
      for (var x = 0; x < 4; x++) { var ly = -D.ll * 0.7 - x * 0.035; tub(ll, [0.035, ly, 0.1], [-0.035, ly - 0.02, 0.1], 0.005, 0.005, RED, 4); tub(ll, [-0.035, ly, 0.1], [0.035, ly - 0.02, 0.1], 0.005, 0.005, RED, 4); }
      cumBoot(ll, y0, '#3a2a2c'); ell(ll, 0, y0 - 0.01, 0.1, 0.105, 0.075, 0.17, '#141014', 12, 7); ell(ll, 0.03, y0 + 0.03, 0.18, 0.03, 0.015, 0.04, '#5a5a62', 6, 3);
      P['ll' + sd] = ll.upload(); });
    return { P: P, D: D, eyeY: 1.85, drip: 1, dripAt: [-0.29, 1.25, -0.02], v243: 1 }; }

  /* ================= DRIBBLES ================= */
  function buildDrib() { var D = { lu: 0.29, ll: 0.29, tor: 0.36, shW: 0.19, hipW: 0.095, au: 0.215, al: 0.19, arm: 0.046, hand: 0.074, leg: 0.07, neck: 0.025 }, P = {}, BLK = '#141016', LIME = '#9aff2a', LIMED = '#6ad01a';
    var hp = M(); ell(hp, 0, 0, 0, 0.2, 0.13, 0.15, BLK, 10, 5); ell(hp, 0, 0.09, 0, 0.205, 0.03, 0.155, '#0c0a0c', 14, 5);
    [-1, 1].forEach(function (s) { tub(hp, [s * 0.07, 0.11, 0.15], [s * 0.06, 0.13, 0.16], 0.012, 0.012, SLV, 5); tub(hp, [s * 0.07, 0.11, 0.15], [s * 0.08, 0.135, 0.16], 0.012, 0.012, SLV, 5); });
    chainArc(hp, [0.12, 0.07, 0.15], [0.2, -0.02, 0.06], 0.12, 10); chainArc(hp, [0.14, 0.06, 0.14], [0.2, 0.0, 0.08], 0.07, 7); P.hips = hp.upload();
    var to = M(), T = D.tor; ell(to, 0, T * 0.5, 0, 0.235, T * 0.6, 0.17, BLK, 12, 7, { face: 'smiley243', fz: 0.35, fw: 0.82, fh: 0.85, fdv: 0.05 });
    lathe(to, [[T * 0.12, 0.236, 0.172], [-0.02, 0.25, 0.18], [-0.07, 0.255, 0.185]], BLK, 14); tub(to, [0, -0.07, 0], [0, -0.09, 0], 0.255, 0.255, LIME, 14); tub(to, [0, -0.095, 0], [0, -0.12, 0], 0.245, 0.24, LIME, 14); /* the long baggy tee over a green layer */
    tub(to, [0, T * 0.98, 0], [0, T * 1.06, 0], 0.1, 0.09, LIME, 12, { cap: 1 }); tub(to, [0, T * 1.0, 0], [0, T * 1.05, 0], 0.104, 0.1, BLK, 12);
    [-1, 1].forEach(function (s) { tub(to, [s * 0.12, 0.0, 0.18], [s * 0.12, -0.12, 0.18], 0.005, 0.005, SLV, 4); }); P.torso = to.upload();
    var hd = M(); dropHead(hd, DB, 'f_drib243', 0.31);
    /* the goggles: a strap hugging the head (higher at the front), a buckle on his right, two big round lenses up on his forehead tilted to the sky, thick gunmetal rims with bolts, chrome inner rings, green spiral glass, a bridge between them */
    var hr = 0.31, cy = hr * 0.95, rx = hr * 1.06, ry = hr, rz = hr * 0.97;
    function surf(x, y) { var q = 1 - (x / rx) * (x / rx) - ((y - cy) / ry) * ((y - cy) / ry); return rz * Math.sqrt(Math.max(0, q)); }
    function band(sc, dy, rad, col) { var n = 30, pts = []; for (var k = 0; k <= n; k++) { var a = k / n * 6.2832, y = 0.43 + 0.075 * Math.cos(a) + dy, ny = (y - cy) / ry, kk = Math.sqrt(Math.max(0, 1 - ny * ny)); pts.push([Math.sin(a) * rx * kk * sc, y, Math.cos(a) * rz * kk * sc]); } for (var k2 = 0; k2 < n; k2++) tub(hd, pts[k2], pts[k2 + 1], rad, rad, col, 6); }
    band(1.03, 0, 0.026, '#1a1a1c'); band(1.075, 0.017, 0.006, LIME); band(1.075, -0.017, 0.006, LIME);
    var by = 0.43, bk = Math.sqrt(1 - Math.pow((by - cy) / ry, 2)), bx = -rx * bk * 1.1; bxp(hd, bx - 0.012, by - 0.05, -0.05, bx + 0.006, by + 0.05, 0.05, SLV); bxp(hd, bx - 0.016, by - 0.03, -0.03, bx + 0.008, by + 0.03, 0.03, '#1a1a1c'); bxp(hd, bx - 0.02, by - 0.006, -0.06, bx - 0.008, by + 0.006, 0.06, SLV);
    function nrm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function at(o, u, v, n, cu, cv, cn) { return [o[0] + u[0] * cu + v[0] * cv + n[0] * cn, o[1] + u[1] * cu + v[1] * cv + n[1] * cn, o[2] + u[2] * cu + v[2] * cv + n[2] * cn]; }
    var LR = 0.1, rims = [];
    [-1, 1].forEach(function (s) { var x = s * 0.118, y = 0.47, z = surf(x, y) - 0.03, o = [x, y, z], n = nrm([x * 0.9, 0.42, 1]), u = nrm(cross([0, 1, 0], n)), v = cross(n, u), seg = 18;
      tub(hd, at(o, u, v, n, 0, 0, -0.02), at(o, u, v, n, 0, 0, 0.07), LR * 0.92, LR, '#2e2e34', seg);
      for (var k = 0; k < seg; k++) { var a0 = k / seg * 6.2832, a1 = (k + 1) / seg * 6.2832;
        tub(hd, at(o, u, v, n, Math.cos(a0) * LR, Math.sin(a0) * LR, 0.072), at(o, u, v, n, Math.cos(a1) * LR, Math.sin(a1) * LR, 0.072), 0.026, 0.026, '#3c3c44', 6);
        tub(hd, at(o, u, v, n, Math.cos(a0) * LR * 0.8, Math.sin(a0) * LR * 0.8, 0.084), at(o, u, v, n, Math.cos(a1) * LR * 0.8, Math.sin(a1) * LR * 0.8, 0.084), 0.009, 0.009, SLV, 5);
        var c0 = at(o, u, v, n, 0, 0, 0.08), p0 = at(o, u, v, n, Math.cos(a0) * LR * 0.8, Math.sin(a0) * LR * 0.8, 0.08), p1 = at(o, u, v, n, Math.cos(a1) * LR * 0.8, Math.sin(a1) * LR * 0.8, 0.08);
        hd.tri(c0, p1, p0, [0.5, 0.5, 0.5 + Math.cos(a1) * 0.5, 0.5 - Math.sin(a1) * 0.5 * s, 0.5 + Math.cos(a0) * 0.5, 0.5 - Math.sin(a0) * 0.5 * s], TL('spiral243'), [0.5, 0.5, 0.5], n); }
      for (var b = 0; b < 6; b++) { var ab = b / 6 * 6.2832 + 0.5; var q = at(o, u, v, n, Math.cos(ab) * LR, Math.sin(ab) * LR, 0.098); stud(hd, q[0], q[1], q[2], 0.011); }
      var side = at(o, u, v, n, s * LR * 1.15, 0, 0.02); bxp(hd, side[0] - 0.02, side[1] - 0.03, side[2] - 0.03, side[0] + 0.02, side[1] + 0.03, side[2] + 0.03, '#3c3c44');
      rims.push(at(o, u, v, n, -s * LR * 1.0, LR * 0.1, 0.05)); });
    tub(hd, rims[0], rims[1], 0.02, 0.02, '#3c3c44', 6);
    P.head = hd.upload(); P.drip = dripM(DB, 0.85);
    ['L', 'R'].forEach(function (sd) { var s = sd === 'L' ? 1 : -1, A = D.arm;
      var au = M(); ell(au, 0, -0.01, 0, A * 1.6, A * 1.45, A * 1.5, BLK, 10, 5); tub(au, [0, 0, 0], [0, -D.au * 0.6, 0], A * 1.65, A * 1.75, BLK, 10); tub(au, [0, -D.au * 0.56, 0], [0, -D.au * 0.64, 0], A * 1.76, A * 1.76, LIME, 10);
      for (var k = 0; k < 4; k++) { var ya = -D.au * (0.55 + k * 0.12); lathe(au, [[ya, A * 0.98], [ya - D.au * 0.12, A * 0.95]], k % 2 ? LIME : BLK, 9); } P['au' + sd] = au.upload();
      var al = M(); ell(al, 0, 0, 0, A * 0.95, A * 0.95, A * 0.95, LIME, 8, 4); for (var j = 0; j < 6; j++) { var yb = -D.al * j / 6; lathe(al, [[yb, A * (0.94 - j * 0.03)], [yb - D.al / 6, A * (0.91 - j * 0.03)]], j % 2 ? LIME : BLK, 9); }
      glove(al, sd, D); P['al' + sd] = al.upload();
      var lu = M(); ell(lu, 0, -0.02, 0, 0.13, 0.12, 0.13, BLK, 10, 5); lathe(lu, [[0, 0.13], [-D.lu * 0.4, 0.135], [-D.lu * 0.8, 0.13], [-D.lu, 0.128]], BLK, 12);
      bxp(lu, s * 0.03 - 0.014, -D.lu, 0.118, s * 0.03 + 0.014, 0.0, 0.136, LIME); ring(lu, [s * 0.03, -D.lu * 0.15, 0.14], 0.02, 'z', SLV, 8, 0.005);
      var px0 = s * 0.05, px1 = s * 0.155; bxp(lu, Math.min(px0, px1), -0.25, 0.1, Math.max(px0, px1), -0.1, 0.165, '#1c171c'); bxp(lu, Math.min(px0, px1) - 0.004, -0.13, 0.095, Math.max(px0, px1) + 0.004, -0.09, 0.172, '#221c22');
      bxp(lu, Math.min(px0, px1) - 0.004, -0.098, 0.094, Math.max(px0, px1) + 0.004, -0.09, 0.174, LIME); bxp(lu, Math.min(px0, px1) + 0.015, -0.23, 0.166, Math.max(px0, px1) - 0.015, -0.14, 0.168, LIME, TL(sd === 'L' ? 'star243' : 'check243')); stud(lu, s * 0.1, -0.11, 0.174, 0.008);
      P['lu' + sd] = lu.upload();
      var ll = M(), la = D.ll - 0.08; ell(ll, 0, 0, 0.01, 0.12, 0.12, 0.12, BLK, 10, 4); lathe(ll, [[0, 0.12], [-la * 0.45, 0.13], [-la * 0.85, 0.155], [-la - 0.02, 0.17]], BLK, 12);
      tub(ll, [0, -la - 0.02, 0], [0, -la - 0.01, 0], 0.17, 0.165, '#0c0a0c', 12); bxp(ll, s * 0.03 - 0.014, -la * 0.8, 0.12, s * 0.03 + 0.014, 0.0, 0.142, LIME); ring(ll, [s * 0.15, -la * 0.5, 0.02], 0.022, 'x', SLV, 8, 0.005);
      cumBoot(ll, -la, LIME); ell(ll, 0, -la - 0.035, 0.08, 0.097, 0.012, 0.16, LIMED, 14, 4); P['ll' + sd] = ll.upload(); });
    return { P: P, D: D, eyeY: 1.38, drip: 1, dripAt: [-0.25, 1.08, -0.02], v243: 1 }; }


  /* ================= in Cum City Nights ================= */
  /* who they are, how they sound, what they say in the street, where they turn up */
  if (window.CASTLINES) { CASTLINES.jizzelle = ['Welcome to The Drop, darling. You are on the list.', 'Spermaid says hi. Well, she would.', 'First drink is on me. The second one is on you.'];
    CASTLINES.bigwad = ['Buying or looking?', 'My sister says be nice. This is nice.', 'Mind the paint.'];
    CASTLINES.dribbles = ['Cuz! Look at the goggles. Look at them!', 'Fastest car in Cum City? I have got the keys.', 'Underglow fixes everything.']; }
  if (window.VOICE) { VOICE.jizzelle = { pitch: 1.35, rate: 1.05 }; VOICE.bigwad = { pitch: 0.5, rate: 0.85 }; VOICE.dribbles = { pitch: 1.25, rate: 1.2 }; }
  if (window.DISTCAST) { DISTCAST.redlight.push('jizzelle'); DISTCAST.downtown.push('bigwad', 'dribbles'); if (DISTCAST.suburb) DISTCAST.suburb.push('dribbles'); }
  /* Big Wad runs Cum Motors now (Saba keeps his Hemporium) */
  if (window.ROOMS && ROOMS.motors) ROOMS.motors.keeper = 'bigwad';

  /* ================= THE DROP: Jizzelle's nightclub in the red light district ================= */
  (function grab() { var d = DISTID.red, best = null, bestA = 0; BLD.forEach(function (b) { if (b.shop || b.style !== 'redlight' || HOUSES.some(function (h) { return h.b === b; }) || DM[Math.floor((b.z0 + b.z1) / 2 / CT) * MW + Math.floor((b.x0 + b.x1) / 2 / CT)] !== d) return; var dd = doorOf(b); if (!dd || (b.x1 - b.x0) < 10 || (b.z1 - b.z0) < 10) return; if (!nearestRoad(dd.x, dd.z, 14)) return; var A = (b.x1 - b.x0) * (b.z1 - b.z0); if (A > bestA) { bestA = A; best = b; } });
    if (!best) return; best.shop = 'drop'; best.shopName = 'The Drop'; SHOPS.drop = { id: 'drop', name: 'The Drop', b: best }; })();
  HIPAINT.sign_drop243 = function (g) { g.clearRect(0, 0, 64, 64); g.fillStyle = 'rgba(10,2,8,.85)'; g.fillRect(0, 10, 64, 44); g.save(); g.shadowColor = '#ff3aa0'; g.shadowBlur = 6; g.strokeStyle = '#ff3aa0'; g.lineWidth = 1.5; g.strokeRect(2, 12, 60, 40);
    g.fillStyle = '#ffd0ea'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '8px "Pirata One", serif'; g.fillText('THE', 32, 19); g.font = '17px "Pirata One", serif'; g.fillStyle = '#ff5ab4'; g.fillText('DROP', 33, 33); g.font = 'bold 5px "Archivo Narrow", sans-serif'; g.fillStyle = '#ff2630'; g.fillText('N I G H T C L U B', 32, 46);
    g.fillStyle = '#ffd0ea'; g.beginPath(); g.moveTo(9, 26); g.bezierCurveTo(13, 31, 13, 35, 9, 36); g.bezierCurveTo(5, 35, 5, 31, 9, 26); g.fill(); g.beginPath(); g.moveTo(55, 26); g.bezierCurveTo(59, 31, 59, 35, 55, 36); g.bezierCurveTo(51, 35, 51, 31, 55, 26); g.fill(); g.restore(); };
  if (window.SIGNOF) SIGNOF.drop = 'sign_drop243';
  HIPAINT.drop243_wall = function (g) { g.fillStyle = '#0b080b'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#140a10'; for (var x = 0; x < 64; x += 16) g.fillRect(x + 1, 0, 14, 64); g.fillStyle = 'rgba(255,58,160,.12)'; for (x = 0; x < 64; x += 16) g.fillRect(x, 0, 1, 64); };
  HIPAINT.drop243_floor = function (g) { g.fillStyle = '#0a080a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#121014'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(0, 0, 64, 1); g.fillRect(0, 0, 1, 64); };
  HIPAINT.ball243 = function (g) { for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) { var v = 140 + ((x * 37 + y * 53) % 110); g.fillStyle = 'rgb(' + v + ',' + v + ',' + (v + 10) + ')'; g.fillRect(x * 8, y * 8, 7, 7); } };
  HIPAINT.dropneon243 = function (g) { g.clearRect(0, 0, 64, 64); g.save(); g.scale(1, 64 / 16); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '11px "Pirata One", serif'; g.shadowColor = '#ff3aa0'; g.shadowBlur = 3; g.fillStyle = '#ffb8e0'; g.fillText('The Drop', 32, 8.5); g.restore(); };
  if (window.ROOMS) ROOMS.drop = { wall: 'drop243_wall', floor: 'drop243_floor', keeper: 'jizzelle', props: ['bar'], w: 18, d: 14, h: 5, drop243: 1 };
  function dropMesh(RM) { if (RM.drop243) return RM.drop243; var w = RM.w, d = RM.d, h = 5, m = new R3.Mesh(), g = new R3.Mesh(), A = new R3.Mesh(), B = new R3.Mesh(), PINK = '#ff3aa0', RED = '#ff2630';
    // the dance floor: lit tiles in two sets that pulse against each other
    for (var ix = 0; ix < 8; ix++) for (var iz = 0; iz < 5; iz++) { var x0 = 5 + ix, z0 = 4 + iz, mm = (ix + iz) % 2 ? A : B, col = ['#d0207a', '#c4121c', '#8a20c0', '#e0508a'][(ix * 3 + iz * 5) % 4]; boxC(mm, x0 + 0.04, 0.0, z0 + 0.04, x0 + 0.96, 0.03, z0 + 0.96, col, 1); }
    boxC(m, 4.9, 0, 3.9, 13.1, 0.02, 9.1, '#050305');
    // the DJ booth on a stage, with speaker stacks
    boxC(m, 0.3, 0, 5, 3.6, 0.6, 10.5, '#141016'); boxC(m, 0.3, 0.6, 5, 3.6, 0.64, 10.5, '#2a0a14'); boxC(g, 3.58, 0.08, 5, 3.62, 0.14, 10.5, PINK, 1);
    boxC(m, 2.2, 0.6, 6.4, 3.0, 1.6, 9.1, '#18141a'); boxC(m, 2.15, 1.6, 6.3, 3.05, 1.66, 9.2, '#0c0a0c'); [7.0, 8.5].forEach(function (z) { tub(m, [2.6, 1.66, z], [2.6, 1.68, z], 0.28, 0.28, '#2a2a30', 14, { cap: 1 }); tub(g, [2.6, 1.68, z], [2.6, 1.69, z], 0.05, 0.05, PINK, 8, { cap: 1 }); }); boxC(g, 3.0, 1.0, 6.6, 3.02, 1.12, 8.9, '#c040ff', 1);
    [4.4, 11.1].forEach(function (z) { boxC(m, 0.3, 0.6, z - 0.7, 1.7, 3.4, z + 0.7, '#0e0c0e'); [1.2, 2.4].forEach(function (y) { tub(m, [1.7, y, z], [1.72, y, z], 0.4, 0.4, '#2a2a2e', 12, { cap: 1 }); tub(m, [1.72, y, z], [1.74, y, z], 0.12, 0.12, '#0a0a0a', 8, { cap: 1 }); }); });
    // VIP booths: red velvet half rounds with little tables
    [3.2, 7.0, 10.8].forEach(function (z) { var cx = w - 1.2; for (var k = 0; k < 7; k++) { var a0 = Math.PI * 0.5 + k / 7 * Math.PI, a1 = Math.PI * 0.5 + (k + 1) / 7 * Math.PI; boxC(m, cx + Math.cos((a0 + a1) / 2) * 1.2 - 0.25, 0, z + Math.sin((a0 + a1) / 2) * 1.2 - 0.25, cx + Math.cos((a0 + a1) / 2) * 1.2 + 0.25, 0.48, z + Math.sin((a0 + a1) / 2) * 1.2 + 0.25, '#6a0a1a'); boxC(m, cx + Math.cos((a0 + a1) / 2) * 1.45 - 0.15, 0.48, z + Math.sin((a0 + a1) / 2) * 1.45 - 0.15, cx + Math.cos((a0 + a1) / 2) * 1.45 + 0.15, 1.15, z + Math.sin((a0 + a1) / 2) * 1.45 + 0.15, '#5a0a16'); }
      tub(m, [cx - 0.1, 0, z], [cx - 0.1, 0.7, z], 0.05, 0.05, '#c8ccd0', 6); tub(m, [cx - 0.1, 0.7, z], [cx - 0.1, 0.74, z], 0.45, 0.45, '#12040a', 12, { cap: 1 }); tub(g, [cx - 0.1, 0.74, z], [cx - 0.1, 0.9, z], 0.04, 0.04, PINK, 6, { cap: 1 }); RM.boxes.push([cx - 1.6, z - 1.6, w, z + 1.6]); });
    // podiums with poles at the corners of the floor
    [[5.2, 9.6], [12.8, 9.6]].forEach(function (q) { tub(m, [q[0], 0, q[1]], [q[0], 0.5, q[1]], 0.7, 0.7, '#141016', 16, { cap: 1 }); tub(g, [q[0], 0.46, q[1]], [q[0], 0.5, q[1]], 0.72, 0.72, PINK, 16); tub(m, [q[0], 0.5, q[1]], [q[0], h, q[1]], 0.035, 0.035, '#d8dce0', 8); RM.boxes.push([q[0] - 0.7, q[1] - 0.7, q[0] + 0.7, q[1] + 0.7]); });
    // the mirror ball and the neon
    tub(m, [9, h, 6.5], [9, h - 0.8, 6.5], 0.01, 0.01, '#3a3a3e', 4); ell(m, 9, h - 1.1, 6.5, 0.38, 0.38, 0.38, '#d8dce0', 14, 8, { T: TL('ball243') });
    [[0.05, 0.05, w - 0.05, 0.08, 'x'], [0.05, d - 0.08, w - 0.05, d - 0.05, 'x'], [0.05, 0.05, 0.08, d - 0.05, 'z'], [w - 0.08, 0.05, w - 0.05, d - 0.05, 'z']].forEach(function (q, i) { boxC(g, q[0], 3.4, q[1], q[2], 3.47, q[3], i % 2 ? RED : PINK, 1); boxC(g, q[0], 0.1, q[1], q[2], 0.14, q[3], i % 2 ? PINK : RED, 1); });
    standQ(g, w / 2, d - 0.08, Math.PI, 5, 2.7, 3.9, TL('dropneon243'), 1.6, 1.2);
    var dx = w / 2 - 3.4, dz = d - 0.1; g.quad([dx, 3.0, dz], [dx, 3.0, dz], [dx, 3.0, dz], [dx, 3.0, dz], UV1, TL('white'), [0, 0, 0], [0, 0, -1]);
    // the back bar: shelves of lit bottles behind the counter
    boxC(m, w / 2 - 3.5, 0, d - 0.5, w / 2 + 3.5, 2.4, d - 0.1, '#0e0a0e'); [1.2, 1.8].forEach(function (y) { boxC(g, w / 2 - 3.4, y - 0.02, d - 0.48, w / 2 + 3.4, y, d - 0.15, PINK, 1); for (var b = 0; b < 12; b++) tub(m, [w / 2 - 3.1 + b * 0.56, y, d - 0.32], [w / 2 - 3.1 + b * 0.56, y + 0.32, d - 0.32], 0.06, 0.03, ['#3a6a2a', '#8a1a3a', '#f1e7d0', '#c040ff'][b % 4], 6, { cap: 1 }); });
    [-2.4, -0.8, 0.8, 2.4].forEach(function (x) { tub(m, [w / 2 + x, 0, d - 3.6], [w / 2 + x, 0.75, d - 3.6], 0.04, 0.04, '#c8ccd0', 6); tub(m, [w / 2 + x, 0.75, d - 3.6], [w / 2 + x, 0.82, d - 3.6], 0.22, 0.22, '#c4121c', 10, { cap: 1 }); });
    var L = [{ x: w / 2, y: 3.2, z: d - 1.6, r: 7, c: [1, 0.55, 0.75], k: 1.1 }, { x: 2, y: 3, z: 7.7, r: 6, c: [0.75, 0.3, 1], k: 1.0 }];
    RM.drop243 = { m: m.upload(), g: g.upload(), A: A.upload(), B: B.upload(), L: L }; return RM.drop243; }
  var di = drawInterior; drawInterior = function (look) { var r = di.apply(this, arguments); var I = G.interior; if (I && I.id === 'drop' && !I.home && I.RM) { var X = dropMesh(I.RM), t = G.t, pa = 0.32 + 0.5 * Math.max(0, Math.sin(t * 4.2)), pb = 0.32 + 0.5 * Math.max(0, Math.sin(t * 4.2 + Math.PI));
      R3.draw(X.m, ATT); R3.draw(X.g, ATT, { lit: false }); R3.draw(X.A, ATT, { lit: false, tint: [pa, pa, pa] }); R3.draw(X.B, ATT, { lit: false, tint: [pb, pb, pb] }); } return r; };
  var sc = R3.scene; R3.scene = function (o) { var I = G.interior; if (I && I.id === 'drop' && !I.home && I.RM && I.RM.drop243 && o) { var t = G.t, X = I.RM.drop243, L = X.L.slice();
      [[1, 0.2, 0.6], [1, 0.1, 0.15], [0.6, 0.2, 1], [1, 0.5, 0.8]].forEach(function (c, i) { var a = t * (0.9 + i * 0.25) + i * 1.6; L.push({ x: 9 + Math.cos(a) * 3.2, y: 2.6, z: 6.5 + Math.sin(a) * 2.2, r: 6.5, c: c, k: 1.2 + 0.4 * Math.sin(t * 6 + i) }); });
      o = Object.assign({}, o, { amb: [0.2, 0.14, 0.2], lights: L.slice(0, 8) }); } return sc.call(this, o); };
  // inside: dancers on the floor and the podiums, PulsarOctopus on the decks, the club's music
  var CLUBSONG = null;
  var oe = onEnterShop; onEnterShop = function (id) { var r = oe.apply(this, arguments); if (id !== 'drop') return r; var RM = G.interior.RM;
    function dancer(x, z, rig) { var p = makePed({ x: x, z: z, a: Math.random() * 6.283, kind: 'cit', rig: rig || CITIZENS[Math.floor(Math.random() * CITIZENS.length)], state: 'idle', keep: 1 }); p.inside = 'drop'; p.danceT = 1e9; p.god = 1; return p; }
    for (var k = 0; k < 9; k++) dancer(5.6 + (k % 4) * 2.1 + Math.random() * 0.6, 4.6 + Math.floor(k / 4) * 1.8 + Math.random() * 0.5); [[5.2, 9.6], [12.8, 9.6]].forEach(function (q) { var p = dancer(q[0], q[1]); p.y = 0.5; p.fixY = 0.5; });
    var dj = makePed({ x: 1.6, z: 7.75, a: Math.PI / 2, who: 'pulsar', rig: rigOf('pulsar'), state: 'idle', keep: 1 }); dj.inside = 'drop'; dj.god = 1; dj.y = 0.6; dj.fixY = 0.6; dj.pose = function (Q) { posePlay(Q, G.t, 'deck'); Q.y = Math.sin(G.t * 8) * 0.03; Q.hy = Math.sin(G.t * 4) * 0.3; };
    if (window.music && music.songs) { var ids = ['pulsar1', 'pulsar2', 'pulsar3'].filter(function (s) { return music.songs[s]; }); if (ids.length) { CLUBSONG = ids[Math.floor(Math.random() * ids.length)]; try { music.play(CLUBSONG); } catch (e) {} } }
    return r; };
  var ls = leaveShop; leaveShop = function () { var was = G.interior && G.interior.id === 'drop'; var r = ls.apply(this, arguments); if (was && CLUBSONG) { CLUBSONG = null; try { music.stop(); } catch (e) {} } return r; };
  // the dancers on the podiums stay up on them
  var spd = stepPeds; stepPeds = function (dt) { var r = spd.apply(this, arguments); if (G.interior && G.interior.id === 'drop') PEDS.forEach(function (p) { if (p.inside === 'drop' && p.fixY !== undefined) p.y = p.fixY; }); return r; };
  // what The Drop sells
  var gd = goods; goods = function (id) { if (id !== 'drop') return gd.apply(this, arguments); return [
      { n: 'A Drop Shot', p: 8, fn: function () { G.drunk = Math.min(1, (G.drunk || 0) + 0.35); P.hp = Math.min(SV.maxHp, P.hp + 10); toast('Down in one. The room tilts a little.'); } },
      { n: "Jizzelle's Pink Drip (a cocktail)", p: 22, fn: function () { G.drunk = Math.min(1, (G.drunk || 0) + 0.3); P.hp = Math.min(SV.maxHp, P.hp + 45); toast('Pink, sweet, and stronger than it looks. +45 health.'); } },
      { n: 'Bottle of Cum Champagne', p: 70, fn: function () { G.drunk = 1; P.hp = SV.maxHp; toast('The whole bottle. Full health. You are not driving home.'); } }]; };

  /* ================= their own cars, parked outside their places ================= */
  if (window.CUSTS && CUSTS.neon && !CUSTS.neon.some(function (q) { return q[0] === 'Green'; })) CUSTS.neon.push(['Green', 800, '#5aff3a']);
  function neonI(name) { var i = -1; (CUSTS.neon || []).forEach(function (q, j) { if (q[0] === name) i = j; }); return Math.max(0, i); }
  var CARS = { jizzelle: { type: 'sports', shop: 'drop', paint: '#12040a', cust: function () { return { decal: 1, dcol: 4, neon: neonI('Pink') }; } },
    bigwad: { type: 'pickup', shop: 'motors', paint: '#12040a', cust: function () { return {}; } },
    dribbles: { type: 'supercar', shop: 'custom', paint: '#12040a', cust: function () { return { decal: 1, dcol: 5, neon: neonI('Green') }; } } };
  window.CARS243 = CARS;
  function dress(v, k) { var C = CARS[k]; v.cust = C.cust(); v.cust.paint = C.paint; applyCust(v); v.col = colIndex(v.type, C.paint); v.cast243 = k; return v; }
  window.DRESS243 = dress;
  var PARKED = {};
  function parkAll() { Object.keys(CARS).forEach(function (k) { var C = CARS[k], s = SHOPS[C.shop], v = PARKED[k]; if (!s || !VT[C.type]) return; if (v && VEH.indexOf(v) >= 0 && !v.dead) return;
      var d = doorOf(s.b); if (!d) return; var ox = d.x + Math.sin(d.a) * 5 + Math.cos(d.a) * 4, oz = d.z + Math.cos(d.a) * 5 - Math.sin(d.a) * 4, r = nearestRoad(ox, oz, 30); if (!r) return;
      var pt = edgeAt(r.E, Math.max(4, Math.min(r.E.len - 4, r.s)), false, r.E.w / 2 - 1.4); var nv = makeVeh(C.type, pt.x, pt.z, pt.a, { col: 0 }); nv.keep = 1; PARKED[k] = dress(nv, k); }); }
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); try { parkAll(); } catch (e) {} return r; };

  /* ================= Dribbles in the bays at Cream Customs ================= */
  var dfx = drawFx; drawFx = function () { var r = dfx.apply(this, arguments); var B = window.BAY200 && BAY200(); if (B && B.on) { var Q = pose0(), t = G.t; Q.sh[0] = [0.3 + Math.sin(t * 3) * 0.1, 0.5, 0]; Q.sh[1] = [1.3, -0.2, 0.3]; Q.el[0] = 1.4; Q.el[1] = 0.6; Q.y = Math.abs(Math.sin(t * 5)) * 0.02; Q.hy = Math.sin(t * 1.3) * 0.4;
      if (B.dribX === undefined) { var a0 = B.ang; B.dribX = B.x + Math.sin(a0) * 1.7 - Math.cos(a0) * 2.1; B.dribZ = B.z + Math.cos(a0) * 1.7 + Math.sin(a0) * 2.1; } var x = B.dribX, z = B.dribZ; try { drawPerson('dribbles', x, B.y, z, Math.atan2(B.x - x, B.z - z), Q, { near: 1 }); } catch (e) {}
      if (!B.drib243) { B.drib243 = 1; var L = ['Cuz! Pull it in, pull it in.', 'Ooh. I can do a lot with this.', 'Underglow fixes everything.', 'What are we doing to her? Everything? Everything.']; var ln = L[Math.floor(Math.random() * L.length)]; try { subtitle('Dribbles', ln, 3.5); voiceLine('dribbles', ln); } catch (e) {} } } return r; };

  /* ================= their jobs ================= */
  var MIS = [
    { id: 'jizz1', who: 'jizzelle', title: 'Opening Night', at: 'shop:drop', chap: 'one', req: ['lab1'], pay: 600, steps: [
      { t: 'talk', lines: [['jizzelle', 'So you are the one everybody talks about. I am Jizzelle. Spermaid\'s family, new in town, and this is my club.'], ['jizzelle', 'The Drop opens tonight, and my decks are still sat at PulsarOctopus Beats. Pulsar is lending me his best pair.'], ['jizzelle', 'Take my Spunkster. Bring them back in one piece, darling.']] },
      { t: 'getin', type: 'sports', at: 'road:shop:drop', msg: 'Get in Jizzelle\'s Spunkster GT.', dress: 'jizzelle' },
      { t: 'go', to: 'shop:pulsar', car: 1, msg: 'Drive to PulsarOctopus Beats.' },
      { t: 'talk', lines: [['pulsar', 'Just vibes, friend. Jizzelle\'s club needs a sound, and these decks are the sound.'], ['pulsar', 'They are older than the city. Every bump, they skip. Drive like you are carrying something asleep.']] },
      { t: 'deliver', to: 'shop:drop', car: 1, time: 200, minHp: 70, msg: 'Get the decks to The Drop before the doors open. No bumps.' },
      { t: 'talk', lines: [['jizzelle', 'Not a scratch on them. Pulsar is going to cry.'], ['pulsar', 'Just vibes in the end. It is always just vibes.'], ['jizzelle', 'Doors are open, darling. You are on the guest list. For life. Probably.']] }] },
    { id: 'jizz2', who: 'jizzelle', title: 'Not on the List', at: 'shop:drop', chap: 'one', req: ['jizz1'], pay: 800, steps: [
      { t: 'talk', lines: [['jizzelle', 'Darling, I need muscle. Big Wad is busy, so you will do.'], ['t', 'Some gimps are queueing at The Drop in their gimp suits, darling. They are not on the list.'], ['jizzelle', 'Show them out. No guns in my club, fists only. Bonjo is holding the door.']] },
      { t: 'kill', spawn: [{ who: 'gimp', n: 5, at: 'shop:drop', spread: 9, wpn: null }], fists: 1, msg: 'Throw the gimps out of the queue. Fists only.' },
      { t: 'talk', lines: [['bonjo', 'Allow me to get the door. For them, on the way out.'], ['jizzelle', 'Lovely. Now the queue is just pretty people. Something for your trouble.']] }] },
    { id: 'wad1', who: 'bigwad', title: 'Hot Wheels', at: 'shop:motors', chap: 'one', req: ['lab1'], pay: 700, steps: [
      { t: 'talk', lines: [['bigwad', 'Big Wad. Spermaid\'s brother. I run the motor shop now.'], ['bigwad', 'Somebody drove a Load Bearer off my forecourt. Black one. Mine.'], ['bigwad', 'It is heading for the docks. Stop it. Do not scratch it.']] },
      { t: 'chase', type: 'pickup', at: 'road:dist:docks', crew: 'gimp', hp: 70, stall: 1, msg: 'Stop Big Wad\'s stolen Load Bearer: ram it until it stalls.', dress: 'bigwad' },
      { t: 'getin', type: 'pickup', target: 'chase', msg: 'Get in the Load Bearer.' },
      { t: 'go', to: 'shop:motors', car: 1, msg: 'Bring it back to Cum Motors.' },
      { t: 'talk', lines: [['bigwad', 'Scratch on the door.'], ['bigwad', 'Small one. Fine. You can go.']] }] },
    { id: 'wad2', who: 'bigwad', title: 'Kicking Off', at: 'shop:motors', chap: 'one', req: ['wad1'], pay: 900, steps: [
      { t: 'talk', lines: [['bigwad', 'Uncle Beeb rang. Some lads are kicking off in his tavern. Harold is in there with his tea.'], ['bigwad', 'I would go, but I am the only one who knows where the spanners are. You go. Fists. Beeb hates bullet holes.']] },
      { t: 'go', to: 'shop:beebs', msg: 'Get to Uncle Beeb\'s Tavern.' },
      { t: 'kill', spawn: [{ kind: 'cit', n: 6, at: 'shop:beebs', spread: 8, hp: 40 }], fists: 1, msg: 'Sort out the brawl. Fists only.' },
      { t: 'talk', lines: [['beeb', 'Ha! Sit down, lad. Big Wad sent you? Good lad, that one. Says nothing, does everything.'], ['harold', 'My tea survived! Not a drop spilt. Well. One drop. Sit, sit!']] }] },
    { id: 'drib1', who: 'dribbles', title: 'Test Drive', at: 'shop:custom', chap: 'one', req: ['lab1'], pay: 700, steps: [
      { t: 'talk', lines: [['dribbles', 'Cuz! It is me, Dribbles! I work the bays at Cream Customs now. Look at my goggles!'], ['dribbles', 'I just finished my Cumborghini. Race you to Greebo\'s, he has got pies waiting.'], ['dribbles', 'Take that Coupe. Loser buys the pies!']] },
      { t: 'getin', type: 'coupe', at: 'road:shop:custom', msg: 'Get in the Creamline Coupe.' },
      { t: 'race', to: 'shop:greebo', rival: 'dribbles', rtype: 'supercar', msg: 'Beat Dribbles to Greebo\'s Gourmet Goonery.', dress: 'dribbles' },
      { t: 'talk', lines: [['greebo', 'Fresh cream pies. Don\'t ask what\'s in them. Dribbles, slow down, you will get cream on the goggles.'], ['dribbles', 'Worth it! Rematch? No? Okay. Pies are on me!']] }] },
    { id: 'drib2', who: 'dribbles', title: 'Parts Unknown', at: 'shop:custom', chap: 'one', req: ['drib1'], pay: 800, steps: [
      { t: 'talk', lines: [['dribbles', 'Okay so, small problem. Master Bates ordered six boxes of parts, and I sort of left the van open.'], ['dribbles', 'They are all over town. Jessiah saw one roll past his door. Grab them before anybody notices?']] },
      { t: 'collect', n: 6, around: 'dist:club', spread: 150, time: 300, tile: 'crate', msg: 'Pick up the six boxes of car parts.' },
      { t: 'go', to: 'shop:custom', msg: 'Take the parts back to Cream Customs.' },
      { t: 'talk', lines: [['dribbles', 'All six! You are the best, cuz. Master Bates will never know.'], ['bates', 'One knows, Dribbles. One always knows.'], ['dribbles', 'Okay, he knows.']] }] }];
  if (window.MISSIONS) MIS.forEach(function (m) { if (!MISSIONS.some(function (q) { return q.id === m.id; })) MI(m); });
  // the cars in their jobs are their own cars
  var si = stepInit; stepInit = function (s) { var r = si.apply(this, arguments); try { if (s && s.dress && MS && MS.st) { var v = MS.st.rv || MS.st.v; if (v && CARS[s.dress] && v.type === CARS[s.dress].type) { dress(v, s.dress); var pk = PARKED[s.dress]; if (pk && pk !== v && pk !== P.veh) { var j = VEH.indexOf(pk); if (j >= 0) VEH.splice(j, 1); PARKED[s.dress] = null; } } } } catch (e) {} return r; };
  function fixCum() { var R = RIGS.cumhead; if (!R || !R.v149 || R.tip243) return; var hd = M(); ellD(hd, 0, 0.3, 0, 0.34, 0.32, 0.31, '#f3dfa8', 18, 18, { face: 'f_cum2', fz: 0.22, fw: 0.82, fh: 0.82, fdv: 0.02, tip: 0.3, curl: 0.13 }); ell(hd, 0.14, 0.42, 0.24, 0.035, 0.05, 0.02, '#fff6dc', 6, 3); R.P.head = hd.upload(); R.dripAt = [-0.25, 1.1, -0.02]; R.tip243 = 1; }
  window.BUILD243 = function () { fixCum(); if (RIGS.jizzelle && RIGS.jizzelle.v243) return; RIGS.jizzelle = buildJizz(); RIGS.bigwad = buildWad(); RIGS.dribbles = buildDrib(); };
  var bcr = buildCityRigs; buildCityRigs = function () { var r = bcr.apply(this, arguments); try { BUILD243(); } catch (e) { console.error(e); } return r; };
})();

/* ---------- update 243 (his ask: "theyre meant to have atleast 5 missions per chapter/world state"): Jizzelle, Big Wad and
   Dribbles have five jobs each in every chapter, the same as everyone else: Chapter One (Welcome to Cum City), Dead
   Loads, Rise of the Machines and Blumhead's Plan, each opening after the one before it, with their friends in them. ---------- */
(function () {
  if (!window.MISSIONS || typeof SIDE !== 'function') return;
  /* ---- Chapter One: three more each after their first two ---- */
  if (!MISSIONS.some(function (q) { return q.id === 'jizzelle_s1'; })) {
  SIDE('jizzelle', 'shop:drop', 'jizz2', [
    { title: 'Dress Code', pay: 900, steps: [TALK(['jizzelle', 'Bonjo is making outfits for my bar staff, darling, and they need collecting before the rush.'], ['jizzelle', 'Take the Spunkster. Do not put anything on the back seat that is not a box from Bonjo.']),
      { t: 'getin', type: 'sports', at: 'road:shop:drop', msg: 'Get in Jizzelle\'s Spunkster GT.', dress: 'jizzelle' }, GO('shop:bonjo', 'Drive to Bonjo\'s BJ Boutique.', { car: 1 }),
      TALK(['bonjo', 'Allow me to get the door. The boxes are heavy, and terribly fashionable.'], ['bonjo', 'Corners gently, please. There is silk in there.']),
      { t: 'deliver', to: 'shop:drop', car: 1, time: 170, minHp: 55, msg: 'Get the outfits to The Drop. Mind the silk.' },
      TALK(['jizzelle', 'Oh, these are perfect. Bonjo, you genius. Darling, you can have a hanger.'])] },
    { title: 'Chilli Night', pay: 1000, steps: [TALK(['jizzelle', 'Amy is doing a chilli night at The Drop. Dynamite only. I may regret this.'], ['amy', 'Mild, hot or dynamite? Tonight it is dynamite. My van tipped six pots out round the cafe streets.']),
      { t: 'collect', n: 6, around: 'dist:cafe', spread: 120, time: 260, tile: 'crate', msg: 'Pick up Amy\'s six pots of chilli.' }, GO('shop:drop', 'Take the chilli to The Drop.'),
      TALK(['amy', 'The dance floor is on fire. In a good way.'], ['jizzelle', 'The fire brigade disagrees, darling. Here, for the pots.'])] },
    { title: 'Followed', pay: 1200, steps: [TALK(['spermaid', 'Sweetie, Jizzelle is family, and somebody has been following her home.'], ['jizzelle', 'A black van, three nights running. Find it, darling, and make it stop.']),
      { t: 'night' }, { t: 'chase', type: 'van', at: 'road:dist:red', crew: 'gimp', hp: 90, stall: 1, msg: 'Stop the van that has been following Jizzelle: ram it until it stalls.' },
      TALK(['jizzelle', 'Gimps. Of course it was gimps.'], ['spermaid', 'Thank you, sweetie. Come by the Sanctum, there is always a hug for you.'])] }]);
  SIDE('bigwad', 'shop:motors', 'wad2', [
    { title: 'Test Ride', pay: 900, steps: [TALK(['saba', 'Hitless runs only. Big Wad wants my old Spunk Rocket tested before he sells it.'], ['bigwad', 'Ride it to the Bone Pit and back. Do not drop it.']),
      { t: 'getin', type: 'moto', at: 'road:shop:motors', msg: 'Get on the Spunk Rocket.' }, GO('poi:quarry', 'Ride to the Bone Pit.', { car: 1, r: 22 }), { t: 'deliver', to: 'shop:motors', car: 1, time: 160, minHp: 60, msg: 'Ride it back to Cum Motors. Do not drop it.' },
      TALK(['bigwad', 'No scratches. Good.'], ['saba', 'A hitless run. Respect, my friend.'])] },
    { title: 'Stacked Odds', pay: 1100, steps: [TALK(['fate', 'The deck says a car will be stolen from Cum Motors tonight. The deck is never wrong.'], ['bigwad', 'Then we wait.']),
      { t: 'night' }, { t: 'chase', type: 'muscle', at: 'road:shop:motors', crew: 'gimp', hp: 100, stall: 1, msg: 'Stop the stolen Dickhead Charger: ram it until it stalls.' },
      { t: 'getin', type: 'muscle', target: 'chase', msg: 'Get in the Charger.' }, GO('shop:motors', 'Bring it back to Cum Motors.', { car: 1 }),
      TALK(['fate', 'As the cards said.'], ['bigwad', 'Tell your cards thanks.'])] },
    { title: 'Spanners With Bite', pay: 1300, steps: [TALK(['natty', 'A blade without a bite is merely a stick. I enchanted Big Wad\'s spanners, and somebody took them.'], ['bigwad', 'Gimps. In the cemetery. Get them back.']),
      GO('dist:cemetery', 'Go to the cemetery.', { r: 40 }), { t: 'kill', spawn: [{ who: 'gimp', n: 6, at: 'dist:cemetery', spread: 24, wpn: null }], msg: 'Get the spanners back from the gimps.' },
      GO('shop:motors', 'Take the spanners back to Big Wad.'), TALK(['bigwad', 'They glow now. Fine.'], ['natty', 'Every spanner deserves a little bite.'])] }]);
  SIDE('dribbles', 'shop:custom', 'drib2', [
    { title: 'Pie Run', pay: 900, steps: [TALK(['greebo', 'Fresh cream pies. Dribbles wants to deliver them in his Cumborghini. He is not allowed.'], ['dribbles', 'So you deliver them! In my Cumborghini! Four houses, go go go!']),
      { t: 'getin', type: 'supercar', at: 'road:shop:custom', msg: 'Get in Dribbles\' Cumborghini.', dress: 'dribbles' }, { t: 'drops', n: 4, around: 'dist:hills', spread: 120, car: 1, msg: 'Drop a pie at each house in Cum Hills.' },
      TALK(['greebo', 'Not one splat. Dribbles, you could learn from this.'], ['dribbles', 'I am learning! Right now!'])] },
    { title: 'Hollow Larder', pay: 1100, steps: [TALK(['jessiah', 'An empty stomach makes a hollow man. Gimps have raided my larder.'], ['dribbles', 'We get it back! Fists! We use fists!']),
      GO('shop:jessiah', 'Get to Jessiah\'s.'), { t: 'kill', spawn: [{ who: 'gimp', n: 5, at: 'shop:jessiah', spread: 10, wpn: null }], fists: 1, msg: 'Throw the gimps out of Jessiah\'s. Fists only.' },
      TALK(['jessiah', 'Eat. Both of you.'], ['dribbles', 'Ooh, roast!'])] },
    { title: 'Sheriff Says', pay: 1300, steps: [TALK(['lab', 'Sheriff business. Dribbles has been doing a hundred down the boulevard. As sheriff I must race him.'], ['dribbles', 'Race! Race race race!']),
      { t: 'getin', type: 'muscle', at: 'road:shop:custom', msg: 'Get in the Sheriff\'s Charger.' }, { t: 'race', to: 'poi:terminal', rival: 'dribbles', rtype: 'supercar', msg: 'Beat Dribbles to the airport.', dress: 'dribbles' },
      TALK(['lab', 'Justice. Probably.'], ['tb', T2], ['lab', 'TB says he bet on Dribbles. TB is sad.'])] }]); }

  /* ---- the three chapters: five jobs each, the same tools as everyone else's ---- */
  var REQ = { zombie: 'z1', robot: 'r1', blum: 'b1' }, KIND = { zombie: 'zombie', robot: 'robot', blum: 'goon' }, NOUN = { zombie: 'zombies', robot: 'robots', blum: 'goons' };
  var BASE = { zombie: 2400, robot: 3800, blum: 5400 }, LONG = { zombie: 1, robot: 1.12, blum: 1.25 };
  var PN = { coaster: 'the coaster', ferris: 'the big wheel', carousel: 'the carousel', flume: 'the Load Flume', mirrors: 'the hall of mirrors', gate: 'the Ejaculand gate', clock: 'the clock tower', crane: 'the docks',
    dome: 'the Spunk Brain dome', lighthouse: 'the lighthouse', volcano: 'the volcano', mast: 'the radio mast', windmill: 'the windmill', runway: 'the airport runway', terminal: 'the airport terminal', hangar: 'the airport hangar',
    dodgems: 'the dodgems', bigtop: 'the big top', ghost: 'the ghost train', farm: 'the farm', jetty: 'the fishing jetty', view: 'the view point', lookout: 'the Ranger Lookout', cabin: 'the hunting cabin', picnic: 'the picnic spot' };
  var VN = { hatch: 'car', saloon: 'car', muscle: 'car', van: 'van', scooter: 'scooter', limo: 'limo', truck: 'lorry', ambulance: 'ambulance', icecream: 'ice cream van' };
  function the(s) { return s ? s.replace(/^The /, 'the ') : 'there'; }
  function nm(at) { var a = at.split(':');
    if (a[0] === 'shop') return SHOPS[a[1]] ? the(SHOPS[a[1]].name) : 'there';
    if (a[0] === 'poi') { if (a[2]) return a[2]; if (PN[a[1]]) return PN[a[1]]; var p = POIS.filter(function (q) { return q.k === a[1]; })[0]; return the(p && p.name); }
    if (a[0] === 'dist') { var d = DIST[DISTID[a[1]]]; return the(d && d.name); }
    return 'there'; }
  function lazy(s, f) { Object.defineProperty(s, 'msg', { get: f, enumerable: true, configurable: true }); return s; }
  var CH = 'zombie', WHO = 'lab', K0 = 1;
  function home() { return WHO === 'steve' ? 'poi:gate' : 'shop:' + (CAST[WHO] && CAST[WHO].shop || 'club'); }
  function r(at) { return at.indexOf('dist:') === 0 ? 60 : 26; }
  function go(at) { return lazy({ t: 'go', to: at, r: r(at) }, function () { return 'Get to ' + nm(at) + '.'; }); }
  /* kill: n of the chapter's monsters at a place (o.hp and o.what for one big one) */
  function K(n, at, o) { o = o || {}; var kind = KIND[CH], n2 = o.hp ? n : Math.round(n * LONG[CH]);
    return [go(at), lazy({ t: 'kill', spawn: [{ kind: kind, n: n2, at: at, spread: at.indexOf('dist:') === 0 ? 30 : 20, wpn: kind === 'goon' ? 'pistol' : null, hp: o.hp || null }] },
      function () { return o.what ? 'Take down ' + o.what + '.' : 'Clear the ' + NOUN[CH] + ' at ' + nm(at) + '.'; })]; }
  function S(t, at) { return [go(at), lazy({ t: 'survive', time: Math.round(t * LONG[CH]), kind: KIND[CH], at: at }, function () { return 'Hold out against the ' + NOUN[CH] + ' at ' + nm(at) + '.'; })]; }
  function G(veh, at) { at = at || 'road:' + home(); return { t: 'getin', type: veh, at: at, msg: 'Get in the ' + (VN[veh] || 'car') + '.' }; }
  function D(n, around, what, veh) { var L = veh ? [G(veh)] : []; L.push(lazy({ t: 'drops', n: n, around: around, spread: around.indexOf('dist:') === 0 ? 150 : 110, car: 1 }, function () { return what + ' round ' + nm(around) + '.'; })); return L; }
  function C(n, around, what) { var to = home(); return [lazy({ t: 'collect', n: n, around: around, spread: around.indexOf('dist:') === 0 ? 120 : 90, time: 200 + n * 30, tile: 'crate' }, function () { return 'Pick up ' + what + ' round ' + nm(around) + '.'; }),
    lazy({ t: 'go', to: to }, function () { return 'Bring ' + what + ' back to ' + (CAST[WHO] ? CAST[WHO].name : 'them') + '.'; })]; }
  function X(n, type, around, what, sp) { return [lazy({ t: 'destroy', n: n, type: type, around: around, spread: sp || 90, moving: 1, robots: CH === 'robot' ? 1 : 0 }, function () { return 'Wreck ' + what + ' round ' + nm(around) + '.'; })]; }
  function CS(type, at, what, hp) { var s = { t: 'chase', type: type, at: at, hp: hp || 140, stall: 1, msg: 'Stop ' + what + '.' }; if (CH === 'blum') s.crew = 'goon'; return [s]; }
  function V(to, what) { return [lazy({ t: 'deliver', to: to, car: 1, time: 200 + Math.round(60 * LONG[CH]), minHp: 30, horde: KIND[CH] }, function () { return 'Get ' + what + ' to ' + nm(to) + '.'; })]; }
  function N() { return [{ t: 'night' }]; }
  function lines(x) { if (typeof x === 'string') x = [x]; return x.map(function (l) { return typeof l === 'string' ? [WHO, l] : l; }); }
  function W(ch, who) { CH = ch; WHO = who; K0 = 0; }
  function J(title, intro, outro) { K0++; if (MISSIONS.some(function (q) { return q.id === 'c' + CH[0] + '_' + WHO + (K0 === 1 ? '' : K0); })) return; var steps = [TALK.apply(null, lines(intro))]; for (var i = 3; i < arguments.length; i++) steps = steps.concat(arguments[i]); steps.push(TALK.apply(null, lines(outro)));
    var pre = 'c' + CH[0] + '_' + WHO; if (K0 === 1) MI({ id: pre, who: WHO, title: title, at: home(), chap: CH, req: [REQ[CH]], steps: steps, chapJob: 1, jobK: 1, pay: BASE[CH] });
    else MI({ id: pre + K0, who: WHO, title: title, at: home(), chap: CH, req: [REQ[CH], K0 === 2 ? pre : pre + (K0 - 1)], steps: steps, chapJob: 1, jobK: K0, pay: Math.round(BASE[CH] * (1 + 0.35 * (K0 - 1)) / 50) * 50 }); }
  var TB = function (t) { return ['lab', t]; }, TBQ = ['tb', T2], ST = ['steve', '...'];
  var BLC = "poi:castle:Blumhead's Castle";


  /* ======================= Dead Loads ======================= */
  W('zombie', 'jizzelle');
  J('Dead on the Dance Floor', 'Darling, the dead have got into The Drop. They are not dancing well.', 'Lovely. Mop, anyone?', K(10, 'shop:drop'));
  J('Last Dance', ['Survivors are hiding round the red light district. I have locked the doors and kept the music on. Bring them in.'], 'Everyone is inside. Pulsar is playing something soothing. The dead hate it.', D(4, 'dist:red', 'Pick up each survivor', 'van'), V('shop:drop', 'the survivors'));
  J('Hussy House', [['t', 'Darling, the dead are at T\'s Hussy House and my girls are on the roof.'], ['jizzelle', 'Go. I will keep a drink warm.']], [['t', 'My hero. The roof is very draughty.']], K(12, 'shop:t'), S(40, 'shop:t'));
  J('Sanctuary', ['Spermaid has opened the Sanctum to everyone. The dead want in too.'], [['spermaid', 'Thank you, sweetie. The water is still clean. Mostly.']], K(12, 'shop:sanct'), S(45, 'shop:sanct'));
  J('Lights Out', ['The power is out across the red light district, darling. No power, no neon. No neon, no Drop.', 'There is a generator at the Blood Factory. Bring me the parts.'], 'Neon is back on. The dead have gone very quiet. I think they like it.', K(12, 'dist:factory'), C(4, 'dist:factory', 'the generator parts'), K(10, 'shop:drop'));
  W('zombie', 'bigwad');
  J('Forecourt', 'Dead on my forecourt. Touching the cars.', 'Wipe your hands before you go.', K(10, 'shop:motors'));
  J('Tow Job', ['Beeb\'s van broke down by the cemetery. Beeb is in it.', 'Get him out.'], [['beeb', 'Ha! Sit down, lad. Well, stand. We are in a graveyard.']], N(), K(12, 'dist:cemetery'), S(40, 'dist:cemetery'));
  J('Uninvited', [['harold', 'Potions? Tea? Same thing! The dead have crashed my tea party, and they do not take sugar.']], [['harold', 'You saved the good china! Sit, sit!']], K(12, 'shop:harold'), S(40, 'shop:harold'));
  J('Plated', ['I need armour on my vans. The plates are at the docks. So are the dead.'], 'Vans are plated. Nothing gets through. Not even me.', K(10, 'dist:docks'), C(5, 'dist:docks', 'the armour plates'));
  J('Little Cousin', ['Dribbles is stuck on the roof at Cream Customs. Dead all round him.', 'Go.'], [['dribbles', 'I knew you would come! Big Wad, did you see? Did you see?'], ['bigwad', 'I saw.']], K(14, 'shop:custom'), S(50, 'shop:custom'));
  W('zombie', 'dribbles');
  J('Underglow of the Dead', 'Cuz! The dead love underglow! They are licking the cars!', 'Gross. Mint, but gross.', K(10, 'shop:custom'));
  J('Pie Shield', [['greebo', 'Fresh cream pies. The dead can smell them from the cemetery.'], ['dribbles', 'So we drive past really fast!']], [['greebo', 'Every house fed. Not one pie lost. Some cream on the goggles.']], D(4, 'dist:hills', 'Drop a pie at each house', 'van'), K(10, 'shop:greebo'));
  J('Hollow Halls', [['jessiah', 'An empty stomach makes a hollow man. The dead are very hollow, and they are in my hall.']], [['jessiah', 'Eat. You have earned it.']], K(12, 'shop:jessiah'), S(40, 'shop:jessiah'));
  J('Lighthouse Run', ['The lighthouse keeper is stuck up top with the dead all round. Fastest car wins! Take mine!'], 'We made it! And the keeper! Mostly the keeper!', G('supercar'), K(12, 'poi:lighthouse'), S(40, 'poi:lighthouse'));
  J('Emporium of the Dead', [['bates', 'One must clear one\'s head before one proceeds. One\'s emporium is full of the dead.'], ['dribbles', 'I will clear it! We will clear it!']], [['bates', 'One is grateful. One is also locking the door.']], K(14, 'shop:bates'), S(50, 'shop:bates'));

  /* ======================= Rise of the Machines ======================= */
  W('robot', 'jizzelle');
  J('Bouncer Bots', 'The robots are checking IDs at my door. Nobody has the right ID. Not even me.', 'Good. I check the IDs here, darling.', K(10, 'shop:drop'));
  J('Unplugged', ['The machines have hacked Pulsar\'s decks. The Drop is playing their music now. It is just beeping.'], [['pulsar', 'Just vibes again. Proper vibes.']], K(12, 'shop:pulsar'), X(3, 'van', 'dist:red', 'the robot vans'));
  J('Pink Slip', ['The robots are towing every pink car in the city. That includes mine, darling.'], 'My Spunkster, home safe. Kiss the bonnet. Go on.', CS('truck', 'dist:red', 'the tow lorry'), K(10, 'dist:red'));
  J('Measured Up', [['bonjo', 'Allow me to be frank. The robots are measuring my customers for uniforms.']], [['bonjo', 'Uniforms. In my boutique. The cheek of it.']], K(14, 'shop:bonjo'), S(45, 'shop:bonjo'));
  J('Dance Off', ['The big robot at the docks wants a dance off. I said yes. You are dancing, darling.'], 'Nobody beats The Drop on a dance floor. Nobody.', K(12, 'dist:docks'), K(1, 'poi:crane', { hp: 520, what: 'the dancing robot' }));
  W('robot', 'bigwad');
  J('Self Driving', 'The robots made my cars drive themselves. They are driving off. Stop them.', 'Cars back. They stay where I put them.', X(4, 'saloon', 'shop:motors', 'the runaway cars', 70));
  J('Charging Station', [['saba', 'Hitless runs only. The robots want my Hemporium as a charging station.']], [['saba', 'Not a scratch on the stock. Respect, my friend.']], K(14, 'shop:saba'), S(45, 'shop:saba'));
  J('Recall', ['The machines put chips in every car I sold. The chips are coming out of the cars on their own. Collect them.'], 'Chips gone. Cars stupid again. Good.', C(5, 'dist:club', 'the robot chips'));
  J('The Big One', [['fate', 'The cards say a great machine comes for the motor shop tonight.'], ['bigwad', 'Let it.']], [['fate', 'As the cards said. They are rarely this loud.']], N(), K(12, 'shop:motors'), K(1, 'shop:motors', { hp: 560, what: 'the great machine' }));
  J('No Bite', [['natty', 'A blade without a bite is merely a stick. These robots have no bite at all.'], ['bigwad', 'Natty is going to the robot yard. Go with him.']], [['natty', 'Merely sticks. As I said.']], K(14, 'dist:site'), X(3, 'truck', 'dist:site', 'the robot lorries'));
  W('robot', 'dribbles');
  J('Robo Tuning', 'Cuz, the robots are trying to tune my cars. Badly!', 'Ha! Amateurs.', K(10, 'shop:custom'));
  J('Gimp Bots', [TBQ, TB('TB says the robots copied his gimps. Robot gimps. Dribbles is very excited about this.')], [['dribbles', 'Robot gimps! Can I keep one? No? Okay.']], K(14, 'shop:tb'));
  J('Robo Sheriff', [['lab', 'Sheriff business. A robot has taken my badge and is giving out tickets.'], ['dribbles', 'Chase him! In my car! With me!']], [['lab', 'My badge. It is warm. I do not like that.']], CS('police', 'dist:club', 'the robot sheriff'), K(10, 'dist:club'));
  J('Spare Parts', ['The robots want my spare parts to build more robots. Grab them before they do!'], [['bigwad', 'Parts are safe. You did well, Dribbles.'], ['dribbles', 'Big Wad said I did well!']], K(10, 'dist:site'), C(5, 'dist:site', 'the spare parts'));
  J('Overclocked', ['Biggest robot I ever saw is on the airport runway. Let us take it apart. For science. And parts.'], 'So many parts! Best day ever!', K(12, 'poi:runway'), K(1, 'poi:runway', { hp: 560, what: 'the giant robot' }));

  /* ======================= Blumhead's Plan ======================= */
  W('blum', 'jizzelle');
  J('Velvet Rope', 'Blumhead\'s goons are in my queue with guns. Not on the list, darling.', 'The list is safe. So is the rope.', K(10, 'shop:drop'));
  J('Dynamite Kitchen', [['amy', 'Blumhead\'s goons have taken over my chilli kitchen. They are eating the dynamite.']], [['amy', 'They will regret it later. Much later.']], K(14, 'shop:amy'), S(45, 'shop:amy'));
  J('The Other List', ['Blumhead\'s people have a list of everyone who stood up to him. I want it.', 'It is in a car leaving the red light district.'], 'Burnt. Every name on it. Including mine, which is a shame, it was spelled beautifully.', CS('saloon', 'dist:red', 'the car with the list'), K(10, 'dist:red'));
  J('Searchlights', ['The goons are using searchlights round the castle to find people in hiding. Put them out.'], 'Dark again. Lovely, romantic darkness.', N(), K(14, 'dist:blumc'));
  J('Closing Time', ['This is it, darling. Blumhead is sending everything at The Drop. We hold, or we close for good.'], 'Still open. Always open. Drinks on the house.', K(16, 'dist:red'), S(60, 'shop:drop'), K(16, 'shop:drop'));
  W('blum', 'bigwad');
  J('Repo Men', 'Blumhead\'s goons are taking my stock. Stop them.', 'Stock stays.', K(10, 'shop:motors'));
  J('Last Barrel', [['beeb', 'They have taken the tavern, lad. And the last barrel. That is personal.']], [['beeb', 'First one is warm. They are all warm. We have no ice.']], K(14, 'shop:beebs'), S(45, 'shop:beebs'));
  J('Armoured', ['Blumhead\'s lot are moving guns in an armoured van. Stop it.'], 'Van is mine now.', CS('van', 'dist:docks', 'the armoured van', 220), K(10, 'dist:docks'));
  J('Hat Trick', [['harold', 'They have taken my hats! A man is nothing without his hats!']], [['harold', 'My hats! Sit, sit, have a hat!']], K(14, 'dist:cafe'), C(4, 'dist:cafe', 'Harold\'s hat boxes'));
  J('Family', ['My sister is at the Sanctum. Blumhead is coming for it with everything he has.', 'Hold it.'], [['spermaid', 'My big brother. And you, sweetie. Thank you.'], ['bigwad', 'Family.']], K(16, 'shop:sanct'), S(60, 'shop:sanct'), K(16, 'shop:sanct'));
  W('blum', 'dribbles');
  J('Pimp My Goon', 'Blumhead\'s goons want their cars done for free! There is no such thing as free!', 'Bill sent. With extra underglow.', K(10, 'shop:custom'));
  J('Siege of the Goonery', [['greebo', 'Blumhead\'s goons have the Goonery surrounded. Nobody gets pie.']], [['greebo', 'Pies for everyone. Don\'t ask what\'s in them.']], K(14, 'shop:greebo'), S(45, 'shop:greebo'));
  J('Getaway Driver', ['Jessiah got people out of the castle, but they need a ride! I am the ride! You are the ride!'], [['jessiah', 'An empty stomach, and a full van. Thank you.']], G('van'), D(4, 'dist:blumc', 'Pick up each prisoner'), V('shop:jessiah', 'them'));
  J('Wrecking Crew', [['bates', 'One knows where Blumhead keeps his armoured lorry. One would like it wrecked.']], [['bates', 'Wrecked. One feels clearer already.']], CS('truck', 'dist:blumc', 'the armoured lorry', 260), K(12, 'dist:blumc'));
  J('Hold the Row', ['Cuz! Blumhead is coming for Clubhouse Row with everything. We hold it together!'], 'We held it! Goggles still on!', K(16, 'dist:club'), S(60, 'shop:club'), K(16, 'shop:club'));
})();
