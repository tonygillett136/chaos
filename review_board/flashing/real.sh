#!/bin/zsh
# Before a world is cleared: its worst case once more on the real, uneven clock and from another starting moment, one ticket. Examples:
# ./real.sh toy 'SPEEDS=1 PATTERN=JAZZ' hand 'pan 150'      ./real.sh pendulum 'ONLY=ask EVERY=72' more
cd "${0:A:h}"; w=$1; if [[ $3 == more ]]; then c="node more.mjs slow $w"; else c="node hand.mjs $w '$4'"; fi
python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "export $2 REAL=1 SECS=20; READY=19 $c; READY=31 $c" > real_$w.txt 2>&1; echo "code $?" >> real_$w.txt
