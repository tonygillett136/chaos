#!/bin/zsh
cd "${0:A:h}"; python3 ../../../tools/slot.py --first --alone --max 200 -- node leafcost.mjs > t3.txt 2>&1
