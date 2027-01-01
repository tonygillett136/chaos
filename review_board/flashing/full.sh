#!/bin/zsh
# The keys once more in the whole order of the table, because the colours go on moving from one key to the next: those that stood at 2 for ten seconds. And the Mandelbrot with moving colours while it is really being drawn (the screen's own word for it beside each case).
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn m_moving.txt "node old.mjs moving 4"
turn m_mandelbrot.txt "node old.mjs mandelbrot 1.5 full"
turn m_toy.txt "node old.mjs toy 1.5 full"
turn m_chaosgame.txt "node old.mjs chaosgame 1.5 full"
turn m_attractors.txt "node old.mjs attractors 1.5 full"
