#!/bin/zsh
# One run on a phone's screen with fingers: ./phone.sh WORLD
cd "${0:A:h}"; python3 ../../tools/slot.py --max 390 -- /bin/zsh -c "PHONE=1 SECS=14 node hand.mjs $1" > ph_$1.txt 2>&1; echo "code $?" >> ph_$1.txt
