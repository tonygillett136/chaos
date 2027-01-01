#!/bin/zsh
# first what is still missing of the presses every .5 s and the same with "calm" on, then the held keys
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
./more2.sh
python3 $S --first --safety --max 390 -- node more.mjs held forgeries mandelbrot attractors > r_more_held1.txt 2>&1; echo "code $?" >> r_more_held1.txt
python3 $S --first --safety --max 390 -- node more.mjs held chaosgame pendulum > r_more_held2.txt 2>&1; echo "code $?" >> r_more_held2.txt
