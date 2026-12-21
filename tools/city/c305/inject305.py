"""Update 305 for Cum City Nights: run after c304/inject304.py.
Skateboarding like Tony Hawk's Pro Skater 3 + 4, three skate parks with two-minute goal runs (skate305.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
# on the skateboard, Triangle grinds (you hold it to get off), the d-pad does tricks (not the radio or the map)
rep("if ((KIT.pressedRaw ? KIT.pressedRaw('y') : KIT.pressed('y')) && !G.cut) { if (G.carUse && !G.mission) G.carUse.fn(); else exitVehicle(); } if (KIT.pressed('rb') || gpPressed(15)) radioNext(); if (gpPressed(14)) radioPrev(); if (gpPressed(13)) mapMenu(null);",
    "if (!(window.SK305 && SK305.on())) { if ((KIT.pressedRaw ? KIT.pressedRaw('y') : KIT.pressed('y')) && !G.cut) { if (G.carUse && !G.mission) G.carUse.fn(); else exitVehicle(); } if (KIT.pressed('rb') || gpPressed(15)) radioNext(); if (gpPressed(14)) radioPrev(); if (gpPressed(13)) mapMenu(null); }")
JS = "\n/* ==== c305 begin ==== */\n" + open(os.path.join(HERE, 'skate305.js'), encoding='utf-8').read() + "\n/* ==== c305 end ==== */\n"
if '/* ==== c305 begin ==== */' not in s:
    a = '/* ==== c304 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
else:
    i = s.index('\n/* ==== c305 begin ==== */'); j = s.index('/* ==== c305 end ==== */\n') + len('/* ==== c305 end ==== */\n'); s = s[:i] + JS + s[j:]
open(F, 'w', encoding='utf-8').write(s); print('c305 in')
