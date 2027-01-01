#!/bin/zsh
# a visitor's hand, one ticket a world: ./hands.sh COPY WORLD ...
cd "${0:A:h}"; C=$1; shift; while [ -n "$1" ]; do
python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --safety --max 390 -- /bin/zsh -c "COPY=$C SECS=20 node hand.mjs $1" > h_$1.txt 2>&1; echo "code $?" >> h_$1.txt; shift; done
