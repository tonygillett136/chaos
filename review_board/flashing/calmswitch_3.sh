#!/bin/bash
# the Chaos Game y89: the fern drawn by one grain first (short hold: it is over after some 18 s), then all
cd /Volumes/SSD1/code/research/chaos
until grep -q "SECOND DONE" /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; do sleep 15; done
t(){ o=review_board/flashing/calm_$1.txt; shift; python3 tools/slot.py --max 390 -- env "$@" > $o 2>&1; c=$?; echo "$(date +%T) $o code $c" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; }
t chaosgame_y89_fern HOLD=3 CASES=show SHOW=3 node review_board/flashing/calmswitch.mjs chaosgame /private/tmp/claude-501/s/596039168403/scratchpad/chaosgame_pic/y89
t chaosgame_y89 SHOW=2,4,5 node review_board/flashing/calmswitch.mjs chaosgame /private/tmp/claude-501/s/596039168403/scratchpad/chaosgame_pic/y89
echo "THIRD DONE" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log
