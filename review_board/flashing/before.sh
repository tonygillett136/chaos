#!/bin/zsh
# The cases reported on 1 January and Shift Enter held, on my copy of the files from before the mend. First whether the blocks are the true mean of the light; if not, nothing else runs.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py
python3 $S --first --safety --max 390 -- /bin/zsh -c "node means.mjs && node self.mjs | tail -1 && BEFORE=1 node old.mjs drawing && BEFORE=1 node old.mjs lorenz && BEFORE=1 node old.mjs zoomout" > d_before.txt 2>&1; echo "code $?" >> d_before.txt
