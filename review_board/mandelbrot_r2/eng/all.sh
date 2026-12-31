#!/bin/zsh
# One run at a time, ahead of the queue as the lead allows for this review.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 395 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "node minute.mjs big opening,presses,up,wheel,pair; node long.mjs"
turn t2.txt "--alone" "LIGHT=1 node minute.mjs big opening 5; LIGHT=1 node minute.mjs big opening 12; SEC=70 node minute.mjs phone opening"
turn a.txt "" "node lost.mjs"
turn b.txt "" "node flash.mjs 130; node film.mjs desk"
turn c.txt "" "node film.mjs phone; node memory.mjs left; node hidden.mjs"
