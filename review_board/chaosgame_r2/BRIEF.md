# The Chaos Game, board, round 2

Page (frozen, will not change under you): http://127.0.0.1:8798/app_cg2/chaosgame.html
What you saw last time: http://127.0.0.1:8798/app_cg1/chaosgame.html
Source: `app_cg2/src/worlds/chaosgame/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/chaosgame_r1/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: every suite passes on this folder (hand 18, referee 53, chip 8, bench 28, guard 25, clumsy 8 with two seeds); 22 of 22 planted faults are noticed; no late frame in live runs at 2560x1440, the near eye included; cost alone on the chip 7.6 to 9.4 ms with the show's own eye and up to 12.8 near, against 9 for release; a hidden tab sends no sound at all. Of the 25 musts of round 1 the builder counts 17 done, 2 partly, 6 later, none disputed (worlds/chaosgame/DESIGN.md). Known and coming, no need to report again: after the first minute nothing new happens by itself (a second minute, in which the fern's own grains become other plants, is being tested; stills in app/tests/chaosgame/stills/first_change.png and second_minute.png, opinions welcome but apart from the verdict); walking into a leaf; adding rules; stamps; a slow pause under the 1991 plants. Nobody has heard the sound.

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_cg2/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/chaosgame_r2/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.
