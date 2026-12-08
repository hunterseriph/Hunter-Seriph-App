/* ---------- update 212b (his asks, from his playtest as TB online) ----------
   - "when sitting on a bench as another character they seem to be higher than the bench": everyone sits on the seat
     now, whatever the length of their legs (TB's are a lot longer than Cumhead's).
   - "the joint doesnt come to the mouth when playing as another character": the arm that brings the joint up is fitted
     to each character's own arms and head, so it reaches their lips.
   - "when leaving on a bike the bike leans but the player doesnt": the rider leans with the bike (in the main file).
   - "these fence posts seem to be scattered everywhere, they should line paths and roads and should break when you run
     over them": the odd bits of fence in the fields are gone; wooden post-and-rail fences run along both sides of the
     country roads and tracks, in long runs with gaps, and each length breaks and flies when a car hits it.
   - "theres weird roads": where two roads left a junction almost side by side, they overlapped into a wide wedge of
     tarmac. The narrower one now turns off properly before curving back onto its way. Zebra crossings are only painted
     where there is a pavement (none at country junctions).
   - "cars a still driving through the bridge at some spots, also the game wont let you sail a boat underneath them":
     the bridge sides are solid now (a car can no longer go over the edge of a deck), and boats sail under any bridge
     with room under it (the water under the deck was counted as land). ---- */
(function () {
  /* ---- the joint to each character's mouth (fitted with tools: _armfit) ---- */
  var MOUTH = { tb: [0.909, -1.102, 0.48, 2.072], laboozie: [1.128, -0.659, 0.45, 1.859], greebo: [1.788, -0.446, 0.43, 1.462], spermaid: [1.377, -0.305, 0.45, 1.496], pulsar: [1.709, -0.098, 0.48, 0.869],
    amy: [1.347, -0.326, 0.45, 1.729], kaya: [1.347, -0.326, 0.45, 1.729], bonjo: [1.347, -0.326, 0.45, 1.729], t: [1.347, -0.326, 0.45, 1.729] }, PERSON = [1.348, -0.391, 0.45, 1.678], CUM = SMK.mouth.slice();
  function mouthFor(rig) { return rig === 'cumhead' ? CUM : MOUTH[rig] || PERSON; }
  /* how much longer (or shorter) a character's legs are than Cumhead's, which the seats were made for */
  function legs(rig) { var R = RIGS[rig]; return R && R.D ? R.D.lu + R.D.ll - 0.66 : 0; }
  var po = poseOfPlayer; poseOfPlayer = function () { var rig = (P && P.rig) || 'cumhead'; SMK.mouth = mouthFor(rig); var Q = po.apply(this, arguments); SMK.mouth = PERSON;
    if (Q && G.seat && rig !== 'cumhead') { var d = legs(rig); if (d) { Q.y -= d; if (d > 0) { Q.kn[0] = (Q.kn[0] || 0) + d * 0.6; Q.kn[1] = (Q.kn[1] || 0) + d * 0.6; } } } return Q; };
  SMK.mouth = PERSON; /* the people of Cum City are built like everyone else, not like Cumhead */
  window.LEANS212 = 1;
  /* ---- fences along the country roads ---- */
  KNOCKABLE.fence = 1;
  var sd = sfDraw; sfDraw = function (m, kind, x, y, z, a, g) { if (kind !== 'fence') return sd.apply(this, arguments); var c = Math.cos(a), s = Math.sin(a); function L(lx) { return [x + lx * c, z - lx * s]; }
    [-1.25, 1.25].forEach(function (k) { var p = L(k); boxR(m, p[0], p[1], a, 0.07, 0.07, y - 0.1, y + 1.0, '#5a3a20', 'plank'); boxR(m, p[0], p[1], a, 0.085, 0.085, y + 1.0, y + 1.04, '#4a2e18'); });
    [0.38, 0.78].forEach(function (h) { var p = L(0); boxR(m, p[0], p[1], a, 1.3, 0.035, y + h, y + h + 0.11, '#7a5230', 'plank'); }); };
  var PG = null; function nearPOI(x, z) { if (!PG) { PG = {}; (window.POIS || []).forEach(function (q) { var r = (q.R || q.r || 10) + 22; for (var gx = Math.floor((q.x - r) / 32); gx <= Math.floor((q.x + r) / 32); gx++) for (var gz = Math.floor((q.z - r) / 32); gz <= Math.floor((q.z + r) / 32); gz++) (PG[gx + ',' + gz] = PG[gx + ',' + gz] || []).push([q.x, q.z, r]); }); } var L = PG[Math.floor(x / 32) + ',' + Math.floor(z / 32)]; return !!(L && L.some(function (q) { return Math.hypot(x - q[0], z - q[1]) < q[2]; })); } /* no fences across the paths and drives of the clinics, farms, motel and the rest */
  function natGround(k) { return k === K_GRASS || k === K_FIELD || k === K_FOREST || k === K_DIRT || k === K_SAND; }
  var bs = buildStreet; buildStreet = function (M0, GLOW, x0, z0, CS, lamps, first) { var r = bs.apply(this, arguments);
    var seen = {}; near(EGRID, x0 + CS / 2, z0 + CS / 2, CS * 0.75).forEach(function (E) { if (seen[E.__ri] || E.off) return; seen[E.__ri] = 1; var hw = E.w / 2, step = 2.6;
      [1, -1].forEach(function (sd2) { var off = hw + (E.track ? 1.6 : 3.2); for (var s = 0; s < E.len; s += step) { var run = Math.floor(s / 46), on = hash2(E.__ri, run * 2 + (sd2 > 0 ? 1 : 0), 77);
          if (on > 0.55) continue; var mm = s % 46; if (mm > 40) continue; /* runs of about forty metres, with gaps */
          var p = edgeAt(E, s + step / 2, false, sd2 * off); if (p.x < x0 || p.x >= x0 + CS || p.z < z0 || p.z >= z0 + CS) continue;
          var a0 = RN[E.a], a1 = RN[E.b]; if (Math.hypot(p.x - a0.x, p.z - a0.z) < 16 || Math.hypot(p.x - a1.x, p.z - a1.z) < 16) continue;
          if (!natGround(kAt(p.x, p.z)) || roadF(p.x, p.z) < 1.2 || bldAt(p.x, p.z) || nearPOI(p.x, p.z)) continue; var far = edgeAt(E, s + step / 2, false, sd2 * (off + 4)); if (kAt(far.x, far.z) === K_PAVE || isWaterK(kAt(far.x, far.z))) continue;
          var y = groundY(p.x, p.z), a = Math.atan2(p.dx, p.dz) + Math.PI / 2; if (Math.abs(groundY(p.x + p.dx * 1.3, p.z + p.dz * 1.3) - groundY(p.x - p.dx * 1.3, p.z - p.dz * 1.3)) > 0.9) continue;
          var kp = kpDraw('fence', p.x, y, p.z, a); if (kp === false) continue; if (!kp) sfDraw(M0, 'fence', p.x, y, p.z, a, GLOW); if (first) addPost(p.x, p.z, 0.9, y, y + 1.05, kp || undefined); } }); });
    return r; };
  /* ---- junctions where two roads left side by side ---- */
  (function () { var fixed = 0;
    RN.forEach(function (nd, ni) { if (nd.e.length < 3) return; var pv = 0; for (var q = 0; q < 12; q++) if (kAt(nd.x + Math.cos(q * 0.52) * 18, nd.z + Math.sin(q * 0.52) * 18) === K_PAVE) pv++; if (pv) return;
      var L = nd.e.map(function (ei) { var E = RE[ei], st = E.a === ni, m = edgeAt(E, Math.min(8, E.len / 2), !st, 0); return { E: E, st: st, d: [m.x - nd.x, m.z - nd.z], a: Math.atan2(m.x - nd.x, m.z - nd.z) }; }).filter(function (q) { return !q.E.off; });
      for (var i = 0; i < L.length; i++) for (var j = i + 1; j < L.length; j++) { var A = L[i], B = L[j], ang = angDiff(A.a, B.a); if (Math.abs(ang) > 0.55) continue;
        var T = A.E.w < B.E.w || (A.E.w === B.E.w && A.E.len < B.E.len) ? A : B, O = T === A ? B : A; if (T.E.len < 50 || T.E.reshaped) continue; T.E.reshaped = 1;
        var side = angDiff(O.a, T.a) > 0 ? 1 : -1, na = O.a + side * 0.95, u = [Math.sin(na), Math.cos(na)], S = Math.min(48, T.E.len * 0.45);
        var pts = T.st ? T.E.pts.slice() : T.E.pts.slice().reverse(), cum = [0]; for (var k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
        var ki = 1; while (ki < pts.length - 1 && cum[ki] < S) ki++; var P3 = pts[ki], P2b = pts[Math.max(0, ki - 1)], t2 = [P3[0] - P2b[0], P3[1] - P2b[1]], tl = Math.hypot(t2[0], t2[1]) || 1; t2 = [t2[0] / tl, t2[1] / tl];
        var P0 = pts[0], S2 = cum[ki], B1 = [P0[0] + u[0] * S2 * 0.42, P0[1] + u[1] * S2 * 0.42], B2 = [P3[0] - t2[0] * S2 * 0.35, P3[1] - t2[1] * S2 * 0.35], n = Math.max(6, Math.ceil(S2 / 1.5)), nw = [];
        for (var q2 = 0; q2 < n; q2++) { var t = q2 / n, it = 1 - t; nw.push([it * it * it * P0[0] + 3 * it * it * t * B1[0] + 3 * it * t * t * B2[0] + t * t * t * P3[0], it * it * it * P0[1] + 3 * it * it * t * B1[1] + 3 * it * t * t * B2[1] + t * t * t * P3[1]]); }
        pts = nw.concat(pts.slice(ki)); if (!T.st) pts.reverse(); T.E.pts = pts; var c2 = [0]; for (var k2 = 1; k2 < pts.length; k2++) c2.push(c2[k2 - 1] + Math.hypot(pts[k2][0] - pts[k2 - 1][0], pts[k2][1] - pts[k2 - 1][1])); T.E.cum = c2; T.E.len = c2[c2.length - 1];
        for (var k3 = 0; k3 < pts.length - 1; k3++) { var a = pts[k3], b = pts[k3 + 1]; gridAdd(EGRID, Math.min(a[0], b[0]) - 8, Math.min(a[1], b[1]) - 8, Math.max(a[0], b[0]) + 8, Math.max(a[1], b[1]) + 8, T.E); }
        fixed++; }
    });
    if (fixed && typeof RFU !== 'undefined') for (var kk in RFU) delete RFU[kk];
    window.JFIX212 = fixed; })();
  /* ---- bridges: solid sides for cars, room underneath for boats ---- */
  var BU = {}; window.boatUnder212 = function (x, z) { var k = Math.floor(x / CT) + ',' + Math.floor(z / CT); if (BU[k] !== undefined) return BU[k]; var b = typeof bridgeY200 === 'function' ? bridgeY200(x, z) : null; return (BU[k] = b !== null && b - WATERY > 2.0); };
  (function () { if (typeof BSPAN === 'undefined') return; BSPAN.forEach(function (S) { var P2 = S.pts; if (!P2) return; var hw = S.hw || 5;
      for (var q = 0; q < P2.length; q++) { var p = P2[q], k = kAt(p.x, p.z); if (k !== K_BRIDGE && !isWaterK(k)) continue; [1, -1].forEach(function (sg) { var x = p.x - p.dz * (hw + 0.35) * sg, z = p.z + p.dx * (hw + 0.35) * sg; addPost(x, z, 0.32, p.y - 0.15, p.y + 1.2); }); } }); })();
})();
/* ---- update 212e (his ask: "you only take one toke on a joint, we need to make it so you have atleast 5 if youre walking,
   and infinite if youre standing still. also the effect needs to be at max while youre smoking and the timer goes down
   when you stop smoking"): a joint lasts. Standing still you keep smoking it for as long as you like (STUB IT OUT puts
   it out); walking, you get at least five tokes before it is finished. While you smoke the high is full on; when you
   stop, the ninety second timer starts going down. ---- */
(function () {
  var CYC = 8.5;
  function endSmoke(msg) { if (!G.smk) return; var n = G.smk.toke; G.smk = null; G.stim = 90; toast(msg || (n >= 5 ? 'That one is done. The high stays with you a while.' : 'You stub it out. The high stays with you a while.')); }
  window.endSmoke212 = endSmoke;
  startSmoke = function () { if (G.smk || (SV.joints || 0) <= 0) return; SV.joints--; G.smk = { t: 0, toke: 0 }; P.hp = Math.min(Math.max(SV.maxHp, P.hp), P.hp + 25); sfx.play('blip'); G.high = Math.max(G.high || 0, 0.5);
    toast(pick(['You spark one up.', 'A long drag. The streetlights go soft at the edges.', 'You light up. Somewhere a dog laughs.'])); };
  stepSmoke = function (dt) { var S = G.smk; if (!S) return; if (P.state !== 'foot' || G.seat || (G.interior && !G.interior.smoke240)) { endSmoke(); return; } /* update 240: a joint bought in from the stash is smoked indoors too */ S.t += dt; var tk = Math.floor(S.t / CYC); if (tk > S.toke) { S.toke = tk; if (tk === 1) { bigText('COMBAT JOINT', 'Full on while you smoke', '#ff2630', 2.2); CAM.shake = 0.3; } }
    if (S.t > CYC * 0.45) { G.high = Math.min(1, Math.max(G.high || 0, 0.5) + dt * 0.4); G.stim = 90; } /* full on, and the timer holds while you smoke */
    var moving = Math.hypot(P.vx || 0, P.vz || 0) > 0.4; if (moving && S.toke >= 5 && (S.t % CYC) > CYC * 0.8) endSmoke(); };
  var nu = nearestUse; nearestUse = function () { var u = nu(); if (u || !G.smk || P.state !== 'foot' || (G.interior && !G.interior.smoke240)) return u; return { x: P.x, z: P.z, r: 99, label: 'STUB IT OUT', fn: function () { endSmoke(); } }; };
})();
/* ---- update 212f (his report: "after playing as another character for a while it turned me back in to cumhead when i
   shouldnt"): getting wasted or busted makes a fresh player, and the fresh one was always Cumhead. Online, you stay the
   character you picked through every respawn, hospital trip and arrest. ---- */
(function () { var np = newPlayer; newPlayer = function () { var r = np.apply(this, arguments); var O = window.ONL; if (O && O.on && O.me && O.me.char && P) P.rig = (CAST[O.me.char] && CAST[O.me.char].rig) || O.me.char; return r; }; })();
