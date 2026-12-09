"""Update 259, Spermhog Adventure: Jizzelle, Big Wad and Dribbles. Splices tools/sa/sa259/*.js (in file name order) into
www/games/spermhog-adventure.html before its closing </script>. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'spermhog-adventure.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== sa259 begin ==== */', '/* ==== sa259 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('sa259 in,', len(s), 'chars')
