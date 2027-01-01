#!/bin/zsh
# After again.sh, on the files of 07:49:50: ten seconds for what stood at the limit, Restart once and held, the colour buttons held; then whether the Mandelbrot was still being drawn.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn l_mandelbrot.txt "node old.mjs mandelbrot 10 long"
turn l_toy.txt "node old.mjs toy 10 long; node drawn_check.mjs"
turn l_rest.txt "node old.mjs chaosgame 5 long; node old.mjs attractors 5 long; node old.mjs pendulum 5 long"
