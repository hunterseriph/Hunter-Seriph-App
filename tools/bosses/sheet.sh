#!/bin/bash
# sheet.sh scale yaws name name ... : looks at several, pastes them side by side in out/v.png
S=$1; Y=$2; shift 2; cd "$(dirname "$0")"; export OUT=${OUT:-$PWD/out}; for n in "$@"; do python3 run.py look $n $Y 2>&1 | tail -1; done
cd "$OUT" && python3 - $S "$@" <<'P'
import sys; from PIL import Image
s=float(sys.argv[1]); I=[Image.open(n.split(':')[-1]+'.png') for n in sys.argv[2:]]; w=Image.new('RGB',(sum(i.width for i in I),max(i.height for i in I))); x=0
for i in I: w.paste(i,(x,0)); x+=i.width
w.resize((int(w.width*s),int(w.height*s)),Image.LANCZOS).save('v.png')
P
