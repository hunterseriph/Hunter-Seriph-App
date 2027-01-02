/* ---------- sploders/core.js: saves, levels, what things are worth, and what you add up to ----------
   Its own save (ts-save): three of them, one for each tree, and a shelf they all share. Nothing of the city's is touched. ---------- */
(function () {
  var S = window.SPL, N = window.N322, KEY = 'ts-save', PI = Math.PI;
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; } S.cl = cl; function R0() { return Math.random(); } function pick(a) { return a[Math.floor(Math.random() * a.length)]; } S.pick = pick;
  S.num = function (v) { v = Math.round(v); return v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'm' : v >= 1e5 ? Math.round(v / 1e3) + 'k' : v.toLocaleString('en-GB'); };
  S.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ================= how things grow ================= */
  S.pow = function (l) { return Math.pow(1.055, l - 1); }; S.def = function (l) { return Math.pow(1.045, l - 1); };
  S.foeHp = function (l) { return S.pow(l) * (1 + 0.016 * (l - 1)); }; S.foeD = function (l) { return 0.86 * (1 + 0.012 * (l - 1)) * S.def(l); };
  S.xpM = function (l) { return 100 * Math.pow(1.06, l - 1); }; S.need = function (l) { return Math.round(S.xpM(l) * (l <= 38 ? 1.4 + l * 0.035 + Math.pow(l / 50, 3) : 3.17 + (l - 38) * 0.03)); }; /* past 38 it stops getting steeper: a story job and a side job each time keeps you level with the board */
  S.CAP = 100;

  /* ================= the save ================= */
  var A = S.A = (function () { var a = null; try { a = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} if (!a || !a.v) a = { v: 1, slots: [null, null, null], stash: [], last: 0, seen: {}, opt: {} }; a.slots = a.slots || [null, null, null]; a.stash = a.stash || []; a.seen = a.seen || {}; a.opt = a.opt || {}; return a; })();
  S.cur = null; S.slot = -1;
  S.save = function () { var s = S.cur; if (s) { s.at = Date.now(); A.slots[S.slot] = s; A.last = S.slot; } try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) { if (!S.full) { S.full = 1; toast('This device has no room left to save on.', 5); } } };
  S.fresh = function (who, tree) { var s = { v: 1, who: who, tree: tree, lv: 1, xp: 0, sp: {}, uid: 1, eq: {}, bag: [], mats: {}, loads: 60, done: {}, rum: [], love: {}, day: {}, pet: { b: 'gloop', xp: 0 }, pets: ['gloop'], eggs: 0, gad: { lv: {}, on: ['keg', 'trap'] }, mast: {}, drink: null, lock: [], st: { kills: 0, big: {}, parts: 0, jobs: 0, downs: 0, t: 0, caught: 0, best: 0 }, free: 3, pin: 'for1', born: Date.now() };
    var k = { bruiser: 'bat', slinger: 'knife', cream: 'sausage' }[tree], w = S.make({ t: 'w', k: k, l: 1, q: 0 }, s), w2 = S.make({ t: 'w', k: k === 'bat' ? 'gauntlets' : 'bat', l: 1, q: 0 }, s), b = S.make({ t: 'b', k: 'Stained Vest', l: 1, q: 0 }, s); s.bag.push(w, w2, b); s.eq = { w: w.i, w2: w2.i, b: b.i }; var n0 = S.TREE[tree].N.filter(function (q) { return q[4] === 'act'; })[0]; s.sp[n0[0]] = 1; s.acts = [n0[0]]; return s; };
  S.fix = function (s) { if (!s) return s; var f = { rum: [], love: {}, day: {}, mats: {}, lock: [], mast: {}, eggs: 0, free: 0, done: {}, sp: {} }, k; for (k in f) if (s[k] === undefined) s[k] = f[k]; if (!s.gad) s.gad = { lv: {}, on: ['keg', 'trap'] }; if (!s.st) s.st = { kills: 0, big: {}, parts: 0, jobs: 0, downs: 0, t: 0, caught: 0, best: 0 }; if (!s.acts) s.acts = []; return s; };
  A.slots.forEach(S.fix);

  /* ================= things ================= */
  S.make = function (o, s) { s = s || S.cur; var it = Object.assign({ q: 0, u: 0, l: 1, x: [] }, o); it.i = s ? s.uid++ : Math.floor(Math.random() * 1e9); return it; };
  S.find = function (i, s) { s = s || S.cur; if (!s || !i) return null; for (var j = 0; j < s.bag.length; j++) if (s.bag[j].i === i) return s.bag[j]; return null; };
  S.worn = function (i, s) { s = s || S.cur; for (var k in s.eq) if (s.eq[k] === i) return k; return null; };
  S.space = function () { return 80; };
  S.name = function (it) { if (it.n) return it.n; var b = it.t === 'w' ? S.WPN[it.k].n || WPN[it.k].n : it.k; return (it.q ? S.RAR[it.q].n + ' ' : '') + b; };
  S.nameU = function (it) { return S.name(it) + (it.u ? ' +' + it.u : ''); };
  /* weapons: how hard it hits. clothes: how much health it is worth */
  S.power = function (it) { return 26 * S.pow(it.l) * S.RAR[it.q].k * (1 + 0.06 * it.u); };
  var PART = { h: 0.9, b: 1.3, f: 0.8 }; function base(l) { return (S.def(l) - 1) / 3.45 + 0.06; }
  S.hp = function (it) { return PART[it.t] ? PART[it.t] * base(it.l) * S.RAR[it.q].k * (1 + 0.05 * it.u) : 0; };
  S.worth = function (it) { return Math.round((18 + 7 * Math.pow(it.l, 1.28)) * Math.pow(S.RAR[it.q].k, 3) * (1 + it.u * 0.12) * (it.z ? 1.6 : 1)); };
  S.score = function (it) { var v = (it.t === 'w' ? S.power(it) : it.t === 'c' ? 26 * S.pow(it.l) * S.RAR[it.q].k : S.hp(it) / PART[it.t] * 1000); return v * (1 + it.x.length * 0.06) * (it.z ? 1.12 : 1) * (it.e ? 1.05 : 1); };

  /* one turns up. lv how far on, luck how lucky, o: t q k min */
  S.roll = function (lv, luck, o) { o = o || {}; var t = o.t || pick(['w', 'w', 'w', 'h', 'b', 'f', 'c']), q = o.q, l = cl(Math.round(lv + (o.dl !== undefined ? o.dl : Math.random() * 3.2 - 1.8)), 1, S.CAP), L; if (q === undefined) { var W = [46, 30, 15, 6.5, 2, 0.35].map(function (v, i) { return v * Math.pow(1 + (luck || 0) * 0.022, i); }), a = 0, r; W.forEach(function (v) { a += v; }); r = Math.random() * a; for (q = 0; q < 5; q++) { r -= W[q]; if (r <= 0) break; } } q = Math.max(q, o.min || 0);
    var k = o.k; if (!k) { if (t === 'w') { L = S.WAT.filter(function (w) { return w[1] <= l + 2; }); k = Math.random() < 0.55 && L.length > 5 ? L[L.length - 1 - Math.floor(Math.random() * 5)][0] : pick(L)[0]; } else { L = S.CLO[t].filter(function (w) { return w[1] <= l + 1; }); k = L[Math.max(0, L.length - 1 - Math.floor(Math.random() * 2.4))][0]; } }
    var it = S.make({ t: t, k: k, l: l, q: q }); S.extras(it); if (t === 'w' && q > 0 && Math.random() < 0.16 + q * 0.09) it.e = pick(Object.keys(S.EL)); return it; };
  S.extras = function (it) { var n = S.RAR[it.q].af, P = Object.keys(S.AFF).filter(function (a) { return S.AFF[a][3].indexOf(it.t) >= 0; }); it.x = []; while (n-- > 0 && P.length) { var a = P.splice(Math.floor(Math.random() * P.length), 1)[0], d = S.AFF[a], v = d[1] + (d[2] - d[1]) * Math.pow(Math.random(), 1.3) * (1 + it.q * 0.05); it.x.push([a, Math.round(v * 10) / 10]); } return it; };
  /* one of the named ones, as good as you are */
  S.forge = function (b, g, l) { var B = S.BOSS[b], m = B[g], it = S.make({ t: g === 'w' ? 'w' : m[1], k: g === 'w' ? m[1] : m[0], l: l, q: 4, n: m[0], z: m[2], b: b }); S.extras(it); return it; };
  S.affText = function (x) { var d = S.AFF[x[0]], v = x[1]; return (d[4] === '+%' ? '+' + v + '% ' : v + '% ') + d[0]; };
  S.addItem = function (it) { var s = S.cur; if (s.bag.length >= S.space()) { /* no room: what is worth least, and not on you, goes for scrap */ var L = s.bag.filter(function (q) { return !S.worn(q.i) && !q.fav && !q.z; }).sort(function (a, b) { return S.score(a) - S.score(b); }); if (L.length) { S.scrap(L[0]); } } s.bag.push(it); return it; };
  S.scrap = function (it) { var s = S.cur, n = Math.max(1, Math.round((1 + it.q * 1.6 + it.u) * (1 + it.l / 25) * (S.heart('bigwad') >= 6 ? 1.5 : 1))); s.mats.scrap = (s.mats.scrap || 0) + n; s.bag = s.bag.filter(function (q) { return q !== it; }); for (var k in s.eq) if (s.eq[k] === it.i) delete s.eq[k]; return n; };
  S.mat = function (m, n) { var s = S.cur; s.mats[m] = Math.max(0, (s.mats[m] || 0) + n); };
  S.best = function (t, not) { var L = S.cur.bag.filter(function (q) { return q.t === t && q.i !== not; }).sort(function (a, b) { return S.score(b) - S.score(a); }); return L[0] || null; };

  /* ================= who likes you ================= */
  var HT = [0, 3, 7, 12, 18, 25, 33, 42, 52, 63, 75]; S.heart = function (n, s) { var v = ((s || S.cur || {}).love || {})[n] || 0, i = 10; while (i > 0 && v < HT[i]) i--; return i; }; S.heartNext = function (n) { var h = S.heart(n), v = S.cur.love[n] || 0; return h >= 10 ? 1 : (v - HT[h]) / (HT[h + 1] - HT[h]); };
  S.fond = function (n, v) { var h = S.heart(n); S.cur.love[n] = (S.cur.love[n] || 0) + v; var k = S.heart(n); if (k > h) { S.news.push({ t: S.SVC[n].n + ' likes you more', s: k % 2 ? 'One more heart' : S.LOVE[n][k / 2 - 1] }); } return k > h; };
  S.news = [];
  S.today = function () { var d = new Date(); return d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate(); };

  /* ================= how far on ================= */
  S.nDone = function (s) { s = s || S.cur; var n = 0; for (var k in s.done) if (S.QID[k] && s.done[k].n) n++; return n; }; S.rank = function (s) { var n = S.nDone(s), r = 0; S.RANK.forEach(function (q, i) { if (n >= q[0]) r = i; }); return r; };
  S.taps = function (s) { s = s || S.cur; return S.AREAS.filter(function (a) { return s.done[a + 12] && s.done[a + 12].n; }).length; };
  /* the next bit of the story goes up on the board by itself: in the same place if there is more of it there, or else wherever the path has opened to */ S.nextPin = function (a) { var s = S.cur, L = S.Q.filter(function (k) { return k.k === 'st' && !(s.done[k.id] && s.done[k.id].n) && S.isUp(k) && S.areaUp(k.a); }), n = L.filter(function (k) { return k.a === a; })[0] || L[0] || /* no story left: whatever is nearest to what you can do */ S.Q.filter(function (k) { return !(s.done[k.id] && s.done[k.id].n) && S.isUp(k) && S.areaUp(k.a); }).sort(function (x, y) { return Math.abs(x.lv - s.lv) - Math.abs(y.lv - s.lv); })[0]; if (n) s.pin = n.id; };
  S.pts = function (s) { s = s || S.cur; var n = s.lv - 1 + 1 + S.taps(s) * 2, k; for (k in s.sp) n -= s.sp[k]; return n; };
  S.isUp = function (q, s) { s = s || S.cur; if (s.done[q.id] && s.done[q.id].n) return true; if (q.rum) return s.rum.indexOf(q.id) >= 0; return !q.need || !!(s.done[q.need] && s.done[q.need].n); };
  S.areaUp = function (a, s) { s = s || S.cur; var n = S.AREA[a].need; return !n || !!(s.done[n] && s.done[n].n); };
  S.tierUp = function (a, t, s) { s = s || S.cur; return !t || !!(s.done[a + 12] && s.done[a + 12].b >= t); };
  S.qlv = function (q, t) { return Math.min(S.CAP, q.lv + S.TIER[t || 0].lv); }; /* there is no level past the last one, so what would have been past it goes into how hard they are */ S.over = function (q, t) { return q.cell || q.yard ? 0 : Math.max(0, q.lv + S.TIER[t || 0].lv - S.CAP); };
  S.mast = function (w, s) { var v = ((s || S.cur).mast || {})[w] || 0, T = [0, 12, 34, 70, 130, 210, 320, 460, 640, 900], i = 9; while (i > 0 && v < T[i]) i--; return i + 1; }; S.mastNext = function (w) { var T = [0, 12, 34, 70, 130, 210, 320, 460, 640, 900], m = S.mast(w), v = S.cur.mast[w] || 0; return m >= 10 ? 1 : (v - T[m - 1]) / (T[m] - T[m - 1]); };
  S.addXp = function (v) { var s = S.cur, up = 0; if (s.lv >= S.CAP) return 0; s.xp += Math.round(v); while (s.lv < S.CAP && s.xp >= S.need(s.lv)) { s.xp -= S.need(s.lv); s.lv++; up++; } if (s.lv >= S.CAP) s.xp = 0; return up; };
  S.petLv = function (s) { s = s || S.cur; var v = s.pet.xp, l = 1; while (l < S.CAP && v >= S.need(l) * 0.7) { v -= S.need(l) * 0.7; l++; } s.pet.l = l; s.pet.k = l >= S.CAP ? 1 : v / (S.need(l) * 0.7); return l; }; S.petAge = function (l) { return l < 8 ? 0 : l < 25 ? 1 : 2; };

  /* ================= what you add up to ================= */
  S.sum = function (s) { s = s || S.cur; var o = { dmg: 0, crit: 5, critx: 100, as: 0, heavy: 0, light: 0, cmb: 0, leech: 0, boss: 0, part: 0, hp: 0, take: 0, dodge: 0, run: 0, stam: 0, heal: 0, thorn: 0, luck: 0, loads: 0, xp: 0, cdr: 0, skd: 0, gad: 0, pet: 0, eld: 0, refl: 0, feast: 0, rage: 0, lives: 0, pock: 0, rad: 0, boomk: 0, rollcd: 0, sticky: 0, stat: 0, shield: 0, petas: 0, kegcd: 0 }, z = o.z = {}, k, it, hp = 0; var PC = { hp: 1 };
    for (k in s.eq) { if (k === 'w2') continue; it = S.find(s.eq[k], s); if (!it) continue; hp += S.hp(it); it.x.forEach(function (x) { o[x[0]] += x[1]; }); if (it.z) z[it.z] = 1; }
    var T = S.TREE[s.tree]; T.N.forEach(function (n) { var r = s.sp[n[0]] || 0; if (!r || n[4] === 'act') return; var v = n[5] * r; if (n[4] === 'nails') { o.dmg += v; o.hp += v; } else if (n[4] === 'skga') { o.skd += v; o.gad += v; } else if (n[4] === 'demo') { o.skd += v; o.gad += v; o.kegcd += 6 * r; } else if (n[4] === 'heir') { o.skd += v; o.pet += v; } else o[n[4]] += v; if (n[0] === 'wreck') o.part += v * 2; });
    if (s.drink && S.DRINK[s.drink.k]) { var d = S.DRINK[s.drink.k][3]; if (d.leech) o.leech += 3; if (d.take) o.take += 20; if (d.cdr) o.cdr += 25; if (d.dmg) o.dmg += 20; }
    var sk9 = S.smokeO && S.smokeO(s); if (sk9) for (k in sk9) o[k] = (o[k] || 0) + sk9[k];
    if (z.bark) o.take += 10; if (z.aerial) o.petas += 50; if (z.spring) o.rollcd += 1; if (z.duvet) o.lives += 1; if (z.ride) o.run += 8; if (S.heart('jizzelle', s) >= 10) o.loads += 10; o.take = Math.min(70, o.take); o.cdr = Math.min(60, o.cdr); o.dodge = Math.min(40, o.dodge); o.leech = Math.min(18, o.leech);
    o.H = (1 + 0.012 * (s.lv - 1)) * (1 + hp) * (1 + o.hp / 100); o.hpN = Math.round(100 * o.H);
    var w = S.find(s.eq.w, s), w2 = S.find(s.eq.w2, s); o.w = w; o.w2 = w2; o.P = w ? S.power(w) : 26 * 0.6 * S.pow(Math.max(1, s.lv - 4)); o.P2 = w2 ? S.power(w2) : 0; o.dps = Math.round(o.P * (1 + o.dmg / 100) * (1 + o.crit / 100 * o.critx / 100) * (1 + o.as / 100)); return o; };
  /* how ready you are for a job of that level, 0.5 to 1.5 or so */
  S.ready = function (lv, ov) { var o = S.sum(), a = o.P * (1 + o.dmg / 100) / (26 * S.pow(lv) * 1.12 * (1 + 0.018 * (ov || 0))), b = o.H / (S.foeD(lv) * (1 + 0.010 * (ov || 0))); return Math.sqrt(a * b); };

  /* ================= what a job pays ================= */
  var KM = { st: 1, si: 0.85, hu: 1.5, pa: 1.35, se: 1.6 };
  S.payXp = function (q, t) { var l = S.qlv(q, t), d = S.cur.lv - l, k = d > 6 ? Math.max(0.15, 1 - (d - 6) * 0.06) : d < 0 ? 1 + Math.min(0.3, -d * 0.03) : 1; return S.xpM(l) * 1.5 * KM[q.k] * S.TIER[t || 0].xp * k; };
  S.payLoads = function (q, t) { var l = S.qlv(q, t); return Math.round((70 + 15 * l + 0.22 * l * l) * 1.6 * KM[q.k] * (1 + 0.012 * S.over(q, t))); };
  S.price = function (v, who) { return Math.max(1, Math.round(v * (who && S.heart(who) >= 2 ? (who === 'bigwad' ? 0.9 : 1) : 1))); };
  S.pay = function (v) { if (S.cur.loads < v) return false; S.cur.loads -= v; sfx.play('coin'); return true; };

  /* ================= the shelf behind the bar: six things a day ================= */
  function rs(sd) { var v = sd >>> 0; return function () { v = v + 0x6D2B79F5 | 0; var t = Math.imul(v ^ v >>> 15, 1 | v); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; } S.rs = rs;
  S.shelf = function () { var s = S.cur, d = S.today(), n = S.heart('jizzelle') >= 6 ? 8 : 6, i; if (s.shelf && s.shelf.d === d && s.shelf.lv + 4 > s.lv) return s.shelf; var mr = Math.random; Math.random = rs(d * 131 + S.slot * 17 + s.lv * 7 + s.born % 9973); try { var L = []; for (i = 0; i < n; i++) { var it = S.roll(s.lv, 25 + (i >= 6 ? 60 : 0), { min: i === 0 ? 3 : i >= 6 ? 4 : 1 }); L.push({ it: it, p: Math.round(S.worth(it) * (i === 0 ? 2.3 : 2.8)) }); } } finally { Math.random = mr; } s.shelf = { d: d, lv: s.lv, L: L }; return s.shelf; };
})();
