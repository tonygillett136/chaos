# Design, draft 2 (30 December 2026)

Draft 1 failed all seven criteria of the board (`review_board/design_r1/`). This replaces it.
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

- The nudge is a small change of **state**, with a size, a direction, a repeat, and a measured result. A changed parameter is
  "change the rule"; a new seed is "deal again". Neither is called a nudge.
- **The untouched twin is always shown.** Both runs leave marks in the same sand.
- A blind nudge usually does nothing: a 3-pixel move changes the pendulum's magnet about 10% of the time [M]. So
  **Find the edge** hunts for the smallest nudge that changes the ending, and prints its size. It always pays and never rigs.
- Demo mode's near-identical pairs are found that way, and "look closer" says so.

## 4. The six worlds, first minute untouched, then the touch

**1. Magnets and Pendulum. It grows, and there is an edge.** *The opening world.*
0 s a steel bob is already falling, its point cutting bare sand. "Where will it stop?" 6 s it dithers and is caught; a patch of colour
blooms where it was let go. 15 s "Again, from almost the same place": one bob leaves and becomes two, steel and brass; the furrows run
together, then part. 30 s the map of every start begins to land, grain by grain, faint first. 60 s the bed is a mandala.
*Touch:* press the sand to let go there. Three drops already show part of a picture. *Explorer:* friction, magnets (move, add, repel),
Find the edge, ring of 64 starts, hold and compare, zoom to the stated limit.
*Since 1991:* the fractal is not bottomless. With friction 0.2 it smooths out below about 1e-10 [M; S: Motter et al. 2013, Chen et al.
2017]. Zoom far enough, in 64-bit, and the edge becomes a plain line. The precision curve is measured live, never quoted.

**2. Toy Universes. It spreads, dies or multiplies, by rule.**
0 s static in relief. 5 s rings. 20 s rings curl into spirals that travel through the bed as ripples. 40 s a finger-wide cut is drawn across
them, and new spirals are born from its ends. *Touch:* cut it. *Then:* a creature (Lenia), a smooth mound pushing sand aside. A small nick
usually closes; halve it and it dies [M]. *Explorer:* all four 1991 rules by name, rule numbers live,
single step, how big a bite each survives.

**3. Strange Attractors. It grows at a measured rate.**
0 s a pinch of dust hangs in the lamp beam and starts to move. 8 s it stretches, folds, and tears into a butterfly, whose shadow on the
bed is a second view of it. 30 s two grains, chalk and indigo, leave together; a mark on a clock says when they should part, and they part near
it. *Touch:* turn it; place a grain. *Explorer:* logistic map with pulse and cobweb, Hénon, Rössler, separation strip, any parameter.
*Since 1991:* a small network learns the motion live, states **beforehand** when it will fail, and is scored.

**4. The Mandelbrot Sets. It bends, until you cross the edge.**
0 s falling along a carved shoreline of pigment above a pool of black glass: the glass is the set. Grains break into finer grains, so the scale
is felt and never ends. *Touch:* anywhere to go there. *Explorer:* the Julia set laid beside it, bending as c moves and turning to dust when c
leaves the set; periods, orbits, exact c, depth. *Find:* why pi appears at the pinch [M].

**5. The Chaos Game. It is forgotten.**
0 s grains fall and pile into a fern that casts a long shadow. 10 s before you tire of it, the wind takes it: the maps bend, and it becomes
something else, and never settles. *Touch:* take hold of the plant and bend it; every leaf bends. *Explorer:* throw the first grain
anywhere and watch the start forgotten in about 30 steps [M]; matrices, weights, colour by map; how far can a map stretch before it stops forgetting.

**6. Fractal Forgeries. It depends on the ground.**
0 s bare hills. 3 s rain; grains darken, channels cut, lakes fill with black glass. *Touch:* the land, and it rains there. *Explorer:* the same seed at any
roughness; leave out one raindrop. On nearly smooth ground that moved about 80% of the main channels, on rough ground 16% [M, one terrain each].
Four views of one field, as in 1991: country, contours, clouds, planet.

**Unstir** is no longer the front door: it ended on a blank and turned on the word "bit". It becomes a later piece inside Attractors, credited
to Georgeot and Shepelyansky (2001), in which most of the picture returns with one visible wound. Never "for ever".

## 5. The look: the bed

The art director's direction is adopted (`review_board/design_r1/art_director.md` section c), and the look test proves it for world 1
(`prototypes/look/`). Rules: nothing emits light; one lamp, low, from the upper left; one grain size; height always means something, and
"look closer" says what; no bloom; SDR is the master. Changed from that review after seeing it: **richer pigment** (vermilion, ultramarine,
gold), because 1991 had nerve, and full colour is what stops people. World 3 is the risk: dust in the beam must belong to the same work. Its
shadow is the next look test. Thumbnails of the six must be tellable apart at a glance.

## 6. Finding your way

- Three quiet controls: pause, sound, look closer. A thin strip of the six worlds, always moving, appears with them. Keys 1 to 6.
- **A ghost hand** does the one gesture in the first 20 seconds and in demo mode.
- **Look closer** is a bench, not a caption: one row at the foot, six editable fields at most, nothing over the picture.
- **Hold** freezes one state to compare with the next. Everything can be undone, including reset and demo mode. Links carry exact state.
- Demo mode after 60 s idle, never over unfinished work, and leaving it restores yours.
- World 1 is built to the explorer's specification (`explorer.md` section d).

**Doors** (discoveries, not the only way about). Grains are never created or destroyed in a door; they travel.

| Door | True statement |
|---|---|
| Mandelbrot to Chaos Game | A Julia set is what the chaos game draws with two square roots. Exact; some parts fill very slowly |
| Mandelbrot to Attractors | Each point on the real axis from 1/4 to -2 is a logistic map, r from 1 to 4. Exact |
| Attractors, Rössler to logistic | Rössler's peaks fall almost on a one-humped curve and double their period as it does. Approximate. Lorenz's do not |
| Toy Universes to Chaos Game | From a single cell, "odd or even" draws Sierpinski's triangle. Exact at every doubling |
| Chaos Game to Forgeries | A mountain profile as the attractor of a few maps. Exact |
| Pendulum to Forgeries | Turn friction up and the map of endings becomes the watersheds of a landscape. Approximate, closer with friction |
| Pendulum to Attractors | Swing the hook and the same pendulum has a strange attractor (exponent about 0.41) |

First three built: Mandelbrot to Chaos Game, Toy to Chaos Game, Pendulum to Forgeries.

## 7. Honesty, safety, 1991, licence

- As draft 1 section 7. Added: the bob and every quoted number run in 64-bit with the same step and method as the map; bob and floor must agree
  for 99.5% of 1,000 random starts; zoom stops where the arithmetic does, and says so.
- Claims of novelty: only "we found no other work that joins all six and travels between them by mathematics". Ancestors credited in place.
- Safety blocks release: flashes, stripes, reduced motion, keyboard, screen reader, colour vision with a second cue for every colour.
- **1991 mode** is playable, with original parameters and faults labelled: exact pixels, no fake monitor.
- **What 1991 had** is decided line by line in `explorer.md` section c. All "Must" lines are accepted. Cubic sets, the Rudy set and Yorke maps:
  1991 mode first, main worlds later.
- Licence proposed: GPL version 3, as the original.
- Names: Unstir or Nearly the Same lead, trademarks unchecked. Tony chooses.

## 8. Build

WebGPU, plain ES modules, new code. Structure and module list as `engineer.md` section e. Rules from measurement:

- **Budgets come from paced runs**: one pass a frame can run up to 2x slower than back to back [M]. Plan on 2 billion attractor points/s,
  0.75 billion for grains across the whole screen. Picture first, then one background pass of about 6 ms.
- **Only one world lives at a time.** A door freezes the outgoing world to its grains, and moves those.
- **Deep zoom works on this Mac** [M]: 60 s from 1e-28 to 5e-46, 0 of 3,600 frames dropped, headless, about one doubling a second; checked
  against big-number arithmetic at seven depths. Not yet drawn as sand, or tried in a visible window. Demo mode starts part-way
  down; the Julia set is offered only above about 1e-4, where moving c can be seen; never "never repeats".
- **The look test** runs at a median 16.7 ms a frame at 1440p, GPU about 13 ms under other load [M]. That leaves too little for the live map
  and the rest: target 9 ms before anything is added.
- Colour bands and stripes are limited by the engine in cycles a second, with an automated test on rendered frames.
- Unknown until tried: phones, Safari, Firefox, long sessions, terrain with rain, the attractor's shadow. Each has a named fallback:
  stills; reduced grain; 512-square terrain eroding over seconds; a flat shadow without volume.

**What is promised, and what is not**

| Wave | Contents | Ends when |
|---|---|---|
| 0 | Three risk tests: rain on terrain; the attractor's dust and shadow; the look at 9 ms, in a visible window, Safari and a phone | Each passes or takes its fallback |
| 1 | **Magnets and Pendulum, finished**: opening, touch, bench, demo mode, sound, 1991 mode, access, tests | Board passes it. **Tony decides** |
| 2 | Toy Universes, Attractors | Each beats the 60 s watching test with real people |
| 3 | Mandelbrot, Chaos Game, Forgeries; three doors; phones | Same |
| 4 | Whole work reviewed, then released | Final board, then Tony |

All six originals are in. **Out of this document:** four of the seven doors, the trained regrowing creature (kept only if it can be done simply), Three Bodies,
Two Butterflies, The Whisper, The Quantum Hush. A world that cannot hold a stranger for a minute is reworked, not shipped thin.
