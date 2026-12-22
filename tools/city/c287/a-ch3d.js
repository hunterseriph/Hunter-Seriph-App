/* ---------- update 287 (his ask: "put him in all the 3d games ... this is now the permanent 3d model for cumhead") ----------
   Cumhead is drawn with his V3 model (ch3d.js, ../assets/cumhead-v3.glb) wherever the game draws him: on foot (his own
   Idle, Walk and Run, played at the speed he moves), aiming (only the arm from the pose), fighting, sitting, driving
   (his hands reach the wheel and the bars, his fingers close round them), riding, in the passenger seat, in cutscenes.
   Guns and anything he holds sit in his real right or left hand. In first person his head is hidden as before.
   If his model cannot load (an old phone without enough graphics memory for it) the old Cumhead is drawn instead. */
if (window.CH3D && R3.ok) {
  CH3D.init(R3);
  window.CHRIG = function (rig, x, y, z, yaw, P, o) { o = o || {}; if (!CH3D.ok()) return null; var o2 = {}; for (var k in o) o2[k] = o[k]; if (o.head) o2.hideHead = 1;
    var PL = window.P; if (PL && (PL.veh || PL.passV) && Math.hypot(x - PL.x, z - PL.z) < 4) o2.full = 1;   // update 290: in a car he's sat, whatever the speed
    /* update 292 (his ask: in a jump only the jump, no walk or run under it): off the ground on foot for more than a moment */
    if (PL && PL.state === 'foot' && Math.hypot(x - PL.x, z - PL.z) < 1.5) { var tn = (window.performance || Date).now(); if (PL.ground || PL.swim || PL.ragT > 0 || G.seat) PL.air292 = 0; else if (!PL.air292) PL.air292 = tn; if (PL.air292 && tn - PL.air292 > 120) o2.air = 1; if (PL.lock280) o2.strafe = 1; /* update 314 */ }
    var out = CH3D.rig(rig, x, y, z, yaw, P, o2, { MD: MD, MM: MM, pose0: pose0, ground: G.interior ? null : function (gx, gz, gy) { return standY(gx, gz, gy); } });   // update 293: feet on what's under them if (!out) return null;
    var fl = o.flash, tint = o.tint, al = o.alpha, rim = window.RIMK === undefined ? 1 : RIMK;
    if (o.held && out.hand) R3.draw(o.held, ATT, { m: MM(out.hand, MD(0, 0, 0, 0, o.heldP || 0, 0)), flash: fl, tint: tint, alpha: al, warp: 0, rim: rim });
    if (o.heldL && out.handL) R3.draw(o.heldL, ATT, { m: out.handL, flash: fl, tint: tint, alpha: al, warp: 0, rim: rim });
    if (!o.noShadow) R3.draw(RIGS.shadow, ATT, { m: MD(x, 0, z, 0, 0, 0, 1.1 * (o.sc || 1)), soft: 1, lit: false, alpha: 0.85, warp: 0 });
    return out; };
}
