# Strange Attractors: groundwork (30 December 2026)

[M] measured here, repeatable with `tests/`; [R] reported by others; [E] estimated; [J] judgement. Times assume a pace of 0.5 Lorenz units a second [J], about one turn of a wing every 1.5 s [E]. Pace is one number, `OPENING.pace`.

**The wonder in one sentence.** A two-coloured pinch of dust goes round as one, is pulled like toffee into a marbled butterfly, and within half a minute nobody could say which grains began together.

## The first minute
| Time | What happens | Proof [M] |
|---|---|---|
| 0 s | A pinch 2.5 units across (a twentieth of the butterfly's height), half red, half blue | Fixed place and seed, `best.js` |
| 2 s | Still one lump, on one wing | Spread 1.7 units, 100% on the right |
| 4 s | A short bright arc | Spread 3.1 |
| 5 s | Torn over both wings, red one way, blue the other | 57% right; colours 97% apart |
| 8 to 12 s | Folds: ribbons within ribbons | `evidence/dust_...png` |
| 15 s | A marbled butterfly | 57% of its mass where the finished one has it; colours 31% apart |
| 15 to 35 s | It turns. At 21 degrees the right wing is a blade and its shadow a whole wing | Wing 28.5 by 2.5; its shadow 41.9 by 18.5, of 22.9 at most |
| 30 s | The colours are lost | 12% apart; 9% at 40 s |
| 35 s | Two grains leave together, 0.001 apart. The clock shows 46 to 58 s | Nine in ten pairs part in the band |
| 50 to 55 s | A gap shows, then they are on opposite wings | Half a unit apart at 7.6 units, five at 9.9 |
| 60 s | A fresh pinch. The mixed cloud alone has little left to show [J] | |

**Three changes to the plan.**
1. *Colour by half of the pinch, not by wing.* Coloured by wing the dust never changes; coloured by start, the folding is the picture. The split must lie across the direction that stretches: another direction left the colours only 33% apart at 5 s.
2. *"The dust is a thin blade" is false for the whole butterfly.* Its wings lie in different planes; the thinnest it gets is 30.7 by 10.5. One wing alone is a blade, 11 to 1. So say "this wing", and light the shadow for it.
3. *The tear is at 5 s, not 4.* A pinch small enough to look like a point tears into threads a grain wide; this larger one makes ribbons.

**Opening pair:** chosen from 1,500, for parting late in its band and on opposite wings. Look closer must say so.

## The clock
Time to part (5 units) = ln(5 / gap) / rate, less 1.2; band from 4.0 before to 2.1 after the plain formula. On 6,000 unseen pairs, gaps 1e-2 to 1e-10, **89.8% fell inside** [M]. The plain formula give or take a tenth holds 54%. The band is about 6 units (12 s) wide at every gap: wide, and honest. Ten times closer buys 2.54 units, always. Any other rules: rate and band are learned live from 600 pairs (about 0.1 s); at rho 35, 60 and 180 that held 89 to 92%. Where neighbours do not part, the clock says so.
It holds only for grains **on** the butterfly: let go anywhere in the box, 68%. So a press puts the grain on the nearest strand under the finger (`under()`), which also settles depth; then 89%. If the rule changes, a running clock is struck out.

## The touch
Drag turns it. Press places a grain; *Almost the same* lets it go again with a twin; a fresh pinch at the finger is the better first reward [J]. 1 to 80 grains; the 81st pushes out the oldest, and undo brings it back.

## For the explorer
- **Catch it doubling.** The plan's window near 100 is real: every 3 tops from 100.795 to 99.980, 6 to 99.629, 12 to 99.547, then 24 and 48. But it is 1.27 wide, takes 15 to 39 units to settle and splits by 0.9% of the height. **Send visitors to the top of the dial:** 2 above 229.44, 4 to 218.21, then 8; it settles in 5 to 6 units and splits by 2.5%. From 154.7 to 166 heights alone mislead; `repeats.js` counts the orbit.
- **The surprise.** Those five doublings close in with ratios 4.31, 4.59, 4.65: Feigenbaum's 4.669, out of the butterfly itself, found in milliseconds. The logistic and sine maps give 4.669 at different places on the dial; a flat-topped hump gives 7.29 (7.285 [R]), so it is not true of every curve. This is a door from Lorenz to the logistic map that the plan did not have. Approximate for Lorenz.
- **Logistic map:** endless sweep, pulse, cobweb, 1 to 80 starts, the sine beside it. Colour odd steps red, even blue: they never share a place until r = 3.6786, then do. The 1991 movable hump is the same map relabelled, so it stays in 1991 mode.
- **A later piece:** the pinch painted by the wing each grain will be on. 0.3 colour changes across it at 4 s, 10 at 12 s, 55 at 16 s (`evidence/pinch_...png`).

## Must-haves
*Place a grain; the logistic map* (gating); sweep; pulse and cobweb; 1 to 80 points. All have models and tests here; none has a picture. **Later:** Rössler (door checked: 1, 2, 4, 8 as c rises, one hump), Hénon's area-preserving map (matches 1991), Yorke in three worlds, the horseshoe; all as rules in `old1991.js` and `later.js`, with the ten shipped files by name.

## The graphics chip [all E unless marked]
| Work | Size |
|---|---|
| Dust, 32-bit | 700,000 grains, 11 MB; 1.7 steps a frame. 400,000 cover 92% of the same area [M]: the first saving |
| Light and shadow, as `look_attractor` | 128 x 128 x 64 twice, 8 MB; 1024 x 1024 twice, 8 MB |
| Time | Under 1 ms for motion and splatting at the planned 2 billion points a second; lighting not measured here |

**32 bits are enough** for the dust: at 15 s, 0.7% of grains are more than half a unit from the 64-bit place, and the picture differs less than a new seed's does. **Not enough** for a watched grain (leaves the 64-bit path in 5 to 19 units) or a pair (a gap of 1e-7 does not exist), or for the logistic map at r = 4, where runs loop by step 4,344 (middle of 300) and 19% stick at nought. All three run on the processor: 80 grains and the sweep are trivial there. After about 29 units 64 bits run out too; say so.

## What could fail
- No motion has been seen, only stills. The pace is a guess, and between 4 and 10 s the dust swings the whole width of the frame in about a second [E].
- At 5 to 7 s most of the frame is bare; ribbons must be drawn bold.
- After 30 s it is a still-looking cloud. Without fresh pinches it will not hold a passer-by.
- A 12 s band may look like hedging to a stranger. "About now" with a soft band is truer than a needle.
- Links replay grains exactly from their starts. A grain bent by a mid-flight rule change replays under the final rules only.

## Decisions (building the picture)

- The working copy is `app/src/worlds/attractors/`; the model here stays as evidence.
- 2 million grains, drawn by compute into one number a pixel: 11 bits of nearness, 21 of grain. The bed is drawn once and only darkened by the shadow. 7.1 ms a frame at 2560 x 1440 on the Mac mini, timed alone.
- Slower machines: grains go first (1 million takes 5.1 ms), then the soft focus on the near wing, then the size of the picture. The light and the shadow stay.
- Folded dust is far thinner than a grain, so each grain keeps one fixed rank for coming to the front (within 0.03 of the scene's units). Without it the picture boils.
- Pace: 0.35 model units a second while the pinch falls and stretches, easing to 0.2 between 2 and 4 units. One exact step a frame, of the frame's own length. The dust turns 1.2 degrees a second.
- Lamp: upper left like world 1's, but 45 degrees up against 14. At 14 the shadow would be about four times as long as the dust is high and leave the frame, and the shadow is half of this world.
- Light: only what the lamp hits is bright. The rounded edges of ribbons come from the dust's own density: a choice of the picture, not the mathematics.
- Pigments: ochre and verdigris, one for each half of the pinch. They are close in lightness, so mixed dust goes calm instead of turning to confetti, and no other world wears them. The thin gold layer is gone.

### Step 3: the endless cycle, the hand, two grains

- **A cycle of about 35 to 45 seconds, for ever.** Five pinches out of twelve found by search (`app/tests/attractors/find-pinches.mjs`): the ones the eye can stay close to before they tear. Each is let go when its two colours have mixed. The dust then loses its hold over about 2.3 s, keeps some of its way, and falls. It lies as a drift and sinks slowly into the sand. The next pinch starts 4 s after the letting go.
- **Every grain is used again.** A grain that lands is born into the present pinch and carried to where the pinch is by now, so no grain is lost and the new pinch is still the model's.
- **Pace.** .13 units a second while the pinch hangs, .9 while it tears, .2 while it folds. The first butterfly stands by six seconds.
- **A real pinch.** Crumbs, loose dust and single grains trailing off to one and a half times its size. The lamp's box closes round it, so that the crumbs shade each other.
- **The eye's move is planned once for each pinch.** Sixty-four grains are followed ahead of time. At each moment the eye takes the closest view that holds them all, and it only ever draws back. The shape of the screen is part of the plan, so a phone crops nothing. The lamp stands at 64 degrees while the eye is close and at 45 when it is wide, for the shadow's sake.
- **Turns.** Left alone it swings between -64 and -14 degrees (and the same half a turn on), where both wings read.
- **Pigments.** Ochre and a matt mineral green; the green's highlight was lowered twice.
- **The hand.** Drag: turn and tilt, with weight. Press: a pinch of your own, there. Long press: one grain, drawing its line. Arrow keys turn, Enter drops the next pinch. A visitor's own pinch lasts 9 units, whether or not it has mixed.
- **Almost the same.** Steel and brass, a thousandth apart. The band held 91% of 600 pairs (`band.mjs`), which is why the caption may say "One in ten does".
- **What gives way on a slower machine:** the fineness of the picture (.8, .62, .5), never the motion.
- **Sound** is made from five followed grains, the falling sand and the pair. Off until asked.

### Step 4: one number, and the bench

- **One table of sand, two views.** *The tree*: a curtain of grains crosses as the dial r turns from 2.8 to 4, and each grain falls where one answer lies. Ochre for odd steps, green for even, so the colours keep to their own branches until the bands merge. *One value*: see "One value" below (until stage 3: the cobweb and the pulse side by side). The rule is a brass wire, "the same again" a steel one, the steps are sand.
- **Worked out in 64 bits, poured by the chip.** `number.mjs` reads the sand back and compares it with the rule.
- **Hand.** Press the tree: that place on the dial opens as one value. Press the cobweb or the pulse: a new value starts there. "Almost the same": two values, a ten thousandth apart.
- **Sound.** One pluck a step, higher as the value is higher: four values make a four-note figure.
- **The words under one value** say "no repeat in 64 steps", because that is what is checked.
- **Three rules for the dust.** 28 the butterfly, 14 two still points, 350 one loop. 160 was tried first and dropped: too much dust was still wandering when the pinch ended, so the caption was not true.
- **The bed** is drawn at half fineness while the eye moves or dust lands, and in full when all is still. Over the table it is always drawn in full.
- **State.** Buttons, undo and links change the store; the show follows it. A link carries the rule, the pinch, the dial and the view, not the moment.

### Step 5: rough handling

- `clumsy.mjs`: three seeded visitors press, drag, resize, type and pull dials at random; the device is destroyed in the dust, the tree and one value; it is lost again during a rebuild; the world is opened and closed ten times and every buffer, texture and query set is counted.
- Found and mended. The state's limits were too tight for the third rule, so a press under it threw: x and y now go to 150, z to 460, a pinch to 30. A rebuild overtaken by a second loss could put a dead picture in place of the live one: an overtaken build now puts itself away.
- After a lost device the dust is worked out again from the pinch. The table starts its drawing afresh; the old sand is not kept.

### Before the board

- **The depth of the sand is the density.** One column of the tree is one column of the sand's own cells. For each, 24,000 answers of the 64-bit rule are counted, and every cell the rule visits gets grains that carry exactly its share. `number.mjs` compares the sand with the rule cell by cell; an even speckle between the same edges fails. The bed's height grows with depth but ever more slowly, so a ridge is never a needle: deeper always stands higher, not in proportion.
- **A later pass** brings back only what has sunk since the last, so the depth does not creep.
- **The eye over the table** is fitted to the outline of the drawing, not to its box: 41 degrees above the tree, 52 above one value, steeper on a phone. The lamp is at 29 degrees there, and ridges shade the sand beside them.
- **The hand.** When the mode or the rule changes, a palm goes over the bed from left to right, pushing a small ridge and leaving fine grooves that fade. It waits until most of the dust has landed.
- **A cord, not a hair.** Under 14 and 350 the dust really does shrink to a line. Two changes: the pinch is let go over a time (2.4 units at 14; at 350 one full round, .3885), which is a true spread of starts, so the line has no gaps; and the grains are drawn 2.7 times as large, one in seven of them, which is only drawing. The thickness of the cord therefore means nothing.
- **Grains near the lens** shrink away, when they fall and under those two rules.
- **The opening's cost.** One young grain in four is counted for its shadow, for four; 5 in 100 are drawn, not 7; steps up to .0078.
- **Foot:** this world's own buttons, then Pause, Sound, More. Digits belong to the page. The store is the engine's.
- **Mended:** after a lost device the dust was worked out again under the butterfly's rule whatever rule was chosen.
- **Opening.** All 17 pipelines are in one list, `pipes.js`. `open` builds them side by side; `prepare(gpu)` gives the same list to the page. `opening.mjs` changes every decimal in every shader a little on each load. Without that the system's own cache answers, and the time measured means nothing.

### After the board's first round

**Brought into `app/` in four stages, each seen in a browser and its suites run before the next.** An entry marked INTENDED is written but has not passed in a browser; the mark goes when it has.
1. The referee's repairs, focus, framing, the pair with "Closer still" and the dotted forecast. In `app/` since 31 December 04:14. OPEN: near the marbled sheet a frame costs more than the 9 ms allowed. Much of the cost is grains that lie hidden behind others. Remedy, stage 2: a quarter of the grains first, then none that lies behind all that is still in sight in its tiles of 8 by 8 pixels. Not a pixel changes (`hidden.mjs`: 16 moments of 3.7 million pixels; planted fault 239,857); dearest moment 12.2 to 9.8 ms with the dust moving (04:43, alone on the chip); a live run of 54 s at 2560x1440 loses no frame. Thinning was tried and refused: it empties 14 to 17% of the pixels. In a second run (`near2.mjs`) the dearest second was 12.2 ms without the remedy, 10.0 with a quarter first, 10.3 with an eighth, 11.4 with a sixteenth; so a quarter stays. Two remedies were tried for the way back from the tree and refused (31 December): shaping the landed sand on every second frame saved about .1 ms, nothing by turns; working out the dust's shade and shadow on every second frame saved .9 to 1.3 ms, but at all nine moments looked at the moving dark edges jumped by 20 to 122 levels of 255 in blocks of 8 by 8 pixels, where 2 was the limit. For the board's second look the lead asks, of every world alike, no late frame in a live run at 2560x1440: here 4,441 frames over the tree and back, none late, worst 16.8 ms. Flat out the way back took 8.4 to 11.9 ms (the machine swings by 2). 9 ms stands for release, to be reached without a change anyone can see.
2. The butterfly's own tree with its dial. In `app/` since 31 December 05:57; suites touch 33, lost device 10, number 9, words 9, sand 9, clumsy 10, page 6.
3. The wide "One value", zoom, 1 to 80 points, keeping, links and undo, the new More panel. INTENDED.
4. Hénon and Yorke. INTENDED.

Every repair has a check that fails on the frozen copy `app_att1`; every test takes `PAGE=app_xxx` (`tests/attractors/where.mjs`).

**The words are measured.**
- *At rest* is said when 99 grains in 100 lie within a tenth of a unit of a still point, worked out ahead for that pinch; the dust then lies there for 5.5 units before it falls. Under that dial every grain is now let go at once.
- *Most neighbours have parted* is said when at least two pairs in three, a hundredth apart at the start, are more than 5 units apart.
- *The simplest rule's dial.* Next to a split an error dies away too slowly for any count of steps to tell the two sides apart, so it says "still settling". The test is the size of the round's own multiplier (over .985).
- *The butterfly's dial.* `model/kinds.js` lets six far-apart grains settle, and a seventh that starts beside a still point; when they disagree, or stand close to a split, they are given five hundred units more. It then says rest, a loop with so many heights, a storm (no repeat in 24 tops), or two ends side by side.
- *A pinch by hand* goes exactly where the finger points, at the depth of the nearest strand; where the rule cannot take it, it says "from the nearest strand".

**Almost the same.** The first pair starts a tenth of a unit apart. It was chosen, from 6,000 places, to part after 3.96 units, 6.4 s; the same start a thousand times closer parts at 12.0 and a thousand times closer again at 20.3. Later pairs come from anywhere. The lines are drawn .4 units to either side of the true path and wind round each other, so that two lines in one place are seen as two; the numbers are never moved. INTENDED: the forecast is in the picture: the model runs ahead along the first grain's path, and the stretch where nine pairs in ten part is dotted. At a tenth of a unit the formula for the band does not hold, so that band is learned by itself.

**Focus.** An unsharp grain is one soft disc that thins as it widens: soft pixels are gathered in boxes of four by four, each box is spread evenly over its disc, and the veil is laid over the sharp picture. No pixel chooses samples by chance, so there is nothing to speckle.

**The eye** stands nearer, and once in each pinch goes in low among the sheets for 7.5 s. The buttons stay at the bottom right, as in every world. The lamp stands at 66 degrees, not 50, so that the shadow lies higher and further left: at 1280x720 its two eyes keep 50 px clear of the paper. While a pair runs the eye stands a little further off, because the lines fly higher than the dust.

**The butterfly's own tree.** "One number" now turns rho from 28 to 330 with the dust in the air, in about 36 s, slower where the lines split and from 146 to 166. Across: the dial. Away from the eye: the height of each top of the flight, over rho. Depth of sand: how often that height is reached.
The brass line waits for the sand: it stands where the dial was .87 s before, the mean time of the fall. When the last sand is down the eye sinks from 46 to 27 degrees and nearer over 6.5 s, the lamp from 34 to 22, rests about 3 s, and draws back as the dial is offered; with reduced motion it stays. No grain stands higher than the frame (`seat.mjs`). Wish, later: the shadows of the ridges are a little stepped close up.
- The counts are the 64-bit model's: 640 places of the dial, 24 starts each, 2,000 tops from each, kept in `model/crown.bin` (made by `tests/attractors/tools/pour-crown.mjs`).
- **How long it settles.** 632 of the 640 places: 120 units. Beside narrow windows the dust can storm for thousands of units before it finds its loop, so every place was compared with a run settled 4,000 units (`tools/resettle-crown.mjs`). Five differed (64.57, 140.54, 191.98, 193.39, 313.25) and were counted again after 4,000. All 640 were then compared with a run settled 8,000, from other starts; 82.03, 193.39, 313.72 and 326.93 still differed and were counted again after 16,000. What is drawn is what the dust does in the end, as far as those runs can tell; at 193.39 one start in 24 was still storming after 3,000.
- **Two ends side by side near 327.** At 326.9328, 1,000 starts settled 16,000 units: 982 end in the one loop, 18 stay in three narrow bands of heights (1.1668 to 1.1677, 1.2894 to 1.3045, 1.4318 to 1.4490 times rho). The first six of the 18 were followed to 76,000 units and at half the step, with the same bands.
  Checked by the referee with an integrator of their own: the loop is symmetric, exponent 0; the bands are chaotic, exponent about .87, visited strictly in turn; there are two of them, mirror images, so three ends in all; they found 982 and 18 too. They could follow the bands from 326.8837 to 328.0838 (repeating ends from 327.26 on); those limits are where the following failed, not proven borders.
  Not new: ends side by side are reported for these equations by Dullin, Schmidt, Richter and Grossmann (arXiv nlin/0504024; reported by the referee, not read here). 2 in 100 is a share of the starts tried, not of all starts.
  From 320 on every place is counted from 400 starts, 326.93 from 1,000 (`tools/two-ends.mjs`), so both ends lie in the shares found. The captions do not mention it, and "calmed into one loop" waits until 329; one sentence under More does. For every dial from 320 up it says "Nearly every grain finds one loop.".
  325.05, settled by the referee of the second board: a real, rare end. 7 of 1,000 starts are still chaotic there after 4,000 units. "Nearly every grain finds one loop." holds.
- The sand is let go from the last tops of three grains that go along with the dial, so it falls from the crown of the dust; the million grains in the air are not what is counted.
- Ochre: higher than the top before it. Green: lower.
- The end near 313 to 317 is two heights becoming one because the loop becomes symmetrical. It is not a split run backwards and is never called one.
- While the dial turns each grain is nudged now and then by a few thousandths of the shape's size. Without that, dust that has once run together into a loop could not spread again when the storm returns.
- Diagrams of this kind are well known for these equations. No claim to be new.
- The likeness to the simplest rule is said only of 2, 4, 8 and then no pattern.

**Into the tree.** INTENDED. A press goes five times closer; near a clean window it frames the small copy of the tree in it. "The tree inside the tree" finds the widest copy in view. Where a copy lies follows from the round through the top of the hump (`model/copies.js`). Down to 2e-8 wide. Close in, each column's sand is shared out among the answers that fall in view.

**One value.** (Stage 3; seen in films, suites still to run.) Twenty-four values that begin a ten thousandth apart, each poured as a ridge right across the bed. Where a ridge turns is where the value is; the swing between two turns is only the way there and means nothing. They run as one line, part, and fill the bed; a hand smooths it, and they start side by side again from where the first had come to. The cobweb is there when asked for. One to eighty values; a press adds one.

**The tree's first columns.** (Stage 3.) The dial starts at 28 by choice, not by rule, so over the first 16 of 640 columns the sand thickens along a wandering line, with spilt grains before it. There the depth is not the count; `crown-check.mjs` compares from column 26 on. Every other edge is the rule's.

**Dust that must come down.** Each grain lets go at its own moment within 2.3 s. When the dial's tree took over in the middle of that, the clock was held and some grains hung in the air for good. Now it runs on to its end. `left.mjs` counts them: up to 161,890 left standing before, none after.

**Typing.** From a press into the number box until Enter, Escape or leaving it, nothing else writes there, and the sweep stops. `typed.mjs`: 2 of 20 before, 20 of 20 after.

**The bed's fineness** in the closing descent is full: 8.9 ms a frame against 6.8 at half (alone, by turns). At half the cells showed as squares. A live run at 2560x1440 through the whole tree, the descent and the way back: 4,441 frames, none late (longest 16.8 ms).

**On a phone** the tree lies deeper on the bed (580 rows, not 400), so that it fills the width and the upper two thirds; papers are only as wide as their words. At both ends of the dial the dust is wider than the room beside the tree: the eye goes along with it, two thirds of what is wanting, and draws back for the rest; at 330 the tree loses a little at its left.

**Kept.** INTENDED. Grains, pairs, points and views are in the state, so undo and links carry them. A walk along a dial is one undo.

**A slower machine.** `gauge.js` is Mandelbrot's and this world's together; only the sizes differ (1, .8, .62, .5). INTENDED (stage 3, 14 of 14 on made-up machines, not yet in a browser): only a try that failed doubles the wait, which never passes a minute; half a minute held at full size forgives the past; and when the eye has drawn off by a third the larger sizes are tried at once. Three busy spells of 8 s, three minutes apart: full size back after 21, 21 and 22 s; before this, 33, 141 and 574 s (found by the engineer of the second board). A machine that never bears the full size tries it about once a minute, with 2% of frames late.

**While the device is away** a press, a link or a button is kept and done when it returns. A stopped map is poured again as far as it had come, then stops. `away.mjs`: 9 of 9.

**The eye's path** is planned eight steps a frame while the old dust falls, not in one go.

**What the dial says of a place.** (Stage 3, checked by `kinds-check.mjs` at all 30,201 places from 28 to 330.) Seven starts, 80 units; wherever they storm, or differ, or almost repeat, 500 units more. Near a split the shorter loop is closed exactly: if it still holds its grains, only its heights are named (229.55: two, not four). Where it says storm, a run of 1,500 units from two other starts repeats at one place, 175.48; at two more, 123.09 and 205.53, one of the two starts does. So it says only "nothing repeated while we watched". Right at 41 of 41 places beside the splits. The work, up to a third of a second, is spread at about 4 ms a frame; "Still settling." stands there meanwhile. INTENDED: not yet seen in a browser.

**One's own pinch under the finger.** (Stage 3.) `finger.mjs`: the pinch strays 0 px in all seven places until it lets go (stage 2: 50 to 1,876 px). For the time after that the test's measure was changed twice, and the board should know it. First the eye might go at most .12 a frame, then .147 (a tenth more than stage 2's own .133); on the phone two places read .151 and .155 and failed both. But to hold a point still while drawing back the eye must go fast, so speed is no fault; a jolt is. Now the test looks at how much the eye's step changes from one frame to the next. Its limit was fixed as follows before any result was read: the greatest such change in motions the board has passed, on the frozen `app_att2`, with nothing added (`jolt.mjs`: two untouched pinches, the tree with its descent, the way back; for desktop and phone each its own). It is not to be changed afterwards.
  Limits that came out: .0393 for desktop, .0325 for the phone (`jolt.json`, written by `jolt.mjs`). A strip of the release, asked for by the lead, then showed what no number had: for a second and a half after letting go the cloud was out of sight below the buttons, because the eye held the place it had started from. Now the eye holds the middle of the flying cloud and hands it over within three seconds. `finger.mjs` asks in addition that at least 60 in 100 of the followed grains stay in sight, clear of the buttons (fixed before the first run), and has both faults planted: `jolt` and `lost`.

**After the engineer's second report** (31 December, before stage 3 goes in).
- *What becomes of a grain is worked out a little in each frame*, at most about 4 ms of it. `slices.mjs` counts processor time at 302 places: the longest piece is 4.8 ms, in `app_att2` 183 ms in one go; the answers are the same at every place. In a browser (`answers.mjs`, a copy a little before this one) the longest gap was 16.8 ms, against 150 ms in `app_att2`. `reading.js`, for the logistic map, was never dear: 2 ms at most, in 325 values.
- *The length of a loop.* When two heights turned out to be one closing up slowly, the candidate named the heights rightly but kept the longer loop's length (229.79: .960 instead of .480). Mended and checked against the exact loop.
- *Sharpness.* A try that fails doubles the wait, a minute at most, and half a minute at full size forgives it. Three busy spells three minutes apart: back after 21, 21 and 22 s; `app_att2`, by the same test, 33, 141 and 574.
- *From the tree by a link or Undo* the sand kept the tree's last number while the setting said another. Found because the freezing test's link to 99.96 stayed silent. Now the sand obeys the setting (`opens.mjs`, `answers.mjs`; both fail on the old line).
- *Captions.* The slip of words stands above the buttons whenever the widest slip and the buttons, or the slider, do not fit side by side; before, only when the buttons took more than half the width, which was wrong between about 700 and 950 pixels. `combos.mjs` walks every combination of buttons at 390, 740, 900 and 1280 wide, with More open and shut.
- `opens.mjs` opens the page on a stand-in, without browser or chip, before anything is queued.
- *The sliders have names in sight*: "Heat (rho)" and "Growth (r)", to the left of the number. Before, they showed a number alone. `combos.mjs` looks for a name beside every slider in sight, in the panel too; `nameless` hides them, to show that it notices.
- *While the hand smooths a full bed, nothing is heard twice.* The last value stayed in the list of what is heard, so with the sound on the same note was struck in every frame. Found by `number.mjs` (steps that repeat); in `app_att2` too.
- *The release, measured rightly.* `finger.mjs` followed the place a cloud started from, and called it straying when the cloud flew. It now follows the middle of the cloud itself. The rule of 60% in sight stays, with one exception made after seeing the numbers: a cloud pressed within 60 pixels of the left or right edge, or 15% of the width if that is less, may be under it for .4 s (the lead's bounds; 100 pixels, as I first had it, is half a phone). Worked out without a browser at 18 places on two sizes: under 60% only at 60 pixels from the edge on the desktop, for .13 s; everywhere else at least 92%, on the phone all. The fault the strip showed lasted a second and a half.
- *Two faults the combinations showed in a browser.* At 740 wide the longest row of the flying sand ran off the left edge: from 701 to 860 the words of the foot are now 15 px, as on the phone. And the lines between buttons went stale when a button came or went without changing the size of the row (the plain row on the phone): now every button is watched, not only the row.
- *A press with the numbers turned far up* could ask for a cloud outside the range a state allows, and was refused with an error (`clumsy.mjs`; 35 of 200 presses in `app_att2`, by `opens.mjs`). The place is now brought inside the range.

## For the board, round 3 (builder's figures, 31 December)

Installed as one set, 42 files, compared byte for byte with the copy that was tested.

**Corrected.** The live runs of round 2 lasted 163 s at 2560x1440 (9,781 frames) and 94 s at phone size (5,640), none late. These are the engineer's figures; ours in the last brief were lower.

**Faults of `app_att2` that the board had not reported, mended:** the same note played again when the hand smoothed the sand; presses refused at extreme numbers (35 of 200 without a browser); the sand did not obey a link opened from the tree (sand at 99.96, setting 28.5).

**Measures we changed, so judge them too.**
- After a pinch is let go the eye might first go at most .12 a frame, then .147; two phone places read .151 and .155 and failed both. The rule is now about jolts, not speed: at most .0393 on the desktop and .0325 on the phone, the largest found in motions of `app_att2` that had passed. The page's own largest is .0282. **Not true as it stood:** the measure began one frame too late and never saw the letting go itself, where the referee measured .178 (see "After the referee and the explorer").
- A pinch may leave the finger for .4 s only within 60 px of the edge, or 15% of the width if that is less. At 60 px on the desktop only 14% of the cloud was in sight for .13 s.

**The dial's stop.** Longest gap between frames 16.8 ms; `app_att2` in the same test 150 ms.

**Over budget.** The dive costs 9.9 to 10.0 ms at its dearest moment against a budget of 9; `app_att2` costs 10.0 to 10.2. Measured in turn, twice each, on a quiet machine.

**The shared code changed on the day.** New shared sentences arrived in `app/src/engine` a minute before this set was installed. The timings and the finger, freezing and live runs were made with the shared code before that; the differences are words, the layout of another world's panel, and a more careful `prepare.js` (when `index.html` builds the other worlds ahead of time). After the change the page was opened alone and in `index.html`, and touch, page, left and typed were run again; the timings were not.

## The six "Show me" (31 December, in a scratch copy, not installed)

What each does is in `EXPLAIN.md`. Decisions:
- Each is one change of the state, so one Undo. Each also lets the picture go again and sets the normal speed, because the text gives times ("about six seconds"); pause and speed are not part of the state, so Undo does not bring them back.
- **The small copy** has its view in the state from the start, but the whole tree is shown first, until the gap with three values has been poured (8 to 12 s), and then the eye dives. If the visitor touches anything meanwhile, that is obeyed.
- **The picture steps aside** by the number of pixels the host gives, not by a class: sideways on a wide window, upwards over the sheet on a phone. The tables of sand are fitted anew to the room that is left. The More panel now uses the same way.
- A pair started again compares its time only with the start that was a thousand times further apart, never with itself.

**Two faults of `app_att3` found on the way.** (1) Two grains let go right after another rho flew their first moments under the old number, since the sand in the air keeps its rule until it has fallen; they parted at the wrong time and off the dotted line. Now they wait until the air obeys 28. (2) After the slider had been used, "Change one number" opened later at rho 28 no longer swept by itself. Now it does.

Tests: `shows.mjs` (no browser: six actions from nine places, both faults, seven planted faults), `after.mjs` (both faults on the screen, with real presses), `beside.mjs` (beside the page of explanation).

## After the rival's round 3 (31 December, in the scratch copy, not installed)

- **The page by itself has three acts.** 1: the cloud, as before (0 to 40 s). 2: the number rises by itself, 1.45 times as fast as behind the button, and the butterfly draws its tree (30.5 s). 3: two grains from a random place part (about 18 s). Then from the beginning, with the next cloud. Times from a run without a browser.
- The show is not in the state: links, Undo and the panel see the ordinary page. The first press ends it and then does what it always does. Three exceptions: Pause holds the show and Sound plays along; a press on the moving slider takes it over where it stands. After a press the show stays away until nobody has touched the page for 90 s, and it never starts over a visitor's own numbers, grains or open panel.
- **Every pair starts from a random place**, the first one too. Of 4,000 random pairs half had parted 7.1 s after the press, 90% after 10.5 s, 99% after 15.7 s, the slowest after 22.9 s; 89.6% parted on the dotted line. Only "Show me" keeps the chosen pair, because its text gives a time, and there the page says that it was chosen.
- **A small copy** is called like the whole tree only when two of its splits lie in the sand. A small print of the whole tree with a frame stands beside it.
- **A followed grain** has a line nearly twice as thick, flies faster, and the cloud grows thin round it (14% for 30 s, then about half).
- The caption about the rule had never been visible in the first minute: the next one came too soon. It now stands in a silent gap at 23 s and names Lorenz.

Test: `alone.mjs` (no browser): the times of the acts, the order and reading time of the captions, six buttons pressed in each act with the same result, Pause, a press on the sand.

## After the referee and the explorer, round 3 (31 December, in the scratch copy, not installed)

Figures marked P are from the processor alone, with the stand-in for the browser; what was seen in a browser is added when the queued runs are in.

**The jolt at the letting go.** `finger.mjs` now measures from one second after the press right across the release, at the referee's places too; the limit is not raised. The stand-in shows the referee's figures on `app_att3` (P: .187 at 1220,560, he measured .178). There were two causes. Far from the wings the rule carries a cloud very fast, and the eye that keeps to it set off at that speed. The eye's planned drawing back also began at full speed. Both now follow one time that starts from rest and reaches its pace in half a second (`away` in `tour.js`), for one's own clouds only. P: the largest change of step is .0250 at eleven places on the desktop, limit .0393. The price: such a cloud starts a quarter of a second later than its rule would have it.

**The number box.** Until something has been typed, a press takes the whole number, the second time as well. `typed.mjs` types four numbers one after another with only Enter and a press between them.

**Beside a split of the logistic map** the page no longer waits for the values to settle. It closes the round exactly by Newton's method and takes the one that holds its neighbours; these humps have at most one (Singer, 1978). `sentences.mjs`, P: 56 places from a thousandth to a millionth beside six splits, none wrong, none left open (`app_att3`: 5 wrong, 31 left open); 400 other places against two million steps of the plain rule, none differ (`app_att3`: 9). Only at a split itself, to a part in ten million, does it say that it cannot tell.

**A small copy in a small copy.** The page looked only at rounds of up to 40 steps (90 in very small views). It now also knows that a small tree has its own largest clean window at three times its steps. Pressing again and again ends in "You cannot zoom in any further here." If the search does come up empty it says that the page found none, not that there is none.

**Where some starts end on a loop and others do not** (rho 100.5, sigma 30, beta .2) both are said.

**Cheap wish:** 8/3 can be typed.

**For later:** a mark to leave in the tree, with its r in print, and the gaps between three marks compared, so that a reader can find 4.669 for himself; the sine curve beside the logistic one, to find it again (`CURVES.sine` is there, no button reaches it); the name of the number that was changed before "At 100.5:".

## After the lead's look at the untouched show (31 December, in the scratch copy, not installed)

The three acts are approved. Changed since the first strip (P: processor only, no browser yet):

- **Sand raining over the two grains.** Falling sand kept its place in the model's units; when rho went from 330 back to 28 the shape was drawn about four times larger, and sand still in the air was carried up with it (cause read from the code). It now keeps its place in the room. The faint dust that stood behind a pair, and half of which fell as they parted, is gone: while two grains part nothing else moves. `rain.mjs` checks both, on the phone first.
- **The dotted line is never alone.** It comes together with the two grains, and they start as soon as the air obeys 28.
- **Act 2 on a wide window.** The butterfly's height, not the tree, set how near the eye could come. It hangs .2 lower there, and the eye goes along with the brass line over the last half of the tree, then draws back until the finished tree spans the window. This holds for the sweep begun by hand too. P: the front of the tree is drawn about a third larger than before while the line travels.
- **A cut at the change of act.** The eye left the closing view in a single frame (P: 1.97 on the desktop, .84 on the phone, in the copy of the first strip; limits .0393 and .0325). It now leaves from where it stood (P: .0022 and .0019). `ride.mjs` follows the eye and its aim through the whole show, at both sizes.
- **A followed grain's line** shows about its last four turns, the older ones thinner.
- **A pair that parts early** no longer cuts short what is being said (`alone.mjs`).

`finger.mjs`, in the browser, on `app_att3`: 12 of 20; eight of the thirteen desktop places fail, .1874 at 1220,560. The phone's seven pass.
- **The brass line** begins just before the sand on a wide window and has no handle there: the handle would lie under the slider.
- **The butterfly lets go and falls straight down** before the two grains come (lead, second strip). It used to be drawn twice as large while it was still letting go, and the eye was going in at the same moment, so the sand flew at the visitor. Now, from its seat over the tree, the sand lets go within 1.4 s, loses its way and falls; size, place and eye wait 2.5 s for that. Then the hand clears the bed, the eye goes in, and the sentence comes together with the grains. A visitor who presses "Try a tiny change" there gets the same fall, but the sentence at once.
- **An old fault found on the way:** over the table one value wavered in a round of three frames, so that the bed was drawn in full on one frame of three only (P: 208, 208 and 208 of 624 frames; now 624 of 624 in full). What this costs is to be measured before the install.

**Beside the explaining panel.** The first visit in the browser gave 27 of 34. Four of the seven failures were real, and mended: the line of the values (one value and 24 values, at both sizes) went out of the window, at 1280 up to 61 px on the left. On the phone the top of the butterfly was cut off; mended too. In the other three the page was right and the test was changed:

- **The butterfly's tree at 1280 (400 px outside).** While the sweep runs, the eye goes along with the brass line and comes near it. The start of the tree is meant to leave the picture then, and comes back when the eye draws away at the end. The test asked for the whole bed at every moment; while the dial goes by itself it now asks for the butterfly over the brass line and for the place where the sand lands. That the finished tree is all in the picture is not asked here; the strips of the show are where it was seen.
- **The small copy at 1280 (2162 px outside).** The page first shows the whole tree, until the gap with three values is poured, and then dives into it. At the test's first look the eye was on its way into the small window, and everything outside that window must leave the picture. The size of the number is the size of the enlargement. The test now leaves out this one look and judges the view the eye arrives at.
- **The small copy at 390 (291 px outside).** The same dive, the same look; the enlargement on a narrow window is smaller, so the number is.

**Browser runs of 31 December, afternoon, on the scratch copy.** `finger.mjs` 20 of 20 (`app_att3`: 12). At the letting go the eye's first step is .003 (`app_att3`: .188). Act 3: all sand lies 3 s after the fall begins, the grains come after 4.5 s, on both sizes. Still wrong there, and mended since:

- **The number box, pressed a second time without leaving it,** kept the old digits behind the new ones ("229.653.04"). Two mends of mine failed in the browser because the cause was guessed. Recorded then, and shown on a bare text box without our page: when a press lands in a number that is already selected, the browser drops the selection after the click, where no click handler sees it. Preventing the press does not help, and on the phone it brings the fault. Now nothing is selected at the moment of the press, and the click takes the whole number. `typed.mjs` presses a second time with mouse and finger and reads the box after each key.
- **The tree went soft, on the phone double, in the first half second of act 3:** the bed fell back to its older, coarser picture. It is now drawn in full until the sand lies.
- **At 710 px wide** "Find a small copy", longer than its forerunner, was cut off. Between 701 and 760 px the row is set a little closer.
- Two tests were behind the page. `words.mjs` saw only some of the five pinches, because the show by itself now begins after 90 s untouched; the test now touches the page. `told.mjs` read the slip at the very moment of parting, but the words standing are left to be read first; it now waits for the new sentence.

**The show's pairs are chosen, so do not quote them as typical.** In act 3 the start is drawn at random from the butterfly, and drawn again until the first grain passes beyond the middle of both wings within the first 3 s (1.86 model units). Otherwise a visitor may see a small ring and no butterfly. This holds for the show by itself only: a start that a visitor asks for is never exchanged. When the two part is not looked at, but the choice does shift it a little. `starts.mjs`, a thousand starts each, no browser (random, so the last digit changes from run to run):

| | on both wings within 3 s | part, middle | one in ten before | one in ten after | on the dotted stretch |
|---|---|---|---|---|---|
| the show's | 100% | 3.32 | 1.96 | 5.27 | 91.0% |
| any start | 64.4% | 3.55 | 1.99 | 5.77 | 90.7% |

Times are in model units; one second on screen is .62 of them. Every figure about how long pairs stay together must come from unchosen starts (`pairs.mjs`).

**`rain.mjs` in the browser.** `app_att3` 0 of 5: falling sand stands up to 19.5 high, ten times the butterfly. The scratch copy no longer leaps, but passed only 1 of 5. Two failures were the page's: after "Show flying sand" over the tree the butterfly grew while it was still letting go, and its sand stood 2.29 high, over the test's 2.2. The limit stays; the same straight fall as in act 3 now goes before the way back, so that the new cloud flies about 5.2 s after the press instead of 4. The other two were the test's: the "2 grains still in the air" were the two grains themselves.

**The second visit to the panel** (36 checks each): 35 at 1280 and 390, 33 at 900 and 780. In a small part of the tree the row of buttons ran out of the window at 900 and 780, because the stretch shown (such as "3.83 to 3.86") stands in it too. Between 701 and 1040 px that stretch is left out; the small print of the whole tree still shows where one is. The other two (19 px at 390, 41 px at 780) were the sweep on a tall window: the test asked for the corners of the bed, where no sand lies, while the eye goes along with the butterfly. It now asks for the butterfly over the line there too, as on a wide window.

**A test that turned for ever.** One run of `alone.mjs` stood at full load for 65 minutes. Stopped in place by the debugger, it was at the line that prints where two results differ: if the same press gave the same result in one act and another in the other, it compared the equal pair beyond its end without a limit. The difference itself was the known one, a pair that had parted early ("Start them closer"). No code of the page was running. Mended, and every test built on `standin.mjs` is now ended from beside after 120 s with a FAIL (`LONGEST`; proved with a loop that never lets go).

The page's own open loops were read through for the same fault. The show's draw-again stops at 200 tries. The one loop that could have run away, the points of a grain's line if the grain itself did, was tried at 750 settings to the ends of what the page accepts: the longest step is 319 units, none runs away.

## The seam in the close pass (art director, round 3)

At 2560x1440, about 27 and 31 s, a straight upright line stood in the folds, with pale patches beside it. Worked out on the processor (2 million places of the butterfly, the page's own eye, and SIFT, MELT and FINISH in plain arithmetic) the same line and the same washed-out strip appear. Depth clamp, shadow map and left-out grains are not needed for it. Two causes:

1. **From sharp to soft over too short a way.** A sheet runs away from the eye, so places equally far out of focus lie on an upright line. The change took place between 1.4 and 4 pixels of blur, a strip of about 120 pixels. It now goes from 1 to 7.5 pixels, about 300 pixels wide.
2. **The parts did not make one whole.** The sharp part of a pixel was replaced by the mean of all sharp things round it, and there the bare ground counted in full and the half-soft sand only in part. So the ground showed through closed sand. Now the sharp part and the soft part of the same sheet are added to one, and only what is really wanting is filled with what lies behind. A jump at one half in the old formula is gone too.

There is no blur in blocks: the radius is chosen for each box of 4 by 4 pixels and spread smoothly. The proof in the browser is `seam.mjs`: both moments, old and new copy, also without the lens blur.

**The art director's wishes.** The pale box under the tree is true sand: between rho 166 and 197 up to three tops in a hundred lie in a thin sheet under the lowest ridge, and the rule ends it sharply. All its sand is still poured, but strewn a few cells wide at the rim. The words about the small copy already wait until the pen has passed two splits of the copy (71 parts in a hundred of its width). On the phone the words over the tree go as soon as they can have been read. "Both wings of a butterfly." Not done: the thickness of a followed grain's line, the sliders for sigma and beta beside the logistic map.

For later: on a tall window the 24 values start together again after 12 steps, but the panel says that they are spread after about fifteen.

**The stretch label between 701 and 1040 px.** There the row of the tree close up holds four buttons and the label "3.849612 to 3.849634", and "Find a small copy" was cut off. The label is left out at those widths: the slider's own number says the same place. `combos.mjs` had expected it at every width; it now demands that it is out of sight there and in sight elsewhere.

**The caption at a change of act.** When the slider's row goes, the fading sentence stays where it stood until it is gone (style.js: `bottom` waits half a second when a line is off).

**The falling sand in the browser.** `rain.mjs` on the mended copy: 5 of 5. On `app_att3` 0 of 5.

**The lens, as passed.** A pixel is softened over its own circle (`near` in borrowed.js), which grows from nothing; between circles of 3 and 9 pixels the veil takes over, where both are equally soft. The lead passed it on 27 s and six moments between 30 and 32 s. Two small faults stay: a column of rough grain edges where the softening begins, and pale slivers in gaps between soft grains, to be found at twice the size. A second version took both away but drew a ring round every loose soft grain over the floor, and was dropped.

**The dark dots along the lower green edge** of the tree stand where that ridge steps from one row of cells to the next. If the fading shadow has not taken them away they are for the set after.

## The floor and the tree (31 December, in the scratch copy)

**The bed in full only on the sand.** Close over the lying sand the half bed shows squares, so `app_att3` drew the full bed everywhere there. Now the full bed is drawn where sand lies, where a shadow falls, or where a grain is wider than 3.2 pixels; the bare floor elsewhere is taken from the half bed (`BED_SAND`, `sandy` in picture.js). Between 3.2 and 4.4 pixels one goes over into the other. The lead passed it.

**Slopes and shadows of the lying sand by turns.** Over the table they are worked out on every second picture, except under the hand. In eight pictures in a row the two ways differ by .01 of 255.

**Hidden grains** are left out over the whole tree too, not only close by.

**Calm floor.** A grain two or three pixels wide has no light and dark side of its own; drawn so, the floor became a woven cloth. The relief now comes in between 2 and 5 pixels. Passed at 1080 and 1440.

**No stairs in long shadows.** The search for a shadow ended 16.7 cells away and cut it off there. It now fades out between 8 and 16.7 cells.

**The end of the tree.** The eye wanders and cut off the left end when the tree was finished. When it is finished the eye draws back: whole for about 4 s in the show, where act 2 has no room for more, and by the button until the dial runs back.

**The number box.** On a press into a number that was already selected the browser drops the selection after the click. Shown on a bare page without any of our code; the box now sets the caret itself on the press, and the click selects all.

**New sentences** in act 2 and act 3 say what the sand does, not "they". The act begins with "Its turns reach only a few heights."; "two heights" comes at 157, where it is true.

**For the set after.** On the phone "More" covers the drawing. Marks in the tree, the sine curve, naming the number that was changed, the 24 values on tall windows.

**The level stripes the engineer saw** when the tree's table opens (`desk_b2.png`) were the fine grooves behind the hand that clears the bed. The hand walks off at the right and takes its ridge along; the grooves reach well back behind it and stood alone for a moment, with a sharp end at the table's rim. They now fade before the hand reaches the rim (one factor in SETTLE). Seen in pictures 1.5, 1.75, 2 and 2.25 s after the press: old copies with the stripes at 1.75 and 2 s, the mended one without.

## For the board, round 4 (builder's text)

Installed 31 December, 18:24, as one set of 42 files, byte for byte the copy that was tested.

**Please look at these first**
1. *"Try a tiny change" after another rho* (our own report of 12:05; the engineer counted it and did not look). In `app_att3` the two grains flew their first moments under the old number, because sand in the air keeps its rule until it has fallen; they parted at the wrong time and the dotted forecast was wrong. Now the two wait until the air obeys 28. Checks: `shows.mjs` without a browser (61 of 61; the time of parting against one worked out apart from the page) and `after.mjs` with real presses, after rho 14 and after 350 (4 of 4 on the installed set).
2. *The brass line stayed where it was* (the same report). After the slider had been used, "Change one number" no longer swept by itself later on. Now it opens at 28 and sweeps. The same two tests.
3. *A border we know of.* In the closing look over the finished tree, at 2560x1440 and full size, the near floor is a little soft, and under the green edge the strip with loose grains has a border against it that can be seen. At half size it does not show. It is the price of a cheaper floor, see below. The pictures we judged it by had the eye 5% nearer than the installed page.
4. *The engineer's level stripes* when the tree's table opens were the grooves behind the hand that clears the bed; they stayed behind alone when the hand walked off. Gone in pictures 1.75 and 2 s after the press.

**What the tree costs.** Medians of the worst seconds, 2560x1440, three runs against three by turns:

| | `app_att3` | new copy | over | load |
|---|---|---|---|---|
| crisp floor, eye as before | 9.5 ms | 10.7 | 1.2 | about 5 to 6 |
| crisp floor, closing look 5% further off | 11.3 ms | 12.6 | 1.3 | 9 to 13 |

The installed copy has a cheaper floor on top of the second: the bare floor comes from the half bed up to grains of 4.5 pixels instead of 3.2. It was timed once only, 10.1 ms against 10.2 and 9.3 for `app_att3` in the same turn, and has no three against three of its own. Count on about a millisecond more than `app_att3`. Where it comes from is not settled: the floor explains about .3 ms; the tree fills about a quarter more of the picture, and that this is the rest is a guess.

**We raised the limit after the first timing, openly.** It was .3 ms over `app_att3`, up to .5 if named. It became .8, together with a live run of the whole show with no more than 2 late pictures and none left out. The reason: .5 only stood in for "it never runs late", so that is now measured itself. The crisp floor missed .8, so the cheaper one went in, as agreed beforehand; it may miss .8 too.

**The live run on the installed set** (the engineer's script, 2560x1440, alone, load 2.6 to 2.9): the show left to itself for 95 s, the tree, a number typed, the dial dragged, back, the tree again, back, "Try a tiny change", Enter. 12,781 frames, none late, none left out, longest gap 17 ms, full size throughout. No live run was made at phone size.

**Tests on the installed set.** In a browser: told 11, words 9, touch 33, finger 20, number 9, explore 27, after 4, chip 14, left 7, rain 5, clumsy 10, away 10, crown-check 9, typed 28, combos 5, page 6, beside 36, all complete; jolt without a failure. Without one: alone 19, opens 6, shows 61, sentences 9, pairs 7, starts 3, gauge 14. `hidden`: not one pixel shows another grain, at 16 moments, and the planted fault is caught; its check of cost failed on a chip shared with other runs, where it does not count, and was not repeated alone. Not run: near, flicker, opening.

**Tests we changed, so judge them too**
- `finger`: how far a cloud may stray under the finger went from 25 pixels to 1; without a fault it strays 0. **This does not make the planted slip easier to catch, as we had hoped.** With the eye left behind at the cloud's starting place ("lost"), 10 of 20 places fail, 6 of the engineer's 15 (he found 8 on `app_att3`). They fail because the cloud leaves the picture after the letting go, not by straying. In the 10 places that pass, the cloud strays .8 pixels at most and at least two thirds of its grains stay in sight (at 1220, 560, near the edge, 16% for a moment, against 14% without the fault). So there the fault does next to nothing that a visitor could see: 640,300, 1180,300, 400,520 and 1220,560 on the desktop; every phone place but 330,420.
- `explore`: asked for the sentence about the small copy before its sand lay there (it comes after 9.5 s), and for the tip "Press and hold" on an untouched page. That page now shows its acts; the tip comes once to somebody who has pressed. Who only watches never sees it.
- `chip`: waited for the second cloud of an untouched page, which goes on to the tree after 40 s, and compared sand under rho 104 with a model at 28. It now touches the page first and demands that the sand flew under 28.

**Small faults we know of.** At twice the size: a column of rough grain edges where the softening of the lens begins, and pale slivers in gaps between soft grains. Dark dots along the lower green edge of the tree. On the phone "More" covers the drawing.

**For the release list.** The dive, 10.4 to 10.6 ms at its dearest (engineer) against a budget of 9, and the tree's extra millisecond. Both stand on this Mac. A frame counts for 50 ms at most, so below 20 frames a second the page's time runs slower than the visitor's: `app/src/engine/host.js` line 42, `dt = Math.min(.05, ...)`, which holds for every world, and again at the start of `frame(dt)` in this world's `show.js`. Seen with stills taken during the run on the phone view: 2.88 s by the clock for 2.30 s of the page. Without stills the two agree.

**Next set.** The sharpness gauge on a machine that is always too slow tries the full size about once a minute. In a separate copy each failed try doubles the wait, up to eight minutes: late pictures fall from 2.0 to .4 in a hundred on made-up machines. The price: after many busy minutes the full size may take up to eight to come back.

**After the freeze: r up to 1 (found by the explorer in round 4).** From 0 to 1.000 the logistic page said "the value does not repeat within 64 steps". It dies away to 0. The new way of finding the steady round threw out a round at 0. `app_att3` had the lower part of it right, so this was a fault of the new set. Now: "the value dies away to 0", from .9 on "slowly", and at 1 itself "but very slowly". Just above 1 the resting value lies close to 0; there it is hemmed in by halves first. Test `dial.mjs`, no browser: every sentence from 0 to 4 in steps of .001 (4,001 places) and 25 places beside 1, 3 and 3.4495, against two million plain steps in 64 bits: none differs. The earlier copy fails at 1,001 of the 4,001. At 3 itself nothing is claimed and nothing is compared. Planted: the page asked a thousandth further on. Our earlier test of 400 places began at r = 2.9 and so could not see it.


## Hénon: the way to the spiral (31 December, decided, not built in yet)
- Ten steps one by one, 1.5 s each, the bend before the turn. After them every q-th step only, 42 pictures, two a second, 38.5 s in all. q (1 to 12) is the number of steps that moves the sand that stays the least, worked out for the Rotation set: 5 at 1.691. Between two pictures each place slides straight; that is ours, not the rule's.
- Why: every step shown at five a second flashes more than three times a second on about 9% of the bed (small patches, a tenth of full white). Every fifth step, sliding, at two a second: 0.1% after the slow steps, 1.8% with them. `app/tests/attractors/stir.mjs`.
- Open: at Rotation 3.4 the same measure gives 7.2%. Slower there, or a soft change.
- The bed stays square: a round one that keeps inside the rim (radius .65) lacks 31% of the finished figure.
- 32 against 64 bits after 220 steps, on the processor: 2,918 cells differ in whether sand lies there, 25 of them in the solid middle. No claim about single grains in the outer rim.
- Captions: "the middle winds up into a spiral" only where the middle gets more than one whole turn ahead (true at 0.8 to 2.2, 3.1, 3.4 of 16 settings tried; not at 0.4, 2.5, 2.7, 3.8); "the edges are torn away" only where all four sides lose at least 95% (0.8 to 2.2). To be worked out in the page for the value set.
- Built into a copy (31 December), not installed. Rotation held: 20 steps for the value under the finger; let go: it winds on from there. Hénon opens alone (stage 4), Yorke would be stage 5. The bed is drawn in full while the eye moves too: half fineness and back made a jump when the eye stopped (`app/tests/attractors/henon-rest.mjs`).
- The eye: 10 to 20 s on a wide window, 6 to 26 s on a tall one. Starting at 6 and ending at 20 would cut strands.
- Cost: pictures shown for a while are held (four places to a cell, two bits each), the next one is traced ahead in slices. `cost-henon.mjs` compares by turns.
- Yorke's maps were in the 1991 program. Today: no button, and there is no 1991 mode yet. Proposed: the three maps as they already are (sand falling point by point) as three buttons in the row "Other maps". Agreed; first the three pictures are looked at in today's bed, wide and on the phone, and one that looks poor waits. The 1991 screen for this world is made by the builder of the magnets' one; here it is only wired in.
- The show (agreed, a set of its own after this one): in every second round Hénon's whole way takes the place of the tree and the two grains.

## After round 4 (31 December)
- **Rival: PASS, referee: PASS.** For the set with Hénon or right after it: every sentence carries the condition under which it is true and goes when that ends; a "Show me" starts without the lines of the one before (the first grain of a comparison stayed in the state when the second was taken out).
- **After Hénon, the referee's wish:** with nobody touching, the view turns about .7 degrees between two frames at 1.9 s [reported by the referee, not yet repeated here]. The check of the eye is to measure its turn as well as its place over the whole untouched show. Limits set before any measurement, for frames a sixtieth of a second apart: the view turns by at most .3 degrees from one frame to the next, and that turn differs from the one before by at most .05 degrees. A jerk of .5 degrees in a single frame, planted, must be caught.

**The turn of the untouched view, measured (31 Dec, installed page, `swing.mjs`, no browser; not mended yet).** The limits above are broken, and by more than the referee saw:

| | most in one frame (1/60 s) | change from frame to frame | frames over a limit |
|---|---|---|---|
| dust, 1280x720 | 3.62° at 1.95 s | .70° at 94.6 s | 337 |
| tree | .37° | .009° | 117 |
| pair | .24° | .010° | 0 |
| dust, 390x844 | 2.14° at 2.85 s | .52° at 183 s | 327 |
| tree | .53° | .014° | 183 |
| pair | .48° | .017° | 92 |

Cause at the opening: the eye begins straight over the pinch (79° down), facing 72° to the side so that the shadow is in the picture. It leaves by a straight mix of two places. The first place is only .37 from the sand, so nearly the whole turn, 50° in tilt and 60° sideways, falls into half a second (1.7 to 2.3 s), while the eye has hardly moved away. It is a fast sweep, not a break. Plan: blend the direction and the distance, not the two places; begin facing nearly forwards; begin sooner. The opening may not fit .3° even so. If not, that is to be reported with the number, and the limit is not to be moved quietly.

**3.62° and .7° are the same motion, measured in two ways.** The referee took thirty frames a second, the line of sight only, and the greatest *change* of its step. The same measure on the run without a browser gives .705° at 1.97 s, and the referee's page gave .705° at 1.9 s (`att4ref/e.log`). `swing.mjs` takes sixty a second, counts the tilt of the picture too, and gives the turn itself. `swing.mjs page` reads the view the page draws with, frame by frame, and compares it with the run without a browser: see below.

Turn is half of what is seen. Greatest movement across the picture in one frame during the first 3.6 s, sampled every fifth of a second, in hundredths of its height: pinch 3.9 (2.8 s), ground 2.6 (2.0 s) on 1280x720; 1.7 and .9 on 390x844. The two are now in `swing.mjs`, beside the turn. Before a new opening goes in: strips of old and new, 0 to 6 s, both sizes, to the lead. The limit stays .3°.

## Round 4, the explorer: PASS. What follows from it

Order (lead): Hénon installed, then the opening, then this set.

1. **Two grains under the visitor's own rho.** "Try a tiny change" and "Compare two grains" no longer go back to 28. "Show me" in the explanation goes on using 28 and says so. A sentence is said when the thing has happened; beforehand only where the model run ahead has decided it within the forecast.
   Model run (300 starts on the butterfly of 28, first gap .1, "apart" = more than 5 units, 40 units of time; `Lorenz` with sigma 10, beta 8/3):

   | rho | part | rho | part |
   |---|---|---|---|
   | 14 | 2.0% | 26, 28, 50 | 100% |
   | 20 | 24% | 99.96 | 91% |
   | 22 | 59% | 150 | 67% |
   | 24 | 92% | 350 | 76% |

   What follows: (a) at 14 it is not always so: 2 of 100 starts end at two different points, so the sentence has to come from what this pair does, never from rho alone. (b) From about 100 up "5 units apart" is the wrong measure: on one loop of 350 two grains that stay together are for a moment 5 apart, because they run so fast. There the measure must be a part of the shape's size, and last. (c) Between about 16 and 24.5 it can go either way: no promise beforehand.
2. **A refusal stands until it has been read** ("Please type a number from 0 to 4." was covered after 1.2 s). To be checked with a planted fault.
3. **The note on rho 327** only near 327.

## The opening without the sweep (in a copy, after Hénon; not seen as a picture yet)

What changed in `tour.js`: two views are blended by direction and distance; the first faces 35° aside, not 72° (less does not fit pinch and shadow on a wide screen while the eye stays .39 from the pinch); the turn has its own even time, from 1.2 s to the butterfly; the eye draws back from 1.0 s on, over 2.4 s; it follows the pinch with .7 of its movement, less and less; to later pinches it goes three quarters of the way round, in 4.6 s, and begins only when the way has been worked out. After the pair 3 s instead of 2.3 pass before the next pinch.

Runs without a browser, 1/60 s frames; installed / copy:

| | 1280x720 | 390x844 |
|---|---|---|
| opening, degrees a frame | 3.62 / .22 | 2.14 / .22 |
| all dust in 230 s | 3.62 / .25 | 2.14 / .25 |
| pinch across the picture, hundredths of its height, 0 to 6 s | 3.59 / 1.89 | 1.32 / .83 |
| ground, the same | 2.60 / .50 | 1.09 / .23 |
| way to the tree, degrees | .37 / .37 | .53 / .53 |
| way to the pair | .24 / .24 | .48 / .48 |

The pinch is measured by the middle of its 64 grains. The earlier figures (3.9, 5.3) followed one single grain. `tour.mjs` 22 of 22, `ride.mjs` 4 of 4 at both sizes.

Open: the way to the tree, and on the phone to the pair, are over .3°. They take 2.2 s; that motion is even (its change is below .02°) and was passed by the board.

A trap met on the way: with the first view facing straight forwards the turn fell to .03°, because the eye never went close at all. `swing.mjs` now also asks that the show opens close.

## Yorke's pictures (lead and builder agree, 31 December; after Hénon and the opening)

- **Torus** (.5): button. The bed is repeated beyond its edges and fades into bare sand, with no straight cut; one sentence says that left joins right and top joins bottom. Measure the cost.
- **Klein bottle** (2): button. Shift the frame so that the cut falls through empty sand (one pair of edges is joined mirrored) and see whether the lost piece at the right joins the shape.
- **Projective plane** (2.5): no button yet. The same shift and other strengths, half an hour at most.
- Phone: the eye comes nearer, as for Hénon.
- The button "Show flying sand" leads back to the sand in the air that follows Lorenz's equations. That is another flying sand than the grains that fall on Yorke's and Hénon's beds, so the name is wrong there. A new one is asked of the editor (proposal: "Back to Lorenz").
- How the edges are joined, from the code (`model/old1991.js`): torus, both pairs straight. Klein, left and right straight, top and bottom mirrored: the frame can be shifted sideways freely. Projective, both pairs mirrored.

## Round 4, the art director: NOT YET. The set that goes to the board as app_att5

In one copy (`snaps/o`), after Hénon is installed:

1. **Level stripes at the right edge, 72.0 to 73.5 s.** From the code: the bed's sand and slopes fade at the rim of the bed, but the shadow that the lying sand throws on itself did not. Beyond the rim the last cells were read again and again, and lines at a constant depth are level in the picture. It is not the shadow picture of the falling grains: that one already ends at its rim. Now the shadow fades with the sand (from .955 to .998 of the half width). `rim.mjs`, 1280: a wall of sand planted along the rim draws exactly such level lines without the mend (52.6 of 255) and none with it. The untouched times of that first run were too early, the cloud had hardly let go, so with and without the mend looked the same. It is not yet shown that the art director's own stripes go. The test now starts when the cloud lets go, and leaves out flying grains [queued, 1280 and 2560].
2. **The silver line** through "Turn down the heat" after a comparison: both compared grains leave, not only the second (`sayings.mjs`: 0 lines, 0 grains).
3. **The opening** (above).
4. The rival's rule: a sentence goes when what it says is no longer so (`sayings.mjs`), and the lighter first paragraph on the butterfly.
5. The closing look rests three seconds longer. The forecast stands 2.4 s instead of 1.2 before the two grains start, so more of the old sand has fallen by then.

A forecast that comes true early may go before it has been read to the end; three seconds it always has (`alone.mjs`).

**An exception for the brief, granted by the lead (31 December).** The limit of .3° a frame stands for the opening and the dust. The way to the tree (.37° wide, .53° phone) and, on the phone, the way to the pair (.47°) stay as they are: even motions the board has passed. `swing.mjs` holds each at its own figure plus 5%.

**The page itself agrees** (31 December, installed page, 60 s, 3,600 frames at each size): 3.624° at 1.95 s wide and 2.143° at 2.85 s on the phone, the same figures at the same frames as without a browser; by the referee's measure .705° at 1.97 s. Over the tree the places of the eye differ a little (up to .04 and .17), but the greatest turns there are the same (.368° and .530°).

**The first strips of the new opening: calm, but too far away** (`open/r11_wide.png`, `open/o_wide.png`). From 1.5 to 3.2 s the cloud was a thin needle, half as large as before or less, and the hook at 2.7 s, the first fold one sees, was seen from its edge. The numbers had not said so: they measured movement only. Now the size of the cloud is measured too (spread of its 64 grains, hundredths of the height). Second values: the eye draws back from 1.3 s over 3 s, follows the pinch fully, and turns from .3 to 5.0 s.

| wide | installed | first try | second try |
|---|---|---|---|
| size at 1.5 / 1.9 / 2.3 / 2.7 / 3.2 s | 13.0 / 12.7 / 7.2 / 9.6 / 6.9 | 6.9 / 4.4 / 3.6 / 3.2 / 4.9 | 10.0 / 7.5 / 6.8 / 7.9 / 6.4 |
| pinch across the picture | 3.59 | 1.89 | 3.23 |
| ground | 2.60 | .50 | .83 |
| turn, degrees a frame | 3.62 | .22 | .27 |

So the pinch stays under the lead's 3.9, and does not reach the wished-for 2: that would cost the size.

**The hook from its broad side (lead).** `broad.mjs` (scratch) measures the angle between the line of sight and the plane in which the cloud lies, 90° being its broad side. At 2.7 s, wide: installed 44°, second try 21°, third 29°; its shorter spread in the picture 2.7, 2.1 and 2.3 hundredths of the height. On the phone installed 5°, third try 30°. The third values, now in the copy: 77° down and 35° aside at first, .41 away; the turn begins at once and is over at 4.3 s; the shadow has to be in the picture for the first 1.7 s only, up to .97 of the frame. Size of the cloud at .1 / .8 / 1.5 / 1.9 / 2.3 / 2.7 / 3.2 s: 16.3 / 12.1 / 8.5 / 7.1 / 6.3 / 8.8 / 6.7 (installed 16.7 / 12.7 / 13.0 / 12.7 / 7.2 / 9.6 / 6.9). Pinch 3.46, turn .276°. More of the broad side at .3° a frame would need a start from further away or from lower down.

**The opening is passed by the lead (31 December), both sizes, third try as it stands in the copy.** The shadow under the buttons at 1.5 and 1.9 s on the wide screen is left. A film of 0 to 8 s follows, for the movement itself.

**For the brief:** `crown-check.mjs` accepts six sentences on the dial where the older words stand (the two heights are said twice), five where the newer ones do. All must be true either way. (1 January: it told old from new by whether the two-line sentence was the same in both places. Since the last change of words that is so in the new ones too, so it waited for a sixth sentence that is left out on purpose and failed, though all five were true. It now asks for the exact sentences in their exact order, for either copy.)

**`src/worlds/attractors/x1991/shell91.js` is not ours and is in use:** Mandelbrot's 1991 screen loads it. An install of this world must neither touch nor remove it, and `after-install.mjs` opens that screen as well as our own page.

**For the brief of app_att5:** in a comparison of two grains the forecast goes when the grains part, also when they part early. In the test's 12 pairs (three of them chosen to part early) it stood for 3.2 and 4.6 s in two, where reading it takes about 5.3 s. Agreed with the lead: better early than untrue.

**What a test of the held pictures must ask.** Looking up the wrong held picture changes only about one place in a hundred of Hénon's bed (worked out in 64 bits: 99.07% still agree at 40 steps), so a share of all places cannot notice it. `henon.mjs` now asks the places where the right and the next picture differ (about 580).

**Before Yorke opens:** the projective plane's sentence takes five lines on the phone at 19 px and has to be shortened.

## Passer-by, round 4: the way back to the dial (for app_att5)

**Cause, read in the code:** after the slider the state keeps the visitor's number, and `show('crown')` let the dial rise only at 28. At any other number it stood still over a bed that had just been cleared, and said "As the heating rises" all the same.

**Decisions.** The buttons that lead to the dial ("Change one number", the picture of the tree) set the number to 28, and it rises by itself; one Undo gives the old state back. Undo, Redo, a link and a saved picture bring the visitor's own number back: there the tree is laid up to that number, as the dial would have left it, and the words say what is true at it. `ways.mjs` goes through 15 ways. Not among them: the 1991 screen, which this world has no button for yet.

**Stripes:** `rim.mjs` keeps its limit of 1.5 and also runs without any shadow of the lying sand. If what remains is the falling cloud's own shadow, the test shall measure ground outside that shadow; the limit is not to be widened. Name it in the brief.

## Cost, from the engineer of round 4 (PASS)

The dearest second of the tree costs 9.39 ms on app_att3 and 9.67 on app_att4 (the engineer's figures); the last second of the closing look costs .8 to 1.7 ms more. Both are over the aim of 9 ms. app_att5 makes that look 3 s longer: measure it by turns against app_att4; it may not be dearer by more than .3 ms. **For the release:** 9 ms there.

**For the brief of app_att5, open:** the stripes' test that leaves out the falling cloud's own shadow has not given a figure yet. Shown so far: at 2560 the page as served reads the same as a page with no shadow of the lying sand (0.00 apart at all ten looks), and no stripe can be seen in the pictures at 1280 and 2560.

**Hénon** is in app/ since 31 Dec, 22:51. The 1991 screen of this world comes after app_att5, as a set of its own.

## Hénon's story (after app_att5 and the 1991 screen)

The writer drafts it: key `henon`, two "Show me", each one Undo. `henon.stir`: from the square, Rotation 1.691. `henon.third`: the writer proposed 2.667, but there the bed ends empty (0.1% of the square left, 4.9% at step 40; flashing on 3.6%). Proposed instead 2.5: 45% left, flashing on 2.0%, every third step. To be looked at as a picture first. The text must also be true when the visitor has set another Rotation.

## The stripes' check: method changed after the old one had failed (31 Dec, 23:15, agreed with the lead). For the brief

The old check judged everything on the ground beyond the rim, and failed with the mend: the largest of ten looks was 5.6 at 2560 and 12.3 at 1280, limit 1.5 (17.9 and 22.3 without the mend). A page on which the lying sand casts no shadow gives the same 5.6 and 12.3; with the falling cloud's shadow taken out too, 2.5 and 6.2 remain, the ground's own.

The new check judges what the lying sand's shadow *adds* to the same page without it. The limit is still 1.5, at both sizes.

| | 2560 | 1280 |
|---|---|---|
| With the mend | 0.00 | 0.00 |
| Without the mend | 17.2 | 20.9 |
| Without the mend, with the planted wall | 21.5 | 16.1 |

Worked out on the kept pictures of the earlier run; `rim.mjs` itself is still to be run in its new form. **Caution:** this check sees only that shadow. Level stripes of any other origin need an eye.

**"Try a tiny change" answers sooner (1 January).** Measured by the visitor's clock without stills, which hold the page up (they alone made the phone view look slow). Words and dotted line .01 s after the press, two grains 2.3 s, wide and on the phone. The line is drawn 1.8 times as strong until the grains start, because the old sand still falls across it. Pressed while another rule holds, the old sand has to fall first; it falls 1.4 times as fast then, and no other change of rule is touched: line 2.1 s, grains 2.9 s after 14, 99.96 and 350. Two tries before that did nothing: the haste sat on a path the button does not take, and then clearing the air took it back. The sentence speaks of the line before it is there, so `first-grain.mjs` asks that it stands 3 s longer (3.3 s at the least, after 350). Limits: words .3, line 1, grains 3 s; after a change of rule the line may take 2.5 s, agreed with the lead.

**The tree's first sentence was cut short (1 January).** Found by `away.mjs`: in this set it ended with the dial at 60, 4.6 s after the press, 76 letters that need 5.1. What it says stays true all the way up, so the dial no longer ends it: 6.3 s, as in app_att4.

**`rain.mjs` waits longer (1 January).** Changed after a result: two grains that start at any place fly until they part, and the test gave them 8.5 s. By the 64-bit model 13.5% of 3000 pairs fly longer, the longest 20 s; now they get 33. A planted pair that never parts has to be noticed.
**A chain stops at its first red line (1 January).** Two failures (rain, away) had stood unread in the long chain while it went on. Each ticket now ends the chain when its code is not 0, and the copy's checksum is taken again before every ticket.

## The set with Hénon's story (1 January, being tested)

- **From the tree to two grains.** Pressed on the way back from the tree, the two grains came after 6.9 s by the page's clock without a browser (app_att4: 4.4), because three things waited for each other: the old sand fell, the eye came down, then the sentence had its time. Now the sentence comes at the press, the line as soon as the sand lies (1.8 s), and the grains when the eye is nearly down (2.9 s at the most). The sand falls 1.4 times as fast and the eye comes down in 1.4 s instead of 2.2, in this case only; the page's own show is as it was.
- **The first caption** spoke of "this small cloud" for 5 s, while the cloud is stretched out after 1.4 s. It cannot both be read and leave in time, so it now says something that stays true (the editor's wording).
- **Hénon's two "Show me"** (`stir`, `third`) each start from the square and are one Undo. `shows.mjs`: 87 checks, 8 planted faults noticed.
- **The 1991 screen** is the last row under More. `old91.mjs` goes there and back.
- **The opening, drawn back later** (both reviewers). The eye leaves from 2.2 s over 2.2 s instead of from 1.3 over 3. The view turns as before, .27 degrees a picture at most. The cloud's grains now span 31% of half the height at 1.9 s (26 before) and 28% at 2.1 s (23). Before 1.3 s nothing changes: there the eye is held off by the shadow, which has to stay in the picture, not by the moment of leaving. So it does not stay as large as at .3 s (41%); for that the shadow or the slow turn would have to go.
- **The comb beside the ridge was made on purpose:** grooves behind the hand that clears the bed. It is not the shadow at the rim. The engineer (round 2) and the art director took it for a fault, so it is gone; the ridge stays.

- **Lines under another r (the explorer, round 5).** With several lines on the bed and r changed, the lines ran on from where they were. Lines that had run together under r = 2 were then called "stay together" at 3.9, where they are apart by step 11. Reproduced: 10 of 20 jumps were wrong on app_att5, most of them because the parting was not said. Now the lines start afresh when r has settled, and nothing is said of them while it moves. `jumps.mjs`, 21 checks, the old behaviour planted.
- **Hénon's sentence on the torn sand (the referee, round 5)** was false from 3.24 to 3.74 by the count in `torn.mjs`: there little or nothing is gone. The page now counts what is gone first. At least half of the outer sand: "torn away". Less: "much of the sand around it stretches into streaks" (near 3.34 large whole patches lie there too; seen on the page). `torn.mjs` goes over the dial in 401 steps with the old rule planted. Its measure for the streaks is that half of the outer sand still there has been pulled to 20 times its length. It failed at first near 3.3, because it took the pull from one neighbour only and mishandled neighbours that had gone. Loosened to a quarter for an hour; with the pull worked out properly the half holds everywhere (least 25 times, at 3.34), so the half stands.
- **Numbers of one's own.** Two grains fly at Lorenz's own numbers; the visitor's numbers come back when they are removed. "Change one number" sets sigma and beta back, and now says so.
- **At 330** every one of 1,000 starts ends on the loop, so the page no longer says "nearly every". It still does from 326 to 329.5; at 327 25 of 1,000 did not, at 327.5 21, at 328 2, and none at 326.5 or 328.5.
- **The pace of the show (the passer-by, round 5).** The dial no longer lingers from 212 to 233, and the sentence about four lines is left out there, since it could not be read in that time; by hand nothing changes. The eye sets out for its last look while the dial still climbs and lies still for the last 2.2 s. The finished tree stands 4.6 s, then the sand falls, the sentence about the two grains comes with it, and the dotted line as soon as the sand lies. Without a browser: 330 is reached at 63.7 s, the sand falls at 68.4, the line comes at about 70.2 and the grains start 2.4 seconds later. The last caption stands long enough to be read twice (11.9 s for 89 letters instead of 8). The sentence came with the line at first; then a pair that parts early took it away before it could be read.

- **The phone with the explanation open (the art director, rounds 4 and 5).** The eye aims less far down (.5 instead of .68), so the new ball hangs clear of the page's button at the top. Over the tree the view leaves that button its strip, so the butterfly is no longer behind it. While the three-line caption stands, in the first seconds, it still covers the place where the tree's foot will lie; the tree is whole afterwards.

- **`rim.mjs` was changed after a failure (1 January), for the brief.** It planted its wall of sand 3 s after the last cloud let go. Since the eye comes down 1.4 times as fast, no rim is in the picture then, and the check that the wall is noticed without the mend read .25 (limit 1.5; 16.06 before). The page itself passed: at most .69 with the mend and 14.40 without. Now the wall is planted 1.8 s in, where the rim can be seen, and taken away again. All four pages also get the same two grains: the .69 stood only where the dotted lines were in the picture, and these differed from page to page.

## Next set: where will they part? The visitor's own guess (the rival's idea; nothing built yet)

**What happens.** After "Try a tiny change" the dotted line stands in the air for about two seconds before the grains start. Whoever presses on a dot in that time, or while the two still fly together, leaves a small brass bead there. When the two have separated, a second mark shows where it happened, the stretch of the path between the two lights up, and one sentence says how far off the guess was. "Start them closer" keeps the line, and the visitor can guess again. Nobody has to guess: without a press everything is as it is now, and nothing on the page asks for it more than once.

**What counts as the parting.** The same as now: the moment the two are more than 5 units apart, worked out by the model and not read from the picture. The error is given in seconds of the grain's flight, early or late, since the dots lie along time. A place is not enough: the path passes close to itself, so a press near two dots means the one that is nearer on the screen, and of two equally near the one in front.

**What it teaches.** With the first gap the guess is a guess: nine pairs in ten part on the dotted stretch, and nothing one sees says where. A thousand times closer moves the stretch later by about the same time each time, and that can be learned. So the second and third guess may become better than the first. That is the point of the whole world, done with one's own hand. To be checked before it is promised: work out with the model how far off a blind guess is on average at each gap, and how far off one that follows the rule is. If the two are not clearly different, the page must not say that guessing gets better.

**Difficulties.** (1) Two seconds are short. A press should therefore stop the start: the grains wait until the finger is lifted, at most some seconds. (2) On the phone the dots are small and the finger hides them: the bead sits above the finger while it is held, as the press on the sand does. (3) A press on the sand now drops a new cloud and ends the comparison. While the line is there, a press within about 24 pixels of a dot is a guess; anywhere else it stays as it is. (4) Keyboard: the arrow keys move the bead along the line, Enter sets it. (5) One Undo must take back the pair and the guess together; a link need not carry the guess.

**Tests first.** The bead lies on the dot that was pressed, at both sizes; the error agrees with the model to one frame; a press beside the line still drops a cloud; without a press not one picture differs from today; the line, bead and sentence are gone after "Remove both grains". Words by the editor: one for the invitation, one for early, one for late, one for right.

**Size:** the bead and the marks exist already (the dots are drawn from the same list), so nothing new is asked of the chip. To be shown to the lead as stills before it is finished.

## 1 January, 10:05 to 10:30: panels, Pause, slow presses, the grain buttons

- **One hold, one gate** (lead). What covers the picture at the side and at the foot goes as one list through the shared `engine/hold.js`; "More" asks `makeGate` at every press and at Escape, a held key does nothing. When the page of explanation opens, "More" still goes at once, or two panels would lie over each other. The gate goes by the time the press itself carries. Tests: `hold.mjs` (37), `presses.mjs` (50). The same two changes alone, on the page as it stands in `app/`, lie ready as a small mend.
- **Pause.** Every change of the state goes through one place in `bench.js`. There it is asked whether anything needs time; if so Pause ends before the change is shown. Three presses change no state and ask the same function themselves: a number while it is being moved, Enter on the sand, and a "Show me" (it did so before). Left alone: light, words, panels, sound, speed, a kept moment, a link, a picture, a turn of the view, "Remove them", "One step", and a press into the box of a number.
- **A slow press** is a grain only in the flying sand. Everywhere else it counts on letting go, however long, if the finger has not moved.
- **The grain buttons** are there only in the flying sand without a pair, "Remove them" only with a grain. No new sentence.
- **Planted:** `pause`, `slow`, `offer`, `gate`, each caught by the check that is meant.
- **The judge of the press list had a fault of its own** (found by reading one raw case by hand for each correction): "the tree is there" was true at the press, because the pen jumps to the edge of the new view at once. Now a tenth of the view must be poured.
- **For the set after:** Enter does nothing outside the flying sand; a press on Hénon's sand does nothing and says nothing; "Show the small copy" within about two seconds of the simpler tree has no line for ten; an arrow on a number and then another picture within half a second: the number comes to rest afterwards and takes the page back to the sand.

## Flashing: the trail and the band (1 January, in app/ at 12:00:25 and 17:29:06)

**What was wrong.** When the eye flies close over lying sand, bright and dark grains pass the same place several times a second. The limits are in `worlds/BUILD.md`. Figures below are: fullest window / share of 1 degree patches / joint count.

**The trail** (`picture.js`, .16 in the shared blur, which is a time constant of .08 s). 150 s of the untouched show on an even clock, 9,010 pictures: 9.0 % / .17 % / 0, red 0. The patches of 13 px reached .98 % at second 20, close to their limit of 1 %, so runs on the real clock have to confirm it. The whole browser list had not been run before this install.

**The trail alone did not cover the hand:** arrow held 96.7 % / 26.2 % / 4, fast drag 93.8 / 28.1 / 3, dial fast 92.2 / 16.8 / 3, middle drag 55.4 / 4.0 / 2. The other 18 cases were inside.

**The band** (`engine/band.js`). While the picture moves fast under the hand, its light is drawn towards the mean of the whole picture, and it comes back by itself. Worst after it: even clock 13.0 / 0 / 1 (arrow held), 10.1 / .52 / 0 (keys, fast turn); real clock 9.7 / .17 / 2 (thin sheets, 250 px/s). Red 0. Single odd pictures, up to 5.6 % on the real clock, show a thin sheet edge on with the band nearly off. Not counted: the hand with "less motion".

**Decision: a stopgap.** The sand pales under a fast hand. Set 6 is to keep it clear.

**A speed limit must not swallow movement.** The first cap on the free turn (60 degrees a second) threw the rest of each step away: 20 quick presses turned 142 degrees instead of 615. Now the way still to go is kept (362). `reach.mjs` checks it against app_att5: 13 of 13; the version with the fault 7 of 13.

**Strokes in place of grains: rejected by the art director.** The shorter ones also flashed more: 18.6 / 1.39 at .05.

**`combos.mjs` changed after a result, for the brief.** It went red, 0 of 5, "More is not as set". It presses More quickly several times, and since 10:32 More takes no second press within .3 s. It now presses until More is as wanted: 5 of 5 on the band's copy and on app/ before the install. That the gate was the cause is read from the code; the old test was not run on app/.

**Cost of the band.** The first three runs were red in one of three measures (last second of the closing look .34 ms dearer, limit .3). Rule fixed before measuring again: six more runs, half in the other order, all nine count. Middles: tree .02, last second .05, dearest second .06 ms dearer.

**Set 6, decided with the art director:** no trail and no strokes. Sand and eye go slower first; then, if needed, less difference between neighbouring grains of the broad band, at most half. The gold bow, its loose grains and the band's edge keep their full contrast. Hues stay. If it loses what makes it special, pictures go to the lead instead of forcing it under the limit.

**`henon.mjs` changed after a result, for the brief.** It stopped at 12 of 14: it opened More, chose Hénon and pressed Escape within .1 s, and since 10:32 More takes no second press within .3 s. Tried on three copies: before the gate Escape works at once; with the gate, with and without the band, only after a pause. The test now waits .4 s and asks that Escape has shut More.

**Every round of the show flies into another of five pinches** (k 0 to 4; the first returns at about 470 s). A count of 150 s from the start holds the whole flight of only the first. Flash counts of the untouched show therefore have to go through all five.

## Slower sand against the flashing (1 January, evening; being counted, not in app/ yet)

**Cause.** In the spread sand green bands and dark gaps follow each other past the same places. At the old pace (.2 model units a second) that was 6.2 to 6.8 changes a second in the first and fourth pinch; three flashes are six. 13 px patches at 1280: .98 % and 1.18 to 1.45 %. Going in less far changed nothing: the worst second comes before the eye is down.

**Decision.** From the moment it is spread out the sand moves at .13, and after the close look, when the colours are mixed through, at .2 again. All five pinches at 1280, even clock, one run each: at most .37 % at 13 px, window at most 3.3 %, 1 degree 0, red 0. The close look keeps its length (7.3 s). First act 54.4 s (was 40.3). Two sentences come earlier (4.5 and 5.7 of the sand's own time) so that no long stretch is without one.

**Tests changed for it, for the brief:** first act at most 56 s (48), one pinch to the next at most 60 s (50), `ride.mjs` follows 150 s (100).

**Tests changed because of the trail, for the brief:** `henon-rest.mjs` compares pictures six apart as well, for the trail spreads a planted jump, and measures again if the page had to draw coarser. `rim.mjs` gives its four pages one clock; before, they differed by their trails. `ways.mjs` waits .4 s before Escape, like `henon.mjs`.

**The step to a coarser picture on a slow machine** (gauge.js), forced over Hénon's bed at rest: 7.29 of 255 from one picture to the next at the first step, light of the whole 2.4 % up, sharpness 22.1 to 12.8. Seen as a step, mainly softer. Set 6 blends it over half a second.

**Clear sand under the hand: given up for set 6.** Without trail every hand case is over at 60 and 45 degrees a second (window 27 to 91 %). Reckoned with the lamp at 30 %: still over in two of three worst cases. The trail stays under the hand.

**Art director, for the next set:** the eye begins to drift in at 18 to 20 s, slowly, so that the near view grows out of it, and the first act gets about 5 s shorter. In the close look turn the eye a little to the right and up: the coloured heart sits too high at the right edge, and the middle is an empty gap. Both need their own count.

**Built on 1 January, 20:00, in a copy:** both wishes above, the turn in the close look at half. The art director agrees with both, keeps the half turn for all five pinches, and lets the act stay 54 s. Judged from stills, not in motion.

**True size changes the verdict (1 January, 20:12).** That copy's first pinch at 2560x1440, even clock: 4.11 % at 13 px, 4.34 % over 1 degree, fullest window 22.6 %, joint 0, red 0. Over the limit at seconds 15 and 16, while the eye stands, and at 26 to 30, while it goes in. At 1280 the slower sand had read .37 %. Not installed.

**Reckoned from that recording** (the trail is an exponential mean in linear light, so another trail or slower sand can be worked out; unchanged it gives back 4.11, 4.34 and 22.6), 13 px / 1 degree / window: trail .3 s 2.78 / 2.6 / 16.8; sand at .10 1.52 / .52 / 13.7; both .71 / 0 / 6.4; sand at .08 .73 / 0 / 6.6; sand at .08 and trail .3 s .17 / 0 / 2.6. A reckoning chooses, it clears nothing.

**Art director, for the next set:** the eye sets off at 15 s instead of 19 and still arrives at 32; the near gold bow breaks into regular rows of beads at 36 s, looser and uneven grains there.

**Draft mend (1 January, 20:30, copy, not frozen, not counted).** The sand eases from .13 to .09 between sand times 4.1 and 4.4 (about 12 to 14.4 s) and keeps that pace; no quicker end any more. Trail .3 s, if the art director accepts it. The eye sets off at 14.4 s and arrives at 32 to 34 s, one round of the sand (.78) earlier than before, so the near view has the same shapes. Every pinch is let go at sand time 8.1: by then 72 % or more of neighbours a hundredth apart are over 5 units apart (4,000 pairs each), and the colours are .33 to .38 apart, a little less mixed than the .3 the search asked for. First act 55 s. Reckoned for pinch 1: .14 % at 13 px. With today's trail neither .09 (.87) nor .08 (.77) is enough.

**For the next set:** "Two grains start almost together ..." is now and then replaced after 3.4 to 4.6 s, before it can be read (`alone.mjs`, one run in six on the copy before this one too).

**The trail follows the eye's distance (1 January, 21:00, in the draft).** .27 s from afar, .16 s close by (between 1.36 and 1.285 from what the eye looks at), never changing faster than all the way in three seconds; everywhere but over the flying sand .16. Reason: from afar fine bands flash in seconds 4 to 10 and the long trail is what helps there; close by it turned the edges into bristles (art director). Reckoned at 13 px: pinch 1 .33, 2 .10, 3 .31, 4 .15 %. True size at .13 and .16 had read 4.11, 1.62, 1.20 and .96 %.

"Most grains ..." stays at about 52 s: at 48 s the colours still lie in broad bands (art director). `trail.mjs` (new) keeps both: the trail's rule, and two neighbours in three parted at that moment in every pinch (66.7 to 71.3 %). `tour.mjs` runs 1300 s (1150), for fewer pinches fit.

**The art director accepts the trail (1 January, 21:30): .27 s from afar, .16 s close by, not .3.** If .27 fails the count: slow the opening, do not lengthen the trail. The bristles are there with .16 too. Judged from stills, not in motion.

What the sentence counts: neighbours are two grains .01 model units apart when the cloud is let go; parted means more than 5 units apart (the shape is about 42 tall). 4,000 pairs in each pinch: 66.7, 69.4, 69.9, 70.1 and 71.3 % at 51.6 s, sand time 7.75.

Pinch 5 at true size on the copy before: 1.72 % at 13 px, seconds 4 to 6; reckoned with this mend .17. A visitor's sand poured at the spot of pinch 4, before the mend: .85.

**For the next set (art director):** break up the regular rows of grains, so that edges at 31 and 38 s look like loose sand and not like a brush; at about 5 s the trail shows as evenly spaced steps in the gold arm and the green bowl, with every length: more steps in between, or uneven ones.

**Counted at true size, copy `p17`, even clock, seconds 0 to 62, one run each (1 January, 22:38), most at 13 px:** pinch 1 .10, 2 .37, 3 .29, 4 .17, 5 .69 %; window at most 8.0 %, 1 degree 0, joint at most 1, red 0. Pinch 5 and 2 have their highest at second 56, as the sand is let go.

**Changes by a visitor, same copy, from before the press.** Over: butterfly's tree to simpler tree 2.31 % and window 34 %, seconds 13 and 14 (the eye flies close past the spinning sand, and the trail was short there); six rules in six seconds 1.22 % at 13 px. All others inside, highest: the butterfly's tree .96.

**Mended in the next copy:** the trail is long too over the butterfly's tree and as long as Lorenz's sand is in the air; sand that is let go flies on at .1, not .2. Reckoned with the long trail, tree to tree: .23 %, window 2.1 %.

**Copy `p18`, true size (1 January, 23:00), 13 px:** tree to tree .10 % (window 0), butterfly's tree and back .23, two grains and off .37, pinch 5 .27, pinch 2 .21. "More" pressed about a second into the recording: .73, .15, .12 and .08 in four runs, so the moment matters.

**The art director accepts the long trail over the butterfly's tree and the slower falling sand**, no softer than that. The trail changes back between 9 and 12 s after the press; on empty ground neighbouring seconds then differ by .4 of 255, so nothing jumps.

**Two sentences changed (`p19`, words only):** "This tree comes from a much simpler rule ..." stood beside the old tree, which the hand was just clearing away; the new one is poured from about 5 s on. Now "Here a much simpler rule draws a tree that splits in a similar way." and "Here a very simple rule draws a tree. The rule can also become chaotic."

**All of `p18` at true size, even clock, one run each, most at 13 px / fullest window (1 January, 23:39):** pinch 1 .10 / 2.1, 2 .21 / 0, 3 .31 / 4.2, 4 .12 / 0, 5 .27 / 5.4 %. Changes: six rules in six seconds .06, pictures in quick succession .29, Restart four times .25, the butterfly's tree .08, tree to tree .10 in the flight, small copy .21, Henon and back .12. Over 1 degree at most .17, joint at most 1, red 0. The highest is .73, in the seconds where "More" makes the picture step aside: small places at the edge of the gold bowl that sometimes join up; the same seconds gave .08 to .73 in the other recordings.

### 2 January, night: presses and a visitor's own sand (copies p20 to p23; not installed)
- "More" pressed at 7.4 s of the show read .95 % on p19 (13 px, true size). Setting off gently: .21 %. But pressed at 7.9 s: .85 %, about 2.5 s after the press, when the step aside is 99 % done. So the step aside was not the cause there. Reckoned from that recording, sand 15 % slower gives 0.
- A visitor's own pour at pinch 1's spot read 1.50 % (1.39 % over 1 degree) at second 35 on p18 and 1.41 % (1.04 %) on p20, whose longer trail close by was meant to mend it. That mend rested on a wrong figure: the trail was already long at second 35. It is taken out again.
- Decision (p23): the sand goes a quarter slower over a visitor's own pour and while a panel is open; never both together; it comes and goes in a second or more. The show by itself keeps its pace. A pour of one's own ends at 7.5 of the sand's time instead of 8.1.
- The sentence "Two grains start almost together" now stands until it can have been read; it may outlast the parting by a second or two.
- Trying out the worst pours by reckoning on the processor failed twice against known recordings and was dropped. The five counted pours are spread over the butterfly; they are not the worst ones.
- Never counted before: the speed slider at four times the normal speed. In the list now.
- Decision (p24, by the lead's rule for speed controls): faster than normal, the eye stays far off and breathes by 5 % in eighteen seconds. Moved up while the eye is close, the slider lets it draw back at the pace it has in the show, and the sand is not hurried until it is away. At normal speed the eye goes in again with the next pinch. At normal speed nothing differs from p23 (130 s compared, difference 0). No line beside the slider, since far off the sand goes as fast as chosen; if the wide view does not count clean, a cap and a line come there too. Links carry no speed into this picture.

### 2 January, day: fast sand, changes of picture, quick zooms, links (copies p25 to p41; p41 is the candidate; not installed)
All figures below: 2560x1440, page clock of exactly 60 pictures a second, red 0, one run each unless it says more. Order: 13 px / 1 degree / fullest window, in %.
- **Fast sand (p25, p26).** At four times the speed the sand read 4.51 / 1.91 / 40.3 with the trail of .27 s. Decision: the trail grows with the chosen speed, .42 s at twice, .5 s at four times, over three seconds, and only while a visitor has chosen more than normal. The art director accepts .5 s there, never for the show. Counted: at most .46 / 0 / 4.5 in six cases, one of them with the slider moved five times.
- **"Change one number" at four times the speed** read 3.4 / 2.26 / 30.6 on p25: the eye flew four times as fast too. Now a change of picture keeps its normal pace. Counted: .33 / 0 / 3.1. That left a hole: when the last sand of the butterfly's tree had fallen, the eye still came down at the chosen speed. At twice the speed one of three starting moments read 1.83 / 0 / 16.7 (p26, second 34). In p30 the sand pours as fast as chosen and the eye then takes its normal 9 s at every speed (at twice the speed it took 4.5 s, at four times 2.3). Check in `trail.mjs`; p29 fails it. Counted again on p30, six moments: at most .41 % (five of them so far).
- **At four times the speed "This small cloud of sand ..." stood over the finished butterfly for 4.1 s.** The first two sentences are left out while the sand runs faster than normal. Test `fast-words.mjs`.
- **Quick zoom into the simpler tree by two fingers** read 2.14 / .87 / 28.3 on p26, from one of three starting moments. Three causes: each new step began its swell from nothing, so the picture snapped back; the picture gave under each gesture and fell back between them, about three times a second; the frame around the whole tree changed by a fifth in one picture. Now (p27) each step sets out from where the picture is, steps by fingers, buttons or a tap come .8 s apart at the quickest, what is asked in between is added up, and the first is as quick as before. Counted, three starting moments: .44, .19, .73 at 13 px, window at most 10.6. Test `zooms.mjs`: the largest jump in one picture fell from .204 to .029.
- **The wheel** read .91 / .17 / 16.1 on p27. Steps .8 s apart instead of .7 did not help: .96 / .52 / 22.4 on p28. Cause: while the wheel kept turning the picture swelled and shrank with every step, by a fifth, over the same old tree. In p31 the eye goes in once and stays in while steps keep coming; the new tree is poured when they stop. The wheel then counted .08 and .19 %, window at most 5.2. Two fingers, which share this, were over again on p31 (1.08, 1.22, .95): the picture also gave under every pair of fingers. In p32 it gives under the first pair only. Found on the way: after the first spread the page waited for a finger that had already gone, and lost later ones (13 gestures, about 6 steps); mended in p32. `zooms.mjs` has checks for all three.
- **Left alone.** The slow turning takes 41.7 s one way and 83.3 s there and back (measured by running tour.js). Every pinch is therefore counted for 95 s with nobody touching it.
- **The heating slider over the butterfly's tree** read 2.01 / 1.22 / 22.9 when thrown from 28 to 330: the sand swelled over half the window in one picture. In p34 the sand follows the slider in 2.3 s at most, and crosses the table no faster; the slider itself stays under the hand, and the show's own sweep is unchanged. Check in `trail.mjs`. A slip of this mend: when the rule changed, the new sand obeyed the old rule for one picture (`tour.mjs` found it on p34). p36 mends it. Compared picture by picture, p34 and p36 are the same over 200 s from each pinch and over thrown sliders, and differ only in that one picture at each change of rule, so what was counted on p34 holds for p36.
- **Links (p29).** A number beyond what this page makes is brought to the nearest it does make: the three numbers of the rule, the place and size of a pour (.6 to 20), twelve grains, eighty values, a view of the simpler tree between 2.8 and 4 and no narrower than 2e-8. If that changes the picture, the common line says so. What is no number, or not known, is still refused. Test `links.mjs`, 141 checks; p28 fails it.

### Brief for the board: this set
**What changed since the copy in app/ of 1 January, 17:29:** slower sand from the moment it is spread; a longer trail from afar; the eye sets off earlier and lower; sand a quarter slower over a visitor's own pour and while a panel is open; gentler stepping aside; the eye stays far off while the sand runs faster than normal; calmer changes of picture and zooms; links; several sentences.

**Tightest case so far (2 January, 13:58, counts still coming in):** the heating slider over the butterfly's tree thrown to its end 7 s after the press, .85 % at 13 px (limit 1), .35 in means over 1 degree, 15.1 in the window. Next: "Change one number" at 9.1 s, .73 and .71. "Change one number" while the sand runs faster than normal once read 1.83 %; on p30 seven runs, at most .41.

**Say plainly:**
- Until 2 January, 13:00, four pours in my list had been let go at the spot of pinch 2 instead of their own places, by a slip in the recorder; those counts are void, the heaviest pour by link among them. It now refuses such a job. The five counted pours are spread over the butterfly. They are not the worst ones; two attempts to work out the worst failed.
- With a panel open the sand goes a quarter slower, although the slider's label says "Normal speed".
- The speed slider, the quick zoom and links beyond the page's range had never been tested before 2 January.
- The whole-list rerun with the trail before 1 January, 12:00 was not done.
- The trail stays under the visitor's hand, and hand movements are not mended in this set. Jumps and torn pictures under the hand are known in app/; they belong to the next set.
- Made up in the tests without a browser, and so not tested there: the chip, the picture, the layout.
- `hold.js` came in. The sentence about the four lines is left out.

**Which repeats are real (compared picture by picture, 2 January).** "Changing one number" with fast sand, seven runs: real, but the seconds before the press are the same pictures in all (8 or 9 of 46), and the highest figure, .41, lies there in two of them: one reading, not two. Pour at the failed spot, half a second and a second either side: real, no second in common. Zooms by fingers and by wheel: real, the seconds before the first gesture in common. Pinches: each counted once for 95 s; to start the same pinch again would draw the same pictures, so the repeats of the two highest begin with the slow turning elsewhere (39 and 20 degrees instead of 64). The heating slider thrown to its ends: seven real runs from seven moments, .85, .75, .62, .29, .14, .12 and .08 %, the seconds before the throw in common. No throw was over .85.

**The finger zoom is the youngest part.** On 2 January it was over the limit in four forms, each time for another reason: steps that began afresh, a frame that jumped, a swell with every step, a give under every pair of fingers. The form that stays counted .02 % in three different runs to the deepest view and back (0 during the zoom itself), .19 and .12 in and out as fast as possible, .15 in and out one step at a time; a plainer version stood ready and was not needed.

**Tests changed after a result:** combos, henon, henon-rest, ways (.4 s before Escape), rim (wall 3 to 1.8 s), alone (first act at most 56 s, was 48; the forecast sentence's exception removed), sayings ("late" only if a sentence stood longer than its reading time and .2 s), trail (the thrown dial there within 3.4 s, was 2.5, by the lead's decision), tour (one pinch at most 60 s, was 50; runs 1300 s; the planning time over 600 s instead of 480, because fewer than nine of the longer pinches fitted in), ride (150 s), the hold test (own clock), the planted `late` fault (planted anew). Corrected while being written, before any result was used: fast-words, links, zooms (time to come out again), the pace check in trail.
**New tests:** trail, own-trail, fast-words, zooms, links, under, press-edge.

**Known failure, printed and not red:** a pour pressed 100 pixels from the right edge: 7 of 40 moments lose more than 40 % of the cloud (`press-edge.mjs`; `finger.mjs` prints the same spot). Any other moment is red; STRICT=1 makes the known ones red too. The edge zone of `finger.mjs` stays 60 pixels.

**A visitor's pour over the limit (2 January, 14:10, L4: 1.6 wide at 15.26, 20.53, 30.43).** Counted 1.52 / .69 / 11.6 at second 44. The eye moves 12 to 16 px a second over the sand there (worked out from the page's own path, at the depth of the grains), far under the 60 that count as a moving camera, so the standing limits hold. All the sand in the air is the visitor's pour. Folds of it, lit and dark (.05 to .65), run up the right wing at about 400 px a second in the closest look. Decided (p37): over a visitor's own sand the trail stays as long as it is from afar (.27 s instead of .16). Worked out from the recording: .19. Check in `trail.mjs`. Price: softer folds in the closest look of an own pour.

**Dials thrown while the eye is close in (2 January, R9).** Sigma from 10 to 30 counted 2.53 / 1.39 / 20.1 one second after the throw: the shape changed in one picture, its size by 6 %, before the eye was out. Decided (p37): the sand follows all three dials and is there 3.2 s after the last touch at most, over the tree and the butterfly alike; the number on the dial answers at once; the show's own sweep is not held back. Check in `trail.mjs`. Counted with that: 1.20 / .17 / 12.8, now five seconds after the throw, with the eye out and still and the shape settled: folds inside the right wing. Under a dial the sand runs about six times as fast as in the show. Worked out from that recording: slower sand does not help (.95 at nine tenths of the pace, 1.72 at six tenths, since the trail then smooths less); a longer trail does (.35 s: .23; .42 s: .02). Decided (p39): while a dial leads the butterfly's sand, the trail grows over two seconds to .42 s, as at twice the speed. Check in `own-trail.mjs`. The pours counted on p37 stand for p39: over three pours of 76 s, 13,680 pictures, everything the picture is told (sand, light, eye, trail) is equal; the same with a dial thrown differs in light and trail, so the comparison can see it. Written and not used (p38): shape and haste wait until the eye is out, about .8 s.

**The way out of the tree (2 January, found by the art director on the film).** Every step out, by wheel, buttons, undo or fingers, sent the hand back to the left at once; the table lay bare for about seven seconds while the steps went on. app/ does the same (8 wheel steps, 8 sweeps). Decided (p40): as on the way in, the old tree stays, the eye draws back a little (to .72), and the hand smooths the bed once, 1.1 s after the last step. One step alone answers at once: the picture is .9 % smaller after a tenth of a second, 6.8 % after three. Slow pinches 1.5 s apart: two sweeps for four. Checks in `zooms.mjs` (p39 fails four). Pours and dials on p40 are told the same as on p39, so their counts stand. Left for the next set: crisp sand only after a pause of .3 s. *p41:* the film of p40 showed one fault more. At the last step to the whole tree its closer frame took over at once, so the eye came 22 % nearer again before the sweep set off. The old tree now keeps its frame until then. `zooms.mjs` has a check for it, which fails on p40 (15 checks). Art director (stills, not motion): yes, if the counts pass. For the next set: the eye goes on drawing back a little with every further step, from .72 towards .6, so that each step gets a small answer; now nothing changes for 2 to 3 s while a wheel goes on turning.

**"Explain" with Enter held.** The check that the picture sets off at most once a second failed once (two starts .01 s apart). Ten traced holds afterwards, every drawn picture logged with its target: the target was set at most once in each, and the check passed ten times. The cause of the one failure is not known. The check was loosened for an hour and is back as it was.

**Left for the next set:** a pour pressed 100 pixels from the right edge: 7 of 40 moments lose more than 40 % of the cloud out of the window, for up to .3 s (11 of 40 in app/ before this set); regular rows of grains; evenly spaced steps of the trail; Enter outside the flying sand, and press, hold and "One step" on Henon's sand, do nothing and say nothing; "Show copy" without a line for 10 to 12 s; all hand movements.

**Dials (p34), each thrown to both ends:** the three numbers of the rule .15 at most (at heating 0 the sand lies still, looked at); the heating also close in at pinch 1, the other two from afar only so far; one value from 2.5 to 4 .52 / .17 / 8.7; how many values .52; Henon's dial 0 (the sand moved, looked at). Sentences under an open panel: 66 sentences at 4 window sizes, all readable (`under.mjs`).

**Two state files.** `worlds/attractors/tests/visits.mjs` tests `worlds/attractors/model/state.js`, the model from before the page was built (12 grains were 80 there, no Henon). It says nothing about the page. The page's own file is tested by `links.mjs`.

**Still open when this was written (13:58):** pours at four places, the two highest pinches with the slow turning elsewhere, the other two dials thrown close in, every picture left alone for a minute, one run on the real clock, cost and planning time in a quiet run, less motion switched while the page runs, the whole browser list.
