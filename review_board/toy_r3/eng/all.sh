#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 395 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "FULL=1 node slow.mjs link,undo; node minute.mjs big 85"
turn a.txt "" "node lost.mjs"
turn c.txt "" "node film.mjs desk; node press.mjs; node minute.mjs phone 60 showonly"
