/* ---------- update 203 ---------- */
/* ---- the 3D overhaul, stage 2: the signs. Every shop sign, neon sign, hanging blade sign and big shop name was a flat
   picture stuck on the wall. Now each one is a real sign box with depth and a dark trim round its edge, and the
   lettering and pictures on it stand out from the face in 3D, lit in their own colours (so the neon still glows at
   night). The letters are worked out from each sign's own painting, so they match it exactly. Like stage 1 it is built
   only for the streets near you. ---- */
(function () {
  var D = null, DG = null, NAME = null, MASK = {}, RE = /^(gs_|n_|neon_|sign_|sg_|bl_|st_)/;
  var bc = buildChunk; buildChunk = function () { D = new R3.Mesh(); DG = new R3.Mesh(); var r; try { r = bc.apply(this, arguments); } finally { var a = D, b = DG; D = DG = null; if (r) { if (a.n) r.det203 = a.upload(); if (b.n) r.det203g = b.upload(); } } return r; };
  function nameOf(T) { if (!NAME) { NAME = new Map(); for (var k in ATL.slots) NAME.set(ATL.slots[k], k); } return NAME.get(T); }
  function mask(name, T, u) { var key = name + '|' + u.join(','); if (MASK[key] !== undefined) return MASK[key]; var SZ = ATL.canvas.width, u0 = Math.min(u[0], u[2]), u1 = Math.max(u[0], u[2]), vt = Math.min(u[1], u[5]), vb = Math.max(u[1], u[5]);
    var px0 = Math.round((T[0] + u0 * T[2]) * SZ), py0 = Math.round((T[1] + vt * T[3]) * SZ), pw = Math.max(4, Math.round((u1 - u0) * T[2] * SZ)), ph = Math.max(4, Math.round((vb - vt) * T[3] * SZ)), img;
    try { img = ATL.g.getImageData(px0, py0, pw, ph).data; } catch (e) { return (MASK[key] = null); }
    var step = Math.max(1, Math.round(pw / 64)), cw = Math.floor(pw / step), ch = Math.floor(ph / step), cnt = {}, best = null, bn = 0;
    function px(x, y) { var i = (y * pw + x) * 4; return [img[i], img[i + 1], img[i + 2], img[i + 3]]; }
    for (var yy = 0; yy < ph; yy += 2) for (var xx = 0; xx < pw; xx += 2) { var c = px(xx, yy), kk = (c[0] >> 5) + ',' + (c[1] >> 5) + ',' + (c[2] >> 5); cnt[kk] = (cnt[kk] || 0) + 1; if (cnt[kk] > bn) { bn = cnt[kk]; best = c; } } // the sign's own colour: the most common one
    var cells = []; for (var cy = 0; cy < ch; cy++) { var row = []; for (var cx = 0; cx < cw; cx++) { var c = px(cx * step + (step >> 1), cy * step + (step >> 1)), d = Math.abs(c[0] - best[0]) + Math.abs(c[1] - best[1]) + Math.abs(c[2] - best[2]); row.push(c[3] > 100 && d > 150 ? c : null); } cells.push(row); }
    return (MASK[key] = { cw: cw, ch: ch, cells: cells, bg: best }); }
  var sq = standQ; standQ = function (m, cx, cz, a, w, y0, y1, T, k, g, u) { var nm = window.ATL ? nameOf(T) : null; if (!nm || !RE.test(nm)) { sq.apply(this, arguments); return; } /* update 212 (his: "signs are still flickering"): a sign stands 2.5 cm proud of its box and the wall, so they never fight over the same depth */ sq.call(this, m, cx + Math.sin(a) * 0.04, cz + Math.cos(a) * 0.04, /* update 219: 4 cm */ a, w, y0, y1, T, k, g, u); if (!D) return;
    try { var nx = Math.sin(a), nz = Math.cos(a), ux = Math.cos(a), uz = -Math.sin(a), uv = u || UV1, M = null, dep = 0.16, h = y1 - y0;
      (function () { /* update 221 (his question: "can the picture be painted on the model so its just the model?"): yes. The sign box has no front face now:
       its sides come forward to the picture's plane and the picture IS the box's front, so there is no second surface behind it to fight over depth */
      var hw = w / 2 + 0.05, z0 = -dep + 0.04, z1 = 0.04, ya = y0 - 0.05, yb = y1 + 0.05, c = Math.cos(a), s2 = Math.sin(a), T0 = TL('white');
      function Pt(x, z, y) { return [cx + x * c + z * s2, y, cz - x * s2 + z * c]; }
      [[[hw, z1], [hw, z0], [1, 0, 0]], [[-hw, z0], [-hw, z1], [-1, 0, 0]], [[hw, z0], [-hw, z0], [0, 0, -1]]].forEach(function (f) { var n = [f[2][0] * c + f[2][2] * s2, 0, -f[2][0] * s2 + f[2][2] * c]; D.quad(Pt(f[0][0], f[0][1], ya), Pt(f[1][0], f[1][1], ya), Pt(f[1][0], f[1][1], yb), Pt(f[0][0], f[0][1], yb), UV1, T0, litc('#12040a', n), n); });
      [[ya, [0, -1, 0]], [yb, [0, 1, 0]]].forEach(function (q) { D.quad(Pt(-hw, z0, q[0]), Pt(hw, z0, q[0]), Pt(hw, z1, q[0]), Pt(-hw, z1, q[0]), UV1, T0, litc('#12040a', q[1]), q[1]); });
      var bk = -0.09; D.quad(Pt(-w / 2, bk, y0), Pt(w / 2, bk, y0), Pt(w / 2, bk, y1), Pt(-w / 2, bk, y1), UV1, T0, [0.03, 0.02, 0.025], [s2, 0, c]); /* update 223: a dark back panel 13 cm behind the picture, so what is behind the sign never shows through it */ var tr = [0.12, 0.1, 0.11]; [[-hw, -w / 2, ya, yb], [w / 2, hw, ya, yb]].forEach(function (q) { D.quad(Pt(q[0], z1, q[2]), Pt(q[1], z1, q[2]), Pt(q[1], z1, q[3]), Pt(q[0], z1, q[3]), UV1, T0, tr, [s2, 0, c]); }); [[ya, y0], [y1, yb]].forEach(function (q) { D.quad(Pt(-w / 2, z1, q[0]), Pt(w / 2, z1, q[0]), Pt(w / 2, z1, q[1]), Pt(-w / 2, z1, q[1]), UV1, T0, tr, [s2, 0, c]); }); })(); // the frame round it, in the same plane as the picture
      if (!M) return; /* update 210: the raised 3D lettering is off (his word: it made everything look worse); the flat painted sign shows again */ var flipU = uv[2] < uv[0], cwid = w / M.cw, chei = h / M.ch, ext = 0.045;
      if (!M.rects) { var rects = [], open = {}; for (var r = 0; r < M.ch; r++) { var row = M.cells[r], runs = [], c0 = -1; for (var c = 0; c <= M.cw; c++) { var on = c < M.cw && row[c]; if (on && c0 < 0) c0 = c; if ((!on || c === M.cw) && c0 >= 0) { runs.push([c0, c]); c0 = -1; } }
          var nopen = {}; runs.forEach(function (q) { var key = q[0] + ':' + q[1], o = open[key]; if (o) { o.r1 = r + 1; nopen[key] = o; } else { var mid = row[Math.floor((q[0] + q[1] - 1) / 2)] || row[q[0]]; o = { c0: q[0], c1: q[1], r0: r, r1: r + 1, col: [mid[0] / 510, mid[1] / 510, mid[2] / 510] }; rects.push(o); nopen[key] = o; } }); open = nopen; } M.rects = rects; } // runs of the same width stacked up are one block
      M.rects.forEach(function (q) { var col = q.col, t0 = -w / 2 + (flipU ? M.cw - q.c1 : q.c0) * cwid, t1 = -w / 2 + (flipU ? M.cw - q.c0 : q.c1) * cwid, yt = y1 - q.r0 * chei, yb = y1 - q.r1 * chei, ax = cx + ux * t0 + nx * 0.004, az = cz + uz * t0 + nz * 0.004, bx = cx + ux * t1 + nx * 0.004, bz = cz + uz * t1 + nz * 0.004, fx = nx * ext, fz = nz * ext, W = TL('white'), dk = [col[0] * 0.55, col[1] * 0.55, col[2] * 0.55];
        DG.quad([ax + fx, yb, az + fz], [bx + fx, yb, bz + fz], [bx + fx, yt, bz + fz], [ax + fx, yt, az + fz], UV1, W, col, [nx, 0, nz]);
        DG.quad([ax, yt, az], [ax + fx, yt, az + fz], [bx + fx, yt, bz + fz], [bx, yt, bz], UV1, W, dk, [0, 1, 0]); DG.quad([ax, yb, az], [ax, yt, az], [ax + fx, yt, az + fz], [ax + fx, yb, az + fz], UV1, W, dk, [-ux, 0, -uz]); DG.quad([bx + fx, yb, bz + fz], [bx + fx, yt, bz + fz], [bx, yt, bz], [bx, yb, bz], UV1, W, dk, [ux, 0, uz]); });
    } catch (e) {} };
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; var night = worldLook().dl < 0.45; for (var k in CHUNKS) { var C = CHUNKS[k]; if (!C.det203 && !C.det203g) continue; var d = Math.hypot(C.x - CAM.x, C.z - CAM.z); if (d > 130 || !inView(C.x, C.z, C.r || 50)) continue;
      if (C.det203) R3.draw(C.det203, ATT); if (C.det203g && d < 100) R3.draw(C.det203g, ATT, { lit: false, tint: night ? [1.1, 1.1, 1.1] : [0.85, 0.85, 0.85] }); } };
})();
