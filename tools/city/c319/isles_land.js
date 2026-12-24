/* ---------- update 319, isles_land.js: THE SPERM ISLES, the ground (his ask: "add things to the sperm isles cause theres nothing
   there") ----------
   The lie of the land, changed before anything is built on it: a real volcano (94 m, a crater, a track that winds up it), a table
   of rock with a lagoon under it for the falls, a bay for the wreck, a wide beach by the village, and level ground for the heads,
   the temple, the sanctum and the camps. ISL319 holds where it all is; the things themselves are in the isle files. ---------- */
var ISL319 = (function () { try {
  var PI = Math.PI, D = CITY.dist.map(function (d) { return d[2]; }).indexOf('isles'), I = { VC: { x: 3200, z: 1805, rim: 94, lava: 81, rc: 27, R: 205 } }, V = I.VC;
  function sm(k) { return k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k); } function mix(a, b, k) { return a + (b - a) * k; }
  function ns(x, z, s, q) { var i = Math.floor(x / s), j = Math.floor(z / s), u = x / s - i, v = z / s - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return mix(mix(hash2(i, j, q), hash2(i + 1, j, q), u), mix(hash2(i, j + 1, q), hash2(i + 1, j + 1, q), u), v); }
  I.ns = ns;
  /* every tile within R of a spot: f(tile, distance, x, z) */
  function each(x, z, R, f) { for (var j = Math.max(0, Math.floor((z - R) / CT)); j <= Math.min(MH - 1, Math.floor((z + R) / CT)); j++) for (var i = Math.max(0, Math.floor((x - R) / CT)); i <= Math.min(MW - 1, Math.floor((x + R) / CT)); i++) { var X = i * CT + 2, Z = j * CT + 2, d = Math.hypot(X - x, Z - z); if (d <= R) f(j * MW + i, d, X, Z); } }
  function wet(k) { return k === K_SEA || k === K_WATER || k === K_CREAM; }
  function clear(x, z, R) { CITY.clear = CITY.clear || []; for (var j = Math.floor((z - R) / CT); j <= Math.floor((z + R) / CT); j++) { var h = Math.sqrt(Math.max(0, R * R - Math.pow(j * CT + 2 - z, 2))); if (h > 0) CITY.clear.push([Math.floor((x - h) / CT), j, Math.ceil((x + h) / CT), j + 1]); } }
  /* level ground: flat to r, eased out into the land over w. Never the sea, never a road */
  function flat(x, z, r, w, y, kind) { each(x, z, r + w, function (t, d) { var k = KM[t]; if (wet(k) || k === K_ROAD || k === K_BRIDGE) return; HT[t] = mix(y, HT[t], sm((d - r) / w)); if (kind !== undefined && d < r) KM[t] = kind; }); clear(x, z, r + 1); }
  function at(x, z) { return HT[Math.floor(z / CT) * MW + Math.floor(x / CT)]; }

  /* ---- the volcano ---- */
  function cone(r) { var u = (r - V.rc) / (V.R - V.rc); return u >= 1 ? 5 : 5 + (V.rim - 5) * Math.pow(1 - Math.max(0, u), 1.5); }
  function rOf(h) { return V.rc + (V.R - V.rc) * (1 - Math.pow((h - 5) / (V.rim - 5), 1 / 1.5)); }
  I.cone = cone; I.flowOff = function (r) { return Math.sin(r * 0.043) * 9 * Math.min(1, Math.max(0, r - 30) / 40); }; /* how far to one side the lava has wandered, r metres from the middle */
  each(V.x, V.z, 250, function (t, r, X, Z) { var k = KM[t]; if (wet(k) || r > 245) return; var th = Math.atan2(Z - V.z, X - V.x), u = (r - V.rc) / (V.R - V.rc), h, n = ns(X, Z, 13, 5) - 0.5;
    if (r < V.rc) { var q = sm(Math.max(0, r - 14) / (V.rc - 14)); h = mix(V.lava - 5, V.rim, q); } else h = cone(r);
    if (r > V.rc) h += (Math.sin(th * 11 + ns(X, Z, 40, 7) * 5) * 1.7 + n * 3.4) * Math.max(0, 4 * Math.min(1, u) * (1 - Math.min(1, u)));
    /* where it runs over: a notch in the rim to the west, and the channel down to the sea */
    var off = I.flowOff(r), side = angDiff(PI, th) * r - off; if (Math.abs(angDiff(PI, th)) < 1.2) { if (r < 44) { var nk = sm(1 - Math.abs(side) / 11); h = mix(h, Math.min(h, r < 14 ? V.lava - 5 : V.lava - 1.4 - Math.max(0, r - 20) * 0.10), nk); } else h -= 2.4 * Math.exp(-side * side / 22) * Math.min(1, (r - 30) / 20); }
    var e = sm((r - 175) / 70); HT[t] = Math.max(1.2, mix(h, HT[t], e)); var edge = 138 + 34 * ns(X, Z, 26, 9); if (r < edge) KM[t] = K_ROCK; else if (KM[t] === K_ROCK) KM[t] = K_GRASS; });
  /* the track up: worked out from the top down, no steeper than one in four */
  (function () { var h = V.rim - 1, th = PI * 0.80, L = [], s = 0, ds = 2; while (h > 6.2 && s < 1400) { var r = rOf(h) + (h > V.rim - 3 ? 4 : 3), g = h > 60 ? 0.235 : 0.165, dh = g * ds, dr = Math.abs(rOf(h - dh) - rOf(h)), dt = Math.sqrt(Math.max(0.2, ds * ds - dr * dr)) / r; L.push([V.x + Math.cos(th) * r, h, V.z + Math.sin(th) * r, th, r]); th -= dt; h -= dh; s += ds; } L.reverse();
    /* the bottom of it: up from the landing place on the north-west shore, not out of the sea */
    L.splice(0, 43); var E = L[0], A = [[3097, 1.7, 1604], [3105, 4.6, 1621], [3110, 9.0, 1641], [3111.5, 14.6, 1661], [E[0], E[1], E[2]]], B = [], i, k; for (i = 0; i < A.length - 1; i++) { var a = A[i], b = A[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[2] - a[2]) / 2); for (k = 0; k < n; k++) { var x = mix(a[0], b[0], k / n), z = mix(a[2], b[2], k / n); B.push([x, mix(a[1], b[1], k / n), z, Math.atan2(z - V.z, x - V.x), Math.hypot(x - V.x, z - V.z)]); } } I.track = B.concat(L); I.trackL = I.track.length * 2; })();
  (function () { var L = I.track, seen = {}; for (var i = 0; i < L.length; i++) each(L[i][0], L[i][2], 15, function (t, d) { if (wet(KM[t])) return; var q = seen[t]; if (!q || d < q[0]) seen[t] = [d, L[i][1]]; }); for (var t in seen) { var q = seen[t], w = sm((q[0] - 4.6) / 9); HT[t] = mix(q[1], HT[t], w); if (q[0] < 4.2) KM[t] = K_DIRT; } for (i = 0; i < L.length; i += 3) clear(L[i][0], L[i][2], 6); })();
  /* no small stones of the ordinary sort on the bare rock (it has its own) */
  for (var rj = Math.floor((V.z - 180) / CT); rj < (V.z + 180) / CT; rj++) { var r0 = -1; for (var ri = Math.floor((V.x - 180) / CT); ri <= (V.x + 180) / CT; ri++) { var on = KM[rj * MW + ri] === K_ROCK; if (on && r0 < 0) r0 = ri; if (!on && r0 >= 0) { CITY.clear.push([r0, rj, ri, rj + 1]); r0 = -1; } } }
  /* two level places beside it: the camp on the shoulder (east) and the hot pools (north-east) */
  function shelf(a, out, r, nm) { var L = I.track, b = null; L.forEach(function (p) { var d = Math.abs(angDiff(a, p[3])); if (!b || d < b[0]) b = [d, p]; }); var p = b[1], x = p[0] + Math.cos(p[3]) * out, z = p[2] + Math.sin(p[3]) * out; I[nm] = { x: x, z: z, y: p[1], r: r, a: p[3] }; each(x, z, r + 16, function (t, d, X, Z) { if (wet(KM[t])) return; var on = 1e9; for (var i = 0; i < L.length; i++) on = Math.min(on, Math.hypot(L[i][0] - X, L[i][2] - Z)); if (on < 5) return; HT[t] = mix(p[1], HT[t], sm((d - r) / 15)); }); clear(x, z, r + 2); }
  shelf(0.05, 21, 17, 'camp'); shelf(-1.0, 20, 15, 'pools');

  /* ---- the falls: a table of rock with a sheer south face, and a lagoon at its foot ---- */
  var F = I.falls = { x: 3062, z: 712, top: 27, face: 742, lx: 3066, lz: 772, lr: 25 };
  each(F.x, F.z, 96, function (t, d, X, Z) { if (wet(KM[t])) return; var a = Math.atan2(Z - F.z, X - F.x), R = 40 + 5 * Math.sin(a * 3 + 1) + 4 * ns(X, Z, 12, 3), dz = Z - F.face, south = Math.abs(X - F.x) < 46, h0 = HT[t], h;
    if (south && dz > -2 && d < 80) return; h = d < R ? F.top - 1.2 + 1.6 * ns(X, Z, 16, 4) : mix(F.top - 1, h0, sm((d - R) / (Z < F.z ? 44 : 22))); if (h > h0) { HT[t] = h; if (d > R - 5 && d < R + 14 || south && dz > -9) KM[t] = K_ROCK; else if (KM[t] === K_FOREST && d < R) KM[t] = K_GRASS; } });
  each(F.lx, F.lz, F.lr + 20, function (t, d, X, Z) { var a = Math.atan2(Z - F.lz, X - F.lx), R = F.lr + 3 * Math.sin(a * 2 + 0.6) + 2 * Math.sin(a * 5), q = d - R; if (Z < F.face + 1) return; if (q < 0) { KM[t] = K_WATER; HT[t] = -3.4; } else if (KM[t] !== K_ROAD) { HT[t] = mix(1.0, HT[t], sm(q / 19)); if (q < 7) KM[t] = K_SAND; else if (KM[t] === K_FOREST) KM[t] = K_GRASS; } });
  F.cave = { x0: 3048, x1: 3080, z0: 712, z1: 744, y: 0.9 }; for (var cj = F.cave.z0 / CT; cj < F.cave.z1 / CT; cj++) for (var ci = F.cave.x0 / CT; ci < F.cave.x1 / CT; ci++) { var ct = cj * MW + ci; HT[ct] = F.cave.y; KM[ct] = K_ROCK; }
  clear(F.x, F.z, 30); clear(F.lx, F.lz, F.lr + 13); for (var fc = 3014; fc <= 3114; fc += 10) clear(fc, 738, 14); for (fc = 3006; fc < 3122; fc += CT) for (var fz = 726; fz < 753; fz += CT) { var ft = Math.floor(fz / CT) * MW + Math.floor(fc / CT); if (KM[ft] === K_FOREST) KM[ft] = K_GRASS; }

  /* ---- the village beach: wide sand, easy down into the sea ---- */
  var B = I.beach = { x: 3368, z: 1282, bar: [3344, 1268], j0: [3388, 1303], jd: [0.7071, 0.7071] };
  each(B.x, B.z, 74, function (t, d, X, Z) { var k = KM[t]; if (wet(k) || k === K_ROAD) return; var s = ((X - B.x) + (Z - B.z)) * 0.7071, q = sm((d - 46) / 26); if (d < 58 + 8 * ns(X, Z, 14, 6)) KM[t] = K_SAND; HT[t] = mix(clamp(2.6 - s * 0.052, 0.7, 3.9), HT[t], q); }); clear(B.x, B.z, 58);

  /* ---- the heads, the temple, the sanctum ---- */
  I.heads = { x: 2990, z: 1118 }; I.heads.y = at(2990, 1118); flat(2990, 1118, 34, 20, I.heads.y, K_GRASS);
  I.temple = { x: 3436, z: 908, y: 4.4 }; flat(3436, 908, 48, 22, 4.4, K_GRASS); each(3436, 908, 34, function (t, d, X, Z) { if (d < 30 + 4 * ns(X, Z, 9, 8)) KM[t] = K_DIRT; });
  I.sanct = { x: 3288, z: 672, y: 6.2 }; each(3288, 672, 64, function (t, d, X, Z) { var r = 33 + 5 * Math.sin(Math.atan2(Z - 672, X - 3288) * 4) + 3 * ns(X, Z, 10, 2); if (KM[t] === K_SAND && d > r) KM[t] = K_GRASS; }); flat(3288, 672, 34, 18, 6.2); clear(3288, 672, 36);

  /* ---- the pirates' bay ---- */
  var C = I.cove = { x: 2990, z: 2556, r: 44, ship: [3026, 2548], fire: [3064, 2566] };
  each(C.x, C.z, 92, function (t, d, X, Z) { var a = Math.atan2(Z - C.z, X - C.x), R = C.r + 4 * Math.sin(a * 3) + 3 * ns(X, Z, 11, 1), q = d - R; if (q < 0) { KM[t] = d < R - 13 ? K_SEA : K_WATER; HT[t] = -3; } else if (!wet(KM[t])) { HT[t] = mix(1.3, HT[t], sm((q - 4) / 40)); if (q < 24) KM[t] = K_SAND; } });
  for (var j = Math.floor(2538 / CT); j < 2574 / CT; j++) for (var i = Math.floor(2930 / CT); i < 2990 / CT; i++) { var t0 = j * MW + i; KM[t0] = K_SEA; HT[t0] = -3; } // the way in from the sea
  flat(C.fire[0], C.fire[1], 20, 22, 2.6, K_SAND); clear(C.x + 40, C.z, 50); I.skull = { x: 3052, z: 2496, y: 5 }; flat(3052, 2496, 20, 18, 5, K_ROCK); clear(3052, 2496, 24);

  /* ---- the little ones ---- */
  I.light = { x: 3448, z: 344, y: 2.6 }; flat(3448, 344, 30, 20, 2.6, K_GRASS); I.lonely = { x: 2922, z: 1482 }; I.booty = { x: 3474, z: 2268 };
  each(2922, 1482, 60, function (t, d) { if (!wet(KM[t]) && d < 46) { KM[t] = d < 13 ? K_GRASS : K_SAND; HT[t] = Math.max(HT[t], 1.6 - d * 0.012); } }); clear(2922, 1482, 60);
  each(3474, 2268, 30, function (t, d) { if (d < 22) { KM[t] = d < 6 ? K_GRASS : K_SAND; HT[t] = Math.max(1.0, 2.2 - d * 0.06); if (DM[t] !== D) DM[t] = D; } }); clear(3474, 2268, 30);

  /* ---- the places the map already had, moved to where they are now ---- */
  CITY.poi.forEach(function (p) { var x = p.x * CT, z = p.z * CT; if (x < 2880) return; function to(X, Z) { p.x = X / CT; p.z = Z / CT; p.h = at(X, Z); }
    if (p.k === 'volcano') { to(I.camp.x, I.camp.z); p.h = I.camp.y; p.name = 'The Volcano'; p.off319 = 1; } else if (p.k === 'cove') { to(C.fire[0], C.fire[1]); p.h = 2.6; p.off319 = 1; } else if (p.k === 'sanctum') { p.h = I.sanct.y; p.off319 = 1; } else if (p.k === 'lighthouse') { p.h = I.light.y; p.off319 = 1; } else if (p.k === 'hut') { p.off319 = 1; clear(x, z, 9); I.huts = I.huts || []; I.huts.push(p); } else if (p.k === 'boats') { to(3406.9, 1328.7); p.h = 1; } else if (p.k === 'view') { if (z > 1000) to(3112, 1622); else to(3462, 402); } });
  /* ---- the tracks between them: smooth, drawn on the ground (the same way as the paths he paints in the editor) ---- */
  I.paths = [
    { m: 'dirt', w: 4.4, p: [[3310, 1199], [3322, 1222], [3336, 1244], [3346, 1258]] },
    { m: 'dirt', w: 3.6, p: [[3062, 964], [3040, 982], [3024, 1018], [3010, 1056], [3001, 1088]] },
    { m: 'dirt', w: 3.6, p: [[3112, 957], [3108, 930], [3100, 890], [3092, 850], [3086, 816], [3080, 803]] },
    { m: 'dirt', w: 2.6, p: [[3082, 808], [3050, 810], [3022, 796], [3004, 766], [2998, 726], [3006, 690], [3024, 668], [3046, 672], [3068, 686], [3080, 696], [3087.5, 706]] },
    { m: 'dirt', w: 3.8, p: [[3255, 822], [3286, 834], [3322, 858], [3362, 884], [3392, 900], [3404, 906]] },
    { m: 'paver', w: 4.6, p: [[3272, 742], [3275, 722], [3280, 700]] },
    { m: 'dirt', w: 3.4, p: [[3094.4, 1602.4], [I.track[0][0], I.track[0][2]], [I.track[5][0], I.track[5][2]], [I.track[10][0], I.track[10][2]]] },
    { m: 'dirt', w: 3.0, p: [[3064, 2548], [3060, 2526], [3055, 2512]] },
    { m: 'dirt', w: 2.8, p: [[3448, 428], [3446, 396], [3448, 366]] }];
  I.paths.forEach(function (P0) { for (var i = 0; i < P0.p.length - 1; i++) { var a = P0.p[i], b = P0.p[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4); for (var k = 0; k <= n; k++) clear(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, P0.w / 2 + 1.6); } });
  I.D = D; return I; } catch (e) { if (window.console) console.error('isles', e); return null; } })();
