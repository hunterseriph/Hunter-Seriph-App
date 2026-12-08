"""Splices update 246 (ss246.js and its sheet) into www/games/spermaid-survivors.html, with the small base changes it needs
(canvas sprites, the unlock list shared, Jizzelle's free cuppa). Safe to run again. Then rebuild Spermabonk:
tools/newgames/games/bonk: node bake.js && python3 build.py"""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', 'www', 'games', 'spermaid-survivors.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== ss246 begin ==== */', '/* ==== ss246 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
rep('drawImage(SHEET, f[0], f[1], f[2], f[3]', 'drawImage(f[4] || SHEET, f[0], f[1], f[2], f[3]', 5)
rep('g.drawImage(KIT.sheet, f[0], f[1], f[2], f[3], 0, 0, f[2] * sc, f[3] * sc);', 'g.drawImage(f[4] || KIT.sheet, f[0], f[1], f[2], f[3], 0, 0, f[2] * sc, f[3] * sc);')
rep('  var wo = weapOpen; weapOpen = function (id) { if (UNL[id])', '  window.SSUNL = UNL; var wo = weapOpen; weapOpen = function (id) { if (UNL[id])')
rep("function price(n) { return Math.round(n * (run.ch === 't' ? 0.8 : 1)); }", "function price(n) { if (run.ch === 'jizzelle' && !run.jzFree) return 0; return Math.round(n * (run.ch === 't' ? 0.8 : 1)); }")
rep("run.gold -= o.cost; CART.sold[o.id] = 1;", "run.gold -= o.cost; CART.sold[o.id] = 1; if (run.ch === 'jizzelle') run.jzFree = 1;")
rep("(run.ch === 't' ? ' · T pays 20% less' : '')", "(run.ch === 't' ? ' · T pays 20% less' : run.ch === 'jizzelle' && !run.jzFree ? ' · Your first one is on the house' : '')")
js = open(os.path.join(HERE, 'ss246.js'), encoding='utf-8').read().replace('__SS246_SPR__', open(os.path.join(HERE, 'ss246-spr.json')).read()).replace('__SS246_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'ss246-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
