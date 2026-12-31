# The Mandelbrot Sets, board, round 2

Page (frozen, will not change under you): http://127.0.0.1:8798/app_man2/mandelbrot.html
What you saw last time: http://127.0.0.1:8798/app_man1/mandelbrot.html
Source: `app_man2/src/worlds/mandelbrot/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/mandelbrot_r1/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. The builder's claims are below, not checked by anyone else.

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_man2/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/mandelbrot_r2/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

`--first` is allowed for this review: `python3 tools/slot.py --first --max SECONDS -- cmd`, one run at a time each.

## What the builder says about this copy

**What to look at.** Leave the opening alone until it comes round again. Then press several times in a row, use the wheel or pinch, and open "Two Julia sets".

**What changed since app_man1**
- Blank screens: the fall slows down or waits when its sand is late. In the test runs no frame of the opening was bare ground, even with the chip kept busy.
- Flashes: the largest step between two frames is 3.7 of 255; with the same script it was 150 on app_man1. (The script ended before the last pool changes back to the first; a separate suite covers that change.)
- Black before the top: 0.23 s on a desktop, 0.49 s at phone size.
- By hand: wheel, pinch and Undo work, Julia sets can be entered, "Keep this" saves a picture.
- Dust is drawn as crumbs on dark grey ground. Size and spacing of the crumbs are ours, not mathematics.
- Black means "never runs away" or "not decided".
- Words: every sentence on the screen has been rewritten. Which ones sound odd to somebody who knows nothing? Which sound like an advertisement?

**Claims not checked by anyone else**
- All suites passed before the install, apart from two waiting times in the suite for long calculations: over their limit while the chip was shared, passed when run again.
- The 80 installed files are byte for byte the tested ones.
- Late frames at 2560x1440: 1 of 6,359 in the whole opening with the chip to itself. By turns with app_man1: second fall 13 / 0, third fall 30 / 0.
- Grey ground: no measurable cost per frame (3.53 / 3.64 ms).
- Console of the installed page: empty over 130 s, untouched, at 1280x720. The opening ran through all its parts, reached "Your turn" at 98 s and began again at 112 s.
- 49 planted faults: 49 named by a check, 0 stopped, 0 missed (17:08).

**Waits after typing a place** (500 iterations / 5,000 / 5,000 at load 11): Seahorse Valley 1.4 / 4.7 / 6.4 s; Spiral 1.5 / 2.6 / 2.1; Elephant Valley 1.0 / 1.3 / 1.4; the black neck at -0.75: not measured / 6.5 / 10.9. The neck at 200,000 iterations 7.6 s, or 14.2 s with a busy chip. The old picture stays meanwhile and a sentence appears after 1.5 s; after a link or Go back the screen is dark instead.

**Known limits**
- The whole opening on a quiet machine at 2560x1440 is still to be run.
- A shared chip costs smoothness: in one such run 419 of 5,938 frames were late, and the opening had not finished after 106 s.
- The start of the last dive is the sharpest seam: 1.33 against our limit of 1.35.
- While moving, up to 1.71% of the land grains on the worst sheet are drawn black too early; laid again at rest.
- Depth: at 1e-14 the model has confirmed land against black, not yet the colours.
- After a press the shape can still sit small in the view, and some landings are blue on blue.
- The sound has been measured, not judged by ear.
- "What's going on here?" and "Show me" follow right after this copy.

**Do not type high iteration counts for a Julia set in app_man1 when comparing.** That copy does the picture in one job, which can hold up the whole computer.

**Added 16:57, after the copy went out** (found by the builder and the referee; mended in the next set, no need to spend turns on them):
- Both Julia sets are cut off at the sides on windows of medium width (1024x768, 900x700, 740x900; by calculation in this copy, seen at 900 and 740 in the next set before its mend).
- Places on the needle and its tips (-2, i, -1.62) go wholly black close in.
- Some very slow places stay black because the page gives up a grain after 5,000 leaps.
- A typed value can be lost if the next is entered before the picture has arrived.
