"""Splices update 246 (gr246a-d.js plus the new cast's sheet) into www/games/grinding-of-cumhead.html, and makes the
small changes to the base it needs (canvas sprites, whose tears, whose face, whose passives). Safe to run again."""
import os, re, json, base64
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', '..')
F = os.path.join(ROOT, 'www', 'games', 'grinding-of-cumhead.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== gr246 begin ==== */', '/* ==== gr246 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    c = s.count(a)
    assert c == n, (a, c)
    s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep("if (SV.who !== 'lab' && !run.wind && P.hp - n <= 0", "if ((grWho() === 'cum' || S.wind) && !run.wind && P.hp - n <= 0")
rep("bag: SV.who === 'lab' ? 1 : 0", "bag: (grWho() === 'lab' || S.bags) ? 1 : 0")
rep("if (SV.who === 'lab' && e.poison > 0) n *= 1.33;", "if ((grWho() === 'lab' || S.bags) && e.poison > 0) n *= 1.33;")
rep("spr((SV.who === 'lab' ? 'chl_' : 'chb_') + d + f", "spr(grPre() + '_' + d + f")
rep("var n = t.pet ? 'gr_tearg' :", "var n = t.spr ? t.spr : t.pet ? 'gr_tearg' :")
rep("text('VS  CUMHEAD',", "text('VS  ' + grName().toUpperCase(),")
spr = open(os.path.join(HERE, 'gr246-spr.json')).read()
sheet = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'gr246-sheet.png'), 'rb').read()).decode()
js = '\n'.join(open(os.path.join(HERE, 'gr246' + k + '.js'), encoding='utf-8').read() for k in 'abcd')
js = js.replace('__GR246_SPR__', spr).replace('__GR246_SHEET__', sheet)
end = s.rindex('</script>')
s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
