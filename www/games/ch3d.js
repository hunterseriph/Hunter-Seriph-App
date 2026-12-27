/* =====================================================================================================
   CH3D: Cumhead's own 3D model (Cumhead V3, his ask: "this is now the permanent 3D model for Cumhead"), shared by the
   3D games (Cum City Nights, Psycho Nightmare, Cumhead Kart, Battle Loads).
   - loads ../assets/cumhead-v3.glb (47,487 triangles, 47 bones, nine materials, the textures at full size)
   - skins him on the GPU in the game's own WebGL 1 context and puts the GL state back after, so the game's renderer
     carries on as if nothing happened
   - lit by the game's own scene (its fog, ambient light, lamps and torch, or the course's sun) with his glossy glaze,
     patent leather, nickel and cotton
   - plays his clips (Idle, Walk, Run, Wave), closes his real finger bones into a grip, reaches his hands and feet to
     points (two-bone IK), and takes on the games' own poses (CH3D.rig: sitting, driving, aiming, fighting, riding)
   ===================================================================================================== */
(function () {
  var CH = window.CH3D = { ready: false, err: null };
  var J = null, BIN = null, nodes = [], joints = [], ibm = [], anims = {}, MATS = [], PRIMS = [], NAME = {}, JI = {}, gl = null, R = null, GPU = null;
  /* ---------------- small maths (column-major 4x4, as the games use) ---------------- */
  function I4() { var m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; }
  function mul(a, b, o) { o = o || new Float32Array(16); var t = TMP; for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) t[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; o.set(t); return o; }
  var TMP = new Float32Array(16);
  function trs(t, r, s, o) { o = o || new Float32Array(16); var x = r[0], y = r[1], z = r[2], w = r[3], x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2;
    o[0] = (1 - (yy + zz)) * s[0]; o[1] = (xy + wz) * s[0]; o[2] = (xz - wy) * s[0]; o[3] = 0; o[4] = (xy - wz) * s[1]; o[5] = (1 - (xx + zz)) * s[1]; o[6] = (yz + wx) * s[1]; o[7] = 0;
    o[8] = (xz + wy) * s[2]; o[9] = (yz - wx) * s[2]; o[10] = (1 - (xx + yy)) * s[2]; o[11] = 0; o[12] = t[0]; o[13] = t[1]; o[14] = t[2]; o[15] = 1; return o; }
  function slerp(a, b, t) { var d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = 1; if (d < 0) { d = -d; s = -1; } var k0 = 1 - t, k1 = t * s;
    if (d < 0.9995) { var th = Math.acos(d), sn = Math.sin(th); k0 = Math.sin((1 - t) * th) / sn; k1 = Math.sin(t * th) / sn * s; }
    var q = [a[0] * k0 + b[0] * k1, a[1] * k0 + b[1] * k1, a[2] * k0 + b[2] * k1, a[3] * k0 + b[3] * k1], l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; }
  function qmul(a, b) { return [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]]; }
  function qinv(q) { return [-q[0], -q[1], -q[2], q[3]]; }
  function qrot(q, v) { var p = qmul(qmul(q, [v[0], v[1], v[2], 0]), qinv(q)); return [p[0], p[1], p[2]]; }
  function qaa(ax, a) { var h = a / 2, s = Math.sin(h), l = Math.hypot(ax[0], ax[1], ax[2]) || 1; return [ax[0] / l * s, ax[1] / l * s, ax[2] / l * s, Math.cos(h)]; }
  function qfrom(m) { // rotation part of a matrix (scale removed) to a quaternion
    var sx = Math.hypot(m[0], m[1], m[2]) || 1, sy = Math.hypot(m[4], m[5], m[6]) || 1, sz = Math.hypot(m[8], m[9], m[10]) || 1;
    var a = m[0] / sx, b = m[4] / sy, c = m[8] / sz, d = m[1] / sx, e = m[5] / sy, f = m[9] / sz, g = m[2] / sx, h = m[6] / sy, i = m[10] / sz, tr = a + e + i, q;
    if (tr > 0) { var s = Math.sqrt(tr + 1) * 2; q = [(h - f) / s, (c - g) / s, (d - b) / s, 0.25 * s]; }
    else if (a > e && a > i) { s = Math.sqrt(1 + a - e - i) * 2; q = [0.25 * s, (b + d) / s, (c + g) / s, (h - f) / s]; }
    else if (e > i) { s = Math.sqrt(1 + e - a - i) * 2; q = [(b + d) / s, 0.25 * s, (f + h) / s, (c - g) / s]; }
    else { s = Math.sqrt(1 + i - a - e) * 2; q = [(c + g) / s, (f + h) / s, 0.25 * s, (d - b) / s]; }
    var l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; }
  function qbetween(a, b) { var la = Math.hypot(a[0], a[1], a[2]) || 1, lb = Math.hypot(b[0], b[1], b[2]) || 1, ax = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / la / lb;
    if (d > 0.99999) return [0, 0, 0, 1]; if (d < -0.99999) { var p = Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; ax = [a[1] * p[2] - a[2] * p[1], a[2] * p[0] - a[0] * p[2], a[0] * p[1] - a[1] * p[0]]; return qaa(ax, Math.PI); }
    return qaa(ax, Math.acos(Math.max(-1, Math.min(1, d)))); }
  function pt(m, v) { return [m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]]; }
  CH.mul = mul; CH.trs = trs; CH.qaa = qaa; CH.qmul = qmul; CH.pt = pt;

  /* ---------------- loading ---------------- */
  function acc(i) { var a = J.accessors[i], bv = J.bufferViews[a.bufferView], C = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array, 5121: Uint8Array, 5122: Int16Array }[a.componentType], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[a.type];
    return new C(BIN, (bv.byteOffset || 0) + (a.byteOffset || 0), a.count * n); }
  CH.load = function (url) { if (CH._p) return CH._p;
    CH._p = fetch(url || '../assets/cumhead-v3.glb').then(function (r) { if (!r.ok) throw new Error('model ' + r.status); return r.arrayBuffer(); }).then(function (ab) {
      var dv = new DataView(ab), jl = dv.getUint32(12, true); J = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 20, jl))); var bo = 20 + jl; BIN = ab.slice(bo + 8, bo + 8 + dv.getUint32(bo, true));
      nodes = J.nodes.map(function (n) { return { n: n.name, c: n.children || [], t0: n.translation || [0, 0, 0], r0: n.rotation || [0, 0, 0, 1], s0: n.scale || [1, 1, 1] }; });
      nodes.forEach(function (n, i) { NAME[n.n] = i; n.c.forEach(function (c) { nodes[c].p = i; }); });
      var sk = J.skins[0]; joints = sk.joints; var ib = acc(sk.inverseBindMatrices); ibm = joints.map(function (j, i) { JI[j] = i; return new Float32Array(ib.subarray(i * 16, i * 16 + 16)); });
      J.animations.forEach(function (a) { var ch = a.channels.map(function (c) { var s = a.samplers[c.sampler]; return { n: c.target.node, p: c.target.path[0], t: acc(s.input), v: acc(s.output), st: s.interpolation === 'STEP' }; });
        anims[a.name] = { ch: ch, len: Math.max.apply(null, ch.map(function (c) { return c.t[c.t.length - 1]; })) }; });
      CH.ready = !!gl; CH.loaded = true; if (gl) build(); return CH; }).catch(function (e) { CH.err = e; if (window.console) console.warn('CH3D', e); });
    return CH._p; };

  /* ---------------- the GPU side ---------------- */
  var VS = ['precision highp float;',
    'attribute vec3 aP; attribute vec3 aN; attribute vec4 aT; attribute vec2 aU; attribute vec4 aC; attribute vec4 aJ; attribute vec4 aW;',
    'uniform vec4 uB[141]; uniform mat4 uVP; uniform mat4 uM;',
    'varying vec3 vW; varying vec3 vN; varying vec3 vT; varying float vTw; varying vec2 vU; varying vec3 vC; varying float vF; varying vec3 vP;',
    'void main() { ivec4 j = ivec4(aJ * 3.0 + 0.5);',
    '  vec4 r0 = uB[j.x] * aW.x + uB[j.y] * aW.y + uB[j.z] * aW.z + uB[j.w] * aW.w;',
    '  vec4 r1 = uB[j.x + 1] * aW.x + uB[j.y + 1] * aW.y + uB[j.z + 1] * aW.z + uB[j.w + 1] * aW.w;',
    '  vec4 r2 = uB[j.x + 2] * aW.x + uB[j.y + 2] * aW.y + uB[j.z + 2] * aW.z + uB[j.w + 2] * aW.w;',
    '  vec4 p = vec4(aP, 1.0); vec3 sp = vec3(dot(r0, p), dot(r1, p), dot(r2, p)); vec3 sn = vec3(dot(r0.xyz, aN), dot(r1.xyz, aN), dot(r2.xyz, aN)); vec3 st = vec3(dot(r0.xyz, aT.xyz), dot(r1.xyz, aT.xyz), dot(r2.xyz, aT.xyz));',
    '  vec4 w = uM * vec4(sp, 1.0); vW = w.xyz; vN = normalize(mat3(uM) * sn); vT = normalize(mat3(uM) * st); vTw = aT.w; vU = aU; vC = aC.rgb; vP = aP;',
    '  gl_Position = uVP * w; vF = gl_Position.w; }'].join('\n');
  var FS = ['#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'varying vec3 vW; varying vec3 vN; varying vec3 vT; varying float vTw; varying vec2 vU; varying vec3 vC; varying float vF; varying vec3 vP;',
    /* update 319: blood on him, when a game gives any */ 'uniform vec4 uBd[6]; uniform float uBn; uniform vec3 uBk; float bh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }', 'float bv(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(bh(i), bh(i + vec3(1, 0, 0)), f.x), mix(bh(i + vec3(0, 1, 0)), bh(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(bh(i + vec3(0, 0, 1)), bh(i + vec3(1, 0, 1)), f.x), mix(bh(i + vec3(0, 1, 1)), bh(i + vec3(1, 1, 1)), f.x), f.y), f.z); }', 'float gore(vec3 p) { float b = 0.0, nz = bv(p * 34.0) * 0.6 + bv(p * 85.0) * 0.4, dr = smoothstep(0.50, 0.72, bv(vec3(p.x * 40.0 + 7.0, 3.0, p.z * 40.0))); for (int i = 0; i < 6; i++) { if (float(i) + 0.5 > uBn) break; vec3 d = p - uBd[i].xyz; float r = uBd[i].w; d.y *= d.y < 0.0 ? mix(1.0, 0.26, dr) : 1.25; b = max(b, smoothstep(r, r * 0.52, length(d) + (nz - 0.5) * r * 1.1)); } return b; }', 
    'uniform vec3 uE; uniform float uRough, uMetal, uSpec, uCoat, uCoatR, uNrmS; uniform vec3 uSh; uniform float uShR; uniform float uHasB, uHasN; uniform sampler2D uBase, uNrm;',
    'uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uAmb; uniform vec4 uLP[8]; uniform vec3 uLC[8]; uniform vec3 uTP; uniform vec3 uTD; uniform vec3 uTC;',
    'uniform vec3 uSunD; uniform vec3 uSunC; uniform vec3 uTint; uniform vec3 uAdd; uniform float uAlpha; uniform float uGain; uniform vec4 uSt;',
    'float ggx(float nh, float a) { float a2 = a * a * a * a; float d = nh * nh * (a2 - 1.0) + 1.0; return a2 / (3.14159 * max(d * d, 1e-6)); }',
    'vec3 env(vec3 r, float ro) { float y = r.y; vec3 c = mix(uFog * 0.6 + uAmb * 0.4, uAmb * 2.2 + uSunC * 0.25, smoothstep(-0.3, 0.7, y));',
    '  c += (uAmb * 3.0 + uSunC * 0.6 + vec3(0.08)) * smoothstep(0.75 - ro * 0.6, 0.97, dot(r, normalize(vec3(-0.4, 0.6, 0.65)))) * (1.0 - ro * 0.6); return c; }',
    'vec3 lite(vec3 n, vec3 v, vec3 l, vec3 lc, vec3 dif, vec3 f0, inout vec3 spc) { vec3 h = normalize(l + v + vec3(0.0, 1e-4, 0.0)); float nl = max(dot(n, l), 0.0), nh = max(dot(n, h), 0.0);',
    '  vec3 F = f0 + (1.0 - f0) * pow(clamp(1.0 - dot(h, v), 0.0, 1.0), 5.0); spc += lc * nl * (F * ggx(nh, max(uRough, 0.07)) * 0.25 + uCoat * 0.04 * ggx(nh, max(uCoatR, 0.06)) * 0.25); return lc * nl * dif * (1.0 - F * 0.5); }',
    'vec3 wl(vec3 c) { return mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.2); }', /* update 289: the room's colour only tints him a little, so his cream stays cream */
    'void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 AM = wl(uAmb) * 0.85, SC = wl(uSunC) * 1.7;',
    '  if (uHasN > 0.5) { vec3 t = normalize(vT - n * dot(n, vT)), b = cross(n, t) * vTw; vec3 m = texture2D(uNrm, vU).xyz * 2.0 - 1.0; m.xy *= uNrmS; n = normalize(t * m.x + b * m.y + n * m.z); }',
    '  vec3 base = vC; if (uHasB > 0.5) base *= pow(texture2D(uBase, vU).rgb, vec3(2.2)); if (uSt.a > 0.0) base = uSt.rgb * (0.16 + 0.84 * smoothstep(0.0, 0.22, dot(base, vec3(0.3, 0.59, 0.11)))); if (uBn > 0.5) base = mix(base, uBk, gore(vP) * 0.95);', /* update 317: a statue of him: one metal, darker where he is dark */
    '  vec3 v = normalize(uE - vW), r = reflect(-v, n); float nv = clamp(dot(n, v), 0.001, 1.0), fr = pow(max(1.0 - nv, 0.0), 5.0);',
    '  vec3 f0 = mix(vec3(0.08 * uSpec), base, uMetal), dif = base * (1.0 - uMetal) * 0.6, spc = vec3(0.0);',
    '  vec3 col = base * (1.0 - uMetal) * (AM * 0.75 + AM * 0.5 * max(n.y, 0.0));', /* ambient, a little more from above */
    '  col += lite(n, v, normalize(uSunD), SC, dif, f0, spc);',
    '  col += (AM * 0.7 + vec3(0.02)) * max(dot(n, v), 0.0) * dif * 0.5;', /* a soft fill from the camera, so he never goes flat black (update 289: no shine from it, that greyed his face) */
    '  for (int i = 0; i < 8; i++) { vec3 d = uLP[i].xyz - vW; float ln = length(d) + 0.001; float a = max(0.0, 1.0 - ln / max(uLP[i].w, 0.01)); a *= a; if (a > 0.0) col += lite(n, v, d / ln, mix(vec3(dot(uLC[i], vec3(0.3, 0.59, 0.11))), uLC[i], 0.5) * a * 3.0, dif, f0, spc); }',
    '  vec3 td = vW - uTP; float tl = length(td) + 0.001; vec3 tn = td / tl; float tsp = smoothstep(0.82, 0.97, dot(tn, uTD)) + 0.12 * smoothstep(0.5, 0.82, dot(tn, uTD));',
    '  col += lite(n, v, -tn, uTC * tsp / (1.0 + 0.05 * tl * tl) * 3.0, dif, f0, spc);',
    '  vec3 F0 = f0 + (max(vec3(1.0 - uRough), f0) - f0) * fr; col += spc + (env(r, uRough) * F0 * (1.0 - uRough * 0.8) + env(r, uCoatR) * uCoat * (0.04 + 0.96 * fr) * 0.5) * 0.3 * (1.0 - uRough * 0.85);',
    '  col += uSh * pow(max(1.0 - nv, 0.0), 2.0 + uShR * 3.0) * 1.0 * (AM + SC * 0.3 + vec3(0.02));',
    '  col += (AM + vec3(0.02)) * pow(max(1.0 - nv, 0.0), 3.0) * 0.06;', /* the rim the games give people so they stand out from the dark */
    '  col *= uGain; float lu = max(dot(col, vec3(0.3, 0.59, 0.11)), 1e-4); col *= (lu * (2.51 * lu + 0.03) / (lu * (2.43 * lu + 0.59) + 0.14)) / lu; col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)); col = clamp(mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))), col, 1.3), 0.0, 1.0);',
    '  col = col * uTint + uAdd; float f = clamp((vF - uFogR.x) / (uFogR.y - uFogR.x), 0.0, 1.0); col = mix(col, uFog, f * f * (3.0 - 2.0 * f));',
    '  gl_FragColor = vec4(col, uAlpha); }'].join('\n');
  var A = {}, U = {}, PR = null;
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
  function tex(i) { return new Promise(function (res) { var im = J.images[J.textures[i].source], bv = J.bufferViews[im.bufferView], img = new Image(); img.onload = function () { var t = gl.createTexture(), keep = gl.getParameter(gl.TEXTURE_BINDING_2D); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      var p2 = (img.width & (img.width - 1)) === 0 && (img.height & (img.height - 1)) === 0; if (p2) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT); }
      else { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.bindTexture(gl.TEXTURE_2D, keep); res(t); };
    img.onerror = function () { res(null); }; img.src = URL.createObjectURL(new Blob([new Uint8Array(BIN, bv.byteOffset || 0, bv.byteLength)], { type: im.mimeType })); }); }
  /* update 317: far off, he is drawn from a shorter list. Corners that share a small cube of space (and a bone, and a part of the
     picture) become one, and the triangles that closes up are left out. The cubes are about a dot of the screen across at the
     distance where it takes over. Only where the game asks for it (CH3D.lite) */
  var TALL = 0; function fewer() { var lo = 1e9, hi = -1e9, D = PRIMS.map(function (p) { var A = p.src.attributes, V = acc(A.POSITION); for (var i = 1; i < V.length; i += 3) { if (V[i] < lo) lo = V[i]; if (V[i] > hi) hi = V[i]; } return { V: V, X: acc(p.src.indices), T: A.TEXCOORD_0 === undefined ? null : acc(A.TEXCOORD_0), J: acc(A.JOINTS_0), W: acc(A.WEIGHTS_0) }; }), a0 = [1e9, 1e9, 1e9], a1 = [-1e9, -1e9, -1e9];
    D.forEach(function (d) { for (var i = 0; i < d.V.length; i++) { var k = i % 3; if (d.V[i] < a0[k]) a0[k] = d.V[i]; if (d.V[i] > a1[k]) a1[k] = d.V[i]; } }); TALL = Math.max(a1[1] - a0[1], a1[2] - a0[2]); var c = TALL / 110;
    PRIMS.forEach(function (p, n) { var d = D[n], N = d.V.length / 3, R1 = new Uint32Array(N), M = new Map(), X = d.X, o = new X.constructor(X.length), w = 0, i, j; for (i = 0; i < N; i++) { var b = 0; for (j = 1; j < 4; j++) if (d.W[i * 4 + j] > d.W[i * 4 + b]) b = j; var u = d.T ? Math.floor((d.T[i * 2] % 1 + 1) % 1 * 6) * 8 + Math.floor((d.T[i * 2 + 1] % 1 + 1) % 1 * 6) : 0, key = (((u * 64 + d.J[i * 4 + b]) * 256 + Math.floor((d.V[i * 3] - a0[0]) / c)) * 256 + Math.floor((d.V[i * 3 + 1] - a0[1]) / c)) * 256 + Math.floor((d.V[i * 3 + 2] - a0[2]) / c), r = M.get(key); if (r === undefined) M.set(key, r = i); R1[i] = r; }
      for (i = 0; i + 2 < X.length; i += 3) { var e = R1[X[i]], f = R1[X[i + 1]], g = R1[X[i + 2]]; if (e === f || f === g || e === g) continue; o[w++] = e; o[w++] = f; o[w++] = g; } p.eb2 = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.eb2); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, o.subarray(0, w), gl.STATIC_DRAW); p.n2 = w; p.src = null; }); }
  function build() { try {
      PR = gl.createProgram(); gl.attachShader(PR, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(PR, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(PR); if (!gl.getProgramParameter(PR, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(PR));
      ['aP', 'aN', 'aT', 'aU', 'aC', 'aJ', 'aW'].forEach(function (a) { A[a] = gl.getAttribLocation(PR, a); });
      ['uB', 'uVP', 'uM', 'uE', 'uRough', 'uMetal', 'uSpec', 'uCoat', 'uCoatR', 'uNrmS', 'uSh', 'uShR', 'uHasB', 'uHasN', 'uBase', 'uNrm', 'uFog', 'uFogR', 'uAmb', 'uLP', 'uLC', 'uTP', 'uTD', 'uTC', 'uSunD', 'uSunC', 'uTint', 'uAdd', 'uAlpha', 'uGain', 'uSt', 'uBd', 'uBn', 'uBk'].forEach(function (u) { U[u] = gl.getUniformLocation(PR, u); });
      var keepAB = gl.getParameter(gl.ARRAY_BUFFER_BINDING), keepEB = gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING), T = {}, waits = [];
      J.materials.forEach(function (m) { var pb = m.pbrMetallicRoughness || {}; [m.normalTexture, pb.baseColorTexture].forEach(function (x) { if (x && T[x.index] === undefined) { T[x.index] = null; waits.push(tex(x.index).then(function (t) { T[x.index] = t; })); } }); });
      J.meshes[0].primitives.forEach(function (p) { var At = p.attributes, b = {};
        ['POSITION', 'NORMAL', 'TANGENT', 'TEXCOORD_0', 'COLOR_0', 'JOINTS_0', 'WEIGHTS_0'].forEach(function (k) { if (At[k] === undefined) return; var d = acc(At[k]), ac = J.accessors[At[k]];
          b[k] = { buf: gl.createBuffer(), n: { VEC4: 4, VEC3: 3, VEC2: 2 }[ac.type], ty: d instanceof Uint8Array ? gl.UNSIGNED_BYTE : d instanceof Uint16Array ? gl.UNSIGNED_SHORT : gl.FLOAT, nz: !!ac.normalized }; gl.bindBuffer(gl.ARRAY_BUFFER, b[k].buf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); });
        var ix = acc(p.indices), eb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
        var m = J.materials[p.material], pb = m.pbrMetallicRoughness || {}, ex = m.extensions || {}, cc = ex.KHR_materials_clearcoat || {}, sp = ex.KHR_materials_specular || {}, sn = ex.KHR_materials_sheen || {};
        PRIMS.push({ b: b, eb: eb, src: CH.lite ? p : null, n: ix.length, it: ix instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, ro: pb.roughnessFactor === undefined ? 1 : pb.roughnessFactor, me: pb.metallicFactor === undefined ? 1 : pb.metallicFactor, sp: sp.specularFactor === undefined ? 1 : sp.specularFactor,
          cc: cc.clearcoatFactor || 0, ccr: cc.clearcoatRoughnessFactor || 0, bt: pb.baseColorTexture ? pb.baseColorTexture.index : -1, nt: m.normalTexture ? m.normalTexture.index : -1, ns: m.normalTexture && m.normalTexture.scale !== undefined ? m.normalTexture.scale : 1, sh: sn.sheenColorFactor || [0, 0, 0], shr: sn.sheenRoughnessFactor || 0 }); });
      if (CH.lite) fewer(); gl.bindBuffer(gl.ARRAY_BUFFER, keepAB); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, keepEB);
      GPU = { T: T }; Promise.all(waits).then(function () { CH.ready = true; if (CH.onready) CH.onready(); });
    } catch (e) { CH.err = e; CH.ready = false; if (window.console) console.warn('CH3D build', e); } }
  CH.init = function (r3) { if (!r3 || !r3.ok || !r3.gl) return CH; R = r3; gl = r3.gl; CH.R3 = r3;
    /* remember the game's scene (fog, ambient, lamps, torch) and, in Kart, the fog that comes with the camera */
    if (r3.scene && !r3.scene.ch3d) { var sc0 = r3.scene; r3.scene = function (o) { CH.scene = o; return sc0.apply(this, arguments); }; r3.scene.ch3d = 1; }
    if (r3.setCam && !r3.setCam.ch3d) { var sc1 = r3.setCam; r3.setCam = function (eye, at, fov, a3, a4) { if (Array.isArray(a3) && Array.isArray(a4)) CH.fogK = [a3, a4]; return sc1.apply(this, arguments); }; r3.setCam.ch3d = 1; }
    if (CH.loaded && !PR) build(); CH.load(); return CH; };

  /* ---------------- posing ---------------- */
  function sample(c, t) { var T = c.t, k = c.p === 'r' ? 4 : 3, n = T.length, i = 0, lo = 0, hi = n - 1; if (t <= T[0]) i = 0; else if (t >= T[n - 1]) i = n - 1; else { while (hi - lo > 1) { var md = (lo + hi) >> 1; if (T[md] <= t) lo = md; else hi = md; } i = lo; }
    var i1 = Math.min(i + 1, n - 1), t0 = T[i], t1 = T[i1], f = c.st || t1 === t0 ? 0 : Math.min(1, Math.max(0, (t - t0) / (t1 - t0))), a = [], b = [];
    for (var q = 0; q < k; q++) { a.push(c.v[i * k + q]); b.push(c.v[i1 * k + q]); } if (k === 4) return slerp(a, b, f); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
  /* the local pose of every node for a clip at time t */
  CH.clip = function (name, t, loop) { var An = anims[name] || anims.Idle, L = []; nodes.forEach(function (n, i) { L[i] = { t: n.t0.slice(), r: n.r0.slice(), s: n.s0.slice() }; });
    t = loop === false ? Math.min(t, An.len) : ((t % An.len) + An.len) % An.len; An.ch.forEach(function (c) { L[c.n][c.p] = sample(c, t); }); return L; };
  CH.len = function (name) { return anims[name] ? anims[name].len : 1; };
  CH.blend = function (A, B, k) { return A.map(function (a, i) { var b = B[i]; return { t: [a.t[0] + (b.t[0] - a.t[0]) * k, a.t[1] + (b.t[1] - a.t[1]) * k, a.t[2] + (b.t[2] - a.t[2]) * k], r: slerp(a.r, b.r, k), s: [a.s[0] + (b.s[0] - a.s[0]) * k, a.s[1] + (b.s[1] - a.s[1]) * k, a.s[2] + (b.s[2] - a.s[2]) * k] }; }); };
  /* model-space matrices of every node; W[i] set (a quaternion) forces that node's model-space rotation */
  function fk(L, W) { var M = []; function go(i) { if (M[i]) return M[i]; var n = nodes[i], l = L[i], m;
      if (W && W[i]) { var pm = n.p === undefined ? I4() : go(n.p), p = pt(pm, l.t); m = trs(p, W[i], l.s); }
      else { m = trs(l.t, l.r, l.s); if (n.p !== undefined) m = mul(go(n.p), m); }
      return (M[i] = m); } for (var i = 0; i < nodes.length; i++) go(i); return M; }
  CH.fk = fk;
  /* fingers: each digit's curl axis (left hand; the right mirrors it) */
  var GAX = { Index: [0.97, -0.26], Middle: [0.77, 0.64], Pinky: [-0.17, 0.98], Thumb: [0.17, -0.98] };
  function grip(L, side, k) { if (!(k > 0.01)) return; nodes.forEach(function (n, i) { var m = /^(Index|Middle|Pinky|Thumb)(Tip)?\.(L|R)$/.exec(n.n); if (!m || m[3] !== side) return; var A0 = GAX[m[1]], th = m[1] === 'Thumb';
      L[i].r = qmul(L[i].r, qaa([A0[0], 0, side === 'L' ? A0[1] : -A0[1]], (th ? 0.6 : 0.95) * k)); }); }
  CH.grip = grip;
  /* two-bone IK: aim upper bone a, mid bone b so the end node c reaches target T (model space), the knee/elbow towards pole */
  function ik(L, W, a, b, c, T, pole) { var M = fk(L, W), A0 = pt(M[a], [0, 0, 0]), B0 = pt(M[b], [0, 0, 0]), C0 = pt(M[c], [0, 0, 0]);
    var la = Math.hypot(B0[0] - A0[0], B0[1] - A0[1], B0[2] - A0[2]), lb = Math.hypot(C0[0] - B0[0], C0[1] - B0[1], C0[2] - B0[2]), d = [T[0] - A0[0], T[1] - A0[1], T[2] - A0[2]], dl = Math.hypot(d[0], d[1], d[2]) || 1e-4;
    var dc = Math.min(dl, (la + lb) * 0.999), dn = [d[0] / dl, d[1] / dl, d[2] / dl], ca = Math.max(-1, Math.min(1, (la * la + dc * dc - lb * lb) / (2 * la * dc))), ang = Math.acos(ca);
    var pl = [pole[0] - A0[0], pole[1] - A0[1], pole[2] - A0[2]], pd = pl[0] * dn[0] + pl[1] * dn[1] + pl[2] * dn[2], pv = [pl[0] - dn[0] * pd, pl[1] - dn[1] * pd, pl[2] - dn[2] * pd], pn = Math.hypot(pv[0], pv[1], pv[2]) || 1; pv = [pv[0] / pn, pv[1] / pn, pv[2] / pn];
    var Bt = [A0[0] + (dn[0] * ca + pv[0] * Math.sin(ang)) * la, A0[1] + (dn[1] * ca + pv[1] * Math.sin(ang)) * la, A0[2] + (dn[2] * ca + pv[2] * Math.sin(ang)) * la], Ct = [A0[0] + dn[0] * dc, A0[1] + dn[1] * dc, A0[2] + dn[2] * dc];
    var qa = qfrom(M[a]), qs = qbetween([B0[0] - A0[0], B0[1] - A0[1], B0[2] - A0[2]], [Bt[0] - A0[0], Bt[1] - A0[1], Bt[2] - A0[2]]); W[a] = qmul(qs, qa);
    M = fk(L, W); var B1 = pt(M[b], [0, 0, 0]), C1 = pt(M[c], [0, 0, 0]), qb = qfrom(M[b]); W[b] = qmul(qbetween([C1[0] - B1[0], C1[1] - B1[1], C1[2] - B1[2]], [Ct[0] - B1[0], Ct[1] - B1[1], Ct[2] - B1[2]]), qb); return W; }
  CH.ik = ik;
  CH.node = function (n) { return NAME[n]; };
  /* update 319: where a part of him is in the shape he was made in, for blood to be put there (found from the skin's own bind pose) */
  var WNM = { head: 'Head', chest: 'Chest', hips: 'Hips', legL: 'Thigh.L', legR: 'Thigh.R' }, WPT = {};
  function WAT(b) { if (WPT[b] !== undefined) return WPT[b]; var i = JI[NAME[WNM[b]]]; if (i === undefined) return (WPT[b] = null); var m = ibm[i], a = [m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]], t = [m[12], m[13], m[14]], d = a[0] * (a[4] * a[8] - a[5] * a[7]) - a[1] * (a[3] * a[8] - a[5] * a[6]) + a[2] * (a[3] * a[7] - a[4] * a[6]) || 1; function c(x, y, z, w) { return (x * w - y * z) / d; }
    var v = [c(a[4], a[5], a[7], a[8]), -c(a[1], a[2], a[7], a[8]), c(a[1], a[2], a[4], a[5]), -c(a[3], a[5], a[6], a[8]), c(a[0], a[2], a[6], a[8]), -c(a[0], a[2], a[3], a[5]), c(a[3], a[4], a[6], a[7]), -c(a[0], a[1], a[6], a[7]), c(a[0], a[1], a[3], a[4])]; if (b === 'head' && !CH.woundK) { WPT[b] = 0; var hy = -(v[3] * t[0] + v[4] * t[1] + v[5] * t[2]); CH.woundK = Math.max(0.4, hy / 1.2); }
    return (WPT[b] = [-(v[0] * t[0] + v[1] * t[1] + v[2] * t[2]), -(v[3] * t[0] + v[4] * t[1] + v[5] * t[2]), -(v[6] * t[0] + v[7] * t[1] + v[8] * t[2])]); }
  CH.woundAt = WAT;

  /* ---------------- drawing ---------------- */
  var BONES0 = new Float32Array(141 * 4);
  CH.draw = function (L, W, Mw, o) { if (!CH.ready || !PR) return null; o = o || {}; var KP = o.keep, had = KP && KP.B, M = had ? KP.M : fk(L, W), BONES = had ? KP.B : BONES0; if (window.DRY316) return M; // update 317: only where the bones are was asked for (his hands being fitted to a steering wheel drew him thousands of times: the freeze on getting into a car)
    if (!had) for (var k = 0; k < joints.length; k++) { var s = mul(M[joints[k]], ibm[k]); for (var r = 0; r < 3; r++) { BONES[(k * 3 + r) * 4] = s[r]; BONES[(k * 3 + r) * 4 + 1] = s[4 + r]; BONES[(k * 3 + r) * 4 + 2] = s[8 + r]; BONES[(k * 3 + r) * 4 + 3] = s[12 + r]; } }
    if (KP && !had) { KP.B = new Float32Array(BONES); KP.M = M; KP.Mw = new Float32Array(Mw); }
    var cam = R.cam, S = CH.scene, fog = S ? S.fog : CH.fogK ? CH.fogK[0] : [0, 0, 0], fogR = S ? S.fogR : CH.fogK ? CH.fogK[1] : [1e4, 2e4];
    /* the GL state the game had, put back after */
    var keep = { pr: gl.getParameter(gl.CURRENT_PROGRAM), ab: gl.getParameter(gl.ARRAY_BUFFER_BINDING), eb: gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING), at: gl.getParameter(gl.ACTIVE_TEXTURE), cull: gl.isEnabled(gl.CULL_FACE), blend: gl.isEnabled(gl.BLEND), dm: gl.getParameter(gl.DEPTH_WRITEMASK), dt: gl.isEnabled(gl.DEPTH_TEST), en: [] };
    gl.activeTexture(gl.TEXTURE1); keep.t1 = gl.getParameter(gl.TEXTURE_BINDING_2D); gl.activeTexture(gl.TEXTURE2); keep.t2 = gl.getParameter(gl.TEXTURE_BINDING_2D);
    for (var a in A) if (A[a] >= 0) keep.en[A[a]] = gl.getVertexAttrib(A[a], gl.VERTEX_ATTRIB_ARRAY_ENABLED);
    gl.useProgram(PR); gl.uniform4fv(U.uB, BONES); gl.uniformMatrix4fv(U.uVP, false, cam.m); gl.uniformMatrix4fv(U.uM, false, Mw); var e = cam.eye; gl.uniform3f(U.uE, e[0], e[1], e[2]);
    gl.uniform3fv(U.uFog, fog); gl.uniform2fv(U.uFogR, fogR); var amb = o.amb || (S && S.amb) || [0.32, 0.3, 0.3]; gl.uniform3fv(U.uAmb, amb);
    var lp = new Float32Array(32), lc = new Float32Array(24); if (S && S.lights) S.lights.slice(0, 8).forEach(function (Lg, i) { lp[i * 4] = Lg.x; lp[i * 4 + 1] = Lg.y; lp[i * 4 + 2] = Lg.z; lp[i * 4 + 3] = Lg.r; lc[i * 3] = Lg.c[0] * Lg.k; lc[i * 3 + 1] = Lg.c[1] * Lg.k; lc[i * 3 + 2] = Lg.c[2] * Lg.k; });
    gl.uniform4fv(U.uLP, lp); gl.uniform3fv(U.uLC, lc); var T = S && S.torch; gl.uniform3fv(U.uTP, T ? T.p : [0, -999, 0]); gl.uniform3fv(U.uTD, T ? T.d : [0, -1, 0]); gl.uniform3fv(U.uTC, T ? T.c : [0, 0, 0]);
    gl.uniform3fv(U.uSunD, o.sunD || [-0.4, 0.8, 0.45]); gl.uniform3fv(U.uSunC, o.sunC || [amb[0] * 2.4, amb[1] * 2.4, amb[2] * 2.4]); gl.uniform3fv(U.uTint, o.tint || [1, 1, 1]); gl.uniform3fv(U.uAdd, o.flash || [0, 0, 0]); gl.uniform1f(U.uAlpha, o.alpha === undefined ? 1 : o.alpha); gl.uniform1f(U.uGain, o.gain || 1); var ST = o.metal; gl.uniform4f(U.uSt, ST ? ST[0] : 0, ST ? ST[1] : 0, ST ? ST[2] : 0, ST ? 1 : 0); var gw = !ST && o.wounds && window.BL319, gn = gw ? BL319.pack(o.wounds, WAT, CH.woundK || 1) : 0; gl.uniform1f(U.uBn, gn); if (gn) { gl.uniform4fv(U.uBd, BL319.places); gl.uniform3fv(U.uBk, BL319.tone(o.wounds)); }
    gl.uniform1i(U.uBase, 1); gl.uniform1i(U.uNrm, 2); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST);
    if (o.alpha !== undefined && o.alpha < 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); } else { gl.disable(gl.BLEND); gl.depthMask(true); }
    var far = TALL && Math.hypot(Mw[12] - e[0], Mw[13] - e[1], Mw[14] - e[2]) > 7 * TALL * Math.hypot(Mw[0], Mw[1], Mw[2]), MAP = { aP: 'POSITION', aN: 'NORMAL', aT: 'TANGENT', aU: 'TEXCOORD_0', aC: 'COLOR_0', aJ: 'JOINTS_0', aW: 'WEIGHTS_0' };
    PRIMS.forEach(function (p) { for (var a in MAP) { var Lc = A[a]; if (Lc < 0) continue; var b = p.b[MAP[a]]; if (!b) { gl.disableVertexAttribArray(Lc); gl.vertexAttrib4f(Lc, 1, 1, 1, 1); continue; } gl.bindBuffer(gl.ARRAY_BUFFER, b.buf); gl.enableVertexAttribArray(Lc); gl.vertexAttribPointer(Lc, b.n, b.ty, b.nz, 0, 0); }
      gl.uniform1f(U.uRough, ST ? ST[3] : p.ro); gl.uniform1f(U.uMetal, ST ? ST[4] : p.me); gl.uniform1f(U.uSpec, p.sp); gl.uniform1f(U.uCoat, ST ? 0 : p.cc); gl.uniform1f(U.uCoatR, p.ccr); gl.uniform1f(U.uNrmS, p.ns); gl.uniform3fv(U.uSh, ST ? [0, 0, 0] : p.sh); gl.uniform1f(U.uShR, p.shr);
      var bt = p.bt >= 0 ? GPU.T[p.bt] : null, nt = p.nt >= 0 ? GPU.T[p.nt] : null; gl.uniform1f(U.uHasB, bt ? 1 : 0); gl.uniform1f(U.uHasN, nt ? 1 : 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bt); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, nt);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, far ? p.eb2 : p.eb); gl.drawElements(gl.TRIANGLES, far ? p.n2 : p.n, p.it, 0); });
    for (a in A) if (A[a] >= 0 && !keep.en[A[a]]) gl.disableVertexAttribArray(A[a]);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, keep.t1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, keep.t2); gl.activeTexture(keep.at);
    gl.useProgram(keep.pr); gl.bindBuffer(gl.ARRAY_BUFFER, keep.ab); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, keep.eb);
    if (keep.cull) gl.enable(gl.CULL_FACE); else gl.disable(gl.CULL_FACE); if (keep.blend) gl.enable(gl.BLEND); else gl.disable(gl.BLEND); gl.depthMask(keep.dm); if (keep.dt) gl.enable(gl.DEPTH_TEST); else gl.disable(gl.DEPTH_TEST);
    return M; };
  /* a world matrix for a node after a draw: Mw * M[node] */
  CH.nodeM = function (M, Mw, name) { return mul(Mw, M[NAME[name]]); };

  /* =====================================================================================================
     CH3D.rig: draw Cumhead in a game that poses people with the old procedural rig (drawRig in Cum City Nights and
     Psycho Nightmare). The old rig's pose is worked out the same way drawRig does, then each of his bones is turned
     the way the matching old part turned (from the same standing reference), his hips come down when the old hips do,
     and his hands reach the same points when they hold a wheel or bars. Walking about on his own feet he plays his
     own Walk, Run and Idle clips instead, with only a raised arm (aiming, holding something up) taken from the pose.
     ===================================================================================================== */
  var CAL = {}, TRACK = [];
  var SEG = { Hips: 'hips', Spine: 'tor', Chest: 'tor', Neck: 'head', Head: 'head', 'UpperArm.L': 'up0', 'Forearm.L': 'lo0', 'Hand.L': 'lo0', 'UpperArm.R': 'up1', 'Forearm.R': 'lo1', 'Hand.R': 'lo1', 'Thigh.L': 'th0', 'Shin.L': 'sh0', 'Foot.L': 'sh0', 'Thigh.R': 'th1', 'Shin.R': 'sh1', 'Foot.R': 'sh1' };
  var ARM = { 0: ['UpperArm.L', 'Forearm.L', 'Hand.L'], 1: ['UpperArm.R', 'Forearm.R', 'Hand.R'] }, LEG = { 0: ['Thigh.L', 'Shin.L', 'Foot.L'], 1: ['Thigh.R', 'Shin.R', 'Foot.R'] };
  function chain(D, P, MD, MM) { var hipY = D.lu + D.ll + P.y, body = MD(0, 0, 0, 0, 0, 0, 1), S = {};
    S.hips = MM(body, MD(0, hipY, 0, (P.twist || 0) * 0.3, 0, (P.roll || 0) * 0.5)); S.tor = MM(S.hips, MD(0, 0.02, 0, P.twist || 0, P.lean || 0, P.roll || 0)); S.head = MM(S.tor, MD(0, D.tor + D.neck, 0, P.hy || 0, P.hp || 0, P.hr || 0));
    [0, 1].forEach(function (k) { var sx = k ? -D.shW : D.shW, a = P.sh[k]; S['up' + k] = MM(S.tor, MD(sx, D.tor * 0.86, 0, a[2] || 0, -a[0], k ? -a[1] : a[1])); S['lo' + k] = MM(S['up' + k], MD(0, -D.au, 0, 0, -P.el[k], 0));
      S['hand' + k] = MM(S['lo' + k], MD(0, -D.al - D.hand * 0.7, 0.02, 0, Math.PI, 0));
      var hx = k ? -D.hipW : D.hipW; S['th' + k] = MM(S.hips, MD(hx, -0.02, 0, 0, -P.hip[k], P.hab ? (k ? -P.hab : P.hab) : 0)); S['sh' + k] = MM(S['th' + k], MD(0, -D.lu, 0, 0, P.kn[k], 0)); S['ft' + k] = MM(S['sh' + k], MD(0, -D.ll, 0, 0, 0, 0)); });
    return S; }
  function cal(rig, MD, MM, pose0) { var key = rig.__ch3d || (rig.__ch3d = Math.random().toString(36).slice(2)); if (CAL[key]) return CAL[key];
    var S0 = chain(rig.D, pose0(), MD, MM), L0 = CH.clip('Idle', 0), M0 = fk(L0), off = {}, hips0 = pt(M0[NAME.Hips], [0, 0, 0])[1];
    for (var b in SEG) { var qo = qfrom(S0[SEG[b]]), qn = qfrom(M0[NAME[b]]); off[b] = qmul(qinv(qo), qn); }
    var hand = {}; [0, 1].forEach(function (k) { var nm = k ? 'Hand.R' : 'Hand.L'; hand[k] = qmul(qinv(qfrom(M0[NAME[nm]])), qfrom(S0['hand' + k])); });
    var hd = qmul(qinv(qfrom(M0[NAME.Head])), qfrom(S0.head));
    return (CAL[key] = { off: off, hand: hand, hd: hd, hips0: hips0, k: (rig.D.lu + rig.D.ll) / hips0 }); }
  /* update 291 (his ask: the walk looked constipated, make it natural): his walk is now made here rather than taken from the pack's
     Walk clip (that one never straightened the knee and held the arms out in front). Long legs that straighten under him, the knee
     lifting through the step, a toe-off, the hips turning and bobbing with each step, the chest turning against them, and the arms
     hanging by his sides swinging opposite the legs. ph is the step cycle, A how big the steps are. */
  var WK = null;
  function walkL(ph, A, rn, jp, ly) { rn = rn || 0; ly = ly || 0; /* update 314: ly turns the hips and legs to the side he is stepping, the chest stays facing */ if (!WK) { var L0 = CH.clip('Idle', 0), M0 = fk(L0), G = {}; ['Hips', 'Chest'].concat(ARM[0], ARM[1], LEG[0], LEG[1]).forEach(function (n) { G[n] = qfrom(M0[NAME[n]]); }); WK = { L0: L0, G: G }; }
    var G = WK.G, L = WK.L0.map(function (l) { return { t: l.t.slice(), r: l.r.slice(), s: l.s.slice() }; }), X = [1, 0, 0], Y = [0, 1, 0], k = A / 0.42;
    function setG(n, q) { var i = NAME[n], p = nodes[i].p, M = fk(L); L[i].r = qmul(qinv(qfrom(M[p])), q); }
    var f = [Math.sin(ph), -Math.sin(ph)], c = [Math.cos(ph), -Math.cos(ph)], hy = -0.06 * k * f[0], cy = -hy * 1.8;
    if (jp) { /* update 292: in the air (his ask: just the jump, no walk or run under it): knees drawn up, one leg ahead, arms up and out for balance */
      setG('Chest', qmul(qaa(X, 0.08), G.Chest));
      [0, 1].forEach(function (s) { var Lg = LEG[s], Ar = ARM[s], th = s ? -0.25 : -0.75, kn = s ? 1.0 : 0.85, sd = s ? -1 : 1;
        setG(Lg[0], qmul(qaa(X, th), G[Lg[0]])); setG(Lg[1], qmul(qaa(X, th + kn), G[Lg[1]])); setG(Lg[2], qmul(qaa(X, 0.25), G[Lg[2]]));
        var RA = qmul(qaa([0, 0, 1], sd * 0.75), qaa(X, s ? -0.35 : 0.2)); setG(Ar[0], qmul(RA, G[Ar[0]])); setG(Ar[1], qmul(qmul(RA, qaa(X, -0.5)), G[Ar[1]])); setG(Ar[2], qmul(qmul(RA, qaa(X, -0.6)), G[Ar[2]])); });
      return L; }
    /* update 293 (his ask: the run still looked cartoony, make it natural): a real run's shape rather than a bigger walk. The
       stride is uneven (the leg reaches well forward but only a little behind), the standing knee stays a little bent and
       takes the landing, the heel folds up under him as the leg comes through, a small lean from the hips, elbows held near
       a right angle swinging forwards and back (not across him), and only a small bounce. rn blends walk (0) to run (1). */
    var w = 1 - rn, bob = (0.012 * k) * w + 0.018 * rn, lean = 0.04 * w + 0.09 * rn;
    L[NAME.Root].t = [L[NAME.Root].t[0], L[NAME.Root].t[1] + bob * Math.cos(2 * ph) - 0.004 - 0.035 * rn, L[NAME.Root].t[2]];   // up as the legs pass, down on the step (a run sits a touch lower)
    setG('Hips', qmul(qaa(Y, hy * (w + 0.6 * rn) + ly * 0.85), qmul(qaa([0, 0, 1], (0.025 * k * w + 0.015 * rn) * f[0]), qmul(qaa(X, 0.05 * rn), G.Hips))));
    setG('Chest', qmul(qaa(Y, cy * (w + 0.5 * rn) + ly * 0.15), qmul(qaa(X, lean), G.Chest)));   // forward, and turning against the hips
    [0, 1].forEach(function (s) { var Lg = LEG[s], Ar = ARM[s], RY = qaa(Y, hy * (w + 0.6 * rn) + ly), F = f[s], Cc = c[s];
      var thW = -A * F, knW = 0.06 + 1.0 * k * Math.pow(Math.max(0, Cc), 2), faW = 0.3 * k * Math.max(0, Cc) * Math.max(0, -F) - 0.12 * k * Math.max(0, F) * Math.max(0, -Cc);
      var thR = -0.58 * F - 0.24, knR = 0.28 + 0.2 * Math.max(0, -Cc) * Math.max(0, F) + 1.45 * Math.pow(Math.max(0, Math.cos(Math.atan2(F, Cc) + 0.55)), 1.6), faR = 0.35 * Math.max(0, Cc) * Math.max(0, -F) + 0.1 * Math.max(0, -Cc);
      var th = thW * w + thR * rn, kn = knW * w + knR * rn, fa = faW * w + (faR + 0.15 * (thR + knR)) * rn;
      setG(Lg[0], qmul(RY, qmul(qaa(X, th), G[Lg[0]]))); setG(Lg[1], qmul(RY, qmul(qaa(X, th + kn), G[Lg[1]]))); setG(Lg[2], qmul(RY, qmul(qaa(X, fa), G[Lg[2]])));
      var o = f[1 - s], aa = (-0.38 * k * o) * w + (-0.42 * o - 0.08) * rn, el = (0.18 + 0.3 * k * Math.max(0, o)) * w + (1.3 + 0.25 * Math.max(0, o)) * rn, RC = qaa(Y, cy * (w + 0.5 * rn));
      setG(Ar[0], qmul(RC, qmul(qaa(X, aa), G[Ar[0]]))); setG(Ar[1], qmul(RC, qmul(qaa(X, aa - el), G[Ar[1]]))); setG(Ar[2], qmul(RC, qmul(qaa(X, aa - el - 0.1 * w), G[Ar[2]]))); });
    return L; }
  CH.walk = walkL;
  CH.Q = { mul: qmul, aa: qaa, inv: qinv, from: qfrom, trs: trs, slerp: slerp, pt: pt, mat: mul };
  /* update 319: a point in the world in the model's own space (Mw only turns, moves and scales evenly) */
  function toModel(Mw, p) { var s2 = Mw[0] * Mw[0] + Mw[1] * Mw[1] + Mw[2] * Mw[2], x = p[0] - Mw[12], y = p[1] - Mw[13], z = p[2] - Mw[14]; return [(x * Mw[0] + y * Mw[1] + z * Mw[2]) / s2, (x * Mw[4] + y * Mw[5] + z * Mw[6]) / s2, (x * Mw[8] + y * Mw[9] + z * Mw[10]) / s2]; }
  /* update 319 (his ask: more natural animations): nothing snaps. Every joint carries on from where it was and settles into the pose
     that is wanted now, and a hit (o.give: lean, twist, roll, nod, turn) moves him from the waist up. Sitting down and getting up (o.glide) he goes from
     where he stood to the seat. Only for a game that gives its clock (o.smooth) */
  function withHands(S, D, MD, MM) { [0, 1].forEach(function (k) { S['hand' + k] = MM(S['lo' + k], MD(0, -D.al - D.hand * 0.7, 0.02, 0, Math.PI, 0)); }); return S; }
  var MB = ['Hips', 'Spine', 'Chest', 'Neck', 'Head', 'UpperArm.L', 'Forearm.L', 'Hand.L', 'UpperArm.R', 'Forearm.R', 'Hand.R', 'Thigh.L', 'Shin.L', 'Foot.L', 'Thigh.R', 'Shin.R', 'Foot.R'], MP = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15], ID = [0, 0, 0, 1];
  function qang(a, b) { return 2 * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]))); }
  function settle(tr, L, W, body, ks, at, Mw, o) { var M = fk(L, W), n = MB.length, i, j, qB = qfrom(body), G = [], g = [], m = tr.s319 || (tr.s319 = { t: -9 }), T = o.smooth, d = T - m.t; for (i = 0; i < n; i++) { G.push(qfrom(M[NAME[MB[i]]])); g.push(i ? qmul(qinv(G[MP[i]]), G[i]) : qmul(qB, G[i])); }
    var hw = pt(Mw, pt(M[NAME.Hips], [0, 0, 0])), rel = [hw[0] - at[0], hw[1] - at[1], hw[2] - at[2]], sh = null, k = 0;
    if (d < 0 || d > 0.3 || !m.g) { m.g = g; m.v = g; m.r = rel; m.vr = rel; m.u = 1; m.t = T; }
    else { var same = d === 0, jump = false, big = 0, lim = Math.min(0.9, 16 * d + 0.12); if (!same) { for (i = 0; i < n; i++) if (qang(m.g[i], g[i]) > lim) { jump = true; break; } if (Math.hypot(rel[0] - m.r[0], rel[1] - m.r[1], rel[2] - m.r[2]) > 0.10 + 5 * d || o.glide && Math.hypot(at[0] - m.at[0], at[2] - m.at[2]) > 0.15) jump = true; }
      else for (i = 0; i < n; i++) if (qang(m.g[i], g[i]) > 0.02) { m.u = 1; break; } // time stands still (a menu is open): as asked
      if (o.fell && m.fell) { jump = false; m.u = 1; } /* update 324: knocked down, his arms and legs go as fast as they are thrown: being eased into every new position held him still, let go and held him again */ if (o.mv && o.mv === m.mv) jump = false; // a blow already on its way is as quick as it is
      if (jump) { m.o = g.map(function (q, i) { big = Math.max(big, qang(m.v[i], q)); return qmul(m.v[i], qinv(q)); }); m.or = [0, 1, 2].map(function (q) { return m.vr[q] - rel[q] + (o.glide ? m.at[q] - at[q] : 0); }); if (Math.hypot(m.or[0], m.or[1], m.or[2]) > (o.glide ? 1.9 : 1.2)) m.or = [0, 0, 0]; m.u = 0; m.T = o.glide ? 0.5 : Math.max(0.13, Math.min(0.26, 0.10 + big * 0.07)); }
      m.u = Math.min(1, m.u + d / (m.T || 0.2)); k = 1 - m.u; k = k * k * k * (k * (k * 6 - 15) + 10); if (k > 0.0005) { sh = g.map(function (q, i) { return qmul(slerp(ID, m.o[i], k), q); }); m.v = sh; m.vr = [rel[0] + m.or[0] * k, rel[1] + m.or[1] * k, rel[2] + m.or[2] * k]; } else { m.v = g; m.vr = rel; } m.g = g; m.r = rel; m.t = T; } m.at = at; m.mv = o.mv; m.fell = o.fell;
    if (sh) { var S = [qmul(qinv(qB), sh[0])]; for (i = 1; i < n; i++) S.push(qmul(S[MP[i]], sh[i])); for (i = 0; i < n; i++) W[NAME[MB[i]]] = S[i]; G = S; var dv = CH.Q.pt(trs([0, 0, 0], qinv(qB), [1, 1, 1]), [m.or[0] * k / ks, m.or[1] * k / ks, m.or[2] * k / ks]), rt = NAME.Root, r0 = L[rt].t; L[rt] = { t: [r0[0] + dv[0], r0[1] + dv[1], r0[2] + dv[2]], r: L[rt].r, s: L[rt].s }; }
    var v = o.give; if (v) { var R = qmul(qaa([0, 1, 0], v[1]), qmul(qaa([1, 0, 0], v[0]), qaa([0, 0, 1], v[2]))), H = qmul(qaa([0, 1, 0], v[4]), qaa([1, 0, 0], v[3])); for (i = 1; i < 11; i++) { j = NAME[MB[i]]; if (i === 1 || W[j]) W[j] = qmul(R, G[i]); } W[NAME.Head] = qmul(R, qmul(H, G[4])); } }
  var FT0 = null; function foot0() { if (FT0) return FT0; var M0 = fk(CH.clip('Idle', 0)); return (FT0 = [0, 1].map(function (s) { var m = M0[NAME[LEG[s][2]]], p = pt(m, [0, 0, 0]); return { q: qfrom(m), h: p[1] }; })); }
  CH.rig = function (rig, x, y, z, yaw, P, o, env) { if (!CH.ready) return null; o = o || {}; var MD = env.MD, MM = env.MM, C = cal(rig, MD, MM, env.pose0), D = rig.D, sc = o.sc || 1, k = C.k * (env.scale || 1);
    var body = P.bodyM || MD(x + Math.sin(yaw) * (P.bodyZ || 0) * sc, y + (P.bodyY || 0), z + Math.cos(yaw) * (P.bodyZ || 0) * sc, yaw, P.bp || 0, P.br || 0, sc), Mw = mul(body, trs([0, 0, 0], [0, 0, 0, 1], [k, k, k]));
    /* how fast is this one moving (the same Cumhead drawn last frame nearest this spot) */
    var now = (window.performance || Date).now() / 1000, tr = null, bd = 2.5; TRACK.forEach(function (q) { var d = Math.hypot(q.x - x, q.z - z); if (d < bd && now - q.t < 0.5) { bd = d; tr = q; } });
    if (!tr) { tr = { x: x, z: z, t: now, v: 0, ph: 0, cl: 'Idle', pv: null, bl: 1, ct: 0 }; TRACK.push(tr); if (TRACK.length > 12) TRACK.shift(); }
    var dt = Math.min(0.1, Math.max(0.001, now - tr.t)), v = Math.hypot(x - tr.x, z - tr.z) / dt; if (v > 30) v = 0; tr.v += (v - tr.v) * Math.min(1, dt * 8);
    var lyT = 0; if (o.strafe && v > 0.5) { var rl = Math.atan2(x - tr.x, z - tr.z) - yaw; rl = Math.atan2(Math.sin(rl), Math.cos(rl)); var ca = Math.cos(rl); if (ca < -0.35) tr.bk = 1; else if (ca > -0.1) tr.bk = 0; lyT = tr.bk ? Math.atan2(Math.sin(rl + Math.PI), Math.cos(rl + Math.PI)) : rl; lyT = Math.max(-1.25, Math.min(1.25, lyT)); } else if (!o.strafe) tr.bk = 0; tr.ly = (tr.ly || 0) + (lyT - (tr.ly || 0)) * Math.min(1, dt * 10);
    tr.x = x; tr.z = z; tr.t = now;
    /* his own clip: Idle, Walk or Run by speed, played at the speed his feet move */
    var sp = tr.v / (k * sc), moving = sp > 0.12, cl = tr.v > (env.runV || 5.0) ? 'Run' : moving ? 'Walk' : 'Idle', rate = cl === 'Run' ? Math.min(2.2, Math.max(0.7, sp / 1.37)) : cl === 'Walk' ? Math.min(2.2, Math.max(0.5, sp / 0.436)) : 1;
    /* update 290: the old rig's own walk and run swing its legs and arms a long way, and that was being read as a special pose,
       so his run was the old run stuck on him. On the move only a real seat (both thighs forward), a roll or a set pose counts. */
    var hipLow = P.y < -0.12, seated = Math.min(P.hip[0], P.hip[1]) > 0.8, legsPose = seated || (P.hab || 0) > 0.05 || !!P.bp || !!P.br || (!moving && (hipLow || Math.max(P.hip[0], P.hip[1]) > 0.95 || Math.min(P.kn[0], P.kn[1]) > 0.9));
    var full = legsPose || !!P.p281 || !!P.grip283 || (!moving && Math.abs(P.lean || 0) > 0.35) || !!o.full;
    if (full) { cl = 'Idle'; rate = 1; }   // update 290: sat in a moving car he no longer plays his run underneath (that was the bounce)
    if (o.clip) { cl = o.clip; rate = 1; }
    if (o.air && !P.grip283 && !o.full && !o.clip) { cl = 'Jump'; full = false; }   // update 292: in the air it's only the jump
    if (cl !== tr.cl && tr.cl !== 'Jump' && cl !== 'Jump' && (cl === 'Run' || cl === 'Walk') && (tr.cl === 'Run' || tr.cl === 'Walk')) { tr.cl = cl; }   // walk to run and back is one smooth cycle, no crossfade
    if (cl !== tr.cl) { tr.pv = { cl: tr.cl, ct: tr.ct }; tr.cl = cl; tr.bl = 0; tr.ct = cl === 'Idle' ? tr.ct : 0; } tr.bl = Math.min(1, tr.bl + dt / 0.2); tr.ct += dt * rate;
    var isRun = cl === 'Run', WA = isRun ? 0.58 : Math.max(0.3, Math.min(0.58, 0.28 + sp * 0.12)), cad = isRun ? Math.min(1.45, Math.max(sp, 0.25) / (WA * 2.3)) : Math.min(1.75, Math.max(sp, 0.25) / (WA * 1.8));
    tr.rn = (tr.rn || 0) + ((isRun ? 1 : 0) - (tr.rn || 0)) * Math.min(1, dt * 6);
    if (cl === 'Walk' || cl === 'Run' || (tr.pv && (tr.pv.cl === 'Walk' || tr.pv.cl === 'Run') && tr.bl < 1)) tr.ph = ((tr.ph || 0) + dt * 6.2832 * cad * (tr.bk ? -1 : 1) + 6.2832) % 6.2832;   // update 291/292: steps matched to his speed
    function samp(c2, t2) { return c2 === 'Walk' || c2 === 'Run' ? walkL(tr.ph, WA, tr.rn, 0, tr.ly) : c2 === 'Jump' ? walkL(0, 0.42, 0, 1) : CH.clip(c2, t2, c2 !== 'Wave'); }
    var L = samp(cl, tr.ct); if (tr.pv && tr.bl < 1) L = CH.blend(samp(tr.pv.cl, tr.pv.ct), L, tr.bl);
    var S = P.S319 ? withHands(P.S319, D, MD, MM) : chain(D, P, MD, MM), W = {}; /* update 319: a body that is falling brings its own */
    function put(b) { W[NAME[b]] = qmul(qfrom(S[SEG[b]]), C.off[b]); }
    /* update 291 (his ask): sat down his arms hang by his sides; only an arm that's doing something (the joint up to his mouth) comes up */
    var restArms = full && seated && !P.grip283 && !o.armsFromPose && !P.S319, busy = function (s2) { var a2 = P.sh[s2]; return P.el[s2] > 1.0 || a2[0] > 1.1 || Math.abs(a2[2] || 0) > 0.6 || a2[0] < -0.4; };
    if (full) { for (var b in SEG) { var ai = ARM[0].indexOf(b) >= 0 ? 0 : ARM[1].indexOf(b) >= 0 ? 1 : -1; if (restArms && ai >= 0 && !busy(ai)) continue; put(b); } var rt = NAME.Root, r0 = L[rt].t; L[rt] = { t: [r0[0], r0[1] + (P.y || 0) / C.k, r0[2]], r: L[rt].r, s: L[rt].s }; }   // the root is in model space: down as the old hips came down
    else { [0, 1].forEach(function (s) { var a = P.sh[s]; if (((cl !== 'Jump' || P.aim) && (moving ? Math.abs(a[0]) > 1.15 || Math.abs(a[2] || 0) > 0.9 : Math.abs(a[0]) > 0.55 || Math.abs(a[2] || 0) > 0.6 || P.el[s] > 1.0)) || o.armsFromPose || (P.arm317 && P.arm317[s] && cl !== 'Jump')) ARM[s].forEach(put); }); if (Math.abs(P.hy || 0) > 0.25 || Math.abs(P.hp || 0) > 0.25) { put('Neck'); put('Head'); } }
    /* hands on a wheel or bars: reach the very points the old hands reached */
    if (P.grip283) [0, 1].forEach(function (s) { var hp = pt(S['hand' + s], [0, 0, 0]), lp = pt(S['lo' + s], [0, 0, 0]), T = [hp[0] / k, hp[1] / k, hp[2] / k], pole = [lp[0] / k, lp[1] / k - 0.2, lp[2] / k - 0.3]; ik(L, W, NAME[ARM[s][0]], NAME[ARM[s][1]], NAME[ARM[s][2]], T, pole); });
    /* update 319: feet put on something (P.feetW: for each foot the middle of its sole in the world, and which way it is turned), and hands
       taken to a place (P.handsW: { p, k how much }). The knee goes the way the toes point */
    if (P.feetW) { var F0 = foot0(), qB = qinv(qfrom(body)), ks3 = k * sc; [0, 1].forEach(function (s) { var t = P.feetW[s]; if (!t) return; var off = CH.Q.pt(trs([0, 0, 0], t.q, [1, 1, 1]), [0, F0[s].h * ks3, -0.07 * ks3]), T = toModel(Mw, [t.p[0] + off[0], t.p[1] + off[1], t.p[2] + off[2]]), qm = qmul(qB, t.q), toe = CH.Q.pt(trs([0, 0, 0], qm, [1, 1, 1]), [0, 0, 1]), Mh = fk(L, W), hj = pt(Mh[NAME[LEG[s][0]]], [0, 0, 0]);
        ik(L, W, NAME[LEG[s][0]], NAME[LEG[s][1]], NAME[LEG[s][2]], T, [hj[0] + toe[0] + (t.out || 0) * (s ? -1 : 1), hj[1] + toe[1] * 0.3 - 0.1, hj[2] + toe[2]]); W[NAME[LEG[s][2]]] = qmul(qm, F0[s].q); }); }
    if (P.handsW) [0, 1].forEach(function (s) { var t = P.handsW[s]; if (!t || !(t.k > 0.01)) return; var Mh = fk(L, W), h0 = pt(Mh[NAME[ARM[s][2]]], [0, 0, 0]), T = toModel(Mw, t.p), sj = pt(Mh[NAME[ARM[s][0]]], [0, 0, 0]), ej = pt(Mh[NAME[ARM[s][1]]], [0, 0, 0]), Tk = [h0[0] + (T[0] - h0[0]) * t.k, h0[1] + (T[1] - h0[1]) * t.k, h0[2] + (T[2] - h0[2]) * t.k]; ik(L, W, NAME[ARM[s][0]], NAME[ARM[s][1]], NAME[ARM[s][2]], Tk, [ej[0] + (s ? -0.3 : 0.3), ej[1], ej[2] - 0.35]); });
    /* update 293 (his ask: the bent knee when he stands half on a kerb or a step was gone): standing still, each foot is put on
       whatever is under it. The body comes down to the lower foot and the other leg bends to keep its foot on the higher ground. */
    if (cl === 'Idle' && !full && !o.air && env.ground) { var Mg = fk(L, W), dd = [], fp = [], fq = [], tp = [], ks = k * sc;
      for (var s3 = 0; s3 < 2; s3++) { var fi = NAME[LEG[s3][2]], pf = pt(Mg[fi], [0, 0, 0]), wp = pt(Mw, pf), wm = pt(Mw, [pf[0], pf[1], pf[2] + 0.07]), wt = pt(Mw, [pf[0], pf[1], pf[2] + 0.15]), gg = Math.max(env.ground(wp[0], wp[2], y + 0.4), env.ground(wm[0], wm[2], y + 0.4)), gt = env.ground(wt[0], wt[2], y + 0.4); /* update 294: the heel and middle of the boot set its height; a toe over a kerb tips the boot up onto it instead of going into it */ fp[s3] = pf; fq[s3] = qfrom(Mg[fi]); dd[s3] = gg === undefined || gg === null || !isFinite(gg) ? 0 : Math.max(-0.3, Math.min(0.3, (gg - y) / ks)); tp[s3] = isFinite(gt) && isFinite(gg) && gt > gg + 0.03 ? Math.atan2(Math.min(0.3, (gt - gg) / ks), 0.15) : 0; }
      var lo = Math.min(0, dd[0], dd[1]); for (var s5 = 0; s5 < 2; s5++) if (tp[s5]) W[NAME[LEG[s5][2]]] = qmul(qaa([1, 0, 0], -tp[s5]), fq[s5]); if (Math.abs(dd[0] - dd[1]) > 0.012 || lo < -0.012) { var rt2 = NAME.Root; L[rt2] = { t: [L[rt2].t[0], L[rt2].t[1] + lo, L[rt2].t[2]], r: L[rt2].r, s: L[rt2].s };
        for (var s4 = 0; s4 < 2; s4++) { var Lg2 = LEG[s4], T2 = [fp[s4][0], fp[s4][1] + dd[s4], fp[s4][2]], Mk = fk(L, W), kp = pt(Mk[NAME[Lg2[1]]], [0, 0, 0]);
          ik(L, W, NAME[Lg2[0]], NAME[Lg2[1]], NAME[Lg2[2]], T2, [kp[0], kp[1], kp[2] + 0.5]); W[NAME[Lg2[2]]] = tp[s4] ? qmul(qaa([1, 0, 0], -tp[s4]), fq[s4]) : fq[s4]; } } }
    if (o.smooth && !o.keep) settle(tr, L, W, body, k * sc, [x, y, z], Mw, o);
    if (o.hideHead) L[NAME.Head] = { t: L[NAME.Head].t, r: L[NAME.Head].r, s: [0.001, 0.001, 0.001] };   // first person: no head in front of the camera
    var g = (P.grip283 || 0) | (P.grip317 || 0); if (o.held) g |= 2; if (o.heldL) g |= 1; if (o.fists) g = 3; if (g & 1) grip(L, 'L', 1); if (g & 2) grip(L, 'R', 1);
    var Mm = CH.draw(L, W, Mw, { tint: o.tint, flash: o.flash, alpha: o.alpha, amb: env.amb, sunD: env.sunD, sunC: env.sunC, gain: env.gain, keep: o.keep, metal: o.metal, wounds: o.wounds }); if (!Mm) return null;
    /* what the games hang things on: the head, and both hands (as the old rig's hand frames, so held things sit right) */
    var out = {}; [0, 1].forEach(function (s) { var nm = s ? 'Hand.R' : 'Hand.L', hm = Mm[NAME[nm]], p = pt(hm, [0, 0.045, 0]), q = qmul(qfrom(hm), C.hand[s]); var m = trs([p[0] * k, p[1] * k, p[2] * k], q, [1, 1, 1]); out[s ? 'hand' : 'handL'] = mul(body, m); });
    var hm2 = Mm[NAME.Head], hp2 = pt(hm2, [0, 0, 0]); out.head = mul(body, trs([hp2[0] * k, hp2[1] * k, hp2[2] * k], qmul(qfrom(hm2), C.hd), [1, 1, 1])); out.k = k; out.body = body; out.M = Mm; out.Mw = Mw; out.hipY = pt(Mw, pt(Mm[NAME.Hips], [0, 0, 0]))[1];
    return out; };
  /* a statue of him: K keeps his pose once it has been worked out, so all that is left each time is drawing it. o.metal: [r, g, b, how rough, how much of a metal] */
  CH.still = function (K, rig, x, y, z, yaw, P, o, env) { if (!CH.ready || !PR) return false; if (K.B) { CH.draw(null, null, K.Mw, { keep: K, metal: o.metal, tint: o.tint, gain: env.gain, amb: env.amb, sunD: env.sunD, sunC: env.sunC }); return true; } o.keep = K; return !!CH.rig(rig, x, y, z, yaw, P, o, env); };
  CH.ok = function () { return CH.ready && !!PR; };
})();
