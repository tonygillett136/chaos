#!/bin/zsh
# One world after the other, each as its own job; a run that crashes stops that job. ./world.sh WORLD [PID to wait for]
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
w=$1; [[ -n $2 ]] && while kill -0 $2 2>/dev/null; do sleep 2; done
go(){ line=$1; out=$2; cmd=$3; if [[ $line == first ]]; then f=(--first --safety); else f=(); fi
 python3 $S $f --max 390 -- /bin/zsh -c "set -e; $cmd" > $out 2>&1; c=$?; echo "code $c" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; tail -12 $out | cut -c1-240; exit 1; fi; echo "$(date +%T) $out done" }
show(){ go first a_$1_show.txt "COPY=app EVEN=1 GIVEUP=300 node show.mjs $1 ${2:-120}" }
slow(){ go first a_$1_slow.txt "SPEEDS=1 SPOT=1 SECS=14 node hand.mjs $1" }
hand(){ go first a_$1_hand.txt "SECS=20 node hand.mjs $1" }
more(){ go first a_$1_more.txt "node more.mjs slow $1" }
# half way and close in (since 1 January, 13:45; the opening view is the hand case itself): the page afresh before each case, + pressed $2 times
near(){ go first a_$1_near$2a.txt "SECS=20 FAR=$2 node hand.mjs $1 'wheel,drag,pinch fast'"; go first a_$1_near$2b.txt "SECS=20 FAR=$2 node hand.mjs $1 'pinch middle,held,turns'" }
case $w in
mandelbrot) show mandelbrot; go first a_mandelbrot_hand.txt "SECS=20 node hand.mjs mandelbrot"; go first a_mandelbrot_more.txt "node more.mjs slow mandelbrot; node more.mjs held mandelbrot"; slow mandelbrot
go first a_mandelbrot_ci.txt "./press.sh ci"; go first a_mandelbrot_press.txt "./press.sh compare; ./press.sh showme; ./press.sh julia"; go first a_mandelbrot_showlong.txt "./press.sh showlong; READY=21 ./press.sh showlong"
go first a_mandelbrot_shot.txt "SECS=5 node shot.mjs mandelbrot undo,panel"; go first a_mandelbrot_shot2.txt "SECS=5 node shot.mjs mandelbrot plus,julia";;
mandelbrotnear) # the pointer on the thread's tip: whole set, 6 and 14 presses of +; a run that does not reach its depth stops the job
 for n in 0 6 14; do i=0; for c in 'wheel' 'pinch' 'plus held,minus held' 'arrow held,turns'; do i=$((i+1)); go first a_mandelbrot_near${n}_$i.txt "SECS=20 FAR=$n node hand.mjs mandelbrot '$c'"; done; done
 go first a_mandelbrot_near_real.txt "REAL=1 READY=19 SECS=20 FAR=0 node hand.mjs mandelbrot 'pinch fast'; REAL=1 READY=19 SECS=20 FAR=14 node hand.mjs mandelbrot 'pinch fast'"; go first a_mandelbrot_near_real2.txt "REAL=1 READY=19 SECS=20 FAR=0 node hand.mjs mandelbrot 'plus held,minus held'";;
pendulum) show pendulum; go first a_pendulum_more.txt "node more.mjs slow pendulum; EVERY=72 node more.mjs slow pendulum; EVERY=120 node more.mjs slow pendulum"; hand pendulum; slow pendulum; near pendulum 3.4; near pendulum .3; near pendulum .003;;
chaosgame) show chaosgame; more chaosgame; hand chaosgame; slow chaosgame; near chaosgame 3; near chaosgame 6;;
attractors) show attractors; more attractors;;
attractorsall) show attractors; more attractors; hand attractors; slow attractors; for n in 0 2 5; do go first a_attractors_tree$n.txt "SECS=20 FAR=$n node hand.mjs attractors 'wheel,drag fast,pinch'"; done;;
forgeries) show forgeries 170; go first a_forgeries_more.txt "node more.mjs slow forgeries; EVERY=72 node more.mjs slow forgeries; node more.mjs held forgeries"; hand forgeries; slow forgeries; go first a_forgeries_showme.txt "./press.sh showme forgeries; ./press.sh showlong forgeries"; near forgeries 3; near forgeries 6;;
esac
# a standing part of every count since 1 January, 13:30: darks, and single odd pictures, over all that this job recorded (no chip)
K=/private/tmp/claude-501/s/596039168403/scratchpad/eng_flash; L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' a_${${${w%hand}%near}%all}_*.txt | sed 's/\.gz$//' | sort -u); do for d in hand/ more/ shot/ ""; do [[ -f $K/$d$g.gz ]] && L+=($d$g.gz); done; done
(( ${#L} )) && { node darks.mjs $L; node odd.mjs $L } > a_${w}_darks_odd.txt 2>&1; grep -vE "^ +0 odd|\| 0 darks" a_${w}_darks_odd.txt
echo "$w DONE"
