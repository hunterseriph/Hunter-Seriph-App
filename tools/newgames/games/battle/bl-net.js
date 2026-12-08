/* =====================================================================================================
   BATTLE LOADS ONLINE: up to 8 players. Same link as Cumhead Kart (the free public PeerJS signalling server
   only introduces the players, then they talk directly). The host runs the race: the AI racers, the shots and
   the globs, the hits and the places, and sends everyone a picture of it 15 times a second. Each player flies
   their own pod on their own machine and sends where it is 20 times a second.
   ===================================================================================================== */
var NET = { role: null, code: '', sig: null, links: [], host: null, players: [], meIdx: 0, err: '', lv: 0, sendT: 0 };
function netMe() { var p = window.HSProfile ? HSProfile.get() : { name: 'Player', pic: 'cumhead' }; return { name: (p.name || 'Player').slice(0, 14), pic: p.pic, ch: SV.ch || 'cumhead' }; }
function netHost(done) { netLeave(); NET.role = 'host'; NET.code = rid(5, 'ABCDEFGHJKLMNPQRSTUVWXYZ'); NET.players = [Object.assign({ id: 'host' }, netMe())]; NET.meIdx = 0; NET.err = ''; NET.lv = Math.min(24, SV.open - 1);
  NET.sig = Signal('hsbl-' + NET.code.toLowerCase(), { open: function () { done && done(true); netChanged(); }, error: function (e) { NET.err = e; netChanged(); done && done(false); done = null; },
    msg: function (m) { var L = NET.links.filter(function (l) { return l.remote === m.src; })[0];
      if (m.type === 'OFFER' && !L) { if (NET.players.length >= 8 || NET.locked) return; L = Link(NET.sig, m.src, (m.payload || {}).connectionId, false, { up: function (l) { l.send({ t: 'hello?' }); }, data: hostData, close: hostDrop }); NET.links.push(L); }
      if (L) L.signal(m); } }); }
function netJoin(code, done) { netLeave(); NET.role = 'client'; NET.code = code.toUpperCase(); NET.err = ''; NET.players = [];
  var host = 'hsbl-' + NET.code.toLowerCase(), timer = setTimeout(function () { if (!NET.host || !NET.host.up) { NET.err = 'Could not reach room ' + NET.code + '. Check the code, or the host\'s network may block direct connections.'; netChanged(); done && done(false); done = null; } }, 15000);
  NET.sig = Signal('hsblc-' + rid(10), { open: function () { NET.host = Link(NET.sig, host, 'dc_' + rid(10), true, { up: function (l) { clearTimeout(timer); l.send({ t: 'join', p: netMe() }); }, data: clientData, close: function () { NET.err = 'The host left.'; if (NET.role === 'client') netLost(); } }); },
    error: function (e) { NET.err = e; clearTimeout(timer); done && done(false); done = null; }, expire: function () { NET.err = 'No room with the code ' + NET.code + '.'; clearTimeout(timer); done && done(false); done = null; },
    msg: function (m) { if (NET.host && m.src === host) NET.host.signal(m); } });
  NET.joined = function () { done && done(true); done = null; }; }
function netLeave() { if (NET.role === 'client' && NET.host) NET.host.send({ t: 'bye' }); if (NET.role === 'host') netBroadcast({ t: 'closed' });
  NET.links.forEach(function (l) { l.close(); }); if (NET.host) NET.host.close(); if (NET.sig) NET.sig.close(); NET.role = null; NET.links = []; NET.host = null; NET.sig = null; NET.players = []; NET.locked = false; }
function netChanged() { if (NET.onChange) NET.onChange(); }
function netBroadcast(m, fast) { NET.links.forEach(function (l) { if (l.up) l.send(m, fast); }); }
function netSend(m, fast) { if (NET.role === 'client' && NET.host) NET.host.send(m, fast); }
function netSendTo(pi, m) { var p = NET.players[pi]; if (!p) return; var L = NET.links.filter(function (l) { return l.remote === p.id; })[0]; if (L) L.send(m); }
function linkIdx(L) { return NET.players.findIndex(function (p) { return p.id === L.remote; }); }
function hostData(L, m) { var pi = linkIdx(L);
  if (m.t === 'join') { if (pi < 0) NET.players.push({ id: L.remote, name: String(m.p.name || 'Player').slice(0, 14), pic: m.p.pic, ch: RC[m.p.ch] ? m.p.ch : 'cumhead' }); lobbyPush(); netChanged(); sfx.play('coin'); return; }
  if (pi < 0) return; if (m.t === 'bye') { hostDrop(L); return; }
  if (m.t === 'ch' && RC[m.ch]) { NET.players[pi].ch = m.ch; lobbyPush(); netChanged(); return; }
  var c = RACE && RACE.net === 'host' ? RACE.cs.filter(function (q) { return q.netIdx === pi; })[0] : null; if (!c) return;
  if (m.t === 'st') { c.nt = m; c.ntT = RACE.t; return; }
  if (m.t === 'use') { c.s = m.s; c.a = m.a; c.v = m.v; c.item = m.it; if (m.it === 'shot3') c.n3 = 1; var was = c.remote; c.remote = false; useItem(c); c.remote = was; return; }
  if (m.t === 'fin') { if (!c.done) { c.done = true; c.ft = m.ft; } return; } }
function hostDrop(L) { var pi = linkIdx(L); NET.links = NET.links.filter(function (l) { return l !== L; }); L.close(); if (pi > 0) { NET.players.splice(pi, 1); if (RACE && RACE.net === 'host') RACE.cs.forEach(function (c) { if (c.netIdx === pi) { c.remote = false; c.ai = true; c.netIdx = 0; } else if (c.netIdx > pi) c.netIdx--; }); lobbyPush(); netChanged(); } }
function lobbyPush() { NET.links.forEach(function (l) { l.send({ t: 'lobby', players: NET.players.map(function (p) { return { name: p.name, ch: p.ch }; }), you: linkIdx(l), lv: NET.lv }); }); }
function clientData(L, m) { if (m.t === 'hello?') return;
  if (m.t === 'lobby') { NET.players = m.players; NET.meIdx = m.you; NET.lv = m.lv; if (NET.joined) { NET.joined(); NET.joined = null; } netChanged(); return; }
  if (m.t === 'lobby2') { RACE = null; engineOn(false); lobbyMenu(); return; }
  if (m.t === 'closed') { NET.err = 'The host closed the room.'; netLost(); return; }
  if (m.t === 'start') { var o = m.o; o.net = 'client'; startRace(o); RACE.t = m.T; RACE.cs.forEach(function (c, i) { if (i !== o.me) c.remote = true; c.ai = false; }); return; }
  if (m.t === 'snap' && RACE && RACE.net === 'client') { var R = RACE; m.c.forEach(function (q, i) { var c = R.cs[i]; if (!c || c === P) { if (c === P) c.place = q[9]; return; } c.nt = { s: q[0], a: q[1], v: q[2], lv: q[3], spin: q[4], fl: q[5], shield: q[6], done: q[7], ft: q[8] }; c.ntT = R.t; c.place = q[9]; });
    R.proj = m.p.map(function (q) { return { k: q[0], s: q[1], a: q[2], v: q[3], life: 1, owner: null }; }); return; }
  if (m.t === 'ev' && RACE && m.k === 'hit') { var R2 = RACE; R2.net = null; try { hurt(P, m.kind); } finally { R2.net = 'client'; } return; } }
function netLost() { var e = NET.err; netLeave(); RACE = null; engineOn(false); onlineMenu(e); }
// remote pods: glide to where they were last said to be
function remoteStep(c, dt) { var n = c.nt; if (!n) return; var age = clamp(RACE.t - (c.ntT || 0), 0, 0.5), ts = n.s + n.v * age; c.s += (ts - c.s) * Math.min(1, dt * 10); if (Math.abs(ts - c.s) > 30) c.s = ts; c.a = wrapA(c.a + wrapA(n.a - c.a) * Math.min(1, dt * 10)); c.v = n.v; c.lv = n.lv || 0; c.tail += dt * (6 + c.v * 0.08);
  c.spin = n.spin || 0; if (c.spin > 0) c.sp += dt * 14; else c.sp = 0; c.spurt = n.fl & 1; c.kick = n.fl & 2 ? 1 : 0; c.shield = n.shield || 0; if (n.done && !c.done) { c.done = true; c.ft = n.ft; } if (n.item !== undefined) c.item = n.item; }
function netTick(dt) { var R = RACE; NET.sendT -= dt; if (NET.sendT > 0) return;
  if (R.net === 'client') { NET.sendT = 0.05; netSend({ t: 'st', s: P.s, a: P.a, v: P.v, lv: P.lv, spin: P.spin, fl: (P.spurt ? 1 : 0) | (P.kick > 0 ? 2 : 0), shield: P.shield, done: P.done, ft: P.ft, item: P.item }, true); }
  else if (R.net === 'host') { NET.sendT = 0.066; netBroadcast({ t: 'snap', T: R.t, c: R.cs.map(function (c) { return [Math.round(c.s * 10) / 10, Math.round(c.a * 1000) / 1000, Math.round(c.v), Math.round(c.lv), c.spin > 0 ? 1 : 0, (c.spurt ? 1 : 0) | (c.kick > 0 ? 2 : 0), c.shield > 0 ? 1 : 0, c.done ? 1 : 0, c.ft, c.place]; }), p: R.proj.map(function (p) { return [p.k, Math.round(p.s * 10) / 10, Math.round(p.a * 1000) / 1000, Math.round(p.v)]; }) }, true); } }
// the host starts everyone off
function netStart() { if (NET.role !== 'host') return; NET.locked = true; var Pl = NET.players, used = Pl.map(function (p) { return p.ch; }), ai = RACERS.map(function (r) { return r.id; }).filter(function (id) { return used.indexOf(id) < 0; });
  var grid = used.concat(ai).slice(0, 8); while (grid.length < 8) grid.push(RACERS[grid.length % RACERS.length].id); var humans = {}; Pl.forEach(function (p, i) { humans[i] = p.name; }); var seed = Math.floor(Math.random() * 1e9), o = { lv: NET.lv, seed: seed, grid: grid, humans: humans };
  NET.links.forEach(function (l) { var i = linkIdx(l); if (i > 0) l.send({ t: 'start', o: Object.assign({}, o, { me: i }), T: -4.2 }); });
  startRace(Object.assign({}, o, { me: 0, net: 'host' })); RACE.cs.forEach(function (c, i) { if (i > 0 && i < Pl.length) { c.remote = true; c.ai = false; c.netIdx = i; } }); }

/* ---------- the online menus ---------- */
function onlineMenu(err) { if (window.HSProfile && !HSProfile.has()) { HSProfile.edit(function (p) { if (p) onlineMenu(); else titleMenu(); }, { title: 'YOUR NAME FOR ONLINE RACES' }); return; } NET.onChange = null;
  KIT.menu({ title: 'Online', sub: 'Up to 8 players. AI racers fill the empty places.', html: (err ? '<p style="color:#ff2630">' + esc(err) + '</p>' : '') + '<p style="color:#a6968f;font-size:13px">Host a room and give your friends the five-letter code (or read it out on stream). Some networks block direct connections; home wifi works best.</p>',
    items: [{ label: 'HOST A ROOM', def: true, fn: function () { KIT.menu({ title: 'Opening a room…', items: [{ label: 'CANCEL', back: true, fn: function () { netLeave(); onlineMenu(); } }] }); netHost(function (ok) { if (ok) lobbyMenu(); else onlineMenu(NET.err || 'Could not open a room.'); }); } },
      { label: 'JOIN A ROOM', fn: function () { codeMenu(''); } }, { label: 'BACK', back: true, fn: function () { netLeave(); titleMenu(); } }] }); }
function codeMenu(code) { var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  KIT.menu({ title: 'Join a room', html: '<div style="text-align:center;font-size:30px;letter-spacing:.3em;color:#ffe36a;padding:8px;background:#070405">' + (code + '_____').slice(0, 5) + '</div>', grid: true,
    items: abc.split('').map(function (ch) { return { label: ch, fn: function () { if (code.length < 5) codeMenu(code + ch); } }; }).concat([{ label: 'DEL', fn: function () { codeMenu(code.slice(0, -1)); } }, { label: 'JOIN', cls: 'hot', def: code.length === 5, dis: code.length !== 5, fn: function () { KIT.menu({ title: 'Joining ' + code + '…', items: [{ label: 'CANCEL', back: true, fn: function () { netLeave(); onlineMenu(); } }] }); netJoin(code, function (ok) { if (ok) lobbyMenu(); else onlineMenu(NET.err || 'Could not join.'); }); } }, { label: 'BACK', back: true, fn: function () { onlineMenu(); } }]) });
  var key = function (e) { var m = document.getElementById('menu'); if (!m || m.hidden || !/Join a room/.test(m.textContent)) { window.removeEventListener('keydown', key, true); return; } var c = (e.key || '').toUpperCase(); if (c.length === 1 && abc.indexOf(c) >= 0) { e.preventDefault(); window.removeEventListener('keydown', key, true); if (code.length < 5) codeMenu(code + c); } else if (e.key === 'Backspace') { e.preventDefault(); window.removeEventListener('keydown', key, true); codeMenu(code.slice(0, -1)); } };
  window.addEventListener('keydown', key, true); }
function lobbyMenu() { RACE = null; G.mode = 'title'; NET.locked = false; if (NET.role === 'host') { NET.players[0].ch = SV.ch; lobbyPush(); }
  NET.onChange = function () { if (document.getElementById('menu') && /Room /.test(document.getElementById('menu').textContent)) lobbyMenu(); };
  var me = NET.players[NET.meIdx] || {}, host = NET.role === 'host';
  KIT.menu({ title: 'Room ' + NET.code, sub: host ? 'Give your friends this code. You pick the level and start.' : 'Waiting for the host to start.', wide: true,
    html: '<div style="display:flex;flex-direction:column;gap:3px">' + NET.players.map(function (p, i) { var r = RC[p.ch] || RACERS[0]; return '<div style="display:flex;justify-content:space-between;padding:3px 8px;background:' + (i === NET.meIdx ? '#3a0a10' : '#12040a') + ';border-left:4px solid ' + r.glow + '"><span>' + (i + 1) + '. ' + esc(p.name) + (i === 0 ? ' <small style="color:#a6968f">HOST</small>' : '') + '</span><span style="color:' + r.glow + '">' + esc(r.n) + '</span></div>'; }).join('') + '</div><p style="color:#a6968f;font-size:13px">Level: ' + (NET.lv + 1) + '. ' + esc(LVN[NET.lv]) + '</p>',
    items: [{ label: 'YOUR RACER: ' + ((RC[SV.ch] || RACERS[0]).n.toUpperCase()), fn: function () { var i = RACERS.findIndex(function (r) { return r.id === SV.ch; }); SV.ch = RACERS[(i + 1) % RACERS.length].id; persist(); if (host) { NET.players[0].ch = SV.ch; lobbyPush(); } else netSend({ t: 'ch', ch: SV.ch }); lobbyMenu(); } },
      host ? { label: 'LEVEL: ' + (NET.lv + 1) + '. ' + LVN[NET.lv].toUpperCase(), fn: function () { NET.lv = (NET.lv + 1) % Math.max(1, SV.open); lobbyPush(); lobbyMenu(); } } : null,
      host ? { label: 'START THE RACE', cls: 'hot', def: true, fn: netStart } : null,
      { label: 'LEAVE THE ROOM', back: true, fn: function () { netLeave(); onlineMenu(); } }] }); }

/* friends in the app see you are in a room and can quick join it (as in Cumhead Kart): while a room is open the app is told its
   code; '?join=CODE' on the address (the app's JOIN button) goes straight into that room */
(function () { if (!window.HSProfile || !HSProfile.lobby) return;
  var nc = netChanged; netChanged = function () { var r = nc.apply(this, arguments); try {
      var open = NET.role === 'host' ? !!NET.sig : !!(NET.host && NET.host.up);
      if (NET.role && NET.code && open) HSProfile.lobby({ code: NET.code, role: NET.role, n: NET.players.length || 1 }); else if (!NET.role) HSProfile.lobby(null);
    } catch (e) {} return r; };
  var nl = netLeave; netLeave = function () { var r = nl.apply(this, arguments); try { HSProfile.lobby(null); } catch (e) {} return r; };
  var q = location.search.match(/[?&]join=([A-Za-z0-9]{5})/); if (q) setTimeout(function () { var code = q[1].toUpperCase(); try { KIT.menu({ title: 'Joining ' + code + '…', items: [{ label: 'CANCEL', back: true, fn: function () { netLeave(); onlineMenu(); } }] }); netJoin(code, function (ok) { if (ok) lobbyMenu(); else onlineMenu(NET.err || 'Could not join.'); }); } catch (e) {} }, 600);
})();
