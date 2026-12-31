# The engineer: Toy Universes, round 1

**NOT YET.** The first minute runs beautifully and closing leaves almost nothing behind. But after a few minutes' play one press can stop the whole page for two to twenty seconds, and a short slow spell leaves the picture soft for good. Both are in `world.js` and `stage.js`.

31 Dec 2026, headless Chrome on this Mac, every browser through the slot, timings with `--alone`. Alone means alone on the chip: other work on the processor went on (load 3 to 8). "Real page" is `app_toy1/index.html#toy.`, under the engine's own host; everything else is `toy.html`. Scripts and raw output: `eng/`.

## Must change (all measured)

**1. The page stops answering when an old story is run again.** 1280x720, story five minutes long at the ordinary pace.

| What the visitor does | The page stops for |
|---|---|
| Undoes more than 20 steps, ripples | 2.0 to 2.1 s for each further undo pressed while it is still catching up |
| Opens a link, then sets a finger down 0.3 s later, ripples | 1.9 s |
| Opens a link, then Copy link 0.3 s later, Swimmers | 20.3 s |

- Left alone it catches up politely: 3.1 s for ripples and 24.7 s for Swimmers, longest gap 40 ms. The stop comes from `settle()`, which calls `hurry(Infinity)` (`stage.js`), and nearly every act calls `settle()`.
- It grows with the length of the story. Inferred: an hour of Swimmers would be about five minutes, stopped or not.
- Fix: never hurry without limit. While it catches up, let a press wait, or stop the running at the point reached; Copy link needs no running at all, the state is already known. For long stories keep a saved bed now and then to start from.

**2. A slow spell leaves the picture soft for good.** I made frames 32 ms long for 5 s, then let go. The picture fell to 80% and was still there 30 s later. `ease()` in `world.js` only ever lowers the level; nothing raises it but opening the world again. Longer spells go on down to 50%. Something else busy on Tony's Mac for a few seconds would do it. World 1 goes back up; copy that.

**3. In a hidden tab the sound does not stop.** With Sound on and the tab hidden, a steady hiss goes on for as long as I listened (16 s), about 25 dB below the sound when seen. The real page does the same. `quiet(true)` only dims the controls, while `HOST.md` says "No sound until false". I hid the tab by telling the page so and withholding frames; I did not hide a real one.

## Frame times: the builder's claim holds

| Whole minute | 2560x1440 | Phone, 780x1688 drawn |
|---|---|---|
| Late frames at real pace | 1 of 3,538, twice | 1 of 3,539 |
| The late one | the first, 67 ms, picture still dark | the first, 50 ms |
| Back to back, worst second | 8.78 ms (both beds, 19 to 25 s) | 3.49 ms |
| Back to back, first bed / creature | 6.3 to 8.3 / 7.1 to 7.7 ms | 2.3 to 3.0 / 2.7 to 2.9 ms |

- The builder said 8.6 ms at worst; I get 8.8. Resolution never dropped.
- The heaviest I could make it, at 1280x720: Swimmers, two beds, four times the speed. 0 of 300 late, but the page's own code took 8.6 ms a frame (10.3 at the 95th in 100). A phone's processor may not keep up there.
- "Phone" is a phone-sized page on this Mac. It says nothing about a phone's chip.

## Memory

- Graphics memory at 2560x1440: 158 MB at the start, 247 with the second bed, 280 after 30 cuts, 282 at most. Phone size: 102, 133, 166, 168. Undo beds are held to 20.
- Ten openings, each closed at a different awkward moment: listeners, controls and sound contexts all gone. **One bed of 1.7 MB is left** when the world is closed with a finger down (`stage.dispose()` forgets `stroke.before`).
- Real page, to Attractors and back ten times: the same 92 MB and 22 listeners each time, one device throughout.

## A lost device

Comes back moving, with chip and model agreeing to a few millionths: in the show, with two beds shown, while a link runs again, and lost a second time during the mending. The real page gives up in words at the sixth quick loss, as designed. Three faults, all rare:

- **Finger down when it goes.** The stroke survives, but Undo then uses a bed from the dead device: two graphics errors, and the sand no longer shows what the model holds. It corrects itself at the next mend, every 600 steps, about 15 s (read, not timed). The real page does it too.
- **Start again, then a loss:** the visitor's own bed behind Undo is gone, without a word.
- **Just after a cut:** "Almost the same" is still offered and does nothing when pressed.

## Can its tests fail? Two of my eleven faults were caught

Planted in a private copy. I ran the suite that ought to notice: `bench`, `sound`, or the first part of `touch`. I did not run every suite against every fault.

- **Caught:** undo beds not freed; the second cut not moved at all.
- **Missed by `bench` (21 of 21, with all six in at once):** NLUKY counting one neighbour too many; a key listener that outlives the world; Undo not bringing a bed back after Start again; links forgetting that a rule was turned slowly; the picture never made smaller on a slow machine; undo beds of a dead device still used.
- **Missed by `touch`:** the words naming the wrong bed; a stroke while two beds are shown marking only one.
- **Missed by `sound` (4 of 4):** notes played by a clock and not by the waves.
- The NLUKY one matters most: `bench` checks the page's rule against the same file, so it cannot see a wrong rule. Compare with the 1991 captures instead.
- **The frozen copy's tests load code from the live `/app/`,** not from `app_toy1` (`bench`, `touch`, `clumsy`). A result on the frozen copy is partly a result about today's `app/`.

## Wishes

1. Free the bed held by a finger on closing.
2. Drop a stroke that was begun on a dead device, or run its undo from the story. Hide "Almost the same" when it cannot work.
3. Keep the visitor's bed through a loss, as a story if not as sand.
4. Tests for each missed fault above, NLUKY first.

## Not checked

A real phone, Safari, Firefox, a slower Mac, a really hidden tab, a visit of real hours (I ran the bed forward instead), how the sound sounds, how any of it looks in motion.
