#!/bin/zsh
# A world's "after", once its mend is in app/: whole show, a visitor's hand, both panels. ./after.sh WORLD
cd "${0:A:h}"; w=$1
# Mandelbrot waits for its builder's next install (asked 1 January, 12:1x): GO=1 ./after.sh mandelbrot
if [[ $w == mandelbrot && -z $GO ]]; then echo "mandelbrot held back"; exit 0; fi
turn(){ out=$1; shift; python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn a_${w}_show.txt "COPY=app EVEN=1 GIVEUP=280 node show.mjs $w 120"
turn a_${w}_hand.txt "SECS=20 node hand.mjs $w"
turn a_${w}_more.txt "node more.mjs slow $w"
turn a_${w}_slow.txt "SPEEDS=1 SPOT=1 SECS=14 node hand.mjs $w"
# its own brightness on the canvas: Compare and "Show me", and the same pictures read from screenshots of the whole page
if [[ $w == mandelbrot ]]; then turn a_${w}_press.txt "./press.sh compare; ./press.sh showme"; turn a_${w}_showlong.txt "./press.sh showlong; ./press.sh showlong"; turn a_${w}_julia.txt "./press.sh julia"; turn a_${w}_shot.txt "SECS=5 node shot.mjs mandelbrot undo,panel"; turn a_${w}_shot2.txt "SECS=5 node shot.mjs mandelbrot plus,julia"; fi
if [[ $w == forgeries ]]; then turn a_${w}_more2.txt "EVERY=72 node more.mjs slow $w; node more.mjs held $w"; turn a_${w}_showme.txt "./press.sh showme $w; ./press.sh showlong $w"; fi
