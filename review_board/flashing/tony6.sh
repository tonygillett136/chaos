#!/bin/zsh
# 1 January, 16:20: Mandelbrot: the deep busy place, then the map in one ticket. ./tony6.sh PID of the ticket man_busy
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; T=../../app/src/worlds; # b_files.txt: the sums from before, made by tony2.sh at 15:22
go(){ out=b_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do for d in hand/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done
 (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND|no buttons of this kind" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi
 shasum -c b_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Toy or Mandelbrot"; echo "$(date +%T) $1 done, ${#L} recordings" }
H="node hand.mjs"
while kill -0 $1 2>/dev/null; do sleep 1; done; rm -f ATT_DONE
L=(); for g in $(grep -ohE '^[0-9]{6}_mandelbrot[^ ]+' b_man_busy.txt | sed 's/\.gz$//' | sort -u); do L+=(hand/$g.gz); done
(( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_man_busy.txt 2>&1
if (( ${#L} < 3 )) || grep -qE "Uncaught|Error|UNEQUAL|NOT FOUND" b_man_busy.txt; then echo "STOPPED at b_man_busy.txt (the list goes on), $(date +%T)"; else echo "$(date +%T) man_busy done, ${#L} recordings"; fi
# the map only, as the coordinator cut it at 17:30: what a visitor at a computer uses; the Julia set and less motion wait for set 3
go man_map "export SECS=12 READY=6; CHOICES=More $H mandelbrot nothing_only_the_list; FAR=0 $H mandelbrot 'wheel fast,wheel middle,plus and minus by turns'; BUSY=1 FAR=1 $H mandelbrot 'wheel fast,wheel middle,arrow held,plus and minus by turns'; REAL=1 READY=10 BUSY=1 FAR=1 $H mandelbrot 'wheel fast'"
echo "MAP DONE $(date +%T)"
