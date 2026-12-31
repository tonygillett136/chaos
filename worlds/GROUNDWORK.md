# Groundwork for worlds 2 to 6 (agreed with Tony, 30 December 2026)

Maths, its tests and a short design now; **no finished visuals** until Tony has judged world 1. He may change the look, so nothing here may depend on it.

**Read first:** `design/DESIGN.md` (sections 2, 3, 4 for your world, 6, 7), `design/MUSTS.md`, `app/CONTRACT.md`, the parts of `research/01` to `06` and `reference/` on your world, and `app/src/model/` as the house style.

**Rules**
- **No browser and no graphics chip.** Node and the processor only. Flat pictures written straight to PNG or PPM in `evidence/` are welcome: look at them.
- At most two processes of yours at once, at most 1.5 GB each; others share this Mac. No test file over a minute.
- Write only in `worlds/<yours>/`. Never touch `app/`, `app_r*/` or another world. No git, no publishing, no downloads, no installs.
- Plain ES modules, no build step, no dependencies, no Node-only calls in `model/`: it must run in a page and a worker.
- New code from the mathematics. Read the 1991 source to learn what it did, never copy it.
- 64-bit is the reference. The later WebGPU version will be 32-bit: say where that is enough, prove it with `Math.fround`, and say what to do where it is not.
- Every claim comes from a run, with its sample size, and every phenomenon has a control. Check against analytic or published values where they exist. Mark verified, reported and inferred apart. Plant faults to show that the tests can fail.
- Random visits: thousands of random actions on your state and rules, asserting that nothing becomes NaN, runs away, hangs or cannot be undone. World 1 lost its table for want of this.

**Deliver**
1. `model/`: the mathematics, the rules as plain data (saved, undone and linked like world 1's store), the 1991 version's rules and presets by name, 'almost the same' (the nudge, both runs, what differs, measured) and the finder of the best places, seeds or moments for the opening and demo, with constants.
2. `tests/`: each printing `n of n passed (n expected)`.
3. `DESIGN.md`, two pages at most: the one-sentence wonder; the first minute second by second, with the numbers that prove each event happens; the touch; the must-haves; what the graphics chip must do (grid sizes, bytes, work per frame, estimated and marked so); what could fail. Say frankly if the plan's wonder is weak, and offer a better one with evidence.
4. A reply under 250 words: what is proven, what is weak, the best surprise you found.

**The store is shared (added while you work).** Do not write your own `createStore`, undo, stamps or link envelope. `worlds/shared/store.js` is being written from world 1's. Your world supplies only its definition in `model/state.js`: `{name, version, check, initial, pack, unpack, trim, share}`, pure functions over plain data. Undo restores a saved grid or land where replay would be slow; links replay from the seed. If you have written a store already, reduce it to that definition once the shared one is there.

**The shared store is ready:** `worlds/shared/store.js` (its head has an example). `createStore({name, version, check, initial, pack?, unpack?, trim?, share?, worth?, undo, stamps, longest, budget}, first?)`. A grid or land goes in as `kept`, one typed array, as you leave it: `commit(label, fn, kept)`, `undo(kept)`. Set `budget` in bytes or none are kept. A change event returns `kept`, or null, and then you replay.
