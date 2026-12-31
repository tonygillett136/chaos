# Fractal Forgeries, board, round 2

Page (frozen, will not change under you): http://127.0.0.1:8798/app_for2/forgeries.html
**The same world inside the whole page, with "What's going on here?" and the strip of worlds** (added 18:38; the page above shows neither): http://127.0.0.1:8798/app_for2/index.html#forgeries.
What you saw last time: http://127.0.0.1:8798/app_for1/forgeries.html
Source: `app_for2/src/worlds/forgeries/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/forgeries_r1/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: installed files: views 15 of 15, opens 4 of 4, both pages open with an empty console. The other suites passed before the clouds' code was taken out and were not run again. 58 planted faults: 30 named by a check, 2 stopped (not counted as caught), 26 still to run

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_for2/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/forgeries_r2/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

`--first` is allowed for this review: `python3 tools/slot.py --first --max SECONDS -- cmd`, one run at a time each.

## What the builder says about this copy

**What to look at.** Rain carves valleys. Two drops placed side by side end in different rivers, and the same sand becomes a ball with a sea. From 67 s the rain falls twice more: once with one drop missing, then with other drops.

**Choices**
- Clouds are missing, though the 1991 program had them. Ours read as snow after two tries. The 1991 screen keeps its own.
- After the rain the land dries slowly and is not dug further. That is a choice, not physics.
- Long shadows end more softly than a real lamp would make them.

**Hidden rain.** The storms of the second act are worked out of sight from 27.1 to 65.5 s. At 41 s a picture takes 10.47 ms on the chip against 8.60 in app_for1; at 25 s 10.61 against 10.54. The rule "not dearer than the last copy" was waived by the lead at 41 s, because the dearest moment of the show does not rise and nobody should wait at 67 s. On a slower chip the show waits: with one step a picture instead of four the land stood still for 27 s with its rivers running, while the line already said "The same rain falls again, but with one drop missing." On our chip that lasts about 1 s. A second wait follows before the last rain.

**Known faults and limits**
- After Pause, thin patches of water still come and go for about 3 s (app_for1 too). Mended in the next set.
- Roughness stops at 2.50 for now.
- The worst second of the rain (13.9 ms at 2560x1440, app_for1) was not measured again. The aim for the release is 9.
- "What's going on here?" and "Show me" follow right after this copy, and so do roughness to 3.00 and "Move one hill".

**Failed checks explained since the last round:** "rougher sand": the check read too early. "Back to the sand": the Pause fault above. "2253 turns": disturbed run, 13 of 13 in the repeat. Both mended checks have been seen to fail on purpose.

**The engineer** did not report in round 1: judge this copy as if for the first time.
**Words:** all text on the screen was rewritten since round 1. Say which sentences sound odd to somebody who knows nothing, and which begin like an advertisement.
