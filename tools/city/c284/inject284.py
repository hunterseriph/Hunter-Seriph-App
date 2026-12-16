"""Update 284 for Cum City Nights: run after c283/inject283.py.
Hands: aim with the gun arm only, fists round what you hold, the wheel and the bars (a-hands.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c284 begin ==== */', '/* ==== c284 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# hands on the wheel: the car drivers (213's fitted arms), the buggy and the bike (283), the other bikes and boards (the player and people)
rep("if (mode === 'drive') { var A = armsFor(rig, v.type, v.steer || 0);", "if (mode === 'drive') { Q.grip283 = 3; var A = armsFor(rig, v.type, v.steer || 0);")
rep("Q.bp = v.pitch || 0; Q.br = v.roll || 0; var at = mPt(", "Q.grip283 = 3; Q.bp = v.pitch || 0; Q.br = v.roll || 0; var at = mPt(")
rep("if (P.state === 'car' && P.veh) { var v = P.veh; Q = pose0(); if (v.t.cls === 'board') poseRideStand(Q);", "if (P.state === 'car' && P.veh) { var v = P.veh; Q = pose0(); Q.grip283 = 3; if (v.t.cls === 'board') poseRideStand(Q);")
rep("var Q2 = pose0(); if (p.inVeh.t.cls === 'board') poseRideStand(Q2); else poseSit(Q2);", "var Q2 = pose0(); Q2.grip283 = 3; if (p.inVeh.t.cls === 'board') poseRideStand(Q2); else poseSit(Q2);")
# people fighting bare-handed close their fists
rep("else if (p.wpn && p.state === 'fight') poseAim(Q, 'handgun', 0);", "else if (p.wpn && p.state === 'fight') poseAim(Q, 'handgun', 0); if (!p.wpn && (p.atkT > 0 || p.state === 'fight')) Q.grip283 = 3;")
mods = open(os.path.join(HERE, 'a-hands.js'), encoding='utf-8').read() + '\n'
# before the rigs are built (they are built when the game starts), but after drawRig and poseAim exist: the end of the main script
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c284 in,', len(s), 'chars')
