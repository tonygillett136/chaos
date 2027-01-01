#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; T=/Volumes/SSD1/code/research/chaos/app_att5/tests/attractors
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn s1.txt "" "export PAGE=app_att5; for t in typed touch explore; do echo suite \$t; node $T/\$t.mjs; done"
turn s2.txt "" "export PAGE=app_att5; for t in beside after; do echo suite \$t; node $T/\$t.mjs; done"
