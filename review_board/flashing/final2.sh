#!/bin/zsh
# What was left of final.sh when the show of the modern Toy went first, and then the long cases.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn f_toy.txt "node old.mjs toy 3"
turn f_chaosgame_keys.txt "node old.mjs chaosgame 1.5 full"
turn f_chaosgame.txt "node old.mjs chaosgame 3"
turn f_pendulum_keys.txt "node old.mjs pendulum 2 keys"
turn f_pendulum.txt "node old.mjs pendulum 3"
turn x_layout4.txt "node old.mjs layout4 32"
turn z_lorenz_2.txt "node old.mjs lorenzlong 300 2"
turn z_lorenz_0.txt "node old.mjs lorenzlong 300 0"
