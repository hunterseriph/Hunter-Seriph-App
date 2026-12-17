"""Update 292 for Cum City Nights: run after c291/inject291.py.
His ask: the text shadow sat too far off the words and made them hard to read. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
# the smooth fonts get a soft shadow a pixel or two under them (on any screen size), not a copy of the words a whole game-pixel off
rep("""    if (o.shadow !== false) { ctx.fillStyle = o.shadowCol || '#12040a'; ctx.fillText(s, Math.round(x) + 1, Math.round(y) + 1, o.max);""",
    """    if (o.shadow !== false && f !== 'px' && !o.outline) { ctx.shadowColor = o.shadowCol || 'rgba(8,3,5,0.75)'; ctx.shadowOffsetY = Math.max(1, S * 0.4); ctx.shadowBlur = Math.max(2, S * 0.9); } /* update 292: a soft shadow just under the smooth fonts */
    else if (o.shadow !== false) { ctx.fillStyle = o.shadowCol || '#12040a'; ctx.fillText(s, Math.round(x) + 1, Math.round(y) + 1, o.max);""")
# the money had a second, hand-made shadow copy as well: gone, the soft one does it
rep("tx(mon, mx + 1, y + 1, { col: 'rgba(0,0,0,0.6)', size: ms, font: 'title' }); tx(mon, mx, y, { col: '#f1e7d0', size: ms, font: 'title' });",
    "tx(mon, mx, y, { col: '#f1e7d0', size: ms, font: 'title' }); /* update 292 */")
# ---- cars: the windscreen and back window are slopes you can walk up, not a step that threw you off the car ----
rep("return Math.abs(lz) < t.len * cab ? hgt : hgt * 0.64; }",
    "var al = Math.abs(lz), c0 = t.len * cab, ws = Math.min(0.75, t.len * 0.17); return al < c0 ? hgt : al < c0 + ws ? hgt - hgt * 0.36 * (al - c0) / ws : hgt * 0.64; } /* update 292: glass you can walk up */")
JS = r"""
/* ==== c292 begin ==== */
/* update 292 (his ask: proper collision; some things wouldn't let you jump on them, and stepping onto a car's windscreen threw you off the car) */
(function () {
  /* anything solid can be landed on and stood on once you're up on it (before, only some boxes counted as having a top,
     so you dropped through the rest and got shoved off the side). Walking into them from the ground is still a wall. */
  var sy = standY; standY = function (x, z, y) { var g = sy(x, z, y); if (G.interior || y === undefined) return g;
    var ls = near(SOLID, x, z, 0.6); for (var k = 0; k < ls.length; k++) { var b = ls[k]; if (b.top || b.ramp || (b.o && b.o.deck)) continue; if (b.o && b.o.kp && KNOCKED[b.o.kp]) continue;
      var inside = b.post ? Math.hypot(x - b.x, z - b.z) < b.r : b.obb ? (typeof obbIn === 'function' && obbIn(b, x, z)) : (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1); if (!inside) continue;
      if (y >= b.y1 - 0.2 && b.y1 > g) g = b.y1; } return g; };
  /* on a car: never shoved off it by its own shape. If a step would throw you off the car you're standing on, you stay put */
  var sf = stepFoot; stepFoot = function (dt) { var on = STANDCAR, x0 = P.x, z0 = P.z, y0 = P.y; sf(dt);
    if (on && P.state === 'foot' && !G.seat && on !== STANDCAR) { var jump = Math.hypot(P.x - x0, P.z - z0), most = Math.hypot(P.vx || 0, P.vz || 0) * dt + Math.hypot(on.vx || 0, on.vz || 0) * dt + 0.06;
      if (jump > most && P.y >= y0 - 0.05) { P.x = x0; P.z = z0; P.y = Math.max(P.y, y0); STANDCAR = on; P.ground = 1; } } };
})();
/* ==== c292 end ==== */
"""
if '/* ==== c292 begin ==== */' not in s:
    a = '/* ==== c291 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c292 in')
