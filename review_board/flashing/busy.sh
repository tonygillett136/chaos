#!/bin/zsh
# Is a count of the engineer's running on app/ at this minute? Says "running: ..." (and ends with 1) or "free" (0). A ticket that only waits in the line has loaded nothing yet and does not count.
r=$(ps -axo etime=,command= | grep -E "^ *[0-9:]+ node (more|show|hand|lor|old)\.mjs" | head -1)
if [ -n "$r" ]; then echo "running: $r"; exit 1; fi; echo free
