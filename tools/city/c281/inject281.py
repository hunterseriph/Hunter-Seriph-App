"""Update 281 for Cum City Nights: run after c280/inject280.py.
Melee (fists too): R1 light, R2 heavy, R3 lock on, the movesets redone with the whole body and a swish (a-melee.js). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c281 begin ==== */', '/* ==== c281 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
rep("<b>R2 (RT)</b> shoot, punch or swing (press again for the next hit of the combo), <b>L2 (LT)</b> aim a gun, or block with fists or a melee weapon,",
    "<b>R2 (RT)</b> shoot. With fists or a melee weapon: <b>R1 (RB)</b> light attack, <b>R2 (RT)</b> heavy attack (keep pressing either to string a combo, out of a sprint or a roll for a running attack), <b>R3 (click the right stick)</b> lock on, <b>L2 (LT)</b> block. <b>L2 (LT)</b> aims a gun,")
rep("C hit / shoot / handbrake, Q aim / block,", "C light attack / shoot / handbrake, V heavy attack, B or the middle mouse button lock on, Q aim / block,")
mods = open(os.path.join(HERE, 'a-melee.js'), encoding='utf-8').read() + '\n'
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c281 in,', len(s), 'chars')
