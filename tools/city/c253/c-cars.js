/* ---------- update 253: car decals and underglow follow the real body (his playtest: "the green lines on dribbles car
   and the pink lines of jizzelles car aren't in line with the bottom of the car or going round the wheel correctly and
   neither has the underglow")
   - The side stripes and the other side decals are laid on the body itself, following its width front to back, and
     they bend up and round each wheel arch instead of running through the wheels; the stripe on the bonnet follows
     the bonnet.
   - The underglow tube runs along the bottom edge of the body, round each wheel arch just outside the arch's own lip
     (the real wheel size and axle places of each car, not one size for all), and across under both bumpers.
   - Underneath, the road glows in the neon's colour. ---------- */
(function () {
  function B(type) { var b = window.BODY230 && BODY230[type]; return b && b.S && b.ax ? b : null; }
  function wAt(b, z) { var S = b.S; if (z >= S[0].z) return b.Wd * S[0].w; for (var i = 0; i < S.length - 1; i++) if (z <= S[i].z && z >= S[i + 1].z) { var t = (S[i].z - z) / ((S[i].z - S[i + 1].z) || 1); return b.Wd * (S[i].w + (S[i + 1].w - S[i].w) * t); } return b.Wd * S[S.length - 1].w; }
  function topAt(b, z) { var S = b.S; function tp(s) { return s.top; } if (z >= S[0].z) return tp(S[0]); for (var i = 0; i < S.length - 1; i++) if (z <= S[i].z && z >= S[i + 1].z) { var t = (S[i].z - z) / ((S[i].z - S[i + 1].z) || 1); return tp(S[i]) + (tp(S[i + 1]) - tp(S[i])) * t; } return tp(S[S.length - 1]); }
  function archY(b, z) { var y = 0; b.ax.forEach(function (az) { var d = Math.abs(z - az); if (d < b.R) y = Math.max(y, b.wr + Math.sqrt(b.R * b.R - d * d)); }); return y; }
  var DM = {};
  window.DECAL253 = function (type, d, hex) { var b = B(type); if (!b || b.lo.cab) return null; var key = type + ':' + d + ':' + hex; if (DM[key]) return DM[key];
    var m = new R3.Mesh(), T = TL('dc200_' + d), col = rgb01(hex).map(function (q) { return q * 0.5; }), L = b.L, bl = Math.min(b.belt, 9), Y0 = b.low + 0.14, Y1 = bl - 0.06, z0 = -L * 0.62, z1 = L * 0.62;
    if (d === 3 || d === 6) { var hh = Math.min(0.5, Y1 - Y0); z0 = -hh * 0.6; z1 = hh * 0.6; }
    var N = d === 3 || d === 6 ? 4 : 28, cols = [];
    for (var i = 0; i <= N; i++) { var z = z0 + (z1 - z0) * i / N, bot = Math.max(Y0, archY(b, z) + 0.035), top = Math.min(Math.max(Y1, bot + 0.05), Math.min(bl, topAt(b, z) - 0.03) - 0.015); cols.push({ z: z, u: i / N, bot: bot, top: top, w: wAt(b, z) * 1.012 + 0.008 }); }
    [-1, 1].forEach(function (s) { for (var i = 0; i < N; i++) { var A = cols[i], C = cols[i + 1]; if (A.top - A.bot < 0.03 || C.top - C.bot < 0.03) continue;
        var pA0 = [s * A.w, A.bot, A.z], pA1 = [s * A.w, A.top, A.z], pC0 = [s * C.w, C.bot, C.z], pC1 = [s * C.w, C.top, C.z], uA = s > 0 ? A.u : 1 - A.u, uC = s > 0 ? C.u : 1 - C.u, nrm = [s, 0, 0];
        if (s > 0) m.quad(pA0, pC0, pC1, pA1, [uA, 1, uC, 1, uC, 0, uA, 0], T, col, nrm); else m.quad(pC0, pA0, pA1, pC1, [uC, 1, uA, 1, uA, 0, uC, 0], T, col, nrm); } });
    if (d === 1 || d === 4) { var hw = 0.25, TT = d === 1 ? TL('dc200_1') : T, zs = [], zA = L * 0.4, zB = Math.min(L * 0.98, b.S[0].z - 0.05); for (var k = 0; k <= 8; k++) zs.push(zA + (zB - zA) * k / 8);
      for (var j = 0; j < 8; j++) { var za = zs[j], zc = zs[j + 1], ya = topAt(b, za) + 0.014, yc = topAt(b, zc) + 0.014; if (ya > bl + 0.6 || yc > bl + 0.6) continue; m.quad([-hw, ya, za], [hw, ya, za], [hw, yc, zc], [-hw, yc, zc], [0, 1 - j / 8, 1, 1 - j / 8, 1, 1 - (j + 1) / 8, 0, 1 - (j + 1) / 8], TT, col, [0, 1, 0]); } }
    return (DM[key] = m.upload()); };
  /* the underglow tube */
  var NM = {}, nm0 = neonMesh; neonMesh = function (type, hex) { var b = B(type), t = VT[type]; if (!b || !t || t.cls !== 'car' || b.lo.cab) return nm0.apply(this, arguments); var key = type + ':' + hex; if (NM[key]) return NM[key];
    var m = new R3.Mesh(), r = 0.022, y = b.low + 0.02, Rn = b.R + 0.04, zf = b.S[0].z - 0.14, zb = b.S[b.S.length - 1].z + 0.14, ax = b.ax.slice().sort(function (p, q) { return q - p; }), pts = [[zf, y, 0.95]];
    var f0 = Math.asin(clamp((y - b.wr) / Rn, -1, 1));
    ax.forEach(function (az) { var dz = Math.sqrt(Math.max(0, Rn * Rn - (y - b.wr) * (y - b.wr))); pts.push([az + dz, y, 0.95]); for (var k = 0; k <= 16; k++) { var ph = f0 + (Math.PI - 2 * f0) * k / 16; pts.push([az + Rn * Math.cos(ph), b.wr + Rn * Math.sin(ph), 1.0]); } pts.push([az - dz, y, 0.95]); });
    pts.push([zb, y, 0.95]);
    [-1, 1].forEach(function (s) { for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], c = pts[i + 1], xa = s * (wAt(b, a[0]) * a[2] + 0.02), xc = s * (wAt(b, c[0]) * c[2] + 0.02); tub(m, [xa, a[1], a[0]], [xc, c[1], c[0]], r, r, hex, 6, { cap: 1 }); } });
    [zf, zb].forEach(function (z) { var x = wAt(b, z) * 0.95 + 0.02; tub(m, [-x, y, z], [x, y, z], r, r, hex, 6, { cap: 1, cap0: 1 }); });
    return (NM[key] = m.upload()); };
  /* the glow on the road under it */
  var GQ = null; function glowQ() { if (GQ) return GQ; var m = new R3.Mesh(); m.quad([-0.5, 0, -0.5], [-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 0, -0.5], UV1, TL('halo'), [1, 1, 1], [0, 1, 0]); GQ = m.upload(); return GQ; }
  var dv = drawVeh; drawVeh = function (v) { var r = dv.apply(this, arguments); try { var c = v.cust; if (!c || !c.neon || v.dead || !v.t || v.t.cls !== 'car' || !window.CUSTS || !CUSTS.neon[c.neon] || !CUSTS.neon[c.neon][2]) return r; if (dist2(v.x, v.z, CAM.x, CAM.z) > 70 * 70) return r;
      var col = rgb01(CUSTS.neon[c.neon][2]), nk = 0.55 + 0.45 * (1 - clamp(dayLight(G.time || 12), 0, 1)), gy = (v.y || 0) + 0.035; R3.draw(glowQ(), ATT, { m: MM(MD(v.x, gy, v.z, v.a, 0, 0), [v.t.wid + 1.6, 0, 0, 0, 0, 1, 0, 0, 0, 0, v.t.len + 1.4, 0, 0, 0, 0, 1]), lit: false, add: 1, alpha: 0.55 * nk, tint: col }); } catch (e) {} return r; };
})();
