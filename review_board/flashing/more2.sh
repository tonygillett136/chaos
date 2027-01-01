#!/bin/zsh
# WHAT: slow (World 1 and Mandelbrot, which are still missing), calm, or held
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
one(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
one r_more_slow2.txt "node more.mjs slow forgeries attractors pendulum"
one r_more_slow3.txt "node more.mjs slow mandelbrot"
one r_more_calm1.txt "CALM=1 node more.mjs slow forgeries mandelbrot"
one r_more_calm2.txt "CALM=1 node more.mjs slow attractors chaosgame pendulum"
