/* ---------- update 202 ---------- */
/* ---- the 3D overhaul, stage 1: the buildings (his ask: "make everything a 3d model ... from ps1 style to ps2 style",
   "do it in stages"). The city's walls were flat pictures of windows. Now every window has a real stone sill standing
   out under it and a lintel over it, every floor has a ledge running round the building, the tops of the walls have a
   cornice, and the corners get downpipes with brackets. All of it lines up with the windows painted on the walls. It
   is only built and drawn for the streets near you (it fades in as you get close), so it costs nothing far away. ---- */
(function () {
  var DET = null, SKIP = { house: 1, suburb: 1, frame: 1, shed: 1, carpark: 1 };
  var bc = buildChunk; buildChunk = function () { DET = new R3.Mesh(); var r; try { r = bc.apply(this, arguments); } finally { var d = DET; DET = null; if (r && d && d.n) r.det202 = d.upload(); } return r; };
  function strip(m, ax, az, bx, bz, n, y, h, out, col, top, under) { var nx = n[0], nz = n[2], c = litc(col, n), ct = litc(col, [0, 1, 0]), cb = litc(col, [0, -1, 0], 0.6), fa = [ax + nx * out, az + nz * out], fb = [bx + nx * out, bz + nz * out];
    m.quad([fa[0], y, fa[1]], [fb[0], y, fb[1]], [fb[0], y + h, fb[1]], [fa[0], y + h, fa[1]], UV1, TL('white'), c, n); if (top !== false) m.quad([fa[0], y + h, fa[1]], [fb[0], y + h, fb[1]], [bx, y + h, bz], [ax, y + h, az], UV1, TL('white'), ct, [0, 1, 0]); if (under !== false) m.quad([ax, y, az], [bx, y, bz], [fb[0], y, fb[1]], [fa[0], y, fa[1]], UV1, TL('white'), cb, [0, -1, 0]); }
  function face(b, wall, y0, y1, x0, z0, x1, z1) { var R = WINR[wall]; if (!R) return; var m = DET, o = 0.04, FF = [2, 0, 1, 3], sill = /cafe|brick|redbrick/.test(wall) ? '#c8bca8' : '#8a8a86', ledge = /cafe|brick|redbrick/.test(wall) ? '#b8ac98' : '#6a6a70';
    [[[x0, z1 + o], [x1, z1 + o], [0, 0, 1]], [[x1, z0 - o], [x0, z0 - o], [0, 0, -1]], [[x1 + o, z1], [x1 + o, z0], [1, 0, 0]], [[x0 - o, z0], [x0 - o, z1], [-1, 0, 0]]].forEach(function (f, fi) { var A = f[0], B = f[1], n = f[2], L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, ya = y0;
      if (b.frontTop && FF[fi] === b.front) ya = Math.max(y0, b.frontTop + 0.3); if (ya >= y1 - 0.5) return;
      strip(m, A[0] - ux * 0.15, A[1] - uz * 0.15, B[0] + ux * 0.15, B[1] + uz * 0.15, n, y1 - 0.35, 0.35, 0.22, ledge); // cornice
      var rows = Math.floor((y1 - ya) / 3.5 + 0.001); for (var r = 0; r < rows; r++) { var yTop = y1 - r * 3.5; if (r > 0) strip(m, A[0], A[1], B[0], B[1], n, yTop - 0.06, 0.14, 0.09, ledge); // storey ledges
        for (var c = 0; c < Math.floor(L / 4 + 0.001); c++) R.forEach(function (w) { var t0 = c * 4 + w[0] / 32 * 4, t1 = t0 + w[2] / 32 * 4, wy1 = yTop - w[1] / 32 * 3.5, wy0 = wy1 - w[3] / 32 * 3.5; if (wy0 < ya + 0.2 || t1 - t0 > 3.2) return;
          strip(m, A[0] + ux * (t0 - 0.08), A[1] + uz * (t0 - 0.08), A[0] + ux * (t1 + 0.08), A[1] + uz * (t1 + 0.08), n, wy0 - 0.1, 0.1, 0.14, sill, true, false); }); } });
    var yb = b.y0; [[x1 + 0.12, z1 + 0.12], [x0 - 0.12, z0 - 0.12]].forEach(function (p) { tub(m, [p[0], yb, p[1]], [p[0], y1 - 0.2, p[1]], 0.06, 0.06, '#2a2a2e', 6); for (var y = yb + 2; y < y1 - 1; y += 3) tub(m, [p[0], y, p[1]], [p[0], y + 0.06, p[1]], 0.09, 0.09, '#2a2a2e', 6, { cap: 1 }); }); }
  var wn = windowsAtNight; windowsAtNight = function (night, b, skip, wall, tallHs, ins) { wn.apply(this, arguments); if (!DET || !b || SKIP[b.style] || b.tower198) return; try { var h = b.h, yt = b.y0 + h, gh = skip ? Math.min(4, h) : 0;
      if (tallHs) face(b, wall, b.y0 + gh, b.y0 + tallHs, b.x0, b.z0, b.x1, b.z1); else face(b, wall, b.y0 + gh, yt, b.x0, b.z0, b.x1, b.z1); } catch (e) {} };
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior) return; for (var k in CHUNKS) { var C = CHUNKS[k]; if (!C.det202) continue; var d = Math.hypot(C.x - CAM.x, C.z - CAM.z); if (d > 130 || !inView(C.x, C.z, C.r || 50)) continue; R3.draw(C.det202, ATT); } };
})();
