#!/bin/zsh
# The suites with my nine faults in at once. faults.sh PART
export PAGE=app_for2 SRC=/private/tmp/claude-501/s/596039168403/scratchpad/for2src; T=/Volumes/SSD1/code/research/chaos/app_for2/tests/forgeries; U=/private/tmp/claude-501/s/596039168403/scratchpad/for2out; mkdir -p $U
r(){ n=$1; shift; echo "== $n $*"; node $T/$n.mjs "$@" 2>&1 | cut -c1-260 }
case $1 in
 1) r bench $U views,undo,link,drop1,time,room; r touch;;
 2) r bench $U fields,taken,second,shore,own,quiet,calm; ONLY=lost r hard; ONLY=sound r hard; r away;;
 3) r clumsy; r whole; r live;;
esac
