"""python3 run.py look|build name [args]: pictures and finished models go to OUT (tools/bosses/out unless told otherwise);
the game reads its copies from www/assets/pit"""
import sys, importlib, time, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/b')
O = os.environ.get('OUT', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')).rstrip('/') + '/'; os.makedirs(O, exist_ok=True)
for n in sys.argv[2].split(','):
    t = time.time(); f, _, v = n.partition(':'); m = importlib.import_module(f); M = getattr(m, v or 'make')()
    if sys.argv[1] == 'look': a = [float(x) for x in (sys.argv[3].split(',') if len(sys.argv) > 3 else ['25', '150'])]; M.look(O + M.name + '.png', W=int(os.environ.get('W', 380)), H=int(os.environ.get('H', 520)), tile=a, pitch=float(os.environ.get('P', 5)), at=eval(os.environ['AT']) if 'AT' in os.environ else None, dist=float(os.environ['D']) if 'D' in os.environ else None)
    else: M.build(O + M.name + '.bin')
    print(n, sum(len(p.pr) for p in M.parts), 'shapes', round(time.time() - t, 1), 's')
