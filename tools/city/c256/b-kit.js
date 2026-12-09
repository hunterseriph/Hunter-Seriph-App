/* ---------- update 256: the shop front kit. Each named shop's front is built for real, standing out from its wall:
   pilasters with plinths and carved consoles, a deep fascia under a cornice with the painted (or lit, or neon) name,
   tall display windows with glazing bars, glass you can see the shop through, and a lit room of stock behind it,
   a stallriser under the glass, a recessed door with its step, and then whatever makes the shop itself: awnings with
   scalloped edges, steel canopies with downlights, neon, marquee bulbs, gooseneck lamps, columns, hanging signs on
   iron brackets. A shop is built when you come near it and let go again when you are far away. ---------- */
(function () {
  var PT = window.PAINT256, SZ = 1024, SPEC = window.SPEC256 = window.SPEC256 || {};
  var RG = { sign: [0, 0, 1024, 256], blade: [0, 256, 512, 768], winA: [512, 256, 1024, 512], winB: [512, 512, 1024, 768], panA: [0, 768, 512, 1024], panB: [512, 768, 1024, 1024] };
  var UVQ = [0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001];
  function T(r) { var R = RG[r] || r; return [R[0] / SZ, R[1] / SZ, (R[2] - R[0]) / SZ, (R[3] - R[1]) / SZ]; }
  function okFront(b) { return !(window.CH196 && (CH196.ruined(b) || CH196.boarded(b))); }
  window.FRONTOK256 = okFront;
  function frameOf(b, S) { var d = doorOf(b), a = d.a, nx = Math.sin(a), nz = Math.cos(a), alongX = Math.abs(nz) > Math.abs(nx);
    var wall = alongX ? (nz < 0 ? b.z0 : b.z1) : (nx < 0 ? b.x0 : b.x1), cx = alongX ? d.x : wall, cz = alongX ? wall : d.z, wid = alongX ? b.x1 - b.x0 : b.z1 - b.z0;
    return { b: b, a: a, nx: nx, nz: nz, ux: Math.cos(a), uz: -Math.sin(a), cx: cx, cz: cz, wid: wid, W: Math.min(wid - 0.5, S.W || 12), y: b.y0, h: b.h }; }

  /* ---- the painting for one shop ---- */
  function paint(k, S) { var cv = document.createElement('canvas'); cv.width = SZ; cv.height = SZ; var g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ);
    if (S.signK === 'letters') g.clearRect(0, 0, 1024, 256); PT.sign(g, RG.sign, Object.assign({ seed: k }, S.sign));
    if (S.blade) PT.blade(g, RG.blade, Object.assign({ seed: k + 'b' }, S.blade));
    PT.win(g, RG.winA, Object.assign({ seed: k + 'a' }, S.win || {})); PT.win(g, RG.winB, Object.assign({ seed: k + 'z' }, S.winB || S.win || {}));
    if (S.panA) { if (S.panA.clear) g.clearRect(0, 768, 512, 256); PT.panel(g, RG.panA, Object.assign({ seed: k + 'p' }, S.panA)); } if (S.panB) { if (S.panB.clear) g.clearRect(512, 768, 512, 256); PT.panel(g, RG.panB, Object.assign({ seed: k + 'q' }, S.panB)); }
    if (S.paint) S.paint(g, RG); return cv; }

  /* ---- the kit: everything placed along the front (u across, v out from the wall, y up from the pavement) ---- */
  function Kit(F) { var K = { F: F, m: new R3.Mesh(), g: new R3.Mesh(), gB: new R3.Mesh(), h: new R3.Mesh(), n: new R3.Mesh(), nl: new R3.Mesh(), na: new R3.Mesh(), gl: new R3.Mesh(), posts: [] };
    var y0 = F.y; K.P = function (u, v, y) { return [F.cx + F.ux * u + F.nx * v, y0 + y, F.cz + F.uz * u + F.nz * v]; };
    K.N = function (u, v, y) { var l = Math.hypot(u, v, y) || 1; u /= l; v /= l; y /= l; return [F.ux * u + F.nx * v, y, F.uz * u + F.nz * v]; };
    function q(mm, a, b, c, d, n, hex, gw) { mm.quad(a, b, c, d, UV1, TL('white'), litc(hex, n), n, gw || 0); }
    // a box with all six faces (the back one only when asked: it is against the wall)
    K.box = function (mm, u0, u1, v0, v1, ya, yb, hex, o) { o = o || {}; var P = K.P, gw = o.g || 0;
      q(mm, P(u0, v1, ya), P(u1, v1, ya), P(u1, v1, yb), P(u0, v1, yb), K.N(0, 1, 0), hex, gw);
      q(mm, P(u1, v0, ya), P(u1, v1, ya), P(u1, v1, yb), P(u1, v0, yb), K.N(1, 0, 0), hex, gw); q(mm, P(u0, v1, ya), P(u0, v0, ya), P(u0, v0, yb), P(u0, v1, yb), K.N(-1, 0, 0), hex, gw);
      q(mm, P(u0, v0, yb), P(u0, v1, yb), P(u1, v1, yb), P(u1, v0, yb), [0, 1, 0], o.top || hex, gw); if (!o.noBot) q(mm, P(u0, v1, ya), P(u0, v0, ya), P(u1, v0, ya), P(u1, v1, ya), [0, -1, 0], o.bot || hex, gw);
      if (o.back) q(mm, P(u1, v0, ya), P(u0, v0, ya), P(u0, v0, yb), P(u1, v0, yb), K.N(0, -1, 0), hex, gw); };
    // a flat face with the shop's painting on it, facing out
    K.face = function (mm, u0, u1, ya, yb, v, r, col) { var P = K.P; mm.quad(P(u0, v, ya), P(u1, v, ya), P(u1, v, yb), P(u0, v, yb), UVQ, T(r), col || [0.5, 0.5, 0.5], K.N(0, 1, 0)); };
    K.faceSide = function (mm, u, v0, v1, ya, yb, s, r) { var P = K.P, nn = K.N(s, 0, 0); if (s > 0) mm.quad(P(u, v1, ya), P(u, v0, ya), P(u, v0, yb), P(u, v1, yb), UVQ, T(r), [0.5, 0.5, 0.5], nn); else mm.quad(P(u, v0, ya), P(u, v1, ya), P(u, v1, yb), P(u, v0, yb), UVQ, T(r), [0.5, 0.5, 0.5], nn); };
    K.tube = function (mm, pts, r, hex, seg) { for (var i = 0; i < pts.length - 1; i++) tub(mm, K.P(pts[i][0], pts[i][1], pts[i][2]), K.P(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]), r, r, hex, seg || 6); };
    K.neon = function (pts, c, r) { r = r || 0.028; K.tube(K.g, pts, r, PT.hex(c, 1.55), 6); K.tube(K.h, pts, r * 3.4, c, 6); };
    K.rect = function (u0, u1, ya, yb, v, c, r) { K.neon([[u0, v, ya], [u1, v, ya], [u1, v, yb], [u0, v, yb], [u0, v, ya]], c, r); };
    K.bulb = function (u, v, y, c, r, alt) { var p = K.P(u, v, y); ell(alt ? K.gB : K.g, p[0], p[1], p[2], r || 0.05, r || 0.05, r || 0.05, c || '#fff2c0', 6, 3); };
    K.glass = function (u0, u1, ya, yb, v, c) { var P = K.P, n = K.N(0, 1, 0); K.gl.quad(P(u0, v, ya), P(u1, v, ya), P(u1, v, yb), P(u0, v, yb), UV1, TL('white'), c || [0.16, 0.22, 0.26], n); };
    K.post = function (u, v, r) { K.posts.push([u, v, r]); };
    return K; }

  /* ---- the standard shopfront ---- */
  function shopfront(K, S) { var F = K.F, W = F.W, P = K.P, fy0 = S.fy0 || 2.95, fy1 = S.fy1 || 3.95, fd = S.fd === undefined ? 0.5 : S.fd, wall = S.wall || '#12040a', trim = S.trim || '#c8a040', frame = S.frame || wall, riser = S.riser || wall;
    var dw = S.doorW || (S.doorK === 'double' ? 1.8 : 1.15), dh = S.doorH || 2.45, slim = S.slim, pw = slim ? 0.08 : 0.17, rv = 0.42, rt = S.riserH === undefined ? 0.52 : S.riserH, wt = fy0 - 0.14;
    var dl = -dw / 2 - 0.22, dr = dw / 2 + 0.22; if (S.doorAt) { dl += S.doorAt; dr += S.doorAt; }
    // the bays either side of the door
    function bays(a, b) { var w = b - a, n = Math.max(1, Math.round(w / (S.bay || 3.2))), out = []; for (var i = 0; i < n; i++) out.push([a + w * i / n, a + w * (i + 1) / n]); return out; }
    // what is solid along the front: the door, and any cash machine set into the wall (update 200's ATMs)
    var lo = -W / 2 + pw, hi = W / 2 - pw, blocks = [[dl, dr]], atms = []; (S.atmU || []).forEach(function (a) { if (a - 0.45 > lo && a + 0.45 < hi && (a + 0.45 < dl || a - 0.45 > dr)) { blocks.push([a - 0.45, a + 0.45]); atms.push(a); } });
    blocks.sort(function (p, q) { return p[0] - q[0]; }); var gaps = [], cur = lo; blocks.forEach(function (b) { if (b[0] - cur > 0.6) gaps.push([cur, b[0]]); cur = Math.max(cur, b[1]); }); if (hi - cur > 0.6) gaps.push([cur, hi]);
    var BAYS = []; gaps.forEach(function (g2) { bays(g2[0], g2[1]).forEach(function (q) { BAYS.push(q); }); });
    var piers = [-W / 2, W / 2]; blocks.forEach(function (b) { piers.push(b[0], b[1]); }); BAYS.forEach(function (q) { piers.push(q[0], q[1]); });
    piers = piers.filter(function (u, i) { if (u < -W / 2 - 0.01 || u > W / 2 + 0.01) return false; for (var j = 0; j < i; j++) if (Math.abs(piers[j] - u) < 0.02) return false; return true; }).map(function (u) { return Math.abs(u - lo) < 0.02 ? -W / 2 : Math.abs(u - hi) < 0.02 ? W / 2 : u; });
    piers = piers.filter(function (u, i) { return piers.indexOf(u) === i; });
    atms.forEach(function (a) { K.box(K.m, a - 0.45, a + 0.45, 0, rv - 0.06, 0, fy0, wall); K.box(K.m, a - 0.42, a + 0.42, rv - 0.06, rv - 0.03, 0.9, 1.9, trim); K.box(K.m, a - 0.36, a + 0.36, rv - 0.06, rv - 0.02, 0.96, 1.84, '#0a0a0c'); K.post(a, 0.2, 0.4); });
    // pilasters (or slim steel mullions on modern fronts)
    piers.forEach(function (u) { var a = Math.max(-W / 2, u - pw), b = Math.min(W / 2, u + pw); K.box(K.m, a, b, 0, rv - 0.06, 0, fy0, wall);
      if (!slim) { K.box(K.m, a - 0.03, b + 0.03, 0, rv - 0.02, 0, 0.42, S.plinth || riser); var end = Math.abs(Math.abs(u) - W / 2) < 0.01; if (end && S.signK !== 'none') { var ca = u < 0 ? -W / 2 : W / 2 - 0.3, cb = u < 0 ? -W / 2 + 0.3 : W / 2; K.box(K.m, ca, cb, 0, fd + 0.05, fy0 - 0.34, fy1 + 0.04, S.console || wall, { top: trim }); K.box(K.m, ca - 0.02, cb + 0.02, 0, fd + 0.07, fy0 - 0.38, fy0 - 0.32, trim); } else K.box(K.m, a - 0.03, b + 0.03, 0, rv + 0.02, fy0 - 0.3, fy0 - 0.2, trim); } });
    // windows
    var wins = [], du0 = (dl + dr) / 2; BAYS.forEach(function (q) { wins.push([q[0] + (Math.abs(q[0] - lo) < 0.02 ? 0 : pw), q[1] - (Math.abs(q[1] - hi) < 0.02 ? 0 : pw), (q[0] + q[1]) / 2 < du0 ? 'winA' : 'winB']); });
    wins.forEach(function (w) { var u0 = w[0], u1 = w[1]; if (u1 - u0 < 0.4) return;
      K.box(K.m, u0, u1, 0, rv - 0.04, 0, rt, riser); if (S.riserPanel !== false && !slim) K.box(K.m, u0 + 0.12, u1 - 0.12, rv - 0.04, rv - 0.02, 0.1, rt - 0.1, dk(riser, 0.75));
      K.box(K.m, u0 - 0.02, u1 + 0.02, 0, rv + 0.06, rt - 0.02, rt + 0.06, S.sill || trim); // the sill
      K.box(K.m, u0, u1, 0, rv - 0.02, wt, fy0, frame); // the head
      K.face(K.n, u0, u1, rt + 0.06, wt, 0.05, w[2]); // the room behind
      K.box(K.m, u0, u1, 0.05, rv - 0.04, rt + 0.02, rt + 0.08, S.shelf || '#2a1e1a'); // the display floor
      K.box(K.m, u0, u0 + 0.04, 0.05, rv - 0.04, rt, wt, frame); K.box(K.m, u1 - 0.04, u1, 0.05, rv - 0.04, rt, wt, frame);
      var bars = S.bars || [Math.max(1, Math.round((u1 - u0) / 1.4)), slim ? 1 : 2], bc = S.barC || frame;
      for (var i = 1; i < bars[0]; i++) { var bu = u0 + (u1 - u0) * i / bars[0]; K.box(K.m, bu - 0.03, bu + 0.03, rv - 0.06, rv - 0.01, rt + 0.06, wt, bc, { noBot: 1 }); }
      if (bars[1] > 1) { var ty = wt - (wt - rt) * 0.22; K.box(K.m, u0, u1, rv - 0.06, rv - 0.01, ty - 0.03, ty + 0.03, bc); }
      K.glass(u0, u1, rt + 0.06, wt, rv - 0.035, S.glassC);
      if (S.winNeon) K.rect(u0 + 0.06, u1 - 0.06, rt + 0.12, wt - 0.06, rv + 0.03, S.winNeon, 0.022);
      K.post((u0 + u1) / 2, 0.22, Math.min(0.36, (u1 - u0) / 2)); if (u1 - u0 > 1.0) { K.post(u0 + 0.3, 0.22, 0.32); K.post(u1 - 0.3, 0.22, 0.32); for (var pu = u0 + 0.9; pu < u1 - 0.5; pu += 0.6) K.post(pu, 0.22, 0.32); } });
    piers.forEach(function (u) { if (Math.abs(u - dl) > 0.01 && Math.abs(u - dr) > 0.01) K.post(u, 0.2, 0.25); });
    // the door
    door(K, S, (dl + dr) / 2, dw, dh, fy0, rv, wall, frame, trim);
    // the fascia and the cornice
    var su0 = -W / 2 + (slim ? 0.1 : 0.34), su1 = W / 2 - (slim ? 0.1 : 0.34);
    if (S.signK !== 'none') { K.box(K.m, -W / 2, W / 2, 0, fd, fy0, fy1, S.fascia || wall, { bot: dk(S.fascia || wall, 0.6) }); K.box(K.m, -W / 2 - 0.06, W / 2 + 0.06, 0, fd + 0.1, fy1, fy1 + 0.1, trim); K.box(K.m, -W / 2 - 0.1, W / 2 + 0.1, 0, fd + 0.16, fy1 + 0.1, fy1 + 0.16, S.cornice || wall); K.box(K.m, -W / 2, W / 2, 0, fd + 0.03, fy0 - 0.05, fy0, trim);
      var sw = Math.min(su1 - su0, S.signW || 99), sh0 = fy0 + 0.07, sh1 = fy1 - 0.07; if (S.signK === 'letters') K.face(K.na, -sw / 2, sw / 2, sh0 - 0.03, sh1 + 0.03, fd + 0.02, 'sign'); else K.face(S.sign && S.sign.glow ? K.n : K.nl, -sw / 2, sw / 2, sh0, sh1, fd + 0.008, 'sign');
      if (S.neon && S.neon.fascia) K.rect(-W / 2 + 0.08, W / 2 - 0.08, fy0 + 0.04, fy1 - 0.04, fd + 0.05, S.neon.fascia); }
    if (S.bulbs) { var bn = Math.round(W / 0.34); for (var bi = 0; bi <= bn; bi++) { var bu2 = -W / 2 + 0.12 + (W - 0.24) * bi / bn; K.bulb(bu2, fd + 0.05, fy0 + 0.02, S.bulbs, 0.045, bi % 2); K.bulb(bu2, fd + 0.05, fy1 - 0.02, S.bulbs, 0.045, (bi + 1) % 2); } }
    if (S.neon && S.neon.pilasters) piers.forEach(function (u) { K.neon([[u, rv + 0.02, 0.15], [u, rv + 0.02, fy0 - 0.45]], S.neon.pilasters, 0.022); });
    if (S.neon && S.neon.roof && F.h > 5) K.neon([[-W / 2, 0.1, F.h - 0.3], [W / 2, 0.1, F.h - 0.3]], S.neon.roof, 0.03);
    return { fy0: fy0, fy1: fy1, fd: fd, dl: dl, dr: dr, dw: dw, dh: dh, rv: rv, wins: wins }; }

  function door(K, S, du, dw, dh, fy0, rv, wall, frame, trim) { var k = S.doorK || 'single', dc = S.door || '#2a0a10', h = Math.min(dh, fy0 - 0.25), half = dw / 2;
    // the recess: reveals each side, the soffit, a step
    K.box(K.m, du - half - 0.22, du - half, 0, rv - 0.06, 0, fy0, wall); K.box(K.m, du + half, du + half + 0.22, 0, rv - 0.06, 0, fy0, wall);
    if (k === 'portal' || k === 'bay') { K.box(K.m, du - half - 0.3, du + half + 0.3, 0, rv + 0.04, h, h + 0.24, frame); if (k === 'bay') K.face(K.n, du - half, du + half, 0, h, 0.09, 'panB'); if (S.portalNeon) K.rect(du - half - 0.12, du + half + 0.12, 0.05, h + 0.12, rv + 0.06, S.portalNeon, 0.03); return; }
    K.box(K.m, du - half - 0.24, du + half + 0.24, 0, 0.55, -0.06, 0.06, S.step || '#5a5456'); K.box(K.m, du - half, du + half, 0.02, rv - 0.06, h, fy0 - 0.14, wall, { noBot: 0 });
    var leaves = k === 'double' || k === 'glass2' ? [[du - half, du], [du, du + half]] : [[du - half, du + half]];
    leaves.forEach(function (L, i) { var a = L[0] + 0.02, b = L[1] - 0.02;
      if (k === 'glass' || k === 'glass2') { K.box(K.m, a, b, 0.05, 0.11, 0, 0.12, frame); K.box(K.m, a, b, 0.05, 0.11, h - 0.08, h, frame); K.box(K.m, a, a + 0.06, 0.05, 0.11, 0, h, frame); K.box(K.m, b - 0.06, b, 0.05, 0.11, 0, h, frame); K.face(K.n, a + 0.06, b - 0.06, 0.12, h - 0.08, 0.06, 'winA'); K.glass(a + 0.06, b - 0.06, 0.12, h - 0.08, 0.1, S.glassC);
        var hx = leaves.length > 1 ? (i ? a + 0.12 : b - 0.12) : b - 0.14; K.tube(K.m, [[hx, 0.16, 0.85], [hx, 0.16, 1.45]], 0.018, '#d8dce4'); return; }
      K.box(K.m, a, b, 0.04, 0.1, 0, h, dc); // the leaf
      K.box(K.m, a + 0.1, b - 0.1, 0.1, 0.115, 0.15, 0.85, dk(dc, 0.8)); K.box(K.m, a + 0.1, b - 0.1, 0.1, 0.12, 0.12, 0.16, trim); K.box(K.m, a + 0.1, b - 0.1, 0.1, 0.12, 0.84, 0.88, trim);
      K.face(K.n, a + 0.12, b - 0.12, 1.05, h - 0.18, 0.105, 'winB'); K.glass(a + 0.12, b - 0.12, 1.05, h - 0.18, 0.115, S.glassC); K.box(K.m, a + 0.1, b - 0.1, 0.1, 0.125, 1.0, 1.05, trim); K.box(K.m, a + 0.1, b - 0.1, 0.1, 0.125, h - 0.18, h - 0.13, trim);
      var hx2 = leaves.length > 1 ? (i ? a + 0.1 : b - 0.1) : b - 0.12; K.tube(K.m, [[hx2, 0.14, 1.0], [hx2, 0.14, 1.12]], 0.022, S.handle || '#d8b850'); K.box(K.m, (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, 0.1, 0.13, 0.98, 1.02, S.handle || '#d8b850'); });
    if (fy0 - 0.14 - h > 0.3) { K.face(K.n, du - half, du + half, h + 0.06, fy0 - 0.2, 0.06, 'winA'); K.glass(du - half, du + half, h + 0.06, fy0 - 0.2, 0.08, S.glassC); K.box(K.m, du - half, du + half, 0.02, 0.1, h, h + 0.06, frame); for (var f2 = 1; f2 < 4; f2++) { var fu = du - half + dw * f2 / 4; K.box(K.m, fu - 0.015, fu + 0.015, 0.08, 0.1, h + 0.06, fy0 - 0.2, frame); } }
    if (S.neon && S.neon.door) K.neon([[du - half - 0.12, rv - 0.02, 0.05], [du - half - 0.12, rv - 0.02, h + 0.14], [du + half + 0.12, rv - 0.02, h + 0.14], [du + half + 0.12, rv - 0.02, 0.05]], S.neon.door, 0.026); }

  /* ---- awnings, canopies, lamps, hanging signs, columns ---- */
  function awning(K, S, A, fy0, W) { var u0 = A.u0 === undefined ? -W / 2 + 0.05 : A.u0, u1 = A.u1 === undefined ? W / 2 - 0.05 : A.u1, ya = (A.y || fy0) - 0.04, d = A.d || 1.5, yb = Math.max(2.25, ya - (A.drop || 0.85)), vd = A.vd || 0.28, n = Math.max(2, Math.round((u1 - u0) / (A.sw || 0.42)));
    var P = K.P, sl = K.N(0, (ya - yb), d), slb = [-sl[0], -sl[1], -sl[2]], out = K.N(0, 1, 0);
    for (var i = 0; i < n; i++) { var a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n, c = i % 2 ? (A.c2 || A.c) : A.c;
      K.m.quad(P(a, 0.12, ya), P(a, d, yb), P(b, d, yb), P(b, 0.12, ya), UV1, TL('white'), litc(c, sl), sl); K.m.quad(P(b, 0.12, ya - 0.005), P(b, d, yb - 0.005), P(a, d, yb - 0.005), P(a, 0.12, ya - 0.005), UV1, TL('white'), litc(dk(c, 0.6), [0, -1, 0]), slb);
      // the valance: straight, or scalloped
      var vc = litc(c, out), vb = litc(c, K.N(0, -1, 0)); K.m.quad(P(a, d, yb - vd * (A.scallop ? 0.55 : 1)), P(b, d, yb - vd * (A.scallop ? 0.55 : 1)), P(b, d, yb), P(a, d, yb), UV1, TL('white'), vc, out); K.m.quad(P(b, d - 0.005, yb - vd * (A.scallop ? 0.55 : 1)), P(a, d - 0.005, yb - vd * (A.scallop ? 0.55 : 1)), P(a, d - 0.005, yb), P(b, d - 0.005, yb), UV1, TL('white'), vb, K.N(0, -1, 0));
      if (A.scallop) { var ys = yb - vd * 0.55, segs = 4; for (var s = 0; s < segs; s++) { var t0 = s / segs, t1 = (s + 1) / segs, ua = a + (b - a) * t0, ub = a + (b - a) * t1, da = Math.sin(t0 * Math.PI) * vd * 0.45, db = Math.sin(t1 * Math.PI) * vd * 0.45; K.m.quad(P(ua, d, ys - da), P(ub, d, ys - db), P(ub, d, ys), P(ua, d, ys), UV1, TL('white'), vc, out); K.m.quad(P(ub, d - 0.005, ys - db), P(ua, d - 0.005, ys - da), P(ua, d - 0.005, ys), P(ub, d - 0.005, ys), UV1, TL('white'), vb, K.N(0, -1, 0)); } } }
    if (A.text) { /* lettering on the valance is part of the sign painting (panB) */ K.face(K.nl, u0 + 0.2, u1 - 0.2, yb - vd * (A.scallop ? 0.55 : 1) + 0.02, yb - 0.02, d + 0.01, 'panB'); }
    K.tube(K.m, [[u0, d, yb], [u1, d, yb]], 0.025, A.bar || '#3a3a3e'); [u0 + 0.05, u1 - 0.05].forEach(function (u) { K.tube(K.m, [[u, 0.08, ya - 0.9], [u, d, yb]], 0.02, A.bar || '#3a3a3e'); }); }
  function rgbHex(m0, r, g2, b2) { return '#' + [r, g2, b2].map(function (x) { return ('0' + (+x).toString(16)).slice(-2); }).join(''); }
  function dk(c, k) { return PT.hex(c, k).replace(/rgb\((\d+),(\d+),(\d+)\)/, rgbHex); }
  window.DK256 = dk;
  function canopy(K, S, C, fy0, W) { var u0 = C.u0 === undefined ? -W / 2 : C.u0, u1 = C.u1 === undefined ? W / 2 : C.u1, y = C.y || fy0 - 0.02, d = C.d || 1.8, th = C.th || 0.2;
    K.box(K.m, u0, u1, 0.02, d, y - th, y, C.c || '#1a1a1e', { bot: dk(C.c || '#1a1a1e', 0.55) }); if (C.edge) K.box(K.m, u0 - 0.02, u1 + 0.02, d - 0.04, d + 0.03, y - th - 0.03, y + 0.03, C.edge);
    if (C.neon) { K.neon([[u0, d + 0.05, y - th * 0.5], [u1, d + 0.05, y - th * 0.5]], C.neon, 0.024); }
    var nl = C.lights === undefined ? Math.max(2, Math.round((u1 - u0) / 1.6)) : C.lights; for (var i = 0; i < nl; i++) { var u = u0 + (u1 - u0) * (i + 0.5) / nl, p = K.P(u, d * 0.55, y - th - 0.005); ell(K.g, p[0], p[1], p[2], 0.11, 0.02, 0.11, C.lc || '#fff4e0', 8, 2); }
    if (C.rods !== false) [u0 + 0.3, u1 - 0.3].forEach(function (u) { K.tube(K.m, [[u, 0.05, y + 1.1], [u, d - 0.1, y]], 0.018, C.rodC || '#3a3a3e'); });
    if (C.text) K.face(K.nl, u0 + 0.3, u1 - 0.3, y - th + 0.02, y - 0.02, d + 0.035, 'panB'); }
  function lamps(K, S, fy1, fd, W) { var kind = S.lamps, n = S.lampN || Math.max(2, Math.round(W / 3.2)), c = S.lampC || '#1a1a1e';
    for (var i = 0; i < n; i++) { var u = -W / 2 + W * (i + 0.5) / n;
      if (kind === 'goose') { var pts = [[u, 0.03, fy1 + 0.5], [u, 0.25, fy1 + 0.62], [u, 0.55, fy1 + 0.58], [u, 0.78, fy1 + 0.42]]; K.tube(K.m, pts, 0.022, c); var p = K.P(u, 0.84, fy1 + 0.36); ell(K.m, p[0], p[1], p[2], 0.17, 0.12, 0.17, c, 10, 3, { b0: 0, b1: Math.PI * 0.55 }); ell(K.g, p[0], p[1] - 0.05, p[2], 0.08, 0.04, 0.08, '#fff2c8', 8, 2); }
      else if (kind === 'globe') { /* placed by the door instead */ }
      else if (kind === 'bulbs') { var p2 = K.P(u, fd + 0.15, fy1 + 0.2); tub(K.m, K.P(u, fd, fy1 + 0.2), p2, 0.015, 0.015, c, 5); ell(K.g, p2[0], p2[1], p2[2], 0.07, 0.07, 0.07, S.lampG || '#fff0c0', 8, 4); } } }
  function globes(K, S, du, half, fy0) { [-1, 1].forEach(function (s) { var u = du + s * (half + 0.5), y = Math.min(2.65, fy0 - 0.35); K.tube(K.m, [[u, 0.04, y], [u, 0.3, y], [u, 0.3, y + 0.1]], 0.02, S.lampC || '#1a1a1e'); var p = K.P(u, 0.3, y + 0.28);
      if (S.lamps === 'lantern') { K.box(K.m, u - 0.13, u + 0.13, 0.17, 0.43, y + 0.1, y + 0.14, S.lampC || '#1a1a1e'); K.box(K.m, u - 0.14, u + 0.14, 0.16, 0.44, y + 0.48, y + 0.54, S.lampC || '#1a1a1e'); ell(K.g, p[0], p[1], p[2], 0.1, 0.17, 0.1, S.lampG || '#ffd890', 8, 4); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { K.tube(K.m, [[u + q[0] * 0.12, 0.3 + q[1] * 0.12, y + 0.12], [u + q[0] * 0.12, 0.3 + q[1] * 0.12, y + 0.5]], 0.012, S.lampC || '#1a1a1e', 4); }); }
      else ell(K.g, p[0], p[1], p[2], 0.17, 0.17, 0.17, S.lampG || '#fff4e0', 10, 5); }); }
  function bladeSign(K, S, W, fy0, fy1) { var B = S.blade, s = S.bladeSide || 1, u = s * (W / 2 - (B.inset || 0.3)), ya = B.y || fy1 + 0.25, sz = B.size || 0.95, yb = ya + sz, v0 = 0.35, v1 = v0 + sz, P = K.P;
    if (B.y === undefined && yb > Math.min(F_h(K) - 0.4, 4.55 + sz)) { ya = Math.max(2.6, fy0 - sz - 0.05); yb = ya + sz; }
    K.box(K.m, u - 0.035, u + 0.035, v0, v1, ya, yb, B.frame || '#1a1a1e'); K.faceSide(B.glow ? K.n : K.nl, u + 0.038, v0 + 0.02, v1 - 0.02, ya + 0.02, yb - 0.02, 1, 'blade'); K.faceSide(B.glow ? K.n : K.nl, u - 0.038, v0 + 0.02, v1 - 0.02, ya + 0.02, yb - 0.02, -1, 'blade');
    var ic = B.iron || '#1a1a1e'; K.tube(K.m, [[u, 0.02, yb + 0.1], [u, v1 + 0.12, yb + 0.1]], 0.025, ic); K.tube(K.m, [[u, 0.02, yb - 0.45], [u, 0.3, yb + 0.06]], 0.02, ic); K.tube(K.m, [[u, v0 + 0.08, yb + 0.1], [u, v0 + 0.08, yb]], 0.012, ic, 4); K.tube(K.m, [[u, v1 - 0.08, yb + 0.1], [u, v1 - 0.08, yb]], 0.012, ic, 4);
    var c = K.P(u, v1 + 0.12, yb + 0.1); ell(K.m, c[0], c[1], c[2], 0.05, 0.05, 0.05, B.knob || '#c8a040', 6, 3); if (B.neon) { K.neon([[u, v0, ya - 0.03], [u, v1, ya - 0.03], [u, v1, yb + 0.03], [u, v0, yb + 0.03]], B.neon, 0.02); } }
  function F_h(K) { return K.F.h; }
  function columns(K, S, C, fy0, fy1, W) { var n = C.n || 4, v = C.v || 1.0, r = C.r || 0.26, top = fy1 + 0.2, c = C.c || '#e8e0d0';
    // the entablature reaches out over the columns, the pediment sits on top
    K.box(K.m, -W / 2, W / 2, 0, v + r + 0.25, fy0, fy1, c, { bot: dk(c, 0.7) }); K.box(K.m, -W / 2 - 0.1, W / 2 + 0.1, 0, v + r + 0.35, fy1, top, dk(c, 0.92)); var sw = Math.min(W - 0.8, S.signW || 99); K.face(S.sign && S.sign.glow ? K.n : K.nl, -sw / 2, sw / 2, fy0 + 0.08, fy1 - 0.08, v + r + 0.26, 'sign');
    for (var i = 0; i < n; i++) { var u = -W / 2 + 0.5 + (W - 1) * i / (n - 1), p0 = K.P(u, v, 0.32), p1 = K.P(u, v, fy0 - 0.3); tub(K.m, p0, p1, r, r * 0.88, c, 12); K.box(K.m, u - r - 0.08, u + r + 0.08, v - r - 0.08, v + r + 0.08, 0, 0.32, dk(c, 0.9)); K.box(K.m, u - r - 0.1, u + r + 0.1, v - r - 0.1, v + r + 0.1, fy0 - 0.3, fy0, dk(c, 0.95)); K.post(u, v, r + 0.05); }
    if (C.pediment) { var h = C.pediment, P = K.P, vv = v + r + 0.35, a = P(-W / 2, vv, top), b = P(W / 2, vv, top), cc = P(0, vv, top + h), nn = K.N(0, 1, 0); K.m.tri(a, b, cc, [0, 0, 1, 0, 0.5, 1], TL('white'), litc(c, nn), nn); var bk = [P(-W / 2, 0.02, top), P(0, 0.02, top + h), P(W / 2, 0.02, top)];
      [[a, cc, bk[1], bk[0]], [cc, b, bk[2], bk[1]]].forEach(function (Q, j) { var nr = K.N(j ? 1 : -1, 0, 1.4 * W / 2 / h * 0 + 1); K.m.quad(Q[0], Q[1], Q[2], Q[3], UV1, TL('white'), litc(dk(c, 0.85), [0, 1, 0]), [0, 1, 0]); }); }
    if (C.steps) for (var s = 0; s < C.steps; s++) K.box(K.m, -W / 2 + 0.2, W / 2 - 0.2, 0, v + r + 0.5 - s * 0.25, -0.05, 0.05 + s * 0.0, dk(c, 0.8 - s * 0.05)); }

  /* ---- build one shop ---- */
  function build(k, S) { var b = SHOPS[k].b, F = frameOf(b, S), K = Kit(F); K.S = S; S.atmU = []; (G.uses || []).forEach(function (u) { if (u.label !== 'ATM') return; var dx = u.x - F.cx, dz = u.z - F.cz, du = dx * F.ux + dz * F.uz, dv = dx * F.nx + dz * F.nz; if (Math.abs(du) < F.W / 2 && dv > 0 && dv < 1.6) S.atmU.push(du); }); var W = F.W, info = S.custom ? S.custom(K, F) : shopfront(K, S);
    if (!S.custom) { if (S.awning) awning(K, S, S.awning, info.fy0, W); if (S.canopy) canopy(K, S, S.canopy, info.fy0, W); if (S.lamps === 'goose' || S.lamps === 'bulbs') lamps(K, S, info.fy1, info.fd, W); if (S.lamps === 'globe' || S.lamps === 'lantern') globes(K, S, (info.dl + info.dr) / 2, info.dw / 2, info.fy0); if (S.blade) bladeSign(K, S, W, info.fy0, info.fy1); if (S.columns) columns(K, S, S.columns, info.fy0, info.fy1, W); }
    if (S.extra) S.extra(K, F, info);
    // posts so you cannot walk or drive through the front
    var first = !S.__posts; if (first) { S.__posts = 1; K.posts.forEach(function (q) { var p = K.P(q[0], q[1], 0); addPost(p[0], p[2], q[2], F.y - 0.5, F.y + 3.2); }); }
    var cv = paint(k, S), out = { F: F, info: info, tex: R3.texture(cv, true), M: {} }; ['m', 'g', 'gB', 'h', 'n', 'nl', 'na', 'gl'].forEach(function (key) { if (K[key].n) out.M[key] = K[key].upload(); });
    var c = K.P(0, 2, 0); out.x = c[0]; out.z = c[2]; out.y = F.y; return out; }
  function free(B) { if (!B) return; for (var key in B.M) { var m = B.M[key]; if (m.free) m.free(); m.n = 0; m.count = 0; } try { if (B.tex && R3.gl) R3.gl.deleteTexture(B.tex); } catch (e) {} }

  /* ---- the old flat picture (or painted board) is not drawn where the new front stands ---- */
  var bd = building; building = function (m, night, fr, glow, b, lamps2) { if (b && b.shop && SPEC[b.shop] && typeof FACOF !== 'undefined' && okFront(b)) { var S = SPEC[b.shop], kf = FACOF[b.shop], ks = SIGNOF[b.shop]; FACOF[b.shop] = null; SIGNOF[b.shop] = null; b.frontTop = b.y0 + (S.fy1 || 3.95) + 0.35; try { return bd.apply(this, arguments); } finally { FACOF[b.shop] = kf; SIGNOF[b.shop] = ks; } } return bd.apply(this, arguments); };

  /* ---- street furniture (vending machines, news stands, kiosks) is not stood against a new front ---- */
  var FR = null; function fronts() { if (FR) return FR; FR = []; for (var k in SPEC) { var Sh = window.SHOPS && SHOPS[k]; if (Sh && Sh.b) FR.push({ b: Sh.b, F: frameOf(Sh.b, SPEC[k]) }); } return FR; }
  window.INFRONT256 = function (x, z, pad) { var L = fronts(); for (var i = 0; i < L.length; i++) { var F = L[i].F, dx = x - F.cx, dz = z - F.cz, du = dx * F.ux + dz * F.uz, dv = dx * F.nx + dz * F.nz; if (Math.abs(du) < F.W / 2 + 0.6 && dv > -0.6 && dv < (pad || 1.6) && okFront(L[i].b)) return true; } return false; };
  if (window.sfSpot200) { var sf0 = window.sfSpot200; window.sfSpot200 = function () { var r = sf0.apply(this, arguments); if (r && INFRONT256(r[0], r[1])) return null; return r; }; }

  /* ---- build near, draw, let go far away ---- */
  var LIVE = {}; window.LIVE256 = LIVE;
  function day() { try { return dayLight(G.time); } catch (e) { return G.time > 6.5 && G.time < 19.5 ? 1 : 0; } }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !P || !window.SHOPS) return; var built = 0, dl = day(), night = dl < 0.45, t = G.t || 0;
    for (var k in SPEC) { var Sh = SHOPS[k]; if (!Sh || !Sh.b) continue; var S = SPEC[k], b = Sh.b, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, d = Math.hypot(cx - CAM.x, cz - CAM.z), ok = okFront(b), B = LIVE[k];
      if (B && (d > 360 || !ok)) { free(B); delete LIVE[k]; continue; }
      if (!B && ok && d < 260 && !built) { try { B = LIVE[k] = build(k, S); } catch (e) { if (window.console) console.error('front ' + k, e); SPEC[k] = null; delete SPEC[k]; } built = 1; }
      if (!B || d > (window.PQ258 ? PQ258.front : 330)) continue; var F = B.F; if ((CAM.x - F.cx) * F.nx + (CAM.z - F.cz) * F.nz < -3) continue; // round the back
      var M = B.M, flick = S.buzz ? (Math.sin(t * 0.7 + cx) + Math.sin(t * 1.9) > 1.85 ? (Math.sin(t * 60) > 0 ? 0.4 : 1) : 1) : 1, gl = night ? 1.2 : 1.02, chase = Math.floor(t * 3) % 2;
      if (M.m) R3.draw(M.m, ATT); if (M.n) R3.draw(M.n, B.tex, { lit: false, offset: 2, tint: [gl * 0.86, gl * 0.86, gl * 0.86] }); if (M.nl) R3.draw(M.nl, B.tex, { lit: false, offset: 2, tint: night ? [0.74, 0.7, 0.66] : [0.95, 0.95, 0.95] }); // painted: lit by its lamps at night
      if (M.g) R3.draw(M.g, ATT, { lit: false, tint: [flick * 1.1, flick, flick] }); if (M.gB) R3.draw(M.gB, ATT, { lit: false, tint: chase ? [1.1, 1.05, 1] : [0.45, 0.42, 0.4] });
      if (M.gl) R3.draw(M.gl, ATT, { lit: false, alpha: night ? 0.22 : 0.42, offset: 1 }); if (M.na) R3.draw(M.na, B.tex, { lit: false, add: true, offset: 3, alpha: flick * (night ? 1 : 0.85) });
      if (M.h) R3.draw(M.h, ATT, { lit: false, add: true, alpha: (night ? 0.3 : 0.13) * flick });
      if (night && G.dynLights && d < 140) { var gc = S.glow || [1, 0.75, 0.45]; G.dynLights.push({ x: F.cx + F.nx * 2.2, y: F.y + 2.6, z: F.cz + F.nz * 2.2, r: Math.min(12, 5 + F.W * 0.5), c: gc, k: 1.6 * flick }); } } };
  window.REBUILD256 = function (k) { if (LIVE[k]) { free(LIVE[k]); delete LIVE[k]; } };
  window.FRONTKIT256 = { RG: RG, T: T, dk: dk, awning: awning, canopy: canopy, globes: globes, lamps: lamps, bladeSign: bladeSign, columns: columns, shopfront: shopfront, door: door };
})();
