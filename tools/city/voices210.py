#!/usr/bin/env python3
"""Update 210: records the Cum City Online lines (online210.json from online210v.js): your own lines in your character's
voice and everyone calling you by your name. One Piper run per voice (the model loads once), then ffmpeg as voices.py
does. Skips files already made, so it can be run again to carry on. Then adds them to voices.js and durs.js."""
import json, os, re, sys, subprocess, multiprocessing
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import voices as V
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ck/ccn/online210.json'
TMP = '/home/claude/tools/rec210'
SAY = V.SAYAS + [('PulsarOctopus', 'Pulsar Octopus')]
def fx(q):
    raw, out, v = q; model, sp, slow, pitch, f = v
    af = ('asetrate=22050*%s,aresample=22050,atempo=%s,' % (pitch, min(2, max(0.5, 1 / pitch))) if pitch != 1.0 else '') + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5'
    if f: af += ',' + f
    try: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, '-ac', '1', '-ar', '22050', '-b:a', '32k', out], check=True); os.remove(raw)
    except Exception as e: return str(e)
def main():
    lines = json.load(open(SRC)); groups = {}
    for who, text in lines:
        k = V.key(who, text); out = os.path.join(V.OUT, k + '.mp3')
        if os.path.exists(out): continue
        groups.setdefault(who, []).append((text, k, out))
    print('to record', sum(len(g) for g in groups.values()), flush=True)
    for who, g in groups.items():
        v = V.V[who]; model, sp, slow, pitch, f = v
        cmd = [os.path.join(V.PIPER, 'piper', 'piper'), '--model', os.path.join(V.PIPER, 'v', model + '.onnx'), '--length_scale', str(slow), '--noise_scale', '0.75', '--noise_w', '0.9', '--sentence_silence', '0.28', '--json-input']
        if sp is not None: cmd += ['--speaker', str(sp)]
        inp = ''
        for text, k, out in g:
            t = text.replace('...', ', ')
            for a, b in SAY: t = t.replace(a, b)
            inp += json.dumps({'text': t, 'output_file': os.path.join(TMP, k + '.wav')}) + '\n'
        subprocess.run(cmd, input=inp.encode(), check=True, capture_output=True)
        with multiprocessing.Pool(2) as pool: errs = [e for e in pool.map(fx, [(os.path.join(TMP, k + '.wav'), out, v) for text, k, out in g]) if e]
        print(who, len(g), 'errors', len(errs), errs[:2], flush=True)
    have = json.loads(open(os.path.join(V.OUT, 'voices.js')).read().split('=', 1)[1].strip().rstrip(';'))
    dp = os.path.join(V.OUT, 'durs.js'); ds = open(dp).read(); head, body = ds.split('window.CCNVDUR = ', 1); durs = json.loads(body.strip().rstrip(';'))
    for who, text in lines:
        k = V.key(who, text); out = os.path.join(V.OUT, k + '.mp3')
        if not os.path.exists(out): continue
        have[k] = 1
        if k not in durs:
            d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip()
            durs[k] = round(float(d), 2)
    open(os.path.join(V.OUT, 'voices.js'), 'w').write('window.CCNVOICE = ' + json.dumps(have, separators=(',', ':')) + ';\n')
    open(dp, 'w').write(head.replace('and 198 add', '198 and 210 add') + 'window.CCNVDUR = ' + json.dumps(durs, separators=(',', ':')) + ';\n')
    print('voices.js', len(have), 'durs', len(durs))
if __name__ == '__main__':
    main()
