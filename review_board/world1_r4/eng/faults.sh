#!/bin/zsh
# The page's own suites on the copy with my nine faults in at once (served on 8813). faults.sh 1|2
P=/private/tmp/claude-501/s/596039168403/scratchpad/r7copy; O=/private/tmp/claude-501/s/596039168403/scratchpad/r7out; mkdir -p $O; cd $P; python3 -m http.server 8813 --bind 127.0.0.1 >/dev/null 2>&1 & SV=$!; sleep 1; cd $P/app_r7/tests/whole
r(){ echo "== $*"; node "$@" 2>&1 | grep -v '^ok' | cut -c1-260 }
case $1 in 1) r meets.mjs; r smoke.mjs $O; r explain.mjs 1280;; 2) r worlds.mjs $O; r wonder.mjs; r clumsy.mjs;; esac
kill $SV
