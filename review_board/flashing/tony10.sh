#!/bin/zsh
# 1 January, 18:30: Toy on today's app/ as Tony's screen shows it (2560x1440, density 2), all on the real clock, straight after Mandelbrot's slow ticket. tony9.sh: the whole again from the planted check on, whose own fault (it did not wait for the first picture) is mended
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; shasum ../../app/src/worlds/toy/*.js > f_files.txt
. ./rd.sh
go(){ out=f_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out; rd $out f_read_$1.txt $1; [[ $c == 0 ]] || echo "STOPPED part of $1, code $c; the list goes on"
 shasum -c f_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Toy" }
H="node hand.mjs toy"
# first, alone and on the real clock: seconds 84 to 204 of the show on one page, so that the two small waves after the cut (.69 % at second 94 by true size) come twice, in the first round and in the second (coordinator, 1 January, 19:15)
MAX=300 SAFE=--safety ./alone.sh toy_show94 "AFTER=84 GIVEUP=150 node show.mjs toy 120"
go big_watch "[[ -f FINE_ON ]] && export FINE=1 || export FINE=0; export BIG=1 REAL=1 READY=6 SPEEDS=1 SECS=20; for q in Hodge Eat NLUKY Tube; do PATTERN=\$q $H 'no hand'; done; unset SPEEDS; READY=10 SECS=14 ONEWAY=1 FAR=1 $H"
go big_showme1 "[[ -f FINE_ON ]] && export FINE=1 || export FINE=0; export BIG=1 REAL=1 READY=5 SECS=18 CHOICES=ask FROM=8; for q in Hodge Eat NLUKY; do PATTERN=\$q $H; done"
go big_showme2 "[[ -f FINE_ON ]] && export FINE=1 || export FINE=0; export BIG=1 REAL=1 READY=5 SECS=18 CHOICES=ask FROM=8; PATTERN=Tube $H; $H"
echo "TOY BIG DONE $(date +%T)"
