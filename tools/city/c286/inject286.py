"""Update 286 for Cum City Nights (hotfixes): run after c284/inject284.py.
First person on foot backs up, the first person car view and seats, the health bar grows with max health, one voice
at a time, mini games only where they fit (the rest in a cabinet at Potbelly's Arcade) (a-fix.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c286 begin ==== */', '/* ==== c286 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# first person on foot: move the way the stick points from where you look (279's on-foot movement)
rep("var walking = wl < ER.walkT, rel = P.aim && wl > 0.15 ? Math.cos(angDiff(aimYaw(), wa)) : 1;",
    "var fp286 = !P.aim && window.FP213 && FP213(), am286 = P.aim || fp286, walking = wl < ER.walkT, rel = am286 && wl > 0.15 ? Math.cos(angDiff(aimYaw(), wa)) : 1; if (fp286 && rel < 0.7) sprint = false;")
rep("(sprint ? ER.sprint : walking ? ER.walk : P.aim ? (rel > 0.707", "(sprint ? ER.sprint : walking ? ER.walk : am286 ? (rel > 0.707")
rep("if (P.aim) { P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming", "if (am286) { P.a = aimYaw(); if (wl > 0.15) E.mvA = wa; } // aiming (and first person)")
# first person in cars: further forward; the seats higher in the lorries and vans
rep("eye = EL ? mPt(M, EL[0], EL[1], EL[2]) : mPt(M, C.old.drv[0], ey, C.old.drv[2] - 0.02); }",
    "var LN = window.LEAN286 ? LEAN286(v) : [0, 0]; eye = EL ? mPt(M, EL[0], EL[1] + LN[1], EL[2] + LN[0]) : mPt(M, C.old.drv[0], ey + LN[1], C.old.drv[2] - 0.02 + LN[0]); }")
rep("var fz = zf - 0.35, sy = low + 0.18, rear = zf - zb > 1.3 && !lo.cab;", "var fz = zf - 0.35, sy = low + 0.18 + (window.SEATUP286 ? SEATUP286(t.body) : 0), rear = zf - zb > 1.3 && !lo.cab;")
rep("fz = zf - 0.35, sy = low + 0.18, rear = (zf - zb", "fz = zf - 0.35, sy = low + 0.18 + (window.SEATUP286 ? SEATUP286(t.body) : 0), rear = (zf - zb")
# the health bar grows with max health
rep("var by = y + 21, bw = 110, flash = P.hp < 25", "var by = y + 21, bw = 110 * clamp((SV.maxHp || 100) / 100, 1, 2.4), flash = P.hp < 25")
rep("ctx.fillStyle = g; ctx.fillRect(x - 6, y - 5, 196, R * 2 + 22);", "ctx.fillStyle = g; ctx.fillRect(x - 6, y - 5, 86 + 110 * clamp((SV.maxHp || 100) / 100, 1, 2.4), R * 2 + 22);")
# mini games on jobs: only where they fit, and none of the cameos
rep("if (Math.random() < 0.55 || rest === 0) { MS.mini236 = 1; var pk253 = window.MINI253 ? MINI253.choose() : null, kind = pk253 ? pk253.id : s.t === 'deliver' || (P.veh && Math.random() < 0.45) ? 'load' : ['hog', 'meat', 'maid', 'rune'][Math.floor(Math.random() * 4)], L = pk253 ? [pk253.why] : LINES[kind],",
    "var pk253 = window.MINI285 ? MINI285() : null; if (pk253) { MS.mini236 = 1; var kind = pk253.id, L = [pk253.why],")
mods = open(os.path.join(HERE, 'a-fix.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c286 in,', len(s), 'chars')
