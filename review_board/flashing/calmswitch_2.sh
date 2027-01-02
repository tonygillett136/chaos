#!/bin/bash
# after calmswitch_all.sh: the Chaos Game that listens, and the mended Mandelbrot with the steadier measure
cd /Volumes/SSD1/code/research/chaos
until grep -q "ALL DONE" /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; do sleep 15; done
t(){ o=review_board/flashing/calm_$1.txt; shift; python3 tools/slot.py --max 390 -- env "$@" > $o 2>&1; c=$?; echo "$(date +%T) $o code $c" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; }
t chaosgame_y88 node review_board/flashing/calmswitch.mjs chaosgame /private/tmp/claude-501/s/596039168403/scratchpad/chaosgame_pic/y88
t mandelbrot_copy2 PORT=8867 node review_board/flashing/calmswitch.mjs mandelbrot
echo "SECOND DONE" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log
