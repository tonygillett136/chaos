#!/bin/zsh
# run_all.sh [name-prefix]   Runs scenarios (4 at a time). Needs CHAOS_WORK and CHAOS_CHROME, see setup.sh.
cd ${0:A:h}; mkdir -p logs
ls scenarios/${1:-}*.txt | xargs -P ${JOBS:-4} -I{} sh -c 'n=$(basename {} .txt); node chaos.mjs {} > logs/$n.log 2>&1'
grep -l "ERR\|failed\|TIMEOUT\|unknown" logs/${1:-}*.log
