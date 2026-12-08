"""Splices update 252 (jv252.js and its sheet from sheet252.py) into www/games/journey-to-the-void.html with the base
changes it needs (canvas sprites, Jizzelle's shop discount, the new limit breaks). Safe to run again."""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', 'www', 'games', 'journey-to-the-void.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== jv252 begin ==== */', '/* ==== jv252 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep('var price = g.it.price;', 'var price = window.jvShopPrice ? jvShopPrice(g.it.price) : g.it.price;')
rep("else if (a.k === 'limit') kind = 'limit_' + a.who.id;", "else if (a.k === 'limit') kind = 'limit_' + ((window.JVLIMKIND || {})[a.who.id] || a.who.id);")
js = open(os.path.join(HERE, 'jv252.js'), encoding='utf-8').read().replace('__JV252_SPR__', open(os.path.join(HERE, 'jv252-spr.json')).read()).replace('__JV252_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'jv252-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
