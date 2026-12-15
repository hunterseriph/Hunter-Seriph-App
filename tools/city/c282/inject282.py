"""Update 282 for Cum City Nights: run after c281/inject281.py.
Levels that never end, perks, weapon mastery and activity mastery, in a LEVEL phone app (a-level.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c282 begin ==== */', '/* ==== c282 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# the game's own events (offline too) feed XP and mastery; the quest ticks (distance, places, fish, tills) run offline for it
rep("function ev(key, n) { if (!O.on || !SV || inEv) return;", "function ev(key, n) { if (window.XP282 && SV && !inEv) try { XP282(key, n); } catch (e) {} if (!O.on || !SV || inEv) return;")
rep("setInterval(function () { if (!O.on || !P || G.mode !== 'play') { last = null; return; } var S = Q();", "setInterval(function () { if (!P || G.mode !== 'play') { last = null; return; } var S = O.on ? Q() : { day: dayKey() };")
rep("q.done = 1; money(q.pay); bigText(g[1] + ' DONE',", "q.done = 1; money(q.pay); if (window.XPQUEST282) XPQUEST282(g[1]); bigText(g[1] + ' DONE',")
mods = open(os.path.join(HERE, 'a-level.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c282 in,', len(s), 'chars')
