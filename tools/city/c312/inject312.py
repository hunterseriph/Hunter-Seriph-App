"""Update 312 for Cum City Nights: run after c307/fix311.py.
Materials: things look like what they are made of (core312.js, rooms312.js), and update 308's grime is gone. Safe to run again."""
import base64, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rd(n): return open(os.path.join(HERE, n), encoding='utf-8').read()
def once(a, b, mark):
    global s
    if mark in s: return
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
def block(name, body, after=None):
    global s
    A = '/* ==== %s begin ==== */' % name; Z = '/* ==== %s end ==== */\n' % name; t = A + '\n' + body.rstrip('\n') + '\n' + Z
    if A in s: i = s.index(A); j = s.index(Z) + len(Z); s = s[:i] + t + s[j:]
    else: assert s.count(after) == 1, after; s = s.replace(after, after + t)

# 1. update 308's grime comes out of the shader
if 'update 308: plain colours get a surface' in s:
    i = s.index("\n    '  if (uDet > 0.001"); j = s.index("\n", s.index("base = mix(base, base * vec3(", i)); s = s[:i] + s[j:]

# 2. the shader: materials
VS0 = "'  vU = aU; vT = aT; vC = aC; vG = aG;"
once("'attribute vec3 aP; attribute vec2 aU;", "'uniform vec4 uMA[32]; varying vec4 vM; varying vec2 vE;', /* update 312: materials */\n    'attribute vec3 aP; attribute vec2 aU;", 'uniform vec4 uMA[32]')
once(VS0, "'  vM = vec4(0.0); vE = aU;',\n    '  if (aT.z < -0.5) { vec4 ma = uMA[int(aT.w + 0.5)]; float kd = floor(ma.w * 0.5); vM = vec4(aT.w, ma.z, ma.w - kd * 2.0, kd); }',\n    " + VS0.replace('vU = aU;', "vU = aU; if (aT.z < -0.5) { vU = aU / uMA[int(aT.w + 0.5)].xy; if (aT.x > 0.0) vU += fract(aT.xy * vec2(7.31, 5.17) + aC.xy * 9.7); }"), 'vM = vec4(0.0); vE = aU;')
once("'varying vec2 vU; varying vec4 vT; varying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vG; varying float vF; varying vec3 vV;',\n    'float b2(", "'varying vec2 vU; varying vec4 vT; varying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vG; varying float vF; varying vec3 vV; varying vec4 vM; varying vec2 vE; uniform sampler2D uMat; uniform float uMOn;',\n    'float b2(", 'uniform sampler2D uMat;')
once("vec4 t = texture2DLodEXT(uTex, vT.xy + ins + fract(uv) * (vT.zw - 2.0 * ins), l);'", "bool mt = vT.z < -0.5; vec4 t = mt ? vec4(1.0) : texture2DLodEXT(uTex, vT.xy + ins + fract(uv) * (vT.zw - 2.0 * ins), l);'", 'bool mt = vT.z < -0.5; vec4 t = mt ? vec4(1.0) : texture2DLodEXT')
once("vec4 t = texture2D(uTex, vT.xy + ins + fract(uv) * (vT.zw - 2.0 * ins));'", "bool mt = vT.z < -0.5; vec4 t = mt ? vec4(1.0) : texture2D(uTex, vT.xy + ins + fract(uv) * (vT.zw - 2.0 * ins));'", 'vec4(1.0) : texture2D(uTex')
once("'  if (uSmooth > 0.5 && uSoft < 0.5 && uRim < 0.001 && uWater < 0.5) { float nf", "'  if (!mt && uSmooth > 0.5 && uSoft < 0.5 && uRim < 0.001 && uWater < 0.5) { float nf", 'if (!mt && uSmooth')
if '/* mat312 */' in s: i = s.index("\n    /* mat312 */"); j = s.index("/* mat312 end */", i) + len("/* mat312 end */"); s = s[:i] + s[j:]
L0 = "\n    '  vec3 L = uAmb + vec3(vG);',"; assert s.count(L0) == 1
s = s.replace(L0, "\n" + rd('shader312.txt').rstrip('\n') + L0)
s = s.replace("(0.3 + 0.7 * max(0.0, dot(vN, d / ln)))", "(0.3 + 0.7 * max(0.0, dot(N, d / ln)))").replace("(0.35 + 0.65 * max(0.0, dot(vN, -tn)))", "(0.35 + 0.65 * max(0.0, dot(N, -tn)))")
once("'  vec3 c = base * L + uAdd;", "'  vec3 c = base * L + shine * L + uAdd;", 'base * L + shine * L')
once("'uDet', 'uHo', 'uHA', 'uHB'].forEach", "'uDet', 'uHo', 'uHA', 'uHB', 'uMat', 'uMOn', 'uMA'].forEach", "'uMat', 'uMOn'")
once("gl.uniform1i(U.uTex, 0);", "gl.uniform1i(U.uTex, 0); gl.uniform1i(U.uMat, 1);", 'gl.uniform1i(U.uMat, 1)')
once("gl.uniform1f(U.uDet, window.DET308 || 0);", "gl.uniform1f(U.uDet, window.DET308 || 0); if (!draw.ma) { draw.ma = 1; gl.uniform4fv(U.uMA, MAT312.UA); } gl.uniform1f(U.uMOn, MAT312.ST.on);", 'gl.uniform1f(U.uMOn')

# 3. the shapes ask for a material
s = re.sub(r" var MI = o\.T \|\| o\.face.*?mv = \(ry \+ Math\.max\(rx, rz\)\) / 2;(?: if \(MI && MAT312\.isSoft.*?\})?", '', s)
once("function ell(m, cx, cy, cz, rx, ry, rz, col, seg, rings, o) {\n  o = o || {};", "function ell(m, cx, cy, cz, rx, ry, rz, col, seg, rings, o) {\n  o = o || {}; var MI = o.T || o.face ? 0 : MAT312.id(MAT312.pick(col, 'ell', Math.max(rx, ry, rz) * 2, Math.min(rx, ry, rz) * 2, 0)), MT = [-1, -1, -1, MI], mu = MI && MAT312.wrap(MI, 6.2832 * Math.max(rx, rz)), mv = (ry + Math.max(rx, rz)) / 2; if (MI && MAT312.isSoft(MI) && Math.max(rx, ry, rz) > 0.12) { seg = Math.max(seg || 10, 14); rings = Math.max(rings || 6, 8); }", 'var MI = o.T || o.face')
once("else m.quadN(q.map(function (v) { return v.p; }), [0.1, 0.1, 0.9, 0.1, 0.9, 0.9, 0.1, 0.9], T, c, q.map(function (v) { return v.n; }));\n  }\n}\nfunction tub(", "else m.quadN(q.map(function (v) { return v.p; }), MI ? [i / seg * mu, ba * mv, (i + 1) / seg * mu, ba * mv, (i + 1) / seg * mu, bb * mv, i / seg * mu, bb * mv] : [0.1, 0.1, 0.9, 0.1, 0.9, 0.9, 0.1, 0.9], MI ? MT : T, c, q.map(function (v) { return v.n; }));\n  }\n}\nfunction tub(", 'i / seg * mu, ba * mv')
once("d = [d[0] / l, d[1] / l, d[2] / l];\n  var h = Math.abs(d[1])", "d = [d[0] / l, d[1] / l, d[2] / l]; var MR = Math.max(ra, rb), MI = o.T ? 0 : MAT312.id(MAT312.pick(col, 'tub', Math.max(l, MR * 2), Math.min(l, MR * 2), 0)), AL = MAT312.ALONG[MI], mu = MI && MAT312.wrap(MI, 6.2832 * MR, AL), CI = MI; if (MI) T = [-1, -1, -1, MI];\n  var h = Math.abs(d[1])", 'var MR = Math.max(ra, rb)')
once("m.quadN(v.map(function (z) { return z.p; }), [0, 1, (o.u || 1), 1, (o.u || 1), 0, 0, 0], T, c,", "m.quadN(v.map(function (z) { return z.p; }), MI ? (AL ? [0, i / seg * mu, 0, (i + 1) / seg * mu, l, (i + 1) / seg * mu, l, i / seg * mu] : [i / seg * mu, 0, (i + 1) / seg * mu, 0, (i + 1) / seg * mu, l, i / seg * mu, l]) : [0, 1, (o.u || 1), 1, (o.u || 1), 0, 0, 0], T, c,", 'MI ? (AL ? [0, i / seg * mu')
CAP = "if (o.cap && rb > 0) m.tri(b, v[3].p, v[2].p, [0.5, 0.5, 0, 0, 1, 0], T, c, d); if (o.cap0 && ra > 0) m.tri(a, v[1].p, v[0].p, [0.5, 0.5, 0, 0, 1, 0], T, c, [-d[0], -d[1], -d[2]]); }\n}\nfunction bxp("
once(CAP, "if (o.cap && rb > 0) m.tri(b, v[3].p, v[2].p, MI ? [0, 0, Math.cos(a0) * rb, Math.sin(a0) * rb, Math.cos(a1) * rb, Math.sin(a1) * rb] : [0.5, 0.5, 0, 0, 1, 0], T, c, d); if (o.cap0 && ra > 0) m.tri(a, v[1].p, v[0].p, MI ? [0, 0, Math.cos(a1) * ra, Math.sin(a1) * ra, Math.cos(a0) * ra, Math.sin(a0) * ra] : [0.5, 0.5, 0, 0, 1, 0], T, c, [-d[0], -d[1], -d[2]]); }\n}\nfunction bxp(", 'm.tri(b, v[3].p, v[2].p, MI ?')
once("function boxC(m, x0, y0, z0, x1, y1, z1, hex, g) { var T = TL('white');", "function boxC(m, x0, y0, z0, x1, y1, z1, hex, g) { if (MAT312.box(m, x0, y0, z0, x1, y1, z1, hex, g || 0)) return; var T = TL('white');", 'if (MAT312.box(m')
once("T = T ? TL(T) : TL('white');\n  var F = [[[-hw, hd]", "if (MAT312.boxr(m, P, a, hw, hd, y0, y1, hex, T, g || 0)) return; T = T ? TL(T) : TL('white');\n  var F = [[[-hw, hd]", 'if (MAT312.boxr(m')

# 4. the code: the engine straight after the renderer, the lists of what is made of what at the end
b64 = base64.b64encode(open(os.path.join(HERE, 'mats312.webp'), 'rb').read()).decode()
fn = [l for l in s.split('\n') if l.startswith('function faceN(a, b, c)')]; assert len(fn) == 1
block('c312m', "window.MATS312 = 'data:image/webp;base64," + b64 + "';\n" + rd('core312.js'), fn[0] + '\n')
block('c312', rd('rooms312.js'), '/* ==== c311 end ==== */\n')
open(F, 'w', encoding='utf-8').write(s); print('c312 in', len(s))
