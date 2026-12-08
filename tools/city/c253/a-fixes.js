/* ---------- update 253 (his playtest of Cum City Nights) ----------
   - Jizzelle, Big Wad and Dribbles open up along the story like everyone else: Jizzelle after Spermaid's first job,
     Big Wad after Nattyboro's, Dribbles after Jessiah's (they were all open from the start).
   - Their jobs have their faces on the map, the radar and over the markers, like everyone else's.
   - The Cum Cola machines inside the shops are the proper machine (the same as the ones in the street) and work the
     same way: pick a drink or a snack and it goes in your bag.
   - Cream Customs: the red band round the bottom of the workshop walls and the signs no longer flicker.
   - Inside a building you no longer hear the street: a car radio left playing outside goes off when you go in, and
     people outside no longer talk over the room.
   - The fires in Dead Loads and Rise of the Machines move with the buildings he moved in CCN Editor.
   - Nothing in the street stands in front of a door any more (the bench outside The Drop).
   - The longer you played the slower it got: every bit of the city built near you (the window sills, the 3D signs, the
     chapter decorations and so on) stayed in the graphics memory after you drove away. Now all of it is let go with the
     streets it belongs to. People left behind in cars that were taken away are cleared up too.
   - The camera keeps out of walls, floors and ceilings: after everything else has moved it, it is checked once more
     against the walls between it and you (it could swing through a corner as it caught up), and inside a room it
     stays inside the room. ---------- */
(function () {
  /* ================= the new three open up along the story ================= */
  var REQ = { jizz1: ['sperm1'], wad1: ['natty1'], drib1: ['jess1'] };
  MISSIONS.forEach(function (m) { if (REQ[m.id]) m.req = REQ[m.id]; });

  /* ================= their faces on the map ================= */
  var PIMG = new Image(), PIX = { jizzelle: 0, bigwad: 1, dribbles: 2 }; PIMG.src = '__PORT253__';
  var pb = portraitBlip; portraitBlip = function (ctx, who, x, y, r, col) { var i = PIX[who]; if (i === undefined || !PIMG.complete || !PIMG.naturalWidth) return pb.apply(this, arguments);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 1.5, 0, 6.283); ctx.fillStyle = col || '#ff2630'; ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.clip(); ctx.fillStyle = '#12040a'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(PIMG, i * 64 + 6, 2, 52, 52, x - r, y - r, r * 2, r * 2); ctx.restore(); return true; };
  window.PORT253 = function () { return PIMG; };

  /* ================= the Cum Cola machine indoors: the street machine, and the vending menu ================= */
  var VM = null; function vendM() { if (VM) return VM; var m = new R3.Mesh(), g = new R3.Mesh(), vs = window.vendSpot207; window.vendSpot207 = null; try { sfDraw(m, 'vend', 0, 0, 0, 0, g); } finally { window.vendSpot207 = vs; } VM = { m: m.upload(), g: g.upload() }; return VM; }
  function vendUse(X) { return { c253: 1, x: X.x + Math.sin(X.a) * 0.95, z: X.z + Math.cos(X.a) * 0.95, r: 0.8, label: 'USE THE VENDING MACHINE', fn: function () { if (window.VENDMENU253) VENDMENU253(); } }; }
  function colaIn() { var I = G.interior; if (!I || !I.RM || I.home) return; var RM = I.RM, X = RM.ex239;
    if (X && X.cola) { RM.cola253 = X.cola; X.cola = null; }
    if (I.id === 'drop' && !RM.colaD253) { RM.colaD253 = 1; var old = RM.cola253; if (old) { RM.boxes = RM.boxes.filter(function (b) { return b !== old.box; }); }
      RM.cola253 = { x: 3.0, z: 0.52, a: 0, box: [2.5, 0.05, 3.5, 0.95] }; RM.boxes.push(RM.cola253.box); }
    if (!G.indoorUses || !RM.cola253) return; G.indoorUses = G.indoorUses.filter(function (u) { return !u.c253 && !(u.ex239 && /CUM COLA/.test(u.label || '')); }); G.indoorUses.push(vendUse(RM.cola253)); }
  var es = enterShop; enterShop = function () { var r = es.apply(this, arguments); try { colaIn(); } catch (e) {} return r; };
  setInterval(function () { try { var I = G.interior; if (I && I.RM && I.RM.cola253 && G.indoorUses && !G.indoorUses.some(function (u) { return u.c253; })) colaIn(); } catch (e) {} }, 500);
  var di = drawInterior; drawInterior = function () { var r = di.apply(this, arguments); var I = G.interior, X = I && I.RM && I.RM.cola253; if (X) { var V = vendM(), a = X.a, M = MD(X.x + Math.sin(a) * 0.03, 0, X.z + Math.cos(a) * 0.03, a, 0, 0); R3.draw(V.m, ATT, { m: M }); R3.draw(V.g, ATT, { m: M, lit: false }); } return r; };

  /* ================= no street sounds indoors ================= */
  var sr = stepRadio; stepRadio = function (dt) { try { if (G.interior && RAD.on && RAD.car && P && P.state !== 'car' && !G.homeRadio && !G.partyRadio && !G.pulsarRadio) radioOff(); } catch (e) {} return sr.apply(this, arguments); };
  var sy = say; say = function (p, txt) { if (p && G.interior && !G.cut && !p.cutWho && p !== G.keeper && (p.inside || null) !== G.interior.id) return; return sy.apply(this, arguments); };

  /* ================= the fires go with the buildings he moved ================= */
  (function () { var gone = BLD.filter(function (b) { return b.gone223; }), added = BLD.filter(function (b) { return b.ed223; }), used = {};
    added.forEach(function (b) { var w = b.x1 - b.x0, d = b.z1 - b.z0, best = null, bs = 9; gone.forEach(function (o) { if (used[o.i]) return; var ow = o.x1 - o.x0, od = o.z1 - o.z0, s = Math.min(Math.abs(ow - w) + Math.abs(od - d), Math.abs(ow - d) + Math.abs(od - w)); if (s < bs) { bs = s; best = o; } });
      if (best && bs < 3) { used[best.i] = 1; b.bi253 = best.i; if (!b.h || b.h === 8) b.h = best.h || b.h; } }); })();

  /* ================= nothing in front of a door ================= */
  var DOORS = null; function doors() { if (DOORS && DOORS.length) return DOORS; DOORS = []; for (var k in SHOPS) { var s = SHOPS[k]; if (s && s.b) try { var d = doorOf(s.b); if (d) DOORS.push([d.x, d.z]); } catch (e) {} } (window.HOUSES || []).forEach(function (h) { if (h.b) try { var d = doorOf(h.b); if (d) DOORS.push([d.x, d.z]); } catch (e) {} }); return DOORS; }
  window.DOORS253 = doors;
  if (window.sfSpot200) { var sp = window.sfSpot200; window.sfSpot200 = function (t, kind, px, pz) { var r = sp.apply(this, arguments); if (!r || kind === 'lamp') return r; var D = doors(); for (var i = 0; i < D.length; i++) if (Math.abs(D[i][0] - r[0]) < 3.2 && Math.abs(D[i][1] - r[1]) < 3.2 && Math.hypot(D[i][0] - r[0], D[i][1] - r[1]) < 3.0) return null; return r; }; }

  /* ================= graphics memory: what a street built is let go with it ================= */
  var UP = null, up0 = R3.Mesh.prototype.upload; R3.Mesh.prototype.upload = function () { var r = up0.apply(this, arguments); if (UP) UP.push(this); return r; };
  function reach(C, set) { var out = [], seen = new Set(), n = 0; (function walk(o, d) { if (!o || typeof o !== 'object' || seen.has(o) || n > 6000) return; seen.add(o); n++; if (set.has(o)) { out.push(o); return; } if (d > 3) return; if (o instanceof R3.Mesh) return;
      if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) walk(o[i], d + 1); } else { var pr = Object.getPrototypeOf(o); if (pr !== Object.prototype && pr !== null) return; for (var k in o) walk(o[k], d + 1); } })(C, 0); return out; }
  var bc = buildChunk; buildChunk = function () { var outer = UP, mine = []; UP = mine; var C; try { C = bc.apply(this, arguments); } finally { UP = outer; if (outer) outer.push.apply(outer, mine); } if (C && mine.length) { try { C.__up253 = reach(C, new Set(mine)); } catch (e) {} } return C; };
  var uc = updateChunks; updateChunks = function () { var before = []; for (var k in CHUNKS) before.push([k, CHUNKS[k]]); var r = uc.apply(this, arguments);
    before.forEach(function (q) { if (CHUNKS[q[0]] === q[1]) return; var L = q[1].__up253; if (L) { L.forEach(function (m) { try { if (m.free) m.free(); m.n = 0; m.count = 0; } catch (e) {} }); q[1].__up253 = null; } }); return r; };
  var df = despawnFar; despawnFar = function () { var r = df.apply(this, arguments); try { PEDS = PEDS.filter(function (p) { if (p.mission || p === G.ally || p.inside || p.pup) return true; if (p.inVeh && VEH.indexOf(p.inVeh) < 0 && p.inVeh !== (P && P.veh)) return Math.hypot(p.x - P.x, p.z - P.z) < 60; if (p.dead && p.keep && (p.deadT || 0) > 60 && Math.hypot(p.x - P.x, p.z - P.z) > 80) return false; return true; }); } catch (e) {} return r; };

  /* ================= the camera: out of walls, floors and ceilings ================= */
  function playerTarget() { if (P.state === 'car' && P.veh) { var v = P.veh; return [v.x, v.y + v.t.hgt * 0.7, v.z]; } return [P.x, P.y + 1.45, P.z]; }
  var scm = stepCamera; stepCamera = function (dt) { var r = scm.apply(this, arguments); try { if (G.mode !== 'play' || !P || (window.FP213 && FP213()) || (window.BAY200 && BAY200()) || G.spray || window.MINI236 && MINI236.on()) return r;
      var I = G.interior;
      if (I && I.RM && I.RM.w) { var RM = I.RM, h = RM.h || (ROOMS[I.key] || ROOMS[I.id] || {}).h || 4; if (P.x > -0.5 && P.x < RM.w + 0.5 && P.z > -0.5 && P.z < RM.d + 0.5) { CAM.x = clamp(CAM.x, 0.28, RM.w - 0.28); CAM.z = clamp(CAM.z, 0.28, RM.d - 0.28); CAM.y = clamp(CAM.y, 0.3, h - 0.28); } return r; }
      var T = (G.cut || window.DIR198) && CAM.at ? CAM.at : playerTarget(), t = rayBlock(T[0], T[1], T[2], CAM.x, CAM.y, CAM.z);
      if (t < 1) { var k = Math.max(0.06, t - 0.06); CAM.x = T[0] + (CAM.x - T[0]) * k; CAM.y = T[1] + (CAM.y - T[1]) * k; CAM.z = T[2] + (CAM.z - T[2]) * k; CAM.wallT = Math.min(CAM.wallT || 1, k); }
      var gy = groundY(CAM.x, CAM.z) + 0.32; if (CAM.y < gy) CAM.y = gy; } catch (e) {} return r; };
})();
