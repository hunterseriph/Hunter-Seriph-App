"""Update 312 for Cum City Nights, part two: run after c312/inject312.py. The buses, the ice cream round and the storage units. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def once(a, b, mark):
    global s
    if mark in s: return
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
once("var NE = opts.length ? RE[pick(opts)] : E,", "var NE = window.BUSNEXT313 && BUSNEXT313(v) || (opts.length ? RE[pick(opts)] : E),", 'BUSNEXT313(v) ||')
once("if (P.state !== 'car') ahead(P.x, P.z, v.t.wid / 2 + 0.6);", "if (P.state !== 'car' && P.state !== 'bus') ahead(P.x, P.z, v.t.wid / 2 + 0.6);", "P.state !== 'bus') ahead(P.x")
prev = '/* ==== c312 end ==== */\n'
for n in ('bus313', 'ice313', 'unit313'):
    f = os.path.join(HERE, n + '.js')
    if not os.path.exists(f): continue
    A = '/* ==== %s begin ==== */' % n; Z = '/* ==== %s end ==== */\n' % n; t = A + '\n' + open(f, encoding='utf-8').read().rstrip('\n') + '\n' + Z
    if A in s: i = s.index(A); j = s.index(Z) + len(Z); s = s[:i] + t + s[j:]
    else: assert s.count(prev) == 1, prev; s = s.replace(prev, prev + t)
    prev = Z
open(F, 'w', encoding='utf-8').write(s); print('c313 in', len(s))
