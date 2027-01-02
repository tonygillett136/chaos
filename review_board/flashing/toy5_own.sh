#!/bin/zsh
# Toy, set 5: the five cases the engineer runs himself on the frozen files, where he expects trouble; everything else is recounted from the builder's recordings.
# ROOT=... PORT=... ./toy5_own.sh SUMS  (ROOT: the folder that holds the frozen app/; PORT: its server; SUMS: its list of sums, made at the freeze). Recorded at true size, from before each press, by real clicks.
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; export COPY=app ROOT PORT; SUMS=${1:A}
[[ -d $ROOT/app && -n $PORT && -f $SUMS ]] || { echo "STOPPED: give ROOT, PORT and the list of sums"; exit 1; }
same(){ (cd $ROOT && shasum -c $SUMS > /dev/null 2>&1); }; same || { echo "STOPPED: $COPY in ROOT is not what the sums say"; exit 1; }
go(){ out=e_$1.txt; python3 ../../tools/slot.py --first --frozen --max 390 -- /bin/zsh -c "set -e; export FINE=1 BIG=1; $2" > $out 2>&1 < /dev/null; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do [[ -f $R/eng_flash/hand/$g.gz ]] && L+=(hand/$g.gz); done
 (( ${#L} )) && { for g in ${L/%.gz/.fine.gz}; do echo "$g $(timeout 90 node series.mjs $g < /dev/null | tail -2 | tr '\n' ' ')"; done; timeout 90 node darks.mjs $L; timeout 90 node odd.mjs $L; (cd $R/eng_flash && timeout 90 python3 $OLDPWD/alive.py $L) || echo "NOT FOUND: a recording in which nothing moves, VOID"; } > e_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|NOT FOUND|VOID|no buttons of this kind" $out e_read_$1.txt; then echo "STOPPED at $out, code $c, $(date +%T)"; else echo "$(date +%T) $1 done, ${#L} recordings, $(grep -c "NOT RUN" $out) not run"; fi
 python3 near.py e_read_$1.txt; same || { echo "CHANGED WHILE COUNTING: $COPY"; exit 1; }; }
H="node hand.mjs toy"
# 1. Tube pressed in the maze: over on app/ (1.16)
[[ ${FIRSTCASE:-1} -gt 1 ]] || go own1_maze "export READY=4 SECS=18; AT=1:3.0 CHANGE='{\"own maze Tube 5.0\":[[1,\"More\"],[2,\"Tube\"]]}' $H; AT=1:3.6 CHANGE='{\"own maze Tube 5.6\":[[1,\"More\"],[2,\"Tube\"]]}' $H; AT=1:4.4 CHANGE='{\"own maze Tube 6.5\":[[1,\"More\"],[2,\"Tube\"]]}' $H"
# 2. "Make the worms more nervous", by a real click with the explanation open: over on app/ (25.2 and 22.9 in the window)
go own2_nervous "export SECS=18 CHOICES=ask FROM=9 PATTERN=Tube; READY=5 $H; READY=8 $H; READY=11 $H"
# 3. Drawing in JAZZ from the nearest view: JAZZ beats most by itself
go own3_jazz "export DRAW=1 SECS=20 FAR=.45 PATTERN=JAZZ; $H 'strokes same place'; $H 'wipe 10'; $H 'slow drawing'"
# 4. The wheel on Ripples, in and out: never validly counted on app/, half the notches were missing
go own4_wheel "export PATTERN=Ripples SECS=14; SLOW=1 FAR=.45 $H 'slow notches'; FAR=.45,1 $H 'wheel fast'"
# 5. The highest speed in Ripples from the nearest view, recorded from before the presses on Faster
go own5_faster "export PATTERN=Ripples FAR=.45 READY=6 SECS=22 CHANGE='{\"own faster\":[[1,\"More\"],[2,\"Faster\"],[2.5,\"Faster\"],[3,\"Faster\"],[3.5,\"Faster\"]]}'; $H"
echo "TOY OWN DONE $(date +%T)"
