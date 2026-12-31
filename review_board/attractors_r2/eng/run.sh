#!/bin/zsh
# run.sh OUT -- [--alone] script args ; script args ...   each through the slot
cd "${0:A:h}"; out=$1; shift; al=""; [[ $1 == --alone ]] && { al="--alone"; shift }
: > $out
for a in "$@"; do echo "== $a" >> $out; python3 /Volumes/SSD1/code/research/chaos/tools/slot.py ${al:+$al} --max ${MAX:-230} -- node ${=a} >> $out 2>&1; done; echo done >> $out
