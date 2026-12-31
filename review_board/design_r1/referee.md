# The Referee: design draft 1, round 1 (30 December 2026)

Tags: **[V]** computed by me for this review (scripts in `tests/seeds/doors/`, float64); **[S]** sourced; **[I]** my inference.

## (a) Verdict

- **Criterion 3 (every statement true as worded, including nudges and all seven doors): FAIL.** Two doors are true as worded, four need rewording and one is false. The three-answer scheme misdescribes two worlds (Toy Universes, the Chaos Game) and omits two (Mandelbrot, Forgeries). The printed "fourfold" does not reproduce.
- **Criterion 2 (a real explorer's question per world, answerable with the tool and not from the book): FAIL as written, easily fixed.** The design never states the questions. It implies one for the pendulum (precision) and one for attractors (forecast horizon). The other four worlds have features, not questions. Section (d) gives one tested question per world.

Nothing here kills the design. Several corrections are better than the claims they replace.

## (b) Findings, worst first

**1. BLOCKER. "It heals (spirals and creatures repair themselves)" is false for spirals, and false for Lenia beyond small wounds.** [V, `n_heal.py`]
- Spirals (Barkley excitable medium, one settled spiral with 1 tip; a disc erased at 8 random places; tips counted 30 time units later). Radius 10 cells: 6 of 8 ended with 3 tips. Radius 20: 7 of 8 had 3 or 5. Radius 35: all 8 had 3 to 7. The undisturbed run kept 1. **Cutting a spiral usually breeds more spirals.** One model and one parameter set; the original's cyclic automata were not tested.
- Lenia Orbium (published pattern, R = 13), 60 bites per size:

| Bite radius (cells) | Healed | Died |
|---|---|---|
| 1.5 | 49 | 11 |
| 3 | 33 | 27 |
| 5 | 7 | 53 |
| 7 | 0 | 60 |

  Cut in half at 24 angles: died 24 of 24.
- Neural automata: fair only if trained for it. Distill says undamaged training gives "some regenerative properties upon being damaged, but not full re-growth"; strong regrowth came from adding damage to training [S, distill.pub/2020/growing-ca].
- **Fix:** "**It heals, or dies, or multiplies.** Cut a spiral and you usually get more spirals. Nick a glider and it closes; halve it and it dies. One creature was trained to regrow." The world table's "Heals, spreads or dies, by rule" is right. Section 1 is wrong.

**2. BLOCKER. Door 3 is false as worded: Lorenz's peaks do not lie on "that same curve".** [V, `d3_lorenz.py`, `d3b.py`]
- The Lorenz peak map is a sharp cusp. Its slope steepens towards the tip (1.35, 1.82, 2.63, 4.59, 7.25 at 0.2 to 0.01 of the range away) and never fell below 1.09 in size. The logistic hump is flat on top. That difference is why the logistic map has period doubling and windows, and why I saw none in Lorenz at six values of rho from 24.5 to 45.
- "Almost one-dimensional" is right: thickness is about 7e-5 of the range (median).
- **Fix, a better door: Rössler.** Its peaks do make a smooth hump (slope falls 2.23, 1.03, 0.48, 0.18, 0.09 towards the tip; median thickness 3e-10 of the range). Sweeping c from 2.5 to 4.15 gave 1, 2, 4, 8 distinct peaks. Say: "Rössler's successive peaks fall almost on a one-humped curve, and it doubles its period as the logistic map does. Approximate." Keep Lorenz beside it as the one that does *not* match.

**3. MAJOR. "Ten times better cuts wrong guesses only about fourfold" does not reproduce. It is about fivefold, and it is not a constant.** [V, `alpha2.py`, `alpha3.py`]
- Research/04 parameters (k 0.5, g 0.2, h 0.3, ring 1.5), 1,000,000 random drops with |x|,|y| < 3: wrong fractions for errors 1e-1 to 1e-5 are 0.204, 0.0393, 0.00702, 0.00127, 0.00028. **alpha = 0.721 ± 0.005; ratios 5.2, 5.6, 5.5, 4.6 per tenfold.**
- Robust to the step (0.01: 0.725 ± 0.011) and the window (half-width 1.5, 2, 5: 0.714, 0.727, 0.734, each ± 0.011 to 0.016). The stated 0.60 came from 12,000 samples; its window is not recorded, so I cannot say why it differs.
- It depends on friction and scale. At g = 0.1 the ratios run 1.7, 2.8, 4.0, 5.1, 5.3. At g = 0.05 the first tenfold cuts errors by only 1.12.
- **Fix:** print the live measured number. Static copy: "Measure ten times better and you are wrong about a fifth as often, not a tenth."

**4. MAJOR. The pendulum's map is not fractal all the way down, and the pendulum is only transiently chaotic.** [V + S]
- Subdividing across boundaries, the local dimension of a cut is about 0.26 to 0.28 for errors 1e-4 to 1e-7, then 0.23, 0.14, 0.02 and **0.00** at 1e-8, 1e-9, 1e-10, 1e-11. Below about 1e-10 the boundary is a plain curve. At g = 0.1 it is still rough at 1e-13, my limit.
- This is known: Motter, Gruiz, Károlyi and Tél, *PRL* 111, 194101 (2013), "Doubly transient chaos", and Chen, Nishikawa and Motter, *PRX* 7, 021040 (2017), "Slim fractals", dimension falling as resolution rises [S, arXiv pages read through a summariser].
- **Fix:** never "infinitely fractal" or "chaotic for ever" here. **Use it as the revelation:** a post-1991 result, absent from research/04, that a visitor can find by zooming. It needs 64-bit arithmetic or better.

**5. MAJOR. Forgeries has no honest nudge as written.** [V, `n_erosion.py`, `n_drops.py`, `d45.py`]
- "One grain of the seed: a new country" is true only of the seed *number*, and that is the random generator scrambling, not sensitivity. Change one noise value of 65,536 in a spectral landscape and the correlation with the original is 0.9999994. Change one midpoint value six levels down and 1.5% of the profile moves.
- "Same character" holds: fitted spectral slope 3.16 to 3.23 over eight seeds.
- **Does one raindrop change the rivers? It depends on the erosion model.** Smooth stream-power erosion on rough terrain: one height raised by up to 0.1 standard deviations changed at most 1.5% of river cells (36 trials). Drop-by-drop erosion on a nearly smooth slope: skipping **one drop in 100,000** moved 81 to 82% of the busiest channels, against 94% for entirely different rain. On rough terrain it moved 16%, against 22% for different rain.
- **Fix:** make the nudge the raindrop. "Leave out one raindrop. On smooth ground, different rivers. On rough ground, mostly the same." Call seed "deal again", not a nudge.

**6. MAJOR. Of c: "the Julia set shatters or holds" is true only at the edge.** [V, `d1_julia.py`]
- Random c in the usual window: a nudge of 0.01 flips connected to dust or back in 1.2% of cases, 0.001 in 0.23%, 0.0001 in 0.05%. Away from the edge, small nudges only bend it. It is a threshold, not growth.
- "Shatters" may not show. Just past c = 1/4 by e, the critical point needs about pi/sqrt(e) steps to escape (3,140 at e = 1e-6), so a renderer capped below that draws dust as solid.
- **Fix:** "Of c: the Julia set bends, until you cross the edge of the Mandelbrot set. Then it is dust."

**7. MAJOR. "It fades (the fern comes back whatever you do)" contradicts the same world's Play.** Dragging the shapes changes the fern permanently. The fern does forget its *start*: two starts with the same dice agree to 0.001 after a median of 29 steps (95%: 41). It fails if the visitor drags a map until it expands: map 2 stretches by 0.851, so 1.2 times larger exceeds 1. In flames, swirled fern maps with the same dice still had not agreed after 2,000 steps in 70% of trials. [V, `n_misc.py`]
**Fix:** "wherever you throw it"; cap the stretch; do not promise forgetting for flames.

**8. MAJOR. The magnet pendulum has a fourth resting place that nobody designed.** With k = 0.5 the centre is a shallow well (stable whenever k > 0.3707; depth 0.00037). **0.3% of drops stop there, over no magnet.** [V, 200,000 drops, `alpha3.py`] "A different magnet" is then false for them, and a three-colour map mislabels them. **Fix:** set k below 0.37 and re-measure (at k = 0.2 none stopped there, but the map is much less intricate), or give the centre its own colour.

**9. MINOR. "Parts company about when the clock said."** For Lorenz with a starting error of 1e-6, the clock says 17.8 time units. Over 2,000 starts the middle 90% ran from 14.1 to 20.1, median 16.8. [V] For a *learned* model the clock also needs the model's own error, known only by testing it. **Fix:** show a band, and say it was calibrated on held-out data.

**10. MINOR. Small wording.**
- Unstir: true, but only after enough stirring. After 10 steps a flipped bit still comes home (100%), after 20 it is 9%, after 40 it is 2.2%, chance level [V]. Require 40 or more.
- "A million sparks start as one": identical starts never separate. Say "almost as one" [I].
- "The map of every possible drop": every drop *from rest* in the window.
- "Two Butterflies (where better data buys no more time)": research/04 section 5.2 says this fails at any fixed viscosity. Carry the condition.

## (c) The doors

| Door | Verdict | Evidence [V] |
|---|---|---|
| 1. Julia by two square roots | **True as worded** as a set; add "some parts fill very slowly" | Farthest plotted point 1.4 pixels from the Julia set at 800 x 800, five values of c. Share of set lit after 1e6 / 1e8 points: rabbit 76% / 95%, dust 62% / 90%, dendrite 99.8% / 100%. Busiest 1% of lit pixels take 25 to 33% of hits in those three. |
| 2. Real axis and logistic map | **True if reworded** | c = r/2 - r^2/4 with z = r(1/2 - x): 0 failures in 2,000 exact rational tests. But the axis is a line of parameters, not a map. Say: "Each point on the real axis, from 1/4 to -2, is a logistic map, r from 1 to 4. Exact." |
| 3. Lorenz peaks, "that same curve" | **False** | Finding 2. Replace with Rössler. |
| 4. Parity and Sierpinski | **True if reworded** | From **one live cell**, 256 rows give 6,561 = 3^8 cells, identical to the 8th stage of the three-map system. A random start gives grey (density 0.50). Counting the cell itself gives a different figure (14,080). Say: "From a single cell. Exact at every doubling." |
| 5. Fractal interpolation | **True as worded** for a profile | Affine maps send end points to nodes exactly (rational arithmetic); after 7 rounds, 6,562 points on a single-valued graph; the chaos game lands on it within 0.0011. It is not the world's random landscape. Bridge: midpoint displacement with the randomness off obeys the same kind of maps to 4e-16. |
| 6. Magnets as landscape | **True if reworded** | Force = -grad V to 4e-9. But a bead really *rolling* on hills of that shape is a different motion: same magnet as the bob in 77%, 55%, 54% of drops at steepness 0.1, 0.3, 1. The landscape is also smooth, not a fractal forgery. Say "the magnets make a landscape of energy". |
| 7. Rocked pivot | **True if reworded**: name the pendulum and the drive | See below. |

**Door 7 parameters.** Time in units of 1/omega0, damping 0.2, A = peak pivot acceleration over g.

| System | Drive | Largest exponent | Persistence |
|---|---|---|---|
| Plain pendulum, vertical: th'' + 0.2 th' + (1 + A cos wt) sin th = 0 | A 2.5, w 2 | **0.26** (0.260, 0.260, 0.264; half step 0.264) | 40 of 40 starts chaotic after 15,000 periods |
| Plain pendulum, horizontal: th'' + 0.2 th' + sin th = A cos(wt) cos th | A 2.5, w 1 | **0.19** (0.189, 0.187, 0.188) | 40 of 40 |
| **The world's own magnet bob**, hook at a cos wt (k 0.5, g 0.2) | a 8, w 2.5 | **about 0.41** (short runs) | 40 of 40 after 12,000 periods |

- Section box dimensions of the first two: 1.55 and 1.42.
- Use the third row, so that it is the same pendulum. Avoid a 6, w 3: exponent 0.48, but 12 of 40 starts fell into a periodic state by 12,000 periods. The hook must swing much wider than the magnet ring.

**Better or extra doors, all true**
- **Pendulum to Forgeries: watersheds.** Turn friction up and the fractal map becomes the drainage map of the energy landscape. Agreement with pure downhill flow: 62%, 84%, 98.8%, 99.0% at friction 0.2, 1, 3, 10 [V]. Approximate at any friction, exact in the limit [I]. It replaces door 6 and leads straight into the rivers.
- **Mandelbrot to pi.** At c = -3/4 + ei, steps to escape times e tends to pi: 3.15, 3.1417, 3.141593 for e = 1e-2, 1e-4, 1e-6 [V]. A known result [I]; an excellent find for an explorer.

## (d) What must not be lost

- **The nudge as the one gesture.** It survives. Three tidy answers do not. Proposed: "Sometimes it grows. Sometimes it is forgotten. Sometimes there is an edge, and everything depends on which side you are."
- **Exact and approximate labels on doors.** Rare and right.
- **Unstir**, with integer arithmetic: bit-exact return confirmed on 1,048,576 grains [V].
- **The precision dial**, now with a number that moves and a floor to find.
- Section 7 in full, especially refusing to call float32 paths predictions.

**One question per world for the explorer (criterion 2)**
1. Pendulum: at what precision does the fractal stop, and how does friction move that point? (Finding 4)
2. Attractors: which systems have a humped peak map, and do only those double their period? (Finding 2)
3. Mandelbrot: why does pi appear at the pinch, and what appears at the cusp?
4. Chaos Game: how far can you stretch a map before the fern stops forgetting?
5. Forgeries: how rough must the ground be before one raindrop stops mattering? (Finding 5)
6. Toy Universes: how big a bite can each creature survive? (Finding 1)

## Limits of this review
Erosion: 128 x 128 grids; one drop-model implementation, one terrain of each kind. Spirals: one model. Lenia: one species. Alpha counts the centre well as a fourth outcome. I did not re-check research/04's citations, test reservoir forecasts or run anything on a GPU.
