#!/bin/zsh
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --alone --max 260 -- node age.mjs chaosgame 205 60 > g1.txt 2>&1; echo done >> g1.txt
python3 $S --first --alone --max 260 -- node age.mjs attractors 205 > g2.txt 2>&1; echo done >> g2.txt
python3 $S --first --max 200 -- node first.mjs > a2.txt 2>&1; echo done >> a2.txt
python3 $S --first --max 300 -- node flash.mjs > flash.txt 2>&1; echo done >> flash.txt
