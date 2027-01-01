#!/bin/zsh
# What was left of final.sh when the show of the modern Toy went first, and then the long cases.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
quiet(){ out=$1; shift; python3 $S --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn h_toy.txt "SECS=20 node hand.mjs toy"
for k in JAZZ Tube; do turn h_toy_${k}.txt "SPEEDS=1 SECS=14 PATTERN=$k node hand.mjs toy; SPEEDS=1 SECS=14 WIDE=1 PATTERN=$k node hand.mjs toy"; done
turn s_toy_again.txt "COPY=app EVEN=1 GIVEUP=280 node show.mjs toy 120"
turn p_toy.txt "./press.sh push; ./press.sh pushold"
turn a_chaosgame_hand.txt "SECS=20 node hand.mjs chaosgame"
turn a_chaosgame_slow.txt "SPEEDS=1 SECS=14 node hand.mjs chaosgame"
turn a_attractors_show.txt "COPY=app EVEN=1 GIVEUP=300 node show.mjs attractors 120"
turn a_pendulum_show.txt "COPY=app EVEN=1 GIVEUP=300 node show.mjs pendulum 120"
turn a_pendulum_more.txt "node more.mjs slow pendulum; EVERY=72 node more.mjs slow pendulum; EVERY=120 node more.mjs slow pendulum"
# a new explain.js (12:04) in all worlds: only this one case of Toy again; the others had not been counted yet
turn a_toy_ask.txt "ONLY=ask node more.mjs slow toy"
./after.sh mandelbrot
turn p_mandelbrot.txt "./press.sh julia"
turn a_attractors_hand.txt "SECS=20 node hand.mjs attractors"
turn a_attractors_slow.txt "SPEEDS=1 SPOT=1 SECS=14 node hand.mjs attractors"
turn a_attractors_more.txt "node more.mjs slow attractors"
turn a_forgeries_ask.txt "ONLY=ask node more.mjs slow forgeries"
turn a_pendulum_hand.txt "SECS=20 node hand.mjs pendulum"
turn a_pendulum_slow.txt "SPEEDS=1 SPOT=1 SECS=14 node hand.mjs pendulum"
quiet x_lorenz_d7.txt "node lor.mjs d7 620 2"
quiet x_lorenz_open.txt "node lor.mjs open 620 2"
quiet f_chaosgame_keys2.txt "node old.mjs chaosgame 2 keys"
quiet f_chaosgame.txt "node old.mjs chaosgame 3"
quiet f_pendulum_keys.txt "node old.mjs pendulum 2 keys"
quiet f_pendulum.txt "node old.mjs pendulum 3"
quiet x_layout4_before.txt "BEFORE=1 node old.mjs layout4 32"
quiet x_layout4_after.txt "node old.mjs layout4 30 after"
