#!/bin/zsh
# One run at a time, ahead of the queue as the lead allows; then the last of Forgeries round 2.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 395 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "node minute.mjs big show,tries,fall; node minute.mjs phone show"
turn a.txt "" "node live.mjs film,pipe,drawthrow,links"
turn c.txt "" "node film.mjs desk; node film.mjs phone"
turn b.txt "" "node live.mjs leave,trips,sleep,fall,losses"
turn d.txt "" "node live.mjs memory,trim"
turn f1.txt "" "./faults.sh 1"
turn f2.txt "" "./faults.sh 2"
cd ../../forgeries_r2/eng; for i in 1 2 3; do turn f$i.txt "" "./faults.sh $i"; done
