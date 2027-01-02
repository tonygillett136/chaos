#!/bin/bash
# the Chaos Game on the files to be frozen, every Show me (1 and 2 are the same button; the third is over after 18 s, so a short hold)
cd /Volumes/SSD1/code/research/chaos
t(){ o=review_board/flashing/calm_$1.txt; shift; python3 tools/slot.py --max 390 -- env "$@" > $o 2>&1; c=$?; echo "$(date +%T) $o code $c" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; }
t cg6 COPY=app_cg6 SHOW=1,4,5 node review_board/flashing/calmswitch.mjs chaosgame
t cg6_fern COPY=app_cg6 HOLD=3 CASES=show SHOW=3 node review_board/flashing/calmswitch.mjs chaosgame
echo "CG6 DONE" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log
