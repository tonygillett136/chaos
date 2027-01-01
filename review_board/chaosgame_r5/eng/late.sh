#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --alone --max 300 -- node wound.mjs > w.txt 2>&1; echo done >> w.txt
python3 $S --alone --max 260 -- node bare.mjs 205 > bare.txt 2>&1; echo done >> bare.txt
