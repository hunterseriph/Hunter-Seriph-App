/* ---------- update 208: CUM CITY ONLINE, stage 1 ----------
   (his asks: "i want another mode, Cum City Online, you pick your character from the list of characters i have, only i
   can be cumhead ... everyone just auto connects to the same world ... the world is always in the chapter 1 world
   state"; "can we make it 15 player for now then and automatically make the person with the strongest connection the
   host"; the owner code for Cumhead is checked against a fingerprint only, the code itself is not in the app)
   - Title screen: CUM CITY ONLINE. Pick a character from the cast (Cumhead asks for the owner code). You start outside
     your character's place, in the chapter 1 city, with your own online money and things (your story save is never
     touched).
   - Everyone joins the same world. No server: the first one in runs the world, the rest connect to them through the
     same free matchmaking the co-op uses. Up to 15 at once; the 16th is told it is full.
   - The host is always the one with the strongest connection: everyone's ping is measured all the time, PCs are
     preferred over phones, and if somebody clearly better is in the world the host hands over to them. If the host
     leaves, the best connected player takes over by themselves and everyone else reconnects to them in a moment.
   - You see everyone else, on foot and in whatever they are driving, with their name over their head, the time of day
     and the weather are shared, and the corner of the screen shows how many are on and your ping. ---- */
(function () {
  var OWNER = '62b2bbeda9b5aa1917fcd6d06dc334a13864e2d722b95a4b7054ef0bda43eec2', MAX = 15, HOSTID = 'ccno-world-host';
  var O = window.ONL = { on: false, me: null, sig: null, hsig: null, role: null, links: {}, host: null, players: {}, order: [], rtt: 0, err: '', joinT: 0, tries: 0 };
  function dev() { return /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ? 'phone' : 'pc'; }
  function sha(s) { try { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); } catch (e) { return Promise.reject(e); } }
  /* ---- the save: online keeps its own ---- */
  var kSave = KIT.save; KIT.save = function (k, v) { return kSave.call(this, O.on && k === 'ccn-save' ? 'ccn-online' : k, v); };
  var STORY = null;
  function enterWorld(ch, fresh) { STORY = SV; var s = fresh ? null : KIT.load('ccn-online', null); if (!s) { s = freshSave(); s.money = 2000; } s.onlChar = ch; s.intro = 1; s.chapter = 'one'; s.pos = null; SV = s; O.on = true; O.me = { id: rid(10), char: ch, name: (window.HSProfile && HSProfile.name('')) || CAST[ch].name, dev: dev() };
    startGame(false); P.rig = (CAST[ch] && CAST[ch].rig) || ch; G.chapter = 'one'; var sh = SHOPS[CAST[ch] && CAST[ch].shop] || SHOPS.club; if (sh && sh.b) { var d = doorOf(sh.b); P.x = d.x + Math.sin(d.a) * 3; P.z = d.z + Math.cos(d.a) * 3; P.y = groundY(P.x, P.z); P.a = d.a; CAM.snap = 1; }
    if (O.onEnter) O.onEnter(ch, !!fresh); persist(); bigText('CUM CITY ONLINE', 'Joining the world...', '#c4121c', 3); join(); }
  O.enterWorld = enterWorld; O.sha = sha; O.OWNER = OWNER;
  function leaveWorld() { netDown(); O.on = false; O.players = {}; if (STORY) SV = STORY; STORY = null; titleMenu(); }
  /* ---- the menus ---- */
  function pickMenu() { var items = Object.keys(CAST).filter(function (k) { return ['blumhead', 'worker', 'steve', 'knight', 'spooge'].indexOf(k) < 0; }).map(function (k) { return { label: CAST[k].name + (k === 'cumhead' ? '  (OWNER)' : ''), fn: function () { k === 'cumhead' ? ownerCode() : enterWorld(k); } }; });
    KIT.menu({ title: 'Cum City Online', sub: 'Pick who you are. You live at their place. Up to ' + MAX + ' in the world.', grid: true, items: items.concat([{ label: 'BACK', back: true, fn: titleMenu }]) }); }
  O.ownerCode = function () { ownerCode(); };
  function ownerCode() { KIT.menu({ title: 'Owner Only', sub: 'Only Hunter Seriph plays as Cumhead.', html: '<input id="ccnoCode" type="password" autocomplete="off" style="width:100%;font:18px sans-serif;padding:8px;box-sizing:border-box">', items: [{ label: 'ENTER', fn: function () { var el = document.getElementById('ccnoCode'), v = el ? el.value : '';
        sha('ccno:' + v).then(function (h) { if (h === OWNER) { try { localStorage.setItem('ccno-owner', h); } catch (e) {} (O.ownerOk || function () { enterWorld('cumhead'); })(); } else { toast('That is not the code.'); } }, function () { toast('This device cannot check the code.'); }); } }, { label: 'BACK', back: true, fn: function () { O.selBack ? O.selBack() : pickMenu(); } }] });
    var el = document.getElementById('ccnoCode'); if (el) { el.addEventListener('keydown', function (e) { e.stopPropagation(); }); setTimeout(function () { try { el.focus(); } catch (e) {} }, 50); }
    try { var saved = localStorage.getItem('ccno-owner'); if (saved === OWNER) { KIT.closeMenu(); (O.ownerOk || function () { enterWorld('cumhead'); })(); } } catch (e) {} }
  var km = KIT.menu; KIT.menu = function (o) { if (o && o.title === 'Cum City Nights' && o.items && !o.ccno) { o.ccno = 1; var at = o.items.findIndex(function (it) { return it && /ONLINE CO-OP/.test(it.label); }); o.items.splice(at < 0 ? 1 : at, 0, { label: 'CUM CITY ONLINE', cls: 'hot', fn: function () { O.mainMenu ? O.mainMenu() : pickMenu(); } }); }
    if (o && o.title === 'Paused' && O.on && o.items && !o.ccno) { o.ccno = 1; o.sub = 'Cum City Online · ' + (1 + Object.keys(O.players).length) + '/' + MAX + ' · ' + (O.role === 'host' ? 'you are the host' : 'ping ' + Math.round(O.rtt) + ' ms'); o.items = o.items.filter(function (it) { return it && !/MYSTERY|SAVE AND QUIT|LEAVE CO-OP/.test(it.label); }); o.items.push({ label: 'LEAVE CUM CITY ONLINE', fn: function () { persist(); leaveWorld(); } }); }
    return km.apply(this, arguments); };
  /* ---- the network ---- */
  function netDown() { [O.sig, O.hsig].forEach(function (s) { if (s) s.close(); }); O.sig = O.hsig = null; for (var k in O.links) O.links[k].close(); O.links = {}; if (O.host) O.host.close(); O.host = null; O.role = null; }
  function join() { netDown(); O.role = 'joining'; O.wantHost = false; O.stuckT = performance.now(); O.tries++; var myId = 'ccno-p-' + O.me.id + '-' + O.tries + rid(3), done = false; clearTimeout(O.retry); O.retry = setTimeout(function () { if (O.on && O.role === 'joining') join(); }, 15000);
    var sig = O.sig = Signal(myId, { open: function () { if (O.sig !== sig) return; var L = Link(sig, HOSTID, 'c' + rid(8), true, { up: function (L) { if (O.host !== L) return; done = true; O.role = 'client'; O.tries = 0; L.send({ t: 'hello', me: O.me }); }, data: clientData, close: function (L) { if (O.host === L) hostLost(); } }); O.host = L; setTimeout(function () { if (!done && O.on && O.role === 'joining' && O.sig === sig) becomeHost(); }, 7000); },
      expire: function (src) { if (O.sig === sig && src === HOSTID && !done && O.role === 'joining') becomeHost(); },
      msg: function (m) { if (O.sig === sig && O.host && m.src === HOSTID) O.host.signal(m); }, error: function (e) { if (O.sig === sig) O.err = e; } }); }
  setInterval(function () { if (O.on && (O.role === 'joining' || O.role === 'hosting') && performance.now() - (O.stuckT || 0) > 25000) { O.stuckT = performance.now(); join(); } }, 2000);
  /* update 231 (his bug: a phone was running the world, a PC joined, the phone handed over to it, and both ended up alone
     on "CONNECTING" for good): taking over could start twice at once (the handover and the lost-host check both fired),
     the second attempt was refused because the first had the world's name, and in tidying up it threw away the wrong one,
     leaving a half-dead world nobody could reach, holding the name forever. Now only one attempt runs at a time, each
     one only ever closes itself, the new host keeps trying for a few seconds while the old one lets go of the name, and
     anyone stuck connecting for 25 seconds starts again from scratch. */
  function becomeHost(tries) { if (O.role === 'hosting' || O.role === 'host') return; if (O.host) { O.host.close(); O.host = null; } if (O.hsig) { O.hsig.close(); O.hsig = null; } O.role = 'hosting'; O.players = {}; O.stuckT = performance.now(); tries = tries || 0;
    var sig = O.hsig = Signal(HOSTID, { open: function () { if (O.hsig !== sig) return; O.role = 'host'; O.err = ''; toast(O.order.length ? 'You are running the world now.' : 'You are the first one here. You are running the world.'); },
      error: function (e) { if (O.hsig !== sig) return; sig.close(); O.hsig = null; O.role = 'joining'; if (/taken/i.test(e) && tries < 4 && O.wantHost) { setTimeout(function () { if (O.on && O.role === 'joining') { O.role = null; becomeHost(tries + 1); } }, 1500); return; } O.wantHost = false; if (!/taken/i.test(e)) O.err = e; setTimeout(function () { if (O.on && O.role === 'joining') join(); }, 1500 + Math.random() * 1500); },
      msg: function (m) { if (O.hsig !== sig) return; var L = O.links[m.src]; if (m.type === 'OFFER' && !L) { L = O.links[m.src] = Link(sig, m.src, (m.payload || {}).connectionId, false, { up: function () {}, data: hostData, close: function (L) { drop(L.remote); } }); } if (L) L.signal(m); } }); }
  function hostLost() { if (!O.on || O.role !== 'client') return; O.role = 'joining'; var next = O.order.filter(function (id) { return id !== O.hostMe; })[0]; toast('The host left. Moving the world over...');
    if (next === O.me.id) { O.wantHost = true; setTimeout(function () { if (O.on && O.role === 'joining') becomeHost(); }, 1500); } else setTimeout(function () { if (O.on && O.role === 'joining') join(); }, 4000 + Math.random() * 2000); }
  function drop(rid2) { var L = O.links[rid2]; if (L) { L.close(); delete O.links[rid2]; } for (var k in O.players) if (O.players[k].link === rid2) { toast(O.players[k].name + ' left.'); delete O.players[k]; } }
  /* host side */
  /* update 221: messages between players (texts, the party): the host passes each one on to whoever it is for */
  function deliver(m) { var f = window.ONLMSG && ONLMSG[m.t]; if (f) try { f(m); } catch (e) {} }
  function route(m) { if (m.to === O.me.id) { deliver(m); return; } var p = O.players[m.to], L = p && O.links[p.link]; if (L && L.up) L.send(m); }
  O.sendTo = function (to, m) { if (!O.on || !O.me) return false; m.from = O.me.id; m.fromName = O.me.name; m.to = to; if (O.role === 'host') route(m); else if (O.host && O.host.up) O.host.send(m); else return false; return true; };
  function hostData(L, m) { if (m.to && window.ONLMSG && ONLMSG[m.t]) { route(m); return; } if (m.t === 'hello') { var n = Object.keys(O.players).length + 1; if (n >= MAX) { L.send({ t: 'full' }); setTimeout(function () { drop(L.remote); }, 500); return; }
      O.players[m.me.id] = { id: m.me.id, char: m.me.char, name: m.me.name, dev: m.me.dev, link: L.remote, s: null, rtt: 200 }; toast(m.me.name + ' joined as ' + (CAST[m.me.char] ? CAST[m.me.char].name : m.me.char) + '.'); L.send({ t: 'welcome', host: O.me }); }
    else if (m.t === 'st') { var p = byLink(L.remote); if (p) { took(p, m.s); } }
    else if (m.t === 'pong') { var q = byLink(L.remote); if (q) q.rtt = q.rtt * 0.6 + (performance.now() - m.ts) * 0.4; } }
  function byLink(r) { for (var k in O.players) if (O.players[k].link === r) return O.players[k]; return null; }
  /* client side */
  function clientData(L, m) { if (m.to && window.ONLMSG && ONLMSG[m.t]) { deliver(m); return; } if (m.t === 'full') { toast('Cum City Online is full (' + MAX + '). Try again in a bit.'); O.on = false; leaveWorld(); return; }
    if (m.t === 'welcome') { O.hostMe = m.host.id; toast('Joined Cum City Online.'); }
    if (m.t === 'ping') { L.send({ t: 'pong', ts: m.ts }); O.rtt = m.rtt || O.rtt; }
    if (m.t === 'snap') { var seen = {}; m.p.forEach(function (q) { if (q.id === O.me.id) return; seen[q.id] = 1; var p = O.players[q.id] || (O.players[q.id] = { id: q.id }); p.char = q.char; p.name = q.name; took(p, q.s); }); for (var k in O.players) if (!seen[k]) delete O.players[k]; if (m.time !== undefined) { var dT = ((m.time - G.time) % 24 + 36) % 24 - 12; if (Math.abs(dT) > 0.05) G.time = (m.time % 24 + 24) % 24; G.weather = m.wx; } /* update 236 (his bug): the host's clock is only taken when it really differs, and never sends ours back round midnight over and over */ O.order = m.order || O.order; O.hostMe = m.host; }
    if (m.t === 'handover') { if (m.to === O.me.id) { O.role = 'joining'; O.wantHost = true; var h = O.host; O.host = null; if (h) h.close(); if (O.sig) { O.sig.close(); O.sig = null; } setTimeout(function () { if (O.on && O.role === 'joining') becomeHost(); }, 1500); } else { O.role = 'joining'; var h2 = O.host; O.host = null; if (h2) h2.close(); setTimeout(function () { if (O.on && O.role === 'joining') join(); }, 4500 + Math.random() * 1500); } } }
  /* my state */
  function myState() { var v = P.state === 'car' && P.veh; return { x: +P.x.toFixed(2), y: +P.y.toFixed(2), z: +P.z.toFixed(2), a: +P.a.toFixed(2), sp: +Math.hypot(P.vx || 0, P.vz || 0).toFixed(2), r: P.rig || 'cumhead', v: v ? { ty: v.type, c: v.col, x: +v.x.toFixed(2), y: +v.y.toFixed(2), z: +v.z.toFixed(2), a: +v.a.toFixed(3), p: +(v.pitch || 0).toFixed(2), ro: +(v.roll || 0).toFixed(2), cu: v.cust || null } : null, t: Math.round(performance.now()), in: G.interior ? (G.interior.home || G.interior.key) : 0, st: P.state === 'pass' ? 'pass' : 0, rd: P.state === 'pass' ? (G.onlRid || 0) : 0, ay: +(CAM.yaw || 0).toFixed(2), w: P.wpn || 0, aim: P.aim ? 1 : 0, seat: window.ONLSEAT224 ? ONLSEAT224() : 0 }; } /* update 224: where you are (indoors), riding with someone, sat down */
  var tick = 0, pingT = 0, handT = 0;
  setInterval(function () { if (!O.on || !P || G.mode !== 'play') return; tick++;
    if (O.role === 'client' && O.host && O.host.up) O.host.send({ t: 'st', s: myState() }, true);
    if (O.role === 'host') { var list = [{ id: O.me.id, char: O.me.char, name: O.me.name, s: myState() }]; for (var k in O.players) { var p = O.players[k]; if (p.s) list.push({ id: p.id, char: p.char, name: p.name, s: p.s }); }
      var order = Object.keys(O.players).map(function (k) { return O.players[k]; }).sort(function (a, b) { return (a.rtt + (a.dev === 'phone' ? 80 : 0)) - (b.rtt + (b.dev === 'phone' ? 80 : 0)); }).map(function (p) { return p.id; }); O.order = order;
      var snap = { t: 'snap', p: list, order: order, host: O.me.id }; if (tick % 20 === 0) { snap.time = G.time; snap.wx = G.weather; }
      for (var r in O.links) { var L = O.links[r]; if (L.up) L.send(snap, true); }
      if (performance.now() - pingT > 2000) { pingT = performance.now(); for (var r2 in O.links) { var L2 = O.links[r2], pp = byLink(r2); if (L2.up) L2.send({ t: 'ping', ts: performance.now(), rtt: pp ? pp.rtt : 0 }); } }
      // the strongest connection runs the world: a phone host hands over to a PC with a good ping
      if (O.me.dev === 'phone' && order.length && performance.now() - handT > 30000) { var best = O.players[order[0]]; if (best && best.dev === 'pc' && best.rtt < 90) { handT = performance.now(); for (var r3 in O.links) O.links[r3].send({ t: 'handover', to: best.id }); toast('Handing the world over to ' + best.name + ' (stronger connection).'); O.role = 'joining'; O.stuckT = performance.now(); setTimeout(function () { if (O.hsig) O.hsig.close(); O.hsig = null; for (var k2 in O.links) O.links[k2].close(); O.links = {}; O.players = {}; setTimeout(function () { if (O.on && O.role === 'joining') join(); }, 4500); }, 600); } } } }, 50); /* update 226: twenty times a second (was ten) */

  /* ---- update 226 (his ask: the other player jittered, riding in the car): every update carries the time it was made,
     each player's updates are kept in order, and everyone else is shown a tenth of a second or so in the past, smoothly
     between two real updates (position, height, heading, the car's tilt), rather than chasing the newest one in jumps.
     The delay follows how evenly the updates arrive. Positions are worked out once at the start of each frame, so a
     passenger and the car they are in move together. ---- */
  function took(p, s) { if (!s) return; var now = performance.now(), B = p.buf || (p.buf = []); if (s.t === undefined) s.t = now;
    if (B.length && s.t <= B[B.length - 1].t) { if (!p.s) p.s = s; return; } // the same update again, or one that came late
    var off = now - s.t; p.offs = (p.offs || []).filter(function (o) { return now - o[0] < 3000; }); p.offs.push([now, off]); p.off = Math.min.apply(null, p.offs.map(function (o) { return o[1]; }));
    if (B.length) { var l = B[B.length - 1]; p.gap = p.gap === undefined ? s.t - l.t : p.gap * 0.9 + (s.t - l.t) * 0.1; if (Math.abs(s.x - l.s.x) + Math.abs(s.z - l.s.z) > 25) B.length = 0; }
    p.jit = (p.jit || 0) * 0.9 + Math.abs(off - p.off) * 0.1; B.push({ t: s.t, s: s }); if (B.length > 40) B.shift(); p.s = s; p.at = now; }
  function la(a, b, f) { var d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * f; }
  function sample(p, now) { var B = p.buf; if (!B || !B.length) return null; var delay = Math.max(70, Math.min(260, (p.gap || 50) * 1.6 + (p.jit || 0) * 2 + 20)); p.dly = p.dly === undefined ? delay : p.dly + (delay - p.dly) * 0.02;
    var rt = now - p.off - p.dly; while (B.length > 2 && B[1].t <= rt) B.shift(); var a = B[0], b = B[1];
    if (!b) return { s: a.s, f: 0, b: a.s, ex: 0 }; if (rt <= a.t) return { s: a.s, f: 0, b: a.s, ex: 0 };
    var f = (rt - a.t) / Math.max(1, b.t - a.t); if (f > 1) f = 1 + Math.min(f - 1, 150 / Math.max(1, b.t - a.t)); return { s: a.s, f: f, b: b.s }; }
  function mix(A, Bs, f, k) { return A[k] + (Bs[k] - A[k]) * f; }
  var poseAt = -1;
  function poseAll() { var now = performance.now(); if (now === poseAt) return; var dt = poseAt < 0 ? 0.016 : Math.min(0.1, (now - poseAt) / 1000); poseAt = now;
    for (var k in O.players) { var p = O.players[k], s = p.s; if (!s) continue; var q = sample(p, now); if (!q) continue; var A = q.s, Bs = q.b, f = q.f;
      p.dx = mix(A, Bs, f, 'x'); p.dy = mix(A, Bs, f, 'y'); p.dz = mix(A, Bs, f, 'z'); p.da = la(A.a, Bs.a, Math.min(1, f)); p.dsp = mix(A, Bs, Math.min(1, f), 'sp');
      var av = A.v, bv = Bs.v && av && Bs.v.ty === av.ty ? Bs.v : av;
      if (s.v && VT[s.v.ty] && av) { var V = p.fv || (p.fv = { t: VT[s.v.ty], wheelA: 0, steer: 0, sp: 0, hp: 100, passRig: null, owned: 1, rest: 1, driver: { rig: null } }); V.type = av.ty; V.t = VT[av.ty]; V.col = av.c; V.cust = av.cu;
        V.x = mix(av, bv, f, 'x'); V.y = mix(av, bv, Math.min(1, f), 'y'); V.z = mix(av, bv, f, 'z'); V.a = la(av.a, bv.a, f); V.pitch = mix(av, bv, Math.min(1, f), 'p'); V.roll = mix(av, bv, Math.min(1, f), 'ro'); V.sp = p.dsp; V.wheelA += p.dsp * dt / 0.35; V.driver.rig = RIGS[s.r] || RIGS.cumhead; p.dx = V.x; p.dz = V.z; p.dy = V.y + 1; } } }
  O.poseAll = poseAll;
  var scam = stepCamera; stepCamera = function (dt) { if (O.on) try { poseAll(); } catch (e) {} return scam.apply(this, arguments); };
  /* ---- the others: drawn where they are, eased between updates ---- */
  function lerp(a, b, t) { return a + (b - a) * t; }
  var dfx = drawFx; drawFx = function () { dfx.apply(this, arguments); if (!O.on) return; var myIn = G.interior ? (G.interior.home || G.interior.key) : 0, riders = []; for (var k in O.players) { var p = O.players[k], s = p.s; if (!s) continue; if ((s.in || 0) !== myIn) { p.dx = undefined; continue; } if (s.st === 'pass') { riders.push(p); continue; } /* update 224: indoors too when you are in the same place; riders are drawn in their seats below */
      poseAll(); if (p.dx === undefined) continue; if (dist2(p.dx, p.dz, CAM.x, CAM.z) > 200 * 200) continue; /* update 226: positions from poseAll */
      if (s.v && VT[s.v.ty]) { var V = p.fv; if (V && V.x !== undefined) drawVeh(V); continue; }
      var Pd = p.ped || (p.ped = { id: Math.random(), kind: 'cit' }); Pd.rig = RIGS[s.r] || RIGS.cumhead; Pd.x = p.dx; Pd.y = p.dy; Pd.z = p.dz; Pd.a = p.da !== undefined ? p.da : s.a; Pd.sp = p.dsp !== undefined ? p.dsp : s.sp; Pd.ph = (Pd.ph || 0) + Pd.sp * 0.06; Pd.state = 'walk'; if (s.seat && window.sitPose) { p.seatT = (p.seatT || 0) + 1 / 60; drawPerson(Pd.rig, p.dx, p.dy, p.dz, Pd.a, sitPose(s.seat.kind, s.seat.h, p.seatT, s.seat.pa ? 0.35 : 0, s.seat.sd), {}); if (s.seat.h && !s.seat.pa && window.drawJoint) drawJoint(p.dx, p.dy, p.dz, Pd.a, p.seatT); continue; } drawPed(Pd); }
    riders.forEach(function (p) { var s = p.s, v = null; if (s.rd === O.me.id) v = P.state === 'car' ? P.veh : null; else { var d = O.players[s.rd]; v = d && d.s && d.s.v && d.fv ? d.fv : null; } if (!v || typeof drawSeated !== 'function') return; if (v === P.veh) v.passRig = null; p.dx = v.x; p.dz = v.z; p.dy = v.y + 1; var W0 = WPN[s.w] || WPN.fists; try { drawSeated(s.r || 'cumhead', v, s.ay || v.a, s.aim, W0.mesh ? RIGS[W0.mesh] : null); } catch (e) {} }); };
  var dh = drawHud; drawHud = function () { dh.apply(this, arguments); if (!O.on || G.mode !== 'play') return; var ctx = KIT.ctx;
    for (var k in O.players) { var p = O.players[k]; if (!p.s || p.dx === undefined || dist2(p.dx, p.dz, P.x, P.z) > 60 * 60) continue; var sp = R3.project(p.dx, p.dy + 2.3, p.dz); if (!sp) continue; var nm = p.name || '?'; ctx.fillStyle = 'rgba(7,4,5,0.6)'; ctx.fillRect(sp.x - tw2(nm, 6) / 2 - 3, sp.y - 8, tw2(nm, 6) + 6, 10); tx(nm, sp.x - tw2(nm, 6) / 2, sp.y - 7, { col: '#ffe36a', size: 6 }); }
    var n = 1 + Object.keys(O.players).length, st = O.role === 'host' ? 'HOST' : O.role === 'client' ? Math.round(O.rtt) + ' MS' : 'CONNECTING', line = 'ONLINE ' + n + '/' + MAX + ' · ' + st; tx(line, KIT.W - tw2(line, 6) - 8, 40, { col: O.role === 'host' || O.role === 'client' ? '#7aff6a' : '#ffb030', size: 6 }); };
  /* the online world is always chapter 1 */
  var sg = startGame; startGame = function () { var r = sg.apply(this, arguments); if (O.on) { G.chapter = SV.chapter = 'one'; } return r; };
  window.addEventListener('beforeunload', function () { if (O.on) netDown(); });
})();
