#!/bin/zsh
# The other worlds, behind Toy; a run that crashes stops the chain. ./final5.sh PID
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
[[ -n $1 ]] && while kill -0 $1 2>/dev/null; do sleep 2; done
go(){ line=$1; out=$2; cmd=$3; if [[ $line == first ]]; then f=(--first --safety); else f=(); fi
 python3 $S $f --max 390 -- /bin/zsh -c "set -e; $cmd" > $out 2>&1; c=$?; echo "code $c" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; tail -12 $out | cut -c1-240; exit 1; fi; echo "$(date +%T) $out done" }
show(){ go first a_$1_show.txt "COPY=app EVEN=1 GIVEUP=300 node show.mjs $1 120" }
slow(){ go first a_$1_slow.txt "SPEEDS=1 SPOT=1 SECS=14 node hand.mjs $1" }
hand(){ go first a_$1_hand.txt "SECS=20 node hand.mjs $1" }
hand chaosgame; slow chaosgame
show forgeries; go first a_forgeries_more.txt "node more.mjs slow forgeries; EVERY=72 node more.mjs slow forgeries; node more.mjs held forgeries"; hand forgeries; slow forgeries; go first a_forgeries_showme.txt "./press.sh showme forgeries; ./press.sh showlong forgeries"
show attractors; show pendulum; go first a_pendulum_more.txt "node more.mjs slow pendulum; EVERY=72 node more.mjs slow pendulum; EVERY=120 node more.mjs slow pendulum"
hand attractors; slow attractors; go first a_attractors_more.txt "node more.mjs slow attractors"
hand pendulum; slow pendulum
echo "WORLDS DONE"
