#!/bin/zsh
# Toy's highest case as it came about: wheel fast, wheel middle, then fast drawing close up. Even clock (does the 15.6 % come again?), then the real one.
cd "${0:A:h}"; while kill -0 $1 2>/dev/null; do sleep 2; done
python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; export SECS=20; node hand.mjs toy 'wheel fast,wheel middle,drag fast'; REAL=1 READY=13 node hand.mjs toy 'wheel fast,wheel middle,drag fast'" > real_toy2.txt 2>&1; echo "code $?" >> real_toy2.txt; grep -E "sent|differ from the one|ms from|code|Error" real_toy2.txt | cut -c1-170
