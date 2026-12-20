"""Update 300: Cumhead's V3 model in Spermhog Adventure and Super Spunky Ball (his ask: V3 is Cumhead's permanent 3D
model; these still drew his old one). Gooning Cave Keeper builds his rig but never draws him, so it needs nothing. Both draw him with the shared old rig, so V3 takes
over wherever that rig is drawn, with whatever he holds in his real hand. Safe to run again."""
import os
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
G = os.path.join(ROOT, 'www', 'games')
B, E = '/* ==== ch3d begin ==== */', '/* ==== ch3d end ==== */'
JS = r'''/* update 300 (his ask: Cumhead's V3 model is his permanent 3D model, in all the 3D games): Cumhead is drawn with V3
   wherever the game draws him, lit by the game's own light; whatever he holds sits in his real hand. */
if (window.CH3D && R3.ok) {
  CH3D.init(R3);
  window.CHRIG = function (rig, x, y, z, yaw, P, o) { o = o || {}; if (!CH3D.ok()) return null; var o2 = {}; for (var k in o) o2[k] = o[k]; if (o.head) o2.hideHead = 1;
    var out = CH3D.rig(rig, x, y, z, yaw, P, o2, { MD: MD, MM: MM, pose0: pose0 }); if (!out) return null;
    var fl = o.flash, tint = o.tint, al = o.alpha, rim = window.RIMK === undefined ? 1 : RIMK;
    if (o.held && out.hand) R3.draw(o.held, ATT, { m: MM(out.hand, MD(0, 0, 0, 0, o.heldP || 0, 0)), flash: fl, tint: tint, alpha: al, warp: 0, rim: rim });
    if (o.heldL && out.handL) R3.draw(o.heldL, ATT, { m: out.handL, flash: fl, tint: tint, alpha: al, warp: 0, rim: rim });
    if (!o.noShadow && RIGS.shadow) R3.draw(RIGS.shadow, ATT, { m: MD(x, 0, z, 0, 0, 0, 1.1 * (o.sc || 1)), soft: 1, lit: false, alpha: 0.85, warp: 0 });
    return out; };
}'''
for name in ['spermhog-adventure.html', 'super-spunky-ball.html']:
    F = os.path.join(G, name); s = open(F, encoding='utf-8').read()
    if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
    for a, b in [('<script src="profile.js"></script>\n', '<script src="profile.js"></script>\n<script src="ch3d.js"></script>\n'),
                 ("function drawRig(rig, x, y, z, yaw, P, o) {\n  o = o || {}; var D = rig.D,", "function drawRig(rig, x, y, z, yaw, P, o) {\n  if (window.CHRIG && rig === RIGS.cumhead) { var ch3 = CHRIG(rig, x, y, z, yaw, P, o); if (ch3) return ch3; }\n  o = o || {}; var D = rig.D,")]:
        if b in s: continue
        assert s.count(a) == 1, (name, a[:60], s.count(a)); s = s.replace(a, b)
    i = s.rindex('</script>'); s = s[:i] + B + '\n' + JS + '\n' + E + '\n' + s[i:]
    open(F, 'w', encoding='utf-8').write(s); print(name, 'patched')
