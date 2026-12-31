# Design, draft 1 (30 December 2026)

Status: for the review board, then Tony. Nothing here is built. Sources: `research/01` to `06`.
Labels: [M] measured here, [S] from a checked source in the research, [J] our judgement, [T] to be tested.

## 1. The idea in one paragraph

Six worlds, one gesture. In every world you can watch something beautiful that runs on a simple rule, and
in every world you can **nudge** it: make the smallest change and see what becomes of it. There are three
answers. **It grows** (pendulum, attractors, a flipped bit). **It fades** (the fern comes back whatever you
do). **It heals** (spirals and creatures repair themselves). A stranger sees pretty things that respond
in surprising ways. A reader of Gleick sees sensitivity, attraction and self-organisation, side by side,
measured. Nobody has to be told there is a lesson.

## 2. What it must do

Two pass/fail tests from Tony's memory of the original, applied to every world on the same screen:
- **The passer-by**, who knows nothing and cares less, keeps watching.
- **The explorer**, who has read the book, finds something to investigate that they did not already know.

Working explanation of "hypnotic" [T]: the eye can half learn the rule, so the next second is guessable
and the next minute is not. Tested on the first world against a 10 s loop and a time-shuffled version.

## 3. Shape of the thing

**The front door: Unstir.** A picture made of a million grains is stirred to grey, then rewound, and every
grain comes home exactly. Then one bit is flipped in each grain and the same rewind gives grey for ever.
Whole-number arithmetic makes the return exact [verified in Python, research/04 section 5.1].

**Six worlds**, each with four layers on one screen: *watch* (nobody touching), *play* (one obvious thing),
*revelation* (one thing 1991 could not show), *look closer* (equation, exact values, method, limits).

| World | Watch | Play | Nudge | Revelation since 1991 |
|---|---|---|---|---|
| **Magnets and Pendulum** | A light swings over a dark, faintly glowing ground, hesitates, is caught | Drop it. Each drop leaves a dot in the winner's colour | Grows, then ends: a different magnet | The ground *is* the map of every possible drop, filling as you watch. A precision dial: measuring ten times better cuts wrong guesses only about fourfold [S, alpha about 0.6, small sample] |
| **Strange Attractors** | A million sparks start as one, travel together, tear into a butterfly | Turn it, stir it, change the system | Grows at a measured rate, on a clock | *Teach it*: a small machine learns the motion in under a second, forecasts, and parts company about when the clock said |
| **The Mandelbrot Sets** | A slow fall along an edge, never repeating | Touch anywhere to go there; its Julia set lives under your finger | Of c: the Julia set shatters or holds | Depth 1991 could not reach, with the digit count shown |
| **The Chaos Game** | Grains fall like rain until a fern is standing there | Drag the shapes that make the shape | Fades: throw it anywhere, the same fern returns | Flames: the fern bends into fire by non-linear maps and log-density light |
| **Fractal Forgeries** | A country breathes between smooth and jagged | Roughness, seed, sea level, live on one landscape | One grain of the seed: a new country, same character | Rain: rivers carve it, and foil becomes a landscape |
| **Toy Universes** | Static organises itself into spirals and never stops | Draw, cut, change the rule | Heals, spreads or dies, by rule | Life: Lenia creatures, and a grown creature that regrows when cut |

**Doors.** The worlds connect, and **every door is a piece of true mathematics**, performed on screen, not a
cross-fade:
1. Mandelbrot to Chaos Game: a Julia set is what the chaos game draws with the two maps z -> +sqrt(z-c), -sqrt(z-c). Exact.
2. Mandelbrot to Attractors: the real axis of the Mandelbrot set is the logistic map, c = r/2 - r^2/4. Exact.
3. Attractors to that same curve: Lorenz's successive peaks fall almost on a one-dimensional map. Approximate, and says so.
4. Toy Universes to Chaos Game: "add your two neighbours, odd or even" draws Sierpinski's triangle. Exact in the limit.
5. Chaos Game to Forgeries: a mountain profile as the attractor of a few maps (Barnsley's fractal interpolation). Exact.
6. Pendulum to Forgeries: the magnets are a landscape the bob rolls over. Exact for the potential.
7. Pendulum to Attractors: rock the pivot and the pendulum has a strange attractor of its own. [T: find parameters]

**Second wave**, only after the first is passed: Three Bodies; Two Butterflies (where better data buys no more
time); The Whisper (holding chaos still with tiny nudges); The Quantum Hush.

## 4. How it looks

- **One light.** Everything is luminous matter in one dark space, through one linear HDR pipeline: grains, trails,
  ground, terrain. That is what makes six subjects one work.
- **Arrival by constellation.** The original drew fractals as sparse dots at spacing 8, 4, 2, 1, so a picture came
  out like stars; its author spent hours choosing it. We keep it as the signature of every arrival.
- **Depth and material**, not flat colour: relief from distance estimates, volumetric attractors, ground lit by the bob.
- Palettes built in OKLab, ordered by lightness. Each world has its own colour temperature. Full 1991 palettes in 1991 mode.
- **Type:** one line at a time, small, quiet, at the foot. The picture fills the screen. Controls fade when still.
- What it must not look like: a dashboard, neon-on-black "generative art", rainbow maps, a science-fair poster.

## 5. How it behaves

- Loads moving, within 1 s of the page being ready. No title card, tour, or "beginner or expert?".
- One obvious touch per world, answered within 100 ms. Any touch in demo mode takes over the running scene.
- **Demo mode** after 60 s idle: real simulation, 45 to 75 s a world, attention moves about every 10 s, no hard cuts.
- **You cannot break it**, and one key returns you to the start. One key pauses everything.
- The state is in the link, so an explorer can send exactly what they found.
- **Trail of stamps**, as in 1991: small pictures of where you have been; touch one to go back.
- Words follow research/06 section 12: twelve or fewer, say what is seen before naming it, no praise, no adjectives.
- **Sound**, off until asked: made from the motion itself. Slow, low, sparse.

## 6. 1991 mode

One control in each world. Our own implementation of the original's maths, palettes, screen layout, drawing order and
pace, checked against 643 captures from the running program. Where the original has bugs that change the picture we
keep them here, labelled, and nowhere else.

## 7. Honesty

- Every world runs a self-test and matches published values in automated tests (table, research/04 section 6).
- Float32 paths of chaotic systems are never called predictions; two computers will differ, and the page says so.
- Printed numbers come from 64-bit CPU arithmetic. Approximate views say "approximate".
- Contested or fresh science (Mandelbrot local connectivity, AI weather) sits in editable strings with a checked-on date.

## 8. Build

- WebGPU, plain ES modules, no build step, new code. One device, one scheduler, one light pipeline; each world has
  init, step(budget), draw, selfTest, dispose. No GPU pass over 8 ms: long passes lost the device twice in testing [M].
- Measured on the M4: 6 to 10 billion attractor points/s; full pendulum map 166 ms; Lenia 1024^2 4.1 ms; deep-zoom frame
  172 to 1,434 ms, so continuous zoom needs keyframes rendered ahead [M].
- Tiers chosen by a one-second measurement. Phones: same worlds, fewer grains, no deep zoom. Without WebGPU: stills.
- Safety is a release blocker: no more than three flashes a second, no strong oscillating stripes, reduced motion, keyboard,
  screen reader, colour-vision checks (research/06 section 11A).
- **Licence proposed:** GPL version 3, the original's own. It lets us ship the 1991 presets and keeps the lineage.

**Order**
1. Look test: the pendulum over its map, to settle the visual language before any engine is built.
2. Risk test: ten seconds of smooth continuous zoom past 1e-30.
3. **First finished world: Magnets and Pendulum**, with shell, demo mode, 1991 mode, sound and tests. Tony decides here.
4. The other five, two at a time; then front door, doors, and the whole.

Why the pendulum first: it needs no vocabulary, the stranger's play paints the explorer's map, and it exercises particles,
fields, 3D light and text at once.

## 9. Design-stage pass criteria for the board

A reviewer passes the design only if each is true in their own field:
1. You can say what a stranger sees, does and feels in the first 60 seconds of every world, and believe it.
2. An explorer has at least one real question per world that they could answer with the tool and not from the book.
3. Every scientific statement is true as worded, including the nudge answers and all seven doors.
4. The look is specific enough that two artists would make recognisably the same thing, and it is not a cliche.
5. Every element fits the measured budgets, or has a named fallback.
6. The claim of being new survives a hard search.
7. The scope can be finished at this quality.
