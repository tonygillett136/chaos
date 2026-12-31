# The Chaos Game, round 1: the engineer

**NOT YET.** Smooth and sound after a lost device, but: a slow spell leaves it at a quarter of its pixels for good; its tests noticed none of 11 planted faults; and a hidden tab goes on sounding.

Seen on the frozen page (`app_cg1`), headless Chrome, this Mac mini, 31 December 2026, 03:40 to 05:47. Scripts and raw results: `review_board/chaosgame_r1/eng/`. Complete: the second part (hidden tab, long stories, ten openings, phone) has been added.

## Must change

1. **Sharpness only ever falls** (`world.js`, `ease`; BUILD.md says it must climb back). 1280x720: I made each frame at least 32 ms long for 9 s, then stopped. 1280x720 became 640x360, and was still 640x360 at 8, 16, 24 and 32 s, with 0 late frames of 180 at the end. `eng/slow.mjs sharp`.
2. **The tests noticed none of 11 planted faults**, put together in a private copy: hand 17 of 17, bench 27 of 27, clumsy (14 s a visit) 8 of 8 all passed.
   - Seen live in the page (`eng/faults.txt`): a handful pressed at 1.5 falls at -1.5; Undo of a handful leaves its plant standing; a link forgets the handfuls; Faster does nothing; the wheel does nothing; Even out does nothing; "It makes a different plant."; closing leaves 114 MB on the chip.
   - Known only as edits: the picture never gives way on a slow machine; the note never sinks as the stem bends; every plant of 1991 is the next one in the list.
   
   So "closed and opened ten times, nothing left behind" counts elements on the page, not memory, and the 1991 test shows that something is drawn, not that it is the plant named. The faults to try again: `eng/plant.py`.
3. **A hidden tab goes on sounding.** `quiet(v)` in `world.js` only dims the controls. Real page, told it is hidden and given no frames: loudness (rms) .027 seen, .018 hidden after 2 s, still .018 after 10 s. Sound asked for and the tab hidden at once: it starts up while hidden, at .049. The page behind the 1991 screen takes the same path. Never asked for, or switched off: silent, also after showing again. `eng/hidden.mjs`.
4. **Every lost device throws an error nobody catches.** The host calls `furnish(null)`; `furnish` goes straight on to `gpu.device`. Seen at every loss on the real page, 17 in ten runs: "Cannot read properties of null (reading 'device')". The picture still comes back, but by luck of the order. Return after letting go.
5. **Choosing a plant of 1991 stops the page for up to 23 ms** at 1280x720 (12 tried: 3.8 to 22.6 ms in the next frame) and 29 ms once at 2560x1440. No frame was late here, because the chip was idle; a machine half as fast would show it (inferred). BUILD.md allows "a few ms". Moving the pointer over the plant cost up to 10 to 16 ms in the frames that look for the nearest grain. `eng/slow.mjs press`, `eng/t2.txt`.

## What I found good

- **Lost device, real page.** In the show, a leaf held and pulled while away, let go while away, a handful thrown while away, another plant or a link opened while away, undo while away, stopped, a second loss while mending or 0.1 s later, five losses 2 s apart: every one came back with the right state, drawing, and what was done meanwhile was kept. 125.5 MB each time.
- **At its own pace, 2560x1440.** Late (a gap over 21 ms): 0 of 3,781 in the opening 63 s, 0 of 481 pulling a leaf, 0 of 720 with two plants. The world skips a picture when two are waiting, which a gap would not show, so I counted pictures too: 3,780 of 3,782, 482 of 482, 721 of 721. Pointer moving over it 0 of 301, another plant 0 of 600 (both taken again after the 04:23 mistake). Phone size (780x1688): 0 of 3,781, 1 of 481, 0 of 720.
- **Back to back, 2560x1440, ms a picture, worst second:** opening 10.19 (17 s in; also 10.03 at 7 s), two plants 9.15, eye drawn as near as it goes 10.74, the dearest of the plants on offer 9.37. The builder says 7.5 to 8.9: it is about 9 for most of the minute and over the 9 ms budget in 26 of its 62 seconds. It fits a frame of 16.7 ms. Phone size: 7.27 at worst.
- **What is left.** Ten openings closed at awkward moments: 0 MB, 0 objects, no listeners, controls or sound. Ten round trips to Attractors on the real page: 125.5 MB each time, about 0.26 s to come back. Held: 158.7 MB at 2560x1440, 130.2 MB at phone size, the same with two plants.
- **Long stories.** 300 handfuls, then 100 undos, one a frame: 0 late. The link is 15,330 letters and opens in 2.5 ms.

## Wishes

- Stopped, it still hums (.009 against .025 going). It may be meant; a stopped picture that sounds reads as a fault.
- 37.7 MB of the memory is a buffer of ones, kept only to clear two others by copying (from the code). A small clearing pass would save it on a phone.

## Not checked

A real screen, a real phone, Safari, a slower chip, a real driver crash (I destroyed the device), the sound by ear, the 48 rule sets against the book, and its suites on the untouched copy.
