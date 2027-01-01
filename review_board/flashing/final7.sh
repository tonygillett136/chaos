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
O=/private/tmp/claude-501/s/596039168403/scratchpad/toy/p2/before_mendb
go first p_toy_shake.txt "export SHAKE=.7 SECS=30 READY=5; OLD=$O node hand.mjs toy; node hand.mjs toy"
echo "TOY PUSH DONE"
hand chaosgame; slow chaosgame
show mandelbrot; go first a_mandelbrot_hand.txt "SECS=20 node hand.mjs mandelbrot"; go first a_mandelbrot_more.txt "node more.mjs slow mandelbrot; node more.mjs held mandelbrot"; slow mandelbrot
go first a_mandelbrot_ci.txt "./press.sh ci"; go first a_mandelbrot_press.txt "./press.sh compare; ./press.sh showme; ./press.sh julia"; go first a_mandelbrot_showlong.txt "./press.sh showlong; READY=21 ./press.sh showlong"
go first a_mandelbrot_shot.txt "SECS=5 node shot.mjs mandelbrot undo,panel"; go first a_mandelbrot_shot2.txt "SECS=5 node shot.mjs mandelbrot plus,julia"
show attractors; show pendulum; go first a_pendulum_more.txt "node more.mjs slow pendulum; EVERY=72 node more.mjs slow pendulum; EVERY=120 node more.mjs slow pendulum"
hand attractors; slow attractors; go first a_attractors_more.txt "node more.mjs slow attractors"
hand pendulum; slow pendulum
echo "WORLDS DONE"
