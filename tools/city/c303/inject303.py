"""Update 303 for Cum City Nights: run after c301/inject301.py.
His asks (Cum City Online, tested with a friend): party missions (when the party leader starts a mission everyone in the
party gets it, cutscene and all); riding as a passenger the camera stuttered and the radio was silent (it should all be in
sync); you could run through another player's car. And: a plane tilted the wrong way going up and coming down. Safe to run again."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
def rep(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
# a party member is let into the leader's mission even if they haven't done the jobs before it
rep("var sm = startMission; startMission = function (m) { if (m && !chainOK(m)) {", "var sm = startMission; startMission = function (m) { if (m && !m.__party303 && !chainOK(m)) {")
# what the driver's radio is playing goes out with the rest of their state, so riders hear the same
rep("seat: window.ONLSEAT224 ? ONLSEAT224() : 0 }; } /* update 224:", "seat: window.ONLSEAT224 ? ONLSEAT224() : 0, rad: window.RAD303 ? RAD303() : 0 }; } /* update 224:")
# the car you ride in is smoothed between updates (the camera rides with it)
rep("V.driver.rig = RIGS[s.r] || RIGS.cumhead; p.dx = V.x; p.dz = V.z; p.dy = V.y + 1; } } }",
    "V.driver.rig = RIGS[s.r] || RIGS.cumhead; if (window.SMOOTH303 && P && P.state === 'pass' && G.onlRid === k) SMOOTH303(V, dt); p.dx = V.x; p.dz = V.z; p.dy = V.y + 1; } } }")
JS = r"""
/* ==== c303 begin ==== */
(function () {
  var O = window.ONL; if (!O) return;
  function TX() { return window.TEXTS221 || {}; }
  function party() { var t = TX(); return O.on && O.me && t.party ? t.party : null; }
  function members() { var p = party(); return p ? Object.keys(p.m).filter(function (k) { return k !== O.me.id; }) : []; }
  var ME = window.ONLMSG = window.ONLMSG || {};

  /* ---- party missions: the leader starts it, everyone in the party gets it (their own cutscene, the same mission);
     when the leader passes it everyone passes, and if the leader fails it, it fails for everyone ---- */
  var sm = startMission; startMission = function (m) { var r = sm.apply(this, arguments);
    try { var p = party(); if (p && p.lead === O.me.id && m && m.id && G.mission && (G.mission === m || G.mission.id === m.id) && !m.__party303) members().forEach(function (id) { O.sendTo(id, { t: 'pm303s', id: m.id }); }); } catch (e) {}
    return r; };
  ME.pm303s = function (msg) { var p = party(); if (!p || p.lead !== msg.from) return; var m = MISSIONS.filter(function (q) { return q.id === msg.id; })[0]; if (!m) return;
    if (G.mission) { if (G.mission.id === m.id) return; toast('Your party started ' + m.title + '. Finish or quit this mission to join it.'); return; }
    var m2 = Object.create(m); m2.__party303 = 1; G.party303 = msg.from; bigText('PARTY MISSION', m.title, '#c4121c', 2.5); startMission(m2); };
  var mp = missionPass; missionPass = function () { var m = MS && MS.m, lead = party() && party().lead === O.me.id, r = mp.apply(this, arguments);
    try { if (m && lead) members().forEach(function (id) { O.sendTo(id, { t: 'pm303p', id: m.id }); }); } catch (e) {} G.party303 = 0; return r; };
  var mf = missionFail; missionFail = function (why) { var m = MS && MS.m, lead = party() && party().lead === O.me.id, r = mf.apply(this, arguments);
    try { if (m && lead) members().forEach(function (id) { O.sendTo(id, { t: 'pm303f', id: m.id, why: why || '' }); }); } catch (e) {} G.party303 = 0; return r; };
  ME.pm303p = function (msg) { if (G.mission && G.mission.id === msg.id && G.party303 === msg.from) missionPass(); };
  ME.pm303f = function (msg) { if (G.mission && G.mission.id === msg.id && G.party303 === msg.from) missionFail('The party leader failed it.' + (msg.why ? ' ' + msg.why : '')); };

  /* ---- riding with someone: the car is smoothed between network updates, so the camera doesn't stutter ---- */
  var SM = null;
  window.SMOOTH303 = function (V, dt) { if (!dt || dt <= 0) return; var T = { x: V.x, y: V.y, z: V.z, a: V.a };
    if (!SM || SM.V !== V || Math.hypot(T.x - SM.x, T.z - SM.z) > 12) { SM = { V: V, x: T.x, y: T.y, z: T.z, a: T.a, vx: 0, vy: 0, vz: 0, va: 0, px: T.x, py: T.y, pz: T.z, pa: T.a }; return; }
    var k = Math.min(1, dt * 4), kv = Math.min(1, dt * 3);
    SM.vx += ((T.x - SM.px) / dt - SM.vx) * kv; SM.vy += ((T.y - SM.py) / dt - SM.vy) * kv; SM.vz += ((T.z - SM.pz) / dt - SM.vz) * kv; SM.va += (angDiff(SM.pa, T.a) / dt - SM.va) * kv; SM.px = T.x; SM.py = T.y; SM.pz = T.z; SM.pa = T.a;
    SM.x += SM.vx * dt; SM.y += SM.vy * dt; SM.z += SM.vz * dt; SM.a += SM.va * dt;
    SM.x += (T.x - SM.x) * k; SM.y += (T.y - SM.y) * k; SM.z += (T.z - SM.z) * k; SM.a += angDiff(SM.a, T.a) * k;
    V.x = SM.x; V.y = SM.y; V.z = SM.z; V.a = SM.a; };

  /* ---- the radio: the driver's radio goes out to riders, who hear the same station, song and place in it ---- */
  window.RAD303 = function () { if (!(P && P.state === 'car' && RAD.on)) return 0; var S = RAD.seg || {};
    return { on: 1, st: RAD.st, src: S.k === 'real' && RAD.audio ? RAD.audio.getAttribute('src') || 0 : 0, ct: RAD.audio && S.k === 'real' ? +RAD.audio.currentTime.toFixed(1) : 0, sid: S.k === 'song' ? S.id || 0 : 0, ln: G.radioLine ? String(G.radioLine.s).slice(0, 160) : 0, who: G.radioLine ? G.radioLine.who || 0 : 0 }; };
  var RS = { src: null, sid: null, ct: -1, got: 0 };
  function stopMine() { if (RAD.audio) { try { RAD.audio.pause(); } catch (e) {} RAD.audio = null; } try { music.stop(); } catch (e) {} RS.src = null; RS.sid = null; }
  function rideRadio() { var pl = O.players[G.onlRid], r = pl && pl.s && pl.s.rad, now = performance.now();
    if (!r || !r.on || SV.radioOff) { if (RS.on) { stopMine(); RS.on = 0; RAD.on = false; G.radioLine = null; } return; }
    RS.on = 1; RAD.on = true; RAD.st = r.st; if (STATIONS[r.st]) G.radioName = STATIONS[r.st].name;
    if (r.ct !== RS.ct) { RS.ct = r.ct; RS.got = now; }
    if (r.src) { var want = r.ct + (now - RS.got) / 1000 + 0.2;
      if (RS.src !== r.src || !RAD.audio) { stopMine(); RS.src = r.src; var a = RAD.audio = new Audio(r.src); a.volume = typeof radVol === 'function' ? radVol() : 0.8; a.addEventListener('loadedmetadata', function () { try { a.currentTime = r.ct + (performance.now() - RS.got) / 1000 + 0.2; } catch (e) {} }); a.play().catch(function () {}); RAD.seg = { k: 'ride', t: 999 }; }
      else { try { if (Math.abs(RAD.audio.currentTime - want) > 1.5 && RAD.audio.readyState >= 1) RAD.audio.currentTime = want; if (typeof radVol === 'function') RAD.audio.volume = radVol(); } catch (e) {} } }
    else if (r.sid) { if (RS.sid !== r.sid) { stopMine(); RS.sid = r.sid; try { music.play(r.sid); } catch (e) {} RAD.seg = { k: 'ride', t: 999 }; } }
    else { if (RS.src || RS.sid) stopMine(); }
    G.radioLine = r.ln ? { who: r.who || (STATIONS[r.st] && STATIONS[r.st].dj) || 'Radio', s: r.ln, t: 0.5 } : null; }
  var sr = stepRadio; stepRadio = function (dt) { if (O.on && P && P.state === 'pass' && G.onlRid && !P.passNPC) { try { rideRadio(); } catch (e) {} return; }
    if (RS.on) { stopMine(); RS.on = 0; RAD.on = false; G.radioLine = null; } return sr.apply(this, arguments); };

  /* ---- other players' cars are solid: you can't walk through them, and your car bumps off theirs ---- */
  function circles(V) { var L = V.t.len, W = V.t.wid, f = [Math.sin(V.a), Math.cos(V.a)], r = W / 2 + 0.05, out = []; [-0.32, 0, 0.32].forEach(function (k) { out.push({ x: V.x + f[0] * L * k, z: V.z + f[1] * L * k, r: r }); }); return out; }
  function others() { var L = []; for (var k in O.players) { var p = O.players[k], s = p.s; if (!s || s.in || !s.v || !p.fv || p.fv.x === undefined || s.st === 'pass') continue; if (G.onlRid === k && P.state === 'pass') continue; L.push(p.fv); } return L; }
  var sf = stepFoot; stepFoot = function (dt) { var r = sf.apply(this, arguments); if (!O.on || G.interior || P.state !== 'foot') return r;
    others().forEach(function (V) { if (P.y > V.y + V.t.hgt - 0.1) return; circles(V).forEach(function (c) { var dx = P.x - c.x, dz = P.z - c.z, d = Math.hypot(dx, dz), m = c.r + 0.35; if (d < m && d > 1e-4) { P.x = c.x + dx / d * m; P.z = c.z + dz / d * m; } }); });
    return r; };
  var sv = stepVehicle; stepVehicle = function (v, inp, dt) { var r = sv.apply(this, arguments); if (!O.on || G.interior || !P || v !== P.veh || !v.t || v.t.cls === 'plane' || v.t.cls === 'heli') return r;
    var mine = circles(v), hit = 0; others().forEach(function (V) { if (V.t.cls === 'plane' || V.t.cls === 'heli' || Math.abs(V.y - v.y) > 2.5) return; circles(V).forEach(function (c) { mine.forEach(function (q) { var dx = q.x - c.x, dz = q.z - c.z, d = Math.hypot(dx, dz), m = c.r + q.r; if (d < m && d > 1e-4) { var push = (m - d); v.x += dx / d * push; v.z += dz / d * push; q.x += dx / d * push; q.z += dz / d * push; hit = Math.max(hit, 1); } }); }); });
    if (hit) { var spd = Math.abs(v.sp || 0); if (spd > 6) { sfx.play('crash'); CAM.shake = Math.max(CAM.shake, Math.min(0.6, spd / 40)); } v.sp = (v.sp || 0) * 0.5; if (v.vx !== undefined) { v.vx *= 0.5; v.vz *= 0.5; } P.x = v.x; P.z = v.z; }
    return r; };

  /* ---- planes: drawn tilting the way they're flying (nose up climbing, nose down diving) ---- */
  function flipped(fn, v) { if (!(v && v.t && v.t.cls === 'plane') || v.flip303) return fn(); v.flip303 = 1; v.pitch = -(v.pitch || 0); try { return fn(); } finally { v.pitch = -v.pitch; v.flip303 = 0; } }
  var dv = drawVeh; drawVeh = function (v) { var self = this, args = arguments; return flipped(function () { return dv.apply(self, args); }, v); };
  var dp = drawPlayer; drawPlayer = function () { var self = this, args = arguments; return flipped(function () { return dp.apply(self, args); }, P && (P.veh || P.passV)); };
})();
/* ==== c303 end ==== */
"""
if '/* ==== c303 begin ==== */' not in s:
    a = '/* ==== c301 end ==== */'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c303 in')
