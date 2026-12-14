"""Update 273 for Cum City Nights (they drive on the left; the traffic lights work): run after c267/inject267.py.
Splices in a-traffic.js before the game's closing </script>. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c273 begin ==== */', '/* ==== c273 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# the left: a lane is on the left of the way of travel now (a negative offset), wherever a car is put on one
rep("function laneOf(E) { return E.w >= 11 ? E.w / 4 - 0.25 : E.w / 4; }", "function laneOf(E) { return -(E.w >= 11 ? E.w / 4 - 0.25 : E.w / 4); } /* update 273: they drive on the left */")
rep("A.lane = ne.w / 4;", "A.lane = laneOf(ne);")
rep("lane: at2.E.w / 4,", "lane: laneOf(at2.E),")
rep("lane: r5.E.w / 4,", "lane: laneOf(r5.E),")
rep("lane: r.E.w / 4,", "lane: laneOf(r.E),", 2)
rep("v.ai.lane = r.E.w / 4;", "v.ai.lane = laneOf(r.E);", 2)
rep("px = r.x + r.dz * lane, pz = r.z - r.dx * lane;", "px = r.x - r.dz * lane, pz = r.z + r.dx * lane;")
rep("side, r.E.w / 2 - 0.95), k = kAt(pt.x, pt.z); if (k !== K_ROAD) return;", "side, -(r.E.w / 2 - 0.95)), k = kAt(pt.x, pt.z); if (k !== K_ROAD) return;") # parked cars at the left kerb, facing the way the traffic goes
# the traffic lights: the lamps are dark in the street itself; the lit one is drawn live (a-traffic.js), and each light says which road it is for
rep("var on = (q + ni) % 3 === k;", "var on = false;")
rep("tub(M0, [x, y, z], [x, y + 3.2, z], 0.07, 0.06, '#1a1a1e', 6);", "window.TLNEXT267 = { ni: ni, ei: ei, x: x, y: y, z: z, a: a }; tub(M0, [x, y, z], [x, y + 3.2, z], 0.07, 0.06, '#1a1a1e', 6);")
rep("if (first) addPost(x, z, 0.12, y, y + 3); }); });", "if (first) addPost(x, z, 0.12, y, y + 3); window.TLNEXT267 = null; }); });")
# and the cars stop for red
rep("if (gap >= 99) A.why = '';", "if (!A.turn && window.SIGSTOP273) { var sg273 = SIGSTOP273(v, A); if (sg273 < gap) { gap = sg273; A.why = 'light'; } } if (gap >= 99) A.why = '';")
mods = open(os.path.join(HERE, 'a-traffic.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c273 in,', len(s), 'chars')
