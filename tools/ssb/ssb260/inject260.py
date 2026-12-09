"""Update 260, Super Spunky Ball: Jizzelle, Big Wad and Dribbles. Splices tools/ssb/ssb260/*.js (in file name order) into
www/games/super-spunky-ball.html before its closing </script>, plus a few one-line changes. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'super-spunky-ball.html')
s = open(F, encoding='utf-8').read()
REPS = [
  # the loop calls update and draw by name, so the new riders' code can sit round them
  ("KIT.start({ w: W, h: H, flex: 720, update: update, draw: draw,", "KIT.start({ w: W, h: H, flex: 720, update: function (dt) { update(dt); }, draw: function () { draw(); },"),
  # Hyper: Dribbles tips 20% quicker; Big Wad is heavy
  ("var acc = SV.who === 'gloop' ? 14.5 : 13;", "var acc = SV.who === 'gloop' ? 14.5 : SV.who === 'dribbles' ? 15.6 : SV.who === 'bigwad' ? 11.5 : 13;"),
  # Guest List: Jizzelle's drops are worth two
  ("1 + (SV.who === 'greebo' && Math.random() < 0.3 ? 1 : 0);", "1 + (SV.who === 'greebo' && Math.random() < 0.3 ? 1 : 0) + (SV.who === 'jizzelle' ? 1 : 0);"),
  # the A button sits over the speed readout, so the readout moves left of it for the three who have one
  ("KIT.text(sp + ' KM/H', Wd - 8, Hd - 20,", "KIT.text(sp + ' KM/H', Wd - (window.KMX260 || 8), Hd - 20,"),
]
for a, b in REPS:
    if b in s: continue
    assert s.count(a) == 1, a
    s = s.replace(a, b)
B, E = '/* ==== ssb260 begin ==== */', '/* ==== ssb260 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('ssb260 in,', len(s), 'chars')
