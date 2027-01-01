#!/bin/zsh
# Called by tony4.sh between two Mandelbrot tickets when ATT_GO is there. ATT_GO holds what to count, one a line: busy, attractors, toy. Attractors always first. Afterwards it can be asked for again.
cd "${0:A:h}"; q=$(cat ATT_GO); rm -f ATT_GO
# busy: Mandelbrot's two fingers deep in Seahorse Valley, before any world that has come in
if [[ $q == *busy* ]]; then R=/private/tmp/claude-501/s/596039168403/scratchpad; out=b_man_busy.txt
 python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "export BUSY=1 SPREAD=8 SECS=16 REAL=1 READY=10 FAR=1; node hand.mjs mandelbrot 'pinch fast,inwards fast,outwards fast'" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_mandelbrot[^ ]+' $out | sed 's/\.gz$//' | sort -u); do L+=(hand/$g.gz); done; (( ${#L} )) && { for g in $L; do echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > b_read_man_busy.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|Error|NOT FOUND|UNEQUAL" $out; then echo "STOPPED at $out (the list goes on), $(date +%T)"; else echo "$(date +%T) man_busy done, ${#L} recordings"; fi; fi
[[ $q == *attractors* ]] && /bin/zsh ./attractors_list.sh
[[ -e ATT_GO && $(cat ATT_GO) == *attractors* && $q != *attractors* ]] && { rm -f ATT_GO; /bin/zsh ./attractors_list.sh; }
[[ $q == *toy* ]] && /bin/zsh ./toy5_list.sh 1
rm -f ATT_DONE
