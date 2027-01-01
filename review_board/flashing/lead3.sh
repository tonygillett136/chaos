#!/bin/zsh
# World 1 after its small mend, with the dark sheet mixed in, 150 s; then the panels, calm, held keys and the 1991 screens as before
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --safety --max 385 -- /bin/zsh -c "COPY=app EVEN=1 GIVEUP=300 node show.mjs pendulum 150" > s_w1_after.txt 2>&1; echo "code $?" >> s_w1_after.txt
