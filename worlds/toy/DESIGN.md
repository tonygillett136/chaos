# Toy Universes: groundwork design (30 December 2026)

[M] measured here, by the test named. [R] reported by others. [E] estimated. [J] judgement. All steps, sizes and counts are on a bed of 304 by 171 cells that wraps, unless said.

## The wonder

**Cut it in half, and both halves grow back.**

The risk test is a **yes** (`tests/swimmers.mjs`, `story.mjs`). It is not a separate world: it is the opening rule with one more number, *how much each ripple minds a crowd*. Turn that number to nothing and every swimmer opens into a pair of spirals that flood the bed. Turn it up slowly and the spirals tear into swimmers. So the plan's opening was sound but second best [J]: spirals breeding from a cut must be explained; this need not be.

**The rule.** Barkley's excitable medium (1991), with waking made harder by the average firing within reach: `u' = u(1-u)(u-(v+b+gS)/a)/e + lap u`, `v' = u-v`. Ripples: b .06, g 0. Swimmers: b .07, g 2.5, S over a round-topped patch reaching 54 cells. No training, no copied pattern; the numbers came from our own search. Travelling spots held together by long-range inhibition are known: Krischer and Mikhailov, *PRL* 73 (1994) 3165 [abstract read]. I found nothing on cutting them, after two searches only: **claim no novelty**.

| Test | Result [M] |
|---|---|
| Half wiped away, any angle | 72 of 72 angles regrew whole; at 10 of them, two whole swimmers. 16 of 16 again in the test |
| Cut nose to tail, 4 cells wide | Two whole swimmers |
| Careless cut, 4 wide, any angle through it | 40 trials: two in 32, one in 8, none dead. 10 wide: 6 of 40 die |
| Same line, a hair thinner | 3.08 cells closes, 3.13 makes two |
| Left alone | 20,000 steps: one swimmer, 64 to 72 firing cells |
| Control: crowd number at 0 | Floods the bed, no size of its own |
| Grid twice as fine | Still regrows (8 of 8) and divides; 16% larger, 13% faster |
| 32-bit | Regrows and divides |
| Lenia's Orbium, halved | Died 24 of 24 [R, design round 1]. I did not search other Lenia species |

## The first minute (`tests/story.mjs`, `evidence/first_minute.png`)

120 steps a second. The view starts close, about 120 cells wide, and draws back [J]; the swimmer is small on the whole bed.

| Time | What happens | Proof [M] | Words |
|---|---|---|---|
| 0 s | One ripple swims across bare sand, trailing a wake | 1 piece, 68 cells | |
| 5 s | A finger cuts it nose to tail | 29 + 29 | Cut it in half. |
| 10 s | Two whole swimmers. Each is cut again | 72 + 72; uncut, still one | |
| 23 s | Four, all whole. The crowd number falls to nothing | 69, 67, 69, 71 | Now nothing holds them back. |
| 28 s | Each opens into two opposite spirals | 8 centres; dial left alone, none | |
| 30 s | Ripples reach the whole bed | all of 722 sampled places | |
| 42 s | One long cut through them | still 8 just before | |
| 52 s | More spirals, from the cut ends | 18; uncut, still 8 | Your turn. |

If untouched after that, the number is turned up over 20 s and the bed tears into about 13 swimmers. **Turned at once, everything dies** (4 of 4), so our dial always takes its time.

**Touch:** drag to cut. **Look closer:** the crowd number, first.

## What the explorer can find

- **Spirals only come in pairs.** On a wrapping bed every gain from a cut was even, and nothing else changed the count: 2 stayed 2 for 8,000 steps.
- **Which cuts breed.** 16 random cuts of each size gained spirals: 80 cells long, width 2: 0; 3: 13; 4: 15; 6: 15; 10: 16. Length 20, width 4: 10. A quarter of the bed long and 4 cells (24 grains) wide is reliable.
- **The plan's 24 of 24 is reproduced** (24 of 24, and 12 of 12 with rounder ripples). **Its 0 of 18 for crisp Eat is not quite:** in my 18, two cuts raised the count, by under 1%. Say "a cut closes", not "never adds a centre".
- **Static.** Patches, not fizz: blocks of 45 to 56 cells give 2 to 4 spirals; one-cell static died in 6 of 6. Five checked seeds are in `places.js`.
- **Almost the same.** One cell changed is usually forgotten: Hodge 34 of 40, NLUKY 35, Tube 34, crisp Eat 28, ripples 23 of 24. The finder looks for one that matters; in Hodge it found a cell whose difference ran 1, 195, 743, 1,754, 2,991 cells over 200 generations. For ripples the better nudge is the **width of the cut**.
- **Copier** (four neighbours, odd or even): any drawing becomes four exact copies of itself after 16, 32, 64 steps. Two paces a second at most, for flashes.

## Must-haves

| Must | State |
|---|---|
| **Rule numbers live** (gate) | Done, ranges safe under random visits |
| Hodge, NLUKY, Eat, Tube by name | Done. **Every cell of 140 photographs of the 1991 program matches** (`captures.mjs`): all four rules, all seven files, its random screen |
| A rule change keeps the cells | Exact among the 1991 rules, and among ripples. Between the two kinds the pattern is translated; say so |
| Single step, randomise from a seed, live count | Done (`tick(1)`, `start`, `holds`) |
| Undo, links | Shared store. Undo restores the bed (32-bit copy); a link holds the story, 605 letters for the whole minute |
| Zoom | View only; the picture's work |

**The door:** exact at all ten doublings to 1,024 rows, equal to Pascal's odd numbers and to the Chaos Game's addresses (`door.mjs`).

## The graphics chip

- **Do not run one cell per grain.** At 1,824 by 1,026 the rule works (152 spirals; 20 cuts made 216) but ripples are 21 grains apart, 87 across the bed: stripes. Coarser static there gives 6 spirals with ripples just as fine. Keep 304 by 171 and let each grain read a smooth curve between cells: 6 grains a cell, ripples about 125 grains apart, 14 across.
- Memory: two fields, two copies, 32-bit: 0.83 MB; a twin doubles it. Work: 2 steps a frame, about 24 million cell reads with the crowd, near 0.2 ms [E, scaled from the Lenia timing in research/05].
- **32 bits are enough:** after 6,000 steps the same centres in the same places, 3 of 24,000 cells on the other side of firing. Add the crowd box by box, not by running sums (`excitable32.js`). Whole-number rules are exact. Different chips may round differently, so a flock seen through a link may drift apart; spirals should not [inferred].
- Flashes: a cell under spirals fires 0.6 times a second. At the paces in `places.js`, 99 cells in 100 stay under 1.4 a second in every 1991 rule tested. That counts cells, not rendered frames.

## What could fail

- **Stripes.** Fourteen moving ripples may still be too many for photosensitive viewers. Test on rendered frames; the remedy is low contrast or a closer view.
- **Crowding.** Swimmers that meet destroy each other: 24 put down became 3 to 6. In a crowd the halves of a cut are often squeezed out, so the opening begins with one.
- **Wrapping shows:** a swimmer leaves one side and enters at the other. Without it, half-swimmers cling to the edge.
- It is a sliver with a wake, not an animal. Whether people feel for it is untested; so is whether they cut it unprompted.
- Ripples run 21% slower than theory on our grid; quote no speeds.

## Decisions: the picture, step 1 (30 December)

- **Where:** `app/toy.html`, `app/src/worlds/toy/`, `app/tests/toy/`. The still is `worlds/toy/stills/still_1.png`; its settings are in `stills.js`. Remake it with `tests/toy/still.mjs`.
- **The rule is untouched.** Each cell carries two extra things that the rule never reads: the pigment of whichever neighbour woke it, and the sand that waking threw up. That sand settles slowly and slides where it stands too steep. So a ripple is a small dune: steep in front, thinning out behind to bare bed.
- **Colour belongs to a ripple, not to a height.** Each separate ripple at the start has one pigment, so colours mostly meet where ripples collide. This, with bare sand between ripples, is the answer to zebra stripes. Chalk on every crest was tried and looked like icing.
- **A closer view, a few ripples across and not fourteen,** taken early (880 steps), while the gaps are still uneven.
- **Beyond the rule:** slow swells vary the height of ripples from place to place. That is dressing, not mathematics.
- **Not done:** frame time, motion, the seam where the bed wraps, slower machines, the swimmer's own still.

## Decisions: motion, step 2 (30 December)

- **See it:** `app/toy.html?play` plays the twenty seconds in a loop. The scene is `scenes.js`; frames come from `tests/toy/film.mjs`.
- **The scene:** one long dune crosses bare sand. At 4 seconds a finger is drawn straight across it. A stub comes out of the furrow, opens into a horseshoe and becomes two curls that go on turning. A cut among crowded spirals was tried first: the rule makes new curls there too, but they stay small and nobody would notice them.
- **Pace:** 40 steps a second, so a curl goes round once in about five seconds. The bed can go faster (`PACE`); this was chosen from still frames and wants a person's eye.
- **Sand:** waking calls for sand, which is heaped at a fixed rate, so the front face has one slope and a sharp crest. Grains are carried forward with it and slide back as it settles.
- **Grains:** each has one fixed threshold and one fixed shade. Where two grains meet inside a pixel, the pixel shows some of each; without that, slow gliding made pixels jump.
- **Bare sand between the arms is clean,** as the art director asked: no strays, no dark specks.
- **Very close, grains are beads** with real gaps, or the bed looks like leather.
- **After about 15 seconds the bed repeats** every turn. The film must cut, or the visitor must touch it, before then.

## Decisions: the minute, the touch and the bench, steps 3 and 4 (30 December)

- **See it:** `app/toy.html`. It opens with a stand-in host (`host.js`), to be thrown away; `world.js` keeps to `engine/HOST.md`. It takes only `gpu.device`, `format` and `context`, and frees what it made itself, so it does not use `gpu.scope()` yet.
- **The minute:** a ridge of sand wakes and sends out one long wave; a finger cuts it, twice; curls crowd the bed; a flat hand sweeps it bare; one creature swims by, is cut, and both halves swim on. Three such minutes, other places and pigments, then round again. The sweep hides a change to a second bed that runs under the creature's two numbers: the words say two numbers changed.
- **Two new starts,** `ridge` and `handful`: heaps half awake and half tired, so a wave can only run one way round and both ends curl.
- **The model decides, the chip draws.** The 64-bit model runs beside the chip, at a quarter to one millisecond a step, and puts the chip's two numbers right every 600 steps. Words, sound, counts and links come from the model.
- **The four 1991 rules run on the processor** and tell the chip how high to heap each cell. The heights are ours, not 1991's colours.
- **Undo** keeps the last 20 beds on the chip, sand and all. Older ones, and links, are run again from the start, quickly, in view.
- **Almost the same** rewinds to before the last cut and runs both, the second one cell to the right. Usually one cell makes almost no difference, and the words say so. Whatever is drawn after that is drawn in both. A link carries only the visitor's own cut.
- **Swimmers from the ripples** turn the numbers slowly (2,400 steps), because turned at once everything dies.
- **Shimmer.** Working the light out once a grain did not change the measure; the twinkle is grains gliding by less than a pixel. Mixing half of the last picture in, found again under the moving camera, did.
- **What gives way on a slower machine:** pixels only, to 80, 64, then 50% each way. Never the rule or the number of cells. Not tried on a slower machine.
- **After a lost chip** the bed comes back exact, but its pigments are dealt out afresh and undo steps are run again.

## Decisions: the pass before the board

- Three heaps are ridges now, one of each pigment, so vermilion, ultramarine and chalk-gold curls meet in one place. The places were searched for on the processor (seeds 1 to 139): the first wave must be free where it is cut, and at 18 to 24 s one view must hold curls of all three with no pigment under a quarter. The camera sits there, lower than elsewhere, from 17.5 s until the hand sweeps at 25 s.
- The creature is cut 1.8 s after the bed changes. A second swims 60 cells behind it, passes between the halves and is in the middle for "Your turn".
- The furrow is shallower and wider and fills in about twice as fast. Its walls are never steep enough to go black.
- On a face steeper than any ripple the grains are laid on the face from the side. Eat, Tube and NLUKY stand about a quarter lower than before.
- The rule's name and its numbers do not scroll above 1100 wide; the rest scrolls, with an arrow at the cut edge.
- Sand and pigments are read back once a second and put back after a lost chip, so at most a second of their movement is lost.
- Under the rules of 1991 the sand carries its grains a third as far (4, not 13): that, more than steepness, was what drew them out into bristles.
- Whole page after this pass, alone, 2560 wide: 6.6 ms (one bed), 8.6 (both running, 20 s), 7.1 (creature), 8.1 (side by side).

## Decisions: after round 1 of the board (31 December)

- **The minute keeps its spirals.** One bed throughout. "Your turn" from 17 to 32.4 s, over three colours; then a second cut, a low journey to another meeting place and the widest view at 61 s. No sweep. For whoever stays: a second minute like it, then the square mazes of NLUKY.
- **Swimmers are a choice under More, not a show.** I made a show of them in three pigments and took it out: up close they were blocks with their bowed side hidden. By name they arrive as a grown flock of four (320 steps run first), from starts 1, 3 or 8: there each of 24 cuts from nose to tail made two; flocks of six managed 21 of 40 when cut straight across the picture. The words say how to cut, and "both halves have grown whole" only once there is one more.
- **Almost the same is one bed with brass** on every cell that differs. The second bed runs on the processor only. The camera draws back, ripples run at twice their pace. Side by side is gone: nobody could tell the two apart. Nothing is said until it has healed or 20 s have passed; then every 20 s the share of sand not at rest that differs, with the figure before. It does not say whether the patch is spreading: it once said "no longer spreading" over a patch that then grew.
- **No jumps.** Whenever a bed changes all at once, the old one is held on the chip and the picture goes from it to the new one in 0.9 s, sand sinking and growing. Between two places (start again, a link, bringing a bed back) it goes dark for 0.35 s.
- **A named rule brings a start on which it lives,** as one step to undo. A number changed by hand keeps the cells. If everything stops, the page says so and offers a fresh start, which tries the visitor's own numbers first and gives the named rule if they die.
- **Words follow events:** "a ring runs out" only when one is found around the pinch; nothing is said to die.
- **No long stops.** At most 6 ms of catching up a frame. Undo beds: 20 on the chip, 40 more read back to memory, and one every 600 steps, thinned to 24. A press while a story is being run again stops it there; Undo goes back to the whole. Copy link runs nothing.
- **Sharpness comes back** after 6 s of quick frames; if that fails, the next try waits twice as long, up to 2 minutes.
- **Hidden or quiet:** the sound falls away and its clock stops; it comes back over about a second.
- **After a lost chip** kept beds are still good: their cells are in memory, and their sand too if it had been read back; otherwise it is heaped again from the cells.
- **Tests test the page they lie beside** (`app/tests/toy/page.mjs`); `PAGE=` names another copy, `FAULT=` plants one of `faults.mjs`. `planted.mjs` runs them all. `rules.mjs` holds the page's own rules against the photographs of the 1991 program.
- **More** is a panel at the right, 340 wide, or a slip from the foot on a phone, under 45 in 100 of the height: six small pictures, numbers, starts, time, yours. The camera moves so that what it looks at stands in the middle of what is left free. Undo stands at the foot too. `panel.mjs` presses all of it.

### Words (31 December)
- Every word a visitor can read or hear is in `words.js`; the editor's list is `worlds/toy/WORDS.md`. `panel.mjs` measures that each label and sentence fits.
- **More rules** lists the 1991 files and settings by their old names, apart from the six pictures.
- What the page says of the five numbers was measured on the processor, a straight wave with the other numbers at the opening's values:

| Number | Values | Width, cells | Speed, cells a step |
|---|---|---|---|
| wave width *a* | .65 / .75 / .95 | 6 / 8 / 13 | .127 / .133 / .143 |
| threshold *b* | .02 / .06 / .10 | 10 / 8 / 5 | .157 / .133 / .110 |
| delay *e* | .015 / .02 / .04 | 8 / 8 / 6 | .150 / .133 / .093 |

  A swimmer covers 74 / 54 / 35 cells at crowding 2.5 / 3 / 3.5, and 25 / 41 / 74 / 112 / 202 at range 12 / 15 / 18 / 22 / 26. Range does nothing at crowding 0 (read in the code).
- While one number is in use, another that slides under a resting pointer does not take over the help. On the phone it did, and `panel.mjs` failed until this was mended.
- On a phone the caption and the panel stand above the buttons' real height, since "Stop comparing" and Undo make a second row. `panel.mjs` tries every number of buttons, and at first did so without showing them: the planted fault `foot_covers` found that out.
- Hodge with its increment turned from 5 to 2 (one seed): the curls break up into irregular patches within some 40 to 200 steps, and a cell comes back to 0 about every 19 steps instead of 9.

### Round 1: what each reviewer said must change
| Who | What | State |
|---|---|---|
| Passer-by 1 | Second half empties; "Your turn" too late | Done: spirals stay, asked at 17 s |
| Passer-by 2 | Almost the same says "nothing" | Done: brass patch |
| Art director 1 | Ending empty and still | Done: ends on the widest view; not by a crowd of swimmers |
| Art director 2 | The new bed jumps in | Done: held and faded; `guard.mjs`, jump |
| Art director 3 | The creature does not look alive | Partly: grown, bowed, three pigments, but smaller in the picture than asked; no longer in the show |
| Art director 4 | Words and picture disagree | Done: those lines are gone |
| Referee 1 | Eat kills the bed | Done: each name has a start on which it lives; `claims.mjs` |
| Referee 2 | "Almost no difference" unsound | Done: figures and times only |
| Referee 3 | "Everything would die" | Done: never said |
| Referee 4 | A ring that is not there | Done: said when found |
| Referee 5 | "sharp" backwards | Done: "slow" |
| Referee 6 | "alone" while two swim | Done: line gone |
| Referee 7 | "1 cells" | Done |
| Engineer 1 | Page stops | Done: 6 ms a frame; `guard.mjs`, long |
| Engineer 2 | Stays soft | Done |
| Engineer 3 | Hiss in a hidden tab | Done; not tried in a really hidden tab |
| Engineer 4 (lead) | Undo after a lost chip; 1.7 MB left | Done |
| Engineer 5 (lead) | Tests miss faults; load from the live page | Done: `planted.mjs`, `PAGE=` |

## The storm and the push (31 December, for the board's third round)

In `app/` since 31 December, 17:38. Numbers are from the 64-bit model unless it says otherwise. Every suite of `tests/toy` passed on these files; after `explain.js` was given its field `first`, late in the day, only the suites that use it, `touch` and the live minute ran again; and the first minute at 2560x1440 had no late frame in 3,690. All 69 planted faults have been caught by a check that names them; most of those that need a browser ran before the last two mends (what is said after a cut, and the fade when a rule is chosen).

**The first minute.** One long wave alone, cut in the middle: two spirals. Four more cuts. "Your turn.", some 6 seconds, while the bed goes faster. Then all the sand is pushed at once, at .34: 0.3% still moves, and the 8 pieces left grow into 16 spirals where there were 10 (22 at one of three frame rates tried). A second push at .7 ends them all. When the sand has recovered, one clean wave crosses. Then the mazes of 1991, and the small waves last.

**The push** raises u by the same amount in every cell, 1 at most, and touches nothing else. Nothing is wiped. The event is `{do:'push', s}`.

| Push | Still in the end, of 30 (three beds, ten moments) |
|---|---|
| .3, .32, .34 | 0 |
| .35 | 3 |
| .36 | 15 |
| .38, .4, .7 | 30 |
| 1 | Not a fair trial: a cell at exactly 1 sticks there. Never offered |

- The referee ran a model of their own in C and reports the same limits: 48 trials a strength, never still up to .34, always still from .38 to .97.
- The 32-bit model gave the same number of spirals as the 64-bit one in all 21 comparisons, from .3 to .7, on the beds of the earlier show; and in this one after both pushes (`truth.mjs`, storm). The chip was read back 330 steps after a push: 12 spirals at .3 and 28 at .34, as many as the 64-bit model, and at .7 no cell above .1 (`chip.mjs`).
- A wave sent too early after the push breaks into new spirals. The referee: 60 steps after all is still, 5 of 144 broke; after 90, none of 144. The suite asks for 90.
- "All the waves have stopped. Press anywhere ..." waits until v is .05 or less everywhere, 6 to 7 seconds in the suite. After that a press gave a whole ring in 3 of 3 places, on three beds. Said as soon as all is still, only 0 or 1 of 3 (planted fault `calm_early`).

**Choosing a rule** keeps the cells, as in 1991. All 30 changes between the six named rules were run, one bed each, 8 seconds after the start: 23 go on moving and 7 stop. Where everything stops, the page lays that rule's own start and says "Everything stopped under this rule, so a new pattern has started."; one Undo goes back past both. The sentence came for exactly these seven (`truth.mjs`, stops), where the model by itself also stops:

| From | To | Still after, in steps (looked at every 100) |
|---|---|---|
| Spirals | Eat | 100 |
| Swimmers | Eat | 200 |
| NLUKY | Eat | 500 |
| Tube | Eat | 600 |
| Hodge | Swimmers | 100 |
| Eat | Swimmers | 100 |
| Tube | Swimmers | 100 | 

Another bed, or another moment, may decide differently; the page goes by what the sand does, not by this list.

 Spirals to Swimmers is turned up over 960 steps, because switched at once nothing survives.

**Starts.** Each rule offers only those that go on living under it, and no two that are the same (`SUITS` in `model/begin.js`; the suite runs every one).

**Colour.** The storm is red until the push at .34. What survives grows back in three pigments: pieces within 40 cells of each other are one family and one colour, and the family nearest the eye is red. With one colour for each piece, one ring came out in three colours. The clean wave is cream, the small waves blue. The active cells of each small heap change pigment in place once, at 35.4 s; the rest of the colour comes with the sand they lift.

**The heart.** One caption, at the strong push only, in the science writer's words. The science writer read passages of each source, not the whole papers; I have read none of them.

| Part of the caption | Source |
|---|---|
| Turning waves of electricity | Luther and others, "Low-energy control of electrical turbulence in the heart", *Nature* 475 (2011) 235, PMC3153959. In human hearts: the review "Rotors and the Dynamics of Cardiac Fibrillation", PMC3650644 |
| Dangerous | Max Planck Society, "Maelstroms in the heart", 2018, mpg.de/11953915: ventricular fibrillation is life-threatening |
| A strong shock can stop them | Dosdall and others, "Mechanisms of Defibrillation", *Annual Review of Biomedical Engineering* 12 (2010), PMC3984906 |

"Some" and "can" must stay: shocks also fail, and how they work is not fully understood. The page never says that the sand is a model of the heart, or that a push works as a shock does. At the light push the captions speak only of the sand, because no source says that a weak shock brings the same waves back.

**Why these four cuts.** After the first storm the survivors stood in two straight rows, at even distances. The rows are the lines about which the first cut is symmetrical. Of 200 sets of four later cuts, each with 26 moments and 4 strengths of the push, 139 pushes were kept: 5 to 10 pieces, at least two off the rows, one alone near the eye that turns into spirals, and more spirals in the end than before. Eight were tried again 3 and 6 steps earlier and later and drawn; the one chosen gave 10 to 16 each time.

**The mazes** open 350 steps old, on the stretch with the fewest loose scraps in 40 starts. **The small waves** open 480 steps old and the part lasts 20 s. Younger, a small wave stands on two legs like a table. Older, it is a slab: the rule makes it so, and the lead has accepted that.

**What is said after a cut.** Until 31 December the page said "You cut a wave. Watch what the two ends do." as soon as five raised, moving cells were taken. Along the edge of a wave that was untrue: the sand closed again within about a second. Now the bed without the stroke runs beside it, as after a press, and 60 steps after the finger is lifted (about 1.6 seconds) the loose ends are counted on both. More ends than without the stroke: the sentence comes. As many, and none near the stroke: "That did not cut the wave. Drag all the way across it." Otherwise nothing. 524 strokes on the processor, desktop and phone: said 397 times and 108 times, never untrue; 233 strokes went right across a wave and none of them was told that it had not cut.

**A rule chosen by name** is faded in over 0.9 s like every other sudden change. In the first version of this set the heights and colours changed in one frame (`guard.mjs`, jump).

### After the board, no code yet

1. Press twice, with the wait as a number. The explorer's model gives two lasting spirals only between 192 and 216 steps for a second press 8 cells away, and between 234 and 276 for one 20 cells away. I have not repeated it.
2. "Try a tiny change" for a push: a little weaker, a little later.
3. One cell changed by a press, when close and paused.
4. The width of the cut.
5. Joined edges.
6. A push only under the hand.
7. Two style rules let the buttons at the foot wrap on a phone (`.mp-foot` for narrow windows, and `.mp.slim .mp-foot`). The second decides; take the first one's wrapping out, if the checks at all widths still pass.
8. Two remarks of the engineer's, for the editor: "Swimmers" and "small waves" are two names for one thing, and "the shifted one" could be "the one with the moved cut".
9. Swimmers chosen by name over running waves: the rule is turned up over about 22 seconds and nothing says so. The line exists ("The pattern will change slowly.") and is said when crowding is changed by hand; it should be said here too.


## Set 4 (31 December, in scratch; app_toy3 is the frozen set 3)

Asked for by round 3 (referee, rival and explorer PASS). Everything below was measured on the processor unless it says "seen".

- **Sentences go with the sand.** `replies.js` holds all replies. Whatever changes the sand clears the sentence before it; only pausing and the end of a story run again leave it. 42 actions against all standing sentences (`truth.mjs`, stale).
- **No count in rough sand.** After a push every broken edge has two loose ends: up to 180 "spirals" were counted in beds that later held 14. No number, in the panel or in a sentence, for 400 steps after a push and 160 after a start or a change of rule. After that it may still fall by one or two when spirals really meet.
- **"Cut a wave"** plays the show's opening: start "long", seed 1, block 20; one cut of width 18 from (66, 60) to (66, 110) at step 250. "Make the cut slightly to one side" keeps its old bed.
- **Two halves stay in the picture** while the page speaks of two, in "Show me" and after a visitor's own cut (1280 and 390, with and without the panel).
- **The maze act** lasts 17 s instead of 30. The maze closes a gap in 4 to 8 steps, half a second at its usual pace, so the bed slows to 1.4 steps a second round the cut. The gap stays open for 2.6 s.
- **Eat looks ahead.** A copy runs on the processor, 4 ms a frame. If everything would stop, the new start comes within .6 s and the page says so. Said 18 times in the test, each time truly.
- **Hodge** runs its first 96 steps at four times the pace. Seen: still a blue tangle after 4 s. Left as it is by the lead's decision.
- **Slow changes are announced** when they take more than 3 s.
- **"Small waves"** replaces "Swimmers" on the page; links and code keep the old name.
- **The ring in two colours at 45 s is no fault:** five remnants of the push grew, met and joined, each in its own colour.
- **The card pictures** dated from before the sand had one colour per rule. `thumbs.mjs` now takes each from the rule's own start; run it again whenever the look changes.

For the set after: one cell by hand (paused and close, under the 1991 rules); "Stop all waves" is missing for some seconds after Undo (reported by the explorer, not yet looked at); new openings for Hodge, Eat, NLUKY and Tube; pushing only where the finger is, and pressing twice (wishes).

Also for the set after, from the 1991 screen's builder (reported, compared there with 20 pictures of the real program): with Wrap off the edge must not be copied in `step91` (the page never uses Wrap off); Eat's cell in state 255 looks up a value behind the table, 32 in one visit. Decision: the first is taken; the second becomes a setting of the grid that only the 1991 screen uses, so that saved Eat links go on showing the same pattern.

Art director, round 3, into set 4: a press colours only the sand it raises; "Your wave died out" only when nothing of that colour stands any more, otherwise "A wave was passing here ..."; at least two small waves in the picture wherever the page speaks of them, whole and clear of panel and sentence; the first 450 steps of the small waves are run beforehand, one a frame (56 dark frames before, 5 now, on the processor). For the set after: 47 to 64 s is thin; the eye is too close at 101 s.

### For the set after set 4: list of 31 December, 22:05 (passer-by round 3: PASS; notes from the lead)

1. **First: the sentence after a cut must come from what the cut did.** Reported by the passer-by, not yet reproduced: a cut into the first wave at about 2.5 s heals and leaves a small red piece, yet the page says "You cut a wave. Watch what the two ends do." Three cases to tell apart: two ends stay; closed again with a piece left that grows; closed with nothing left. Test cuts at 1, 2, 3 and 5 s, at both sizes, against the 64-bit model, with planted faults.
2. Sentences after a press come sooner. Measured in the page: "Your wave died out" 8.5 and 9.3 s after the press, "Your press changed the waves" 6.9 and 7.3 s.
3. The panel's opening nearer to "The rule says nothing about spirals, but they appear whenever a wave is broken". Whether "whenever" is true is for the referee's figures to decide; item 1 already gives a reported case against it. With the writer and the editor.
4. Plainer words for "crowding", "from front to back", "This rule from the 1991 program", "All the sand has rested", "Swimmers", "NLUKY". The 1991 names may stay where they are named as 1991 names.
5. The show: 47 to 64 s thin; the slabs too close at about 101 s; almost black at 95 s, to be looked at.
6. On the phone the lower spiral half of "Cut a wave" lies under the buttons: the eye a little higher, if it costs nothing.
7. Still open from before: one cell by hand; "Stop all waves" missing some seconds after Undo; new openings of Hodge, Eat, NLUKY and Tube; the 1991 corrections.

To keep: the push that leaves crumbs which grow into new spirals (the passer-by's best thing).

8. LIFE chosen by name can leave a nearly empty bed: a few blinkers, 16 to 41 changing cells of 51,984. The claims suite caught it on set 4 (LIFE after RUG, 20 cells). Replayed on the processor at four slightly different moments of the click: set 3 thin at 2 of 4, set 4 at 3 of 4 (at the fourth everything stopped and a new pattern came). From fresh patterns of seven rules at 3, 6, 9, 12 and 15 s: 1 of 35 thin in set 4, 0 of 35 in set 3. So it is not new, and depends on the moment. The sentence "Everything stopped" would be false there, because blinkers go on: decided by the lead: no new sentence, but a new start. **Second on this list, after the cut sentence.** Choosing a rule by name gives a bed on which it lives: if few cells change after the first steps, sow fresh at once, before an empty bed has been seen; Undo must still bring back what was there. Until then set 4 goes in with this one failed check, which stays strict. The counts are too few to say that set 4 is worse than set 3.

9. After a choice of Small waves by name most front-to-back cuts heal (from the show's opening 1 of 20 tries left two; after "Watch the small waves travel" 20 of 20). Since set 4 the page asks for a cut only after "Watch" and at the end of the show. Still open, from the editor: "If you cut a small wave from front to back, both halves can survive." also comes after a cut in the bed chosen by name. "Can" is true, but 1 in 20 is little. It belongs to item 1: the sentence comes from what the cut did.

"Your turn. Try to cut a small wave from front to back." (end of the show, 14 to 19.4 s), measured on the bed after the show's own cut, every wave at its middle and two cells to each side, how many of 15 tries leave two, by seconds after the sentence appears: 0 s 4, 1 s 9, 2 s 11, 3 s 14, 4 s 14, 5 s 15, 6 s 15, 9 s 11, 12.5 s 4. It stays; a second or two later would be better.

10. From the engineer (round 3: PASS, nothing must change; review_board/toy_r3/engineer.md; reported there, not yet repeated here): a link to five minutes of small waves takes 43.8 s to catch up, and its sentence goes after 5 s, so 39 s stand unexplained. The sentence must stay, with how far it has got, until the page has caught up.

Set 4 went into app/ on 1 January 2027 at 00:38 (live, alone, 2560x1440, 100 s: 6,000 pictures, 0 late, 0 left out; darkness before the small waves 200 ms).

11. Undo beside "Show me" (`explain.undo`, app/src/engine/HOST.md): off for this world. To be switched on here once a test shows, for all twelve "Show me", that Undo also brings back the speed, the pause, the sentence and the second copy of the sand. With it `own()`, `store.memory()` and the `bottom` of `inset`. World 1's next set changes shared files (engine explain.js and host.js, worlds.js, ui/words.js, ui/paper.css): compare again before the next install.

To item 1, a lead, not yet the passer-by's case itself. Measured on the show's opening wave with the page's own cut (6 cells wide), at 1, 2, 2.5, 3 and 5 s; loose ends after 60, 400 and 1,000 steps: right through 2/2/2 every time; front half 0/0/0; front three quarters 1/0/0 (at 5 s 2/0/0); back half 2/2/2. So a cut that does not go right through can show ends at first and then close. If the page speaks by what it sees at 60 steps, it speaks too early (inferred; to be checked in the page). A small piece left over that grows has not been reproduced. The writer found the same with cuts 4 and 18 cells wide, 15 of each kind (reported).

To item 1: **reproduced** on the processor with the page's own stage. 80 cuts right across the first wave (1, 2, 2.5, 3, 5 s; 1280 and 390; both directions; finger taking 0, .15, .5, 1 s). 72: within 2 s the long wave is whole again, and a piece of 23 to 51 cells is left behind, which holds both loose ends and grows (after 10 s the second wave, which comes from it, has at least 1,367 cells in all 72). 8, all at 390 and at 1 or 2 s: closed, nothing left; in 2 of these the page still said "You cut a wave. Watch what the two ends do." Counting loose ends cannot tell the first case from a wave that stays open: there are two in both. What tells them apart is the number of separate pieces and where the ends sit. No cut of the first wave stayed open. Cuts of later waves and spirals not yet measured.

Set 5 is being built in the scratch copy work8 (from app/ with set 4). Taken in: explain.js d1c04adf. "The sand is flat again" is true: from 50.2 s to the new wave at 52.6 s no cell is raised, and under the sentence (53.2 to 59.2 s) only that wave is.

Does a cut wave ever stay open? Only for a while. Whether one piece of raised sand still goes right round the bed, and what carries the two ends, on the show's opening wave cut at 2.5 s: 6 cells wide, whole again by 20 steps; 10 wide by 40; 18 wide by 80; the ends are then on a piece that comes loose by 120 steps and grows. The show's own cut, 18 wide and 50 long: open at 160 steps (4 s at the visitor's pace), whole at 240. The writer found the same with other cuts (reported). Tried and taken back: a visitor's cut 10 wide instead of 6. An earlier count of mine called such cuts open because it took a closed wave with the piece still attached for an open one. So "You cut a wave. Watch what the two ends do." is right only for a long gap, while it is open; the usual line is that the wave closed and a small piece was left.

After the install of set 4: the real page opened at 1280 and 390, as a whole and as toy.html, set 4 served, console clean. The live test does find planted late pictures: run alone, exactly the six planted ones, one a second.

12. At 1280 the strip of worlds lies over the first line of the panel ("Choose a rule") when both are shown. Seen once in the whole page (worlds/progress/tmp_toy_in4/1280.jpg); not in toy.html, which has no strip.
13. The 1991 screen changes model/rules1991.js (Eat's value behind the table, no copying of the edge without wrapping) and one line of world.js, and adds x1991/. Taken into work8. With it "Pause", "Speed" and "Close" stand twice on index.html: tests there must not look for a button by its word alone.

## Set 5 (1 January 2027, in the scratch copy work8; not installed)

- **What a cut did** is judged in `cuts.js`, which draws nothing. Long wave: the bed is compared with an uncut copy of the same age. "Watch what the two ends do" only if there is a real gap, or if both ends have held on beside another wave; "a small piece was left behind" only after the piece has been larger at two looks running. This comes 2 to 3 seconds after the stroke. Small waves: the two halves are followed every four steps. A piece that vanishes from under 12 cells has died, a larger one has joined the other; less than a quarter of the wave at the cut is a shaving, and gets "That did not cut the wave".
  Found on the way: nearly all small waves that end as one do so because one half dwindles, not because the halves meet again.
- **A rule chosen by name.** Flat sand (no raised cell): a new pattern at once, and "The sand was flat, so a new pattern has started." After a push in the last 1,000 steps, or where no spirals, small waves or changing cells were there, a copy of the old bed is run on under its old rule; only if that lives is the new rule said to have stopped anything. Until it is known, nothing is said.
- **LIFE and the other 1991 rules:** a copy looks 800 steps ahead; if fewer than 400 cells change in a step (no fresh start of any rule goes under 900 in the 800 steps measured), a fresh start comes without a word. One Undo brings the old bed back. This happens often: 22 of 38 changes to LIFE tried.
- **"Stop all waves"** is offered once two spirals have turned for two seconds (before: six loose ends).
- **"Cut a wave"** has the show's line on the sand. **"Make the cut slightly to one side"** now uses the same clean wave: 8 s after the cut about half of the pattern is different, where the crowded bed gave 1 %.
- **A long link** keeps its sentence, with a running percentage, until the page has caught up; it is read aloud once.
- **The panel** ends below the strip of worlds (at least 74 px from the top). The cause was the height of this world's panel, not the engine.
- **Among many small waves** the eye can follow the wrong one (found by the check on a bed of some 18 waves: 13 of 68 "Both halves have survived" were false). What is said must now also agree with a copy of the bed without the cut: one wave more, as many, or one fewer. Otherwise nothing is said. The cuts tried by the test fall a little differently in each run, because part of the page's work is measured by the clock. In four runs of about 150 cuts through small waves, 18 to 21 stayed without a word, and none of those had left two.
- **Small waves chosen over fewer than three waves** (and fewer than six loose ends): a fresh start, "There were too few waves for this rule, so a new pattern has started." One long wave would otherwise be one plate of 740 cells after 6 s and 517 after 12. Nothing is said if a push in the last 1,000 steps is the cause.
- **The show from 46 to 55 s** (the passer-by left there): after the strong push the bed runs faster from 46.4 s on, so that it has recovered at 48.8 s. Then two waves, blue from the left and red from the right, each with tired sand behind it so that it runs one way only; they touch at about 51 s and are gone by 52.6 s. The flat sand with their faint print stays 1.4 s, and the mazes begin at 54.6 s instead of 64.1. A wave that runs to the left is the event `wave` with x from 304 on; old links do not hold such a number and open as before.
- **No bare second:** `truth.mjs`, part `bare`, looks through the whole show at 1280 and 390, ten times a second: raised, changing sand in the picture, with no gap above one second, except the pause after the meeting (up to 2.8 s with the dark change of scene).
- **"Cut a wave"** and the shifted cut begin 72 steps before the cut: 2 s after the press instead of more than 8.
- **The maze** is the same bed from the same step, seen at another place: beside the largest clean spiral, about 281,28. The cut lies next to it.

Checks changed after a failure in set 5: the small-wave bed "by name" is now made from the show at 22 s, because at 1 s it is sown afresh; a second one, made by typing the number, was added; a count of halves is only taken where no other wave is near, at the cut or at any moment until the sentence (one run failed on "Only one of the two", with 58 cells counted for the half that had died. A repeat on the same bed showed why: a neighbour of some 58 cells came by while the half shrank from 7 cells to 4 and was gone, so the sentence was right. The failed cut itself was not recorded step by step); up to a fifth of the cuts may stay without a word; three comparisons of beds leave out the border, which keeps old values; the "flat" moment of the show is now 48.5 s. In `touch.mjs`, two sentences that set 4 said at those moments are no longer the expected ones: after the first cut the page may also say that a small piece was left, but only if the sand holds a second, smaller wave that is at least 1.3 times as large three seconds later; and "Small waves" chosen over one long wave must now give a fresh start with at least three waves. In the part `storm` of `truth.mjs`, the time from the last spiral gone to the next waves is now counted with the show's real speed (0.5 s; the spirals are gone 183 steps after the push, at 48.3 s), and the rest of 90 steps that set 4 asked for in between is no longer asked; and two unbroken waves are expected where set 4 had one. The part `flat` found a real fault: the page looked for a recent push only after the fresh start had emptied the record, and so still gave "too few waves" as the reason after a push. It now looks first. `claims.mjs` looked for the number by its old name, crowding, and stopped; it now looks for "holding back", and for the sentences that are used today when a pattern ends. Two checks in `truth.mjs` missed the fault planted for them and were mended: one had looked up the lesson's sentence itself instead of taking what the page said, the other had no bed with three waves and few loose ends. `acts.mjs` counted the spoken word of "Cut a wave" as something done to the bed, and looked at the maze along the line of the old cut; it now leaves the word out and follows the cut itself. Then every browser test and planted fault still to come was read against set 5, and the doubtful ones tried on the processor:

- `acts.mjs`, maze: the old line of the cut would have passed without looking at the cut (36 of 40 cells there are in movement anyway). Now the band that the cut took must be bare when it is done (under 10 in 100 in movement) and alive again 20 steps later (over 40 in 100; 0 and 48 on the processor). New fault `act_maze`.
- `acts.mjs`, small waves: the second nearest wave must be in the picture, not only the nearest. The fault `act_far` changed a line that the page no longer uses there; it now changes the one that it does use.
- `live.mjs`: the three shows now take 91.6 s, so after 100 s the first is on again, and the check "has reached the small waves" would have failed. It now asks that all three shows were seen.
- `joint.mjs`: after the first "Show me", the check "does something" could no longer fail. The story written down must now be another one after each press. New fault `show_deaf`.
- The fault `stale_words` was made good by a second place in the page that clears the sentence. It is now planted where the sentence is shown.
- After the install, the look at the page also asks for the sentence "There were too few waves for this rule".

Of the 123 planted faults, 71 need no browser; all 71 were caught on the files of set 5. Of the 52 that do, 12 have a check, a fault or a line of the page that is new or changed since set 4 and are planted before the install: `halves_early`, `stale_words`, `too_long`, `foot_covers`, `slip_early`, `act_late`, `act_stopped`, `act_same`, `act_far`, `act_maze`, `strip_over`, `show_deaf`. The other 40 follow after it. One of those, `act_link`, was last caught on the files of set 4 (1 January, 00:34). The other 39 were last caught on 31 December on the files of set 3 or a copy shortly before it. For 6 of these the line of the page changed between set 3 and set 4, so they go first: `words_swapped`, `all_at_once`, `act_view`, `paused_blind`, `paused_flat`, `rule_jump`.

The folder `x1991/` belongs to the builder of the 1991 screen and is left out of my installs from set 5 on: that screen flashes too fast and is being mended in `app/` by its own install. The `mode91.js` offered earlier for set 6 (sum 32301211af6a) is withdrawn.

One planted-fault run was thrown away, because its check was failing without a fault.
- **Tried and taken back:** letting the colours mix where two waves join, by a chance choice of the neighbour whose colour a cell takes. In the pictures from 42.5 to 46 s the line between the colours stays as hard as before. It is not cheap.

## No flashing (1 January 2027)

**What was wrong, counted on set 4.** Share of the places of the bed with more than two, and more than three, flashes in the worst second. A flash: light up and down again by a tenth of full brightness at the same place. Counted with `app/tests/toy/flash.mjs`, a processor copy of the sand and of the picture's light driven by the page's own stage.

| Rule | speed 1 | speed 2 | speed 4 | step key held, 11 a second | 30 a second |
|---|---|---|---|---|---|
| Ripples | 0 / 0 | 0 / 0 | 0.5 / 0 | 0 / 0 | 0 / 0 |
| Swimmers | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Hodge | 1.8 / 0.1 | 22.9 / 2.9 | 100 / 100 | 3.8 / 0.2 | 99.9 / 97 |
| Eat | 17.8 / 3.1 | 34.7 / 7.8 | 48.5 / 10.2 | 0.8 / 0 | 22.9 / 4.6 |
| NLUKY | 4.2 / 0.6 | 20.9 / 6.2 | 99.3 / 44.2 | 1.5 / 0 | 79.2 / 17.4 |
| Tube | 2.6 / 0.3 | 15.8 / 2.5 | 96.3 / 16.1 | 17 / 3.2 | 100 / 100 |
| CORRECT | 3.6 / 0.3 | 31.4 / 5.6 | 100 / 99 | 18.4 / 1 | 100 / 98 |
| DETAILS | 2.7 / 0.2 | 29.2 / 4.8 | 100 / 99.6 | 14.3 / 0.9 | 100 / 98.8 |
| RUG | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0.1 / 0 |
| WOVEN | 7.9 / 1.4 | 43 / 10.2 | 100 / 90.3 | 12.1 / 0.9 | 99.9 / 78 |
| Eat, crisp | 8.6 / 1.2 | 36.1 / 23.8 | 99.9 / 99.2 | 15 / 1.2 | 98.6 / 87.5 |
| Copier | 0.7 / 0 | 7.9 / 0.6 | 32.7 / 8.7 | 46.4 / 14.1 | 97.9 / 91.8 |
| LIFE | 19.3 / 7 | 25.8 / 14 | 25.8 / 14.6 | 22.1 / 7.2 | 50.3 / 39.2 |
| BRAIN | 17.9 / 6.5 | 22.7 / 9.6 | 31.7 / 15.4 | 12.7 / 2.1 | 45.3 / 28.6 |
| STICKS | 1.9 / 0.5 | 6.3 / 3.5 | 7.4 / 5.8 | 0.8 / 0.2 | 11.6 / 7.3 |
| RAINZHA | 4.9 / 0.8 | 21.6 / 5.8 | 99.3 / 42.9 | 1.4 / 0.1 | 74.4 / 18.2 |
| FADERS | 2.8 / 0.5 | 11.3 / 1.8 | 46.1 / 11.1 | 1 / 0 | 38 / 8 |
| SQUARES | 11.4 / 2.3 | 48.1 / 18.1 | 99.7 / 36.8 | 45.7 / 17.8 | 100 / 100 |
| OCTAGONS | 5.8 / 0.5 | 37.1 / 7 | 98.2 / 26.2 | 35.9 / 11.3 | 100 / 100 |
| JAZZ | 5.3 / 0.5 | 35.1 / 6.9 | 98.4 / 29.5 | 37.3 / 10.8 | 100 / 100 |

Three ways besides speed: "0" held, 69 / 27; undo and redo held in turn, 64 / 5; a saved Hodge state while it catches up, 100 / 99.

**Mend in `app/` (on set 4, 1 January 06:14:35).** At least .4 s between two generations of a whole-number rule by every way a visitor has; one change of the whole picture every .6 s; a key held down counts once; a saved state is not shown while it is run again. Typed rules were not counted before that install; afterwards hard ones were found at up to 18.8 / 2.0 there.

**Why two generations to a flash is too simple a sum (measured).** At one generation a second, 5 to 14 places in 100 turn light and dark twice within a single generation (Life 5, Hodge 6, Squares 11, Copier 14). In 84 to 100 of 100 such places the sand itself goes only one way, or stays: it is the slope turning to the lamp and the shadows of neighbours passing over.

**Set 5.** The sand of a whole-number rule rises and sinks at about a fifth of its former speed, so what is quick changes little; each rule has its own pace and its quickest one; numbers that nobody counted go at 2.5 a second, unless a cell needs many generations for one round (28 such rules counted, worst 0.7 in 100). All of it is in `src/worlds/toy/model/manner.js`. Limit: no more than 1 place in 100 over two in the worst second. In LIFE, BRAIN and STICKS single cells may stand steeper, or they lose their colour. Eat ends at its usual 40 a second: at 60 its bands thin out to scattered grains. Where a rule is at its top speed the panel says so beside Faster. A single step uses quicker sand, which goes on for .8 s. "Soon" means 20 seconds at the pace of the bed; what takes longer has its own sentence. Changes of the whole picture come at least .8 s apart: at .6 rule buttons pressed in turn without end still reached 2.4 in 100. A new start that the page makes by itself counts as such a change too; without that the same test still reached 1.0. The show keeps its paces and its sand (worst second 1.9 / 0.1, in the mazes).

**Chip against processor copy**, flashes in 3 s, chip / copy. Set 4, Hodge at speed 4, 104 places: 11.0 / 11.6 (one place differed by 9.5). Set 5, 336 places: Hodge 2.7 / 2.9, Life 0.7 / 0.9, Eat 1.3 / 1.6.

**Typed rules, random sample.** 300 rules, 574 runs (speed 4, and One step held 30 a second), all five families, hard corners weighted in: none over 1 in 100. Worst over two .66 (Hodge 17, 19), worst over three .05 (Tube 65, 4, 4, 1). It is a sample, not a proof. A rule not in the table gets its pace from how many generations a cell needs for one round, not from a list.

**Saturated red (WCAG 2.2: R/(R+G+B) of .8 or more on one side, and more than .2 apart in CIE 1976).** The live cells do meet it: vermilion is .84 by itself and up to .97 in shadow; its darker mate oxblood up to .94 in shadow; no other pigment reaches .8. Vermilion and bare sand are at most .206 apart, so it only just counts. Counted beside light, from .19 on: 0 in the 300 typed rules. On set 4 it reached 17 in 100 (NLUKY, step key held).

**Chip, places over two / over three in the worst second,** set 5, speed 4, 336 places, chip and copy: Hodge .6 / 0 and .6 / 0, Life 0 / 0 and .3 / 0, Eat 0 / 0 and 0 / 0.

**The planted faults for this.** `flash_sand`, `flash_pace`, `flash_typed`, `flash_step`, `flash_link`: 5 of 5 caught on the final files. `flash_typed` was missed at first for two reasons of its own: it broke a line that the cap after it made good, and its rule name held a comma, at which the list of checks was cut, so that no check ran. A run without any check now ends with code 2. With the cap taken away, three of seven typed rules go over (worst 69.8 in 100).

**An earlier count, on the files of set 5 as they were before the second round of mends below** (120 runs: every named rule at speeds 1, 2, 4 and with One step held, 11 typed ones, and the other keys and ways): 120 within the limit. Worst over two: the whole bed pushed 1.0, which is right at the limit, then a saved Ripples state .7, Hodge .6. Worst over three: the whole bed pushed .2. Saturated red: 0 over two in all 120.

**Left out of the count:** glints, grains carried sideways, a finger's furrows, blur and softening in time, and numbers turned up and down by hand. The lamp is taken at its brightest everywhere. The window is a quarter of the bed.

### Second round, 1 January: blocks, the camera and the panel

**What the first count could not see.** It sat on fixed places of the bed, so a moving camera was invisible to it. It lasted 6 seconds. And it averaged the pigments before the tone curve, which made the light 5 to 6 % too high. The average is now taken of the linear light, dot by dot. All processor counts above this heading were made the old way.

**The count now (`app/tests/toy/blocks.mjs`, `blocks.test.mjs`).** The page's picture at 1280 by 720 through the page's own camera, in places of 6.7 px, in means of 13 px and in means over 1 degree (40 px). Standing picture: joint count at most 2 in any second, and the largest joined patch with three or more flashes in the same second at most 1 %, for places and for 13 px means. Moving camera (the lead's decision, BUILD.md 136): joint count at most 2, the 1 degree patch at most 1 %, and at most 25 % of any window a third by a third; the 13 px patch is reported beside them. A run lasts 30 seconds at least, and until the largest patch has not grown for 15 seconds.

**Where the copy and the chip differ.** For camera movement they agree (23.6 and 23.5 %). In the light of the mazes the copy is too strict (6.2 %, the chip 0 and .02 %). So the show is judged on the chip.

**Mends in `app/`, all on set 4:**

| Minute | What | Before | After |
|---|---|---|---|
| 09:33:03 | No jolt of the camera at a push; Push switched off, with a sentence, under rules with crowding | | push button 10 of 10 in the browser |
| 09:55:31 | The show is black while the mazes are run ahead (it was 3 % light) | red 4.69 % | red 0, light .02 %, joint at most 1 |
| 10:18:14 | The picture slides slowly beside the panel, and waits until the panel has come to rest | 23.5 % | 0 in 8 of 8 cases |
| 10:35:40 | The panel itself: a press within .3 s of the last one that counted does nothing, nor does a key held down (`engine/hold.js`) | joint 3 to 6 | joint at most 2, patch 0, in 6 of 6 cases |

**In set 5.** One rule for the camera (`glide()` in `stage.js`): it never crosses the picture faster than 60 px a second, whatever moves it. A far place asked for by hand is reached through darkness, at most every 1.5 s. After a push the camera waits 1.5 s. A push has a ceiling on how rough it makes the sand (`ROUGH` in `sim.js`), and Push works under every rule again. The camera in the third scene of the show hardly moves.

**New planted faults:** `push_jolt`, `eye_chase`, `eye_cuts`.

### A hand that moves the picture (1 January, afternoon)

**What the count showed.** Before the mend, 7 of 8 movements by hand in `app/` were far over the limits. Light and dark heaps pass each place of the screen, and fine patterns do it at low speeds: Tube and JAZZ were over at 150 px a second, Ripples first at 350.

**In `app/` since 11:25:57: a stopgap.** The camera follows a hand at no more than 60 px a second, and far ways go through darkness. It is safe, but the sand slips away from under the finger. It is only there until set 5 is in. `tests/toy/panel.mjs` was changed with it: it now waits up to 9 s until the picture rests. Its limit of 14 cells is the same.

**In set 5: the band (`engine/band.js`).** The camera follows drags and pinches at once, and the sand stays under the finger. While the picture moves quickly, the light of every dot is kept within .048 of the picture's mean, so the whole span is less than a tenth, which is the least change that counts as a flash. Careful drags leave the picture as it is. Chases, panels and single presses of an arrow keep the 60 px a second.

- The band begins at 70 px a second for rules with whole numbers (whole at 130), and at 220 for the fields (whole at 360), because fine stripes flash at lower speeds.
- The mean is held from the beginning of a movement to its end. A mean that goes along wanders, and takes the whole band with it.
- Red keeps at most .78 of a dot's light. The counter calls red saturated from .8 on.
- **Changed after a red line of the new hand test (Ripples, light from .066 to .172).** Nearly black dots have no light to scale, so they stayed below the band. What is missing is now added as grey. Strong blue would have been cut off at the brightest the screen can do, and now goes towards grey instead.

**Blur or not: no blur.** Both were filmed. The lead and the art director chose the band alone: the spirals stay spirals under the fastest hand, while with blur JAZZ was only streaks.

**Colours in the band.** Yellow that loses light looks olive, and blue that gains light looks electric. So darkened yellow and cream go towards dark honey (bare sand stays as it is), and lightened blue loses some colour. Neither changes the light. In a first try the bare sand went the same way, and yellow spirals almost vanished into it. Accepted by the art director, who would have liked less peach on the way back.

**The way in and out.** Going in, the spread of light falls over about 6 pictures on JAZZ and 8 on Ripples. The largest single picture carries 26 and 14 % of it, so there is no step. Coming back it grows evenly over about half a second.

**New test** `tests/toy/hand.mjs` (10 checks) and planted faults `band_off`, `band_wanders`, `band_red`, `band_late`, `band_black`, `drag_slips`: 6 of 6 noticed.

**No more cuts through darkness for the hand (1 January, afternoon).** The engineer counted 13 darks in 20 s in `app/` with an arrow held or the wheel turned without a stop, and 8 with a pinch. All flash limits held. The lead's rule: a held key, a turning wheel and a pinch count as one press each, and one press may bring one dark at most. Set 5 had the same 13 for keys and wheel. Now the picture never goes dark for the hand. When a key or the wheel has run more than 65 px ahead, which is a little more than one press of an arrow, the picture hurries after it in the band, at 1500 px a second at most, the fastest drag that is counted. A second after the last notch it rests (.98 s at the longest). One notch alone goes at the calm 60 px a second and takes 1.27 s; to hurry it would flatten fine stripes at every notch. The test's limit of 1 s was therefore set to 1.5 s for this case only, after it had failed. A held arrow goes on by steps of a twentieth of the picture, a single press by a fifth. `app/` keeps its darks until set 5 is in.

**The test for it.** `ONLY=darks` in `truth.mjs`: every "Show me" goes dark once at most, the show leaves 5 s between two darks, held keys and the wheel bring none, and nothing hurries faster or longer than above. Faults `eye_dark`, `act_dark`, and in the browser `eye_cuts`, `eye_bare`. The processor count knows the band since today (`held()` in `blocks.mjs`).

**Push, before and after, on the chip (counted by the engineer, fresh Ripples, strength .7, every .6 s for 30 s, 51 pushes each).** Old `stage.js` a5ff01c32f3d: the camera jolts, fullest window 37.5 % (limit 25), 13 px patch 3.2 %, joint 1, 1 degree 0. `app/` now, 6b677bd94700: the camera stands still, window 0, patch 0, joint 1. So the mend was needed. My processor copy was too strict in size (12.8 % and joint 5) but right that the old one was over a limit.

**Typed rule 39 (Tube with 1, 2, 9, 1), One step held.** The processor copy filled 33.2 % of a window, the limit being 25. The chip gives 0, joint 0. The copy is too strict here as it is for the mazes, and the chip decides.

**Known weakness in set 5: a glider has no shape.** In LIFE and its kin, cells that touch stand as one heap. A glider set by hand on an empty bed can be seen to walk, as one small hill with a coloured top, but its five cells cannot be told apart. It was the same on set 4 (`worlds/progress/tmp_toy/glider_new.png`, `glider_old.png`).

**Set 6, first item, design only.** For the rules with few live cells, heaps narrow enough that touching cells stand as separate tops. Before anything is built: one still of the glider's four shapes and one of LIFE's usual opening, both with the narrower heaps, and the flash count on them, because steeper sand brings the flashing back.

### Drawing in the sand, close in (1 January, afternoon and evening)

**What was red.** In `app/` (set 4) drawing with a finger close in counted a 13 px patch of 12.13 % on Tube and 11.65 % on JAZZ; the limit is 1. The sand was smoothed and sprang up again under the hand.

**Strokes are written once** (`model/rub.js`). Where sand is swept again, the page remembers it from the log of what was done, so Undo, Redo and a link give the same bed: no cell differed on Tube, JAZZ, Hodge and NLUKY.

- Slow patterns (Ripples, Swimmers): sand swept twice within .5 s is cut again every .03 s, in at most 20 pieces.
- Fast patterns: a place where a cell changes .25 times a second or more, measured at the beginning of the stroke. It is a number and not a list of names. The swept place stays flat while the hand goes on and 1.2 s after it. Then each cell comes back in its own generation, the edges first, over about 3 s.
- Where a rule runs like a clock (Tube, JAZZ, Hodge, NLUKY), a cell comes back in the state its own clock would have reached.

**What did not work.** Waiting a fixed time before the sand comes back; cells in random states; smooth waves; a shifted clock; sand that grows in from the sides (way B, dropped by the lead); light held still under the hand.

**Counted on the real page, close in and at the normal distance.** Ten seconds of wiping and 15 s without a hand, on Tube, JAZZ and Hodge: joint at most 1, 1 degree at most .17, window at most 2.1, 13 px at most .06, red 0. Of the whole picture, 31 % beats together after the wipe on Tube and 31 % without it; on JAZZ 33 and 45, on Hodge 23 and 8. So Hodge beats a little more in step after a wide wipe. Accepted by the lead. Stills: `worlds/progress/tmp_toy/trace_strip.png`. The art director saw no fault; for set 6 he would like rounder ends and a less straight edge.

### Sentences that were not always true (1 January)

- **"Would soon have stopped", after choosing Eat.** Eat asks one random neighbour, so a generation without a change may be a pause and not the end. Now a bed counts as stopped only when no cell has a neighbour that could still eat it. The search ahead has 6 ms of each picture (4 before: the sentence came after 1.1 s once, and the limit is 1 s). The test allows 2 s only when the machine's load is above 8, and then says so.
- **A cut small wave.** While the sentence waited for the eye, the cut was judged again and could be called grown together. Now the first verdict is kept, and if it stops being true the page says nothing.
- **"Closed again" was said too early.** It was judged after 60 generations, and some cuts come apart later. Now it waits for 240. The sentence is new: "The wave is still in one piece. Drag all the way across it." Of 144 cuts, one still came apart later, at 646.

**The small waves are seen from 1.2 instead of .84**, so that they stay in the picture longer. They are smaller there. Stills: `small_waves_pair.png`.

### A hand that goes slowly to and fro (1 January, evening)

**What was red.** On the files frozen in the afternoon, left and right arrow by turns every half second in Ripples gave a 1 degree patch of 1.04 % (limit 1) in one of four runs, .69 to .87 in the others. With a drag at 100 px a second and a turn every half second it was 1.39. The light of the waves was held only from 220 px a second. That speed had been found with movement in one direction. When the hand turns back, one edge of a wave passes the same place again and again, and waves then flash as early as fine stripes do.

**Dropped pictures were not the cause.** The red seconds had all their 60 pictures, and the even-clock recording hardly changed when every third picture was left out.

**The mend** (`TURNED` in `stage.js`). For 1.2 s after every turn of the eye, sideways or in and out, the waves are held from 70 px a second on, whole at 130, as the fine patterns always are. Steady movement keeps its light. In the trial a drag at 60, 100, 130, 180 and 240 px a second and the arrows gave 0 in everything but one .02.

**Set 4 was clean there for another reason.** It has no held light. Its picture never slides faster than 60 px a second and goes dark for longer ways: 8 times in 12 s with the arrows by turns.

**Test and faults.** `ONLY=turns` in `truth.mjs`, 3 checks; `turn_open` and `turn_always`, both noticed.

**A test that was wrong.** "And a cut" in `seen.mjs` counted raised cells in a whole square. On a press while the bed is paused, all sand comes to rest at once (set 4 does the same), so cells outside the stroke rose as well. It now counts the swept cells alone, and every one must be flat at once.

**Small steps (later the same evening).** The engineer read the recordings again for a screen of 2560 x 1440, where a flash covers a smaller part of a larger page. One notch of the wheel in and out by turns, close in on Ripples, came to a window of 26.4 % (limit 25). One notch is so short that the eye goes it at its slow 60 px a second, and that movement was never told to the part that holds the light. Now it is, and for 1.2 s after a turn the light is held from 25 px a second, whole at 50 (`BACK`). A turn counts only when the movement before it is less than 1.2 s old.

**Slow notches in one direction.** On Tube the light came and went with them: with a notch every .8 s it changed 9 times in 8 s. Now light that is once held stays held until the notches or presses have stopped for 1.5 s (`STEPS`); a finger that drags is left out of this. Checks: `ONLY=turns`, 6 in all. Faults: `turn_steps`, `notch_pulse`, both noticed.

### Counted at the size of a large screen, close in (1 January, night; not installed yet)

**The sand under a finger sinks** (`SINK`, `SOFT` in `table.js`). On Tube, quick small strokes close in came to a window of 29.3 % (limit 25) and a 13 px patch of 2.39 % (limit 1) at 2560 x 1440, density 2. Stills picture by picture showed why: a hill under the finger vanished in one picture, and its shadow with it, or the shadow of the hill behind fell there at once. Now swept sand of the quick patterns sinks within a third of a second. Same start afterwards: 12.8 and .27. Ripples takes its stroke at once, as before.

**The light follows the speed of the eye close in** (`NEAR` and `broad` in `stage.js`). At a distance of .35 a grain is about 12 pixels of the large screen, close to the 13 of a patch that is counted. Left and right arrow by turns gave a window of 70.7 % there, and zooming in slowly 71.9 to 96.4 %. From distance .8 inwards the waves are held from 65 pixels a second, whole at 100; at 1.1 and farther as before (220 and 360). Within the first half second of a movement the speed is taken over the time that has passed.

**A quick start waits for the light** (`GATHER`). Arrows, + and -, and the wheel set off at once at 60 pixels a second and gather speed over .35 s as the light comes on. At the nearest view the picture goes 1125 pixels a second at most, from .6 on 1500. A drag stays under the finger and cannot wait.

**Without the held light it does not work.** With the new speeds and the light switched off, arrows by turns came to 88.2 % and a held arrow to 100 %.

**A count that misled.** The slow zoom looked clean in a probe and red in the count. Both gave the same number of notches, but on a screen of density 2 the count's notch reaches the page as half a notch (`deltaY` -50, not -100, read in the page). So the zoom was slower in the count, and slower was worse. The log now gives the number of notches really sent, and `NOTCH` chooses whole or half ones.

**The nearest view is .45 for every pattern (was .30).** Watched without a hand from .30, at true size, Ripples (window 81.8 %, 13 px 23.7 %), Tube (40.3, 3.36) and JAZZ (41.8, 6.06) were over the limits of 25 and 1. Sliding less, softer shading between beads, less light and a slower wave did not mend it in Ripples. Ripples at .45 is clean from three starts. What is lost: on a screen of 2560 x 1440 points a bead in the middle of the picture is 4.8 points wide, and was 7.2 (computed from the camera and the size of a grain). The last quarter of the way in gets slower and slower, so that a pinch does not stop dead. Checks: `ONLY=nearest`, 4; faults `nearest_none`, `nearest_show`, `nearest_rule`, `nearest_link`, `nearest_bump`.

**Does the wiped place beat in step? The limit was changed after a red.** Until now: Tube, NLUKY and LIFE at one moment, JAZZ at one moment (.166), limit .2. At eight moments, 120 to 540 generations after laying, the wiped place in JAZZ came to .103 to .236, so the check was red. My first explanation, the larger area of a wipe from .45, was wrong: it depends on the moment. JAZZ beats by itself (the same place without a wipe .391 to .423), the others do not (.056 at most). The lead decided: .2 for all, and only a pattern that beats more than .2 by itself is measured against its own place without a wipe, at most .7 of it, at all eight moments, both for the narrow wipe for which the limit was set and for the wide one from .45. Wiped places in Tube and NLUKY beat a little more than the same places without a wipe (Tube .086 against .056, NLUKY .128 against .023, wide wipe); LIFE does not react to the planted faults.

**How soft the edge of a stroke is was judged by eye, not measured.** Two probes for it failed: the first read the height aimed at and not the one shown, and the second disagreed with the picture. The limit of half a second was dropped with them. Ten pairs of stills were looked at instead. In Tube a small ridge still stands .5 s after the finger and is gone at .75 s.

**Checks:** `ONLY=near` in `truth.mjs`, 6. Faults `near_wide`, `quick_start`, `swift_late`, `sink_none`, `press_hard`, all five noticed.

## Set 5 opened again (2 January)

**Why.** Small waves, started from Ring and seen from .45, flashed while the page's camera followed the waves: window 42.2, 17.7 and 32.3 % in three runs, 13 px 4.55, .83 and 2.89 %. With the camera held still: 0, three times. The cause is the half-covered tail of a gold wave near the eye, in full lamplight. In the model of that tail nothing flashes up to 30 px a second, about .5 % at 45, 5 % at 60 and 14 % at 75. The calm pace of 60 px a second is measured at the middle of the picture; near the eye the ground goes up to 1.67 times as fast.

**The camera in Small waves.** Closer than 1.2 the page goes after no wave, and by itself it goes no closer than 1.2. When no wave is left in the lower three quarters of the picture, and at the earliest 20 s after the last touch, the eye draws back to 1.2 and follows again from there. On that way the ground near the eye goes at most 30 px a second, measured at three points of the lower edge. A touch stops it. Setting out only when the whole picture was empty left Ring without a wave for 23 s; now it is 8.3 s in the model. Moving towards the nearest wave on the way did not help, because it is about 120 cells off.

**A quarter of the light band close to a wave.** Ring from .45 came to 13 px 1.27 % at 4 s while the eye stood still. The places are single grains on the cream and blue front of the wave, where it crosses the lit middle of the picture: 29 of 20,736 places changed their light by a tenth at least six times within a second. A clean run of the same scene (.15 %) had 11 at the same place, so the scene sat near the limit and small differences between runs decided. Worked out on that recording, a share of .10 of the band gives .68 %, .20 gives .33 and .35 gives .06. A quarter now stays on in Small waves closer than .9, fading out to 1.2, and in Spirals closer than .6, fading out to .9. Spirals has it because its start from Random patches held 10 such places. The cards and the demonstrations stand farther away than that, and the show is left out. Check `ONLY=grains` in `truth.mjs`, 5; faults `grains_none`, `grains_wide`, `grains_all`, `grains_jump`.

**The menu of starting patterns** is renewed the moment the pattern changes. Before, three quick actions could lay a start of the pattern before.

**Less motion, switched on while the show runs:** the show comes to a calm stop with Play offered.

**Random patches in Eat and NLUKY are smaller.** The menu laid patches of 38, 45 or 56 cells. Run on for 120 s of the page with 40 seeds each, the pattern came to rest, with no cell changing any more, this often:

| cells | 6 | 8 | 10 | 12 | 16 | 18 | 20 | 25 | 30 | 56 |
|---|---|---|---|---|---|---|---|---|---|---|
| Eat | 0 | 0 | 0 | 0 | 3 | | 8 | 18 | 17 | 37 |
| NLUKY | | 0 | | 0 | 0 | 0 | 0 | 5 | 3 | 22 |

So Eat now gets 8, 10 or 12 cells and NLUKY 12, 16 or 20. Random cells never came to rest in either (40 seeds, 120 s). `ONLY=alive` in `truth.mjs` runs six seeds of each through the page's own sizes; faults `alive_eat` and `alive_nluky`.

**Tube keeps two starts, Random cells and Random patches.** From Square, Diamond, Ring and One cell the whole sheet swings from brown to gold about every 1.8 s, and close in there is next to nothing else to see. They stay in the 1991 screen. An old link to one of them opens Random cells. The light is not held back, because the turn to gold shows the height.

