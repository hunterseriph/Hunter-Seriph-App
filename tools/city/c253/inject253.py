"""Update 253 for Cum City Nights: the base changes it needs, then the update's modules (tools/city/c253/*.js, in file
name order) spliced in before the game's closing </script>. Safe to run again: the module block is replaced and each
base change is skipped once it is in."""
import os, base64, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c253 begin ==== */', '/* ==== c253 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)

# ---- Cream Customs: the red band and the signs stand off the walls (they were in the wall's own plane and flickered)
rep("m.quad([q[0], 0, q[1]], [q[2], 0, q[3]], [q[2], 1.2, q[3]], [q[0], 1.2, q[1]], UV1, TL('white'), litc('#c4121c', q[4]), q[4]); var nx = q[4][0] * 0.01, nz = q[4][2] * 0.01;",
    "var nx = q[4][0] * 0.05, nz = q[4][2] * 0.05; m.quad([q[0] + q[4][0] * 0.03, 0, q[1] + q[4][2] * 0.03], [q[2] + q[4][0] * 0.03, 0, q[3] + q[4][2] * 0.03], [q[2] + q[4][0] * 0.03, 1.2, q[3] + q[4][2] * 0.03], [q[0] + q[4][0] * 0.03, 1.2, q[1] + q[4][2] * 0.03], UV1, TL('white'), litc('#c4121c', q[4]), q[4]);")
rep("standQ(g, 0, D - 0.02, Math.PI, 6, 5.0, 6.8, TL('sign_custom'), 1.2); standQ(g, -W + 0.02, -1, Math.PI / 2, 4, 4.2, 5.8, TL('n_cum'), 1.2); standQ(g, W - 0.02, 3, -Math.PI / 2, 3.5, 3.8, 5.2, TL('n_open'), 1.2);",
    "standQ(g, 0, D - 0.06, Math.PI, 6, 5.0, 6.8, TL('sign_custom'), 1.2); standQ(g, -W + 0.06, -1, Math.PI / 2, 4, 4.2, 5.8, TL('n_cum'), 1.2); standQ(g, W - 0.06, 3, -Math.PI / 2, 3.5, 3.8, 5.2, TL('n_open'), 1.2);")
# ---- the vending machine menu, for the machines indoors
rep("  var sf2 = stepFun; stepFun = function (dt) { sf2.apply(this, arguments); var L = G.uses; if (!L || L.v222 === L.length) return;",
    "  window.VENDMENU253 = vendMenu; var sf2 = stepFun; stepFun = function (dt) { sf2.apply(this, arguments); var L = G.uses; if (!L || L.v222 === L.length) return;")
# ---- the fires and ruins: none on a building he removed, and a moved building keeps its own
rep("function ruined(b) { var L = lvl(); if (!L || !plain(b)) return 0; return hash2(b.i, 41, 3)",
    "function ruined(b) { var L = lvl(); if (!L || !plain(b) || b.gone223) return 0; return hash2(b.bi253 !== undefined ? b.bi253 : b.i, 41, 3)")
rep("function burning(b) { var L = lvl(); if (L !== 1 && L !== 2 || !plain(b)) return 0; return hash2(b.i, 43, 5) < (L === 1 ? 0.11 : 0.07) || (ruined(b) && hash2(b.i, 47, 1)",
    "function burning(b) { var L = lvl(); if (L !== 1 && L !== 2 || !plain(b) || b.gone223) return 0; var bi = b.bi253 !== undefined ? b.bi253 : b.i; return hash2(bi, 43, 5) < (L === 1 ? 0.11 : 0.07) || (ruined(b) && hash2(bi, 47, 1)")
# ---- car decals laid on the body (c-cars.js)
rep("  function decalMesh(type, d, hex) { var key = type + ':' + d + ':' + hex; if (DM[key]) return DM[key];",
    "  function decalMesh(type, d, hex) { if (window.DECAL253) { var d253 = DECAL253(type, d, hex); if (d253) return d253; } var key = type + ':' + d + ':' + hex; if (DM[key]) return DM[key];")
# ---- the chapter decorations are noted as they are built (d-deco.js), and are solid
rep("if (L && C) C.ch196 = chunkExtras(ci, cj, L);", "if (L && C) C.ch196 = window.REC253 ? REC253(C, 'ch196', L, function () { return chunkExtras(ci, cj, L); }) : chunkExtras(ci, cj, L);")
rep("if (L && C) { C.ch198 = build(ci, cj, L); REG.push(C); }", "if (L && C) { C.ch198 = window.REC253 ? REC253(C, 'ch198', L, function () { return build(ci, cj, L); }) : build(ci, cj, L); REG.push(C); }")
rep("    for (var k = 0; k < ls.length; k++) { var b = ls[k]; if (b.o && b.o.deck) continue;",
    "    for (var k = 0; k < ls.length; k++) { var b = ls[k]; if (b.o && b.o.deck) continue; if (b.o && b.o.c253 && window.C253SKIP && C253SKIP(b, x + px, z + pz, r)) continue;", 2)
# ---- The Drop: speakers on the stage floor, booths facing the room, a solid stage, the back bar
rep("[4.4, 11.1].forEach(function (z) { boxC(m, 0.3, 0.6, z - 0.7, 1.7, 3.4, z + 0.7, '#0e0c0e'); [1.2, 2.4].forEach(function (y) { tub(m, [1.7, y, z], [1.72, y, z], 0.4, 0.4, '#2a2a2e', 12, { cap: 1 }); tub(m, [1.72, y, z], [1.74, y, z], 0.12, 0.12, '#0a0a0a', 8, { cap: 1 }); }); });",
    "[5.7, 9.8].forEach(function (z) { boxC(m, 0.35, 0.64, z - 0.62, 1.6, 3.6, z + 0.62, '#0e0c0e'); boxC(m, 0.32, 0.64, z - 0.65, 1.63, 0.7, z + 0.65, '#1a1a1e'); [[1.35, 0.42], [2.35, 0.42], [3.15, 0.2]].forEach(function (q) { tub(m, [1.6, q[0], z], [1.62, q[0], z], q[1], q[1], '#2a2a2e', 12, { cap: 1 }); tub(m, [1.62, q[0], z], [1.64, q[0], z], q[1] * 0.3, q[1] * 0.3, '#0a0a0a', 8, { cap: 1 }); }); }); /* update 253: on the stage floor (they hung in the air off its ends) */")
rep("boxC(m, 0.3, 0, 5, 3.6, 0.6, 10.5, '#141016');", "boxC(m, 0.3, 0, 5, 3.6, 0.6, 10.5, '#141016'); RM.boxes.push([0.3, 5, 3.6, 10.5]); /* update 253: solid */")
import re
if "    // VIP booths: red velvet half rounds with little tables\n" in s:
  i0 = s.index("    // VIP booths: red velvet half rounds with little tables\n"); i1 = s.index("\n", s.index("\n", s.index("\n", i0) + 1) + 1)
  s = s[:i0] + """    // VIP booths: red velvet half rounds against the wall, open to the room, with a little table (update 253: they faced the wall, and you can sit in them)
    RM.seats253 = []; [3.2, 7.0, 10.8].forEach(function (z) { var cx = w - 1.45; for (var k = 0; k < 7; k++) { var a = -Math.PI * 0.5 + (k + 0.5) / 7 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), sx = cx + ca * 0.95, sz = z + sa * 0.95, bx = cx + ca * 1.27, bz = z + sa * 1.27;
        var ya = -(a + Math.PI / 2); boxR(m, sx, sz, ya, 0.235, 0.27, 0, 0.46, '#6a0a1a'); boxR(m, bx, bz, ya, 0.3, 0.1, 0, 1.12, '#5a0a16'); boxR(m, cx + ca * 1.15, z + sa * 1.15, ya, 0.26, 0.04, 0.46, 1.05, '#7a0c20'); boxR(g, bx, bz, ya, 0.3, 0.105, 1.12, 1.15, PINK); RM.boxes.push([bx - 0.13, bz - 0.13, bx + 0.13, bz + 0.13]);
        if (k % 2 === 0) RM.seats253.push({ x: sx, z: sz, y: 0.5, a: Math.atan2(cx - 0.5 - sx, z - sz), kind: 'bench' }); }
      tub(m, [cx - 0.5, 0, z], [cx - 0.5, 0.7, z], 0.05, 0.05, '#c8ccd0', 6); tub(m, [cx - 0.5, 0.7, z], [cx - 0.5, 0.74, z], 0.34, 0.34, '#12040a', 12, { cap: 1 }); tub(g, [cx - 0.5, 0.74, z], [cx - 0.5, 0.9, z], 0.04, 0.04, PINK, 6, { cap: 1 }); RM.boxes.push([cx - 0.82, z - 0.32, cx - 0.18, z + 0.32]); });""" + s[i1:]
if "    // the back bar: shelves of lit bottles behind the counter\n" in s:
  i0 = s.index("    // the back bar: shelves of lit bottles behind the counter\n"); i1 = s.index("\n", s.index("\n", i0) + 1)
  s = s[:i0] + """    // the back bar: a dark mirror over a cabinet, and lit shelves with the bottles standing on them, labels to the room (update 253: they were inside the cabinet)
    boxC(m, w / 2 - 3.6, 0, d - 0.16, w / 2 + 3.6, 2.9, d - 0.08, '#0e0a0e'); boxC(g, w / 2 - 3.4, 1.05, d - 0.168, w / 2 + 3.4, 2.75, d - 0.163, '#2a1e28', 1); boxC(m, w / 2 - 3.6, 0, d - 0.62, w / 2 + 3.6, 0.95, d - 0.16, '#141016'); boxC(m, w / 2 - 3.65, 0.95, d - 0.66, w / 2 + 3.65, 1.0, d - 0.14, '#2a0a14');
    [1.45, 2.1].forEach(function (y) { boxC(m, w / 2 - 3.4, y - 0.04, d - 0.5, w / 2 + 3.4, y, d - 0.16, '#1a1418'); boxC(g, w / 2 - 3.4, y - 0.056, d - 0.506, w / 2 + 3.4, y - 0.04, d - 0.49, PINK, 1); });
    [1.0, 1.45, 2.1].forEach(function (y, row) { for (var b = 0; b < 12; b++) { var bx = w / 2 - 3.05 + b * 0.555 + (row % 2) * 0.12, bz = d - 0.34, col = ['#3a6a2a', '#8a1a3a', '#f1e7d0', '#c040ff', '#c8a040', '#2a4a8a'][(b + row * 2) % 6], hh = 0.24 + ((b * 7 + row) % 3) * 0.04;
      tub(m, [bx, y, bz], [bx, y + hh, bz], 0.055, 0.055, col, 8, { cap: 1 }); tub(m, [bx, y + hh, bz], [bx, y + hh + 0.06, bz], 0.055, 0.02, col, 8); tub(m, [bx, y + hh + 0.06, bz], [bx, y + hh + 0.13, bz], 0.02, 0.02, col, 6, { cap: 1 }); boxC(m, bx - 0.04, y + 0.06, bz - 0.059, bx + 0.04, y + 0.15, bz - 0.055, '#f1e7d0'); } });""" + s[i1:]

# ---- the job site mini game is picked for the job (f-mini.js)
rep("var kind = s.t === 'deliver' || (P.veh && Math.random() < 0.45) ? 'load' : ['hog', 'meat', 'maid', 'rune'][Math.floor(Math.random() * 4)], L = LINES[kind]",
    "var pk253 = window.MINI253 ? MINI253.choose() : null, kind = pk253 ? pk253.id : s.t === 'deliver' || (P.veh && Math.random() < 0.45) ? 'load' : ['hog', 'meat', 'maid', 'rune'][Math.floor(Math.random() * 4)], L = pk253 ? [pk253.why] : LINES[kind]")
# ---- the drive talk: each job's own conversation (g-talk*.js), and Jizzelle, Big Wad and Dribbles get talk too
rep("if (!s || G.cut || G.talk || !DRIVE198[m.who] || MS.dtalk) return r;", "if (!s || G.cut || G.talk || !(DRIVE198[m.who] || (window.TALK253 && TALK253[m.id])) || MS.dtalk) return r;")
rep("SV.dtalk = SV.dtalk || {}; var list = DRIVE198[m.who], k = (SV.dtalk[m.who] || 0) % list.length; SV.dtalk[m.who] = (SV.dtalk[m.who] || 0) + 1; MS.dtalk = 1;",
    "SV.dtalk = SV.dtalk || {}; var own253 = window.DTALK253 ? DTALK253(m) : null, list = own253 ? [own253] : DRIVE198[m.who], k = own253 ? 0 : (SV.dtalk[m.who] || 0) % list.length; if (!own253) SV.dtalk[m.who] = (SV.dtalk[m.who] || 0) + 1; MS.dtalk = 1;")
# ---- the modules
parts = sorted(glob.glob(os.path.join(HERE, '*.js')))
js = '\n'.join(open(p, encoding='utf-8').read() for p in parts)
js = js.replace('__PORT253__', 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'port253.png'), 'rb').read()).decode())
end = s.rindex('</script>'); s = s[:end] + B + '\n' + js + '\n' + E + '\n' + s[end:]
open(F, 'w', encoding='utf-8').write(s); print('ok', len(s), [os.path.basename(p) for p in parts])
