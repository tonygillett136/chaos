#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t2.txt "--alone" "node choose.mjs big; node choose.mjs desk"
turn t1.txt "--alone" "node minute.mjs big more,other,leaf,pull,twins,near,grain,opening"
turn a.txt "" "node lost.mjs"
turn f1.txt "" "./faults.sh guard.mjs own.mjs labels.mjs over.mjs round.mjs"
turn b.txt "" "node memory.mjs left; node memory.mjs trips; node memory.mjs held; node hidden.mjs; node slow.mjs sharp"
turn f2.txt "" "./faults.sh hand.mjs bench.mjs pulls.mjs deep.mjs 'clumsy.mjs 3 14'"
turn c.txt "" "node film.mjs desk; node film.mjs phone"
turn t3.txt "--alone" "node minute.mjs phone leaf,grain,more"
