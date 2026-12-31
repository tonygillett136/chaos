#!/bin/zsh
# plants each fault in the private copy and runs the suite that ought to notice. The copy's own server is on 8812.
P=/private/tmp/claude-501/s/596039168403/scratchpad/toycopy; O=${0:A:h}/faults.txt; cd $P; python3 -m http.server 8812 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; cd $P; : >> $O
S="/Volumes/SSD1/code/research/chaos/tools/slot.py"
one(){ python3 plant2.py $1 >> $O; python3 $S --max 115 -- node app_toy1/tests/toy/$2.mjs 2>&1 | grep -v "^pass" | cut -c1-260 >> $O }
# faults that I expected to be missed go in together: if the suite still passes, it missed them all
one nluky,keys_stay,no_comeback,link_forgets_turning,never_softer,kept_after_loss bench
one words_swapped,twin_deaf touch1
one kept_leak bench
one sound_by_clock sound
one twin_same touch1
python3 plant2.py clean; kill $SV; echo done >> $O
