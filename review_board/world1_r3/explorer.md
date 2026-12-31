# World 1, round 3: THE EXPLORER

**NOT YET, for one fault:** letting go twice while zoomed in can empty the screen, and only a reload brings it back. Everything else I was asked about would pass.

Tried on the frozen copy `app_r3b`, headless Chrome at 1280 by 720, scripted real mouse and key events, one page at a time. Pictures are in `explorer_stills/`.

## Must-fix

**The table vanishes if you let go again while a landing is being shown.**

1. Show the whole map and go close (width 0.001 or 0.0001; by typing the width, or by Fall in and Try it slippery).
2. Let one go. The view draws back to show where it lands.
3. About a second after it settles, while the view is still drawn back, press the sand again.

*Seen:* the picture goes to an empty dark brown and stays so. It happened in all five fresh visits where I did this, at frictions 0.2 and 0.12 and at two different places for the second press.
- It was still dark 40 seconds later.
- Undo, pressing the sand, M and Whole did not bring the table back. Start again gave an empty lighter brown (`34_dark_start_again`).
- Reloading did. The buttons kept working and no page error was reported.
- Control: three drops in a row at width 0.0001, each after the view had gone home, were all fine.

*Why it matters:* a drawn-back view looks like the ordinary table, so pressing it again is just what an explorer does. I did it by accident on my first deep drop, aiming at where "Almost the same" should have been.

*Cause:* not found. The code sends the view out a second time while it is already out (`out()` in `show/show.js`), so I would look there first. That is inferred.

*Would satisfy me:* the second press lets go or is ignored, the table stays, and a test makes that press.

## Is anything lost?

- **Nothing I relied on is gone.** Find the edge has moved from beside the weight to the Compare page and the E key. That is one step further, and fair: "Almost the same" now does the more surprising thing.
- **N has changed meaning,** to one grain over; P is almost the same. Only someone who learned the old key will notice.
- **My three wishes are done.** After the numbers ran out it said "That is the last digit our numbers have. The edge lies closer still." The time scale is properly spaced. Find the edge and Go on from there stayed in reach through six presses.
- **Almost the same** let two go 12 grains apart. They shared one furrow, then split red and blue. This is the best new thing on the page.
- **Keep this** made a picture. I did not make a film. A copied link carries `#pendulum.1` and opened with my starts.

## Does the fall reward someone who knows the subject?

Yes, on the slippery table. The first fall stops 100 times closer after about ten seconds, on a few broad bands, and feels like an anticlimax. The slippery one goes 100,000 times closer in about half a minute, and on the way single lines keep opening into sheaves of lines (`12_b10`, `12_b14`). That is what I read the book for.

Straight bands do not disappoint me. Any smooth curve looks straight close up; the detail lies *across* the bands, not along them. The page should say so, because someone expecting Mandelbrot curls will think it has run dry.

"Closer in, the edge is plainer. A slipperier table may go deeper." is right for that table and dull. It reports a lack and gives no reason. "100,000 times closer." gives a figure and nothing to picture.

### My wording

At the first stop:

> Fewer stripes in here. Friction stops the weight before it can fold them finer. A slipperier table may fold more.

At the end of the slippery fall:

> 100,000 times closer. This whole view would fit inside one grain of the map, about 50 times over.

What these rest on:
- *Fewer stripes:* the project's own count at friction 0.2 is 64 edges a line on the whole bed and 5.6 at width 0.1. I read that in the log and did not recount. It was one place, so keep "may".
- *Friction and folding:* the accepted explanation, not something I tested here.
- *Fifty times:* a grain is 0.0055 wide and the view 0.0001, so 55 across. It holds only at that width and on the whole map, so it should be worked out from the real width.

## Wishes

1. The two sentences above.
2. **Try it slippery starts again somewhere else.** It went from (1.056, 1.240) to (1.543, 0.893), with a few seconds of bare sand between. Falling at the same place on both tables would show that friction makes the difference.
3. While a landing is shown, "Almost the same" is hidden. A press there lets a new one go instead.

## Not tested

A film, the fall on other layouts, real phones, a physical mouse or trackpad, sound, and a screen reader. I did not repeat the round 2 must-haves table line by line.

---

# Final check, on `app_r4`

**PASS.** The must-fix above is closed. I could not lose the table again.

Same method as before. After each press or change I measured the screenshot, because an empty table gives a far smaller file (9 to 18 KB on `app_r3b`, never under 150 KB here). I looked at a handful of the pictures by eye, not all. Pictures are in `explorer_stills_r4/`.

## Trying to lose it: 64 checks, none empty

| What I did | Checks |
|---|---|
| My own case at widths 1, 0.01, 0.001 and 0.0001, pressing 0.3 to 2.2 s after it settled and once in mid swing; then ten quick presses | 16 |
| At width 0.0001: almost the same, one grain over and find the edge, each pressed again during the landing; undo, and six undos in mid swing | 15 |
| Three presses in a fall; undo and M in the slippery fall; press during a landing, then Fall in | 7 |
| A link copied at width 0.0001, opened fresh, pressed twice, then opened again | 5 |
| Dragging where a magnet stood during a landing; three layouts in mid swing; four magnets added deep; 14 undos and 14 redos; hold, swap, pause; resizing the window; keys and wheel during a landing; Start again | 20 |
| Making a film | 1 |

No page errors appeared.

## The other changes

- **The fall:** "Closer in, fewer stripes. A slipperier table may go deeper." is short and true. The first fall went 1,000 times closer this time.
- **The deep sentence:** "This whole view would fit across one grain of the map about 55 times." It is the line I hoped for, and it appears at the right moment.
- **More** is a plainer name than Look closer.
- **The film** was saved as 14 s of 1920 by 1080, and its last frame is the whole map with both weights at rest (`55_film_end`). A fine ending.

## Wishes

1. **Close up, "Almost the same" does not look almost the same.** At width 0.0001 it said "About 1,200,000 grains to one side." That is about 0.07, the same step as on the whole bed, but some 670 screen widths at that zoom. Deep in, it could look for a nearer partner first.
2. **One big number has no commas.** Find the edge at that depth says "about 1224580 grains".
3. Still open from above: Try it slippery falls at a different place.

## Not tested

Real phones, a physical mouse or trackpad, sound, a screen reader, and films made in other shapes or while zoomed in.
