# World 1, magnets, board, round 4

Page (frozen, will not change under you): http://127.0.0.1:8798/app_r7/index.html
What you saw last time: http://127.0.0.1:8798/app_r3/index.html or app_r4; the standard the other worlds were compared with: http://127.0.0.1:8798/app_r6/index.html
Source: `app_r7/src/worlds/pendulum/` and `app_r7/src/engine/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.
The other worlds in the strip are at different stages: judge only the magnets, and the way from one world to another.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth.

**Two jobs, in this order.**
1. Your last report in `review_board/world1_r3/<your name>.md`: "must change" one by one. MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

**New since then**
- "What's going on here?" top left: an explanation beside the picture, with things to try.
- All words on the screen rewritten. Which sentences sound odd to somebody who knows nothing? Which sound like an advertisement?
- Softer signs round the magnets; the eye steps back a little, by 15% at most, when the magnets are strong; a strip of worlds top right; other files under the hood (shared engine).

**What the builder says**
- "With the magnets at full strength, a sign can be cut at the edge: with two weights, and after a pair when the strength is then raised." At 15%, two weights, 400 starts: at the usual strength none cut at 390x844, 430x932, 740x900, 900x700 and 1280x720, 3 at 360x640 (up to 26 px); at the strongest 151, 135, 25, 50 and 23 in that order, 60 at 360x640, up to 107 px. Raised after two pairs, at rest: 34 px (390), 70 px (900).
- On a phone, with the explanation open, the two offers can lie over the weight at the gold magnet.
- Rows of grains: judged by eye from the close picture before and after; the automatic check does not yet catch its planted fault.
- `hills`: limit raised from 2 to 4 after a result of 2.64; 11 pixels of 3.7 million differ between the faster and the full drawing, by up to 105 levels; cause not known. A count of pixels was added beside it.
- Picture suites passed on a copy without the step back and the new caption. Cost 5.2 ms a picture (high view, 2560x1440), old and new signs alike. Touch faults 52 of 52 caught, not all on one version; step back 15 of 15, 8 of 8 faults. `smoke` 24 and `worlds` 17 passed on the version just before.

Your job is to find what is wrong, not to approve.

Rules: every browser command goes through `python3 tools/slot.py --first --max SECONDS -- cmd` (one run at a time each; timings with `--alone`); launch through `app_r7/tests/ui/lib.mjs`. The queue can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes, no browser outside the queue. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/world1_r4/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

## Added after the freeze
- The show's planted faults: 113 of 113 caught, 110 on the installed files and 3 on a private copy after correcting how they are planted. Whoever runs `app_r7/tests/show/guards.mjs` gets 110 of 113 and three "NOT CAUGHT" lines: the list is out of date there, not the page.
