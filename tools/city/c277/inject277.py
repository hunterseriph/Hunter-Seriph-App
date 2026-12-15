"""Update 277 for Cum City Nights: run after c273/inject273.py.
- The new shop fronts (update 256) stay up in every chapter (in the zombie chapter boarded-up shops went back to their
  old flat front).
- The rides and landmarks, and Ejaculand's lawn pieces (update 200), can be picked up in the CCN Editor (a-ejac.js).
Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c277 begin ==== */', '/* ==== c277 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
rep("  function okFront(b) { return !(window.CH196 && (CH196.ruined(b) || CH196.boarded(b))); }",
    "  function okFront(b) { return !(window.CH196 && CH196.ruined(b)); } /* update 277: a boarded-up shop keeps its new front (it went back to the old flat one) */")
rep("  LMK.forEach(function (o) { if (!inView(o.x, o.z, o.r)) return; if (o.m) R3.draw(o.m, ATT);",
    "  LMK.forEach(function (o) { if (o.gone267 || !inView(o.x, o.z, o.r)) return; if (o.m) R3.draw(o.m, ATT);")
rep("  window.EJ200 = PL;\n  var M = null;",
    "  window.EJ200 = PL;\n  var M = null; window.EJ200REBUILD = function () { if (M) { try { M.m.free(); M.g.free(); } catch (e) {} } M = null; }; /* update 277: built again when the editor changes a piece */")
rep("    PL.forEach(function (o) { var x = o.x, z = o.z, y = groundY(x, z), a = o.a, c = Math.cos(a), s = Math.sin(a);",
    "    PL.forEach(function (o) { if (window.EJITEM267) EJITEM267(o, m, g, parts); var x = o.x, z = o.z, y = groundY(x, z), a = o.a, c = Math.cos(a), s = Math.sin(a);")
rep("    M = { m: m.upload(), g: g.upload(), parts: parts }; }",
    "    if (window.EJDONE267) EJDONE267(m, g); M = { m: m.upload(), g: g.upload(), parts: parts }; }")
rep("    if (!ruined(b)) { var r = _bld.apply(this, arguments); if (boarded(b)) board(m, b); return r; }",
    "    if (!ruined(b)) { var r = _bld.apply(this, arguments); if (boarded(b) && !b.shop) board(m, b); return r; } /* update 277: a named shop keeps its new front clear */")
rep("if (!BN || !gh || fw < 6 || (window.CH196 && (CH196.ruined(b) || CH196.boarded(b)))) return gf0.apply(this, arguments);",
    "if (!BN || !gh || fw < 6 || (window.CH196 && CH196.ruined(b))) return gf0.apply(this, arguments); /* update 277: the new shop units in every chapter */")
mods = open(os.path.join(HERE, 'a-ejac.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c277 in,', len(s), 'chars')
