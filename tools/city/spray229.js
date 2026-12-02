/* ---------- update 229 (his ask): the Seriph TV's dials work. On a touch screen you were locked in the SprayStation.
   - The TOP dial is the power: tap it to leave the game you are playing (back to the cartridges), and again to get up.
   - The BOTTOM dial switches the games' on-screen touch controls on and off (they show the moment you turn it on, and
     it remembers). Each dial clicks round a notch when you turn it, and a small label by each says what it does.
   - The arcade cabinets get a close button in the corner for touch screens too. ---------- */
(function () {
  var D1 = { x: 1550 / 1671, y: 140 / 941 }, D2 = { x: 1550 / 1671, y: 300 / 941 }, R = 70 / 1671;
  function touchPref() { try { var p = localStorage.getItem('hs-touch'); return p === 'on' ? true : p === 'off' ? false : null; } catch (e) { return null; } }
  function gameTouch() { try { var w = window.SB198 && SB198.f && SB198.f.contentWindow; return w && w.HSPad ? w.HSPad : null; } catch (e) { return null; } }
  function touchIsOn() { var h = gameTouch(); if (h && h.touchOn) return !!h.touchOn(); var p = touchPref(); return p === null ? true : p; }
  function setTouch(on) { try { localStorage.setItem('hs-touch', on ? 'on' : 'off'); } catch (e) {} var h = gameTouch(); if (h && h.setTouch) try { h.setTouch(on); } catch (e) {} }
  function note(s) { var n = document.getElementById('stvNote'); if (!n) return; n.textContent = s; n.style.opacity = '1'; clearTimeout(note.t); note.t = setTimeout(function () { n.style.opacity = '0'; }, 2600); }
  function add() { var box = document.getElementById('stvBox'); if (!box || box.querySelector('.dial229')) return;
    var st = document.createElement('style'); st.textContent = '.dial229{position:absolute;border-radius:50%;border:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:box-shadow .2s;z-index:3}.dial229:hover,.dial229:focus-visible{box-shadow:0 0 0 3px rgba(255,38,48,.55),0 0 18px rgba(255,38,48,.45);outline:0}.dial229 i{position:absolute;inset:0;border-radius:50%;pointer-events:none}.dial229.turn i{animation:d229 .35s ease-out}@keyframes d229{0%{box-shadow:inset 0 0 0 0 rgba(255,255,255,0)}40%{box-shadow:inset 0 0 0 6px rgba(255,227,106,.5)}100%{box-shadow:inset 0 0 0 0 rgba(255,255,255,0)}}' +
      '.dlab229{position:absolute;transform:translate(-100%,-50%);font:700 clamp(8px,1.1vw,13px) "Archivo Narrow",sans-serif;letter-spacing:.12em;color:#f1e7d0;background:rgba(10,6,8,.7);border:1px solid rgba(255,38,48,.6);border-radius:8px;padding:2px 6px;pointer-events:none;white-space:nowrap;z-index:3}.dlab229 b{color:#7aff6a;font-weight:700}.dlab229 b.off{color:#a6968f}' +
      '#cabX229{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:10px;z-index:9999;width:46px;height:46px;border-radius:50%;border:2px solid #ff2630;background:rgba(10,6,8,.8);color:#f1e7d0;font:700 20px sans-serif;cursor:pointer;display:none}';
    document.head.appendChild(st);
    function dial(P0, label, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = 'dial229'; b.setAttribute('aria-label', label); b.style.left = (P0.x - R) * 100 + '%'; b.style.top = (P0.y - R * 1671 / 941) * 100 + '%'; b.style.width = R * 2 * 100 + '%'; b.style.height = R * 2 * 1671 / 941 * 100 + '%'; b.innerHTML = '<i></i>';
      b.addEventListener('click', function (e) { e.stopPropagation(); b.classList.remove('turn'); void b.offsetWidth; b.classList.add('turn'); try { sfx.play('select'); } catch (x) {} fn(); }); box.appendChild(b);
      var l = document.createElement('div'); l.className = 'dlab229'; l.style.left = (P0.x - R - 0.004) * 100 + '%'; l.style.top = P0.y * 100 + '%'; box.appendChild(l); return l; }
    dial(D1, 'Power: leave', function () { if (!window.SB198 || SB198.phase === 'off') return; if (SB198.phase === 'game') note('Back to the cartridges.'); sprayClose(); }).innerHTML = 'POWER';
    var lt = dial(D2, 'On-screen touch controls', function () { var on = !touchIsOn(); setTouch(on); paint(); note(on ? 'Touch controls on.' : 'Touch controls off.'); });
    function paint() { var on = touchIsOn(); lt.innerHTML = 'TOUCH <b class="' + (on ? '' : 'off') + '">' + (on ? 'ON' : 'OFF') + '</b>'; } paint(); setInterval(paint, 1500);
    // the cabinets: a close button
    var x = document.createElement('button'); x.id = 'cabX229'; x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Leave the cabinet'); x.addEventListener('click', function () { if (window.SB198 && SB198.phase !== 'off') sprayClose(); }); document.body.appendChild(x);
    setInterval(function () { var cab = window.SB198 && SB198.cab && SB198.phase !== 'off', fr = document.getElementById('stvFrame'); x.style.display = cab ? 'block' : 'none'; [].forEach.call(box.querySelectorAll('.dial229,.dlab229'), function (e) { e.style.display = cab || (fr && fr.style.display === 'none') ? 'none' : ''; }); }, 300); }
  setInterval(function () { if (document.getElementById('stvBox')) add(); }, 500);
  // games pick up the touch setting when they load
  setInterval(function () { var h = gameTouch(), p = touchPref(); if (h && h.setTouch && p !== null && !!h.touchOn() !== p) try { h.setTouch(p); } catch (e) {} }, 1000);
})();
