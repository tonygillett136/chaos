#!/bin/zsh
P=/private/tmp/claude-501/s/596039168403/scratchpad/mancopy; H=${0:A:h}; O=$H/faults.txt; cd $P; python3 -m http.server 8812 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; cd $P; : > $O
S=/Volumes/SSD1/code/research/chaos/tools/slot.py
one(){ echo "== $1 | $2" >> $O; python3 $H/plant.py $1 >> $O 2>&1; python3 $S --max 200 -- node ${=2} 2>&1 | grep -v "^ok" | cut -c1-400 >> $O }
T=app_man1/tests/mandelbrot
one all $H/planted.mjs
one all $T/lost.mjs
one all $T/bench.mjs
one all "$T/clumsy.mjs 3 20"
one all $T/gauge.mjs
python3 $H/plant.py clean; kill $SV; echo done >> $O
