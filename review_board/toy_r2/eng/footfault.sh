#!/bin/zsh
D="${0:A:h}"; cd /private/tmp/claude-501/s/596039168403/scratchpad/toy2copy; python3 -m http.server 8813 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; cd $D; node footfault.mjs; kill $SV
