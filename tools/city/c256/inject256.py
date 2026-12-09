"""Update 256 for Cum City Nights (the HD 3D shop fronts): run after tools/city/c253/inject253.py and c254/inject254.py.
Splices in the modules (tools/city/c256/*.js, in file name order) before the game's closing </script>. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c256 begin ==== */', '/* ==== c256 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)

# ---- no rooftop billboard on the Clubhouse (its tower stands there now)
rep("if (b.style === 'downtown' && !tall && r < 0.25) {", "if (b.style === 'downtown' && !tall && r < 0.25 && b.shop !== 'club') {")
# ---- his ask: the Cash 4 Gold shops are Cash 4 Cum
rep("'PHONE FIX', 'CASH 4 GOLD', 'POUND SHOP'", "'PHONE FIX', 'CASH 4 CUM', 'POUND SHOP'")

mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c256 in,', len(s), 'chars')
