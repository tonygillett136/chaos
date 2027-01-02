#!/bin/bash
# over, or stuck? the same Show me without a switch
cd /Volumes/SSD1/code/research/chaos
until grep -q "THIRD DONE" /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; do sleep 15; done
t(){ o=review_board/flashing/calm_$1.txt; shift; python3 tools/slot.py --max 390 -- env "$@" > $o 2>&1; c=$?; echo "$(date +%T) $o code $c" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; }
t forgeries_control CONTROL=1 CASES=show SHOW=1,3 node review_board/flashing/calmswitch.mjs forgeries /private/tmp/claude-501/s/596039168403/scratchpad/forgeries2/set4_09
t attractors_control CONTROL=1 CASES=show SHOW=3 COPY=app/tests/attractors/snaps/p26 node review_board/flashing/calmswitch.mjs attractors
echo "FOURTH DONE" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log
