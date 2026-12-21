/* ---------- update 306 (his ask: "more cleaning up, theres too many instances of 2d images on top of 3d objects,
   causing flickers and slowing everything down, i think the curb needs to be redone as one solid piece rather than tiny
   bits stuck together, i want real high definition in all the areas we can"; HD to scale with the DETAIL setting).
   This is the streets pass:
   - Kerbs: one solid smooth stone along each road edge (no block joints painted on). Every piece now shares its corners with the next one (they were cut
     with each piece's own angle, so on bends they opened and overlapped), with a bevelled top edge, and the stone stops
     exactly where the pavement starts instead of lying 2 cm over it 4 mm higher (that overlap is what flickered).
   - Flicker: shopfronts, lit windows at night and landmark fronts are drawn just in front of the walls they sit on.
   - Sharper textures at an angle (roads, pavements, walls): anisotropic filtering at DETAIL HIGH (8x) and MEDIUM (4x);
     LOW and LOWEST stay as they were. ---------- */
(function () {
  /* ---- kerbs ---- */
  var KW = (window.KERBW || 0.3), KH = (window.PRAISE || 0.15) + 0.012, BEV = 0.035;
  function edgeN(x, z, nx, nz) { var best = null, bd = 9, ls = near(EGRID, x, z, 16);
    for (var q = 0; q < ls.length; q++) { var E = ls[q]; if (E.off) continue; for (var k = 0; k < E.pts.length - 1; k++) { var a = E.pts[k], b = E.pts[k + 1], vx = b[0] - a[0], vz = b[1] - a[1], l = Math.hypot(vx, vz) || 1, t = clamp(((x - a[0]) * vx + (z - a[1]) * vz) / (l * l), 0, 1), d = Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t), e = Math.abs(d - E.w / 2);
      if (e < bd) { bd = e; var px = -vz / l, pz = vx / l; if (px * nx + pz * nz < 0) { px = -px; pz = -pz; } best = [px, pz]; } } }
    if (!best || bd > 0.6) return [nx, nz]; return best; }
  var KC = {};
  function nAt(x, z, nx, nz) { var key = Math.round(x * 50) + ',' + Math.round(z * 50); var c = KC[key]; if (c && c[0] * nx + c[1] * nz > 0.5) return c; c = edgeN(x, z, nx, nz); KC[key] = c; return c; }
  kerbSeg = function (M0, ax, az, bx, bz, nx, nz) {
    var na = nAt(ax, az, nx, nz), nb = nAt(bx, bz, nx, nz), T = TL('white'), len = Math.hypot(bx - ax, bz - az); if (len < 0.01) return;
    function Pt(x, z, n, o, h) { var px = x + n[0] * o, pz = z + n[1] * o; return [px, groundY(px, pz) + h, pz]; }
    var gA = (window.RIBY || 0.045) - 0.04, prof = [[0, gA], [0, KH - BEV], [BEV, KH], [KW, KH]];
    for (var i = 0; i < prof.length - 1; i++) { var p0 = prof[i], p1 = prof[i + 1];
      var A = Pt(ax, az, na, p0[0], p0[1]), B = Pt(bx, bz, nb, p0[0], p0[1]), C = Pt(bx, bz, nb, p1[0], p1[1]), D = Pt(ax, az, na, p1[0], p1[1]);
      var dx = p1[0] - p0[0], dy = p1[1] - p0[1], dl = Math.hypot(dx, dy) || 1, nm = [-(na[0] + nb[0]) / 2 * dy / dl, dx / dl, -(na[1] + nb[1]) / 2 * dy / dl]; // the face's normal: up for the top, out to the road for the front
      if (nm[0] * -nx + nm[2] * -nz < 0 && i === 0) { nm = [-nx, 0, -nz]; }
      M0.quad(A, B, C, D, UV1, T, litc(i === 0 ? '#55524e' : '#686560', nm, i === 2 ? 1.0 : i === 1 ? 1.08 : 0.95), nm); } };

  /* ---- less flicker: draw what sits on a wall just in front of it ---- */
  var dr = R3.draw; R3.draw = function (mesh, tex, o) { if (mesh && mesh.__dec306 && !(o && (o.offset || o.back))) { o = o ? Object.assign({}, o) : {}; o.offset = 2; } return dr.call(this, mesh, tex, o); };
  function tag() { for (var k in CHUNKS) { var C = CHUNKS[k]; if (C.fr && !C.fr.__dec306) C.fr.__dec306 = 1; if (C.night && !C.night.__dec306) C.night.__dec306 = 1; } LMK.forEach(function (o) { if (o.fr && !o.fr.__dec306) o.fr.__dec306 = 1; }); }
  var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); try { tag(); aniso(); } catch (e) {} return L; };
  /* ---- sharper textures at an angle, by DETAIL ---- */
  var AX = null, lastA = -1, lastT = null;
  function aniso() { var gl = R3.gl; if (!gl || !window.ATT) return; if (AX === null) AX = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic') || false; if (!AX) return;
    if (window.ULTRA198 && ULTRA198()) return; var lv = window.PQ258 ? PQ258.lv || 0 : 0, want = lv === 0 ? 8 : lv === 1 ? 4 : 1; if (want === lastA && lastT === ATT) return;
    var mx = gl.getParameter(AX.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1; gl.bindTexture(gl.TEXTURE_2D, ATT); gl.texParameterf(gl.TEXTURE_2D, AX.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(want, mx)); lastA = want; lastT = ATT; }
})();
