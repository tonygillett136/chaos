#!/bin/zsh
# Attractors with hc, installed 1 January: called by tony3.sh when ATT_GO is there (its first line: the sums file made at the install). The order in which parts can be cleared.
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad
go(){ out=c_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do for d in hand/ more/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done
 (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > c_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND|no buttons of this kind" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi
 shasum -c c_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Attractors or band.js"; echo "$(date +%T) $1 done, ${#L} recordings, $(grep -c "NOT RUN" $out) not run" }
H="node hand.mjs attractors"
# before Attractors: Mandelbrot's map with a slow hand to and fro, at the busy place (rule in BUILD.md, 17:33); its output in c_man_slow.txt
go man_busy "export BUSY=1 SPREAD=8 SECS=16 REAL=1 READY=10 FAR=2; node hand.mjs mandelbrot 'pinch fast,inwards fast,outwards fast'"
go man_slow "export SLOW=1 BUSY=1 FAR=1 SECS=12; READY=6 node hand.mjs mandelbrot 'plus and minus,notches,fingers'; REAL=1 READY=10 node hand.mjs mandelbrot 'slow click'"
go att_show "COPY=app EVEN=1 GIVEUP=300 node show.mjs attractors 120"
go att_panels "node more.mjs slow attractors"
go att_asks "SECS=16 ASKS=1 $H; REAL=1 READY=19 ASKS=1 SECS=16 $H 'presses'"
go att_hand "export SECS=20; $H 'drag,pinch fast,arrow held,arrows by turns'; REAL=1 READY=19 $H 'arrow held'"
go att_sheets "REAL=1 SHEETS=3 SECS=20 $H"
go att_slow1 "SPEEDS=1 SECS=14 $H 'no hand,pan 100,pan 150,pan 250,pan 1000'"
go att_slow2 "SLOW=1 SECS=12 $H 'arrows,drag'; SLOW=1 REAL=1 READY=19 SECS=12 $H 'arrows,drag'"
for n in 0 2 5; do go att_tree$n "SECS=20 FAR=$n $H 'wheel fast,drag fast,pinch'"; done
go att_treeslow "SLOW=1 SECS=12 FAR=0,2 $H 'notches,fingers,drag'"
go att_slider "SECS=20 DIAL=1 FAR=0 $H"
./calm.sh attractors
echo "ATTRACTORS DONE $(date +%T)"
