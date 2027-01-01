#!/bin/zsh
cd "${0:A:h}"; python3 /Volumes/SSD1/code/research/chaos/tools/slot.py --first --max 300 -- node flash.mjs > flash.txt 2>&1; echo done >> flash.txt
