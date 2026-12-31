# Strange Attractors, board, round 3

Page (frozen, will not change under you): http://127.0.0.1:8798/app_att3/attractors.html
What you saw last time: http://127.0.0.1:8798/app_att2/attractors.html
Source: `app_att3/src/worlds/attractors/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/attractors_r2/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: all suites pass on the installed page (touch 33, typed 24, combos 5, words 9, page 6, left 7, opens 6, slices 3), some of them run again after the shared code changed. NOT run again since that change (words, another world's panel, prepare.js): all timings, the finger, freezing 10/10 and the live runs, so the engineer should time this copy afresh. Live before it: 4,441 frames at 2560x1440, none late. Your own figures of round 2 stand corrected: 163 s at 2560x1440 (9,781 frames), 94 s at phone size (5,640), none late. Faults of app_att2 that nobody reported, mended: the same note repeated while a hand smoothed the sand; presses refused at extreme numbers (35 of 200 in the model) and a finger that caught the cloud in 0 of 15 tries there; the sand did not obey a link opened from the tree. Dial: longest gap 16.8 ms (app_att2 150). MEASURES WE CHANGED, judge them too: after a pinch the eye might first move .12 a frame, then .147, and two phone places read .151 and .155 and failed; the rule is now about jolts, at most .0393 on the desktop and .0325 on the phone, the largest in motions of app_att2 that had passed (the page's own largest .0282). A pinch may leave the finger for .4 s only within 60 px of the edge or 15% of the width; at 60 px on the desktop only 14% of the cloud was in sight for .13 s. OVER BUDGET: the dive costs 9.9 to 10.0 ms at its dearest moment against 9 (app_att2 10.0 to 10.2, by turns on a quiet machine). All words are new (design/WORDS.md; old and new in worlds/attractors/WORDS.md): judge them as a visitor would, and say which still sound odd or machine-written. A panel What's going on here? and Show me buttons come after this round (text in worlds/attractors/explain.js, not on the page): no need to report them missing. Nobody has heard the sound

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_att3/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/attractors_r3/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

## Added 31 December, 12:05: two faults the builder has found since the freeze

Both are in app_att3, found with a stand-in and not yet seen on the screen, and mended in the next set. Count them as faults of this copy; no need to look for their cause.
1. "Try a tiny change" straight after "Coming to rest", "Single loop" or another rho: for .3 to 1 time unit the two grains fly under the old number, so they part at the wrong time and the dotted forecast is wrong. At rho 28 it is right.
2. Move the rho slider, go back to 3D, choose Butterfly, press "Change one number" again: the brass line stays where it was and nothing sweeps.
