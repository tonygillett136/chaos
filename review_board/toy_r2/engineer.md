# The engineer: Toy Universes, round 2

**NOT YET.** Everything of last time that I measured is mended. But my first complaint was not measured on this set, as agreed, and the suites noticed none of five new planted faults.

Frozen page `app_toy2`, headless Chrome, this Mac mini, 31 December 2026, 11:30 to 13:00. "Real page" is `app_toy2/index.html#toy.`. The first minute is about to be replaced, so I did not time it. None of these runs was alone on the chip; the numbers of milliseconds below are therefore upper guides, not records. Scripts and raw output: `review_board/toy_r2/eng/`.

## Last time's "must change"

1. **The page stops answering when an old story is run again: NOT MEASURED.** To be done first of all on the next set. Read in the source, not seen: the unlimited run is gone, a press now stops the story where it has got to, Copy link runs nothing, and beds are set aside every 600 steps.
2. **A slow spell leaves the picture soft for good: MENDED.** 1280x720, frames of at least 32 ms for 5 s: one step smaller, back at full size within 6 s, and it stayed there for the 30 s I watched (`b.txt`).
3. **A hidden tab goes on sounding: MENDED,** on `toy.html` and on the real page. Loudness .044 seen; hidden, the sound is suspended; .041 to .043 on coming back. I told the page it was hidden and withheld its frames; I did not hide a real tab.

Also of last time:

- **A bed left behind when closed with a finger down: MENDED.** Ten awkward closings leave 0 MB, 0 objects, no listeners, controls or sounds. Closed in the middle of a read-back, one buffer of 0.8 MB was still there 0.7 s later and gone at the next look.
- **The three faults after a lost device: MENDED.** Finger down when it goes: Undo gives a sound bed, no graphics errors, on the real page too. The visitor's bed behind Undo survives. "Try a tiny change" just after a cut works. Every other case came back, ten losses in a row on `toy.html` among them, with chip and model agreeing to 2 millionths.
- **The tests could not fail: MENDED BUT.** The builder's thirty faults are his own report; my five new ones were all missed. See below.

## Must change

1. **Five planted faults, none noticed.** All five at once in a private copy: panel 30 of 30, bench 21 of 21, touch 20 of 20 passed. I checked on that copy that the first four really show or act; the fifth I only read.

   | Fault | What a visitor would get |
   |---|---|
   | The foot may not wrap on a phone | "New pattern" stands at -161 to -46 px, off the screen, and "Try a tiny change" is cut off |
   | "Try a tiny change" and "New pattern" have opacity 0 | Buttons that nobody can see |
   | Every starting pattern gives one long wave | "Ring" chosen, a ridge comes |
   | "Copy link" copies an address with nothing in it | A dead link (served to the suites, not pressed by me) |
   | The Sound button never shows that sound is on | No sign of it |

   The fit check asks whether a sentence lies over the buttons. It never asks whether the buttons are inside the window, or can be seen.

## Looked at, and holds

- The real foot of the page fits with all four things in it at 390x844, 360x640, 320x568 and 1280x720.
- 44 buttons and choices at 1280x720: the slowest press held the page 25.5 ms (Hodge), most 15 to 18 ms. No gap between frames over 16.8 ms.
- No errors on any page.

## Words, as a visitor

- One thing has two names. The button says "Swimmers", the lines say "small waves", and the help for "range" says "bigger swimmers". Choose one.
- "At 1, a worm stays calm when there is exactly one more worm out than the Alarm number." I had to read it three times.
- "How much waves hold each other back" sounds odd. "How strongly" would do.
- "14 with the shifted one": "with the moved cut" is plainer.
- The rest reads like a person wrote it.

## Wishes

- The presses of 15 to 25 ms are one frame each. Laying the bed out in two frames would leave room on a slower machine.

## Not checked

The first minute, its timings and its look; pictures drawn against frames; Undo and links over long stories; the builder's thirty faults; a real phone, Safari, a slower Mac; the sound by ear.
