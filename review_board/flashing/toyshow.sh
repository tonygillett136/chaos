#!/bin/zsh
cd "${0:A:h}"; python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --safety --max 380 -- /bin/zsh -c "EVEN=1 node show.mjs toy 110" > s_toy_even.txt 2>&1; echo "code $?" >> s_toy_even.txt
