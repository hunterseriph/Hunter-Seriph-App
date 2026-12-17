"""Update 294 for Cum City Nights: run after c292/inject292.py.
His ask: make the kerbs solid like the pavement. The 30 cm kerb stone is drawn at the pavement's height along the road's
edge, but standing height only started behind it, so feet sank into the kerb stone down to road level. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep("if (raisedPt(x, z)) return Math.max(g, gy + PRAISE); return g; };",
    "if (raisedPt(x, z) || kerbStone294(x, z)) return Math.max(g, gy + PRAISE); return g; }; /* update 294: the kerb stone is solid too */")
rep("var RTP = {};",
    "/* update 294: on the kerb stone itself (from the road's edge to where the pavement starts) */\nfunction kerbStone294(x, z) { if (G.interior) return false; var i = Math.floor(x / CT), j = Math.floor(z / CT); if (i < 0 || j < 0 || i >= MW || j >= MH) return false;\n  var k = KM[j * MW + i]; if (k !== K_PAVE && k !== K_ROAD) return false; if (k === K_ROAD && !roadTileIsPave(i, j)) return false; var f = roadFU(x, z); return f >= -0.01 && f < KERBW; }\nvar RTP = {};")
open(F, 'w', encoding='utf-8').write(s); print('c294 in')
