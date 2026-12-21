"""Update 307 for Cum City Nights: run after c306/inject306.py.
The Cum City Subway: a loop line under the whole island with a station in every area (sub307.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
JS = "\n/* ==== c307 begin ==== */\n" + open(os.path.join(HERE, 'sub307.js'), encoding='utf-8').read() + "\n/* ==== c307 end ==== */\n"
if '/* ==== c307 begin ==== */' not in s:
    a = '/* ==== c306 end ==== */\n'; assert s.count(a) == 1; s = s.replace(a, a + JS.lstrip('\n'))
else:
    i = s.index('/* ==== c307 begin ==== */'); j = s.index('/* ==== c307 end ==== */\n') + len('/* ==== c307 end ==== */\n'); s = s[:i] + JS.lstrip('\n') + s[j:]
open(F, 'w', encoding='utf-8').write(s); print('c307 in')
