#!/usr/bin/env python3
"""Update 314: puts the pit's way in (pit315.js) into Cum City Nights and lets the other players see what you are doing
down there. Safe to run again. Run patch315.py first."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); H = os.path.join(HERE, '..', '..', '..', 'www', 'games', 'cum-city-nights.html')
t = open(H, encoding='utf-8').read(); src = open(os.path.join(HERE, 'pit315.js'), encoding='utf-8').read().strip('\n')
a, b = '/* ==== pit315 begin ==== */', '/* ==== pit315 end ==== */'; block = a + '\n' + src + '\n' + b + '\n'
i = t.find(a)
if i >= 0: j = t.index(b, i) + len(b) + 1; t = t[:i] + block + t[j:]
else:
    m = '/* ==== cut314 end ==== */\n'
    if t.count(m) != 1: sys.exit('no place for it')
    t = t.replace(m, m + block)
old = "rad: window.RAD303 ? RAD303() : 0 };"; new = "rad: window.RAD303 ? RAD303() : 0, pf: window.PITCLUB && PITCLUB.mine ? PITCLUB.mine() : 0 };"
if new not in t:
    if t.count(old) != 1: sys.exit('myState has changed')
    t = t.replace(old, new)
open(H, 'w', encoding='utf-8').write(t); print('pit315 in', len(block))
