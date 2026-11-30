#!/usr/bin/env python3
"""Update 198: records what is new (lines with no recording yet), what is re-voiced (every line containing REDO, a
regex: 'Spooger' now said with a soft g; every line of a speaker in WHO: Ali, now a woman's voice), then writes
voices.js for every line in the game. Uses voices.py's speakers, settings and pronunciations. Deletes nothing."""
import json, os, re, sys, multiprocessing
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import voices as V
WHO = set(filter(None, os.environ.get('WHO', 'ali').split(',')))
REDO = os.environ.get('REDO', 'Spooger|SPOOGER')
def main():
    lines = json.load(open(V.LINES)); have = json.loads(open(os.path.join(V.OUT, 'voices.js')).read().split('=', 1)[1].strip().rstrip(';'))
    done, todo, seen = dict(have), [], set()
    for who, text in lines:
        if who == 'steve' or who not in V.V: continue
        k = V.key(who, text); done[k] = 1
        if k in seen: continue
        seen.add(k); f = os.path.join(V.OUT, k + '.mp3')
        if k not in have or who in WHO or (REDO and re.search(REDO, text)): todo.append((who, text, f, None))
    print('to record', len(todo), flush=True)
    with multiprocessing.Pool(int(os.environ.get('JOBS', '4'))) as pool: errs = [e for e in pool.map(V.job, todo) if e]
    print('errors', len(errs), errs[:3])
    open(os.path.join(V.OUT, 'voices.js'), 'w').write('window.CCNVOICE = ' + json.dumps(done, separators=(',', ':')) + ';\n')
    print('voices.js', len(done)); open('/tmp/claude-0/rec198.txt', 'w').write('\n'.join(t[2] for t in todo))
if __name__ == '__main__':
    main()
