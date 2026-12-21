/* ---------- update 307, rebuilt in update 310 ----------
   THE CUM CITY SUBWAY. His asks: "a subway system that goes round the whole island" ... "the subway should go to all areas
   of the map. you can ride it as a passenger and sit inside the train or skip to the destination. you can also get a bike
   on to the lines and ride through the dark soft amber lit subway tunnel but trains are going full speed so you have to be
   carefull not to get hit", then: "the subway needs to be actual stairs that go down in to them not another map, and it
   needs to be fully fleshed out".
   One loop line under the whole island with a station under every area (twenty, the Sperm Isles too). It is all one place
   with the city: no menus, no loading, you walk in.
   - THE ENTRANCES: one or two in every area, a black and red pavilion with the station's name and lit amber globes. Walk in
     and take the stairs down (a passage first, where the street is far from the station).
   - THE TICKET HALL: under the street. Ticket gates that open as you walk up, ticket machines, a Cum Cola kiosk, departure
     boards with the next trains both ways, posters, benches, CCTV.
   - THE PLATFORMS: stairs down from the ticket hall to each platform. Tiled walls, posters, benches, bins, station signs,
     the line map (skip to any station from it), a departure board, people waiting for their train.
   - THE TRAINS: black and red, three cars, doors that slide open at every stop, people riding. Get on and sit down;
     Triangle gets off at a stop, X opens the map to skip ahead.
   - THE LINES: ride a bike (or a skateboard) down the stairs, along the platform and off the end onto the tracks. The
     tunnels are dark, lit soft amber, and the trains run at full speed and won't stop for you.
   The tunnels follow the land: deep under the hills, under the sea out to the isles. ---------- */
(function () {
  var TW = 5.2, TH = 4.3, TAP = 6.4, TRK = 2.3, SEG = 64;
  var STL = 38, STW = 9.5, PLH = 1.05, PLIN = 4.0, H1 = 6.0, CONC = 7.0, CH2 = 4.0, CA = 13, GA = -2, SA0 = 6.4, AB = -5, AT = 6;
  var EW = 3.2, ECH = 4.0, SLOPE = 0.58, FLAT = STL + 50, GRAD = 0.08;
  var SUB = window.SUB307 = { on: 0, ug: 0 };
  var R = null;
  /* ================= the route ================= */
  function hermite(p0, m0, p1, m1, t) { var t2 = t * t, t3 = t2 * t, a = 2 * t3 - 3 * t2 + 1, b = t3 - 2 * t2 + t, c = -2 * t3 + 3 * t2, d = t3 - t2; return [a * p0[0] + b * m0[0] + c * p1[0] + d * m1[0], a * p0[1] + b * m0[1] + c * p1[1] + d * m1[1]]; }
  var gY0 = groundY;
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
    R = { ST: ST, PT: PT, S: S, LEN: S[PT.length], GR: {}, YP: [] };
    for (var g = 0; g < PT.length; g++) { var a2 = PT[g], b2 = PT[(g + 1) % PT.length]; for (var t2 = 0; t2 <= 1; t2 += 0.25) { var key = Math.floor((a2[0] + (b2[0] - a2[0]) * t2) / 40) + ',' + Math.floor((a2[1] + (b2[1] - a2[1]) * t2) / 40); (R.GR[key] || (R.GR[key] = [])).indexOf(g) < 0 && R.GR[key].push(g); } }
    ST.forEach(function (st) { var pr = proj(st.x, st.z, true); st.s = pr.s; });
    profile(); ST.forEach(function (st, i) { st.i = i; frame(st); });
    ST.forEach(function (st) { st.E = entrances(st); });
    trains(); return R; }
  /* the depth of the line: always 9 m under the ground (or the sea bed), the stations flat, no slope steeper than 8% */
  function profile() { var PT = R.PT, N = PT.length, G = [], Y = [], i, k;
    for (i = 0; i < N; i++) G.push(gY0(PT[i][0], PT[i][1]));
    for (i = 0; i < N; i++) { var mn = 1e9; for (k = -3; k <= 3; k++) mn = Math.min(mn, G[(i + k + N) % N]); Y.push(mn - 9); }
    var span = R.ST.map(function (st) { var L = []; for (i = 0; i < N; i++) if (Math.abs(dS(st.s, R.S[i])) <= FLAT) L.push(i); return L; });
    R.ST.forEach(function (st, si) { var mn = 1e9; for (var a = -STL - 10; a <= STL + 10; a += 8) for (var u = -15; u <= 15; u += 7.5) { var p = at(st.s + a); mn = Math.min(mn, gY0(p.x + p.nx * u, p.z + p.nz * u)); } st.Gm = mn; var y = mn - 5.5 - CONC; span[si].forEach(function (q) { y = Math.min(y, Y[q]); }); span[si].forEach(function (q) { Y[q] = y; }); });
    for (var it = 0; it < 4; it++) {
      for (var r = 0; r < 2; r++) for (i = 0; i < N; i++) { var j2 = (i + 1) % N, d = R.S[i + 1] - R.S[i]; Y[j2] = Math.min(Y[j2], Y[i] + GRAD * d); }
      for (r = 0; r < 2; r++) for (i = N - 1; i >= 0; i--) { var j3 = (i + 1) % N, d2 = R.S[i + 1] - R.S[i]; Y[i] = Math.min(Y[i], Y[j3] + GRAD * d2); }
      R.ST.forEach(function (st, si) { var mn = 1e9; span[si].forEach(function (q) { mn = Math.min(mn, Y[q]); }); span[si].forEach(function (q) { Y[q] = mn; }); }); }
    R.YP = Y; R.ST.forEach(function (st) { st.Y = yAt(st.s); st.Yc = st.Y + CONC; }); }
  function frame(st) { var a = at(st.s); st.F = { o: [a.x, a.z], A: [a.tx, a.tz], U: [a.nx, a.nz] }; st.rad2 = 140 * 140; }
  function proj(x, z, slow) { var best = null, bd = 1e18, segs = [];
    if (slow) { for (var i = 0; i < R.PT.length; i++) segs.push(i); } else { var cx = Math.floor(x / 40), cz = Math.floor(z / 40); for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var l = R.GR[(cx + a) + ',' + (cz + b)]; if (l) for (var k = 0; k < l.length; k++) segs.push(l[k]); } if (!segs.length) return null; }
    for (var q = 0; q < segs.length; q++) { var i2 = segs[q], p0 = R.PT[i2], p1 = R.PT[(i2 + 1) % R.PT.length], vx = p1[0] - p0[0], vz = p1[1] - p0[1], l2 = vx * vx + vz * vz || 1, t = clamp(((x - p0[0]) * vx + (z - p0[1]) * vz) / l2, 0, 1), px = p0[0] + vx * t, pz = p0[1] + vz * t, d = (x - px) * (x - px) + (z - pz) * (z - pz);
      if (d < bd) { bd = d; var ll = Math.sqrt(l2); best = { i: i2, s: R.S[i2] + t * ll, tx: vx / ll, tz: vz / ll, u: ((x - px) * -vz + (z - pz) * vx) / ll, px: px, pz: pz }; } }
    return best; }
  function segOf(s) { s = ((s % R.LEN) + R.LEN) % R.LEN; var lo = 0, hi = R.PT.length - 1; while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (R.S[mid] <= s) lo = mid; else hi = mid - 1; } return [lo, s]; }
  function yAt(s) { var q = segOf(s), lo = q[0], l = R.S[lo + 1] - R.S[lo] || 1, t = (q[1] - R.S[lo]) / l; return R.YP[lo] + (R.YP[(lo + 1) % R.PT.length] - R.YP[lo]) * t; }
  function at(s) { var q = segOf(s), lo = q[0]; s = q[1]; var p0 = R.PT[lo], p1 = R.PT[(lo + 1) % R.PT.length], l = R.S[lo + 1] - R.S[lo] || 1, t = (s - R.S[lo]) / l, tx = (p1[0] - p0[0]) / l, tz = (p1[1] - p0[1]) / l;
    return { x: p0[0] + (p1[0] - p0[0]) * t, z: p0[1] + (p1[1] - p0[1]) * t, tx: tx, tz: tz, nx: -tz, nz: tx, y: R.YP.length ? R.YP[lo] + (R.YP[(lo + 1) % R.PT.length] - R.YP[lo]) * t : 0 }; }
  function dS(a, b) { var d = ((b - a) % R.LEN + R.LEN) % R.LEN; return d > R.LEN / 2 ? d - R.LEN : d; }
  function stationAt(s, w) { for (var i = 0; i < R.ST.length; i++) if (Math.abs(dS(R.ST[i].s, s)) < (w || STL)) return R.ST[i]; return null; }
  function platH(a) { return PLH * clamp((STL - 2 - Math.abs(a)) / 5, 0, 1); }
  function FP(F, a, u, y) { return [F.o[0] + F.A[0] * a + F.U[0] * u, y, F.o[1] + F.A[1] * a + F.U[1] * u]; }
  function toL(F, x, z) { var dx = x - F.o[0], dz = z - F.o[1]; return [dx * F.A[0] + dz * F.A[1], dx * F.U[0] + dz * F.U[1]]; }
  function FN(F, na, nu, ny) { return [F.A[0] * na + F.U[0] * nu, ny, F.A[1] * na + F.U[1] * nu]; }
  /* ================= the street entrances ================= */
  function inBuilding(x, z, mg) { return near(BGRID, x, z, 6).some(function (b) { return x > b.x0 - mg && x < b.x1 + mg && z > b.z0 - mg && z < b.z1 + mg; }); }
  function mkE(st, mouth, dir, L) { var F = st.F, o = FP(F, mouth[0], mouth[1], 0), E = { st: st, o: [o[0], o[2]], A: dir, U: [-dir[1], dir[0]], L: L, Yc: st.Yc };
    var Gt = gY0(E.o[0] + dir[0] * (L + 10), E.o[1] + dir[1] * (L + 10)); for (var it = 0; it < 3; it++) { E.R = Math.max(3, (Gt - E.Yc) / SLOPE); var top = L + E.R, sum = 0, n = 0; for (var w = top - 1; w <= top + 1.6; w += 0.8) { var p = EP(E, w, 0); sum += gY0(p[0], p[1]); n++; } Gt = sum / n; }
    E.Gt = Gt; E.R = Math.max(3, (Gt - E.Yc) / SLOPE); E.top = L + E.R; E.door = E.top + 1.6; E.F = { o: E.o, A: E.A, U: E.U };
    E.pav = E.top; for (var w2 = L; w2 <= E.door; w2 += 0.25) { var q = EP(E, w2, 0); if (ef(E, w2) + ECH >= gY0(q[0], q[1]) - 0.3) { E.pav = w2; break; } } return E; }
  function EP(E, w, v) { return [E.o[0] + E.A[0] * w + E.U[0] * v, E.o[1] + E.A[1] * w + E.U[1] * v]; }
  function ef(E, w) { return w <= E.L ? E.Yc : w <= E.top ? E.Yc + (w - E.L) / E.R * (E.Gt - E.Yc) : E.Gt; }
  function check(E, relax) { var pen = 0, w, v, p, k;
    if (E.Gt - E.Yc < 4) return -1;
    for (w = 0.5; w < E.pav; w += 1) for (v = -EW / 2; v <= EW / 2; v += EW / 2) { p = EP(E, w, v); if (gY0(p[0], p[1]) < ef(E, w) + ECH + 0.3) return -1; }
    for (w = E.pav - 0.4; w <= E.door + 0.2; w += 0.9) for (v = -EW / 2 - 0.5; v <= EW / 2 + 0.5; v += 1.05) { p = EP(E, w, v); k = kAt(p[0], p[1]); if (isWaterK(k)) return -1; if (inBuilding(p[0], p[1], 0.3)) return -1;
      if (!relax) { if (k === K_ROAD || (typeof K_BRIDGE !== 'undefined' && k === K_BRIDGE)) return -1; if (Math.abs(gY0(p[0], p[1]) - E.Gt) > 1.0) return -1; } else if (k === K_ROAD) pen += 3; }
    for (w = E.door + 0.5; w <= E.door + 2.6; w += 1) for (v = -1; v <= 1; v++) { p = EP(E, w, v); k = kAt(p[0], p[1]); if (isWaterK(k) || inBuilding(p[0], p[1], 0)) return -1; if (k === K_ROAD) pen += 4; }
    var c = EP(E, (E.pav + E.door) / 2, 0); for (var i = 0; i < ALLE.length; i++) if (dist2(c[0], c[1], ALLE[i].cx, ALLE[i].cz) < 14 * 14) return -1;
    return E.L + E.R + pen; }
  var ALLE = [];
  function entrances(st) { var F = st.F, C = [];
    [-4.5, 0, 4.5].forEach(function (u) { C.push({ m: [-CA, u], d: [-F.A[0], -F.A[1]], cat: 'end', Lmax: 24 }); });
    [1, -1].forEach(function (sd) { C.push({ m: [-8, sd * STW], d: [F.U[0] * sd, F.U[1] * sd], cat: 's' + sd, Lmax: 44 }); });
    var out = [];
    [0, 1, 2].some(function (relax) { var found = [];
      C.forEach(function (c) { var Lmax = relax === 2 ? 96 : c.Lmax; for (var L = 0; L <= Lmax; L += 4) { var E = mkE(st, c.m, c.d, L); var sc = check(E, relax > 0); if (sc >= 0) { E.cat = c.cat; E.mouth = c.m; E.sc = sc; found.push(E); break; } } });
      found.sort(function (a, b) { return a.sc - b.sc; });
      found.forEach(function (E) { if (out.length >= 2) return; if (out.some(function (o) { return o.cat === E.cat; })) return; if (out.length && E.sc > out[0].sc + 40) return; var c = EP(E, (E.pav + E.door) / 2, 0); if (ALLE.some(function (q) { return dist2(c[0], c[1], q.cx, q.cz) < 14 * 14; })) return; E.cx = c[0]; E.cz = c[1]; out.push(E); ALLE.push(E); });
      return out.length > 0; });
    out.forEach(function (E) { for (var w = E.pav - 1.5; w <= E.door + 1.5; w += 2) for (var v = -3; v <= 3; v += 2) { var p = EP(E, w, v), i = Math.floor(p[0] / CT), j = Math.floor(p[1] / CT); if (i >= 0 && j >= 0 && i < MW && j < MH) CLR[j * MW + i] = 1; } });
    return out; }
  /* ================= where you can be underground ================= */
  var SL = [];
  function slabs(x, z) { SL.length = 0; if (!R) return SL;
    for (var i = 0; i < R.ST.length; i++) { var st = R.ST[i], dx = x - st.F.o[0], dz = z - st.F.o[1]; if (dx * dx + dz * dz > st.rad2) continue;
      var a = dx * st.F.A[0] + dz * st.F.A[1], u = dx * st.F.U[0] + dz * st.F.U[1], au = Math.abs(u), Y = st.Y, Yc = st.Yc, foot = a >= AB && a <= AT && au >= SA0 && au <= STW;
      if (Math.abs(a) <= STL) { if (au < PLIN) SL.push({ f: Y, c: Y + H1, k: 0, st: st }); else if (au <= STW) { if (foot) SL.push({ f: Y + PLH + (a - AB) / (AT - AB) * (Yc - Y - PLH), c: Yc + CH2, k: 2, st: st }); else SL.push({ f: Y + platH(a), c: Y + H1, k: 1, st: st }); } }
      if (a >= -CA && a <= CA && au <= STW && !foot) SL.push({ f: Yc, c: Yc + CH2, k: 3, st: st });
      for (var e = 0; e < st.E.length; e++) { var E = st.E[e], ex = x - E.o[0], ez = z - E.o[1], w = ex * E.A[0] + ez * E.A[1], v = ex * E.U[0] + ez * E.U[1]; if (w >= -0.02 && w <= E.door && Math.abs(v) <= EW / 2) { var f = ef(E, w); SL.push({ f: f, c: f + ECH, k: 4, st: st, E: E, w: w }); } } }
    var p = proj(x, z); if (p && Math.abs(p.u) <= TW && !stationAt(p.s)) { var y = yAt(p.s); SL.push({ f: y, c: y + TAP - 0.5, k: 5, s: p.s }); }
    return SL; }
  function zone(x, z, y) { var L = slabs(x, z), best = null; for (var i = 0; i < L.length; i++) { var q = L[i]; if (q.f <= y + 0.75 && y + 0.3 <= q.c && (!best || q.f > best.f)) best = q; } return best; }
  function inVol(x, z, y) { var L = slabs(x, z); for (var i = 0; i < L.length; i++) if (y >= L[i].f - 0.1 && y <= L[i].c - 0.12) return L[i]; return null; }
  function apron(x, z, y) { if (!R) return null; for (var i = 0; i < ALLE.length; i++) { var E = ALLE[i], ex = x - E.o[0], ez = z - E.o[1], w = ex * E.A[0] + ez * E.A[1], v = ex * E.U[0] + ez * E.U[1]; if (w > E.door - 0.05 && w < E.door + 2.5 && Math.abs(v) < EW / 2 + 0.2 && y > E.Gt - 0.8) return E; } return null; }
  function inPav(x, z, y) { for (var i = 0; i < ALLE.length; i++) { var E = ALLE[i], ex = x - E.o[0], ez = z - E.o[1], w = ex * E.A[0] + ez * E.A[1], v = ex * E.U[0] + ez * E.U[1]; if (w > E.pav - 0.45 && w < E.door + 0.05 && Math.abs(v) < EW / 2 + 0.7 && y < E.Gt + ECH + 0.5) return E; } return null; }
  var GATES = [-5.6, -3.4, -1.2, 1.2, 3.4, 5.6];
  // railings: round the stairwells in the ticket hall, along the stairs, and the ticket gates (open where the gates are)
  function rails(st) { if (st.RL) return st.RL; var L = [], Yc = st.Yc, Y = st.Y;
    [1, -1].forEach(function (sd) { L.push([AB + 1.3, sd * SA0, AT, sd * SA0, Y - 1, Yc + 1.3]); L.push([AB, sd * SA0, AB + 1.3, sd * SA0, Yc - 1, Yc + 1.3]); L.push([AB, sd * SA0, AB, sd * STW, Yc - 1, Yc + 1.3]); });
    var u0 = -STW; GATES.forEach(function (g) { L.push([GA, u0, GA, g - 0.65, Yc - 0.5, Yc + 1.3]); u0 = g + 0.65; }); L.push([GA, u0, GA, STW, Yc - 0.5, Yc + 1.3]);
    return (st.RL = L); }
  function cross(p, q, r, s) { var d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]); if (Math.abs(d) < 1e-9) return false; var t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d, u = ((r[0] - p[0]) * (q[1] - p[1]) - (r[1] - p[1]) * (q[0] - p[0])) / d; return t >= 0 && t <= 1 && u >= 0 && u <= 1; }
  function railHit(x0, z0, x1, z1, y) { for (var i = 0; i < R.ST.length; i++) { var st = R.ST[i]; if (dist2(x1, z1, st.F.o[0], st.F.o[1]) > 30 * 30) continue; var a = toL(st.F, x0, z0), b = toL(st.F, x1, z1), L = rails(st);
      for (var k = 0; k < L.length; k++) { var r = L[k]; if (y < r[4] || y > r[5]) continue; if (cross(a, b, [r[0], r[1]], [r[2], r[3]])) return true; } } return false; }
  /* keep you (or your bike) inside the underground spaces, and out of the pavilions' walls from the street */
  function guard(o, pv) { if (!R) return 0; var x = o.x, z = o.z, y = o.y;
    function ok(nx, nz) { if (pv.ug) { if (railHit(pv.x, pv.z, nx, nz, y)) return false; if (zone(nx, nz, y)) return true; return !!apron(nx, nz, y); }
      if (!inPav(nx, nz, y)) return true; var zn = zone(nx, nz, y); return !!(zn && zn.k === 4 && apron(pv.x, pv.z, pv.y + 0.1)); }
    if (ok(x, z)) return 0;
    if (ok(x, pv.z)) { o.z = pv.z; return 1; } if (ok(pv.x, z)) { o.x = pv.x; return 1; }
    o.x = pv.x; o.z = pv.z; if (pv.ug) o.y = pv.y; return 2; }
  /* ================= trains ================= */
  var TR = [], CARL = 15, CARG = 0.7, NC = 3, VMAX = 26.5, ACC = 1.25, DEC = 1.45, DWELL = 12;
  function trains() { TR = []; [1, -1].forEach(function (dir) { var n = Math.max(4, Math.round(R.LEN / 1500)); for (var i = 0; i < n; i++) { var st = R.ST[Math.floor(i * R.ST.length / n)]; TR.push({ dir: dir, s: st.s, v: 0, stop: DWELL * (0.2 + i * 0.3), u: dir > 0 ? TRK : -TRK, at: st, id: TR.length, door: 1, seed: TR.length * 7 + 3 }); } }); }
  function nextStop(T) { var best = null, bd = 1e9; R.ST.forEach(function (st) { var d = dS(T.s, st.s) * T.dir; if (d < 0) d += R.LEN; if (d > 0.01 && d < bd) { bd = d; best = st; } }); return { st: best, d: bd }; }
  function stepTrain(T, dt) {
    T.door = clamp(T.door + (T.stop > 1.2 && T.stop < DWELL - 0.8 ? dt * 1.6 : -dt * 1.6), 0, 1);
    if (T.stop > 0) { T.stop -= dt; T.v = 0; if (T.stop <= 0) { if (T.at) shuffle(T.at, T.dir > 0 ? 1 : -1); T.at = null; T.next = nextStop(T).st; } return; }
    var ns = nextStop(T), brake = T.v * T.v / (2 * DEC) + 0.5;
    if (ns.d <= brake) T.v = Math.max(1.2, T.v - DEC * dt); else T.v = Math.min(VMAX, T.v + ACC * dt);
    var mv = T.v * dt; if (ns.d <= Math.max(mv, 0.6) + 0.05) { T.s = ns.st.s; T.v = 0; T.stop = DWELL; T.at = ns.st; T.next = ns.st; if (SUB.ug && SUB.st === ns.st && !SUB.ride) sfx.play('bell'); return; }
    T.s = ((T.s + T.dir * mv) % R.LEN + R.LEN) % R.LEN; }
  function eta(st, dir) { var best = 1e9; TR.forEach(function (T) { if (T.dir !== dir) return; if (T.at === st && T.stop > 0) { best = Math.min(best, 0); return; } var d = dS(T.s, st.s) * dir; if (d < 0) d += R.LEN; var k = 0; R.ST.forEach(function (q) { var e = dS(T.s, q.s) * dir; if (e < 0) e += R.LEN; if (e > 0.5 && e < d - 0.5) k++; }); best = Math.min(best, d / (VMAX * 0.75) + k * DWELL + Math.max(0, T.stop)); }); return best; }
  function carPos(T, k) { var off = -T.dir * (CARL / 2 + k * (CARL + CARG)), a = at(T.s + off); return { x: a.x + a.nx * T.u, z: a.z + a.nz * T.u, y: a.y, yaw: Math.atan2(a.tx * T.dir, a.tz * T.dir), a: a }; }
  /* ================= painted surfaces ================= */
  var tilesIn = false;
  function rnd0(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  var PAINTS = {
    sub_tile: function (g) { var r = rnd0(11); g.fillStyle = '#7d7466'; g.fillRect(0, 0, 64, 64); for (var j = 0; j < 8; j++) for (var i = -1; i < 4; i++) { var x = i * 16 + (j % 2) * 8, c = 218 + Math.floor(r() * 18); g.fillStyle = 'rgb(' + c + ',' + (c - 10) + ',' + (c - 34) + ')'; g.fillRect(x + 0.6, j * 8 + 0.6, 14.8, 6.8); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x + 1.2, j * 8 + 1.0, 13, 1.2); } },
    sub_red: function (g) { var r = rnd0(7); g.fillStyle = '#2a0608'; g.fillRect(0, 0, 64, 64); for (var j = 0; j < 8; j++) for (var i = -1; i < 4; i++) { var x = i * 16 + (j % 2) * 8, c = 150 + Math.floor(r() * 30); g.fillStyle = 'rgb(' + c + ',' + Math.floor(c * 0.1) + ',' + Math.floor(c * 0.13) + ')'; g.fillRect(x + 0.6, j * 8 + 0.6, 14.8, 6.8); g.fillStyle = 'rgba(255,220,220,0.18)'; g.fillRect(x + 1.2, j * 8 + 1.0, 13, 1.2); } },
    sub_terr: function (g) { var r = rnd0(3); g.fillStyle = '#6a655c'; g.fillRect(0, 0, 64, 64); var C = ['#847c70', '#5a554c', '#958c7c', '#4a2420', '#a39a88', '#3a3632']; for (var i = 0; i < 900; i++) { g.fillStyle = C[Math.floor(r() * C.length)]; var s = 0.5 + r() * 1.4; g.fillRect(r() * 64, r() * 64, s, s); } g.fillStyle = 'rgba(40,36,30,0.6)'; g.fillRect(0, 0, 64, 0.8); g.fillRect(0, 0, 0.8, 64); },
    sub_plat: function (g) { var r = rnd0(5); g.fillStyle = '#5c574f'; g.fillRect(0, 0, 64, 64); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { var c = 112 + Math.floor(r() * 16); g.fillStyle = 'rgb(' + c + ',' + (c - 4) + ',' + (c - 12) + ')'; g.fillRect(i * 32 + 0.8, j * 32 + 0.8, 30.4, 30.4); for (var k = 0; k < 120; k++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.08)'; g.fillRect(i * 32 + r() * 31, j * 32 + r() * 31, 1, 1); } } },
    sub_tact: function (g) { g.fillStyle = '#c8a020'; g.fillRect(0, 0, 64, 64); for (var j = 0; j < 8; j++) for (var i = 0; i < 8; i++) { g.fillStyle = '#e8c040'; g.beginPath(); g.arc(4 + i * 8, 4 + j * 8, 2.4, 0, 6.3); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(4 + i * 8 - 1, 4 + j * 8 + 1.6, 3, 0.8); } },
    sub_conc: function (g) { var r = rnd0(9); g.fillStyle = '#4a4540'; g.fillRect(0, 0, 64, 64); for (var i = 0; i < 700; i++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.16)' : 'rgba(255,240,220,0.07)'; g.fillRect(r() * 64, r() * 64, 1 + r() * 2, 1); } g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, 0, 1, 64); g.fillStyle = 'rgba(30,20,10,0.25)'; for (var k = 0; k < 6; k++) g.fillRect(r() * 64, 0, 0.8, 64); },
    sub_ballast: function (g) { var r = rnd0(13); g.fillStyle = '#2e2a26'; g.fillRect(0, 0, 64, 64); for (var i = 0; i < 520; i++) { var c = 40 + Math.floor(r() * 50); g.fillStyle = 'rgb(' + c + ',' + (c - 4) + ',' + (c - 8) + ')'; g.fillRect(r() * 64, r() * 64, 1.5 + r() * 2.5, 1.2 + r() * 2); } },
    sub_ceil: function (g) { g.fillStyle = '#2a2622'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#34302a'; for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); },
    sub_door: function (g) { var gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#050203'); gr.addColorStop(0.55, '#140805'); gr.addColorStop(1, '#3a1e08'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); for (var k = 0; k < 9; k++) { var y = 30 + k * 4, w = 40 - k * 3; g.fillStyle = 'rgba(255,176,64,' + (0.05 + k * 0.025) + ')'; g.fillRect(32 - w / 2, y, w, 1.2); } },
    sub_gate: function (g) { g.fillStyle = '#1a1614'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c4121c'; g.fillRect(0, 0, 64, 6); g.fillStyle = '#ffb040'; g.font = 'bold 9px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.fillText('WAY IN', 32, 28); g.fillStyle = '#7aff6a'; g.beginPath(); g.moveTo(26, 40); g.lineTo(38, 40); g.lineTo(32, 50); g.closePath(); g.fill(); },
    sub_tickets: function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c4121c'; g.fillRect(0, 0, 64, 12); g.fillStyle = '#f1e7d0'; g.font = 'bold 8px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.fillText('TICKETS', 32, 9); g.fillStyle = '#2a4a6a'; g.fillRect(10, 18, 44, 24); g.fillStyle = '#7ac8ff'; g.font = '6px "Archivo Narrow", sans-serif'; g.fillText('RIDING IS FREE', 32, 32); g.fillStyle = '#3a3430'; g.fillRect(14, 48, 36, 6); },
    sub_kiosk: function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffb040'; g.font = '13px "Pirata One", serif'; g.textAlign = 'center'; g.fillText('CUM COLA', 32, 26); g.fillStyle = '#f1e7d0'; g.font = 'bold 7px "Archivo Narrow", sans-serif'; g.fillText('ICE COLD · $3', 32, 42); g.fillStyle = '#c4121c'; g.fillRect(0, 56, 64, 8); },
    sub_way: function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#f1e7d0'; g.font = 'bold 9px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.fillText('TO THE', 32, 22); g.fillText('PLATFORMS', 32, 34); g.fillStyle = '#ffb040'; g.beginPath(); g.moveTo(26, 42); g.lineTo(38, 42); g.lineTo(32, 54); g.closePath(); g.fill(); },
    sub_exit: function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#7aff6a'; g.font = 'bold 12px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.fillText('WAY OUT', 32, 30); g.fillStyle = '#f1e7d0'; g.font = 'bold 7px "Archivo Narrow", sans-serif'; g.fillText('TO THE STREET', 32, 44); }
  };
  function plaque(txt) { return function (g) { g.fillStyle = '#ffb040'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#12040a'; g.fillRect(2, 2, 60, 60); g.fillStyle = '#c4121c'; g.fillRect(2, 15, 60, 2);
      g.fillStyle = '#ffb040'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 9px "Archivo Narrow", sans-serif'; g.fillText('SUBWAY', 32, 9);
      var w = txt.split(' '), L = [txt]; if (w.length > 1) { var best = null; for (var i = 1; i < w.length; i++) { var a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(a.length, b.length); if (!best || m < best[2]) best = [a, b, m]; } L = [best[0], best[1]]; }
      g.fillStyle = '#f1e7d0'; g.font = (L.length === 1 ? 17 : 15) + 'px "Pirata One", serif';
      function line(t, y) { var ww = g.measureText(t).width, k = Math.min(1, 56 / ww); g.save(); g.translate(32, y); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); }
      if (L.length === 1) line(L[0], 40); else { line(L[0], 30); line(L[1], 49); } }; }
  function addTiles() { if (tilesIn || typeof ATL === 'undefined' || !ATL || !R) return;
    R.ST.forEach(function (st) { var k = 'sub307_' + st.id; if (!ATL.slots[k]) { var f = plaque(st.n.toUpperCase()); f.big = true; ATL.add(k, f, { hi: true, flat: true }); } });
    Object.keys(PAINTS).forEach(function (k) { if (!ATL.slots[k]) { var f = PAINTS[k]; f.big = true; ATL.add(k, f, { hi: true, flat: true }); } });
    if (!ATL.slots.sub307_map) { var mf = function (g) { g.fillStyle = '#12040a'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#ffb040'; g.lineWidth = 2.2; g.beginPath(); R.ST.forEach(function (st, i) { var x = 6 + (st.x / WX) * 52, y = 6 + (st.z / WZ) * 52; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.stroke(); g.fillStyle = '#f1e7d0'; R.ST.forEach(function (st) { var x = 6 + (st.x / WX) * 52, y = 6 + (st.z / WZ) * 52; g.beginPath(); g.arc(x, y, 1.8, 0, 6.3); g.fill(); }); g.fillStyle = '#ffb040'; g.font = 'bold 7px "Archivo Narrow", sans-serif'; g.fillText('SUBWAY', 3, 62); }; mf.big = true; ATL.add('sub307_map', mf, { hi: true, flat: true }); }
    try { ATT = R3.texture(ATL.canvas, true); } catch (e) {} tilesIn = true; }
  /* ================= mesh helpers ================= */
  function nx3(n) { var l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; }
  function cq(m, a, b, c, d, col, n, k) { n = nx3(n); m.quad(a, b, c, d, UV1, TL('white'), litc(col, n, k || 1), n, 0); }
  function tq(m, a, b, c, d, T, n, ru, rv, k) { n = nx3(n); m.quad(a, b, c, d, uvR(ru || 1, rv || 1), TL(T), lit(n, k || 1.1), n, 0); }
  function fbox(m, F, a0, a1, u0, u1, y0, y1, col, k) { function p(a, u, y) { return FP(F, a, u, y); }
    cq(m, p(a0, u0, y1), p(a1, u0, y1), p(a1, u1, y1), p(a0, u1, y1), col, [0, 1, 0], k); cq(m, p(a0, u0, y0), p(a1, u0, y0), p(a1, u1, y0), p(a0, u1, y0), col, [0, -1, 0], k);
    cq(m, p(a1, u0, y0), p(a1, u1, y0), p(a1, u1, y1), p(a1, u0, y1), col, FN(F, 1, 0, 0), k); cq(m, p(a0, u0, y0), p(a0, u1, y0), p(a0, u1, y1), p(a0, u0, y1), col, FN(F, -1, 0, 0), k);
    cq(m, p(a0, u1, y0), p(a1, u1, y0), p(a1, u1, y1), p(a0, u1, y1), col, FN(F, 0, 1, 0), k); cq(m, p(a0, u0, y0), p(a1, u0, y0), p(a1, u0, y1), p(a0, u0, y1), col, FN(F, 0, -1, 0), k); }
  // a flat picture on a wall: c centre, N the way it faces (horizontal); reads the right way round from the front
  function pic(m, c, N, w, h, T, k) { var rx = N[2], rz = -N[0], a = [c[0] - rx * w / 2, c[1] - h / 2, c[2] - rz * w / 2], b = [c[0] + rx * w / 2, c[1] - h / 2, c[2] + rz * w / 2]; m.quad(a, b, [b[0], b[1] + h, b[2]], [a[0], a[1] + h, a[2]], UV1, TL(T), lit(N, k || 1.25), N, 0); }
  // walls along frame lines, tiled, with openings [from, to, (top of the opening)]
  function wallU(m, F, U0, a0, a1, y0, y1, face, T, gaps) { var N = FN(F, 0, face, 0), cuts = [a0];
    (gaps || []).forEach(function (g) { cuts.push(g[0], g[1]); }); cuts.push(a1);
    for (var i = 0; i < cuts.length; i += 2) { var A0 = cuts[i], A1 = cuts[i + 1]; if (A1 - A0 > 0.01) tq(m, FP(F, A0, U0, y0), FP(F, A1, U0, y0), FP(F, A1, U0, y1), FP(F, A0, U0, y1), T, N, A1 - A0, y1 - y0); }
    (gaps || []).forEach(function (g) { if (g[2] && g[2] < y1) tq(m, FP(F, g[0], U0, g[2]), FP(F, g[1], U0, g[2]), FP(F, g[1], U0, y1), FP(F, g[0], U0, y1), T, N, g[1] - g[0], y1 - g[2]); }); }
  function wallA(m, F, A0, u0, u1, y0, y1, face, T, gaps) { var N = FN(F, face, 0, 0), cuts = [u0];
    (gaps || []).forEach(function (g) { cuts.push(g[0], g[1]); }); cuts.push(u1);
    for (var i = 0; i < cuts.length; i += 2) { var U0 = cuts[i], U1 = cuts[i + 1]; if (U1 - U0 > 0.01) tq(m, FP(F, A0, U0, y0), FP(F, A0, U1, y0), FP(F, A0, U1, y1), FP(F, A0, U0, y1), T, N, U1 - U0, y1 - y0); }
    (gaps || []).forEach(function (g) { if (g[2] && g[2] < y1) tq(m, FP(F, A0, g[0], g[2]), FP(F, A0, g[1], g[2]), FP(F, A0, g[1], y1), FP(F, A0, g[0], y1), T, N, g[1] - g[0], y1 - g[2]); }); }
  function floorR(m, F, a0, a1, u0, u1, y, T, up) { tq(m, FP(F, a0, u0, y), FP(F, a1, u0, y), FP(F, a1, u1, y), FP(F, a0, u1, y), T, [0, up === false ? -1 : 1, 0], (a1 - a0) / 2, (u1 - u0) / 2, up === false ? 0.8 : 1.05); }
  function lampAt(g, L, x, y, z, r) { ell(g, x, y, z, r || 0.35, 0.05, r || 0.35, '#ffd8a0', 8, 2); L.push({ x: x, y: y - 0.6, z: z }); }
  var PICS = null; function posters() { if (PICS) return PICS; PICS = []; for (var i = 0; i < 80; i++) if (ATL.slots['pp_' + i]) PICS.push('pp_' + i); if (!PICS.length) PICS = ['sub307_map']; return PICS; }
  // steps going up along a frame axis: from (a0, y0) to (a1, y1), across u0..u1
  function steps(m, F, a0, a1, y0, y1, u0, u1) { var n = Math.max(2, Math.round((y1 - y0) / 0.17)), h = (y1 - y0) / n, d = (a1 - a0) / n;
    for (var k = 0; k < n; k++) { var A = a0 + k * d, B = A + d, top = y0 + (k + 0.5) * h, bot = y0 + (k - 0.5) * h;
      tq(m, FP(F, A, u0, top), FP(F, B, u0, top), FP(F, B, u1, top), FP(F, A, u1, top), 'sub_terr', [0, 1, 0], Math.abs(d) / 2, Math.abs(u1 - u0) / 2, 1.05);
      cq(m, FP(F, A, u0, bot), FP(F, A, u1, bot), FP(F, A, u1, top), FP(F, A, u0, top), k % 2 ? '#3a3430' : '#403a34', FN(F, -Math.sign(d), 0, 0));
      cq(m, FP(F, A, u0, top + 0.002), FP(F, A + d * 0.12, u0, top + 0.002), FP(F, A + d * 0.12, u1, top + 0.002), FP(F, A, u1, top + 0.002), '#7a6a20', [0, 1, 0], 1.2); } }
  /* ================= the station (hall, stairs, ticket hall) ================= */
  var STM = {};
  function stMesh(st) { if (STM[st.id]) return STM[st.id]; addTiles(); var m = new R3.Mesh(), g = new R3.Mesh(), F = st.F, Y = st.Y, Yc = st.Yc, Lp = [], pics = posters(), pk = st.i * 7;
    function P(a, u, y) { return FP(F, a, u, Y + y); }
    // the track bed, rails, sleepers
    for (var a = -STL; a < STL - 0.01; a += 4) { var e = a + 4;
      tq(m, P(a, -PLIN, 0), P(e, -PLIN, 0), P(e, PLIN, 0), P(a, PLIN, 0), 'sub_ballast', [0, 1, 0], 2, 4, 0.9);
      [TRK, -TRK].forEach(function (tu) { for (var q = a; q < e; q += 1) cq(m, P(q, tu - 1.1, 0.07), P(q + 0.25, tu - 1.1, 0.07), P(q + 0.25, tu + 1.1, 0.07), P(q, tu + 1.1, 0.07), '#3a2a1e', [0, 1, 0]);
        [-0.72, 0.72].forEach(function (ro) { var u = tu + ro; cq(m, P(a, u - 0.04, 0.16), P(e, u - 0.04, 0.16), P(e, u + 0.04, 0.16), P(a, u + 0.04, 0.16), '#8a8a90', [0, 1, 0], 1.3); cq(m, P(a, u - 0.04, 0.02), P(e, u - 0.04, 0.02), P(e, u - 0.04, 0.16), P(a, u - 0.04, 0.16), '#3a3a3e', FN(F, 0, -1, 0)); }); }); }
    [1, -1].forEach(function (sd) {
      // platform top (the stairwell cut out), its edge, the white edge line and the tactile strip
      for (var a2 = -STL; a2 < STL - 0.01; a2 += 2) { var e2 = a2 + 2, h0 = platH(a2), h1 = platH(e2), cut = a2 >= AB - 0.01 && e2 <= AT + 0.01, outer = cut ? SA0 : STW;
        tq(m, P(a2, sd * (PLIN + 0.9), h0), P(e2, sd * (PLIN + 0.9), h1), P(e2, sd * outer, h1), P(a2, sd * outer, h0), 'sub_plat', [0, 1, 0], 1, (outer - PLIN - 0.9) / 2, 1.05);
        tq(m, P(a2, sd * PLIN, h0 + 0.002), P(e2, sd * PLIN, h1 + 0.002), P(e2, sd * (PLIN + 0.6), h1 + 0.002), P(a2, sd * (PLIN + 0.6), h0 + 0.002), 'sub_tact', [0, 1, 0], 2, 0.6, 1.1);
        cq(m, P(a2, sd * (PLIN + 0.6), h0), P(e2, sd * (PLIN + 0.6), h1), P(e2, sd * (PLIN + 0.9), h1), P(a2, sd * (PLIN + 0.9), h0), '#5a5450', [0, 1, 0]);
        cq(m, P(a2, sd * PLIN, 0), P(e2, sd * PLIN, 0), P(e2, sd * PLIN, h1), P(a2, sd * PLIN, h0), '#2a2622', FN(F, 0, -sd, 0)); }
      // the side wall, red tiles below and cream above with a black band; posters, station plaques, the line map
      wallU(m, F, sd * STW, -STL, STL, Y, Y + 2.4, -sd, 'sub_red'); wallU(m, F, sd * STW, -STL, STL, Y + 2.4, Y + H1, -sd, 'sub_tile');
      cq(m, P(-STL, sd * (STW - 0.01), 2.4), P(STL, sd * (STW - 0.01), 2.4), P(STL, sd * (STW - 0.01), 2.55), P(-STL, sd * (STW - 0.01), 2.55), '#12040a', FN(F, 0, -sd, 0));
      var N = FN(F, 0, -sd, 0);
      [-30, -22, 14, 22, 30].forEach(function (pa, i) { var c = P(pa, sd * (STW - 0.1), 3.6); fbox(m, F, pa - 1.15, pa + 1.15, sd * (STW - 0.08), sd * (STW - 0.01), Y + 2.3, Y + 4.9, '#1a1614'); pic(m, c, N, 2.0, 2.4, pics[(pk + i + (sd > 0 ? 0 : 5)) % pics.length], 1.4); });
      [-26, -12, 18, 34].forEach(function (pa) { pic(m, P(pa, sd * (STW - 0.05), 3.7), N, 1.7, 1.7, 'sub307_' + st.id, 1.6); });
      var mp = P(10, sd * (STW - 0.05), 2.0); pic(m, mp, N, 1.6, 1.6, 'sub307_map', 1.6); st['map' + sd] = mp;
      // benches, bins, pillars
      [-17, -8, 26].forEach(function (ba) { fbox(m, F, ba - 1.0, ba + 1.0, sd * 8.3, sd * 8.9, Y + PLH + 0.4, Y + PLH + 0.5, '#5a0a14'); fbox(m, F, ba - 1.0, ba + 1.0, sd * 8.85, sd * 8.95, Y + PLH + 0.5, Y + PLH + 1.0, '#5a0a14'); fbox(m, F, ba - 0.9, ba - 0.8, sd * 8.35, sd * 8.9, Y + PLH, Y + PLH + 0.4, '#1a1614'); fbox(m, F, ba + 0.8, ba + 0.9, sd * 8.35, sd * 8.9, Y + PLH, Y + PLH + 0.4, '#1a1614'); });
      [-21, 3, 30].forEach(function (ba) { var c = P(ba, sd * 8.9, PLH); tub(m, [c[0], c[1], c[2]], [c[0], c[1] + 0.9, c[2]], 0.28, 0.3, '#2a2622', 10); });
      for (var pa2 = -32; pa2 <= 32; pa2 += 8) { if (pa2 > AB - 1 && pa2 < AT + 1) continue; var cp = P(pa2, sd * 7.0, platH(pa2)); tub(m, cp, [cp[0], Y + H1, cp[2]], 0.28, 0.28, '#3a3430', 10); }
      // the stairs up to the ticket hall, the wall under them, the handrail, a sign at the bottom
      steps(m, F, AB, AT, Y + PLH, Yc, sd * SA0, sd * STW);
      for (var sa = AB; sa < AT - 0.01; sa += 1) { var y0 = Y + PLH + (sa - AB) / (AT - AB) * (Yc - Y - PLH), y1 = Y + PLH + (sa + 1 - AB) / (AT - AB) * (Yc - Y - PLH), q0 = FP(F, sa, sd * SA0, y0), q1 = FP(F, sa + 1, sd * SA0, y1);
        cq(m, P(sa, sd * SA0, PLH - 0.01), P(sa + 1, sd * SA0, PLH - 0.01), q1, q0, '#3a1410', FN(F, 0, -sd, 0));
        tub(m, FP(F, sa, sd * (SA0 + 0.08), y0 + 1.0), FP(F, sa + 1, sd * (SA0 + 0.08), y1 + 1.0), 0.035, 0.035, '#c8ccd0', 6); }
      pic(m, P(AB - 0.05, sd * (SA0 + 1.55), PLH + 2.6), FN(F, -1, 0, 0), 1.4, 1.4, 'sub_exit', 1.5);
      st['brd' + sd] = { c: P(-2, sd * 5.6, 4.4), N: FN(F, 1, 0, 0) }; });
    // the hall ceiling (stairwells open), lights; the end walls round the tunnel mouths
    for (var a3 = -STL; a3 < STL - 0.01; a3 += 4) { var e3 = a3 + 4;
      [[-STW, -SA0], [-SA0, SA0], [SA0, STW]].forEach(function (b) { var side = Math.abs(b[0] + b[1]) > 1; if (side && e3 > AB && a3 < AT) { [[a3, Math.max(a3, AB)], [Math.min(e3, AT), e3]].forEach(function (c) { if (c[1] - c[0] > 0.01) floorR(m, F, c[0], c[1], b[0], b[1], Y + H1, 'sub_ceil', false); }); } else floorR(m, F, a3, e3, b[0], b[1], Y + H1, 'sub_ceil', false); });
      [-5.5, 5.5].forEach(function (lu) { var p = P(a3 + 2, lu, H1 - 0.06); lampAt(g, Lp, p[0], p[1], p[2], 0.45); }); }
    [-STL, STL].forEach(function (aa) { var fc = aa < 0 ? 1 : -1; wallA(m, F, aa, -STW, STW, Y, Y + H1, fc, 'sub_tile', [[-TW, TW, TAP - 0.5]]); });
    // the openings' edges, the stairwell walls up into the ticket hall, the railings round the openings
    [1, -1].forEach(function (sd) { cq(m, P(AB, sd * SA0, H1), P(AT, sd * SA0, H1), P(AT, sd * SA0, CONC), P(AB, sd * SA0, CONC), '#2a2622', FN(F, 0, -sd, 0)); cq(m, P(AB, sd * SA0, H1), P(AB, sd * STW, H1), P(AB, sd * STW, CONC), P(AB, sd * SA0, CONC), '#2a2622', FN(F, 1, 0, 0));
      wallU(m, F, sd * STW, AB, AT, Y + H1, Yc, -sd, 'sub_tile');
      var r = [P(AB, sd * SA0, CONC + 1.05), P(AT, sd * SA0, CONC + 1.05), P(AB, sd * STW, CONC + 1.05)]; tub(m, r[0], r[1], 0.04, 0.04, '#c8ccd0', 6); tub(m, r[0], r[2], 0.04, 0.04, '#c8ccd0', 6);
      for (var pa3 = AB; pa3 < AT - 0.01; pa3 += 1.5) { var b0 = P(pa3, sd * SA0, CONC); tub(m, b0, [b0[0], b0[1] + 1.05, b0[2]], 0.025, 0.025, '#c8ccd0', 5); cq(m, P(pa3, sd * SA0, CONC + 0.1), P(Math.min(AT, pa3 + 1.5), sd * SA0, CONC + 0.1), P(Math.min(AT, pa3 + 1.5), sd * SA0, CONC + 1.0), P(pa3, sd * SA0, CONC + 1.0), '#2a3036', FN(F, 0, -sd, 0), 0.6); } });
    /* the ticket hall */
    var Fe = st.E;
    [[-STW, -SA0], [-SA0, SA0], [SA0, STW]].forEach(function (b) { if (Math.abs(b[0] + b[1]) > 1) { floorR(m, F, -CA, AB, b[0], b[1], Yc, 'sub_terr'); floorR(m, F, AT, CA, b[0], b[1], Yc, 'sub_terr'); } else floorR(m, F, -CA, CA, b[0], b[1], Yc, 'sub_terr'); });
    floorR(m, F, -CA, CA, -STW, STW, Yc + CH2, 'sub_ceil', false);
    for (var la = -CA + 2.5; la < CA; la += 5) [-6, 0, 6].forEach(function (lu) { var p = P(la, lu, CONC + CH2 - 0.06); lampAt(g, Lp, p[0], p[1], p[2], 0.5); });
    var sideGaps = { 1: [], '-1': [] }, endGaps = [];
    Fe.forEach(function (E) { if (E.cat === 'end') endGaps.push([E.mouth[1] - EW / 2, E.mouth[1] + EW / 2]); else sideGaps[E.cat === 's1' ? 1 : -1].push([E.mouth[0] - EW / 2, E.mouth[0] + EW / 2]); });
    [1, -1].forEach(function (sd) { [[-CA, AB], [AT, CA]].forEach(function (wp) { var gg = sideGaps[sd].filter(function (q) { return q[0] >= wp[0] && q[1] <= wp[1]; }).sort(function (a, b) { return a[0] - b[0]; }); wallU(m, F, sd * STW, wp[0], wp[1], Yc, Yc + 1.2, -sd, 'sub_red', gg); wallU(m, F, sd * STW, wp[0], wp[1], Yc + 1.2, Yc + CH2, -sd, 'sub_tile', gg.map(function (q) { return [q[0], q[1], Yc + ECH]; })); }); wallU(m, F, sd * STW, AB, AT, Yc, Yc + CH2, -sd, 'sub_tile'); });
    endGaps.sort(function (a, b) { return a[0] - b[0]; }); wallA(m, F, -CA, -STW, STW, Yc, Yc + 1.2, 1, 'sub_red', endGaps); wallA(m, F, -CA, -STW, STW, Yc + 1.2, Yc + CH2, 1, 'sub_tile', endGaps.map(function (q) { return [q[0], q[1], Yc + ECH]; }));
    wallA(m, F, CA, -STW, STW, Yc, Yc + 1.2, -1, 'sub_red'); wallA(m, F, CA, -STW, STW, Yc + 1.2, Yc + CH2, -1, 'sub_tile');
    // the ticket gates (paddles drawn moving), the signs over them
    var cab = [-STW, GATES[0] - 0.65]; for (var gi = 1; gi < GATES.length; gi++) cab.push(GATES[gi - 1] + 0.65, GATES[gi] - 0.65); cab.push(GATES[GATES.length - 1] + 0.65, STW);
    for (var c = 0; c < cab.length; c += 2) { fbox(m, F, GA - 0.6, GA + 0.6, cab[c], cab[c + 1], Yc, Yc + 1.05, '#1a1614'); fbox(m, F, GA - 0.62, GA + 0.62, cab[c], cab[c + 1], Yc + 1.05, Yc + 1.1, '#c4121c'); }
    GATES.forEach(function (gu) { pic(m, P(GA - 0.63, gu - 0.8, CONC + 0.75), FN(F, -1, 0, 0), 0.32, 0.32, 'sub_gate', 1.4); });
    pic(m, P(GA, 0, CONC + 3.2), FN(F, -1, 0, 0), 2.6, 1.3, 'sub_way', 1.6); pic(m, P(GA + 0.02, 0, CONC + 3.2), FN(F, 1, 0, 0), 2.6, 1.3, 'sub_exit', 1.6);
    st.brdC = { c: P(GA - 0.1, 4.6, CONC + 3.2), N: FN(F, -1, 0, 0) }; st.brdC2 = { c: P(GA - 0.1, -4.6, CONC + 3.2), N: FN(F, -1, 0, 0) };
    // ticket machines and the kiosk on the street side of the gates; posters, plaques, the map, benches, CCTV
    [1, -1].forEach(function (sd) { var tmA = sd > 0 ? -11.5 : -5; if (sideGaps[sd].some(function (q) { return tmA + 1.8 > q[0] && tmA - 0.6 < q[1]; })) tmA = -4.6; [0, 1.3].forEach(function (o) { var a4 = tmA + o; fbox(m, F, a4 - 0.5, a4 + 0.5, sd * (STW - 0.7), sd * (STW - 0.02), Yc, Yc + 1.9, '#1a1614'); pic(m, P(a4, sd * (STW - 0.72), CONC + 1.35), FN(F, 0, -sd, 0), 0.8, 0.8, 'sub_tickets', 1.5); }); });
    var kA = sideGaps[-1].some(function (q) { return -9 > q[0] - 2 && -11.6 < q[1] + 0.5; }) ? 9.6 : -10.3;
    fbox(m, F, kA - 1.3, kA + 1.3, -STW + 0.02, -STW + 1.6, Yc, Yc + 1.1, '#5a0a14'); fbox(m, F, kA - 1.3, kA + 1.3, -STW + 0.02, -STW + 0.4, Yc + 1.1, Yc + 2.9, '#1a1614'); fbox(m, F, kA - 1.4, kA + 1.4, -STW + 0.02, -STW + 1.8, Yc + 2.9, Yc + 3.1, '#c4121c');
    pic(m, P(kA, -STW + 0.43, CONC + 2.0), FN(F, 0, 1, 0), 1.6, 1.6, 'sub_kiosk', 1.6); st.kiosk = P(kA, -STW + 2.4, CONC);
    for (var b5 = 0; b5 < 5; b5++) { var ca = P(kA - 1.0 + b5 * 0.5, -STW + 1.2, CONC + 1.1); tub(m, ca, [ca[0], ca[1] + 0.22, ca[2]], 0.06, 0.06, b5 % 2 ? '#c4121c' : '#ffb040', 8); }
    [[-6, 1], [9, 1], [-6, -1], [10, -1]].forEach(function (q, i) { if ((q[0] > AB - 2 && q[0] < AT + 2) || sideGaps[q[1]].some(function (g2) { return q[0] > g2[0] - 1.2 && q[0] < g2[1] + 1.2; }) || (q[1] < 0 && Math.abs(q[0] - kA) < 2.5)) return; pic(m, P(q[0], q[1] * (STW - 0.04), CONC + 2.2), FN(F, 0, -q[1], 0), 1.6, 2.0, pics[(pk + 11 + i) % pics.length], 1.4); });
    pic(m, P(CA - 0.04, 0, CONC + 2.4), FN(F, -1, 0, 0), 2.2, 2.2, 'sub307_' + st.id, 1.6); pic(m, P(CA - 0.04, 4.5, CONC + 2.0), FN(F, -1, 0, 0), 1.8, 1.8, 'sub307_map', 1.6); st.mapC = P(CA - 0.04, 4.5, CONC + 2.0);
    [[10, 4.6], [10, -4.6]].forEach(function (q) { fbox(m, F, q[0] - 1, q[0] + 1, q[1] - 0.3, q[1] + 0.3, Yc + 0.42, Yc + 0.5, '#5a0a14'); fbox(m, F, q[0] - 0.9, q[0] + 0.9, q[1] - 0.2, q[1] + 0.2, Yc, Yc + 0.42, '#1a1614'); });
    [[-CA + 0.4, STW - 0.4], [CA - 0.4, -STW + 0.4]].forEach(function (q) { var p = P(q[0], q[1], CONC + CH2 - 0.25); ell(m, p[0], p[1], p[2], 0.18, 0.14, 0.18, '#12040a', 8, 4); ell(g, p[0], p[1] + 0.02, p[2], 0.04, 0.04, 0.04, '#ff2630', 6, 3); });
    // the passages up to the street
    Fe.forEach(function (E) { entMesh(m, g, E, Lp, pics); });
    return (STM[st.id] = { m: m.upload(), g: g.upload(), lamps: Lp }); }
  function entMesh(m, g, E, Lp, pics) { var F = E.F, Yc = E.Yc, n = 0;
    if (E.L > 0.01) { floorR(m, F, 0, E.L, -EW / 2, EW / 2, Yc, 'sub_terr'); floorR(m, F, 0, E.L, -EW / 2, EW / 2, Yc + ECH, 'sub_ceil', false);
      [1, -1].forEach(function (sd) { wallU(m, F, sd * EW / 2, 0, E.L, Yc, Yc + 1.0, -sd, 'sub_red'); wallU(m, F, sd * EW / 2, 0, E.L, Yc + 1.0, Yc + ECH, -sd, 'sub_tile'); });
      for (var w = 2; w < E.L; w += 5) { var p = FP(F, w, 0, Yc + ECH - 0.05); lampAt(g, Lp, p[0], p[1], p[2], 0.3); }
      for (var w2 = 3; w2 < E.L - 1; w2 += 7) { var sd2 = (n++ % 2) ? 1 : -1; pic(m, FP(F, w2, sd2 * (EW / 2 - 0.04), Yc + 1.9), FN(F, 0, -sd2, 0), 1.3, 1.6, pics[(E.st.i * 3 + n) % pics.length], 1.4); } }
    steps(m, F, E.L, E.top, Yc, E.Gt, -EW / 2, EW / 2);
    floorR(m, F, E.top, E.door, -EW / 2, EW / 2, E.Gt, 'sub_terr');
    for (var w3 = E.L; w3 < E.door - 0.01; w3 += 1) { var e = Math.min(E.door, w3 + 1), y0 = ef(E, w3), y1 = ef(E, e);
      [1, -1].forEach(function (sd) { var N = FN(F, 0, -sd, 0); tq(m, FP(F, w3, sd * EW / 2, y0 - 0.4), FP(F, e, sd * EW / 2, y1 - 0.4), FP(F, e, sd * EW / 2, y1 + ECH), FP(F, w3, sd * EW / 2, y0 + ECH), 'sub_tile', N, e - w3, ECH + 0.4);
        tub(m, FP(F, w3, sd * (EW / 2 - 0.08), y0 + 0.95), FP(F, e, sd * (EW / 2 - 0.08), y1 + 0.95), 0.035, 0.035, '#c8ccd0', 6); });
      tq(m, FP(F, w3, -EW / 2, y0 + ECH), FP(F, e, -EW / 2, y1 + ECH), FP(F, e, EW / 2, y1 + ECH), FP(F, w3, EW / 2, y0 + ECH), 'sub_ceil', [0, -1, 0], 0.5, EW / 2, 0.8);
      if (Math.round(w3 - E.L) % 4 === 1) { var lp = FP(F, w3 + 0.5, 0, (y0 + y1) / 2 + ECH - 0.06); lampAt(g, Lp, lp[0], lp[1], lp[2], 0.3); } }
    if (E.L > 0.01) pic(m, FP(F, E.L - 0.6, -EW / 2 + 0.04, Yc + 2.2), FN(F, 0, 1, 0), 1.0, 1.0, 'sub_exit', 1.4);
    E.dayQ = [FP(F, E.door, -EW / 2, E.Gt), FP(F, E.door, EW / 2, E.Gt), FP(F, E.door, EW / 2, E.Gt + ECH), FP(F, E.door, -EW / 2, E.Gt + ECH)]; }
  /* the pavilions on the street */
  var PAV = null;
  function pavMesh() { if (PAV) return PAV; addTiles(); var m = new R3.Mesh(), g = new R3.Mesh(), d = new R3.Mesh(); ALLE.forEach(function (E) { var F = E.F, G0 = E.Gt, w0 = E.pav - 0.3, w1 = E.door, H = ECH, T = 0.28;
      [1, -1].forEach(function (sd) { fbox(m, F, w0, w1, sd * EW / 2, sd * (EW / 2 + T), G0 - 0.5, G0 + H, '#1a1614'); fbox(m, F, w0, w1, sd * (EW / 2 + T), sd * (EW / 2 + T + 0.02), G0 + 0.1, G0 + 1.0, '#c4121c'); });
      fbox(m, F, w0 - T, w0, -EW / 2 - T, EW / 2 + T, G0 - 0.5, G0 + H, '#1a1614');
      fbox(m, F, w0 - T - 0.2, w1 + 0.4, -EW / 2 - T - 0.2, EW / 2 + T + 0.2, G0 + H, G0 + H + 0.25, '#12040a'); fbox(m, F, w0 - T - 0.21, w1 + 0.41, -EW / 2 - T - 0.21, EW / 2 + T + 0.21, G0 + H - 0.06, G0 + H, '#c4121c');
      fbox(m, F, w1, w1 + 0.12, -EW / 2 - T, -EW / 2, G0, G0 + H, '#c4121c'); fbox(m, F, w1, w1 + 0.12, EW / 2, EW / 2 + T, G0, G0 + H, '#c4121c');
      var N = FN(F, 1, 0, 0); fbox(m, F, w1 + 0.3, w1 + 0.36, -0.72, 0.72, G0 + H + 0.08, G0 + H + 1.52, '#12040a'); pic(m, FP(F, w1 + 0.38, 0, G0 + H + 0.8), N, 1.4, 1.4, 'sub307_' + E.st.id, 1.7);
      pic(m, FP(F, w0 - T - 0.02, 0, G0 + 2.0), FN(F, -1, 0, 0), 1.3, 1.3, 'sub307_' + E.st.id, 1.5);
      [1, -1].forEach(function (sd) { var q = FP(F, w1 + 0.2, sd * (EW / 2 + T + 0.12), G0); tub(m, q, [q[0], G0 + H + 0.9, q[2]], 0.06, 0.06, '#12040a', 6); ell(g, q[0], G0 + H + 1.2, q[2], 0.32, 0.32, 0.32, '#ffb040', 10, 6); });
      var a = FP(F, w1 + 0.01, -EW / 2, G0 - 0.02), b = FP(F, w1 + 0.01, EW / 2, G0 - 0.02); d.quad(a, b, [b[0], G0 + H, b[2]], [a[0], G0 + H, a[2]], UV1, TL('sub_door'), [0.5, 0.5, 0.5], N, 0); });
    PAV = { m: m.upload(), g: g.upload(), d: d.upload() }; return PAV; }
  /* ================= the tunnels ================= */
  var SEGM = {};
  var PROF = [[[-TW, 0], [TW, 0], 'sub_ballast', [0, 1]], [[TW, 0], [TW, TH], 'sub_conc', [-1, 0]], [[-TW, TH], [-TW, 0], 'sub_conc', [1, 0]],
    [[TW, TH], [TW * 0.62, TAP - 0.5], 'sub_conc', [-0.7, -0.7]], [[TW * 0.62, TAP - 0.5], [-TW * 0.62, TAP - 0.5], 'sub_conc', [0, -1]], [[-TW * 0.62, TAP - 0.5], [-TW, TH], 'sub_conc', [0.7, -0.7]]];
  function ring(s, u, y) { var a = at(s); return [a.x + a.nx * u, a.y + y, a.z + a.nz * u]; }
  function nrm(s, nu, ny) { var a = at(s); return [a.nx * nu, ny, a.nz * nu]; }
  function inStation(s) { return R.ST.some(function (st) { return Math.abs(dS(st.s, s)) < STL - 0.01; }); }
  function segMesh(k) { if (SEGM[k]) return SEGM[k]; addTiles(); var m = new R3.Mesh(), g = new R3.Mesh(), s0 = k * SEG, s1 = Math.min(R.LEN, s0 + SEG), stp = 4, lamps = [];
    for (var s = s0; s < s1 - 0.001; s += stp) { var e = Math.min(s1, s + stp), mid = (s + e) / 2; if (inStation(mid)) continue;
      PROF.forEach(function (P0) { var len = Math.hypot(P0[1][0] - P0[0][0], P0[1][1] - P0[0][1]); tq(m, ring(s, P0[0][0], P0[0][1]), ring(e, P0[0][0], P0[0][1]), ring(e, P0[1][0], P0[1][1]), ring(s, P0[1][0], P0[1][1]), P0[2], nrm(mid, P0[3][0], P0[3][1]), (e - s) / 2, len / 2, 0.9); });
      [TRK, -TRK].forEach(function (tu) { [-0.72, 0.72].forEach(function (ro) { var u = tu + ro; cq(m, ring(s, u - 0.04, 0.16), ring(e, u - 0.04, 0.16), ring(e, u + 0.04, 0.16), ring(s, u + 0.04, 0.16), '#8a8a90', [0, 1, 0], 1.3); cq(m, ring(s, u - 0.04, 0.01), ring(e, u - 0.04, 0.01), ring(e, u - 0.04, 0.16), ring(s, u - 0.04, 0.16), '#3a3a3e', nrm(mid, -1, 0)); });
        for (var q = s; q < e; q += 1.0) cq(m, ring(q, tu - 1.1, 0.06), ring(q + 0.25, tu - 1.1, 0.06), ring(q + 0.25, tu + 1.1, 0.06), ring(q, tu + 1.1, 0.06), '#3a2a1e', [0, 1, 0]); });
      [TW - 0.05, -TW + 0.05].forEach(function (wu) { var sg = wu > 0 ? -1 : 1; cq(m, ring(s, wu, 2.4), ring(e, wu, 2.4), ring(e, wu + sg * 0.25, 2.3), ring(s, wu + sg * 0.25, 2.3), '#1e1c1a', nrm(mid, sg * 0.3, 1)); cq(m, ring(s, wu, 2.7), ring(e, wu, 2.7), ring(e, wu + sg * 0.2, 2.62), ring(s, wu + sg * 0.2, 2.62), '#1e1c1a', nrm(mid, sg * 0.3, 1)); });
      var L0 = Math.ceil(s / 20) * 20; if (L0 < e) { var side = (Math.round(L0 / 20) % 2) ? 1 : -1, lu = side * (TW - 0.12), p = ring(L0, lu, 3.7); var a = at(L0); boxC(m, p[0] - 0.25, p[1] - 0.1, p[2] - 0.25, p[0] + 0.25, p[1] + 0.12, p[2] + 0.25, '#1a1614'); ell(g, p[0] - a.nx * side * 0.12, p[1] - 0.14, p[2] - a.nz * side * 0.12, 0.2, 0.08, 0.2, '#ffb040', 8, 3); lamps.push({ x: p[0] - a.nx * side * 0.8, y: p[1] - 0.4, z: p[2] - a.nz * side * 0.8 }); } }
    var c = at((s0 + s1) / 2); return (SEGM[k] = { m: m.n ? m.upload() : null, g: g.n ? g.upload() : null, lamps: lamps, x: c.x, z: c.z }); }
  /* ================= the trains ================= */
  var CARM = null, LEAF = null, DZ = [-CARL / 2 + 3.8, CARL / 2 - 3.8], DWID = 1.6;
  function carMesh(end) { var m = new R3.Mesh(), g = new R3.Mesh(), L = CARL / 2, Wd = 1.45, H = 3.6, B = '#12040a', RED = '#c4121c', WIN = 1.3, WIN2 = 2.35;
    boxC(m, -Wd, 0.35, -L, Wd, 0.55, L, '#1a1614'); boxC(m, -Wd + 0.1, 0.551, -L + 0.2, Wd - 0.1, 0.56, L - 0.2, '#3a3430');
    [-1, 1].forEach(function (sd) { var x0 = sd > 0 ? Wd - 0.08 : -Wd, x1 = x0 + 0.08, gaps = DZ.map(function (z) { return [z - DWID / 2, z + DWID / 2]; }), cuts = [-L, gaps[0][0], gaps[0][1], gaps[1][0], gaps[1][1], L];
      for (var i = 0; i < cuts.length; i += 2) { var z0 = cuts[i], z1 = cuts[i + 1], np = Math.max(1, Math.round((z1 - z0) / 2.5)); boxC(m, x0, 0.55, z0, x1, WIN, z1, RED); boxC(m, sd > 0 ? x1 : x0 - 0.002, 0.9, z0, sd > 0 ? x1 + 0.002 : x0, 1.0, z1, '#f1e7d0'); for (var q = 0; q <= np; q++) { var z = z0 + (z1 - z0) * q / np; boxC(m, x0, WIN, z - 0.12, x1, WIN2, z + 0.12, B); } }
      boxC(m, x0, WIN2, -L, x1, H, L, B); gaps.forEach(function (gp) { boxC(m, x0, 0.35, gp[0] - 0.08, x1, H, gp[0], '#2a2622'); boxC(m, x0, 0.35, gp[1], x1, H, gp[1] + 0.08, '#2a2622'); }); });
    boxC(m, -Wd, H, -L, Wd, H + 0.12, L, '#1a1614'); ell(g, 0, H - 0.08, 0, 0.2, 0.05, L * 0.85, '#ffd8a0', 8, 3);
    [-1, 1].forEach(function (sd) { [[-L + 1, DZ[0] - 1], [DZ[0] + 1, DZ[1] - 1], [DZ[1] + 1, L - 1]].forEach(function (r) { boxC(m, sd > 0 ? Wd - 0.55 : -Wd + 0.05, 0.55, r[0], sd > 0 ? Wd - 0.05 : -Wd + 0.55, 1.0, r[1], '#5a0a14'); boxC(m, sd > 0 ? Wd - 0.12 : -Wd + 0.04, 1.0, r[0], sd > 0 ? Wd - 0.04 : -Wd + 0.12, 1.6, r[1], '#4a0810'); }); });
    DZ.forEach(function (z) { tub(m, [0, 0.55, z], [0, H, z], 0.03, 0.03, '#c8ccd0', 6); }); tub(m, [0, H - 0.25, -L + 0.5], [0, H - 0.25, L - 0.5], 0.025, 0.025, '#c8ccd0', 5);
    if (end) { boxC(m, -Wd, 0.55, L, Wd, H, L + 0.08, B); boxC(m, -Wd * 0.8, WIN, L + 0.08, Wd * 0.8, WIN2, L + 0.1, '#0a0a10'); ell(g, -0.9, 0.9, L + 0.11, 0.18, 0.12, 0.03, '#fff2c8', 8, 3); ell(g, 0.9, 0.9, L + 0.11, 0.18, 0.12, 0.03, '#fff2c8', 8, 3); ell(g, 0, H - 0.4, L + 0.11, 0.5, 0.12, 0.03, '#ff2630', 8, 3); }
    else boxC(m, -Wd, 0.55, L - 0.04, Wd, H, L, '#1a1614');
    boxC(m, -Wd, 0.55, -L, Wd, H, -L + 0.04, '#1a1614');
    boxC(m, -Wd + 0.1, 0, -L + 1.5, Wd - 0.1, 0.35, -L + 3.5, '#1a1614'); boxC(m, -Wd + 0.1, 0, L - 3.5, Wd - 0.1, 0.35, L - 1.5, '#1a1614');
    return { m: m.upload(), g: g.upload() }; }
  function leafMesh() { var m = new R3.Mesh(); boxC(m, -0.04, 0, -DWID / 4, 0.04, 1.85, DWID / 4, '#c4121c'); boxC(m, -0.05, 1.0, -DWID / 4 + 0.08, 0.05, 1.75, DWID / 4 - 0.08, '#0a0a10'); return m.upload(); }
  function CIT(i) { return CITIZENS[i % CITIZENS.length]; }
  function drawTrain(T, cam) { for (var k = 0; k < NC; k++) { var c = carPos(T, k), M1 = (k === 0 || k === NC - 1) ? CARM.end : CARM.mid, yaw = c.yaw + (k === NC - 1 ? Math.PI : 0), mx = MD(c.x, c.y + 0.05, c.z, yaw, 0, 0); R3.draw(M1.m, ATT, { m: mx }); R3.draw(M1.g, ATT, { m: mx, lit: false });
      if (dist2(c.x, c.z, cam[0], cam[2]) > 70 * 70) continue;
      var rx = Math.cos(c.yaw), rz = -Math.sin(c.yaw), fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), sideOpen = T.u > 0 ? -T.dir : T.dir;
      [-1, 1].forEach(function (sd) { var op = (sd === sideOpen ? 1 : 0) * T.door; DZ.forEach(function (dz) { [-1, 1].forEach(function (lr) { var oz = dz + lr * (DWID / 4 + op * DWID * 0.47), ox = sd * 1.5; R3.draw(LEAF, ATT, { m: MD(c.x + rx * ox + fx * oz, c.y + 0.6, c.z + rz * ox + fz * oz, c.yaw, 0, 0) }); }); }); });
      if (PQ258.lv <= 1) { var n = PQ258.lv ? 2 : 3; for (var i = 0; i < n; i++) { var sd2 = (T.seed + k + i) % 2 ? 1 : -1, z = [-5.6, 0.4, 5.2][i], px = c.x + rx * sd2 * 1.1 + fx * z, pz = c.z + rz * sd2 * 1.1 + fz * z; if (SUB.ride && SUB.ride.T === T && SUB.ride.k === k && i === 1) continue; var Q = pose0(); poseSit(Q); Q.y = -0.45; drawPerson(CIT((T.seed * 13 + k * 5 + i) % 97), px, c.y + 0.6, pz, c.yaw - sd2 * Math.PI / 2, Q, {}); } } } }
  /* ================= people waiting ================= */
  var CROWD = {};
  function crowd(st) { if (CROWD[st.id]) return CROWD[st.id]; var L = [], r = rnd0(31 + st.i * 101); for (var i = 0; i < 10; i++) L.push(person(st, i, r)); return (CROWD[st.id] = L); }
  function person(st, i, r) { var sd = i % 2 ? 1 : -1, kind = i < 6 ? 'wait' : i < 8 ? 'bench' : 'hall', o = { sd: sd, kind: kind, rig: Math.floor(r() * 97), ph: r() * 6 };
    if (kind === 'wait') { o.a = -28 + r() * 56; if (o.a > AB - 2 && o.a < AT + 2) o.a += 12; o.u = sd * (5.4 + r() * 1.0); o.y = st.Y + platH(o.a); o.yaw = Math.atan2(-st.F.U[0] * sd, -st.F.U[1] * sd) + (r() - 0.5) * 0.8; }
    else if (kind === 'bench') { o.a = [-17, -8, 26][Math.floor(r() * 3)] + (r() - 0.5) * 1.2; o.u = sd * 8.55; o.y = st.Y + PLH; o.yaw = Math.atan2(-st.F.U[0] * sd, -st.F.U[1] * sd); o.sit = 1; }
    else { o.u = (r() - 0.5) * 8; o.y = st.Yc; o.walk = 1; }
    return o; }
  function shuffle(st, sd) { var L = CROWD[st.id]; if (!L) return; var r = rnd0(Math.floor(G.t * 1000) % 100000 + 7); L.forEach(function (o, i) { if (o.kind === 'wait' && o.sd === sd && r() < 0.8) L[i] = person(st, i, r); }); }
  function drawCrowd(st, cam) { if (PQ258.lv >= 3) return; var L = crowd(st), n = PQ258.lv === 2 ? 5 : L.length;
    for (var i = 0; i < n; i++) { var o = L[i], a = o.a, Q = pose0(), yaw = o.yaw, y = o.y;
      if (o.walk) { var t = G.t * 0.3 + o.ph, k = (Math.sin(t) + 1) / 2; a = -11 + k * 7.5; yaw = Math.atan2(st.F.A[0], st.F.A[1]) + (Math.cos(t) > 0 ? 0 : Math.PI); if (typeof poseWalk === 'function') try { poseWalk(Q, G.t * 6 + o.ph, 1); } catch (e) {} }
      else if (o.sit) { poseSit(Q); Q.y = -0.45; } else { Q.hy = Math.sin(G.t * 0.4 + o.ph) * 0.3; Q.lean = Math.sin(G.t * 0.7 + o.ph) * 0.03; }
      var p = FP(st.F, a, o.u, y); if (dist2(p[0], p[2], cam[0], cam[2]) > 60 * 60) continue; drawPerson(CIT(o.rig), p[0], y, p[2], yaw, Q, {}); } }
  /* ================= departure boards ================= */
  var BRD = null, brdT = 0, brdSt = null, BQ = null;
  function board(st) { if (!BRD) { var cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; BRD = { cv: cv, g: cv.getContext('2d'), tex: null }; }
    var g = BRD.g; g.fillStyle = '#080404'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#c4121c'; g.fillRect(0, 0, 256, 3); g.fillRect(0, 61, 256, 3);
    g.font = 'bold 15px "Archivo Narrow", sans-serif'; g.textBaseline = 'middle';
    [1, -1].forEach(function (dir, i) { var nx = R.ST[(st.i + (dir > 0 ? 1 : R.ST.length - 1)) % R.ST.length], e = eta(st, dir), y = 18 + i * 27, tt = e < 1 ? 'DUE' : e < 60 ? Math.ceil(e) + ' s' : Math.ceil(e / 60) + ' min';
      g.fillStyle = '#ffb040'; g.textAlign = 'left'; g.fillText((i + 1) + '  ' + nx.n.toUpperCase(), 8, y); g.textAlign = 'right'; g.fillStyle = e < 1 ? '#7aff6a' : '#ffb040'; g.fillText(tt, 248, y); });
    if (!BRD.tex) BRD.tex = R3.texture(BRD.cv); else { var gl = R3.gl; gl.bindTexture(gl.TEXTURE_2D, BRD.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, BRD.cv); } }
  function boardQuads(st) { if (BQ && BQ.st === st) return BQ.m; if (BQ) try { BQ.m.free(); } catch (e) {} var m = new R3.Mesh(), Fm = st.F;
    [st.brdC, st.brdC2, st.brd1, st['brd-1']].forEach(function (b) { if (!b) return; var N = b.N, rx = N[2], rz = -N[0], w = 2.6, h = 0.65, c = b.c, a = [c[0] - rx * w / 2, c[1] - h / 2, c[2] - rz * w / 2], bb = [c[0] + rx * w / 2, c[1] - h / 2, c[2] + rz * w / 2];
      m.quad(a, bb, [bb[0], bb[1] + h, bb[2]], [a[0], a[1] + h, a[2]], UV1, [0, 0, 1, 1], [0.5, 0.5, 0.5], N, 0);
      var N2 = [-N[0], 0, -N[2]], a2 = [bb[0] - N[0] * 0.03, bb[1], bb[2] - N[2] * 0.03], b2 = [a[0] - N[0] * 0.03, a[1], a[2] - N[2] * 0.03]; m.quad(a2, b2, [b2[0], b2[1] + h, b2[2]], [a2[0], a2[1] + h, a2[2]], UV1, [0, 0, 1, 1], [0.5, 0.5, 0.5], N2, 0); });
    BQ = { st: st, m: m.upload() }; return BQ.m; }
  /* ================= being underground ================= */
  var ACT = 0;
  groundY = function (x, z) { if (ACT && SUB.ug) { var q = zone(x, z, SUB.y); if (q) return q.f; } return gY0(x, z); };
  var sY = standY; standY = function (x, z, y) { if (SUB.ug && (ACT || (y === 999 && Math.abs(x - P.x) < 0.01 && Math.abs(z - P.z) < 0.01))) { if (SUB.ride) return SUB.rideY; var q = zone(x, z, (y === 999 || y === undefined) ? SUB.y : y); if (q) return q.f; } return sY(x, z, y); };
  var wY = waterY; waterY = function (x, z) { if (SUB.ug && ACT) return -999; return wY(x, z); };
  function ugOf(o) { if (!R) return false; return !!zone(o.x, o.z, o.y); }
  // if anything else moved you out of the underground since last frame (a push, a collision), put you back
  var LAST = null; function hold(o) { if (LAST && LAST.ug && dist2(o.x, o.z, LAST.x, LAST.z) < 12 * 12 && !zone(o.x, o.z, o.y) && !apron(o.x, o.z, o.y)) { if (LAST.o !== o) { var q = zone(o.x, o.z, LAST.y); if (q) { o.y = q.f; return; } } o.x = LAST.x; o.z = LAST.z; o.y = LAST.y; if (o.vx !== undefined) { o.vx *= 0.3; o.vz *= 0.3; } } }
  function keep(o) { LAST = { o: o, x: o.x, y: o.y, z: o.z, ug: ugOf(o) }; return LAST.ug; }
  var sfo = stepFoot; stepFoot = function (dt) { if (!R) return sfo.apply(this, arguments);
    if (SUB.ride) { P.vx = P.vz = P.vy = 0; P.sp = 0; P.y = SUB.rideY; return; }
    if (P.state !== 'foot') return sfo.apply(this, arguments);
    hold(P); var pv = { x: P.x, z: P.z, y: P.y, ug: ugOf(P) }; SUB.ug = pv.ug; SUB.y = P.y; if (pv.ug) ACT++; try { return sfo.apply(this, arguments); } finally { if (pv.ug) ACT--; if (guard(P, pv) === 2) { P.vx = P.vz = 0; } SUB.ug = keep(P); SUB.y = P.y; } };
  var svh = stepVehicle; stepVehicle = function (v) { if (!R || !P || v !== P.veh) return svh.apply(this, arguments);
    hold(v); var pv = { x: v.x, z: v.z, y: v.y, ug: ugOf(v) }; SUB.ug = pv.ug; SUB.y = v.y; if (pv.ug) ACT++; try { return svh.apply(this, arguments); } finally { if (pv.ug) ACT--; var gd = guard(v, pv); if (gd) { var sp = Math.abs(v.sp || 0); if (sp > 12) { hurtVeh(v, (sp - 12) * 3, null); CAM.shake = 0.3; sfx.play('crash'); } v.sp = (v.sp || 0) * (gd === 2 ? -0.2 : 0.6); if (v.sk) v.sk.s *= 0.5; v.vx = (v.vx || 0) * 0.3; v.vz = (v.vz || 0) * 0.3; } SUB.ug = keep(v); SUB.y = v.y; P.x = v.x; P.z = v.z; } };
  var ext = exitVehicle; exitVehicle = function () { if (SUB.ug) { ACT++; try { return ext.apply(this, arguments); } finally { ACT--; } } return ext.apply(this, arguments); };
  /* the camera stays inside the stations and tunnels */
  var sc = stepCamera; stepCamera = function (dt) { var r; if (R && SUB.ug) { ACT++; try { r = sc.apply(this, arguments); } finally { ACT--; } } else r = sc.apply(this, arguments); if (!R) return r;
    if (SUB.ride) { var T = SUB.ride.T, c = carPos(T, SUB.ride.k), fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), rx = Math.cos(c.yaw), rz = -Math.sin(c.yaw);
      CAM.x = c.x - fx * 3.4 - rx * 0.7; CAM.y = c.y + 2.5; CAM.z = c.z - fz * 3.4 - rz * 0.7; CAM.at = [P.x + fx * 0.8, c.y + 1.3, P.z + fz * 0.8]; return r; }
    if (!SUB.ug) return r;
    var who = P.state === 'car' && P.veh ? P.veh : P, hx = who.x, hy = who.y + 1.5, hz = who.z, dx = CAM.x - hx, dy = CAM.y - hy, dz = CAM.z - hz, d = Math.hypot(dx, dy, dz), n = Math.max(1, Math.ceil(d / 0.2)), last = 0;
    if (!inVol(hx, hz, hy)) { hy = who.y + 1.0; }
    var L0 = slabs(CAM.x, CAM.z), top = -1e9; for (var j = 0; j < L0.length; j++) if (L0[j].f <= hy + 1 && L0[j].c > top) top = L0[j].c; if (top > -1e9 && CAM.y > top - 0.45) { CAM.y = Math.max(top - 0.45, hy - 0.2); dy = CAM.y - hy; d = Math.hypot(dx, dy, dz); n = Math.max(1, Math.ceil(d / 0.2)); }
    for (var i = 1; i <= n; i++) { var t = i / n; if (!inVol(hx + dx * t, hz + dz * t, hy + dy * t)) break; last = t; }
    if (last < 1) { last = Math.max(0, last - 0.25 / Math.max(d, 0.01)); CAM.x = hx + dx * last; CAM.y = hy + dy * last; CAM.z = hz + dz * last; }
    return r; };
  /* ================= riding a train ================= */
  function boardT(T) { SUB.ride = { T: T, k: 1 }; sfx.play('door'); toast('Sit back. Triangle gets off at a stop, X opens the map to skip ahead.', 4); stepRide(0); }
  function stepRide(dt) { var Rd = SUB.ride; if (!Rd) return; var T = Rd.T, c = carPos(T, Rd.k), sx = Math.cos(c.yaw) * 1.1, sz = -Math.sin(c.yaw) * 1.1; SUB.rideY = c.y + 0.6; P.x = c.x + sx; P.z = c.z + sz; P.y = SUB.rideY; P.vx = P.vz = 0; P.a = c.yaw - Math.PI / 2; P.sp = 0; SUB.ug = 1; SUB.y = P.y;
    if (T.at && T.stop > 0 && !Rd.annT) { Rd.annT = 1; bigText(T.at.n.toUpperCase(), 'Triangle to get off', '#ffb040', 2.5); sfx.play('bell'); } if (T.stop <= 0) Rd.annT = 0;
    if (!KIT.menuOpen()) { if ((KIT.pressed('y') || gpPressed(3)) && T.at && T.stop > 0.5) { var st = T.at, sd = T.u > 0 ? 1 : -1, la = toL(st.F, c.x, c.z)[0], p = FP(st.F, clamp(la, -STL + 8, STL - 8), sd * (PLIN + 1.4), st.Y + PLH); SUB.ride = null; LAST = null; P.x = p[0]; P.z = p[2]; P.y = p[1]; SUB.y = P.y; SUB.st = st; sfx.play('door'); return; }
      if (KIT.pressed('a') || gpPressed(0)) skipMenu(T.at || T.next); } }
  var pop = poseOfPlayer; poseOfPlayer = function () { if (!SUB.ride) return pop.apply(this, arguments); var Q = pose0(); poseSit(Q); Q.y = -0.45; return Q; };
  /* skipping: straight onto a station's platform (on a bike: onto the tracks at the end of it) */
  function goDown(st, bike) { build(); var v = bike && P.state === 'car' && P.veh; SUB.ride = null; SUB.st = st;
    if (v) { var p = FP(st.F, -STL + 4, 0, st.Y); v.x = p[0]; v.z = p[2]; v.y = st.Y + 0.05; v.a = Math.atan2(st.F.A[0], st.F.A[1]); v.vx = v.vz = 0; v.sp = 3; v.vy = 0; v.air = 0; if (v.sk) { v.sk.s = 3; v.sk.st = 'ground'; } P.x = v.x; P.z = v.z; P.y = v.y; CAM.yaw = v.a; }
    else { if (P.state === 'car' && P.veh) exitVehicle(true); var p2 = FP(st.F, 2, PLIN + 2.2, st.Y + PLH); P.x = p2[0]; P.z = p2[2]; P.y = p2[1]; P.vy = 0; P.a = Math.atan2(st.F.A[0], st.F.A[1]); CAM.yaw = P.a; }
    LAST = null; SUB.ug = 1; SUB.y = P.y; CAM.snap = 1; G.fade = 1; bigText(st.n.toUpperCase(), 'Cum City Subway', '#ffb040', 2.2); }
  function skipMenu(from) { build(); KIT.menu({ title: 'Cum City Subway', sub: 'Skip straight to a station. Free.', items: R.ST.map(function (st) { return { label: st.n.toUpperCase(), dis: from && st === from, def: from && st === R.ST[(from.i + 1) % R.ST.length], fn: function () { KIT.closeMenu(); var bike = P.state === 'car' && P.veh && (P.veh.t.cls === 'bike' || P.veh.t.cls === 'board'); goDown(st, bike); } }; }).concat([{ label: 'BACK', back: true, fn: KIT.closeMenu }]) }); }
  SUB.goDown = goDown; SUB.skip = skipMenu; SUB.build = build; SUB.R = function () { return R; }; SUB.trains = function () { return TR; }; SUB.zone = function (x, z, y) { build(); return zone(x, z, y); }; SUB.slabs = function (x, z) { build(); return slabs(x, z).slice(); }; SUB.ALLE = function () { return ALLE; }; SUB.FP = FP; SUB.toL = toL; SUB.at = function (s) { return at(s); }; SUB.EP = function (E, w, v) { return EP(E, w, v); };
  /* ================= each frame ================= */
  var hornT = 0, hurtCD = 0;
  function step(dt) { if (!R) return; TR.forEach(function (T) { stepTrain(T, dt); }); hurtCD -= dt;
    if (P.state === 'dead') { SUB.ride = null; return; }
    stepRide(dt); if (SUB.ride) { lights(); return; }
    var who = P.state === 'car' && P.veh ? P.veh : P; SUB.ug = ugOf(who); if (!SUB.ug) { if (G.dynLights && G.dynLights.some(function (q) { return q.sub307; })) G.dynLights = G.dynLights.filter(function (q) { return !q.sub307; }); return; }
    var zq = zone(who.x, who.z, who.y); if (zq && zq.st) SUB.st = zq.st;
    var pr = proj(who.x, who.z); if (pr) { var ty = yAt(pr.s), stn = stationAt(pr.s);
      TR.forEach(function (T) { if (Math.abs(pr.u - T.u) > 1.6 || who.y > ty + 3.6) return; if (stn && Math.abs(pr.u) >= PLIN && who.y > ty + 0.6) return;
        var len = NC * CARL + (NC - 1) * CARG, rel = dS(T.s, pr.s) * T.dir;
        if (rel <= 0.5 && rel >= -len && T.v > 1.5 && hurtCD <= 0) { hurtCD = 3; trainHit(); return; }
        if (rel > 0 && rel < 140 && T.v > 5 && G.t > hornT) { hornT = G.t + 2.2; sfx.play('horn'); CAM.shake = Math.max(CAM.shake || 0, 0.08); } }); }
    lights(); }
  function trainHit() { sfx.play('crash'); CAM.shake = 1; G.flashT = 0.25; if (P.state === 'car' && P.veh) { var v = P.veh; exitVehicle(true); hurtVeh(v, 9999, null); } hurtPlayer(9999, null); if (P.state !== 'dead') { P.hp = 0; try { wasted(); } catch (e) {} } toast('Hit by a train.', 3); }
  function lights() { var cam = [CAM.x, CAM.y, CAM.z], L = []; Object.keys(SEGM).forEach(function (k) { var S0 = SEGM[k]; if (Math.abs(S0.x - cam[0]) > 120 || Math.abs(S0.z - cam[2]) > 120) return; S0.lamps.forEach(function (q) { L.push(q); }); }); Object.keys(STM).forEach(function (k) { STM[k].lamps.forEach(function (q) { if (Math.abs(q.y - cam[1]) < 14) L.push(q); }); });
    L.forEach(function (q) { q.d = dist2(q.x, q.z, cam[0], cam[2]) + (q.y - cam[1]) * (q.y - cam[1]); }); L.sort(function (a, b) { return a.d - b.d; }); G.dynLights = (G.dynLights || []).filter(function (q) { return !q.sub307; }); L.slice(0, 7).forEach(function (q) { G.dynLights.push({ sub307: 1, x: q.x, y: q.y, z: q.z, r: 10, c: [1, 0.62, 0.25], k: 0.8, d: q.d }); }); }
  /* ================= drawing ================= */
  function visMode() { if (!R || !SUB.ug) return 'surf'; var q = inVol(CAM.x, CAM.z, CAM.y); if (!q) return SUB.ride ? 'deep' : 'surf'; if (q.k === 4 && q.w > q.E.L + 0.5) return 'stair'; return 'deep'; }
  var VM = 'surf';
  var dwl = worldLook; worldLook = function () { var L = dwl.apply(this, arguments); SUB.surfLook = L; if (VM === 'deep' && !G.interior) { L = Object.assign({}, L); L.dl = 0.04; L.amb = [0.2, 0.15, 0.1]; L.fog = [0.035, 0.022, 0.012]; L.fogR = [24, 170]; } return L; };
  var dsk = drawSky; drawSky = function () { VM = G.interior ? 'surf' : visMode(); SUB.vis = VM; if (VM === 'deep') return; return dsk.apply(this, arguments); };
  var dw = drawWorld; drawWorld = function (look) { if (G.interior || !R) return dw.apply(this, arguments);
    if (VM !== 'deep') { var r = dw.apply(this, arguments); try { var PV = pavMesh(); R3.draw(PV.m, ATT); R3.draw(PV.g, ATT, { lit: false }); R3.draw(PV.d, ATT, { lit: false }); } catch (e) { if (!SUB.err2) { SUB.err2 = 1; console.error(e); } }
      if (VM !== 'stair') return r; R3.clearDepth(); }
    try { under(look, VM === 'stair'); } catch (e) { if (!SUB.err3) { SUB.err3 = 1; console.error(e); } } };
  function under(look, stair) { var cam = R3.cam.eye, Ls = (G.dynLights || []).filter(function (q) { return q.sub307; });
    R3.scene({ fog: stair ? [0.035, 0.022, 0.012] : look.fog, fogR: stair ? [24, 170] : look.fogR, amb: [0.2, 0.15, 0.1], lights: Ls.slice(0, NL), torch: G.headlight || { p: [0, -999, 0], d: [0, -1, 0], c: [0, 0, 0] }, t: G.t, hue: 0, warp: 0, meat: 0, neg: 0 });
    var pr = proj(cam[0], cam[2]), nK = Math.ceil(R.LEN / SEG);
    if (pr) { var k0 = Math.floor(pr.s / SEG); for (var d = -3; d <= 3; d++) { var k = ((k0 + d) % nK + nK) % nK, S0 = segMesh(k); if (S0.m) R3.draw(S0.m, ATT); if (S0.g) R3.draw(S0.g, ATT, { lit: false }); } }
    var nearS = null, nd = 1e18; R.ST.forEach(function (st) { var dd = dist2(cam[0], cam[2], st.F.o[0], st.F.o[1]); if (dd < nd) { nd = dd; nearS = st; } if (dd > 260 * 260) return; var M0 = stMesh(st); R3.draw(M0.m, ATT); R3.draw(M0.g, ATT, { lit: false });
      if (dd < 100 * 100) { drawCrowd(st, cam); if (!stair) st.E.forEach(function (E) { if (E.dayQ) dayQuad(E); }); gates(st); } });
    if (nearS && nd < 100 * 100) { if (G.t > brdT || brdSt !== nearS) { brdT = G.t + 0.5; brdSt = nearS; try { board(nearS); } catch (e) {} } if (BRD && BRD.tex) R3.draw(boardQuads(nearS), BRD.tex, { lit: false }); }
    if (!CARM) { CARM = { mid: carMesh(0), end: carMesh(1) }; LEAF = leafMesh(); }
    TR.forEach(function (T) { var c = carPos(T, 1); if (dist2(c.x, c.z, cam[0], cam[2]) > 300 * 300) return; drawTrain(T, cam); });
    if (pr) Object.keys(SEGM).forEach(function (k) { var dk = Math.abs(dS(+k * SEG, pr.s)); if (dk > SEG * 8) { var S0 = SEGM[k]; try { if (S0.m) S0.m.free(); if (S0.g) S0.g.free(); } catch (e) {} delete SEGM[k]; } }); }
  var DAYM = {}; function dayQuad(E) { var key = E.cx + ',' + E.cz, m = DAYM[key]; if (!m) { m = new R3.Mesh(); var q = E.dayQ; m.quad(q[0], q[1], q[2], q[3], UV1, TL('white'), [0.5, 0.5, 0.5], [0, 1, 0], 0); m = DAYM[key] = m.upload(); } var L = SUB.surfLook || {}, f = L.fog || [0.6, 0.6, 0.7]; R3.draw(m, ATT, { lit: false, tint: [Math.min(1, f[0] + 0.05), Math.min(1, f[1] + 0.05), Math.min(1, f[2] + 0.05)] }); }
  // the gate paddles: open as you walk up to them
  var PADM = null, GOPEN = {};
  function gates(st) { if (!PADM) { var m = new R3.Mesh(); boxC(m, -0.04, 0, 0, 0.04, 0.5, 0.62, '#c4121c'); PADM = m.upload(); } var who = P.state === 'car' && P.veh ? P.veh : P, l = toL(st.F, who.x, who.z), close = Math.abs(who.y - st.Yc) < 1.5 && Math.abs(l[0] - GA) < 2.6;
    GATES.forEach(function (gu, i) { var key = st.id + i, o = GOPEN[key] || 0, want = close && Math.abs(l[1] - gu) < 1.0 ? 1 : 0; o += (want - o) * 0.25; GOPEN[key] = o; [-1, 1].forEach(function (sd) { var base = FP(st.F, GA, gu + sd * 0.65, st.Yc + 0.45), yaw = Math.atan2(-sd * st.F.U[0], -sd * st.F.U[1]) + sd * o * 1.45; R3.draw(PADM, ATT, { m: MD(base[0], base[1], base[2], yaw, 0, 0) }); }); }); }
  /* ================= uses ================= */
  var nu = nearestUse; nearestUse = function () { if (!R || !SUB.ug) return nu.apply(this, arguments); if (SUB.ride || P.state !== 'foot') return null; var st = SUB.st; if (!st || !STM[st.id]) return null; var L = [];
    [1, -1].forEach(function (sd) { var mp = st['map' + sd]; if (mp && Math.abs(P.y - (st.Y + PLH)) < 1) L.push({ x: mp[0], z: mp[2], r: 1.8, label: 'SUBWAY MAP: SKIP TO A STATION', fn: function () { skipMenu(st); } }); });
    if (st.mapC && Math.abs(P.y - st.Yc) < 1) L.push({ x: st.mapC[0], z: st.mapC[2], r: 2.0, label: 'SUBWAY MAP: SKIP TO A STATION', fn: function () { skipMenu(st); } });
    if (st.kiosk && Math.abs(P.y - st.Yc) < 1) L.push({ x: st.kiosk[0], z: st.kiosk[2], r: 1.8, label: 'CUM COLA ($3)', fn: function () { KIT.confirm({ title: 'Cum Cola', sub: 'Ice cold. Puts some life back in you.', price: 3, have: Math.floor(SV.money), unit: '$', yes: function () { if (SV.money < 3) { toast('Not enough money.'); KIT.closeMenu(); return; } money(-3); P.hp = Math.min(SV.maxHp, P.hp + 40); sfx.play('coin'); persist(); KIT.closeMenu(); toast('Ahh.'); }, no: KIT.closeMenu }); } });
    var l = toL(st.F, P.x, P.z);
    TR.forEach(function (T) { if (T.at !== st || T.stop < 1.5 || T.door < 0.6) return; var sd = T.u > 0 ? 1 : -1; if (Math.sign(l[1]) !== sd || Math.abs(l[1]) > PLIN + 3.5 || Math.abs(l[0]) > STL - 6 || P.y < st.Y + PLH - 0.3 || P.y > st.Y + PLH + 0.5) return; L.push({ x: P.x, z: P.z, r: 9, label: 'GET ON THE TRAIN (TO ' + nextStop({ s: st.s, dir: T.dir }).st.n.toUpperCase() + ')', fn: function () { boardT(T); } }); });
    var best = null, bd = 1e9; L.forEach(function (u) { var d = dist2(P.x, P.z, u.x, u.z); if (d < u.r * u.r && d < bd) { bd = d; best = u; } }); return best; };
  var sws = stepWorldStuff; stepWorldStuff = function (dt) { var r = sws.apply(this, arguments); if (SUB.ug && !G.interior) G.carUse = null; return r; };
  if (typeof spawnPeds === 'function') { var sp0 = spawnPeds; spawnPeds = function () { if (SUB.ug && VM === 'deep') return; return sp0.apply(this, arguments); }; }
  if (typeof spawnTraffic === 'function') { var st0 = spawnTraffic; spawnTraffic = function () { if (SUB.ug && VM === 'deep') return; return st0.apply(this, arguments); }; }
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); try { build(); addTiles(); ALLE.forEach(function (E) { var c = EP(E, E.door + 1.2, 0); G.uses.push({ x: c[0], z: c[1], r: 0, label: 'CUM CITY SUBWAY: ' + E.st.n.toUpperCase(), blip: 'subway', icon: 'S', fn: function () {} }); }); } catch (e) { console.error(e); } return r; };
  if (typeof BLIPS !== 'undefined') BLIPS.subway = '#ffb040';
  var sf = stepFun; stepFun = function (dt) { sf.apply(this, arguments); try { step(dt); } catch (e) { if (!SUB.err) { SUB.err = 1; console.error(e); } } };
  if (typeof respawn === 'function') { var rs = respawn; respawn = function () { SUB.ug = 0; SUB.ride = null; LAST = null; return rs.apply(this, arguments); }; }
  var dh = drawHud; drawHud = function () { var r = dh.apply(this, arguments); try { if (SUB.ride && G.mode === 'play') { var c = KIT.ctx, W = KIT.W, T = SUB.ride.T, nx = T.at && T.stop > 0 ? T.at : T.next || nextStop(T).st; c.save(); c.fillStyle = 'rgba(7,4,5,0.8)'; c.fillRect(W / 2 - 110, 50, 220, 30); c.fillStyle = '#ffb040'; c.font = 'bold 10px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillText(T.at && T.stop > 0 ? 'THIS STOP' : 'NEXT STOP', W / 2, 62); c.fillStyle = '#f1e7d0'; c.font = 'bold 12px "Archivo Narrow", sans-serif'; c.fillText((nx ? nx.n : '').toUpperCase(), W / 2, 76); c.restore(); } } catch (e) {} return r; };
})();
