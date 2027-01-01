#!/bin/zsh
# After final3.sh: a run that crashes stops the whole chain, loudly. ./final4.sh [PID to wait for first]
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
[[ -n $1 ]] && while kill -0 $1 2>/dev/null; do sleep 2; done
go(){ line=$1; out=$2; cmd=$3; if [[ $line == first ]]; then f=(--first --safety); else f=(); fi
 python3 $S $f --max 390 -- /bin/zsh -c "set -e; $cmd" > $out 2>&1; c=$?; echo "code $c" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; tail -12 $out | cut -c1-240; exit 1; fi; echo "$(date +%T) $out done" }
go first h_toy.txt "SECS=20 node hand.mjs toy"
go first h_toy_JAZZ.txt "export SPEEDS=1 SECS=14 PATTERN=JAZZ; node hand.mjs toy; WIDE=1 node hand.mjs toy"
go first s_toy_again.txt "COPY=app EVEN=1 GIVEUP=280 node show.mjs toy 120"
go first p_toy.txt "./press.sh push; ./press.sh pushold"
go first a_toy_ask.txt "ONLY=ask node more.mjs slow toy"
echo "TOY DONE"
