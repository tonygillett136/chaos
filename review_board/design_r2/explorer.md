# Design review, round 2: THE EXPLORER

Reviewed: `design/DESIGN.md` draft 2; `prototypes/look/look.js`, `check_map.mjs` and the three stills; the pendulum parts of the round 1 referee and engineer reviews. I judged the look test from stills and code, not live.

**[M]** = I computed it. Scripts and outputs are in `tests/seeds/pendulum/`.

## 1. Verdicts for the design stage

| Criterion | Verdict | Why |
|---|---|---|
| **2. A real question per world, answered with the tool** | **PASS** | Every world now has at least one, and 22 of my 30 questions have an answer (3 before). Findings A to C still need fixing before the worlds they affect are built |
| **1. The first 60 seconds of every world, believable** | **FAIL, narrowly** | Worlds 1 and 2 are scripted to 60 s and 40 s, and I believe them. Attractors is scripted to 30 s. Mandelbrot has one beat (0 s), the Chaos Game two (0 and 10 s), Forgeries two (0 and 3 s). I cannot say what a stranger sees at 30 s in those three |

**To pass criterion 1:** half a page. Give Mandelbrot, Chaos Game and Forgeries beats to 60 s, with one event after 30 s in each. Say what the pendulum offers a visitor who arrives after the map is complete (finding 2 below).

**Tests, not failures** (only building or people can settle them): whether strangers stay 60 s; whether they touch the sand unprompted; whether the ghost hand is understood; whether explorers find Find the edge; whether the attractor's dust belongs with the bed; whether pigment patches read as "where I let go"; frame time with everything running.

## 2. My round 1 findings

| # | Finding | Status | What remains |
|---|---|---|---|
| 1 | Nudge undefined and usually does nothing | **Fixed** for worlds 1, 2, 3, 5 and 6 | It breaks its own definition in Mandelbrot: finding B |
| 2 | The ground gives away the answer | **Partly** | The first drops now come before the map: good. But the whole map lands unasked from 30 s, and the look test invites touch only at 80 s, on a finished mandala. Fix: the full map is a finale. It slumps back to bare sand when a hand arrives, leaving the visitor's own patches. `M` brings it back |
| 3 | Look closer is a caption | **Partly** | It is now a bench with a limit of six fields. The six are chosen only for the pendulum. The other worlds list wishes, not fields. My round 1 table gives a starting set |
| 4 | Nothing can be compared or measured | **Partly** | Hold is in, everywhere. Measuring exists in worlds 1 and 3. Forgeries and Toy Universes have no measuring strip |
| 5 | Work can be destroyed | **Fixed** | |
| 6 | 1991 instruments vanished | **Fixed on paper** | All Must lines accepted. No wave is assigned to them: finding C |
| 7 | Doors are a poor map | **Fixed** | Strip and keys 1 to 6. Still to write down: what each door carries, and whether it runs both ways |
| 8 | Precision, zoom and links | **Partly** | Precision is measured live, and bob and map share a method: fixed. Zoom is now contradictory: finding A |

## 3. The thirty questions again

Counting the adopted specification and the accepted Must lines as part of the draft. "Yes" means the design provides the control, not that it works.

| World | Yes | Part | No | Still missing |
|---|---|---|---|---|
| Pendulum | 5 | 0 | 0 | Nothing. All five are in the specification |
| Attractors | 2 | 2 | 1 | Learner's butterfly laid over the true one (part). Zoom into the period-3 window (part). A second one-humped map, such as a sine, with a measuring cursor (no) |
| Mandelbrot | 5 | 0 | 0 | Nothing from my list |
| Chaos Game | 5 | 0 | 0 | Nothing from my list |
| Forgeries | 1 | 1 | 3 | Measured roughness of the ground; the same number before and after rain; a ruler for the coast. "Move one hill" is partly met by the raindrop |
| Toy Universes | 4 | 0 | 1 | A count strip: is anything conserved, does it cycle? |
| **Total** | **22** | **3** | **5** | Round 1: 3, 12, 15 |

Forgeries is the weak world. It has one excellent question (leave out one raindrop) and nothing to measure with. One strip showing spectrum slope, before and after rain, would answer two of the three.

## 4. New findings

### A. MAJOR. "It smooths out below about 1e-10" is not true of the pendulum on the screen, and nobody has costed looking
The number comes from the referee's layout (magnets at 1.5, softening 0.3). The look test has magnets at 1 and softening 0.25. I laid short cuts across 60 points on its boundaries and counted those with more than one edge **[M, 300 samples a cut]**. Every such cut above a width of 1e-12 also showed all three colours, apart from one at 1e-11 and friction 0.1 and two at 1e-11 and friction 0.3.

| Cut width | Friction 0.1 | 0.2 (the draft) | 0.3 |
|---|---|---|---|
| 1e-6 | 50 of 60 | 49 | 39 |
| 1e-8 | 48 | 41 | 19 |
| 1e-10 | 48 | **39** | 7 |
| 1e-11 | 46 | **29** | 6 |

At friction 0.2 an explorer who zooms to 1e-10 will still find hidden colours about two times in three. The claim then looks false. The effect is real, and it moves with friction, which is a better discovery than the one advertised.

It also needs a 64-bit picture. The GPU has no 64-bit numbers, section 8 does not budget for it, and my specification, adopted by reference, stops at a width of 0.0001.

**Fix.** Write: "the edge smooths out at a depth that depends on friction". Suggest friction 0.3, where it is reached by about 1e-10. Give the deep view a coarse, progressive 64-bit image from CPU workers, labelled, and time it in a browser before promising it. Until then the limit is 0.0001. The sentence must be re-measured whenever the layout changes.

### B. MAJOR. "In every world, almost the same thing again" has no meaning yet in Mandelbrot
Section 3 says a nudge changes *state*, and a changed parameter is "change the rule". Moving c changes a parameter. So world 4's answer, "it bends, until you cross the edge", is by the draft's own definition not a nudge. A reader of Gleick will catch it.

**Fix.** One sentence: "a nudge moves the thing you placed: a bob, a grain, a cut, a raindrop, a point on the map". In Mandelbrot that is the marker. Show two markers, two orbits, two Julia sets side by side, and let Find the edge report the distance to the boundary. In "look closer", say that here the point placed is the rule itself.

### C. MAJOR. The Attractors world is six exhibits behind six fields
It now holds Lorenz, Rössler, Hénon, the logistic map with pulse and cobweb, the learning network, and Unstir, plus the ends of three doors. "Any parameter" and "six editable fields at most" cannot both hold without a system chooser, which the draft does not mention. It is also in wave 2, next to Toy Universes. More widely, my table has 24 lines marked Must, all "accepted", none given a wave. That is how they get dropped quietly.

**Fix.** Wave 2 Attractors: Lorenz, and the logistic map with pulse and cobweb. Hénon, Rössler, the learner and Unstir later, by name. Fields belong to the chosen system. Add a wave number to every Must line.

No blockers.

## 5. Softening 0.25: do my numbers hold?

**The rules hold. The printed numbers must change.** Keep 0.25: it is better than my 0.2.

The look test also turns the magnets by 90 degrees, which matters in a wide window. Both columns use its orientation, friction 0.2, and the same 4-unit-high flat view **[M]**.

| Quantity | Softening 0.2 | **0.25** |
|---|---|---|
| 40, 10, 3, 1 pixel nudge changes the magnet | 44, 24, 12, 5.6% | **39, 20, 9, 4.2%** |
| Share at 0.1, 0.01, 0.001, 0.0001 | 41.7, 13.7, 2.4, 0.37% | **37.4, 10.5, 1.8, 0.24%** |
| Gain from each ten times better aim | 3.0, 5.7, 6.6 | **3.6, 5.7, 7.7** |
| Capture, median and 90% (model time) | 6.6, 9.8 | **7.3, 10.4** |
| Median parting time at 0.01, 0.001, 0.0001 | 6.9, 8.6, 10.2 | **7.6, 9.3, 11.0** |
| Friction 0.20 to 0.21 recolours | 21% | **18%** |
| Map step 0.04 against a bob step of 0.0065 | 1.0% disagree | **0.2%** |
| Halving a 0.02 step, window 0.0001 wide | 12.5% change | **3.2%** |
| 20,000 drops that stopped over no magnet | 0 | **0** |

- **"About 10% at 3 pixels"** in section 3 still stands (9%).
- **Bob and floor.** The 99.5% rule would fail at 0.2 with the look test's steps. It passes at 0.25.
- **Speed.** The look test plays 1.55 model units a second, not 1. Median capture is then about 4.7 s, and ten times better aim buys about 1.1 s, not 1.5. I accept 1.55. The bench must say which clock it prints.
- **The referee's fourth resting place** (0.3% of drops at the centre) belongs to his layout. Here the centre is not a resting place. Moving magnets outward or raising the pull can create one, so "settled on no magnet" must stay.
- **Find the edge** works at 0.25. From 250 random starts the median answer was 0.028, about 10 pixels. The quick doubling search was within 10% of a fine search in all but 4. But 5 found no edge within 0.5, so "it always pays" should read "almost always", and "smallest" should read "smallest found".
- **Re-measure** after any change to softening, pull, friction, magnet positions or view: this table, finding A, and the energy test for capture.

## 6. Draft 2 and the look test against the adopted specification

| Point | Conflict | Resolve as |
|---|---|---|
| Time step | The look test's map uses 0.04; its bob uses a step tied to the *frame time*. The same drop can differ between runs, so links and replay cannot work | Fixed step for both, as section 7 already says. Do not carry this code into the engine |
| Demo pairs | Section 3 says they are found by Find the edge. The code tries up to 4,000 starts and keeps a pair that parts late | Keep the choice. "Look closer" says: "we chose this start because the pair stays together for a long time" |
| Strip | Draft: nothing over the picture. Specification: 72 px over a dimmed edge, picture not resized | Mine; resizing the picture is worse |
| Patches | Radius 0.8 and three drops, against my 0.35 and eight | Theirs. It looks right |
| Ring of 64 | Furrows are about 0.17 wide. Sixty-four would plough up the map | The ring leaves coloured dots and no furrows |
| Nudge size | The demo nudge is 0.0055, far narrower than a furrow, so the two starts look like one | The loupe is essential, not optional |
| "Lights", "dimmed" | Nothing emits light now | Caught: the patch blooms. Old trails: slump |
| Magnets | Attracting magnets are drawn as peaks. A repeller has no form yet, and height already means length of path | Give magnets their own objects. A repeller must differ in shape, not only colour |
| Six moving thumbnails | "Always moving", but only one world lives at a time | Short recordings, and "look closer" says so |

## 7. What must still not be lost

1. The stranger's patches making the explorer's map. The still of two furrows parting between two patches is the best image in the project.
2. Find the edge, printing its size.
3. "Leave out one raindrop."
4. Hold, in every world, from the first build.
