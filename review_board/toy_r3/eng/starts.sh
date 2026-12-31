#!/bin/zsh
cd "${0:A:h}"; python3 ../../../tools/slot.py --first --alone --max 300 -- node starts.mjs > t2.txt 2>&1
