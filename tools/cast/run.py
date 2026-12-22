"""python3 run.py look|build name [yaws]: a picture or a finished model of one person (people/NAME.py, or people/FILE.py:NAME).
OUT is where they go (tools/cast/out unless told otherwise); the game reads its copies from www/assets/cast"""
import sys, importlib, time, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.path.insert(0, HERE + '/people')
O = os.environ.get('OUT', os.path.join(HERE, 'out')).rstrip('/') + '/'; os.makedirs(O, exist_ok=True); E = os.environ
for n in sys.argv[2].split(','):
    t = time.time(); f, _, v = n.partition(':'); m = importlib.import_module(f); H = getattr(m, v or 'make')(); M = getattr(H, 'M', H); t1 = time.time() - t
    if sys.argv[1] == 'look':
        a = [float(x) for x in (sys.argv[3].split(',') if len(sys.argv) > 3 else ['25', '0', '150'])]; hd = 'HEAD' in E; at = eval(E['AT']) if 'AT' in E else ((0, 2.36 + .30 * getattr(H, 'hk', 1), 0) if hd else None); M.look(O + M.name + '.png', W=int(E.get('W', 380)), H=int(E.get('H', 460 if hd else 640)), tile=a, pitch=float(E.get('P', 4)), at=at, dist=float(E['D']) if 'D' in E else (3.4 if hd else None), fov=float(E.get('FOV', .13 if hd else .36)))
    else: (H.build if hasattr(H, 'build') else M.build)(O + M.name + '.bin')
    print(n, sum(len(p.pr) for p in M.parts), 'shapes', round(t1, 1), '+', round(time.time() - t - t1, 1), 's')
