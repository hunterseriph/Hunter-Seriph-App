"""Update 265 for Cum City Nights (the 3D CCN Editor's side of things): run after c264/inject264.py.
- The map changes now come from their own file, games/ccn-edits.js (the editor's SAVE writes it), so this game file never
  needs them pasted in again. The old block stays first so anything older still reads.
- The update 223 props code steps aside: a-edits.js places them now (and the editor can move them live).
Splices in tools/city/c265/*.js before the game's closing </script>. Safe to run again."""
import os, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c265 begin ==== */', '/* ==== c265 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
rep('<script id="ccnEdits">window.CCNEDITS = null;</script>', '<script id="ccnEdits">window.CCNEDITS = null;</script>\n<script src="ccn-edits.js"></script>')
rep("(function () { var E = window.CCNEDITS; if (!E || !E.props || !E.props.length) return;", "(function () { var E = window.CCNEDITS; if (true) return; /* update 265: c265/a-edits.js places the props now */")
mods = ''.join(open(p, encoding='utf-8').read() + '\n' for p in sorted(glob.glob(os.path.join(HERE, '*.js'))))
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c265 in,', len(s), 'chars')
