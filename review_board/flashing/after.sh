#!/bin/zsh
# A world's "after", once its mend is in app/: whole show, a visitor's hand, both panels. ./after.sh WORLD
cd "${0:A:h}"; w=$1
turn(){ out=$1; shift; python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --safety --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo "code $?" >> $out }
turn a_${w}_show.txt "COPY=app EVEN=1 GIVEUP=280 node show.mjs $w 120"
turn a_${w}_hand.txt "SECS=20 node hand.mjs $w"
turn a_${w}_more.txt "node more.mjs slow $w"
