# World 1, Magnets and Pendulum: who builds what, and how the parts meet

Approved by Tony on 30 Dec 2026. Read first: `../design/DESIGN.md` (sections 3 to 8), `../review_board/design_r1/explorer.md` section d (the interaction specification; **where the two differ, DESIGN.md wins**), and
`../prototypes/look3/` (the approved look: README, model.mjs, look.js, scene.wgsl.js, check.mjs). Open http://127.0.0.1:8798/look3/ to see it. The app is served at http://127.0.0.1:8798/app/ .

## Rules for everyone
- Plain ES modules, no build step, no dependencies, no network requests. New code, or our own prototypes. Nothing copied from others' code; ideas credited in a comment.
- Write **only** in your own folder and your own `tests/` folder. Need a change elsewhere? Say so in your report; do not edit it. If this contract is wrong or missing something, choose the smallest sensible extension and report it.
- Everything runs offline in Chrome. Tests are `node tests/<team>/*.mjs`, finish in about a minute, print a count of checks and exit non-zero on failure. **Each guard must be shown to fail once on a planted fault.** State what a test cannot see.
- Fixed steps; the 64-bit path uses only + - * / and square root. The seeded generator is passed in; no Math.random or Date in anything a link must replay.
- One Mac is shared: at most one browser page each, close it when done, no timing claims while others may be using the GPU. Playwright-core comes from `/Volumes/SSD1/code/research/galaxy_collisions/package.json`; see `prototypes/look3/snap.mjs` for launch options.
- No git commands that change anything. Nothing published. Nothing outside `/Volumes/SSD1/code/research/chaos/app/` is written.
- On-screen words: short, plain, no praise, no exclamation marks, no science words in the first layer. Spelling is British.
- Report: under 300 words. What works, what was tested and how, what is untested, what you need from others.

## The state (plain JSON, the only thing saved, linked, stamped or undone)
```
{ v:1,
  rules:{ magnets:[{id,x,y,q}], k:.5, g:.2, h2:.0625, step:.02 },   // q>0 attracts, q<0 repels; at most 12 magnets; colour and shape follow id
  starts:[{ id, x, y, vx:0, vy:0, r:rulesKey, tag? }],              // everything let go, oldest first; x,y are exact 64-bit
  view:{ x:0, y:0, w:null },                                       // null = whole bed; otherwise width shown, not below 1e-4 on the GPU path
  map:{ show:'drops'|'all'|'none', by:'winner'|'time', merge:null|[id,id] },
  nudge:{ size:.0055, turn:0 },                                    // turn in eighths of a circle
  held:null | {rules, map}, strip:false, speed:1 }
```

## The parts
**model/** (team MODEL; pure, no DOM, runs in node)
- `physics.js`: `accel, step(s,rules), energy, wells(rules)` (resting places and the safe capture test for ANY magnets, recomputed on every change), `run(start,rules,max=60)` -> `{end:id|'none'|'moving', t, steps}`.
- `sim.js`: `createSim(rules)` -> `{runs, drop(start), advance(seconds), finish(run), setRules(rules), on(event,fn)}`. A run is `{id,start,p,s,frac,done,end,t,path}`; draw at p + (s-p)*frac. The show marks a run `lifted` while its ball is being taken off; from then on, and whenever a run is not passed to `frame`, it ploughs nothing. At most 8 swinging; a ninth finishes the oldest at once, never losing it. Events: `drop, caught, none, moving, step`.
- `store.js`: `createStore()` -> `{state, commit(label,fn), undo, redo, stamps, stamp, restore, toLink, fromLink, on}`. One drag is one commit. 100 undo steps, everything undoable including reset, demo and restoring. Links go in the URL fragment, exact 64-bit, versioned; a bad or unknown link is refused politely, never thrown.
- `experiments.js` with `worker.js`: `findEdge(start,rules)`, `ring(start,size,64)`, `precision(view,rules,onPoint)` with counts and error bars, `separation(a,b,rules)`; all cancellable.
- `grains.js`: `grainAt(x,y,view)`, `centre(...)`, whole-number hash identical to the shader's.

**picture/** (team PICTURE)
- `picture.js`: `await createPicture(canvas,{onLost})` -> `{setRules(rules), setHeld(rules|null, wipe0to1), setView(view), setMap(map), setCamera({eye,tx,tz,lens}), frame({runs, patches, fill, slump, ring, dt}), pick(clientX,clientY) -> Promise<{x,y,magnet:id|null}|null>, project(x,y) -> [clientX,clientY], ready, stats, grab(), freeze(), dispose()}`.
- Any number of magnets to 12, attracting and repelling (a repeller differs in shape); 8 bobs; colour by winner or time; two colours merged; zoom by relaying the bed at the new scale; map redraws within budget as rules change, blended over at least 350 ms; hold with a wipe; device loss; resolution tiers; a clear message when WebGPU is missing. No background pass over 8 ms.

**ui/** (team UI)
- `ui.js`: `createUI({root, store, sim, picture, show, sound, experiments})` -> `{say(text), announce(text), dispose()}`. Gestures, foot controls, the look-closer strip, loupe, stamps, keyboard, screen reader, phone. Real HTML controls. Styles in `ui.css`.

**show/** (team SHOW)
- `show.js`: `createShow({store, sim, picture, ui, sound})` -> `{tick(seconds), start(), touched(), idle(), leave(), playing}`: the opening as timed in DESIGN section 4, the finale, the ghost hand, camera moves, patches and slump, demo mode with several layouts, reduced motion. The show never writes to the store's history; adopting it does.
- `sound.js`: `createSound()` -> `{enable(), disable(), on, attach(sim), tick(runs, cam)}`. Off until asked. Made from the motion, no samples. `words.js`: every on-screen sentence in one place.

**x1991/** (team 1991)
- `magnets91.js` (pure whole-number engine: seven layouts, shipped files, faults kept and labelled) and `mode91.js`: `createMode91({root})` -> `{open(layout), close(), dispose()}`: a playable 640 by 480 screen, exact pixels, no fake monitor.

**main.js** and `index.html` (integration: the lead). The loop is: `show.tick -> sim.advance -> sound.tick -> picture.frame`.

## Added while building (30 Dec 2026)
- **Links:** `main.js` replays them. The last start and its near twins swing again; earlier ones finish at once; starts made under other rules stay marks.
- **Undo, redo, restore, start again:** `main.js` calls `picture.forgetFurrows()` and draws every remaining run once at `a: 0`, so its furrow is cut again.
- **picture:** also `slump`, `settle`, `projectBob`, `ready`, `stopped`, `forgetFurrows`; a run may carry `a` (opacity) and `start.tag`; `setHeld` takes a third argument; `pick` also returns `grain` and `held`.
- **Size of the picture** goes down only when our own cost is over budget AND more than a tenth of recent frames are late.
- **ui:** also `time(dt)`, `paused`, `bob`, `setShow`, `setMode91`. **show:** `frame()` is read once a frame.
- **Magnet ids** are 0 to 11, and 0 is a valid ending: never test `if (end)`.


## Round 2 of the board: the wonder in the visitor's hands (30 Dec 2026)
Why: `review_board/world1_r2/rival.md`. Names and shapes below are fixed so that four teams can work at once; put anything else you need in your report.
- **experiments.js (MODEL)**
  - `pair(start, rules, o)` -> `{found, to, size, dir, from, end}`: like findEdge, but does not give up at .5; it goes on outwards over the whole bed until something ends differently. `found:false` only if nothing on the bed does. `size` is the true distance.
  - `dive(rules, {near:{x,y}|null, from:10, to:1e-4}, o)` -> `{found, x, y, steps:[{w, shares}]}`: a centre to fall towards, chosen so that at every tenfold step a view of that width shows three endings (or all there are), none under about 5% of the grains, and structure rather than a few flat wedges. `near` prefers a place close by. `found:false` with a `why` if the rules have no such place (high friction).
- **show.js (SHOW)**
  - `show.pair(a, b)`: two weights, steel at the visitor's start and brass at the twin, let go at the same moment, camera so that both and the fork can be seen. UI makes the starts and commits them; show only stages.
  - `show.fall({x, y, to})`: falls smoothly, unaided; any touch stops it where it is; when it stops it says so through `ui` and the view is committed once. `show.falling` is true meanwhile.
  - A weight let go while zoomed in: the view draws back to show the landing, then returns to where it was. A touch ends it early.
- **show/clip.js (SHOW)**: `createClip({canvas, show, sim, store, sound})` -> `{shapes:['wide','square','tall'], still(shape) -> Promise<Blob>, film(shape, {onProgress, signal}) -> Promise<{blob, type, seconds}>, can:{film}}`. A film replays the last pair, or the last weight, from letting go to rest, with sound if it is on. Nothing leaves the computer.
- **picture.js (PICTURE)**: `setView` called every frame with a steadily narrowing view must look continuous: sharp enough, no jumps, no blinks, no late frames, at a tenfold step every 4 s or so. Runs being drawn must stay right while the view moves.
- **ui.js (UI)**: after a drop the first offer is **Almost the same**, and it is the pair. The plain one-grain nudge is the second offer, **One grain over**.
