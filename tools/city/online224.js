/* ---------- update 224 (his online playtest): CUM CITY ONLINE, the same town for everyone.
   - The traffic, the parked cars and the people on the streets are the same for everyone: the host runs the town round
     every player (it fills the streets round each of you, and keeps the people and cars near any of you moving) and
     sends each player what is round them six times a second. Your own street spawning is off while you are getting the
     host's town; you draw his (the co-op puppets). Hitting or running someone over tells the host, so they fall down for
     everyone. Taking a car out of the traffic takes it out of everyone's town (it is your car now, everyone sees you in
     it); leaving it gives it back to the town, parked where you left it. Indoors, or if the host goes quiet, your own
     town runs as before. The cars stop for the other players on foot too.
   - Get in with somebody: by another player's car press Y (RIDE WITH name). You sit in the passenger seat, everyone sees
     you there, you can aim and shoot out of the window (LT / Q), Y gets out. If the driver gets out, so do you.
   - Two on a bench: everyone sees you sat down (and smoking), and two players on the same bench shuffle up to make room
     and pass the joint, as in co-op. Players inside the same place (a shop, your home) see each other in there.
   Your own police, wanted level and jobs stay your own. ---------- */
(function () {
  var O = window.ONL; if (!O) return;
  function live() { return O.on && O.me && P && G.mode === 'play'; }
  function host() { return live() && O.role === 'host'; }
  function client() { return live() && O.role === 'client'; }
  function synced() { return client() && G.netSync; }
  function remotes() { var L = []; for (var k in O.players) { var p = O.players[k], s = p.s; if (s && !s.in && s.x !== undefined) L.push(p); } return L; }
  function ri(p) { var s = p.s; return s.v ? { x: s.v.x, z: s.v.z } : { x: s.x, z: s.z }; }

  /* ===== the host: the town round everyone ===== */
  var NO = window.NEAROTHER; window.NEAROTHER = function (x, z, r) { if (NO && NO(x, z, r)) return true; if (!host()) return false; var L = remotes(); for (var i = 0; i < L.length; i++) { var q = ri(L[i]); if (dist2(x, z, q.x, q.z) < r * r) return true; } return false; };
  // fill the streets round each player who is away from me (or all of them while I am indoors)
  function remoteSpawn() { if (!host()) return; var L = remotes(); if (!L.length) return;
    L.forEach(function (pl) { var q = ri(pl); if (!G.interior && dist2(q.x, q.z, P.x, P.z) < 150 * 150) return;
      var px = P.x, pz = P.z, gi = G.interior, allP = PEDS, allV = VEH, sP = new Set(allP), sV = new Set(allV);
      PEDS = allP.filter(function (p) { return dist2(p.x, p.z, q.x, q.z) < 150 * 150; }); VEH = allV.filter(function (v) { return dist2(v.x, v.z, q.x, q.z) < 280 * 280; });
      P.x = q.x; P.z = q.z; G.interior = null;
      try { spawnPeds(); spawnTraffic(); } catch (e) {}
      finally { var nP = PEDS.filter(function (p) { return !sP.has(p); }), nV = VEH.filter(function (v) { return !sV.has(v); }); P.x = px; P.z = pz; G.interior = gi; PEDS = allP.concat(nP); VEH = allV.concat(nV); } }); }
  // keep what is near any player
  var df = despawnFar; despawnFar = function () {
    if (synced()) { var allP = PEDS, allV = VEH, pp = allP.filter(function (p) { return p.pup; }), vv = allV.filter(function (v) { return v.pup; }); PEDS = allP.filter(function (p) { return !p.pup; }); VEH = allV.filter(function (v) { return !v.pup; }); try { df(); } finally { PEDS = PEDS.concat(pp); VEH = VEH.concat(vv); } return; }
    if (!host() || !remotes().length) return df();
    var L = remotes().map(ri), near = function (x, z, r) { for (var i = 0; i < L.length; i++) if (dist2(x, z, L[i].x, L[i].z) < r * r) return true; return false; };
    var kp = PEDS.filter(function (p) { return !(p.dead && (p.deadT || 0) > 25) && (p.inVeh || near(p.x, p.z, 150)); }), kv = VEH.filter(function (v) { return near(v.x, v.z, 280); });
    df(); kv.forEach(function (v) { if (VEH.indexOf(v) < 0) VEH.push(v); }); kp.forEach(function (p) { if (PEDS.indexOf(p) < 0 && (!p.inVeh || VEH.indexOf(p.inVeh) >= 0)) PEDS.push(p); }); };
  // the traffic stops for the other players (on foot, and their cars)
  var stT = stepTraffic; stepTraffic = function (dt) { if (!host() || G.coop) return stT(dt); var L = []; remotes().forEach(function (pl) { var s = pl.s; if (s.st === 'pass') return; if (s.v) { var f = [Math.sin(s.v.a), Math.cos(s.v.a)], hl = VT[s.v.ty] ? VT[s.v.ty].len * 0.35 : 1.6; L.push({ x: s.v.x, z: s.v.z }, { x: s.v.x + f[0] * hl, z: s.v.z + f[1] * hl }, { x: s.v.x - f[0] * hl, z: s.v.z - f[1] * hl }); } else L.push({ x: s.x, z: s.z }); });
    if (!L.length) return stT(dt); G.coop = { others: L, onl224: 1 }; try { return stT(dt); } finally { if (G.coop && G.coop.onl224) G.coop = null; } };
  // what is round a player, as the co-op picture of the town
  var PID = 1, VID = 1;
  function packAround(cx, cz, skipV) { var ps = [], vs = [];
    PEDS.forEach(function (p) { if (p.inside || p.inVeh || p.pup) return; var dx = p.x - cx, dz = p.z - cz; if (dx * dx + dz * dz > 115 * 115) return; if (!p.nid) p.nid = PID++ + 3e9;
      var f = (p.dead ? 1 : 0) | (p.state === 'flee' ? 2 : 0) | (p.handsUp ? 4 : 0) | (p.cower ? 8 : 0) | (p.atkT > 0 ? 16 : 0) | (p.state === 'fight' ? 32 : 0) | (p.downT > 0 ? 64 : 0) | (p.smoke ? 128 : 0) | (p.cop ? 256 : 0) | (p.hostile ? 512 : 0);
      ps.push([p.nid, rigKey(p.rig), r2(p.x), r2(p.y), r2(p.z), r2(p.a), r2(p.sp || 0), f, p.wpn || 0, poseCode(p), p.sayT > 0 ? p.said : 0, p.who || 0, p.holding || 0, p.sc || 0, p.kind === 'cit' ? 0 : p.kind]); });
    VEH.forEach(function (v) { if (v === P.veh || v.pup || v === skipV) return; var dx = v.x - cx, dz = v.z - cz; if (dx * dx + dz * dz > 170 * 170) return; if (!v.nid) v.nid = VID++ + 4e9;
      vs.push([v.nid, v.type, v.col, r2(v.x), r2(v.y), r2(v.z), r2(v.a), r2(v.pitch || 0), r2(v.roll || 0), r2(v.sp || 0), v.dead ? 1 : 0, v.driver && v.driver !== P && v.driver.rig ? rigKey(v.driver.rig) : 0, (v.siren && v.ai && v.ai.cop ? 1 : 0) | (v.mission ? 2 : 0) | (v.jingle ? 4 : 0), r2(v.rotor || 0)]); });
    return { ps: ps, vs: vs }; }
  var Q = 0, sendT = 0, offT = 0;
  function hostSend(dt) { sendT -= dt; offT -= dt; if (sendT > 0) return; sendT = 1 / 6; var off = offT <= 0; if (off) offT = 1;
    for (var k in O.players) { var pl = O.players[k], L = pl.link && O.links[pl.link]; if (!L || !L.up || !pl.s) continue;
      if (pl.s.in) { if (off) L.send({ t: 'apop', to: pl.id, q: ++Q, on: 0 }, true); continue; }
      var c = ri(pl), pk = packAround(c.x, c.z); L.send({ t: 'apop', to: pl.id, q: ++Q, on: 1, p: pk.ps, v: pk.vs }, true); } }

  /* ===== the players: the host's town ===== */
  var ME = window.ONLMSG = window.ONLMSG || {}, lastHost = null, gotT = 0;
  function dropSync() { if (!G.netSync) return; G.netSync = 0; PEDS = PEDS.filter(function (p) { return !p.pup; }); VEH = VEH.filter(function (v) { return !v.pup; }); PUPP = {}; PUPV = {}; }
  ME.apop = function (m) { if (!client()) return; if (O.hostMe !== lastHost) { lastHost = O.hostMe; NETPOP.last = -1; dropSync(); } gotT = 0; guestPop({ t: 'pop', q: m.q, on: m.on, p: m.p, v: m.v }); };
  // our own street life is off while we have the host's (the same list as co-op)
  function off(name) { var f = window[name]; if (typeof f !== 'function') return; window[name] = function () { if (synced()) return; return f.apply(this, arguments); }; }
  ['spawnPeds', 'spawnTraffic', 'spawnParked', 'stepEvents', 'stepStreetLife', 'stepKnights', 'stepSpooge', 'stepWorkers', 'stepKidnap', 'stepHelipads', 'stepTow'].forEach(off);
  function locals(fn) { return function () { if (!synced()) return fn.apply(this, arguments); var allP = PEDS, allV = VEH, pp = allP.filter(function (p) { return p.pup; }), vv = allV.filter(function (v) { return v.pup; });
    PEDS = allP.filter(function (p) { return !p.pup; }); VEH = allV.filter(function (v) { return !v.pup; }); try { return fn.apply(this, arguments); } finally { PEDS = PEDS.concat(pp.filter(function (p) { return PEDS.indexOf(p) < 0; })); VEH = VEH.concat(vv.filter(function (v) { return VEH.indexOf(v) < 0; })); } }; }
  stepPeds = locals(stepPeds); stepTraffic = locals(stepTraffic);
  // hitting the host's people: he hurts them, so they fall for everyone
  var hp0 = hurtPed; hurtPed = function (p, dmg, by, dir, car) { var r = hp0(p, dmg, by, dir, car); if (p && p.pup && by === P && client() && O.hostMe) O.sendTo(O.hostMe, { t: 'ahit', id: p.nid, d: dmg, dir: dir ? [r2(dir[0]), r2(dir[1] || 0), r2(dir[2])] : 0, car: car ? 1 : 0 }); return r; };
  ME.ahit = function (m) { if (!host()) return; var pl = O.players[m.from], q = PEDS.filter(function (p) { return p.nid === m.id; })[0]; if (!q || q.dead) return; var by = { x: pl && pl.s ? pl.s.x : q.x, z: pl && pl.s ? pl.s.z : q.z, y: q.y, kind: 'cit', remote: 1 };
    hurtPed(q, m.d, by, m.dir || null, m.car); if (!q.dead && !q.hostile && !q.cop) { q.fear = 12; q.fx = by.x; q.fz = by.z; q.fxT = G.t; } };
  // taking a car out of the traffic, and leaving it
  var myVeh = null;
  function myCars() {
    if (P.state === 'enter' && P.ent && P.ent.v && P.ent.v.pup) { var v = P.ent.v; O.sendTo(O.hostMe, { t: 'atake', id: v.nid }); delete PUPV[v.nid]; v.pup = 0; v.tg = null; v.mine = 1; if (v.driver) v.driver.mine = 1; }
    if (P.state === 'car' && P.veh) myVeh = P.veh;
    else if (myVeh && P.state !== 'enter') { var c = myVeh; myVeh = null; var i = VEH.indexOf(c);
      if (i >= 0 && G.netSync && !G.interior && !c.keep && !c.owned && !c.mission && c.t.cls !== 'board') { O.sendTo(O.hostMe, { t: 'agive', k: c.type, c: c.col, x: r2(c.x), y: r2(c.y), z: r2(c.z), a: r2(c.a), d: c.dead ? 1 : 0, hp: Math.round(c.hp || 100) }); VEH.splice(i, 1); } } }
  ME.atake = function (m) { if (!host()) return; for (var i = VEH.length - 1; i >= 0; i--) { var v = VEH[i]; if (v.nid !== m.id || v === P.veh) continue; if (v.driver && v.driver !== P) { var j = PEDS.indexOf(v.driver); if (j >= 0) PEDS.splice(j, 1); } VEH.splice(i, 1); } };
  ME.agive = function (m) { if (!host() || !VT[m.k]) return; var nv = makeVeh(m.k, m.x, m.z, m.a, { col: m.c }); nv.y = m.y; nv.hp = m.hp; if (m.d) { nv.dead = 1; nv.hp = 0; } nv.rest = 0; };

  /* ===== riding with another player ===== */
  G.onlRid = 0; var cand = null;
  function carOf(id) { var p = O.players[id]; return p && p.s && p.s.v && !p.s.in && p.fv ? p : null; }
  var co = coopOther; coopOther = function () { if (!(O.on && !NET.role)) return co(); var id = P && P.state === 'pass' ? G.onlRid : cand, p = id && carOf(id); return p ? { x: p.fv.x, z: p.fv.z, y: p.fv.y, pv: p.fv, tg: 1 } : null; };
  var nu = nearestUse; nearestUse = function () { if (!live() || NET.role) return nu();
    cand = null; if (P.state === 'foot' && !G.interior && !G.seat) { var bd = 1e9; for (var k in O.players) { var p = carOf(k); if (!p) continue; var d = dist2(p.fv.x, p.fv.z, P.x, P.z); if (d < bd) { bd = d; cand = k; } } }
    var u = nu(); if (u && u.pass) { var id = cand, nm = O.players[id] ? O.players[id].name : 'them'; u.label = 'RIDE WITH ' + String(nm).toUpperCase(); u.fn = function () { var t0 = toast; toast = function () {}; try { boardPass(); } finally { toast = t0; } G.onlBoardT = performance.now(); if (P.state === 'pass') { G.onlRid = id; toast('Riding with ' + nm + '. Hold ' + (TOUCHUI() ? 'AIM' : KIT.gamepad ? 'LT' : 'Q') + ' to aim out of the window. Y gets out.'); } }; }
    return u; };
  /* update 224b (his test: pressing Y put you by the door): the Y that gets you in was read again the same moment as
     'get out'. For a moment after getting in, Y does nothing. */
  // however you get in (the Y button goes straight to boardPass), it is that player's car you are in
  var bp0 = boardPass; boardPass = function () { if (!(O.on && !NET.role)) return bp0.apply(this, arguments); var id = cand, nm = O.players[id] ? O.players[id].name : 'them', t0 = toast; toast = function () {}; try { bp0.apply(this, arguments); } finally { toast = t0; }
    if (P.state === 'pass') { G.onlRid = id; G.onlBoardT = performance.now(); toast('Riding with ' + nm + '. Hold ' + (TOUCHUI() ? 'AIM' : KIT.gamepad ? 'LT' : 'Q') + ' to aim out of the window. Y gets out.'); } };
  var sp0 = stepPass; stepPass = function (dt) { if (O.on && performance.now() - (G.onlBoardT || 0) < 600) { var kp = KIT.pressed; KIT.pressed = function (k) { return k === 'y' ? false : kp.apply(this, arguments); }; try { return sp0(dt); } finally { KIT.pressed = kp; } } return sp0(dt); };
  // the driver's own NPC passenger makes room when a player gets in
  function riderOf() { for (var k in O.players) { var s = O.players[k].s; if (s && s.st === 'pass' && s.rd === O.me.id) return true; } return false; }

  /* ===== two on a bench ===== */
  window.ONLSEAT224 = function () { var S = G.seat; if (!S) return 0; var i = G.interior ? (G.interior.home || G.interior.key) : ''; return { k: seatKey(S.s), in: i || '', sd: r2(S.sd), lit: S.lit ? 1 : 0, hold: S.hold ? 1 : 0, h: holding(S) ? 1 : 0, kind: S.s.kind, t: r2(S.t), pa: S.passA > 0 ? 1 : 0 }; };
  function seatMate() { var S = G.seat; if (!S) return null; var key = seatKey(S.s), here = G.interior ? (G.interior.home || G.interior.key) : ''; for (var k in O.players) { var s = O.players[k].s, st = s && s.seat; if (st && st.k === key && (st.in || '') === here) return { st: st, id: k }; } return null; }
  var ms = mateSeat; mateSeat = function () { if (!(O.on && !NET.role)) return ms(); var m = seatMate(); return m ? m.st : null; };
  /* update 224b (his test): a townsperson sat on the bench: on your own you sit at the other end from them; when a
     second player sits down they get up and walk off, and the second player takes their place (the first one shuffles
     to the other end). Who sat first keeps the far end. */
  function pedOn(seat) { for (var i = 0; i < PEDS.length; i++) { var p = PEDS[i]; if (p.dead || p.inVeh) continue; if ((p.seat && seatKey(p.seat) === seatKey(seat) || p.pc === 'bench') && Math.abs(p.x - seat.x) < 1.6 && Math.abs(p.z - seat.z) < 1.6) return p; } return null; }
  var ss = seatSide; seatSide = function (S) { if (!(O.on && !NET.role)) return ss(S); var m = seatMate(), w = S.s.kind === 'log' ? 0.5 : S.s.kind === 'tub' ? 0.6 : 0.45;
    if (!m) return pedOn(S.s) ? -w : 0;
    if (m.st.sd > 0.05) return -w; if (m.st.sd < -0.05) return w;
    var mt = m.st.t || 0, me = S.t || 0; if (Math.abs(mt - me) > 0.3) return me > mt ? -w : w; return O.me.id < m.id ? -w : w; };
  // online you sit on the bench itself (not the shifted copy used when a townsperson is on it), so everyone agrees which bench it is; the side comes from seatSide above
  var sdn = sitDown; sitDown = function (s) { if (!(O.on && !NET.role) || !s || s.kind !== 'bench' || s.side) return sdn.apply(this, arguments); var t = s.taken; s.taken = 0; try { return sdn.apply(this, arguments); } finally { s.taken = t; } };
  // the host: two players on one bench, so the townsperson on it gets up and goes
  function freeBenches() { var on = {}; function add(st) { if (st && !st.in) on[st.k] = (on[st.k] || 0) + 1; } add(window.ONLSEAT224()); for (var k in O.players) { var s = O.players[k].s; if (s && !s.in) add(s.seat); }
    for (var i = 0; i < PEDS.length; i++) { var p = PEDS[i]; if (!p.seat || p.dead || p.pup || (on[seatKey(p.seat)] || 0) < 2) continue; var st = p.seat;
      p.pose = null; p.danceT = 0; p.ctl = null; p.fixY = undefined; p.smoke = 0; p.life2 = 0; st.taken = 0; p.seat = null; p.state = 'walk'; p.x += Math.sin(st.a) * 0.9; p.z += Math.cos(st.a) * 0.9;
      var r = nearestRoad(p.x, p.z, 40); if (r) { p.E = r.E; p.s = r.s; p.back = Math.random() < 0.5; p.side = Math.random() < 0.5 ? 1 : -1; }
      say(p, pick(['All yours.', 'I\'ll leave you two to it.', 'Budge up? Nah, I\'m off.', 'Enjoy the bench, lads.'])); } }

  /* the townspeople's looks go by name, so everyone sees the same person (the 40 citizens are built the same everywhere) */
  var citReg = 0; function regCit() { if (citReg || typeof CITIZENS === 'undefined' || !CITIZENS.length) return; citReg = 1; CITIZENS.forEach(function (r, i) { var n = 'cit_' + i; if (!RIGS[n]) RIGS[n] = r; }); if (typeof RIGKEY !== 'undefined' && RIGKEY && RIGKEY.clear) RIGKEY.clear(); }
  /* ===== every frame ===== */
  var sf = stepFun; stepFun = function (dt) { sf(dt); if (!live()) return; try { regCit();
    if (host()) { remoteSpawn(); hostSend(dt); freeBenches(); if (P.state === 'car' && P.veh && riderOf()) P.veh.passRig = null; }
    else if (client()) { gotT += dt; if (G.netSync && gotT > 2.5) dropSync(); if (G.netSync) { guestPupStep(dt); myCars(); } if (P.state === 'car' && P.veh && riderOf()) P.veh.passRig = null; }
    if (P.state === 'pass' && !P.passNPC && !carOf(G.onlRid)) { leavePass(); G.onlRid = 0; } /* update 236 (his bug): riding with a mission driver (Saba's Riding Shotgun) is not riding with another player, so it no longer throws you straight back out */
  } catch (e) { if (!window.__o224err) { window.__o224err = 1; console.warn(e); } } };
  // leaving the world: our own town again
  var lw = O.enterWorld; O.enterWorld = function () { dropSync(); G.onlRid = 0; return lw.apply(this, arguments); };
})();
