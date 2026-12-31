# Design review, round 3: THE EXPLORER

Read: draft 3, `MUSTS.md`, `prototypes/look2/` (code, five of six stills; not run live). **[M]** = computed by me: `tests/seeds/pendulum/r3_*`.

## Verdicts, design stage

- **Criterion 1: PASS.** Every world has beats to about 50 s or more, an event after 30 s, and a touch. World 1's stills bear it out.
- **Criterion 2: still PASS.** Of my 30 questions: 27 yes, 2 part, 1 no (round 2: 22, 3, 5). Attractors passes on parting times and the sine map, *not* on its printed question (D).

No blockers. Two majors, both text fixes, due before wave 2.

## Round 2 findings

| Finding | Status | Note |
|---|---|---|
| A. Fractal floor | **Fixed** | At friction 0.7, none of 60 cuts hid an edge at widths 1e-7 to 1e-10 **[M]**. The 64-bit picture is untimed, but has a fallback |
| B. Nudge in Mandelbrot | **Fixed** | |
| C. Attractors overloaded; Musts without waves | **Partly** | Trimmed, waves assigned; see D, E |
| 2, 4, 8. Map secrecy, measuring, zoom | **Fixed** | |
| 3. Look closer | **Partly** | Six fields still named only for the pendulum |

## New majors

**D. The Attractors question cannot be answered in its first release, and its hinted answer is wrong.**
"Which systems have a humped peak map, and do only those double their period?" needs several flows. The first release has one, Lorenz.

Lorenz also doubles. Lowering rho from 100.5 to 99.7 to 99.55, its peaks repeat every 3, 6, then 12 **[M, same at half the step]**. The door table's "Lorenz's do not" can be read as denying this.

*Fix.* Ask: "Lorenz is chaotic at 28. Can you find where it repeats, and catch it doubling?" Door: "At the classic setting, Lorenz's peaks make a sharp cusp instead."

**E. A Must that can always slip is not a Must.**
Outside world 1, any line "may slip without failing a gate". Wave 2 could pass without the logistic map. The lists also conflict:
- "Click to add a point" is on the cut line, yet "place a grain" is that world's *touch*.
- Keys 1 to 6 wait for wave 3, yet three worlds exist after wave 2.
- My shared Must, stamps that restore settings, is in neither file and not listed as slipped.

*Fix.* One gating line per world: Toy, live rule numbers; Attractors, logistic map and place a grain; Mandelbrot, exact c; Chaos Game, weights; Forgeries, leave out one raindrop. Move world choice to wave 2. Restore stamps or record the decision.

## Numbers in draft 3

| Printed | Check |
|---|---|
| 0.016 changes 8 to 13% | Agrees: 8.1% within radius 2, 13.4% within 3 **[M]** |
| Find the edge, 245 of 250 | Agrees with mine |
| Friction 0.2 and 0.7 | Agrees with both of us |
| Hook; watersheds; rivers; spiral cuts | Agree with the referee |
| World 1: caught "about 6 s" and "22 s" | **Differ.** The model catches at 7.0 and 16.4 s. Leaving the furrow at 15.0 s agrees **[M]** |

**Toy Universes' opening is not yet shown.** The 24 of 24 cuts began from one prepared spiral, not static. In that rule, one-cell static died in 6 of 6 runs. Blocks of 4 cells gave 13 to 18 spiral tips on a 160-cell field; blocks of 40 gave 1 or 2 in five runs and died in one **[M]**. "A few large spirals" needs coarse static and a checked seed. Mark the beat [T].

## Look test 2

Much better, with real fixed steps. Before it becomes the engine:
- Section 7 demands one step for bob and map. The bob uses 0.02, the map 0.04.
- The 33rd patch deletes the oldest, breaking "nothing the visitor started is ever taken away".
- The first touch starts a 6 s camera move, so a second press aims at moving ground. Move only between drops.

## Tests, not failures

Watching time; whether the guess is discovered; 64-bit picture speed; the regrowing creature.
