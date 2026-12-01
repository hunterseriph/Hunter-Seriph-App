/* ---------- update 204 ---------- */
/* ---- the 3D overhaul, stage 3: trees. A tree was a stick with one ball on top (or two cones for a pine). Now:
   - broadleaf trees have a trunk that flares out at the roots, three or four branches that fork off it and a crown
     of separate leaf clusters on the ends of the branches, in a few shades of green, every one a slightly different
     shape and size;
   - pines have a trunk and five drooping tiers of branches narrowing to a point;
   - dead trees have a gnarled trunk with branches that split again into twigs;
   - palms have a curved trunk in segments with rings, coconuts, and long arched fronds with leaves down both sides.
   They are still built once into the chunk they stand in, so they cost nothing to keep on screen. ---- */
(function () {
  var LEAF = ['#3e6e2c', '#365e26', '#4a7a32', '#2e5a24'];
  tree = function (m, x, y, z, pine, s, dead, palmy) { s = s || 1; var h1 = hash2(Math.round(x * 3), Math.round(z * 3), 41), h2 = hash2(Math.round(z * 5), Math.round(x * 2), 42), bark = TL('bark');
    if (dead) { tub(m, [x, y - 0.2, z], [x + 0.2 * s, y + 2.6 * s, z], 0.26 * s, 0.14 * s, '#2a2220', 6); tub(m, [x + 0.2 * s, y + 2.6 * s, z], [x - 0.1 * s, y + 4.4 * s, z + 0.2 * s], 0.14 * s, 0.06 * s, '#2a2220', 5);
      for (var i = 0; i < 4; i++) { var a = i * 1.7 + h1 * 6, by = y + (2.2 + i * 0.5) * s, ex = x + Math.cos(a) * 1.5 * s, ez = z + Math.sin(a) * 1.5 * s, ey = by + 1.1 * s; tub(m, [x, by, z], [ex, ey, ez], 0.08 * s, 0.03 * s, '#2a2220', 4); [-0.5, 0.6].forEach(function (o) { tub(m, [ex, ey, ez], [ex + Math.cos(a + o) * 0.7 * s, ey + 0.5 * s, ez + Math.sin(a + o) * 0.7 * s], 0.03 * s, 0.01, '#2a2220', 3); }); } return; }
    if (palmy) { palm(m, x, y, z, h1 * 6); return; }
    if (pine) { tub(m, [x, y - 0.2, z], [x, y + 6.8 * s, z], 0.22 * s, 0.05 * s, '#4a3424', 6, { T: bark }); for (var t = 0; t < 5; t++) { var ty = y + (1.0 + t * 1.15) * s, r = (1.9 - t * 0.33) * s * (0.9 + h2 * 0.2); tub(m, [x, ty, z], [x, ty + 1.5 * s, z], r, r * 0.25, t % 2 ? '#24462a' : '#2a5030', 8, { T: TL('pine'), cap0: 1 }); } tub(m, [x, y + 6.6 * s, z], [x, y + 7.6 * s, z], 0.35 * s, 0, '#2a5030', 6, { T: TL('pine') }); return; }
    var lean = (h1 - 0.5) * 0.5 * s, tx = x + lean, ty = y + 2.6 * s, tz = z + (h2 - 0.5) * 0.4 * s;
    tub(m, [x, y - 0.3, z], [x, y + 0.4 * s, z], 0.38 * s, 0.22 * s, '#4a3424', 7, { T: bark }); tub(m, [x, y + 0.4 * s, z], [tx, ty, tz], 0.22 * s, 0.15 * s, '#4a3424', 6, { T: bark }); // the root flare and the trunk
    var nb = 3 + Math.floor(h2 * 2), T = TL('leaves'); ell(m, tx, ty + 1.6 * s, tz, 1.5 * s, 1.25 * s, 1.5 * s, LEAF[Math.floor(h1 * 4)], 7, 5, { T: T });
    for (var b = 0; b < nb; b++) { var a2 = b / nb * 6.283 + h1 * 4, len = (1.3 + hash2(b, Math.round(x), 43) * 0.6) * s, ex2 = tx + Math.cos(a2) * len, ez2 = tz + Math.sin(a2) * len, ey2 = ty + (0.6 + hash2(b, Math.round(z), 44) * 0.9) * s;
      tub(m, [tx, ty - 0.3 * s, tz], [ex2, ey2, ez2], 0.11 * s, 0.05 * s, '#4a3424', 4, { T: bark }); var cr = (0.95 + hash2(b, Math.round(x + z), 45) * 0.45) * s; ell(m, ex2, ey2 + 0.35 * s, ez2, cr, cr * 0.82, cr, LEAF[(b + Math.floor(h2 * 4)) % 4], 6, 4, { T: T }); } };
  palm = function (m, x, y, z, r) { var px = x, py = y, pz = z, bx = Math.cos(r) * 0.9, bz = Math.sin(r) * 0.9, segs = 6;
    for (var i = 0; i < segs; i++) { var t0 = i / segs, t1 = (i + 1) / segs, a = [x + bx * t0 * t0, y + 5.4 * t0, z + bz * t0 * t0], b = [x + bx * t1 * t1, y + 5.4 * t1, z + bz * t1 * t1]; tub(m, a, b, 0.24 - t0 * 0.08, 0.22 - t1 * 0.08, i % 2 ? '#7a5a3a' : '#6a4a2e', 6, { T: TL('bark') }); px = b[0]; py = b[1]; pz = b[2]; }
    for (var c = 0; c < 3; c++) ell(m, px + Math.cos(c * 2.1) * 0.22, py - 0.25, pz + Math.sin(c * 2.1) * 0.22, 0.16, 0.18, 0.16, '#5a3a1a', 5, 3);
    for (var k = 0; k < 7; k++) { var fa = k / 7 * 6.283 + r, L = 2.6 + (k % 2) * 0.5, prev = [px, py, pz]; for (var sgm = 1; sgm <= 4; sgm++) { var t = sgm / 4, cx = px + Math.cos(fa) * L * t, cz = pz + Math.sin(fa) * L * t, cy = py + 0.5 * t - 1.6 * t * t, w = 0.55 * Math.sin(t * Math.PI) + 0.08, nx = -Math.sin(fa) * w, nz = Math.cos(fa) * w;
        m.quad([prev[0] - nx, prev[1], prev[2] - nz], [prev[0] + nx, prev[1], prev[2] + nz], [cx + nx, cy - 0.12, cz + nz], [cx - nx, cy - 0.12, cz - nz], UV1, TL('leaves'), litc('#3a7a2a', [0, 1, 0]), [0, 1, 0]); tub(m, prev, [cx, cy, cz], 0.035, 0.03, '#4a6a2a', 3); prev = [cx, cy, cz]; } } };
})();
