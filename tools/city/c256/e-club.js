/* ---------- update 256b (his ask: "the clubhouse is meant to be a tower and its meant to be the best looking building
   with the cumhead head neon lights on it, please really focus on making a cool building"): CUMHEAD'S CLUBHOUSE.
   - The whole building is clad in black glass: a curtain wall with dark mullions, a red light strip along every floor,
     and windows lit amber and red at night, a few left dark.
   - It rises as a proper tower: a glass tower set back on the roof, two stepped crowns edged in red neon, and on top a
     giant Cumhead head, cream, with his eyes and his grin, lit from below at night, a spire with a blinking light above.
   - Huge Cumhead heads in neon (cream tubes in a red glow) on the front and the side, and smaller ones on the upper
     tower. His eyes blink now and then and the neon breathes between cream and red.
   - CUMHEAD'S CLUBHOUSE in giant neon letters across the top of the tower, a tall blade spelling CLUBHOUSE down the
     corner over the street, two searchlights sweeping the sky at night, and a red carpet with chrome posts and red
     ropes out of the front doors. ---------- */
(function () {
  var PT = window.PAINT256;
  var B = null, built = false;
  function seedR(s) { var x = s; return function () { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; }
  function build() { var b = SHOPS.club && SHOPS.club.b; if (!b) return null; var X0 = b.x0, X1 = b.x1, Z0 = b.z0, Z1 = b.z1, Y0 = b.y0, RT = b.y0 + b.h, rnd = seedR(6969);
    var M = new R3.Mesh(), G = new R3.Mesh(), H = new R3.Mesh(), GE = new R3.Mesh(), HE = new R3.Mesh(), WN = new R3.Mesh(), HD = new R3.Mesh(), BL = new R3.Mesh(), HEAD = new R3.Mesh(), BEAM = new R3.Mesh();
    var sh = b.sh || [], shared = { z0: sh[0], x1: sh[1], z1: sh[2], x0: sh[3] }, frontSide = ['z0', 'x1', 'z1', 'x0'][b.front];
    function face(s, x0, z0, x1, z1) { switch (s) { case 'z0': return { L: [x1, z0], u: [-1, 0], n: [0, -1], w: x1 - x0 }; case 'x1': return { L: [x1, z1], u: [0, -1], n: [1, 0], w: z1 - z0 }; case 'z1': return { L: [x0, z1], u: [1, 0], n: [0, 1], w: x1 - x0 }; default: return { L: [x0, z0], u: [0, 1], n: [-1, 0], w: z1 - z0 }; } }
    function P(f, u, v, y) { return [f.L[0] + f.u[0] * u + f.n[0] * v, y, f.L[1] + f.u[1] * u + f.n[1] * v]; }
    function N(f, u, v, y) { return [f.u[0] * u + f.n[0] * v, y || 0, f.u[1] * u + f.n[1] * v]; }
    function q(mm, a, bq, c, d, hex, n, lit) { mm.quad(a, bq, c, d, UV1, TL('white'), lit === false ? C(hex) : litc(hex, n), n); }
    function fq(mm, f, u0, u1, ya, yb, v, hex, lit) { q(mm, P(f, u0, v, ya), P(f, u1, v, ya), P(f, u1, v, yb), P(f, u0, v, yb), hex, N(f, 0, 1), lit); }
    function slab(mm, f, u0, u1, v0, v1, ya, yb, hex) { fq(mm, f, u0, u1, ya, yb, v1, hex); q(mm, P(f, u0, v0, yb), P(f, u0, v1, yb), P(f, u1, v1, yb), P(f, u1, v0, yb), hex, [0, 1, 0]); q(mm, P(f, u0, v1, ya), P(f, u0, v0, ya), P(f, u1, v0, ya), P(f, u1, v1, ya), hex, [0, -1, 0]);
      q(mm, P(f, u1, v0, ya), P(f, u1, v1, ya), P(f, u1, v1, yb), P(f, u1, v0, yb), hex, N(f, 1, 0)); q(mm, P(f, u0, v1, ya), P(f, u0, v0, ya), P(f, u0, v0, yb), P(f, u0, v1, yb), hex, N(f, -1, 0)); }
    function neon(pts, core, halo, r, g, h) { for (var i = 0; i < pts.length - 1; i++) { tub(g || G, pts[i], pts[i + 1], r, r, core, 6); tub(h || H, pts[i], pts[i + 1], r * 3.2, r * 3.2, halo, 6); } }
    /* a glass curtain wall on one face between two heights */
    function curtain(f, ya, yb, d, skip) { fq(M, f, 0, f.w, ya, yb, d, '#1a1824'); var nc = Math.max(2, Math.round(f.w / 2.1)), cw = f.w / nc, fl = 3.3, nf = Math.max(1, Math.floor((yb - ya) / fl));
      for (var k = 0; k <= nf; k++) { var y = ya + k * (yb - ya) / nf; if (k < nf || k === nf) { var y0 = Math.max(ya, y - 0.21), y1 = Math.min(yb, y + 0.21); slab(M, f, 0, f.w, d, d + 0.12, y0, y1, '#17121a'); if (k > 0 && k < nf) fq(G, f, 0.05, f.w - 0.05, y - 0.03, y + 0.03, d + 0.125, '#ff2030', false); } }
      for (var i = 0; i <= nc; i++) { var u = i * cw; slab(M, f, Math.max(0, u - 0.06), Math.min(f.w, u + 0.06), d, d + 0.1, ya, yb, '#3a3240'); }
      for (var k2 = 0; k2 < nf; k2++) for (var i2 = 0; i2 < nc; i2++) { if (skip && skip(i2 * cw, (i2 + 1) * cw, ya + k2 * (yb - ya) / nf)) continue; if (rnd() < 0.36) continue; var c = ['#ffcf7a', '#ffb860', '#ff6a7a', '#ff3040', '#ffe0b0', '#c84050'][Math.floor(rnd() * 6)], fy0 = ya + k2 * (yb - ya) / nf + 0.25, fy1 = ya + (k2 + 1) * (yb - ya) / nf - 0.25; fq(WN, f, i2 * cw + 0.12, (i2 + 1) * cw - 0.12, fy0, fy1, d + 0.015, c, false); } }
    /* a Cumhead head drawn in neon: the drop, his eyes, his grin */
    function bez(a, b1, c, d, n, out) { for (var i = 1; i <= n; i++) { var t = i / n, s = 1 - t; out.push([s * s * s * a[0] + 3 * s * s * t * b1[0] + 3 * s * t * t * c[0] + t * t * t * d[0], s * s * s * a[1] + 3 * s * s * t * b1[1] + 3 * s * t * t * c[1] + t * t * t * d[1]]); } return out; }
    function dropPath() { var o = [[0, -48]]; bez([0, -48], [22, -14], [36, 8], [30, 26], 9, o); bez([30, 26], [24, 46], [-24, 46], [-30, 26], 9, o); bez([-30, 26], [-36, 8], [-22, -14], [0, -48], 9, o); return o; }
    function neonHead(f, uc, yc, v, sc, r) { var map = function (p) { return P(f, uc - p[0] * sc, v, yc - p[1] * sc); }; neon(dropPath().map(map), '#fff0dc', '#ff2030', r);
      [-11, 11].forEach(function (ex) { var e = []; for (var i = 0; i <= 12; i++) { var a = i / 12 * Math.PI * 2; e.push([ex + Math.cos(a) * 5, 5 + Math.sin(a) * 8]); } neon(e.map(map), '#fff0dc', '#ff2030', r * 0.9, GE, HE); });
      var sm = []; for (var j = 0; j <= 10; j++) { var a2 = 0.25 + j / 10 * (Math.PI - 0.5); sm.push([Math.cos(a2) * 13, 19 + Math.sin(a2) * 11]); } neon(sm.map(map), '#fff0dc', '#ff2030', r * 0.9); }
    var faces = ['z0', 'x1', 'z1', 'x0'];
    /* ---- the main block: glass on every face that is not against a neighbour ---- */
    var fr = face(frontSide, X0, Z0, X1, Z1), FW = 10.6; // the shop front (update 256) is 10 m wide round the door
    faces.forEach(function (s) { if (shared[s]) return; var f = face(s, X0, Z0, X1, Z1), y0 = Y0 + 4.75;
      if (s === frontSide) { // beside the shop front: black glass down to the pavement, a red line along it
        var a = f.w / 2 - FW / 2, c = f.w / 2 + FW / 2; if (a > 0.3) { fq(M, f, 0, a, Y0, y0, 0.07, '#0a080c'); fq(G, f, 0.05, a, Y0 + 4.45, Y0 + 4.52, 0.075, '#ff2030', false); } if (f.w - c > 0.3) { fq(M, f, c, f.w, Y0, y0, 0.07, '#0a080c'); fq(G, f, c, f.w - 0.05, Y0 + 4.45, Y0 + 4.52, 0.075, '#ff2030', false); } }
      else { fq(M, f, 0, f.w, Y0, y0, 0.07, '#0a080c'); fq(G, f, 0.05, f.w - 0.05, Y0 + 4.45, Y0 + 4.52, 0.075, '#ff2030', false); }
      curtain(f, y0, RT, 0.08, function (u0, u1, y) { return y > Y0 + 10 && y < Y0 + 24.5 && u1 > f.w / 2 - 5.5 && u0 < f.w / 2 + 5.5; }); // the neon head hangs over the middle
      neonHead(f, f.w / 2, Y0 + 17.6, 0.5, Math.min(0.14, f.w / 80), 0.15);
      // the corners: tall fins with a red tube up each
      [0.25, f.w - 0.25].forEach(function (u) { slab(M, f, u - 0.25, u + 0.25, 0.05, 0.75, Y0, RT + 0.6, '#0e0a10'); neon([P(f, u, 0.8, Y0 + 0.3), P(f, u, 0.8, RT + 0.5)], '#ff8090', '#ff1a2a', 0.06); }); });
    // the roof edge: a black band with red neon along its top
    faces.forEach(function (s) { var f = face(s, X0, Z0, X1, Z1); slab(M, f, -0.3, f.w + 0.3, -0.3, 0.3, RT, RT + 0.9, '#0e0a10'); neon([P(f, -0.3, 0.32, RT + 0.92), P(f, f.w + 0.3, 0.32, RT + 0.92)], '#ff8090', '#ff1a2a', 0.06); });
    /* ---- the tower on top ---- */
    var ix = Math.min(3, (X1 - X0) * 0.16), iz = Math.min(4.5, (Z1 - Z0) * 0.16), TX0 = X0 + ix, TX1 = X1 - ix, TZ0 = Z0 + iz, TZ1 = Z1 - iz, TH = 34, TT = RT + TH;
    faces.forEach(function (s) { var f = face(s, TX0, TZ0, TX1, TZ1); fq(M, f, 0, f.w, RT, TT, 0, '#0c0a0e'); curtain(f, RT + 0.9, TT, 0.06, function (u0, u1, y) { return s === frontSide ? y > TT - 8.5 : (y > RT + 4 && y < RT + 16.5 && u1 > f.w / 2 - 4.6 && u0 < f.w / 2 + 4.6); });
      if (s !== frontSide) neonHead(f, f.w / 2, RT + 10.2, 0.45, Math.min(0.12, f.w / 90), 0.12);
      [0.2, f.w - 0.2].forEach(function (u) { slab(M, f, u - 0.2, u + 0.2, 0.04, 0.55, RT + 0.9, TT + 0.3, '#0e0a10'); neon([P(f, u, 0.6, RT + 1), P(f, u, 0.6, TT + 0.2)], '#ff8090', '#ff1a2a', 0.05); }); });
    q(M, [TX0, TT, TZ0], [TX0, TT, TZ1], [TX1, TT, TZ1], [TX1, TT, TZ0], '#151216', [0, 1, 0]);
    try { addBox(TX0, TZ0, TX1, TZ1, RT, TT + 6); } catch (e) {}
    // the crowns: two steps, red neon on every edge
    var tiers = [[1.0, 2.8], [2.3, 2.2]], ty = TT, cx = (TX0 + TX1) / 2, cz = (TZ0 + TZ1) / 2;
    tiers.forEach(function (T2) { var x0 = TX0 + T2[0], x1 = TX1 - T2[0], z0 = TZ0 + T2[0] * 1.4, z1 = TZ1 - T2[0] * 1.4, y1 = ty + T2[1]; faces.forEach(function (s) { var f = face(s, x0, z0, x1, z1); fq(M, f, 0, f.w, ty, y1, 0, '#120e14'); neon([P(f, 0, 0.06, y1), P(f, f.w, 0.06, y1)], '#ff8090', '#ff1a2a', 0.06); neon([P(f, 0, 0.06, ty + 0.1), P(f, 0, 0.06, y1)], '#ff8090', '#ff1a2a', 0.05); }); q(M, [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], '#151216', [0, 1, 0]); ty = y1; });
    // the plinth and its ring of neon
    tub(M, [cx, ty, cz], [cx, ty + 0.9, cz], 4.7, 4.4, '#1a141a', 20, { cap: 1 }); var ring = []; for (var a = 0; a <= 24; a++) { var t = a / 24 * Math.PI * 2; ring.push([cx + Math.cos(t) * 4.58, ty + 0.5, cz + Math.sin(t) * 4.58]); } neon(ring, '#ff8090', '#ff1a2a', 0.07);
    /* ---- the head on top: Cumhead himself, cream, eyes and grin facing the street ---- */
    var hs = 0.13, hy = ty + 0.9 + 46 * hs, prof = []; var pth = dropPath(); pth.forEach(function (p) { if (p[0] >= -0.01) prof.push([Math.max(0, p[0]) * hs, -p[1] * hs]); }); prof.sort(function (p, q2) { return q2[1] - p[1]; }); // from the tip down
    var seg = 18, fnx = fr.n[0], fnz = fr.n[1], yawF = Math.atan2(fnx, fnz);
    for (var i = 0; i < prof.length - 1; i++) { var A = prof[i], Bp = prof[i + 1], dy = A[1] - Bp[1], dr = Bp[0] - A[0], ln = Math.hypot(dy, dr) || 1; for (var k = 0; k < seg; k++) { var a0 = k / seg * Math.PI * 2, a1 = (k + 1) / seg * Math.PI * 2;
      var pts = [[A[0], A[1], a0], [Bp[0], Bp[1], a0], [Bp[0], Bp[1], a1], [A[0], A[1], a1]].map(function (pp) { return [cx + Math.sin(pp[2]) * pp[0], hy + pp[1], cz + Math.cos(pp[2]) * pp[0]]; }), nrm = [a0, a0, a1, a1].map(function (an) { return [Math.sin(an) * dy / ln, dr / ln, Math.cos(an) * dy / ln]; });
      HEAD.quadN(pts, [0, 0, 1, 0, 1, 1, 0, 1], TL('white'), C('#f1e7d0'), nrm); } }
    // where the face sits: on the front of the head
    function surf(px, py) { var r = 0; prof.forEach(function (p) { if (Math.abs(p[1] - (-py * hs)) < 0.35) r = Math.max(r, p[0]); }); r = r || 2.8; var ang = Math.asin(Math.max(-0.95, Math.min(0.95, px * hs / r))); var rr = Math.cos(ang) * r; var ux = Math.cos(yawF), uz = -Math.sin(yawF); return [cx + fnx * rr - ux * px * hs, hy - py * hs, cz + fnz * rr - uz * px * hs]; }
    [-11, 11].forEach(function (ex) { var p = surf(ex, 5); ell(HEAD, p[0], p[1], p[2], 0.5, 0.8, 0.5, '#12040a', 10, 5); var g2 = surf(ex - 2, 2); ell(HEAD, g2[0] + fnx * 0.3, g2[1], g2[2] + fnz * 0.3, 0.12, 0.16, 0.12, '#ffffff', 6, 3); });
    var sm = []; for (var j = 0; j <= 10; j++) { var a2 = 0.25 + j / 10 * (Math.PI - 0.5); sm.push(surf(Math.cos(a2) * 13, 19 + Math.sin(a2) * 11)); } for (var s2 = 0; s2 < sm.length - 1; s2++) tub(HEAD, [sm[s2][0] + fnx * 0.08, sm[s2][1], sm[s2][2] + fnz * 0.08], [sm[s2 + 1][0] + fnx * 0.08, sm[s2 + 1][1], sm[s2 + 1][2] + fnz * 0.08], 0.16, 0.16, '#12040a', 6);
    var tip = hy + 48 * hs; tub(M, [cx, tip - 0.2, cz], [cx, tip + 6.5, cz], 0.12, 0.04, '#2a2a2e', 6); var BLINK = [cx, tip + 6.6, cz];
    /* ---- the big neon letters across the top of the tower, and the blade down the corner ---- */
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024; var g = cv.getContext('2d'); g.clearRect(0, 0, 1024, 1024);
    PT.txt(g, { t: "CUMHEAD'S", f: 'goth', px: 150, style: 'neon', c: '#ff2030', core: '#fff0e8' }, 512, 110, 960); PT.txt(g, { t: 'CLUBHOUSE', f: 'goth', px: 200, style: 'neon', c: '#ff2030', core: '#fff0e8' }, 512, 300, 980);
    g.fillStyle = '#060405'; g.fillRect(0, 420, 1024, 604); var L = 'CLUBHOUSE'.split(''); for (var li = 0; li < L.length; li++) PT.txt(g, { t: L[li], f: 'goth', px: 92, style: 'neon', c: '#ff2030', core: '#fff0e8' }, 128 + (li % 1) * 0, 470 + li * 62, 200);
    // (the blade's letters sit in the left quarter of the lower part: 256 x 604)
    var ft = face(frontSide, TX0, TZ0, TX1, TZ1), lw = Math.min(ft.w - 1, 14), lh = lw * 0.4;
    HD.quad(P(ft, ft.w / 2 - lw / 2, 0.5, TT - 7.6), P(ft, ft.w / 2 + lw / 2, 0.5, TT - 7.6), P(ft, ft.w / 2 + lw / 2, 0.5, TT - 7.6 + lh), P(ft, ft.w / 2 - lw / 2, 0.5, TT - 7.6 + lh), [0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001], [0, 0, 1, 400 / 1024], [0.5, 0.5, 0.5], N(ft, 0, 1));
    slab(M, ft, ft.w / 2 - lw / 2 - 0.2, ft.w / 2 + lw / 2 + 0.2, 0.06, 0.4, TT - 7.9, TT - 7.7, '#2a2228'); for (var sx = 0; sx <= 6; sx++) { var su = ft.w / 2 - lw / 2 + lw * sx / 6; slab(M, ft, su - 0.05, su + 0.05, 0.06, 0.45, TT - 7.9, TT - 7.6 + lh, '#2a2228'); }
    // the blade: at the street corner, out from the front, from the first floor up
    var bu = 0.9, by0 = Y0 + 5.2, by1 = Math.min(RT - 1, Y0 + 19.5), bv0 = 0.6, bv1 = 3.0, Tb = [0, 420 / 1024, 256 / 1024, 604 / 1024];
    slab(M, fr, bu - 0.06, bu + 0.06, bv0, bv1, by0, by1, '#060405'); [1, -1].forEach(function (s) { var nn = N(fr, s, 0), uu = bu + s * 0.065; if (s > 0) BL.quad(P(fr, uu, bv1, by0), P(fr, uu, bv0, by0), P(fr, uu, bv0, by1), P(fr, uu, bv1, by1), [0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001], Tb, [0.5, 0.5, 0.5], nn); else BL.quad(P(fr, uu, bv0, by0), P(fr, uu, bv1, by0), P(fr, uu, bv1, by1), P(fr, uu, bv0, by1), [0.001, 0.999, 0.999, 0.999, 0.999, 0.001, 0.001, 0.001], Tb, [0.5, 0.5, 0.5], nn); });
    neon([P(fr, bu, bv0, by0 - 0.05), P(fr, bu, bv1 + 0.05, by0 - 0.05), P(fr, bu, bv1 + 0.05, by1 + 0.05), P(fr, bu, bv0, by1 + 0.05)], '#ff8090', '#ff1a2a', 0.05); [by0 + 1, by1 - 1].forEach(function (y) { tub(M, P(fr, bu, 0.05, y), P(fr, bu, bv0, y), 0.06, 0.06, '#2a2a2e', 6); });
    /* ---- searchlight beams (drawn turning, at night) ---- */
    var el = 1.15, Lb = 150; for (var bk = 0; bk < 10; bk++) { var a3 = bk / 10 * Math.PI * 2, a4 = (bk + 1) / 10 * Math.PI * 2, r0 = 0.35, r1 = 7, f0 = [0, 0, 0], tipP = [0, Math.sin(el) * Lb, Math.cos(el) * Lb]; var side0 = [Math.cos(a3), Math.sin(a3) * Math.cos(el), -Math.sin(a3) * Math.sin(el)], side1 = [Math.cos(a4), Math.sin(a4) * Math.cos(el), -Math.sin(a4) * Math.sin(el)];
      BEAM.quad([side0[0] * r0, side0[1] * r0, side0[2] * r0], [side1[0] * r0, side1[1] * r0, side1[2] * r0], [tipP[0] + side1[0] * r1, tipP[1] + side1[1] * r1, tipP[2] + side1[2] * r1], [tipP[0] + side0[0] * r1, tipP[1] + side0[1] * r1, tipP[2] + side0[2] * r1], UV1, TL('white'), C('#fff0e0'), [0, 1, 0]); }
    var lamps = [[TX0 + 1.2, TT, TZ0 + 1.2], [TX1 - 1.2, TT, TZ1 - 1.2]];
    var cvT = R3.texture(cv, true), out = { M: M.upload(), G: G.upload(), H: H.upload(), GE: GE.upload(), HE: HE.upload(), WN: WN.upload(), HD: HD.upload(), BL: BL.upload(), HEAD: HEAD.upload(), BEAM: BEAM.upload(), T: cvT, blink: BLINK, lamps: lamps, cx: cx, cz: cz, top: hy, x: (X0 + X1) / 2, z: (Z0 + Z1) / 2 };
    return out; }

  /* no water tanks, roof clutter or other people's neon on the Clubhouse */
  if (typeof roofDress === 'function') { var rd = roofDress; roofDress = function (m, glow, b) { if (b && b.shop === 'club') return; return rd.apply(this, arguments); }; }
  if (typeof neonDress === 'function') { var nd = neonDress; neonDress = function (m, glow, b) { if (b && b.shop === 'club') return; return nd.apply(this, arguments); }; }

  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !window.SHOPS || !SHOPS.club) return; var b = SHOPS.club.b, d = Math.hypot((b.x0 + b.x1) / 2 - CAM.x, (b.z0 + b.z1) / 2 - CAM.z); if (d > (window.PQ258 ? PQ258.club : 1600)) return;
    if (!built) { built = true; try { B = build(); } catch (e) { if (window.console) console.error('clubhouse', e); B = null; } } if (!B) return;
    var t = G.t || 0, dl = (function () { try { return dayLight(G.time); } catch (e) { return 1; } })(), night = dl < 0.45, breathe = 0.5 + 0.5 * Math.sin(t * 0.9), blink = (t % 4.3) < 0.14;
    R3.draw(B.M, ATT); R3.draw(B.HEAD, ATT, night ? { lit: false, tint: [0.78, 0.7, 0.66] } : {});
    if (dl < 0.75) R3.draw(B.WN, ATT, { lit: false, alpha: Math.min(1, (0.75 - dl) * 2.5), offset: 1 });
    var tn = [1.05, 0.8 + 0.2 * breathe, 0.75 + 0.25 * breathe]; R3.draw(B.G, ATT, { lit: false, tint: tn }); if (!blink) R3.draw(B.GE, ATT, { lit: false, tint: tn });
    var ha = (night ? 0.32 : 0.12) * (0.75 + 0.25 * breathe); R3.draw(B.H, ATT, { lit: false, add: true, alpha: ha }); if (!blink) R3.draw(B.HE, ATT, { lit: false, add: true, alpha: ha });
    R3.draw(B.HD, B.T, { lit: false, add: true, offset: 2, alpha: night ? 1 : 0.85 }); R3.draw(B.BL, B.T, { lit: false, offset: 2 });
    if (Math.floor(t * 1.2) % 2 === 0) { var p = B.blink; if (!B.bm) { var m = new R3.Mesh(); ell(m, 0, 0, 0, 0.35, 0.35, 0.35, '#ff2030', 8, 4); B.bm = m.upload(); } R3.draw(B.bm, ATT, { lit: false, m: MD(p[0], p[1], p[2], 0, 0, 0) }); }
    if (night) { B.lamps.forEach(function (L, i) { R3.draw(B.BEAM, ATT, { lit: false, add: true, alpha: 0.09, m: MD(L[0], L[1], L[2], t * 0.32 + i * Math.PI, 0, 0) }); });
      if (G.dynLights && d < 160) G.dynLights.push({ x: B.cx, y: B.top - 2, z: B.cz, r: 14, c: [1, 0.55, 0.45], k: 1.2 }); } };
})();
