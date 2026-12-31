# The referee: Strange Attractors, round 2

**NOT YET.** The mathematics is sound and well worded. All five of my old points are met, one at a cost. Two new faults stand in the way: dust that hangs frozen in the air, and a number box that does not take what is typed. Both look like small repairs.

"Mine" means my own Lorenz integrators (Taylor series of order 24; RK4 at step .001) and my own logistic map. "Live" is the frozen page at 1280 by 720, five runs.

## The list of last time

1. **"Every grain comes to rest."** MENDED. It now says "Every grain is winding in.", then "Nearly every grain is at rest." Checked in the model, not live. Mine, 3,000 grains from the page's own pinch: when the second line is due (16.0 units), 99% lie within .06 of a still point. The dust falls at 21.5 units, when 99% lie within .007.
2. **"No two neighbours stay together."** MENDED. It now says "Most neighbours have parted." Mine, 5,000 pairs .011 apart in each of the five pinches: 73 to 82% are more than 5 units apart when the line appears, and never under 69% while it may show. I did not see this line live.
3. **The dial at 3.000 and 3.544.** MENDED. Live, both say "is still settling, very slowly." At all 1,501 places from 2.5 to 4, no count disagrees with mine; 23 places say "still settling". I also tried 20 typed values, from 0 to 4 and beside the splits. None gives a wrong count.
4. **The tree out of order.** MENDED. Live, the first pass says two, four, "eight, sixteen", no pattern, three.
5. **"Your pinch, from where you touched."** MENDED BUT. The pinch is now put under the finger: live, half a second after a press, it was 0 to 30 px away. It then waits about 4 s while the eye moves, so it lets go somewhere else on the screen. From a press at 1220, 560 it let go at about 694, 536, which is 530 px off; from 640, 300 it was 130 px off; the two high corners were 35 and 52 px off. Hold the eye until the pinch is seen, or shorten the wait.

## What must change now

**1. Dust freezes in the air when "One number" is opened just after a press.**
- Live: a press on the dust, "One number" 1.2 s later, then 330. Of 60,000 grains read back from the chip, 31,219 were still the old pinch. Their heights hardly changed between 330, 250 and 28.
- They hang as a thick curl under the loop while the page says "The storm has calmed into one loop." Seen in two runs; it stayed to the end of the sweep (picture `crown_12.png`). Without a press beforehand, no old grains were left.
- Cause, by the code and not tested: in `show.js` this tree sets `go: 1` on every frame, where the other sand pictures use `Math.max(1, f.go)`. Old grains let go over 2.3 s, so those due after 1 s never do. If so, it also happens when the button is pressed in the seconds after any pinch falls by itself.

**2. The number box loses what is typed.**
- **During the sweep** (about 36 s) the moving dial writes over the box on every frame, even while it has the cursor. Typed key by key at 150 ms a key, 250, 146.88 and 300 were all lost. Filled in one stroke and entered, five of seven tries were lost, some with "That is not a number."
- **At rest**, a click puts the cursor inside the old number and does not select it. With 100 in the box, clicking and typing 229.6 gave "229.6100". The next two tries also went wrong; one read "2154.729.61", "That is not a number."
- Stop the sweep when the box is entered, and select the old number on a click. The builder's number suite passes, so it needs a real click and real keys.

**3. "A storm: no repeat in 24 tops." is said where there are only two heights.** From 229.56 to 229.63. Live at 229.61, with the sand showing two lines. Mine at 229.60: 40 of 40 starts repeat at two heights. When all seven of the page's starts are still unsettled after 80 units, none is given longer. I compared all 30,201 places of the dial, at .01 steps. Eight more single places make the same mistake: 99.53, 142.79, 146.88, 147.16, 147.17, 178.69, 215.51, 215.52. Give a storm the longer time too, at least beside a known split.

**4. "For a moment, the storm repeats itself." leaves before the moment comes.** Live, it stands while the dial goes from 62 to 102. The sand lands .87 s later, so it is then at about 91. The first clean gap wider than one column is at 92 to 93, and the next at 99.5 to 101. Up to there the sand holds only three gaps, each one column wide (64.6, 69.8, 82.0). Say it from 92.

## Sentences and pictures that hold

- **The butterfly's own tree.** I counted all 640 columns again from my own starts: 96.8% overlap on average. The worst columns (193.4, 313.2, 140.5) are ones the builder settled for longer than I did.
- **The tale of the sweep.** "Only a few heights", "Now only two", "eight heights", "Then four", "Then two": each is true of the sand by the time it can be read.
- **The dial's sentences.** Of the 30,201 places, 74 differ from my count: 16 are the storms of point 3, 17 are storms that some of my starts leave, and the rest lie beside splits or slow windows or are the rare end near 327. At the places near 313.5 to 313.9 and at 154.54 that I ran for longer, the page was right and my first count was too short.
- **The words from 320 up.** "Nearly every grain finds one loop." holds. "The storm has calmed into one loop." waits until 329: mine at 329, 329.5 and 330, 400 starts each, all in the loop. "Near 327 about two starts in a hundred never join the loop." agrees with my 18 in 1,000.
- **The open question at 325.05.** It is a real, rare, chaotic end, not slow settling. 7 of my 1,000 starts stay in it, the same 7 after 1,500 and after 4,000 units, exponent about .4. So there is more than one such window. "Nearly every" still covers it.
- **The dotted forecast.** Mine, 20,000 pairs .1 apart from all over the butterfly: 87.7% part inside the stretch. In the page's own order, using its own integrator: 88.7%, and 91.9% and 89.2% for the two closer gaps. So "One pair in ten" is fair. The opening pair parts at 3.95 by mine, and live it parted on the dots 7.7 s after the press. "3.0 times as long" is right.

## Wishes

- The dots are hard to find once the lines run over them (`pair2_6.png`). If the button is pressed while the eye is close in, "They should part on the dotted stretch." comes while the dust still hides them.
- "The simplest rule that does the same" is a little wide. Both split and storm, but the butterfly's dial runs the other way, and the last joining near 313 is not a split run backwards. "The simplest rule that splits like this" would be safe.

## Not checked

The sound, speed, phones, undo and links, lost devices, the other rules under More, the pair's third gap live, and "Almost the same" at One value. Whether the frozen dust follows a pinch that falls by itself. Scripts and pictures are in `/private/tmp/claude-501/s/596039168403/scratchpad/att2/`, which is temporary.
