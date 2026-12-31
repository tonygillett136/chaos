#!/bin/zsh
# The builder's harness on four of its own faults (can it fail?), then its suites with my nine in at once (private copy, port 8813).
export PAGE=app_for1; P=/private/tmp/claude-501/s/596039168403/scratchpad/for1copy; H=${0:A:h}; O=$H/faults.txt; : > $O; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; T=/Volumes/SSD1/code/research/chaos/app_for1/tests/forgeries; U=/private/tmp/claude-501/s/596039168403/scratchpad/for1out; mkdir -p $U
cd $P; python3 -m http.server 8813 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1
echo "== its own" >> $O; python3 $S --max 390 -- node $T/planted.mjs loss_forgets,wrong_words,deaf_less,dead_undo >> $O 2>&1
cd $P/app_for1/tests/forgeries; r(){ echo "== nine new | $1 $2" >> $O; ONLY=$2 python3 $S --max 390 -- node $1.mjs ${=3} 2>&1 | grep -v '^ok' | cut -c1-300 >> $O }
r hard lost; r hard sound; r bench views,undo,link,drop1 $U; r bench rough,shore,time,phone,calm $U; r touch "" $U; r clumsy "" "3 1"; kill $SV; echo done >> $O
