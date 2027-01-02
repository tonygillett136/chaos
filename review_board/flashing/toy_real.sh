#!/bin/zsh
# Toy's worst case, Faster in Spirals of three colours, on the browser's own clock, alone: the builder's recorder without its even clock
cd /private/tmp/claude-501/s/596039168403/scratchpad/eng_flash; export PG=/private/tmp/claude-501/s/596039168403/scratchpad/toy/work27/app BASE=http://127.0.0.1:8889/
python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --frozen --alone --max 200 -- env ME=9 JOBS=fast:Ripples TAG=real9 node changes_real.mjs > /Volumes/SSD1/code/research/chaos/review_board/flashing/e_toy_real.txt 2>&1 < /dev/null
echo "$(date +%T) toy_real done, code $?" >> /private/tmp/claude-501/s/596039168403/scratchpad/eng_chain.log
