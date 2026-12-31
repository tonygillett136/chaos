#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; export SHOTS=shots
turn(){ out=$1; al=$2; shift 2; python3 $S ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
(turn a.txt "" "node press.mjs; node film.mjs desk; node film.mjs phone"
turn b.txt "" "node slow.mjs link,undo,sharp; node hidden.mjs"
turn c.txt "" "node lost.mjs; HOSTED=1 node lost.mjs finger; node memory.mjs left") &
(turn f.txt "" "./faults.sh"
turn t.txt "--alone" "uptime; node minute.mjs big 62; uptime") &
wait
