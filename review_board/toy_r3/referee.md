# Toy Universes, round 3: the referee

**PASS.** All four of my points are mended, and I found no false sentence and no false number in the first minute, in the replies to a visitor, or in the parts of the explanation I could compute.

Page: app_toy3. Two runs on the page at 1280x720 (the show from the start for 100 s; nine of the explanation's "Show me" buttons). The rest is counted on the processor, with the page's own rule and stage but with my own control: a copy of the sand taken just before each press or cut and run on without it.
Pictures and scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/toy3/` (`o.jpg`, `x.jpg`, `rules.png`, `rules2.png`, `o.log`, `x.log`, `cu*.log`, `pr*.log`, `sh*.log`, `halves.log`, `r91.mjs`, `r92.mjs`).

## My points of round 2

1. **The share for small waves was too high. MENDED.** 40 sentences of the form "After 28 seconds, 53% of the pattern is different", after 16 cuts: my own count lies between .2 below and 5.1 above the page's, 2.1 above on average. The two of us draw the line between raised and flat a little differently, and I would not ask for more.
2. **"You started a new wave" and "Your wave died out" were sometimes false. MENDED.** 180 presses at random places and times:
   - "You started a new wave, which spreads out as a ring": 76 times. Each time 630 to 1,096 patches were raised that were not raised without the press, and they lay in a ring round it.
   - "Your wave died out": 7 times. Each time not one patch differed from the control.
   - "Your press changed the waves that were already there": 97 times. Something did differ each time, though in 9 of them it was ten patches or fewer out of 51,984. True, but nobody could see it.
3. **"Active cells" counted resting ones. MENDED** (read in the code): only cells that are on are counted for NLUKY, cells above 0 for Hodge, worms that are out for Tube, and Eat gives no count.
4. **The help on Hodge's Increment. MENDED.** "How fast cells climb. Higher values reach the top sooner." From one drop to the next I count 8.7 steps at 5, 10.5 at 4, 14.6 at 3 and 22.0 at 2.

## New: does "You cut a wave" count rightly?

Yes. 80 random strokes, loose ends counted by me with and without the cut:
- Said 26 times. In all 26 there were more loose ends with the cut at 60 steps. In 23 there were still more at 350 steps; in the other three the new ends had met and gone by then, which the sentence does not deny.
- "That did not cut the wave" came 5 times, and each time the ends were equal.

"Both halves have survived": said for 19 of 20 cuts from front to back. In the one left out, a half had died.

## New: the captions of the first minute

Each compared with a count of loose ends and raised sand at its moment, and seen in a picture:

| caption | count |
|---|---|
| "both ends curl up" | 0 loose ends before the cut, 2 after |
| "More cuts make more spirals" | 4 at 18 s, 10 by 23 s |
| "stops almost every wave, but not all" | raised sand falls from 53% to .3% |
| "The few pieces that survive grow into even more spirals" | 10 ends before the push, 16 to 20 after |
| "A strong shock can stop them" | the hard push comes at 46 s, while the line is up; no end is left |
| "All the sand has rested, so a new wave can cross it unbroken" | raised sand 0.0% for three seconds; the new wave has no loose end to the end of the act |

## New: the explanation

Computed by me, and true:
- Hodge: "more than twice as long" at increment 2 (22.0 against 8.7 steps). Curling waves are there after 96 steps, which is twelve seconds.
- Eat: large spirals after 1,200 steps, which is half a minute. With Deterministic at 1, "within thirty steps every cell was being eaten at every step": from 20 random starts, 28 or 30 steps each time. The return after nine steps I tried on two starts: true.
- NLUKY: on only while exactly two neighbours are on, then seven steps of rest; the numbers of the maze and of the Game of Life are right.
- Tube: an alarmed worm counts as out for two more steps and hides for four. With Alarm at 2 the pattern stays fine after 600 steps.
- The equation in the text is the one the code runs, and the four numbers for spirals and the two for small waves agree with it.

The nine buttons I pressed show what their texts say. I did not press "Watch the small waves swim", "Watch Hodge begin", "Watch the spirals form" and "Watch the patches grow".

## What must change now

Nothing.

## Wishes

- **"Cut a small wave from front to back"** (`x.jpg`, top right): the page says "there are two small waves instead of one", but five seconds later only one is in the picture. Let the eye stay back until both are in sight.
- "Your press changed the waves that were already there" might be kept back when fewer than about thirty patches differ (21 of the 97).
- "After 8 seconds, 1% of the pattern is different" is counted from the cut. Somebody who pressed "Show me" has waited about 13 seconds. "Eight seconds after the cut, ..." would settle it.
- The Hodge article is offered as further reading for Eat, NLUKY and Tube. The text says so honestly, but under NLUKY something on the Game of Life would serve better.

## Not checked

Phone, touch, sound, timings, old stories run again, links and Undo (for the engineer). The third act beyond its first caption was not watched live. The push of chosen strength was not run again: its help text agrees with my table of round 2. The history was checked against sources, not anew this round.
