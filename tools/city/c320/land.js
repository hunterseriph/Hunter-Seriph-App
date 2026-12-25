/* ---------- update 320, land.js: where the lonely subway stations go, and the floor of the Bone Pit ----------
   His words: "some of the subway stations are next to nothing, not even a path just the middle of nowhere, that needs to be fixed". Nine of
   them are now beside the thing they are named after (or beside its road), on a paved square of their own, with a path to wherever you would
   be going. This part runs before the ground is made: it levels the squares, clears the trees off them and lays the paving. What stands on
   them is in c320/stations.js. st: x, z (the low end of the stairs), the way up (x, z), which way round the line runs, how far out the stairs
   are, on a pavement, which sides. Everything else is measured from the top of the stairs: u across, v out in front. ---------- */
var SQ320 = (function () { try {
  var K7 = 0.70711, OPN = 7.4, S = { st: {}, paths: [], sq: {}, tr: [] };
  function sm(k) { return k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k); } function mix(a, b, k) { return a + (b - a) * k; }
  function wet(k) { return k === K_SEA || k === K_WATER || k === K_CREAM; }

  /* ---- the floor of the Bone Pit was four metres under the sea, so the sea lay across the top of it. It is dry land now, still a pit ---- */
  var DB = CITY.dist.map(function (d) { return d[2]; }).indexOf('quarry'); for (var t = 0; t < HT.length; t++) if (DM[t] === DB && !wet(KM[t]) && HT[t] < 2) HT[t] = 0.5 + (Math.max(-4, HT[t]) + 4) / 6 * 1.5;
  CITY.poi.forEach(function (p) { var i = Math.floor(p.z) * MW + Math.floor(p.x); if (DM[i] === DB && p.h !== undefined && p.h < 2) p.h = HT[i]; });

  /* ---- the squares ---- */
  function at(id, x, z, ax, az, f, sides, o) { o = o || {}; S.st[id] = [x, z, ax, az, f, 6.2, 0, sides || [1, -1]]; var T = { id: id, x: x + ax * OPN, z: z + az * OPN, ax: ax, az: az, w: o.w || 10.6, b: o.b === undefined ? 10 : o.b, f: o.f || 12, y: o.y, m: o.m || 'paver', bare: o.bare }; T.p = function (u, v) { return [T.x + az * u + ax * v, T.z - ax * u + az * v]; }; T.in = function (X, Z) { var dx = X - T.x, dz = Z - T.z; return [dx * az - dz * ax, dx * ax + dz * az]; }; S.sq[id] = T; return T; }
  function clear(x, z, r) { CITY.clear = CITY.clear || []; CITY.clear.push([Math.floor((x - r) / CT), Math.floor((z - r) / CT), Math.ceil((x + r) / CT), Math.ceil((z + r) / CT)]); }
  function tiles(x0, z0, x1, z1, f) { for (var j = Math.max(0, Math.floor(z0 / CT)); j <= Math.min(MH - 1, Math.floor(z1 / CT)); j++) for (var i = Math.max(0, Math.floor(x0 / CT)); i <= Math.min(MW - 1, Math.floor(x1 / CT)); i++) f(j * MW + i, i * CT + 2, j * CT + 2); }
  function square(T) { var R = Math.max(T.w, T.b, T.f) * 1.5 + 18; tiles(T.x - R, T.z - R, T.x + R, T.z + R, function (t, X, Z) { var q = T.in(X, Z), k = KM[t], d = Math.hypot(Math.max(0, Math.abs(q[0]) - T.w), Math.max(0, q[1] - T.f, -T.b - q[1])); if (d < 3.4) CITY.clear.push([Math.floor(X / CT), Math.floor(Z / CT), Math.floor(X / CT) + 1, Math.floor(Z / CT) + 1]); if (T.y === undefined || wet(k) || k === K_ROAD || k === K_BRIDGE || k === K_PAVE) return; HT[t] = mix(T.y, HT[t], sm((d - 2.5) / 12)); });
    if (!T.bare) S.paths.push({ m: T.m, c: 1, sm: 0, p: [T.p(-T.w, -T.b), T.p(T.w, -T.b), T.p(T.w, T.f), T.p(-T.w, T.f)] }); }
  function path(m, w, p, o) { var P = { m: m, w: w, p: p }; for (var k in o || {}) P[k] = o[k]; if (!P.off) S.paths.push(P); S.tr.push(P); for (var i = 0; i < p.length - 1; i++) { var a = p[i], b = p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)); for (var q = 0; q <= n; q++) { var X = a[0] + (b[0] - a[0]) * q / n, Z = a[1] + (b[1] - a[1]) * q / n; clear(X, Z, w / 2 + 1.4); } } }
  CITY.clear = CITY.clear || [];
  square(at('forest', 777.5, 1111.5, 0, 1, -1, null, { y: 12.15, f: 13 })); path('paver', 5, [[777.5, 1131], [778.4, 1139.6]], { sm: 0 });
  square(at('grotto', 783, 599.6, 0, -1, 1, null, { f: 9 })); path('paver', 3.4, [[783, 584], [783, 578.6]], { sm: 0 }); path('paver', 3.2, [[773.4, 588.6], [764, 592], [753, 601.5], [746.5, 607.5]]);
  square(at('peak', 1876, 350, K7, K7, 1, null, { y: 54.5, f: 13 })); path('paver', 5, [[1889.7, 363.7], [1897.6, 371.6]], { sm: 0 }); path('paver', 3.0, [[1890.5, 351.5], [1892.5, 344], [1889, 337], [1888, 331.5]]);
  square(at('isles', 3294.5, 1212.5, K7, K7, 1, null, { y: 4.75, f: 11 })); path('dirt', 3.4, [[3308, 1219], [3315, 1219], [3322, 1222]]); path('paver', 3.2, [[3308, 1213], [3312.4, 1206.6], [3316.6, 1200.6]]);
  square(at('beach', 2706, 2692, 1, 0, 1, null, { y: 2.3, f: 13 })); path('paver', 3.6, [[2716.4, 2682.4], [2709, 2676.4], [2690, 2671.5], [2664, 2655], [2642, 2635], [2624.5, 2621.5]]); path('paver', 3.6, [[2725, 2695], [2733, 2697.5]], { sm: 0 });
  square(at('hills', 1383.5, 1882, 1, 0, 1, null, { f: 12 })); path('paver', 6, [[1402, 1882], [1406.4, 1881]], { sm: 0 });
  at('ejac', 2053, 2440, 1, 0, -1, null, { bare: 1, f: 10 });
  square(at('airport', 1020, 2718.4, -1, 0, 1, null, { f: 13 }));
  square(at('bone', 706, 2216, -K7, -K7, 1, null, { y: 1.35, f: 12 })); path('paver', 4.4, [[692.6, 2202.6], [684, 2196.5], [674, 2192.4]]);
  /* the cemetery's was half on the avenue and half in the grass */ S.paths.push({ m: 'pave', c: 1, sm: 0, p: [[662.8, 1798.4], [684.6, 1798.4], [684.6, 1813.4], [662.8, 1813.4]] }); tiles(661, 1797, 687, 1813, function (t, X, Z) { CITY.clear.push([Math.floor(X / CT), Math.floor(Z / CT), Math.floor(X / CT) + 1, Math.floor(Z / CT) + 1]); });
  S.paths.forEach(function (p) { p.g320 = 1; });
  /* is this spot on one of them (no fences across the way in, no clinic on top of it) */
  S.near = function (x, z, r) { var k, q, i; r = r === undefined ? 3 : r; for (k in S.sq) { q = S.sq[k].in(x, z); if (Math.abs(q[0]) < S.sq[k].w + r && q[1] > -S.sq[k].b - r && q[1] < S.sq[k].f + r) return true; } for (i = 0; i < S.tr.length; i++) { var P = S.tr[i], n; for (n = 0; n < P.p.length - 1; n++) { var a = P.p[n], b = P.p[n + 1], vx = b[0] - a[0], vz = b[1] - a[1], l = vx * vx + vz * vz || 1, u = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / l)); if (Math.hypot(x - a[0] - vx * u, z - a[1] - vz * u) < P.w / 2 + r) return true; } } return false; };
  return S; } catch (e) { if (window.console) console.error('squares', e); return null; } })();
