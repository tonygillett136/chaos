# Design, draft 3 (30 December 2026)

Drafts 1 and 2 are beside this file; the board's reviews are in `review_board/design_r1/` and `design_r2/`.
Labels: [M] measured or computed here, [S] sourced, [J] our judgement, [T] to be tested.

## 1. The idea

**A bed of coloured sand, one low lamp, and six simple rules that move the grains.** Nothing glows. Pictures arrive as
grains landing, and cast shadows. In every world you can do one obvious thing, and in every world you can do *almost
the same thing again* and see both results side by side.

Three answers turn up, and finding which world gives which is the thread for anyone who wants one:
**sometimes the difference grows; sometimes it is forgotten; sometimes there is an edge, and everything depends on
which side you are.** Each has been computed for at least one world [M].

## 2. The two tests

- **The passer-by** watches for a minute, touches something, and can say what they did.
- **The explorer** asks a question the book does not answer, and gets an answer from the tool.
Same screen, same state, no mode question. Real people settle these, not agents.

## 3. Almost the same

- A nudge **moves the thing you placed**: a bob, a grain, a cut, a raindrop, a point on the map. It has a size, a direction, a repeat and a measured
  result. Changing friction is "change the rule"; a new seed is "deal again". In Mandelbrot the thing you place is itself the rule, and look closer says so.
- **The untouched twin is always shown.** Both runs leave marks in the same sand.
- A blind nudge usually does nothing. In the pendulum a move of 0.016, a sixtieth of the ring's radius, changes the ending 8 to 13% of the time for starts within 2 to 3 ring radii [M]. So
  **Find the edge** hunts outward for a nudge that changes the ending, and prints the smallest it found. It nearly always pays (245 of 250 starts, searching out to 0.5 [M]).
- Demo pairs are chosen because they stay together a long time before parting, and look closer says that.

## 4. The six worlds: the first minute untouched, then the touch

Rules for all six. **The first touch ends the opening for good**, and nothing the visitor started is ever taken away. Colour is on screen from the first second.
Something new happens after 30 s. Captions answer what just happened, and go when it is over.

**1. Magnets and Pendulum.** *It grows, and there is an edge. The opening world.*
Layout for every pendulum number in this document unless it says otherwise: three magnets on a ring of radius 1, spring 0.5, friction 0.2, softening squared 0.0625, let go from rest.

| Time | What happens | Words |
|---|---|---|
| 0 s | Low and close. Three hills, each in its own pigment and ringed with its own shape. A steel bob is already falling, cutting bare sand | |
| 2 s | | Where will it stop? |
| 5 s | Caught by the red hill. The grain where it was let go turns red, whatever the coverage, and a patch spreads from it, mostly red. The question goes | |
| 8 s | A brass bob is set down one grain away and runs **in the steel bob's furrow** | Again. Almost. |
| 13 s | It leaves the furrow. The fork stays in the sand | |
| 14 s | Caught by the gold hill. The map of every start begins to land, and the camera starts to rise | |
| 25 s | A ghost hand lets one go, once | |
| 33 s | The whole map, to three quarters full, so bare sand always shows | Let go here, and this colour is where it stops. |
| 50 s | The camera comes down to the crossing. Steel is let go from the grain nearest to it (exactly there it would never move), hovers about four seconds, and slides to gold | Three colours meet here. |
| 57 s | Brass, one grain to the side. It hovers, and slides to blue | One grain to the side. |
| 68 s | Sand slumps back to bare over eight seconds, leaving the patches. The hand again | Your turn. |

*Touch:* press the sand to let go there; touch a hill to guess. If a hand arrives while the full map lies there, the map stays until that bob has stopped, so the promise can be checked; then it slumps and leaves the visitor's own patches. A visible control brings it back.
*Since 1991:* the fractal thins out as you go deeper. At friction 0.2 it outlasts 64-bit arithmetic; raise friction to 0.7 and by about 1e-8 the edge is a plain line [M].
The deep view is a coarse 64-bit picture from the processor. If that can't be made quick enough, zoom stops at 0.0001 and says why.

**2. Toy Universes.** *It spreads, closes or multiplies, by rule.*
0 s coarse coloured static in relief, from a checked seed (fine static died in 6 of 6 runs of this rule, coarse gave spirals [M]; the full opening is a risk test). 5 s rings. 20 s a few large spirals travel through the bed as ripples. 35 s a finger-wide cut is drawn across one, and new spirals grow from the ends.
50 s they fill the bed. *Touch:* cut it. The opening rule is an excitable one in which a cut bred spirals in 24 of 24 trials [M]; in the 1991 Eat rule, deterministic, a cut simply closes (18 of 18) [M], a find for the
explorer. *Creatures:* **a creature that regrows when cut in half is a named risk test at the start of this wave, yes or no.** If no, another one-sentence wonder is
found before the world is built. *Explorer:* all four 1991 rules by name, rule numbers live, single step, a strip counting live cells.

**3. Strange Attractors.** *It grows at a measured rate.*
0 s a pinch of red and blue dust hangs in the lamp. 4 s it tears into streamers, **whose shadow on the bed is a second view of it**. 15 s it has folded into a butterfly; it turns, until the dust is a
thin blade and the shadow is the whole wing. 35 s two grains leave together; a band on a clock marks when they should part. 55 s they have. *Touch:* turn it; place a grain.
*Explorer, first release:* Lorenz, and the logistic map with pulse and cobweb, and a sine map beside it. Lorenz is chaotic at 28. Can you find where it repeats, and catch it doubling? (Near 100 its peaks repeat every 3, 6, then 12 [M].)
*Later, by name:* Rössler, Hénon, the learning network (states its failure time first, then is scored), Unstir.

**4. The Mandelbrot Sets.** *It bends, until you cross the edge.*
0 s falling along a carved shore of pigment above a pool of black glass; the glass is the set. 15 s the shore opens into a valley of spirals. 30 s the fall slows, and far below lies a small black pool:
the whole shape again. 45 s we land beside it and see that its shore is not the same. 60 s a second fall begins elsewhere. *Touch:* anywhere, to go there. *Explorer:* two markers, two orbits, two
Julia sets side by side, turning to dust when a marker leaves the set; periods, exact c, depth. *Find:* pi, at the pinch [M].

**5. The Chaos Game.** *It is forgotten.*
0 s green grains fall and pile into a fern with a long shadow. 10 s wind: the rules bend, and it leans, curls, and becomes something with no name. 30 s the wind drops and it is a fern again, from the same
grains. 40 s a handful is thrown from the wrong side of the bed and lands as the same fern. 50 s wind again, another way. *Touch:* take hold of the plant and bend it; every leaf bends. *Explorer:* the
start is forgotten in about 30 steps (median, to within 0.001 [M]); matrices, weights, colour by map; how far can one rule stretch before it stops forgetting?

> **Changed 30 Dec 2026** (lead's decision, Tony having left decisions to us): the heart of this world is now *two raindrops let go one cell apart that end half the country apart*. The 86% and 30% below did not survive a better river model; `worlds/forgeries/DESIGN.md` has the evidence and the first minute that replaces this one.

**6. Fractal Forgeries.** *It depends on the ground.*
0 s ochre hills under a low lamp. 3 s rain; grains darken. 12 s channels join into rivers. 25 s hollows fill with black glass. 35 s the rain stops, the ground dries and pales, and the rivers are left as
dry valleys. 45 s the hills sink back to smooth, and the same rain falls **with one drop left out**; the two river maps lie side by side. *Touch:* the land, and it rains there. *Explorer:* leave out one raindrop. On nearly smooth
ground most of the channels move (86%, against 95% for entirely different rain); on rough ground about a third do (30% against 34%), because the hills decide the rest [M, six terrains of each, one
drop-by-drop model]. Roughness measured before and after rain, and a ruler for the coast. Four views of one field, as in 1991.

**Unstir** is no longer the front door: it ended on a blank and turned on the word "bit". It becomes a later piece inside Attractors, crediting
Georgeot and Shepelyansky (2001) and Heller's unmixing demonstration (1960), in which most of the picture returns with one visible wound. Never "for ever".

## 5. The look: the bed

Nothing emits light. One lamp, from the upper left. One grain size. No bloom. Standard range is the master. Shots for every world: `design_r1/art_director.md`. Tested on worlds 1 and 3
(`prototypes/look/`, `prototypes/look_attractor/`); every other world needs its own still before its wave starts. Next at risk: Toy Universes, for stripes.

| Pigment | OKLCH | | Setting | Value |
|---|---|---|---|---|
| Chalk-gold | 0.86 0.075 86 | | Lamp elevation, worlds on the bed | 14 degrees |
| Vermilion | 0.56 0.155 35 | | Lamp elevation, the world in the air | 38 degrees |
| Ultramarine | 0.42 0.10 258 | | Full coverage | 0.75 for the map, 0.8 in patches |
| Verdigris | 0.62 0.065 185 | | Relief, against the first look test | 1.9 |
| Bare bed | 0.57 0.02 60 | | Lamp fall-off, ambient, exposure (look3 units) | 0.6, 0.5, 0.72 |
| Black glass | 0.22 0.012 70 | | Lightness spread, 5th to 95th percentile | at least 0.35 |

Camera, world 1, as eye; target x, z; lens: low (0, 1.25, -1.47); 0, 0.15; 1.75. High (0, 3.35, -2.45); 0, 0.06; 2.25. Crossing (0.12, 1.0, -1.34); 0.12, 0.04; 1.9. At least 6 s each; cuts under reduced motion.
The camera steps back, by 15% at most, so that the sign round a magnet is not cut by the window. Known: with the magnets at full strength, a sign can be cut at the edge: with two weights, and after a pair when the strength is then raised. Measured and bounded in `app/tests/whole/marks.mjs`.
**First camera point after the board** (later, not in `app_r7`): when the strength is let go of, the camera could glide to the resting view of the new strength.
**One ending per grain**, worked out at that grain's own centre, never blended where a grain is at least two pixels wide. Smaller than that the bed shows an average, and look closer says so.
**A press lands on the grain under the finger**, found on the raised ground, not on a flat plane beneath it. Peaks are domes, not thorns. Magnets are objects with shapes; one that repels differs in shape.
Height in world 1 is how far the swing wandered: lower is farther; the three hills are domed by hand. Ground rises only where colour lies, so bare sand gives nothing away. **End small, not wide.** Thumbnails of the six must be tellable apart at a glance.

## 6. Finding your way

- Three quiet controls: pause, sound, look closer. A thin strip of the six worlds, always moving, appears with them. Keys 1 to 6.
- **A ghost hand** does the one gesture once in the first half minute, and in demo mode.
- **Look closer** is a bench, not a caption: one row at the foot, six editable fields at most, nothing over the picture.
- **Hold** freezes one state to compare with the next. Everything can be undone, including reset and demo mode. Links carry exact state.
- Demo mode opens on the finished picture, sweeps it clean in two seconds, and begins. It starts after 60 s idle, never over unfinished work, and leaving it restores yours.
- World 1 is built to the explorer's specification (`explorer.md` section d).

**Doors** (discoveries, not the only way about). Grains are never created or destroyed in a door; they travel.

| Door | True statement |
|---|---|
| Mandelbrot to Chaos Game | A Julia set is what the chaos game draws with two square roots. Exact; some parts fill very slowly |
| Mandelbrot to Attractors | Each point on the real axis from 1/4 to -2 is a logistic map, r from 1 to 4. Exact |
| Attractors, Rössler to logistic | Rössler's peaks fall almost on a one-humped curve and double their period as it does. Approximate. At the classic setting Lorenz's peaks make a sharp cusp instead |
| Toy Universes to Chaos Game | From a single cell, "are your two neighbours odd or even" draws Sierpinski's triangle. Exact at every doubling |
| Chaos Game to Forgeries | A mountain profile as the attractor of a few maps. Exact |
| Pendulum to Forgeries | Turn friction up to 3 or more and the map of endings becomes the watersheds of the magnets' landscape. Approximate |
| Pendulum to Attractors | *(later)* Swing the hook twelve times as wide as the ring, at frequency 4, and the same pendulum has a strange attractor (exponent about 0.7) |

**Five are built: Mandelbrot to Chaos Game, Mandelbrot to Attractors, Toy to Chaos Game, Chaos Game to Forgeries, Pendulum to Forgeries.** Five is the fewest that join six worlds, and the claim
in section 7 is not made without them. Each runs both ways where the mathematics does.

## 7. Honesty, safety, 1991, licence

- As draft 1 section 7. Added: the bob and every quoted number run in 64-bit with the same step and method as the map; a bob let go from a grain's
  centre must end in that grain's colour in 99.5% of 1,000 trials; fixed time steps everywhere, so a link replays exactly; every number names its layout and is re-measured if the layout changes; any change of magnets triggers a
  search for new resting places; zoom stops where the arithmetic does, and says so.
- Claims of novelty: only "Six worlds, and you travel between them by mathematics. We found no other work that does this", and "We
  found no other work that lays the pendulum's map in sand", each dated and searched again in release week. Ancestors credited in place.
- Safety blocks release: flashes, stripes, reduced motion, keyboard, screen reader, colour vision with a second cue for every colour.
- **1991 mode** is playable, with original parameters and faults labelled: exact pixels, no fake monitor.
- **What 1991 had** is decided line by line in `explorer.md` section c. All "Must" lines are accepted, each in its world's own wave; listed with wave numbers in `design/MUSTS.md`. World 1's belong to wave 1, and every other world has a gating line it cannot pass without. Cubic sets, the Rudy set and Yorke maps:
  1991 mode first, main worlds later.
- Licence proposed: GPL version 3, as the original.
- Names: Unstir or Nearly the Same lead, trademarks unchecked. Tony chooses.

## 8. Build

WebGPU, plain ES modules, new code. Structure and module list as `engineer.md` section e. Rules from measurement:

- **Two budgets.** Picture passes at most 6 ms back to back; and a headroom test, adding background work until frames drop. Milliseconds measured at the display's own
  pace hide headroom, because the GPU slows to fill the frame (inferred) [M]. Plan on 2 billion attractor points/s, 0.75 billion for grains across the whole screen. No background pass over 8 ms.
- **Start:** something moving within 1 s of the page's code arriving, tested. The map is built behind a picture that is already moving. After device loss the page rebuilds itself; when frames are late it lowers resolution.
- **Only one world lives at a time.** A door freezes the outgoing world to its grains, and moves those.
- **Deep zoom works on this Mac** [M]: 60 s from 1e-28 to 5e-46, 0 of 3,600 frames dropped, headless, about one doubling a second; checked
  against big-number arithmetic at seven depths. Not yet drawn as sand, or tried in a visible window. Demo mode starts part-way
  down; the Julia set is offered only above about 1e-4, where moving c can be seen; never "never repeats".
- **The look test** (`prototypes/look3/`) ran 88 s at 1440p with 0 of 5,276 frames late, and first moves about 0.1 s after its code arrives [M, headless, local]. It kept up with three extra
  background passes a frame and dropped 42 of 298 frames with four [M]. The grain found under the pointer had the colour seen 99.6% of 900 times, and 163 of 165 real clicks ended on the colour clicked [M, red and blue grains, 1440 lines, headless]. Not yet measured in a visible window, Safari or a phone.
- **Rain on terrain works** (`prototypes/rain/`): 0 of 3,597 frames dropped, sand conserved to 4 parts in a million [M]. Rain comes in showers, because a minute of it over-carves.
  It is a sand-table, not a prediction about real rivers, and look closer says so.
- **Fallbacks for three promises.** *Pendulum zoom in 64-bit:* processor work, a 320 by 180 picture first, sharpening as you wait. *Untouched twins:* two 768-square Lenia fields in place of 1024. *Mandelbrot
  as sand:* relief and grain without cast shadows.
- Colour bands and stripes are limited by the engine in cycles a second, with an automated test on rendered frames.
- Unknown until tried: phones, Safari, Firefox, long sessions, the attractor's dust in motion. Each has a named fallback:
  stills; reduced grain; 512-square terrain eroding over seconds; a flat shadow without volume.

**What is promised, and what is not**

| Wave | Contents | Ends when |
|---|---|---|
| 0 | Risk tests: rain on terrain (**passed**); the look's speed (**passed**, headless); the attractor's dust in motion; a visible window, Safari and a phone | Each passes or takes its fallback |
| 1 | **Magnets and Pendulum, finished**: opening, touch, bench, demo mode, sound, 1991 mode, access, tests | Board passes it. **Tony decides** |
| 2 | Toy Universes, Attractors | Each beats the 60 s watching test with real people |
| 3 | Mandelbrot, Chaos Game, Forgeries; five doors; phones | Same |
| 4 | Whole work reviewed, then released | Final board, then Tony |

All six originals are in. **Out of this document:** the other two doors, Three Bodies,
Two Butterflies, The Whisper, The Quantum Hush. If one world cannot hold a stranger for a minute, the others are not held back for it: Tony
decides whether to release without it. The claim then gives the true number of worlds, and is made only if the doors built still join all of them.
