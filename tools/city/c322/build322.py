"""Puts tools/city/c313/unit313.js, c318, c319, c320, c321 and c322 into www/games/cum-city-nights.html, each between its own begin and end marks."""
import os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
F = os.path.join(R, 'www/games/cum-city-nights.html')
SETS = [('unit313', 'c313', ['unit313']),
        ('c318', 'c318', ['base', 'quay', 'ships', 'yards', 'sheds', 'bulk', 'crew']),
        ('c319', 'c319', ['bridges', 'blood', 'skate', 'lorry', 'fork', 'hits', 'rooms', 'props', 'anim', 'isles', 'isle_props', 'isle_volcano', 'isle_beach', 'isle_heads', 'isle_falls', 'isle_temple', 'isle_cove', 'isle_light', 'isle_extra']),
        ('c320', 'c320', ['fixes', 'stations', 'shift', 'deals']),
        ('c321', 'c321', [f for f in ['goods', 'kit', 'street', 'store', 'people', 'till', 'office', 'orders', 'grocer', 'away'] if os.path.exists(os.path.join(R, 'tools/city/c321', f + '.js'))]),
        ('c322', 'c322', ['arms', 'rides', 'base']),
        ('c324', 'c324', [f for f in ['view', 'fall'] if os.path.exists(os.path.join(R, 'tools/city/c324', f + '.js'))]),
        ('c325', 'c325', [f for f in ['castle', 'grave', 'halls'] if os.path.exists(os.path.join(R, 'tools/city/c325', f + '.js'))]),
        ('c331', 'c331', ['online']),
        ('c332', 'c332', ['rain', 'smoke']),
        ('c333', 'c333', ['joint', 'trains']),
        ('c335', 'c335', ['ground', 'plant', 'wheel']),
        ('c336', 'c336', ['mach', 'share', 'cat']),
        ('c337', 'c337', ['tunnel', 'clean']), ('c339', 'c339', ['smooth']), ('c340', 'c340', ['shapes', 'tavern', 'pub', 'boot'])]
LAND = [('i319land', 'c319/isles_land.js'), ('i320land', 'c320/land.js'), ('i337land', 'c337/land.js')]
s = open(F, encoding='utf-8').read()
def rd(p):
    t = open(os.path.join(R, 'tools/city', p), encoding='utf-8').read()
    if p == 'c321/goods.js': t = t.replace('  /*GOODS*/\n', rd('c321/goods_list.js'))
    return t
for name, d, files in SETS:
    a, b = '/* ==== %s begin ==== */' % name, '/* ==== %s end ==== */' % name
    body = a + '\n' + ''.join(rd(d + '/' + f + '.js') for f in files) + b
    if a in s:
        i, j = s.index(a), s.index(b) + len(b)
        s = s[:i] + body + s[j:]
    else:
        k = s.rindex('</script>')
        s = s[:k] + body + '\n' + s[k:]
last = None
for name, p in LAND:
    a, b = '/* ==== %s begin ==== */' % name, '/* ==== %s end ==== */' % name
    if a in s: s = s[:s.index(a)] + a + '\n' + rd(p) + s[s.index(b):]
    else: k = s.index(last) + len(last); s = s[:k] + '\n' + a + '\n' + rd(p) + b + s[k:]
    last = b
open(F, 'w', encoding='utf-8').write(s)
print('ok', len(s))
