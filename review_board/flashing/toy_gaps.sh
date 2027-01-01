#!/bin/zsh
# Toy on today's app/: the distances the earlier counts did not reach. Even clock, then one run each on the real one. Stops at a crash.
cd "${0:A:h}"; A=../../app/src/worlds/toy; shasum $A/*.js > a_toygaps_files.txt
go(){ out=$1; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; tail -12 $out | cut -c1-240; exit 1; fi; shasum -c a_toygaps_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: Toy's files"
 n=${${out#a_}%.txt}; L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+\.gz' $out | sort -u); do L+=(hand/$g); done
 { echo "$(date +%T) $out done"; zsh /private/tmp/claude-501/s/596039168403/scratchpad/eng_sum.sh hand/ a_$n; zsh /private/tmp/claude-501/s/596039168403/scratchpad/eng_stand.sh $L; node darks.mjs $L; node odd.mjs $L; } > a_read_$n.txt 2>&1; echo "$(date +%T) $out done and read" }
case $1 in
tube) # first: does Tube (and JAZZ) flash by itself close in, and does today's drawing do it?
 go a_toygaps_tube.txt "SECS=20 PATTERN=Tube FAR=.35,.6 node hand.mjs toy 'drag fast'; SECS=20 PATTERN=JAZZ FAR=.35 node hand.mjs toy 'drag fast'; SPEEDS=1 PATTERN=JAZZ SECS=14 FAR=.6 node hand.mjs toy 'no hand'";;
fingers) go a_toygaps_fingers.txt "SECS=20 FAR=1,.6,.35 node hand.mjs toy pinch"; go a_toygaps_fingers_real.txt "REAL=1 READY=19 SECS=20 FAR=1,.35 node hand.mjs toy pinch";;
showme) go a_toygaps_showme1.txt "SECS=20 CHOICES=ask node hand.mjs toy"; for q in Hodge Eat NLUKY Tube; do go a_toygaps_showme_$q.txt "SECS=20 CHOICES=ask PATTERN=$q node hand.mjs toy"; done;;
turnsreal) go a_toygaps_turns_real.txt "REAL=1 READY=19 SECS=20 FAR=1,.35 node hand.mjs toy turns";;
turns) go a_toygaps_turns.txt "SECS=20 FAR=1,.6,.35 node hand.mjs toy turns"; go a_toygaps_turns_real.txt "REAL=1 READY=19 SECS=20 FAR=1,.35 node hand.mjs toy turns";;
rules) go a_toygaps_Tube.txt "SPEEDS=1 PATTERN=Tube SECS=14 FAR=1,.6,.35 node hand.mjs toy 'pan 150,pan 250,pan 1000,wheel'"; go a_toygaps_JAZZ.txt "SPEEDS=1 PATTERN=JAZZ SECS=14 FAR=1,.6,.35 node hand.mjs toy 'pan 150,pan 250,pan 1000,wheel'"
 go a_toygaps_rules_fast.txt "SECS=20 PATTERN=Tube FAR=1,.35 node hand.mjs toy 'wheel fast,pinch fast'; SECS=20 PATTERN=JAZZ FAR=1,.35 node hand.mjs toy 'wheel fast,pinch fast'"
 go a_toygaps_rules_real.txt "export REAL=1 READY=19 SPEEDS=1 SECS=14 FAR=.35; PATTERN=Tube node hand.mjs toy 'pan 250,wheel trickle'; PATTERN=JAZZ node hand.mjs toy 'pan 250,wheel trickle'";;
esac; echo "$1 DONE"
