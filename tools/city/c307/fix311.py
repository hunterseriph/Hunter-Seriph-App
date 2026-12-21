"""Update 311 for Cum City Nights: run after c308/inject308.py. Two things in the renderer and the loop. Safe to run again.
1. Holes in the ground (HOL311): while the city is drawn, anything inside the subway's stairwells is left out, so the
   pavement really is open and you look down the real stairs.
2. The freezes: the 4096 x 4096 picture sheet was sent to the graphics card again as a new copy every time something was
   added to it (five copies, about 440 MB) and the old ones were never let go. Now there is one, sent once a frame at most.
   If the graphics card drops the game all the same, it saves and brings itself back; and one broken thing in a frame can
   no longer stop the whole picture."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html'); s = open(F, encoding='utf-8').read()
def once(a, b, mark):
    global s
    if mark in s: return
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
once("uniform float uSmooth; uniform float uDet;',", "uniform float uSmooth; uniform float uDet; uniform float uHo; uniform vec4 uHA[3]; uniform vec4 uHB[3];',", 'uniform vec4 uHA[3]')
once("    '  if (t.a < (uSoft > 0.5 ? 0.02 : 0.5)) discard;',", "    '  if (t.a < (uSoft > 0.5 ? 0.02 : 0.5)) discard;',\n    '  if (uHo > 0.5) for (int i = 0; i < 3; i++) { vec2 hd = vW.xz - uHA[i].xy; float ha = dot(hd, uHA[i].zw), hb = dot(hd, vec2(-uHA[i].w, uHA[i].z)); if (abs(ha) < uHB[i].x && abs(hb) < uHB[i].y && vW.y < uHB[i].w && vW.y > (uHo > 1.5 ? uHB[i].w - 0.6 : uHB[i].z)) discard; }', /* update 311: the subway's stairwells are open */", "update 311: the subway's stairwells are open")
once("'uSmooth', 'uDet'].forEach", "'uSmooth', 'uDet', 'uHo', 'uHA', 'uHB'].forEach", "'uHA', 'uHB']")
once("gl.uniform1f(U.uDet, window.DET308 || 0);", "gl.uniform1f(U.uDet, window.DET308 || 0); var ho = window.HOL311; gl.uniform1f(U.uHo, ho ? (window.HOLF311 ? 2 : 1) : 0); if (ho && draw.ho !== ho) { draw.ho = ho; gl.uniform4fv(U.uHA, ho.a); gl.uniform4fv(U.uHB, ho.b); }", 'draw.ho !== ho')
# the picture sheet: one copy
once("    function texture(src, mip) {\n", "    var SHEET311 = null; /* update 311: one copy of the big picture sheet on the graphics card, however often it is asked for again */\n    function texture(src, mip) { if (SHEET311 && SHEET311.src === src) { SHEET311.dirty = 1; return SHEET311; } var t = texture0(src, mip); if (src.width >= 4096 && !SHEET311) { SHEET311 = t; t.src = src; } return t; }\n    function texture0(src, mip) {\n", 'var SHEET311 = null')
once("attribs(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);", "attribs(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); if (tex.dirty) { tex.dirty = 0; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tex.src); if (tex.mip) gl.generateMipmap(gl.TEXTURE_2D); }", 'if (tex.dirty)')
once("  if (!gl) return { ok: false, canvas: cv };\n", "  if (!gl) return { ok: false, canvas: cv };\n  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (window.GLLOST311) return; window.GLLOST311 = 1; try { if (typeof persist === 'function' && typeof P !== 'undefined' && P) persist(); sessionStorage.setItem('ccn-back311', '1'); } catch (er) {} setTimeout(function () { location.reload(); }, 300); }, false); /* update 311: if the graphics card drops the game, it saves and comes back where you were, not a stuck picture */\n", 'ccn-back311')
once("{ T += 1 / 60; cfg.update(1 / 60); }", "{ T += 1 / 60; try { cfg.update(1 / 60); } catch (e) { oops311(e); } }", 'catch (e) { oops311(e); } }')
once("if (cfg.draw && !(window.MINIHOLD && MINIHOLD())) cfg.draw();", "if (cfg.draw && !(window.MINIHOLD && MINIHOLD())) try { cfg.draw(); } catch (e) { oops311(e); }", 'try { cfg.draw(); }')
once("window.NOINPUT = 1; try { cfg.update(1 / 60); } finally {", "window.NOINPUT = 1; try { cfg.update(1 / 60); } catch (e) { oops311(e); } finally {", 'catch (e) { oops311(e); } finally {')
once("  function frame(t) {\n    requestAnimationFrame(frame);", "  var OOPS = {}; function oops311(e) { var k = String(e && e.message); window.LASTERR311 = k + ' ' + String(e && e.stack).split('\\n').slice(1, 3).join(' '); if (OOPS[k]) return; OOPS[k] = 1; if (window.console) console.error(e); } /* update 311: something going wrong is noted once and the game carries on */\n  function frame(t) {\n    requestAnimationFrame(frame);", 'function oops311(e)')
JS = """/* ==== c311 begin ==== */
/* update 311: back from a dropped graphics card: straight into the game, where it was saved */
(function () { try { if (sessionStorage.getItem('ccn-back311')) { sessionStorage.removeItem('ccn-back311'); setTimeout(function () { try { if (!P) { startGame(false); toast('The graphics card dropped the game. Everything was saved.', 5); } } catch (e) {} }, 1200); } } catch (e) {} })();
/* ==== c311 end ==== */
"""
if '/* ==== c311 begin ==== */' not in s:
    a = '/* ==== c308 end ==== */\n'; assert s.count(a) == 1; s = s.replace(a, a + JS)
open(F, 'w', encoding='utf-8').write(s); print('c311 in')
