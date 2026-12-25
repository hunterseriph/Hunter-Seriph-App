/* ---------- update 320, fixes.js ---------- */
/* ---- his ask: "when inside a building if theres zombies or robots about they just crowd round the front door and you end up dying as soon as you
   leave, they need to lose agro when youre inside". Go in anywhere and everything that was after you loses you: they stand about for a moment, then
   wander off down the street. When you come out there is nobody at the door, and nobody knows it is you until you are close, they have had a good look
   at you, or you hit one of them. In Dead Loads and Rise of the Machines, where they are the wanted level, the stars go quickly while you are in too. ---- */
(function () {
  var MON = { zombie: 1, robot: 1, goon: 1 }, SAFE = 27, D = null, inT = 0, L0 = [];
  function guest() { return typeof NET !== 'undefined' && NET && NET.role === 'guest' || G.guest; }
  function after(p) { return !p.dead && !p.inVeh && !p.inside && !p.cop && !p.ctl && (p.hostile || p.angry || p.hunt301) && (MON[p.kind] || p.gang || p.angry || p.hostile); }
  function free(p) { if (p.ctl === wander) p.ctl = null; p.lost320 = null; var i = L0.indexOf(p); if (i >= 0) L0.splice(i, 1); }
  function lose(p) { p.lost320 = { t: 0.6 + Math.random() * 2.2, go: 0, a: p.a || 0, hp: p.hp, wake: 1e9, seen: 0 }; p.ctl = wander; p.hunt = null; p.tgt = null; if (L0.indexOf(p) < 0) L0.push(p); }
  /* out in the street again: do they know it is you */
  function notices(p, Q, dt) { if (p.hp < Q.hp - 0.01) return true; var tg = P.state === 'car' && P.veh ? P.veh : P, d = Math.hypot(tg.x - p.x, tg.z - p.z); if (P.state === 'dead') return false; if (d < 7) return true; if (d > 30 || G.t < Q.wake) return false;
    if (rayBlock(p.x, p.y + 1.5, p.z, tg.x, (tg.y || 0) + 1.2, tg.z) < 0.98) { Q.seen = Math.max(0, Q.seen - dt); return false; } Q.seen += dt * (d < 14 ? 2 : d < 22 ? 1 : 0.5); return Q.seen > 1.6; }
  function wander(p, dt) { var Q = p.lost320; if (!Q) { p.ctl = null; return; } if (!G.interior && notices(p, Q, dt)) { free(p); return; }
    p.state = 'walk'; p.atkT = Math.max(0, (p.atkT || 0) - dt); var far = !D || dist2(p.x, p.z, D.x, D.z) > 42 * 42; Q.t -= dt;
    if (Q.t <= 0) { Q.t = 1.6 + Math.random() * 3.4; Q.go = Math.random() < (far ? 0.55 : 0.94); Q.a = far ? p.a + (Math.random() - 0.5) * 2.6 : Math.atan2(p.x - D.x, p.z - D.z) + (Math.random() - 0.5) * 1.3; }
    var sp = Q.go ? (p.kind === 'zombie' ? 1.15 : p.kind === 'robot' ? 1.7 : 1.5) * (far ? 0.8 : 1.15) : 0; p.vx += (Math.sin(Q.a) * sp - p.vx) * Math.min(1, dt * 5); p.vz += (Math.cos(Q.a) * sp - p.vz) * Math.min(1, dt * 5);
    var nx = p.x + p.vx * dt, nz = p.z + p.vz * dt, c = collide(nx, nz, 0.3, p.y, 1.7); if (c.hit) { Q.a += (p.id > 0.5 ? 1 : -1) * 2.2 * dt * 3; Q.t = Math.max(Q.t, 0.7); } nx += c.x; nz += c.z; if (!isWaterK(kAt(nx, nz))) { p.x = nx; p.z = nz; } else Q.a += Math.PI * 0.8;
    var v = Math.hypot(p.vx, p.vz); if (v > 0.25) p.a += clamp(angDiff(p.a, Math.atan2(p.vx, p.vz)) * Math.min(1, dt * 6), -4 * dt, 4 * dt); p.y = standY(p.x, p.z, p.y + 0.5); p.sp = v; p.ph += dt * v * 2.4; }
  /* nobody is left standing at the door: whoever is still near goes round the corner, or goes */
  function clearDoor() { var gone = []; PEDS.forEach(function (p) { if (p.inside || p.inVeh || p.dead || p.cop || !(p.lost320 || after(p))) return; if (p.ctl && p.ctl !== wander) return; if (!p.lost320) lose(p); p.lost320.wake = G.t + 5 + Math.random() * 4; p.lost320.seen = 0; p.lost320.hp = p.hp;
      if (dist2(p.x, p.z, P.x, P.z) > SAFE * SAFE) return; var a0 = Math.atan2(p.x - P.x, p.z - P.z), k, a, r, x, z, y; for (k = 0; k < 40; k++) { a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.35; r = SAFE + 4 + Math.random() * 16; x = P.x + Math.sin(a) * r; z = P.z + Math.cos(a) * r; if (isWaterK(kAt(x, z)) || kAt(x, z) === K_ROAD) continue; y = standY(x, z, groundY(x, z) + 1); if (Math.abs(y - P.y) > 7 || collide(x, z, 0.45, y, 1.7).hit) continue; p.x = x; p.z = z; p.y = y; p.vx = p.vz = 0; return; }
      if (!p.mission && !p.keep) gone.push(p); else if (p.hunt301) gone.push(p); }); if (gone.length) PEDS = PEDS.filter(function (p) { return gone.indexOf(p) < 0; }); }
  var ls = leaveShop; leaveShop = function () { var r = ls.apply(this, arguments); try { if (!G.interior && P && !guest()) clearDoor(); } catch (e) { console.warn('door320', e); } D = P && !G.interior ? { x: P.x, z: P.z } : D; inT = 0; return r; };
  var sp = stepPeds; stepPeds = function (dt) { if (G.interior && P && !guest() && G.interior.exitX !== undefined) { if (!inT) { D = { x: G.interior.exitX, z: G.interior.exitZ }; } inT += dt; PEDS.forEach(function (p) { if (after(p) && dist2(p.x, p.z, D.x, D.z) < 120 * 120) lose(p); }); } else if (inT) inT = 0;
    if (L0.length) L0 = L0.filter(function (p) { return p.lost320 && !p.dead && PEDS.indexOf(p) >= 0; }); return sp.apply(this, arguments); };
  /* where they are the wanted level, it goes as they lose you */
  var sw = stepWanted; stepWanted = function (dt) { if (G.interior && SV.wanted > 0 && (G.chapter === 'zombie' || G.chapter === 'robot')) G.lostT = (G.lostT || 0) + dt * 3.5; return sw.apply(this, arguments); };
  window.AGRO320 = { lost: function () { return L0; }, clear: clearDoor, lose: lose, free: free };
})();
