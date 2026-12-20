"""Update 299: Cumhead's V3 model in Dark Loads (his ask: V3 is Cumhead's permanent 3D model, and Dark Loads had been missed).
Dark Loads draws Cumhead with its own drawCum (his rig at 1.22 scale with separate feet). V3 takes over there and wherever
his normal rig is drawn, with his weapon in his real hand, lit by the place's lamps and torches. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'dark-loads.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== ch3d begin ==== */', '/* ==== ch3d end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep('<script src="profile.js"></script>\n', '<script src="profile.js"></script>\n<script src="ch3d.js"></script>\n')
rep("function drawCum(x, y, z, yaw, P, o) {\n  var rig = cumRigP(); o = o || {}; var D = rig.D, S = rig.P, fl = o.flash, tint = o.tint, al = o.alpha, SC = CUMS;",
    "function drawCum(x, y, z, yaw, P, o) {\n  if (window.CHRIG) { var o9 = {}; for (var k9 in (o || {})) o9[k9] = o[k9]; o9.sc = CUMS; var ch9 = CHRIG(cumRigP(), x, y, z, yaw, P, o9); if (ch9) return ch9; }\n  var rig = cumRigP(); o = o || {}; var D = rig.D, S = rig.P, fl = o.flash, tint = o.tint, al = o.alpha, SC = CUMS;")
rep("function drawRig(rig, x, y, z, yaw, P, o) {\n  o = o || {}; var D = rig.D,",
    "function drawRig(rig, x, y, z, yaw, P, o) {\n  if (window.CHRIG && rig === RIGS.cumhead) { var ch9 = CHRIG(rig, x, y, z, yaw, P, o); if (ch9) return ch9; }\n  o = o || {}; var D = rig.D,")
JS = r'''/* update 299 (his ask: Cumhead's V3 model is his permanent 3D model, in all the 3D games; Dark Loads had been missed):
   Cumhead is drawn with V3 wherever the game draws him. His weapon sits in his real hand at the game's grip angle, his
   feet go on the floor under them, and he's lit by the place's lamps and torches. */
if (window.CH3D && R3.ok) {
  CH3D.init(R3);
  window.CHRIG = function (rig, x, y, z, yaw, P, o) { o = o || {}; if (!CH3D.ok()) return null; var o2 = {}; for (var k in o) o2[k] = o[k]; if (o.head) o2.hideHead = 1;
    var out = CH3D.rig(rig, x, y, z, yaw, P, o2, { MD: MD, MM: MM, pose0: pose0, ground: typeof WORLD !== 'undefined' && WORLD ? function (gx, gz) { return floorAt(gx, gz); } : null }); if (!out) return null;
    var fl = o.flash, tint = o.tint, al = o.alpha;
    if (o.held && out.hand) R3.draw(o.held, ATT, { m: MM(out.hand, MD(0, 0, 0, 0, P.heldA !== undefined ? P.heldA : (o.heldP || 0), 0)), flash: fl, tint: tint, alpha: al, warp: 0, rim: 1 });
    if (o.heldL && out.handL) R3.draw(o.heldL, ATT, { m: out.handL, flash: fl, tint: tint, alpha: al, warp: 0, rim: 1 });
    if (!o.noShadow) R3.draw(RIGS.shadow, ATT, { m: MD(x, (typeof WORLD !== 'undefined' && WORLD ? floorAt(x, z) : 0) + 0.03, z, 0, 0, 0, 1.25), soft: 1, lit: false, alpha: 0.85, warp: 0 });
    return out; };
}'''
i = s.rindex('</script>'); s = s[:i] + B + '\n' + JS + '\n' + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('dark-loads ch3d in')
