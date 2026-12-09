"""Update 267 for Cum City Nights (CCN Editor 3's side of things): run after c265/inject265.py.
- road-early.js goes in straight after the road map is made (so everything built from the roads uses the fixed ones).
- The zebra crossings and kerbs along a road can be set by the editor (on, off, or where).
- a-objects.js (every thing the city builds is one object the editor can pick, move, turn or take away; smooth paths
  and areas; buildings moved whole) is spliced in before the game's closing </script>. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def cut(B, E):
    global s
    if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
cut('/* ==== c267 begin ==== */', '/* ==== c267 end ==== */'); cut('/* ==== c267 roads begin ==== */', '/* ==== c267 roads end ==== */')
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
EG = 'var EGRID = {}; RE.forEach(function (E) { for (var k = 0; k < E.pts.length - 1; k++) { var a = E.pts[k], b = E.pts[k + 1]; gridAdd(EGRID, Math.min(a[0], b[0]) - 8, Math.min(a[1], b[1]) - 8, Math.max(a[0], b[0]) + 8, Math.max(a[1], b[1]) + 8, E); } });\n'
assert s.count(EG) == 1
s = s.replace(EG, EG + '/* ==== c267 roads begin ==== */\n' + open(os.path.join(HERE, 'road-early.js'), encoding='utf-8').read() + '/* ==== c267 roads end ==== */\n')
rep("if (!E.track) { [[E.a, false], [E.b, true]].forEach(function (q) { var nd = RN[q[0]]; if (nd.e.length < 3) return; var sb = E.w * 0.75 + 1.5, p = edgeAt(E, sb, q[1], 0); if (kAt(p.x, p.z) !== K_ROAD) return; var po = E.w / 2 + 2.2; if (kAt(p.x + p.dz * po, p.z - p.dx * po) !== K_PAVE && kAt(p.x - p.dz * po, p.z + p.dx * po) !== K_PAVE) return;",
    "if (!E.track) { [[E.a, false], [E.b, true]].forEach(function (q) { var nd = RN[q[0]], zf = E.zb267 ? +E.zb267[q[1] ? 1 : 0] || 0 : 0; if (zf < 0) return; if (!zf && nd.e.length < 3) return; var sb = zf > 0 ? Math.min(zf, E.len / 2) : E.w * 0.75 + 1.5, p = edgeAt(E, sb, q[1], 0); if (!zf && kAt(p.x, p.z) !== K_ROAD) return; var po = E.w / 2 + 2.2; if (!zf && kAt(p.x + p.dz * po, p.z - p.dx * po) !== K_PAVE && kAt(p.x - p.dz * po, p.z + p.dx * po) !== K_PAVE) return; /* update 267: the editor can put a crossing on, take it off, or move it (E.zb267) */")
rep("if (E.track || roadF(mx, mz) < 0.25 || kAt(mx, mz) !== K_PAVE) return; kerbSeg(",
    "if (E.track || E.nk267 > 0 || roadF(mx, mz) < 0.25 || (E.nk267 < 0 ? false : kAt(mx, mz) !== K_PAVE)) return; kerbSeg(")
rep("var SPOT = {}, SR = {", "var SPOT = window.SPOT267 = {}, SR = {") # the editor lets go of where street furniture was put when it builds a street again
rep("var DOORS = null; function doors() { if (DOORS && DOORS.length) return DOORS;", "var DOORS = null; function doors() { if (DOORS && DOORS.length && !window.DOORS267) return DOORS; window.DOORS267 = 0;") # and where the doors are, once a building moves
mods = open(os.path.join(HERE, 'a-objects.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + '/* ==== c267 begin ==== */\n' + mods + '/* ==== c267 end ==== */\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c267 in,', len(s), 'chars')
