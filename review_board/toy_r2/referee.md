# Toy Universes, round 2: the referee

**NOT YET, by a little.** The bed that died and the loose verdicts of last time are gone. What is left is four small untruths about what is on the screen, all cheap to mend.

How I looked: the page's own stage and model run on the processor at 60 frames a second, with my own counts beside the page's. **I never saw this version in a browser.** My two picture runs were taken out of the queue at the coordinator's request, because the first minute is being replaced.

## My list of last time

1. **Eat kills the bed: MENDED.** All 19 named rules, each chosen at 4, 20 and 45 s of the show, still moved 90 s later. The fewest changing cells were Life's (1.5% in a second), then Swimmers' (2.1%). "Everything has stopped moving" was never said.
2. **"Almost no difference": MENDED for spirals, MENDED BUT for swimmers.** No verdict now, only a time and a share. For spirals, all 44 shares agreed with my count to within half a point, and "both versions look the same everywhere" was only said when nothing differed. For swimmers the share is too high: point 1 below.
3. **"Everything would die": MENDED.** The line is gone. "At high values only small waves survive" is true: crowding turned from 0 to 2, 2.5, 3, 4, 5 and 6 at five moments each left small waves alive after 100 s in every case.
4. **A ring that is not there: MENDED BUT.** It is now rarely said, and mostly true, but not always: point 2 below.
5. **"sharp" backwards: MENDED.** Delay .015, .02, .04 gives .150, .134, .094 cells a step, as the help says. Threshold and wave width also do what their help says.
6. **"Alone" while two swam: MENDED.** The line is gone.
7. **"1 cells", and small shares raised to 1: MENDED.** "less than 1%" was seen.

## What must change now

1. **The share is too high for swimmers.** 19 of 25 figures were more than 2 points above my count, the worst 99% for 79.5%; others were 86% for 75%, and 92% for 80.5%. Cause, read in `apart()` in `stage.js`: a cell that differs faintly counts as different even when it is too faint to count as part of the pattern. Count both sums over the same cells.
2. **What is said after a press is sometimes false.** 330 presses at random places and times on the first show:
   - "You started a new wave, which spreads out as a ring." was said 28 times. In 5 of them the press had changed almost nothing (0, 0, 0, 1 and 4 active cells different from the same bed without the press). The test takes a gap closed in by other waves for a ring.
   - "Your wave died out." was said 29 times. In 12 of them 33 to 107 active cells were still there that would not have been without the press. The test only looks within 9 cells of the press, and in the 120 steps it waits a wave goes 16.
   - Compare with the bed without the press, or say nothing.
3. **"Active cells" counts resting ones.** NLUKY: the page's count is 32,215, but only 5,773 cells are active; the other 26,442 are resting, by the page's own help ("How many steps a cell rests after it has been active"). In Eat no kind of cell is at rest, and the count leaves out one kind of the nine. Say "cells not at rest" for the rules that have a rest, count only the active ones, or show nothing for Eat.
4. **Hodge, Increment: "each cell ... at every step" is not so.** With the page's Hodge numbers 68% of cells do that in a step; 15% are at rest, 9% drop back from the top and 8% are stopped at the top. In DETAILS only 18% do. Better: "How fast cells climb. Higher values reach the top sooner."

## What holds

- Captions of both spiral minutes: the first cut adds two spirals (10 to 12), the second adds four in the first minute (12 to 16) and two in the second (12 to 14), and they stay to the end.
- Mazes: under the cut, filled cells fall from about 62% to 16%, and are back to 55 to 66% within a second. "Grows back over the gap" is true.
- "Both halves can survive": 19 of 20 cuts from front to back, up to 2 cells off the middle, left one more small wave after 20 s, and the page said so in just those 19.
- A press among swimmers added one in 24 of 24; in 5 of those one was gone within 20 s. "One may disappear" is fair.
- Range: 12, 18 and 26 give sizes of about 25, 70 and mostly 90 to 170 cells.
- The 1991 rules suite, run again by me: 14 of 14. The model files are the same as those I checked with my own version last time.

## Words that still sound odd or machine-written

- "swimmers" and "small waves" are the same thing under two names. Choose one.
- "If you cut one from front to back" and "You added another one. If two of them meet" do not say one what. "You added another small wave."
- "This change takes effect gradually." Better: "The pattern will change slowly, over about a minute."
- "The highest level a cell can reach": nobody has said what a level is.
- Tube: the number is called Eating and its help is about hiding; "out", "alarm" and "calm" are never explained.
- "Random (1991)" beside "Random patches" tells a visitor nothing.
- "The sand behind then has to rest" is stiff. "The sand behind it then rests for a while."

## Wishes

- 273 of the 330 presses were answered with no words, though the picture's label promises a new wave.
- "You cut a wave. Watch what the two ends do." came in 3 of 23 random cuts where at most one active cell was cut, only the sand behind the wave.
- "Both halves have grown to full size" comes a little early: halves are about 45 to 69 cells then, a full one about 70.
- Range at 9 or less, threshold at .15 or more, delay at .06 and wave width at .4 end in an empty bed. The page offers a new pattern, but the help could say so.

## Not checked

- The picture itself: whether the captions fit what is seen at their moment, whether the mazes look square, how the panel and its small pictures look. The two picture runs were withdrawn.
- The sound and chip suites, and the long, sharp, lost and jump parts of the guard. Not repeated after the change of words, by the builder or by me.
- The claims suite: I started it once outside the queue by mistake. It was cut off at 110 s before its first check, so it says nothing. It may have slowed other people's timings between about 10:21 and 10:23.
- Phone, links, undo, speed of drawing.

## Added afterwards: one push on every cell

My own program (Barkley's rule written again in C, 64 bits), not the page's. Eight beds of my own (2 to 48 spiral ends), six random moments each, so 48 trials for each size of push. Then 5,000 steps. "Still" means no cell above .1.

| Push | Came to rest | Fewest active cells afterwards, as a share of before (middle trial) | Active at once after the push |
|---|---|---|---|
| .02 to .12 | 0 of 48 | .93 to .95 | 25 to 29% |
| .20 | 0 | .85 | 38% |
| .30 | 0 | .66 | 58% |
| .32 | 0 | .45 | 61% |
| .34 | 0 | .02 | 64% |
| .35 | 15 | under .01 | 66% |
| .36 | 27 | 0 | 67% |
| .38 to .97 | 48 of 48 at each of nine sizes | 0 | 69 to 100% |
| 1 | 0: every cell sticks at the top | | 100% |

- The builder's limits are confirmed. I also find rest at .8, .9 and .97, beyond the .7 the builder names.
- What comes back at .32 and .34 is seldom the same pattern: at .34 between a third and ten times as many spiral ends as before.
- **The wave sent 60 steps after stillness does not always cross unbroken.** A straight wave over the full height, at a random place, after pushes of .38, .5 and .7: clean in 139 of 144. In 5 it broke, and in 3 of those it was still going 3,000 steps later. After 90 steps, 144 of 144 were clean. Wait 90.
- **"A light push on all the sand stops almost every wave": not fair.** Up to .3 at least two thirds of the activity goes on in the middle trial, and up to .12 almost nothing changes. It is only so in a narrow band about .34, which is no light push: it sets off nearly two thirds of the sand at once.
- **"A strong shock can stop them": fair**, and says less than was found, so long as the push stays below 1. Better as a pair: "A light push on all the sand changes little. A strong one sets off most of it at once, and then every wave is gone."
