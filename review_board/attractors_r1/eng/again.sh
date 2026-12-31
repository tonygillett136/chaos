#!/bin/zsh
P=/private/tmp/claude-501/s/596039168403/scratchpad/attcopy; H=${0:A:h}; cd $P; python3 $H/plant.py quiet_deaf,sound_kept,one_note,wide_gap,band_liar,wrong_period,wrong_wire,undo_pinch,threads_lost,pulse_off,speed_same >/dev/null; python3 -m http.server 8812 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1
$H/run.sh p1.txt planted.mjs; kill $SV; $H/run.sh t2.txt --alone "press.mjs big" "minute.mjs big loop,still" "minute.mjs big treefast" 
