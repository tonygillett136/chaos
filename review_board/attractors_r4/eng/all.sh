#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; T=/Volumes/SSD1/code/research/chaos/app_att4/tests/attractors
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 395 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "for i in 1 2 3; do for v in app_att3 app_att4; do uptime; PAGE=\$v node $T/crown-cost.mjs; done; done"
turn a.txt "" "PAGE=app_att3 node $T/after.mjs; node $T/after.mjs $PWD/shots/after; node lines.mjs; node film.mjs desk"
