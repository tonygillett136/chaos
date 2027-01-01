#!/bin/zsh
# The first ticket once more, with the counter mended.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn o1.txt "node old.mjs plants; node old.mjs toy 3; COPY=app_cg5 node old.mjs toy 2"
turn o2.txt "node old.mjs moving 4"
turn k_toy.txt "node old.mjs toy 2 keys"
turn k_mandelbrot.txt "node old.mjs mandelbrot 2 keys"
turn k_chaosgame.txt "node old.mjs chaosgame 2 keys"
turn k_attractors.txt "node old.mjs attractors 2 keys"
turn k_pendulum.txt "node old.mjs pendulum 2 keys"
