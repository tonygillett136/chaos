#!/bin/zsh
# 1 January, 16:20: Mandelbrot's two fingers first; then Attractors as soon as it is installed (file ATT_GO beside this one); then the rest of Mandelbrot. ./tony4.sh PID of the ticket man_deeppinch
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad; T=../../app/src/worlds; # b_files.txt: the sums from before, made by tony2.sh at 15:22
go(){ out=b_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do for d in hand/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done
 (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND|no buttons of this kind" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi
 shasum -c b_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Toy or Mandelbrot"; echo "$(date +%T) $1 done, ${#L} recordings" }
H="node hand.mjs"
while kill -0 $1 2>/dev/null; do sleep 1; done
L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' b_man_deeppinch.txt | sed 's/\.gz$//' | sort -u); do L+=(hand/$g.gz); done
(( ${#L} )) || { echo "STOPPED at b_man_deeppinch.txt, no recording, $(date +%T)"; exit 1; }
{ for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_man_deeppinch.txt 2>&1
if grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND" b_man_deeppinch.txt; then echo "STOPPED at b_man_deeppinch.txt, $(date +%T)"; exit 1; fi
echo "$(date +%T) man_deeppinch done, ${#L} recordings"
att(){ [[ -e ATT_GO && ! -e ATT_DONE ]] || return 0; touch ATT_DONE; /bin/zsh ./att_list.sh }
go man_spread "export SPREAD=8 SECS=16; REAL=1 READY=19 FAR=0 $H mandelbrot 'inwards fast,outwards fast'; FAR=0 $H mandelbrot 'inwards ordinary,outwards ordinary'; REAL=1 READY=19 FAR=6 $H mandelbrot 'outwards fast'; FAR=6 $H mandelbrot 'outwards ordinary'"
go man_juliapinch "export SECS=20 JULIA=1 FAR=0; $H mandelbrot pinch; REAL=1 READY=19 $H mandelbrot 'pinch fast'"
att; go man_deepwheel "SECS=20 FAR=14 $H mandelbrot wheel"
att; go man_wheel "SECS=20 FAR=0,6 $H mandelbrot 'wheel,arrow held'"
att; go man_turns "export SECS=20; FAR=0,6,14 $H mandelbrot 'plus and minus by turns'; FAR=0 $H mandelbrot 'arrows by turns'"
att; go man_juliawheel "SECS=20 JULIA=1 FAR=0 $H mandelbrot wheel"
att; go man_showme "export SECS=15 CHOICES=ask; $H mandelbrot; JULIA=1 $H mandelbrot"
att; echo "ALL DONE $(date +%T)"
