#!/bin/zsh
# 1 January, 18:30: Toy on today's app/ as Tony's screen shows it (2560x1440, density 2), all on the real clock, straight after Mandelbrot's slow ticket. ./tony7.sh PID of that ticket
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; shasum ../../app/src/worlds/toy/*.js > f_files.txt
while kill -0 $1 2>/dev/null; do sleep 1; done
rd(){ L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $1 | sed 's/\.gz$//' | sort -u); do for d in hand/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done; (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > $2 2>&1; echo "$(date +%T) $3 done, ${#L} recordings, $(grep -c 'NOT RUN' $1) not run, $(grep -cE 'NOT FOUND|Error' $1) errors"; python3 near.py $2 }
rd c_man_slow.txt c_read_man_slow.txt man_slow
go(){ out=f_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out; rd $out f_read_$1.txt $1; [[ $c == 0 ]] || echo "STOPPED part of $1, code $c; the list goes on"
 shasum -c f_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Toy" }
H="node hand.mjs toy"
go big_open "export BIG=1 REAL=1 READY=10; GIVEUP=150 node show.mjs toy 105; SECS=14 ONEWAY=1 FAR=1 $H"
go big_watch "export BIG=1 REAL=1 READY=6 SPEEDS=1 SECS=20; for q in Hodge Eat NLUKY Tube; do PATTERN=\$q $H 'no hand'; done"
go big_showme1 "export BIG=1 REAL=1 READY=5 SECS=18 CHOICES=ask FROM=8; for q in Hodge Eat NLUKY; do PATTERN=\$q $H; done"
go big_showme2 "export BIG=1 REAL=1 READY=5 SECS=18 CHOICES=ask FROM=8; PATTERN=Tube $H; $H"
echo "TOY BIG DONE $(date +%T)"
