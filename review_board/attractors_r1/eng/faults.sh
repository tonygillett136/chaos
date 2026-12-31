#!/bin/zsh
# plants faults in the private copy, served on 8812, and runs the suites that ought to notice
P=/private/tmp/claude-501/s/596039168403/scratchpad/attcopy; O=${0:A:h}/faults.txt; H=${0:A:h}; cd $P; python3 -m http.server 8812 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; cd $P; : > $O
S=/Volumes/SSD1/code/research/chaos/tools/slot.py
one(){ echo "== $1 | $2" >> $O; python3 $H/plant.py $1 >> $O 2>&1; python3 $S --max 118 -- node app_att1/tests/attractors/${=2} 2>&1 | grep -v "^ok" | cut -c1-260 >> $O }
A=quiet_deaf,sound_kept,one_note,wide_gap,band_liar,wrong_period,wrong_wire,undo_pinch,threads_lost,pulse_off,speed_same
one clean touch.mjs
one $A touch.mjs
one $A number.mjs
one $A page.mjs
one $A "clumsy.mjs 5"
python3 $H/plant.py clean; kill $SV; echo done >> $O
