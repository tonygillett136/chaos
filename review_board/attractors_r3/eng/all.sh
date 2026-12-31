#!/bin/zsh
# One run at a time, ahead of the queue as the lead allows for this world.
cd "${0:A:h}"; S=/Volumes/SSD1/code/research/chaos/tools/slot.py; N=/private/tmp/claude-501/s/596039168403/scratchpad/near_att3; mkdir -p $N; T=../../../app_att3/tests/attractors
turn(){ out=$1; al=$2; shift 2; python3 $S --first ${=al} --max 390 -- /bin/zsh -c "$*" > $out 2>&1; echo done >> $out }
turn t1.txt "--alone" "node minute.mjs big opening,crown,typed,drag,back,again,back2,same,enter"
turn t2.txt "--alone" "node ../../chaosgame_r1/eng/cost.mjs big opening; node $T/cost.mjs; node $T/near.mjs $N/s base; PAGE=app_att2 node $T/near.mjs $N/s base; node $T/near.mjs $N/s base"
turn t4.txt "--alone" "node $T/crown-cost.mjs"
turn t3.txt "--alone" "node $T/answers.mjs; node typed.mjs; node minute.mjs phone opening,crown,back,same"
turn g.txt "" "node $T/finger.mjs; node $T/finger.mjs jolt | tail -4; node $T/finger.mjs lost | tail -4"
turn a.txt "" "node lost.mjs"
turn b.txt "" "node memory.mjs left; node memory.mjs held; node hidden.mjs; node slow.mjs sharp"
turn c.txt "" "node film.mjs desk; node film.mjs phone"
