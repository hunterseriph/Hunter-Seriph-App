"""Update 258 for Cum City Nights (performance): run after c253/inject253.py, c254/inject254.py and c256/inject256.py.
Splices in the modules (tools/city/c258/*.js, in file name order) before the game's closing </script>. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c258 begin ==== */', '/* ==== c258 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)

# ---- how far away people, cars and the small details are drawn follows the quality the game can hold (PQ258, a-perf.js)
rep("dist2(p.x, p.z, CAM.x, CAM.z) > 75 * 75 || !inView(p.x, p.z, 3)", "dist2(p.x, p.z, CAM.x, CAM.z) > PQ258.ped * PQ258.ped || !inView(p.x, p.z, 3)")
rep("Math.hypot(x - CAM.x, z - CAM.z) > 25; /* update 231", "Math.hypot(x - CAM.x, z - CAM.z) > PQ258.lod; /* update 231")
rep("dist2(v.x, v.z, CAM.x, CAM.z) > 230 * 230", "dist2(v.x, v.z, CAM.x, CAM.z) > PQ258.car * PQ258.car")
rep("if (d > 130 || !inView(C.x, C.z, C.r || 50)) continue; R3.draw(C.det202, ATT);", "if (d > PQ258.det || !inView(C.x, C.z, C.r || 50)) continue; R3.draw(C.det202, ATT);")
rep("Math.hypot(C2.x - cam[0], C2.z - cam[2]) > 80;", "Math.hypot(C2.x - cam[0], C2.z - cam[2]) > PQ258.veg;")
# PQ258 has to exist before anything draws: it is set at the top of the game script
rep("var CHUNKS = {}, SOLIDDONE = {}, VIEWR = 300, LMK = [];", "var CHUNKS = {}, SOLIDDONE = {}, VIEWR = 300, LMK = []; var PQ258 = { lv: 0, ped: 75, lod: 25, car: 230, det: 130, veg: 80, front: 330, units: 420, glass: 200, club: 1600 };")

mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c258 in,', len(s), 'chars')
