# Fractal Forgeries: groundwork (30 December 2026)

[M] measured here; [S] reported by others; [E] estimated; [I] inferred. Runs are in `evidence/`, made by `tools/`; tests in `tests/`.

## The wonder
**Rain draws a country's rivers; then two drops let go side by side end half the country apart.**

**The plan's wonder does not survive.** "Leave out one raindrop and 86% of channels move" reproduces, but only for the plan's own model and measure.
*Channel:* a cell through which at least 1/400 of the map drains. *Moved:* no channel of the other map lies within 1% of the map's width (at least a cell and a bit).

| Share moved, 24 lands each, 128 cells [M] | Identical rain | One drop out | Other rain |
|---|---|---|---|
| Plan's drop model and measure (busiest 5% of cells), smooth | 0 | 85% | 94% |
| the same, rough | 0 | 30% | 33% |
| Plan's model, the definition above, smooth / rough | 0 / 0 | 35% / 35% | 41% / 40% |
| **Model chosen**, smooth / rough | 0 / 0 | **0.01% / 0%** | 42% / 9% |

At 256 cells (6 lands) the chosen model gives 0.06% / 0.02% for one drop, 42% / 10% for other rain. Unrelated land scores 65 to 74%, the level of chance.
- The plan's measure counts a shift of one cell as a move, and its model makes parallel scratches, not valleys. Each of its drops cuts hard. In a trial of four settings of that model, the one drop mattered (44 to 47%) only in the harshest; the three gentler ones gave 1 to 5% (one land each) [M]. The sensitivity looks like bluntness, not weather [I].
- In the chosen model it takes about 10,000 of 192,000 drops to move 9% of channels on smooth ground, 4% on rough (8 lands) [M].

**True and as good:** (1) the two drops; (2) *leave one drop out: nothing moves. Deal other rain: on smooth ground 42% of channels move, on hills 9%, because the hills decide.* Keep the raindrop button. Its honest answer is the surprise. MUSTS and DESIGN section 4 need rewording, which is Tony's decision.

## The model: shallow water, chosen over drop by drop
Water depth, flow across each cell edge, sand in the water, slumping (`model/water.js`; `water32.js` is its 32-bit twin).
- **Looks right:** `evidence/opening_seed9.png`. Branching valleys, joined tributaries. The drop model gave combed fans. Stream-power was not built: it needs a sorted drainage network each step, awkward on a graphics chip [I], and round 1 found it insensitive too [S].
- **Books** [M]: 64-bit, water to 1e-11, sand to 1e-14; 32-bit at 1,024 cells over 36 s, about 1e-5 and 1e-6.
- **Stable at any speed:** speed is steps per frame, never a longer step, and no edge takes over 0.24 of a cell's water. 200 steps at once equal 200 singles, bit for bit.
- **32-bit is enough:** rounding alone moved no channel (24 lands of each kind), so a link should redraw the same rivers on another chip [I].
- **River laws are weak evidence.** Hack's exponent is 0.56 after rain (real rivers about 0.57 [S]) but 0.54 *before* it. The area tail (0.53, rivers 0.43 [S]) and slope-area (0.22, rivers 0.4 to 0.6 [S]) do not match rivers. What rain does change: a drop's run grows from 0.06 to 0.27 map widths, and cells in hollows fall from 12% to 5%. It is a sand table, not a prediction.

## The first minute (land 9, storm 7, 1,024 cells, 240 steps a second)
River: water at least 1/500 of the map's width deep. [M] unless marked.

| Time | What happens | Proof |
|---|---|---|
| 0 s | Dry hills, low lamp | a drop runs 0.04 of the map before a hollow stops it |
| 2 s | Rain; grains darken | river on 7% of the ground |
| 6 s | Rivulets; hollows fill | river 28%; still water at its peak, 11%, by 8 s |
| 10 s | **Hollows spill and rivers join**, all at once | largest joined river: 5% of the map at 8 s, 32% at 10 s |
| 21 s | One river system | 40% of the map; a drop now runs 0.38 |
| 25 s | Rain stops | |
| 27 s | **Two drops, one cell apart**, on the ridge at (0.222, 0.149) | they run 1.09 and 0.91 map widths, and stop 0.48 apart (`opening_seed9_twins.png` shows three such pairs) |
| 36 s | Rivers shrink to dry valleys | river 1% |
| 42 s | Same hills, one raindrop left out, side by side: the same rivers | channels moved: see table |
| 50 s | Smoothed ground, two different storms: different rivers | 42% moved |

The last two rows were measured on the small grids, not staged at 1,024. Let the twins go **by 27 s**: drying drops sand in the channels and dams them, and a drop's run falls back to 0.14.

## The touch
Press: it rains there. Tap a ridge: a drop runs. **Almost the same:** its twin, one grain over. A blind twin parts 5, 2 and 0.7% of the time at 128, 256 and 1,024 cells; **find the ridge** worked from 400 of 400 random places, on average 0.02 of the map away [M].

## Must-haves
- **Leave out one raindrop** (gating): drops are numbered; `leftOut` in the state.
- **Roughness before and after:** H asked .35, .5, .65, .8, .95 measures .36, .49, .63, .77, .92 (16 seeds, spread .04 to .07); .2 reads .24. No grain along the grid (1.000 +- .002; a lattice control .91).
- **The coast's ruler, with a find:** "a coast is its land's dimension minus one" holds for all shores together, not for the one you walk. One shore: 1.31, 1.24, 1.15 at H .4, .6, .8 (theory, (3-H)/2: 1.30, 1.20, 1.10 [S, from memory]). All shores: 1.49, 1.32, 1.19 (theory 1.60, 1.40, 1.20). 14 lands each.
- **Four views of one field:** `evidence/four_views.png`.
- **1991:** seven files and ranges by name. Our contour of its opening land matches the captured 1991 screen on 100.0% of pixels (another seed 10%). Its misplaced term is kept, and can be mended.
- **Doors.** Mountain as four maps: exact, 200,000 of 200,000 throws land on the outline; dimension 1.429 as theory. Pendulum as watershed: 50.7, 83.1, 100.0, 100.0% agree at friction .2, 1, 3, 10 (1,500 starts).

## The graphics chip [E]
- **Rivers on 1,024 cells, drawn on 1,824.** The seed gives finer land for the drawing. At 1,824 the same storm needs 10,700 steps, about 7 a frame and 20 ms: too slow.
- 4 steps a frame at 1,024, two passes each, plus 32 drops a step stamped with whole-number atomics. About 1 ms a step (the earlier prototype measured 0.92 [M]), so 4 to 5 ms a frame. About 46 MB.
- A saved land is 21 MB in 32-bit; the undo budget of 192 MB holds nine, and older steps are replayed (25 s of rain, so show it as rain).
- Ridge finding: 0.7 s on the processor, in a worker [M, busy Mac].

## What could fail
- 4 to 5 ms leaves little for shadows inside the 6 ms picture budget. Fallback: 768 cells.
- Two lands side by side double the cost: compute the second beforehand.
- Small chequers one cell wide remain in drying valley beds. Soften in drawing, or settle sand more evenly.
- Ridges are one cell wide, so the page must look them up on the live land.
- Not tested: a graphics chip, the sand look, real people.

## Decisions (picture, step 1, 30 December 2026)

- **Colour is the cut.** A skin of ochre lies over flat beds of madder, chalk and deep ochre. The skin is all there is before the rain; where the water has cut more than .0085 of the map, the beds show along the valley sides. Sand laid down again is pale. So colour is read from the model's own cut depth and height, not painted.
- **The two drops are world 1's beads**, brass and steel, let go one cell apart. Each leaves a line of its own metal on the grains (`almost.twin` on the land the chip made).
- **Water is black glass**: it mirrors the hills, the beads and one dim window beyond them. It fills between the grains before it covers them. Its surface is smoothed over 7 cells in the picture only.
- **Wetness** lasts 2.2 s once the water has gone, so crests are pale and valley sides dark. Picture only.
- **Lamp** 16 degrees high, turned to 147 (world 1: 14 and 132), because at 14 the valleys fell wholly into shadow. Heights are drawn true, not stretched.
- Grains are 800 across the map and of unequal size. Needs `float32-filterable`; the fallback is not written yet.
- The chip follows the 32-bit rules of `water32.js`; `app/tests/forgeries/chip.mjs` compares it with the 64-bit model.

## Decisions (motion, step 2, 30 December 2026)

These replace step 1 where they differ.

- **Shape first.** Lamp 14 degrees high, turned to 166; lower, closer camera; heights still true. Grains 1,150 across the map. Beds are few, broad and uneven, pale lines mostly gone, seen where water has cut.
- **The ladder ripples** were not the grid's checkerboard mode: the bed is smooth, and the ripples are a train of waves in the water surface about 10 cells long. They are smoothed in the drawing only (Gaussian, 9 cells). The model is unchanged.
- **Drawn water** follows the true surface with a short delay, so thin films do not flicker, and thin films mirror less. Wetness lasts 7 s. Picture only.
- **Carried grains** (18,000) ride the model's own flow. Falling drops (4,000 at most) land where and when the model lets them fall; far ones are faded out.
- **The table fades into the dark**, so there is no horizon.
- **The parting** is found from the finished land while it runs. Let go at 30.6 s, steel 1.1 s after brass; the eye holds both, and draws back from 5.2 s after release.
- **Without `float32-filterable`** heights are blended by hand (`?plain`). Mean difference from the normal picture .17 of 255 at 20 s and .16 at 40.6 s.
- **Slower machines:** when over a fifth of recent pictures are late, 12% fewer pixels each way, repeated down to about 60%, and it stays there. This has not yet been seen to trigger: this machine never needed it.
- **Cost, 2560x1440, run alone, first begin to last end, median:** 8 to 11 ms dry and at the parting, 15 to 17 ms in the rain (water 3.4 to 5.6 of it). Over the 9 ms budget. In real time 0.2% of pictures in the rain came late.

## Decisions (smooth land and the first minute, step 3, 31 December 2026)

These replace steps 1 and 2 where they differ.

- **Land:** smooth dunes with faint wind ripples (land 4, storm 7), so the detail is the rain's work. The old rough hills stay as `ROUGH`, an explorer's choice.
- **A rule changed:** creep (slow slumping) is .8, was .3. It rounds the banks. Deposition is unchanged.
- **Grid:** 768 cells, 4,500 steps a storm. By eye the same rivers stand at 1,024. The ridge pair at (.322, .182) ends .43 to .47 of the map apart. The chip agrees with the 64-bit model over a whole storm on these dunes at 256 cells (sand off by .05%, no river moved) and for 200 steps at 768; a whole storm at 768 has not been compared.
- **Marks of drops:** small, soft, gone in about 1.5 s; the first few hundred larger. The sand between darkens evenly with the rain fallen. Picture only.
- **What counts as water in the picture:** a slow average of the depth, drawn from about .0021 of the map up. Measured at 9 to 17 s: short patches that lead nowhere are .0020 to .0026 deep, long threads mostly deeper. Speed does not tell them apart. So shallow water is in the model and not in the picture.
- **Running water** glints in streaks smeared along the model's flow. Reflected land is dimmed: a sunlit crest mirrored whole was the hard gold line along the banks (found by leaving parts out one at a time).
- **Edge of the bed:** the land goes on as its own mirror image, falls away and into shade. No stripes.
- **Trails** .0020 of the map wide. **Grains** 1,400 across.
- **Touch:** hold for rain, tap for one drop. A slip offers "Almost the same", then "Find the nearest ridge". Both lines stay. Two fingers, shift or the other button turn the land. Left alone, the show begins again at 66 s with another storm.
- **Sound:** off until asked. Hiss from the rain, three murmurs from the flow in each third of the land, a tone for each bead. Levels were seen to follow the motion; nobody has listened yet.
- **Less motion:** the camera holds still; the rain still falls.
- **Slower machines** lose pixels only (88, 77, 68, 60% each way). Seen to work under added load: 2,560 to 1,741 wide, and it stays there. The rivers do not change.
- **Lost device:** the storm is run again from its record; the land came back bit for bit.
- **Cost, 2560x1440, alone, first begin to last end, median (worst):** dry 7.7 (10.2), parting 7.8 to 8.4 (10.4), wide view at 41 s 10.7 (13.1), rain 9.5 to 12.5 (14.5). The 9 ms aim is met dry and at the parting, not in the rain or the wide view. In real time 60 a second; .1% late in the rain, one gap of 117 ms, cause not found.
- **Known weak:** a few short dark dabs at about 12 s, before the rills join.

## Decisions (repairs after step 3, 31 December 2026, 04:07 GMT)

These replace step 3 where they differ.

- **Grain at every distance:** a grain smaller than about 2.3 pixels gives way, whole grain by whole grain, to one twice as wide. Seen in stills only, not judged while the camera moves.
- **Strata** are thin uneven bands, ragged by whole grains, and stop at the edge of the land. Past the edge: plain, dim ground. Sand stays damp after rain.
- **Rivers are drawn lower than the model's level when full** (up to .8 of the depth near by, beyond .0105). Picture only; the model is unchanged.
- **Water reflections** no longer catch the pool's own ripples, which had made dark blocks at 20 s.
- **Trails** .0052 wide with a shaded groove; brass is a deeper gold. Contrast beside the line, brass and steel: .479 and .480 at 2560 wide, .505 and .515 at 1280.
- **Slower machines** climb back: one level after 5 s of on-time pictures, waiting longer after a failed climb. Under added load 2560 to 1536, then back to 2560. The test now adds load until pictures come late; its old fixed load no longer slowed this machine.
- **Off the main thread:** the land and the ridge search run in a worker.
- **Host:** the store is the engine's; `prepare` builds 18 pipelines; `quiet(true)` suspends the sound altogether.
- **Without `float32-filterable`:** mean difference .17 to .36 of 255 at 3, 20, 33 and 50 s.
- **Cost, 2560x1440, alone, first begin to last end, median ms (worst):** 3 s 6.6 (7.4); 14 s 8.7 (9.0); 20 s 9.2 (9.7); 25 s 10.1 (10.7); 32 s 6.0 (7.2); 41 s 8.6 (9.6). One round. Over 9 ms only in heavy rain.
- **The long gap** (83 to 117 ms) comes once, at the first press of Sound: the browser took 109 ms to build its audio context, on the main thread. Not repaired.
- **Known weak:** heavy rain over 9 ms; rivers are still flat and near black in close touch views; dark dabs before the rills join at 14 s; the ground past the left edge is lumpy.

## Step 4: the planet (31 December, 05:12)

- **The globe is not the map exactly.** The map goes twice round the ball. Its left and right sides do not match, so within an eighth of its width of either side each height is mixed with the height across the join, half and half at the join itself; heights and colours alike. Nothing is added that is not in the heights, but nobody may say that the globe shows the map unchanged.
- Towards the poles the heights are lowered to nothing, and a cap of pale sand covers each pole.
- The hills rise at most .022 of the radius; their light and shade are drawn more strongly than that height would give.

## What the first board will look for (31 December, 05:34)

From `design/MUSTS.md` and the explorer's table in `review_board/design_r1/explorer.md`. *Done*: built and seen to work in the copy to be installed; whether every test passes on the final files is reported at the install. *Later*: worth having, not built. *Not agreed*: asked for once, never taken on, or taken out.

| Asked for | State | What there is |
|---|---|---|
| **Gate:** two drops side by side on a ridge end far apart | Done | In the first minute, and by "Nearest ridge" anywhere. The opening pair ends .43 to .47 of the land apart |
| **Gate:** leave out one raindrop, with its honest answer | Done | "One drop fewer. No river moved." Beside it Other rain, 36% moved, old rivers in brass, new in steel |
| Planet, clouds, mountain, map from one field | Done | Planet and Clouds first move the slider to .6. The globe is blended where the map's sides meet |
| Stop, single step, resume, slower, faster | Done | |
| Undo everything, 100 levels | Partly | Undo and Redo work for rain, other sand and a kept land. The engine's store holds 100 steps; this world has not been taken that deep |
| A short row of presets | Not agreed | There are five pictures, Other sand and the slider, but no named settings |
| Stamps that restore settings | Done | Keep; the land comes back bit for bit |
| Choose any world directly, key 6 | Done by the host | To be seen again after the install |
| Same land, other roughness | Done | The slider keeps the seed |
| Is the roughness I set the one I get? Does rain change it? | Partly | The dimension is measured before and after rain. The value asked for is not shown beside it |
| How long is this shore with a shorter ruler? | Done | Five rulers; 1.16, 1.61 and 1.88 lands at three of them |
| Turn the land | Done | Two fingers, shift or the other button |
| Copy a link to this land | Done | The link makes the same land bit for bit, on this machine |
| Move one hill: do the rivers move? | Later | Only rain can be added by hand |
| Type an exact dimension or seed | Later | The slider has eleven places, Other sand picks the seed |
| Height of the sea, time of day | Later | The ruler's shore always stands where half the land lies lower |
| Power of the heights | Later | |
| Glide between two settings | Later | |
| 1991 lands by name | Later | Ranges are in the model's groundwork, not on the page |
| Doors from Chaos Game and Pendulum | Later | The mathematics is measured (see Doors above); nothing is on this page |
| Four pictures side by side | Not agreed | Small pictures on the buttons instead |
| Mesh, number of terms, film and drawing export | Not agreed | Dropped in the design review |

**Expected complaints:** heavy rain costs more than 9 ms a picture; "no river moved" may be felt as a let-down; nobody has yet listened to the sound; no real visitor has tried it.

## Does any single drop matter? (31 December, 07:26)

One numbered drop left out at a time, the storm run to its end, the rivers compared by the page's own measure (`evidence/one_drop_out.txt`; tool: `tools/onedrop.mjs`). The same storm run twice differs by 0 every time.

| Land | Cells | Drops tried | Rivers exactly unchanged | Largest share moved | Other rain moves |
|---|---|---|---|---|---|
| The page's own, first 100 drops, on the chip | 768 | 100 | 93 | .15% | 36% |
| The page's own, drops from anywhere in the storm | 768 | 50 | 46 | .26% | 36% |
| The page's own, first 100 | 256 | 100 | 94 | .35% | 36% |
| Eight smooth lands (the page's own is one), first 100 | 128 | 800 | 775 | .40% | 31 to 39% |
| Three rough lands (.6), first 60 | 128 | 180 | 180 | 0 | 9 to 13% |

- **No single drop tried moved as much as 1 river in 100.** 1,230 storms. The few drops that did anything differ from grid to grid, so none can be offered as "the one that mattered".
- Not tried: other storms than number 7, rough land at 768 cells, other lands at 768.
- **Next copy** (lead's decision): the two drops on the ridge come first and are what "almost the same" means here. One drop left out follows as a finding: "One drop fewer. The rivers do not notice.", and once that has been seen: "Two drops on a ridge do."

## Decisions (More and step 5, 31 December, 07:26)

- **Planet and Clouds** move the slider to .6 when the land is smoother than .45; Undo brings the carved land back. The other pictures leave the land alone.
- **While another picture is shown everything waits:** the storm, and also the drawn water. The drawing follows the model with a delay, and had gone on settling behind the picture, so thin rills were gone on return (difference 10 of 255; now the same as at rest, limit .05).
- **The panel** is refreshed as it opens, so no button looks alive that is not.
- **Heavy rain, 25 s, 2560x1440, alone:** 10.5 to 10.9 ms a picture (12.4 at worst in other runs tonight). Live through the whole minute: 4,138 pictures, 1,140 of them in the rain, none late. 9 ms stands for release.
- **Tried for the rain and left out:** coarser drops, grains and sheen save nothing measurable. About 2.7 ms is each pixel's ray finding the land. Rays that stop early save 1.1 ms but move far slopes by 7 to 11 pixels; longer steps along the slope and an exact crossing cost what they save. Light worked out in quarters saves .25 ms of its own pass, hardly seen in the total.
- **Sound** is built, silent, when the world opens: no gap at the first press.
- **Planted faults:** 32, all noticed on the frozen copy. Six got past the tests at first, among them a wrong share of rivers moved and a left-out drop that fell all the same.

## One cell raised, one drop fewer, or every later drop elsewhere (31 December, 08:02)

"errata" (https://errata.page/articles/watershed-shared-erosion-world-ai-agents/, code github.com/ikorfale/errata-worlds; read by the rival, not by me, and not run) lowers one cell of an eroding island by a ten-millionth of its relief, lets the same drops fall on both copies, and after 33 ticks finds 87% of 65,536 heights apart by more than 1e-9. It counts heights, not moved rivers. A near neighbour, and worth naming. What follows is about this model only. Land 4, storm 7, 128 cells, the page's rules on the processor (`tools/onecell.mjs`, `tools/later_drops.mjs`). A river counts as moved when none of the other land's lies within a hundredth of the width.

| Change | Tried | Rivers moved | Cells whose height differs at all | Cells differing by over .0001 of the width |
|---|---|---|---|---|
| One cell raised by .0001, same rain | 20 smooth | 0 in all 20 | 26% in the middle, 45% at most | .5% at most |
| One cell raised by .001, ten times as much, same rain | 20 smooth | 0 in 17, .53% at most | 27%, 47% | 3.8% at most |
| One drop left out, all others the same | 20 smooth | 0 in all 20 | 16%, 41% | .2% at most |
| Every drop from the start elsewhere | 1 smooth, 1 rough | 39%, 9% | 97% | about 90% |
| Every drop after the first tenth elsewhere | 1, 1 | 32%, 8% | 97% | not measured |
| Every drop after half the storm elsewhere | 1, 1 | 14%, 5% | 97% | not measured |

- **How it is counted matters:** a cell that differs in its last digit is "different", and by that count one small change here reaches up to 45% of the land while no river moves.
- **What else falls matters more:** the same number of drops falling elsewhere does move rivers. (This is not what happens in "errata": there the later drops are the same for both. Why 87% there and at most 45% here is not known: grid, drops, rule and threshold all differ.)
- So the sentence names the change: "One drop fewer." It never says "a small change".

## Can the carved land become the planet? (31 December, 08:15)

Asked by the rival and the lead. On paper, with the page's own land and storm at 256 cells: yes. Still: `evidence/world_paper_still.png`.

- **Keep the slope, do not level it.** The high side of the land lies round the pole, its low edge under the sea. So rivers run downhill to a shore, at the roughness the land has (measured 2.00 when dry).
- **No seam:** the map goes half round and its mirror image the other half. Left and right edges differ by .0017 of the width on average; mirrored they differ by nothing. The price: seen from the side the land is its own mirror image. The ball should show its face and sway, not turn all the way round.
- **The sea** stands where 35% of the land lies under it. No low place is cut off from it.
- **The two drops** from the ridge reach the shore .39 of the map's width apart, about 70 degrees, on two coasts with a headland between. It is one ocean: "two shores", not "two seas".
- **Not true to scale:** the top of the map is squeezed towards the pole and the lower part stretched; the pole and the southern ocean are added.
- Only this land has been tried.

## Do the two drops always arrive? (31 December, 08:27)

The referee saw the steel drop stop halfway. Confirmed: my earlier ".43 to .47 apart" held for the moments I had looked at, not for every moment.

- **Cause:** a drop stopped in any hollow deeper than .001 of the width, counted on bare ground. A pool in a river bed is such a hollow, although it is full and the river runs through it. Which hollows there are changes with the moment the land is read.
- **Now:** a drop runs over the water that stands there; only a hollow that is not full stops it. The opening takes only a pair in which both drops reach the edge, and first of all one that comes to two shores. If there is none, none is let go and the two lines about them are not said.
- **At 128 cells, exact rules, land 4, storms 7, 8 and 9, ten moments each:** a pair with two shores at 30 of 30 moments; on bare ground at 25 of 30, and the old choice did not even look for it. (`tools/pairs.mjs`)
- **Lands 5 and 6 (storms 8 and 9):** dunes close real basins there. Two shores at 1 of 10 moments each. Nothing may promise them on other sand.
- At the page's own 768 cells: test written (`arrive.mjs`), result to follow.

At the page's own 768 cells (21 moments each, `arrive.mjs`): a pair with two shores at 10 of 21 moments for storm 7, 11 of 21 for storm 8, 21 of 21 for storm 9; ends .41 to .48 apart. So the pair is now chosen at one fixed step, 80 after the last drop of rain, and not at a time: a slow machine sees the same ending.

## Decisions after the first board (31 December, 09:44)

Built in a scratch copy, not yet installed. What has been checked is said beside each point.

- **The first minute:** smooth sand until 2.5 s, rain over at 25 s, two drops, then from 46 s the same sand bends into a ball in one movement, both ways still lit, on a dark floor with a soft shadow. No cut and no fade. Strip looked at every .25 s and passed by the lead; it starts a little faster and stands closer to the floor since then (not looked at again).
- **One level sea** on true heights in Planet, Mountain, Map and ruler: 35% of the land lies under it. The two ways end at the shore.
- **Rougher sand keeps its large hills** (dune height .035 at every setting); only waves shorter than a sixth of the map are added. Before, the dunes sank as the slider rose, so "the same land, rougher" was not true. Large shapes compared with the smooth land, correlation: .73 before and 1.00 now at .6.
- **Two figures for the dimension after rain,** near (1/128 to 1/64 of the map) and far (1/16 to 1/8), taken again as the land dries. Under 2 is called smooth.
- **What rain does to roughness** (256 cells, ten lands, three storms, two ways of measuring): on the smooth dunes the dimension rises at both scales, 30 of 30 by both measures. On the roughest sand it falls at the near scale, 30 of 30 by both; at the far scale the two measures disagree (22 of 30 up, 30 of 30 down). So the page says nothing general about rough sand.
- **The checkerboard** on very rough sand was the picture's first pass, which trusted too low a figure for the steepness. Beside a picture without that pass: up to 134 of 14,400 tiles wrong before, none now, at three picture sizes and three moments (one land).
- **The straight cut across the slope** (passer-by) is the edge of the land seen from outside: the eye had followed a drop out of it, and the rivers stopped being drawn there. Now no view of the visitor's may leave the sand (the picture's middle four fifths end on it), and rivers and coloured beds go on over the cut side.
- **The black pool with straight sides** is a pit dug by the hand's own rain, all of which fell on one spot. It falls now as a shower round the finger, with a little over half the water.
- **The ridge button** never shows a ridge within .15 of one already shown.
- **Asked for while the graphics device is away:** a tap, a button, a link or an Undo waits and is carried out when it is back.
- **No sound object exists** before Sound is pressed. The installed page fails that check, the new one passes.
- **Words and buttons:** what stands above the buttons is placed by their measured height.
- **What holds, by the referee's own model:** one drop fewer moves nothing in 191 of 200 trials and .09% at most; other rain moves 36%; the ridge is a true watershed; the ruler counts rightly.

## Decisions in the working copy, not installed (31 December, 10:05)

- **Sand left in a drying film.** After the last step of the rain it comes down by at most a tenth of a cell's width in a step. Before, it fell all at once and built needles one cell wide. Measured by a helper on the chip at 768 cells, three lands: up to 240 needles at step 4850 without the rule, none with it at any of seven moments. The rain keeps its own pipeline with the old text, so that its last bits should stay; the check of that is written and has not run yet. The drained rivers do differ later: 3 to 6% of them by step 5300.
- **Clouds.** The land is shown once, a little under half of it across the picture, and it sways instead of wrapping. White sand lies in heaps, thick where the land is high, with a lit side and a shadow on the blue. Not yet seen in a browser.
- **Phone.** The land stands higher on a narrow page and the eye is a little nearer. Not yet seen in a browser.
- **The ruler's line** is drawn over the sea too.
- **Number fields** for the sand's number and the wished dimension.
- **"Move one hill"** is left for the next set: it is not small.

## The limit of roughness in this set (31 December, 10:12)

- The dimension stops at **2.50 for now**. The water is proven to 3.00 (WATER_AT_FULL_ROUGHNESS.md). Still to do for 3.00: a lower relief, the slider's place and the steepness taken from the land, a rain that waits a few seconds, and pictures, which nobody has seen above 2.5.
- The drawing's height ceiling is the land's own highest point plus .03, and .30 at least. At 2.50 four sands reach .304 to .315, so the old fixed .30 cut their tops.
- The page states what it measures on the visitor's own sand beside what was asked: at 2.50 the four sands measure 2.46 to 2.48.

## The opening's pair, and the drying land (31 December, 10:31, working copy)

- **The pair is chosen 24 steps after the last drop, not 80.** At 80 one of the two drops on the opening's own ridge ended in a hollow, so another ridge was taken, with its lines partly on dry sand and its ends outside the picture. In the 32-bit model at 768 cells the opening's ridge serves from step 0 to step 40 after the rain: both drops reach the edge, on two shores .37 apart, and 94% or more of each way lies in water after the first tenth. The check on the chip is queued.
- **Do rivers stay as the land dries?** Visible water keeps to its old beds: none in a new place, under either rule, 80 to 800 steps after the rain (opening land). The lowest way down the sand does move: about a quarter of the channel network by 800 steps, 25.3% with the new settling rule and 26.4% with the old. So no sentence may say that rivers stay.
- **Known weak:** some two minutes after the rain the great valley's bed has filled with settled sand and stands up as a bank.
- **Clouds** are drawn from softened heights, and without the drops' ways.

## The land after the rain, the drops' ways, and Clouds (31 December, 11:06, working copy)

This replaces three points above: the settling rule for the drying film (dropped, it made no measured difference with the new rule), "Known weak: ... bank", and the made-up clouds.

- **After the last drop the water does no more digging. This is a choice, not physics.** Over 100 steps its power to pick up and to lay down sand fades to nothing. What it still carries is taken away with it as it dries, and is counted as washed out. Reason: at the last drop the opening's rivers carry nearly as much sand as they have cut (.0082 against .0094), and in the model all of that settled in their own beds. Stopping only the digging did not cure it.
- **Also a choice:** the air dries the land as slowly as in the rain at first, and fully only 500 steps after the last drop, so that the rivers still run while the two drops go down them.
- **Depth of the largest river below its banks,** median, on the chip at 768 cells, in map widths, at the last drop / about 2 minutes / about 5 minutes later. Opening land .0103 / .0085 / .0084 (old rule .0103 / -.0053 / -.0142, so the bed stood above its banks). Land 5: .0023 / .0018 / .0018 (old -.0077 at the end). Land 6: .0022 / .0019 / .0019 (old -.0085). No needles on any of the three; the old rule built up to 125.
- **The rain itself is unchanged:** the same checksum as the installed water at the last drop (step 4500, opening land).
- **A drop in deep water keeps to the river's bed.** Before, it took the straightest way over the water's nearly flat surface and crossed shallows that are drawn as sand, while the words said "river". Share of the ways lying in drawn water after they first reach it, by a processor model of the drawing: 1.00 and 1.00 at step 24 (before .84 and .94), .85 and 1.00 at step 400 or so (before .62 and .73). My earlier figure of 87 to 96% counted water too thin to be drawn.
- **Clouds is left out of this set.** After a second try, white heaps on blue still read as snow or a coast. The button is gone, an old link to it opens the sand, and the code stays.
- **Cost of the rain:** worst second 13.9 ms of 16.7 at 2560x1440, measured by the engineer on app_for1. Not measured again on this copy.

## The upright edge, the running drops, and the phone (31 December, 11:21, working copy)

- **Clouds are missing, and 1991 had them.** The 1991 program could show the same land as clouds. Ours read as snow after two tries, so this set shows four pictures and not five, and the explanation says so. The 1991 screen keeps its own.
- **The straight upright edge at the foot of the lit hill** in the great valley is a true shadow: that of the ridge to the west, ending where the far wall begins to rise. An exact ray on the same land gives the same edge. The page's own search stopped after .32 of the map and was wrong on .9% of the land. It now reaches about half the map in the same 40 steps, and long shadows end more softly than a lamp of this size would make them. The softness is a choice.
- **While the drops still run** the page says that they "are now in different rivers", and only once each has come into its river, with higher ground between them from there on. "Ended up" is kept for a visitor's pair that has stopped.
- **On a phone** the picture moves a tenth of its width to the right while the two drops run, so that gold is longer in sight.

## Clouds' code, fields for a finger, and what Pause does (31 December, 14:18, working copy)

- **The clouds' drawing is out of the page's shader** and kept in `evidence/clouds_left_out/`. The picture stays the same: at 1280x720 and 390x844, at 41, 50 and 57 s and in Mountain, Map and Planet, no pixel differs by more than 1 level, except 6 of 2.8 million numbers at 41 s. At 12 and 25 s more differ (7,236 and 216 numbers at 1280x720), but there the old version differs from itself too (5,623 and 216). Why two runs of the same code differ while it rains was not looked into.
- **Number fields are 44 px high,** so that a finger finds them.
- **After Pause the picture is not at rest at once.** For about 3 s some thin patches of water still come or go, with the land standing still. It is a real fault, small, and app_for1 has it too. Read in the code: the water that joins or leaves a river is counted per picture and not per second, and pictures go on during Pause. To be mended in the next set: nothing of the water's drawing moves while time stands still.
- **Two checks were wrong and the page was right:** "rougher sand" read the slider before the panel had been refreshed; "back to the sand" compared before the water lay still. Both now wait, and each has a planted fault that it must name.

## The hidden rain of the second act, and the install (31 December, 14:47)

- **What it is.** The show's second act repeats the rain twice, once without one drop and once with other drops. Most of both rains is worked out beforehand, out of sight, from 27.1 to 65.5 s of the show (counted at 60 pictures a second), 4 steps per picture. The act begins at 67 s, so the margin is 1.6 s.
- **What it costs.** At 41 s a picture takes 10.47 ms on the chip against 8.60 in app_for1; without the hidden rain 8.72 (medians of three turns each, alone, 2560 wide). At 25 s 10.61 against 10.54.
- **The rule "not dearer than app_for1" was waived by the lead at 41 s,** because the show's dearest moment does not rise (10.47 against 10.61 in the rain, worst picture 11.85 against 11.80) and nobody should wait at 67 s.
- **On a slower chip the show waits.** Tried with 1 step per picture: from 67.1 to 93.9 s the land stands with its rivers running while the line says "The same rain falls again, but with one drop missing.", before any rain falls. A second wait of the same kind follows before the last rain. To be mended for the release: the line must not come before the rain.
- **Three steps per picture are not ready by 67 s.** The second storm still had to be finished at about 81 s.
- **Installed** on 31 December at 14:19, with explain.js unchanged; its button comes later.

## The second rain falls whole and in sight, and what counts as moved (31 December, 17:40, working copy for app_for3)

- **Nothing is worked out unseen any more.** The explorer saw that the second rain fell on valleys already cut, so that "the rivers ran in the same places" proved nothing. Now the valleys fill in sight in 1.75 s, back to the smooth dunes, and then the whole storm falls from its first step to its last. The lands beside the shown one (aside.js), the waiting lines and the ball that had to wait for them are gone, and with them their cost at 41 s.
- **14 seconds for the storm, not 10.** At 2560x1440, from the call until the chip is done, two runs each: app_for2's dearest moment 14.0 and 12.8 ms; 10 s (9 steps a picture) 18.1 and 15.4; 13 s (7 steps) 14.3 and 14.1. A slower chip takes longer; the pictures go on.
- **The eye goes round for the third rain**, 43 degrees, or it would look like the second once more.
- **River and stream.** A river drains at least a twentieth of the land, as in "different rivers"; a smaller stream a four-hundredth to a twentieth. Either has moved if no channel of the other rain, large or small, is within a hundredth of the width: a river that only shrank to a stream still runs where it ran. On 24 lands at 768 cells, other rain moved 36 to 42% of the smaller streams. (A first count called shrunken rivers moved and gave 19 to 58% for the rivers; it was dropped.)
- **What is drawn.** Under a hundredth moved: all water of the first rain in gold, the few new places in silver. More: only what differs, wide enough to find. The caption after the result names the colours.
- **Move one hill.** The highest place in the middle half of the dry land is pushed by .02 of the width with all sand within .15 of it, after the valleys have filled and before the rain. Three presses push it on, the fourth puts it back. In the 64-bit model at 256 cells on three sands .02 moved .8 to 1.6% of the channels, other rain 34 to 36%.
- **The square patch after rain by hand.** The heights were sound (the model showed no weave after two holds). The walls of a pit dug by hand stand at up to 2.2 in 1; the rays went forward as if nothing were steeper than 1.15, and passed through them in blocks of 8 by 8 pixels. On land rained on by hand they now allow for 2.6. The passer-by's own two holds, repeated on both sets, one run each: the square is there before and gone after.
- **Pale dots on the sea in Mountain.** Loose grains, thick along banks, kept the colour of sand on a painted view, and they stand on a coarse grid: hence the rows. A painted view has none.
- **Pause** now also stops the second rains, and holds everything the eye does by itself.
- **When two drops have parted the words come while both can be seen.** The drop rests just inside the land's edge, for the outermost strip always lies outside the picture; its line runs on.
- **Wish for later:** rain on the ball itself.

## No pile on the chip, a patch of careful rays, and drops that rest in sight (31 December, 19:52, working copy for app_for3)

- **Never more than two pictures on the chip.** The engineer found that after "Leave out one drop" at 2560x1440 the picture ran some five frames behind the hand for four seconds, though hardly a frame was late. Now a third picture is held back until one is done, and the time it stood for is added to the next. A held picture touches nothing, not even the canvas size.
- **The gauge and the rain go by how long the chip had with a picture,** from its call or from the end of the one before, whichever is later, so that waiting is not counted twice; late frames still count as well. Over 15.5 ms the rain takes a step less, over 16.7 ms for a while the picture gets smaller, also during a rain that is down to its fewest steps.
- **The steps of the second rain are spread by cost:** about 7.5 a picture at the start, about 5.5 in the last fifth, for more water makes each step dearer. 14 seconds as before.
- **Careful rays only where the hand has rained.** Rays fit for walls of 2.6 in 1 cost up to 4 ms at 2560x1440 when all of them go so. They now go so only inside one round patch about the hand's rain, and no step from outside leads past its edge. Whoever rains all over the land has the whole land in the patch.
- **A visitor's drop rests where one picture can show both,** and its line ends there. It used to run to the edge of the land, outside every picture. What is said, and the distance, speak of the two as they lie: "in different rivers" only if each lies in its river there. The search prefers a view with the ball's own width of air beside it.
- **The lead widened the limit for the dearest moment** from .3 to 1.0 ms over app_for2 on 31 December at about 18:55, on condition that the live run has at most 2 late frames and none left out: the .3 had stood in for that before pictures were held back.

## What a third picture waits for, and how the second rain sets in (1 January, 01:36, working copy for app_for3)

- **Late and left-out pictures count together, at most 2 in a live run** (lead, 31 December, 20:49). The first live run was reported as 1 late of 8,199; 8 pictures in it were not drawn and had not been looked at, so that figure is withdrawn. The next one, 1 late and 6 left out of 12,054, missed the limit, and nothing was installed.
- **New rule for the install, made by the lead on 1 January after that miss and before the new runs:** three live runs on the final copy, all reported; at least two keep the limit of 2, opening included, and the worst has no more than 4.
- **Why pictures were left out at 68.9 and 97.1 s.** As each of the two rains set in, the first three pictures lit the whole land anew and worked out its heights as well, on top of 7 to 8 steps of water: 20 to 29 ms each. The land has just been smoothed in sight and looks the same, so light and heights now go on taking turns. `setin.mjs` checks both: what is sent, and that the pictures look as if all had been lit anew.
- **The opening.** The chip still works off what building the page brought it, in app_for2 as well. Until 30 pictures are finished up to four may wait, after that two. On a free chip that is half a second, on a busy one longer, because there the opening takes longer as well (lead, 1 January, 05:07: leave it so). `pile.mjs` first judged by the half second and failed on a busy chip; it was changed to count finished pictures. The first attempt, no hold until three pictures were done, was clean in one run of two.
- **The copy for Undo is not put off.** With it 1 and 1 pictures were left out after a press, without it 0 and 0: too few to build on.
- **The check of the patch of careful rays had the patch in its reference,** so that a planted step stood in both pictures and cancelled out. Now the reference has none: across the rim the brightness differs by 2.1 to 3.1 clean and 28.5 to 52.9 with the step, limit 6. A count of blocks of 8 by 8 is printed but not judged.
- **A device lost just as an answer arrives** found no picture to draw into, in seven places. Each now waits until the land stands on the chip again.
- **Not explained:** pictures of 30 to 38 ms at 77.9 s in one run; the picture at 2253 instead of 2560 wide once after "Move one hill"; teeth about seven cells apart where light meets shade on the crest, in app_for2 as well.
- **The three live runs (1 January, 01:36 to 02:28): 1, 1 and 19** late and left-out pictures together, of 10,485, 10,489 and 10,724. Of the 19, 16 came after "Move one hill" and 3 with the pit by hand; the show itself had none in any run. The worst is above 4, so nothing was installed. During the third run the load of the computer rose from 6.1 to 13.3; whether that is the cause is not known.
- **Before a repeat of the live runs (lead, 1 January, set before they ran):** the steps of run three again, app_for2 and this copy by turns, with the load and the three busiest programs every 5 s. Change all the rain and the pit: app_for2 lost 1 and 8 pictures, this copy 0 and 1. Move one hill, which app_for2 does not have: 0 and 0.
- **Three new live runs on the same copy: 3, 1 and 1** of 11,712, 10,481 and 10,482, load at most 7.7 in any step. The rule is kept. The 19 of the earlier third run stay without a cause.
- **Checks changed after a failure or after a fault slipped through:** `bench undo` looked for the button before the next picture was drawn (it came 4 to 29 ms after letting go, on older copies too); now it has half a second. `live` compared the new show only with the first storm; now with every storm of the show before. `planted` ends a suite once its check has failed.
- **For the next set:** while a hill moves, the whole land is sent for every picture; a picture then takes about 20 ms instead of 14 and may narrow to 2253.

### Installed, and the last changes to the checks (1 January, 07:37)

- This set is in `app/` since 07:37 and frozen for the board as `app_for3`.
- `deaf_rain` slipped through: a free chip hardly shows it. `steps.mjs` tells the page how long the chip took and counts the steps.
- `covered` slipped through: `bench` now checks that the picture moves aside by half the panel's width. My first yardstick, half the way to the edge of the screen, was wrong.
- `away_rain` slipped through: the device went a fixed 300 ms after the press. It now goes while the valleys fill.
- `bench undo` looked one picture too early; it allows half a second.
- 08:16: the two lines that open the 1991 screen went into `world.js` in `app/`, on the lead's order. `app_for3` does not have them.

### After raining by hand the ridge is offered (1 January, 08:30; working copy only, not yet run in a browser)

- **Fault, reported by the rival in `app_for3`, confirmed by reading the code:** who holds once before the ridge has been shown, and then only watches, gets "It rains wherever you hold." for 3 s and after that no line and no "Drop two on a ridge". The show has ended for good at the first touch; the button came only with a drop of one's own or an answer on the land.
- **Mend:** once the rain is over and nothing lies on the land, the button is there. About 4 s after letting go, or when the rain is over, the line that names it stands for 7 s. The button looks for a ridge near where the hand last rained.
- **Kept on purpose:** the show does not start again by itself after a touch, or it would take the visitor's land away.
- **To do with the next set:** run `ft3/watches.mjs`; give the planted fault `no_offer` the new text of that line in `world.js`; add a fault for the missing line.

- **`twin_far`** (01 January, 09:00): `touch` waited for the second drop and timed out instead of naming the fault. It now waits only for the pair and has a check of its own, "on the ridge both drops are let go". In the working copy of the tests; `app/` still has the old one.

### No press without an answer (1 January, 09:02; working copy only, not yet run in a browser)

- **"Show me" while the first rain falls** (reported by the rival at 11 s). The page took the sand back to dry, ran the whole rain again and said nothing: up to 14 steps a picture, on a slow chip only 2, which is over 30 s. Now the rain that is falling finishes quickly, in at most about 7 s if the chip can, on the land that is there, and the line says "Please wait until the rain stops."
- **"Different hills" from close by** (also the rival). The eye stayed where it was. New hills, a hill that moves, rain that falls again and the first press on the ruler now show the whole land. Afterwards the eye is the visitor's again.
- **Found on the way:** during Pause a drop hung in the air, and "Show me" could wait for ever. Both now let time go on, as "Leave out one drop" already did.
- **Found on the way:** while the first rain still fell, a tap during the second rains and the ruler gave a wrong reason ("Running the rain again to bring these hills and rivers back."). They now say that the rain has to stop first.
- **Found by the list** (09:18): a "Show me" pressed while rain falls again had no answer for 13 s, because the line of the earlier press still stood there. It now says at once that the rain has to stop first.
- **Also found by it:** at 20 pictures a second the rain that somebody waits for went down to 2 steps a picture, slower than the show itself. It now takes at most about 15 s, rather with fewer pictures (`WAITED`).
- **Pause:** where a press lets time go on, the button says "Pause" with the next picture and the sound comes back. On a phone the explanation has a Pause button of its own; it looks every .7 s (shared file, next set of its builder).
- **The rule, and its test:** within 3 s something is said or seen; a "Show me" always gets there and is never silent for longer than 3 s on the way. The list (21 states by 20 presses) and its judge are in `states_list.mjs`. `states_dry.mjs` runs all of it without a browser: real `world.js`, `ui.js`, `sound.js` and store; the chip only counts, the worker's answers are made up. `states.mjs` runs 17 pairs in a browser.

### After the verdicts of referee, explorer and rival (1 January, 10:00; working copy only, pictures and browser runs still to come)

- **Hills, in words** (referee, explorer). The sentence is now worked out from the land before and the land after: different, rougher, smoother, just as rough, one hill moved, the hill back. Changing the roughness keeps a moved hill where it is (it was put back without a word), and "Measure a rougher shore" keeps the visitor's own hills and rain instead of going back to the opening's.
- **The same rain** means the storm from the sky. Rain added by hand does not fall again on new sand; a drop left out stays out.
- **Lines go with their land** (rival). The first rain from the hand takes away the lines of drops and of comparisons. The line of a drop let go while the storm still falls goes 8 s after the drop has come to rest, once the storm has carved on for 300 steps.
- **What the hand's rain did** (rival's wish). Only if the storm was over when the hold began. About 3 s after letting go the worker compares the land before the hold with the land now, draws what moved in gold and silver, and the page says one of three things. A new river: at least 1/20 of the land drains through it, and no earlier channel lies within 1% of the width. Deeper: .02 of the width or more near the hand; in the one run without any rain the land sank by .004 at most.
- **No rain on the ball** (lead). A drag turns it; holding or tapping says where it can rain; a button leads back to the sand. Whoever takes hold of the show's ball keeps it.
- **A sentence goes with its picture** (rival). "Measure" now has a line of its own.
- **Second answer** (rival). The eye goes round by half a radian and comes back, where before it went on by .75 and stayed there.
- **The hill is marked** (explorer) by a line on the sand, broken where it stood, whole where it is; the move takes 3 s instead of 1.2. It always stood in the middle half of the land. Not moved further: what the page and the explanation say of 2% was checked for 2%.
- **Marks of moved streams** (rival). Where a stream that moved only crosses its old way the gap is closed, pieces under about a twentieth of the width are left out, and the ends run out thin. Not settled before the lead has seen a still.
- **Names on the scale** (explorer): only dots that touch share a name; a name without room goes one row higher.
- **New promises in the list, each with a planted fault that was caught:** what is said of the hills is true (`hills_lie`), no line on changed land (`lines_stay`), no sentence without its picture (`words_stay`), a hand on the ball only turns it (`ball_rains`), the hand's rain gets its sentence (`hand_mute`). `app_for3` breaks all five.
- **The panel in quick turn** (lead, 1 January, 10:02). What the panel or the explanation covers now goes through the shared `engine/hold.js` before any easing, with seconds that go on during Pause. Test without a browser: `PANEL=1 node states_dry.mjs`, 45 checks: one press is followed at once; presses every .1, .25, .5 and .7 s set the picture off at most once a second; also paused and with less motion. Planted (`slides`), all twelve of the quick rows fail. The covered share of the picture that flashes is for the chip to count.
- **The same as a small mend** for `world.js` as it stands in `app/` lies ready, and goes in only on the lead's word.
- **The gate** (lead, 1 January, 10:06): "More" opens or shuts at most every .3 s, by button or Escape, and a key held down does nothing more (`makeGate`). The test has 62 checks; planted: `flaps` (no gate) and `repeats` (held keys count). Both changes are in my copy and in the small mend.
- **"A new river" was wrong in the first stills.** In a wide flat bed the way the water would take jumps from side to side without any change that matters: even 1.5 s of rain got "a new river", and lines lay in a valley where it had not rained. Now a line counts only where the sand has changed by more than .006 (by itself it changes .005 at most), and a silver one only where it has become lower. "Deeper" begins at .012.
- **The small mend went into `app/` on 1 January at 10:15:24** (lead): `world.js` only, sum 7a84756a2100. Before it, 11 of 11 in a real browser with real keys. In the first try the picture set off twice when the explanation opened: my test had not waited until it was back in its place. The engineer counted the old behaviour at 10:08 to 10:10:38: "More" 19.8 % in blocks, the explanation 36.3 %.
- **Length of the shore** (referee). With the explanation open nobody saw a figure, for it stood only under More. Now the sentence over the picture says it, with the length measured before, and stays as long as the line does. `shows.mjs` was green because it read the program's note. It now reads the line as a visitor can see it (`SCREEN` in `kit.mjs`: shown, inside the window, covered by nothing), and so does the list.
- **"Measure a rougher shore" shows the visitor's own hills,** so its length can be compared with the one before.
- **No hill stands by itself** on the opening's dry sand (`tops.mjs`, six pattern numbers): as the land lies, the tops lie almost all on the edges of the picture. But seen without the slope of the land, what is moved is a rounded rise on 48 of 60 pattern numbers of the smoothest sand and on 23 of 60 at slider 6 (`shape.mjs`). So neither "hill" nor "ridge" fits every land; the page says "one hilltop" (lead, 1 January; the words are closed with that), which fits both. The line of the old place is thinner and darker.
- **Cost, fixed from now on** (lead, 1 January, in place of "1 ms more than the last copy"): at most 12 ms while it rains, 9 ms at release. Not yet timed on this copy.
- **The 10 + 9 left-out pictures** of one live run before `app_for3` stay without a cause and are to be named in every brief until one is found.


## Which place "hilltop" moves (1 January 2027, 10:39)

- **Ordered by the lead, after the editor's remark:** the highest real top, higher than everything within the line's radius (.07) as the land lies. First in the middle half, then wider, up to .15 from the edge.
- **Chosen here:** where no real top is in view, the place on a crest from which the sand falls most on the whole, the land's general slope taken out. A crest in view comes before a hidden top.
- **Counted in the model, 60 pattern numbers each:** a real top on 31 of the smoothest sands, 54 at slider 6, 60 at slider 10. In view from the usual eye and lit at the top on all 180.
- **The opening land has none,** even within half the radius: its dunes are crests that run on uphill. What is moved there is a piece of a crest. Whether the word stays "hilltop" is with the lead.
- Not yet seen in a picture. It is in the working copy only.

## "Crest", and whose work a dried-up river is (1 January 2027, 10:55)

- **Word, decided by the lead:** "crest" everywhere; button "Move one crest a little" if it fits on a phone, otherwise "Move one crest". It fits at 360 and 390 px.
- **The new place moves little.** On the opening land with the opening's rain, each of three presses moved less than 1% of the smaller streams; the old place gave 1, 3 and 2%. One run each.
- **Wrong line found in a still, mended in the working copy:** after rain by hand, a river that dried up in another valley was marked as if the visitor's rain had done it. Now a line counts only if its stream comes within .1 of the width of a place where it was rained by hand (`byHand` in `parting.js`). Not yet seen in a new still.
- **Marks for moved rivers** run as whole streams with thin ends instead of dashes. Still sent to the lead, not settled.

## Shore sentence, marks, and a crest that moves something (1 January 2027, 10:59)

- **Explanation, decided by the lead on the editor's wording:** "With the same ruler, the shore is usually longer on rougher sand." It held in 96 of 100 comparisons on 50 lands (button's roughness, rulers 1/64 and 1/128). The old sentence was true on 13 of the 50.
- **Marks for moved rivers** as whole streams with thin ends: passed by the lead.
- **The crest on the opening land is to be chosen for its effect** (order of the lead): among crests in view and lit, the one from which most of the smaller streams change their way, 3% at least; reckoned once beforehand, not on the page. If none reaches 3%, today's place stays. The page claims nothing about crests in general. Search under way (model, 768 cells, the opening's whole storm, 18 places).

## Small text mend in app/, and the colours first (1 January 2027, 11:00)

- **Installed in `app/` 1 January 2027, 11:00:44, by order of the lead:** one sentence of `explain.js`, "With the same ruler, the shore is usually longer on rougher sand." (sum 45891ad98b77). Nothing else changed. It fits what the button shows: always pattern number 4, where the shore is 3.07 on smooth sand and 3.36 on rough, same ruler (1/128).
- **The writer's whole new text** (sum 1490fe977881) goes in with the next set, not before.
- **Order of two sentences turned round (lead), in the working copy:** as the marks appear, first what gold and silver mean, then, 7 s later (5 s if nothing moved), the result with the percentage.

## The flight is blurred, and slower (1 January 2027, 11:26, working copy)
**Withdrawn for its look the same day:** in the blur sand turns to hair or carved wood. What was measured below stays true of that version; see "The flights, second attempt".

Counted on the real page with nothing pressed, the land's lit and shaded ribs flashed by in four flights: to the ridge, back from it, as the land bends into the ball, and as it opens again. The fullest window reached 100 % of its places (limit 25), 1 degree 6.6 % (limit 1).
- Each picture is mixed with those before it by the shared `engine/blur.js`, used as it is: kind `mean`, `seconds: .3`, so weights fall off by e^(-age / .15 s). It sets in when a place in view moves more than .08 half picture heights a second, and stops below .05. Kind `path` follows only the eye, and in two of the four flights it is the land that moves.
- Drops, their ways and the lines carry a mark in the picture's fourth number (64 more than the distance) and are drawn once more, sharp, over the blurred land.
- The eye needs less speed as well. It sets out for the ridge earlier and arrives at 31.6 s (was 30), the drops go at 32.2 s (was 30.6), and it draws back in 8 s (was 5).
- Counted again on the real page, 112 s: fullest window 21.4 %, 1 degree .35 %, no joint flash, no red. Estimates from saved pictures served only to choose where to start.

## Which crest the opening land moves (1 January 2027, 11:26, working copy)
The place is chosen for its effect. Of 25 crests that are real tops, lit and in view, one push at (.2493, .6243) sends the largest share of the smaller streams another way: 2.91 % at the first press, 1.54 and 1.12 % at the next two, 4.33 % when it goes back. The runner-up gave 2.47 % at the first press. The same land rained on twice gave 0. `OPENING.crest` keeps it; every other land still looks for its own. The page therefore claims nothing about crests in general.

## Three ideas of the explorer: design only, nothing built (1 January 2027, 11:26)
**Drag a crest by hand.** Now a button moves one crest by a fixed push. By hand: press on a crest with the "Move one crest" tool on, and the land there follows the finger up and down, at most three pushes. Letting go fills the valleys and the same rain falls. What stands in the way: a hold on the sand already means rain, so this needs a state of its own, with a visible way out; and the land is sent to the chip anew for each picture while it moves. Cost not measured. Worth building only if the percentage afterwards stays as honest as now.

**Rain held on one slope.** First the question whether the pit under a long hold is water's work or the rule's. The same hold of 5 s in the model, with one part of the rule left out at a time; depth of the pit in map widths:

| left out | deepest |
|---|---|
| nothing | .0345 |
| water picks up no sand | .0047 |
| sand does not slump | .0382 |
| sand does not creep | .0346 |
| picks up at half the pace | .0336 |

So in this model the pit is dug by water that carries sand away, and not by slumping or creeping. Whether real rain would dig it that deep is not answered: nothing here was compared with a real slope. The run had no case without a hold, so it says nothing about heaps further off. A "Show me" could hold the rain on one slope for 5 s and then say what was cut, in the words the page already uses for a visitor's own rain.

**Leave out 1, 10, 100 or 1,000 drops.** One of 192,000 changes nothing that can be seen, other places for all of them do. Between the two something must tip. Design: four small buttons, and after each rain the two percentages side by side. Before building: run each number with several choices of drops on the chip, because one run each could show a step that is only luck. If the share grows smoothly, the page must not speak of a tipping point.

## The flights, second attempt (1 January 2027, 12:15; look not chosen yet)
Counted on the real page with nothing pressed, each look on the first 67 s of the show (D, at half speed, until the ball had opened again). Limits: fullest window 25 %, 1 degree 1 %, joint 2.

| look | fullest window | 1 degree | over the limit |
|---|---|---|---|
| A, blur of .3 s | 21.4 % | .35 % | nowhere |
| B, every dot pressed into a narrow band of light | 0 | 0 | nowhere; the picture goes flat and grey |
| C, softer band with a blur of .1 s | 0 | 0 | nowhere |
| D, twice as slow, no effect on the picture | 85.8 % | .17 % | only the ball, as it bends and as it opens |
| E, only the relief pressed, each grain keeps its contrast | 63.4 % | 0 | only the ball |

E was mended after its count (room and rivers are left alone now) and counted again, 12:53: 98.6 % of a window, joint 2, over at 38 to 40 s as well as at the ball. By hand 100 %, 28.5 % over 1 degree and joint 6 (fast turn). E is out.

**Mend for `app/`, installed 1 January, 12:39:31 (`world.js` 40e7eb59e62f, `show.js` 0326c78866ec).** It does not wait for the look. Flights, ball and map go through the dark: .3 s to black, .1 s black, .45 s back, at most one a second. Beside a panel the picture takes its place in one step. By itself or by hand the picture moves at most .16 half picture heights a second, about 60 px on a page 1280 wide; what a hand asks for beyond that is let go. Whole show: fullest window 0, joint 1. Hand, views, both panels opened once, every .5 and 1.2 s, and with Enter held: at most 7.6 % (fast turn), 1 degree 0, joint 1. Planet, Map and Sand by turns every .25, .5 and 1.1 s: 0, joint 1, at least 1.00 s from one black to the next. Not counted: a phone, "Show me", arrow keys, + and -, and the dark at the end of the show at 114 s.

## Land does not dry while no new rain reaches it (1 January 2027, 12:15, working copy)
After 8 s of rain by hand the two big rivers stood empty. Cause: the clock runs about twelve times faster under a hold (170 steps a second against 14), so the land away from the finger dried. Now it dries at a tenth of the pace for the first 400 steps after the last pour. The stills by hand are still to be made again.

## The art director's choice for the flights and the ball (1 January 2027, 13:23; next set, not built yet)
Judged from five sheets at reduced size, not in motion and not on a phone.
- To the ridge: a short dark, up again already near the ridge, and only the last 4 to 5 s as a slow flight with sharp sand.
- Back: the slow flight in full, sharp. No dark there, because in the wide view the drops are specks and the parting is lost.
- The ball: the bending stays visible. First try: twice as slow as D, a milder pressing, no blur, up to about 5 s longer. Only the land is pressed, the room stays dark; pale sand turns to warm honey, not olive; the pressing comes and goes softly.
- Until a ball like that passes the count, red included, the short dark stays there.
- The blur of .3 s (A) is out everywhere.
The lead's choice beside it: a visitor's drops keep the standing view close to the ridge.

## The hand keeps its steps (1 January, 14:30)
Since the mend against flashing of this morning (12:39) the top speed for the hand threw away whatever one picture could not carry out. Without a browser, twenty notches of the wheel came from .672 to .656 map widths; the version before reached .160. One press of + or of an arrow did next to nothing. `hand.mjs`, which tests the wheel, had not been run for that install.
- What is asked for beyond the top speed is now carried out afterwards, but never more than LEAD (.8 s) ahead. So nothing piles up, and the view rests within a second.
- The other way round starts from where the picture stands, not from where it was still going.
- Coming nearer and going back have a top speed of their own (NEARER .4; turning keeps CLEAN .16). Whether .4 is clean is being counted, at three distances.
- The eye goes round its aim instead of straight across: a long to and fro no longer creeps nearer.
- Still so, on purpose: a fast drag turns less far than the hand goes.

## Set 4: the light under the hand, and the evening gold (1 January 2027, 18:24; candidate, not installed)

- **Colour frozen.** In low light the lit sand turns to ochre gold at the same luminance: tint (1.23, .935, .64), one strength for every grain, pale ones too. It sets in between 23 % and 15.5 % of the light. Rain and water are not warm and keep their colour. An earlier version gave each grain its own share; neighbours drifted apart into pink and olive patches. Accepted by the lead and the art director from page stills (bright view hue 77.2, saturation .057; darker view at 20 % hue 75.3). No more tuning.
- **Lamp on the land.** While the hand moves the land, the light falls to 15.5 to 40 %, by how bright the view is. It stays down while the land really moves (STILL .03): before, a steady drag at 25 to 40 px/s let it fall and rise about every 3 s. After the hand lets go it begins to rise when the land has less than half a second to run. This last part is not counted yet; if it is red, the old way stays and it goes to set 5.
- **Ball.** 45 % while the hand turns it, same fall and return. 55 % gave 21.4 % in one of two runs at 150 px/s, above the 17.5 we aim for. The show's own ball is untouched.

### To be counted on the frozen files

1. The whole hand list: three distances and the nearest and widest view the code allows, rough sand, 20 px/s, slow to and fro (arrows, + and −, one notch, two fingers, drag; arrows and drag also on the real clock). Each case logs how far it moved.
2. Anything above 17.5 % of a window three times, the worst on the real clock; the ball from its worst side, set and logged by the script.
3. The worst hand cases with "less motion".
4. The untouched show over both rounds that differ (the second begins at about 142 s with another storm), with the seconds counted named.
5. 2560x1440 at density 2, real clock: the show, the worst land case and the worst ball case, each counted twice, over the whole picture and over the liveliest quarter at the raster of the 1280 counts. The quarter comes from review_board/flashing/flash_lib.mjs, not from a counter of our own.
6. Page check: Pause twice, "Show me", Close, Sound, More; after each a key must still move the picture.

### The cover and the frame never make the picture leap (2027-01-01 18:39, candidate for set 4, not installed)

- The cover that keeps the eye above the sand is always on, also in the show, and only fades as the land bends into the ball. Before, a drop, a second drop, a new storm or a comparison took it off without moving the eye; close in, the eye was then drawn in the sand and leapt up at the next touch. In the candidate only, never in app/.
- A lift never moves the picture faster than the hand may in that light. If it has far to go the light falls first.
- The frame round the clouds and the one round the land now change with the view, behind the curtain. Before, they changed at the press: one leap in 94 % light on leaving the clouds, and on a narrow page also at the press and at the first touch on the clouds. That fault is in app/ today.
- Measured without a browser: fastest picture at the first touch in the worst low view 3.77 half picture heights a second before, .32 after; clouds on a wide page 34 before, none over .7 after; on a narrow page 115 before, .81 after. The camera of the untouched show differs by at most .00002 map widths over 175 s.
- To be counted on the page: first touch at 30 s and 35 s of the show at 150 and 500 px/s; a real drop close in and then a drag; clouds in, touched and back; the files with the old lift as the planted fault.

### Large pages (2027-01-01 18:59, decided by the lead, candidate for set 4, not installed)

- Why: the same share of a larger picture covers up to four times the share of what the eye sees at once. The engineer's forecast from recordings 1280 wide, for a page of 2560 x 1440 points, puts the fullest window (limit 25 %) at 28.5 % for the ball turned at 150 px/s and 27.8 % for a darker view turned at 500 px/s. A forecast, not a count.
- Ball under the hand: 45 % light on a page 720 points high, sliding to 35 % at 1440, no lower above that. The art director sees a still of it at 2560 x 1440 beside the one at 45 %. If he refuses, a slower top speed for the ball there instead.
- Land: the top speed for turning by hand, in shares of the picture, is a fifth lower at 1440 than at 720, sliding in between, the same above. The light stays as it is, since no view goes under 15 %. Coming nearer and going back keep their speed.
- The height counts in points, not in the screen's own dots, and is taken at the press: it does not change while the hand or its light is at work.
- **Correction:** the two drags of the ball counted at 45 % (9.5 and 9.7 % at 1280) did not begin where the worst one at 55 % (21.4 %) began. The turn was the same, the ball's own sway was at 16.05 s instead of 11.0 s. They are true, but not the worst start known; that one is still to be counted.
- The files are frozen only after the true-size counts of the ball and the darker view are in on the candidate.
- How it is counted at 2560 x 1440 (agreed with the engineer): on the even clock the page is held at its finest step by force, and the log says so; that is no proof that a page keeps its size by itself. In the one real-clock ticket, alone on the chip, it steps as it likes and every step is logged. The show is recorded in parts that overlap by at least 3 s, so that no flash is lost on a cut.
- **35 % accepted** by the lead and the art director, 1 January, from stills (not in motion, and the large one drawn with fewer dots). 35 % is the floor for the ball: if the true-size count is still over, its top speed goes down, not the light. He prefers the darker ball to a slower one, since the ball should follow the hand.
- Glints of running water in the dark gorge: the art director likes them; the lead wants them softened or gone on the ball if they twinkle. They are counted at the full size with the ball turning, the black ground read apart from the sand.
- On the even clock the page is held at its finest step in every count, also at 1280 wide: a busy chip made it draw fewer dots there too. Even-clock counts before 1 January, 19:25 logged the size at their start only, or not at all.
- Wish for a later set (both): a little more deep blue in the lower half of the sea, in full light too.


### The ball turns by its own size (1 January 2027, evening; candidate, not counted yet)

By true size (2560x1440, light .35) the ball was far over while turned by hand: window 58.0 % at 148 points a second, 86.5 % at 298; limit 25. Ridges and their shadows pass several times a second. Less light was not the mend: slower was (the coordinator and the art director).

Measured dry: the old top speed was .20 in angle a second on every page, and `TURNS` never touched the ball. The rule now: a stroke turns the ball by .56 of points / the ball's radius in points (the share it had at 720), and the surface goes at most 55 points a second at the middle of the ball, never over .20 in angle. That gives .20, .13 and .10 a second at 720, 1080 and 1440. The end of a turn runs out softly. After a fast stroke the ball goes on for about 2.1 s, as before about 2.0. What a stroke asks for beyond 2 s of turning is dropped, as before. On a narrow phone page a slow stroke turns the ball about .6 as far as before.

Same evening, after the coordinator's word on the feel: the ball had a dead way (1.2 % of the page, about 31 points at 2560 wide, thrown away) and ran on for about 2 s after the hand had stopped. Now it turns from the third point on, counted from the press, and is at most .35 s of turning behind a hand; dry, it comes to rest .43 s after a fast stroke at 1440 and .53 s at 720. The price: a fast stroke turns the ball less far than before (1 s of stroke: .13 at 1440, .27 at 720). Arrow keys keep their whole step. Pages up to 720 high or wide keep at least the old turn per point, until phones have been counted by themselves. Not yet seen in a page.

### The show by true size (1 January 2027, 20:09; candidate, one run, even clock, size held, load 9.6 to 18)

Seconds 0 to 105 at 2560x1440. Seconds 0 to 14: fullest window 12.2 %, clean. Over the limit of 25 % with no hand on it: second 29 (25.2), 35 to 46 (most 70.5 in second 43; 1 degree 2.43 %, limit 1), 58 to 60 (57.8, the land bending into the ball). From second 62 on nothing over .5 % at 13 px. The whole-picture count gives 12.3 % at most. Cause: lit ridges and their shadows passing while the eye flies back. Reckoned from the recording (controls 58.7, 69.8, 57.8): half as long again gives 15.5, 18.1, 12.7; with light .7 as well 3.6, 9.9, .3; twice as long 6.9, 4.3, .3. No mend chosen yet.

The grain is not what flashes on the ball (1 January 2027, 20:23; true size, one run each): with each grain's own light and shade evened out the window is 84.2 %, with it 86.5 %; the still shows the grain gone and the mean light equal within 2 %. The engineer recounted both. So it is the ridges and their shadow sides. Decided by the coordinator: the top speed of .10 a second at 1440 is counted; if it reads over .7 of a limit, the shadow sides are lifted while the ball turns, as little as will do, and never under .10.

Correction, between 20:24 and 20:36: the ball also sways by itself, at up to .15 in angle a second (.36 over 15 s), and that was added to the hand; the two old counts could reach about .30 and .35 together. So .10 for the hand alone would have left .25. Now the sway rests while the ball is held or turned and comes back softly, and hand and sway together stay under one top speed: 92 points a second of the ball's surface, .167 in angle at 1440, .20 at 1080 and 720 (dry). This replaces the .10 above. Not yet counted.

### Longer flights instead of calmer grain (between 20:24 and 20:36; candidate)

With the grains' light and shade evened out (seconds 0 to 48, true size, one run) second 29 is clean and 35 to 39 fall from 41-59 % to 16-22 %, but 40 to 46 stay at 26-59 % and 1 degree at 2.08 %. Reckoned, the flight back then still needs 1.5 times its length, against about 1.6 with the grain: not worth the look of the sand. So: the show's own time goes at an eased pace (`PACES`), about 1.7 times as long over seconds 33 to 49 and 56 to 63, the same at every page size; the lamp is .85 from 20 to 31.5, eased over 2.4 s; captions stand their own seconds; the drawn water keeps its pace. The show is about 18 s longer. Reckoned 16.0 % at second 29 and 6.9 % in the flights. Not yet counted. Known: while the pace is slow the page's own watch for slow pictures sees shorter times, so it steps down later than elsewhere.

The sway's rest and return (20:36; dry at 1440, not yet seen in a page): any press stills it, with Shift or two fingers too, from .148 a second to 0 within half a second; after letting go it comes back over 4 s with a soft beginning, never changing speed more sharply than in its own swing (.063 a second, each second). At the start of a fast stroke hand and sway together reach .216 for about a tenth of a second, so that the ball answers at once.

### The ball runs on after a flick (01 January 2027, 20:44, copy only, not installed)
- While the hand holds the ball nothing changed: it follows at no more than its top speed and rests within .6 s of the hand.
- Let go while the hand still moves (moved within the last .08 s), the ball runs on at the hand's speed or the top speed, whichever is less. It runs for .5 to 2.2 s, longer for a faster hand, the longest from .8 rad/s asked; half of that time evenly, then dying down softly.
- A new press ends it softly in .15 s. Near the end of the ball's reach (1.2 rad) the last .15 rad slow it down. The sway comes back only after the ball rests. With less motion there is no running on.
- Why: a fast stroke of 720 points turned the ball only 8 degrees, which read as a refusal (coordinator) and as lag, not weight (art director). The top speed stays as it was.
- The longer show at true size (203823, whole show to 105 s): fullest window 16.5 %, 1 degree 0. 13 px is 1.04 to 1.47 % in seconds 29, 30, 41, 42, 51 and 52. The picture still moves there: at the flashing places 98 to 160 px/s in the middle of the range, and few of them under 60 px/s (none in 29 and 30).

### Captions are checked again, and the light of the flights (01 January 2027, 20:49, copy only, not installed)
- Fault found: in world.js the gate of the panel was called `may`, like the check of the captions in words.js, and hid it. The gate says yes to every word, so no caption of the show was checked: a land without a hill was said to have one, and drops that reach the sea close together were said to reach it in different places. Each caption also opened the panel's .3 s lock. The gate is now called `panelMay`. The dry run with no hill and close shores says the true sentence or nothing; the old file says the false ones. app/ still has the fault.
- The mild light (.85) now lasts from 17.6 to 39.75 s of the show's clock (to about second 55 of the page), one change down and one up, 2.4 s each. Reckoned from the recording: 13 px at most .56 % from second 31 on. Not counted yet.
- Captions: "Two drops start side by side" comes at 31.8 s instead of 31, as the drops are let go at 32.2. "are now on different sides of a hill" comes at 38.4 s instead of 40, once it is true. The pause between them is 11.7 s of the page instead of 18.6.
- The ball with the run-on at true size (204900, 2560 x 1440, even clock, one run, load 15.7, start 11.0): fullest window 0 % at 148 px/s, 4.0 % at 296, 5.4 % at 587, 2.1 % for three flicks in a row, 0 for a flick stopped by a press; 1 degree 0, red 0, no black picture; at most .204 rad/s, hand and sway together. Not counted yet: one flick alone, and the later start (16.05).
- (20:55) Hand and sway are now limited as a sum, each with its direction: .167 rad/s at 1440 points high, .200 at 1080 and below. Before, the hand always got at least .08, so at the start of a stroke the sum could reach about .22 for a tenth of a second while the sway was at its fastest. Dry, with the sway, against it and from 16.05 s: .167 and .200.
- A press that stops the turning ball no longer shows "You can make it rain on the sand, but not on the ball."
- New true sentences for the ball's drops: "Both drops reached the sea in the same place." (at most .02 map widths apart) and "The two drops reached the sea close together." (at most .1). They go by a measure of their own (beach), because shores is also 0 when a drop never reaches the sea. The ridge finder already looks first for a pair on two shores, among the 60 best ridges.
- The caption check in words.js is now called maySay.
- (21:02) The first sentence of the drops stands 8.2 s of the page instead of 5.2 (coordinator): with a time of its own, so that it cannot hold back the second. The film of the longer flights is accepted by the coordinator as far as stills can say; the art director is asked about film seconds 18 to 28.
- (21:04) Test through the assembled world (captions.mjs, 27 checks on nine made-up lands): clean passes; five planted faults (the old gate, hill, shores, too early, same place) are each named. It goes into app/tests/forgeries with the install.

### The drops hurry, the eye does not (21:05, copy only, dry figures at 1440)
- Art director: film seconds 18 to 28 drag, the eye stops short at 41, and the light falls while it stands. HURRY: between 34.8 and 38.4 s of the show the drawn drops gain 1.7 s on their time and give a little back by 44. The eye follows where they would have been. The silver drop comes into its river about 5 s of the page sooner.
- The flight back ends as the land begins to bend (8.7 s long instead of 8), and time goes at .8 to .6 before the bend instead of 1: the eye brakes from 48 to 7 points a second over about 3.5 s and does not stand.
- The lamp for the bend goes down from 41.4 s over 6 s of the page (before: from 45.4 over 1.2), and the mild light lasts to 43.6, so that the light does not rise just before it falls.
- Wish for later: a little more grain in the bright parts of the ball in the honey light (art director). It changes the count, so not in this set.
- (21:12) The show's sentences on its real lands: 18 rounds on the real page and chip (rains 7 to 24, the order the show takes them, same dunes). Ridge, hill, ball and "different places": each said 18 times, replaced 0, left out 0, false 0. Both drops were in their rivers between 37.28 and 39.00 s of the show's clock; on the sea's shore they ended .383 to .433 of the map's width apart.
- (22:01) Recount, 0 to 50 s, light .63 on the flight to the ridge (215139, load 14 to 16): fullest window 15.3 %, 1 degree 0, red 0, 13 px at most .66 % (second 45); seconds 28 to 33 too small to be named.
- (22:01) After the art director's look at the film (copy only, dry figures at 1440, not counted yet): the eye slowed twice before the bend. PACES now lets it slow evenly, from 44 to 23 points a second over about 18 s and on into the bend; it takes about 2 s longer. The lamp's fall lasts 10 s of the page (SINKING; before, it ran on the show's own slow clock) along a curve (sinks) that darkens lit sand evenly: the ceiling lay above the sand for half of the old fall. The mild light lasts until 47. The first sentence about the drops begins at 33 instead of 31.8, when the second drop shows; the second one stands 9 s.
- (22:01) A fault of this evening, mended: the new end of the ball's turn was kept in s.stood, which already is the note of a paused show. It is s.leansTo now. shadow.py does not see such a clash; new names of the state are to be counted in the old file first.
- (22:06) The ball's end again: stills at thirteen turns show the mirrored tail whole, between two rivers, from a whole turn of 1.25 on the right, and a symmetrical figure at 1.32 on the left. So the end is 1.0 to either side (art director, coordinator), .9 if the stills at 1.0 already show the second river open. The rest position stays at .5 at most, so about .5 rad is left towards the nearer end and 1.5 towards the other. Sea over the mirror line was begun and dropped: no picture was made; it belongs to set 5, together with a far half of its own. What to keep from it: the gold river reaches the sea about .15 of the map's width from the line in rain 7, and drops of other rounds may end nearer.
- (22:54) Count 0 to 82 s (221119, load 11 to 15): window 16.5 %, 1 degree 0, red 0, 13 px at most .62 % (second 45). But its table shows that the eye still slowed twice (15 points a second at 64, 41 at 66, 8 at 69): the pace had been fitted to the dry run, whose rivers are stand-ins. It is fitted to the eye's path in this recording now: reckoned 60 down to about 20 over some 16 s and straight into the bend. The first sentence about the drops begins at 33.5; in the film the second drop showed from 33.5. Both to be counted and filmed again. Page states dry: 3007 of 3007.
- (22:58) Ends of the ball's turn settled by the art director from stills: 1.0 to the left, .9 to the right (at 1.0 the second river is open beside the tail), rest at .5. Dry 18 of 18.
- (22:58) The fall of the light before the ball: the ceiling alone pressed the bright sand flat and left the middle as it was (art director, measured in the film). In the show the lamp itself now goes down to FAINT (.82, on top of the mild light: .70 of full light; first .57, which the art director expected to be too dark), all sand by the same share, and the ceiling stops at HELD (2.2) instead of 5. Reckoned: bright sand 169 to 135 of 255, the middle 78 to 70. For a visitor's ball nothing changes. Not counted yet.
- (22:58) Older fault, also in app/: s.low was both the lamp's state and the note of a typed roughness, so the note about the typed number could not be said. The note is s.typedLow now.
- (23:04) Count 0 to 82 s (225924, load 17): the eye slows once now (53 down to about 11 to 23 points a second, then up with the bend). But in the bend the fullest window is 24.0 % in second 74 (limit 25, goal 17.5; 2.12 % at 13 px, eye 61 to 68, moving), for the mild light rose again there. It now lasts until 52.6, when the ball is round. And time goes at .24 instead of .294 in the fastest part of the bend (about 2 s longer), so that the result does not rest on the eye's speed (engineer). Reckoned with the light alone: 16 % and 1.0 % at 13 px. To be counted again.
- (23:08) Ball films with the new ends accepted by the art director from stills and logs; the slowing stays .3. One long push against the right end, dry: the ball comes to rest at .900 over about 4 s and goes back 33 to 67 ms after the hand turns round. When the ball is round in the show, the light rises over 3.5 s (CLEARS), not 1.2. For set 5: after a stroke the light begins to rise while the ball is still slowing down.
- (21:21) Black pictures in the ball films come from the filming: eight in four films, all as the mouse button goes down or up; the page's own canvas, read by itself, was lit each time. In the page the strokes turn the ball 24 degrees (300 points a second, let go moving), 20 (1200), 11 (1200, pressed again), 12 (300, held), and it rests 1.15, 2.15, .2 and .6 s after the hand.
- (21:24) The ball turns to 1.6 rad on either side (before 1.2) and slows only in the last .08 (before .15): the art director saw it brake while the hand still moved, for the strokes before had used up most of the way. It keeps an end, because its far half is the mirror image of the front (see "No seam"). The run-on dies down over the last 71 % of its time instead of half; the longest is 2.4 s. Dry: 300 points a second, let go moving, full speed for .5 s and then down over .8 s.
- (21:33) Taken back: 1.6 rad. At a whole turn of 1.57 the mirror line stands in the middle and the two halves read as a face (art director, coordinator). Now one end, 1.318 rad, for rest position, hand, run-on and sway together (the line stays a quarter of the radius off the middle), slowing softly over the last .3; the sway comes back from there by itself. The rest position turns at most .5 (before .8) towards the ridge where the drops began, so at least .82 rad is left on either side, before the sway. Dry, 18 cases (three places of the ridge, both sides, strokes, a held hand, keys): farthest 1.318, fastest .167 rad/s, back within 233 ms of the opposite stroke, no dimming with nobody turning; the old files fail 15 of the 18. A far half of its own (other land, or sea over the line) is for set 5.
- (21:50) Rest position .5 on 11 real rounds (rains 7 to 17, by figures and by stills at 960 x 540): both rivers stand in view at rest in each. The silver one is about .5 rad from the middle, the gold one about .82 (it was about .65 with .8), thin and near the left edge; at the far point of the sway part of it goes round the edge, as it did before in some rounds. The sway begins towards the side that shows more of it.
- (21:38) Count of the show, 0 to 75 s at 2560 x 1440 with the mild light (213151, load 13 to 17): fullest window 16.7 %, 1 degree 0, red 0; at 13 px 1.64 % in second 29 (eye 88 to 107 px/s) and 1.33 % in second 30, where the eye brakes from 85 to 55 and so counts as standing: over the limit. LOWEST: between 25 and 31.2 s of the show the light goes down to .63 (first .70) instead of .85, eased over 2.4 s each way; the eye's path is unchanged. Reckoned from the recording for second 30: .79 % at .73, .64 at .70, .62 at .66, under .35 at .63. (21:40) Taken: .63, so that the count does not land just above the goal of .7. Not counted yet.
- Names taken in from another file and declared again in the same one hide each other without a word from any tool: that was the caption fault, and it nearly came back with REACH (also the width of a push on the crest). shadow.py lists such names; the three it names in app/ include the old fault.

### The ball is seen whole, and its sentences come when they can be seen (1 January 2027, 23:37, copy only, not installed)

- The sentence "The same sand is bent into a ball, and a sea is added." had gone before any water was in view (film of the show, judged by the art director). It is two sentences now: "The same sand is bent into a ball." (show second 47) and "A sea is added." (49.5, for 4 s); in the film water is in view by 49.2.
- "The two drops reached the sea in different places." stood from 53 to 59, and for part of that time the ball had turned the golden river's mouth away. It comes at 50.7 now, for 6 s, while both mouths are in view (four stills looked at). The ball's sway was left alone.
- The finished ball stands 4 s longer before the land returns (64.5 instead of 60.5; the coordinator's wish). Everything after it moves by the same 4 s. The change back is a dip to black: .3 s down, about .13 s black, .45 s up (measured in the film).
- Counted so far on the joined copy, true size, even clock, one run each: the show's page seconds 0 to 86, most .68 % at 13 px and a window of 15.1 % (before the sentences were moved); five turning cases on the ball, most .37 % and 7.8 %. Taking the ball out of the running show while its soft light is on is not counted yet.

### The ball sways more slowly (2 January 2027, 00:07, copy only, not installed)

- The ball's own sway takes 21.4 s to and fro instead of 15 (.7 of the speed), with the same reach, in the show and under More alike. Reason: a run at too small a picture size, void as a count, read 24.0 % in the window with the ball in full light and nobody touching it (limit 25, goal 17.5). The coordinator chose the slower sway rather than less light.
- Counted with it, true size, even clock: the show's page seconds 82 to 122, window 1.2 %, 13 px .04 % (one run, recounted by the engineer); the ball left alone under More from second 2 to 24, window 0 in three runs (recount still to come). There is no true-size count of the old sway.
- The coordinator and the art director accepted the show's look from a film and stills. It changes before the freeze only if a count forces it.

## 2 Jan 00:42: a link carries only what the page can make

Lead's decision. Before this, a link could hold hills up to .1 high (the page makes .03) and dunes up to .08 (the page makes .035). Now every number outside what the page makes is brought to the nearest one it does make: hills as the slider would make them, a hill pushed at most three times, the hand's rain at the page's own strength, the eye no nearer, lower or farther than a visitor can go. Something that is not a number, or a field nobody knows, is still refused. If anything was changed, the page says "This link asks for something this page cannot make, so you will see the nearest thing it can." The number of drops and the other rules of the rain in a link were never used by the page, before or now; they are only tidied. Dry test links_dry.mjs, 1,208 checks, six planted faults each caught. Not yet opened on the real page.

## 2 Jan 00:42: the third rain's swing

The eye goes out in 8 s and home in 16 s (at most .088 and .044 rad/s), with a soft start, turn and stop. Two faster forms were over the flash limits. First count of this form (004314, one run): 13 px .14 %, window 3.0 %, red 0.

## 2 Jan 01:27: sentences at the new beginning and in the last rains

Art director's wishes, in the working copy. In every round after the first, "The show starts again..." stands until second 6.4 of the round (before: about 3 s, half of it in the dark), and "It starts to rain..." from 6.4 to 10.5. The first round is as it was. The button's name stands in quotation marks in the three sentences that tell people to press it. In the show "The same number of drops falls again..." goes after 8 s; the other "falls again" sentences end with the last drop. Checked by running the rule alone, outside the page; the times on the page are still to be read from a log.

## 2 Jan 01:44: the rain aims lower

One turn beside the older sets showed 14.0 ms a picture in the second rain (app_for2 14.2, app_for3 14.3). In app_for3 and here that is what the page aims at: it takes more steps of rain when the chip was done in under 14.5 ms and fewer over 15.5. By the lead's order the marks are now 12.5 and 13.5. Speeds above normal obey the same marks: 12 steps a picture is a ceiling, normal speed the floor. Not timed or counted yet. Speed 4 cannot be four times while rain falls, so the page says "Up to four times the normal speed."

## 2 Jan 01:56: marks at 13.5 and 14.5

With 12.5 and 13.5 the slowest twentieth fell from 16.2 to 15.0 ms, but the second rain took 27.7 s instead of 20.9 s (one turn, at a load of 44 at its start). Lead's decision: 13.5 and 14.5 now. The live run alone is the judge, with two late or left-out pictures at most. If it fails for lack of room: 12.5 and 13.5 with a swing of 30 s. Saving in the picture itself is for set 5 (goal for release: 9 ms).

**2 Jan 2027, 02:00. Falling drops near the eye.** A count at true size with the eye close to the ground during the first rain read 15.4 % at 13 points and 66.5 % in the fullest window (limits 1 and 25). Nine in ten of the bright spells there last one or two pictures and are white: falling drops. Two changes, both in the working copy and not yet counted. (1) The drops in the air and the grains carried along are drawn only as fast as the rain really runs; at "four times" on a busy chip the picture used to run four times as fast as the rain. (2) Near the eye a drop grows no wider than about five points to each side, and is shorter and paler by the same measure; right before the eye it is gone. It goes by size on the glass, for every speed and for rain by hand as well. At the distances of the show during its first rain (.46 of a map width and more) nothing changes.

**2 Jan 2027, 02:18. Coming nearer by hand, slower from further off.** At true size fourteen quick notches at rest (show 66, no rain falling, .67 to .29 of a map width) read 35.2 % at 13 points, 14.4 % at 1 degree and 99.5 % in the fullest window: the lit ribs of the valleys go by. The limits for the way in had been found in small pictures; no count at true size existed from that far off. On that recording I tried slower and darker, picture by picture: half the speed alone gives 20.7 in the window, 1.8 times slower with three quarters of the light 9.5 and nothing at 1 degree. So the top speed is now .115 over the distance (in halvings a second, .36 at most, was .45 everywhere), and the light is three quarters of what it was, never under 15.5 %. From .67 to .16 the eye needs about 7 s instead of 4.6 (reckoned). The wheel still answers at once. Working copy set4_05, not yet counted.

**2 Jan 2027, 02:21. The rain in the air does not follow the speed control.** Lead's order, so that the picture no longer depends on how fast the chip is. As many drops are drawn as at normal speed and they fall no faster; at four times the speed every fourth drop of the model is seen, and it lands where and when the model's does. Only the water on the land works faster. Grains carried along are drawn at twice their normal speed at most. At a half and a quarter of the speed there are fewer drops than usual, because each one drawn is a real one. Rule: inAir in show.js; dry test air_dry.mjs, 77 checks over five speeds and five chips, with three planted faults found (all drops shown, grains without a ceiling, drops falling faster).
**The step aside for a panel waits for the eye.** With More pressed during a quick zoom the count read 38.0 in the fullest window, without it 16.8: the picture steps aside in one picture, and the largest change from one picture to the next was four times the usual at that moment. Now the step waits until the eye stands. Working copy set4_07, not yet counted.

**2 Jan 2027, 02:42. Marks 13.5 and 14.5 stay.** One live run of the whole show to 134.7 s, alone, load 9.4 to 5.5, 2560 wide, copy set4_02: 10,112 pictures, none late and none left out, longest gap 19.0 ms. Limit was two. Saving in the picture towards 9 ms is for set 5.

**2 Jan 2027, 09:06. Going back out, slower from further off.** Counted overnight on set4_07: going back from close by read up to 86.1 in the fullest window, 16.3 % at 13 points, 7.5 % at 1 degree (show 4), and 65 over the valleys: long, sand-coloured spells, so again the lit ground going by. On those recordings half the speed gives 8 to 10 and .35 at 1 degree at most. Going back quickly now has .09 over the distance (halvings a second, .45 at most, .17 at least). The way in went from .115 to .095 over the distance, .14 at least, because notches at show 4 had read 27.4. Copy set4_08, not yet counted. The "longest way" cases of the night stopped half way, because what a hand asks for too far ahead is let go; they now go on until the eye is at the end.

**2 Jan 2027 10:46. A drop at most once in 1.5 s; one dark a press; near drops halfway; light on the way out sooner.** All in copy set4_11, not yet counted there when this was written.

- Pressing D fast read 37.7 % in the window and 3.8 % at 13 px on set4_07, because every press let the same large drop fall again in one place. A visitor's drop (one drop or a pair) now falls at most once in A_DROP = 1.5 s; of the presses made meanwhile the latest counts. A held D or A is one press.
- Changing the view every 2 s gave 18 darks for 12 presses. From the code: going from one painted view to another the eye moved at the press and the height only when the new picture was ready; leaving the ball the ball went first and the height after. Each started a dark of its own. Now the eye, the height and the ball wait for the new picture and change in one dark, and what is pressed while it is dark joins that dark.
- Falling drops near the eye (art director): halfway in length and width between the old needles and the slim ones of set4_04, no brighter. If the count fails, the largest drop that passes.
- Way out (art director): the light begins to come back when the land would stand in 1 s, before in .5 s (SOONER). Show 4 decides; if it fails, back to .5 s.
- Slower middle of both ways with a first step as quick as before (START): in the film of 14 notches the distance after half a second is 1.062 times, before 1.061; on the way in .902, before .901.

**2 Jan 2027 13:28. First results on set4_11, and the freeze.** One run each, true size, even clock (figures in COUNTS.md).

- D fast 0/.02, D held and quick taps 0/0, A held 0/.08, A fast 9.0/.83. Views every 2 s: 12 darks for 12 presses, 1.2/.10.
- The earlier light stays: way out at show 4 after a rest 14.2 in the fullest window, and on the way out itself almost nothing flashes. When the hand goes out within seconds of coming in, the light waits its 4 s as before.
- Decided by the lead: when way in at 82, ridge twice, other rain, second rain near, way out at 66 and the longest ways out are in without a red, set4_11 is frozen as it is. Everything else is counted once on those files. Nothing more goes into this set unless it is red; wishes go to set 5.

**2 Jan 2027, 14:55. Frozen: app_for4.** `src` of `app/` with set4_11 in place; the 35 files of this world are equal to set4_11 byte for byte, everything else in `src` is equal to `app/`. Imports: 6 pages, 244 files, 0 faults. The 13 counts asked for before the freeze are in without a red, one run each (COUNTS.md). Nothing is installed in `app/`. The page tests in the copy are the mended ones; they load from the copy itself.

**2 Jan 2027, 15:02. Order of block 1 changed by the lead.** Page tests from the copy first, then the show in parts (opening, ball, second and third rain), one live run, then the rest. Once the page tests are green and those parts are in without a red, five reviewers begin; the engineer begins when block 1 is complete. Added by me before the parts: the six presses of the passer-by on the real clock and the three lengths of the shore, both on the frozen copy.

**2 Jan 2027, 15:16. Repeats of the show.** New rule (BUILD.md): a repeat of a show that starts by itself is the same film. The count now lets the clock jump by a third or two thirds of a picture once the show has run 3 s, prints it, and calls the run void if it did not. Only parts over .7 of a limit are repeated. The show starts anew at about page second 198 with other rain; only its first 27 s are counted there.

**2 Jan 2027, 15:2x, lead.** The three later parts of the next round of the show (page seconds 222, 259, 296) are counted in block 2. They decide the install, not the start of the board.

**2 Jan 2027, lead: panels while it rains.** Three cases on the frozen files, after the parts the board waits for: the explanation at about show 16 for 6 s; More at the same moment for 6 s; both in turn in the second rain from show 75.

**2 Jan 2027, 15:50. Two wishes while the rain falls.** Found on the frozen copy with the passer-by's six presses: the second wish is pressed while the first still waits, and one of them is lost under "The rain has to stop first." Mend in a scratch copy, set4_12: the latest wish counts, and one that still waits gives way. Only `world.js`. Seven pairs without a browser pass. Whether it goes into the frozen copy is for the lead.

**2 Jan 2027, 15:55. The mend goes into app_for4, by order of the lead.** Only after the press list and all 72 pairs of wishes are clean on set4_12. Then, from app_for4 itself: the six presses on the real clock and the page tests; one flash count of two quick wishes. The parts of the show stay: a counter in every function the mend touched read 0 over two rounds of the show left alone (no browser) and 1 after one press.
