#!/bin/zsh
# The builder's suites on the private copy with my five faults in it. Inside one turn of the slot.
P=/private/tmp/claude-501/s/596039168403/scratchpad/toy2copy; cd $P; python3 -m http.server 8813 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!
sleep 1; export BASE=http://127.0.0.1:8813/; cd $P/app_toy2/tests/toy
for s in panel bench touch; do echo "-- $s"; node $s.mjs 2>&1 | grep -v '^pass' | cut -c1-1500; done; kill $SV
