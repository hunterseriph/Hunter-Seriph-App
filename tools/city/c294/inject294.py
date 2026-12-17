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
FN = r"""/* update 294: on the kerb stone itself (from the road's edge to where the pavement starts). It measures the exact distance
   outside the roads: roadFU is rounded to a 25 cm grid for speed, so the kerb's edge wandered by up to 12 cm and feet clipped it */
function kerbStone294(x, z) { if (G.interior) return false; var i = Math.floor(x / CT), j = Math.floor(z / CT); if (i < 0 || j < 0 || i >= MW || j >= MH) return false;
  var k = KM[j * MW + i]; if (k !== K_PAVE && k !== K_ROAD) return false; if (k === K_ROAD && !roadTileIsPave(i, j)) return false; var f = roadFX294(x, z); return f >= -0.01 && f < KERBW + 0.05; }
function roadFX294(x, z) { var best = 99, ls = near(EGRID, x, z, 16); for (var q = 0; q < ls.length; q++) { var E = ls[q]; if (E.off) continue; for (var k = 0; k < E.pts.length - 1; k++) { var a = E.pts[k], b = E.pts[k + 1], vx = b[0] - a[0], vz = b[1] - a[1], l2 = vx * vx + vz * vz || 1, t = clamp(((x - a[0]) * vx + (z - a[1]) * vz) / l2, 0, 1), d = Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t) - E.w / 2; if (d < best) best = d; } } return best; }
"""
# an earlier cut of this update had a rounded version: take it out
import re
s = re.sub(r"/\* update 294: on the kerb stone itself \(from the road's edge to where the pavement starts\) \*/\nfunction kerbStone294\(x, z\) \{[^\n]*\n[^\n]*roadFU\(x, z\); return f >= -0\.01 && f < KERBW; \}\n", "", s)
if 'function roadFX294' not in s: rep("var RTP = {};", FN + "var RTP = {};")
open(F, 'w', encoding='utf-8').write(s); print('c294 in')
