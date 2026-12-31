#!/bin/zsh
# run_some.sh name name ...   Runs the named scenarios, $JOBS (default 4) at a time.
cd ${0:A:h}; mkdir -p logs
print -l $@ | xargs -P ${JOBS:-4} -I{} sh -c 'node chaos.mjs scenarios/{}.txt > logs/{}.log 2>&1'
