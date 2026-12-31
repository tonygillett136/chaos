# Engine plan: what leaves World 1 before World 2

30 December 2026. A plan; nothing in `app/` has been changed. Marks: **[ran]** I ran it, on a scratch copy; **[read]** read in the code; everything else is judgement. No browser was used.

**Shape.** Code goes in `app/src/engine/` and `app/src/worlds/<name>/`, because `tools/serve.py` serves only `/app` from this folder [read]. The engine is a **host** (page, device, links, doors) and a **library** (sand, colours, controls, sound). It is not a renderer that worlds plug into.

## 1. Every file

| File | Goes to | Where to cut |
|---|---|---|
| pendulum.js; model/physics, sim, worker, questions; picture/sheet, swings, marks, fall; wgsl/swing, ground; ui/names, gestures; show/show, words, scenes, starts; all of x1991 | pendulum | whole (GPL-derived 1991 files stay in their own folder) |
| model/grains; picture/bed, gpu, keep, tiers; show/hand, clip | engine | whole; clip's file name is passed in |
| main.js, index.html | engine host | `sorry onFail late loop close quiet` stay. Out: the magnet words in `SAY`, the fixed `import('./pendulum.js')`, `createMode91`, the page title |
| model/experiments | split | job runner (`waiting here hand ask stopAll`) to engine, worker address passed in; named questions stay |
| model/store | split | engine: field checkers, `freeze thaw pack unpack sum seal`, the link envelope, `createStore`. Pendulum: `LIMITS initialState check* newStart rulesKey` and the packing of starts. `createStore` knows about `starts` in four places (`share`, `gone`, `restore`, `fromLink`); each becomes a function passed in |
| picture/pigments | split | engine: `PIGMENTS BARE lch toLinear toHex`. Pendulum: `NO_MAGNET STILL_MOVING TIME_RAMP slotOf outline shape*` |
| picture/picture | split | engine: screen texture and `size`, timing (`stamp resolve pace`), error list, finish pass, `grab`. Pendulum: the rest, including `bobs coat trim second LOOKS` |
| wgsl/common | split | engine: hash, `GRAIN`, `FULLSCREEN`, `TONE`. Pendulum: the uniform struct, `RECORD` |
| wgsl/finish | engine | needs its own small uniform block; today it reads pendulum's `u.misc`, `u.eyes`, `u.view`, `u.wipe`, `u.tune` |
| wgsl/sheet | split | engine: `SMOOTH_X SMOOTH_Y SHRINK`; the rest stays |
| wgsl/scene | split | engine, as text snippets: `lamp viewOf sphere rod clump` and lamp colours. The march, shading, `TOUCH` and `GRAINS` stay |
| ui/field | engine | whole, once `num` leaves lines.js |
| ui/view | engine | `WHOLE` and `MINW` passed in |
| ui/plots | split | engine: `mk sup frame line hover`; the plots themselves stay |
| ui/lines | split | engine: `num cards` and general sentences (undo, link, film, sound, failure) |
| ui/strip, ui.css | split | engine: `h btn press radios`, tabs, edges; the time, keep, film, notes and keys pages. Pendulum: numbers, layouts, map, compare, `PRESETS` |
| ui/ui | split | engine: speaking, draft (`edit settle push`), pages, undo, stamps, link, films, pause, sound, fading. The rest stays, such as `letGo nudge pairUp findEdge drawLoupe placeTags drawInk paintStamp describe fallIn` |
| show/sound | split | engine: context, limiter, `noise gain tone glide enable disable stream`. Pendulum: `catchNote apart` and the voices |
| show/frame, travel | split | engine: `axes ball seenAt tied inBounds bounded safeBox fit`; `plain decades between below lean`. Pendulum: `heightOf BALL pathOf hillsOf`; `forkOf shows viewOfFork` |

## 2. The interface

```
world = { name, title, needs: {features, limits}, open(host) }
host  = { canvas, gpu: {device, format, timed, scope}, root, link, arriving, calm, onFail }
open -> { ready, frame(dt), quiet(on), openLink(text), furnish(gpu), leave(), dispose(), old1991?, parts }
```

`furnish` rebuilds the graphics after a lost device. `leave` returns a handful of grains for a door. `parts` is for tests. Everything else is library, and a world may ignore any of it:

- **Bed**: grain lattice, laid-sheet tiers, lamp, tone, finish. A world draws its own height and shading into one half-float picture (light in rgb, distance in a); the engine's finish does focus, tone and dither.
- **Store**: `createStore({name, version, check, initial, pack, unpack, trim, share, worth, budget})`, written in `worlds/shared/store.js`. World 1's links must stay the same to the byte.
- **Controls**: strip shell and general pages; the world supplies its own pages. **Show**: the world's own, answering `tick start touched idle leave playing frame studio`; films need only `studio`. **Sound**: one bus, the world's voices. **1991**: optional, wholly the world's.

Checked on paper against each world:

| World | Fits | Breaks |
|---|---|---|
| Toy (live grid) | host, strip, tone, films | State is the grid itself: a link must be seed, rule and timed cuts, and undo needs a saved grid or a replay. No separate `sim`. The bed is repainted every frame, at unknown cost |
| Attractors (dust in air) | host, store, strip, finish | No bed: no height, no lattice, no pick. Shadow comes from a density map; the lamp is higher (38 against 14 degrees). `{x, y, w}` is not its camera. The logistic map is a second, flat picture |
| Mandelbrot (deep zoom) | host, bed, tiers, strip | Ordinary numbers run out of digits. Its team keeps places as decimal text; the shared store must allow that. Black glass is a new material |
| Chaos Game (falling grains) | host, store, tone, sound | One grain per lattice cell fails: grains pile up and are reused, and the pile makes the height |
| Forgeries (water on land) | host, strip, finish | Undo has the Toy's problem. Heights need 32 bits; the bed uses 16. Water and wet sand are new materials; two lands show at once |

So only the host, strip shell, finish, sound and films serve all six. The store's undo, stamps and links do too, but what is kept differs. The bed serves two fully (pendulum, Mandelbrot) and lends pieces to the rest.

## 3. One device, memory, doors

**Today** closing World 1 frees memory by destroying the whole device [read]. On a stand-in device that records every call, with a 1280 by 720 window, 34 buffers and textures (167 MB) were still held when `dispose` was called, and none was freed one by one [ran]. On a shared device all of that would leak, with nothing on screen to show it.

**Then:**
- The host owns the device, the canvas set-up and the keeper that recovers from loss. It asks for the features any world needs, if the adapter has them, and each world must cope without.
- A world makes everything through `gpu.scope()`, which notes each buffer, texture and query set. `scope.free()` destroys them all. Work that finishes after closing (a mapped buffer, a compiled pipeline) must check the scope is still open.
- Errors on the device are charged to the world that is open. After a loss, the host makes a new device and calls `furnish`.
- Only one world is open at a time, apart from the length of a door.

**Doors.** `freeze({grains: true, buffer: true})` already gives about 400,000 grains at 32 bytes each (place, height, width, colour), roughly 13 MB [read]. The order:
1. The old world hands that buffer to the door, which then owns it, and is disposed.
2. The door alone draws and moves the grains while the new world is built behind.
3. The new world gives a resting place for each grain and takes over.

If the device is lost on the way, open the new world plainly. Each door keeps its own mathematics. Whether building a world makes the grains stutter is unknown until tried.

## 4. The move, in steps

I rehearsed step 1, and the unsplit files of step 2, on a copy. A script moved 47 files and rewrote 131 import lines. The stand-in device then received the same 102,305 calls in the same order, and the tests I ran on the moved copy passed at their usual counts: sim 22, store 16, woken 20, additions 14, long 15, units 69, show 212, 1991 175 [ran]. Not run on the moved copy: physics, falling, visits, guards and everything needing a browser.

| Step | What | Proved by |
|---|---|---|
| 0 | Freeze `app/src` and record all counts. Put test paths in one list. Add the recorder as a test. Add "open and close ten times": memory, listeners, workers and frames return to the start, with planted faults | the whole suite, twice |
| 1 | Move everything except main.js and index.html to `worlds/pendulum/`, unchanged | recorder identical; whole suite |
| 2 | Move unsplit files to `engine/`: gpu, keep, tiers, bed, grains, hand, clip, then field with `num` | recorder; care, live, clip, units |
| 3 | Split plain code: store, jobs, pigments, frame, travel, sound, plots, view, lines | store, show, sound, units, engines; a saved set of links unchanged to the byte |
| 4 | Split shaders and picture.js; finish gets its own uniforms | grain, edges, press, hills, parity, fall. The recorder will differ here; read the differences |
| 5 | Host owns the device; scopes; `furnish` | ten times; care (lost device, memory), live, meets |
| 6 | Split ui.js, strip.js, ui.css | touch and units with their faults, smoke, meets, wonder |
| 7 | World chosen by the link's name; `leave`; a tiny test world opened after World 1 and back | meets, ten times, old links |

**What the script cannot move.** Seventeen test files name source paths in plain strings, many as planted faults; those paths must change in the same step as the files. `show/guards.mjs` copies only `src/show` and `src/model`, so it fails once the show imports from `engine/`; make it copy all of `src` in step 0.

**The recorder** takes about three seconds and needs no graphics chip. It caught three of four planted faults; the fourth concerned a lost device, which it never plays. It cannot say whether a picture is right. It and the move script are in my scratch folder, which may be cleared: `/private/tmp/claude-501/s/596039168403/scratchpad/record.mjs` and `move.py`.

**Together or alone.** Steps 0, 1, 5 and 7: one person each. Step 3: up to four people, one file each. Steps 4 and 6 can run side by side once 3 is in, one person each.

**Riskiest: step 5.** Its faults are silent, and today's tests pass partly because destroying the device hides them. That is why the ten-times test comes first. Second is step 6: ui.js is about 70 functions sharing some 50 variables, and cutting it can break rare sequences of touches. World 2 could start after step 5, with 6 finished alongside.

## 5. What not to share

- **A renderer.** Only two worlds have a bed that is laid and stays put. Share snippets and the finish.
- **A `sim` interface.** Swings, a grid, dust and water have only "advance" in common.
- **A camera type.** `{x, y, w}` suits flat beds only.
- **show.js.** Write World 2's separately, then compare.
- **Gestures.** A drag moves a magnet here, cuts a wave in the Toy and turns the view in Attractors. Copy the file for World 2; share it when two copies agree.
- **fall.js, grain records, pick, `rulesKey`, words, the 1991 shell.** Each encodes one world's mathematics or licence.

Rule: something moves to `engine/` when a second world uses it unchanged. The exceptions are the host, device and store, which must be single from the start.

## Decisions for Tony or the lead

1. **When to freeze `app/src`.** I suggest straight after checkpoint 2. `show.js` and `guards.mjs` changed while I was rehearsing.
2. **Undo in the Toy and Forgeries.** Restore the exact grid or land (costs memory), or replay from the seed (costs time)? I suggest a few saved grids for undo, and replay for links.
3. **Start World 2 after step 5, or wait for all seven?** I suggest after step 5.

## Open

- **257 MB kept after a fall, now and then.** On a phone-sized page, 8 of 9 measured runs of the frozen `app_r6` held 170 to 173 MB ten seconds after a fall ended; the ninth held 257 MB in 43 things, and was back to 160 MB on the whole bed. Older than the engine; cause unknown. `tests/picture/care.mjs` would fail in such a run.
