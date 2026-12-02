/* ---------- update 230 (his ask: "a vehicles overhaul ... no flat sheets of textures anywhere, excellent car models ...
   the boat and the buggy and the motorbike need a complete new model ... maybe some more cars, all of them should look
   good with the upgrades they get in the auto shop ... xbox 360 levels of detail"):
   - EVERY CAR IS REBUILT. The body is one smooth skin: a fine run of cross-sections from the nose to the tail, each a
     smooth curve (sill, a door that swells out, the shoulder crease, the window line, the roof), smoothly blended along the
     car, with smooth shading (no flat facets). The wheel arches are real openings with dark liners and a lip round them.
     The glass is its own tinted layer with black rubber round it, pillars in body colour or black, and a proper
     windscreen, side windows and rear screen. Panel gaps are cut in: the doors, the bonnet and the boot.
   - The details are modelled, not painted on: headlamp units (a chrome housing, a clear lens, projector bulbs and a
     light strip), a grille with real slats, a full front bumper with air intakes, fog lamps and the plate on it, a rear
     bumper with a diffuser and twin exhausts, tail lamps with bright light bars, a third brake light, wing mirrors on
     stalks, door handles, a fuel cap, wipers, a shark-fin aerial, indicator repeaters.
   - NEW WHEELS: a rounded tyre with tread blocks and a sidewall, a deep rim with spokes, a centre cap, a brake disc
     behind and a caliper that stays put while the wheel turns. Seven rim designs to choose from at Cream Customs.
   - The police car (light bar with red and blue domes, push bar, white side stripe), the Cum Cab (lit roof sign and a
     chequered band), the ambulance (light bar, red band), the ice cream van (giant cone, serving hatch), the hearse
     (landau bars, curtains), the limo (chrome strip), the lorry (chassis, fuel tanks, exhaust stack, mud flaps) each
     get their own parts on the new body.
   - BRAND NEW MODELS: the Sand Sperm buggy (tube chassis and roll cage, bucket seats, steering wheel, a rear engine with
     air filters and exhausts, a light bar, a spare wheel, knobbly tyres on beadlock rims), the Spunk Rocket motorbike
     (sports fairing with twin headlamps and a screen, tank, seat, tail with lamp, forks, a swingarm, the engine, an
     exhaust, clip-on bars and mirrors, cast wheels with discs), the Pedal Load BMX, the Zippy e-scooter, the Cumhead
     Kart, the Seaman speedboat (deep-V hull with a stripe, white deck, cockpit with seats, dash, wheel and wrap-round
     screen, chrome rails, twin outboards) and the Rubber Johnny dinghy (inflatable tubes with lifelines, floor, thwart,
     outboard with tiller). In the open ones you can see who is driving.
   - The driver's door that swings open is cut from the new body (same curves, window, trimmed inside, handle).
   - Every colour of a model shares one build, and beyond 30m a light version is drawn, so the town keeps its speed.
   - FOUR NEW CARS: the Spunk Ranger (a big 4x4), the Load Bearer (a pickup with an open bed), the Creamline Coupe (a
     classic two-door) and the Cumborghini Jizzarro (a supercar). They drive about town (the supercar rarely) and Cum
     Motors sells them.
   - Cream Customs' new parts are drawn by the same module: rims and rim colours, window tint, body kits (splitter,
     skirts, diffuser, canards, wider arches), bonnets (scoop, vents, carbon), exhausts (twin, quad, side pipes), roof
     (rack, light bar, scoop), suspension (lowered, slammed, lifted), headlight colour, and new spoilers (lip, wing,
     big wing, ducktail), all fitted to each car's own shape.
   ---------- */
(function () {
  if (!window.R3 || !R3.ok) return;
  var TW = null; function tw() { return TW || (TW = TL('white')); }
  function nrm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; }
  function sst(a, b, x) { var t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function col(h, k) { return C(h, k); }
  function V(m, p, n, c, g) { m.v(p, 0.5, 0.5, tw(), c, n, g || 0); }
  function T3(m, a, b, c, na, nb, nc, cc, g) { V(m, a, na, cc, g); V(m, b, nb, cc, g); V(m, c, nc, cc, g); }
  function Q4(m, a, b, c, d, na, nb, nc, nd, cc, g) { T3(m, a, b, c, na, nb, nc, cc, g); T3(m, a, c, d, na, nc, nd, cc, g); }
  function Q4f(m, a, b, c, d, cc, g, flip) { var n = nrm(cross(sub(b, a), sub(d, a))); if (flip) n = [-n[0], -n[1], -n[2]]; Q4(m, a, b, c, d, n, n, n, n, cc, g); }
  /* an ellipsoid (rotated by yaw/pitch), with glow */
  function ellG(m, cx, cy, cz, rx, ry, rz, hex, g, seg, rings, o) { o = o || {}; seg = seg || 12; rings = rings || 7; var c = col(hex, o.k), b0 = o.b0 || 0, b1 = o.b1 || Math.PI, ya = o.yaw || 0, pa = o.pitch || 0, cyw = Math.cos(ya), syw = Math.sin(ya), cp = Math.cos(pa), sp = Math.sin(pa);
    function R(v) { var x = v[0], y = v[1] * cp - v[2] * sp, z = v[1] * sp + v[2] * cp; return [x * cyw + z * syw, y, -x * syw + z * cyw]; }
    function P(a, b) { var n = [Math.sin(a) * Math.sin(b), Math.cos(b), Math.cos(a) * Math.sin(b)], p = R([n[0] * rx, n[1] * ry, n[2] * rz]); return { p: [cx + p[0], cy + p[1], cz + p[2]], n: nrm(R([n[0] / rx, n[1] / ry, n[2] / rz])) }; }
    for (var r = 0; r < rings; r++) for (var i = 0; i < seg; i++) { var ba = b0 + (b1 - b0) * r / rings, bb = b0 + (b1 - b0) * (r + 1) / rings, aa = i / seg * 6.2832, ab = (i + 1) / seg * 6.2832, q = [P(aa, ba), P(ab, ba), P(ab, bb), P(aa, bb)]; Q4(m, q[0].p, q[1].p, q[2].p, q[3].p, q[0].n, q[1].n, q[2].n, q[3].n, c, g); } }
  /* a tube between two points (tapered), with glow and caps */
  function tubG(m, a, b, ra, rb, hex, g, seg, o) { o = o || {}; seg = seg || 10; var c = col(hex, o.k), d = nrm(sub(b, a)), h = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], p = nrm(cross(d, h)), q = cross(d, p);
    function P(t, an, r) { var n = [p[0] * Math.cos(an) + q[0] * Math.sin(an), p[1] * Math.cos(an) + q[1] * Math.sin(an), p[2] * Math.cos(an) + q[2] * Math.sin(an)]; return { p: [a[0] + (b[0] - a[0]) * t + n[0] * r, a[1] + (b[1] - a[1]) * t + n[1] * r, a[2] + (b[2] - a[2]) * t + n[2] * r], n: n }; }
    for (var i = 0; i < seg; i++) { var a0 = i / seg * 6.2832, a1 = (i + 1) / seg * 6.2832, v = [P(0, a0, ra), P(0, a1, ra), P(1, a1, rb), P(1, a0, rb)]; Q4(m, v[0].p, v[1].p, v[2].p, v[3].p, v[0].n, v[1].n, v[2].n, v[3].n, c, g);
      if (o.cap && rb > 0) T3(m, b, v[3].p, v[2].p, d, d, d, c, g); if (o.cap0 && ra > 0) { var nd = [-d[0], -d[1], -d[2]]; T3(m, a, v[1].p, v[0].p, nd, nd, nd, c, g); } } }
  /* a tube along a path of points */
  function pipe(m, pts, r, hex, g, seg) { for (var i = 0; i < pts.length - 1; i++) tubG(m, pts[i], pts[i + 1], r, r, hex, g, seg || 8, { cap0: i === 0, cap: i === pts.length - 2 }); for (var j = 1; j < pts.length - 1; j++) ellG(m, pts[j][0], pts[j][1], pts[j][2], r, r, r, hex, g, seg || 8, 4); }
  /* a box with its edges bevelled (r) */
  function bbox(m, x0, y0, z0, x1, y1, z1, r, hex, g) { r = Math.min(r, (x1 - x0) / 2.2, (y1 - y0) / 2.2, (z1 - z0) / 2.2); var c = col(hex);
    var cx = [x0 + r, x1 - r], cy = [y0 + r, y1 - r], cz = [z0 + r, z1 - r];
    function F(a, b, cc, d, n) { Q4(m, a, b, cc, d, n, n, n, n, c, g); }
    F([cx[0], cy[0], z1], [cx[1], cy[0], z1], [cx[1], cy[1], z1], [cx[0], cy[1], z1], [0, 0, 1]); F([cx[1], cy[0], z0], [cx[0], cy[0], z0], [cx[0], cy[1], z0], [cx[1], cy[1], z0], [0, 0, -1]);
    F([x1, cy[0], cz[1]], [x1, cy[0], cz[0]], [x1, cy[1], cz[0]], [x1, cy[1], cz[1]], [1, 0, 0]); F([x0, cy[0], cz[0]], [x0, cy[0], cz[1]], [x0, cy[1], cz[1]], [x0, cy[1], cz[0]], [-1, 0, 0]);
    F([cx[0], y1, cz[1]], [cx[1], y1, cz[1]], [cx[1], y1, cz[0]], [cx[0], y1, cz[0]], [0, 1, 0]); F([cx[0], y0, cz[0]], [cx[1], y0, cz[0]], [cx[1], y0, cz[1]], [cx[0], y0, cz[1]], [0, -1, 0]);
    // the bevels: edges as quarter-round strips (two steps), corners as small patches
    var E = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    function pt(s, sx, sy, sz, a, b) { var p = [0, 0, 0], n = [0, 0, 0]; return p; }
    for (var ax = 0; ax < 3; ax++) { // edges running along axis ax
      var o1 = (ax + 1) % 3, o2 = (ax + 2) % 3, lo = [cx, cy, cz][ax];
      [-1, 1].forEach(function (s1) { [-1, 1].forEach(function (s2) { for (var k = 0; k < 2; k++) { var a0 = k / 2 * Math.PI / 2, a1 = (k + 1) / 2 * Math.PI / 2;
        function P(t, an) { var p = [0, 0, 0], n = [0, 0, 0]; p[ax] = lo[t]; var c1 = [cx, cy, cz][o1][s1 > 0 ? 1 : 0], c2 = [cx, cy, cz][o2][s2 > 0 ? 1 : 0]; n[o1] = s1 * Math.cos(an); n[o2] = s2 * Math.sin(an); p[o1] = c1 + n[o1] * r; p[o2] = c2 + n[o2] * r; return { p: p, n: n }; }
        var A = P(0, a0), B = P(1, a0), Cc = P(1, a1), D = P(0, a1); Q4(m, A.p, B.p, Cc.p, D.p, A.n, B.n, Cc.n, D.n, c, g); } }); }); }
    [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sy) { [-1, 1].forEach(function (sz) { var o = [cx[sx > 0 ? 1 : 0], cy[sy > 0 ? 1 : 0], cz[sz > 0 ? 1 : 0]], n = nrm([sx, sy, sz]);
      T3(m, [o[0] + sx * r, o[1], o[2]], [o[0], o[1] + sy * r, o[2]], [o[0], o[1], o[2] + sz * r], [sx, 0, 0], [0, sy, 0], [0, 0, sz], c, g); }); }); }); }
  /* a profile swept along a path: path(t) -> { o: point, u: side vector, v: up vector, su, sv } */
  function sweep(m, prof, path, nt, hex, g, caps) { var c = Array.isArray(hex) ? hex : col(hex), n2 = prof.length, R = [];
    for (var i = 0; i <= nt; i++) { var f = path(i / nt), row = []; for (var j = 0; j < n2; j++) { var a = prof[j], pa = prof[(j - 1 + n2) % n2], pb = prof[(j + 1) % n2], tx = (pb[0] - pa[0]) * (f.su || 1), ty = (pb[1] - pa[1]) * (f.sv || 1), nx = ty, ny = -tx;
        row.push({ p: [f.o[0] + f.u[0] * a[0] * (f.su || 1) + f.v[0] * a[1] * (f.sv || 1), f.o[1] + f.u[1] * a[0] * (f.su || 1) + f.v[1] * a[1] * (f.sv || 1), f.o[2] + f.u[2] * a[0] * (f.su || 1) + f.v[2] * a[1] * (f.sv || 1)], n: nrm([f.u[0] * nx + f.v[0] * ny, f.u[1] * nx + f.v[1] * ny, f.u[2] * nx + f.v[2] * ny]) }); } R.push(row); }
    for (var i2 = 0; i2 < nt; i2++) for (var j2 = 0; j2 < n2; j2++) { var A = R[i2][j2], B = R[i2 + 1][j2], Cc = R[i2 + 1][(j2 + 1) % n2], D = R[i2][(j2 + 1) % n2]; Q4(m, A.p, B.p, Cc.p, D.p, A.n, B.n, Cc.n, D.n, c, g); }
    if (caps) [0, nt].forEach(function (i3) { var row = R[i3], ce = [0, 0, 0]; row.forEach(function (q) { ce[0] += q.p[0] / n2; ce[1] += q.p[1] / n2; ce[2] += q.p[2] / n2; }); var nn = nrm(sub(row[0].p, R[i3 === 0 ? 1 : nt - 1][0].p));
      for (var j3 = 0; j3 < n2; j3++) T3(m, ce, row[j3].p, row[(j3 + 1) % n2].p, nn, nn, nn, c, g); }); }
  function rrect(w, h, r, n) { n = n || 3; var P = [], cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]]; cs.forEach(function (q) { for (var k = 0; k <= n; k++) { var a = (q[2] + k / n) * Math.PI / 2; P.push([q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r]); } }); return P; }
  function circ(r, n) { var P = []; for (var k = 0; k < n; k++) { var a = k / n * 6.2832; P.push([Math.cos(a) * r, Math.sin(a) * r]); } return P; }
  /* a straight sweep along z (pods, noses, seats): f(t) -> { x, y, w, h } at z = z0..z1 */
  function pod(m, prof, z0, z1, f, nt, hex, g, caps) { sweep(m, prof, function (t) { var q = f(t); return { o: [q.x || 0, q.y, lerp(z0, z1, t)], u: [1, 0, 0], v: [0, 1, 0], su: q.w, sv: q.h }; }, nt, hex, g, caps); }
  /* along x (bumpers): f(t) -> { y, z, w, h } at x = x0..x1 */
  function barX(m, prof, x0, x1, f, nt, hex, g, caps) { sweep(m, prof, function (t) { var q = f(t); return { o: [lerp(x0, x1, t), q.y, q.z], u: [0, 0, 1], v: [0, 1, 0], su: q.w, sv: q.h }; }, nt, hex, g, caps); }
  /* ===================== THE WHEELS ===================== */
  var WH = {};
  var RIMS = [['Stock', 0], ['Five Spoke', 1800], ['Mesh', 2400], ['Turbine', 2200], ['Deep Dish', 2800], ['Split Spoke', 2600], ['Steelie', 900]];
  var RIMC = [['Silver', 0, '#c8ccd4'], ['Black', 600, '#1a1a1e'], ['Gold', 900, '#d8a830'], ['Red', 700, '#c4121c'], ['Cream', 700, '#f1e7d0'], ['Chrome', 1200, '#eef2f8']];
  function wheel230(r, w, style, rim, kind) { var key = [r, w, style, rim, kind].join(':'); if (WH[key]) return WH[key]; var m = new R3.Mesh(), tyre = '#17161a', side = '#1f1e22', hw = w / 2, off = kind === 'off', bike = kind === 'bike';
    // the tyre: a rounded section swept round the axle (x), with tread blocks
    var sec = [], NS = 10; for (var k = 0; k <= NS; k++) { var a = -Math.PI / 2 + k / NS * Math.PI, bulge = bike ? 1 : 0.85; sec.push([Math.sin(a) * hw, r - (bike ? w * 0.5 : 0.07) + Math.cos(a) * (bike ? w * 0.5 : 0.07) * bulge]); }
    var inner = r * (bike ? 0.78 : off ? 0.66 : 0.72); sec.unshift([-hw * 0.92, inner]); sec.push([hw * 0.92, inner]);
    var NR = bike ? 28 : 32, rows = []; for (var i = 0; i <= NR; i++) { var an = i / NR * 6.2832, ca = Math.cos(an), sa = Math.sin(an); rows.push(sec.map(function (q, j) { var y = q[1]; return { p: [q[0], sa * y, ca * y], n: nrm([q[0] / hw * 0.8, sa * (j === 0 || j === sec.length - 1 ? 0.2 : 1), ca * (j === 0 || j === sec.length - 1 ? 0.2 : 1)]) }; })); }
    for (var i2 = 0; i2 < NR; i2++) for (var j2 = 0; j2 < sec.length - 1; j2++) { var A = rows[i2][j2], B = rows[i2 + 1][j2], Cc = rows[i2 + 1][j2 + 1], D = rows[i2][j2 + 1], tread = j2 > 2 && j2 < sec.length - 4; Q4(m, A.p, B.p, Cc.p, D.p, A.n, B.n, Cc.n, D.n, col(tread ? tyre : side)); }
    // tread blocks
    var NB = off ? 18 : bike ? 0 : 24; for (var b = 0; b < NB; b++) { var a0 = (b + 0.15) / NB * 6.2832, a1 = (b + 0.75) / NB * 6.2832, rr = r + (off ? 0.035 : 0.006), x0 = off ? (b % 2 ? -hw * 0.95 : -hw * 0.1) : -hw * 0.7, x1 = off ? (b % 2 ? hw * 0.1 : hw * 0.95) : hw * 0.7, d = off ? 0.035 : 0.006;
      var p = function (x, an, rad) { return [x, Math.sin(an) * rad, Math.cos(an) * rad]; }; var nO = [0, Math.sin((a0 + a1) / 2), Math.cos((a0 + a1) / 2)];
      Q4(m, p(x0, a0, rr), p(x1, a0, rr), p(x1, a1, rr), p(x0, a1, rr), nO, nO, nO, nO, col('#121114')); if (off) { Q4f(m, p(x0, a0, rr - d), p(x1, a0, rr - d), p(x1, a0, rr), p(x0, a0, rr), col('#121114')); Q4f(m, p(x1, a1, rr - d), p(x0, a1, rr - d), p(x0, a1, rr), p(x1, a1, rr), col('#121114')); } }
    if (!off && !bike) for (var gq = 0; gq < 3; gq++) { var gx = (gq - 1) * hw * 0.42; for (var i3 = 0; i3 < NR; i3++) { var an0 = i3 / NR * 6.2832, an1 = (i3 + 1) / NR * 6.2832, rg = r + 0.0075; Q4(m, [gx - 0.008, Math.sin(an0) * rg, Math.cos(an0) * rg], [gx + 0.008, Math.sin(an0) * rg, Math.cos(an0) * rg], [gx + 0.008, Math.sin(an1) * rg, Math.cos(an1) * rg], [gx - 0.008, Math.sin(an1) * rg, Math.cos(an1) * rg], [0, Math.sin(an0), Math.cos(an0)], [0, Math.sin(an0), Math.cos(an0)], [0, Math.sin(an1), Math.cos(an1)], [0, Math.sin(an1), Math.cos(an1)], col('#08080a')); } }
    // the rim, both faces
    var rc = RIMC[rim] ? RIMC[rim][2] : '#c8ccd4', RR = inner * 0.98, dark = '#2a2a30';
    [-1, 1].forEach(function (s) { var xo = s * hw * 0.78, xi = s * hw * (style === 4 ? 0.15 : 0.45);
      tubG(m, [xo, 0, 0], [xo + s * 0.012, 0, 0], RR, RR * 0.93, rc, 0, 28); // the lip
      if (style !== 7) tubG(m, [xi, 0, 0], [xo, 0, 0], RR * 0.9, RR * 0.93, '#3a3a40', 0, 24); // the barrel (dish)
      if (style !== 7) tubG(m, [xi - s * 0.03, 0, 0], [xi - s * 0.032, 0, 0], RR * 0.82, RR * 0.82, '#5a5a62', 0, 20, { cap: 1 }); // the brake disc behind
      var face = xi + s * 0.004, n0 = [s, 0, 0];
      function spoke(a, wdt, len0, len1, rcol, z0) { var ca = Math.cos(a), sa = Math.sin(a), px = -sa, pz = ca; var p0 = [face + s * (z0 || 0.02), sa * len0 + px * 0 , ca * len0], c0 = function (rad, wd, x) { return [x, sa * rad + Math.sin(a + Math.PI / 2) * wd, ca * rad + Math.cos(a + Math.PI / 2) * wd]; };
        var xA = face + s * 0.03, xB = face + s * 0.012; bboxR(m, c0(len0, wdt, xA), c0(len0, -wdt, xA), c0(len1, -wdt * 0.8, xB), c0(len1, wdt * 0.8, xB), s * 0.018, rcol || rc); }
      var n = 5, sp = function () {};
      if (style === 0 || style === 1) { for (var k1 = 0; k1 < 5; k1++) spoke(k1 / 5 * 6.2832, RR * (style ? 0.11 : 0.13), RR * 0.2, RR * 0.9); }
      else if (style === 2) { for (var k2 = 0; k2 < 10; k2++) { spoke(k2 / 10 * 6.2832 + 0.25, RR * 0.035, RR * 0.2, RR * 0.9); spoke(k2 / 10 * 6.2832 - 0.25, RR * 0.035, RR * 0.2, RR * 0.9); } }
      else if (style === 3) { for (var k3 = 0; k3 < 12; k3++) { spoke(k3 / 12 * 6.2832, RR * 0.06, RR * 0.25, RR * 0.6); spoke(k3 / 12 * 6.2832 + 0.2, RR * 0.05, RR * 0.6, RR * 0.9); } }
      else if (style === 4) { for (var k4 = 0; k4 < 6; k4++) spoke(k4 / 6 * 6.2832, RR * 0.06, RR * 0.22, RR * 0.62); tubG(m, [face + s * 0.02, 0, 0], [face + s * 0.024, 0, 0], RR * 0.95, RR * 0.6, rc, 0, 26); }
      else if (style === 5) { for (var k5 = 0; k5 < 5; k5++) { spoke(k5 / 5 * 6.2832 + 0.12, RR * 0.045, RR * 0.2, RR * 0.9); spoke(k5 / 5 * 6.2832 - 0.12, RR * 0.045, RR * 0.2, RR * 0.9); } }
      else if (style === 6) { tubG(m, [face, 0, 0], [face + s * 0.03, 0, 0], RR * 0.92, RR * 0.88, rc === '#c8ccd4' ? '#1e1e22' : rc, 0, 24, { cap: 1 }); for (var k6 = 0; k6 < 6; k6++) { var a6 = k6 / 6 * 6.2832; tubG(m, [face + s * 0.031, Math.sin(a6) * RR * 0.6, Math.cos(a6) * RR * 0.6], [face + s * 0.032, Math.sin(a6) * RR * 0.6, Math.cos(a6) * RR * 0.6], RR * 0.12, RR * 0.12, '#0a0a0c', 0, 10, { cap: 1 }); } }
      if (bike && style !== 7) { for (var k7 = 0; k7 < 3; k7++) spoke(k7 / 3 * 6.2832, RR * 0.07, RR * 0.2, RR * 0.95); }
      if (style === 7) { for (var kw = 0; kw < 18; kw++) { var aw = kw / 18 * 6.2832, ao = aw + (kw % 2 ? 0.35 : -0.35); tubG(m, [s * 0.012, Math.sin(ao) * 0.03, Math.cos(ao) * 0.03], [xo * 0.6, Math.sin(aw) * RR * 0.92, Math.cos(aw) * RR * 0.92], 0.0035, 0.0035, '#d8dde6', 0, 3); } }
      if (off) { for (var k8 = 0; k8 < 12; k8++) { var a8 = k8 / 12 * 6.2832; tubG(m, [xo + s * 0.012, Math.sin(a8) * RR * 0.95, Math.cos(a8) * RR * 0.95], [xo + s * 0.028, Math.sin(a8) * RR * 0.95, Math.cos(a8) * RR * 0.95], 0.012, 0.012, '#d8dce4', 0, 6, { cap: 1 }); } tubG(m, [xo, 0, 0], [xo + s * 0.016, 0, 0], RR * 1.02, RR * 0.96, '#1a1a1e', 0, 28); }
      tubG(m, [face + s * 0.02, 0, 0], [face + s * 0.05, 0, 0], RR * 0.2, RR * 0.14, rc, 0, 14, { cap: 1 }); // the hub
      tubG(m, [face + s * 0.05, 0, 0], [face + s * 0.058, 0, 0], RR * 0.12, RR * 0.1, '#c4121c', 0.15, 12, { cap: 1 }); // the centre cap
      for (var k9 = 0; k9 < 5; k9++) { var a9 = k9 / 5 * 6.2832; tubG(m, [face + s * 0.045, Math.sin(a9) * RR * 0.16, Math.cos(a9) * RR * 0.16], [face + s * 0.056, Math.sin(a9) * RR * 0.16, Math.cos(a9) * RR * 0.16], 0.009, 0.007, '#e8ecf2', 0, 5, { cap: 1 }); } });
    return (WH[key] = m.upload()); }
  function bboxR(m, a, b, c, d, th, hex) { var n = nrm(cross(sub(b, a), sub(d, a))), o = [th, 0, 0], col0 = col(hex), cd = col(hex, 0.75);
    var a2 = [a[0] - th, a[1], a[2]], b2 = [b[0] - th, b[1], b[2]], c2 = [c[0] - th, c[1], c[2]], d2 = [d[0] - th, d[1], d[2]];
    Q4(m, a, b, c, d, [Math.sign(th), 0, 0], [Math.sign(th), 0, 0], [Math.sign(th), 0, 0], [Math.sign(th), 0, 0], col0); Q4f(m, a2, a, d, d2, cd); Q4f(m, b, b2, c2, c, cd); Q4f(m, a, a2, b2, b, cd); Q4f(m, d2, d, c, c2, cd); }
  var CAL = {}; function caliper(r, w) { var key = r + ':' + w; if (CAL[key]) return CAL[key]; var m = new R3.Mesh(); [-1, 1].forEach(function (s) { var x = s * w * 0.18; bbox(m, Math.min(x, x + s * 0.06), r * 0.28, -r * 0.42, Math.max(x, x + s * 0.06), r * 0.62, -r * 0.08, 0.02, '#c4121c'); }); return (CAL[key] = m.upload()); }
  var LW = {}; function lowWheel(r, w) { var key = r + ':' + w; if (LW[key]) return LW[key]; var m = new R3.Mesh(); tubG(m, [-w / 2, 0, 0], [w / 2, 0, 0], r, r, '#17161a', 0, 12, { cap: 1, cap0: 1 }); [-1, 1].forEach(function (s) { tubG(m, [s * w / 2, 0, 0], [s * (w / 2 + 0.004), 0, 0], r * 0.68, r * 0.68, '#a8acb4', 0, 10, { cap: 1 }); }); return (LW[key] = m.upload()); }
  window.WHEEL230 = wheel230; window.RIMS230 = RIMS; window.RIMC230 = RIMC;
  /* ===================== THE CAR BODY ===================== */
  var BODY = {}; window.BODY230 = BODY;
  function spec(type) { if (BODY[type]) return BODY[type]; var t = VT[type], lo = LOFT[t.body]; if (!lo) return null; var L = t.len / 2, Wd = t.wid / 2, H = lo.cab ? 2.65 : t.hgt, low = lo.low, belt = lo.belt;
    var S = lo.st.map(function (s) { var top = s[1] === 'H' ? H : s[1] === 'H-' ? H - 0.12 : s[1]; return { z: s[0] * L, top: top, w: s[2], k: s[3] }; });
    var wr = (_vmeshOld(type, 0) || {}).wr || 0.36, ax = [L * 0.66, -L * 0.66];
    var B = { t: t, lo: lo, L: L, Wd: Wd, H: H, low: low, belt: belt, S: S, wr: wr, ax: ax, R: wr + 0.1, tw: lo.cab ? 0.86 : t.body === 'van' || t.body === 'icecream' ? 0.9 : 0.8 };
    // the side windows run along the 'b' segments that are roof height
    var g0 = -1e9, g1 = 1e9; if (lo.glass) { g0 = lo.glass[0] * L; g1 = lo.glass[1] * L; }
    B.gl = [g0, g1]; var sz = []; for (var i = 0; i < S.length - 1; i++) if (S[i].k === 'b' && S[i].top > belt + 0.25 && S[i + 1].top > belt + 0.25) sz.push(S[i].z, S[i + 1].z);
    B.sideF = sz.length ? Math.max.apply(null, sz) : 0; B.sideB = sz.length ? Math.min.apply(null, sz) : 0; if (lo.glass) { B.sideF = Math.min(B.sideF, g1); B.sideB = Math.max(B.sideB, g0); }
    B.doors4 = B.sideF - B.sideB > 1.55 && t.body !== 'sports' && !lo.cab; B.mid = (B.sideF + B.sideB) / 2;
    return (BODY[type] = B); }
  function segOf(B, z) { var S = B.S; for (var i = 0; i < S.length - 1; i++) if (z <= S[i].z + 1e-6 && z >= S[i + 1].z - 1e-6) return i; return z > S[0].z ? 0 : S.length - 2; }
  function prm(B, z, key) { var S = B.S, i = segOf(B, z), a = S[i], b = S[i + 1], t = (a.z - z) / ((a.z - b.z) || 1), p0 = (S[i - 1] || a)[key], p3 = (S[i + 2] || b)[key], t2 = t * t, t3 = t2 * t;
    var v = 0.5 * (2 * a[key] + (-p0 + b[key]) * t + (2 * p0 - 5 * a[key] + 4 * b[key] - p3) * t2 + (-p0 + 3 * a[key] - 3 * b[key] + p3) * t3); return cl(v, Math.min(a[key], b[key]), Math.max(a[key], b[key])); }
  function archY(B, z) { var y = 0; B.ax.forEach(function (az) { var d = Math.abs(z - az); if (d < B.R) y = Math.max(y, B.wr + Math.sqrt(B.R * B.R - d * d)); }); return y; }
  /* the cross-section at z: 15 points from the middle of the floor round to the middle of the roof (+x half) */
  function secAt(B, z) { var top = prm(B, z, 'top'), w = B.Wd * prm(B, z, 'w'), low = B.low, bl = Math.min(B.belt, top - 0.03), cf = sst(B.belt + 0.02, B.belt + 0.3, top), ya = archY(B, z), yb = Math.max(low, Math.min(ya, bl - 0.12)), wi = w - 0.34, tw = B.tw;
    var skirt = Math.min(yb + 0.11, bl - 0.1), ym = skirt + (bl - skirt) * 0.5;
    var P = [[0, low], [wi, low], [wi, yb], [w * 0.9, yb], [w * 0.975, yb + 0.035], [w * 1.0, skirt], [w * 1.012, ym], [w * 1.0, bl - 0.05], [w * 0.985, bl]];
    var Pc = [[w * 0.965, bl + 0.025], [w * tw, top - 0.08], [w * tw - 0.035, top - 0.03], [w * tw - 0.12, top], [w * tw * 0.5, top + 0.012], [0, top + 0.018]];
    var Pb = [[w * 0.975, top - 0.012], [w * 0.93, top], [w * 0.8, top + 0.006], [w * 0.55, top + 0.012], [w * 0.28, top + 0.016], [0, top + 0.018]];
    for (var k = 0; k < 6; k++) P.push([lerp(Pb[k][0], Pc[k][0], cf), lerp(Pb[k][1], Pc[k][1], cf)]);
    return { P: P, top: top, w: w, bl: bl, cf: cf, yb: yb, ya: ya }; }
  B_pt = null;
  function zSamples(B) { if (B.zs) return B.zs; var S = B.S, Z = []; for (var i = 0; i < S.length - 1; i++) { var a = S[i].z, b = S[i + 1].z, n = Math.max(2, Math.ceil((a - b) / 0.1)); for (var k = 0; k < n; k++) Z.push(a - (a - b) * k / n); } Z.push(S[S.length - 1].z); return Z; }
  function buildGrid(B) { if (B.G) return B; var Z = zSamples(B), G = Z.map(function (z) { var s = secAt(B, z); return { z: z, s: s, p: s.P.map(function (q) { return [q[0], q[1], z]; }) }; });
    var NJ = G[0].p.length; G.forEach(function (row, i) { row.n = row.p.map(function (p, j) { var a = G[Math.max(0, i - 1)].p[j], b = G[Math.min(G.length - 1, i + 1)].p[j], c = row.p[Math.max(0, j - 1)], d = row.p[Math.min(NJ - 1, j + 1)], tz = sub(b, a), ts = sub(d, c), n = nrm(cross(ts, tz));
      if (!isFinite(n[0]) || (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2])) < 0.1) n = [1, 0, 0]; if (n[0] * p[0] + n[1] * (p[1] - (B.low + B.belt) / 2) < 0) n = [-n[0], -n[1], -n[2]]; if (j === 0) n = [0, -1, 0]; if (j === NJ - 1) n = [0, 1, 0]; return n; }); });
    B.G = G; B.Z = Z; return B; }
  // a point on the skin: at z, along the section (u = 0..14), pushed out along the surface by d
  function sp(B, z, u, d) { buildGrid(B); var G = B.G, i = 0; while (i < G.length - 2 && G[i + 1].z > z) i++; var a = G[i], b = G[i + 1], t = cl((a.z - z) / ((a.z - b.z) || 1), 0, 1), j = Math.floor(cl(u, 0, 13.999)), f = u - j;
    function P(row) { return [lerp(row.p[j][0], row.p[j + 1][0], f), lerp(row.p[j][1], row.p[j + 1][1], f)]; } function N(row) { return [lerp(row.n[j][0], row.n[j + 1][0], f), lerp(row.n[j][1], row.n[j + 1][1], f), lerp(row.n[j][2], row.n[j + 1][2], f)]; }
    var pa = P(a), pb = P(b), na = N(a), nb = N(b), n = nrm([lerp(na[0], nb[0], t), lerp(na[1], nb[1], t), lerp(na[2], nb[2], t)]); d = d || 0; return { p: [lerp(pa[0], pb[0], t) + n[0] * d, lerp(pa[1], pb[1], t) + n[1] * d, z + n[2] * d], n: n }; }
  function topAt(B, z) { return secAt(B, z).top; }
  /* paint for each face of the skin (j = the strip, from the floor round to the roof) */
  function faceCol(B, j, z, hex, o) { var dk = '#0c0a0b', rub = '#141214';
    if (j <= 3) return { c: dk }; var cab = o.cab, sk = o.k;
    if (j === 8) return { c: cab ? rub : hex };
    if (j === 9) { if (cab && sk !== 'g' && z < B.gl[1] && z > B.gl[0] && z <= B.sideF + 0.02 && z >= B.sideB - 0.02) { if (B.doors4 && Math.abs(z - B.mid) < 0.06) return { c: dk }; return { c: '#16222e', glass: 1 }; } return { c: hex }; }
    if (j >= 11 && sk === 'g' && o.gl) return { c: '#16222e', glass: 1 };
    if (o.paint) { var p = o.paint(j, z); if (p) return { c: p }; } return { c: hex }; }
  function bodyCar(type, hex) { var B = buildGrid(spec(type)), t = B.t, m = new R3.Mesh(), gm = new R3.Mesh(), G = B.G, NJ = G[0].p.length, L = B.L, low = B.low, belt = B.belt, lo = B.lo;
    var paint = null; if (t.cop) paint = function (j, z) { return (j === 6 || j === 7) && Math.abs(z) < L * 0.7 ? '#f1e7d0' : null; };
    if (t.taxi) paint = function (j, z) { return j === 6 && Math.abs(z) < L * 0.62 ? (Math.floor((z + L) / 0.16) % 2 ? '#12040a' : '#ffe36a') : null; };
    if (t.amb) paint = function (j, z) { return (j === 6) && z < L * 0.3 ? '#c4121c' : null; };
    if (t.body === 'hearse') paint = function (j, z) { return j === 10 && z < -L * 0.1 ? '#1a1218' : null; };
    for (var i = 0; i < G.length - 1; i++) { var A = G[i], Bq = G[i + 1], zm = (A.z + Bq.z) / 2, si = segOf(B, zm), sk = B.S[si].k, cab = A.s.cf > 0.9 && Bq.s.cf > 0.9, glz = !lo.glass || (zm > B.gl[0] && zm < B.gl[1]);
      var bedOpen = t.body === 'pickup' && zm < B.sideB - 0.14 && zm > B.S[B.S.length - 1].z + 0.1;
      for (var j = 0; j < NJ - 1; j++) { if (bedOpen && j >= 8) continue; var fc = faceCol(B, j, zm, hex, { cab: cab, k: sk, gl: glz && Math.max(A.s.cf, Bq.s.cf) > 0.4, paint: paint }), tgt = fc.glass ? gm : m, cc = col(fc.c, fc.glass ? 1.2 : 1);
        [1, -1].forEach(function (s) { function P(r, k) { return [r.p[k][0] * s, r.p[k][1], r.p[k][2]]; } function N(r, k) { return [r.n[k][0] * s, r.n[k][1], r.n[k][2]]; }
          if (s > 0) Q4(tgt, P(A, j), P(Bq, j), P(Bq, j + 1), P(A, j + 1), N(A, j), N(Bq, j), N(Bq, j + 1), N(A, j + 1), cc); else Q4(tgt, P(A, j + 1), P(Bq, j + 1), P(Bq, j), P(A, j), N(A, j + 1), N(Bq, j + 1), N(Bq, j), N(A, j), cc); }); } }
    // the nose and the tail: closed
    [0, G.length - 1].forEach(function (i, e) { var r = G[i], n = [0, 0, e ? -1 : 1], ce = [0, (low + r.s.top) / 2, r.z]; for (var j = 0; j < NJ - 1; j++) [1, -1].forEach(function (s) { var a = [r.p[j][0] * s, r.p[j][1], r.z], b = [r.p[j + 1][0] * s, r.p[j + 1][1], r.z], cc = col(j <= 3 ? '#0c0a0b' : hex); if ((s > 0) !== !!e) T3(m, ce, a, b, n, n, n, cc); else T3(m, ce, b, a, n, n, n, cc); }); });
    details(B, m, gm, hex); return { m: m, gm: gm }; }
  /* ---------- the parts on the body ---------- */
  function details(B, m, gm, hex) { var t = B.t, L = B.L, Wd = B.Wd, low = B.low, belt = B.belt, lo = B.lo, zf = B.S[0].z, zb = B.S[B.S.length - 1].z, fs = secAt(B, zf), bs = secAt(B, zb), fw = fs.w, bw = bs.w, dk = '#0c0a0b', chrome = '#d8dde6', D = '#12040a', big = !!lo.cab || t.body === 'van' || t.body === 'icecream';
    var hl = new R3.Mesh(); B.hl = hl;
    // panel gaps: the doors, the bonnet and the boot
    function lineU(z, u0, u1) { for (var u = u0; u < u1; u += 0.5) [1, -1].forEach(function (s) { var a = sp(B, z, u, 0.004), b = sp(B, z, Math.min(u1, u + 0.5), 0.004), w = 0.007; function X(p) { return [p[0] * s, p[1], p[2]]; } var n = [a.n[0] * s, a.n[1], a.n[2]];
      Q4(m, X([a.p[0], a.p[1], a.p[2] - w]), X([a.p[0], a.p[1], a.p[2] + w]), X([b.p[0], b.p[1], b.p[2] + w]), X([b.p[0], b.p[1], b.p[2] - w]), n, n, n, n, col('#050404')); }); }
    function lineZ(u, z0, z1) { for (var z = z0; z > z1; z -= 0.1) [1, -1].forEach(function (s) { var a = sp(B, z, u, 0.004), b = sp(B, Math.max(z1, z - 0.1), u, 0.004), w = 0.007, n = [a.n[0] * s, a.n[1], a.n[2]]; function X(p, dy) { return [p[0] * s, p[1] + dy, p[2]]; }
      Q4(m, X(a.p, -w), X(a.p, w), X(b.p, w), X(b.p, -w), n, n, n, n, col('#050404')); }); }
    var wsF = B.S.filter(function (s, i) { return s.k === 'g' && i < B.S.length - 1 && B.S[i + 1].top > s.top + 0.2; })[0], wsZ = wsF ? wsF.z : L * 0.4; // where the windscreen starts
    var bootSt = null; for (var bi = B.S.length - 2; bi >= 0; bi--) if (B.S[bi].k === 'g' && B.S[bi].top > B.S[bi + 1].top + 0.1) { bootSt = B.S[bi + 1]; break; }
    if (B.sideF > B.sideB) { var df = Math.min(B.sideF + 0.22, wsZ - 0.05); lineU(df, 4.2, 10.5); if (B.doors4) { lineU(B.mid, 4.2, 10.5); lineU(B.sideB - 0.05, 4.2, 10.5); } else if (!big) lineU(B.sideB + 0.25, 4.2, 10.5); else if (!lo.cab) lineU(df - 1.0, 4.2, 10.5); B.dz = [df, B.doors4 ? B.mid : big ? df - 1.0 : B.sideB + 0.25]; }
    if (!lo.cab && t.body !== 'van' && t.body !== 'icecream') { var bz = zf - 0.06 * L; lineU(bz, 9.2, 14); lineZ(9.6, bz, wsZ + 0.08); if (bootSt) { var tz = bootSt.z + 0.06; lineU(tz, 9.2, 14); lineZ(9.6, (bootSt.z + B.S[B.S.indexOf(bootSt) - 1].z) / 2, tz); } }
    if (t.body === 'van' || t.body === 'icecream') { lineU(B.sideF - 0.9, 4.2, 9.5); lineU(B.sideF - 1.9, 4.2, 9.5); lineU(zb + 0.04, 4.5, 13.5); }
    // the wheel arch lips
    B.ax.forEach(function (az) { if (lo.cab && az < L * 0.38) return; [1, -1].forEach(function (s) { var R = B.R + 0.012, pts = []; for (var k = 0; k <= 12; k++) { var a = k / 12 * Math.PI, z = az + Math.cos(a) * R, y = B.wr + Math.sin(a) * R; if (y < low + 0.02) continue; var sc = secAt(B, z); pts.push([s * (sc.w * 1.0 + 0.012), y, z]); } if (pts.length > 1) pipe(m, pts, 0.028, t.body === 'buggy' ? hex : '#1a1618', 0, 6); }); });
    // the front bumper (wraps round the corners), the plate on it, the intakes and fog lamps
    var prof = rrect(0.25, 0.3, 0.07, 3), fby = low + 0.15, fbz = zf + 0.02;
    barX(m, prof, -fw * 1.0, fw * 1.0, function (u) { var x = (u - 0.5) * 2, wrap = Math.max(0, Math.abs(x) - 0.62) / 0.38; return { y: fby, z: fbz - wrap * wrap * 0.22, w: 1 - wrap * 0.25, h: 1 - wrap * 0.15 }; }, 24, hex, 0, true);
    bbox(m, -fw * 0.62, low + 0.03, fbz + 0.06, fw * 0.62, low + 0.12, fbz + 0.128, 0.03, dk); // the lower intake
    for (var hx = -6; hx <= 6; hx++) bbox(m, hx * fw * 0.09 - 0.012, low + 0.045, fbz + 0.1, hx * fw * 0.09 + 0.012, low + 0.11, fbz + 0.13, 0.004, '#2a2a30'); // its slats
    bbox(m, -0.32, low + 0.035, fbz + 0.11, 0.32, low + 0.215, fbz + 0.132, 0.01, '#1a1618'); // the plate's mount
    [-1, 1].forEach(function (s) { bbox(m, s * fw * 0.78 - 0.1, low + 0.05, fbz + 0.04, s * fw * 0.78 + 0.1, low + 0.14, fbz + 0.13, 0.03, dk); ellG(m, s * fw * 0.78, low + 0.095, fbz + 0.125, 0.06, 0.035, 0.018, '#fff8e0', 0.9, 10, 4); });
    // the grille in the nose
    var gy0 = fs.top + 0.02, gz = zf - 0.02 * L, gs = secAt(B, gz), gy1 = Math.min(gs.top - 0.03, gy0 + (big ? 0.5 : 0.17)), gwid = fw * (big ? 0.5 : 0.42);
    if (gy1 > gy0 + 0.04) { bbox(m, -gwid - 0.03, gy0 - 0.02, zf - 0.04, gwid + 0.03, gy1 + 0.02, zf + 0.05, 0.03, t.body === 'muscle' || t.body === 'hearse' || t.body === 'limo' ? chrome : '#1a1a1e'); bbox(m, -gwid, gy0, zf + 0.01, gwid, gy1, zf + 0.055, 0.01, '#050505');
      var nsl = Math.max(2, Math.floor((gy1 - gy0) / 0.035)); for (var gk = 0; gk < nsl; gk++) { var yy = gy0 + (gk + 0.5) * (gy1 - gy0) / nsl; tubG(m, [-gwid + 0.01, yy, zf + 0.05], [gwid - 0.01, yy, zf + 0.05], 0.008, 0.008, t.body === 'sports' ? '#2a2a30' : '#8a8e96', 0, 5); }
      if (!big) ellG(m, 0, (gy0 + gy1) / 2, zf + 0.065, 0.055, 0.03, 0.012, '#c4121c', 0.2, 10, 4); }
    // the headlamps (their lenses are the hl mesh: it takes the headlight colour)
    var hz = zf - 0.035 * L, hs = secAt(B, hz), hy = big ? Math.min(hs.top - 0.12, fs.top + 0.28) : Math.max(fs.top + 0.05, hs.top - 0.08), hwx = fw * 0.7;
    [-1, 1].forEach(function (s) { var cx = s * hwx, hwid = t.body === 'sports' ? 0.2 : 0.17, hh = t.body === 'sports' ? 0.045 : 0.065, yaw = s * 0.25;
      ellG(m, cx, hy, hz + 0.01, hwid + 0.02, hh + 0.02, 0.08, '#6a6e76', 0, 14, 6, { yaw: yaw }); ellG(hl, cx, hy + 0.004, hz + 0.035, hwid, hh, 0.075, '#fff8ea', 1.0, 14, 6, { yaw: yaw });
      [-1, 1].forEach(function (q) { ellG(hl, cx + q * hwid * 0.42 + s * 0.0, hy + 0.004, hz + 0.1, 0.035, 0.035, 0.03, '#ffffff', 1.3, 10, 5); }); tubG(hl, [cx - hwid * 0.85, hy - hh * 0.75, hz + 0.09], [cx + hwid * 0.85, hy - hh * 0.75, hz + 0.09], 0.008, 0.008, '#fff4e0', 1.4, 6);
      ellG(m, s * (fs.w * 0.98), hy - 0.02, hz - 0.08, 0.02, 0.025, 0.06, '#ffa020', 0.9, 8, 4); /* the side indicator */ });
    // the rear bumper, the diffuser, the exhausts, the plate box, the tail lamps, the third brake light
    var rbz = zb - 0.02; barX(m, prof, -bw * 1.0, bw * 1.0, function (u) { var x = (u - 0.5) * 2, wrap = Math.max(0, Math.abs(x) - 0.64) / 0.36; return { y: low + 0.13, z: rbz + wrap * wrap * 0.2, w: 1 - wrap * 0.25, h: 0.9 - wrap * 0.15 }; }, 24, hex, 0, true);
    bbox(m, -bw * 0.62, low - 0.02, rbz - 0.13, bw * 0.62, low + 0.05, rbz - 0.02, 0.02, dk); for (var fk = -3; fk <= 3; fk++) bbox(m, fk * bw * 0.16 - 0.006, low - 0.015, rbz - 0.14, fk * bw * 0.16 + 0.006, low + 0.05, rbz - 0.03, 0.003, '#1a1a1e');
    if (!lo.cab) [-1, 1].forEach(function (s) { var ex = s * bw * 0.5; tubG(m, [ex, low + 0.02, rbz - 0.02], [ex, low + 0.02, rbz - 0.17], 0.05, 0.055, chrome, 0, 14); tubG(m, [ex, low + 0.02, rbz - 0.17], [ex, low + 0.02, rbz - 0.168], 0.045, 0.045, '#050505', 0, 12, { cap: 1 }); });
    var ry = low + 0.298 + 0.075; bbox(m, -0.34, ry - 0.11, zb - 0.045, 0.34, ry + 0.1, zb + 0.25, 0.03, hex); bbox(m, -0.32, ry - 0.095, zb - 0.055, 0.32, ry + 0.085, zb, 0.01, '#141214'); // the plate box (the plate sits on it)
    var ts = secAt(B, zb + 0.03 * L), tyy = big ? Math.min(ts.top - 0.25, belt) : Math.min(ts.top - 0.06, belt - 0.02), tzz = zb + 0.025 * L;
    [-1, 1].forEach(function (s) { var cx = s * bw * 0.74, w2 = big ? 0.09 : 0.2, h2 = big ? 0.25 : 0.07;
      ellG(m, cx, tyy, tzz - 0.01, w2 + 0.02, h2 + 0.02, 0.07, '#1a0a0c', 0, 14, 6); ellG(m, cx, tyy, tzz - 0.035, w2, h2, 0.06, '#c4121c', 0.75, 14, 6); tubG(m, [cx - w2 * 0.8, tyy + h2 * 0.25, tzz - 0.09], [cx + w2 * 0.8, tyy + h2 * 0.25, tzz - 0.09], 0.01, 0.01, '#ff4040', 1.4, 6); tubG(m, [cx - w2 * 0.8, tyy - h2 * 0.3, tzz - 0.09], [cx + w2 * 0.8, tyy - h2 * 0.3, tzz - 0.09], 0.008, 0.008, '#ff4040', 1.2, 6);
      ellG(m, cx - s * w2 * 0.55, tyy - h2 * 0.05, tzz - 0.085, 0.03, 0.02, 0.01, '#fff6e8', 0.5, 8, 3); ellG(m, cx + s * w2 * 0.6, tyy - h2 * 0.05, tzz - 0.085, 0.025, 0.02, 0.01, '#ffa020', 0.6, 8, 3); });
    if (B.sideF > B.sideB && !lo.cab && t.body !== 'van' && t.body !== 'icecream') { var r3 = B.sideB - 0.05, rt = topAt(B, r3); ellG(m, 0, rt + 0.01, r3 - 0.05, 0.16, 0.018, 0.03, '#ff2a2a', 1.0, 10, 4); }
    // mirrors, handles, fuel cap, wipers, aerial
    var mz = (B.sideF > B.sideB ? B.sideF : wsZ) - 0.02;
    [-1, 1].forEach(function (s) { var a = sp(B, mz, 8.6, 0), x = s * a.p[0], y = a.p[1] + 0.06, z = mz; tubG(m, [x, y - 0.02, z], [x + s * 0.12, y, z - 0.02], 0.018, 0.014, D, 0, 6); ellG(m, x + s * 0.18, y + 0.02, z - 0.04, 0.09, 0.06, 0.05, hex, 0, 12, 6); ellG(m, x + s * 0.18, y + 0.02, z - 0.085, 0.08, 0.05, 0.012, '#9aaab8', 0.15, 10, 4); });
    if (B.sideF > B.sideB) { var hzs = B.doors4 ? [B.mid + 0.16, B.sideB + 0.1] : [B.sideB + 0.35]; hzs.forEach(function (z) { [-1, 1].forEach(function (s) { var a = sp(B, z, 7.4, 0.012), x = s * a.p[0]; bbox(m, Math.min(x, x + s * 0.025), a.p[1] - 0.022, z - 0.11, Math.max(x, x + s * 0.025), a.p[1] + 0.022, z + 0.01, 0.01, chrome); }); }); }
    if (!lo.cab) { var fz = -L * 0.55, fa = sp(B, fz, 7.0, 0.004); tubG(m, [fa.p[0], fa.p[1], fz], [fa.p[0] + 0.012, fa.p[1], fz], 0.07, 0.07, '#5a5a62', 0, 14, { cap: 1 }); }
    if (wsF) { var wz = wsZ - 0.06, wy = topAt(B, wz) + 0.03; [[-0.06, -0.62], [0.08, 0.5]].forEach(function (q) { tubG(m, [q[0], wy, wz], [q[1] * B.Wd, wy + 0.04, wz - 0.12], 0.009, 0.009, '#0a0a0c', 0, 4, { cap: 1, cap0: 1 }); tubG(m, [q[0], wy - 0.01, wz + 0.03], [q[0] + (q[1] > 0 ? 0.08 : -0.08), wy, wz - 0.02], 0.012, 0.012, '#0a0a0c', 0, 4); }); }
    if (!big && B.sideF > B.sideB) { var az0 = B.sideB + 0.1, at = topAt(B, az0); ellG(m, 0, at + 0.035, az0, 0.03, 0.045, 0.1, '#1a1a1e', 0, 8, 5, { b1: Math.PI / 2 }); }
    // the kinds
    var H = B.H, rz = (B.sideF + B.sideB) / 2;
    if (t.cop) { var lb = topAt(B, rz); bbox(m, -0.62, lb, rz - 0.13, 0.62, lb + 0.07, rz + 0.13, 0.03, '#1a1a1e'); [[-1, '#ff2630'], [1, '#2a6aff']].forEach(function (q) { for (var k = 0; k < 3; k++) ellG(m, q[0] * (0.12 + k * 0.17), lb + 0.12, rz, 0.075, 0.06, 0.1, q[1], 0.9, 10, 5); });
      bbox(m, -fw * 0.5, low + 0.05, zf + 0.15, fw * 0.5, low + 0.4, zf + 0.2, 0.02, '#1a1a1e'); [-1, 1].forEach(function (s) { tubG(m, [s * fw * 0.48, low + 0.05, zf + 0.18], [s * fw * 0.48, low + 0.45, zf + 0.18], 0.025, 0.025, '#1a1a1e', 0, 6, { cap: 1 }); }); }
    if (t.taxi) { var tt = topAt(B, rz); bbox(m, -0.38, tt, rz - 0.12, 0.38, tt + 0.05, rz + 0.12, 0.02, D); bbox(m, -0.36, tt + 0.05, rz - 0.1, 0.36, tt + 0.27, rz + 0.1, 0.05, '#ffe36a', 0.9); }
    if (t.amb) { bbox(m, -0.6, H, L * 0.48, 0.6, H + 0.07, L * 0.68, 0.03, '#1a1a1e'); [[-1, '#ff2630'], [1, '#2a6aff']].forEach(function (q) { ellG(m, q[0] * 0.3, H + 0.12, L * 0.58, 0.2, 0.06, 0.08, q[1], 0.9, 10, 5); }); }
    if (t.body === 'icecream') { var cz = -L * 0.3; tubG(m, [0, H, cz], [0, H + 0.6, cz], 0.12, 0.36, '#e8c880', 0, 16); for (var ck = 0; ck < 6; ck++) tubG(m, [Math.cos(ck) * 0.02, H + 0.05 + ck * 0.09, cz], [Math.cos(ck) * 0.02, H + 0.1 + ck * 0.09, cz], 0.13 + ck * 0.04, 0.14 + ck * 0.04, '#c89a50', 0, 16);
      ellG(m, 0, H + 0.82, cz, 0.4, 0.3, 0.4, '#ff9ab4', 0, 16, 8); ellG(m, 0, H + 1.1, cz, 0.3, 0.24, 0.3, '#f1e7d0', 0, 14, 7); ellG(m, 0.04, H + 1.34, cz, 0.08, 0.08, 0.08, '#c4121c', 0.2, 10, 5); tubG(m, [0.1, H + 1.3, cz], [0.18, H + 1.42, cz - 0.03], 0.008, 0.008, '#3a8a3a', 0, 4);
      var sx = B.Wd + 0.005; bbox(m, sx - 0.04, 1.15, -L * 0.55, sx + 0.01, 1.85, L * 0.05, 0.02, '#0a0608'); bbox(m, sx - 0.02, 1.86, -L * 0.6, sx + 0.35, 1.9, L * 0.1, 0.02, '#ff9ab4'); for (var aw = 0; aw < 8; aw++) bbox(m, sx + 0.3, 1.78, -L * 0.6 + aw * L * 0.0875, sx + 0.36, 1.9, -L * 0.6 + aw * L * 0.0875 + L * 0.04, 0.01, aw % 2 ? '#f1e7d0' : '#ff9ab4'); bbox(m, sx - 0.02, 1.12, -L * 0.6, sx + 0.18, 1.16, L * 0.1, 0.02, '#c8ccd0'); }
    if (t.body === 'hearse') [-1, 1].forEach(function (s) { var a = sp(B, -L * 0.5, 9.8, 0.01), x = s * a.p[0]; var pts = []; for (var k = 0; k <= 10; k++) { var u = k / 10; pts.push([x + s * 0.01, a.p[1] - 0.05 + Math.sin(u * Math.PI) * 0.12, -L * 0.25 - u * L * 0.5]); } pipe(m, pts, 0.016, '#d8b040', 0, 6); });
    if (t.body === 'limo') [-1, 1].forEach(function (s) { var pts = []; for (var z = L * 0.82; z > -L * 0.85; z -= 0.4) { var a = sp(B, z, 7.85, 0.008); pts.push([s * a.p[0], a.p[1], z]); } pipe(m, pts, 0.012, chrome, 0, 6); });
    if (t.body === 'muscle') { var sz0 = zf - 0.3, sz1 = wsZ + 0.3; pod(m, rrect(1, 1, 0.3, 3), sz0, sz1, function (u) { return { y: topAt(B, lerp(sz0, sz1, u)) + 0.04, w: 0.5, h: 0.12 * Math.sin(Math.min(1, u * 1.4) * Math.PI / 2) + 0.01 }; }, 8, hex, 0, true); bbox(m, -0.22, topAt(B, sz0) + 0.02, sz0 - 0.05, 0.22, topAt(B, sz0) + 0.13, sz0 + 0.02, 0.02, '#050505'); }
    if (lo.cab) { // the lorry: chassis, tanks, stack, flaps (the box comes after)
      bbox(m, -B.Wd + 0.12, 0.5, -L, B.Wd - 0.12, 0.72, L * 0.4, 0.03, '#1e1e22'); [-1, 1].forEach(function (s) { tubG(m, [s * (B.Wd - 0.2), 0.62, L * 0.15], [s * (B.Wd - 0.2), 0.62, -L * 0.15], 0.24, 0.24, '#b8bcc4', 0, 16, { cap: 1, cap0: 1 }); bbox(m, s * (B.Wd - 0.05) - 0.01, 0.15, -L * 0.66 - 0.6, s * (B.Wd - 0.05) + 0.01, 0.75, -L * 0.66 - 0.56, 0.005, '#0a0a0a'); });
      tubG(m, [B.Wd * 0.75, 1.0, L * 0.36], [B.Wd * 0.75, H + 0.6, L * 0.36], 0.08, 0.07, chrome, 0, 12, { cap: 1 }); tubG(m, [B.Wd * 0.75, H + 0.6, L * 0.36], [B.Wd * 0.75, H + 0.66, L * 0.36], 0.065, 0.065, '#050505', 0, 10, { cap: 1 }); }
    if (t.body === 'pickup') { var bed0 = B.sideB - 0.12, bed1 = zb + 0.08, by0 = low + 0.35, byt = belt + 0.02, bwi = B.Wd - 0.06; bbox(m, -bwi, by0, bed1, bwi, by0 + 0.03, bed0, 0.01, '#1a1a1e'); [-1, 1].forEach(function (s) { bbox(m, s * bwi - 0.035, by0, bed1, s * bwi + 0.035, byt, bed0, 0.015, hex); for (var rk = 0; rk < 5; rk++) bbox(m, -bwi + 0.05, by0 + 0.03, bed1 + 0.1 + rk * (bed0 - bed1 - 0.2) / 4, bwi - 0.05, by0 + 0.05, bed1 + 0.13 + rk * (bed0 - bed1 - 0.2) / 4, 0.005, '#2a2a30'); });
      bbox(m, -bwi, by0, bed0 - 0.04, bwi, byt, bed0 + 0.02, 0.015, hex); bbox(m, -bwi, by0, bed1 - 0.02, bwi, byt, bed1 + 0.04, 0.015, hex); bbox(m, -0.3, byt - 0.1, bed1 - 0.03, 0.3, byt - 0.04, bed1 - 0.02, 0.01, '#1a1a1e'); }
    if (t.body === 'suv') { var rt0 = B.sideF - 0.1, rt1 = B.sideB + 0.1; [-1, 1].forEach(function (s) { var pts = [[s * B.Wd * 0.62, topAt(B, rt0) + 0.02, rt0], [s * B.Wd * 0.62, topAt(B, rt0) + 0.07, rt0 - 0.15], [s * B.Wd * 0.62, topAt(B, rt1) + 0.07, rt1 + 0.15], [s * B.Wd * 0.62, topAt(B, rt1) + 0.02, rt1]]; pipe(m, pts, 0.02, '#1a1a1e', 0, 6); }); tubG(m, [0, low + 0.42, zb - 0.06], [0, low + 0.42, zb - 0.3], 0.34, 0.34, '#1a1a1e', 0, 18, { cap: 1 }); tubG(m, [0, low + 0.42, zb - 0.3], [0, low + 0.42, zb - 0.31], 0.2, 0.2, '#c8ccd4', 0, 14, { cap: 1 }); }
    if (t.body === 'coupe') [-1, 1].forEach(function (s) { var pts = []; for (var z = L * 0.85; z > -L * 0.88; z -= 0.35) { var a = sp(B, z, 7.9, 0.008); pts.push([s * a.p[0], a.p[1], z]); } pipe(m, pts, 0.012, chrome, 0, 6); });
  }
  /* ===================== THE OPEN ONES AND THE BIKES ===================== */
  function seatShell(m, x, y, z, hex, w, back) { w = w || 0.5; pod(m, rrect(1, 1, 0.35, 3), z + 0.25, z - 0.25, function (u) { return { x: x, y: y + 0.06, w: w, h: 0.12 }; }, 4, hex, 0, true);
    var bt = back || 0.75; sweep(m, rrect(1, 1, 0.3, 3), function (u) { return { o: [x, y + 0.1 + u * bt, z - 0.24 - u * 0.12], u: [1, 0, 0], v: [0, 0.16, -0.99], su: w * (1 - u * 0.15), sv: 0.12 }; }, 4, hex, 0, true);
    [-1, 1].forEach(function (s) { pod(m, rrect(1, 1, 0.4, 2), z + 0.2, z - 0.25, function () { return { x: x + s * w * 0.48, y: y + 0.18, w: 0.08, h: 0.18 }; }, 2, hex, 0, true); }); }
  function wheelRing(m, x, y, z, R, w, rot, hex) { for (var k = 0; k < 20; k++) { var a0 = k / 20 * 6.2832, a1 = (k + 1) / 20 * 6.2832; tubG(m, [x + Math.sin(a0) * R * (rot ? 0 : 0), y + Math.sin(a0) * R, z + Math.cos(a0) * R], [x, y + Math.sin(a1) * R, z + Math.cos(a1) * R], w, w, hex, 0, 6); } }
  function steering(m, x, y, z, tilt, r) { r = r || 0.17; var c = Math.cos(tilt), s = Math.sin(tilt); function P(a, rr) { return [x + Math.cos(a) * rr, y + Math.sin(a) * rr * c, z + Math.sin(a) * rr * s]; } var pts = []; for (var k = 0; k <= 20; k++) pts.push(P(k / 20 * 6.2832, r)); pipe(m, pts, 0.017, '#141214', 0, 6); tubG(m, P(0, 0), [x, y - 0.25 * c, z - 0.25 * s - 0.15], 0.02, 0.025, '#1a1a1e', 0, 6); [0, Math.PI * 0.9, Math.PI * 1.1].forEach(function (a) { tubG(m, P(0, 0), P(a + Math.PI, r), 0.012, 0.012, '#2a2a30', 0, 4); }); ellG(m, x, y, z, 0.05, 0.05 * c + 0.01, 0.05 * s + 0.01, '#c4121c', 0.2, 8, 4); }
  function buildBuggy(t, hex) { var m = new R3.Mesh(), L = t.len / 2, Wd = t.wid / 2, cage = '#1c1c20', D = '#12040a', ch = '#d8dde6';
    // floor and the chassis rails
    bbox(m, -0.55, 0.38, -0.95, 0.55, 0.42, 0.85, 0.02, '#2a2a30'); [-1, 1].forEach(function (s) { pipe(m, [[s * 0.56, 0.4, 1.45], [s * 0.56, 0.4, -1.3]], 0.04, cage, 0, 8); pipe(m, [[s * 0.5, 0.42, 1.45], [s * 0.36, 0.72, 1.65], [s * 0.28, 0.75, 1.7]], 0.032, cage, 0, 8); });
    pipe(m, [[-0.56, 0.4, 1.45], [0.56, 0.4, 1.45]], 0.04, cage, 0, 8); pipe(m, [[-0.56, 0.4, -1.3], [0.56, 0.4, -1.3]], 0.04, cage, 0, 8);
    // the nose in body colour, with lamps
    pod(m, rrect(1, 1, 0.25, 3), 0.55, 1.62, function (u) { return { y: 0.62 - u * 0.04, w: lerp(1.1, 0.78, u * u), h: lerp(0.36, 0.2, u) }; }, 10, hex, 0, true);
    pod(m, rrect(1, 1, 0.4, 2), 0.95, 1.55, function (u) { return { y: 0.84 - u * 0.12, w: 0.5, h: 0.05 }; }, 4, '#1a1a1e', 0, true);
    [-1, 1].forEach(function (s) { tubG(m, [s * 0.36, 0.66, 1.6], [s * 0.36, 0.66, 1.66], 0.08, 0.08, ch, 0, 14); ellG(m, s * 0.36, 0.66, 1.66, 0.07, 0.07, 0.025, '#fff8e0', 1.0, 12, 4); });
    pipe(m, [[-0.7, 0.45, 1.72], [-0.7, 0.75, 1.75], [0.7, 0.75, 1.75], [0.7, 0.45, 1.72]], 0.035, ch, 0, 8); // the bull bar
    // the cycle wings over the wheels
    [[1, 0.66], [-1, 0.66], [1, -0.66], [-1, -0.66]].forEach(function (w) { var az = w[1] * L, x = w[0] * (Wd - 0.02); sweep(m, rrect(0.36, 0.03, 0.012, 2), function (u) { var a = lerp(0.25, Math.PI - 0.25, u); return { o: [x, 0.45 + Math.sin(a) * 0.58, az + Math.cos(a) * 0.58], u: [1, 0, 0], v: [0, Math.sin(a), Math.cos(a)], su: 1, sv: 1 }; }, 10, hex, 0, true); pipe(m, [[x * 0.7, 0.42, az], [x, 0.85, az]], 0.02, cage, 0, 6); });
    // the roll cage
    var hoop = function (z, h, w) { pipe(m, [[-w, 0.42, z], [-w, h - 0.12, z], [-w + 0.12, h, z], [w - 0.12, h, z], [w, h - 0.12, z], [w, 0.42, z]], 0.035, cage, 0, 8); };
    hoop(-0.45, 1.5, 0.6); [-1, 1].forEach(function (s) { pipe(m, [[s * 0.58, 0.45, 0.6], [s * 0.52, 1.38, -0.05], [s * 0.48, 1.5, -0.45]], 0.035, cage, 0, 8); pipe(m, [[s * 0.48, 1.5, -0.45], [s * 0.45, 0.5, -1.25]], 0.035, cage, 0, 8); pipe(m, [[s * 0.6, 0.8, -0.45], [s * 0.6, 0.8, 0.45]], 0.03, cage, 0, 8); });
    pipe(m, [[-0.52, 1.38, -0.05], [0.52, 1.38, -0.05]], 0.03, cage, 0, 8); pipe(m, [[-0.6, 0.45, -0.45], [0.48, 1.38, -0.45]], 0.03, cage, 0, 8);
    // the light bar on the cage
    bbox(m, -0.5, 1.55, -0.12, 0.5, 1.6, -0.02, 0.01, cage); for (var k = 0; k < 4; k++) { var lx = -0.36 + k * 0.24; tubG(m, [lx, 1.62, -0.05], [lx, 1.62, 0.04], 0.07, 0.07, '#1a1a1e', 0, 12); ellG(m, lx, 1.62, 0.045, 0.06, 0.06, 0.012, '#fff8e0', 1.0, 10, 3); }
    // the seats, the wheel, the gear stick
    seatShell(m, -0.27, 0.42, -0.05, '#1a1a1e', 0.46); seatShell(m, 0.27, 0.42, -0.05, '#1a1a1e', 0.46); [-1, 1].forEach(function (s) { pod(m, rrect(1, 1, 0.3, 2), 0.18, -0.25, function () { return { x: s * 0.27, y: 0.6, w: 0.3, h: 0.025 }; }, 2, '#c4121c', 0, true); });
    bbox(m, -0.55, 0.65, 0.45, 0.55, 0.85, 0.55, 0.02, '#2a2a30'); steering(m, -0.27, 0.95, 0.38, 0.9, 0.17); tubG(m, [0, 0.42, 0.25], [0, 0.72, 0.15], 0.012, 0.012, ch, 0, 5); ellG(m, 0, 0.74, 0.14, 0.035, 0.035, 0.035, '#12040a', 0, 8, 4);
    // the engine at the back: block, rocker covers, air filters, exhausts, radiator, tank
    bbox(m, -0.32, 0.45, -1.2, 0.32, 0.8, -0.62, 0.04, '#3a3a40'); [-1, 1].forEach(function (s) { bbox(m, s * 0.18 - 0.11, 0.8, -1.15, s * 0.18 + 0.11, 0.9, -0.67, 0.03, '#c4121c'); tubG(m, [s * 0.18, 0.9, -0.9], [s * 0.18, 1.05, -0.9], 0.09, 0.08, ch, 0, 14, { cap: 1 }); });
    [-1, 1].forEach(function (s) { pipe(m, [[s * 0.3, 0.6, -1.0], [s * 0.45, 0.6, -1.15], [s * 0.45, 0.75, -1.45], [s * 0.45, 0.95, -1.62]], 0.04, '#8a8e96', 0, 8); tubG(m, [s * 0.45, 0.95, -1.62], [s * 0.45, 1.0, -1.66], 0.04, 0.035, '#1a1a1e', 0, 8, { cap: 1 }); });
    bbox(m, -0.35, 0.82, -0.58, 0.35, 1.18, -0.5, 0.02, '#1a1a1e'); for (var rk = 0; rk < 8; rk++) bbox(m, -0.32, 0.86 + rk * 0.04, -0.6, 0.32, 0.875 + rk * 0.04, -0.585, 0.003, '#8a8e96');
    tubG(m, [-0.4, 0.95, -0.42], [0.4, 0.95, -0.42], 0.1, 0.1, '#c4121c', 0, 12, { cap: 1, cap0: 1 });
    // the spare wheel on the back, the tail lamps
    sweep(m, circ(0.09, 10), function (u) { var a = u * 6.2832; return { o: [0, 1.0 + Math.sin(a) * 0.32, -1.48 + Math.cos(a) * 0.04 * 0], u: [Math.cos(a), 0, 0], v: [0, 0, 1], su: 1, sv: 1 }; }, 0, '#17161a', 0);
    tubG(m, [0, 1.0, -1.42], [0, 1.0, -1.6], 0.42, 0.42, '#17161a', 0, 20, { cap: 1, cap0: 1 }); tubG(m, [0, 1.0, -1.6], [0, 1.0, -1.62], 0.26, 0.24, '#d8a830', 0, 16, { cap: 1 });
    [-1, 1].forEach(function (s) { ellG(m, s * 0.5, 0.6, -1.33, 0.05, 0.05, 0.02, '#ff2630', 0.9, 10, 3); });
    return m; }
  function buildKart(t, hex) { var m = new R3.Mesh(), L = t.len / 2, c2 = '#1c1c20';
    [-1, 1].forEach(function (s) { pipe(m, [[s * 0.3, 0.12, 0.95], [s * 0.38, 0.12, 0.3], [s * 0.38, 0.12, -0.8], [s * 0.25, 0.12, -1.0]], 0.022, c2, 0, 6); });
    pipe(m, [[-0.3, 0.12, 0.95], [0.3, 0.12, 0.95]], 0.022, c2, 0, 6); bbox(m, -0.32, 0.09, -0.75, 0.32, 0.12, 0.85, 0.01, '#2a2a30');
    pod(m, rrect(1, 1, 0.3, 3), 0.45, 1.12, function (u) { return { y: 0.22 - u * 0.04, w: lerp(0.5, 0.82, u), h: lerp(0.18, 0.12, u) }; }, 8, hex, 0, true);
    [-1, 1].forEach(function (s) { pod(m, rrect(1, 1, 0.35, 3), 0.3, -0.55, function (u) { return { x: s * 0.52, y: 0.2, w: 0.2, h: 0.16 + Math.sin(u * Math.PI) * 0.04 }; }, 8, hex, 0, true); });
    bbox(m, -0.68, 0.1, -1.12, 0.68, 0.26, -1.0, 0.04, '#1a1a1e'); seatShell(m, 0, 0.12, -0.35, '#12040a', 0.42, 0.5); steering(m, 0, 0.48, 0.3, 1.0, 0.14);
    bbox(m, 0.15, 0.14, -0.9, 0.45, 0.42, -0.6, 0.03, '#5a5a62'); pipe(m, [[0.3, 0.3, -0.9], [0.3, 0.3, -1.05], [0.2, 0.35, -1.15]], 0.03, '#8a8e96', 0, 6);
    ellG(m, 0, 0.32, 0.6, 0.12, 0.05, 0.08, '#ffe36a', 0.2, 10, 4); return m; }
  function buildMoto(t, hex, bmx) { var m = new R3.Mesh(), fz = t.len * 0.36, rz = -t.len * 0.32, wr = bmx ? 0.3 : 0.33, ch = '#d8dde6', D = '#141216', fr = bmx ? hex : '#2a2a30';
    if (bmx) { var hd = [0, 0.82, fz - 0.12], bb = [0, 0.3, -0.02], st = [0, 0.86, -0.2];
      pipe(m, [hd, st], 0.022, fr, 0, 6); pipe(m, [hd, bb], 0.026, fr, 0, 6); pipe(m, [st, bb], 0.022, fr, 0, 6); [-1, 1].forEach(function (s) { pipe(m, [[s * 0.05, 0.3, -0.02], [s * 0.06, wr, rz]], 0.014, fr, 0, 5); pipe(m, [[s * 0.03, 0.84, -0.2], [s * 0.06, wr, rz]], 0.013, fr, 0, 5); pipe(m, [[0, 0.82, fz - 0.12], [s * 0.05, 0.78, fz - 0.1], [s * 0.06, wr, fz]], 0.015, fr, 0, 5); });
      pipe(m, [hd, [0, 1.02, fz - 0.16]], 0.02, ch, 0, 6); pipe(m, [[-0.3, 1.08, fz - 0.2], [0.3, 1.08, fz - 0.2]], 0.014, ch, 0, 6); pipe(m, [[-0.15, 1.0, fz - 0.18], [0.15, 1.0, fz - 0.18]], 0.01, ch, 0, 5); [-1, 1].forEach(function (s) { tubG(m, [s * 0.22, 1.08, fz - 0.2], [s * 0.32, 1.08, fz - 0.2], 0.02, 0.02, D, 0, 6, { cap: 1, cap0: 1 }); });
      pod(m, rrect(1, 1, 0.45, 3), -0.08, -0.32, function (u) { return { y: 0.92, w: lerp(0.12, 0.08, Math.abs(u - 0.5) * 2), h: 0.05 }; }, 4, D, 0, true); pipe(m, [st, [0, 0.92, -0.2]], 0.015, ch, 0, 5);
      tubG(m, [0.05, 0.3, -0.02], [0.065, 0.3, -0.02], 0.09, 0.09, ch, 0, 16, { cap: 1 }); [-1, 1].forEach(function (s) { var a = s > 0 ? 0.6 : 0.6 + Math.PI, px = [s * 0.08, 0.3 + Math.sin(a) * 0.16, -0.02 + Math.cos(a) * 0.16]; pipe(m, [[s * 0.07, 0.3, -0.02], px], 0.012, ch, 0, 5); bbox(m, px[0] - 0.05 * (s > 0 ? -0.2 : 1.8), px[1] - 0.012, px[2] - 0.05, px[0] + 0.05 * (s > 0 ? 1.8 : -0.2), px[1] + 0.012, px[2] + 0.05, 0.005, D); });
      return m; }
    // the sports bike
    var hd2 = [0, 0.98, fz - 0.24], piv = [0, 0.52, -0.22];
    [-1, 1].forEach(function (s) { pipe(m, [[s * 0.08, 0.98, fz - 0.24], [s * 0.15, 0.85, 0.05], [s * 0.1, 0.55, -0.22]], 0.035, '#8a8e96', 0, 8); // the frame spars
      pipe(m, [[s * 0.07, 1.02, fz - 0.28], [s * 0.075, wr, fz]], 0.03, '#c8a040', 0, 8); tubG(m, [s * 0.075, 0.62, fz - 0.14], [s * 0.075, wr + 0.03, fz], 0.036, 0.036, ch, 0, 8); // the forks
      pipe(m, [[s * 0.1, 0.52, -0.22], [s * 0.09, wr, rz]], 0.032, '#8a8e96', 0, 8); }); // the swingarm
    pipe(m, [[0, 0.5, -0.3], [0, 0.82, -0.36]], 0.028, '#c4121c', 0, 6); for (var k = 0; k < 6; k++) tubG(m, [0, 0.54 + k * 0.045, -0.305 - k * 0.008], [0, 0.56 + k * 0.045, -0.307 - k * 0.008], 0.042, 0.042, '#ffe36a', 0, 8); // the shock
    // the engine
    bbox(m, -0.16, 0.38, -0.12, 0.16, 0.66, 0.32, 0.04, '#3a3a40'); for (var f = 0; f < 6; f++) bbox(m, -0.15, 0.66 + f * 0.025, 0.05, 0.15, 0.675 + f * 0.025, 0.3, 0.004, '#5a5a62'); bbox(m, -0.13, 0.82, 0.04, 0.13, 0.86, 0.3, 0.02, '#c4121c');
    bbox(m, -0.18, 0.5, 0.33, 0.18, 0.82, 0.37, 0.02, '#1a1a1e'); for (var r2 = 0; r2 < 7; r2++) bbox(m, -0.17, 0.52 + r2 * 0.04, 0.37, 0.17, 0.535 + r2 * 0.04, 0.38, 0.003, '#6a6a72');
    pipe(m, [[0.08, 0.42, 0.3], [0.12, 0.3, 0.1], [0.14, 0.32, -0.3], [0.18, 0.52, -0.62]], 0.035, '#8a8e96', 0, 8); tubG(m, [0.18, 0.52, -0.6], [0.2, 0.66, -0.95], 0.07, 0.06, '#c8ccd4', 0, 14, { cap: 1 }); tubG(m, [0.2, 0.66, -0.95], [0.2, 0.665, -0.955], 0.04, 0.04, '#050505', 0, 10, { cap: 1 });
    // the bodywork: fairing, screen, tank, seat, tail, belly
    pod(m, rrect(1, 1, 0.45, 4), fz + 0.06, fz - 0.5, function (u) { var e = Math.sqrt(u); return { y: lerp(0.9, 0.78, u), w: lerp(0.16, 0.42, e), h: lerp(0.18, 0.56, e) }; }, 12, hex, 0, true); pod(m, rrect(1, 1, 0.45, 3), 0.42, -0.2, function (u) { return { y: 0.38, w: lerp(0.3, 0.24, u), h: lerp(0.14, 0.08, u) }; }, 6, hex, 0, true);
    [-1, 1].forEach(function (s) { ellG(m, s * 0.06, 0.96, fz + 0.1, 0.05, 0.035, 0.03, '#fff8e0', 1.1, 10, 4, { yaw: s * 0.3 }); pod(m, rrect(1, 1, 0.4, 3), fz - 0.3, -0.1, function (u) { return { x: s * 0.17, y: 0.62, w: 0.04, h: lerp(0.36, 0.2, u) }; }, 6, hex, 0, true); });
    sweep(m, rrect(0.34, 0.02, 0.008, 2), function (u) { return { o: [0, 1.08 + u * 0.12, fz - 0.05 - u * 0.2], u: [1, 0, 0], v: [0, 0.6, -0.8], su: 1 - u * 0.3, sv: 1 }; }, 4, '#3a4a5a', 0.1, true);
    ellG(m, 0, 0.98, 0.12, 0.17, 0.12, 0.27, hex, 0, 16, 8); ellG(m, 0, 1.08, 0.2, 0.05, 0.015, 0.05, '#1a1a1e', 0, 10, 3);
    pod(m, rrect(1, 1, 0.45, 3), -0.12, -0.5, function (u) { return { y: 0.94 + u * 0.04, w: lerp(0.24, 0.18, u), h: 0.06 }; }, 5, D, 0, true);
    pod(m, rrect(1, 1, 0.4, 3), -0.38, -0.9, function (u) { return { y: 0.93 + u * 0.08, w: lerp(0.24, 0.12, u), h: lerp(0.2, 0.07, u) }; }, 8, hex, 0, true);
    ellG(m, 0, 1.04, -0.89, 0.04, 0.02, 0.015, '#ff2630', 1.0, 8, 3); bbox(m, -0.1, 0.72, -0.9, 0.1, 0.8, -0.88, 0.01, '#f1e7d0');
    sweep(m, rrect(0.16, 0.02, 0.008, 2), function (u) { var a = lerp(0.3, 2.0, u); return { o: [0, 0.36 + Math.sin(a) * 0.4, fz + Math.cos(a) * 0.4], u: [1, 0, 0], v: [0, Math.sin(a), Math.cos(a)], su: 1, sv: 1 }; }, 8, hex, 0, true); // the front mudguard
    // the bars, mirrors, pegs
    [-1, 1].forEach(function (s) { pipe(m, [[s * 0.08, 1.0, fz - 0.26], [s * 0.3, 0.98, fz - 0.32]], 0.016, '#2a2a30', 0, 6); tubG(m, [s * 0.22, 0.98, fz - 0.3], [s * 0.32, 0.98, fz - 0.32], 0.022, 0.022, D, 0, 8, { cap: 1 }); pipe(m, [[s * 0.18, 1.08, fz - 0.12], [s * 0.28, 1.16, fz - 0.14]], 0.008, D, 0, 4); ellG(m, s * 0.3, 1.17, fz - 0.14, 0.06, 0.035, 0.02, hex, 0, 10, 4);
      tubG(m, [s * 0.12, 0.42, -0.32], [s * 0.24, 0.42, -0.32], 0.015, 0.015, ch, 0, 6, { cap: 1 }); });
    return m; }
  function buildScooter(t, hex) { var m = new R3.Mesh(); bbox(m, -0.08, 0.08, -0.42, 0.08, 0.13, 0.32, 0.025, '#1a1a1e'); bbox(m, -0.075, 0.13, -0.38, 0.075, 0.135, 0.28, 0.01, '#2a2a30');
    pipe(m, [[0, 0.12, 0.34], [0, 0.4, 0.36], [0, 1.02, 0.3]], 0.025, hex, 0, 8); pipe(m, [[-0.24, 1.04, 0.3], [0.24, 1.04, 0.3]], 0.018, '#2a2a30', 0, 6); [-1, 1].forEach(function (s) { tubG(m, [s * 0.16, 1.04, 0.3], [s * 0.26, 1.04, 0.3], 0.022, 0.022, '#141214', 0, 8, { cap: 1 }); });
    ellG(m, 0, 0.92, 0.34, 0.04, 0.03, 0.02, '#fff8e0', 1.0, 10, 4); sweep(m, rrect(0.08, 0.015, 0.006, 2), function (u) { var a = lerp(0.2, 1.8, u); return { o: [0, 0.1 + Math.sin(a) * 0.14, -0.42 + Math.cos(a) * 0.14 - 0.0], u: [1, 0, 0], v: [0, Math.sin(a), Math.cos(a)], su: 1, sv: 1 }; }, 6, hex, 0, true); ellG(m, 0, 0.2, -0.5, 0.03, 0.015, 0.01, '#ff2630', 0.9, 8, 3); return m; }
  /* the boats */
  function buildBoat(t, hex) { var m = new R3.Mesh(), L = t.len / 2, Wd = t.wid / 2, deck = '#f4f0e6', D = '#12040a', ch = '#d8dde6';
    // the hull: a deep V, fine at the bow
    var NZ = 22, NS = 7, rows = []; for (var i = 0; i <= NZ; i++) { var u = i / NZ, z = lerp(L, -L, u), bow = Math.pow(cl((u) / 0.42, 0, 1), 0.55), w = Wd * bow, keel = -0.45 + (1 - bow) * 0.4, sheer = 0.62 + (1 - bow) * 0.22;
      var P = [[0, keel], [w * 0.35, keel + 0.12 * bow], [w * 0.72, keel + 0.3 * bow + 0.02], [w * 0.88, 0.0], [w * 0.96, 0.02], [w, 0.3], [w * 0.99, sheer]]; rows.push({ z: z, P: P }); }
    function hp(i, j, s) { var r = rows[i]; return [r.P[j][0] * s, r.P[j][1], r.z]; }
    for (var i2 = 0; i2 < NZ; i2++) for (var j = 0; j < NS - 1; j++) [1, -1].forEach(function (s) { var a = hp(i2, j, s), b = hp(i2 + 1, j, s), c = hp(i2 + 1, j + 1, s), d = hp(i2, j + 1, s), cc = j >= 4 ? (j === 4 ? '#c4121c' : hex) : j === 3 ? '#e8e4dc' : '#f1ece2'; if (s > 0) Q4f(m, a, b, c, d, col(cc)); else Q4f(m, d, c, b, a, col(cc)); });
    var tr = rows[NZ]; for (var j2 = 0; j2 < NS - 1; j2++) Q4f(m, [tr.P[j2][0], tr.P[j2][1], tr.z], [tr.P[j2 + 1][0], tr.P[j2 + 1][1], tr.z], [-tr.P[j2 + 1][0], tr.P[j2 + 1][1], tr.z], [-tr.P[j2][0], tr.P[j2][1], tr.z], col(hex)); // the transom
    // the deck: foredeck, cockpit, gunwales
    var fz0 = L * 0.15; for (var i3 = 0; i3 < NZ; i3++) { var r0 = rows[i3], r1 = rows[i3 + 1]; if (r0.z < -L + 0.05) continue; var y0 = r0.P[6][1] + (r0.z > fz0 ? 0.05 : 0), y1 = r1.P[6][1] + (r1.z > fz0 ? 0.05 : 0), w0 = r0.P[6][0], w1 = r1.P[6][0];
      if (r0.z > fz0) { Q4f(m, [-w0, y0, r0.z], [w0, y0, r0.z], [w1, y1, r1.z], [-w1, y1, r1.z], col(deck)); } else [1, -1].forEach(function (s) { Q4f(m, [s * w0 * 0.82, y0, r0.z], [s * w0, y0, r0.z], [s * w1, y1, r1.z], [s * w1 * 0.82, y1, r1.z], col(deck), 0, s < 0); Q4f(m, [s * w0 * 0.82, y0, r0.z], [s * w1 * 0.82, y1, r1.z], [s * w1 * 0.82, -0.12, r1.z], [s * w0 * 0.82, -0.12, r0.z], col('#d8d2c6'), 0, s > 0); }); }
    bbox(m, -Wd * 0.8, -0.16, -L + 0.1, Wd * 0.8, -0.12, fz0, 0.02, '#b8b0a2'); // the cockpit floor
    bbox(m, -Wd * 0.8, -0.12, fz0 - 0.04, Wd * 0.8, 0.66, fz0 + 0.02, 0.02, deck); // the cuddy bulkhead
    // the dash, the wheel, the screen
    bbox(m, -Wd * 0.75, 0.3, fz0 - 0.42, Wd * 0.75, 0.62, fz0 - 0.02, 0.06, deck); bbox(m, -0.55, 0.58, fz0 - 0.4, 0.2, 0.62, fz0 - 0.1, 0.02, '#1a1a1e'); [-0.4, -0.22].forEach(function (x) { tubG(m, [x, 0.6, fz0 - 0.36], [x, 0.63, fz0 - 0.36], 0.05, 0.05, '#2a2a30', 0, 10, { cap: 1 }); ellG(m, x, 0.632, fz0 - 0.36, 0.04, 0.003, 0.04, '#e8f0ff', 0.4, 10, 2); });
    steering(m, -0.32, 0.78, fz0 - 0.5, 1.1, 0.16);
    sweep(m, rrect(Wd * 1.6, 0.02, 0.008, 2), function (u) { return { o: [0, 0.68 + u * 0.32, fz0 - 0.05 - u * 0.12], u: [1, 0, 0], v: [0, 0.35, -0.94], su: 1 - u * 0.12, sv: 1 }; }, 4, '#3a4a5a', 0.15, true); pipe(m, [[-Wd * 0.8, 1.0, fz0 - 0.17], [Wd * 0.8, 1.0, fz0 - 0.17]], 0.015, ch, 0, 6);
    // the seats and the bench at the back
    seatShell(m, -0.42, 0.0, -0.3, deck, 0.5, 0.6); seatShell(m, 0.42, 0.0, -0.3, deck, 0.5, 0.6); bbox(m, -Wd * 0.8, -0.12, -L + 0.12, Wd * 0.8, 0.28, -L + 0.75, 0.06, deck); bbox(m, -Wd * 0.78, 0.28, -L + 0.14, Wd * 0.78, 0.35, -L + 0.72, 0.04, '#c4121c');
    // the rails and cleats
    [-1, 1].forEach(function (s) { var pts = []; for (var i4 = 2; i4 <= 10; i4++) { var r = rows[i4]; pts.push([s * r.P[6][0] * 0.92, r.P[6][1] + 0.05 + 0.2, r.z]); } pipe(m, pts, 0.014, ch, 0, 6); [2, 5, 8, 10].forEach(function (i5) { var r = rows[i5]; pipe(m, [[s * r.P[6][0] * 0.92, r.P[6][1] + 0.05, r.z], [s * r.P[6][0] * 0.92, r.P[6][1] + 0.25, r.z]], 0.012, ch, 0, 5); });
      bbox(m, s * Wd * 0.9 - 0.04, 0.64, -L + 0.4, s * Wd * 0.9 + 0.04, 0.68, -L + 0.55, 0.01, ch); ellG(m, s * Wd * 0.95, 0.5, L * 0.55, 0.03, 0.03, 0.03, s > 0 ? '#20ff60' : '#ff2630', 1.0, 8, 4); });
    // twin outboards on the transom
    [-0.45, 0.45].forEach(function (x) { pod(m, rrect(1, 1, 0.45, 3), -L + 0.05, -L - 0.55, function (u) { return { x: x, y: 0.72, w: 0.32, h: lerp(0.42, 0.36, u) }; }, 6, '#1a1a1e', 0, true); bbox(m, x - 0.15, 0.95, -L - 0.5, x + 0.15, 0.97, -L - 0.1, 0.01, '#c4121c');
      bbox(m, x - 0.05, -0.45, -L - 0.34, x + 0.05, 0.52, -L - 0.2, 0.03, '#2a2a30'); tubG(m, [x, -0.42, -L - 0.2], [x, -0.42, -L - 0.42], 0.06, 0.04, '#3a3a40', 0, 10, { cap: 1 }); for (var p = 0; p < 3; p++) { var a = p / 3 * 6.2832; bbox(m, x - 0.01 + Math.cos(a) * 0.08, -0.42 + Math.sin(a) * 0.08 - 0.06, -L - 0.4, x + 0.01 + Math.cos(a) * 0.08, -0.42 + Math.sin(a) * 0.08 + 0.06, -L - 0.37, 0.005, '#8a8e96'); } });
    return m; }
  function buildDinghy(t, hex) { var m = new R3.Mesh(), L = t.len / 2, Wd = t.wid / 2, rr = 0.24;
    var path = []; for (var k = 0; k <= 24; k++) { var u = k / 24, a = lerp(-Math.PI / 2, Math.PI / 2, u); path.push([Math.sin(a) * (Wd - rr), 0.2 + Math.max(0, Math.cos(a) - 0.7) * 0.3, L * 0.45 + Math.cos(a) * L * 0.5]); }
    var full = [[-(Wd - rr), 0.2, -L + 0.15]].concat(path.slice(0, 12).map(function (p) { return p; })); full = []; for (var z = -L + 0.15; z < L * 0.45; z += 0.25) full.push([-(Wd - rr), 0.2, z]); path.forEach(function (p) { full.push(p); }); for (var z2 = L * 0.45 - 0.25; z2 > -L + 0.15; z2 -= 0.25) full.push([Wd - rr, 0.2, z2]); full.push([Wd - rr, 0.2, -L + 0.15]);
    for (var i = 0; i < full.length - 1; i++) tubG(m, full[i], full[i + 1], rr, rr, hex, 0, 14); full.forEach(function (p, i2) { if (i2 > 0 && i2 < full.length - 1) ellG(m, p[0], p[1], p[2], rr, rr, rr, hex, 0, 14, 6); });
    [full[0], full[full.length - 1]].forEach(function (p) { ellG(m, p[0], p[1], p[2], rr, rr, rr * 0.9, hex, 0, 14, 7); });
    for (var j = 1; j < full.length - 1; j += 2) { var p = full[j], q = full[j + 1] || p; tubG(m, [p[0] * 1.0 + (p[0] > 0 ? 0.24 : -0.24) * (Math.abs(p[0]) > 0.1 ? 1 : 0), p[1] + 0.06, p[2]], [q[0] + (q[0] > 0 ? 0.24 : -0.24) * (Math.abs(q[0]) > 0.1 ? 1 : 0), q[1] + 0.06, q[2]], 0.008, 0.008, '#e8e2d6', 0, 4); }
    bbox(m, -(Wd - rr), -0.05, -L + 0.1, Wd - rr, 0.0, L * 0.6, 0.02, '#3a3a40'); bbox(m, -(Wd - rr) - 0.05, -0.05, -L + 0.02, Wd - rr + 0.05, 0.42, -L + 0.12, 0.02, '#2a2a30'); bbox(m, -(Wd - rr), 0.18, -0.1, Wd - rr, 0.24, 0.18, 0.02, '#5a3a20');
    pod(m, rrect(1, 1, 0.45, 3), -L + 0.05, -L - 0.35, function (u) { return { y: 0.52, w: 0.26, h: 0.3 }; }, 5, '#1a1a1e', 0, true); bbox(m, -0.04, -0.3, -L - 0.25, 0.04, 0.4, -L - 0.15, 0.02, '#2a2a30'); tubG(m, [0, -0.28, -L - 0.15], [0, -0.28, -L - 0.32], 0.04, 0.03, '#3a3a40', 0, 8, { cap: 1 }); pipe(m, [[0, 0.62, -L - 0.05], [0, 0.66, -L + 0.45]], 0.018, '#1a1a1e', 0, 6); tubG(m, [0, 0.66, -L + 0.35], [0, 0.66, -L + 0.48], 0.026, 0.026, '#c4121c', 0, 8, { cap: 1 });
    return m; }
  /* update 232 (his report: "the default license plate is stretched and cropped"): the standard plates were a small
     square picture squeezed onto the long plate, so the number came out squashed and cut off. They are now drawn at the
     plate's own shape (4 to 1), the whole plate with its border, like the custom plates from Cream Customs. */
  var PL230 = null; function plates230() { if (PL230) return PL230; try { function tex(bg) { var c = document.createElement('canvas'); c.width = 256; c.height = 64; var g = c.getContext('2d'); g.fillStyle = '#12040a'; g.fillRect(0, 0, 256, 64); g.fillStyle = bg; g.fillRect(3, 3, 250, 58);
      g.fillStyle = '#12040a'; g.font = 'bold 44px "Archivo Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var tw = g.measureText('CC69 LDZ').width, k = Math.min(1, 226 / tw); g.save(); g.translate(128, 34); g.scale(k, 1); g.fillText('CC69 LDZ', 0, 0); g.restore(); return R3.texture(c, true); }
      var m = new R3.Mesh(); m.quad([-0.26, 0, 0], [0.26, 0, 0], [0.26, 0.13, 0], [-0.26, 0.13, 0], [0, 1, 1, 1, 1, 0, 0, 0], [0, 0, 1, 1], [0.55, 0.55, 0.55], [0, 0, 1]); m.upload(); PL230 = { m: m, f: tex('#f4f0e0'), r: tex('#ffd23a') }; } catch (e) { PL230 = null; } return PL230; }
  /* the driver's door, cut from the body itself (the same curves, the window in it, a trimmed inside face and edges), and the
     dark opening it leaves */
  function doorOf(type, hex) { var B = buildGrid(spec(type)); if (!B.dz || B.lo.cab) return null; var z1 = B.dz[0], z0 = B.dz[1]; if (z1 - z0 < 0.4) return null; var dm = new R3.Mesh(), gp = new R3.Mesh(), NZ = Math.max(3, Math.round((z1 - z0) / 0.1)), hx = -sp(B, z1, 6, 0).p[0] - 0.012, J0 = 4, J1 = 10, trim = '#2a1418';
    function P(z, u, d) { var q = sp(B, z, u, d || 0); return { p: [-q.p[0] - hx, q.p[1], q.p[2] - z1], n: [-q.n[0], q.n[1], q.n[2]] }; }
    var top = J1; for (var i = 0; i < NZ; i++) { var za = z1 - (z1 - z0) * i / NZ, zb = z1 - (z1 - z0) * (i + 1) / NZ; for (var j = J0; j < J1; j++) { var gl = j === 9, cc = col(gl ? '#16222e' : j === 8 ? '#141214' : hex, gl ? 1.2 : 1), A = P(za, j, 0.006), Bq = P(zb, j, 0.006), Cq = P(zb, j + 1, 0.006), Dq = P(za, j + 1, 0.006);
        Q4(dm, Dq.p, Cq.p, Bq.p, A.p, Dq.n, Cq.n, Bq.n, A.n, cc); var Ai = P(za, j, -0.05), Bi = P(zb, j, -0.05), Ci = P(zb, j + 1, -0.05), Di = P(za, j + 1, -0.05), ni = [-A.n[0], -A.n[1], -A.n[2]];
        Q4(dm, Ai.p, Bi.p, Ci.p, Di.p, ni, ni, ni, ni, col(gl ? '#16222e' : trim));
        var g0 = P(za, j, 0.003), g1 = P(zb, j, 0.003), g2 = P(zb, j + 1, 0.003), g3 = P(za, j + 1, 0.003); [g0, g1, g2, g3].forEach(function (q) { q.p[0] += hx; q.p[2] += z1; }); Q4(gp, g3.p, g2.p, g1.p, g0.p, g0.n, g0.n, g0.n, g0.n, col('#0a0608')); } }
    // the edges: front, back, bottom, top
    for (var j2 = J0; j2 < J1; j2++) [z1, z0].forEach(function (z) { var a = P(z, j2, 0.006), b = P(z, j2 + 1, 0.006), c = P(z, j2 + 1, -0.05), d = P(z, j2, -0.05); Q4f(dm, a.p, b.p, c.p, d.p, col(trim), 0, z === z1); });
    for (var i2 = 0; i2 < NZ; i2++) { var zA = z1 - (z1 - z0) * i2 / NZ, zB = z1 - (z1 - z0) * (i2 + 1) / NZ; [J0, J1].forEach(function (j3) { var a = P(zA, j3, 0.006), b = P(zB, j3, 0.006), c = P(zB, j3, -0.05), d = P(zA, j3, -0.05); Q4f(dm, a.p, b.p, c.p, d.p, col(j3 === J1 ? '#141214' : trim), 0, j3 === J0); }); }
    // the handle and the mirror stay on the door
    var hz = (B.doors4 ? B.mid + 0.16 : B.sideB + 0.35) - z1, ha = P(z1 + hz, 7.4, 0.012); bbox(dm, ha.p[0] - 0.025, ha.p[1] - 0.022, ha.p[2] - 0.11, ha.p[0], ha.p[1] + 0.022, ha.p[2] + 0.01, 0.01, '#d8dde6'); bbox(dm, ha.p[0] + 0.04, ha.p[1] - 0.06, ha.p[2] - 0.16, ha.p[0] + 0.07, ha.p[1] + 0.02, ha.p[2] + 0.02, 0.01, '#3a2a2a');
    return { door: dm.upload(), gap: gp.upload(), hinge: [hx, 0, z1] }; }
  /* the lorry's box: a ribbed steel container with corner posts, rails, and rear doors with locking bars */
  function container(m, x0, y0, z0, x1, y1, z1, hex) { var dk = '#1e1e22', st = '#8a8e96'; bbox(m, x0 + 0.03, y0, z0 + 0.03, x1 - 0.03, y1, z1 - 0.03, 0.02, hex);
    var n = Math.floor((z1 - z0 - 0.3) / 0.22); for (var k = 0; k <= n; k++) { var z = z0 + 0.15 + k * (z1 - z0 - 0.3) / n; [-1, 1].forEach(function (s) { var x = s > 0 ? x1 - 0.03 : x0 + 0.03; bbox(m, Math.min(x, x + s * 0.035), y0 + 0.12, z - 0.05, Math.max(x, x + s * 0.035), y1 - 0.12, z + 0.05, 0.012, hex); }); }
    for (var k2 = 0; k2 <= 8; k2++) { var x2 = lerp(x0 + 0.2, x1 - 0.2, k2 / 8); bbox(m, x2 - 0.05, y1 - 0.01, z0 + 0.15, x2 + 0.05, y1 + 0.03, z1 - 0.15, 0.012, hex); }
    [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].forEach(function (c) { bbox(m, c[0] - 0.06, y0 - 0.02, c[1] - 0.06, c[0] + 0.06, y1 + 0.05, c[1] + 0.06, 0.015, dk); });
    [y0, y1 - 0.06].forEach(function (y) { [-1, 1].forEach(function (s) { var x = s > 0 ? x1 : x0; bbox(m, x - 0.05, y, z0, x + 0.05, y + 0.1, z1, 0.015, dk); }); bbox(m, x0, y, z1 - 0.05, x1, y + 0.1, z1 + 0.05, 0.015, dk); bbox(m, x0, y, z0 - 0.05, x1, y + 0.1, z0 + 0.05, 0.015, dk); });
    bbox(m, -0.006, y0 + 0.1, z0 - 0.06, 0.006, y1 - 0.1, z0 - 0.02, 0.003, '#0a0a0c');
    [-0.75, -0.3, 0.3, 0.75].forEach(function (f) { var x = f * (x1 - x0) / 2; tubG(m, [x, y0 + 0.1, z0 - 0.09], [x, y1 - 0.1, z0 - 0.09], 0.022, 0.022, st, 0, 6, { cap: 1, cap0: 1 }); [y0 + 0.2, y1 - 0.2].forEach(function (y) { bbox(m, x - 0.05, y - 0.04, z0 - 0.1, x + 0.05, y + 0.04, z0 - 0.04, 0.01, st); });
      bbox(m, x - 0.02, (y0 + y1) / 2 - 0.2, z0 - 0.14, x + 0.02 + (f < 0 ? 0.12 : -0.12) * 0, (y0 + y1) / 2 + 0.02, z0 - 0.1, 0.01, st); });
    [-1, 1].forEach(function (s) { ellG(m, s * (x1 - 0.15), y0 + 0.1, z0 - 0.07, 0.07, 0.045, 0.02, '#ff2630', 0.9, 8, 3); ellG(m, s * (x1 - 0.32), y0 + 0.1, z0 - 0.07, 0.05, 0.04, 0.02, '#ffa020', 0.8, 8, 3); });
    bbox(m, x0 + 0.2, y0 - 0.3, z0 + 0.02, x1 - 0.2, y0 - 0.22, z0 + 0.1, 0.015, '#d8a830'); for (var b = 0; b < 6; b++) bbox(m, lerp(x0 + 0.2, x1 - 0.2, b / 6) + 0.02, y0 - 0.3, z0 + 0.0, lerp(x0 + 0.2, x1 - 0.2, (b + 0.5) / 6), y0 - 0.22, z0 + 0.02, 0.005, '#c4121c'); }
  /* the people in the open ones */
  var SEATAT = { buggy: [-0.27, 0.5, -0.1], kart: [0, 0.18, -0.38], boat: [-0.42, 0.06, -0.35], dinghy: [0, 0.12, -1.0] };
  /* ===================== MAKING AND DRAWING THEM ===================== */
  var NEW = { suv: 1, pickup: 1, coupe: 1, supercar: 1 }, OPEN = { buggy: 1, kart: 1, boat: 1, dinghy: 1, moto: 1, bmx: 1, scooter: 1 };
  function handled(t) { return t && (LOFT[t.body] && t.cls === 'car' || OPEN[t.body]); }
  window.VEH230 = function (type) { return handled(VT[type]); };
  /* every colour of a model shares one build: the body is made once in a marker colour and repainted per colour (a quick
     copy), and the glass and the lamps are shared; a light far version (the skin only) is used beyond 30m */
  /* shared meshes are handed out as views that cannot be freed (other code frees a rebuilt model's glass and wheels) */
  function keep(m) { if (!m) return m; var w = Object.create(m); w.free = function () {}; return w; }
  var SENT = '#fe01fd', BASE = {}, LOB = {}, CONT = {};
  function baseBody(type) { if (BASE[type]) return BASE[type]; var r = bodyCar(type, SENT), B = spec(type); var a = new Float32Array(r.m.a); BASE[type] = { a: a, gm: r.gm.n ? r.gm.upload() : null, hl: B.hl && B.hl.n ? B.hl.upload() : null }; return BASE[type]; }
  function paintMesh(a0, hex, extra) { var a = new Float32Array(a0.length + (extra ? extra.length : 0)); a.set(a0); if (extra) a.set(extra, a0.length); var c = col(hex);
    for (var i = 0; i < a0.length; i += 16) { var g = a[i + 10]; if (g > 0 && g < 0.01) { var r = a[i + 9], b = a[i + 11]; if (Math.abs(r / g - 254) < 1.5 && Math.abs(b / g - 253) < 1.5) { var k = g / (0.5 / 255); a[i + 9] = c[0] * k; a[i + 10] = c[1] * k; a[i + 11] = c[2] * k; } } }
    var m = new R3.Mesh(); m.a = a; m.n = a.length / 16; return m; }
  function contArr(type, hex) { var key = type + hex; if (CONT[key]) return CONT[key]; var t = VT[type], B = spec(type), m = new R3.Mesh(); container(m, -B.Wd, 0.95, -B.L, B.Wd, t.hgt, B.L * 0.34, hex); return (CONT[key] = new Float32Array(m.a)); }
  function loBody(type) { if (LOB[type]) return LOB[type]; var B0 = spec(type), B = {}; for (var k in B0) B[k] = B0[k]; B.G = null; var S = B.S, Z = []; for (var i = 0; i < S.length - 1; i++) { var a = S[i].z, b = S[i + 1].z, n = Math.max(1, Math.ceil((a - b) / 0.45)); for (var q = 0; q < n; q++) Z.push(a - (a - b) * q / n); } Z.push(S[S.length - 1].z); B.zs = Z; buildGrid(B);
    var m = new R3.Mesh(), G = B.G, NJ = G[0].p.length, lo = B.lo; for (var i2 = 0; i2 < G.length - 1; i2++) { var A = G[i2], C2 = G[i2 + 1], zm = (A.z + C2.z) / 2, sk = B.S[segOf(B, zm)].k, cab = A.s.cf > 0.9 && C2.s.cf > 0.9;
      for (var j = 0; j < NJ - 1; j++) { if (B.t.body === 'pickup' && zm < B.sideB - 0.14 && zm > B.S[B.S.length - 1].z + 0.1 && j >= 8) continue; var fc = faceCol(B, j, zm, SENT, { cab: cab, k: sk, gl: Math.max(A.s.cf, C2.s.cf) > 0.4 && (!lo.glass || (zm > B.gl[0] && zm < B.gl[1])) }), cc = col(fc.glass ? '#1a2430' : fc.c);
        [1, -1].forEach(function (s) { function P(r, k) { return [r.p[k][0] * s, r.p[k][1], r.p[k][2]]; } function N(r, k) { return [r.n[k][0] * s, r.n[k][1], r.n[k][2]]; } Q4(m, P(A, j), P(C2, j), P(C2, j + 1), P(A, j + 1), N(A, j), N(C2, j), N(C2, j + 1), N(A, j + 1), cc); }); } }
    [0, G.length - 1].forEach(function (i3) { var r = G[i3], n = [0, 0, i3 ? -1 : 1], ce = [0, (B.low + r.s.top) / 2, r.z]; for (var j2 = 0; j2 < NJ - 1; j2++) [1, -1].forEach(function (s) { T3(m, ce, [r.p[j2][0] * s, r.p[j2][1], r.z], [r.p[j2 + 1][0] * s, r.p[j2 + 1][1], r.z], n, n, n, col(j2 <= 3 ? '#0c0a0b' : SENT)); }); });
    if (lo.cab) boxC(m, -B.Wd, 0.95, -B.L, B.Wd, B.t.hgt, B.L * 0.34, '#8a5a4a');
    return (LOB[type] = new Float32Array(m.a)); }
  /* build the shared parts a few at a time once the game is running, so the first sight of each model does not stutter */
  setTimeout(function warm() { var ks = Object.keys(VT).filter(function (k) { var t = VT[k]; return t && LOFT[t.body] && t.cls === 'car' && !BASE[k]; }); if (!ks.length) return; try { baseBody(ks[0]); loBody(ks[0]); } catch (e) {} setTimeout(warm, 250); }, 4000);
  var vm0 = vmesh; vmesh = function (type, colI) { var o = vm0(type, colI), t = VT[type]; if (!o || o.v230 || !handled(t)) return o; var hex = t.col[colI % t.col.length];
    try { var body, shared = null, wr = o.wr;
      if (LOFT[t.body]) { var bb = baseBody(type), B = spec(type), extra = null; if (LOFT[t.body].cab) extra = contArr(type, ['#a8452c', '#2a5a8a', '#3a6a3a', '#c8ccd0'][hex.charCodeAt(2) % 4]); body = paintMesh(bb.a, hex, extra); shared = bb; o.bodyLo = paintMesh(loBody(type), hex, null).upload(); var dd = doorOf(type, hex); if (dd) { o.door = dd.door; o.gap = dd.gap; o.hinge = dd.hinge; } }
      else if (t.body === 'buggy') { body = buildBuggy(t, hex); wr = 0.45; } else if (t.body === 'kart') { body = buildKart(t, hex); wr = 0.25; }
      else if (t.body === 'moto') { body = buildMoto(t, hex, false); wr = 0.33; } else if (t.body === 'bmx') { body = buildMoto(t, hex, true); wr = 0.3; } else if (t.body === 'scooter') { body = buildScooter(t, hex); wr = 0.1; }
      else if (t.body === 'boat') body = buildBoat(t, hex); else if (t.body === 'dinghy') body = buildDinghy(t, hex);
      if (!body) return o; if (o.body && o.body.free) o.body.free(); o.body = body.upload(); if (shared && shared.gm) { if (o.glassM && o.glassM.free) o.glassM.free(); o.glassM = keep(shared.gm); } o.hl = shared ? shared.hl : null; o.wr = wr;
      var cls = t.cls, kind = t.body === 'buggy' ? 'off' : cls === 'bike' ? 'bike' : 'car', ww = t.body === 'buggy' ? 0.36 : cls === 'bike' ? (t.body === 'bmx' ? 0.06 : 0.14) : t.body === 'kart' ? 0.24 : lo0(t) ? 0.34 : t.body === 'muscle' || t.body === 'suv' ? 0.3 : 0.26;
      if (cls === 'car' || cls === 'bike') { o.wheel = keep(wheel230(wr, ww, t.body === 'buggy' ? 4 : t.body === 'truck' || t.body === 'van' ? 6 : t.body === 'bmx' ? 7 : t.body === 'moto' ? 1 : 0, t.body === 'buggy' || t.body === 'moto' ? 1 : 0, kind)); o.ww = ww; o.wkind = kind; } else if (t.body === 'scooter') { o.wheel = keep(wheel230(0.1, 0.05, 6, 1, 'bike')); }
    } catch (e) { if (!window.__v230e) { window.__v230e = 1; console.warn('veh230', type, e); } return o; }
    o.v230 = 1; return o; };
  function lo0(t) { return LOFT[t.body] && LOFT[t.body].cab; }
  /* the parts from Cream Customs */
  CUSTS.rims = RIMS; CUSTS.rimcol = RIMC.map(function (q) { return [q[0], q[1]]; });
  CUSTS.tint = [['None', 0], ['Light', 500], ['Dark', 800], ['Limo', 1200]];
  CUSTS.kit = [['Stock', 0], ['Street Kit', 3500], ['Race Kit', 7500]];
  CUSTS.hood = [['Stock', 0], ['Scoop', 1500], ['Vents', 1300], ['Carbon', 2200]];
  CUSTS.exhaust = [['Stock', 0], ['Twin Tips', 900], ['Quad Tips', 1600], ['Side Pipes', 2400]];
  CUSTS.roof = [['None', 0], ['Roof Rack', 700], ['Light Bar', 1400], ['Roof Scoop', 1600]];
  CUSTS.susp = [['Stock', 0], ['Lowered', 1200], ['Slammed', 2200], ['Lifted', 1800]];
  CUSTS.lights = [['Standard', 0, null], ['Xenon Blue', 700, [0.6, 0.85, 1.3]], ['Gold', 700, [1.3, 1.0, 0.45]], ['Red', 700, [1.4, 0.35, 0.35]], ['Purple', 700, [1.0, 0.5, 1.4]], ['Green', 700, [0.5, 1.4, 0.6]]];
  if (CUSTS.spoiler && !CUSTS.spoiler.some(function (q) { return q[0] === 'Ducktail'; })) CUSTS.spoiler.push(['Ducktail', 1500]);
  var PARTS = {};
  function partMesh(type, kind, i, hex) { var key = type + ':' + kind + ':' + i + ':' + hex; if (PARTS[key] !== undefined) return PARTS[key]; var B = spec(type); if (!B || !i) return (PARTS[key] = null); buildGrid(B); var m = new R3.Mesh(), L = B.L, low = B.low, zf = B.S[0].z, zb = B.S[B.S.length - 1].z, fw = secAt(B, zf).w, bw = secAt(B, zb).w, dk = '#141416', ch = '#d8dde6';
    var wsF = B.S.filter(function (s, k) { return s.k === 'g' && k < B.S.length - 1 && B.S[k + 1].top > s.top + 0.2; })[0], wsZ = wsF ? wsF.z : L * 0.4;
    if (kind === 'kit') { bbox(m, -fw * 0.95, low - 0.06, zf + 0.05, fw * 0.95, low - 0.02, zf + 0.26, 0.015, dk); // the splitter
      [-1, 1].forEach(function (s) { var pts = []; for (var z = L * 0.52; z > -L * 0.52; z -= 0.25) { var sc = secAt(B, z); pts.push([s * (sc.w + 0.02), low + 0.04, z]); } pod(m, rrect(1, 1, 0.4, 2), L * 0.5, -L * 0.5, function (u) { var sc = secAt(B, lerp(L * 0.5, -L * 0.5, u)); return { x: s * (sc.w + 0.005), y: low + 0.06, w: 0.07, h: 0.1 }; }, 10, hex, 0, true); });
      bbox(m, -bw * 0.85, low - 0.06, zb - 0.22, bw * 0.85, low + 0.0, zb + 0.02, 0.015, dk); for (var k = -4; k <= 4; k++) bbox(m, k * bw * 0.19 - 0.007, low - 0.07, zb - 0.2, k * bw * 0.19 + 0.007, low - 0.01, zb - 0.02, 0.003, '#2a2a30');
      if (i === 2) { [-1, 1].forEach(function (s) { [0, 1].forEach(function (q) { bbox(m, s * fw * 0.86 - 0.08, low + 0.18 + q * 0.09, zf + 0.12 - q * 0.04, s * fw * 0.86 + 0.08, low + 0.2 + q * 0.09, zf + 0.22 - q * 0.04, 0.005, dk); }); B.ax.forEach(function (az) { var pts = []; for (var a = 0.15; a <= Math.PI - 0.15; a += Math.PI / 10) { var z = az + Math.cos(a) * (B.R + 0.03), sc = secAt(B, z); pts.push([s * (sc.w + 0.05), B.wr + Math.sin(a) * (B.R + 0.03), z]); } pipe(m, pts, 0.045, hex, 0, 8); }); }); } }
    else if (kind === 'hood') { var z0 = zf - 0.08 * L, z1 = wsZ + 0.05;
      if (i === 1) { pod(m, rrect(1, 1, 0.3, 3), z0 - 0.15, z1 + 0.2, function (u) { return { y: topAt(B, lerp(z0 - 0.15, z1 + 0.2, u)) + 0.035, w: 0.55, h: 0.03 + 0.11 * sst(0, 0.5, u) }; }, 10, hex, 0, true); bbox(m, -0.22, topAt(B, z0 - 0.15) + 0.02, z0 - 0.17, 0.22, topAt(B, z0 - 0.15) + 0.14, z0 - 0.12, 0.02, '#050505'); }
      else if (i === 2) { [-1, 1].forEach(function (s) { for (var k2 = 0; k2 < 5; k2++) { var z = lerp(z0 - 0.1, z1 + 0.2, 0.3 + k2 * 0.1), y = topAt(B, z) + 0.012; bbox(m, s * 0.18 - 0.14, y, z - 0.015, s * 0.18 + 0.14, y + 0.02, z + 0.015, 0.006, '#0a0a0c'); } }); }
      else if (i === 3) { for (var z2 = z0; z2 > z1; z2 -= 0.05) { var sa = secAt(B, z2), sb = secAt(B, z2 - 0.05); var wa = sa.w * 0.82, wb = sb.w * 0.82; Q4f(m, [-wa, sa.top + 0.022, z2], [wa, sa.top + 0.022, z2], [wb, sb.top + 0.022, z2 - 0.05], [-wb, sb.top + 0.022, z2 - 0.05], col(((Math.floor(z2 * 40)) % 2) ? '#1c1c20' : '#26262a')); } } }
    else if (kind === 'exhaust') { var ez = zb - 0.18;
      if (i === 1 || i === 2) [-1, 1].forEach(function (s) { (i === 1 ? [0.5] : [0.4, 0.62]).forEach(function (f) { var x = s * bw * f; tubG(m, [x, low + 0.02, zb + 0.05], [x, low + 0.02, ez - 0.05], 0.065, 0.07, ch, 0, 16); tubG(m, [x, low + 0.02, ez - 0.05], [x, low + 0.02, ez - 0.048], 0.06, 0.06, '#050505', 0, 14, { cap: 1 }); tubG(m, [x, low + 0.02, ez - 0.045], [x, low + 0.02, ez - 0.044], 0.04, 0.04, '#ff6a20', 0.3, 10, { cap: 1 }); }); });
      if (i === 3) [-1, 1].forEach(function (s) { var x0 = s * (secAt(B, 0).w + 0.06); pipe(m, [[x0 * 0.9, low + 0.03, L * 0.35], [x0, low + 0.08, L * 0.3], [x0, low + 0.08, -L * 0.42], [x0 * 1.02, low + 0.1, -L * 0.48]], 0.055, ch, 0, 12); tubG(m, [x0 * 1.02, low + 0.1, -L * 0.48], [x0 * 1.02, low + 0.1, -L * 0.485], 0.05, 0.05, '#050505', 0, 10, { cap: 1 }); }); }
    else if (kind === 'roof') { var rz0 = B.sideF - 0.05, rz1 = B.sideB + 0.05, rm = (rz0 + rz1) / 2, rt = topAt(B, rm);
      if (i === 1) { [-1, 1].forEach(function (s) { pipe(m, [[s * B.Wd * 0.58, topAt(B, rz0) + 0.03, rz0], [s * B.Wd * 0.58, topAt(B, rz0) + 0.08, rz0 - 0.08], [s * B.Wd * 0.58, topAt(B, rz1) + 0.08, rz1 + 0.08], [s * B.Wd * 0.58, topAt(B, rz1) + 0.03, rz1]], 0.018, '#1a1a1e', 0, 6); }); for (var cb = 0; cb < 3; cb++) { var z3 = lerp(rz0 - 0.1, rz1 + 0.1, cb / 2); pipe(m, [[-B.Wd * 0.6, topAt(B, z3) + 0.09, z3], [B.Wd * 0.6, topAt(B, z3) + 0.09, z3]], 0.016, '#1a1a1e', 0, 6); } bbox(m, -0.45, rt + 0.1, rm - 0.5, 0.45, rt + 0.3, rm + 0.45, 0.06, '#2a2a30'); }
      if (i === 2) { var lz = rz0 - 0.1; bbox(m, -B.Wd * 0.7, topAt(B, lz) + 0.06, lz - 0.06, B.Wd * 0.7, topAt(B, lz) + 0.1, lz + 0.03, 0.015, '#1a1a1e'); for (var lk = 0; lk < 5; lk++) { var lx = lerp(-B.Wd * 0.6, B.Wd * 0.6, lk / 4); tubG(m, [lx, topAt(B, lz) + 0.16, lz - 0.05], [lx, topAt(B, lz) + 0.16, lz + 0.06], 0.06, 0.06, '#1a1a1e', 0, 12); ellG(m, lx, topAt(B, lz) + 0.16, lz + 0.065, 0.05, 0.05, 0.01, '#fff8e0', 1.0, 10, 3); } }
      if (i === 3) { pod(m, rrect(1, 1, 0.35, 3), rz0 - 0.05, rm, function (u) { return { y: topAt(B, lerp(rz0 - 0.05, rm, u)) + 0.02, w: 0.42, h: 0.02 + 0.12 * sst(0, 0.7, u) }; }, 8, hex, 0, true); bbox(m, -0.17, rt + 0.02, rz0 - 0.08, 0.17, rt + 0.12, rz0 - 0.03, 0.02, '#050505'); } }
    else if (kind === 'spoiler') { var dz = zb + 0.18, dt = topAt(B, dz), wW = secAt(B, dz).w;
      if (i === 1) { pod(m, rrect(1, 1, 0.4, 2), zb + 0.32, zb + 0.06, function (u) { return { y: topAt(B, lerp(zb + 0.32, zb + 0.06, u)) + 0.02 + u * 0.04, w: wW * 1.7, h: 0.025 }; }, 4, hex, 0, true); }
      else if (i === 4) { pod(m, rrect(1, 1, 0.4, 3), zb + 0.45, zb + 0.02, function (u) { return { y: topAt(B, lerp(zb + 0.45, zb + 0.02, u)) + 0.02 + u * u * 0.12, w: wW * 1.85, h: 0.03 + u * 0.04 }; }, 8, hex, 0, true); }
      else { var hh = i === 3 ? 0.5 : 0.28, ww2 = i === 3 ? B.Wd + 0.06 : B.Wd - 0.08, wz = zb + (i === 3 ? 0.16 : 0.24), wy = dt + hh;
        [-1, 1].forEach(function (s) { if (i === 3) pipe(m, [[s * (B.Wd - 0.42), topAt(B, wz + 0.1), wz + 0.1], [s * (B.Wd - 0.42), wy + 0.06, wz - 0.05], [s * (B.Wd - 0.42), wy + 0.08, wz - 0.12]], 0.025, '#1a1a1e', 0, 8); else bbox(m, s * (B.Wd - 0.35) - 0.025, topAt(B, wz), wz - 0.08, s * (B.Wd - 0.35) + 0.025, wy, wz + 0.08, 0.01, '#1a1a1e');
          bbox(m, s * ww2 - 0.015, wy - 0.12, wz - 0.24, s * ww2 + 0.015, wy + 0.12, wz + 0.12, 0.008, i === 3 ? '#12040a' : hex); });
        var wp = [[0, 0.02], [0.1, 0.04], [0.28, 0.035], [0.36, 0.01], [0.28, -0.01], [0.1, -0.005], [0, -0.01]]; sweep(m, wp.map(function (q) { return [q[0] - 0.18, q[1]]; }), function (u) { return { o: [lerp(-ww2, ww2, u), wy, wz - 0.06], u: [0, 0, -1], v: [0, 1, 0], su: 1, sv: 1.6 }; }, 2, hex, 0, true); } }
    PARTS[key] = m.n ? m.upload() : null; return PARTS[key]; }
  var sp0 = spoilerMesh, EMPTY = null; spoilerMesh = function (type, kind, hex) { var t = VT[type]; if (t && LOFT[t.body] && t.cls === 'car' && spec(type)) return partMesh(type, 'spoiler', kind, hex) || EMPTY || (EMPTY = new R3.Mesh().upload()); return sp0(type, kind > 3 ? 1 : kind, hex); };
  /* performance: a turbo and tyres, and the suspension changes the grip */
  CUSTS.turbo = [['None', 0], ['Stage 1', 4000], ['Stage 2', 9500]];
  CUSTS.tyres = [['Stock', 0], ['Sport', 1500], ['Semi-Slick', 3500], ['Off-Road', 2500]];
  var ac0 = applyCust; applyCust = function (v) { ac0(v); var c = v.cust; if (!c || !v.t || v.t === VT[v.type]) return; var t = v.t, tb = c.turbo || 0; t.acc *= 1 + 0.1 * tb; t.top *= 1 + 0.03 * tb; t.grip *= [1, 1.06, 1.13, 1.02][c.tyres || 0] * [1, 1.03, 1.05, 0.98][c.susp || 0]; if (c.tyres === 3 || c.susp === 3) t.offroad = 1; };
  window.CUSTOK230 = function (type, key) { var t = VT[type]; if (!t) return false; var car = !!(LOFT[t.body] && t.cls === 'car'), lorry = car && LOFT[t.body].cab;
    if (key === 'rims' || key === 'rimcol' || key === 'tint' || key === 'lights' || key === 'hood' || key === 'exhaust') return car; if (key === 'kit' || key === 'roof') return car && !lorry; if (key === 'susp' || key === 'tyres') return t.cls === 'car'; return true; };
  /* drawing: custom wheels, calipers, the headlamps (in their colour), tint, the parts, the suspension; and the riders */
  var dv = drawVeh; drawVeh = function (v) { var t = v.t, T0 = VT[v.type]; if (!handled(T0)) return dv(v); var VM = vmesh(v.type, v.col), c = v.cust || {}, rd = R3.draw, cd2 = (v.x - CAM.x) * (v.x - CAM.x) + (v.z - CAM.z) * (v.z - CAM.z), far = cd2 > 55 * 55;
    var wm = VM.wheel; if (VM.wkind === 'car' && (c.rims || c.rimcol)) wm = wheel230(VM.wr, VM.ww, c.rims || 0, c.rimcol || 0, 'car');
    var dy = [0, -0.05, -0.1, 0.12][c.susp || 0], tintN = c.tint || 0, gt = [[1, 1], [0.7, 1.25], [0.45, 1.5], [0.2, 1.9]][tintN];
    var lod = cd2 > 30 * 30 && VM.bodyLo && v !== (P && P.veh), wlo = lod ? lowWheel(VM.wr, VM.ww || 0.26) : null; R3.draw = function (m, tex, o) { if (lod && m === VM.body) m = VM.bodyLo; if (m === VM.wheel) m = wlo || wm; if (dy && o && o.m && m !== wm && m !== wlo && m !== VM.sh) { var q = new Float32Array(o.m); q[13] += dy; var o2 = {}; for (var k in o) o2[k] = o[k]; o2.m = q; o = o2; }
      if (m === VM.glassM && tintN && o) { var o3 = {}; for (var k3 in o) o3[k3] = o[k3]; var tn = o.tint || [0.82, 0.82, 0.82]; o3.tint = [tn[0] * gt[0], tn[1] * gt[0], tn[2] * gt[0]]; if (o3.alpha !== undefined && o3.alpha < 1) o3.alpha = Math.min(0.97, o3.alpha * gt[1]); o = o3; }
      if ((m === VM.body || m === VM.bodyLo) && o && !o.rim && !v.dead) { var o4 = {}; for (var k4 in o) o4[k4] = o[k4]; o4.rim = 0.18; o = o4; }
      return rd.call(this, m, tex, o); };
    try { dv(v); } finally { R3.draw = rd; }
    if (far || v.dead) return; var M = MD(v.x, v.y + dy, v.z, v.a, v.pitch, v.roll), hex = T0.col[v.col % T0.col.length];
    if (VM.hl) { var lc = CUSTS.lights[c.lights || 0], tn2 = lc && lc[2] ? lc[2] : [1, 1, 1]; rd.call(R3, VM.hl, ATT, { m: M, lit: false, tint: tn2 }); }
    if (VM.wkind === 'car' && cd2 < 30 * 30) { var L = t.len / 2, Wd = t.wid / 2, cm = caliper(VM.wr, VM.ww), Mw = MD(v.x, v.y, v.z, v.a, v.pitch, v.roll); [[Wd, L * 0.66, 1], [-Wd, L * 0.66, 1], [Wd, -L * 0.66, 0], [-Wd, -L * 0.66, 0]].forEach(function (w) { R3.draw(cm, ATT, { m: MM(Mw, MD(w[0], VM.wr, w[1], w[2] ? (v.steer || 0) * 0.5 : 0, 0, 0)) }); }); }
    if (LOFT[T0.body] && T0.cls === 'car' && !c.plate && cd2 < 45 * 45) { var PL = plates230(); if (PL) { var B0 = spec(v.type), zf0 = B0.S[0].z, zb0 = B0.S[B0.S.length - 1].z; var pk = 0.5 + 0.4 * (window.dayLight ? dayLight(G.time || 12) : 1); R3.draw(PL.m, PL.f, { m: MM(M, MD(0, B0.low + 0.048, zf0 + 0.158, 0, 0, 0, 1.17)), tint: [pk, pk, pk], lit: false, offset: 2 }); R3.draw(PL.m, PL.r, { m: MM(M, MD(0, B0.low + 0.298, zb0 - 0.068, Math.PI, 0, 0, 1.17)), tint: [pk, pk, pk], lit: false, offset: 2 }); } }
    if (LOFT[T0.body] && T0.cls === 'car') ['kit', 'hood', 'exhaust', 'roof'].forEach(function (k) { if (c[k]) { var pm = partMesh(v.type, k, c[k], hex); if (pm) R3.draw(pm, ATT, { m: M, rim: 0.18 }); } });
    // the riders in the open ones
    var S = SEATAT[T0.body]; if (S && v.driver && !(T0.cls === 'bike')) { var dr = v.driver, rig = dr === P ? RIGS[P.rig || 'cumhead'] : dr.rig; if (dr === P && window.FP213 && FP213()) rig = null; else if (!rig || typeof rig !== 'object') rig = rigOf(rig === undefined ? 0 : rig); if (rig) { var cs = Math.cos(v.a), sn = Math.sin(v.a), x = v.x + S[0] * cs + S[2] * sn, z = v.z - S[0] * sn + S[2] * cs, Q = pose0(); poseSit(Q); Q.y = -0.35; Q.sh[0] = [1.25, 0.12, 0]; Q.sh[1] = [1.25, 0.12, 0]; Q.el[0] = Q.el[1] = 0.6;
      if (T0.body === 'dinghy') { Q.sh[0] = [0.6, 0.3, 0]; Q.sh[1] = [1.1, -0.2, 0]; } try { drawPerson(rig, x, v.y + S[1] + 0.35, z, v.a, Q, { noShadow: 1, still: 1 }); } catch (e) {} } } };
  /* the lorry's container goes on with the body; the old details layer is not drawn over the new bodies */
  window.CARDET230 = function (type) { return handled(VT[type]); };
  /* ===================== THE NEW CARS ===================== */
  LOFT.suv = { low: 0.52, belt: 1.18, st: [[1, 0.86, 0.9, 'b'], [0.95, 1.08, 0.97, 'b'], [0.8, 1.14, 1, 'b'], [0.5, 1.18, 1, 'g'], [0.24, 'H', 1, 'b'], [-0.9, 'H', 1, 'g'], [-0.97, 1.3, 1, 'b'], [-1, 0.9, 0.94, 'b']] };
  LOFT.pickup = { low: 0.5, belt: 1.12, st: [[1, 0.82, 0.9, 'b'], [0.95, 1.04, 0.97, 'b'], [0.78, 1.1, 1, 'b'], [0.5, 1.12, 1, 'g'], [0.26, 'H', 1, 'b'], [-0.12, 'H', 1, 'b'], [-0.16, 1.14, 1, 'b'], [-0.97, 1.14, 1, 'b'], [-1, 0.86, 0.95, 'b']] };
  LOFT.coupe = { low: 0.36, belt: 0.9, st: [[1, 0.6, 0.84, 'b'], [0.96, 0.82, 0.94, 'b'], [0.8, 0.88, 1, 'b'], [0.32, 0.9, 1, 'g'], [0.04, 'H', 0.97, 'b'], [-0.34, 'H', 0.97, 'g'], [-0.68, 0.92, 1, 'b'], [-0.96, 0.9, 1, 'b'], [-1, 0.62, 0.9, 'b']] };
  LOFT.supercar = { low: 0.26, belt: 0.72, st: [[1, 0.42, 0.78, 'b'], [0.94, 0.6, 0.94, 'b'], [0.66, 0.72, 1, 'b'], [0.4, 0.76, 1, 'g'], [-0.02, 'H', 0.94, 'b'], [-0.22, 'H', 0.94, 'g'], [-0.66, 0.84, 1, 'b'], [-0.95, 0.8, 1, 'b'], [-1, 0.5, 0.9, 'b']] };
  VT.suv = { n: 'Spunk Ranger', cls: 'car', top: 44, acc: 10, grip: 7.5, len: 4.8, wid: 2.0, hgt: 1.85, col: ['#2a2a30', '#f1e7d0', '#6a1a1a', '#3a4a2a', '#c8ccd0'], cost: 18000, body: 'suv', offroad: 1 };
  VT.pickup = { n: 'Load Bearer', cls: 'car', top: 40, acc: 9, grip: 7, len: 5.3, wid: 2.0, hgt: 1.8, col: ['#c4121c', '#2a3a5a', '#f1e7d0', '#3a3a3e'], cost: 14000, body: 'pickup', offroad: 1 };
  VT.coupe = { n: 'Creamline Coupe', cls: 'car', top: 50, acc: 12, grip: 7.8, len: 4.6, wid: 1.85, hgt: 1.3, col: ['#f1e7d0', '#2a6a6a', '#c4121c', '#12040a', '#ffe36a'], cost: 22000, body: 'coupe' };
  VT.supercar = { n: 'Cumborghini Jizzarro', cls: 'car', top: 74, acc: 20, grip: 10.5, len: 4.5, wid: 2.0, hgt: 1.12, col: ['#ffe36a', '#c4121c', '#5aff6a', '#12040a', '#ff7ab0'], cost: 180000, body: 'supercar' };
  if (typeof TRAFFICTYPES !== 'undefined') TRAFFICTYPES.push('suv', 'suv', 'pickup', 'pickup', 'coupe', 'supercar');
})();
