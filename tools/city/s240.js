/* ---------- update 240 (his asks):
   1. Spooger Eats: pick how many you want (1, 2, 3, 5 or 10) before you order; the price is for the lot.
   2. Ordering Spooger Eats at home (your houses, your flat, the Clubhouse): no courier hunting for a road. There is a
      knock at the door, Cumhead goes and opens it, the Spooger Eats courier is stood there with the bag, says his line,
      hands it over, Cumhead takes it, the door shuts.
   3. The radio at home works (it kept switching itself off because you were not in a car), and the boombox in the
      Clubhouse and your flat sits on its own little table.
   4. A joint from the Clubhouse stash is smoked there and then, with the smoking animation (it used to be put out the
      moment it was lit because you were indoors).
   5. The beds (the Clubhouse, your flat, the houses) are proper beds: a wooden frame on legs, a mattress, a duvet that
      hangs over the sides with the sheet turned down at the top, two plump pillows, a buttoned velvet headboard with a
      wooden cap and a throw across the foot.
   6. The CUMHEAD CLAW is a real 3D claw machine you play in the room, like the UFO Catchers in the Yakuza games: the
      camera goes up to the glass, the prizes are 3D plushies (Cumhead, Spermaid, TB's gimp, Steve, Blumhead's egg,
      Pulsar's octopus, a duck, the Spunky Ball), and you play it the Yakuza way: hold A to send the claw right, let go;
      hold A to send it back, let go and it drops. The arms close on whatever is under them; centred, it holds; off
      centre, it can slip on the way up or on the way to the chute. Whatever falls in the chute is yours. Y (C) swaps
      between the front and the side view so you can judge the depth. $10 for two goes.
   ---------- */
(function () {
  /* ================= 5. the bed ================= */
  function dk(h, k) { var c = hexrgb(h); return '#' + c.map(function (v) { var x = Math.max(0, Math.min(255, Math.round(v * k))).toString(16); return x.length < 2 ? '0' + x : x; }).join(''); } // a darker hex (shade() gives rgb(), which the mesh colours cannot read)
  window.BED240 = function (m, g, x0, z0, x1, z1, ax, acc, pal) { // the head is at the far end of ax ('x' or 'z'); pal (update 241) recolours it
    acc = acc || '#8a0c18'; pal = pal || {}; var wood = pal.wood || '#3a2416', dark = pal.dark || '#2a1a10', cream = pal.cream || '#f4efe2', pil = pal.pillow || '#ffffff', head = pal.head || dk(acc, 0.7), btn = pal.btn || dk(acc, 0.4);
    function B(u0, v0, y0, u1, v1, y1, col) { if (ax === 'x') boxC(m, x0 + u0, y0, z0 + v0, x0 + u1, y1, z0 + v1, col); else boxC(m, x0 + v0, y0, z0 + u0, x0 + v1, y1, z0 + u1, col); }
    function E(u, v, y, ru, rv, ry, col) { if (ax === 'x') ell(m, x0 + u, y, z0 + v, ru, ry, rv, col, 8, 4); else ell(m, x0 + v, y, z0 + u, rv, ry, ru, col, 8, 4); }
    var L = ax === 'x' ? x1 - x0 : z1 - z0, Wd = ax === 'x' ? z1 - z0 : x1 - x0, hb = 0.12;
    [[0.05, 0.05], [0.05, Wd - 0.05], [L - hb - 0.05, 0.05], [L - hb - 0.05, Wd - 0.05]].forEach(function (q) { B(q[0] - 0.05, q[1] - 0.05, 0, q[0] + 0.05, q[1] + 0.05, 0.2, dark); });
    B(0, 0, 0.18, L - hb, Wd, 0.34, wood); B(-0.01, -0.01, 0.31, L - hb + 0.01, Wd + 0.01, 0.34, '#4a3020');
    B(0.04, 0.04, 0.34, L - hb - 0.02, Wd - 0.04, 0.56, cream);
    // the duvet: over the top and hanging down the sides and the foot
    var dEnd = L - hb - 0.62; B(0.0, 0.0, 0.56, dEnd, Wd, 0.64, acc); B(-0.02, -0.02, 0.3, dEnd, 0.0, 0.64, acc); B(-0.02, Wd, 0.3, dEnd, Wd + 0.02, 0.64, acc); B(-0.02, -0.02, 0.3, 0.0, Wd + 0.02, 0.64, acc);
    B(dEnd - 0.16, 0.0, 0.64, dEnd, Wd, 0.67, cream); B(dEnd, 0.04, 0.56, dEnd + 0.04, Wd - 0.04, 0.665, cream); // the sheet turned down
    for (var r = 1; r < 4; r++) B(r * dEnd / 4 - 0.01, 0.0, 0.64, r * dEnd / 4 + 0.01, Wd, 0.645, dk(acc, 0.75)); // stitching
    B(0.12, -0.03, 0.645, 0.46, Wd + 0.03, 0.665, pal.throwc || '#12040a'); B(0.2, -0.031, 0.666, 0.24, Wd + 0.031, 0.668, '#c4121c'); B(0.34, -0.031, 0.666, 0.38, Wd + 0.031, 0.668, '#c4121c'); // the throw
    var pu = L - hb - 0.3; E(pu, Wd * 0.27, 0.66, 0.2, Wd * 0.2, 0.09, pil); E(pu, Wd * 0.73, 0.66, 0.2, Wd * 0.2, 0.09, pil); E(pu - 0.02, Wd * 0.27, 0.7, 0.14, Wd * 0.14, 0.05, cream); E(pu - 0.02, Wd * 0.73, 0.7, 0.14, Wd * 0.14, 0.05, cream);
    // the headboard: buttoned velvet with a wooden cap and posts
    B(L - hb, -0.04, 0.18, L, Wd + 0.04, 1.25, head); B(L - hb - 0.02, -0.06, 1.25, L + 0.02, Wd + 0.06, 1.31, wood); B(L - hb - 0.02, -0.08, 0, L + 0.01, -0.0, 1.36, wood); B(L - hb - 0.02, Wd, 0, L + 0.01, Wd + 0.08, 1.36, wood);
    for (var i = 0; i < 6; i++) for (var j = 0; j < 3; j++) E(L - hb - 0.005, (i + 0.5) * Wd / 6, 0.55 + j * 0.24 + (i % 2) * 0.12, 0.018, 0.018, 0.018, btn); };

  /* ================= 3. the radio at home ================= */
  var sr = stepRadio; stepRadio = function (dt) { if (G.homeRadio && G.interior && RAD.on && P && P.state !== 'car') { var st = P.state; P.state = 'car'; try { return sr.apply(this, arguments); } finally { P.state = st; } } return sr.apply(this, arguments); };
  var TAB = null; function tableM() { if (TAB) return TAB; var m = new R3.Mesh(); boxC(m, -0.32, 0.56, -0.25, 0.32, 0.62, 0.25, '#3a2416'); [[-0.28, -0.21], [0.28, -0.21], [-0.28, 0.21], [0.28, 0.21]].forEach(function (q) { boxC(m, q[0] - 0.025, 0, q[1] - 0.025, q[0] + 0.025, 0.56, q[1] + 0.025, '#2a1a10'); }); boxC(m, -0.3, 0.14, -0.23, 0.3, 0.17, 0.23, '#3a2416'); TAB = m.upload(); return TAB; }
  window.RADIOTABLE240 = tableM;

  /* ================= 4. the stash joint indoors ================= */
  var ss = startSmoke; startSmoke = function () { if (G.interior) G.interior.smoke240 = 1; return ss.apply(this, arguments); };

  /* ================= 1. how many ================= */
  var QTY = [1, 2, 3, 5, 10];
  eatsMenu = function () { if (PHONE && PHONE.st !== 'done') { toast('Something is already on its way.'); return; }
    phoneSub('Spooger Eats', home() ? 'Brought to your door.' : 'Brought to wherever you are.', eatsList().map(function (it) { return { label: prow(it.ic, it.n, it.s, '$' + it.p), fn: function () { howMany(it); } }; })); };
  function howMany(it) { phoneSub(it.n, 'How many? ' + it.s, QTY.map(function (n) { var p = it.p * n; return { label: prow(it.ic, n + ' × ' + it.n, '$' + it.p + ' each', '$' + p.toLocaleString('en-GB')), dis: SV.money < p, fn: function () {
      KIT.confirm({ cls: 'phone', title: n + ' × ' + it.n, sub: it.s + (home() ? ' Brought to your door.' : ' A courier brings it to you.'), price: p, have: Math.floor(SV.money), unit: '$', yesLabel: 'Order', yes: function () { if (SV.money < p) return; money(-p);
        phoneOrder({ n: n > 1 ? n + ' × ' + it.n : it.n, ic: it.ic, p: p, give: function () { for (var k = 0; k < n; k++) it.give(); if (n > 1) toast(n + ' × ' + it.n + ' from Spooger Eats.'); } }); }, no: function () { howMany(it); } }); } }; })); }

  /* ================= 2. answering the door ================= */
  function home() { var I = G.interior; return !!(I && (I.home || I.flat || I.id === 'club')); }
  function doorSpot() { var I = G.interior, u = (G.indoorUses || []).filter(function (q) { return /^(LEAVE|DOWNSTAIRS)/.test(q.label); })[0]; return { x: u ? u.x : (I.RM.w || 10) / 2, z: 0.02 }; }
  var DOORM = null; function doorMeshes() { if (DOORM) return DOORM; var d = new R3.Mesh(), lf = new R3.Mesh(), bag = new R3.Mesh();
    d.quad([-0.8, 0, 0], [0.8, 0, 0], [0.8, 2.4, 0], [-0.8, 2.4, 0], UV1, TL('black'), [0.06, 0.05, 0.08], [0, 0, 1]); boxC(d, -0.8, 2.25, -0.05, 0.8, 2.4, 0.02, '#2a1a10');
    boxC(lf, 0, 0, -0.03, 1.55, 2.38, 0.03, '#3a2416'); boxC(lf, 1.35, 1.0, 0.03, 1.45, 1.06, 0.09, '#c8a040'); boxC(lf, 0.15, 1.4, 0.03, 1.4, 2.2, 0.035, '#4a3020'); boxC(lf, 0.15, 0.2, 0.03, 1.4, 1.2, 0.035, '#4a3020');
    boxC(bag, -0.17, 0, -0.12, 0.17, 0.32, 0.12, '#c4121c'); boxC(bag, -0.171, 0.12, -0.121, 0.171, 0.2, 0.121, '#ffe36a'); tub(bag, [-0.08, 0.32, 0], [-0.08, 0.4, 0], 0.01, 0.01, '#12040a', 4); tub(bag, [0.08, 0.32, 0], [0.08, 0.4, 0], 0.01, 0.01, '#12040a', 4); boxC(bag, -0.08, 0.39, -0.01, 0.08, 0.41, 0.01, '#12040a');
    DOORM = { d: d.upload(), lf: lf.upload(), bag: bag.upload() }; return DOORM; }
  var COUR = null; function courier() { if (!COUR) COUR = rigOf(typeof CITIZENS !== 'undefined' && CITIZENS.length ? 3 : 'cumhead'); return COUR; }
  function doorScene(S) { var I = G.interior, D = doorSpot(), it = S.give, done = 0, said = 0, knocked = 0, ex = P.x, ez = P.z, ea = P.a;
    var inside = [D.x, 0, 1.3], back = [D.x + 1.5, 1.9, 3.4, [D.x - 0.1, 1.25, 0.3]], close = [D.x + 1.9, 1.55, 1.2, [D.x - 0.25, 1.15, 0.75]]; // the side: both of them in the shot
    S.st = 'door240'; G.sub = null;
    window.DIR198 = { t: 0, door240: 1,
      cam: function (t) { if (t < 1.4) { var k = Math.min(1, t / 1.4); return DIRMIX198([CAM.x0 || ex + 2, 2.2, (CAM.z0 || ez + 2), [ex, 1.2, ez]], back, k); } if (t < 2.4) return DIRMIX198(back, close, (t - 1.4)); return close; },
      pose: function (t) { var Q = pose0(); if (t > 1.0 && t < 1.5) { var w = Math.sin((t - 1.0) / 0.5 * Math.PI * 2); Q.sh[1] = [0.9, -0.2, 0]; Q.el[1] = 1.2; Q.hp = 0; } if (t > 1.5 && t < 2.2) { Q.sh[1] = [1.2, -0.3, 0]; Q.el[1] = 0.4; } if (t > 3.6 && t < 4.6) { var k2 = Math.sin(Math.min(1, (t - 3.6) / 0.5) * Math.PI / 2); Q.sh[0] = [0.9 * k2 + 0.1, 0.2, 0]; Q.sh[1] = [0.9 * k2 + 0.1, -0.2, 0]; Q.el[0] = Q.el[1] = 0.6; } if (t >= 4.6) { Q.sh[0] = [0.7, 0.2, 0]; Q.sh[1] = [0.7, -0.2, 0]; Q.el[0] = Q.el[1] = 1.0; } return Q; },
      prop: function (t) { var M0 = doorMeshes(), open = t < 1.6 ? 0 : t < 2.2 ? (t - 1.6) / 0.6 : t < 5.6 ? 1 : t < 6.2 ? 1 - (t - 5.6) / 0.6 : 0, ang = -open * 1.45;
          if (open > 0.01) R3.draw(M0.d, ATT, { m: MD(D.x, 0, 0.03, 0, 0, 0), lit: false });
          R3.draw(M0.lf, ATT, { m: MD(D.x - 0.78, 0, 0.06, ang, 0, 0) });
          if (open > 0.3) { var Q = pose0(); if (t > 3.2 && t < 4.0) { Q.sh[1] = [1.1, -0.2, 0]; Q.el[1] = 0.5; } else { Q.sh[1] = [0.6, -0.2, 0]; Q.el[1] = 1.2; } drawPerson(courier(), D.x - 0.1, 0, 0.3, 0, Q, {}); }
          // the bag: in his hand, then Cumhead's
          if (t < 4.6 && open > 0.3) { var k3 = t < 3.4 ? 0 : Math.min(1, (t - 3.4) / 0.6), bx = D.x - 0.1 + 0.25 * (1 - k3), bz = 0.62 + k3 * 0.35, by = 0.75 + 0.1 * Math.sin(k3 * Math.PI); R3.draw(M0.bag, ATT, { m: MD(bx, by, bz, 0, 0, 0) }); }
          else if (t >= 4.6) R3.draw(M0.bag, ATT, { m: MD(P.x + Math.sin(P.a) * 0.3, 0.8, P.z + Math.cos(P.a) * 0.3, P.a, 0, 0) }); },
      step: function (t) { if (!knocked && t > 0.1) { knocked = 1; sfx.play('door'); setTimeout(function () { sfx.play('door'); }, 260); subtitle('', '*knock knock*', 1.4); }
        if (t < 1.4) { var k = Math.min(1, t / 1.4); P.x = ex + (inside[0] - ex) * k; P.z = ez + (inside[2] - ez) * k; P.a = Math.atan2(inside[0] - ex, inside[2] - ez); P.sp = k < 1 ? 3 : 0; } else { P.x = inside[0]; P.z = inside[2]; P.a = Math.PI; P.sp = 0; }
        if (t > 1.6 && t < 1.7 && !S.opened) { S.opened = 1; sfx.play('door'); }
        if (t > 2.3 && !said) { said = 1; var line = pick(['Spooger Eats! Here you go, Mister Mayor. Enjoy.', 'Spooger Eats! Still hot. Well, warm. Enjoy, Mister Mayor.', 'Delivery for the droplet in the nice shirt. That is you. Enjoy.']); subtitle('Spooger Eats', line, 3); try { voiceLine('pedM0', line); } catch (e) {} }
        if (t > 4.4 && !done) { done = 1; sfx.play('coin'); if (it) it(); S.give = null; subtitle(CAST.cumhead.name, pick(['Cheers, mate.', 'Lovely. Ta.', 'Keep the change. There is no change. Cheers.']), 1.8); }
        if (t > 5.65 && !S.shut) { S.shut = 1; sfx.play('door'); }
        if (t > 6.6) { window.DIR198 = null; S.st = 'done'; P.a = 0; CAM.snap = 1; } } }; }
  var sp = stepPhone; stepPhone = function (dt) { var S = PHONE; if (S && S.st === 'door240') return; if (S && S.k === 'order' && S.st === 'call' && S.t > 7.4 && home()) { CAM.x0 = CAM.x; CAM.z0 = CAM.z; doorScene(S); return; } return sp.apply(this, arguments); };

  /* ================= 6. the 3D claw machine ================= */
  var KINDS = [['CUMHEAD PLUSH', 'drop'], ['SPERMAID PLUSH', 'maid'], ['TB GIMP DOLL', 'gimp'], ['STEVE BOBBLEHEAD', 'steve'], ['BLUMHEAD EGG', 'egg'], ['PULSAR OCTOPUS', 'octo'], ['RUBBER DUCKY', 'duck'], ['SPUNKY BALL', 'ball']];
  var PM = {}; function plushM(k) { if (PM[k]) return PM[k]; var m = new R3.Mesh(), e = '#12040a';
    if (k === 'drop') { ell(m, 0, -0.01, 0, 0.075, 0.07, 0.075, '#f4efe2', 8, 5); tub(m, [0, 0.04, 0], [0, 0.1, 0], 0.05, 0.008, '#f4efe2', 8); ell(m, -0.025, 0.0, 0.065, 0.012, 0.016, 0.01, e, 5, 3); ell(m, 0.025, 0.0, 0.065, 0.012, 0.016, 0.01, e, 5, 3); boxC(m, -0.05, -0.07, -0.04, 0.05, -0.04, 0.04, '#12040a'); }
    else if (k === 'maid') { ell(m, 0, 0.02, 0, 0.055, 0.06, 0.055, '#f4efe2', 8, 5); ell(m, 0, 0.06, -0.01, 0.06, 0.03, 0.06, '#c4121c', 8, 3); tub(m, [0, -0.02, 0], [0, -0.07, -0.05], 0.04, 0.02, '#ff7ab0', 6); ell(m, 0, -0.07, -0.07, 0.05, 0.015, 0.03, '#ff7ab0', 6, 3); ell(m, -0.02, 0.02, 0.05, 0.009, 0.012, 0.008, e, 5, 3); ell(m, 0.02, 0.02, 0.05, 0.009, 0.012, 0.008, e, 5, 3); }
    else if (k === 'gimp') { ell(m, 0, -0.03, 0, 0.06, 0.05, 0.05, '#2a2a30', 8, 4); ell(m, 0, 0.05, 0, 0.045, 0.045, 0.045, '#1a1a1e', 8, 4); boxC(m, -0.025, 0.05, 0.04, 0.025, 0.06, 0.045, '#c8ccd4'); ell(m, 0, 0.03, 0.042, 0.012, 0.012, 0.008, '#c4121c', 5, 3); }
    else if (k === 'steve') { ell(m, 0, 0, 0, 0.07, 0.07, 0.07, '#ffe36a', 8, 5); ell(m, -0.025, 0.02, 0.062, 0.014, 0.018, 0.01, '#ffffff', 5, 3); ell(m, 0.025, 0.02, 0.062, 0.014, 0.018, 0.01, '#ffffff', 5, 3); ell(m, -0.025, 0.02, 0.07, 0.006, 0.008, 0.004, e, 4, 2); ell(m, 0.025, 0.02, 0.07, 0.006, 0.008, 0.004, e, 4, 2); boxC(m, -0.03, -0.025, 0.06, 0.03, -0.018, 0.068, e); }
    else if (k === 'egg') { ell(m, 0, 0, 0, 0.06, 0.08, 0.06, '#7aff3a', 8, 5); [[0.03, 0.03, 0.04], [-0.04, -0.01, 0.035], [0.01, -0.04, 0.05], [-0.02, 0.05, -0.04]].forEach(function (q) { ell(m, q[0], q[1], q[2], 0.014, 0.014, 0.014, '#8a2aff', 5, 3); }); }
    else if (k === 'octo') { ell(m, 0, 0.02, 0, 0.065, 0.06, 0.065, '#ff7ab0', 8, 5); for (var i = 0; i < 6; i++) { var a = i * 1.047; tub(m, [Math.sin(a) * 0.04, -0.02, Math.cos(a) * 0.04], [Math.sin(a) * 0.08, -0.07, Math.cos(a) * 0.08], 0.016, 0.01, '#ff7ab0', 5); } ell(m, -0.022, 0.03, 0.058, 0.01, 0.012, 0.008, e, 5, 3); ell(m, 0.022, 0.03, 0.058, 0.01, 0.012, 0.008, e, 5, 3); }
    else if (k === 'duck') { ell(m, 0, -0.02, 0, 0.07, 0.05, 0.08, '#ffd23a', 8, 5); ell(m, 0, 0.045, 0.03, 0.04, 0.04, 0.04, '#ffd23a', 8, 4); ell(m, 0, 0.04, 0.075, 0.02, 0.008, 0.02, '#ff7a20', 6, 3); ell(m, -0.018, 0.055, 0.06, 0.006, 0.008, 0.005, e, 4, 2); ell(m, 0.018, 0.055, 0.06, 0.006, 0.008, 0.005, e, 4, 2); }
    else { ell(m, 0, 0, 0, 0.065, 0.065, 0.065, '#4aa8ff', 10, 6); tub(m, [-0.066, 0, 0], [0.066, 0, 0], 0.03, 0.03, '#f1e7d0', 8); }
    PM[k] = m.upload(); return PM[k]; }
  var SZ = { drop: [0.075, 0.17], maid: [0.065, 0.16], gimp: [0.06, 0.15], steve: [0.07, 0.14], egg: [0.06, 0.16], octo: [0.075, 0.15], duck: [0.075, 0.13], ball: [0.066, 0.13] };
  function stock(q) { if (q.pz) return q.pz; var L = [], tries = 0; while (L.length < 10 && tries++ < 400) { var K2 = KINDS[Math.floor(Math.random() * KINDS.length)], x = -0.36 + Math.random() * 0.72, z = -0.36 + Math.random() * 0.72; if (x < -0.12 && z > 0.12) continue; if (L.some(function (p) { return Math.hypot(p.x - x, p.z - z) < 0.15; })) continue; var s = SZ[K2[1]]; L.push({ n: K2[0], k: K2[1], x: x, z: z, y: 1.0 + s[1] / 2 - 0.02, r: s[0], h: s[1], yaw: Math.random() * 6.283, roll: (Math.random() - 0.5) * 0.5 }); }
    q.pz = L; q.cg = { ph: 'idle', cx: -0.29, cz: 0.29, cy: 1.74, arms: 0 }; return L; }
  var CM = null; function clawM() { if (CM) return CM; CM = {}; var hub = new R3.Mesh(); ell(hub, 0, 0, 0, 0.045, 0.03, 0.045, '#c8ccd4', 8, 4); tub(hub, [0, 0.02, 0], [0, 0.07, 0], 0.025, 0.025, '#8a8e96', 6, { cap: 1 }); CM.hub = hub.upload();
    var arm = new R3.Mesh(); tub(arm, [0, 0, 0], [0, -0.08, 0.035], 0.008, 0.007, '#c8ccd4', 5); tub(arm, [0, -0.08, 0.035], [0, -0.14, 0.0], 0.007, 0.006, '#c8ccd4', 5); ell(arm, 0, -0.14, 0.0, 0.012, 0.01, 0.012, '#c4121c', 5, 3); CM.arm = arm.upload();
    var bar = new R3.Mesh(); boxC(bar, -0.44, -0.012, -0.012, 0.44, 0.012, 0.012, '#5a5a62'); CM.bar = bar.upload(); var car = new R3.Mesh(); boxC(car, -0.04, -0.02, -0.04, 0.04, 0.025, 0.04, '#2a2a30'); CM.car = car.upload();
    var ch = new R3.Mesh(); boxC(ch, -0.44, 1.0, 0.12, -0.12, 1.24, 0.14, '#c8ccd4'); boxC(ch, -0.14, 1.0, 0.12, -0.12, 1.24, 0.44, '#c8ccd4'); boxC(ch, -0.43, 0.99, 0.14, -0.14, 1.0, 0.43, '#12040a'); CM.chute = ch.upload(); return CM; }
  // drawn every frame for every claw machine (s239 calls this inside the cabinet)
  window.CLAW240 = function (q, M, W) { stock(q); var C = clawM(), cg = q.cg, a = q.a; R3.draw(C.chute, ATT, { m: M });
    q.pz.forEach(function (p) { if (p.gone) return; var w = W(p.x, p.y, p.z); R3.draw(plushM(p.k), ATT, { m: MD(w[0], w[1], w[2], a + p.yaw, 0, p.roll) }); });
    var b = W(0, 1.8, cg.cz); R3.draw(C.bar, ATT, { m: MD(b[0], b[1], b[2], a, 0, 0) }); var c0 = W(cg.cx, 1.8, cg.cz); R3.draw(C.car, ATT, { m: MD(c0[0], c0[1], c0[2], a, 0, 0) });
    var cl = W(cg.cx, cg.cy, cg.cz), len = 1.8 - cg.cy; if (len > 0.01) { var cb = new R3.Mesh(); tub(cb, [cl[0], cg.cy + 0.07, cl[2]], [c0[0], 1.78, c0[2]], 0.004, 0.004, '#8a8e96', 4); R3.draw(cb, ATT, {}); }
    R3.draw(C.hub, ATT, { m: MD(cl[0], cl[1], cl[2], a, 0, 0) }); var tilt = 0.75 - cg.arms * 0.6; for (var k = 0; k < 3; k++) R3.draw(C.arm, ATT, { m: MD(cl[0], cl[1], cl[2], a + k * 2.094, -tilt, 0) }); };
  // the game
  var CL = { on: 0, q: null, el: null, a: 0, aPrev: 0, view: 0, pad: {} };
  function ui() { if (CL.el) return CL.el; var el = document.createElement('div'); el.id = 'claw240';
    el.innerHTML = '<div class="c4t"></div><div class="c4m"></div><div class="c4b"><b data-k="cam">CAMERA</b><b data-k="a" class="a">HOLD</b><b data-k="quit">QUIT</b></div>';
    var css = document.createElement('style'); css.textContent = '#claw240{position:fixed;left:0;right:0;bottom:0;top:0;pointer-events:none;z-index:9990;display:none;font-family:"Archivo Narrow",sans-serif;color:#f1e7d0}#claw240 .c4t{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);background:rgba(18,4,10,.82);border:2px solid #c4121c;border-radius:10px;padding:6px 14px;font:700 15px "Archivo Narrow",sans-serif;text-align:center;white-space:nowrap}#claw240 .c4m{position:absolute;top:calc(60px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);font:700 13px "Archivo Narrow",sans-serif;color:#ffe36a;text-shadow:0 1px 3px #000;text-align:center}#claw240 .c4b{position:absolute;bottom:calc(16px + env(safe-area-inset-bottom,0px));right:16px;display:flex;gap:10px;align-items:flex-end;pointer-events:auto}#claw240 .c4b b{display:flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;background:rgba(18,4,10,.7);border:2px solid #c4121c;font:700 12px "Archivo Narrow",sans-serif;user-select:none;-webkit-user-select:none;touch-action:none}#claw240 .c4b b.a{width:92px;height:92px;background:rgba(196,18,28,.75);font-size:16px}';
    document.head.appendChild(css); document.body.appendChild(el); CL.el = el;
    [].forEach.call(el.querySelectorAll('.c4b b'), function (b) { var k = b.getAttribute('data-k'); b.addEventListener('pointerdown', function (e) { e.preventDefault(); if (k === 'a') CL.ta = 1; else if (k === 'cam') CL.view ^= 1; else quit(); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { b.addEventListener(ev, function () { if (k === 'a') CL.ta = 0; }); }); }); return el; }
  window.addEventListener('keydown', function (e) { if (!CL.on) return; var k = e.code; if (k === 'Space' || k === 'Enter' || k === 'KeyZ' || k === 'KeyJ') CL.ka = 1; else if (k === 'KeyC' || k === 'KeyE' || k === 'KeyF' || k === 'KeyV') { if (!e.repeat) CL.view ^= 1; } else if (k === 'Escape' || k === 'Backspace' || k === 'KeyX') quit(); e.preventDefault(); e.stopImmediatePropagation(); }, true);
  window.addEventListener('keyup', function (e) { if (!CL.on) return; var k = e.code; if (k === 'Space' || k === 'Enter' || k === 'KeyZ' || k === 'KeyJ') CL.ka = 0; e.stopImmediatePropagation(); }, true);
  function held() { var a = CL.ka || CL.ta; try { var gp = navigator.getGamepads ? navigator.getGamepads() : []; for (var i = 0; i < gp.length; i++) { var p = gp[i]; if (!p) continue; if (p.buttons[0] && p.buttons[0].pressed) a = 1; var y = p.buttons[3] && p.buttons[3].pressed, bq = p.buttons[1] && p.buttons[1].pressed; if (y && !CL.pad.y) CL.view ^= 1; if (bq && !CL.pad.b) quit(); CL.pad.y = y; CL.pad.b = bq; } } catch (e) {} return !!a; }
  window.CLAWPLAY240 = function (q) { KIT.confirm({ title: 'THE CUMHEAD CLAW', sub: 'Two goes. Hold A to send the claw right, let go. Hold A to send it back, let go and it drops. Y swaps the view.', price: 10, have: Math.floor(SV.money), unit: '$', yes: function () { KIT.closeMenu(); money(-10); sfx.play('coin'); persist(); start(q); } }); };
  function W2(q, lx, ly, lz) { var ca = Math.cos(q.a), sa = Math.sin(q.a); return [q.x + lx * ca + lz * sa, ly, q.z - lx * sa + lz * ca]; }
  function start(q) { stock(q); CL.on = 1; CL.q = q; CL.goes = 2; CL.won = []; CL.view = 0; CL.ka = CL.ta = 0; var cg = q.cg; cg.ph = 'x'; cg.cx = -0.29; cg.cz = 0.29; cg.cy = 1.74; cg.arms = 0; cg.moved = 0; ui().style.display = 'block'; try { if (window.music && music.duck) music.duck(0.5); } catch (e) {}
    var sa = Math.sin(q.a), ca = Math.cos(q.a); P.x = q.x + sa * 0.78; P.z = q.z + ca * 0.78; P.a = q.a + Math.PI; P.sp = 0;
    window.DIR198 = { t: 0, claw240: 1, cam: function () { var cg2 = q.cg, fx = Math.max(-0.2, Math.min(0.2, cg2.cx * 0.5)); return CL.view ? [].concat(W2(q, 1.25, 1.62, cg2.cz * 0.4), [W2(q, 0, 1.3, cg2.cz * 0.6)]) : [].concat(W2(q, fx, 1.62, 1.3), [W2(q, fx * 0.8, 1.32, -0.05)]); },
      pose: function (t) { var Q = pose0(); Q.sh[1] = [1.0, -0.2, 0]; Q.el[1] = 0.6 + (CL.ka || CL.ta ? 0.15 : 0); Q.sh[0] = [0.7, 0.2, 0]; Q.el[0] = 0.8; return Q; },
      step: function (t, dt) { tick(dt || 1 / 60); } }; }
  function quit() { if (!CL.on) return; var q = CL.q; if (q.cg.ph === 'x' && !q.cg.moved || q.cg.ph === 'end') end(); }
  function end() { CL.on = 0; CL.el.style.display = 'none'; window.DIR198 = null; CAM.snap = 1; try { if (window.music && music.duck) music.duck(1); } catch (e) {} var q = CL.q; q.cg.ph = 'idle';
    if (CL.won.length) { SV.prizes239 = (SV.prizes239 || []).concat(CL.won); toast('You won: ' + CL.won.join(', ') + '!'); if (window.QEV236) { QEV236('mini', 1); QEV236('minia', 1); } } else { toast('No prize this time. The claw always wins.'); if (window.QEV236) QEV236('mini', 1); }
    if (q.pz.filter(function (p) { return !p.gone; }).length < 5) q.pz = null; persist(); }
  function surf(q, x, z, skip) { var h = 1.0; q.pz.forEach(function (p) { if (p.gone || p === skip || p.fall) return; if (Math.hypot(p.x - x, p.z - z) < p.r + 0.035) h = Math.max(h, p.y + p.h / 2); }); return h; }
  function inChute(x, z) { return x < -0.14 && z > 0.14; }
  function tick(dt) { var q = CL.q; if (!q || !CL.on) return; var cg = q.cg, A = held(), t2 = CL.el.querySelector('.c4t'), m2 = CL.el.querySelector('.c4m');
    var info = 'GO ' + (3 - CL.goes) + ' OF 2' + (CL.won.length ? '  ·  WON: ' + CL.won.join(', ') : '');
    if (cg.ph === 'x') { t2.textContent = 'HOLD A: THE CLAW GOES RIGHT. LET GO TO STOP.'; if (A) { cg.cx = Math.min(0.38, cg.cx + 0.17 * dt); cg.moved = 1; if (!CL.tk || G.t - CL.tk > 0.12) { CL.tk = G.t; tone(220, 0.04); } } else if (cg.moved) { cg.ph = 'z'; cg.moved = 0; } }
    else if (cg.ph === 'z') { t2.textContent = 'HOLD A: THE CLAW GOES BACK. LET GO AND IT DROPS.'; if (A) { cg.cz = Math.max(-0.38, cg.cz - 0.17 * dt); cg.moved = 1; if (!CL.tk || G.t - CL.tk > 0.12) { CL.tk = G.t; tone(260, 0.04); } } else if (cg.moved) { cg.ph = 'down'; tone(160, 0.3, 0.04); } }
    else if (cg.ph === 'down') { t2.textContent = '...'; cg.arms = Math.max(0, cg.arms - dt * 3); var stop = surf(q, cg.cx, cg.cz) + 0.1; cg.cy -= 0.32 * dt; if (cg.cy <= stop) { cg.cy = stop; cg.ph = 'close'; cg.ct = 0; tone(120, 0.15, 0.05); } }
    else if (cg.ph === 'close') { cg.ct += dt; cg.arms = Math.min(1, cg.ct / 0.6); if (cg.ct > 0.7) { var best = null, bd = 9; q.pz.forEach(function (p) { if (p.gone) return; var d = Math.hypot(p.x - cg.cx, p.z - cg.cz); if (d < p.r + 0.03 && cg.cy - 0.14 < p.y + p.h / 2 + 0.03 && d < bd) { bd = d; best = p; } });
        if (best) { var grip = 1 - bd / (best.r + 0.03); if (Math.random() < 0.3 + 0.7 * grip) { cg.held = best; best.hold = 1; cg.slip = Math.random() < (1 - grip) * 0.75 ? 0.2 + Math.random() * 1.4 : -1; cg.st = 0; } } cg.ph = 'up'; } }
    else if (cg.ph === 'up' || cg.ph === 'home') { cg.st = (cg.st || 0) + dt; if (cg.ph === 'up') { cg.cy = Math.min(1.74, cg.cy + 0.28 * dt); if (cg.cy >= 1.74) cg.ph = 'home'; } else { var dx = -0.29 - cg.cx, dz = 0.29 - cg.cz, dl = Math.hypot(dx, dz); if (dl < 0.004) { cg.ph = 'open'; cg.ot = 0; } else { var st2 = Math.min(dl, 0.22 * dt); cg.cx += dx / dl * st2; cg.cz += dz / dl * st2; } }
      if (cg.held) { var hp = cg.held; hp.x = cg.cx; hp.z = cg.cz; hp.y = cg.cy - 0.12 - hp.h / 2 + 0.05; if (cg.slip > 0 && cg.st > cg.slip) { dropIt(q, hp); cg.held = null; tone(500, 0.2, 0.04); } } }
    else if (cg.ph === 'open') { cg.ot += dt; cg.arms = Math.max(0, 1 - cg.ot / 0.4); if (cg.held && cg.ot > 0.2) { dropIt(q, cg.held); cg.held = null; } if (cg.ot > 1.4 && !q.pz.some(function (p) { return p.fall; })) { CL.goes--; if (CL.goes <= 0) { cg.ph = 'end'; cg.et = 0; } else { cg.ph = 'x'; cg.moved = 0; } } }
    else if (cg.ph === 'end') { cg.et += dt; t2.textContent = CL.won.length ? 'YOU WON: ' + CL.won.join(', ') + '!' : 'NO PRIZE THIS TIME'; if (cg.et > 2.4) end(); }
    // falling prizes
    q.pz.forEach(function (p) { if (!p.fall) return; p.vy -= 3.5 * dt; p.y += p.vy * dt; p.roll += dt * 3; if (inChute(p.x, p.z)) { if (p.y < 0.75) { p.fall = 0; p.gone = 1; CL.won.push(p.n); tone(784, 0.12); tone(1046, 0.3); } } else { var s2 = surf(q, p.x, p.z, p) + p.h / 2 - 0.02; if (p.y <= s2) { p.y = s2; p.fall = 0; p.roll = (Math.random() - 0.5) * 0.6; } } });
    m2.textContent = info; }
  function dropIt(q, p) { p.hold = 0; p.fall = 1; p.vy = 0; }
  var AC = null; function tone(f, d, v) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime((v || 0.06) * (sfx.muted ? 0 : 1), t); g.gain.exponentialRampToValueAtTime(0.0005, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} }
  // leaving the room or a menu mid-game ends it
  setInterval(function () { if (CL.on && (!G.interior || G.mode !== 'play')) { CL.on = 0; if (CL.el) CL.el.style.display = 'none'; if (window.DIR198 && DIR198.claw240) window.DIR198 = null; } }, 500);
  var dpl = drawPlayer; drawPlayer = function () { if (CL.on && CL.view) return; return dpl.apply(this, arguments); }; // the side view looks past where he stands
  window.CLAWG240 = CL; window.CLAWSTART240 = start;
})();
