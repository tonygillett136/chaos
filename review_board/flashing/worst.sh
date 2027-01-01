#!/bin/zsh
# Team 1991's worst cases of the Mandelbrot, on the files of before the mend and on app/ as it is.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --safety --max 390 -- /bin/zsh -c "BEFORE=1 node old.mjs worst; node old.mjs worst" > w_worst.txt 2>&1; echo "code $?" >> w_worst.txt
