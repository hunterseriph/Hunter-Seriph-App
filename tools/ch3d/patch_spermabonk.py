"""Update 298: Cumhead's V3 model in Spermabonk (his ask: V3 is Cumhead's permanent 3D model, and Spermabonk had been missed).
Spermabonk has its own renderer (B3, instanced). Every time it would draw its old Cumhead model, the V3 model is drawn
instead, straight after B3's frame, in the same camera, fog and light. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'spermabonk.html')
s = open(F, encoding='utf-8').read()
TAG = '<script src="ch3d.js"></script>\n'
if TAG not in s:
    a = '<script src="profile.js"></script>\n'; assert s.count(a) == 1; s = s.replace(a, a + TAG)
JS = r"""
/* ==== ch3d begin ==== */
/* update 298: Cumhead's V3 model (his permanent 3D model) in Spermabonk. B3 draws its models in one go per frame, so his
   old model is swapped out as it's queued, and V3 is drawn just after B3's frame with the same camera, fog and light. */
(function () {
  if (!window.CH3D || !B3.ok) return;
  var R = { ok: true, gl: B3.gl, cam: { get m() { return B3.cam.VP; }, get eye() { return B3.cam.eye; } } }, IA = B3.gl.getExtension('ANGLE_instanced_arrays');
  CH3D.init(R);
  var Q = [], LK = null, H3 = 0, TRK = {};
  function height() { if (H3) return H3; var L = CH3D.clip('Idle', 0), M = CH3D.fk(L, {}), hd = CH3D.pt(M[CH3D.node('Head')], [0, 0, 0]); H3 = hd[1] * 1.42; return H3; }   // the top of the droplet sits about 0.42 of his head height above the head joint
  var add0 = B3.add; B3.add = function (name, x, y, z, yaw, o) { if (name === 'c_cumhead' && CH3D.ok()) { var m = B3.MODELS[name]; Q.push({ x: x, y: y + (m ? m.bot : 0) * ((o && o.sc) || 1) * B3.UNIT, z: z, yaw: yaw, o: o || {}, ht: m ? (m.top - Math.min(0, m.bot)) * ((o && o.sc) || 1) * B3.UNIT : 40 }); return true; } return add0.apply(this, arguments); };
  var fr0 = B3.frame; B3.frame = function (o) { var r = fr0.apply(this, arguments); LK = o.look; if (r && Q.length) { try { drawQ(); } catch (e) { console.warn(e); } } Q.length = 0; return r; };
  /* the character select picture: made again with V3 once he has loaded */
  var PIC = null, poll = setInterval(function () { if (!CH3D.ok() || !B3.ready() || typeof iconURL !== 'function' || typeof ENV === 'undefined') return; clearInterval(poll);
    try { PIC = B3.portrait('c_cumhead', { w: 96, h: 112, look: { sky: B3.hex('#140809'), fog: [3000, 4000], sun: ENV.castle.look.sun, sunCol: [0.6, 0.55, 0.5], amb: [0.5, 0.45, 0.5], rim: 0.8 } }); } catch (e) {}
    var iu = iconURL; iconURL = function (n, sc) { if (n === 'p3_cumhead' && PIC) return PIC; return iu.apply(this, arguments); }; }, 250);
  function drawQ() { var gl = B3.gl; if (IA) for (var i = 0; i < 16; i++) IA.vertexAttribDivisorANGLE(i, 0);
    LK = LK || { sky: [0, 0, 0], fog: [1e4, 2e4] }; CH3D.scene = null; CH3D.fogK = [LK.sky, LK.fog];
    Q.forEach(function (q, n) { var o = q.o, am = o.am === undefined ? 0 : o.am, key = n, tr = TRK[key] || (TRK[key] = { rn: 0 }), L;
      tr.rn += ((am > 0.6 ? 1 : 0) - tr.rn) * 0.1;
      L = am > 0.13 ? CH3D.walk(o.ph || 0, 0.46, tr.rn) : CH3D.clip('Idle', KIT.t, true);   // his own walk and run, or standing
      var k = q.ht / height(), sx = (o.sx || 1), sy = (o.sy || 1), yaw = q.yaw || 0, tilt = o.tilt || 0;
      var M = CH3D.mul(CH3D.trs([q.x, q.y, q.z], CH3D.qaa([0, 1, 0], yaw), [1, 1, 1]), CH3D.mul(CH3D.trs([0, 0, 0], CH3D.qaa([1, 0, 0], -tilt), [1, 1, 1]), CH3D.trs([0, 0, 0], [0, 0, 0, 1], [k * sx, k * sy, k * sx])));
      var sun = LK.sun || [-0.4, 0.8, 0.45], sc2 = LK.sunCol || [1, 1, 1], amb = LK.amb || [0.35, 0.33, 0.33];
      CH3D.draw(L, {}, M, { amb: amb, sunD: sun, sunC: sc2, flash: o.fl ? [o.fl * 0.45, o.fl * 0.08, o.fl * 0.08] : null, alpha: o.a !== undefined && o.a < 0.99 ? o.a : undefined }); }); }
})();
/* ==== ch3d end ==== */
"""
if '/* ==== ch3d begin ==== */' not in s:
    a = 'get W() { return W; }, get H() { return H; } };\n})();\n'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('spermabonk ch3d in')
