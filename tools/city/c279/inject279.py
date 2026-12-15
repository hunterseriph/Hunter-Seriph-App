"""Update 279 for Cum City Nights: run after c277/inject277.py.
Cumhead moves like Elden Ring on foot (a-move.js): the run button rolls when tapped and sprints when held. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c279 begin ==== */', '/* ==== c279 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# on foot out of the water, the Elden Ring movement takes over from the old jog, run and jump
rep("""  var tx = mi.m > 0.15 ? mi.x * top * mi.m : 0, tz = mi.m > 0.15 ? mi.z * top * mi.m : 0, k = P.ground || swim ? 10 : 2.5;
  P.vx += (tx - P.vx) * Math.min(1, k * dt); P.vz += (tz - P.vz) * Math.min(1, k * dt);""",
"""  if (!swim && window.ERFOOT279) ERFOOT279(dt, mi, run, (G.stim > 0 ? 1.25 : 1) * (window.RUNMUL210 ? RUNMUL210() : 1)); else { /* update 279: Elden Ring movement on foot (c279/a-move.js) */
  var tx = mi.m > 0.15 ? mi.x * top * mi.m : 0, tz = mi.m > 0.15 ? mi.z * top * mi.m : 0, k = P.ground || swim ? 10 : 2.5;
  P.vx += (tx - P.vx) * Math.min(1, k * dt); P.vz += (tz - P.vz) * Math.min(1, k * dt);""")
rep("""  if (!P.swim && P.y <= g) { if (P.vy < -14) hurtPlayer((-P.vy - 14) * 6, 'fall'); P.y = g; P.vy = 0; P.ground = 1; } else if (!P.swim && P.y > g + 0.05) P.ground = 0;""",
"""  if (!P.swim && P.y <= g) { if (P.vy < -14) hurtPlayer((-P.vy - 14) * 6, 'fall'); P.y = g; P.vy = 0; P.ground = 1; } else if (!P.swim && P.y > g + 0.05) P.ground = 0; }""")
rep("""  P.ph += dt * (P.sp * (run ? 1.6 : 2.4)) ;""", """  P.ph += dt * (P.sp * (P.sp > 4.6 ? 1.6 : 2.4)) ; /* update 279: by speed, not the button (tapping it rolls now) */""")
rep("""  var run = P.sp > 4.2; if (P.sp > 0.3) poseWalk(Q, P.ph, Math.min(1, P.sp / 3), run);""",
    """  var run = P.sp > 4.6; if (P.sp > 0.3) poseWalk(Q, P.ph, Math.min(1, P.sp / 3), run); /* update 279: the run pose is the sprint (6 m/s) */""")
# a body turned round a point above the feet (the roll) is moved along the way it faces
rep("""  var hipY = D.lu + D.ll + P.y, body = MD(x, y + (P.bodyY || 0), z, yaw, P.bp || 0, P.br || 0, sc);""",
    """  var hipY = D.lu + D.ll + P.y, bz279 = P.bodyZ || 0, body = MD(x + Math.sin(yaw) * bz279 * sc, y + (P.bodyY || 0), z + Math.cos(yaw) * bz279 * sc, yaw, P.bp || 0, P.br || 0, sc);""")
rep("""On foot: <b>A</b> sprint, <b>X</b> jump,""", """On foot: <b>A</b> hold to sprint, tap to roll (backstep with the stick still), <b>X</b> jump,""")
rep("""<b>Keyboard:</b> WASD move, Shift run,""", """<b>Keyboard:</b> WASD move, Shift hold to sprint, tap to roll,""")
mods = open(os.path.join(HERE, 'a-move.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c279 in,', len(s), 'chars')
