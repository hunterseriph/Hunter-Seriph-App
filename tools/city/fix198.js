/* ---------- update 198: fixes from his playthrough ----------
   - benches: after you had been hit once you could never sit again (the hurt timer never ran down, and sitting stands
     you straight back up while you are hurt), so you were put down in front of the bench. The timer runs down now.
   - houses: the FOR SALE sign goes once the house is yours; LIFT WEIGHTS froze the game (it shared its state with the
     monorail lifts); saving inside a room kept the room's own position, so the next start put you in the sea. A save
     made inside now keeps the door you came in by, and a start in the sea or inside a wall goes to the start spot.
   - boats: a mission boat is put in the water by the pier, not on the road, and anything you collect from a boat
     floats in open water, clear of the shore.
   - small vehicles (skateboard, BMX, scooter) from Cum City Insurance are dropped off beside you by a courier instead
     of being "driven" to you (a skateboard never arrived). ---------- */
(function () {
  /* the hurt timer runs down */
  var sc = stepCamera; stepCamera = function (dt) { if (P && P.hurtT > 0) P.hurtT = Math.max(0, P.hurtT - dt); return sc.apply(this, arguments); };

  /* a save inside a room keeps the door outside */
  var ps = persist; persist = function () { var r = ps.apply(this, arguments); var I = G.interior; if (I && P && !G.guest && I.exitX !== undefined) { SV.pos = [I.exitX, I.exitZ, I.exitA || 0]; KIT.save('ccn-save', SV); } return r; };

  /* a house you have bought loses its FOR SALE sign straight away */
  var nH = -1, ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); var n = SV.houses ? SV.houses.length : 0; if (nH >= 0 && n !== nH && window.CH196) { CH196.reset(); if (P) updateChunks(P.x, P.z, 400); } nH = n; return r; };

  /* open water: a spot where the water goes out at least `clear` metres every way */
  function openWater(x, z, clear) { for (var a = 0; a < 8; a++) { var k = kAt(x + Math.sin(a * 0.785) * clear, z + Math.cos(a * 0.785) * clear); if (!isWaterK(k)) return false; } return isWaterK(kAt(x, z)); }
  window.nearestWater = function (x, z, clear, maxR) { clear = clear || 6; maxR = maxR || 220;
    for (var r = 0; r <= maxR; r += 3) { var n = Math.max(1, Math.round(r / 3) * 4); for (var i = 0; i < n; i++) { var a = i / n * 6.2832, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r; if (openWater(px, pz, clear)) {
      // face out to sea: towards the side with the most water
      var best = 0, ba = 0; for (var q = 0; q < 8; q++) { var aa = q * 0.785, w = 0; for (var d = 6; d <= 30; d += 6) if (isWaterK(kAt(px + Math.sin(aa) * d, pz + Math.cos(aa) * d))) w++; if (w > best) { best = w; ba = aa; } }
      return { x: px, z: pz, a: ba }; } } } return null; };
  function isBoat(type) { return VT[type] && VT[type].cls === 'boat'; }
  var si = stepInit; stepInit = function (s) { var n0 = PICKUPS.length, r = si.apply(this, arguments);
    if (s && s.t === 'getin' && isBoat(s.type) && MS && MS.st && MS.st.v) { var v = MS.st.v, c = placeOf(s.at) || v, w = nearestWater(c.x, c.z, 5, 260); if (w) { v.x = w.x; v.z = w.z; v.a = w.a; v.y = WATERY; v.vx = v.vz = 0; v.sp = 0; v.vy = 0; } }
    if (s && s.t === 'collect' && s.water) { var c0 = placeOf(s.around), got = [];
      for (var i = n0; i < PICKUPS.length; i++) { var q = PICKUPS[i]; if (!q.mission) continue; var spot = null;
        for (var t = 0; t < 400 && !spot; t++) { var a = Math.random() * 6.2832, rr = (s.spread || 150) * (0.35 + 0.9 * t / 400) * (0.6 + Math.random() * 0.6), x = c0.x + Math.sin(a) * rr, z = c0.z + Math.cos(a) * rr;
          if (openWater(x, z, 7) && kAt(x, z) !== K_CREAM && got.every(function (g) { return Math.hypot(g.x - x, g.z - z) > 30; })) spot = { x: x, z: z }; }
        if (!spot) spot = nearestWater(q.x, q.z, 7, 400); if (spot) { q.x = spot.x; q.z = spot.z; got.push(spot); } q.y = WATERY + 0.35; q.water = 1; } }
    return r; };
  var spk = stepPickups; stepPickups = function (dt) { if (P && P.state === 'car' && P.veh && isBoat(P.veh.type)) PICKUPS = PICKUPS.filter(function (q) { if (q.water && Math.hypot(P.veh.x - q.x, P.veh.z - q.z) < 5.5) { takePickup(q); return false; } return true; }); return spk.apply(this, arguments); };

  /* small things from the insurance: a courier drops them off beside you */
  function small(type) { var t = VT[type]; return t && (t.cls === 'board' || t.cls === 'bike' && t.top < 30 || type === 'scooter' || type === 'bmx' || type === 'skate'); }
  var sp = stepPhone; stepPhone = function (dt) { var S = PHONE;
    if (S && S.k === 'insure' && S.st === 'call' && S.t + dt > 7.6 && SV.cars[SV.insSlot] && small(SV.cars[SV.insSlot].type) && P) {
      var type = SV.cars[SV.insSlot].type, a = P.a, x = P.x + Math.sin(a) * 2.2, z = P.z + Math.cos(a) * 2.2; if (collide(x, z, 0.4, groundY(x, z), 1).hit) { x = P.x - Math.sin(a) * 2.2; z = P.z - Math.cos(a) * 2.2; }
      var v = makeVeh(type, x, z, a, { owned: 1 }); v.keep = 1; v.y = groundY(x, z); insureFit(v, SV.insSlot); S.st = 'done'; G.sub = null; toast('A courier drops your ' + VT[type].n + ' off. It is right here.'); sfx.play('select'); return; }
    return sp.apply(this, arguments); };
})();
/* ---- update 198 (his ask: "the traffic seems to go through each other and the police are just going through other
   cars"): cars never sit inside each other. A car on its lane that runs into another stops behind it; police, mission
   and loose cars are pushed apart and lose their speed into the car they hit. ---- */
(function () {
  function rail(v) { return v.ai && !v.ai.cop && !v.ai.race && !v.ai.manual && !v.ai.phys && v.driver; }
  function sep(dt) { if (!P) return; var L = [];
    for (var i = 0; i < VEH.length; i++) { var v = VEH[i], c = v.t && v.t.cls; if (!v.t || c === 'heli' || c === 'plane' || c === 'boat' || v.air || v.sunk) continue; if (Math.abs(v.x - P.x) > 180 || Math.abs(v.z - P.z) > 180) continue; L.push(v); }
    for (var a = 0; a < L.length; a++) for (var b = a + 1; b < L.length; b++) { var A = L[a], B = L[b]; if (Math.abs(A.x - B.x) > 7 || Math.abs(A.z - B.z) > 7) continue; if (A === P.veh || B === P.veh) continue; if (Math.abs((A.y || 0) - (B.y || 0)) > 2.5) continue;
      var hb = obbHit(A, B); if (!hb) continue; var ra = rail(A), rb = rail(B);
      if (ra && (B.x - A.x) * Math.sin(A.a) + (B.z - A.z) * Math.cos(A.a) > 0) { A.ai.sp = 0; A.ai.ghost = 0; }
      if (rb && (A.x - B.x) * Math.sin(B.a) + (A.z - B.z) * Math.cos(B.a) > 0) { B.ai.sp = 0; B.ai.ghost = 0; }
      var wa = ra ? 0 : 1, wb = rb ? 0 : 1; if (!wa && !wb) continue; var k = hb.d / (wa + wb);
      A.x -= hb.nx * k * wa; A.z -= hb.nz * k * wa; B.x += hb.nx * k * wb; B.z += hb.nz * k * wb;
      var rel = ((A.vx || 0) - (B.vx || 0)) * hb.nx + ((A.vz || 0) - (B.vz || 0)) * hb.nz;
      if (rel > 0) { if (wa) { A.vx -= hb.nx * rel * 0.6; A.vz -= hb.nz * rel * 0.6; A.sp *= 0.7; } if (wb) { B.vx = (B.vx || 0) + hb.nx * rel * 0.4; B.vz = (B.vz || 0) + hb.nz * rel * 0.4; B.sp = (B.sp || 0) * 0.7; }
        if (rel > 6) { if (B.ai && rail(B)) { B.ai.phys = 1; } if (A.ai && rail(A)) { A.ai.phys = 1; } if (G.t > (A.crashT || 0) && dist2(A.x, A.z, P.x, P.z) < 50 * 50) { A.crashT = G.t + 1.2; sfx.play('crash'); } hurtVeh(A, rel * 0.8, null); hurtVeh(B, rel * 0.8, null); } } } }
  var st = stepTraffic; stepTraffic = function (dt) { var r = st.apply(this, arguments); sep(dt); return r; };
})();
/* ---- update 198, missions:
   - anything at the Ejaculand gate is met just outside the turnstiles, on the road (the marker was inside the park
     where a car can't get to it).
   - when someone joins you, it is the one you were just talking to who comes along (a copy used to appear beside
     them), and every job that says you are taking someone ("Get TB to the gig", "the limo with T", "Amy and the
     chilli") has them riding with you.
   - Sir Johnathan is not standing behind Greebo while Greebo says he has been taken (or while Harold is looking for him).
   - boats: by every pier, jetty and boatyard there is a boat to take, waiting in the water. ---- */
(function () {
  var pl = placeOf; placeOf = function (sp) { if (sp === 'poi:gate') { var g = POIS.filter(function (q) { return q.k === 'gate'; })[0]; if (g) return { x: g.x, z: g.z - 12 }; } return pl.apply(this, arguments); };

  var ma = makeAlly; makeAlly = function (who) {
    var ex = PEDS.filter(function (p) { return p.cutWho === who && !p.dead && !p.ally; }).sort(function (a, b) { return dist2(a.x, a.z, P.x, P.z) - dist2(b.x, b.z, P.x, P.z); });
    if (!ex.length || dist2(ex[0].x, ex[0].z, P.x, P.z) > 40 * 40) return ma.apply(this, arguments);
    var p = ex[0]; ex.slice(1).forEach(function (q) { var i = PEDS.indexOf(q); if (i >= 0) PEDS.splice(i, 1); });
    p.state = 'idle'; p.keep = 1; p.mission = 1; p.hp = 400; p.god = 1; p.ally = 1; p.wpn = 'pistol'; p.ctl = allyCtl; p.leaveT = 99; G.ally = p; if (MS && MS.spawned.indexOf(p) < 0) MS.spawned.push(p); return p; };

  /* who a step says is coming with you */
  var NAMES = null; function names() { if (NAMES) return NAMES; NAMES = []; Object.keys(CAST).forEach(function (k) { if (k === 'cumhead' || k === 'blumhead') return; NAMES.push([CAST[k].name, k]); });
    NAMES.push(['TB', 'tb'], ['T', 't'], ['the sheriff', 'lab'], ['Elden', 'elden'], ['Uncle Beeb', 'beeb'], ['Beeb', 'beeb'], ['Natty', 'natty'], ['Judgement', 'judge'], ['Pulsar', 'pulsar']); NAMES.sort(function (a, b) { return b[0].length - a[0].length; }); return NAMES; }
  function riderOf(s) { var m = s && s.msg; if (!m || typeof m !== 'string') return null; if (!(s.t === 'go' || s.t === 'deliver' || s.t === 'getin')) return null; var L = names();
    for (var i = 0; i < L.length; i++) { var n = L[i][0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp('^(Get|Drive|Take) ' + n + '( and [a-z ]+)? (to|home|back)\\b').test(m) || new RegExp('\\bwith ' + n + '\\.?$').test(m) || new RegExp('^Drive ' + n + ' ').test(m)) return L[i][1]; } return null; }
  var si = stepInit; stepInit = function (s) { var r = si.apply(this, arguments);
    try { var who = riderOf(s); if (who && G.mission && !(G.ally && G.ally.who === who && !G.ally.dead)) { if (G.ally) endAlly(); makeAlly(who); } } catch (e) {}
    return r; };

  /* Sir Johnathan has really gone */
  var sm = startMission; startMission = function (m) { var r = sm.apply(this, arguments); if (G.mission === m && (m.id === 'greebo2' || m.id === 'harold1')) G.catGone = 1; return r; };
  var ns = nextStep; nextStep = function () { var r = ns.apply(this, arguments); if (G.mission && G.mission.id === 'harold1' && MS && MS.i >= 3) G.catGone = 0; return r; };

  /* a boat at every pier */
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments);
    POIS.forEach(function (p) { if (p.k !== 'boats' && p.k !== 'jetty' && p.k !== 'pierend') return; G.uses.push({ x: p.x, z: p.z, r: 5, label: 'TAKE A BOAT', icon: 'B', fn: function () {
      var w = nearestWater(p.x, p.z, 5, 120); if (!w) { toast('No open water here.'); return; } var v = VEH.filter(function (o) { return o.pierBoat === p && !o.dead; })[0];
      if (!v) { v = makeVeh(Math.random() < 0.7 ? 'speedboat' : 'dinghy', w.x, w.z, w.a, {}); v.pierBoat = p; v.keep = 1; } v.x = w.x; v.z = w.z; v.a = w.a; v.y = WATERY; v.sp = 0; v.vx = v.vz = 0;
      SV.way = [w.x, w.z]; toast('A boat is waiting in the water. Swim out or walk the jetty.'); sfx.play('select'); } }); });
    return r; };
})();
/* ---- update 198 (his ask: "his pills need to effect you more, the heavy wavyness needs to come back and you also need
   to hallucinate lots of different things, the effect needs to be on for the entirety of every TB mission"):
   - the picture itself melts: the finished frame is pushed about by moving noise (heavy, rolling waves), the colours
     cycle, it doubles up now and then, and it flips negative for a beat. It is done to the finished picture, so the
     layers of the world never come apart (the old 3D wobble did that).
   - things that are not there: giant eyeballs watching you from the sky, giant pills tumbling past, flying fish, giant
     mushrooms sprouting by the road, a sky serpent, ghostly jellyfish, TB standing in the road ahead (gone when you get
     close), and people in the street turning into TB. More of them the harder you are tripping.
   - every TB job, start to finish, you are on his pills. ---- */
(function () {
  var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.position = 'absolute';
  svg.innerHTML = '<filter id="tbtrip" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence id="tbturb" type="fractalNoise" baseFrequency="0.01 0.02" numOctaves="2" seed="3" result="n"/><feDisplacementMap id="tbdisp" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
  (document.body || document.documentElement).appendChild(svg); var TURB = svg.querySelector('#tbturb'), DISP = svg.querySelector('#tbdisp'), cv = null, lastF = '';
  function tbJob() { var m = G.mission; return !!(m && m.who === 'tb'); }
  var sd = stepDrugs; stepDrugs = function (dt) { if (tbJob()) G.pilled = Math.max(G.pilled || 0, 0.9); sd.apply(this, arguments); var pl = G.pilled || 0; if (pl > 0.05) { if (pl > 0.5 && Math.sin(G.t * 0.9) > 0.985) G.fxNeg = 0.9; } stepHallu(dt, pl); };
  var df = drawFun; drawFun = function () { df.apply(this, arguments); if (!cv) cv = document.getElementById('gl'); if (!cv) return; var pl = G.mode === 'play' ? (G.pilled || 0) : 0, f = '';
    if (pl > 0.05) { var t = G.t || 0; TURB.setAttribute('baseFrequency', (0.006 + 0.004 * Math.sin(t * 0.37)).toFixed(4) + ' ' + (0.012 + 0.008 * Math.sin(t * 0.29 + 1)).toFixed(4)); TURB.setAttribute('seed', String(Math.floor(t * 2.5) % 50));
      DISP.setAttribute('scale', (pl * (34 + 16 * Math.sin(t * 1.3))).toFixed(1)); var dbl = Math.sin(t * 0.43) > 0.6 ? ' drop-shadow(' + (Math.sin(t * 2) * 14 * pl).toFixed(1) + 'px ' + (Math.cos(t * 1.7) * 6 * pl).toFixed(1) + 'px 0 rgba(255,60,200,0.55))' : '';
      f = 'url(#tbtrip) hue-rotate(' + ((t * 40 * pl) % 360).toFixed(0) + 'deg) saturate(' + (1 + pl * 0.4).toFixed(2) + ')' + dbl; }
    if (f !== lastF) { cv.style.filter = f; lastF = f; } };

  /* ---- the hallucinations ---- */
  var M = {}, H = [];
  function mesh(k) { if (M[k]) return M[k]; var m = new R3.Mesh();
    if (k === 'eye') { ell(m, 0, 0, 0, 1, 1, 1, '#f4f0e8', 14, 10); ell(m, 0, 0, 0.86, 0.48, 0.48, 0.2, '#2a8a3a', 12, 6); ell(m, 0, 0, 0.98, 0.22, 0.22, 0.1, '#050505', 10, 5); for (var v = 0; v < 6; v++) { var a = v * 1.05; tub(m, [Math.sin(a) * 0.5, Math.cos(a) * 0.5, 0.8], [Math.sin(a) * 0.95, Math.cos(a) * 0.95, 0.2], 0.03, 0.02, '#c4121c', 4); } }
    else if (k === 'pill') { tub(m, [0, 0, -0.9], [0, 0, 0], 0.55, 0.55, '#ff2b6a', 12); tub(m, [0, 0, 0], [0, 0, 0.9], 0.55, 0.55, '#f4f0e8', 12); ell(m, 0, 0, -0.9, 0.55, 0.55, 0.55, '#ff2b6a', 12, 6); ell(m, 0, 0, 0.9, 0.55, 0.55, 0.55, '#f4f0e8', 12, 6); }
    else if (k === 'fish') { ell(m, 0, 0, 0, 0.35, 0.45, 1, '#4adfff', 10, 6); tub(m, [0, 0, -0.9], [0, 0, -1.5], 0.25, 0.02, '#ff7ab0', 6); ell(m, 0.22, 0.15, 0.65, 0.09, 0.09, 0.09, '#050505', 6, 4); ell(m, -0.22, 0.15, 0.65, 0.09, 0.09, 0.09, '#050505', 6, 4); boxC(m, -0.9, -0.02, -0.2, 0.9, 0.02, 0.3, '#ffe36a'); }
    else if (k === 'shroom') { tub(m, [0, 0, 0], [0, 2.2, 0], 0.45, 0.35, '#f1e7d0', 10); ell(m, 0, 2.3, 0, 1.6, 0.9, 1.6, '#c4121c', 14, 7); for (var d = 0; d < 9; d++) { var a2 = d * 0.7, r2 = 0.6 + (d % 3) * 0.3; ell(m, Math.sin(a2) * r2, 2.75 + (d % 2) * 0.1, Math.cos(a2) * r2, 0.18, 0.08, 0.18, '#f4f0e8', 6, 3); } }
    else if (k === 'seg') { ell(m, 0, 0, 0, 1, 1, 1, '#7a2aff', 10, 6); ell(m, 0, 0.7, 0, 0.3, 0.5, 0.3, '#ffe36a', 6, 4); }
    else if (k === 'shead') { ell(m, 0, 0, 0, 1.4, 1.2, 1.6, '#7a2aff', 12, 8); ell(m, 0.6, 0.5, 1.2, 0.3, 0.3, 0.3, '#ffe36a', 8, 5); ell(m, -0.6, 0.5, 1.2, 0.3, 0.3, 0.3, '#ffe36a', 8, 5); boxC(m, -0.8, -0.4, 1.3, 0.8, -0.2, 1.62, '#c4121c'); }
    else if (k === 'jelly') { ell(m, 0, 0, 0, 1.4, 0.9, 1.4, '#ff7ab0', 14, 7); for (var j = 0; j < 8; j++) { var a3 = j * 0.785; tub(m, [Math.sin(a3) * 0.9, -0.3, Math.cos(a3) * 0.9], [Math.sin(a3) * 1.1, -3.2, Math.cos(a3) * 1.1], 0.08, 0.02, '#ff7ab0', 4); } }
    M[k] = m.upload(); return M[k]; }
  var KINDS = ['eye', 'pill', 'fish', 'shroom', 'serpent', 'jelly', 'tb', 'eye', 'pill', 'fish', 'tb'];
  function spawn(pl) { var k = pick(KINDS), a = (CAM.yaw !== undefined ? CAM.yaw : P.a) + rnd(-0.9, 0.9), d = rnd(14, 38), x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d, gy = groundY(x, z);
    var h = { k: k, x: x, z: z, y: gy, t: 0, life: rnd(7, 14), a: rnd(0, 6.28), ph: rnd(0, 6.28), sc: 1 };
    if (k === 'eye') { h.y = gy + rnd(8, 16); h.sc = rnd(2.5, 5); }
    else if (k === 'pill') { h.y = gy + rnd(4, 12); h.sc = rnd(1.5, 3); h.vx = rnd(-6, 6); h.vz = rnd(-6, 6); }
    else if (k === 'fish') { h.y = gy + rnd(2, 6); h.n = 3 + Math.floor(Math.random() * 4); }
    else if (k === 'shroom') { h.sc = rnd(1.2, 3); var r = nearestRoad(x, z, 30); if (r) { h.x = r.x + r.dz * (r.E.w / 2 + 3); h.z = r.z - r.dx * (r.E.w / 2 + 3); h.y = groundY(h.x, h.z); } }
    else if (k === 'serpent') { h.y = gy + rnd(18, 30); h.life = 16; }
    else if (k === 'jelly') { h.y = gy + rnd(4, 9); h.sc = rnd(1, 2); }
    else if (k === 'tb') { var r2 = nearestRoad(P.x + Math.sin(a) * 25, P.z + Math.cos(a) * 25, 40); if (r2) { h.x = r2.x; h.z = r2.z; } h.y = groundY(h.x, h.z); h.n = Math.random() < 0.3 ? 3 : 1; }
    H.push(h); }
  function stepHallu(dt, pl) { if (!P || G.interior || G.mode !== 'play') { H.length = 0; return; }
    if (pl > 0.35) { G.halT = (G.halT || 0) - dt; if (G.halT <= 0 && H.length < 4 + pl * 8) { G.halT = rnd(0.8, 3.2) / pl; spawn(pl); } }
    H = H.filter(function (h) { h.t += dt; h.ph += dt; if (h.vx) { h.x += h.vx * dt; h.z += h.vz * dt; }
      if (h.k === 'tb' && Math.hypot(h.x - P.x, h.z - P.z) < 6) h.life = Math.min(h.life, h.t + 0.25);
      return h.t < h.life && pl > 0.05; }); }
  window.HALLU198 = function () { return H; };
  function fade(h) { return Math.min(1, h.t / 0.8, (h.life - h.t) / 0.8); }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (!H.length || G.interior) return;
    H.forEach(function (h) { var f = fade(h); if (f <= 0) return; var s = h.sc * (0.2 + 0.8 * f);
      if (h.k === 'eye') { var la = Math.atan2(P.x - h.x, P.z - h.z), lp = -Math.atan2(P.y + 1.5 - h.y, Math.hypot(P.x - h.x, P.z - h.z)); R3.draw(mesh('eye'), ATT, { m: MD(h.x, h.y + Math.sin(h.ph) * 0.5, h.z, la, lp, 0, s), lit: false }); }
      else if (h.k === 'pill') R3.draw(mesh('pill'), ATT, { m: MD(h.x, h.y + Math.sin(h.ph * 2) * 1.5, h.z, h.ph * 1.3, h.ph * 2.1, h.ph * 0.7, s), lit: false });
      else if (h.k === 'fish') for (var i = 0; i < h.n; i++) { var q = h.ph * 1.4 + i * 0.9, r = 5 + i * 0.8, fx = h.x + Math.sin(q) * r, fz = h.z + Math.cos(q) * r; R3.draw(mesh('fish'), ATT, { m: MD(fx, h.y + Math.sin(q * 2 + i) * 1.2, fz, q + Math.PI / 2, Math.sin(q * 2) * 0.3, Math.sin(q * 6) * 0.3, 0.9 * f), lit: false }); }
      else if (h.k === 'shroom') { var g = Math.min(1, h.t / 1.6) * f; R3.draw(mesh('shroom'), ATT, { m: MD(h.x, h.y, h.z, h.a, Math.sin(h.ph * 1.7) * 0.08, Math.cos(h.ph * 1.3) * 0.08, h.sc * g * (1 + 0.08 * Math.sin(h.ph * 3))) }); }
      else if (h.k === 'serpent') { for (var n = 0; n < 22; n++) { var u = h.ph * 0.9 - n * 0.32, sx = h.x + Math.sin(u * 0.6) * 30 + Math.cos(h.a) * n * 2.2, sz = h.z + Math.cos(u * 0.5) * 30 + Math.sin(h.a) * n * 2.2, sy = h.y + Math.sin(u * 1.7) * 5; R3.draw(mesh(n === 0 ? 'shead' : 'seg'), ATT, { m: MD(sx, sy, sz, u * 0.6 + h.a, 0, 0, (n === 0 ? 1.6 : 1.7 - n * 0.05) * f), lit: false }); } }
      else if (h.k === 'jelly') R3.draw(mesh('jelly'), ATT, { m: MD(h.x + Math.sin(h.ph * 0.4) * 3, h.y + Math.sin(h.ph * 1.1) * 1.2, h.z, h.ph * 0.3, 0, 0, s * (1 + 0.12 * Math.sin(h.ph * 2.4))), lit: false, alpha: 0.55 * f, add: 1 });
      else if (h.k === 'tb' && RIGS.tb) for (var c = 0; c < h.n; c++) { var Q = pose0(); poseWalk(Q, h.ph * 6 + c, 1); Q.sh[0] = [2.6 + Math.sin(h.ph * 8) * 0.4, 0.3, 0]; Q.sh[1] = [2.6 + Math.cos(h.ph * 8) * 0.4, -0.3, 0]; var ox = (c - (h.n - 1) / 2) * 1.6; drawPerson(RIGS.tb, h.x + ox, h.y, h.z, Math.atan2(P.x - h.x, P.z - h.z), Q, {}); }
    }); };
  /* the people in the street are TB, now and then */
  var dp = drawPerson; drawPerson = function (rig, x, y, z, yaw, Q, o) { var pl = G.pilled || 0; if (pl > 0.45 && RIGS.tb && rig && rig !== RIGS.cumhead && rig !== RIGS.tb && !G.interior) { var hsh = (Math.floor(x * 0.37) * 31 + Math.floor(z * 0.29) * 17 + Math.floor((G.t || 0) / 5)) % 7; if (hsh === 0) rig = RIGS.tb; } return dp.call(this, rig, x, y, z, yaw, Q, o); };
})();
/* ---- update 198 (his ask: "the fishing minigame doesnt work"): it cancelled itself straight away (the same press that
   cast the line counted as "stop", and the stick you walked up with reeled it straight back in), and the rod and float
   were never drawn (the mesh was never uploaded). Now: cast, wait for the float to bob, press A to hook it, then reel
   it in: hold A to reel, let go to give it line. Keep the tension in the green: too slack and it slips the hook, too
   tight and the line snaps. Bigger fish fight harder. ---- */
(function () {
  startFishing = function (p) { G.fish = { p: p, st: 'cast', t: 0, wait: rnd(3, 8), held: 1 }; P.a = p.end.a; P.x = p.end.x; P.z = p.end.z; sfx.play('swing'); toast('Cast out. When the float bobs, press A to hook it.'); };
  function pickFish() { var r = Math.random(); return r < 0.04 ? FISHES[7] : r < 0.12 ? FISHES[5] : r < 0.18 ? FISHES[6] : FISHES[Math.floor(Math.random() * 5)]; }
  stepFishing = function (dt) { var F = G.fish; if (!F) return; F.t += dt; P.vx = P.vz = 0; var st = KIT.stick(0), mag = Math.hypot(st.x, st.y), A = KIT.held('a') || KIT.held('x');
    if (F.held) { if (mag < 0.3 && !KIT.held('y')) F.held = 0; return; } // let go of what you walked up with first
    if (KIT.pressed('y') || (mag > 0.7 && F.st === 'cast')) { G.fish = null; toast('You reel in.'); return; }
    if (F.st === 'cast' && F.t > F.wait) { F.st = 'bite'; F.t = 0; sfx.play('alarm'); }
    else if (F.st === 'bite') { if (KIT.pressed('a') || KIT.pressed('x')) { var f = pickFish(); F.st = 'reel'; F.t = 0; F.f = f; F.power = Math.min(1, f[1] / 9); F.ten = 0.5; F.got = 0; F.fx = 0; F.fv = 0; sfx.play('hit'); }
      else if (F.t > 1.1) { toast('It got away.'); G.fish = { p: F.p, st: 'cast', t: 0, wait: rnd(4, 9) }; } }
    else if (F.st === 'reel') { var pw = F.power; F.fv += (Math.sin(F.t * (1.3 + pw * 2.2)) * (0.6 + pw) + (Math.random() - 0.5) * pw * 2.2) * dt * 3; F.fv *= 0.92; F.fx += F.fv * dt; // the fish pulls
      F.ten += ((A ? 0.55 : -0.42) + F.fv * 0.35 + pw * 0.12) * dt; F.ten = Math.max(-0.05, Math.min(1.05, F.ten));
      var ok = F.ten > 0.25 && F.ten < 0.8; F.got += (ok ? (A ? 0.16 : 0.07) : -0.04) * dt * (1.15 - pw * 0.55); F.got = Math.max(0, F.got); if (A && G.t % 0.2 < dt) sfx.play('tick');
      if (F.ten >= 1) { toast('SNAP. The line broke.'); sfx.play('lose'); G.fish = { p: F.p, st: 'cast', t: 0, wait: rnd(4, 9) }; return; }
      if (F.ten <= 0) { toast('Too slack. It slipped the hook.'); G.fish = { p: F.p, st: 'cast', t: 0, wait: rnd(4, 9) }; return; }
      if (F.got >= 1) { var f2 = F.f, kg = Math.round((f2[1] * (0.5 + Math.random())) * 10) / 10; money(f2[2]); SV.fish = (SV.fish || 0) + 1; if (kg > (SV.fishBest || 0) && f2[2] > 0) SV.fishBest = kg; bigText(f2[0].toUpperCase(), kg + ' kg' + (f2[2] ? ' · sold for $' + f2[2] : ''), '#4adfff', 3); sfx.play(f2[2] ? 'coin' : 'lose'); G.fish = { p: F.p, st: 'cast', t: 0, wait: rnd(4, 9) }; persist(); } } };
  drawFishing = function () { var F = G.fish; if (!F) return; var a = F.p.end.a, sway = F.st === 'reel' ? Math.sin(F.t * 7) * 0.6 * (F.ten || 0) : 0, d = F.st === 'reel' ? 9 - 6 * Math.min(1, F.got) : 9, bx = P.x + Math.sin(a + sway * 0.1) * d, bz = P.z + Math.cos(a + sway * 0.1) * d,
      by = WATERY + 0.1 + (F.st === 'bite' ? -0.25 + Math.sin(G.t * 30) * 0.08 : F.st === 'reel' ? -0.15 + Math.sin(G.t * 18) * 0.12 : Math.sin(G.t * 2) * 0.05), hx = P.x + Math.sin(a) * 0.5, hz = P.z + Math.cos(a) * 0.5, bend = F.st === 'reel' ? (F.ten || 0) * 0.9 : 0, tip = [P.x + Math.sin(a) * (3.2 - bend), P.y + 2.6 - bend * 1.2, P.z + Math.cos(a) * (3.2 - bend)];
    var m = new R3.Mesh(); tub(m, [hx, P.y + 1.1, hz], tip, 0.03, 0.012, '#3a2a1a', 5); tub(m, tip, [bx, by + 0.15, bz], 0.006, 0.006, '#f1e7d0', 3); ell(m, bx, by + 0.15, bz, 0.09, 0.12, 0.09, '#c4121c', 6, 4); ell(m, bx, by + 0.27, bz, 0.05, 0.05, 0.05, '#f1e7d0', 5, 3);
    var up = m.upload(); R3.draw(up, ATT); if (up.free) up.free(); if (F.st === 'bite' || F.st === 'reel') for (var k = 0; k < 2; k++) addFx({ k: 'drop', x: bx + rnd(-0.3, 0.3), y: by + 0.2, z: bz + rnd(-0.3, 0.3), vx: rnd(-1, 1), vy: rnd(1.5, 3), vz: rnd(-1, 1), life: 0.6 }); };
  var dh = drawHud; drawHud = function () { dh.apply(this, arguments); var F = G.fish; if (!F || F.st !== 'reel' || G.mode !== 'play') return; var c = KIT.ctx, W = KIT.W, H = KIT.H, w = Math.min(220, W * 0.6), x = W / 2 - w / 2, y = H * 0.7 - 30;
    c.fillStyle = 'rgba(7,4,5,0.85)'; c.fillRect(x - 6, y - 16, w + 12, 44); c.fillStyle = '#3a1a1c'; c.fillRect(x, y, w, 10); c.fillStyle = '#2a6a3a'; c.fillRect(x + w * 0.25, y, w * 0.55, 10); c.fillStyle = '#ffe36a'; c.fillRect(x + w * Math.max(0, Math.min(1, F.ten)) - 2, y - 3, 4, 16);
    c.fillStyle = '#12040a'; c.fillRect(x, y + 16, w, 5); c.fillStyle = '#4adfff'; c.fillRect(x, y + 16, w * Math.min(1, F.got), 5);
    tx('REEL IT IN: HOLD A, LET GO TO GIVE LINE', W / 2 - tw2('REEL IT IN: HOLD A, LET GO TO GIVE LINE', 7) / 2, y - 13, { col: '#f1e7d0', size: 7 }); };
})();
/* ---- update 198 (his ask: "Pulsars dancing mini game doesnt work well with a controller"): the dance-off read the
   game's own controls, and on a controller those are not the buttons with the letters on them (the pad's A is run, its
   X is attack and so on), so pressing the A it showed counted as a miss. On a controller it now reads the real A, B, X
   and Y buttons, the notes are in the controller's own colours and places, and a keyboard shows which key is which. ---- */
(function () { var was = {}, edge = {};
  function readPad() { var gp = []; try { gp = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) {} var now = { a: 0, b: 0, x: 0, y: 0 }, any = 0;
    for (var i = 0; i < gp.length; i++) { var p = gp[i]; if (!p) continue; any = 1; [['a', 0], ['b', 1], ['x', 2], ['y', 3]].forEach(function (q) { if (p.buttons[q[1]] && p.buttons[q[1]].pressed) now[q[0]] = 1; }); }
    ['a', 'b', 'x', 'y'].forEach(function (k) { edge[k] = now[k] && !was[k]; was[k] = now[k]; }); return any; }
  var sa = stepAct; stepAct = function (dt) { if (!ACT || ACT.k !== 'mg_dance') return sa.apply(this, arguments); var pad = readPad(); if (!pad) return sa.apply(this, arguments);
    var kp = KIT.pressed; KIT.pressed = function (b) { if (b === 'a' || b === 'b' || b === 'x' || b === 'y') return !!edge[b]; return kp.apply(KIT, arguments); };
    try { return sa.apply(this, arguments); } finally { KIT.pressed = kp; } };
  var dh = drawHud; drawHud = function () { dh.apply(this, arguments); if (!ACT || ACT.k !== 'mg_dance' || G.mode !== 'play') return; var pad = 0; try { var gp = navigator.getGamepads ? navigator.getGamepads() : []; for (var i = 0; i < gp.length; i++) if (gp[i]) pad = 1; } catch (e) {}
    var s = pad ? 'PRESS THE BUTTON AS IT HITS THE LINE' : (TOUCHUI() ? 'TAP AS EACH NOTE HITS THE LINE' : 'A = Z   B = X   X = C   Y = F   AS EACH NOTE HITS THE LINE'); tx(s, KIT.W / 2 - tw2(s, 7) / 2, KIT.H * 0.82, { col: '#f1e7d0', size: 7 }); };
})();
/* ---- update 198 (his asks: "we need a way to deposit money in to the bank, with ATMs and your mobile"; "the spooger
   needs to take you to more places like sabas and eat owned house ... make it look like a phones app with good UI"):
   - BANK OF CUM CITY: money in the bank is safe (the hospital bill and getting robbed only ever come out of the cash
     in your pocket) and it earns a little interest every day (1%, up to $500 a day). Pay in or take out at the counter
     in the Bank of Cum City, at any ATM (outside the bank, the Clubhouse, the cafe, the pub, the hospital, Cum Motors,
     the arcades and every petrol station), or with the Bank app on the CumPhone.
   - Spooger: a proper app screen with every place it can take you, in sections (your waypoint and the job, your homes,
     every shop and character, places round the city), each with the distance and the fare. ---- */
(function () {
  SV.bank = SV.bank || 0;
  function cash() { return Math.floor(SV.money); }
  function fmt(n) { return '$' + Math.floor(n).toLocaleString('en-GB'); }
  window.bankMenu198 = function (where, back) { var isPhone = where === 'phone', amounts = [50, 100, 500, 1000, 5000];
    var head = '<div class="pbank" style="text-align:center;padding:6px 0 10px"><div style="font:600 11px \'Archivo Narrow\',sans-serif;letter-spacing:.12em;color:#a6968f">BANK OF CUM CITY</div><div style="font:700 30px \'Archivo Narrow\',sans-serif;color:#ffe36a">' + fmt(SV.bank || 0) + '</div><div style="font:600 12px \'Archivo Narrow\',sans-serif;color:#c8b8a8">in the bank · ' + fmt(cash()) + ' cash</div></div>';
    var items = [{ label: (isPhone ? prow('bank', 'Pay in everything', fmt(cash()) + ' cash') : 'PAY IN EVERYTHING  ·  ' + fmt(cash())), dis: cash() <= 0, fn: function () { var n = cash(); SV.money -= n; SV.bank = (SV.bank || 0) + n; sfx.play('coin'); persist(); bankMenu198(where, back); } }];
    amounts.forEach(function (a) { items.push({ label: isPhone ? prow('bank', 'Pay in ' + fmt(a), '') : 'PAY IN ' + fmt(a), dis: cash() < a, fn: function () { SV.money -= a; SV.bank += a; sfx.play('coin'); persist(); bankMenu198(where, back); } }); });
    amounts.forEach(function (a) { items.push({ label: isPhone ? prow('bank', 'Take out ' + fmt(a), '') : 'TAKE OUT ' + fmt(a), dis: (SV.bank || 0) < a, fn: function () { SV.bank -= a; money(a); sfx.play('coin'); persist(); bankMenu198(where, back); } }); });
    items.push({ label: isPhone ? prow('bank', 'Take out everything', fmt(SV.bank || 0)) : 'TAKE OUT EVERYTHING  ·  ' + fmt(SV.bank || 0), dis: (SV.bank || 0) <= 0, fn: function () { var n = SV.bank; SV.bank = 0; money(n); sfx.play('coin'); persist(); bankMenu198(where, back); } });
    if (isPhone) KIT.menu({ cls: 'phone', title: 'Bank', html: pbar2() + head, items: items.concat([{ label: '‹ Apps', back: true, cls: 'pback', fn: phoneOpen }]) });
    else KIT.menu({ title: where === 'atm' ? 'ATM' : 'Bank of Cum City', html: head, sub: 'Money in the bank is safe, and it earns 1% a day.', items: items.concat([{ label: 'DONE', back: true, fn: back || KIT.closeMenu }]) }); };
  PIC2.bank = ['#2a8a5a', '#0a3a24', '<path d="M12 24 l18-10 l18 10z" fill="#f1e7d0"/><rect x="15" y="26" width="5" height="13" fill="#f1e7d0"/><rect x="24" y="26" width="5" height="13" fill="#f1e7d0"/><rect x="33" y="26" width="5" height="13" fill="#f1e7d0"/><rect x="41" y="26" width="4" height="13" fill="#f1e7d0"/><rect x="12" y="41" width="36" height="4" fill="#f1e7d0"/><text x="30" y="23" font-size="7" text-anchor="middle" fill="#0a3a24" font-family="sans-serif" font-weight="bold">$</text>'];
  /* the phone: the Bank app, after Spooger Eats */
  var ko = KIT.menu; KIT.menu = function (o) { if (o && o.cls === 'phone home' && o.items && !o.items.some(function (it) { return it.bank198; })) { var at = Math.min(2, o.items.length); o.items.splice(at, 0, { label: picon2('bank') + 'Bank', cls: 'app', bank198: 1, fn: function () { bankMenu198('phone'); } }); } return ko.apply(this, arguments); };
  /* the counter in the bank */
  var gd = goods; goods = function (id) { var L = gd.apply(this, arguments); if (id === 'bank') L = [{ n: 'Pay in or take out (balance ' + fmt(SV.bank || 0) + ')', p: 0, fn: function () { setTimeout(function () { bankMenu198('bank'); }, 0); } }].concat(L || []); return L; };
  /* interest, once a day */
  var sv = stepCamera; stepCamera = function (dt) { var r = sv.apply(this, arguments); if (SV.bank > 0 && SV.bankDay !== G.day) { if (SV.bankDay !== undefined) { var i = Math.min(500, Math.floor(SV.bank * 0.01)); if (i > 0) { SV.bank += i; } /* update 236 (his ask): no interest message; it still goes in, once a day */ } SV.bankDay = G.day; } else if (SV.bankDay === undefined) SV.bankDay = G.day; return r; };
  /* the ATMs: by these doors, and at every petrol station */
  var ATMS = [], ATMM = null; function atmMesh() { if (ATMM) return ATMM; var m = new R3.Mesh(); boxC(m, -0.32, 0, -0.18, 0.32, 1.75, 0.18, '#2a3a32'); boxC(m, -0.3, 1.0, 0.18, 0.3, 1.45, 0.22, '#0a1a12'); boxC(m, -0.26, 1.04, 0.2, 0.26, 1.41, 0.23, '#3aa06a'); boxC(m, -0.2, 0.72, 0.18, 0.2, 0.92, 0.3, '#5a6a62'); boxC(m, -0.33, 1.55, -0.19, 0.33, 1.78, 0.25, '#1a6a3a'); boxC(m, -0.1, 0.62, 0.2, 0.1, 0.66, 0.24, '#12040a'); ATMM = m.upload(); return ATMM; }
  function placeATMs() { ATMS = []; ['bank', 'club', 'cafe', 'beebs', 'hosp', 'motors', 'arcade', 'arcade2', 'arcade4', 'joff', 'saba'].forEach(function (id) { var s = SHOPS[id]; if (!s || !s.b || s.b.hall) return; var d = doorOf(s.b); if (!d) return;
      for (var k = 0; k < 6; k++) { var off = 2.4 + k * 0.6, x = d.x - Math.sin(d.a) * 0.98 + Math.cos(d.a) * off, z = d.z - Math.cos(d.a) * 0.98 - Math.sin(d.a) * off, /* update 221: stands in front of the wall (it was set into the shop windows) */ ox = x + Math.sin(d.a) * 1.6, oz = z + Math.cos(d.a) * 1.6; if (!collide(ox, oz, 0.4, groundY(ox, oz), 1.7).hit) { ATMS.push({ x: x, z: z, a: d.a, y: groundY(ox, oz), wall: 1 }); break; } } }); /* update 200: set into the wall beside the door, facing out */
    POIS.forEach(function (p) { if (p.k !== 'petrol') return; var x = p.x + 4, z = p.z + 4; ATMS.push({ x: x, z: z, a: Math.atan2(p.x - x, p.z - z), y: groundY(x, z) }); });
    ATMS.forEach(function (A) { if (typeof addBox === 'function') { try { addBox(A.x - 0.3, A.z - 0.3, A.x + 0.3, A.z + 0.3, A.y, A.y + 1.8); } catch (e) {} } }); }
  var ws = worldSetup; worldSetup = function () { var r = ws.apply(this, arguments); if (!ATMS.length) placeATMs(); ATMS.forEach(function (A) { G.uses.push({ x: A.x + Math.sin(A.a) * 0.7, z: A.z + Math.cos(A.a) * 0.7, r: 1.3, label: 'ATM', icon: '$', blip: null, fn: function () { sfx.play('blip'); bankMenu198('atm'); } }); }); return r; };
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !P) return; ATMS.forEach(function (A) { if (Math.abs(A.x - P.x) > 90 || Math.abs(A.z - P.z) > 90) return; R3.draw(atmMesh(), ATT, { m: MD(A.x, A.y, A.z, A.a, 0, 0) }); }); };

  /* ---- Spooger: every place, in sections ---- */
  taxiMenu = function () { var S = PHONE, v = S && S.v; if (!v) return; var rows = [];
    function row(ic, name, x, z, sec) { var d = Math.hypot(x - P.x, z - P.z); if (d < 25) return; var fare = Math.max(25, Math.round(d / 18)); rows.push({ sec: sec, label: prow(ic, name, (d >= 1000 ? (d / 1000).toFixed(1) + ' km' : Math.round(d) + ' m') + ' away', '$' + fare), fn: function () {
      KIT.confirm({ cls: 'phone', title: name, sub: 'Spooger to ' + name + '. Ride time about ' + Math.max(1, Math.round(d / 400)) + ' min.', price: fare, have: Math.floor(SV.money), unit: '$', yesLabel: 'Book it', yes: function () { if (SV.money < fare) return; money(-fare); KIT.closeMenu(); taxiRide(x, z); }, no: taxiMenu }); } }); }
    if (SV.way) row('map', 'Your waypoint', SV.way[0], SV.way[1], 'Now');
    if (G.mission && G.mission.mark && G.mission.mark.x !== undefined) row('jobs', 'The job: ' + G.mission.title, G.mission.mark.x, G.mission.mark.z, 'Now');
    var club = placeOf('shop:club'); if (club) row('cab', 'The Clubhouse', club.x, club.z, 'Home');
    (SV.houses || []).forEach(function (id) { var h = HOUSES.filter(function (q) { return q.id === id; })[0]; if (!h) return; var d = doorOf(h.b); row('cab', h.name, d.x + Math.sin(d.a) * 3, d.z + Math.cos(d.a) * 3, 'Home'); });
    var seen = {}; Object.keys(CAST).forEach(function (k) { var c = CAST[k]; if (!c.shop || seen[c.shop] || !SHOPS[c.shop]) return; seen[c.shop] = 1; var p = placeOf('shop:' + c.shop); if (p) row('eats', SHOPS[c.shop].name + ' (' + c.name + ')', p.x, p.z, 'People'); });
    ['bank', 'hosp', 'motors', 'cops', 'gym', 'estate', 'arcade2', 'arcade4'].forEach(function (id) { if (!SHOPS[id] || seen[id]) return; seen[id] = 1; var p = placeOf('shop:' + id); if (p) row('ins', SHOPS[id].name, p.x, p.z, 'Around town'); });
    [['Ejaculand', 'poi:gate'], ['Seamen Beach', 'dist:beach'], ['Cum City Airport', 'dist:airport'], ['Spunk Brain Labs', 'dist:brain'], ['The Docks', 'dist:docks'], ['Cum Hills', 'dist:hills'], ["Cumhead's Castle", "poi:castle:Cumhead's Castle"], ['Crimson Peak', 'dist:peak'], ['The Cemetery', 'dist:cemetery'], ['Little Load', 'poi:village'], ['The Sticky Sheets Motel', 'poi:motel'], ['The Load Drive-In', 'poi:drivein']].forEach(function (q) { var p = placeOf(q[1]); if (p) row('map', q[0], p.x, p.z, 'Places'); });
    var items = [], last = ''; rows.forEach(function (r) { if (r.sec !== last) { last = r.sec; items.push({ label: '<span style="font:700 11px \'Archivo Narrow\',sans-serif;letter-spacing:.14em;color:#ffe36a">' + r.sec.toUpperCase() + '</span>', dis: true, fn: function () {} }); } items.push(r); });
    KIT.menu({ cls: 'phone', title: 'Spooger', html: pbar2() + '<div style="padding:4px 2px 8px;font:600 13px \'Archivo Narrow\',sans-serif;color:#c8b8a8">"Where to, Mister Mayor?"</div>', items: items.concat([{ label: 'Never mind', back: true, cls: 'pback', fn: function () { KIT.closeMenu(); } }]) }); };
})();
/* ---- update 198 (his ask: textures on buildings and signs, the ground of the Cumstruction Site and the glass in the
   monorail stations flickered): the depth buffer's range now ends at the fog (it went out to 1200 m while the fog
   hides everything past 300 m), so the same depth precision covers a quarter of the distance, and the near plane
   moves out a little outside. The grass and earth are drawn just behind whatever lies on them (lots, site dirt,
   paths), so the two never fight over the same spot. ---- */
(function () { var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); try { if (G.interior) { window.GLNEAR = 0.2; window.GLFAR = 160; } else { var far = L && L.fogR ? L.fogR[1] : 300; window.GLFAR = Math.max(450, Math.min(1200, far * 1.35)); window.GLNEAR = (P && P.state === 'car' && P.veh && (P.veh.t.cls === 'plane' || P.veh.t.cls === 'heli')) ? 0.8 : 0.4; } } catch (e) {} return L; }; })();
/* ---- update 198 (his ask: "the docks buildings are broken and unable to be entered when theres missions and
   objectives inside, so really redo the docks and make them look legit"):
   - the middle of the Docks (where every "at the Docks" job was put) was inside a warehouse, so the people you had to
     fight or the things to pick up ended up in a solid building. A district's spot is now out on the road nearest its
     middle whenever the middle is inside a building or in the water (the Docks, the asylum).
   - the warehouses are proper warehouses now: ribbed steel cladding, big roller doors with hazard-striped frames and a
     lamp over each, raised loading bays with rubber bumpers, the shipping company's name along the top, pallets, crates
     and drums stacked between the doors, and a forklift parked by each one. ---- */
(function () {
  var pl = placeOf; placeOf = function (sp) { var p = pl.apply(this, arguments); if (p && typeof sp === 'string' && sp.indexOf('dist:') === 0) { var gy = groundY(p.x, p.z); if (collide(p.x, p.z, 0.4, gy, 1.7).hit || isWaterK(kAt(p.x, p.z))) { var r = nearestRoad(p.x, p.z, 260); if (r) return { x: r.x, z: r.z }; } } return p; };
  var NAMES = [['CUM CITY FREIGHT', '#1a3a6a', '#f1e7d0'], ['SEAMEN SHIPPING CO.', '#f1e7d0', '#1a3a6a'], ['CREAM CARGO', '#c4121c', '#f1e7d0'], ['LOAD LINES', '#12040a', '#ffe36a'], ['JIZZ RIVER IMPORTS', '#2a6a4a', '#f1e7d0'], ['SPUNK BRAIN LOGISTICS', '#3a2a5a', '#7aff6a'], ['DOCK 7  BONDED STORE', '#5a5a5a', '#ffe36a']];
  NAMES.forEach(function (N, i) { HIPAINT['dk_sign' + i] = function (c) { c.fillStyle = N[1]; c.fillRect(0, 0, 64, 64); c.fillStyle = N[2]; c.fillRect(0, 2, 64, 3); c.fillRect(0, 59, 64, 3); c.font = 'bold 10px "Archivo Narrow", sans-serif'; var tw = c.measureText(N[0]).width, kx = 58 / tw, ky = Math.min(5.2, kx * 8); c.save(); c.translate(32, 33); c.scale(kx, ky); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(N[0], 0, 0); c.restore(); }; });
  var DONE = {};
  function side(b, s) { var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; if (s === 0) return { a: Math.PI, L: b.x1 - b.x0, P: function (t, o) { return [b.x0 + t, b.z0 - o]; } }; if (s === 2) return { a: 0, L: b.x1 - b.x0, P: function (t, o) { return [b.x0 + t, b.z1 + o]; } };
    if (s === 1) return { a: Math.PI / 2, L: b.z1 - b.z0, P: function (t, o) { return [b.x1 + o, b.z0 + t]; } }; return { a: -Math.PI / 2, L: b.z1 - b.z0, P: function (t, o) { return [b.x0 - o, b.z0 + t]; } }; }
  function dress(m, glow, b) { var y0 = b.y0, h = b.h, first = !DONE[b.i]; DONE[b.i] = 1; var r = hash2(b.i, 7, 3), nm = Math.floor(r * NAMES.length);
    for (var s = 0; s < 4; s++) { var S = side(b, s), L = S.L, a = S.a;
      for (var t = 1.1; t < L - 0.6; t += 2.2) { var q = S.P(t, 0.06); boxR(m, q[0], q[1], a, 0.06, 0.06, y0 + 0.25, y0 + h - 0.25, '#3e4448'); } // the cladding ribs
      boxR(m, S.P(L / 2, 0.08)[0], S.P(L / 2, 0.08)[1], a, L / 2 + 0.1, 0.1, y0 + h - 0.35, y0 + h + 0.05, '#2a2e32'); // the eaves trim
      if (L < 14) continue;
      var nd = Math.max(1, Math.floor(L / 20)), gap = L / nd;
      for (var d = 0; d < nd; d++) { var tc = gap * (d + 0.5), c0 = S.P(tc, 0.1), dh = Math.min(5.4, h - 1.2), cs = Math.cos(a), sn = Math.sin(a);
        boxR(m, c0[0], c0[1], a, 2.5, 0.07, y0, y0 + dh, '#8a8a80'); for (var k = 0; k < Math.floor(dh / 0.45); k++) boxR(m, c0[0], c0[1], a, 2.45, 0.11, y0 + 0.2 + k * 0.45, y0 + 0.26 + k * 0.45, '#5e5e58'); // the roller door and its slats
        [-1, 1].forEach(function (sd) { var px = c0[0] + cs * sd * 2.75, pz = c0[1] - sn * sd * 2.75; for (var k2 = 0; k2 < Math.ceil((dh + 0.4) / 0.5); k2++) boxR(m, px, pz, a, 0.2, 0.16, y0 + k2 * 0.5, Math.min(y0 + dh + 0.4, y0 + k2 * 0.5 + 0.5), k2 % 2 ? '#12040a' : '#e0b020'); }); // hazard striped posts
        boxR(m, c0[0], c0[1], a, 2.95, 0.16, y0 + dh, y0 + dh + 0.4, '#e0b020'); var lp = S.P(tc, 0.55); ell(glow, lp[0], y0 + dh + 0.75, lp[1], 0.28, 0.12, 0.18, '#ffd890', 6, 3); boxR(m, lp[0], lp[1], a, 0.3, 0.35, y0 + dh + 0.86, y0 + dh + 0.95, '#2a2e32');
        if (d % 2 === 0) { var pc = S.P(tc, 1.25); boxR(m, pc[0], pc[1], a, 3.2, 1.15, y0 - 0.4, y0 + 0.85, '#6a6a66'); boxR(m, pc[0], pc[1], a, 3.25, 1.17, y0 + 0.82, y0 + 0.9, '#e0b020'); [-1.8, 1.8].forEach(function (u) { var bq = S.P(tc + u, 2.45); boxR(m, bq[0], bq[1], a, 0.3, 0.1, y0 + 0.2, y0 + 0.7, '#12040a'); });
          if (first) { var e1 = S.P(tc - 3.2, 0), e2 = S.P(tc + 3.2, 2.4); addBox(e1[0], e1[1], e2[0], e2[1], y0 - 0.4, y0 + 0.88); } }
        else { // pallets, crates and drums between the bays, and a forklift
          for (var k3 = 0; k3 < 3; k3++) { var pp = S.P(tc - 4.5 + k3 * 1.6, 1.2), hh = 0.25 + hash2(b.i, d * 7 + k3, 9) * 2.2; boxR(m, pp[0], pp[1], a, 0.6, 0.55, y0, y0 + 0.14, '#8a6a3a'); boxR(m, pp[0], pp[1], a, 0.55, 0.5, y0 + 0.14, y0 + Math.max(0.3, hh), k3 === 1 ? '#a8804a' : '#7a5a30'); if (first) addBox(pp[0] - 0.65, pp[1] - 0.65, pp[0] + 0.65, pp[1] + 0.65, y0, y0 + Math.max(0.3, hh)); }
          var dr = S.P(tc + 4.4, 1.0); [0, 0.7].forEach(function (o2, j) { tub(m, [dr[0] + cs * o2, y0, dr[1] - sn * o2], [dr[0] + cs * o2, y0 + 0.9, dr[1] - sn * o2], 0.3, 0.3, j ? '#1a4a9a' : '#c4121c', 8, { cap: 1 }); });
          var fk = S.P(tc + 0.6, 2.6); boxR(m, fk[0], fk[1], a + Math.PI / 2, 0.9, 0.6, y0 + 0.3, y0 + 1.2, '#e0b020'); boxR(m, fk[0], fk[1], a + Math.PI / 2, 0.55, 0.55, y0 + 1.2, y0 + 2.2, '#2a2e32'); var fm = S.P(tc + 0.6, 3.3); boxR(m, fm[0], fm[1], a, 0.5, 0.06, y0, y0 + 2.4, '#3a3a3e'); boxR(m, fm[0], fm[1] , a, 0.45, 0.45, y0 + 0.1, y0 + 0.16, '#5a5a5e');
          if (first) { var f1 = S.P(tc - 0.6, 1.8), f2 = S.P(tc + 1.8, 3.6); addBox(f1[0], f1[1], f2[0], f2[1], y0, y0 + 2.2); } } }
      if (s === 0 || s === 2) { var sw = Math.min(26, L * 0.45), sg = S.P(L / 2, 0.16), dtop = L < 14 ? y0 : y0 + Math.min(5.4, h - 1.2) + 0.5, sy0 = Math.max(dtop + 0.5, y0 + h - 3.4), sy1 = sy0 + Math.min(2.9, sw / 9); if (sy1 > y0 + h - 0.3) { sy0 = y0 + h + 0.3; sy1 = sy0 + Math.min(2.9, sw / 9); var p1 = S.P(L / 2 - sw * 0.35, 0.3), p2 = S.P(L / 2 + sw * 0.35, 0.3); [p1, p2].forEach(function (pp) { boxR(m, pp[0], pp[1], a, 0.1, 0.1, y0 + h - 0.2, sy0 + 0.2, '#2a2e32'); }); } /* update 200: the sign sits above the doors (on the roof if there is no room), and is drawn from a high resolution sign sheet */ if (window.dkSign200) dkSign200(b.i * 4 + s, sg[0], sg[1], a, sw, sy0, sy1, (nm + s) % NAMES.length, NAMES[(nm + s) % NAMES.length]); else standQ(m, sg[0], sg[1], a, sw, sy0, sy1, TL('dk_sign' + ((nm + s) % NAMES.length)), 1.15); } } }
  var bd = building; building = function (m, night, fr, glow, b, lamps) { var r = bd.apply(this, arguments); try { if (b && b.style === 'docks' && !b.shop && !b.hall && !(window.CH196 && CH196.ruined && CH196.ruined(b))) dress(m, glow, b); } catch (e) {} return r; };
})();
/* ---- update 198, the monorail (his asks: "the monorail tracks need to loop", "give the option to look around while
   riding cause the camera is locked", the stairs "need to have windows on all sides cause its easy to fall out", and
   "in a couple stations the controls go backwards at the top of the stairs so can you fix the camera and controls in
   there and in other tight spaces"):
   - each line ends in a big loop at both ends: the trains run out along one beam, round the loop and come back along
     the other, so they go round and round instead of stopping and reversing. The loops have the same concrete beam,
     steel running plate and pillars as the rest of the line.
   - riding: the right stick (or dragging) looks round, in the driver's view and outside; let go and it settles back.
   - in a tight spot the camera can end up somewhere other than where it was facing (the station roofs, the stair
     towers, small rooms). The controls now go by where the camera really is, so up on the stick is always away from
     the camera.
   - the stair towers' walls are thick all round, so you cannot slip out through the glass. ---- */
(function () {
  function bz(a, b, c, d, t) { var u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; }
  var LOOPS = {};
  function loopFor(L, far) { var key = L.id + (far ? 'F' : 'N'); if (LOOPS[key]) return LOOPS[key]; var e = far ? 1 : -1, se = far ? L.len : 0, ss = far ? L.st[L.st.length - 1].s : L.st[0].s, y = spzY(L, se), uIn = far ? SPZBU : -SPZBU, best = null;
    [[60, 28], [52, 24], [44, 20], [70, 32]].forEach(function (KW) { var K = KW[0], W = KW[1], P0 = [se, uIn], P1 = [se + e * K, uIn + Math.sign(uIn) * W], P2 = [se + e * K, -uIn - Math.sign(uIn) * W], P3 = [se, -uIn], pts = [];
      for (var s = ss; s * e < se * e; s += e * 2) pts.push([s, uIn]); for (var i = 0; i <= 120; i++) pts.push(bz(P0, P1, P2, P3, i / 120)); for (var s2 = se; s2 * e > ss * e; s2 -= e * 2) pts.push([s2, -uIn]); pts.push([ss, -uIn]);
      var W3 = pts.map(function (q) { var w = spzW(L, q[0], q[1]); return [w[0], w[1]]; }), hits = 0; for (var k = 0; k < W3.length; k += 3) if (collide(W3[k][0], W3[k][1], 2, y - 3, 3.5).hit) hits++;
      if (!best || hits < best.hits) best = { hits: hits, W: W3 }; });
    var P = best.W, cum = [0]; for (var j = 1; j < P.length; j++) cum.push(cum[j - 1] + Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]));
    var Lp = { L: L, far: far, P: P, cum: cum, len: cum[cum.length - 1], y: y, uIn: uIn, ss: ss };
    Lp.at = function (d) { d = clamp(d, 0, Lp.len); var lo = 0, hi = cum.length - 1; while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (cum[mid] < d) lo = mid; else hi = mid; } var f = (d - cum[lo]) / Math.max(0.001, cum[hi] - cum[lo]), a = P[lo], b = P[hi]; return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, yaw: Math.atan2(b[0] - a[0], b[1] - a[1]) }; };
    // the loop's own beam and pillars (only the part beyond the end of the straight line)
    var m = new R3.Mesh(), startD = Math.abs(se - ss), endD = Lp.len - Math.abs(se - ss);
    for (var d = startD; d < endD; d += 1.6) { var A = Lp.at(d), B = Lp.at(Math.min(endD, d + 1.6)), mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2, hl = Math.hypot(B.x - A.x, B.z - A.z) / 2 + 0.05, ya = A.yaw;
      boxR(m, mx, mz, ya, SPZBW, hl, y - SPZBH, y - 0.24, '#b4aca2'); boxR(m, mx, mz, ya, SPZBW + 0.06, hl, y - 0.24, y, '#6a6a72'); boxR(m, mx, mz, ya, SPZBW + 0.07, hl, y - 0.62, y - 0.5, L.col); }
    for (var d2 = startD + 6, lastP = -99; d2 < endD - 4; d2 += 2) { var Q = Lp.at(d2), gy = groundY(Q.x, Q.z), kq = kAt(Q.x, Q.z); if (d2 - lastP < 18 || kq === K_ROAD || kq === K_BRIDGE || roadF(Q.x, Q.z) < 1.2 || isWaterK(kq)) continue; lastP = d2; /* update 200: never in a road */ tub(m, [Q.x, gy - 0.5, Q.z], [Q.x, y - SPZBH, Q.z], 0.55, 0.45, '#a8a098', 10, { cap: 1 }); boxR(m, Q.x, Q.z, Q.yaw, 1.2, 0.7, y - SPZBH - 0.6, y - SPZBH, '#a8a098'); }
    Lp.mesh = m.upload(); LOOPS[key] = Lp; return Lp; }
  window.SPZLOOPS198 = LOOPS;
  /* the trains go round the loops */
  var ts = spzTrainStep; spzTrainStep = function (T, dt) { var L = T.L;
    if (T.loop) { T.lp += Math.min(SPZVMAX, 4 + T.lp * 0.8) * dt * 0.9; if (T.lp >= T.loop.len) { T.loop = null; T.u = -T.u; T.dir = -T.dir; var ni = T.si + T.dir; if (ni >= 0 && ni < L.st.length) { T.si = ni; T.tgt = L.st[ni].s; } T.vs = T.dir * 6; } return; }
    if (T.dwell > 0 && T.dwell - dt <= 0 && T.call === undefined && T.express === undefined && !(G.spz && G.spz.T === T)) { var nx = T.si + T.dir; if (nx < 0 || nx >= L.st.length) { var far = T.dir > 0; T.loop = loopFor(L, far); T.lp = 0; T.dwell = 0; T.open = false; T.chimed = 0; T.s = T.loop.ss; return; } }
    return ts.apply(this, arguments); };
  var dt0 = spzDrawTrain; spzDrawTrain = function (T) { if (!T.loop) return dt0.apply(this, arguments); var L = T.L, M = spzCarMeshes(L), Lp = T.loop;
    [11.1, 0, -11.1].forEach(function (o, k) { var A = Lp.at(T.lp + o), mid = k === 1, back = k === 2; if (dist2(A.x, A.z, CAM.x, CAM.z) > 900 * 900 || !inView(A.x, A.z, 12)) return;
      var yaw = A.yaw + (back ? Math.PI : 0), Mx = MD(A.x, Lp.y, A.z, yaw, 0, 0), C = mid ? M.mid : M.nose; R3.draw(C.m, ATT, { m: Mx }); R3.draw(C.gl, ATT, { m: Mx, lit: false }); R3.draw(C.dr, ATT, { m: Mx }); if (!mid) R3.draw(C.hl, ATT, { m: Mx, lit: false, tint: back ? [1, 0.12, 0.1] : [1, 1, 1] }); }); };
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || typeof SPZ === 'undefined' || !SPZ) return; SPZ.lines.forEach(function (L) { [0, 1].forEach(function (far) { var Lp = loopFor(L, far), c = Lp.at(Lp.len / 2); if (dist2(c.x, c.z, CAM.x, CAM.z) > 700 * 700) return; R3.draw(Lp.mesh, ATT); }); }); };

  /* looking round on the train */
  var sc = stepCamera; stepCamera = function (dt) { var r = sc.apply(this, arguments), R = G.spz;
    if (R && R.phase === 'ride' && CAM.at) { var st = KIT.stick(1); R.ly = R.ly || 0; R.lp = R.lp || 0; if (st.on) { R.ly -= st.x * dt * 2.2; R.lp = clamp(R.lp - st.y * dt * 1.4, -0.6, 0.7); R.lt = 2.5; } else if ((R.lt = (R.lt || 0) - dt) <= 0) { R.ly *= Math.max(0, 1 - dt * 1.2); R.lp *= Math.max(0, 1 - dt * 1.2); }
      if (Math.abs(R.ly) > 0.001 || Math.abs(R.lp) > 0.001) { var c = Math.cos(R.ly), s = Math.sin(R.ly);
        if (R.cab) { var dx = CAM.at[0] - CAM.x, dz = CAM.at[2] - CAM.z, d = Math.hypot(dx, dz); CAM.at = [CAM.x + dx * c + dz * s, CAM.at[1] + d * Math.tan(R.lp), CAM.z - dx * s + dz * c]; }
        else { var ox = CAM.x - CAM.at[0], oz = CAM.z - CAM.at[2]; CAM.x = CAM.at[0] + ox * c + oz * s; CAM.z = CAM.at[2] - ox * s + oz * c; CAM.y += R.lp * 9; } } }
    // the controls go by where the camera really is
    if (P && P.state === 'foot' && !G.cut && !window.DIR198 && !P.aim && !(G.spz && G.spz.phase === 'ride') && !G.lift) { var dx2 = P.x - CAM.x, dz2 = P.z - CAM.z; if (Math.hypot(dx2, dz2) > 0.6) { var ay = Math.atan2(dx2, dz2), df = angDiff(CAM.yaw, ay); if (Math.abs(df) > 0.45) CAM.yaw += df * Math.min(1, dt * 8); } }
    return r; };
})();
/* ---- update 198 (his ask: "we need a way to shoot from a motorbike, e-scooter, skateboard, bicycle or passenger seat.
   and maybe have some missions where youre in the passnger seat and someone else is driving and you have to shoot them
   out the window in a big car chase"):
   - on anything you ride (motorbikes, the BMX, the scooter, the skateboard) hold AIM (LB / LT / Q) and the camera is
     your aim; HIT (X / RT) fires the gun in your hand (if you only have your fists, it picks your first gun with ammo).
     The handbrake is off while you aim, so steering stays yours.
   - SHOTGUN jobs: someone else drives, you ride in the passenger seat and shoot out of the window while they chase the
     target down. They keep on its tail; its crew shoot back. One for each chapter (Saba, the sheriff, Potbelly, T). ---- */
(function () {
  function riding(v) { if (!v || !v.t) return false; var c = v.t.cls; return c === 'bike' || c === 'board' || c === 'car' || v.type === 'scooter' || v.type === 'bmx' || v.type === 'skate'; } /* update 221: drive-bys from cars too */
  function drvAim() { return (KIT.held('lb') || gpHeld(4)) && !G.cut && !G.talk; } /* update 221 (his ask): driving, LB aims and RB fires; as a passenger it stays LT / RT */
  function drvFire(W0) { return W0.auto ? KIT.held('x') || gpHeld(5) : KIT.pressed('x') || gpPressed(5); }
  function aimHeld() { return (KIT.held('lb') || gpHeld(6)) && !G.cut && !G.talk; }
  function armed() { var W0 = WPN[P.wpn] || WPN.fists; if (!W0.melee && W0.ammo && ammoOf(P.wpn) > 0) return W0; for (var k = 0; k < WORDER.length; k++) { var w = WORDER[k], W1 = WPN[w]; if (hasW(w) && !W1.melee && W1.ammo && ammoOf(w) > 0 && !W1.thrown && !W1.rocket) { P.wpn = w; SV.wpn = w; return W1; } } return null; }
  function fireFrom(v, W0) { P.cool = W0.rate; SV.ammo[W0.ammo]--; P.kick = 1; var a0 = P.a, y0 = P.y, x0 = P.x, z0 = P.z; P.a = CAM.yaw; P.x = v.x; P.z = v.z; P.y = v.y + (v.t.cls === 'car' ? 0.05 : riding(v) ? 0.1 : -0.15); try { shoot(P, W0); } finally { P.a = a0; P.y = y0; P.x = x0; P.z = z0; } }
  var vi = vehInput; vehInput = function () { var o = vi.apply(this, arguments); if (P && P.veh && riding(P.veh) && drvAim()) o.hand = false; return o; };
  var sc = stepCamera; stepCamera = function (dt) {
    if (P && P.state === 'car' && P.veh && riding(P.veh) && !G.cut) { var v = P.veh; P.aim = drvAim() ? 1 : 0; P.target = null; if (P.aim) CAM.free = Math.max(CAM.free || 0, 0.5); P.cool = (P.cool || 0) - dt; P.kick = Math.max(0, (P.kick || 0) - dt * 6);
      if (P.aim) { var W0 = armed(); if (!W0) { if (!G.rideWarn) { G.rideWarn = 1; toast('You need a gun with ammo to shoot from here.'); } } else { var fire = drvFire(W0); if (fire && P.cool <= 0) fireFrom(v, W0); } } }
    else if (P && P.state === 'car' && P.veh && riding(P.veh) === false && P.aim && !P.passV) P.aim = 0;
    return sc.apply(this, arguments); };
  var dh = drawHud; drawHud = function () { dh.apply(this, arguments); if (!P || G.mode !== 'play' || !P.aim || !(P.state === 'pass' || (P.state === 'car' && riding(P.veh)))) return; var c = KIT.ctx, x = KIT.W / 2, y = KIT.H / 2; c.strokeStyle = '#f1e7d0'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 6, 0, 6.283); c.moveTo(x - 11, y); c.lineTo(x - 4, y); c.moveTo(x + 4, y); c.lineTo(x + 11, y); c.moveTo(x, y - 11); c.lineTo(x, y - 4); c.moveTo(x, y + 4); c.lineTo(x, y + 11); c.stroke(); };

  /* ---- riding shotgun: the passenger seat of a car someone else drives ---- */
  var sp = stepPass; stepPass = function (dt) { if (!P.passNPC) return sp.apply(this, arguments); var v = P.passV; if (!v || v.dead) { npcLeave(); return; }
    var S = seatAt(v, passLocal(v)); P.x = S.x; P.z = S.z; P.y = v.y; P.a = v.a; P.vx = P.vz = 0; P.sp = 0; P.cool = (P.cool || 0) - dt; P.kick = Math.max(0, (P.kick || 0) - dt * 6);
    P.aim = aimHeld() ? 1 : 0; P.target = null; if (P.aim) CAM.free = Math.max(CAM.free || 0, 0.6);
    if (KIT.pressed('y') && !G.cut && !(G.mission && MS && MS.m.steps[MS.i] && MS.m.steps[MS.i].t === 'shotgun')) { npcLeave(); return; }
    var W0 = armed(), fire = W0 && (W0.auto ? KIT.held('x') || gpHeld(7) : KIT.pressed('x') || gpPressed(7)); if (fire && P.aim && P.cool <= 0) fireFrom(v, W0); };
  function npcLeave() { var v = P.passV; P.passNPC = 0; P.state = 'foot'; P.aim = 0; P.passV = null; if (!v) return; var L = passLocal(v), D = seatAt(v, [L[0] + v.t.wid * 0.5 + 0.9, 0, L[2]]); P.x = D.x; P.z = D.z; P.y = standY(P.x, P.z, v.y + 1.5); P.a = v.a; sfx.play('door'); }
  window.npcBoard198 = function (v) { P.state = 'pass'; P.passV = v; P.passNPC = 1; P.aim = 0; P.target = null; P.vx = P.vz = 0; sfx.play('door'); CAM.yaw = v.a; toast('Riding shotgun. Hold ' + (TOUCHUI() ? 'AIM' : KIT.gamepad ? 'LT' : 'Q') + ' to aim out of the window, ' + (TOUCHUI() ? 'HIT' : KIT.gamepad ? 'RT' : 'C') + ' to shoot.', 5); };
  window.npcLeave198 = npcLeave;
  /* the shotgun step: { t: 'shotgun', who, car, at, target: { type, n, hp, crew }, msg } */
  var si = stepInit; stepInit = function (s) { if (!s || s.t !== 'shotgun') return si.apply(this, arguments); var st = MS.st; G.objective = s.msg || 'Get in the passenger seat.';
    var at = roadNear('xz:' + P.x + ':' + P.z, 14), v = makeVeh(s.car || 'muscle', at.x, at.z, at.a || 0, { mission: 1, col: 0 }); v.keep = 1; v.god = 0; v.hp = (v.hp || 100) * 3; v.maxHp = v.hp; v.ai = { manual: 1 };
    var dr = makePed({ x: v.x, z: v.z, who: s.who, rig: rigOf(s.who), keep: 1, mission: 1 }); dr.inVeh = v; dr.god = 1; v.driver = dr; MS.spawned.push(dr); st.car = v; st.ph = 'board'; G.mission.mark = { x: v.x, z: v.z };
    G.phoneUse = { x: v.x, z: v.z, r: v.t.len * 0.6 + 2.4, label: 'RIDE SHOTGUN', v: v, fn: function () { if (st.ph !== 'board') return; G.phoneUse = null; npcBoard198(v); st.ph = 'chase'; st.t = 0; spawnTargets(s, st); } }; };
  function spawnTargets(s, st) { var T = s.target, a = st.car.a, ax = st.car.x + Math.sin(a) * 55, az = st.car.z + Math.cos(a) * 55; st.list = [];
    for (var i = 0; i < (T.n || 1); i++) { var rr = nearestRoad(ax + i * 14 * Math.sin(a), az + i * 14 * Math.cos(a), 80); if (!rr) continue; var q = makeVeh(T.type || 'van', rr.x, rr.z, Math.atan2(rr.dx, rr.dz), { mission: 1, col: i }); q.keep = 1; q.hp = T.hp || 180; q.maxHp = q.hp;
      q.ai = { manual: 1 }; q.goal = null; q.top198 = T.speed || 21; var d = makePed({ x: q.x, z: q.z, kind: T.crew || 'goon', rig: rigFor(T.crew || 'goon'), keep: 1, mission: 1, hostile: 1 }); d.inVeh = q; q.driver = d; d.cool = 2; MS.spawned.push(d);
      for (var g2 = 0; g2 < (T.gunmen || 1); g2++) { var gm = makePed({ x: q.x, z: q.z, kind: T.crew || 'goon', rig: rigFor(T.crew || 'goon'), keep: 1, mission: 1, hostile: 1 }); gm.inVeh = q; gm.rider = 1; gm.cool = 1.5 + g2; MS.spawned.push(gm); (q.gun = q.gun || []).push(gm); }
      st.list.push(q); } G.counter = st.list.length + ' LEFT'; bigText('CHASE THEM DOWN', 'Shoot out of the window', '#ffe36a', 2.5); }
  var sm = stepMission; stepMission = function (dt) { var s = G.mission && MS && MS.m.steps[MS.i]; if (!s || s.t !== 'shotgun' || G.cut) return sm.apply(this, arguments); var st = MS.st, v = st.car; st.t = (st.t || 0) + dt;
    if (!v || v.dead) { npcLeave(); missionFail('Your ride got wrecked.'); return; }
    if (st.ph === 'board') { G.mission.mark = { x: v.x, z: v.z }; if (G.phoneUse) { G.phoneUse.x = v.x; G.phoneUse.z = v.z; } stepVehicle(v, { thr: 0, brk: 1, steer: 0, park: 1 }, dt); return; }
    var live = st.list.filter(function (q) { return !q.dead && (q.hp || 0) > 0; }); G.counter = live.length + ' LEFT';
    if (!live.length) { if (st.ph === 'chase') { st.ph = 'won'; st.t = 0; sfx.play('win'); toast('Got them all!'); } stepVehicle(v, { thr: 0, brk: 1, steer: 0 }, dt); if (st.t > 2.5) { npcLeave(); nextStep(); } return; }
    var q = live.sort(function (a, b) { return dist2(a.x, a.z, v.x, v.z) - dist2(b.x, b.z, v.x, v.z); })[0], d = Math.hypot(q.x - v.x, q.z - v.z); G.mission.mark = { x: q.x, z: q.z };
    if (d < 11 && Math.abs(v.sp) > Math.abs(q.ai && q.ai.sp || 12)) stepVehicle(v, { thr: 0, brk: 0.4, steer: clamp(angDiff(v.a, Math.atan2(q.x - v.x, q.z - v.z)) * 2, -1, 1) }, dt); else raceAI(v, { x: q.x, z: q.z }, dt);
    if (d > 320) { st.lost = (st.lost || 0) + dt; if (st.lost > 14) { npcLeave(); missionFail('They got away.'); return; } } else st.lost = 0;
    st.list.forEach(function (q3) { if (q3.dead) return; if ((q3.hp || 0) <= 0) { boom(q3.x, q3.y + 0.8, q3.z, 5, P); q3.dead = 1; q3.hp = -1; [q3.driver].concat(q3.gun || []).forEach(function (g) { if (g && !g.dead) { g.inVeh = null; g.x = q3.x; g.z = q3.z; hurtPed(g, 999, P); } }); q3.driver = null; return; }
      if (!q3.goal || dist2(q3.x, q3.z, q3.goal.x, q3.goal.z) < 40 * 40) { var aa = q3.a + rnd(-0.8, 0.8), r3 = nearestRoad(q3.x + Math.sin(aa) * 260, q3.z + Math.cos(aa) * 260, 120); q3.goal = r3 ? { x: r3.x, z: r3.z } : { x: q3.x - Math.sin(q3.a) * 200, z: q3.z - Math.cos(q3.a) * 200 }; }
      if (Math.abs(q3.sp || 0) < q3.top198) raceAI(q3, q3.goal, dt); else stepVehicle(q3, { thr: 0, brk: 0.2, steer: clamp(angDiff(q3.a, Math.atan2(q3.goal.x - q3.x, q3.goal.z - q3.z)) * 1.5, -1, 1) }, dt); });
    live.forEach(function (q2) { (q2.gun || []).concat(q2.driver ? [q2.driver] : []).forEach(function (g) { if (!g || g.dead) return; g.cool = (g.cool || 1) - dt; var dd = Math.hypot(q2.x - P.x, q2.z - P.z); if (g.cool <= 0 && dd < 45) { g.cool = 1.1 + Math.random() * 1.4; g.x = q2.x; g.z = q2.z; g.y = q2.y - 0.6; g.a = Math.atan2(P.x - q2.x, P.z - q2.z); g.tgt = P; shoot(g, WPN.pistol); } }); }); };
  /* the four shotgun jobs */
  function SG(id, who, title, chap, req, pay, car, target, intro, outro) { MI({ id: id, who: who, title: title, at: who === 'lab' ? 'shop:club' : 'shop:' + CAST[who].shop, chap: chap, req: req, pay: pay, steps: [TALK.apply(null, intro), { t: 'shotgun', who: who, car: car, target: target, msg: 'Get in the passenger seat of ' + CAST[who].name + '\'s car.' }, TALK.apply(null, outro)] }); }
  SG('shot1', 'saba', 'Riding Shotgun', 'one', ['saba1'], 2200, 'muscle', { type: 'van', n: 2, hp: 90, crew: 'gimp', gunmen: 1, speed: 20 },
    [['saba', 'Two vans full of TB\'s boys just robbed my shop, my friend. I drive, you shoot. Hitless, of course.'], ['saba', 'Get in. Passenger side. Lean out and do not drop the gun.']],
    [['saba', 'Clean. You did not even scratch the paint. Well, you did. A lot. Good run, my friend.']]);
  SG('shotz', 'lab', 'Riot Van', 'zombie', ['z1'], 3400, 'police', { type: 'hearse', n: 3, hp: 100, crew: 'zombie', gunmen: 0, speed: 19 },
    [['lab', 'Mister Mayor, three hearses full of the dead are driving round town. Driving! Who gave them licences?'], ['lab', 'I will drive the squad car. You lean out and shoot. Sheriff\'s orders.']],
    [['lab', 'Three hearses, all stopped. That is the most parking tickets I have ever earned in one day.']]);
  SG('shotr', 'potbelly', 'Arcade Getaway', 'robot', ['r1'], 4600, 'truck', { type: 'van', n: 3, hp: 120, crew: 'robot', gunmen: 1, speed: 22 },
    [['potbelly', 'Kid, three robot vans are hauling my last cabinets to the crusher. I am driving the lorry. You are on the guns.'], ['potbelly', 'Get in. Mind the belly.']],
    [['potbelly', 'Cabinets saved, kid. High score for the both of us.']]);
  SG('shotb', 't', 'Limo Chase', 'blum', ['b1'], 6200, 'limo', { type: 'truck', n: 3, hp: 150, crew: 'goon', gunmen: 2, speed: 20 },
    [['t', 'Darling, three of his goo tankers are heading for my street. I am driving the limo. You are hanging out of the window with a gun.'], ['t', 'Try not to get goo on the leather.']],
    [['t', 'Not a drop of goo on the seats. You are a dream, darling.']]);
})();
/* ---- update 198 (his ask: "make there another option for pc where it has wayyyyy more detail in everything, adding
   foliage, super high res textures, depth, really go all out"): Options > GRAPHICS: STANDARD or ULTRA (PC).
   ULTRA: the 3D is drawn at the screen's full resolution, textures are filtered at 16x anisotropic (sharp at a slant
   instead of blurring away), you see much further (the fog pushed back, more of the city kept loaded), thick grass,
   wild flowers, ferns and bushes on every patch of open ground near you, the streets busier, and a deeper, richer
   picture (more contrast and colour, a soft darkening at the edges of the screen). It is heavy: for a PC. ---- */
(function () {
  var ULTRA = false; try { ULTRA = localStorage.getItem('ccn-gfx') === 'ultra'; } catch (e) {} window.ULTRA198 = function () { return ULTRA; };
  function aniso() { try { var gl = R3.gl, ext = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic'); if (!ext || !window.ATT) return; var mx = gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT); gl.bindTexture(gl.TEXTURE_2D, ATT); gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, ULTRA ? Math.min(16, mx) : 1); } catch (e) {} }
  function apply() { if (ULTRA) { try { R3.setRes('native'); } catch (e) {} VIEWR = Math.max(VIEWR, 520); } else { if (VIEWR > 400) VIEWR = 400; } aniso(); var cv = document.getElementById('gl'); if (cv) cv.style.boxShadow = ULTRA ? 'inset 0 0 120px rgba(0,0,0,.55)' : ''; }
  window.setUltra198 = function (on) { ULTRA = !!on; try { localStorage.setItem('ccn-gfx', ULTRA ? 'ultra' : 'std'); } catch (e) {} apply(); FOL.forEach(function (f) { if (f.m) f.m.free(); }); FOL.length = 0; };
  var sg = startGame; startGame = function () { var r = sg.apply(this, arguments); setTimeout(apply, 50); return r; };
  var om = optsMenu; optsMenu = function () { var r = om.apply(this, arguments); return r; };
  var km = KIT.menu; KIT.menu = function (o) { if (o && o.title === 'Options' && o.items && !o.items.some(function (it) { return it.gfx198; })) { o.items.splice(1, 0, { gfx198: 1, label: 'GRAPHICS: ' + (ULTRA ? 'ULTRA (PC)' : 'STANDARD'), fn: function () { setUltra198(!ULTRA); toast(ULTRA ? 'Ultra graphics on. Best on a PC.' : 'Standard graphics.'); optsMenu(); } }); } return km.apply(this, arguments); };
  var wl = worldLook; worldLook = function () { var L = wl.apply(this, arguments); if (ULTRA && L && L.fogR && !G.interior) { L.fogR = [L.fogR[0] * 1.6, L.fogR[1] * 1.7]; } return L; };
  var pt = popTarget; popTarget = function () { var n = pt.apply(this, arguments); return ULTRA ? Math.round(n * 1.3) : n; };
  var df = drawFun; drawFun = function () { df.apply(this, arguments); var cv = document.getElementById('gl'); if (!cv || G.pilled > 0.05) return; var f = ULTRA && G.mode === 'play' ? 'contrast(1.08) saturate(1.15)' : ''; if (cv.__uf !== f) { cv.__uf = f; cv.style.filter = f; } };
  /* the foliage: built for the ground round you as you go, dropped again behind you */
  var FOL = [], NATK = {}; [K_GRASS, K_PARK, K_FIELD, K_FOREST].forEach(function (k) { NATK[k] = 1; });
  function tuft(m, x, y, z, h, a, c0, c1) { var c = Math.cos(a) * 0.22, s = Math.sin(a) * 0.22, T = TL('white'); c0 = litc(c0, [0, 1, 0], 0.75); c1 = litc(c1, [0, 1, 0], 0.95); m.quad([x - c, y, z - s], [x + c, y, z + s], [x + c * 0.4, y + h, z + s * 0.4], [x - c * 0.4, y + h, z - s * 0.4], UV1, T, [c0, c0, c1, c1], [0, 1, 0]); m.quad([x + s, y, z - c], [x - s, y, z + c], [x - s * 0.4, y + h, z + c * 0.4], [x + s * 0.4, y + h, z - c * 0.4], UV1, T, [c0, c0, c1, c1], [0, 1, 0]); }
  function buildFol(ci, cj) { if (window.buildFol200) return buildFol200(ci, cj); var m = new R3.Mesh(), x0 = ci * CS, z0 = cj * CS, n = 0;
    for (var tz = 0; tz < CS; tz += CT) for (var tx = 0; tx < CS; tx += CT) { var cx = x0 + tx + CT / 2, cz = z0 + tz + CT / 2, k = kAt(cx, cz); if (!NATK[k]) continue;
      var cnt = k === K_FIELD ? 10 : k === K_FOREST ? 6 : 8; for (var i = 0; i < cnt; i++) { var r1 = hash2(Math.round(cx * 7 + i * 13), Math.round(cz * 5 - i * 7), 3), r2 = hash2(Math.round(cz * 3 + i), Math.round(cx * 11 - i * 3), 5), x = x0 + tx + r1 * CT, z = z0 + tz + r2 * CT, y = groundY(x, z) - 0.02, r3 = hash2(i, Math.round(x * 3), Math.round(z * 3));
        if (r3 < 0.06) { var fc = ['#ffe36a', '#ff7ab0', '#f1e7d0', '#c04aff', '#ff4a3a'][Math.floor(r3 * 80) % 5]; tuft(m, x, y, z, 0.32, r1 * 6, '#2a4a1e', '#3a6a2a'); ell(m, x, y + 0.34, z, 0.07, 0.04, 0.07, fc, 5, 2); n++; }
        else if (r3 < 0.09 && k !== K_FIELD) { ell(m, x, y + 0.35, z, 0.55 + r1 * 0.4, 0.45 + r2 * 0.3, 0.55 + r2 * 0.4, r1 < 0.5 ? '#1e3a1a' : '#2a4a22', 7, 4); n++; }
        else if (r3 < 0.13 && k === K_FOREST) { for (var f = 0; f < 5; f++) { var fa = f * 1.25 + r1; m.quad([x, y, z], [x + Math.cos(fa) * 0.12, y, z + Math.sin(fa) * 0.12], [x + Math.cos(fa) * 0.55, y + 0.5, z + Math.sin(fa) * 0.55], [x + Math.cos(fa + 0.25) * 0.5, y + 0.55, z + Math.sin(fa + 0.25) * 0.5], UV1, TL('white'), [litc('#1a3216', [0, 1, 0], 0.8), litc('#1a3216', [0, 1, 0], 0.8), litc('#2e5222', [0, 1, 0], 1), litc('#2e5222', [0, 1, 0], 1)], [0, 1, 0]); } n++; }
        else { var g0 = k === K_FIELD ? '#5a5a24' : '#22401c', g1 = k === K_FIELD ? '#a89a48' : '#4a7a32'; tuft(m, x, y, z, 0.25 + r2 * 0.35, r1 * 6, g0, g1); n++; } } }
    return n ? m.upload() : null; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (!ULTRA || G.interior || !P) { if (FOL.length && !ULTRA) { FOL.forEach(function (f) { if (f.m) f.m.free(); }); FOL.length = 0; } return; }
    var ci0 = Math.floor(P.x / CS), cj0 = Math.floor(P.z / CS), made = 0;
    for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) { var ci = ci0 + di, cj = cj0 + dj, key = ci + ',' + cj; if (FOL.some(function (f) { return f.k === key; })) continue; if (made >= 1) continue; made++; FOL.push({ k: key, ci: ci, cj: cj, m: buildFol(ci, cj) }); }
    for (var i = FOL.length - 1; i >= 0; i--) { var f = FOL[i]; if (Math.abs(f.ci - ci0) > 2 || Math.abs(f.cj - cj0) > 2) { if (f.m) f.m.free(); FOL.splice(i, 1); continue; } if (f.m) R3.draw(f.m, ATT); } };
})();
/* ---- update 198 (his ask: "the city needs some sky scrapers too"): the biggest blocks downtown (Clubhouse Row and the
   streets round it) go up into proper skyscrapers, 70 to 150 m: a stone base, glass towers that step back as they rise,
   a crown of steel fins, a spire with red aircraft lights blinking at the top, and a lit lobby. The tallest gets a
   giant CUM CITY sign. Collisions go all the way up. ---- */
(function () {
  var TOWERS = [];
  (function pick() { var C = BLD.filter(function (b) { return b.style === 'downtown' && b.solid && !b.shop && (b.x1 - b.x0) >= 18 && (b.z1 - b.z0) >= 18 && !HOUSES.some(function (h) { return h.b === b; }); });
    C.sort(function (a, b) { return hash2(a.i, 5, 1) - hash2(b.i, 5, 1); }); C.slice(0, 16).forEach(function (b, i) { b.h0198 = b.h; b.h = 70 + Math.round(hash2(b.i, 9, 2) * 80); b.tower198 = i + 1; TOWERS.push(b); });
    TOWERS.sort(function (a, b) { return b.h - a.h; }); if (TOWERS[0]) TOWERS[0].sign198 = 1; })();
  HIPAINT.tw198_sign = function (c) { c.fillStyle = '#12040a'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#ff2630'; c.font = 'bold 15px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CUM CITY', 32, 32); };
  var bd = building; building = function (m, night, fr, glow, b, lamps) { var r = bd.apply(this, arguments); if (!b || !b.tower198) return r; try {
    var x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1, y0 = b.y0, H = b.h, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = Math.min(x1 - x0, z1 - z0);
    var i1 = w * 0.16, i2 = w * 0.28, yA = y0 + H * 0.72, yB = y0 + H * 0.88, yT = y0 + H;
    boxT(m, x0 + i1, yA, z0 + i1, x1 - i1, yB, z1 - i1, { wall: 'w_glass', top: 'roof' }); boxT(m, x0 + i2, yB, z0 + i2, x1 - i2, yT, z1 - i2, { wall: 'w_glass', top: 'roof' }); // setbacks
    for (var k = 0; k < 8; k++) { var a = k / 8 * 6.283, rx = (x1 - x0) / 2 - i2, rz = (z1 - z0) / 2 - i2; boxC(m, cx + Math.cos(a) * rx - 0.3, yT, cz + Math.sin(a) * rz - 0.3, cx + Math.cos(a) * rx + 0.3, yT + 7, cz + Math.sin(a) * rz + 0.3, '#8a8e96'); } // the crown's fins
    boxC(m, x0 + i2, yT + 6.6, z0 + i2, x1 - i2, yT + 7.2, z1 - i2, '#5a5e66'); tub(m, [cx, yT, cz], [cx, yT + 26, cz], 0.6, 0.1, '#c8ccd4', 8); ell(glow, cx, yT + 26.3, cz, 0.45, 0.45, 0.45, '#ff2630', 6, 4); // the spire
    [[x0 + i1, z0 + i1], [x1 - i1, z0 + i1], [x0 + i1, z1 - i1], [x1 - i1, z1 - i1]].forEach(function (q) { ell(glow, q[0], yB + 0.3, q[1], 0.3, 0.3, 0.3, '#ff2630', 5, 3); });
    var D = doorOf(b); if (D) { var dx = Math.sin(D.a), dz = Math.cos(D.a); /* update 200: the lit lobby panel came out as a pure white slab over the shop fronts, taken out */ boxR(m, D.x - dx * 0.4, D.z - dz * 0.4, D.a, 4.2, 1.2, y0 + 4.0, y0 + 4.35, '#2a2e34'); }
    if (b.sign198) { var sw = Math.min(30, (x1 - x0) - 2 * i2); [0, 1, 2, 3].forEach(function (s) { var p = s === 0 ? [cx, z0 + i2 - 0.12, Math.PI] : s === 2 ? [cx, z1 - i2 + 0.12, 0] : s === 1 ? [x1 - i2 + 0.12, cz, Math.PI / 2] : [x0 + i2 - 0.12, cz, -Math.PI / 2]; standQ(glow, s % 2 ? p[0] : p[0], s % 2 ? p[1] : p[1], p[2], Math.min(sw, s % 2 ? (z1 - z0) - 2 * i2 : sw), yT - 9, yT - 2, TL('tw198_sign'), 1.2); }); }
  } catch (e) {} return r; };
  /* the aircraft lights blink */
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (G.interior || !P || ((G.t || 0) % 1.4) > 0.25) return; TOWERS.forEach(function (b) { var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; if (Math.abs(cx - P.x) > 700 || Math.abs(cz - P.z) > 700) return; if (!window.__blink198) { var mm = new R3.Mesh(); ell(mm, 0, 0, 0, 1.6, 1.6, 1.6, '#ff2630', 6, 4); window.__blink198 = mm.upload(); } R3.draw(__blink198, ATT, { m: MD(cx, b.y0 + b.h + 26.3, cz, 0, 0, 0), lit: false, add: 1, alpha: 0.6 }); }); };
})();
/* ---- update 198 (his ask: "everyone in the mall was static they should be shopping"): the shoppers in Sperm World were
   told where to walk but never actually moved. Now they walk from shop to shop, stop and look in the windows, wander
   round the fountain, sit down for a bit in the food court and go up and down past the escalators; there are more of
   them, and the staff behind the counters turn to whoever is near. ---- */
(function () {
  function inBox(RM, x, z, pad) { for (var i = 0; i < RM.boxes.length; i++) { var b = RM.boxes[i]; if (x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad) return true; } return false; }
  function spot(RM) { var r = Math.random(), u; if (r < 0.55 && RM.units && RM.units.length) { u = RM.units[Math.floor(Math.random() * RM.units.length)]; return { x: u.side < 0 ? 8.4 : RM.w - 8.4, z: u.z + rnd(-2.5, 2.5), look: u.side < 0 ? -Math.PI / 2 : Math.PI / 2, wait: rnd(3, 7) }; }
    if (r < 0.7) { var a = Math.random() * 6.283; return { x: RM.w / 2 + Math.cos(a) * 5.4, z: 22 + Math.sin(a) * 5.4, look: Math.atan2(-Math.cos(a), -Math.sin(a)), wait: rnd(2, 5) }; }
    if (r < 0.82 && RM.food && RM.food.length) { var f = RM.food[Math.floor(Math.random() * RM.food.length)]; return { x: f.x, z: f.z, look: f.a, wait: rnd(6, 14), sit: 1 }; }
    for (var t = 0; t < 20; t++) { var x = 9 + Math.random() * (RM.w - 18), z = 3 + Math.random() * (RM.d - 12); if (!inBox(RM, x, z, 0.6)) return { x: x, z: z, wait: rnd(0, 2) }; } return { x: RM.w / 2, z: 10, wait: 1 }; }
  function shopper(q, RM) { q.T = spot(RM); q.ctl = function (p, dt) { p.y = 0; var T = p.T; if (p.waitT > 0) { p.waitT -= dt; p.vx = p.vz = 0; p.sp = 0; if (T.look !== undefined) p.a += angDiff(p.a, T.look) * Math.min(1, dt * 5); p.sitting = T.sit && p.waitT > 0 ? 1 : 0; if (p.waitT <= 0) { p.sitting = 0; p.T = spot(RM); } return; }
      var dx = T.x - p.x, dz = T.z - p.z, d = Math.hypot(dx, dz); if (d < 0.5) { p.waitT = T.wait; return; } var a = Math.atan2(dx, dz); p.a += angDiff(p.a, a) * Math.min(1, dt * 5); var sp = 1.25, nx = p.x + Math.sin(p.a) * sp * dt, nz = p.z + Math.cos(p.a) * sp * dt;
      if (inBox(RM, nx, nz, 0.35) && !(T.sit && d < 1.6)) { p.a += 0.9; p.stuck = (p.stuck || 0) + dt; if (p.stuck > 2) { p.stuck = 0; p.T = spot(RM); } return; }
      p.x = Math.max(7.6, Math.min(RM.w - 7.6, nx)); p.z = Math.max(1.5, Math.min(RM.d - 2, nz)); p.vx = Math.sin(p.a) * sp; p.vz = Math.cos(p.a) * sp; p.sp = sp; p.ph = (p.ph || 0) + dt * sp * 2.4; }; }
  var es = enterShop; enterShop = function (id, homeId, special) { var r = es.apply(this, arguments); var I = G.interior; if (special !== 'mall' || !I || !I.RM) return r; var RM = I.RM;
    PEDS.forEach(function (q) { if (q.inside === 'mall' && q.state === 'walk') shopper(q, RM); });
    for (var k = 0; k < 14; k++) { var s0 = spot(RM), q = makePed({ x: s0.x, z: s0.z, kind: 'cit', rig: rigFor('cit'), state: 'walk', keep: 1 }); q.inside = 'mall'; q.god = 1; q.y = 0; shopper(q, RM); }
    return r; };
  /* sitting shoppers sit */
  var dp = drawPed; drawPed = function (p) { if (p.sitting && p.inside === 'mall' && typeof poseSit === 'function') { var Q = pose0(); poseSit(Q); Q.y = -0.45; drawPerson(p.rig, p.x, p.y, p.z, p.a, Q, {}); return; } return dp.apply(this, arguments); };
})();
