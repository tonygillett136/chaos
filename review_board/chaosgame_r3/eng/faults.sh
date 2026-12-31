#!/bin/zsh
# The builder's suites on a private copy with my ten faults in it. faults.sh suite ...
P=/private/tmp/claude-501/s/596039168403/scratchpad/cg3copy/app_cg3; export SRC=$P/src/worlds/chaosgame PAGE=app_cg3; cd $P/tests/chaosgame
for s in "$@"; do echo "-- $s"; node --preserve-symlinks ${=s} 2>&1 | grep -v '^ok' | cut -c1-420; done
