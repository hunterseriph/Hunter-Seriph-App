"""Update 253: recorded (Piper) voices for the new drive talk (g-talk*.js), added to www/games/ccn-voice without
touching any line that is already there. Needs the mission list (who gave each job): python3 voices253.py missions.json"""
import json, os, sys, subprocess, multiprocessing
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..'))
import voices as V0
OUT = V0.OUT
def lines():
    js = 'var window = {};' + ''.join(open(os.path.join(HERE, f)).read() for f in sorted(os.listdir(HERE)) if f.startswith('g-talk')) + ';console.log(JSON.stringify(window.TALK253));'
    T = json.loads(subprocess.run(['node', '-e', js], capture_output=True, check=True).stdout)
    who = {m['id']: m['who'] for m in json.load(open(sys.argv[1]))}
    out = []
    for mid, L in T.items():
        for q in L:
            w, t = q.split('|', 1); w = 'cumhead' if w == 'C' else who.get(mid, 'cumhead') if w == 'G' else w
            if w in ('tb', 'steve') or t in ('__T2', '...') or w not in V0.V: continue
            out.append((w, t))
    return out
def job(q):
    w, t, out = q
    try: V0.speak(t.replace('...', ', '), V0.V[w], out); return None
    except Exception as e: return str(e)
if __name__ == '__main__':
    L = lines(); todo = []; have = json.loads(open(os.path.join(OUT, 'voices.js')).read().replace('window.CCNVOICE = ', '').rstrip().rstrip(';'))
    for w, t in L:
        k = V0.key(w, t); out = os.path.join(OUT, k + '.mp3'); have[k] = 1
        if not os.path.exists(out): todo.append((w, t, out))
    with multiprocessing.Pool(int(os.environ.get('JOBS', '6'))) as pool: errs = [e for e in pool.map(job, todo) if e]
    open(os.path.join(OUT, 'voices.js'), 'w').write('window.CCNVOICE = ' + json.dumps(have, separators=(',', ':')) + ';\n')
    print(len(L), 'lines,', len(todo), 'made, errors', errs[:3])
