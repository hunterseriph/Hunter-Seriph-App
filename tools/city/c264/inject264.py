"""Update 264 for Cum City Nights (the laptop and HOME STUDIO, and no lightning indoors): run after c258/inject258.py.
Splices in the modules (tools/city/c264/*.js, in file name order) before the game's closing </script>. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c264 begin ==== */', '/* ==== c264 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# the storm's lightning flashed the whole screen white even inside buildings: only outside now
rep("if (G.weather === 'storm' && Math.random() < 0.003) { G.flashT = 0.15; sfx.play('boom'); }", "if (G.weather === 'storm' && !G.interior && Math.random() < 0.003) { G.flashT = 0.15; sfx.play('boom'); }")
# the Clubhouse telly: while Shithead Laboozie plays the SprayStation on it, the video channel is off (both on one screen left the voice playing with no picture)
rep("!SV.tvOff239; /* update 239: the TV can be turned off */", "!SV.tvOff239 && !(window.LAB264 && LAB264.tv === 'crt'); /* update 239: the TV can be turned off */")
mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c264 in,', len(s), 'chars')
