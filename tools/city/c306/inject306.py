"""Update 306 for Cum City Nights: run after c305/inject305.py.
The streets clean-up: kerbs as one solid stone, less flicker, sharper textures by DETAIL (hd306.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
JS = "\n/* ==== c306 begin ==== */\n" + open(os.path.join(HERE, 'hd306.js'), encoding='utf-8').read() + "\n/* ==== c306 end ==== */\n"
if '/* ==== c306 begin ==== */' not in s:
    a = '/* ==== c305 end ==== */\n'; assert s.count(a) == 1; s = s.replace(a, a + JS.lstrip('\n'))
else:
    i = s.index('/* ==== c306 begin ==== */'); j = s.index('/* ==== c306 end ==== */\n') + len('/* ==== c306 end ==== */\n'); s = s[:i] + JS.lstrip('\n') + s[j:]
open(F, 'w', encoding='utf-8').write(s); print('c306 in')
