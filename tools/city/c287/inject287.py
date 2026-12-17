"""Update 287 for Cum City Nights: run after c286/inject286.py.
Cumhead's V3 model (www/games/ch3d.js + www/assets/cumhead-v3.glb) replaces the old procedural Cumhead (a-ch3d.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c287 begin ==== */', '/* ==== c287 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s: return   # already in (b can contain a)
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
rep('<script src="profile.js"></script>', '<script src="profile.js"></script>\n<script src="ch3d.js"></script>')
# the old rig's drawing hands Cumhead to his model first (every wrapper round drawRig still sees the same answer)
rep("function drawRig(rig, x, y, z, yaw, P, o) {\n  o = o || {}; var D = rig.D,", "function drawRig(rig, x, y, z, yaw, P, o) {\n  if (window.CHRIG && rig === RIGS.cumhead) { var ch287 = CHRIG(rig, x, y, z, yaw, P, o); if (ch287) return ch287; }\n  o = o || {}; var D = rig.D,")
# 284's fists are for the old hands: Cumhead's model closes his own fingers
rep("    if (!g) return drg.apply(this, arguments); var H = hands(rig);", "    if (!g || (rig === RIGS.cumhead && window.CH3D && CH3D.ok())) return drg.apply(this, arguments); var H = hands(rig);")
mods = open(os.path.join(HERE, 'a-ch3d.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c287 in,', len(s), 'chars')
