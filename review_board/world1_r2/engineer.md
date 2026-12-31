# World 1, round 2: the graphics engineer

30 December 2026, first look. **NOT YET.** What a visitor on this Mac meets is sound. The page hides its own failures, and nothing in it can yet be left for another world.

**[R]** run by me on the frozen copy, headless Chrome, M4 Mac mini. **[C]** read in the code. **[D]** from documents. **[I]** inferred.
No frame rates measured. Scripts and stills are in `eng/`. Line numbers are in `app_r2/`.

## Must-fix: a visitor would meet it

**1. When the picture goes wrong, the page says nothing, and can show a false map.** [R]
- I made the browser refuse one shader, the one for four magnets, then added a fourth magnet with the whole map on. The new magnet's mark appears, but the map stays the
  three-magnet one, for good and without a word (`eng/refused-shader.png`). The refusal is an unhandled rejection and never reaches `stats.errors`. `src/picture/sheet.js:85` has a `then` and no `catch`;
  `picture.js:48` also keeps the failed promise, so it is never tried again.
- I made drawing throw on every frame: 89 errors in 1.5 s, no message. `src/main.js:57` asks for the next frame first and catches nothing.
- Graphics errors go to `stats.errors` and the console (`picture.js:37`), and nothing in main, ui or show reads them. The list has no limit. [C]

*Fix:* one `fail(where, error)` route. Retry once, then use the existing `sorry` box. If a map cannot be made, clear the old one.

**2. A slow start is an empty brown page.** [R] With the graphics device held back 9 s, at 6 s there were no words and no controls (`eng/slow-start.png`). `main.js:28` waits for the whole picture before making the controls
(`:32`). A script that fails to load shows the same blank page: `index.html` has words only for JavaScript turned off. [C]
*Fix:* a line in the HTML itself, shown after about 1.5 s and removed by the first picture; after about 15 s, offer 1991.

**3. The sixth lost device ends the page.** [R] Five losses recovered well. The sixth gave "The graphics chip stopped responding". `picture.js:212` counts losses over the whole visit and never resets. A page left open
for days, or a phone that drops the device in the background, could reach six [I].
*Fix:* reset the count after a minute of good frames, and wait for the page to be visible before rebuilding.

**4. Firefox never lowers the resolution.** The size controller is fed only by graphics timers (`picture.js:200`). MDN's data lists `timestamp-query` as absent in Firefox and present in Safari 26 [D]; an open correction to that data says
Firefox has it, so check. Without timers a slow computer stays at up to 2.3 million pixels, however late its frames [C]. DESIGN section 8 promises otherwise.
*Fix:* without timers, step down on late frames alone, and step up rarely.

## Must-fix: it would cost the later worlds dearly

**5. There is no such thing as a world.** `main.js` is world 1.
- Nothing can stop it: the loop has no way out, and its `hashchange` and `visibilitychange` listeners are anonymous (`:46`, `:53`, `:57`).
- I disposed every part that `W1` exposes. The loop still asked for 59 frames in the next second, and both listeners and the 1991 screen remained [R].
- Disposing while the picture rebuilds brings a device back to life [R]: `picture.js:210` does not look at `gone` after `build()`.
- `show.dispose()` leaves its `sim` and `store` listeners (`show.js:101-108`, `:224`), and nothing calls `experiments.stopAll()` [C].
- `freeze()` returns a flat bitmap (`picture.js:242`). DESIGN says a door moves the **grains**.
- The device, shader checks, size controller, lamp and finish live inside `picture/`, next to magnets. A second world would copy them or import world 1.

*Fix, before world 2 starts:* `engine/` (device and recovery, controller, light, finish, link, undo, failure route) and `worlds/pendulum/` with `start, frame, freeze, dispose`. `freeze` gives grain positions and colours. One device passed in, not one per world.
Test: open and dispose ten times; listeners, frames, workers and graphics memory must return to where they began.

**6. Links do not say which world they belong to.** `store.js:35-45` writes `1.checksum.state`, where the state is the pendulum's and unknown fields are refused. Links people share will outlive this version.
*Fix now, while none are out:* put the world's name in the link. It is about one line today.

**7. The only test of the real page can pass while the page is broken.** [R] `tests/whole/smoke.mjs` is the only pass-or-fail test that opens `index.html`; the other suites use their own pages. I planted four faults together (`eng/broken.diff`):

| Fault | What a visitor gets | Smoke test |
|---|---|---|
| Canvas hidden on narrow screens | No picture on any phone | passes |
| `experiments` not handed to the controls | "Send it elsewhere" always says "That did not work here." | passes |
| `sound.tick` removed | None of the sound that follows the motion | passes |
| 1991 closing does not wake the sand | The sand is frozen for good | passes |

**21 of 21 passed.** The good copy also gives 21 of 21. I ran the jobs one after another; nothing else in the test changed. `eng/broken_shown.mjs` shows three of the faults are real; the sound one is from reading.
*Fix:* add to smoke: a phone-sized page with a pixel check, one press of every visible control with its effect, sound level above zero, 1991 opened and closed, one lost device.

## Wishes

- **Phone memory** [R, counted from sizes asked for, without the canvas's own buffers]: 172 MB on a phone-sized page, 276 with something held, 339 at the peak of pressing Hold. On the desk 178, 282 and 345. The bed is the same size
  everywhere. **Becomes a must-fix if a real phone reloads the tab**; nobody has tried one. Cheap savings: free the old layer before copying the next, and a smaller bed on phones.
- **Coming back to a tab** [R, by moving the clock]: after ten minutes away, demo mode starts at once over the visitor's sand. A press brings theirs back. Reset the idle clock on return.
- **Long visits** [R]: finished bobs are never dropped: 300 kept 16 MB of paths. The 4,097th start is refused with an exception nobody catches. Each Hold also leaves three small buffers behind (`picture.js:159-160`) [C].
- **Safari on a Mac**: a trackpad pinch arrives as WebKit's own `gesture` events [D], which nothing here handles, so it may zoom the page instead of the sand [I].
- **Structure for screen readers** [R]: real buttons, good names, sensible order. No heading and no main landmark. The "sorry" box does not take focus, and the controls behind it stay live [C].
- **Code width**: `ui.js` has 107 lines over 200 characters and `picture.js` 59, the longest 609. Reviews, diffs and error line numbers all suffer. Run a formatter before world 2.

## What is good

Explicit bindings and checked shaders. Recovery from a lost device keeps the visitor's sand. No growth in graphics memory after repeated holds, beyond those small buffers. Rotation is right on a phone-sized page, and the size is read every frame, so a
change of screen should be too [C]. The controls remove all their own listeners. Sound stops in a hidden tab [C]. Without WebGPU, 1991 opens. Bad links are refused politely.

## Who can open it, from documents

Chrome 113 on Mac and Windows; Linux newer and only on some chips. Safari 26. Firefox 141 on Windows and 145 to 147 on Apple silicon; not Intel Macs, Linux or Android. All others get the message and 1991.
Sources: MDN browser-compat-data and the gpuweb Implementation Status page, read today. **Not tried:** Safari, Firefox, a real phone, a visible window, real sleep.
