#!/bin/zsh
# Toy, set 5, on the installed app/. What was red and what the drawing does first; then everything else in Toy anew, as the whole set is new. Runs only if the five sums are those of the freeze. ./toy5_list.sh 1 (first half) | 2 (slow hands and the other patterns)
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; A=../../app/src; for q in toy/stage.js=d6be9138a9e2 toy/cuts.js=fe41fac2e6b2 toy/words.js=60af1ae19793 toy/rub.js=a1e5d0d3cfa5; do h=$(shasum $A/worlds/${q%=*} | cut -c1-12); [[ $h == ${q#*=} ]] || { echo "STOPPED: $q, but it is $h"; exit 1; }; done; h=$(shasum $A/engine/band.js | cut -c1-12); [[ $h == ed7050234cb9 ]] || { echo "STOPPED: band.js is $h"; exit 1; }
shasum $A/worlds/toy/*.js $A/engine/band.js > d_files.txt
go(){ out=d_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do for d in hand/ more/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done
 (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L; [[ $1 == *(wipe|strokes|draw)* ]] && node landed.mjs $L } > d_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND|no buttons of this kind" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi
 shasum -c d_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Toy or band.js"; echo "$(date +%T) $1 done, ${#L} recordings, $(grep -c "NOT RUN" $out) not run" }
H="node hand.mjs toy"
if [[ $1 == 1 ]]; then
go toy5_reds "export REAL=1 READY=10 SPEEDS=1 FAR=.35; for q in Tube JAZZ; do PATTERN=\$q SECS=14 $H 'pan 250'; PATTERN=\$q ALSO='wheel fast' SECS=12 $H 'wheel fast'; done"
go toy5_reds2 "export SPEEDS=1 ALSO='wheel fast,pinch fast' FAR=.35 SECS=12; for q in Tube JAZZ; do PATTERN=\$q $H 'pan 250,pan 1000,wheel fast,pinch fast'; done"
for q in Tube JAZZ Hodge; do go toy5_wipe_$q "DRAW=1 SECS=28 PATTERN=$q FAR=1,.35 $H wipe"; done
go toy5_wipe_real "export DRAW=1 REAL=1 READY=19 SECS=28 FAR=.35; for q in Tube JAZZ; do PATTERN=\$q $H 'wipe 15'; done"
for q in Tube JAZZ Ripples; do go toy5_strokes_$q "DRAW=1 REAL=1 SECS=20 PATTERN=$q FAR=.35,1 $H strokes"; done
for q in Tube JAZZ Ripples Hodge; do go toy5_draw_$q "DRAW=1 SECS=22 PATTERN=$q FAR=1,.35 $H 'draw 15'; DRAW=1 REAL=1 SECS=22 PATTERN=$q FAR=.35 $H 'draw 15'"; done
for q in Ripples Tube; do go toy5_slowturns_$q "SLOW=1 SECS=12 PATTERN=$q FAR=1,.35 $H slow"; done
go toy5_slowturns_near "SLOW=1 REAL=1 READY=10 SECS=12 PATTERN=Ripples FAR=.3 $H 'arrows,plus,notches,fingers,drag'"
go toy5_slowturns_real "SLOW=1 REAL=1 READY=19 SECS=12 PATTERN=Ripples FAR=1 $H 'arrows,notches,fingers,drag'; SLOW=1 REAL=1 READY=31 SECS=12 PATTERN=Ripples FAR=1 $H arrows"
go toy5_show "COPY=app EVEN=1 GIVEUP=300 node show.mjs toy 120"
go toy5_panels "node more.mjs slow toy"
for q in Ripples Hodge Eat NLUKY Tube; do go toy5_showme_$q "SECS=20 CHOICES=ask PATTERN=$q $H"; done
go toy5_hand1 "SECS=20 FAR=1,.6,.35 $H 'wheel,drag fast'"
go toy5_hand2 "SECS=20 FAR=1,.35 $H 'pinch,turns'"
else
go toy5_slow "SPEEDS=1 SECS=14 FAR=1,.35 $H 'pan 100,pan 150,pan 250,pan 1000'"
for q in Hodge Eat NLUKY Swimmers; do go toy5_hand_$q "SPEEDS=1 ALSO='wheel fast,pinch fast,drag fast' SECS=12 PATTERN=$q FAR=1,.35 $H 'pan 250,wheel fast,pinch fast,drag fast'"; done
./calm.sh toy
fi
echo "TOY half $1 DONE $(date +%T)"
