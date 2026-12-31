# The engineer: The Chaos Game, round 2

**NOT YET, by one point:** choosing a plant holds a frame for up to 45 ms. The other three things I measured from last time are mended. My runs on memory after closing and on the planted faults had not started when round 3 was frozen; they are done there, so this report says nothing about either.

Seen on `app_cg2`, headless Chrome, this Mac mini, 31 December 2026. Raw output: `review_board/chaosgame_r2/eng/a1.txt`, `t1.txt`.

## Last time's "must change"

1. **A slow spell left it soft for good: MENDED.** Nine seconds of 32 ms frames took it from 1280x720 to 640x360. It was still small 8 and 16 s after, back at full size 24 s after, and stayed there. 0 of 180 frames late afterwards.
2. **Its tests noticed none of my planted faults: NOT CHECKED HERE.** Moved to round 3.
3. **A hidden tab went on sounding: MENDED.** Loudness 0.027 seen; hidden, the sound context is suspended; 0.014 on coming back. Never asked for: nothing sounds. Asked for and hidden at once: nothing sounds. (Told to the page, with frames withheld; not a really hidden tab.)
4. **An uncaught error at each lost device: MENDED.** Every case came back with no error: the show, a leaf held, a leaf just let go, a handful, a plant and a link chosen while the chip was away, the one grain going, stopped and asked for while away, undo, twice in quick succession, and five in a row (130.2 MB and 15 objects each time).
5. **Choosing a plant stops the page: NOT MENDED.** Twelve choices at 1280x720: slowest frame after each 10.3 to 45.1 ms of the page's own code, nine of them over 16.7 ms. With the 1991 screen open, 12.6 to 37.4 ms.

## Must change now

1. The point above. Likely cause, inferred from the source and not proved: the letters are dealt out to the grains in one go, in `picture.js`.
2. "All 49 shapes": three frames of 49 to 54 ms, 3 of 294 late at 1280x720; two late of 479 at 2560x1440 and two of 478 at phone size. The small pictures are drawn one a frame, and some take longer than a frame.

## Frame times

At 2560x1440: the opening 0 late of 3,781, pulling 0 of 481, two plants 0 of 720, near 0 of 360, the one grain 0 of 2,520. Graphics memory 163.4 MB there and 134.9 MB at phone size, the same with a second plant and another shape.

## Not checked

Memory after closing, planted faults, a real phone, Safari, a slower Mac, how the sound sounds.
