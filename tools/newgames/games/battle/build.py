#!/usr/bin/env python3
"""Battle Loads: the newer games' shell (KIT, the music engine and the GL3D renderer, taken from The Fap Rooms) with
the game on top (bl.js), Cumhead Kart's online link (Signal and Link) and the online rooms (bl-net.js).
Run from anywhere:  python3 build.py  ->  www/games/battle-loads.html"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
G = os.path.join(ROOT, 'www', 'games')
src = open(os.path.join(G, 'fap-rooms.html'), encoding='utf-8').read()
cut = src.index('/* =====================================================================================================\n   THE FAP ROOMS: textures')
shell = src[:cut]
if shell.count('<title>The Fap Rooms</title>') != 1:
    sys.exit('no title')
shell = shell.replace('<title>The Fap Rooms</title>', '<title>Battle Loads</title>')
kart = open(os.path.join(G, 'cumhead-kart.html'), encoding='utf-8').read()
a = kart.index('var SIGURL = '); b = kart.index('/* ---------- the room ---------- */')
link = kart[a:b].replace("'ck-sig'", "'bl-sig'").replace("label: 'ck'", "label: 'bl'")
game = open(os.path.join(HERE, 'bl.js'), encoding='utf-8').read()
net = open(os.path.join(HERE, 'bl-net.js'), encoding='utf-8').read()
out = shell + game + '\n' + link + '\n' + net + '\ntitleMenu();\n</script>\n</body></html>\n'
open(os.path.join(G, 'battle-loads.html'), 'w', encoding='utf-8').write(out)
print('battle-loads.html', len(out.encode('utf-8')))
