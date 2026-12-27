/* ---------- nights/back.js: IN AND BACK OUT (update 323) ----------
   How you get into every one of them. Each has a place in the city where it is going on, with something standing there and usually
   somebody who has a reason to talk to you: N.way({ ... }) puts one down (ways.js has the ones out of doors, ways2.js the ones inside
   buildings and down on the platforms). You walk up, you say yes, and he does it: down the stairs, up the ladder, into the ball. When it is
   over you are standing where you went in.
   A way: id its game, k its own name, x z a where (room: which building's floor, ug: down on a platform), use where you stand [x, z, how
   near], box what is solid [[x0, z0, x1, z1, height]], ppl who is there, draw(M, t, far, w), label, line what is said, go how he goes in:
   { path [[x, z, y]...], v how fast, T how long after that, pose(Q, k, g), step(k, dt, g), cam [x, y, z] }, out where he is after [x, z, a].
   Everything is in the way's own metres: x to its left, z towards you. ---------- */
(function () {
  var N = window.N322, PI = Math.PI, TAU = PI * 2, HP = PI / 2, cl = N.cl, FX3 = N.fx, K = GOODS321.K, BY = N.BY, L = N.WAYS = [], EMPTY = {};

  /* ================= what each of them is called when you do it ================= */
  var WD = N.WORDS = {
    quest: { go: 'GO DOWN', pick: 'HOW FAR DOWN', no: 'STAY UP HERE', quit: 'CLIMB BACK UP', end: 'BACK UP THE STAIRS' },
    legacy: { go: 'SEND THE NEXT HEIR', pick: 'WHICH PART OF THE CASTLE', no: 'LET THEM REST', quit: 'CLIMB BACK OUT', end: 'BACK UP TO THE COURTYARD' },
    grind: { go: 'GO IN', pick: 'WHICH FLOOR', no: 'STAY OUT HERE', quit: 'BREAK OUT', end: 'BACK TO THE DUNGEONS' },
    stein: { go: 'TRY THE DOOR', pick: 'WHERE YOU WAKE UP', no: 'LEAVE IT ALONE', quit: 'GET OUT OF THE CASTLE', end: 'BACK TO THE COURTYARD' },
    psycho: { go: 'DRINK IT', pick: 'HOW FAR UP YOU GOT', no: 'LEAVE IT', quit: 'WAKE UP', end: 'BACK TO THE BAR' },
    fap: { go: 'LEAN BACK', pick: 'WHERE YOU LAND', no: 'STAND UP', quit: 'WAKE UP', end: 'BACK TO THE PLATFORM' },
    spuzz: { go: 'SNEAK IN', pick: 'WHICH PART OF THE FACTORY', no: 'NOT RIGHT NOW', quit: 'GET OUT', end: 'BACK OUTSIDE' },
    keeper: { go: 'GO IN', pick: 'WHICH CAVE', no: 'NOT TODAY', quit: 'LEAVE IT TO THEM', end: 'BACK OUT TO THE PIT' },
    legend: { go: 'GO IN', pick: 'WHICH SHRINE', no: 'NOT YET', quit: 'GO BACK OUT', end: 'BACK OUT OF THE SHRINE' },
    meat: { go: 'RUN', pick: 'HOW BAD IS IT', no: 'GET INDOORS', quit: 'LET IT GO PAST', end: 'BACK TO THE CAF\u00c9' },
    surv: { go: 'HOLD THE BEACH', pick: 'WHICH NIGHT', no: 'NOT TONIGHT', quit: 'RUN FOR IT', end: 'BACK TO THE BEACH' },
    bonk: { go: 'SWING IT', pick: 'WHERE THEY COME FROM', no: 'PUT IT DOWN', quit: 'RUN FOR IT', end: 'BACK TO EJACULAND' },
    dark: { go: 'SIT DOWN', pick: 'WHERE THE FOG TAKES YOU', no: 'WALK ON', quit: 'STAND UP', end: 'BACK TO THE CEMETERY' },
    defend: { go: 'HOLD THE LINE', pick: 'WHERE THEY ARE COMING', no: 'ANOTHER TIME', quit: 'FALL BACK', end: 'BACK TO THE STATION' },
    skeet: { go: 'STEP IN', pick: 'WHO IS IN THE RING', no: 'JUST WATCHING', quit: 'TAP OUT', end: 'BACK TO THE STREET' },
    hog: { go: 'CLIMB UP', pick: 'WHICH RUN', no: 'STAY ON THE GROUND', quit: 'CLIMB DOWN', end: 'BACK TO THE STREET' },
    adv: { go: 'COUNT ME IN', pick: 'WHOSE PLAN', no: 'LEAVE THEM TO IT', quit: 'TURN BACK', end: 'BACK TO THE TABLE' },
    kart: { go: 'GET IN', pick: 'PICK A RACE', no: 'JUST LOOKING', quit: 'PULL IN', end: 'BACK TO THE PITS' },
    battle: { go: 'GET IN THE POD', pick: 'WHICH TUNNEL', no: 'NOT TODAY', quit: 'BAIL OUT', end: 'BACK TO THE PLATFORM' },
    ball: { go: 'GET IN THE BALL', pick: 'WHICH COURSE', no: 'NOT FOR SCIENCE', quit: 'STOP THE TEST', end: 'BACK TO THE LAB' },
    beats: { go: 'GET ON THE DECKS', pick: 'THE SET LIST', no: 'JUST DANCING', quit: 'STEP DOWN', end: 'BACK TO THE FLOOR' },
    willy: { go: 'START THE SHIFT', pick: 'THE ROTA', no: 'NOT TODAY', quit: 'WALK OUT', end: 'HANG UP THE APRON' },
    void: { go: 'SET OFF', pick: 'HOW FAR ALONG THE ROAD', no: 'NOT YET', quit: 'TURN BACK', end: 'BACK TO THE ALTAR' },
    over: { go: 'STICK YOUR HAND IN', pick: 'WHICH FAULT', no: 'CALL AN ELECTRICIAN', quit: 'PULL THE PLUG', end: 'BACK TO THE ARCADE' }
  };
  N.word = function (id, k, d) { var w = WD[id]; return w && w[k] || d; };

  /* ================= putting one down ================= */
  function sin(w) { return w.sn === undefined ? (w.cs = Math.cos(w.a), w.sn = Math.sin(w.a)) : w.sn; }
  /* from its own metres to the world's */
  function at(w, x, z) { var s = sin(w), c = w.cs; return [w.x + x * c + z * s, w.z - x * s + z * c]; } N.wayAt = at;
  function yOf(w) { if (w.y !== undefined) return w.y; if (w.room) return (w.y = 0); return (w.y = standY(w.x, w.z, groundY(w.x, w.z) + 0.6)); }
  N.way = function (w) { w.k = w.k || w.id; w.use = w.use || [0, 1.1, 1.25]; w.r = w.r || 80; w.ppl = w.ppl || []; L.push(w); (N.BYWAY = N.BYWAY || {})[w.k] = w; if (!w.room && !w.ug) N.movers.push(w.mv = { x: w.x, z: w.z, r: w.r, vr: w.vr || 5, step: function (dt) { solid(w); if (w.tick) w.tick(dt, w); }, draw: function (q, d) { show(w, d); } }); return w; };
  function solid(w) { if (w.sol) return; w.sol = 1; var y = yOf(w); (w.box || []).concat(w.ppl.filter(function (p) { return !p.soft; }).map(function (p) { return [p.x - 0.28, p.z - 0.28, p.x + 0.28, p.z + 0.28, 1.8]; })).forEach(function (b) { var q = at(w, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2), o = addOBB(q[0], q[1], w.a, (b[2] - b[0]) / 2, (b[3] - b[1]) / 2, y - 0.3 + (b[5] || 0), y + b[4]); if (o && b[4] < 1.3) o.top = 1; }); }
  /* what is standing there, and who */
  function show(w, d) { if (N.solo) return; var y = yOf(w), t = G.t, M = MD(w.x, y, w.z, w.a, 0, 0), g = N.going; if (w.room && w.hole) hole(w, M); if (w.draw) w.draw(M, t, d, w); if (d < 46 || w.room) w.ppl.forEach(function (p) { person(w, p, y, t); }); if (g && g.w === w && g.draw) g.draw(M, t, g); if (w.lamp && d < 40 && !w.room) w.lamp.forEach(function (q) { var p = at(w, q[0], q[2]); G.dynLights.push({ x: p[0], y: y + q[1], z: p[1], r: q[3] || 5, c: rgb01(q[4]), k: (q[5] || 0.8) * (w.ug ? 1 : 0.68 - 0.52 * cl(dayLight(G.time), 0, 1)) * (q[6] ? 0.9 + 0.1 * Math.sin(t * 11 + q[0] * 3) : 1), life: 0.001 }); }); }
  function person(w, p, y, t) { if (p.hide && p.hide(w)) return; var q = at(w, p.x, p.z), a = w.a + (p.a || 0), dx = P.x - q[0], dz = P.z - q[1], near = dx * dx + dz * dz < 36 && !p.fix; if (p.rig9 === undefined) { p.rig9 = 1; if (typeof p.id === 'string') N.want(CAST[p.id] && CAST[p.id].rig || p.id); } /* whoever is talking to you looks at you */ if (near && !(N.going && N.going.w === w)) { var b = Math.atan2(dx, dz), f = angDiff(a, b); p.tw = (p.tw || 0) + (cl(f, -1.3, 1.3) - (p.tw || 0)) * 0.1; } else p.tw = (p.tw || 0) * 0.92; N.person(typeof p.id === 'number' ? CITIZENS[p.id % CITIZENS.length] : CAST[p.id] ? p.id : RIGS[p.id], q[0], y + (p.y || 0), q[1], a + (p.act === 'sit' ? 0 : p.tw), typeof p.act === 'function' ? p.act(t) : p.said > t && !p.act ? 'wave' : p.act || '', p.ph ? p.ph(t) : t, { Q: p.Q ? function (Q) { p.Q(Q, t, p); } : p.act === 'sit' ? function (Q) { Q.y = -0.5; } : null, noShadow: p.act === 'sit' }); }

  /* ---- a way down through a floor, or in through a wall: that piece of it is pushed to the back, and what is behind it is drawn there ---- */
  var HM = {}; function hole(w, M) { var gl = R3.gl; w.hole.forEach(function (h) { var k = h.join(','), m = HM[k]; if (!m) { m = HM[k] = new R3.Mesh(); var W = TL('white'), x0 = h[1], z0 = h[2], x1 = h[3], z1 = h[4]; if (h[0] === 'c') { for (var i = 0; i < 32; i++) { var a = i / 32 * TAU, b = (i + 1) / 32 * TAU; m.tri([h[1], h[2], 0.004], [h[1] + Math.cos(a) * h[3], h[2] + Math.sin(a) * h[3], 0.004], [h[1] + Math.cos(b) * h[3], h[2] + Math.sin(b) * h[3], 0.004], [0, 0, 1, 0, 1, 1], W, [0, 0, 0], [0, 0, 1]); } } else if (h[0] === 'f') m.quad([x0, 0.004, z1], [x1, 0.004, z1], [x1, 0.004, z0], [x0, 0.004, z0], UV1, W, [0, 0, 0], [0, 1, 0]); else m.quad([x0, z0, 0.004], [x1, z0, 0.004], [x1, z1, 0.004], [x0, z1, 0.004], UV1, W, [0, 0, 0], [0, 0, 1]); m.upload(); } gl.depthFunc(gl.ALWAYS); gl.depthRange(1, 1); try { R3.draw(m, ATT, { m: M, lit: false, tint: [0, 0, 0], back: 1 }); } finally { gl.depthRange(0, 1); gl.depthFunc(gl.LEQUAL); } }); }

  /* ---- something painted on a board. k its name, W H how big in metres, f(x, w, h) paints it ---- */
  var BD = {}; N.board = function (k, W, H, f, px) { var b = BD[k]; if (b) return b; var c = document.createElement('canvas'), s = px || 220; c.width = Math.min(1024, Math.round(W * s)); c.height = Math.min(1024, Math.round(H * s)); f(c.getContext('2d'), c.width, c.height); var q = new R3.Mesh(); q.quad([-W / 2, -H / 2, 0], [W / 2, -H / 2, 0], [W / 2, H / 2, 0], [-W / 2, H / 2, 0], [0, 1, 1, 1, 1, 0, 0, 0], [0, 0, 1, 1], [0.5, 0.5, 0.5], [0, 0, 1]); return (BD[k] = { t: R3.texture(c, true), m: q.upload() }); };
  N.drawBoard = function (b, M, o) { R3.draw(b.m, b.t, Object.assign({ m: M }, o || {})); };
  /* words on one: [[text, y 0..1, size 0..1, colour, font]...] on a ground */
  N.words = function (bg, L9, edge) { return function (x, w, h) { x.fillStyle = bg; x.fillRect(0, 0, w, h); if (edge) { x.strokeStyle = edge; x.lineWidth = Math.max(4, h * 0.035); x.strokeRect(x.lineWidth, x.lineWidth, w - x.lineWidth * 2, h - x.lineWidth * 2); } L9.forEach(function (q) { try { PAINT256.txt(x, { t: q[0], f: q[4] || 'block', px: Math.round(h * q[2]), style: 'flat', c: q[3], shadow: false }, w / 2, h * q[1], w * 0.88); } catch (e) { x.fillStyle = q[3]; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + Math.round(h * q[2]) + 'px sans-serif'; x.fillText(q[0], w / 2, h * q[1], w * 0.88); } }); }; };

  /* ================= who is near enough to what ================= */
  function under() { return !!(window.SUB307 && SUB307.ug); }
  function busy() { return !P || P.state !== 'foot' || G.cut || G.talk || N.run || N.solo || N.going || G.mission && !G.interior || window.ONL && ONL.on && G.guest; }
  function here(w) { return w.room ? G.interior && G.interior.key === w.room : w.ug ? under() && !G.interior : !G.interior && !under(); }
  function ready(w) { return !w.ug || w.set9 || (w.set9 = w.find(w)); }
  function near() { if (busy()) return null; var b = null, bd = 1e9; for (var i = 0; i < L.length; i++) { var w = L[i]; if (!here(w) || !ready(w) || w.off && w.off(w)) continue; if (!w.room && Math.abs(P.x - w.x) + Math.abs(P.z - w.z) > 14) continue; var q = at(w, w.use[0], w.use[1]), d = Math.hypot(P.x - q[0], P.z - q[1]); if (d < (w.use[2] || 1.25) && d < bd && Math.abs(P.y - yOf(w)) < 1.6) { bd = d; b = w; } } return b; } N.nearWay = near;
  function lab(w) { var l = typeof w.label === 'function' ? w.label(w) : w.label; return l || BY[w.id].n.toUpperCase(); }
  var nu = nearestUse; nearestUse = function () { var w = near(); if (w) return { x: P.x, z: P.z, r: 99, label: lab(w), way: w, fn: function () { N.openWay(w); } }; return nu.apply(this, arguments); };

  /* ================= talking to them, and yes ================= */
  function met(w, set) { var x = N.S(w.id).x; x.met = x.met || {}; if (set) x.met[w.k] = 1; return !!x.met[w.k]; }
  N.openWay = function (w) { if (G.mission) { toast('Finish what you are doing first.', 2); return; } if (w.shut) { var s = w.shut(w); if (s) { sfx.play('no'); toast(s, 3.5); return; } } N.cur = w; w.first = !met(w); met(w, 1); var p = w.ppl.filter(function (q) { return q.talk; })[0], who = N.wayWho(w.id); if (p) p.said = G.t + 3; sfx.play('select'); /* one thing to say each time, and it is said once */ N.lastSay = N.wayLine(w.id); talk(w); N.menu(w.id); if (typeof who === 'string' && CAST[who] && N.lastSay) try { voiceLine(who, N.lastSay); } catch (e) {} };
  /* while you are talking the camera comes round to where it can see the two of you, and goes back when you are done */
  var TK = N.TK = { on: 0 }; function talk(w) { var c = w.eye || w.go && w.go.cam, l = w.eye ? w.at9 : w.go && w.go.look, y = yOf(w), u = at(w, w.use[0], w.use[1]); if (!c) return; var q = at(w, c[0], c[2]), p = l ? at(w, l[0], l[2]) : u; TK.on = 1; TK.w = w; TK.t = 0; TK.T = performance.now(); TK.e0 = [CAM.x, CAM.y, CAM.z]; TK.a0 = CAM.at ? CAM.at.slice() : [P.x, P.y + 1.4, P.z]; TK.e1 = [q[0], y + c[1], q[1]]; TK.a1 = [p[0], l ? y + l[1] : y + 1.15, p[1]]; }
  function talking() { if (!TK.on) return; if (!N.menuUp || !N.menuUp()) { TK.on = 0; if (!N.going) { CAM.at = null; CAM.snap = 1; } return; } var n = performance.now(); TK.t += Math.min(0.05, (n - TK.T) / 1000); TK.T = n; var k = N.sm(TK.t / 0.5), e = TK.e0, f = TK.e1, a = TK.a0, b = TK.a1; CAM.x = e[0] + (f[0] - e[0]) * k; CAM.y = e[1] + (f[1] - e[1]) * k; CAM.z = e[2] + (f[2] - e[2]) * k; CAM.at = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; CAM.yaw = Math.atan2(CAM.at[0] - CAM.x, CAM.at[2] - CAM.z); G.t += Math.min(0.05, 1 / 60); }
  var dr9 = draw; draw = function () { talking(); return dr9.apply(this, arguments); };
  /* what the one who is standing there says to you this time */
  N.wayLine = function (id) { var w = N.cur && N.cur.id === id ? N.cur : null, D = N.D[id]; if (w && w.line && w.first) return w.line; if (w && w.lines) return N.pick(w.lines); return D && D.say ? typeof D.say === 'function' ? D.say(N.S(id)) : N.pick(D.say) : ''; };
  N.wayWho = function (id) { var w = N.cur && N.cur.id === id ? N.cur : null, p = w && w.ppl.filter(function (q) { return q.talk; })[0]; return p ? p.id : w && w.who || null; };
  N.wayStory = function (id) { var w = N.cur && N.cur.id === id ? N.cur : null; return w && w.story || ''; };
  N.wayOf = function (id, i) { var a = L.filter(function (w) { return w.id === id; }); if (a.length < 2) return a[0]; var D = N.D[id]; return a.filter(function (w) { return w.lv !== undefined ? w.lv === i : w.set !== undefined && D && D.sets ? N.setOf(D, i) === w.set : false; })[0] || a[0]; };
  /* where to find it, for the map: [x, z] */
  N.where = function (id) { var g = BY[id], D = N.D[id]; if (!g) return null; if (!g.spots) N.placeAll(); if (!g.spots || g.spots.length < 2 || !D) return g.at; return g.spots[id === 'legend' ? cl(N.nextLevel(D), 0, g.spots.length - 1) : D.sets ? N.setOf(D, N.nextLevel(D)) : 0] || g.at; };

  /* ================= going in ================= */
  var bg = N.begin; N.begin = function (id, i, o) { var w = N.cur; if (N.run || N.going || !w || w.id !== id || !here(w) || !w.go || Math.hypot(P.x - at(w, w.use[0], w.use[1])[0], P.z - at(w, w.use[0], w.use[1])[1]) > 4) return bg.apply(this, arguments); if (window.ONL && ONL.on && N.D[id].solo1) { toast('That one is for playing on your own.', 3); return; } N.shut(); N.want('cumhead'); G.sub = null; var y = yOf(w), g = N.going = { w: w, id: id, i: i, o: o, t: 0, n: 0, d: 0, ph: 'walk', y: y, k: 0, P: (w.go.path || []).map(function (p) { var q = at(w, p[0], p[1]); return [q[0], q[1], y + (p[2] || 0), p[3]]; }), T: w.go.T || 0, fade: w.go.fade === undefined ? 0.55 : w.go.fade }; g.draw = w.go.draw; g.back = N.outOf(w); P.lock280 = null; P.mv280 = null; P.er279 = null; P.aim = 0; P.wpn9 = P.wpn; P.wpn = 'fists'; if (w.go.start) w.go.start(g, w); };
  N.outOf = function (w) { var o = w.out || [w.use[0], w.use[1] + 0.5, 0], q = at(w, o[0], o[1]), I = G.interior, b = N.here(); if (w.room && b.in) { b.in.x = q[0]; b.in.z = q[1]; b.in.a = w.a + (o[2] || 0); return b; } b.x = q[0]; b.z = q[1]; b.a = w.a + (o[2] || 0); if (w.ug) b.y = yOf(w); return b; };
  function done(g) { N.going = null; CAM.at = null; CAM.snap = 1; P.rig9 = null; P.y = g.y; P.wpn = P.wpn9 || 'fists'; G.fxWarp = 0; G.fxHue = 0; if (g.w.go.end) g.w.go.end(g); G.fade = 1.3; N.backAt = g.back; try { bg(g.id, g.i, g.o); } finally { N.backAt = null; } if (N.run) N.run.door = g.w; }
  function go9(dt) { var g = N.going, w = g.w, O = w.go; dt = Math.min(dt, 0.05); g.t += dt; P.vx = P.vz = P.vy = 0; P.ground = 1; P.swim = 0; P.ragT = 0; P.hurtT = 0; P.block280 = 0; P.atkT = 0; if (g.t > 16) { done(g); return; }
    if (g.ph === 'walk') { var q = g.P[g.n], v = O.v || 2.3; if (!q) { g.ph = 'act'; g.k = 0; P.sp = 0; if (O.act) O.act(g, w); return; } var dx = q[0] - P.x, dz = q[1] - P.z, d = Math.hypot(dx, dz), s = Math.min(d, v * dt); if (d < 0.05) { g.n++; if (q[3] !== undefined) P.a = w.a + q[3]; return; } P.x += dx / d * s; P.z += dz / d * s; P.y += (q[2] - P.y) * Math.min(1, s / Math.max(0.02, d)); P.a += angDiff(P.a, Math.atan2(dx, dz)) * Math.min(1, dt * 10); P.sp = v; P.ph += dt * v * (v > 4.6 ? 1.6 : 2.4); if (O.step) O.step(0, dt, g); if (g.n >= g.P.length - 1 && !g.T && d < v * g.fade) G.fade = Math.max(G.fade || 0, 1 - d / (v * g.fade)); return; }
    P.sp = 0; g.k = g.T ? Math.min(1, g.k + dt / g.T) : 1; if (O.step) O.step(g.k, dt, g); if (g.T && (1 - g.k) * g.T < g.fade) G.fade = Math.max(G.fade || 0, 1 - (1 - g.k) * g.T / g.fade); if (g.k >= 1) done(g); }
  var sf = stepFoot; stepFoot = function (dt) { if (N.going) { if (!N.run) { go9(dt); return; } N.going = null; } return sf.apply(this, arguments); };
  var sw = stepWeapon; stepWeapon = function () { if (N.going) return; return sw.apply(this, arguments); };
  var po = poseOfPlayer; poseOfPlayer = function () { var Q = po.apply(this, arguments), g = N.going; if (g && g.w.go.pose) g.w.go.pose(Q, g.ph === 'act' ? g.k : 0, g, G.t); return Q; };
  var dpl = drawPlayer; drawPlayer = function () { if (N.going && N.going.gone) return; return dpl.apply(this, arguments); };
  var sc = stepCamera; stepCamera = function (dt) { var r = sc.apply(this, arguments), g = N.going; if (g) { var w = g.w, c = w.go.cam; if (c) { var q = at(w, c[0], c[2]); CAM.x = q[0]; CAM.y = g.y + c[1]; CAM.z = q[1]; var l = w.go.look, p = l ? at(w, l[0], l[2]) : [P.x, P.z]; CAM.at = [p[0], l ? g.y + l[1] : P.y + 1.15, p[1]]; CAM.yaw = Math.atan2(p[0] - CAM.x, p[1] - CAM.z); } } return r; };
  var hp = hurtPlayer; hurtPlayer = function () { if (N.going) return; return hp.apply(this, arguments); };
  var dh = typeof drawHud === 'function' ? drawHud : null; if (dh) drawHud = function () { if (N.going) return; return dh.apply(this, arguments); };
  var en = typeof enterNearest === 'function' ? enterNearest : null; if (en) enterNearest = function () { if (N.going) return; return en.apply(this, arguments); };
  var phn = typeof phoneOpen === 'function' ? phoneOpen : null; if (phn) phoneOpen = function () { if (N.going) return; return phn.apply(this, arguments); };
  var kmN = KIT.menu; KIT.menu = function (o) { if (N.going && !N.run) return; return kmN.apply(this, arguments); };

  /* ================= inside the buildings and down on the platforms ================= */
  /* solid things go into the room once, for as long as that room is kept */
  function roomed(w, RM) { RM.w323 = RM.w323 || {}; if (RM.w323[w.k]) return; RM.w323[w.k] = 1; (w.box || []).concat(w.ppl.filter(function (p) { return !p.soft; }).map(function (p) { return [p.x - 0.26, p.z - 0.26, p.x + 0.26, p.z + 0.26, 1.8]; })).forEach(function (b) { var X = [], Z = []; [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]].forEach(function (p) { var q = at(w, p[0], p[1]); X.push(q[0]); Z.push(q[1]); }); RM.boxes.push([Math.min.apply(0, X), Math.min.apply(0, Z), Math.max.apply(0, X), Math.max.apply(0, Z)]); }); }
  var di = drawInterior; drawInterior = function () { var r = di.apply(this, arguments), I = G.interior; if (I && I.RM && !N.solo && !(N.den && N.den.on) && !N.bossing) for (var i = 0; i < L.length; i++) { var w = L[i]; if (w.room !== I.key) continue; if (w.fit) { w.fit(I.RM, w); } roomed(w, I.RM); try { show(w, Math.hypot(CAM.x - w.x, CAM.z - w.z)); } catch (e) { if (!w.err) { w.err = 1; console.warn('way', w.k, e); } } } return r; };
  /* on a platform: the ones with a hole in the wall go in with the station itself, before anybody who is standing in front of them */
  function below(early) { if (!under() || N.run || N.solo || G.interior || G.mode !== 'play') return; for (var i = 0; i < L.length; i++) { var w = L[i]; if (!w.ug || !!w.hole !== !!early || !ready(w)) continue; var d = Math.hypot(CAM.x - w.x, CAM.z - w.z); if (d < 60 && inView(w.x, w.z, 5)) try { if (w.hole) hole(w, MD(w.x, yOf(w), w.z, w.a, 0, 0)); solid(w); show(w, d); } catch (e) { if (!w.err) { w.err = 1; console.warn('way', w.k, e); } } } }
  var dw = drawWorld; drawWorld = function () { var r = dw.apply(this, arguments); below(1); return r; }; var df = drawFx; drawFx = function () { var r = df.apply(this, arguments); below(0); return r; };

  /* somebody hands you a way in from their own menu as well (the restaurants) */
  N.useWay = function (k) { var w = N.BYWAY[k]; if (w) N.openWay(w); };
})();
