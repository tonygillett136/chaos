# The first door: Toy Universes to the Chaos Game

A plan, 31 December 2026. No page code yet. Still: `toy_to_chaosgame.png` (made by `still.mjs`).
[M] measured or tested, [read] read in the code, [P] proposed, not tried.

**Why this one.** Both ends already have models with passing tests: 9 of 9 in `worlds/toy/tests/door.mjs`, 15 of 15 in `worlds/chaosgame/tests/doors.mjs` [M]. It is exact, and it can be seen without a number on screen. Mandelbrot to Attractors is exact too, but needs an axis to be understood.

**What is true.** Start with one heap. Below it, lay a row: a heap wherever exactly one of the two places above has a heap. Go on, and Sierpinski's triangle appears. The dice of the Chaos Game, with three rules, draw the same triangle. For every power of two rows, live cells and dice words match one to one, to the last bit [M]. No picture is swapped: each heap *is* a place the dice can land.

## What one sees, about ten seconds [P]

| Seconds | Picture | Words |
|---|---|---|
| 0 to 1.5 | A flat hand sweeps Toy's bed smooth, as it does in its own show. The grains stay | |
| 1.5 to 5.5 | One heap, then rows below it, falling a row at a time. From 32 rows the eye draws back, and each doubling fits the same frame | *Sand falls where one neighbour lies, not two.* (to be settled when it moves) |
| 5.5 to 7 | Three pigments seep in, one for each rule of the dice. It is still | *Throw dice instead: the same triangle.* |
| 7 to 10 | The three rules bend, the triangle becomes the fern and rises off the bed. The Chaos Game takes over | |

**The still** is the second row at 32 rows, the last three still in the air. It is drawn with the pigments already in, to show the three copies.

**For the picture** (lead, 31 December): smaller heaps in larger rows, but always rounded sand, never dots; the falling row comes down unevenly, as from a hand, not as a wall; the floor is Toy's own bed, not a grey one.

**The last step is a road, not a theorem.** Triangle and fern are true at its ends. Between them every shape is a proper chaos game, but the way is ours. The words must not claim more.

**Back again** (Chaos Game to Toy): fern to triangle, then the rows are lifted from the foot up. Same code, run backwards.

## How it is built

1. Toy's `leave` hands over up to 400,000 grains: place, height, width, colour. It returns `null` today [read]. **Toy's builder.**
2. The door owns that buffer and draws the grains alone while the Chaos Game is built behind. New: `app/src/engine/doors/`, one pass to move grains, one to draw them with the lamp and its shadow. **Mine.**
3. Each grain gets a live cell by number. 1,024 rows have 59,049 live cells, so about 7 grains a cell; 32 rows have 243, about 1,600 a heap. No grain is made or lost.
4. The Chaos Game reads `arriving.grains` and starts from the fern as the door left it, same eye and lamp. It ignores them today [read]. **Chaos Game's builder.** This is the seam most likely to show.
5. Escape, another key or a link ends the door at once and opens the world plainly. Reduced motion: no door, the plain change as now.

## What could fail, first things first

- **Stutter while the next world is built: tried, and there is a way** [M]. 400,000 plain grains, 2560x1440, alone on the chip, frozen copies of both worlds. Building it (0.28 s, or 0.43 with new shaders) cost no late frame in six openings; its very first frame then held the page for 50 ms, every time. Opened first, with half a second more of stillness, all of that falls while nothing moves: no late frame afterwards in 3 of 3. So the door opens the Chaos Game while Toy's last picture still stands, about 0.8 to 0.95 s, and only then starts the sweep.
- **The seam.** The eye, lamp and tone of the two worlds differ. The door must travel from one to the other.
- **Too many small heaps.** At 1,024 rows the holes may turn to shimmer. Stop at 128 or 256 if so.
- **Ten seconds is long** the second time. Play it whole once, then a three-second one.

## Done when

- Every grain counted at the start is there at the end; every heap stands on a live cell, tested against both models, with planted faults.
- No late frames at 2560x1440, alone on the chip; nothing left behind after ten passages.
- Someone who has not been told can say what the two halves have in common.

**Order:** the stutter trial, by itself, now; then, once Toy and the Chaos Game are frozen for their second board and the lead has told their builders what to hand over: the rows alone, in motion; the road to the fern; both seams; the way back.
