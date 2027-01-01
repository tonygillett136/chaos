#!/bin/zsh
# In the order asked for: the two panels pressed slowly in five worlds, the Toy show after its mend, the panels with a key held; then the rest of the 1991 recount.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --safety --max 380 -- /bin/zsh -c "EVEN=1 node show.mjs toy 110" > s_toy_after.txt 2>&1; echo "code $?" >> s_toy_after.txt
./moretest.sh held
./final2.sh
