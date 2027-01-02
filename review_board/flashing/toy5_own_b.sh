#!/bin/zsh
# Toy, set 5: the five cases the engineer runs himself on the frozen files, where he expects trouble; everything else is recounted from the builder's recordings.
# ROOT=... PORT=... ./toy5_own.sh SUMS  (ROOT: the folder that holds the frozen app/; PORT: its server; SUMS: its list of sums, made at the freeze). Recorded at true size, from before each press, by real clicks.
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; export COPY=app ROOT PORT; SUMS=${1:A}
[[ -d $ROOT/app && -n $PORT && -f $SUMS ]] || { echo "STOPPED: give ROOT, PORT and the list of sums"; exit 1; }
same(){ (cd $ROOT && shasum -c $SUMS > /dev/null 2>&1); }; same || { echo "STOPPED: $COPY in ROOT is not what the sums say"; exit 1; }
go(){ out=e_$1.txt; python3 ../../tools/slot.py --first --frozen --max 390 -- /bin/zsh -c "set -e; export FINE=1 BIG=1; $2" > $out 2>&1 < /dev/null; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do [[ -f $R/eng_flash/hand/$g.gz ]] && L+=(hand/$g.gz); done
 (( ${#L} )) && { for g in ${L/%.gz/.fine.gz}; do echo "$g $(timeout 90 node series.mjs $g < /dev/null | tail -2 | tr '\n' ' ')"; done; timeout 90 node darks.mjs $L; timeout 90 node odd.mjs $L; (cd $R/eng_flash && timeout 90 python3 $OLDPWD/alive.py $L) || echo "NOT FOUND: a recording in which nothing moves, VOID"; } > e_read_$1.txt 2>&1
 (( ${#L} >= ${WANT:-1} )) || echo "NOT FOUND: ${#L} recordings, ${WANT:-1} wanted" >> $out
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|NOT FOUND|VOID|no buttons of this kind" $out e_read_$1.txt; then echo "STOPPED at $out, code $c, $(date +%T)"; else echo "$(date +%T) $1 done, ${#L} recordings, $(grep -c "NOT RUN" $out) not run"; fi
 python3 near.py e_read_$1.txt; same || { echo "CHANGED WHILE COUNTING: $COPY"; exit 1; }; }
H="node hand.mjs toy"
# 3b. The slow drawing of case 3: it needs SLOW=1 and did not run there, and nothing said so
WANT=1 go own3b_slowdraw "export SLOW=1 SECS=20 FAR=.45 PATTERN=JAZZ; $H 'slow drawing'"
# 4b, 5. The page calls the pattern Spirals; asked for as Ripples it was not found, and 4 ran on the show's own red spirals
WANT=3 go own4b_wheel "export PATTERN=Spirals SECS=14; SLOW=1 FAR=.45 $H 'slow notches'; FAR=.45,1 $H 'wheel fast'"
WANT=1 go own5_faster "export PATTERN=Spirals FAR=.45 READY=6 SECS=22 CHANGE='{\"own faster\":[[1,\"More\"],[2,\"Faster\"],[2.5,\"Faster\"],[3,\"Faster\"],[3.5,\"Faster\"]]}'; $H"
echo "TOY OWN B DONE $(date +%T)"
