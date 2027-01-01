#!/bin/zsh
# WHAT: slow or held
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --safety --max 390 -- node more.mjs $1 attractors forgeries pendulum chaosgame mandelbrot > r_more_$1.txt 2>&1; echo "code $?" >> r_more_$1.txt
