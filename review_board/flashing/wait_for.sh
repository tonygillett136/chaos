#!/bin/zsh
# ./wait_for.sh PID FILE: shows FILE when that process has ended
while kill -0 $1 2>/dev/null; do sleep 2; done; cat $2 | cut -c1-230
