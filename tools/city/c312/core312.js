/* ---------- update 312, core312.js (his ask: "i meant actual textures like the table should look like wood, the sofa
   should look coushany ... i just want things to look more like the thing they are") ----------
   MATERIALS. Everything drawn in a colour now also has a material: wood with its grain, boards, woven cloth, velvet,
   leather, quilting, buttoned upholstery, brushed and polished metal, powder coat, plastic, marble, stone blocks,
   concrete, brick, rubber, shag, leaves, terracotta and so on. They come
   from one sheet of 32 squares that repeat without a seam (mats312.webp).
   A material is picked from what the thing is (the lists in rooms312.js) or else from its colour; '#5a0a14~leather' says
   it outright. The shader is patched by inject312.py. A vertex with a material has aT = [half width, half height, -1, id]
   and its uv in metres. ---------- */
var MAT312 = (function () {
  // name: [square, metres per repeat along, across, relief, shine, kind]; kinds: 0 plain, 1 wood edges, 2 sewn, 3 metal, 4 pile
  var D = {
    wood: [1, 1.3, 0.62, 0.35, 0.16, 1], boards: [2, 2.4, 0.8, 0.6, 0.1, 1], cloth: [3, 0.34, 0.34, 0.55, 0, 2], velvet: [4, 0.7, 0.7, 0.3, 0, 4], leather: [5, 0.42, 0.42, 0.6, 0.3, 2],
    brushed: [6, 0.9, 0.5, 0.25, 0.75, 3], polished: [7, 1.2, 1.2, 0.1, 1, 3], powder: [8, 0.3, 0.3, 0.45, 0.3, 3], plastic: [9, 0.24, 0.24, 0.35, 0.3, 3], marble: [10, 1.7, 1.7, 0, 0.4, 0],
    concrete: [11, 2.2, 2.2, 0.6, 0, 0], brick: [12, 0.92, 0.6, 0.9, 0, 0], rubber: [13, 0.24, 0.24, 0.8, 0.12, 0], shag: [14, 0.55, 0.55, 0.8, 0, 4], leaf: [15, 0.6, 0.6, 0.8, 0.12, 0],
    terracotta: [16, 0.6, 0.6, 0.4, 0.08, 0], blocks: [17, 2.4, 2.0, 0.9, 0, 0], quilt: [18, 0.62, 0.62, 0.9, 0, 2], tufted: [19, 0.5, 0.5, 1, 0.2, 2], render: [20, 1.8, 1.8, 0.5, 0, 0],
    tiles: [21, 1.2, 1.2, 0.5, 0.45, 0], carpet: [22, 0.5, 0.5, 0.6, 0, 4], wicker: [23, 0.22, 0.22, 1, 0.1, 0], checker: [24, 1.0, 1.0, 0.1, 0.35, 0], corrugated: [25, 0.8, 0.8, 1, 0.4, 3],
    paint: [26, 1.0, 1.0, 0.12, 0.55, 3], bark: [27, 0.9, 0.6, 1, 0, 0], grit: [28, 0.5, 0.5, 0.6, 0, 0], enamel: [29, 1.1, 1.1, 0.08, 0.5, 3], knit: [30, 0.3, 0.3, 1, 0, 2], roof: [31, 1.6, 1.2, 0.9, 0.05, 0]
  };
  var SW = 4096, SH = 2048, CS = 512, IN = 448, PAD = 32, NM = Object.keys(D), UA = new Float32Array(32 * 4);
  NM.forEach(function (k) { var d = D[k]; UA[d[0] * 4] = d[1]; UA[d[0] * 4 + 1] = d[2]; UA[d[0] * 4 + 2] = d[3]; UA[d[0] * 4 + 3] = d[5] * 2 + d[4]; });
  /* ---- the sheet: one grey picture (mats312.webp, drawn by sheet312.js), each square given a border of itself so nothing
     bleeds in from the next one ---- */
  function sheet(img) { var c = document.createElement('canvas'); c.width = SW; c.height = SH; var g = c.getContext('2d'), i, a, b; for (i = 0; i < 32; i++) { var ox = (i % 8) * CS, oy = Math.floor(i / 8) * CS; g.save(); g.beginPath(); g.rect(ox, oy, CS, CS); g.clip(); for (a = -1; a < 2; a++) for (b = -1; b < 2; b++) g.drawImage(img, (i % 8) * IN, Math.floor(i / 8) * IN, IN, IN, ox + PAD + a * IN, oy + PAD + b * IN, IN, IN); g.restore(); } return c; }
  /* ---- which material? ---- */
  var CTX = [], OFF = 0, CACHE = {};
  function id(n) { return typeof n === 'number' ? n : D[n] ? D[n][0] : 0; }
  /* from the colour alone: s = 'box' | 'tub' | 'ell' | 'quad', big = the longest side in metres */
  function guess(hex, s, big, thin) { var c = hexrgb(hex), r = c[0], g = c[1], b = c[2]; if (r !== r || g !== g || b !== b) return ''; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = mx / 255, sa = mx ? (mx - mn) / mx : 0, hu = mx === mn ? 0 : mx === r ? ((g - b) / (mx - mn)) * 60 : mx === g ? 120 + (b - r) / (mx - mn) * 60 : 240 + (r - g) / (mx - mn) * 60; if (hu < 0) hu += 360; var wall = big > 3.2 && thin > 0.9;
    if (mx < 34) return wall && s === 'box' ? 'blocks' : s === 'ell' ? 'plastic' : 'powder';
    if (sa < 0.17) { if (b >= r && l > 0.4) return wall ? 'render' : 'brushed'; if (l < 0.42) return wall ? 'blocks' : b > r ? 'powder' : 'concrete'; if (l > 0.82) return wall ? 'render' : 'enamel'; return s === 'box' && wall ? 'blocks' : 'concrete'; }
    if (hu >= 70 && hu < 170) return (s === 'ell' || s === 'tub') && sa > 0.3 && l < 0.7 ? 'leaf' : wall ? 'render' : 'paint';
    if (hu >= 12 && hu < 44 && sa >= 0.24 && l < 0.72) return hu > 33 && l > 0.6 && sa > 0.55 ? 'polished' : 'wood';
    if (hu >= 33 && hu < 52 && sa > 0.55 && l > 0.6) return big < 0.07 ? '' : s === 'ell' && l > 0.97 ? '' : 'polished';
    if (hu >= 25 && hu < 60 && l > 0.7 && sa < 0.3) return wall ? 'render' : 'enamel';
    if (hu < 12 || hu > 335) return l < 0.45 && hu > 4 && hu < 12 && sa < 0.7 ? 'wood' : IND && s === 'quad' ? 'carpet' : IND ? 'paint' : wall && l < 0.62 ? 'brick' : 'paint';
    return wall ? 'render' : l > 0.95 && sa > 0.6 && big < 0.1 ? '' : 'plastic'; }
  function soft(r, s) { return s === 'box' || !r ? r : (SOFT[r] || r).replace('+', ''); }
  function pick(hex, s, big, thin, g, low) { if (OFF || g > 0.2 || typeof hex !== 'string') return ''; var i = hex.indexOf('~'); if (i > 0) { i = hex.slice(i + 1); return s === 'box' ? i : (SOFT[i] || i).replace('+', ''); } var h = hex.toLowerCase();
    for (var k = CTX.length - 1; k >= 0; k--) { var X = CTX[k], r = X.map && X.map[h]; if (typeof r === 'function') r = r(s, big, thin, low); if (r !== undefined && r !== null) return soft(r, s); r = typeof X.def === 'function' ? X.def(h, s, big, thin, low) : X.def; if (r !== undefined && r !== null) return soft(r, s); if (X.top) break; }
    var key = h + s + (IND ? 'i' : '') + (big > 3.2 && thin > 0.9 ? 1 : 0) + (big < 0.07 ? 2 : big < 0.1 ? 1 : 0); return CACHE[key] !== undefined ? CACHE[key] : (CACHE[key] = guess(h, s, big, thin)); }
  function using(ctx, fn, self, args) { CTX.push(ctx); try { return fn.apply(self, args || []); } finally { CTX.pop(); } }
  function off(fn, self, args) { OFF++; try { return fn.apply(self, args || []); } finally { OFF--; } }
  var ALONG = { 1: 1, 2: 1, 6: 1, 27: 1 }; // these run the long way
  /* ---- upholstery: a box with soft corners that swells a little; long ones are made as several cushions side by side ---- */
  function pad(m, x0, y0, z0, x1, y1, z1, hex, mid, swell, rr) { var W = x1 - x0, H = y1 - y0, L = z1 - z0, r = Math.min(rr || 0.07, 0.46 * Math.min(W, H, L)), lo = [x0 + r, y0 + r, z0 + r], hi = [x1 - r, y1 - r, z1 - r], cc = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], hf = [W / 2, H / 2, L / 2], sw = Math.min(swell || 0, r * 0.6);
    function cuts(a, b) { return [a, a + r * 0.4, a + r, (a + b) / 2, b - r, b - r * 0.4, b]; } var CU = [cuts(x0, x1), cuts(y0, y1), cuts(z0, z1)];
    [[2, 1, 0, 1], [2, -1, 0, 1], [0, 1, 2, 1], [0, -1, 2, 1], [1, 1, 0, 2]].forEach(function (F) { var ax = F[0], sg = F[1], ua = F[2], va = F[3], U = CU[ua], V = CU[va], T = [hf[ua], hf[va], -1, mid], G = [];
      for (var j = 0; j < 7; j++) for (var i = 0; i < 7; i++) { var p = [0, 0, 0]; p[ax] = cc[ax] + sg * hf[ax]; p[ua] = U[i]; p[va] = V[j]; var q = [0, 1, 2].map(function (k) { return Math.max(lo[k], Math.min(hi[k], p[k])); }), n = [p[0] - q[0], p[1] - q[1], p[2] - q[2]], l = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / l, n[1] / l, n[2] / l];
        var bu = 1 - Math.pow((U[i] - cc[ua]) / hf[ua], 2), bv = 1 - Math.pow((V[j] - cc[va]) / hf[va], 2), b = sw * bu * bv, P2 = [q[0] + n[0] * r, q[1] + n[1] * r, q[2] + n[2] * r]; P2[ax] += sg * b; var N = n.slice(); N[ua] += (U[i] - cc[ua]) / hf[ua] * sw * 3.2 * bv / Math.max(0.12, hf[ua]) * 0.5; N[va] += (V[j] - cc[va]) / hf[va] * sw * 3.2 * bu / Math.max(0.12, hf[va]) * 0.5; l = Math.hypot(N[0], N[1], N[2]); N = [N[0] / l, N[1] / l, N[2] / l];
        G.push({ p: P2, n: N, c: litc(hex, N), u: U[i] - cc[ua], v: V[j] - cc[va] }); }
      for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) { var o = [j * 7 + i, j * 7 + i + 1, j * 7 + i + 8, j * 7 + i, j * 7 + i + 8, j * 7 + i + 7]; for (var k = 0; k < 6; k++) { var g = G[o[k]]; m.v(g.p, g.u, g.v, T, g.c, g.n, 0); } } }); }
  function sofa(m, x0, y0, z0, x1, y1, z1, hex, mid, always) { var W = x1 - x0, H = y1 - y0, L = z1 - z0, seat = H < 0.24, back = Math.min(W, L) < 0.42 && Math.max(W, L) > 1.15 && H > 0.35, n = seat || back || always ? Math.max(1, Math.round(Math.max(W, L) / (seat ? 0.8 : 0.85))) : 1, r = seat ? 0.06 : back ? 0.09 : Math.min(W, L) < 0.36 ? 0.09 : 0.05, sw = seat ? 0.035 : back ? 0.04 : 0.008;
    for (var i = 0; i < n; i++) { if (W >= L) pad(m, x0 + W * i / n, y0, z0, x0 + W * (i + 1) / n, y1, z1, hex, mid, sw, r); else pad(m, x0, y0, z0 + L * i / n, x1, y1, z0 + L * (i + 1) / n, hex, mid, sw, r); } }
  /* round a barrel: the metres that go round once, made to fit whole repeats when it is big enough */
  function wrap(mi, c, along) { var r = UA[mi * 4 + (along ? 1 : 0)]; return c > r * 0.6 ? Math.max(1, Math.round(c / r)) * r : c; }
  function isSoft(i) { return i > 2 && i < 6 || i === 19 || i === 30; }
  var SOFT = { sofa: 'cloth', lsofa: 'leather', vsofa: 'velvet', tsofa: 'tufted' };
  function facq(m, a, b, c, d, w, h, mid, col, n, g) { var t = ALONG[mid] && h > w * 1.02, u = w / 2, v = h / 2; m.quad(a, b, c, d, t ? [-v, -u, -v, u, v, u, v, -u] : [-u, v, u, v, u, -v, -u, -v], t ? [v, u, -1, mid] : [u, v, -1, mid], col, n, g); }
  /* a box: true when a material drew it */
  function box(m, x0, y0, z0, x1, y1, z1, hex, g) { var W = Math.abs(x1 - x0), H = Math.abs(y1 - y0), L = Math.abs(z1 - z0), a = [W, H, L].sort(function (p, q) { return p - q; }), nm = pick(hex, 'box', a[2], a[1], g, a[0]); if (!nm) return false;
    if (SOFT[nm]) { sofa(m, Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1), Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1), hex, id(SOFT[nm])); return true; } if (nm.charAt(0) === '+') { pad(m, Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1), Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1), hex, id(nm.slice(1)), 0.03, 0.06); return true; }
    var mid = id(nm); if (!mid) return false; function L2(n) { return litc(hex, n); }
    facq(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], W, H, mid, L2([0, 0, 1]), [0, 0, 1], g); facq(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], W, H, mid, L2([0, 0, -1]), [0, 0, -1], g);
    facq(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], L, H, mid, L2([1, 0, 0]), [1, 0, 0], g); facq(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], L, H, mid, L2([-1, 0, 0]), [-1, 0, 0], g);
    facq(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], W, L, mid, L2([0, 1, 0]), [0, 1, 0], g); return true; }
  var OLDR = { plank: 'wood', wood: 'wood', stone: 'concrete' };
  function boxr(m, P, a, hw, hd, y0, y1, hex, T, g) { var W = hw * 2, H = y1 - y0, L = hd * 2, q = [W, H, L].sort(function (p, r) { return p - r; }), nm = T ? OLDR[T] : pick(hex, 'box', q[2], q[1], g, q[0]); if (!nm) return false; if (SOFT[nm]) nm = SOFT[nm]; if (nm.charAt(0) === '+') nm = nm.slice(1); var mid = id(nm), c = Math.cos(a), s = Math.sin(a); if (!mid) return false; if (T) hex = '#' + hexrgb(hex).map(function (v) { v = Math.min(255, Math.round(v * (T === 'stone' ? 0.95 : 0.8))); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
    [[[-hw, hd], [hw, hd], [0, 0, 1], W], [[hw, -hd], [-hw, -hd], [0, 0, -1], W], [[hw, hd], [hw, -hd], [1, 0, 0], L], [[-hw, -hd], [-hw, hd], [-1, 0, 0], L]].forEach(function (f) { var n = [f[2][0] * c + f[2][2] * s, 0, -f[2][0] * s + f[2][2] * c]; facq(m, P(f[0][0], f[0][1], y0), P(f[1][0], f[1][1], y0), P(f[1][0], f[1][1], y1), P(f[0][0], f[0][1], y1), f[3], H, mid, litc(hex, n), n, g); });
    facq(m, P(-hw, hd, y1), P(hw, hd, y1), P(hw, -hd, y1), P(-hw, -hd, y1), W, L, mid, litc(hex, [0, 1, 0]), [0, 1, 0], g); return true; }
  /* ---- a flat quad: metres across it from where it lies, so neighbours line up ---- */
  function axes(a, b, d) { var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(u[0], u[1], u[2]), v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], k; if (l < 1e-5) return null; u = [u[0] / l, u[1] / l, u[2] / l]; k = v[0] * u[0] + v[1] * u[1] + v[2] * u[2]; v = [v[0] - u[0] * k, v[1] - u[1] * k, v[2] - u[2] * k]; k = Math.hypot(v[0], v[1], v[2]); if (k < 1e-5) return null; return [u, [v[0] / k, v[1] / k, v[2] / k], l, k]; }
  function flat(q, mid, turn) { var A = axes(q[0], q[1], q[3]); if (!A) return null; var t = turn === undefined ? ALONG[mid] && A[3] > A[2] : turn, U = t ? A[1] : A[0], V = t ? A[0] : A[1]; if (U[0] + U[1] * 1.01 + U[2] * 1.02 < 0) U = [-U[0], -U[1], -U[2]]; if (V[0] + V[1] * 1.01 + V[2] * 1.02 < 0) V = [-V[0], -V[1], -V[2]]; var o = []; q.forEach(function (p) { o.push(p[0] * U[0] + p[1] * U[1] + p[2] * U[2], p[0] * V[0] + p[1] * V[1] + p[2] * V[2]); }); return o; }
  function hexOf(c, n) { var l = lit(n)[0] * 2; return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v / l * 255))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  /* the old 64 px pictures of wood, boards, carpet and so on, inside rooms: the material instead, in the same colour */
  var OLD = { wood: ['wood', [130, 97, 57]], plank: ['boards', [116, 81, 49]], carpet: ['carpet', [92, 12, 22]], steel: ['brushed', [128, 128, 130]], metal: ['brushed', [142, 144, 148]], concrete: ['concrete', [119, 119, 115]], stone: ['blocks', [117, 112, 106]], darkstone: ['blocks', [44, 32, 40]], checker: ['checker', [127, 118, 108]], tilefloor: ['checker', [127, 124, 118]], velvet: ['carpet', [92, 14, 22], 1] }, OR = null, IND = 0;
  function oldOf(T) { if (!OR) { OR = Object.keys(OLD).map(function (k) { return [TL(k), OLD[k]]; }); } for (var i = 0; i < OR.length; i++) if (OR[i][0] === T) return OR[i][1]; return null; }
  function hook() { var MP = R3.Mesh.prototype, q0 = MP.quad, qn = MP.quadN, tr = MP.tri, WT = null; function wt() { return WT || (WT = TL('white')); }
    MP.quad = function (a, b, c, d, uv, T, col, n, g) { if (OFF || T[2] < 0 || g > 0.2 || !ATL) return q0.apply(this, arguments); var one = !(col.length === 4 && col[0].length), c0 = one ? col : col[0];
      if (T === wt()) { if (!n) n = faceN(a, b, c); var A = axes(a, b, d); if (!A) return q0.apply(this, arguments); var mid = id(pick(hexOf(c0, n), 'quad', Math.max(A[2], A[3]), Math.min(A[2], A[3]), 0)); if (!mid) return q0.apply(this, arguments); return q0.call(this, a, b, c, d, flat([a, b, c, d], mid), [-1, -1, -1, mid], col, n, g); }
      if (IND) { var o = oldOf(T); if (o && !(o[2] && n && Math.abs(n[1]) < 0.7)) { var f = flat([a, b, c, d], id(o[0])); if (f) { var k = function (q) { return [q[0] * o[1][0] / 255, q[1] * o[1][1] / 255, q[2] * o[1][2] / 255]; }; return q0.call(this, a, b, c, d, f, [-1, -1, -1, id(o[0])], one ? k(col) : col.map(k), n, g); } } }
      return q0.apply(this, arguments); };
    MP.quadN = function (q, uv, T, col, ns, g) { if (!OFF && CTX.length && ATL && T === wt() && !(g > 0.2)) { var md = id(pick(hexOf(col, ns[0]), 'quad', 1, 0.5, 0)); if (md) { var f = flat(q, md); if (f) return qn.call(this, q, f, [-1, -1, -1, md], col, ns, g); } } return qn.apply(this, arguments); }; }
  /* ---- the graphics card ---- */
  var ST = { on: 0, tex: null };
  function load(gl) { if (ST.img || !window.MATS312) return; var im = ST.img = new Image(); im.onload = function () { try { var c = sheet(im), t = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.activeTexture(gl.TEXTURE0); ST.tex = t; ST.on = 1; c.width = c.height = 1; window.MATS312 = null; } catch (e) { gl.activeTexture(gl.TEXTURE0); } }; im.src = window.MATS312; }
  return { D: D, UA: UA, id: id, pick: pick, using: using, off: off, ALONG: ALONG, wrap: wrap, isSoft: isSoft, box: box, boxr: boxr, SOFT: SOFT, pad: pad, sofa: sofa, ST: ST, load: load, hook: hook, indoors: function (d) { IND += d; }, ctx: CTX };
})();
if (R3.ok) { MAT312.hook(); MAT312.load(R3.gl); }
