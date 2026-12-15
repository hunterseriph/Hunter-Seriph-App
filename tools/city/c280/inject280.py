"""Update 280 for Cum City Nights: run after c279/inject279.py.
The controller laid out his way with every button name right for the controller in use, melee movesets and blocking
(a-ctl.js), the shops and the bag restyled (a-ui.js), people who keep apart and move more naturally, and getting out of a
car no longer throws an error. Safe to run again."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
F = os.path.join(ROOT, 'www', 'games', 'cum-city-nights.html')
s = open(F, encoding='utf-8').read()
B, E = '/* ==== c280 begin ==== */', '/* ==== c280 end ==== */'
if B in s: s = s[:s.index(B)] + s[s.index(E) + len(E) + 1:]
def rep(a, b, n=1):
    global s
    if b in s and a not in s: return
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
# the pad: Cross jump, Circle roll and run, Square use, Triangle car (R2 fire and L2 aim / block are read straight from the pad)
rep("a: 'Shift', b: 'c', x: 'z', y: 'f', lb: 'g', rb: 'h'", "a: 'z', b: 'Shift', x: 'e', y: 'f', lb: 'g', rb: 'h'")
rep("KeyE: 'y', KeyF: 'y'", "KeyE: 'use', KeyF: 'y'")
rep("{ k: 'b', label: 'B', sub: 'RUN' }, { k: 'a', label: 'A', sub: 'JUMP' }, { k: 'x', label: 'X', sub: 'HIT' }, { k: 'y', label: 'Y', sub: 'CAR' }, { k: 'lb', label: 'LB', sub: 'AIM' }, { k: 'rb', label: 'RB', sub: 'SWAP' }",
    "{ k: 'b', label: '\\u25cb', sub: 'ROLL / RUN' }, { k: 'a', label: '\\u2715', sub: 'JUMP' }, { k: 'x', label: 'R2', sub: 'HIT / FIRE' }, { k: 'y', label: '\\u25b3', sub: 'CAR / USE' }, { k: 'lb', label: 'L2', sub: 'AIM / BLOCK' }, { k: 'rb', label: 'L1', sub: 'SWAP' }")
rep("foot: ['RUN', 'JUMP', 'HIT', 'CAR', 'AIM', 'SWAP']", "foot: ['ROLL / RUN', 'JUMP', 'HIT / FIRE', 'CAR / USE', 'AIM / BLOCK', 'SWAP']")
# Triangle gets in cars; Square talks, opens doors and uses things (on a touch screen the one button still does both)
rep("if (KIT.pressed('y') && !G.cut && !G.talk) { var cn = carNear(), un = nearestUse(); if (cn && (!un || dist2(cn.x, cn.z, P.x, P.z) < dist2(un.x, un.z, P.x, P.z))) enterNearest(); else if (!useNear()) enterNearest(); }",
    "if (!G.cut && !G.talk) { var tch280 = TOUCHUI() && !KIT.gamepad; /* update 280: Triangle the car, Square the rest */ if (tch280 || !KIT.pressedRaw ? KIT.pressed('y') : KIT.pressedRaw('y')) { var cn = carNear(), un = tch280 ? nearestUse() : null; if (cn && (!un || dist2(cn.x, cn.z, P.x, P.z) < dist2(un.x, un.z, P.x, P.z))) enterNearest(); else if (!un || !useNear()) enterNearest(); } else if (!tch280 && KIT.pressedRaw && KIT.pressedRaw('use')) useNear(); }")
rep("if (KIT.pressed('y') && !G.cut) { if (G.carUse && !G.mission) G.carUse.fn(); else exitVehicle(); }",
    "if ((KIT.pressedRaw ? KIT.pressedRaw('y') : KIT.pressed('y')) && !G.cut) { if (G.carUse && !G.mission) G.carUse.fn(); else exitVehicle(); }")
rep("SV.stats.miles += Math.abs(P.veh.sp) * dt / 1609;", "if (P.veh) SV.stats.miles += Math.abs(P.veh.sp) * dt / 1609; /* update 280: getting out cleared P.veh before this line (an error every time) */")
rep("if (KIT.pressed('x')) { SV.way = null;", "if (KIT.pressed('x') || KIT.pressed('use')) { SV.way = null;")
# the button names on screen
rep("(TOUCHUI() ? 'X' : KIT.gamepad ? 'B' : 'C') + '  LIGHT A JOINT", "BTN280('fire') + '  LIGHT A JOINT")
rep("(TOUCHUI() ? 'Y' : KEYY())", "BTN280('use')", 3)
rep("var lab = BTN280('use') + '  ' + pr", "var lab = (u ? BTN280('use') : BTN280('car')) + '  ' + pr")
rep("(TOUCHUI() || KIT.gamepad ? 'A' : 'SPACE')", "BTN280('jump')")
rep("'!!  PRESS A NOW  !!'", "'!!  PRESS ' + BTN280('jump') + ' NOW  !!'")
rep("'A: NEXT'", "(KIT.gamepad ? PADN280('A') : 'SPACE') + ': NEXT'")
rep("KIT.gamepad ? 'A MARK · X CLEAR · Y YOU · LB/RB ZOOM · B BACK'", "KIT.gamepad ? PADN280('A') + ' MARK · ' + PADN280('X') + ' CLEAR · ' + PADN280('Y') + ' YOU · ' + PADN280('LB/RB') + ' ZOOM · ' + PADN280('B') + ' BACK'")
rep("'<div class=\"hint\">◀ ▶ ▲ ▼ CHOOSE   ·   A / ENTER '", "'<div class=\"hint\">' + PSTXT280('◀ ▶ ▲ ▼ CHOOSE   ·   A / ENTER ')")
rep("'   ·   LB / RB  Q / E  TABS   ·   B / ESC '", "PSTXT280('   ·   LB / RB  Q / E  TABS   ·   B / ESC ')")
rep("'<div class=\"hint\">◀ ▶ ▲ ▼ CHOOSE · A / ENTER '", "'<div class=\"hint\">' + PSTXT280('◀ ▶ ▲ ▼ CHOOSE · A / ENTER ')")
rep("' · LB RB / Q E TABS · B / ESC '", "PSTXT280(' · LB RB / Q E TABS · B / ESC ')")
rep("c.fillText('◀ ▶ ▲ ▼ CHOOSE     A / ENTER  ' + (has ? 'PLAY' : 'WHERE TO BUY IT') + '     B / ESC  GET UP', W / 2, H - 20);", "c.fillText(PSTXT280('◀ ▶ ▲ ▼ CHOOSE     A / ENTER  ' + (has ? 'PLAY' : 'WHERE TO BUY IT') + '     B / ESC  GET UP'), W / 2, H - 20);")
rep("c.fillText('▲ ▼ CHOOSE     A / ENTER  OK     B / ESC  WALK AWAY', W / 2, H - 24);", "c.fillText(PSTXT280('▲ ▼ CHOOSE     A / ENTER  OK     B / ESC  WALK AWAY'), W / 2, H - 24);")
s, n = re.subn(r"KIT\.gamepad \? '(LT|RT|LB|RB)'", r"KIT.gamepad ? PADN280('\1')", s)
rep("""'<p><b>Controller (like GTA):</b> left stick moves, right stick looks. On foot: <b>A</b> hold to sprint, tap to roll (backstep with the stick still), <b>X</b> jump, <b>B</b> punch / hit, <b>LT</b> aim, <b>RT</b> shoot, <b>LB</b> next weapon, <b>Y</b> gets in a car, goes through a door or talks. Driving: <b>RT</b> accelerate, <b>LT</b> brake and reverse, <b>RB</b> handbrake, <b>Y</b> get out,""",
"""'<p><b>Controller</b> (PlayStation, with Xbox in brackets): left stick moves, right stick looks. On foot: <b>\\u25cb (B)</b> tap to roll (backstep with the stick still), hold to run, <b>\\u2715 (A)</b> jump, <b>R2 (RT)</b> shoot, punch or swing (press again for the next hit of the combo), <b>L2 (LT)</b> aim a gun, or block with fists or a melee weapon, <b>L1 (LB)</b> next weapon, <b>\\u25b3 (Y)</b> get in a car, <b>\\u25a1 (X)</b> talk, open doors and use things. Driving: <b>R2 (RT)</b> accelerate, <b>L2 (LT)</b> brake and reverse, <b>R1 (RB)</b> handbrake, <b>\\u25b3 (Y)</b> get out,""")
rep("<b>Keyboard:</b> WASD move, Shift hold to sprint, tap to roll, Space jump / gas, X brake, C hit / handbrake, Q aim, E or F car / door / talk, R radio / next weapon, M map.",
    "<b>Keyboard:</b> WASD move, Shift tap to roll, hold to run, Space jump / gas, X brake, C hit / shoot / handbrake, Q aim / block, F car, E talk / door / use, R radio / next weapon, M map.")
# people: a punch winds up before it lands (a roll or a block beats it), the ones fighting you circle, everyone turns smoothly
rep("if (p.wpn) shoot(p, WPN[p.wpn]); else if (P.state === 'foot') { hurtPlayer(p.kind === 'zombie' ? 9 : p.kind === 'robot' ? 12 : 6, p); if (p.cop && SV.wanted <= 1 && P.sp < 1.5) bustTry(p); } }",
    "if (p.wpn) shoot(p, WPN[p.wpn]); else if (P.state === 'foot') { p.hitAt280 = 0.22; p.hitD280 = p.kind === 'zombie' ? 9 : p.kind === 'robot' ? 12 : 6; p.atkT = p.atkL = 0.5; if (p.cop && SV.wanted <= 1 && P.sp < 1.5) bustTry(p); } }")
rep("          if (d2p < rng * 0.7) spd = 0; }",
    "          if (d2p < rng * 0.7) { spd = 0; if (!p.wpn && p.cool > 0.25 && P.state === 'foot') { var cs280 = p.id < 0.5 ? 1 : -1; tx = (P.z - p.z) * cs280; tz = -(P.x - p.x) * cs280; spd = 0.8; } } }")
rep("p.a += angDiff(p.a, Math.atan2(p.vx, p.vz)) * Math.min(1, dt * 8); }",
    "if (!(p.state === 'fight' && d2p < 3) && Math.hypot(p.vx, p.vz) > 0.3) p.a += clamp(angDiff(p.a, Math.atan2(p.vx, p.vz)) * Math.min(1, dt * 7), -6 * dt, 6 * dt); }")
rep("else posePunch(Q, 1 - p.atkT / 0.35); }", "else posePunch(Q, 1 - p.atkT / (p.atkL || 0.35)); }")
mods = ''.join(open(os.path.join(HERE, f), encoding='utf-8').read() + '\n' for f in ['a-ctl.js', 'a-ui.js'])
i = s.rindex('</script>'); s = s[:i] + B + '\n' + mods + E + '\n' + s[i:]
open(F, 'w', encoding='utf-8').write(s); print('c280 in,', len(s), 'chars,', n, 'pad names')
