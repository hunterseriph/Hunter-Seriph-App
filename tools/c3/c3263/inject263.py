"""Splices update 263 (c3263.js and its sheet) into www/games/cumstein-3d.html. Safe to run again.
Rebuild the sheet first if the chibis change: python3 sprites263.py"""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', '..', 'www', 'games', 'cumstein-3d.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c3263 begin ==== */', '/* ==== c3263 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
js = open(os.path.join(HERE, 'c3263.js'), encoding='utf-8').read().replace('__C3263_SPR__', open(os.path.join(HERE, 'c3263-spr.json')).read()).replace('__C3263_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'c3263-sheet.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
