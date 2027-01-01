#!/bin/zsh
cd "${0:A:h}"; python3 ../../../tools/slot.py --first --alone --max 380 -- /bin/zsh -c "node ahead.mjs; node press.mjs" > t2.txt 2>&1
