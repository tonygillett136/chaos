#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; T=/Volumes/SSD1/code/research/chaos/app_cg5/tests/chaosgame
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "uptime; node left.mjs 205; node minute.mjs big wait,leaf,pull,twins,near,grain"
turn t2.txt "--alone" "uptime; PAGE=app_cg5 node $T/live_far.mjs; node left.mjs 9 176.5,176.5,176.5,96.5,150; node left.mjs 6"
turn f.txt "" "node far.mjs desk; node far.mjs phone; node film.mjs desk"
turn a.txt "" "node first.mjs; node shapes.mjs; node memory.mjs left"
turn c.txt "" "node lost.mjs"
