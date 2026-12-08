/* ---------- update 253: traffic goes round things in the road (his playtest: "people on the road need to recognise when
   there is an obstacle and drive around it on the road when another car isn't coming from the other way")
   - A car held up behind something that is not going anywhere (a parked or abandoned car, a wreck, your car left in
     the road, a broken down van, a roadblock or another chapter decoration standing in the lane) waits a moment, looks
     down the other side of the road, and when nothing is coming the other way and there is room before the next
     junction, it pulls out, passes it and pulls back in. If a car turns up coming the other way while it is still pulling
     out, it gets back in and waits. It never overtakes a queue of moving or waiting traffic, and never at a junction.
   - The traffic now also sees the chapter decorations and wrecks standing in the road (it used to drive through them)
     and stops for them, or goes round them as above. ---------- */
(function () {
  function fwdLat(v, x, z) { var f = [Math.sin(v.a), Math.cos(v.a)], dx = x - v.x, dz = z - v.z; return [dx * f[0] + dz * f[1], dx * f[1] - dz * f[0]]; }
  function fake(O) { var w = O.wid || Math.min(3.2, Math.max(0.8, O.ext * 0.9)), l = O.len || Math.max(0.8, O.ext); return { fake253: 1, O: O, x: O.x, z: O.z, a: O.a || 0, y: O.y0, sp: 0, vx: 0, vz: 0, parked: 1, dead: false, t: { wid: w, len: l, cls: 'prop', hgt: 1 } }; }
  function stationary(o) { if (!o) return false; if (o.fake253) return true; if (o.ai && !o.ai.phys) return false; return Math.abs(o.sp || 0) < 0.4; }
  function oncomingClear(v, A, E, from, to, lane, blk) { // nothing moving or standing in the other lane from here to past the obstacle (and a good way beyond for anything coming)
    var pts = []; for (var s = from; s <= to + 0.01; s += Math.max(4, (to - from) / 8)) pts.push(edgeAt(E, Math.min(E.len, s), A.back, lane));
    for (var i = 0; i < VEH.length; i++) { var o = VEH[i]; if (o === v || o === blk || (o.dead && o.t.cls === 'heli')) continue; if (Math.abs(o.x - v.x) > 110 || Math.abs(o.z - v.z) > 110) continue;
      var moving = Math.abs(o.sp || (o.ai && o.ai.sp) || 0) > 0.5, reach = moving ? 2.6 + Math.abs(o.sp || (o.ai && o.ai.sp) || 0) * 0.4 : 2.1;
      for (var k = 0; k < pts.length; k++) { if (Math.hypot(o.x - pts[k].x, o.z - pts[k].z) < reach + (o.t.wid || 2) * 0.5) return false; } }
    if (P && P.state === 'foot') for (var k2 = 0; k2 < pts.length; k2++) if (Math.hypot(P.x - pts[k2].x, P.z - pts[k2].z) < 2.2) return false;
    for (var j = 0; j < PEDS.length; j++) { var p = PEDS[j]; if (p.inVeh || p.dead || p.inside || Math.abs(p.x - v.x) > 60 || Math.abs(p.z - v.z) > 60) continue; for (var k3 = 0; k3 < pts.length; k3++) if (Math.hypot(p.x - pts[k3].x, p.z - pts[k3].z) < 1.8) return false; }
    var obs = window.ROADNEAR253 ? ROADNEAR253(v.x, v.z, 70) : []; for (var q = 0; q < obs.length; q++) { if (blk && blk.O === obs[q]) continue; for (var k4 = 0; k4 < pts.length; k4++) if (Math.hypot(obs[q].x - pts[k4].x, obs[q].z - pts[k4].z) < 2.2) return false; }
    return true; }
  var rs = railStep; railStep = function (v, dt) { var A = v.ai, added = 0;
    // the decorations in the road go in the list of things it can see, for this car only
    var obs = window.ROADNEAR253 ? ROADNEAR253(v.x, v.z, 40) : []; for (var i = 0; i < obs.length; i++) { if (A && A.ovt && A.ovt.blk && A.ovt.blk.O === obs[i]) continue; VEH.push(fake(obs[i])); added++; }
    var lane0 = A ? A.lane : 0; if (A && A.ovt) { A.lane = A.ovt.lane0 + (A.ovt.lane1 - A.ovt.lane0) * A.ovt.k; }
    try { rs.apply(this, arguments); } finally { if (added) VEH.splice(VEH.length - added, added); }
    if (!A || A.phys || !v.driver) return;
    try {
      if (A.ovt) { var O = A.ovt, fl = O.blk ? fwdLat(v, O.blk.x, O.blk.z) : [-99, 0], past = fl[0] < -((O.blk && O.blk.t ? O.blk.t.len : 4) / 2 + v.t.len / 2 + 2.5);
        var kr = Math.min(0.9, 0.32 * (Math.max(0, A.sp) + 1.5) / Math.max(1, Math.abs(O.lane1 - O.lane0))); /* update 254: it eases out at the speed a car can steer, not sideways */
        if (O.ph === 'out') { O.k = Math.min(1, O.k + dt * kr); if (!oncomingClear(v, A, A.E, A.s, A.s + 26, O.lane1, O.blk) && !past && O.k < 0.7) O.ph = 'in'; else if (O.k >= 1) O.ph = 'pass'; }
        if (O.ph === 'pass' && (past || A.turn)) O.ph = 'in';
        if (O.ph === 'in') { O.k = Math.max(0, O.k - dt * kr); if (O.k <= 0) { A.lane = O.lane0; A.ovt = null; return; } }
        A.lane = O.lane0 + (O.lane1 - O.lane0) * O.k; var dk = (O.ph === 'out' ? kr : O.ph === 'in' ? -kr : 0) * (O.lane1 - O.lane0), tg = edgeAt(A.E, A.s, A.back, A.lane), side = [Math.cos(v.a), -Math.sin(v.a)], pl = (edgeAt(A.E, A.s, A.back, A.lane + 1).x - tg.x) * side[0] + (edgeAt(A.E, A.s, A.back, A.lane + 1).z - tg.z) * side[1]; /* which way a bigger lane number moves the car */
        v.a += clamp(Math.atan2(dk * (pl >= 0 ? 1 : -1), Math.max(1.5, A.sp)), -0.35, 0.35);
        if (A.sp < 4 && O.ph !== 'in') A.sp = Math.min(A.want || 8, A.sp + dt * 3); return; }
      var b = A.blk; if (A.turn || !b || !(A.why === 'parked' || A.why === 'carStopped') || !stationary(b) || A.sp > 4 || fwdLat(v, b.x, b.z)[0] > 16) { A.ovW = 0; return; }
      A.ovW = (A.ovW || 0) + dt; if (A.ovW < 1.0) return; A.ovW = 0.5;
      var E = A.E; if (!E || E.track || E.off || E.w < 7) return; var nd = railEndNode(A), endS = E.len - railCut(E, nd), fb = fwdLat(v, b.x, b.z)[0], bl = b.t ? b.t.len : 4, need = A.s + fb + bl / 2 + v.t.len + 9;
      if (fb < 0 || fb > 18) { A.ovWhy = 'fb ' + fb.toFixed(1); return; } if (need > endS) { A.ovWhy = 'room ' + need.toFixed(0) + '>' + endS.toFixed(0); return; }
      var lane1 = -A.lane; if (!oncomingClear(v, A, E, A.s - 3, need + 22, lane1, b)) { A.ovWhy = 'oncoming'; return; } A.ovWhy = 'go';
      A.ovt = { blk: b, lane0: A.lane, lane1: lane1, k: 0, ph: 'out' }; A.ghost = 0; } catch (e) {} };
})();
