#!/bin/zsh
# The worst hand cases of a world once more as a visitor who asks for less motion (rule in worlds/BUILD.md, 1 January). At the end of that world's list. ./calm.sh mandelbrot | attractors | toy | chaosgame
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; w=$1; out=e_calm_$w.txt; H="node hand.mjs $w"
case $w in
mandelbrot) c="export CALM=1 SECS=16 READY=10; BUSY=1 SPREAD=8 FAR=1 $H 'pinch fast,inwards fast'; FAR=0 $H 'wheel fast'; JULIA=1 FAR=0 $H 'pinch fast'; SPEEDS=1 $H 'undo and redo'";;
attractors) c="export CALM=1 SECS=16; REAL=1 SHEETS=1 $H; $H 'drag fast,arrow held'; FAR=2 $H 'wheel fast'";;
toy) c="export CALM=1 PATTERN=Tube FAR=.35; REAL=1 READY=10 SPEEDS=1 SECS=14 $H 'pan 250'; SECS=14 $H 'wheel fast'; DRAW=1 SECS=28 $H 'wipe 15'";;
chaosgame) c="export CALM=1 SECS=16; FAR=6 $H 'drag fast,wheel fast,pinch fast'";;
*) echo "no list for $w"; exit 1;;
esac
python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $c" > $out 2>&1; c=$?; echo "code $c" >> $out
L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+\.gz' $out | sort -u); do L+=(hand/$g); done
(( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L; [[ $w == toy ]] && node landed.mjs $L } > e_read_calm_$w.txt 2>&1
if [[ $c != 0 ]] || grep -qE "Uncaught|Error|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi; echo "$(date +%T) calm_$w done, ${#L} recordings"
