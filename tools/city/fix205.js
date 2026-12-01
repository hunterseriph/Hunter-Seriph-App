/* ---------- update 205 ---------- */
/* ---- the 3D overhaul, stage 4: vehicles and street furniture.
   - cars (the shapes are in loftBody): the sills curl under, the doors bulge out a touch, the shoulder under the
     windows rolls over and the roof edge is rounded, so the bodies read as pressed metal instead of boxes; tyres are
     rounder with shoulders.
   - phone boxes get real glazing bars across every pane; benches get curled iron arms and feet; street lamps get a
     glass lantern with a cap and finial; bus shelters get a frame round the glass, a gutter on the roof and a
     timetable case; bins get a lid lip and a handle. ---- */
(function () {
  var sd = sfDraw; sfDraw = function (m, kind, x, y, z, a, h) { var r = sd.apply(this, arguments); try { var c = Math.cos(a), s = Math.sin(a), D = '#12040a'; function L(lx, lz) { return [x + lx * c + lz * s, z - lx * s + lz * c]; }
      if (kind === 'phone') { var w = 0.48; [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(function (q) { var p = L(q[0] * (w + 0.035), q[1] * (w + 0.035)), fa = a + (q[0] ? Math.PI / 2 : 0); for (var g = 0; g < 4; g++) boxR(m, p[0], p[1], fa, w * 0.9, 0.015, y + 0.57 + g * 0.47, y + 0.6 + g * 0.47, '#c4121c'); [-1, 0, 1].forEach(function (e) { var ex = Math.cos(fa) * e * w * 0.3, ez = -Math.sin(fa) * e * w * 0.3; boxR(m, p[0] + ex, p[1] + ez, fa, 0.015, 0.015, y + 0.57, y + 2.0, '#c4121c'); }); }); }
      else if (kind === 'bench') { [-0.85, 0.85].forEach(function (k) { var p = L(k, 0.05), q = L(k, -0.2); tub(m, [q[0], y + 0.5, q[1]], [p[0], y + 0.68, p[1]], 0.025, 0.025, D, 5); tub(m, [p[0], y + 0.68, p[1]], [p[0], y + 0.45, p[1]], 0.025, 0.025, D, 5); ell(m, p[0], y + 0.68, p[1], 0.04, 0.04, 0.04, D, 5, 3); var f1 = L(k, 0.22), f2 = L(k, -0.26); ell(m, f1[0], y + 0.02, f1[1], 0.06, 0.03, 0.06, D, 5, 2); ell(m, f2[0], y + 0.02, f2[1], 0.06, 0.03, 0.06, D, 5, 2); }); }
      else if (kind === 'lamp' && r) { var lx = r.x, ly = r.y + 0.08, lz = r.z; [0, 1, 2, 3].forEach(function (k) { var q = k / 4 * 6.283 + a; tub(m, [lx + Math.cos(q) * 0.24, ly - 0.25, lz + Math.sin(q) * 0.24], [lx + Math.cos(q) * 0.2, ly + 0.15, lz + Math.sin(q) * 0.2], 0.012, 0.012, D, 3); }); tub(m, [lx, ly - 0.27, lz], [lx, ly - 0.32, lz], 0.27, 0.12, D, 8, { cap: 1 }); ell(m, lx, ly - 0.36, lz, 0.04, 0.05, 0.04, '#c8a040', 5, 3); }
      else if (kind === 'bus') { var bw = 1.9, bk = L(0, -0.5); [0.33, 2.32].forEach(function (yy) { boxR(m, bk[0], bk[1], a, bw * 0.62 + 0.04, 0.03, y + yy, y + yy + 0.05, '#2a2226'); }); [-1, 1].forEach(function (e) { var pe = L(e * bw * 0.62, -0.5); boxR(m, pe[0], pe[1], a, 0.03, 0.03, y + 0.33, y + 2.37, '#2a2226'); });
        var gt = L(0, 0.75); tub(m, [L(-bw - 0.15, 0.78)[0], y + 2.56, L(-bw - 0.15, 0.78)[1]], [L(bw + 0.15, 0.78)[0], y + 2.56, L(bw + 0.15, 0.78)[1]], 0.06, 0.06, '#3a3a3e', 6); var tt = L(-bw + 1.4, -0.46); boxR(m, tt[0], tt[1], a, 0.3, 0.03, y + 1.2, y + 1.75, '#c8c8d0'); boxR(m, L(-bw + 1.4, -0.44)[0], L(-bw + 1.4, -0.44)[1], a, 0.26, 0.01, y + 1.24, y + 1.71, '#f1e7d0'); }
      else if (kind === 'bin') { tub(m, [x, y + 0.85, z], [x, y + 0.9, z], 0.33, 0.33, '#14161a', 12, { cap: 1 }); var hd = L(0, 0.32); boxR(m, hd[0], hd[1], a, 0.08, 0.03, y + 0.78, y + 0.82, '#c8a040'); }
    } catch (e) {} return r; };
})();
