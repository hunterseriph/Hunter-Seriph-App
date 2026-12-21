/* ---------- update 307 (his ask: "a subway system that goes round the whole island" ... "the subway should go to all
   areas of the map. you can ride it as a passenger and sit inside the train or skip to the destination. you can also get
   a bike on to the lines and ride through the dark soft amber lit subway tunnel but trains are going full speed so you
   have to be carefull not to get hit") ----------
   THE CUM CITY SUBWAY. One loop line deep under the whole island with a station under every area (twenty of them,
   the Sperm Isles too, under the sea). Two tracks (trains go both ways round), the tunnel lit soft amber.
   - On the street: a subway entrance in every area (an S on the map). Go down to the platform, or skip straight to any
     station. On a bike (motorbike, BMX, scooter or skateboard) you can RIDE DOWN ONTO THE LINES.
   - On the platform: wait for a train, get on and sit down (it stops at every station; Triangle gets off at a stop,
     X opens the map to skip ahead). Or take the stairs back up, or skip from the map on the wall.
   - On the lines: ride between the rails in the dark. The trains run at full speed (about 95 km/h) and they will not
     stop for you: they sound their horn, and if one hits you it's over. The strip between the two tracks is just wide
     enough to be safe if you hold your line. Ride up to the street from any station.
   Underground the city above isn't drawn at all, so the tunnels run smoothly. ---------- */
(function () {
  var SUBY = -40, TW = 5.2, TH = 4.3, TAP = 6.4, TRK = 2.3, STW = 9.5, STL = 38, PLH = 1.05, PLIN = 4.0, SEG = 64;
  var SUB = window.SUB307 = { on: 0 };
  /* ================= the route ================= */
  var R = null;
  function hermite(p0, m0, p1, m1, t) { var t2 = t * t, t3 = t2 * t, a = 2 * t3 - 3 * t2 + 1, b = t3 - 2 * t2 + t, c = -2 * t3 + 3 * t2, d = t3 - t2; return [a * p0[0] + b * m0[0] + c * p1[0] + d * m1[0], a * p0[1] + b * m0[1] + c * p1[1] + d * m1[1]]; }
  function build() {
    if (R) return R; var ST = DIST.filter(function (d) { return d.cx > 0 && d.id !== 'sea'; }).map(function (d) { return { id: d.id, n: d.name, x: d.cx, z: d.cz }; });
    var cx = 0, cz = 0; ST.forEach(function (s) { cx += s.x; cz += s.z; }); cx /= ST.length; cz /= ST.length;
    ST.sort(function (a, b) { return Math.atan2(a.z - cz, a.x - cx) - Math.atan2(b.z - cz, b.x - cx); });
    var N = ST.length; ST.forEach(function (s, i) { var a = ST[(i + N - 1) % N], b = ST[(i + 1) % N], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1; s.t = [tx / l, tz / l]; });
    var PT = [];
    for (var i = 0; i < N; i++) { var s = ST[i], n = ST[(i + 1) % N], A = [s.x - s.t[0] * STL * 1.2, s.z - s.t[1] * STL * 1.2], B = [s.x + s.t[0] * STL * 1.2, s.z + s.t[1] * STL * 1.2], C = [n.x - n.t[0] * STL * 1.2, n.z - n.t[1] * STL * 1.2];
      for (var k = 0; k < 24; k++) PT.push([A[0] + (B[0] - A[0]) * k / 24, A[1] + (B[1] - A[1]) * k / 24]);
      var D = Math.hypot(C[0] - B[0], C[1] - B[1]), m = D * 0.9, nS = Math.max(6, Math.ceil(D / 6)); for (var q = 0; q < nS; q++) PT.push(hermite(B, [s.t[0] * m, s.t[1] * m], C, [n.t[0] * m, n.t[1] * m], q / nS)); }
    var S = [0]; for (var j = 1; j <= PT.length; j++) { var p0 = PT[j - 1], p1 = PT[j % PT.length]; S.push(S[j - 1] + Math.hypot(p1[0] - p0[0], p1[1] - p0[1])); }
    R = { ST: ST, PT: PT, S: S, LEN: S[PT.length], GR: {} };
    // the station's place along the loop
    ST.forEach(function (st) { var pr = proj(st.x, st.z, true); st.s = pr.s; });
    // a grid for finding the nearest piece of track fast
    for (var g = 0; g < PT.length; g++) { var a2 = PT[g], b2 = PT[(g + 1) % PT.length]; for (var t2 = 0; t2 <= 1; t2 += 0.25) { var key = Math.floor((a2[0] + (b2[0] - a2[0]) * t2) / 40) + ',' + Math.floor((a2[1] + (b2[1] - a2[1]) * t2) / 40); (R.GR[key] || (R.GR[key] = [])).indexOf(g) < 0 && R.GR[key].push(g); } }
    ST.forEach(function (st, i) { st.i = i; st.ent = entrance(st); });
    trains(); return R; }
  function proj(x, z, slow) { var best = null, bd = 1e18, segs = [];
    if (slow || !R.GR) { for (var i = 0; i < R.PT.length; i++) segs.push(i); } else { var cx = Math.floor(x / 40), cz = Math.floor(z / 40); for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var l = R.GR[(cx + a) + ',' + (cz + b)]; if (l) for (var k = 0; k < l.length; k++) segs.push(l[k]); } if (!segs.length) return proj(x, z, true); }
    for (var q = 0; q < segs.length; q++) { var i2 = segs[q], p0 = R.PT[i2], p1 = R.PT[(i2 + 1) % R.PT.length], vx = p1[0] - p0[0], vz = p1[1] - p0[1], l2 = vx * vx + vz * vz || 1, t = clamp(((x - p0[0]) * vx + (z - p0[1]) * vz) / l2, 0, 1), px = p0[0] + vx * t, pz = p0[1] + vz * t, d = (x - px) * (x - px) + (z - pz) * (z - pz);
      if (d < bd) { bd = d; var ll = Math.sqrt(l2); best = { i: i2, s: R.S[i2] + t * ll, tx: vx / ll, tz: vz / ll, u: ((x - px) * -vz + (z - pz) * vx) / ll, px: px, pz: pz }; } }
    return best; }
  function at(s) { s = ((s % R.LEN) + R.LEN) % R.LEN; var lo = 0, hi = R.PT.length - 1; while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (R.S[mid] <= s) lo = mid; else hi = mid - 1; }
    var p0 = R.PT[lo], p1 = R.PT[(lo + 1) % R.PT.length], l = R.S[lo + 1] - R.S[lo] || 1, t = (s - R.S[lo]) / l, tx = (p1[0] - p0[0]) / l, tz = (p1[1] - p0[1]) / l; return { x: p0[0] + (p1[0] - p0[0]) * t, z: p0[1] + (p1[1] - p0[1]) * t, tx: tx, tz: tz, nx: -tz, nz: tx }; }
  function wpos(s, u) { var a = at(s); return [a.x + a.nx * u, a.z + a.nz * u]; }
  function dS(a, b) { var d = ((b - a) % R.LEN + R.LEN) % R.LEN; return d > R.LEN / 2 ? d - R.LEN : d; } // b relative to a, the short way round
  function stationAt(s) { for (var i = 0; i < R.ST.length; i++) { var d = dS(R.ST[i].s, s); if (Math.abs(d) <= STL + 1) return { st: R.ST[i], al: d }; } return null; }
  /* where you stand: the floor (platforms, their ramps at the ends) and the walls */
  function info(x, z) { var p = proj(x, z); var sa = stationAt(p.s); var o = { p: p, s: p.s, u: p.u, sa: sa, st: sa ? sa.st : null, al: sa ? sa.al : 0 }; o.maxU = sa ? STW - 0.35 : TW - 0.35; o.floor = SUBY; if (sa && Math.abs(p.u) >= PLIN) o.floor = SUBY + platH(sa.al); return o; }
  function platH(al) { return PLH * clamp((STL - 2 - Math.abs(al)) / 5, 0, 1); }
  /* ================= the street entrances ================= */
  function entrance(st) { var best = null;
    var r = nearestRoad(st.x, st.z, 260); if (r) { for (var k = 0; k < 12 && !best; k++) { var ds = (k >> 1) * 7 * (k % 2 ? -1 : 1); [1, -1].forEach(function (sd) { if (best) return; var s2 = clamp(r.s + ds, 2, r.E.len - 2), q = edgeAt(r.E, s2, false, sd * (r.E.w / 2 + 2.6)); var kk = kAt(q.x, q.z); if (isWaterK(kk) || kk === K_ROAD) return; if (near(BGRID, q.x, q.z, 6).some(function (b) { return q.x > b.x0 - 2 && q.x < b.x1 + 2 && q.z > b.z0 - 2 && q.z < b.z1 + 2; })) return; best = { x: q.x, z: q.z, a: q.a + (sd > 0 ? Math.PI / 2 : -Math.PI / 2) }; }); } }
    if (!best) best = { x: st.x + 6, z: st.z + 6, a: 0 }; return best; }
  /* ================= trains ================= */
  var TR = [], CARL = 15, CARG = 0.7, NC = 3, VMAX = 26.5, ACC = 1.25, DEC = 1.45, DWELL = 11;
  function trains() { TR = []; [1, -1].forEach(function (dir) { var n = Math.max(3, Math.round(R.LEN / 1500)); for (var i = 0; i < n; i++) { var st = R.ST[Math.floor(i * R.ST.length / n)]; TR.push({ dir: dir, s: st.s, v: 0, stop: DWELL * (0.2 + i * 0.3), u: dir > 0 ? TRK : -TRK, at: st, id: TR.length }); } }); }
  function nextStop(T) { var best = null, bd = 1e9; R.ST.forEach(function (st) { var d = dS(T.s, st.s) * T.dir; if (d < 0) d += R.LEN; if (d > 0.01 && d < bd) { bd = d; best = st; } }); return { st: best, d: bd }; }
  function stepTrain(T, dt) {
    if (T.stop > 0) { T.stop -= dt; T.v = 0; if (T.stop <= 0) { T.at = null; T.next = nextStop(T).st; } return; }
    var ns = nextStop(T), brake = T.v * T.v / (2 * DEC) + 0.5;
    if (ns.d <= brake) T.v = Math.max(1.2, T.v - DEC * dt); else T.v = Math.min(VMAX, T.v + ACC * dt);
    var mv = T.v * dt; if (ns.d <= Math.max(mv, 0.6) + 0.05) { T.s = ns.st.s; T.v = 0; T.stop = DWELL; T.at = ns.st; T.next = ns.st; return; }
    T.s = ((T.s + T.dir * mv) % R.LEN + R.LEN) % R.LEN; }
  /* ================= meshes ================= */
  var SEGM = {}, STM = {}, CARM = null, AMB = '#ffb040';
  function quadN(m, a, b, c, d, col, n, k) { var e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - b[0], c[1] - b[1], c[2] - b[2]], cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { var t = a; a = d; d = t; t = b; b = c; c = t; } m.quad(a, b, c, d, UV1, TL('white'), litc(col, n, k || 1), n, 0); }
  // the tunnel's cross-section (u across, y up) as strips; n is the inward face normal in (u, y)
  var PROF = [[[-TW, 0], [TW, 0], '#2a2622', [0, 1]], [[TW, 0], [TW, TH], '#3a3530', [-1, 0]], [[-TW, TH], [-TW, 0], '#3a3530', [1, 0]],
    [[TW, TH], [TW * 0.62, TAP - 0.5], '#332e2a', [-0.7, -0.7]], [[TW * 0.62, TAP - 0.5], [-TW * 0.62, TAP - 0.5], '#2e2a26', [0, -1]], [[-TW * 0.62, TAP - 0.5], [-TW, TH], '#332e2a', [0.7, -0.7]]];
  function ring(s, u, y) { var a = at(s); return [a.x + a.nx * u, SUBY + y, a.z + a.nz * u]; }
  function nrm(s, nu, ny) { var a = at(s); return [a.nx * nu, ny, a.nz * nu]; }
  function inStation(s) { return R.ST.some(function (st) { return Math.abs(dS(st.s, s)) < STL - 0.01; }); }
  function segMesh(k) { if (SEGM[k]) return SEGM[k]; var m = new R3.Mesh(), g = new R3.Mesh(), s0 = k * SEG, s1 = Math.min(R.LEN, s0 + SEG), st = 4, lamps = [];
    for (var s = s0; s < s1 - 0.001; s += st) { var e = Math.min(s1, s + st), mid = (s + e) / 2; if (inStation(mid)) continue;
      PROF.forEach(function (P0) { quadN(m, ring(s, P0[0][0], P0[0][1]), ring(e, P0[0][0], P0[0][1]), ring(e, P0[1][0], P0[1][1]), ring(s, P0[1][0], P0[1][1]), P0[2], nrm(mid, P0[3][0], P0[3][1]), 1); });
      // the rails, the sleepers, a dark middle strip and the cable trays
      [TRK, -TRK].forEach(function (tu) { [-0.72, 0.72].forEach(function (ro) { var u = tu + ro; quadN(m, ring(s, u - 0.04, 0.16), ring(e, u - 0.04, 0.16), ring(e, u + 0.04, 0.16), ring(s, u + 0.04, 0.16), '#8a8a90', [0, 1, 0], 1.3); quadN(m, ring(s, u - 0.04, 0.01), ring(e, u - 0.04, 0.01), ring(e, u - 0.04, 0.16), ring(s, u - 0.04, 0.16), '#3a3a3e', nrm(mid, -1, 0)); });
        for (var q = s; q < e; q += 1.0) quadN(m, ring(q, tu - 1.1, 0.06), ring(q + 0.25, tu - 1.1, 0.06), ring(q + 0.25, tu + 1.1, 0.06), ring(q, tu + 1.1, 0.06), '#3a2a1e', [0, 1, 0]); });
      [TW - 0.05, -TW + 0.05].forEach(function (wu) { var sg = wu > 0 ? -1 : 1; quadN(m, ring(s, wu, 2.4), ring(e, wu, 2.4), ring(e, wu + sg * 0.25, 2.3), ring(s, wu + sg * 0.25, 2.3), '#1e1c1a', nrm(mid, sg * 0.3, 1)); });
      // lamps every 20 m, alternating walls
      var L0 = Math.ceil(s / 20) * 20; if (L0 < e) { var side = (Math.round(L0 / 20) % 2) ? 1 : -1, lu = side * (TW - 0.12), p = ring(L0, lu, 3.7); var a = at(L0); boxC(m, p[0] - 0.25, p[1] - 0.1, p[2] - 0.25, p[0] + 0.25, p[1] + 0.12, p[2] + 0.25, '#1a1614'); ell(g, p[0] - a.nx * side * 0.12, p[1] - 0.14, p[2] - a.nz * side * 0.12, 0.2, 0.08, 0.2, AMB, 8, 3); lamps.push({ x: p[0] - a.nx * side * 0.8, y: p[1] - 0.4, z: p[2] - a.nz * side * 0.8 }); } }
    var c = at((s0 + s1) / 2); return (SEGM[k] = { m: m.n ? m.upload() : null, g: g.n ? g.upload() : null, lamps: lamps, x: c.x, z: c.z }); }
  function stMesh(st) { if (STM[st.id]) return STM[st.id]; var m = new R3.Mesh(), g = new R3.Mesh(), lamps = [], s = st.s, CH = 7.2, step = 4;
    function W(al, u, y) { return ring(s + al, u, y); }
    for (var al = -STL; al < STL - 0.001; al += step) { var e = al + step, mid = s + (al + e) / 2;
      quadN(m, W(al, -PLIN, 0), W(e, -PLIN, 0), W(e, PLIN, 0), W(al, PLIN, 0), '#2a2622', [0, 1, 0]);
      [1, -1].forEach(function (sd) { var h0 = platH(al), h1 = platH(e);
        quadN(m, W(al, sd * PLIN, h0), W(e, sd * PLIN, h1), W(e, sd * STW, h1), W(al, sd * STW, h0), '#5a5450', [0, 1, 0]); // the platform
        quadN(m, W(al, sd * PLIN, 0), W(e, sd * PLIN, 0), W(e, sd * PLIN, h1), W(al, sd * PLIN, h0), '#3a3430', nrm(mid, -sd, 0)); // its edge
        if (h0 > 0.2 && h1 > 0.2) quadN(m, W(al, sd * (PLIN + 0.02), h0 + 0.005), W(e, sd * (PLIN + 0.02), h1 + 0.005), W(e, sd * (PLIN + 0.45), h1 + 0.005), W(al, sd * (PLIN + 0.45), h0 + 0.005), '#e8c040', [0, 1, 0]); // the yellow line
        quadN(m, W(al, sd * STW, 0), W(e, sd * STW, 0), W(e, sd * STW, CH), W(al, sd * STW, CH), (Math.round(al / step) % 2 ? '#3a1410' : '#401612'), nrm(mid, -sd, 0)); // tiled walls, red
        quadN(m, W(al, sd * STW - sd * 0.01, 2.6), W(e, sd * STW - sd * 0.01, 2.6), W(e, sd * STW - sd * 0.01, 2.75), W(al, sd * STW - sd * 0.01, 2.75), '#12040a', nrm(mid, -sd, 0)); });
      quadN(m, W(al, -STW, CH), W(e, -STW, CH), W(e, STW, CH), W(al, STW, CH), '#2a2420', [0, -1, 0]);
      [TRK, -TRK].forEach(function (tu) { [-0.72, 0.72].forEach(function (ro) { var u = tu + ro; quadN(m, W(al, u - 0.04, 0.16), W(e, u - 0.04, 0.16), W(e, u + 0.04, 0.16), W(al, u + 0.04, 0.16), '#8a8a90', [0, 1, 0], 1.3); }); });
      // ceiling lights and pillars
      [-6.2, 6.2].forEach(function (lu) { var p = W((al + e) / 2, lu, CH - 0.1); ell(g, p[0], p[1], p[2], 0.5, 0.06, 0.5, '#ffd8a0', 8, 2); if (Math.round(al / step) % 2 === 0) lamps.push({ x: p[0], y: p[1] - 1.2, z: p[2] }); });
      if (Math.round(al / step) % 3 === 0 && Math.abs(al) < STL - 6) [1, -1].forEach(function (sd) { var p = W(al + 2, sd * 6.9, 0); tub(m, [p[0], SUBY + platH(al + 2), p[2]], [p[0], SUBY + CH, p[2]], 0.22, 0.22, '#3a3430', 8); }); }
    // the ends: walls round the tunnel mouths
    [-STL, STL].forEach(function (al) { var nn = al < 0 ? 1 : -1, n = nrm(s + al, 0, 0), a = at(s + al), n3 = [a.tx * nn, 0, a.tz * nn];
      [[-STW, -TW, 0, CH], [TW, STW, 0, CH], [-TW, TW, TAP - 0.5, CH]].forEach(function (b) { quadN(m, W(al, b[0], b[2]), W(al, b[1], b[2]), W(al, b[1], b[3]), W(al, b[0], b[3]), '#3a3530', n3); }); });
    // the stairs up (one on each side), the station's name, benches, the map
    [1, -1].forEach(function (sd) { var b = W(0, sd * (STW - 1.6), 0), a = at(s), yw = Math.atan2(a.tx, a.tz); for (var q = 0; q < 8; q++) { var y0 = PLH + q * 0.3, y1 = y0 + 0.3, du = sd * (STW - 0.15 - q * 0); var p0 = W(-2.5, sd * (STW - 2.6 + q * 0.3), y0); }
      var c0 = W(-3, sd * (STW - 0.02), PLH), c1 = W(3, sd * (STW - 0.02), PLH); quadN(m, c0, c1, [c1[0], c1[1] + 3.2, c1[2]], [c0[0], c0[1] + 3.2, c0[2]], '#12040a', nrm(s, -sd, 0)); // the stair opening
      for (var q2 = 0; q2 < 9; q2++) { var y = PLH + q2 * 0.34, u0 = sd * (STW - 0.02 - q2 * 0.0); var d0 = W(-2.8, sd * (STW - 0.05), y), d1 = W(2.8, sd * (STW - 0.05), y); quadN(g, [d0[0], d0[1] + 0.32, d0[2]], [d1[0], d1[1] + 0.32, d1[2]], [d1[0], d1[1] + 0.34, d1[2]], [d0[0], d0[1] + 0.34, d0[2]], '#ffb040', nrm(s, -sd, 0), 0.3); }
      st['sign' + sd] = { p: W(-12, sd * (STW - 0.03), 3.6), a: yw + (sd > 0 ? Math.PI / 2 : -Math.PI / 2) }; st['sign2' + sd] = { p: W(12, sd * (STW - 0.03), 3.6), a: yw + (sd > 0 ? Math.PI / 2 : -Math.PI / 2) };
      [-20, 20].forEach(function (ba) { var p = W(ba, sd * 8.4, PLH); boxC(m, p[0] - 0.9, p[1], p[2] - 0.9, p[0] + 0.9, p[1] + 0.45, p[2] + 0.9, '#1a1614'); });
      st['map' + sd] = W(6, sd * (STW - 0.03), PLH + 1.6); });
    return (STM[st.id] = { m: m.upload(), g: g.upload(), lamps: lamps }); }
  // the train: one car (local: +z forward, x across, y up from the rail top); the end cars get a nose
  function carMesh(end) { var m = new R3.Mesh(), g = new R3.Mesh(), L = CARL / 2, Wd = 1.45, H = 3.6, B = '#12040a', RED = '#c4121c', WIN = 1.3, WIN2 = 2.35;
    boxC(m, -Wd, 0.35, -L, Wd, 0.55, L, '#1a1614'); // floor deck
    // sides: below the windows, above them, and pillars between window openings (real holes you can see through)
    [-1, 1].forEach(function (sd) { var x0 = sd * Wd - (sd > 0 ? 0.08 : 0), x1 = x0 + 0.08; boxC(m, Math.min(x0, x1), 0.55, -L, Math.max(x0, x1), WIN, L, RED); boxC(m, Math.min(x0, x1), WIN2, -L, Math.max(x0, x1), H, L, B);
      for (var z = -L; z <= L + 0.01; z += 2.5) boxC(m, Math.min(x0, x1), WIN, z - 0.12, Math.max(x0, x1), WIN2, z + 0.12, B);
      boxC(m, Math.min(x0, x1) + (sd > 0 ? 0.081 : -0.002), 0.9, -L, Math.max(x0, x1) + (sd > 0 ? 0.002 : -0.081), 1.0, L, '#f1e7d0'); });
    boxC(m, -Wd, H, -L, Wd, H + 0.12, L, '#1a1614'); // roof
    ell(g, 0, H - 0.08, 0, 0.2, 0.05, L * 0.85, '#ffd8a0', 8, 3); // the light strip inside
    // benches along each side, poles
    [-1, 1].forEach(function (sd) { boxC(m, sd > 0 ? Wd - 0.55 : -Wd + 0.05, 0.55, -L + 1, sd > 0 ? Wd - 0.05 : -Wd + 0.55, 1.0, L - 1, '#5a0a14'); boxC(m, sd > 0 ? Wd - 0.12 : -Wd + 0.04, 1.0, -L + 1, sd > 0 ? Wd - 0.04 : -Wd + 0.12, 1.6, L - 1, '#4a0810'); });
    for (var pz = -L + 3; pz < L - 1; pz += 3.5) tub(m, [0, 0.55, pz], [0, H, pz], 0.03, 0.03, '#c8ccd0', 6);
    if (end) { boxC(m, -Wd, 0.55, L, Wd, H, L + 0.08, B); boxC(m, -Wd * 0.8, WIN, L + 0.08, Wd * 0.8, WIN2, L + 0.1, '#0a0a10'); ell(g, -0.9, 0.9, L + 0.11, 0.18, 0.12, 0.03, '#fff2c8', 8, 3); ell(g, 0.9, 0.9, L + 0.11, 0.18, 0.12, 0.03, '#fff2c8', 8, 3); ell(g, 0, H - 0.4, L + 0.11, 0.5, 0.12, 0.03, '#ff2630', 8, 3); }
    else boxC(m, -Wd, 0.55, L - 0.04, Wd, H, L, '#1a1614');
    boxC(m, -Wd, 0.55, -L, Wd, H, -L + 0.04, '#1a1614');
    return { m: m.upload(), g: g.upload() }; }
  /* ================= being underground ================= */
  var ACT = 0; // only the player's own movement, camera and drawing see the tunnel floor
  var gY = groundY; groundY = function (x, z) { if (ACT && SUB.on) return info(x, z).floor; return gY(x, z); };
  var sY = standY; standY = function (x, z, y) { if (SUB.on && (ACT || (y === 999 && Math.abs(x - P.x) < 0.01 && Math.abs(z - P.z) < 0.01))) return SUB.ride ? SUBY + 0.6 : info(x, z).floor; /* the game lifts anyone below y -30 back to the street: not down here */ return sY(x, z, y); };
  var wY = waterY; waterY = function (x, z) { if (SUB.on && (ACT || P && Math.abs((P.y || 0) - SUBY) < 30)) return -99; return wY(x, z); };
  function wrapAct(f0) { return function () { if (!SUB.on) return f0.apply(this, arguments); ACT++; try { return f0.apply(this, arguments); } finally { ACT--; } }; }
  stepFoot = wrapAct(stepFoot); stepVehicle = wrapAct(stepVehicle); stepCamera = wrapAct(stepCamera); drawPlayer = wrapAct(drawPlayer); exitVehicle = wrapAct(exitVehicle);
  function clampIn(o, isCam) { if (!R || !SUB.on) return; var I = info(o.x, o.z), mu = I.maxU - (isCam ? 0.25 : 0); var u = I.u; var hit = 0;
    if (Math.abs(u) > mu) { var d = (Math.abs(u) - mu) * Math.sign(u); o.x += I.p.tz * d; o.z -= I.p.tx * d; hit = 1; }
    // the platform's edge is a wall from the track bed
    if (!isCam && I.st && (o.y || 0) < I.floor - 0.4 && Math.abs(u) > PLIN - 0.3 && Math.abs(u) < STW) { var d2 = (Math.abs(u) - (PLIN - 0.3)) * Math.sign(u); o.x += I.p.tz * d2; o.z -= I.p.tx * d2; hit = 1; }
    if (isCam) { var I2 = info(o.x, o.z), ceil = SUBY + (I2.st ? 6.9 : (Math.abs(I2.u) > TW * 0.62 ? TH + (TAP - 0.5 - TH) * (TW - Math.abs(I2.u)) / (TW * 0.38) : TAP - 0.5)) - 0.3; if (o.y > ceil) o.y = ceil; if (o.y < I2.floor + 0.3) o.y = I2.floor + 0.3; }
    return hit; }
  function goDown(st, bike) { build(); SUB.on = 1; SUB.st = st; var v = bike && P.veh;
    if (v) { var a = at(st.s - STL + 6), p = [a.x, a.z]; v.x = p[0]; v.z = p[1]; v.y = SUBY + 0.05; v.a = Math.atan2(a.tx, a.tz); v.vx = v.vz = 0; v.sp = 4; v.vy = 0; v.air = 0; if (v.sk) { v.sk.s = 4; v.sk.st = 'ground'; } P.x = v.x; P.z = v.z; P.y = v.y; CAM.yaw = v.a; }
    else { if (P.state === 'car' && P.veh) exitVehicle(true); var sd = 1, a2 = at(st.s + 6), p2 = wpos(st.s + 6, sd * (STW - 2.4)); P.x = p2[0]; P.z = p2[1]; P.y = SUBY + PLH; P.a = Math.atan2(-a2.nx * sd, -a2.nz * sd); CAM.yaw = Math.atan2(a2.tx, a2.tz); }
    CAM.snap = 1; G.fade = 1; bigText('CUM CITY SUBWAY', st.n, '#ffb040', 2.4); sfx.play('door'); toastHelp(); }
  function goUp(st) { var e = st.ent, v = P.state === 'car' && P.veh; SUB.on = 0; SUB.ride = null; if (v) { v.x = e.x; v.z = e.z; v.y = gY(e.x, e.z) + 0.3; v.a = e.a; v.vx = v.vz = 0; v.sp = 0; P.x = v.x; P.z = v.z; P.y = v.y; } else { P.x = e.x + Math.sin(e.a) * 2; P.z = e.z + Math.cos(e.a) * 2; P.y = gY(P.x, P.z) + 0.2; P.a = e.a; }
    CAM.yaw = e.a; CAM.snap = 1; G.fade = 1; bigText(st.n.toUpperCase(), 'Back up on the street', '#f1e7d0', 2); }
  var helped = 0; function toastHelp() { if (helped++) return; toast('Mind the gap. Trains stop at every station; the strip between the tracks is the only safe place on the lines.', 6); }
  function skipMenu(from) { build(); var list = R.ST.slice().sort(function (a, b) { return dS(from ? from.s : 0, a.s) - dS(from ? from.s : 0, b.s); });
    KIT.menu({ title: 'Cum City Subway', sub: 'Skip straight to a station. Free.', items: R.ST.map(function (st) { return { label: st.n.toUpperCase(), dis: from && st === from, def: from && st === R.ST[(from.i + 1) % R.ST.length], fn: function () { KIT.closeMenu(); SUB.ride = null; if (P.state === 'car' && P.veh && !(P.veh.t.cls === 'bike' || P.veh.t.cls === 'board')) exitVehicle(true); if (P.state === 'car' && P.veh) { goDown(st, 1); } else goDown(st, 0); } }; }).concat([{ label: 'BACK', back: true, fn: KIT.closeMenu }]) }); }
  function entranceMenu(st) { KIT.menu({ title: 'Cum City Subway', sub: st.n + ' · every train stops everywhere · free', items: [{ label: 'GO DOWN TO THE PLATFORM', cls: 'hot', def: true, fn: function () { KIT.closeMenu(); goDown(st, 0); } }, { label: 'SKIP STRAIGHT TO A STATION', fn: function () { skipMenu(st); } }, { label: 'BACK', back: true, fn: KIT.closeMenu }] }); }
  SUB.goDown = goDown; SUB.goUp = goUp; SUB.skip = skipMenu; SUB.build = build; SUB.info = function (x, z) { build(); return info(x, z); }; SUB.trains = function () { return TR; }; SUB.R = function () { return R; };
  /* ================= riding a train ================= */
  function carPos(T, k) { var off = -T.dir * (CARL / 2 + k * (CARL + CARG)); var a = at(T.s + off), x = a.x + a.nx * T.u, z = a.z + a.nz * T.u; return { x: x, z: z, yaw: Math.atan2(a.tx * T.dir, a.tz * T.dir), a: a }; }
  function board(T) { var c = carPos(T, 1); SUB.ride = { T: T, k: 1, side: 1 }; P.x = c.x; P.z = c.z; P.y = SUBY + 0.55; sfx.play('door'); toast('Sit back. Triangle gets off at a stop, X opens the map to skip ahead.', 4); }
  function stepRide(dt) { var Rd = SUB.ride; if (!Rd) return; var T = Rd.T, c = carPos(T, Rd.k), sx = Math.cos(c.yaw) * 1.1, sz = -Math.sin(c.yaw) * 1.1; P.x = c.x + sx; P.z = c.z + sz; P.y = SUBY + 0.6; P.vy = 0; P.vx = P.vz = 0; P.a = c.yaw - Math.PI / 2; P.sp = 0;
    if (T.at && T.stop > 0 && !Rd.annT) { Rd.annT = 1; bigText(T.at.n.toUpperCase(), 'Triangle to get off', '#ffb040', 2.5); sfx.play('bell'); } if (T.stop <= 0) Rd.annT = 0;
    if (!KIT.menuOpen()) { if ((KIT.pressed('y') || gpPressed(3)) && T.at && T.stop > 0.5) { var st = T.at, a = at(st.s), sd = T.u > 0 ? 1 : -1, p = wpos(st.s + dS(st.s, c.a ? T.s : T.s) * 0 + (dS(st.s, T.s) - T.dir * CARL * 1.5), sd * (PLIN + 1.2)); SUB.ride = null; P.x = p[0]; P.z = p[1]; P.y = SUBY + PLH; sfx.play('door'); return; }
      if (KIT.pressed('a') || gpPressed(0)) skipMenu(T.at || T.next); } }
  /* ================= each frame ================= */
  var hornT = 0;
  function step(dt) { if (!R) { if (!SUB.on) return; build(); } TR.forEach(function (T) { stepTrain(T, dt); });
    if (!SUB.on) { if (G.dynLights && G.dynLights.some(function (q) { return q.sub307; })) G.dynLights = G.dynLights.filter(function (q) { return !q.sub307; }); return; }
    if (P.state === 'dead') return;
    stepRide(dt); if (SUB.ride) return;
    var who = P.state === 'car' && P.veh ? P.veh : P; if (P.state === 'car' && P.veh && !(P.veh.t.cls === 'bike' || P.veh.t.cls === 'board')) { goUp(nearestSt(P.x, P.z)); return; }
    if (clampIn(who, 0) && who === P.veh && Math.abs(who.sp || 0) > 9) { hurtVeh(who, (Math.abs(who.sp) - 9) * 3, null); who.sp *= 0.5; if (who.sk) who.sk.s *= 0.5; CAM.shake = 0.3; sfx.play('crash'); } if (who === P.veh) { P.x = who.x; P.z = who.z; }
    if (who.y < SUBY - 6) { goDown(SUB.st || R.ST[0], 0); return; }
    // trains: the horn, and getting hit
    var I = info(who.x, who.z); SUB.st = I.st || SUB.st;
    TR.forEach(function (T) { if (Math.abs(I.u - T.u) > 1.6 || who.y > SUBY + 3.6 || (I.st && Math.abs(I.u) >= PLIN && who.y > SUBY + 0.6)) return; var front = dS(I.s, T.s) * T.dir, len = NC * CARL + (NC - 1) * CARG; // front > 0: the train's nose is past you... measure from the nose back
      var rel = dS(T.s, I.s) * T.dir; // where you are relative to the nose (negative: behind it, along the train)
      if (rel <= 0.5 && rel >= -len && T.v > 1.5) { trainHit(T); return; }
      if (rel > 0 && rel < 140 && T.v > 5 && G.t > hornT) { hornT = G.t + 2.2; sfx.play('horn'); CAM.shake = Math.max(CAM.shake, 0.08); } });
    // amber lamps light the way
    lights(); }
  function nearestSt(x, z) { var best = R.ST[0], bd = 1e18; R.ST.forEach(function (st) { var d = dist2(x, z, st.ent.x, st.ent.z), d2 = dist2(x, z, st.x, st.z); if (Math.min(d, d2) < bd) { bd = Math.min(d, d2); best = st; } }); return best; }
  function trainHit(T) { sfx.play('crash'); CAM.shake = 1; G.flashT = 0.25; if (P.state === 'car' && P.veh) { var v = P.veh; exitVehicle(true); hurtVeh(v, 9999, null); } G.windLife = 1; var g0 = G.god; hurtPlayer(9999, null); if (P.state !== 'dead') { P.hp = 0; try { wasted(); } catch (e) {} } toast('Hit by a train.', 3); }
  function lights() { var cam = [CAM.x, CAM.y, CAM.z], L = []; Object.keys(SEGM).forEach(function (k) { var S0 = SEGM[k]; if (Math.abs(S0.x - cam[0]) > 120 || Math.abs(S0.z - cam[2]) > 120) return; S0.lamps.forEach(function (q) { L.push(q); }); }); Object.keys(STM).forEach(function (k) { STM[k].lamps.forEach(function (q) { L.push(q); }); });
    L.forEach(function (q) { q.d = dist2(q.x, q.z, cam[0], cam[2]); }); L.sort(function (a, b) { return a.d - b.d; }); G.dynLights = G.dynLights || []; G.dynLights = G.dynLights.filter(function (q) { return !q.sub307; }); L.slice(0, 7).forEach(function (q) { G.dynLights.push({ sub307: 1, x: q.x, y: q.y, z: q.z, r: 11, c: [1, 0.62, 0.25], k: 1.25, d: q.d }); }); }
  /* ================= drawing ================= */
  var dwl = worldLook; worldLook = function () { var L = dwl.apply(this, arguments); if (SUB.on && !G.interior) { L = Object.assign({}, L); L.dl = 0.04; L.amb = [0.2, 0.15, 0.1]; L.fog = [0.035, 0.022, 0.012]; L.fogR = [22, 160]; } return L; };
  var dsk = drawSky; drawSky = function () { if (SUB.on) return; return dsk.apply(this, arguments); };
  var dw = drawWorld; drawWorld = function (look) { if (!SUB.on || G.interior) return dw.apply(this, arguments); var cam = R3.cam.eye, Ls = (G.dynLights || []).slice(); Ls.forEach(function (q) { q.d = dist2(q.x, q.z, cam[0], cam[2]); }); Ls.sort(function (a, b) { return a.d - b.d; });
    R3.scene({ fog: look.fog, fogR: look.fogR, amb: look.amb, lights: Ls.slice(0, NL), torch: G.headlight || { p: [0, -999, 0], d: [0, -1, 0], c: [0, 0, 0] }, t: G.t, hue: 0, warp: 0, meat: 0, neg: 0 });
    var pr = proj(cam[0], cam[2]), k0 = Math.floor(pr.s / SEG), nK = Math.ceil(R.LEN / SEG);
    for (var d = -3; d <= 3; d++) { var k = ((k0 + d) % nK + nK) % nK, S0 = segMesh(k); if (S0.m) R3.draw(S0.m, ATT); if (S0.g) R3.draw(S0.g, ATT, { lit: false }); }
    R.ST.forEach(function (st) { if (Math.abs(dS(pr.s, st.s)) > 260) return; var M0 = stMesh(st); R3.draw(M0.m, ATT); R3.draw(M0.g, ATT, { lit: false }); signs(st); });
    if (!CARM) CARM = { mid: carMesh(0), end: carMesh(1) };
    TR.forEach(function (T) { if (Math.abs(dS(pr.s, T.s)) > 300) return; for (var k2 = 0; k2 < NC; k2++) { var c = carPos(T, k2), M1 = k2 === 0 ? CARM.end : k2 === NC - 1 ? CARM.end : CARM.mid, yaw = c.yaw + (k2 === NC - 1 ? Math.PI : 0), mx = MD(c.x, SUBY + 0.05, c.z, yaw, 0, 0); R3.draw(M1.m, ATT, { m: mx }); R3.draw(M1.g, ATT, { m: mx, lit: false }); } });
    // free tunnel pieces far away
    Object.keys(SEGM).forEach(function (k) { var dk = Math.abs(dS(+k * SEG, pr.s)); if (dk > SEG * 8) { var S0 = SEGM[k]; try { if (S0.m) S0.m.free(); if (S0.g) S0.g.free(); } catch (e) {} delete SEGM[k]; } }); };
  var SGN = {}; function signs(st) { if (!tilesIn) addTiles(); if (!tilesIn) return; if (!SGN[st.id]) { var m = new R3.Mesh(); [1, -1].forEach(function (sd) { ['sign', 'sign2'].forEach(function (k) { var q = st[k + sd]; standQ(m, q.p[0], q.p[2], q.a, 2.2, q.p[1] - 1.1, q.p[1] + 1.1, TL('sub307_' + st.id), 1.6); }); var mp = st['map' + sd], a = at(st.s); standQ(m, mp[0], mp[2], Math.atan2(a.tx, a.tz) + (sd > 0 ? Math.PI / 2 : -Math.PI / 2), 1.8, mp[1] - 0.9, mp[1] + 0.9, TL('sub307_map'), 1.6); }); SGN[st.id] = m.upload(); } R3.draw(SGN[st.id], ATT, { lit: false }); }
  // you, sat in the train
  var pop = poseOfPlayer; poseOfPlayer = function () { if (!SUB.ride) return pop.apply(this, arguments); var Q = pose0(); poseSit(Q); Q.y = -0.45; return Q; };
  var sc = stepCamera; stepCamera = function (dt) { var r = sc.apply(this, arguments); if (!SUB.on) return r; if (SUB.ride) { var T = SUB.ride.T, c = carPos(T, SUB.ride.k), fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), rx = Math.cos(c.yaw), rz = -Math.sin(c.yaw);
      CAM.x = c.x - fx * 3.4 - rx * 0.7; CAM.y = SUBY + 2.5; CAM.z = c.z - fz * 3.4 - rz * 0.7; CAM.at = [P.x + fx * 0.8, SUBY + 1.3, P.z + fz * 0.8]; return r; }
    var o = { x: CAM.x, y: CAM.y, z: CAM.z }; ACT++; try { clampIn(o, 1); } finally { ACT--; } CAM.x = o.x; CAM.y = o.y; CAM.z = o.z; return r; };
  var sfo = stepFoot; stepFoot = function (dt) { if (SUB.ride) { P.vx = P.vz = P.vy = 0; P.sp = 0; P.y = SUBY + 0.6; return; } return sfo.apply(this, arguments); };
  // no people or traffic made round you while you're down here
  if (typeof spawnPeds === 'function') { var sp0 = spawnPeds; spawnPeds = function () { if (SUB.on) return; return sp0.apply(this, arguments); }; }
  if (typeof spawnTraffic === 'function') { var st0 = spawnTraffic; spawnTraffic = function () { if (SUB.on) return; return st0.apply(this, arguments); }; }
  /* ================= uses ================= */
  var nu = nearestUse; nearestUse = function () { if (!SUB.on) return nu.apply(this, arguments); if (SUB.ride || P.state !== 'foot' || !R) return null; var I = info(P.x, P.z), st = I.st; if (!st) return null; var L = [];
    [1, -1].forEach(function (sd) { var p = wpos(st.s, sd * (STW - 1.0)); L.push({ x: p[0], z: p[1], r: 3.2, label: 'UP TO THE STREET', fn: function () { goUp(st); } }); var mp = st['map' + sd] || null; if (mp) L.push({ x: mp[0], z: mp[2], r: 1.8, label: 'SUBWAY MAP: SKIP TO A STATION', fn: function () { skipMenu(st); } }); });
    TR.forEach(function (T) { if (T.at !== st || T.stop < 1.5) return; var sd = T.u > 0 ? 1 : -1; if (Math.sign(I.u) !== sd || Math.abs(I.u) > PLIN + 3.5 || P.y < SUBY + PLH - 0.3) return; var c = carPos(T, 1); L.push({ x: P.x, z: P.z, r: 9, label: 'GET ON THE TRAIN (' + (T.dir > 0 ? 'CLOCKWISE' : 'ANTICLOCKWISE') + ')', fn: function () { board(T); } }); });
    var best = null, bd = 1e9; L.forEach(function (u) { var d = dist2(P.x, P.z, u.x, u.z); if (d < u.r * u.r && d < bd) { bd = d; best = u; } }); return best; };
  var sws = stepWorldStuff; stepWorldStuff = function (dt) { var r = sws.apply(this, arguments); if (!SUB.on && R && P.state === 'car' && P.veh && (P.veh.t.cls === 'bike' || P.veh.t.cls === 'board') && !G.carUse) { R.ST.forEach(function (st) { var e = st.ent; if (dist2(P.veh.x, P.veh.z, e.x, e.z) < 5 * 5) G.carUse = { x: e.x, z: e.z, r: 5, label: 'RIDE DOWN ONTO THE SUBWAY LINES', car: 1, fn: function () { goDown(st, 1); } }; }); } if (SUB.on) { G.carUse = null; if (P.state === 'car' && P.veh && R) { var I = info(P.veh.x, P.veh.z); if (I.st) { var st = I.st; G.carUse = { x: P.veh.x, z: P.veh.z, r: 99, label: 'RIDE UP TO THE STREET (' + st.n.toUpperCase() + ')', car: 1, fn: function () { goUp(st); } }; } } } return r; };
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); try { build(); addTiles(); R.ST.forEach(function (st) { var e = st.ent; G.uses.push({ x: e.x, z: e.z, r: 3, label: 'CUM CITY SUBWAY: ' + st.n.toUpperCase(), blip: 'subway', icon: 'S', fn: function () { entranceMenu(st); } }); }); } catch (e) { console.error(e); } return r; };
  if (typeof BLIPS !== 'undefined') BLIPS.subway = '#ffb040';
  var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); try { step(dt); } catch (e) { if (!SUB.err) { SUB.err = 1; console.error(e); } } };
  if (typeof respawn === 'function') { var rs = respawn; respawn = function () { SUB.on = 0; SUB.ride = null; return rs.apply(this, arguments); }; }
  /* ================= the street entrances (drawn), signs ================= */
  var ENT = null;
  var dws = drawWorldStuff; drawWorldStuff = function () { var r = dws.apply(this, arguments); if (SUB.on || G.interior || !R) return r; try { if (!ENT) { var m = new R3.Mesh(), g = new R3.Mesh(); R.ST.forEach(function (st) { var e = st.ent, y = gY(e.x, e.z) + 0.15, c = Math.cos(e.a), s = Math.sin(e.a); function Pt(lx, lz) { return [e.x + lx * c + lz * s, e.z - lx * s + lz * c]; }
        // a stairwell going down, railings round it, and a lit S on a pole
        var p0 = Pt(0, 0); boxR(m, p0[0], p0[1], e.a, 1.5, 2.2, y - 0.02, y + 0.01, '#12040a'); [[-1.55, 0], [1.55, 0]].forEach(function (q) { var pp = Pt(q[0], 0); boxR(m, pp[0], pp[1], e.a, 0.06, 2.2, y, y + 1.0, '#c4121c'); }); var pb = Pt(0, -2.25); boxR(m, pb[0], pb[1], e.a, 1.6, 0.06, y, y + 1.0, '#c4121c');
        for (var k = 0; k < 6; k++) { var ps = Pt(0, 1.8 - k * 0.7); boxR(m, ps[0], ps[1], e.a, 1.45, 0.35, y - 0.3 - k * 0.3, y - 0.25 - k * 0.3, '#3a3430'); }
        var pole = Pt(1.9, 2.0); tub(m, [pole[0], y, pole[1]], [pole[0], y + 3.4, pole[1]], 0.07, 0.07, '#12040a', 6); ell(g, pole[0], y + 3.75, pole[1], 0.45, 0.45, 0.45, '#ffb040', 10, 6);
        var bb = addBox(Math.min(Pt(-1.6, -2.3)[0], Pt(1.6, 2.3)[0]), Math.min(Pt(-1.6, -2.3)[1], Pt(1.6, 2.3)[1]), Math.max(Pt(-1.6, -2.3)[0], Pt(1.6, 2.3)[0]), Math.max(Pt(-1.6, -2.3)[1], Pt(1.6, 2.3)[1]), y - 1, y + 0.95, { sub307: 1 }); });
        ENT = { m: m.upload(), g: g.upload() }; } R3.draw(ENT.m, ATT); R3.draw(ENT.g, ATT, { lit: false }); } catch (e) {} return r; };
  var TILES = {}, tilesIn = false;
  // a square station plaque: SUBWAY over the station's name (one or two lines), amber on black
  function plaque(txt) { return function (g) { g.fillStyle = '#ffb040'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#12040a'; g.fillRect(2, 2, 60, 60); g.fillStyle = '#c4121c'; g.fillRect(2, 15, 60, 2);
      g.fillStyle = '#ffb040'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 9px "Archivo Narrow", sans-serif'; g.fillText('SUBWAY', 32, 9);
      var w = txt.split(' '), L = [txt]; if (w.length > 1) { var best = null; for (var i = 1; i < w.length; i++) { var a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(a.length, b.length); if (!best || m < best[2]) best = [a, b, m]; } L = [best[0], best[1]]; }
      g.fillStyle = '#f1e7d0'; g.font = (L.length === 1 ? 17 : 15) + 'px "Pirata One", serif';
      function line(t, y) { var w = g.measureText(t).width, k = Math.min(1, 56 / w); g.save(); g.translate(32, y); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); } // long words are narrowed, never cut
      if (L.length === 1) line(L[0], 40); else { line(L[0], 30); line(L[1], 49); } }; }
  function addTiles() { if (tilesIn || typeof ATL === 'undefined' || !R) return; R.ST.forEach(function (st) { var k = 'sub307_' + st.id; if (!ATL.slots[k]) { var f = plaque(st.n.toUpperCase()); f.big = true; ATL.add(k, f, { hi: true, flat: true }); } });
    if (!ATL.slots.sub307_map) { var mf = function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#ffb040'; g.lineWidth = 2.2; g.beginPath(); R.ST.forEach(function (st, i) { var x = 6 + (st.x / WX) * 52, y = 6 + (st.z / WZ) * 52; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.stroke(); g.fillStyle = '#f1e7d0'; R.ST.forEach(function (st) { var x = 6 + (st.x / WX) * 52, y = 6 + (st.z / WZ) * 52; g.beginPath(); g.arc(x, y, 1.8, 0, 6.3); g.fill(); }); g.fillStyle = '#ffb040'; g.font = 'bold 7px "Archivo Narrow", sans-serif'; g.fillText('SUBWAY', 3, 62); }; mf.big = true; ATL.add('sub307_map', mf, { hi: true, flat: true }); }
    try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} tilesIn = true; }
  /* ================= HUD on the train ================= */
  var dh = drawHud; drawHud = function () { var r = dh.apply(this, arguments); try { if (SUB.ride && G.mode === 'play') { var c = KIT.ctx, W = KIT.W, T = SUB.ride.T, nx = T.at && T.stop > 0 ? T.at : T.next || nextStop(T).st; c.save(); c.fillStyle = 'rgba(7,4,5,0.8)'; c.fillRect(W / 2 - 110, 50, 220, 30); c.fillStyle = '#ffb040'; c.font = 'bold 10px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillText(T.at && T.stop > 0 ? 'THIS STOP' : 'NEXT STOP', W / 2, 62); c.fillStyle = '#f1e7d0'; c.font = 'bold 12px "Archivo Narrow", sans-serif'; c.fillText((nx ? nx.n : '').toUpperCase(), W / 2, 76); c.restore(); } } catch (e) {} return r; };
})();
