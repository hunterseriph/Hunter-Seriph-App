"""Update 254 for Cum City Nights: run after tools/city/c253/inject253.py. Adds the base hooks this update needs, then
splices in the modules (tools/city/c254/*.js, in file name order) before the game's closing </script>. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c254 begin ==== */', '/* ==== c254 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)

# ---- a car hitting a wall: c254 b-crash.js works out the knock (it bounced off like rubber)
rep("if (vn < 0) { v.vx -= nn[0] * vn * 1.5; v.vz -= nn[1] * vn * 1.5; } v.vx *= 0.6; v.vz *= 0.6; }",
    "if (window.WALLHIT254) WALLHIT254(v, nn, vn); else { if (vn < 0) { v.vx -= nn[0] * vn * 1.5; v.vz -= nn[1] * vn * 1.5; } v.vx *= 0.6; v.vz *= 0.6; } }")
# ---- nothing standing in the road: traffic lights and lamp posts
rep("if (kAt(x, z) !== K_PAVE) return; var y = groundY(x, z) + 0.15, a = Math.atan2(p.dx, p.dz)",
    "if (kAt(x, z) !== K_PAVE || (window.ONROAD254 && ONROAD254(x, z, 0.35))) return; var y = groundY(x, z) + 0.15, a = Math.atan2(p.dx, p.dz)")
rep("if (k === K_ROAD || k === K_BRIDGE || isWaterK(k)) return; var y = groundY(px, pz) + (k === K_PAVE ? 0.15 : 0);",
    "if (k === K_ROAD || k === K_BRIDGE || isWaterK(k) || (window.ONROAD254 && ONROAD254(px, pz, 0.3))) return; var y = groundY(px, pz) + (k === K_PAVE ? 0.15 : 0);")

mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c254 in,', len(s), 'chars')
