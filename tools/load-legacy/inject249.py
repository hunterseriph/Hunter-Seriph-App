"""Splices update 249 (src/ll249.js; sprites from tools/survivors/ss246-sheet.png) into www/games/load-legacy.html, with the
one base change it needs (a fourth sprite sheet for the new cast). Safe to run again."""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '..', '..', 'www', 'games', 'load-legacy.html'); SS = os.path.join(HERE, '..', 'survivors')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== ll249 begin ==== */', '/* ==== ll249 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
a, b = 'a = f && f[4] ? (f[4] === 2 ? imgs.foe : imgs.hom) : imgs.sheet', 'a = f && f[4] ? (f[4] === 3 ? imgs.cast : f[4] === 2 ? imgs.foe : imgs.hom) : imgs.sheet'
if a in s: assert s.count(a) == 2; s = s.replace(a, b)
js = open(os.path.join(HERE, 'src', 'll249.js'), encoding='utf-8').read().replace('__LL249_SPR__', open(os.path.join(SS, 'ss246-spr.json')).read()).replace('__LL249_SHEET__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(SS, 'ss246-sheet.png'), 'rb').read()).decode())
end = s.rindex('\n})();\n</script>') + 1; s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:] # inside the game's own wrapper, where its names live
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s))
