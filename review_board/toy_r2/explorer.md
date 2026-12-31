# Toy Universes, round 2: THE EXPLORER

**NOT YET.** The sand and the spirals are superb, and "Try a tiny change" is a real experiment. But whoever stays to ask "what if" soon meets things that wipe his pattern, do not show what he did, or say something untrue.

I have no round 1 report here, so there is no list of last time. Closed early at the coordinator's request, because the first minute, the 1991 openings and the captions are being replaced.

Tried on `app_toy2`, headless Chrome, 1280x720, four visits, about six minutes of page time. No page errors in three; the fourth was ended by a fault in my own script before it could say. "Model" means the page's own model files run in node, without the picture. Pictures and scripts: `/Volumes/SSD1/code/research/chaos/review_board/toy_r2/explorer_pics/`.

## The push: what a reader of the book will want

He knows the chapter: a small shock at the wrong moment sets a healthy heart fluttering, and a large one stops it. **The model already does both.** One button that always stops everything hides the better half.

**1. Choose how strong.** I added s to the raised value of every patch, once, on the storm of seed 48 (10 spiral ends), at three moments:

| Push | What is left 1,500 steps later |
|---|---|
| up to 0.28 | 10 ends, as before |
| 0.30 | 8 to 10 |
| **0.32** | **28 to 46 ends: the storm is far worse** |
| 0.35 | 0 to 4 |
| 0.45 and more | still |

A coarser run on seed 35 agrees at its ends: 0.2 changes nothing, 0.4 stops it. (An exact 1 left movement without any spiral ends, at 5 moments of 5 on both seeds. See that the button does not do this.) *Ask:* three strengths, or hold to push harder, with the middle one left in. The page then says how many spirals there were and how many there are now.

**2. Choose when.** One press on empty sand makes a ring, which runs out and ends still. A second press beside the first makes, for a short time only, two spiral ends that never stop:

| Second press | Too early | Two lasting spirals | Too late |
|---|---|---|---|
| 8 cells away | to 186 steps | **192 to 216 steps** (4.8 to 5.4 s) | from 222 |
| 20 cells away | to 228 | **234 to 276** (5.9 to 6.9 s) | from 282 |

This is the finest experiment in this world, and it needs no new control: press, wait, press. Nobody will find it alone. *Ask:* a ready-made "press twice" with the wait shown as a number, and "a little later" beside it.

**3. Choose where.** Push only the sand under the finger, or half the picture, and compare with a push on all of it. (Not tried.)

**4. Compare.** "Try a tiny change" should work on a push as it does on a cut: a little weaker, a little later.

**5. Undo must bring the storm back,** so that the same storm can be pushed again. That makes it an experiment and not a show.

Six weak pushes in a row (0.05 or 0.1, every 60 to 250 steps) did nothing in the model, so do not promise that small ones add up.

## What must change now

**1. Choosing a rule wipes the pattern.** In 1991 the new rule took over the running cells, and that was the discovery: four unrelated rules, the same scrolls. Here a card or a name from the menu always lays a new start (Hodge to NLUKY, and Hodge to WOVEN, compared cell by cell while paused). Only typed numbers keep the cells; those do, exactly. In the model all seven changes of rule I tried on running cells were still moving after 200 steps, so nothing forces it. *Ask:* a choice of rule keeps the cells; "New pattern" is there for the rest. This is in MUSTS.md.

**2. While paused, what you add is not shown.** Life, paused, on empty sand: a press took the cells from 0 to 6 and the picture stayed bare. After three more presses it was still bare; mounds appeared only after steps. (`life_paused.jpg`; one visit, and a cut had gone through the same place. My repeat was still in the queue when the round was closed.)

**3. You can cut, but not draw.** A drag always clears, and in the 1991 rules a press lays a blob (6 cells in Life). So no glider, no single cell where I want it, and I cannot flip one cell and watch: does it spread, or heal? The model has the event (`flip`), but no control reaches it (source). In the model, one flipped cell healed within 20 steps in Hodge, NLUKY and Brian's Brain, and had spread to 38 cells after 300 steps in Tube. That difference between the rules is worth showing. *Ask:* when close and paused, a press changes one cell.

**4. "Start with" offers things that do not happen.** Under every 1991 rule "One long wave" and "A few short waves" are the same random screen as "Random (1991)", cell for cell, and "Swimmers" is one cell (model; the last two also seen under Hodge, `start_menu_hodge.jpg`). "One cell" is a dead end in Hodge, NLUKY, Life and Brian's Brain. *Ask:* offer only what suits the rule in use.

**5. The count is wrong as soon as crowding leaves 0.** At crowding 0.2 the picture is full of large spirals and the panel says "4 small waves" (`crowding_02.jpg`). In the model the spiral ends are 10 at crowding 0 and still 10 at 0.2. The word follows the number, not the sand.

**6. The 1991 rules do not show themselves.** Five to nine seconds after choosing, Hodge, NLUKY, Eat and Tube are low lumps in three colours, seen from near the ground (`rules_1991_after_5s.jpg`). The 1991 captures of Hodge at 60 s and Tube at 50 s are full of plain scrolls, because there colour is the state of a cell. Here colour is only the place, so the waves inside a scroll have height alone. Hodge at four times the speed did show scrolls after 6 s, but faintly (`start_menu_hodge.jpg`, middle). New openings are coming; I would add a look from above and a colouring by state.

## The words, as a visitor

Most are now plain and good. Still odd:
- "Deterministic 0", "MaxEat 9", "Jazz 0": a yes or no should be a switch, "Eaten by any neighbour".
- CORRECT, RUG, WOVEN, STICKS in capitals say nothing. A small picture each, or "Rug (1991)".
- "Small wave" and "Swimmers" are two names for one thing. Keep swimmers.
- "There was no wave there. Drag across a raised part to cut it." is wrong in Life, where nothing is a wave.
- "Nothing directs these spirals. Each patch of sand only reacts to its neighbours." is the best line on the page. Keep it.

## Good, keep

- The first cut curling into two. A tiny change: gold spreading from the cut, then "After 20 seconds, 11% of the pattern is different."
- Typed numbers act on the running pattern, with a sentence on what each does. One step moves exactly one. Undo after a rule brought back the very same cells.
- All four rules by name; Life, Brian's Brain and the files of 1991.

## Wishes

- The visitor's cut has one width. How small a piece still grows back needs a brush size.
- Edges joined or not, as in 1991.
- Say that the wheel brings you nearer: no button or word does.
- The untouched page says the same five lines again in its second minute (62 s on).

## Not checked

The third show with the mazes; Hodge, NLUKY, Eat and Tube left to run long and seen from far; a paused press or cut in the spirals and in Hodge; how many steps Undo goes back (my count failed); whether a link brings back the same pattern; sound; speed and late frames; phone and touch; other sizes; reduced motion; the builder's suites; everything planned for the new version.
