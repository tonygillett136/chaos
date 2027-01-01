#!/bin/zsh
# Toy's mended drawing and the rest of its clearing on the files then served. Runs only if stage.js has the sum given. ./toy_draw.sh SUM(first 12)
cd "${0:A:h}"; A=../../app/src/worlds/toy/stage.js; have=$(shasum $A | cut -c1-12); if [[ $have != $1 ]]; then echo "STOPPED: stage.js is $have, not $1"; exit 1; fi
go(){ out=$1; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; tail -12 $out | cut -c1-240; exit 1; fi; echo "$(date +%T) $out done" }
go a_toydraw_far.txt "SECS=20 FAR=1,.6,.35 node hand.mjs toy drag"
go a_toydraw_real.txt "export REAL=1 SECS=20; READY=13 node hand.mjs toy 'wheel fast,wheel middle,drag fast'; READY=19 FAR=.35 node hand.mjs toy 'drag fast'; READY=31 FAR=1 node hand.mjs toy 'drag fast'"
go a_toydraw_rules.txt "export SECS=20 FAR=1,.6,.35; PATTERN=Tube node hand.mjs toy 'drag fast'; PATTERN=JAZZ node hand.mjs toy 'drag fast'"
go a_toydraw_rest.txt "export SECS=20; SPEEDS=1 node hand.mjs toy 'pan 1000'; FAR=1,.6,.35 node hand.mjs toy 'wheel fast,pinch fast'"
# the distances the earlier counts did not reach (found 1 January, 14:40): two fingers, keys by turns at 1, .6 and .35; Tube and JAZZ moved by hand close in
go a_toydraw_rest2.txt "SECS=20 FAR=1,.6,.35 node hand.mjs toy 'pinch middle,turns'"
for q in Tube JAZZ; do go a_toydraw_$q.txt "SECS=14 SPEEDS=1 PATTERN=$q FAR=.6,.35 node hand.mjs toy 'pan'"; done
have=$(shasum $A | cut -c1-12); [[ $have == $1 ]] || echo "CHANGED WHILE COUNTING: stage.js is now $have"
L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+\.gz' a_toydraw_*.txt | sort -u); do L+=(hand/$g); done; { node darks.mjs $L; node odd.mjs $L } > a_toydraw_darks_odd.txt 2>&1
zsh /private/tmp/claude-501/s/596039168403/scratchpad/eng_sum.sh hand/ a_toydraw_far a_toydraw_real a_toydraw_rules a_toydraw_rest a_toydraw_rest2 a_toydraw_Tube a_toydraw_JAZZ > a_toydraw_sums.txt 2>&1
cat a_toydraw_sums.txt; grep -vE "^ +0 odd|\| 0 darks" a_toydraw_darks_odd.txt; echo "toy drawing DONE"
