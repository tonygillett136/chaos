#!/bin/zsh
# whole shows with nothing pressed, an even clock, one ticket each: ./shows.sh COPY WORLD NAME ...
cd "${0:A:h}"; while [ -n "$1" ]; do
python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --safety --max 380 -- /bin/zsh -c "COPY=$1 EVEN=1 node show.mjs $2 110" > s_$3.txt 2>&1; echo "code $?" >> s_$3.txt; shift 3; done
