#!/bin/zsh
P=/private/tmp/claude-501/s/596039168403/scratchpad/cgcopy; H=${0:A:h}; O=$H/faults.txt; cd $P; python3 -m http.server 8812 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; cd $P; : > $O
S=/Volumes/SSD1/code/research/chaos/tools/slot.py
one(){ echo "== $1 | $2" >> $O; python3 $H/plant.py $1 >> $O 2>&1; python3 $S --max 118 -- node ${=2} 2>&1 | grep -v "^ok" | cut -c1-400 >> $O }
T=app_cg1/tests/chaosgame
one all $H/planted.mjs
one all $T/hand.mjs
one all $T/bench.mjs
one all "$T/clumsy.mjs 3 14"
one all $T/chip.mjs
python3 $H/plant.py clean; kill $SV; echo done >> $O
