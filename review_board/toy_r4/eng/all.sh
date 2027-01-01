#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "node minute.mjs big 100; FULL=1 node slow.mjs link,undo; node own.mjs"
turn a.txt "" "node reach.mjs desk; node reach.mjs phone"
turn b.txt "" "node lost.mjs; node film.mjs desk"
turn c.txt "" "node press.mjs; node memory.mjs left; node hidden.mjs"
