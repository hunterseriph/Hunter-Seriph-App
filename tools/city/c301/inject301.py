"""Update 301 for Cum City Nights: run after c297/inject297.py.
His asks: the wanted level fits the chapter. Chapter one keeps the police and the army. Dead Loads: a zombie wanted level,
hordes that overrun you and zombie bosses. Rise of the Machines: robots, drones and big drones firing lasers. Blumhead's
Plan: a mix of all of them. The wanted stars change to match. And the drones in Rise of the Machines are real now: they
can be shot down (they had no collision and reacted to nothing). Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
# the old drones were only scenery: the real ones below take their place
rep("var n = CH() === 'robot' ? 4 : 0;", "var n = 0; /* update 301: the drones are real now (c301) */")
JS = r"""
/* ==== c301 begin ==== */
/* update 301 (his asks): the wanted level fits the chapter, the stars change to match, and drones you can shoot down */
(function () {
  function TH() { var c = G.chapter; return c === 'zombie' || c === 'robot' || c === 'blum' ? c : null; }
  function noLaw() { var t = TH(); return t === 'zombie' || t === 'robot'; }   // Blumhead's Plan keeps the police and army in the mix

  /* ---- no police or army in Dead Loads or Rise of the Machines: the chapter's own hunters come instead ---- */
  var sc0 = spawnCop; spawnCop = function () { if (noLaw()) return; return sc0.apply(this, arguments); };
  var sh0 = spawnCopHeli; spawnCopHeli = function () { if (noLaw()) return; return sh0.apply(this, arguments); };
  var sa0 = spawnArmy; spawnArmy = function () { if (noLaw()) return; return sa0.apply(this, arguments); };

  /* ---- how many of each come for you, by stars [0..5] ---- */
  var WANT = {
    zombie: { zombie: [0, 6, 10, 15, 22, 30], zboss: [0, 0, 0, 1, 2, 3] },
    robot: { robot: [0, 3, 5, 7, 9, 12], drone: [0, 1, 2, 3, 4, 6], big: [0, 0, 0, 1, 1, 2] },
    blum: { zombie: [0, 2, 4, 6, 8, 10], robot: [0, 1, 2, 3, 4, 5], goon: [0, 2, 3, 4, 5, 6], drone: [0, 0, 1, 1, 2, 3], big: [0, 0, 0, 0, 1, 1], zboss: [0, 0, 0, 0, 0, 1] } };
  var SAY = { zombie: ['THE DEAD ARE COMING', 'THE HORDE IS COMING'], robot: ['THE MACHINES ARE HUNTING YOU', 'THE MACHINES WANT YOU DEAD'], blum: ['BLUMHEAD SENDS EVERYTHING', 'BLUMHEAD SENDS EVERYTHING'] };
  var said = 0;
  function hunters(kind) { return PEDS.filter(function (p) { return p.hunt301 === kind && !p.dead; }); }
  function spawnHunter(kind) { var r = spawnPoint(26, 55); if (!r) return; var side = Math.random() < 0.5 ? 1 : -1, pt = edgeAt(r.E, r.s, Math.random() < 0.5, side * (r.E.w / 2 + 2.0)); if (isWaterK(kAt(pt.x, pt.z))) return;
    var k2 = kind === 'zboss' ? 'zombie' : kind, p = makePed({ x: pt.x, z: pt.z, a: Math.atan2(P.x - pt.x, P.z - pt.z), kind: k2, rig: rigFor(k2), hostile: true, hp: kind === 'zboss' ? 700 : k2 === 'robot' ? 80 : k2 === 'zombie' ? 60 : 50, keep: 1 });
    p.hunt301 = kind; p.state = 'fight'; if (kind === 'zboss') { p.sc = 1.95; p.boss301 = 1; p.big = 0; } if (k2 === 'robot') p.big = SV.wanted >= 4 && Math.random() < 0.35 ? 1 : 0, p.big && (p.sc = 1.7, p.hp = 260); return p; }

  /* ---- drones: small ones fire laser bolts, big ones charge up and fire a beam. They can be shot down ---- */
  var DR = [], BOLTS = [];
  function newDrone(big, patrol) { var a = Math.random() * 6.28, rr = patrol ? 30 + Math.random() * 40 : 55 + Math.random() * 25, x = P.x + Math.sin(a) * rr, z = P.z + Math.cos(a) * rr;
    var d = { x: x, z: z, y: groundY(x, z) + (big ? 18 : 12), vx: 0, vz: 0, vy: 0, a: 0, big: big ? 1 : 0, hp: big ? 300 : 30, patrol: patrol ? 1 : 0, cool: 1 + Math.random() * 2, ch: 0, ph: Math.random() * 6, cx: P.x, cz: P.z, r: rr, sp: 0.15 + Math.random() * 0.15, h: 16 + Math.random() * 10, fall: 0 }; DR.push(d); return d; }
  window.DRONES301 = DR;
  function sees(d) { var tg = P.state === 'car' && P.veh ? P.veh : P, dd = Math.hypot(tg.x - d.x, tg.z - d.z); if (G.interior || dd > (d.big ? 70 : 55)) return false; return rayBlock(d.x, d.y - 0.4, d.z, tg.x, (tg.y || 0) + 1.2, tg.z) >= 0.98; }
  function wrecked(d) { if (d.fall) return; d.fall = 1; d.vy = 2; d.spin = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 4); sfx.play('hit'); addFx({ k: 'spark', x: d.x, y: d.y, z: d.z, life: 0.3 });
    if (TH() === 'robot' && SV.wanted < 1) { SV.heat = Math.max(SV.heat || 0, HEATLV[1]); SV.wanted = 1; G.lostT = 0; sfx.play('alarm'); } }   /* shooting down their drone gets the machines after you */
  function hurtDrone(d, dmg) { if (d.fall) return; d.hp -= dmg; d.hitT = 0.12; if (d.hp <= 0) wrecked(d); }
  window.HURTDRONE301 = hurtDrone;
  /* bullets: the drones are on the line of fire like anyone else */
  var rh0 = rayHit; rayHit = function (o, d, maxT, who) { var best = rh0.apply(this, arguments), bt = best ? best.t : maxT, hit = null;
    DR.forEach(function (q) { if (q.fall) return; var rad = q.big ? 2.6 : 1.1, ox = q.x - o[0], oy = q.y - o[1], oz = q.z - o[2], t = ox * d[0] + oy * d[1] + oz * d[2]; if (t <= 0 || t >= bt) return; var px = o[0] + d[0] * t - q.x, py = o[1] + d[1] * t - q.y, pz = o[2] + d[2] * t - q.z; if (px * px + py * py + pz * pz < rad * rad) { bt = t; hit = q; } });
    if (!hit) return best; if (who && who !== P && who.kind === 'robot') return best;   // robots don't shoot their own
    if (!(R3.cam && o === R3.cam.eye)) { var W0 = window.__shootW || WPN[(who && who.wpn) || 'pistol'] || { dmg: 12 }; hurtDrone(hit, (W0.dmg || 12) * (W0.pellets ? 0.6 : 1)); }
    return { drone: hit, t: bt }; };

  function boltAt(x, y, z, tx, ty, tz, sp, dmg) { var dx = tx - x, dy = ty - y, dz = tz - z, l = Math.hypot(dx, dy, dz) || 1; BOLTS.push({ x: x, y: y, z: z, vx: dx / l * sp, vy: dy / l * sp, vz: dz / l * sp, life: 2.2, dmg: dmg }); sfx.play('zap'); }
  function stepDrones(dt) {
    var th = TH(), W = SV.wanted || 0, hunt = th && W > 0 && !G.interior, wantPatrol = th === 'robot' && !hunt ? 4 : 0;
    var want = th && WANT[th] ? WANT[th] : {}, nS = hunt ? (want.drone || [])[W] || 0 : 0, nB = hunt ? (want.big || [])[W] || 0 : 0;
    var live = DR.filter(function (d) { return !d.fall; }), hs = live.filter(function (d) { return !d.patrol && !d.big; }).length, hb = live.filter(function (d) { return !d.patrol && d.big; }).length, pt = live.filter(function (d) { return d.patrol; }).length;
    if (!G.interior) { if (pt < wantPatrol) newDrone(0, 1); if (hs < nS && Math.random() < dt * 0.6) newDrone(0, 0); if (hb < nB && Math.random() < dt * 0.25) newDrone(1, 0); }
    var dronesHere = th === 'robot' || (hunt && (nS || nB)); if (!dronesHere) DR.forEach(function (d) { if (!d.fall) d.gone = 1; });
    if (!hunt && th === 'robot') { var keepN = 0; DR.forEach(function (d) { if (d.fall || d.gone) return; if (!d.patrol) { d.patrol = 1; d.cx = d.x; d.cz = d.z; d.r = 30 + Math.random() * 40; d.h = 16 + Math.random() * 10; d.ph = Math.random() * 6; d.sp = 0.15 + Math.random() * 0.15; } if (d.big || ++keepN > 4) d.gone = 1; }); }   // the hunt is over: back to patrolling, the extra ones fly off
    var tg = P.state === 'car' && P.veh ? P.veh : P;
    DR.forEach(function (d) { d.hitT = Math.max(0, (d.hitT || 0) - dt);
      if (d.fall) { d.vy -= 20 * dt; d.y += d.vy * dt; d.x += d.vx * dt; d.z += d.vz * dt; d.a += d.spin * dt; var gy = standY(d.x, d.z, d.y); if (d.y <= gy + 0.3) { d.gone = 1; boom(d.x, gy + 0.3, d.z, d.big ? 7 : 3.5, P); } return; }
      if (Math.hypot(d.x - P.x, d.z - P.z) > 200) { if (d.patrol) { var a0 = Math.random() * 6.28; d.cx = P.x + Math.sin(a0) * 60; d.cz = P.z + Math.cos(a0) * 60; } else { d.gone = 1; return; } }
      if (d.patrol && hunt && th === 'robot') d.patrol = 0;   // wanted: the patrol drones join the hunt
      var tx, tz, ty;
      if (d.patrol) { var a2 = G.t * d.sp + d.ph; tx = d.cx + Math.sin(a2) * d.r; tz = d.cz + Math.cos(a2) * d.r; ty = groundY(tx, tz) + d.h + Math.sin(G.t * 1.3 + d.ph) * 1.2; }
      else { var dx = d.x - tg.x, dz = d.z - tg.z, dd = Math.hypot(dx, dz) || 1, keep = d.big ? 24 : 15, ang = Math.atan2(dx, dz) + dt * 0.3; tx = tg.x + Math.sin(ang) * keep; tz = tg.z + Math.cos(ang) * keep; ty = groundY(tg.x, tg.z) + (d.big ? 15 : 9) + Math.sin(G.t * 1.7 + d.ph) * 1.0; }
      var sp = d.patrol ? 6 : d.big ? 7 : 13, mx = tx - d.x, mz = tz - d.z, ml = Math.hypot(mx, mz);
      d.vx += ((ml > 0.5 ? mx / ml * Math.min(sp, ml * 2) : 0) - d.vx) * Math.min(1, dt * 2); d.vz += ((ml > 0.5 ? mz / ml * Math.min(sp, ml * 2) : 0) - d.vz) * Math.min(1, dt * 2);
      d.x += d.vx * dt; d.z += d.vz * dt; d.y += (ty - d.y) * Math.min(1, dt * 1.5);
      var fy = d.patrol ? Math.atan2(d.vx, d.vz) : Math.atan2(tg.x - d.x, tg.z - d.z); d.a += angDiff(d.a, fy) * Math.min(1, dt * 4);
      FX.forEach(function (f) { if (f.k === 'rocket' && f.life > 0 && Math.hypot(f.x - d.x, f.y - d.y, f.z - d.z) < (d.big ? 3.5 : 2)) { f.life = 0; boom(f.x, f.y, f.z, 4, f.by); hurtDrone(d, 500); } });
      if (d.patrol || !hunt || G.cut || P.state === 'dead') { d.ch = 0; return; }
      var see = sees(d); if (see) G.lostT = 0; d.cool -= dt;
      if (!d.big) { if (see && d.cool <= 0) { d.cool = 1.2 + Math.random() * 0.8; var lead = 0.25; boltAt(d.x, d.y - 0.3, d.z, tg.x + (tg.vx || 0) * lead + rnd(-0.6, 0.6), (tg.y || 0) + 1.1, tg.z + (tg.vz || 0) * lead + rnd(-0.6, 0.6), 38, 7); } }
      else { if (d.ch > 0) { d.ch -= dt; d.aimx = tg.x; d.aimy = (tg.y || 0) + 1.1; d.aimz = tg.z; if (d.ch <= 0) fireBeam(d); } else if (see && d.cool <= 0) { d.cool = 3.6 + Math.random(); d.ch = 1.1; d.aimx = tg.x; d.aimy = (tg.y || 0) + 1.1; d.aimz = tg.z; sfx.play('charge'); } } });
    for (var i = DR.length - 1; i >= 0; i--) if (DR[i].gone) DR.splice(i, 1);
    BOLTS.forEach(function (b) { b.life -= dt; var nx = b.x + b.vx * dt, ny = b.y + b.vy * dt, nz = b.z + b.vz * dt;
      if (rayBlock(b.x, b.y, b.z, nx, ny, nz) < 0.999) { b.life = 0; addFx({ k: 'spark', x: nx, y: ny, z: nz, life: 0.25 }); return; }
      b.x = nx; b.y = ny; b.z = nz;
      if (P.state === 'foot' && Math.hypot(P.x - b.x, P.z - b.z) < 0.8 && b.y > P.y && b.y < P.y + 2) { b.life = 0; hurtPlayer(b.dmg, null); return; }
      if (P.state === 'car' && P.veh && Math.hypot(P.veh.x - b.x, P.veh.z - b.z) < P.veh.t.len * 0.5 && b.y < P.veh.y + P.veh.t.hgt + 0.5) { b.life = 0; hurtVeh(P.veh, b.dmg * 0.7, null); } });
    BOLTS = BOLTS.filter(function (b) { return b.life > 0; }); }
  var BEAMS = [];
  function fireBeam(d) { var sx = d.x, sy = d.y - 0.6, sz = d.z, dx = d.aimx - sx, dy = d.aimy - sy, dz = d.aimz - sz, l = Math.hypot(dx, dy, dz) || 1, R = 90, wt = rayBlock(sx, sy, sz, sx + dx / l * R, sy + dy / l * R, sz + dz / l * R), len = R * wt;
    var ex = sx + dx / l * len, ey = sy + dy / l * len, ez = sz + dz / l * len; BEAMS.push({ a: [sx, sy, sz], b: [ex, ey, ez], life: 0.5 }); sfx.play('boom'); d.cool = 3.6 + Math.random();
    function near(px, py, pz) { var vx = px - sx, vy = py - sy, vz = pz - sz, t = clamp((vx * dx + vy * dy + vz * dz) / (l * l), 0, len / l), qx = sx + dx * t - px, qy = sy + dy * t - py, qz = sz + dz * t - pz; return Math.hypot(qx, qy, qz); }
    if (P.state === 'foot' && near(P.x, P.y + 1, P.z) < 1.3) hurtPlayer(24, null);
    if (P.state === 'car' && P.veh && near(P.veh.x, P.veh.y + 1, P.veh.z) < P.veh.t.wid) hurtVeh(P.veh, 30, null);
    addFx({ k: 'spark', x: ex, y: ey, z: ez, life: 0.4 }); G.dynLights = G.dynLights || []; G.dynLights.push({ x: ex, y: ey + 1, z: ez, r: 12, c: [1, 0.1, 0.1], k: 2.2, life: 0.3 }); }

  /* ---- the chapter's hunters, kept topped up while you're wanted ---- */
  var sw0 = stepWanted; stepWanted = function (dt) {
    var th = TH(), W = SV.wanted || 0;
    if (noLaw()) G.army = 1;   // no "the army is coming" in these chapters
    if (th && W > 0 && !G.interior) {
      var want = WANT[th]; if (!said) { said = 1; bigText(SAY[th][W >= 4 ? 1 : 0], null, th === 'zombie' ? '#8fd14f' : th === 'robot' ? '#4fd2ff' : '#c75cff', 2.5); }
      ['zombie', 'robot', 'goon', 'zboss'].forEach(function (k) { var n = (want[k] || [])[W] || 0; if (!n) return; var have = hunters(k).filter(function (p) { return Math.hypot(p.x - P.x, p.z - P.z) < 130; }).length; if (have < n && Math.random() < dt * (k === 'zboss' ? 0.2 : k === 'zombie' ? 3 : 1.2)) spawnHunter(k); });
      PEDS.forEach(function (p) { if (p.hunt301 && !p.dead && !p.inVeh && !(p.downT > 0)) { var tg = P.state === 'car' && P.veh ? P.veh : P, dx = tg.x - p.x, dz = tg.z - p.z, dd = Math.hypot(dx, dz) || 1; if (dd < 40) G.lostT = 0; if (dd > 160) { p.keep = 0; return; }
        if (dd > 42) { var spd = p.kind === 'zombie' ? 2.2 + (dayLight(G.time) < 0.3 ? 1.8 : 0) : p.kind === 'robot' ? 2.6 : 4.2, nx = p.x + dx / dd * spd * dt, nz = p.z + dz / dd * spd * dt, c = collide(nx, nz, 0.3, p.y, 1.7); nx += c.x; nz += c.z; if (!isWaterK(kAt(nx, nz))) { p.x = nx; p.z = nz; } p.a = Math.atan2(dx, dz); p.y = standY(p.x, p.z, p.y + 0.5); p.state = 'fight'; p.sp = spd; p.ph += dt * spd * 2.4; } } });   // out of the game's own chase range they still head for you
    } else if (!W) { said = 0; PEDS.forEach(function (p) { if (p.hunt301) { p.keep = 0; p.hunt301 = 0; } }); }
    var r = sw0.apply(this, arguments); try { stepDrones(dt); } catch (e) { if (!stepWanted.w301) { stepWanted.w301 = 1; console.warn('c301 drones', e); } } return r; };
  /* zombie bosses hit hard */
  var hp0 = hurtPlayer; hurtPlayer = function (dmg, by) { if (by && by.boss301) dmg *= 2.6; return hp0.call(this, dmg, by); };

  /* ---- drawing the drones, their bolts and beams ---- */
  var DM = null, BOX = null;
  function meshes() { if (DM) return; DM = new R3.Mesh(); boxC(DM, -0.45, -0.12, -0.45, 0.45, 0.18, 0.45, '#2a2a30'); boxC(DM, -1.1, 0.02, -0.08, 1.1, 0.1, 0.08, '#3a3a40'); boxC(DM, -0.08, 0.02, -1.1, 0.08, 0.1, 1.1, '#3a3a40'); [[1.1, 0], [-1.1, 0], [0, 1.1], [0, -1.1]].forEach(function (q) { ell(DM, q[0], 0.14, q[1], 0.45, 0.03, 0.45, '#5a5a60', 10, 2); }); DM.upload();
    DM.eye = new R3.Mesh(); ell(DM.eye, 0, -0.14, 0.3, 0.16, 0.1, 0.12, '#ff2630', 8, 4); DM.eye.upload();
    DM.cone = new R3.Mesh(); tub(DM.cone, [0, 0, 0], [0, 1, 0], 0.01, 0.13, '#ffffff', 14); DM.cone.upload();
    BOX = new R3.Mesh(); boxC(BOX, -0.5, -0.5, 0, 0.5, 0.5, 1, '#ffffff'); BOX.upload(); }
  function seg(a, b, w) { var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz) || 1, zx = dx / l, zy = dy / l, zz = dz / l, ux = Math.abs(zy) > 0.9 ? 1 : 0, uy = Math.abs(zy) > 0.9 ? 0 : 1;
    var xx = uy * zz - 0 * zy, xy = 0 * zx - ux * zz, xz = ux * zy - uy * zx, xl = Math.hypot(xx, xy, xz) || 1; xx /= xl; xy /= xl; xz /= xl; var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return [xx * w, xy * w, xz * w, 0, yx * w, yy * w, yz * w, 0, zx * l, zy * l, zz * l, 0, a[0], a[1], a[2], 1]; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if ((!DR.length && !BOLTS.length && !BEAMS.length) || G.interior) return; try { meshes(); var T = G.t;
    DR.forEach(function (d, i) { var sc = d.big ? 2.6 : 1, til = d.fall ? 0.6 : 0.1 + Math.min(0.25, Math.hypot(d.vx, d.vz) * 0.02), fl = d.hitT > 0 ? [1, 1, 1] : null;
      R3.draw(DM, ATT, { m: MD(d.x, d.y, d.z, d.a, til, d.fall ? Math.sin(T * 9) * 0.5 : 0, sc), flash: fl });
      R3.draw(DM.eye, ATT, { m: MD(d.x, d.y, d.z, d.a, til, 0, sc), lit: false, tint: d.ch > 0 ? [2, 0.4, 0.4] : [1.4, 0.3, 0.3] });
      if (d.patrol && !d.fall) { var sw = Math.sin(T * 0.9 + i * 2) * 0.35; R3.draw(DM.cone, ATT, { m: MD(d.x, d.y - 0.2, d.z, d.a, Math.PI + sw, 0, (d.y - groundY(d.x, d.z)) + 3), lit: false, add: 1, alpha: 0.18, tint: [1, 0.9, 0.85] }); }
      if (d.ch > 0) R3.draw(BOX, ATT, { m: seg([d.x, d.y - 0.6 * sc, d.z], [d.aimx, d.aimy, d.aimz], 0.05), lit: false, add: 1, alpha: 0.5, tint: [1, 0.1, 0.1] });   // the big drone's aiming line before it fires
      if (d.big && d.ch > 0) { G.dynLights = G.dynLights || []; G.dynLights.push({ x: d.x, y: d.y - 1, z: d.z, r: 8, c: [1, 0.1, 0.1], k: 1.6 * (1.2 - d.ch), life: 0.02 }); } });
    BOLTS.forEach(function (b) { var l = Math.hypot(b.vx, b.vy, b.vz) || 1, t = 0.9; R3.draw(BOX, ATT, { m: seg([b.x - b.vx / l * t, b.y - b.vy / l * t, b.z - b.vz / l * t], [b.x, b.y, b.z], 0.09), lit: false, add: 1, tint: [1.6, 0.15, 0.2] }); });
    BEAMS.forEach(function (bm) { bm.life -= 1 / 60; R3.draw(BOX, ATT, { m: seg(bm.a, bm.b, 0.35 * Math.max(0.1, bm.life * 2)), lit: false, add: 1, tint: [1.8, 0.2, 0.2] }); R3.draw(BOX, ATT, { m: seg(bm.a, bm.b, 0.12), lit: false, add: 1, tint: [1.6, 1.4, 1.4] }); });
    BEAMS = BEAMS.filter(function (bm) { return bm.life > 0; }); } catch (e) {} };

  /* ---- the wanted stars fit the chapter: skulls for the dead, gears for the machines, goo drops for Blumhead ---- */
  var st0 = star; star = function (ctx, cx, cy, r, col) { var th = TH(); if (!th || (col !== '#ffe36a' && col !== '#6a5a5c')) return st0.apply(this, arguments); var on = col === '#ffe36a';
    var c = on ? (th === 'zombie' ? '#8fd14f' : th === 'robot' ? '#4fd2ff' : '#c75cff') : col; ctx.fillStyle = c; ctx.beginPath();
    if (th === 'zombie') { ctx.arc(cx, cy - r * 0.15, r * 0.82, 0, 6.283); ctx.fill(); ctx.fillRect(cx - r * 0.45, cy + r * 0.3, r * 0.9, r * 0.6); ctx.fillStyle = 'rgba(10,6,8,0.9)'; ctx.beginPath(); ctx.arc(cx - r * 0.32, cy - r * 0.15, r * 0.22, 0, 6.283); ctx.arc(cx + r * 0.32, cy - r * 0.15, r * 0.22, 0, 6.283); ctx.fill(); ctx.fillRect(cx - r * 0.06, cy + r * 0.35, r * 0.12, r * 0.5); }
    else if (th === 'robot') { for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(10,6,8,0.9)'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.32, 0, 6.283); ctx.fill(); }
    else { ctx.moveTo(cx, cy - r * 1.05); ctx.bezierCurveTo(cx + r * 0.2, cy - r * 0.5, cx + r * 0.85, cy - r * 0.05, cx + r * 0.75, cy + r * 0.4); ctx.arc(cx, cy + r * 0.32, r * 0.75, 0.1, Math.PI - 0.1); ctx.bezierCurveTo(cx - r * 0.85, cy - r * 0.05, cx - r * 0.2, cy - r * 0.5, cx, cy - r * 1.05); ctx.fill(); } };
})();
/* ==== c301 end ==== */
"""
if '/* ==== c301 begin ==== */' not in s:
    a = '/* ==== c297 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c301 in')
