"""Update 283 for Cum City Nights: run after c282/inject282.py.
R2 / L2 only to drive on a pad, no roof lining in the cars, riders fitted to the buggy and the bike, people sit properly on benches (a-sit.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c283 begin ==== */', '/* ==== c283 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# his ask: the grey sheet in the cars goes (the roof lining)
rep("var rl = H - 0.15; m.quad([-iw + 0.12, rl, zb + 0.05], [iw - 0.12, rl, zb + 0.05], [iw - 0.12, rl, zf - 0.08], [-iw + 0.12, rl, zf - 0.08], UV1, TL('white'), [0.24, 0.21, 0.22], [0, -1, 0]);",
    "var rl = H - 0.15; /* update 283 (his ask): no roof lining */")
# the riders: the buggy (veh230's open-car rider), the player on the bike, people on bikes
rep("var S = SEATAT[T0.body]; if (S && v.driver && !(T0.cls === 'bike')) {", "var S = SEATAT[T0.body]; if (T0.body === 'buggy' && v.driver && window.SIT283 && SIT283(v, v.driver)) S = null; if (S && v.driver && !(T0.cls === 'bike')) {")
rep("if (P.state === 'car' && P.veh) { var v = P.veh; Q = pose0(); if (v.t.cls === 'board') poseRideStand(Q);", "if (P.state === 'car' && P.veh && P.veh.t.body === 'moto' && window.SIT283 && SIT283(P.veh, P)) return; if (P.state === 'car' && P.veh) { var v = P.veh; Q = pose0(); if (v.t.cls === 'board') poseRideStand(Q);")
rep("PEDS.forEach(function (p) { if (p.inVeh) { if (p.inVeh.t.cls === 'bike' || p.inVeh.t.cls === 'board') {", "PEDS.forEach(function (p) { if (p.inVeh) { if (p.inVeh.t.body === 'moto' && window.SIT283 && SIT283(p.inVeh, p)) return; if (p.inVeh.t.cls === 'bike' || p.inVeh.t.cls === 'board') {")
mods = open(os.path.join(HERE, 'a-sit.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c283 in,', len(s), 'chars')
