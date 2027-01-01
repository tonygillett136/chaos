#!/bin/zsh
# What was left of full.sh when the two reported cases went first.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn m_toy.txt "node old.mjs toy 1.5 full"
turn m_chaosgame.txt "node old.mjs chaosgame 1.5 full"
turn m_attractors.txt "node old.mjs attractors 1.5 full"
