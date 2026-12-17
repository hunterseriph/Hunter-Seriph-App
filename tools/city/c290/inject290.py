"""Update 290 for Cum City Nights: run after c287/inject287.py.
His ask: get rid of the scanline filter (the striped overlay over the game picture). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
a = '#scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,rgba(0,0,0,0) 0,rgba(0,0,0,0) 2px,rgba(0,0,0,0.12) 3px)}'
b = '#scan{display:none} /* update 290: no scanlines */'
if b not in s:
    assert s.count(a) == 1; s = s.replace(a, b)
open(F, 'w', encoding='utf-8').write(s); print('c290 in')
