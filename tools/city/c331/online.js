/* ---------- update 331 (his report, playing online with a friend: "got in a car and it duplicated, we couldnt see each
   other on top of my motorbike, we tried to text each other in game but it wouldnt work for him") ----------
   CARS: the cars that always stand in the same place (the cast's cars, helicopters, planes, moored boats, ambulances) were
   there twice for whoever joined: their own and the host's, on the same spot. Whoever joined now has only the host's. Bikes,
   boats and aircraft are jumped onto at once, and that never told the host to take his away. A car lent to a friend is still
   yours when he leaves it.
   BIKES AND BOARDS: whoever is riding one is drawn, and the Spunk Rocket has room for one more on the back. */
(function () {
  function on() { return window.ONL && ONL.on && ONL.me && P; }
  function client() { return on() && ONL.role === 'client'; }
  function synced() { return client() && G.netSync; }
  var OWNSET = { forklift: 1, artic: 1, jetski: 1 }, TOOK = {}, LENT = {};
  function touched(v) { return v.mine || v.owned || v.mission || v === P.veh || P.ent && P.ent.v === v; }
  /* buses on their rounds, forklifts, lorries and hire jet skis carry a job with them, so everybody keeps their own */
  window.LOC331 = function (v) { return !!v.b313 || OWNSET[v.type] && !v.unit319 && !touched(v); };
  var mv = makeVeh; makeVeh = function (type, x, z) { var v = mv.apply(this, arguments); if (v) v.s331 = [x, z]; return v; };

  /* ---- nothing stands there twice ---- */
  function always(v) { if (v.pup || touched(v) || v.phone || v.ride322 || v.unit319 || v.pierBoat || v.rival || OWNSET[v.type] || v.b313 || v.ai && v.ai.cop) return false;
    if (v.cast243 || v.type === 'ambulance' || v.type === 'paramedic') return true; var c = v.t.cls; if (c === 'heli' || c === 'plane' || c === 'boat') return true;
    for (var i = 0; i < VEH.length; i++) { var q = VEH[i]; if (q.pup && q.type === v.type && Math.abs(q.x - v.x) < 3 && Math.abs(q.z - v.z) < 3) return true; } return false; }
  function prune() { if (!synced()) return; var gone = VEH.filter(always); if (!gone.length) return; VEH = VEH.filter(function (v) { return gone.indexOf(v) < 0; }); PEDS = PEDS.filter(function (p) { return !p.inVeh || gone.indexOf(p.inVeh) < 0; }); }
  var cn = carNear; carNear = function () { prune(); return cn.apply(this, arguments); };

  /* ---- taking one ---- */
  function take(v) { ONL.sendTo(ONL.hostMe, { t: 'atake', id: v.nid }); delete PUPV[v.nid]; v.pup = 0; v.tg = null; v.mine = 1; if (v.driver && v.driver !== P) v.driver.mine = 1; }
  var st = ONL.sendTo; ONL.sendTo = function (to, m) { if (m && m.t === 'atake') TOOK[m.id] = performance.now(); return st.apply(this, arguments); };
  var gp = guestPop; guestPop = function (m) { if (m && m.v) { var n = performance.now(); m.v = m.v.filter(function (q) { return !(TOOK[q[0]] && n - TOOK[q[0]] < 3000); }); } return gp.apply(this, arguments); };
  var at = ONLMSG.atake, ag = ONLMSG.agive;
  ONLMSG.atake = function (m) { if (ONL.role === 'host') { var v = VEH.filter(function (q) { return q.nid === m.id; })[0]; if (v && v === P.veh) { ONL.sendTo(m.from, { t: 'anope', id: m.id }); return; } LENT[m.from] = v ? { type: v.type, owned: v.owned, slot: v.slot, keep: v.keep, cust: v.cust, col: v.col } : null; } return at.apply(this, arguments); };
  ONLMSG.anope = function (m) { if (!client() || P.state !== 'car' || !P.veh || P.veh.nid !== m.id) return; var v = P.veh; exitVehicle(true); VEH = VEH.filter(function (q) { return q !== v; }); toast('Somebody beat you to it.'); };
  ONLMSG.agive = function (m) { var n = VEH.length, r = ag.apply(this, arguments), L = LENT[m.from], v = VEH[VEH.length - 1]; if (ONL.role !== 'host' || VEH.length <= n || !L || !v || v.type !== L.type) return r; LENT[m.from] = null;
    var out = L.owned && L.slot !== undefined && VEH.some(function (q) { return q !== v && q.owned && q.slot === L.slot && !q.dead; }); v.keep = out ? 0 : L.keep; if (L.owned && !out) { v.owned = 1; v.slot = L.slot; } if (L.cust) { v.cust = L.cust; try { applyCust(v); } catch (e) {} } v.col = L.col; return r; };
  /* a forklift, lorry or jet ski that somebody drives off goes from its place for everybody */
  ONLMSG.afix = function (m) { VEH = VEH.filter(function (v) { if (v.type !== m.k || v.pup || touched(v) || !v.s331 || Math.hypot(v.s331[0] - m.x, v.s331[1] - m.z) > 4 || Math.hypot(v.x - m.x, v.z - m.z) > 6) return true; v.mine = 1; return false; }); };
  var sf = stepFun; stepFun = function (dt) { try { if (on() && P.state === 'car' && P.veh) { var v = P.veh; if (v.pup && synced()) take(v);
      if (OWNSET[v.type] && v.s331 && !v.f331 && !v.unit319 && !v.mission) { v.f331 = 1; for (var k in ONL.players) ONL.sendTo(k, { t: 'afix', k: v.type, x: v.s331[0], z: v.s331[1] }); } } } catch (e) {}
    var r = sf.apply(this, arguments); prune(); if (on() && P.state === 'pass' && !P.passNPC && G.onlRid && P.passV && (P.passV.t.cls === 'board' || P.passV.t.cls === 'bike' && !P.passV.t.carry)) { leavePass(); G.onlRid = 0; } return r; };

  /* ---- who is on the bike or the board ---- */
  VT.moto.carry = 1; if (window.SEAT283) SEAT283.pill331 = { hip: [0, 1.12, -0.66], lean: 0.3, hands: function () { return [[0.2, 1.16, -0.16], [-0.2, 1.16, -0.16]]; }, feet: [[0.24, 0.6, -0.62], [-0.24, 0.6, -0.62]], hab: 0.3, wf: 1 };
  var pl = passLocal; passLocal = function (v) { return v && v.type === 'moto' ? [0, 1.0, -0.62] : pl.apply(this, arguments); };
  var ds = drawSeated; drawSeated = function (rig, v, yaw, aim, held) { if (v && v.type === 'moto' && !aim && window.SIT283) { var w = {}; for (var k in { x: 1, y: 1, z: 1, a: 1, pitch: 1, roll: 1, id: 1 }) w[k] = v[k]; w.t = { body: 'pill331' }; if (SIT283(w, { rig: typeof rig === 'string' ? RIGS[rig] : rig })) return; } return ds.apply(this, arguments); };
  function rider(V, rig) { var c = V.t.cls; if (V.t.body === 'moto' && window.SIT283 && SIT283(V, { rig: rig })) return; if (V.type === 'skate' && V.sk331) { V.rid319 = 0; if (SKV319.other(rig, V)) return; V.sk331 = 0; }
    var Q = pose0(), h = c === 'board' ? 0.15 : 0.35, rl = V.roll || 0; Q.grip283 = 3; if (c === 'board') poseRideStand(Q); else { poseSit(Q); Q.y = -0.35; Q.bp = V.pitch || 0; } Q.br = rl; drawPerson(rig, V.x + Math.cos(V.a) * Math.sin(rl) * h, V.y + h * Math.cos(rl), V.z - Math.sin(V.a) * Math.sin(rl) * h, V.a, Q, { noShadow: 1 }); }
  var fx = drawFx; drawFx = function () { var k, p, V; if (on()) for (k in ONL.players) { V = ONL.players[k].fv; if (V && V.type === 'skate' && window.SKV319) { V.sk331 = ONL.players[k].s && ONL.players[k].s.r === 'cumhead' && window.CH3D && CH3D.ok() ? 1 : 0; if (V.sk331) V.rid319 = G.t; } }
    var r = fx.apply(this, arguments); if (on()) for (k in ONL.players) { p = ONL.players[k]; V = p.fv; if (!p.s || !p.s.v || !V || V.x === undefined || p.dx === undefined || p.s.st === 'pass' || V.t.cls !== 'bike' && V.t.cls !== 'board' || dist2(V.x, V.z, CAM.x, CAM.z) > 14400) continue; try { rider(V, RIGS[p.s.r] || RIGS.cumhead); } catch (e) {} } return r; };
  /* getting on with a friend comes before a joint */
  var nu = nearestUse; nearestUse = function () { var u = nu.apply(this, arguments); if (!on() || NET.role || !u || !/^(SPARK A JOINT|STUB IT OUT)/.test(u.label || '')) return u; var v = canBoard(); if (!v) return u; var n = 'THEM'; for (var k in ONL.players) if (ONL.players[k].fv === v) n = String(ONL.players[k].name).toUpperCase(); return { x: v.x, z: v.z, r: v.t.len * 0.6 + 2.2, pass: 1, label: 'RIDE WITH ' + n, fn: boardPass }; };
})();
