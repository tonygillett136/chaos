# The referee: Strange Attractors, round 1

**NOT YET.** The mathematics, the band and the tree are sound. Two sentences about the dust are not true when they are shown, the dial is wrong at 3.000, the tree tells its story out of order, and a press off the dust does not do what the words say. These are small repairs.

"Mine" means my own Lorenz integrator (step .001, or .0002 at 350) and my own logistic map, in separate code. "Live" is the real page at 1280 by 720. Dust times are in model units.

## What must change

**1. "Every grain comes to rest." appears while every grain is still moving, and the dust is dropped before it rests.**
- Live: the line is up from 5.0 to 7.4 units. At 5.8, 100% of 8,000 grains read back from the chip were moving faster than 5 units a unit of time, on average 3.0 units from the resting point. At 7.1 it was still 99.8% moving.
- At 9.6, 44% were moving and 13% were over 1 unit away. At 10 the dust falls. Mine agrees: 25 to 31% still moving at 10.
- The picture shows two broad ringed discs, not two points (pictures at 5 and 9.6). Grains are let go over 2.4 units, which spreads one small spiralling lump into a full disc. A stranger will take the disc for the shape. This is the one place where the spread of starts misleads.
- Do: run this rule on until the discs have closed to points, and say the line then. Until then: "Every grain is winding in."

**2. "No two neighbours stay together." is too strong for the moment it is shown.**
- I set 4,000 pairs in each of the five pinches, .011 apart: my estimate of the space between grains for 2 million in an even ball. The line comes 1.6 units before the pinch ends.

| | Still within 5 units (the page's own "parted") | Still within 1 unit |
|---|---|---|
| When the line appears | 19 to 50% | 2 to 11% |
| When the dust falls | 10 to 25% | 1 to 3% |
| Two unrelated points of the butterfly | 6% | .2% |

- It is the only line repeated in every cycle. "Neighbours do not stay together" would be true.

**3. The dial is wrong at 3.000, a place people will choose.** Live: "3.000 comes back every 2 steps." At exactly 3 the rule still settles on one value, 2/3, but very slowly; two steps running are still slightly apart when the page looks. At 3.544 it says 8, and the answer is 4 (the change to 8 is at 3.54409). I compared all 1,501 places on the dial from 2.5 to 4. Only 3.544 differs from my count. At 3.000 my own count was fooled the same way; the answer there comes from the algebra.

**4. The tree tells its story out of order.** Live, both times I opened it, the first pass said "Then four.", "Eight, sixteen, faster and faster.", "Then no pattern holds.", "And suddenly, only three.", and only then, on the second pass, "One answer becomes two." The first fork goes by with no word, because nothing may be said in the first 5 s. Slow the start, or shorten "One dial, turned slowly."

**5. "Your pinch, from where you touched." is untrue off the dust.** Live, the pinch's place in pixels:

| Pressed | Pinch let go at | Apart |
|---|---|---|
| 640, 300 (on the dust) | 635, 298 | 5 |
| 60, 60 | 333, 140 | 284 |
| 1200, 90 | 910, 79 | 290 |
| 100, 600 | 345, 339 | 358 |
| 1220, 560 | 725, 174 | 628 |

Say "from the nearest strand" when it is far, or do nothing there.

## Sentences that hold

- **"They should part inside the shaded band."** The band is 5.4 to 11.5 units. Mine, 8,000 pairs from all over the butterfly: 91.2% inside, 2.9% before, 5.9% after. The first 200 pairs a visitor would get, in the page's own order: 90.5%. So "One in ten does" is right too. The opening pair is chosen, and parts at 9.9.
- **"The dust has found one loop."** Said at 3.0. Mine: grains then lie 1.0 unit from the loop on average and 3.8 at most, on a loop 100 wide and 148 high. One round takes .388.
- **"It is torn over both wings."** At 3 units, 41 to 59% are on the right, in all five pinches.
- **"3.500 comes back every 4 steps."** True. It has settled after 7 steps from the page's own start.
- **"No repeat in 64 steps"** is true at all 390 places where it is said. Three of them do repeat, after 72, 80 and 88 steps, so the careful wording is right.
- **"Parted after 18 steps."** Mine gives 18 at 3.9 from the same start.

## The tree's depth

- I read the sand back live and compared it with my own map from another start, 200,000 answers a column, over the 213 columns above 3.6. **96.2%** of the sand lies in the right cell in the right amount. The builder says 97.8%, against a run from the page's own start.
- Height follows density in the right order (rank agreement .94) but not in proportion. It flattens: anything over about six times a column's mean depth stands within 5% of full height. No words claim more, so nobody is misled.

## Enlarged grains

At 350 the cord is drawn roughly 3 units thick, judged by eye from the picture, and the dust is about 2 units across when the line is shown. That does not mislead about the shape. The spread of starts there only fills the loop evenly along its length.

## Wishes

- The loop at 350 is drawn 4.7 times smaller than the butterfly's scale, so the two look the same size. The real loop is about twice as wide. A few words would do.
- Near a fork, a value takes long to do what the line says: about 41 s at 3.450 and 57 s at 3.010.
- "Almost the same" at Two or Four: the values close up and nothing is said. That is the best contrast on the page.
- "Both lines stay." By the code, they are drawn away after 16 s. I did not watch that happen.

## Not checked

The sound, frame rate, phones, Rössler and the other later rules, links, undo, lost devices, and "Two still points" with a visitor's own pinch. The .94 and 96.2% come from one reading, early in the second pass. Scripts and pictures are in `/private/tmp/claude-501/s/596039168403/scratchpad/att1/`, which is temporary.
