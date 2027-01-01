#!/bin/zsh
# On app/ as it is now (slower91.js 57716dbb09bd, shell91.js 29ca31f500de): the Mandelbrot of 1991 with its colours moving.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn a_zoomout.txt "node old.mjs zoomout"
turn a_drawing.txt "node old.mjs drawing; node old.mjs rudy 5"
turn a_keys.txt "node old.mjs mandelbrot 1.5 full"
