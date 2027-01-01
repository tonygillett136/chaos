#!/bin/zsh
# All the 1991 screens once more with the true means, both limits, corners touching: first what is left of the Mandelbrot (lists and buttons), then the others. Attractors waits for its mend.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn f_mandelbrot_lists.txt "node old.mjs mandelbrot 4"
turn f_fullscreen.txt "node old.mjs fullscreen 8"
turn f_forgeries_keys.txt "node old.mjs forgeries 2 full"
turn f_forgeries.txt "node old.mjs forgeries 3"
turn f_toy_keys.txt "node old.mjs toy 1.5 full"
turn f_toy.txt "node old.mjs toy 3"
turn f_chaosgame_keys.txt "node old.mjs chaosgame 1.5 full"
turn f_chaosgame.txt "node old.mjs chaosgame 3"
turn f_pendulum_keys.txt "node old.mjs pendulum 2 keys"
turn f_pendulum.txt "node old.mjs pendulum 3"
