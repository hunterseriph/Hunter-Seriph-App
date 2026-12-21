"""Update 308 for Cum City Nights: run after c307/inject307.py.
Textured surfaces: the renderer's shader gives every plain-coloured surface grime, streaks and grit (tex308.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()

def once(a, b, mark):
    global s
    if mark in s: return
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b)

# 1. the shader: a uniform for the strength, and the surface itself (an earlier version of the surface is taken out first)
if 'update 308: plain colours get a surface' in s:
    i = s.index("\n    '  if (uDet > 0.001"); j = s.index("\n", s.index("base = mix(base, base * vec3(", i)) ; s = s[:i] + s[j:]
once("uniform float uWater; uniform float uSmooth;',", "uniform float uWater; uniform float uSmooth; uniform float uDet;',", 'uniform float uDet;')
GRAIN = "base *= 1.0 + nf * 0.16 * (d - 0.5); }',"
SURF = GRAIN + r"""
    '  if (uDet > 0.001 && uSoft < 0.5 && uRim < 0.001 && uWater < 0.5 && uLit > 0.5 && min(t.r, min(t.g, t.b)) > 0.94) {', /* update 308: plain colours get a surface, from where they sit in the world */
    '    vec3 an = abs(vN); vec2 q = an.y > 0.6 ? vW.xz : (an.x > an.z ? vW.zy : vW.xy);',
    '    float nr = clamp(1.0 - vF / 45.0, 0.0, 1.0), md = clamp(1.0 - vF / 160.0, 0.0, 1.0);',
    '    float bl = vn(q * 0.8 + 7.3) * 0.55 + vn(q * 2.1 + 1.7) * 0.45;',
    '    float ro = vn(q * 4.7 + 5.1);',
    '    float tx = an.y > 0.6 ? vn(q * 9.0) - 0.5 : (vn(vec2(q.x * 6.0, q.y * 0.4)) - 0.5) * 1.6;',
    '    float k = uDet * md * (0.5 * (bl - 0.5) + 0.3 * (ro - 0.5) + 0.26 * tx);',
    '    if (nr > 0.0) { float gr = vn(q * 13.0) * 0.5 + vn(q * 37.0 + 3.1) * 0.5; k += uDet * nr * 0.42 * (gr - 0.5); }',
    '    base = base * (1.0 + k) + vec3(0.045 * k); base = mix(base, base * vec3(1.06, 0.96, 0.86), uDet * md * smoothstep(0.55, 0.85, bl) * 0.6); }',"""
once(GRAIN, SURF, 'update 308: plain colours get a surface')
once("'uRim', 'uWater', 'uSmooth'].forEach", "'uRim', 'uWater', 'uSmooth', 'uDet'].forEach", "'uSmooth', 'uDet']")
SET = "gl.uniform1f(U.uSmooth, window.GLSMOOTH && tex.smooth ? 1 : 0);"
once(SET, SET + " gl.uniform1f(U.uDet, window.DET308 || 0);", "gl.uniform1f(U.uDet,")

# 2. the strength follows DETAIL
JS = "\n/* ==== c308 begin ==== */\n" + open(os.path.join(HERE, 'tex308.js'), encoding='utf-8').read() + "\n/* ==== c308 end ==== */\n"
if '/* ==== c308 begin ==== */' not in s:
    a = '/* ==== c307 end ==== */\n'; assert s.count(a) == 1; s = s.replace(a, a + JS.lstrip('\n'))
else:
    i = s.index('/* ==== c308 begin ==== */'); j = s.index('/* ==== c308 end ==== */\n') + len('/* ==== c308 end ==== */\n'); s = s[:i] + JS.lstrip('\n') + s[j:]
open(F, 'w', encoding='utf-8').write(s); print('c308 in')
