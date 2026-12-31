#!/bin/zsh
# One run at a time, ahead of the queue as the lead allows for this review.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 395 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "node cost.mjs 118; node cost.mjs for1 66; node minute.mjs big 118"
turn t2.txt "--alone" "node minute.mjs big 112 5 showonly; node minute.mjs big 112 12 showonly; node minute.mjs phone 60 0 showonly"
turn a.txt "" "node hidden.mjs; node film.mjs desk"
turn b.txt "" "node lost.mjs a,b"
turn c.txt "" "node memory.mjs left; node memory.mjs trips; node stay.mjs"
turn e.txt "" "node lost.mjs c; node film.mjs phone"
turn d.txt "--alone" "node buttons.mjs desk; node minute.mjs desk 5; ALL=1 node memory.mjs held"
for i in 1 2 3; do turn f$i.txt "" "./faults.sh $i"; done
