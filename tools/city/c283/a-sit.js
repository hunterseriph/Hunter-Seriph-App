/* ---------- update 283 (his asks: fix how people sit in the Sand Sperm buggy, on the Spunk Rocket motorbike and on benches) ----------
   Riders are now fitted to each character's own body: the hips sit on the seat (not floating over it or sunk into it),
   the hands go to the buggy's steering wheel and the bike's grips, the feet to the buggy's footwell and the bike's pegs,
   and the body leans the way the seat makes you (back in the buggy, forward over the tank on the bike, legs either side
   of the tank). The fit is worked out once per character and seat. Riders tilt with the bike as it leans. On benches,
   people sit down onto the seat and back against the backrest.
   Also: on a controller, R2 is the only accelerator and L2 the only brake / reverse (cross and circle no longer drive). */
(function () {
  function MDl(x, y, z, a, p, r, s) { return MD(x, y, z, a || 0, p || 0, r || 0, s); }
  /* where the hands and feet end up for a pose (the same chain drawRig builds), with the hips at the origin */
  function limbs(rig, Q) { var D = rig.D, hips = MDl(0, 0, 0, 0, 0, 0, 1), tor = MM(hips, MDl(0, 0.02, 0, 0, Q.lean, 0)), out = {}, gy = (D.hand || 0.05) * 0.85;
    [0, 1].forEach(function (k) { var sx = k ? -D.shW : D.shW, a = Q.sh[k], up = MM(tor, MDl(sx, D.tor * 0.86, 0, a[2] || 0, -a[0], k ? -a[1] : a[1])), lo = MM(up, MDl(0, -D.au, 0, 0, -Q.el[k], 0)), h = MM(lo, MDl(0, -D.al - D.hand * 0.7, 0.02, 0, Math.PI, 0));
      out[k ? 'hR' : 'hL'] = mPt(h, 0, gy, 0);
      var hx = k ? -D.hipW : D.hipW, th = MM(hips, MDl(hx, -0.02, 0, 0, -Q.hip[k], Q.hab ? (k ? -Q.hab : Q.hab) : 0)), ll = MM(th, MDl(0, -D.lu, 0, 0, Q.kn[k], 0)); out[k ? 'fR' : 'fL'] = mPt(ll, 0, -D.ll, 0); });
    return out; }
  function d2(a, b) { var x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return x * x + y * y + z * z; }
  /* the seats: hips (vehicle space), hand and foot targets, the lean it wants, leg spread, and the cage height (buggy) */
  var SEAT = {
    buggy: { hip: [-0.27, 0.6, -0.12], lean: -0.2, hands: function () { var x = -0.27, y = 0.95, z = 0.38, t = 0.9, r = 0.17; return [0.5, Math.PI - 0.5].map(function (a) { return [x + Math.cos(a) * r, y + Math.sin(a) * r * Math.cos(t), z + Math.sin(a) * r * Math.sin(t) - 0.03]; }); },
      feet: [[-0.15, 0.5, 0.72], [-0.39, 0.5, 0.72]], hab: 0.05, roof: 1.5, wf: 0.5 },
    moto: { hip: [0, 1.04, -0.27], lean: 0.55, hands: function () { return [[0.27, 0.99, 0.44], [-0.27, 0.99, 0.44]]; }, feet: [[0.2, 0.47, -0.3], [-0.2, 0.47, -0.3]], hab: 0.25, wf: 1 } };
  var FIT = {};
  function fit(rig, kind) { var id = rig.__id || (rig.__id = Math.random().toString(36).slice(2)), key = id + ':' + kind; if (FIT[key]) return FIT[key];
    var S = SEAT[kind], D = rig.D, up = (D.tor + D.neck + (rig.drip ? 0.95 : rig.tbx ? 0.68 : 0.34)), sc = S.roof && !rig.drip ? clamp((S.roof - S.hip[1]) / up, 0.6, 1) : 1;
    var H = S.hands(), loc = function (p) { return [(p[0] - S.hip[0]) / sc, (p[1] - S.hip[1]) / sc, (p[2] - S.hip[2]) / sc]; }, TH = H.map(loc), TF = S.feet.map(loc);
    if (TH[0][0] < TH[1][0]) TH.reverse(); if (TF[0][0] < TF[1][0]) TF.reverse();   // the left hand (k 0) is on the +x side
    var Q = pose0(); Q.lean = S.lean; Q.hab = S.hab; Q.sh = [[1.2, 0.1, 0], [1.2, 0.1, 0]]; Q.el = [0.5, 0.5]; Q.hip = [1.4, 1.4]; Q.kn = [1.4, 1.4];
    var prm = [[Q, 'lean', null, -0.5, 1.0], [Q.sh[0], 0, null, -0.5, 3], [Q.sh[0], 1, null, -0.6, 1.2], [Q.sh[0], 2, null, -1, 1], [Q.el, 0, null, 0, 2.6], [Q.sh[1], 0, null, -0.5, 3], [Q.sh[1], 1, null, -0.6, 1.2], [Q.sh[1], 2, null, -1, 1], [Q.el, 1, null, 0, 2.6],
      [Q.hip, 0, null, -0.3, 2.3], [Q.kn, 0, null, 0, 2.7], [Q.hip, 1, null, -0.3, 2.3], [Q.kn, 1, null, 0, 2.7], [Q, 'hab', null, 0, 0.6]];
    function cost() { var o = limbs(rig, Q); return d2(o.hL, TH[0]) + d2(o.hR, TH[1]) + S.wf * (d2(o.fL, TF[0]) + d2(o.fR, TF[1])) + 0.02 * (Q.lean - S.lean) * (Q.lean - S.lean) + 0.004 * (Q.hab - S.hab) * (Q.hab - S.hab); }
    var c = cost(), st = 0.3; for (var it = 0; it < 90 && st > 0.004; it++) { var imp = false; for (var i = 0; i < prm.length; i++) for (var sg = -1; sg <= 1; sg += 2) { var p = prm[i], o = p[0][p[1]], n = clamp(o + sg * st, p[3], p[4]); if (n === o) continue; p[0][p[1]] = n; var cn = cost(); if (cn < c) { c = cn; imp = true; } else p[0][p[1]] = o; } if (!imp) st *= 0.55; }
    return (FIT[key] = { lean: Q.lean, sh: [Q.sh[0].slice(), Q.sh[1].slice()], el: Q.el.slice(), hip: Q.hip.slice(), kn: Q.kn.slice(), hab: Q.hab, sc: sc, err: c }); }
  window.FITSIT283 = fit;
  /* draw a rider on the buggy or the bike; false = not ours (the old code draws) */
  window.SIT283 = function (v, who) { var kind = v && v.t && (v.t.body === 'buggy' ? 'buggy' : v.t.body === 'moto' ? 'moto' : null); if (!kind) return false;
    if (who === P && window.FP213 && FP213()) return kind === 'buggy';   // first person: the buggy shows nobody (as before), the bike keeps its own
    var rig = who === P ? RIGS[P.rig || 'cumhead'] : who.rig; if (typeof rig === 'string' || rig === undefined) rig = rigOf(rig === undefined ? 0 : rig); if (!rig || !rig.D || rig === RIGS.steve) return false;
    var F = fit(rig, kind), S = SEAT[kind], Q = pose0(); Q.lean = F.lean; Q.sh = [F.sh[0].slice(), F.sh[1].slice()]; Q.el = F.el.slice(); Q.hip = F.hip.slice(); Q.kn = F.kn.slice(); Q.hab = F.hab; Q.y = -(rig.D.lu + rig.D.ll);
    Q.hy = kind === 'moto' ? 0 : 0.15 * Math.sin(G.t * 0.5 + (v.id || 0) * 7) * (who === P ? 0 : 1); Q.hp = kind === 'moto' ? -Math.min(0.5, F.lean * 0.8) : 0;   // on the bike the head comes up to look down the road
    Q.bp = v.pitch || 0; Q.br = v.roll || 0; var at = mPt(MD(v.x, v.y, v.z, v.a, v.pitch || 0, v.roll || 0), S.hip[0], S.hip[1], S.hip[2]);
    try { drawPerson(rig, at[0], at[1], at[2], v.a, Q, { noShadow: 1, still: 1, sc: F.sc }); } catch (e) {} return true; };

  var vi = vehInput; vehInput = function () { var o = vi.apply(this, arguments), gp = KIT.gamepad; if (gp && gp.buttons && P && P.veh && P.veh.t) { var c = P.veh.t.cls; if (c === 'car' || c === 'bike' || c === 'boat' || c === 'board') { o.thr = gp.buttons[7] ? gp.buttons[7].value : 0; o.brk = gp.buttons[6] ? gp.buttons[6].value : 0; } } return o; };
  /* ---- benches: down onto the seat and back against the backrest ---- */
  var sp = window.sitPose; if (sp) window.sitPose = function (kind) { var Q = sp.apply(this, arguments); if (Q && kind === 'bench') Q.sit283 = 1; return Q; };
  var pp = poseOfPlayer; poseOfPlayer = function () { var Q = pp.apply(this, arguments); if (Q && G.seat && !G.interior && G.seat.s && G.seat.s.kind === 'bench') Q.sit283 = 1; return Q; };
  var dp = drawPerson; drawPerson = function (rig, x, y, z, yaw, Q, o) { if (Q && Q.sit283 && !Q.sat283) { var r = typeof rig === 'string' ? rigOf(rig) : rig; if (r && r.D && r !== RIGS.steve) { Q.sat283 = 1; Q.y = -(r.D.lu + r.D.ll) + 0.07; Q.bodyZ = (Q.bodyZ || 0) - 0.07; Q.lean = Math.min(Q.lean || 0, 0) - 0.06; Q.kn[0] = Math.max(Q.kn[0], 1.5); Q.kn[1] = Math.max(Q.kn[1], 1.5); } } return dp.apply(this, arguments); };
})();
