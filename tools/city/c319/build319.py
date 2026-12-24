"""Puts tools/city/c318 and tools/city/c319 into www/games/cum-city-nights.html, each between its own begin and end marks."""
import os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
F = os.path.join(R, 'www/games/cum-city-nights.html')
SETS = [('c318', ['base', 'quay', 'ships', 'yards', 'sheds', 'bulk', 'crew']), ('c319', ['bridges', 'blood', 'skate', 'lorry', 'fork', 'hits', 'rooms', 'props', 'anim', 'isles', 'isle_props', 'isle_volcano', 'isle_beach', 'isle_heads', 'isle_falls', 'isle_temple', 'isle_cove', 'isle_light', 'isle_extra'])]
s = open(F, encoding='utf-8').read()
for name, files in SETS:
    a, b = '/* ==== %s begin ==== */' % name, '/* ==== %s end ==== */' % name
    body = a + '\n' + ''.join(open(os.path.join(R, 'tools/city', name, f + '.js'), encoding='utf-8').read() for f in files) + b
    if a in s:
        i, j = s.index(a), s.index(b) + len(b)
        s = s[:i] + body + s[j:]
    else:
        k = s.rindex('</script>')
        s = s[:k] + body + '\n' + s[k:]
a, b = '/* ==== i319land begin ==== */', '/* ==== i319land end ==== */'
s = s[:s.index(a)] + a + '\n' + open(os.path.join(R, 'tools/city/c319/isles_land.js'), encoding='utf-8').read() + s[s.index(b):]
open(F, 'w', encoding='utf-8').write(s)
print('ok', len(s))
