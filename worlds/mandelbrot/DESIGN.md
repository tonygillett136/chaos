# The Mandelbrot Sets: groundwork (30 December 2026)

[M] measured by a test here; [S] sourced in `research/`; [E] estimated; [J] judgement. Nothing below has run on a graphics chip or been seen by a stranger. Sheets to look at: `evidence/`.

**The wonder, in one sentence:** *fall far enough into the shore and the whole shape is waiting there, dressed in the country you fell through.*

The plan's line, "it bends, until you cross the edge", suits the touch but is weak for the opening, where nobody sees an edge crossed. The sentence above is what the falls show. Three copies have the same black pool as the big set (98.9, 99.0 and 99.5% agreement) but 74, 90 and 82% of the ground round them lies within a twentieth of their size from the set, against 7% round the big one. See `evidence/four_shores.png`.

## The first minute

Two falls of 28 s from `model/falls.js`, steepest at about one doubling a second, turning slowly so the copy lands upright. Tenfold every 3 to 4 s in the middle, about 14 million times in all.

| Time | What happens | What proves it [M] | Words |
|---|---|---|---|
| 0 s | Along the shore: black glass below, carved ground above, two shores closing | width 0.62; never faster than 0.35 widths a second sideways | |
| 6 s | Between the two shores, rows of surf | width 0.025 | |
| 12 to 14 s | Spirals in threes | drawn, and looked at | |
| 18 s | The ground repeats on both sides of one point | twofold 0.93; beside it 0.25 | |
| 21 s | Four arms, and a black speck between them | fourfold 0.74, beside it 0.10; pool a twentieth of the view at 20.8 s | |
| 24 s | The speck has a shape | pool a quarter of the view at 23.7 s | The whole shape again. |
| 28 s | At rest beside it, upright | period 61, size 8.4e-9, proven; its heart is the big heart to 0.03% of its size | |
| 31 s | The big set's outline laid over the pool: it fits, and the shore does not | 98.9% against 74 and 7% | Same pool. Another shore. |
| 35 s | Second fall, `elephants` | period 58, size 1.9e-8 | |
| 63 s | Another copy, another shore | the copies' shores agree with correlation 0.39 at most | Your turn. |

**Weak moment:** 8 to 12 s of the first fall is mostly bare ground (18% shore at the least). Move the path nearer one shore, or let the look carry it.
**My advice:** make the second fall `lightning` (period 29, branches and no spirals). It has no valley of spirals, but the two copies then contrast more. Both are ready.

**The best surprise.** Each time half of the remaining way (in powers of ten) is covered, the arms double: two with a quarter left, four with an eighth left, in all three falls. Counting arms tells you how near the copy is. Known to explorers of the set, I believe from memory; no search was made. Eightfold is faint (about 0.3) and not claimed.

## The touch

- **Press anywhere: go there.** The place under the finger stays under it to 1e-7 of a width at any depth [M].
- **Two markers, two orbits, two Julia sets.** One piece, or dust. Decided by proof wherever we say so: algebra for the heart and disc, exact return (-2, i), a cycle proven with bounded error, or leaving proven with bounded error. Over 1,500 random places 2 stayed open after 2,000 steps, and those are labelled "not decided".
- **Almost the same moves c, and c is the rule.** Look closer must say: "You did not move a grain. You changed the law a little." Inside the set a nudge of 0.01 from (-0.12, 0.74) moves the grains of the Julia set by 0.005 (middle) and the two orbits never part. From 0.249 it crosses the cusp and one piece becomes dust.
- **Find the edge** answered from 150 of 150 random places, both ends proven, 12 ms each. It finds the smallest *it can*, in eight directions; from outside it also gives a proven least distance.
- **Pi at the pinch.** Marker at -3/4 + e i: steps times e gives 3.3, 3.15, 3.143, 3.1417. The error is about e itself (0.35 to 1.41 times), so ten times nearer buys one figure. At the cusp it is about the square root of the distance.

## The must-haves

| Must | State |
|---|---|
| Exact c, readable and typed (the gate) | Places are decimal text, to 120 places; 4,000 typed places and 500 links came back figure for figure |
| Typed centre, width, steps | Same; widths 1e-60 to 8, steps 10 to 200,000 or chosen from the width |
| The five 1991 types by name, 3 fills, 6 slices, 21 built-in pictures, 51 files | In `rules91.js`, for 1991 mode. 27,802 of 27,816 sampled dots match the running program's opening picture. 19 of its 21 pictures match in 98% of dots or more |

Two of those 21 (ANT 22, Cubic SPIRAL) do not match, because in 1991 the arithmetic ran out: ANT 22 redone in 28-bit whole numbers matches 2,048 of 2,050 dots, in 64-bit 1,462. For SPIRAL the same cause is inferred. `research/01` gives the picture 463 lines; the screen shows 459.

**Doors.** *Attractors:* c = r(2-r)/4 is exact, step for step (1,200 exact comparisons), and the period above equals the period below at all 348 places tried. *Chaos Game:* two square roots and a coin land on the Julia set, but fill it badly: for the rabbit a million grains reach 78% of the cells it surely crosses. `julia.fill` uses the same two roots without going back over crowded ground and reaches 96% with 19,000. Show the coin, then finish with this, and say so.

## Depth: where each arithmetic stops being true [M]

Against BigInt with bits to spare: 960 dots at 16 places, seven easy (hundreds of steps), nine hard (up to 23,000).

| Arithmetic | True down to a width of |
|---|---|
| 32-bit, plain | not even 1e-5 |
| 64-bit, plain | 6e-7 in the test, 1e-10 in a longer run; most dots wrong at 4e-15 |
| 32-bit from one exact orbit | 1e-22, every dot; 1e-28, 19 in 20; 1e-33, 5 in 6; nothing below 1e-38 |
| The same with a power of two carried beside each number | 1e-59 at easy places; at hard ones 5 in 6 |
| 64-bit from one exact orbit | every dot at every depth tried, to 1e-59 (and one place at 2e-80) |

So the **honest floor**: the graphics chip alone to 1e-28; to 1e-60 with powers, where up to one dot in ten near the finest shore may be wrong at hard places, and look closer says so; the processor puts those right when the view is still. Links stop at 1e-60. The opening needs only 1e-8, where 32-bit was right in 2,700 of 2,700 dots. "Right" allows half a dot of a 1440-line picture. All 32-bit figures are `Math.fround` with small numbers flushed, not a real chip.

## What the graphics chip must do [E unless marked]

- **Orbit:** a copy's own centre is the reference, and closes after its period: 61 points, 488 bytes. Free places need up to 140,000 points (1.1 MB) at 1e-60.
- **Pictures:** one ahead of the camera per doubling, 2560 by 1440, four 16-bit numbers a dot (count, distance, uphill x and y): 29 MB each, three held, 88 MB.
- **Work [M]:** mean steps a dot are about 500 at the start, 100 to 200 in the valley, 1,000 to 1,170 at the end. At the bench's 54 billion steps a second [S] and twice that for the derivative, the end costs about 160 ms a picture, spread over at least a second: 16% of the chip, 2 to 3 ms a frame. Test heart and disc first; the glass is otherwise the dearest part.
- **Relief:** height depends on distance divided by view width, so the bank never runs out. Leave at |z| = 1000, not 2: bands then join to 1e-6 where they jumped 40% [M]. In open ground the uphill direction is true to 0.7 degrees for 95% of dots [M]. Within three dots of the shore it is noise: average it, as the bed already does.

## What could fail

1. **Stripes and shimmer.** Rings round the spirals are drifting stripes; the board has flagged this. Not tested: it needs rendered frames.
2. **As sand it may turn to grit.** By the end three quarters of the ground is shore. The lit bed has never drawn it.
3. **Beauty was judged by me from flat pictures**, from 48 drawn out of 402 proven copies.

## Decisions (phase 2, step 1, 30 December 2026)
- **The first still is the end of `lightning`**, 8.6 copy-widths across, turned by -.3. `three` and `elephants` were drawn the same way and looked lumpy beside it.
- **Three of world 1's pigments, one pass, no cycling**: ultramarine inland, vermilion, then chalk-gold at the water. The colour is the step count; one colour to a grain, one grain in ten left bare.
- **The land stands .08 above the glass from its very first grain.** Height from distance alone left the shore level with the water, because fine threads keep the distance near nothing there. So the wall's height is ours; where it stands is the set's edge, to about a grain.
- **The lamp's reflection is placed, not derived.** The light falls from 14 degrees; at this camera its true reflection would miss the pool. It is put where it reads.
- **Camera about 45 degrees down.** Lower ones (15 to 25 degrees) lost the shape of the set and smeared the grains on the slopes.
- **Copies smaller than a few grains are dimples, not glass**, in this view.

### Step 2, the fall (replaces the wall, camera and lamp lines above)
- **Nested sheets, each half as wide as the last.** A grain's size on the screen picks its sheet; grown grains give way one at a time. No whole sheet changes at once. Heights are worked out each frame from stored distances.
- **The shore slumps**: its height comes from the distance to the glass, not to the set. Glass needs company of eight grains in 25, so smaller copies are not pools.
- **Colour borders move with depth** (sampled along each fall, `bands.js`), one pass, no cycling. Each grain takes its colour from a neighbour, so borders scatter.
- **Shutter open for .85 of a sixtieth.** Without it the sand moves farther than a grain each frame and boils.
- **World 1's lamp**: 14 degrees, turn 132, fall-off .6, ambient .5. Its reflection is small, sharp, broken once, and still placed by hand.
- **The camera sinks over the last 8 s**, from about 45 to about 30 degrees down.

### Step 3, the minute, the touch, almost the same (replaces the reflection, camera-sinks and `bands.js` lines above)
- **Ripples follow the levels of the potential**, so every plain shows which way the shore lies. They split as you fall and keep one size on the screen.
- **No lamp in the glass.** What it shows is the lit wall and, in `almost the same`, the balls.
- **Two falls.** `spirals` opens on the whole set, passes three spirals and lands on a copy 638 million times smaller, framed as the opening was. It sinks into the pool until all is black; `five` begins in the black heart of the big set. The join is a change of place hidden by the black, not one continuous fall.
- **Colour borders are sampled when a path is made**, from the 64-bit count, so a pressed path has them too.
- **Frames are joined**, each dot of ground followed to where it moved. The sand is drawn at .8 of the screen's size each way and the joining fills it in.
- **What gives way on slower machines: that share, 1 to .67.** Twinkle did not change over that range. Nothing chooses it by itself yet.
- **A press searches for a true copy near the finger**, 4 ms a frame, while the fall goes on. The new path starts in the present view exactly, at the present speed; camera and colours cross over in two seconds. In the glass, the nearest shore is taken.
- **Almost the same**: -.737+.109i (proven in the heart) and -.755+.117i (leaves after 26 steps). Chosen for room on both sides, so each ball stands plainly on its own ground. Both Julia sets are counted grain by grain; near the middle the open sand of the two is blended, which is ours, not mathematics.
- **Sound**: a tone that sinks for ever, an octave for every four times narrower, and sand running with the speed. Not yet heard by anyone.
- **Pan with the width.** The goal closes in as the view's width to the power 1.35, and each sheet is centred .9 octaves on, or the view slides off its sheets. `tests/mandelbrot/cover.mjs` checks whole paths and 216 presses. A goal more than .85 of a view away is reached through the dark.
- **Heights fall back** to the nearest sheet that covers a place whole. They once looked only one sheet back, and sand appeared in the pool.

### Steps 4 and 5, the endless fall and the bench (replaces "Two falls" and the share line above)
- **One fall, never cut.** The whole shape holds still for its line, then: 640 million times down to a copy; 3 s; over its shore to a copy inside it; 3 s; and again, to 170 million trillion. The width there is 4e-20; the chip's numbers are trusted to 1e-22. Then into the black pool, and up out of the first one. The only change of picture is made while all is black. It is about 100 s, and begins again if nobody presses.
- **Leaps.** Many steps are taken at once where they are nearly linear (`model/leaps.js`). Without them the inside of a copy of a copy cannot be laid in time. Checked against the count without them.
- **Two short cuts for black.** Well inside a copy's own heart or disc nothing is counted (`heart.mjs`). While the view moves, a grain that costs 4,000 leaps is taken for black: at most 1.7 in 100 of the grains that leave on the worst sheet measured (sheet 56, third leg, view 1e-16 wide; the referee's count, 14 of 824), all within a grain of a rim. An earlier note here said under 1 in 100, which was wrong. `referee.mjs` holds the sheets of the third leg to 2 in 100. Typed places use neither the cap nor fewer steps.
- **Laying is paced by cost**, 6 ms a frame, reckoned from 192 grains of each sheet.
- **Relief where all is shore**: there distance says nothing, so the land climbs with the count.
- **Ripples die away on wide plains.**
- **What gives way on slower machines**: the size the sand is drawn at (.8, .67, .55, .45), and the laying with it. `gauge.js` judges by the gaps between frames, and puts the size back if it does not help.
- **Phones** (short side under 600): 1,216 grains a side, not 1,824, on the same bed; two dots to a point at most; the eye higher.
- **Memory**: count and distance to a grain, sixteen bits for its colour, heights at one point to four grains.
- **Steel is the first, brass the second**, as in world 1, but satin: a mirror over black glass looked like a bubble.
- **A typed place is the end of a fall from the whole set**, so Up climbs out of it. Its text is kept as typed. Steps are raised until under 1 grain in 100 leaves late.
- **While `One rule` is open a press puts c there** instead of falling.
- **1991's cubic pictures open on a 1991 screen**, in its colours; the quadratic ones are laid in sand at its places and steps.
- **Less motion**: the same fall as still pictures, the lamp going down between them; a press goes straight there.


### After the board's first look (31 December 2026)
Results of the suites are in the report, not here. What was decided, and why:
- **Why pressed copies came out bare or black.** Two causes. A moving view capped each grain at 4,000 leaps and called dearer ones black; and sand that was not laid in time showed as bare ground. Now the fall is held back when its next sheet is not ready, the coarser sheet stays until the finer one is laid, and at rest every hasty sheet is laid again without the cap.
- **A press lands in about 12 s.** A copy that would need more than about 10 s of laying is passed over for a cheaper one along the shore. If no copy is near, the press goes 100, 30, 10 or 3 times closer, whichever first has land and cheap sand, down to 1e-22. The opening keeps its own pace.
- **Words that name a shape wait until the shape can be seen.**
- **Walls are of grains**, cells placed by depth, so the cliffs look dug and not drawn. The grain is ours; the line of the cliff is the set's edge.
- **Dust is drawn as crumbs.** The real dust is finer than any screen, and a thin line of rim made it look whole. The crumbs mark where the count is high; their size and spacing are ours. The words are "One holds. One is dust."
- **The balls leave footprints**: a dent in sand, a small heap of pale grains on the black, the oldest fading after thirty.
- **On a phone the two Julia sets stand one above the other.**
- **Wheel, pinch, + and −** move about the place under the pointer. The page itself never grows. Into solid black the wheel stops and says so.
- **Set beside set** shows the pair that *Find the edge* found. A link to two sets opens two.
- **Julia sets can be entered**: wheel, or centre and width typed, to 1e-3 wide.
- **Undo draws steps again. Keep this** saves the picture and the place.
- **"Periodic" is kept for cycles that come back to nought.** For c = i: "it lands on a cycle of 2 after 2 steps"; for c = -2, "of 1 after 2 steps".
- **Chosen for the journey from the map to a Julia set**: c = 0.349371783438970306190262315387152282645301 + 0.512074445978292255902631775906779405288539i, four arms.
- **Sheets on the way to a dear place have a cap of their own**, a third more than 98 in 100 of their sampled land grains need. Without it the black pool a fall passes over was counted to the end, and a press did not land in 45 s. At rest they are laid again with no cap.

Asked for by the lead, to be done once the first board's list is green:
- Wheel and pinch: as the view closes on black, slide towards the nearest shore, so that about a tenth of the screen at least is coast; held straight for the middle of a pool, stop while coast still shows.
- The resting frame after a press: choose it so that the shape fills more of the view.
- The deep check compares the count, or its colour band, at the sampled dots with the model, and not only land or black, so that the shapes at 1e-14 are confirmed too.
- Colours at a landing: red and cream always sit where the threads are, relative to the counts in view there, so that no landing is blue on blue (as the third at 820,430 was). They must not jump during the fall while that settles. (12.5 s once in twelve landings: accepted.)
- **The brake lets go when a path has no finer sheet to come.** For some hours it did not, and the opening stopped for good in the dive at the end of its third leg (found by `whole.mjs`).
- **Laying goes easier, down to six tenths, when there is time in hand.** Seven of eight late frames lay together, all on the dearest rows of one sheet that was not wanted yet.

## Before app_man2, and after it
**The freeze waits for:** the comparison by turns (present page against the mended copy, with a stretch where nothing is laid as the measure of outside load); the seam at the start of the last dive, three runs and its film frame; the engine's `prepare.js`; bare ground and all suites on the final copy; the new words (`design/WORDS.md`, list in `WORDS.md` here).

**Not met at the freeze, and said so in the brief:** no late frame in the whole opening at 2560x1440. The Mac is in use by day. It is run once, late in the evening, on a quiet machine, after the freeze.

- **The dive starts from where the landing left the view.** The way there had closed to within .56% of the view's width, and the dive began at the exact goal: one frame hopped sideways. What is left is carried over and fades.
- **Each sheet has its own limit of leaps while the view moves**, 1.75 times what 98 in 100 of its land grains need, from 2,000 to 4,000. A strip of rows takes as long as its longest grain, however few the rows: that explains 86% of the measured time, the average grain 39%. Land drawn black too early, worst sheet, in the 64-bit model: 1.71%, before .89%; the notes promise 2%.
- **A pause is silent** within half a second (`tests/mandelbrot/hush.mjs`). The tone had a floor.
- **Bare ground is counted in every frame** (`tests/mandelbrot/through.mjs`), through the dive and the change to the first pool.
- **Every word stands in `words.js`.**
- **Black says one thing: these numbers never run away.** The ground of a dust set is dark grey sand. It turns grey only when it is proven that c is outside; undecided stays black (`ground.mjs`; the page without grey fails it).
- **High counts, measured on an M4 [M].** One Julia set, eight rows a job: 1 ms at 5,000, 19 at 200,000. The map's jobs do not grow with the count, for no grain may cost over 5,000 leaps, not even at rest. So 200,000 stays the most a visitor can type.
- **Jobs of about 8 ms.** A Julia set over 500 iterations comes first with 500, then in strips behind it. The map's jobs are sized from the dearest row, corrected by what the last ones took. Cut too small they made the black neck at -0.75 take 19 s; now 6.5 s at 5,000 and 7.6 s at 200,000 when only these two parts were run (processor load 16 to 18), and 10.9 and 14.2 s in the whole suite with the chip shared (load 11). No late frame in either [M].
- **A chip that is too slow** (one Julia strip over 120 ms, or two map jobs running) gives the count up, shows a picture with fewer and says so.
- **A point that comes back to exactly where it was goes round for ever**, so a Julia set's black is not counted to the end: 0 of 3.3 million values differ, for six c.
- **The page's own reckoning can stop it too.** What a sheet will cost took 280 ms at 200,000, for it counted its samples to the end; now 7.
- **The last picture stands** while a typed place is worked out, and after 1.5 s a sentence says why. After a link, or Go back, it is dark.
- **One Undo** brings back the place left by Restart, Two Julia sets, Compare, a Julia set or a 1991 picture (`undo.mjs`).
- **The field "size of the change" shows the distance of the two markers**, and both numbers over the sets have the same decimals. With the panel open the camera steps back, so that both sets are whole.
- **A check of fit names the buttons it must see** (`labels.mjs`), and `opens.mjs` builds the page and presses every button without a browser, in a second.

**The panel (`explain.js`) and "Show me" are not in app_man2.** The panel follows right after the freeze as its own small set, checked at five sizes; "Show me" after that. The brief says so in one line.

After the freeze also: a rough picture first, sharpened while it is looked at.

## After app_man2
- **A leap whose slopes overflow is not allowed** (`CARRY` in `model/leaps.js`). At -2, i and -1.62 (from 1e-8 wide) its reach was not a number, so it was always taken and the whole picture came out black. `needle.mjs` holds these places to a plain 160-bit count; app_man2 passes 4 of its 12.
- **Counts near Seahorse Valley, in 32 bits as the chip counts [M, model only]**: 5 to 11 in 100 dots are more than one iteration off, from 1e-4 to 1e-12 wide. The dots that are off by .01 or more in log2 all lie within about a hundredth of a grain of the set, and for 6 to 16 of 2,000 the count does not occur within a grain of the spot. Stricter leaps would not help: without any leaps the 32-bit rounding alone gives as many. Not mended.
- **"Find pi" shows the neck and counts in the caption**, for only one sheet of paper is open at a time. The product has as many decimals as the distance.
- **The check of "Find pi" was changed after the lead had seen the picture and passed it.** It first asked for 20 to 85 in 100 black, and the picture had 93.5 (1280) and 89.5 (390). Two spikes of sand that meet at the ball are the neck, so it now asks for sand above and below the ball, 2 in 100 of the free part each.
- **A number typed soon after another was lost**: the page took the other two from the picture still on the screen. It now goes by the place asked for (`undo.mjs`).
- **The first act on the page is to be "Visit Seahorse Valley"** (and "Compare two Julia sets"), once the engine can put one at the top. Not "Find pi": it needs words explained further down the page.
- **To do, in the next set: false black at 5,000 leaps.** At -1.25 + .0003i, 1e-6 wide, 200,000 iterations, 47.8 in 100 dots run away and the page shows none; at -0.75 + .0003i 11.8 in 100 (model). Grains given up are to be carried on in short jobs, the page saying so, and saying how many are undecided if it stops. All of it would take an estimated 72 and 113 s on the chip, so first look for a quicker proof that a grain stays.
- **A pillar of sand in the black of a small copy, after Undo (seen by the rival in app_man2).** The finest sheet of a typed, linked or undone place asked for a few more steps than its orbit had. A grain that had followed the orbit to its end started again there in 32 bits, with seven figures, and in a very deep copy that threw it out. Model: a copy 7.9e-15 in size, 150 of 486 grains inside ran away in 32 bits, none in 64. Mended twice over: the orbit is as long as the finest sheet asks (`FINER` in `way.js`), and a grain that reaches an open end away from nought counts as "not run away so far" (`lost` in `model/leaps.js`, the same in `wgsl.js`). The test of whether the steps are enough still judges by its old number, for with the longer one it stopped too early at a copy of period 998. Near the rival's place, two presses are enough (model): a copy 7.4e-13 in size has 55 of 271 wrong and one 1.4e-14 in size 157 of 418; mended 0 and 1. `pillar.mjs` holds the place on the chip. Not measured: how much land a press with no small copy to show gives up this way (400,000 steps asked, an orbit of at most 60,000).

### app_man3, after the panel (board, round 2), in the lead's order
**The stop at 93 s (engineer, round 2), mended in app_man3:** when the last pool gave way to the whole set, nothing was drawn until all the new sheets were laid. Now the dark picture is drawn on, the sheets are laid a frame's share at a time, and the place where the way out begins is looked for ahead. Test without a browser: `EVERY=1 node opens.mjs` (old files: 7 frames without a picture; new: 0). The whole opening alone on the chip still has to confirm it.

**For the set after app_man3 (engineer, round 2, lead):** at most two pictures in flight, and a gauge that judges by the time to done, as Forgeries has it (ask a27d512b508c11989). With 5 ms of other work in every picture 266 of 7,268 are late today.

**The 1991 screen of team 1991 is in `app/` since 21:02 on 31 Dec**, as a set of its own (15 files). The same files are in the app_man3 copy.

**The search for the smaller discs could hold the page up (found 31 Dec, 21:11, mended in app_man3; never in `app/`):** Newton's way to a cycle threw a place far out, and followed from there its number of digits doubled with every step. One place in the small copy took 57 s in the model and ended in "Maximum BigInt size exceeded"; the whole set 60 s and the same error; the seahorse valley 5 s. A place beyond 2^20 is now given up. `discs.mjs` has a check for it (450 places, longest 46 ms; with the old file it fails). For the set after: one search in the deep view still takes about 100 ms at rest, and could go into a worker or be cut into shares.

**The picture shook while a panel was open (Tony, 31 Dec; cause found by the lead's measurement):** once the eye had gone fully aside, `aside` went one step back and one forward again in every other frame, and the whole picture with it, by about a dot at 2560. Mended with `Math.max(to, ...)`; `opens.mjs` holds the eye to 1e-6 over 60 frames, with the page and with More open. My model said that the eye was at rest after 0.57 s because I had written the easing anew, as I took it to be meant, instead of running the page's own line.

**First for the set after app_man3 (lead, 1 Jan):** lay a sheet again in smaller pieces, as the disc search is now cut. At the deep place (-0.7436439 + 0.1318259i, 1e-5 wide) the longest wait for the chip during it was 22.5 ms, measured alone on the chip from handing over to done; that is more than one frame, and a slower computer will show it.

**For the set after app_man3 (1 Jan):** one late frame (33 ms) in the third dive of the opening, about 21 s on its path and 82.3 s by the clock, on the installed page and on the app_man3 copy alike. The work on the path of the rise starts there (`s > path.seconds - 7` in `travel`); that this is the cause is not tested.

**For the set after app_man3 (lead, 31 Dec):** at notches 6 to 8 of the wheel the grains are coarse for a moment, before the finer sheet is there.

**app_man3 goes in with black (lead, 31 Dec, 21:55).** What the page could not decide is black, and the page says "is shown in black". The grey sand comes as a set of its own afterwards. Why: at the neck it left a step in the ground, and the mend changes the ground at rest everywhere, so nine places would have had to run again while all else waited. The notes on the grey below are for the brief of that later set.
- *The step at the neck, explained:* each undecided grain had been given a made-up count, and that put it at the top of the slope, .045 above the counted sand beside it. The straight edge lay where the time to count had run out. First mend (height from the sheet that knows the place): the long blade was gone on the chip, a step of .039 stayed where no sheet knows. Second mend: undecided ground goes on from the counted ground beside it, by means over 2, 4, 8 ... points of where a count stands on the slope. In the model the greatest step falls from .046 to .007 (limit .009); **not yet seen on the chip**.
- *Colour check at the neck, changed again:* "colour or lightness" failed on the good picture as well as on the planted fault. It now asks: where the count says blue, is the sand blue?
- *Speed (in app_man3):* from 63 to 71 s of the opening the fall goes up to 1.5 times as fast, eased over 2.5 s at each end; about 1.9 s are saved. Captions and sound go by the place on the path, not by the clock.
- *The glass mirrors no ball at all (in app_man3).*
- *Four planted faults had lost their line in the code* and would have been served as the sound page. `tests/mandelbrot/aims.mjs` now checks that every fault finds its line once.

- *A false sentence (mended in app_man3; app_man2 and the page installed on 31 Dec have it):* going to the place one is already at, by pressing the same 1991 picture twice or typing -0.60 where -0.6 stands, was answered with "Please type a number from -4 to 4", and nothing else happened. The page took "nothing changed" for "not allowed". And what was said about a wrong number stayed up to 5 s after the old, right one was typed again. `opens.mjs` checks both; the page before fails both.

**For the set after app_man3: the ball comes down (lead, 31 Dec, 22:25).** At every landing it touches the ground at its point, its shadow meets it there, it rests a moment, then hops on: on sand it stands on the sand, over black on the glass. Pause may catch it in the air. Today it never lands: the underside stays .30 (one ball) and .10 (two balls) over the glass, and with the lamp at 14 degrees the shadow lies far off.
- *How:* only the chip knows how high the ground is, so it must be told where the hop starts and ends, and draw the arc over the line between those two heights. Taking the height under the ball at each moment, as the marker does, would make it jump by .3 at every bank.
- *Open:* a landing within one ball's radius of a bank puts the ball partly into the bank; and a low, short hop may cut through a narrow spit. Both to be looked at in strips first.
- *Two balls started from almost the same c:* they never share a set. Each lies in its own, steel left and brass right, and both land on the same beat. Reckoned over 3,947 pairs of c between .001 and .3 apart: at a landing their middles are 12.9 ball widths apart in the middle case on a wide screen, 2.6 at the nearest; one above the other on a phone 8.9, and .9 at the nearest, once a set is being left. So landing does not make them harder to tell apart. The rest must be equally long for both, or the beat, by which one sees them part, is lost.

**For the set after app_man3, from the editor (31 Dec, 22:50):** (1) limit chosen by the page above 50,000: "The page tries at most 200,000 iterations for each point.", as for a typed number; (2) all undecided: "Counting further would take too long here. The whole picture is undecided and is shown in black." "Less than 1% ..." stays. `labels.mjs` must see the longer one on a phone.

**The grey, state of 31 Dec, 22:36:** on the chip the neck is clean to the eye, no straight edge and no cut ends (second mend above). Not passed: the step check fails with and without its planted fault (.036 and .034; it probably reaches onto the real bank at the right, not verified), and the check "where the count says blue" passes with and without its fault (174 and 173 of 177). Both must be rebuilt until they tell good from bad. The rule in `model/far.js` (no longer count above a limit of 50,000) belongs into the grey's copy too; without it the neck never finishes its open sand.

**For the brief: the check that nothing undecided is black** failed on the first grey (4 dark places of 192 at the left place, 4 of 70 at the neck). Name what the dark places were and how the check changed, from the run that looks up the grain behind each of them.
  - *Answer, from the chip (31 Dec, 21:40):* the check now looks up the grain that the line of sight meets on the glass. 2 dark places are left at the left place (of 220) and 4 at the neck (of 76); all 6 lie on settled black: the eye looks over a rim down onto it. A dark place is excused only for that reason, and a planted fault (undecided grains drawn black) still fails with 222 of 239.
  - *The colour check changed too:* decided sand must differ from the grey in colour or in lightness. At the neck the decided sand is cream and has almost no colour (0.231, the grey 0.273).
  - *Behind the ratio "at most 1 in 200", 3,000 grains a view, followed to 50 times the limit where the exact test does not settle them:* shore 2,146 black, 33 followed (all), 6 run away, 1 in 358; left 1,328 black, 150 followed, 0; deep 118, 118, 0; three 3,000, 375, 0; neck 2,558, 5, 0.
  - *A disc that was none (31 Dec, mended):* counted from a centre 126 views away, the search for smaller discs made up one of period 60 and took the whole shore for black. Discs are now worked out about the middle of the view. `discs.mjs` holds it.

**For the brief of app_man3, known limit (lead agreed, 31 Dec):** what the page could not decide is shown as dark grey sand only once the view rests. During a fall or a turn of the wheel, grains given up in haste are still black for that time.

0. **The playable 1991 screen (team 1991), a small set of its own, not waiting for app_man3** (lead, 31 Dec). When they hand it over after a clean browser run: their `x1991` folder and the one import in `world.js`, on a copy of what is in `app/` that day, not on the app_man3 copy. Checked before: the page opens, a cubic picture opens from More, Escape and a click close it, Undo afterwards goes to the place before, the row "Esc or click: go back" (`labels.mjs` line 30 and the fault on `MARGIN`, both now read `old.js`), console 0. Then the same change into the app_man3 copy. The false black keeps its place in front.
1. **False black at 5,000 leaps** (referee): grains given up are carried on in short jobs, the page says so, and says how many are undecided if it stops. See above; the 400,000 steps asked of an orbit of 60,000 belong with it. First look at a quicker proof that a grain stays (model, 600 dots each, 200,000 iterations, 1e-6 wide): the exact formula for the heart and the big disc settles 238 of the 317 that do not leave at -1.25 + .0003i, 520 of 531 at -0.75 + .0003i, 292 of 573 at -1.25 + .0001i, and of the first 120 dots at each place it called none inside that a plain count sees leave. The rest at -1.25 probably lie in smaller discs (not checked). The formula was worked out in 64 bits; the chip has 32, so it needs its own form there.
   - **Step 1, written, not yet seen on the chip: the exact test for heart and disc in 32 bits at any depth** (`model/inside.js`, the same in the shader). From the orbit's own c, known with all its digits, and the small way from there. Against 200-bit whole numbers: 80,000 dots at five places on the edges, 3 to 1e-19 wide, none wrong (`inside.mjs`; with one term spoiled 10 of its 20 checks fail).
   - **Step 2, planned: carry on only the grains that are undecided.** Once the picture is at rest and drawn, a sheet is gone through in blocks: the undecided grains of a block are gathered in a list with their state (place, slope, step, the place kept for comparison), counted on in short jobs, and the list is gathered anew after each. The sheet is drawn again as blocks are finished.
   - **What is left to count, model, chip seconds reckoned at 1.9e-7 ms a leap with the chip kept full, the two finest sheets together:** -1.25 + .0003i 26 s, -0.75 + .0003i 11 s (without the formula and the lists 72 and 113 s were estimated, reckoned another way). -1.25 + .0001i 111 s and the root of the disc of period 3, -.125 + .6495i, 124 s: there nearly all that is left stays for ever, in smaller discs that the formula does not know.
   - **Step 1b, model: the smaller discs are settled too** (`model/discs.js`, the lead's idea of the attracting cycle). All places of one disc share a cycle, and its multiplier is a smooth function of c, so it is worked out once for each disc, with all its digits, as nine terms in the way from the orbit's c. A grain asks only whether that is smaller than 1; no grain needs Newton steps. Discs are found from up to 12 undecided dots, at most four, 30 to 60 ms in all, and one counts only if it holds the dot it was found from. A disc whose terms do not die away in the view is refused.
     Undecided dots settled: 241 of 253 at -1.25 + .0001i, 301 of 301 at the root of period 3; none of the 30 and 18 left at the referee's two places, which lie in still smaller discs. No outside dot was called inside. Proof: `discs.mjs`, 256-bit whole numbers, period 3 against its own quadratic equation down to 1e-19 wide, and dots that a plain count sees leave. Planted: the limit at 1.05.
   - **Limits for step 2 (lead):** at most about 10 s of chip time a view, jobs so short that no more than 2 frames are late, stopped at once by any press or wheel. Then one plain sentence that says how it stands, never a black that claims to be settled. No more than the evening of 31 December for all of this.
2. **A press ends at something, or the page says that it did not** (rival, must). After the wheel, three presses in a row ended on nearly bare sand, with no copy and no words. No small copy near: look for the most detailed place within the part pressed and end there. Only if there is none: one plain sentence that says where to press instead. Check: 200 presses from places reached by the wheel, none that ends with neither shape nor sentence. The rival's own measure: twenty presses at mixed places, each ends with a copy or with rich shore filling most of the view. After a press the caption says how small the copy is, as the opening does.
   - **Straight after the false black, before the drag (lead, from the passer-by's one repair).** Presses stopped on plain blue sand without a word (reported): at (800, 370) of 1280 x 720, 3 s after opening, 2 of 2; after repeated presses 3 of 5 on each size. That spot goes into the check by name, "the passer-by's silent stop", beside the 200 presses, and so do five presses in a row on both sizes.
   - **With it, the same search for the nearest edge: wheel and pinch never lose the edge** (explorer, must). In the middle of the screen, where everybody starts, 14 notches or four pinches end in plain black, and then the page names an edge that is not in sight. As long as the pointer lies over black, the fall drifts gently towards the nearest edge, only a small part of the picture per notch, so that it does not feel like slipping. Over sand it stays exactly where the pointer is, and there is no drift while the visitor drags. Strips to the lead; if the drift feels wrong, stop while the last edge is still visible, with the sentence. A press while the wheel is still turning ended in black without a word: the same rule. Check: 200 wheel falls from random starts, none that ends without an edge in sight.
   - **Written 31 Dec, model only, not yet seen on the chip.** Presses: when no copy lies round the finger, the search goes down to the edge at a 30th, a 300th and a 3000th of the view and asks there; a copy whose sand takes 10 to 16 s is second choice; then the richest shore, never less than two fifths of the view; then a sentence. The orbit of such a place is as long as its land takes three times over (it was 60,000 for 400,000 steps, the referee's other point). `presses.mjs`: 206 of 206 end at something (183 copies, 20 shores, 3 sentences; the poorest shore 38%). A press deep inside the black changes over in the dark.
   - Wheel (`model/lead.js`, `falls_by_wheel.mjs`): the place under the pointer stays exactly there until the nearest edge is about a fifth of the picture away; then the ground drifts just enough to hold the edge there; where it is farther from the start, a notch goes in a little less. 200 of 200 falls end with an edge in sight, none stops, 5.8% of the picture at most in one notch (20.4% without the shorter notch, 0.00% while an edge is near). Before: 17 of 40 kept an edge.
3. **A drag moves the picture** (rival, must): the ground goes with the hand, mouse and one finger, from about 6 px, sand laid at the new edge. Only a press without movement falls.
4. **Sand to the edge of the window in every view** (art director, must): black beside More at 1280, across the top at 85.5 s of the opening at 2560, at 900 with the panel open. First try a plain bed far outside the sheet, same colour and light, no counting.
5. **Number labels on the phone go with their shapes, or hide while More is open** (art director, must). With the panel open they already do; More is still to be looked at.
   - **A c typed while two Julia sets are compared is taken** (explorer, must): for the set last touched, or the page says why not. Now it is struck through without a word, because a new c takes away the second marker and a pair may not be without one. The explorer would move the second by the same small step.
   - **Each press on Zoom out goes one step out** (explorer, must); no press undoes the one before. Now it is a switch (`rising = !rising`), and eight quick presses leave one where one was.
   - **+ and - work wherever the focus is, except in a field** (explorer, must). Now any selected button swallows them.
6. **The ball once in the untouched opening** (rival, must): once and briefly, as part of the journey from the map to a Julia set, where it explains what the black is ("the values have not run away"). Not a second lesson. Strips go to the lead before it is built in, and nothing in the dives moves.
   - **The flat stretch of the opening, 64 to 79 s** (passer-by, lead): broad flat patches, no words for about 25 s, and there the passer-by looks away. Shorten it, or lead the fall past something. First a strip of 60 to 95 s to the lead. It changes the opening, so the quiet timing run has to be made again after it.
7. **How deep one is, always in sight**, one quiet line; **Save and Copy link no more than one press away** (lead, from the rival's list).
8. Wishes: "only black" said after the wheel too; "Stop comparing" goes back to the place found before; "c = " before the label numbers; the grey floor from the start for the set that breaks up; the slowing at 91 to 97 s even; "Click to drop a ball" not while a ball is already moving.
   - **Fewer sentences** (passer-by, lead): those that remain say what one cannot see, like "This is almost the same shape again, 640 million times smaller." The editor decides which go; also the name of the button "Two Julia sets" and "The number c is changed slightly".
9. The words are in WORDS.md under "For the next set". The sentence over the two Julia sets stands about 7 s. No "only black" line while points are still being counted or are undecided. To check at 390 px: three rows at most for the stopped count, the two sets and the longer wheel line; the width of the "c = " labels.
10. **To check: a window resized while the sand is being laid.** `paint()` changes the canvas's size and may then return without drawing, so the picture could stay empty until the sand is there (read in the code by the builder of the Chaos Game, not seen).
11. The explorer's smaller ones, not decided: "Click to drop a ball" over a Julia set so close that no ball can be seen; one Undo that went to an older place than the last, seen once after a long way out, a wheel turn and a press; what "One value of c", "size of the change" and "Find an edge" mean (editor); "-0,75" and "-3/4" refused; that saved pictures go when the page is closed.

Not now: the whole outline at the start, other colours.

### The stop, as it stands in app_man3 (1 January 2027)

- Mouse wheel, trackpad and two fingers hold the place under them. The edge-seeking wheel above (`model/lead.js`) is not in this set for them; it comes in the next. + and − still seek the edge.
- `model/ends.js`: 45 places spread over the picture, as it will be .45 halvings further in, are followed to the view's own number of steps. It stops when no edge is left among them, or when more than 80 % of them are black and nothing but black is found two halvings further in.
- It is asked at the first notch and then all the while the view moves, at most 2 ms a frame. After a stop, further notches at the same place only repeat the sentence.
- Checks: `stops.mjs` (200 falls and one exactly on the edge to 1e-22, no browser), `standstill.mjs`, `wheel.mjs`.
- Panels: one `makeHold` for all that moves when a panel opens, `makeGate` for the presses on More (.3 s). Every passage through the dark (`dipTo`, `land`) asks `passage` in world.js: at most one begins in a second, and only the last wish waits. Check: `flash.mjs`.

## Zooming by hand: what was tried for set 3, and a third way for set 4 (1 January 2027)
Counted at true size (2560x1440, density 2, even clock, one run each): fullest window / 13 px / 1 degree, in %. Limits 25 / 1 (standing) / 1.

| hand | notch in | slow in | slow out | two fingers to and fro |
|---|---|---|---|---|
| joined pictures, .3 s, top speed 3.2 halvings a second | 0 / 0 / 0 | 1.7 / .14 / 0 | 6.9 / .69 / .17 | 8.3 / .81 / .69 |
| no joining, same speed | 6.8 / .42 / 0 | 100 / 251 / 42 | 100 / 111 / 43 | 100 / 149 / 78 |
| dissolve, up to one halving in .8 s | 4.3 / .35 / 0 | 3.1 / .14 / 0 | 30.9 / 2.47 / .35 | 0 / 0 / 0 |

Reckoned from the sharp recordings, not counted: without joining even .1 halvings a second is over outwards (1 degree 1.22). Blurring the ground by speed passes outwards only with the picture's edge smeared over about a seventh of the screen.
**Set 3 keeps the joined hand** (lead): one shape that grows, sharp at the pointer. Top speed now 2.4 halvings a second, mean age .25 s, sharp again .4 s after the last movement (2 January, see "The mean is a quarter of a second" below). The dissolve is given up for this set: the big shape stands, doubles and is replaced, and depth is lost. Its red outwards, in the first two seconds, was mended in the trial but never counted again.

### Set 4, to be reckoned first, and only once set 3 is frozen: the grain stands still on the glass
The lead's idea: while the eye zooms, every grain keeps its place, size and own light on the screen and takes only its colour and the slope's shade from the land under it, without joining. The shape grows through it. At rest the grain on the glass is exchanged for the true one over about half a second.

**Does the drawing allow it? Yes, by reading the shader; nothing is built.** A grain is found on a grid of the sheet (`grain` in wgsl.js), and its colour is read from the sheet at that grid place. The grid could lie in the view instead, and the colour be read through `on`, which already leads from a place of the view to one of the sheet. That wants one more number for the exchange and no new pass. The walls (`stone`) have grains in the round and would need the same.

**What must change with it:** each grain of the land takes its colour from a neighbour, a few from far off. Read as it is, a grain on the glass would change colour every time another grain of land passes under it, and so flicker again. It needs the smooth colour of the place, with a die of its own that stays with the glass.

**My doubt, inferred and not tested:** I do not think the moving grains are most of the flicker. At 1 degree (40 px) single grains are averaged away, and there 42 to 78 % of the limit area flashes without joining. That must be ridges, ripples and borders going by, and the lead's way leaves them moving. Every edge passes once only where edges are few; the ripples are many.

**So the cheap test comes first:** record the same slow zoom without joining three times, with grains only (flat ground), with relief only (no grains), and with both. If relief alone is over the limits, the grain on the glass cannot be enough by itself, and the relief would have to sink while the eye moves and rise again at rest. If it is clean, build the trial. Then look for the risk the lead named: a picture seen through a sandy pane.

**The art director's idea for the same test:** land and light move on sharply, without joining, and only the grains grow paler against each other the faster the eye goes, until the sand has an even colour; at rest they come back. The recording with relief only, above, is the end point of this idea, so it answers both: if relief alone is over the limits, neither way is enough by itself. Their judgement of the dissolve, from stills: a double exposure in the middle, a standing picture in between, "a slide show".

## What repeats by itself while nobody touches the page (2 January 2027, for set 3)
On 2 January the count of places found a Julia set flashing for as long as it stood: ESSES, 5.56 % of 1 degree against 1 allowed. The ball flew to and fro over the same arc every .36 s. So the same question was put to everything here that moves without a hand. "Counted" means at 2560 by 1440 with two dots to one.

| What | How often | Where it stands |
|---|---|---|
| The ball of a Julia set | every .36 s before; now .5 s in the air and 1 s in the sand | reckoned for 17 cases: no place is passed twice in a second, but for a rim of at most .12 of the ball; count under way |
| The two balls of "Compare two shapes" | the same clock, `model/hops.js` | count under way |
| The traces in the sand | one new trace at each landing, the oldest fades | goes with the ball's count |
| The second set of a pair, on its way | once, 2.6 s, not repeated | taken out on 2 January, as app/ had done on the 1st: it flashed (1.2 % of 1 degree). Both sets stand finished from the first picture |
| The opening, flight by flight | one dark between two flights | flight 1 counted: 9.5 / .46 / 0. The others again on the final files |
| Less motion: a row of still pictures | one dark every 8.5 s | by the code; at least 5 s is allowed |
| Speed "twice" and more | made the ball two to sixteen times as fast | the balls no longer follow it upwards, only downwards and in steps |
| Sand running down the walls: about 7 columns in 100, each a grain wide, 5 to 9 grains a second (`stone` in wgsl.js) | for as long as the picture stands, also at rest | app/ has it off. Counted only as part of the places of More, at most .04 |
| The shift of each picture within a dot | every picture, 16 places | evens out in the mean; a standing map reads 0 to .04 |

### Does camera, lamp or picture drift when nobody touches it? (2 January 2027, read in the code of set 3; the counts are not in yet)
| What | Drifts by itself? | Where it says so |
|---|---|---|
| Lamp | no. Its place is a constant; no time goes into it. Only its strength answers to the speed of the view, and is whole again 2 s after the rest | `LOOK` in `picture.js` |
| Camera, map at rest | no. It hangs on the place along the way, and that stands still 9 s after the landing | `cam()`; "nothing more happens: the clock may rest" in `world.js` |
| Camera, Julia set and pair | no. Two fixed cameras | `PAIRCAM`, `TALLCAM` in `world.js` |
| Camera, the opening | **yes.** Three flights with a dark between, home, 14 s of rest, and again from the start, without end | `travel()` in `world.js` |
| Picture, map at rest | the black is counted on until it is done, then the picture is held. **The sand on the walls runs for as long as it stands**: each column at its own speed, 5 to 9 grains a second, so no common period; the clock starts anew after 3600 s | `picture.count`; `sift` in `world.js`, `stone` in `wgsl.js` |
| Picture, Julia set | **yes.** A hop every 1.5 s. The traces grow to 30, which takes 45 s, and an orbit that does not close never repeats | `hops.js`, `FEET` |
| Picture, pair | the same until a ball has flown away; the other goes on | `almost.step` |

So 20 s is not enough for these: one minute each, left alone, is queued for the wall, the closest view, ESSES as opened, ESSES close in, and the pair. The recordings of the opening end in the dark after the third flight, so the way home, its rest and the new start are queued as well, 45 s.

Rule for anything new here: no place of the glass may turn light and dark again within a second, and nothing may repeat for as long as the picture stands unless it has been counted standing.

**A shorter rest was tried and left out.** A rest reckoned hop by hop (as short as .2 s where the next arc leads elsewhere) gave 1.24 to 1.45 s a hop on nearly every orbit against 1.5: beside the hollow where the ball lands it passes again on setting off, wherever it goes. So the rest is 1 s for all.

**"Compare two shapes" begins ten rounds before a ball flies away** (`LAST` in almost.js), both at the same round of their true orbits, the earlier traces already in the sand. From nought on the right ball of the page's pair would take 26 rounds, 40 s; now its sentence comes after 15 s (reckoned). At that round the two are .08 apart, less than a ball's width.

### The even pace under a hand (2 January 2027)
Turning out from deep the view stood, went at 2.4 halvings a second, and stood again; going in it crawled and shot off. **Cause:** each sheet of sand takes .3 to 1.7 s to lay down there, and the view went at full speed until it needed the next one. On the way out it then stood dead, and it also stood for a finer sheet that was about to go out of sight anyway.

**Now** the view goes at the pace that brings it there just when the next sheet lies (`pace` in `picture.js`), and on the way out the coarser sheet is laid first. Run without the chip (the page's own path, laying and hand, 60 pictures a second; the chip's time is reckoned by the page's own costs), 12 s in, then out:

| Place | Pictures on the way out in which the view stood, before | now | Longest stop before | Way out, s, before | now |
|---|---|---|---|---|---|
| Spiral of Seahorse Valley | 150 | 3 | 44 pictures, .73 s | 10.2 | 9.8 |
| .2925755 - .0149977i | 50 | 2 | 41 | 7.7 | 7.0 |
| -1.7685 + .0012i | 117 | 1 | 73 | 7.5 | 5.5, from one halving less deep |
| -.10109636 + .95628651i | 19 | 4 | 9 | 12.3 | 12.1 |
| a spiral deep in Seahorse Valley (15 s in) | 56 | 3 | 39 | 10.3 | 9.9 |

The single pictures left are where one piece of the way hands over to the next. In 12 s the way in now gets as deep as before at four of the five places (within .3 of a halving), and one halving less deep at -1.7685 + .0012i. Test: `even.mjs`, two planted faults. All counts of the hand on the map are to be made again on these files.

**A quick wheel gets all it asked for** (`MAKES` in `hand.js`): what it asks beyond 2.4 halvings a second is made up after the last notch. Sixteen notches at 8 a second ask for 6.16 halvings in 1.9 s, which the view can fly in 2.6 s at the earliest; so it comes to rest about 1 s after the last notch (reckoned with `hand.js` alone), not half a second. At most 1.75 halvings are flown after it. A new touch ends it at once, within .12 of a halving.

### The opening with the explanation opened (2 January 2027)
Speed of the ground at the very places that flash, from the page's own path: at least 76 points a second in every second (page of 2560), so the limits for a moving picture hold. The same seconds of the same flight without the panel: 15.6 and .58. With it 20.3 and 1.33, so the step aside adds to it. Most of that lies under the panel: what it leaves free reads 15.8 and 1.20.

### The safety mends of app/ against set 3, one by one (2 January 2027)
Compared by the code, `app/` with the development copy of set 3; the count behind each is named where there is one (window / 13 px / 1 degree, one run each, 2560 by 1440 at density 2).

| Mend in app/ | In set 3 |
|---|---|
| Nothing flies (`FLIES = false`) | replaced: each flight has its own pace, `PACE`, and the light goes down to .85. Flights 1 to 3: 9.5 / .46, 7.5 / .46, 4.9 / .52 |
| Wheel and fingers at .125 halvings a second | replaced: 2.8 with the fading mean. Two fingers 6.8 / .17, slow out 6.3 / .62 / .17, slow in 0 / .04 |
| The view turns back twice a second at most (`SWING`) | there |
| The goal lies nearer under two fingers (`reach`) | replaced by `leftFor`: the view rests within half a second of the hand |
| + and - go through the dark and add up (`leap`) | replaced: a short flight with the mean. Single notch 0; the held key not counted at true size yet |
| At most one dark a second (`passage`) | there, and stricter: none while one is under way, none before a second of full light |
| The eye goes aside at once when a panel opens (`at1`) | **not there: it slides over about .6 s.** Count of the panels is in line |
| Panels: one press in .3 s, no repeat of a held key | there, for Compare too |
| The sand does not run down the walls while nothing flies | **not there: it runs, also while the picture stands.** The places of More stood with it running and read at most .04 at 13 px; the steepest view, a wall across the whole picture, is not counted by itself |
| The ball hops every .7 s | replaced: .5 s in the air and 1 s of rest |
| Both sets of a pair stand finished from the first picture | **was missing**; taken over on 2 January with its test and two planted faults |
| The ground's grey is right from the first picture | **was missing**; taken over with it |
| The view of a new path is counted from its own orbit (one false picture) | there |
| Sound answers for .7 s over a standing picture (no flash mend) | there; its planted fault was missing and is back |

### Controls a visitor has, and whether they are counted at both ends (2 January 2027)
| Control | Ends | Counted at true size |
|---|---|---|
| Speed | menu .25 to 2; a link beyond that comes to the nearest | no. By the code every flight keeps its highest pace whatever the speed, and the balls never go faster than normal |
| Iterations | 10 to 200,000 | no |
| Width of the view | 8 to 5e-23, by a link too | only the places of More |
| Place and c, typed or by a link | -4 to 4 | places of More in part; c in six Julia sets, in line |
| Size of the change, then "Compare two Julia sets" | 1e-60 to 2 | no |
| One step, pressed quickly | .25 s each | no |
| Pause and Play, Sound | on, off | nothing brighter or faster by the code; not counted |
| Less motion (the system's setting) | on, off | no; a row of still pictures |
Cases for all the lines with "no" but the last two are written (`controls` in the script of changes) and go into the line after Julia and Compare.

### The mean is a quarter of a second (2 January 2027)
The even pace brought out a red that the old stop and go had hidden. Beside the spiral at -0.74694 + 0.10722i, from about 2^-11 on, the way in goes at .6 to 1 halvings a second. Rows of shaded hollows between the arms, 100 to 138 points long, then pass at 2.3 to 2.7 a second. In the bare picture the light swings by .44 there; a mean of age .15 s left .22 of it. Counted by true size: wheel 48.3 % of the window / 8.12 % at 13 px / 3.13 % of a degree, fingers 44.4 / 8.35 / 3.82.
- No pace is safe everywhere: hollows of another length have their peak at another pace. The mean works on the light of each place, by how often and how strongly it changes, so it knows no place and no way in.
- Age .25 s, for every movement of the eye (the opening's own flights stay without a mean, as before). Same flights counted again, one run each: fingers 0 / .04 / 0, wheel 0 / .02 / 0. Calculated from the old recordings beforehand: 0 / .08 / 0 and 0 / .02 / 0. The art director: no longer than .25, at .30 the hollows run into stripes.
- It lets go over .4 s after the last movement: sharp after .38 s, and no single picture brings more than 6.7 % of the change (rests.mjs, `handover`). Planted, .2 s: 10.9 %, caught.
- The first picture after a notch changes at once, as before. A quarter of the whole change is there after 183 ms instead of 133, half after 1250 instead of 1117 (one run each, even clock; the dimming of the light is in these figures).

### The colours on the way out (2 January 2027)
At the end of a way out to the whole figure the ground was cream for two seconds before red and blue came back. The stretch of the path one returns to had no length: its own colour limits ran from 2.47 to 1.00 in one picture, while the blend of `hand()` still took off the old difference of 1.49, so they stood at -.49. Now the limits never leave the range between what was last seen and what is to come. rests.mjs, `colours`: largest leap 0.00, lowest 1.00; planted, the old way: 1.51 and -.47, caught. The coarse speckle and the straight edge at the border went with it.

### The ball's hop (2 January 2027)
Half as high (`FLAT` in model/hops.js): higher, its shadow fell beyond the hole and could pass for a dark streak of its own. Counted again with the ball flights. [COUNT NOT IN YET]
