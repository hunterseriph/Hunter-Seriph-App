"""Splices update 248 (mn248.js; sprites from tools/survivors/ss246-sheet.png) into www/games/meatnado.html with the base
changes it needs (canvas sprites, Dribbles' speed, Big Wad smashing through, the new shots drawn). Safe to run again."""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', 'www', 'games', 'meatnado.html'); SS = os.path.join(HERE, '..', 'survivors')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== mn248 begin ==== */', '/* ==== mn248 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep("  if (G.pw.rocket > 0) target *= 1.6;\n", "  if (G.char && G.char.id === 'dribbles') target *= 1.15; /* update 248: Dribbles' Hyper */\n  if (G.pw.rocket > 0) target *= 1.6;\n")
rep("      } else { var mx = (o.bx1 - o.bx0) * 0.18,", "      } else if (G.char.id === 'bigwad' && !F.air && !F.shield && P.onGround && P.state === 'normal') { killFoe(o, 'smash'); G.shake = 3; /* update 248: Big Wad's Mosh Pit */\n      } else { var mx = (o.bx1 - o.bx0) * 0.18,")
rep("    else spr(SHOTSPR[s.k], x, s.y,", "    else if (window.MNSHOT && MNSHOT(s, x)) {} else spr(SHOTSPR[s.k], x, s.y,")
js = open(os.path.join(HERE, 'mn248.js'), encoding='utf-8').read().replace('__MN248_SPR__', open(os.path.join(SS, 'ss246-spr.json')).read()).replace('__MN248_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(SS, 'ss246-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
