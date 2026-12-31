# The Referee: design draft 2, round 2 (30 December 2026)

Tags: **[V]** computed by me (float64, `tests/seeds/doors/`: `look1.py` to `look4.py`, `n_cut.py`, `n_drops2.py`); **[I]** inferred. "Look layout" means `look.js`: magnets on a unit circle, k 0.5, friction 0.2, softening squared 0.0625. "Round 1 layout" means ring 1.5, softening 0.3.

## Verdict

- **Criterion 2: PASS for the design stage.** Five worlds now carry a question the tool can answer. Attractors has only a list of features; add: "Which systems have a humped peak map, and do only those double their period?"
- **Criterion 3: FAIL.** The main cause is one mistake: **numbers I measured on one pendulum are printed as facts about another.** Three pendulum statements are false for the look layout. Two more, on spirals and rivers, are too wide, and the rivers one is partly my error. All are wording or parameter fixes; nothing structural.

## Round 1 findings

| # | Finding | Status | Note |
|---|---|---|---|
| 1 | "Heals" | **Partly** | Creatures correct. The spiral claim depends on the rule: new finding 3 |
| 2 | Lorenz peaks | **Fixed** | Rössler door is right as worded |
| 3 | "Fourfold" | **Fixed** | Measured live, never quoted |
| 4 | Fractal has a floor | **Not fixed for this pendulum** | New finding 1 |
| 5 | Forgeries nudge | **Partly** | Right nudge, weak number: new finding 4 |
| 6 | Julia "shatters" | **Fixed** | |
| 7 | Fern "whatever you do" | **Fixed** | "About 30 steps" is the median to agree within 0.001, same dice; say so in look closer |
| 8 | Fourth resting place | **Fixed in the look layout** | The centre is a peak; only the three magnet wells are resting places [V]. The rule is not in the design: any slider or added magnet can bring one back. Require a resting-place search on every change |
| 9 | Clock band | **Partly** | The network is scored, good. "They part near it" still needs a band (round 1: clock 17.8, middle 90% 14.1 to 20.1) |
| 10 | Small wording | **Partly** | Unstir and the pinch of dust fixed. "The map of every start" still needs "from rest" |

Doors: Julia, logistic, Rössler and mountain profile are right. For Sierpinski say "from a single cell, 'are your **two neighbours** odd or even'"; counting the cell itself draws something else. The two pendulum doors are wrong for this layout: finding 2.

## New findings

**1. BLOCKER. "With friction 0.2 it smooths out below about 1e-10 ... in 64-bit, the edge becomes a plain line" is false for the look layout.** [V]

Dimension of a cut across the boundary, by size of error (0 means a plain line):

| Layout, friction | 1e-4 | 1e-7 | 1e-10 | 1e-13 |
|---|---|---|---|---|
| Round 1 layout, 0.2 | 0.26 | 0.26 | **0.02** | 0.00 |
| **Look layout, 0.2** | 0.15 | 0.13 | **0.11** | **0.08** |
| Look layout, 0.4 | 0.10 | 0.04 | 0.004 | 0.00 |
| Look layout, 0.7 | 0.09 | 0.001 | 0.00 | 0.00 |

Halving the step does not change the 0.2 row by more than 0.006. It thins steadily but has not ended where 64-bit arithmetic does, so the visitor would never see the promised line.
**Wording:** "The fractal thins out as you go deeper. At friction 0.2 it outlasts this computer's arithmetic. Raise friction to 0.7 and by about 1e-8 the edge is a plain line." This also answers the explorer's question. Cite the two papers for the effect, not the number.

**2. MAJOR. Both pendulum doors carry the wrong numbers.** [V]
- **Hook.** "Strange attractor (exponent about 0.41)" was the round 1 layout at amplitude 8, frequency 2.5. In the look layout that drive gave 0 chaotic runs of 20. What works: **amplitude 12, frequency 4: exponent 0.71, 40 of 40 starts still chaotic after 8,000 periods**, half step 0.69 to 0.72. Avoid amplitude 9, frequency 3 (28 of 40 fell into a periodic state). **Wording:** "Swing the hook hard, twelve times as wide as the ring of magnets, and the same pendulum has a strange attractor (exponent about 0.7)."
- **Watersheds.** "Closer with friction" is false in between. The bob ends in its own watershed 42%, **22%**, 76%, 100%, 100% of the time at friction 0.2, 0.5, 1, 3, 10. **Wording:** "Turn friction up to 3 or more and the map of endings becomes the watersheds of the magnets' landscape."
- **Rule to add to section 7:** every pendulum number names its layout and is recomputed if the layout changes.

**3. MAJOR. "New spirals are born from its ends" is true of one kind of rule and not of a 1991 one.** [V]
- Barkley excitable medium with one spiral: a straight cut 4, 8 or 16 cells wide left 3 to 7 spiral tips in 24 of 24 trials, against 1 uncut. True there.
- The 1991 Eat rule (deterministic, 9 and 13 states), field already full of spirals: no new centres in 18 of 18 cuts. The count held or fell by up to 4%, and only 1 to 5% of cells differed afterwards. The field simply closes over. I did not test Hodge, NLUKY or Tube.
- **Fix:** name the opening rule, choose an excitable one with few, large spirals, and test the cut on it. Then "In this rule, a cut breeds spirals. In Eat, it closes" is itself a find for the explorer.

**4. MAJOR. "About 80% on nearly smooth ground, on rough ground 16%" misleads, and round 1 helped it to.** [V]
Six terrains of each kind, 60,000 drops, busiest 5% of cells:

| Ground | One drop left out | Entirely different rain |
|---|---|---|
| Nearly smooth | 86% (83 to 89) | 95% |
| Rough | **30% (16 to 46)** | 34% |

16% was the low end. On both grounds one missing drop does nearly as much as different rain. What changes is how much *any* rain can decide.
**Wording:** "Leave out one raindrop. On nearly smooth ground most of the channels move. On rough ground about a third do, because the hills decide the rest." Always show the different-rain comparison, and say it holds for this drop-by-drop model: smooth stream-power erosion barely responded in round 1.

**5. MAJOR. "Its colour is where the swing ends" is true of the bed but not of every grain, and the 99.5% rule fails as the bed is built.** [V]
- True in substance: each magnet sits in its own colour, and all 60,000 test drops had settled well before the map stops at 28 time units (latest catch 19.2).
- Grains take a *blended* colour between map cells. Within radius 2, 3.0% mix two magnets' pigments, and 0.8% mainly show the wrong magnet; within radius 3, 5.6% and 1.6%.
- The live bob agrees with the 32-bit map run **from its exact start** in 99.68% of drops, but with the **map cell under it** in only 97.8%. Section 7 demands 99.5%.
- **Fix:** compute one ending per grain, at the grain's own centre, and do not blend. Define the 99.5% test as "the bob against the grain it was dropped on, started from that grain's centre". Caption: "Let go from rest here, and this colour is where it stops."

## The look test, point by point [V]

| Question | Answer |
|---|---|
| Extra resting place? | None. Three wells near the magnets, three passes 0.14 from the centre, one peak at the centre |
| Is `PASS` right? | Safe, not exact. It gives -3.0245; the true pass is -2.9125. It errs towards declaring "caught" late |
| Is `caught` ever wrong? | 0 of 60,000 starts within radius 4 ended elsewhere. Median catch 9.4 time units |
| Will it survive the explorer's tools? | **No** [I]. `PASS` uses one pair of magnets and the map's colours use fixed lines (y = 0.2, x = 0). Both break once magnets move, repel or are added |
| Does the demo twin work? | Yes. It parts as planned at every frame rate tried. Of 200 such twins, 199 part and 198 end as planned |
| "3-pixel move: about 10%" | Right order, but it depends on camera and window. With this camera: 4.6% (radius 2) to 7.6% (radius 3) at 1440 lines; 8% to 13% at 720. **Wording:** state it as a distance: "a move of 0.016, a sixtieth of the ring's radius, changes the ending 8 to 13% of the time" |

**What `check_map.mjs` misses** (read, not run). Its method is sound for what it covers. But:
1. It cuts out the colour code, so it never tests a drawn colour or grain.
2. It starts both sides from map-cell centres, which hides the 2.2% disagreement a real drop meets.
3. It never runs the live bob, `caught` or the twin.
4. It samples only |x|, |y| < 3.2, though presses are accepted to radius 4.
5. Both sides share the same formula and fixed colour lines, so an error there passes.

## Limits
No GPU run. Eat "centres" are counted by phase winding on small loops, which may include tiny defects as well as visible spirals. One drop-erosion model. Cut dimensions sample 6,000 to 12,000 boundary intervals per scale.
