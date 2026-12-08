"""Splices update 250 (sk250.js and its sheet from rig250.py) into www/games/skeet-fighter.html with the base changes it needs
(canvas sprites; Big Wad's throws do double). Safe to run again."""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', 'www', 'games', 'skeet-fighter.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== sk250 begin ==== */', '/* ==== sk250 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep("strike(t, { dmg: 16 * (e.hero.armorHeavy ? 1.3 : 1),", "strike(t, { dmg: 16 * (e.hero.id === 'bigwad' ? 2 : e.hero.armorHeavy ? 1.3 : 1),")
rep("strike(o, { dmg: 13 * (e.hero.id === 'greebo' ? 1.3 : 1),", "strike(o, { dmg: 13 * (e.hero.id === 'bigwad' ? 2 : e.hero.id === 'greebo' ? 1.3 : 1),")
js = open(os.path.join(HERE, 'sk250.js'), encoding='utf-8').read().replace('__SK250_SPR__', open(os.path.join(HERE, 'sk250-spr.json')).read()).replace('__SK250_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'sk250-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
