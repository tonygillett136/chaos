#!/bin/zsh
# 1 January, 15:10: only what Tony gains from, on today's app/; the rest waits for the new sets. Each ticket is read as soon as it is through. Stops at a crash. ./tony.sh
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; T=../../app/src/worlds; shasum $T/toy/*.js $T/mandelbrot/*.js > b_files.txt
go(){ out=b_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do for d in hand/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done
 (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND|no buttons of this kind" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi
 shasum -c b_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Toy or Mandelbrot"; echo "$(date +%T) $1 done, ${#L} recordings" }
H="node hand.mjs"
# goes on from tony.sh: its second ticket (PID given) is running without Tube
while kill -0 $1 2>/dev/null; do sleep 1; done; rm -f skip_Tube
L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' b_toy_showme2.txt | sed 's/\.gz$//' | sort -u); do L+=(hand/$g.gz); done; { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_toy_showme2.txt 2>&1; echo "$(date +%T) toy_showme2 done, ${#L} recordings"
go toy_tube "SECS=20 CHOICES=ask PATTERN=Tube $H toy; SECS=14 PATTERN=Hodge FAR=.35 $H toy 'wheel fast'; export REAL=1 READY=10 SPEEDS=1 SECS=14 FAR=.35; PATTERN=Tube $H toy 'pan 250'; PATTERN=JAZZ $H toy 'pan 250'"
go toy_turns_real "REAL=1 READY=19 SECS=20 FAR=1,.35 $H toy turns"
go toy_rules "export SPEEDS=1 ALSO='wheel fast,pinch fast' SECS=12 FAR=.6,.35; for q in Tube JAZZ; do PATTERN=\$q $H toy 'pan 250,pan 1000,wheel fast,pinch fast'; done"
go man_show "COPY=app EVEN=1 GIVEUP=300 node show.mjs mandelbrot 120; ./press.sh showlong"
go man_fingers "export SECS=20; FAR=0,6 $H mandelbrot pinch; REAL=1 READY=19 FAR=0 $H mandelbrot 'pinch fast'"
go man_deep "SECS=20 FAR=14 $H mandelbrot 'pinch,wheel'"
go man_wheel "SECS=20 FAR=0,6 $H mandelbrot 'wheel,arrow held'"
go man_turns "export SECS=20; FAR=0,6,14 $H mandelbrot 'plus and minus by turns'; FAR=0 $H mandelbrot 'arrows by turns'"
go man_julia "export SECS=20 JULIA=1 FAR=0; $H mandelbrot 'pinch,wheel'; REAL=1 READY=19 $H mandelbrot 'pinch fast'"
go man_showme "export SECS=15 CHOICES=ask; $H mandelbrot; JULIA=1 $H mandelbrot"
echo "ALL DONE $(date +%T)"
