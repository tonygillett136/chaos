#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t4.txt "--alone" "node leafcost.mjs"
turn f2.txt "" "./faults.sh hand.mjs bench.mjs pulls.mjs deep.mjs 'clumsy.mjs 3 14'"
turn c.txt "" "node film.mjs desk; node film.mjs phone"
turn t3.txt "--alone" "node minute.mjs phone leaf,grain,more; node world1.mjs 100"
