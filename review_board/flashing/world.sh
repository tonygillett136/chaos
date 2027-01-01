#!/bin/zsh
# One world after the other, each as its own job; a run that crashes stops that job. ./world.sh WORLD [PID to wait for]
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
w=$1; [[ -n $2 ]] && while kill -0 $2 2>/dev/null; do sleep 2; done
go(){ line=$1; out=$2; cmd=$3; if [[ $line == first ]]; then f=(--first --safety); else f=(); fi
 python3 $S $f --max 390 -- /bin/zsh -c "set -e; $cmd" > $out 2>&1; c=$?; echo "code $c" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; tail -12 $out | cut -c1-240; exit 1; fi; echo "$(date +%T) $out done" }
show(){ go first a_$1_show.txt "COPY=app EVEN=1 GIVEUP=300 node show.mjs $1 120" }
slow(){ go first a_$1_slow.txt "SPEEDS=1 SPOT=1 SECS=14 node hand.mjs $1" }
hand(){ go first a_$1_hand.txt "SECS=20 node hand.mjs $1" }
more(){ go first a_$1_more.txt "node more.mjs slow $1" }
case $w in
mandelbrot) show mandelbrot; go first a_mandelbrot_hand.txt "SECS=20 node hand.mjs mandelbrot"; go first a_mandelbrot_more.txt "node more.mjs slow mandelbrot; node more.mjs held mandelbrot"; slow mandelbrot
go first a_mandelbrot_ci.txt "./press.sh ci"; go first a_mandelbrot_press.txt "./press.sh compare; ./press.sh showme; ./press.sh julia"; go first a_mandelbrot_showlong.txt "./press.sh showlong; READY=21 ./press.sh showlong"
go first a_mandelbrot_shot.txt "SECS=5 node shot.mjs mandelbrot undo,panel"; go first a_mandelbrot_shot2.txt "SECS=5 node shot.mjs mandelbrot plus,julia";;
pendulum) show pendulum; go first a_pendulum_more.txt "node more.mjs slow pendulum; EVERY=72 node more.mjs slow pendulum; EVERY=120 node more.mjs slow pendulum"; hand pendulum; slow pendulum;;
chaosgame) hand chaosgame; slow chaosgame;;
attractors) show attractors; hand attractors; slow attractors; more attractors;;
forgeries) show forgeries; go first a_forgeries_more.txt "node more.mjs slow forgeries; EVERY=72 node more.mjs slow forgeries; node more.mjs held forgeries"; hand forgeries; slow forgeries; go first a_forgeries_showme.txt "./press.sh showme forgeries; ./press.sh showlong forgeries";;
esac
echo "$w DONE"
