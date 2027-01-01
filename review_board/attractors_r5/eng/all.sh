#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; T=/Volumes/SSD1/code/research/chaos/app_att5/tests/attractors
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "uptime; node minute.mjs big opening,crown,typed,drag,back,again,back2,same,enter,henon; uptime; node minute.mjs phone opening,crown,back,same; uptime"
turn s1.txt "" "export PAGE=app_att5; for t in typed touch explore; do echo == \$t; node $T/\$t.mjs; done"
turn s2.txt "" "export PAGE=app_att5; for t in beside after; do echo == \$t; node $T/\$t.mjs; done"
turn s3.txt "" "PAGE=app_att5 node $T/ways.mjs"
turn s4.txt "" "PAGE=app_att5 node $T/ways.mjs phone"
turn s5.txt "" "PAGE=app_att5 node $T/combos.mjs"
turn a.txt "" "node said.mjs"
turn b.txt "" "node lines.mjs; node film.mjs desk; node film.mjs phone"
turn c.txt "" "node lost.mjs"
turn d.txt "" "node memory.mjs left; node memory.mjs trips; node hidden.mjs"
