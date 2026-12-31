#!/bin/zsh
# faults.sh: the builder's harness on last round's eleven, then every suite with my seven new ones in at once (private copy, port 8812)
export PAGE=app_cg2; P=/private/tmp/claude-501/s/596039168403/scratchpad/cg2copy; H=${0:A:h}; O=$H/faults.txt; : > $O; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
cd $P; python3 -m http.server 8812 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; T=/Volumes/SSD1/code/research/chaos/app_cg2/tests/chaosgame
echo "== last round's eleven" >> $O; python3 $S --max 390 -- node $T/planted.mjs never_softer throw_elsewhere faster_dead wheel_dead even_dead one_sound wrong_plant undo_twin buffers_leak words_wrong link_no_throws >> $O 2>&1
cd $P/app_cg2; for t in hand guard bench "clumsy 3 14" referee; do echo "== seven new | $t" >> $O; a=(${=t}); python3 $S --max 390 -- node tests/chaosgame/$a[1].mjs $a[2,-1] 2>&1 | grep -v '^ok' | cut -c1-300 >> $O; done; kill $SV; echo done >> $O
