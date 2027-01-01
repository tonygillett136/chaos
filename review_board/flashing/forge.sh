#!/bin/zsh
# After full.sh: the 1991 screen of Forgeries, and the Mandelbrot after R with random colours moving.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
turn(){ out=$1; shift; python3 $S --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn n_rudy.txt "node old.mjs rudy 5"
turn n_fullscreen.txt "node old.mjs fullscreen 8"
turn n_forgeries_keys.txt "node old.mjs forgeries 2 keys"
turn n_forgeries.txt "node old.mjs forgeries 2"
