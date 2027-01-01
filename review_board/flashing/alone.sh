#!/bin/zsh
# One real-clock case with the chip to itself, at 2560x1440, density 2 (coordinator, 1 January, 18:55): ./alone.sh NAME "command with node hand.mjs or show.mjs"; not with --safety. The log says at which sizes the page drew.
cd "${0:A:h}"; . ./rd.sh; out=g_$1.txt; python3 ../../tools/slot.py --first --alone --max ${MAX:-200} -- /bin/zsh -c "set -e; [[ -f FINE_ON ]] && export FINE=1 || export FINE=0; export BIG=1 REAL=1 ALONE=1; $2" > $out 2>&1; c=$?; echo "code $c" >> $out; rd $out g_read_$1.txt "alone $1"
