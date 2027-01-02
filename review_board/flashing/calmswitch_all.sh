#!/bin/bash
# the less-motion switch, all worlds: app/ and the builders' copies, one ticket each, in the ordinary line
cd /Volumes/SSD1/code/research/chaos
t(){ o=review_board/flashing/calm_$1.txt; shift; python3 tools/slot.py --max 390 -- env "$@" > $o 2>&1; echo "$(date +%T) $o code $?" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log; }
N="node review_board/flashing/calmswitch.mjs"
t mandelbrot_KNOWNBAD PORT=8889 $N mandelbrot
t mandelbrot_copy PORT=8867 $N mandelbrot
for w in toy pendulum chaosgame forgeries attractors mandelbrot; do t ${w}_app $N $w; done
t toy_copy PORT=8889 $N toy
t pendulum_copy COPY=app_w18 $N pendulum
t attractors_copy COPY=app/tests/attractors/snaps/p26 $N attractors
t chaosgame_copy $N chaosgame /private/tmp/claude-501/s/596039168403/scratchpad/chaosgame_pic/y85
t forgeries_copy $N forgeries /private/tmp/claude-501/s/596039168403/scratchpad/forgeries2/set4_09
echo "ALL DONE" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_calm.log
