"""Update 313 for Cum City Nights: run after c313/inject313.py. The mission scenes, and the party jobs board on the wall. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def once(a, b, mark):
    global s
    if mark in s: return
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
# long vehicles at junctions (his ask: "when on a bus it kept crashing in to other cars and very slowly scraping past")
once("function lockedByOther(nd, v) {", "/* update 313: something long (a bus, a lorry) keeps the junction until its tail is out of it, stops with its nose at the line, and leaves and needs more room */\nfunction longV(v) { return Math.max(0, (v.t && v.t.len || 4.6) / 2 - 2.3); }\nfunction lockedByOther(nd, v) {", 'function longV(v)')
once("return L.v.ai.turn ? L.v.ai.turn.node === nd.i : false; }", "return L.v.ai.turn ? L.v.ai.turn.node === nd.i : L.v.ai.tail314 === nd.i; }", 'L.v.ai.tail314 === nd.i')
once("if (Math.abs(dx) > 14 || Math.abs(dz) > 14) continue; var fw = dx * d[0] + dz * d[1], lat = Math.abs(dx * d[1] - dz * d[0]); if (fw < -1 || fw > 9 || lat > 1.6) continue;", "var xo = longV(o), xv = longV(v); if (Math.abs(dx) > 14 + xo + xv || Math.abs(dz) > 14 + xo + xv) continue; var fw = dx * d[0] + dz * d[1], lat = Math.abs(dx * d[1] - dz * d[0]); if (fw < -1 - xo || fw > 9 + xo + xv * 2 || lat > 1.6) continue;", 'fw > 9 + xo + xv * 2')
once("A.turn = null; A.lastTurn = null; if (NLOCK[T.node] && NLOCK[T.node].v === v) delete NLOCK[T.node];", "A.turn = null; A.lastTurn = null; if (longV(v) > 0.6 && NLOCK[T.node] && NLOCK[T.node].v === v) { A.tail314 = T.node; A.tailS = T.cutS + longV(v) + 0.5; } else if (NLOCK[T.node] && NLOCK[T.node].v === v) delete NLOCK[T.node];", 'A.tailS = T.cutS')
once("function railPlace(v, ds) { var A = v.ai, q;\n", "function railPlace(v, ds) { var A = v.ai, q;\n  if (A.tail314 !== undefined && A.tail314 !== null && (A.turn || A.s > A.tailS)) { if (NLOCK[A.tail314] && NLOCK[A.tail314].v === v && !(A.turn && A.turn.node === A.tail314)) delete NLOCK[A.tail314]; A.tail314 = null; }\n", 'if (A.tail314 !== undefined')
once("toEnd = A.E.len - railCut(A.E, nd) - A.s; if (nd.e.length >= 3 && toEnd < 9 &&", "toEnd = A.E.len - railCut(A.E, nd) - A.s - longV(v); if (nd.e.length >= 3 && toEnd < 9 &&", '- A.s - longV(v)')
prev = '/* ==== unit313 end ==== */\n'
for n, f in (('scn314', 'scenes314.js'), ('cut314', 'cut314.js')):
    A = '/* ==== %s begin ==== */' % n; Z = '/* ==== %s end ==== */\n' % n; t = A + '\n' + open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n' + Z
    if A in s: i = s.index(A); j = s.index(Z) + len(Z); s = s[:i] + t + s[j:]
    else: assert s.count(prev) == 1, prev; s = s.replace(prev, prev + t)
    prev = Z
open(F, 'w', encoding='utf-8').write(s); print('c314 in', len(s))
