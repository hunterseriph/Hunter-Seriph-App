"""Update 308 for Cum City Nights: run after c307/inject307.py.
The strength of surface detail follows DETAIL (tex308.js); the surfaces themselves are update 312's. Safe to run again."""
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
# (the grime this used to add is gone: update 312 gives things real materials instead)
once("'uRim', 'uWater', 'uSmooth'].forEach", "'uRim', 'uWater', 'uSmooth', 'uDet'].forEach", "'uSmooth', 'uDet'")
SET = "gl.uniform1f(U.uSmooth, window.GLSMOOTH && tex.smooth ? 1 : 0);"
once(SET, SET + " gl.uniform1f(U.uDet, window.DET308 || 0);", "gl.uniform1f(U.uDet,")

# 2. the strength follows DETAIL
JS = "\n/* ==== c308 begin ==== */\n" + open(os.path.join(HERE, 'tex308.js'), encoding='utf-8').read() + "\n/* ==== c308 end ==== */\n"
if '/* ==== c308 begin ==== */' not in s:
    a = '/* ==== c307 end ==== */\n'; assert s.count(a) == 1; s = s.replace(a, a + JS.lstrip('\n'))
else:
    i = s.index('/* ==== c308 begin ==== */'); j = s.index('/* ==== c308 end ==== */\n') + len('/* ==== c308 end ==== */\n'); s = s[:i] + JS.lstrip('\n') + s[j:]
open(F, 'w', encoding='utf-8').write(s); print('c308 in')
