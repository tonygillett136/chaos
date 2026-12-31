# Fractal Forgeries, round 2: the engineer

**NOT YET.** The show itself runs without a late frame at 2560x1440. But "Leave out one drop" lets work pile up on the chip: for four seconds the picture runs some five frames behind the hand, and frames come late. On a slower chip the whole show does that.

Frozen page `app_for2`, headless Chrome, this Mac mini, 31 December 2026, 15:46 to 17:43. Timings alone on the chip; the load of the whole machine stands beside them. Scripts and raw output: `review_board/forgeries_r2/eng/`. My round 1 was never written, so I judge this copy as for the first time and use my figures of `app_for1` only to compare.

## Must change

1. **Work piles up on the chip, and nothing on the page notices.** I timed how long after each picture was handed over the chip had finished it.

   | 2560x1440 | Late frames | Chip done after, middle of each second |
   |---|---|---|
   | Whole show, once round (load 7.1) | 0 of 7,079 | 8 to 15 ms |
   | "Leave out one drop" pressed, 11 s | **8 of 651** | **70 to 87 ms for four seconds,** then 14 |
   | Show, 5 ms of other work beside each picture | 39 of 6,680 | 70 to 91 ms in both rains of the second act, about 14 s in all |
   | Show, 12 ms of other work | 795 of 5,923 | 85 to 117 ms nearly throughout, but for the ball |

   So whoever turns the land in those seconds sees it answer about five frames late. The common measure of at most 2 late frames is broken in the second row.
   - By reading: `runOn` and the quick storm out of sight add steps until a frame comes late (`dt > .022`). By then several pictures are already waiting. `ease` judges by late frames too, so with 12 ms of other work it settled at 1971x1109 with 88 ms still waiting.
   - Mend: count the pictures handed over and not yet finished, add no steps while more than one or two are waiting, and let the size give way on the same count.
2. **The rain is too dear, and the second act made the show dearer.** Chip and page back to back, each second of the show, `app_for2` and then `app_for1` in the same turn (load 7.2 to 7.7):

   | Seconds | `app_for2` | `app_for1` |
   |---|---|---|
   | 9 to 25, first rain | 10.4 to 13.0 ms | 10.0 to 12.5 |
   | 35 to 45, hidden rain | **10.6 to 12.9** | 7.6 to 10.0 |
   | 67 to 74, 81 to 88, rain in sight again | **12.8 to 14.3** | none there |

   Over 9 ms in 89 of 118 seconds. The brief says that the dearest moment of the show does not rise; by my measure it does, from 12.5 to 14.3. The hidden rain costs about 3 ms and not 1.9 (the builder used the chip's own clock, I timed the whole). On this Mac it holds with two milliseconds to spare. I would not stop this round for it, but it must come down before the release.

## The slower chip, as you asked

- **The long wait at 67 s did not come.** With 5 ms and with 12 ms of other work in every picture, both storms were ready: rain in sight 0.1 to 0.2 s after the words, both times. With 12 ms the show was about 2 s behind the clock at its end.
- My stand-in slows the pictures, not each step of water. A chip on which the water is slow too may still wait, as the builder's 27 s show. I did not try that.
- One way to the wait I did see: the device lost at 34 s. The words said "The same rain falls again" for 3.2 s over still land.

## Holds

- **Phone size:** 0 late of 3,599 in the first minute; chip 10 ms at most in the middle of a second (load 5.3).
- **By hand at 2560x1440:** a hand raining, More, planet, mountain: 0 late of 1,498. Full size.
- **Lost device,** 14 cases on the real page: all came back, no errors. A tap, "Different sand", a link and Undo asked for while away were done; in `app_for1` they were lost. Coming back takes .3 to 8.1 s, longer the later in the rain. I stopped watching "Leave out one drop" lost half way before it had finished.
- **Memory:** 216.7 MB at 2560x1440, 240 at most (`app_for1` 150.6 and 178.9); the two hidden lands are the likely reason. 188 at phone size. Ten awkward closings leave 0 MB, 0 objects. Ten trips to Attractors and back: the same 117.2 MB each time, .4 s to return.
- **Kept lands:** thirty new lands one after another bring the page's own memory from 5 to 189 MB, about 6 MB each, for Undo. The code stops at 192 MB (read, not reached). A lot for a phone.
- **Hidden tab:** silent; asked for and hidden at once, silent; stopped, silent.
- **Left alone for five minutes** of its own time: the rivers dry, the land stands, nothing grows on it, no errors (`shots/stay_*.png`).
- **Every button at 1280x720,** 30 of them: handlers at most 1.7 ms, script in a frame at most 6.7 ms, 0 late but for Sound (below). "Leave out one drop" there: 0 late of 659, chip 8 to 14 ms (load 4.3 to 4.6). So the pile of point 1 belongs to the large picture.

## As a visitor

Pictures looked at: 24 at 1280x720 and 24 at phone size. This is the most beautiful of the worlds I have reviewed. Nothing missing or broken. The words are plain. Three that made me stop:
- "The rivers ran in the same places." Then gold lines appear with no word about what they are, unless More is open.
- "Set dimension", with 2.00 beside it: of what? The answer stands three rows lower.
- "wanted, dry, close, far" on the little scale: not to be understood without the text below it. 

## Wishes

- The first press on Sound holds the page for 120 ms (one frame of 117 ms), while six seconds of noise are worked out and the sound is opened. Make the noise beforehand; no sound object is needed for that.
- At 43 s the silver bead ends behind the caption at 1280x720.
- After a lost device late in the show, a word while the rain is worked out again; eight seconds is long.

## Not checked

The builder's 26 still to run, clouds in old links, a chip on which the water itself is slow, a real phone, Safari, a really hidden tab, the sound by ear.

## Added 31 December, 19:55: my nine planted faults

All nine in at once in a private copy; the suites `bench`, `touch`, `hard` (lost and sound), `away`, `clumsy`, `whole` and `live`.

- **Caught, 1:** Redo does nothing (`bench`).
- **Shown but not judged, 2:** the rivers are never heard, and the show begins again with the same storm. `live` prints "rivers 0, 0, 0" and "the show began again with storm 7", and fails neither.
- **Not caught, 6:** Faster does nothing; the hand's rain falls on the other side of the land; Shift rains instead of turning; the wheel goes the wrong way; a kept land does not come back when its picture is pressed; after a lost device the drop left out falls after all.
- **A real fault of the page, found on the way.** `clumsy`, visit 1, ends with "Cannot read properties of null (reading 'wipe')" on the clean `app_for2` too (one run; `world1_r4/eng/clean.txt`). From the code (inferred): while the device is being rebuilt there is no picture, and `compare` in `world.js` wipes it without asking when it already knows the answer.
- **One failure I cannot place:** `whole`, "prepare builds every pipeline", 21. My run on the clean set was cut off before it.
