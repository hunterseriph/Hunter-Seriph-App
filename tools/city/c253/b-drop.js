/* ---------- update 253: THE DROP (his playtest: "the nightclub could use some work") ----------
   - The speaker stacks stand on the floor either side of the stage (they hung in the air off its ends), clear of the
     vending machine, which now stands against the front wall by the door.
   - The VIP booths face the room, and you can sit in them.
   - Pulsar's stage is solid.
   - Seriph Radio is on in the club: Hunter Seriph FM's songs (his own) on the sound system, and outside in the street you
     can hear it faintly through the walls, the same as TB's.
   - Two pole dancers in black latex on the poles: they hold the pole and walk round it, spin, climb, hang and slide
     back down, and do body waves with their backs to it.
   - The bottles behind Jizzelle stand on the shelves facing the room with their labels out (they were inside the
     cabinet), on a mirrored back bar.
   - The bench that stood in front of the door is gone (nothing in the street stands in front of a door now). ---------- */
(function () {
  if (!window.ROOMS || !ROOMS.drop) return;
  /* ---- the dancers: black latex catsuits, thigh boots, long hair ---- */
  var bc = buildCityRigs; buildCityRigs = function () { bc.apply(this, arguments); if (RIGS.pole253a) return;
    var L = '#1e1c26', B = '#100e14';
    RIGS.pole253a = person({ skin: '#f0c8a0', shirt: L, legs: L, boot: B, hand: L, hair: '#12040a', long: 1, face: 'f_c1w0', fem: 1, plain: 1 });
    RIGS.pole253b = person({ skin: '#a87048', shirt: L, legs: L, boot: B, hand: L, hair: '#c4121c', long: 1, face: 'f_c3w1', fem: 1, plain: 1 });
    RIGS.pole253c = person({ skin: '#e0b090', shirt: L, legs: L, boot: B, hand: L, hair: '#e8d080', long: 1, face: 'f_c2w2', fem: 1, plain: 1 }); };
  try { if (RIGS.copM) buildCityRigs(); } catch (e) {}
  var POLES = [[5.2, 9.6], [12.8, 9.6]];
  /* one routine, twelve seconds round: walk round holding on, spin out, climb and hang, slide down, back to the pole */
  function poleState(p, t) { var T = (t + p.ph253) % 12, Q = { ang: 0, y: 0, r: 0.34, face: 0, ph: 'walk' };
    if (T < 3) { Q.ph = 'walk'; Q.ang = T * 1.1; }
    else if (T < 5) { Q.ph = 'spin'; var u = (T - 3) / 2; Q.ang = 3.3 + u * 6.8; Q.r = 0.3 + Math.sin(u * Math.PI) * 0.05; }
    else if (T < 8) { Q.ph = 'climb'; var u2 = (T - 5) / 3; Q.ang = 10.1 + u2 * 3.2; Q.y = Math.sin(Math.min(1, u2 * 1.6) * Math.PI / 2) * 1.05; Q.r = 0.24; }
    else if (T < 9.5) { Q.ph = 'slide'; var u3 = (T - 8) / 1.5; Q.ang = 13.3 + u3 * 4.2; Q.y = 1.05 * (1 - u3); Q.r = 0.26; }
    else { Q.ph = 'wave'; Q.ang = 17.5; Q.face = 1; Q.r = 0.2; Q.u = (T - 9.5) / 2.5; }
    return Q; }
  function posePole(Q, p) { var S = p.pole253s; if (!S) return; var t = G.t + p.ph253;
    Q.lean = 0; Q.twist = 0; Q.roll = 0; Q.hy = 0; Q.hp = 0.1; Q.bodyY = S.y; Q.bp = 0; Q.br = 0;
    if (S.ph === 'walk') { var w = t * 4.2; Q.hip[0] = Math.sin(w) * 0.35; Q.hip[1] = -Math.sin(w) * 0.35; Q.kn[0] = Math.max(0, -Math.sin(w)) * 0.5; Q.kn[1] = Math.max(0, Math.sin(w)) * 0.5; Q.sh[1] = [2.6, 0.5, 0]; Q.el[1] = 0.15; Q.sh[0] = [0.2, 0.3, 0.2]; Q.el[0] = 0.4; Q.roll = 0.08 * Math.sin(w); Q.hy = -0.4; }
    else if (S.ph === 'spin') { Q.sh[1] = [2.9, 0.2, 0]; Q.el[1] = 0.05; Q.sh[0] = [0.4, 1.4, 0]; Q.el[0] = 0.2; Q.hip[0] = 1.1; Q.kn[0] = 1.6; Q.hip[1] = -0.2; Q.kn[1] = 0.1; Q.br = -0.15; Q.hy = 0.3; }
    else if (S.ph === 'climb') { Q.sh[1] = [3.0, 0.15, 0]; Q.el[1] = 0.1; Q.sh[0] = [2.6, -0.3, 0]; Q.el[0] = 0.5; Q.hip[0] = 1.2; Q.kn[0] = 1.9; Q.hip[1] = 0.6; Q.kn[1] = 0.2; Q.br = -0.55 - 0.2 * Math.sin(t * 2); Q.bp = 0.15; Q.hy = 0.5; }
    else if (S.ph === 'slide') { Q.sh[1] = [3.0, 0.1, 0]; Q.el[1] = 0.05; Q.sh[0] = [1.6, 1.2, 0]; Q.el[0] = 0.1; Q.hip[0] = 0.9; Q.kn[0] = 1.5; Q.hip[1] = -0.1; Q.kn[1] = 0; Q.br = -0.3; Q.hy = -0.3; }
    else { var u = S.u || 0, wv = Math.sin(t * 3.2); Q.sh[0] = [2.7, -0.2, 0]; Q.el[0] = 0.4; Q.sh[1] = [2.7, -0.2, 0]; Q.el[1] = 0.4; Q.lean = 0.25 * wv; Q.hip[0] = 0.15 + 0.25 * Math.max(0, -wv); Q.hip[1] = 0.15 + 0.25 * Math.max(0, -wv); Q.kn[0] = 0.35 + 0.4 * Math.max(0, wv); Q.kn[1] = 0.35 + 0.4 * Math.max(0, wv); Q.bodyY = -0.18 * Math.max(0, wv) - 0.25 * Math.sin(u * Math.PI); Q.hy = 0.25 * Math.sin(t * 1.6); } }
  function stepPole(p) { var c = p.pole253, S = poleState(p, G.t); if (S.ph === 'walk') S.r = 0.3; p.pole253s = S; var a = S.ang, x = c[0] + Math.sin(a) * S.r, z = c[1] + Math.cos(a) * S.r;
    p.x = x; p.z = z; p.vx = p.vz = 0; p.sp = 0; p.y = 0.5; p.fixY = 0.5;
    p.a = S.face ? Math.atan2(x - c[0], z - c[1]) : a + Math.PI / 2 + Math.PI; /* walking round: the pole at her right hand; the wave: her back to it */ }
  /* ---- in the club: swap the two podium dancers for the pole dancers, the booths you can sit in ---- */
  var oe = onEnterShop; onEnterShop = function (id) { var r = oe.apply(this, arguments); if (id !== 'drop' || !G.interior || G.interior.home) return r;
    try { PEDS = PEDS.filter(function (q) { return !(q.inside === 'drop' && q.fixY === 0.5 && !q.who && !q.pole253); });
      if (!RIGS.pole253a) buildCityRigs();
      POLES.forEach(function (c, i) { var p = makePed({ x: c[0], z: c[1] + 0.34, a: 0, kind: 'cit', rig: RIGS[['pole253a', 'pole253b', 'pole253c'][(i + Math.floor(Math.random() * 3)) % 3]], state: 'idle', keep: 1 }); p.inside = 'drop'; p.god = 1; p.pole253 = c; p.ph253 = i * 6.1 + Math.random() * 2; p.danceT = 0; p.pose = posePole; p.ctl = function (q) { q.vx = q.vz = 0; q.sp = 0; }; stepPole(p); }); } catch (e) {}
    return r; };
  // a pink spotlight on each pole
  var di = drawInterior; drawInterior = function () { var r = di.apply(this, arguments); var I = G.interior; if (I && I.id === 'drop' && I.RM && I.RM.drop243 && !I.RM.drop243.pl253) { I.RM.drop243.pl253 = 1; POLES.forEach(function (c) { I.RM.drop243.L.push({ x: c[0], y: 3.6, z: c[1] - 0.6, r: 4.5, c: [1, 0.45, 0.75], k: 1.5 }); }); } return r; };
  var spd = stepPeds; stepPeds = function (dt) { var r = spd.apply(this, arguments); if (G.interior && G.interior.id === 'drop') PEDS.forEach(function (p) { if (p.pole253) stepPole(p); }); return r; };
  // the booths: a seat each, once the room has been built
  setInterval(function () { try { var I = G.interior; if (!I || I.id !== 'drop' || I.home || !I.RM || !I.RM.seats253 || !G.indoorUses) return; if (G.indoorUses.some(function (u) { return u.seat253; })) return;
      I.RM.seats253.forEach(function (st) { G.indoorUses.push({ seat253: 1, x: st.x + Math.sin(st.a) * 0.55, z: st.z + Math.cos(st.a) * 0.55, r: 0.5, label: 'SIT DOWN', fn: function () { sitDown(st); } }); }); } catch (e) {} }, 400);

  /* ---- Seriph Radio: in the club, and faint in the street outside ---- */
  var AU = null; function radio() { if (AU) return AU; var L = window.CCNRADIO && CCNRADIO.hs; if (!L || !L.length) return null; var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { var ctx = new AC(), el = new Audio(), src = ctx.createMediaElementSource(el), lp = ctx.createBiquadFilter(), gain = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 20000; src.connect(lp); lp.connect(gain); gain.connect(ctx.destination); gain.gain.value = 0;
      var order = L.slice().sort(function () { return Math.random() - 0.5; }), idx = 0; function next() { el.src = order[idx++ % order.length]; el.play().catch(function () {}); } el.addEventListener('ended', next); el.addEventListener('error', function () { setTimeout(next, 500); });
      AU = { ctx: ctx, el: el, gain: gain, lp: lp, next: next, on: false }; } catch (e) { AU = false; } return AU; }
  window.DROPRADIO253 = function () { return AU && AU.on; };
  function door() { try { return SHOPS.drop && doorOf(SHOPS.drop.b); } catch (e) { return null; } }
  setInterval(function () { if (!window.G || !P || !SHOPS.drop) return; var D = door(); if (!D) return; var I = G.interior, inside = I && I.id === 'drop' && !I.home && !I.flat, d = Math.hypot(P.x - D.x, P.z - D.z), vol = inside ? 0.5 : !I && d < 34 ? 0.11 * (1 - d / 34) : 0;
    if (sfx.muted || document.hidden || G.mode === 'title' || (window.MINI236 && MINI236.on())) vol = 0; try { if (window.sndV) vol *= sndV('radio'); } catch (e) {}
    if (vol <= 0 && !(AU && AU.on)) return; var A = radio(); if (!A) return;
    if (vol > 0 && !A.on) { A.on = true; try { A.ctx.resume(); } catch (e) {} if (!A.el.src) A.next(); else A.el.play().catch(function () {}); }
    if (vol <= 0 && A.on && !(d < 45 && !I)) { A.on = false; A.el.pause(); }
    var t = A.ctx.currentTime; A.gain.gain.setTargetAtTime(vol, t, 0.4); A.lp.frequency.setTargetAtTime(inside ? 20000 : 700, t, 0.3); }, 250);
  // the club's own synth tune is not played over the radio any more
  var oe2 = onEnterShop; onEnterShop = function (id) { var r = oe2.apply(this, arguments); if (id === 'drop' && window.CCNRADIO && CCNRADIO.hs && CCNRADIO.hs.length) { try { music.stop(); } catch (e) {} } return r; };
})();
