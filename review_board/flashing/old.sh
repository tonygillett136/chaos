#!/bin/zsh
# One ticket at a time. The copy is app (live) because the 1991 Attractors screen and the mended Toy are only there; its files are named by their sum at the top of each log.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn o1.txt "node old.mjs plants; node old.mjs toy 3; COPY=app_cg5 node old.mjs toy 2"
turn o2.txt "node old.mjs moving 4"
turn o2b.txt "node old.mjs mandelbrot 3"
turn o3.txt "node old.mjs chaosgame 3; node old.mjs pendulum 2"
turn o4.txt "node old.mjs attractors 3"
