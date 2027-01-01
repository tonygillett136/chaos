#!/bin/zsh
cd "${0:A:h}"; python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --max 200 -- /bin/zsh -c "node eye.mjs; node save.mjs" > e.txt 2>&1; echo done >> e.txt
/Volumes/SSD1/code/research/chaos/review_board/chaosgame_r5/eng/all.sh
