# World 1, the magnets, round 4: the explorer

**NOT YET, by three small things**, all of them about what happens around "Show me". The explanation itself is the best addition since the map. Your own work is never lost, but twice the page hides it, and once it says something false.

Five visits to `app_r7`, 1280x720, mouse and keys, on a shared chip. No errors on the page. Pictures are in `explorer_pics/`.

## Last time's list

My last verdict was a PASS with one old fault to guard.

| | Verdict | How seen |
|---|---|---|
| Letting go twice while zoomed in emptied the screen for good | **STILL MENDED** | Widths 0.001 and 0.0001, twice each: press, wait for the landing, press again after 1 s. All four pictures full, view and weights right |
| "About 1224580 grains" had no commas | **MENDED in the source** | Not seen on the screen |

## What must change now

**1. The page can say something false about two weights.** (`false_sentence.jpg`, seen once in one try)
Open the explanation. "Let two weights go side by side", Show me, wait: "The first weight stopped at the red magnet. The second ... at the blue one." Right. Press Ctrl or Cmd Z. Then "Do the same in a broad patch of the map", Show me. Both weights go to gold, as my own run of the model confirms. The page says: **"The first weight stopped at the red magnet. The second started one grain away and stopped at the gold one."** It is the opposite of what is being shown, beside a text that says they stop at the same magnet.
Without the Undo the sentence is right. Cause, read in the source: after Undo the new weights get the numbers of the old ones, and `ends` in `ui.js` still holds how the old ones ended. `dropLast()` does not clear it, as the ordinary letting go does. In another visit the same order of presses ended with "The weight stopped at the gold magnet again", for two weights.

**2. After "Show me" there is no Undo in sight.** (`w4_moreundo.jpg`)
I had moved a magnet and let weights go. Show me puts its own table in place of mine. That is fair, but nothing says that mine is safe or how to get it back. Undo is under More, then the menu "Settings", then "Save": three steps to a place nobody would look. Sometimes a small stamp appears at the left, without a word. Forgeries and Mandelbrot have Undo in the foot. Put it there after Show me, or "Back to my own sand" beside the button.

**3. Coming back by the strip looks as if my work is gone.** (`back_by_the_strip.jpg`)
My own table with the gold magnet moved, then Attractors, then Magnets. What I see is the opening again, "Which magnet will the weight stop at?", with the gold magnet in its first place. It ran on for the 8 s I watched. My first press on the sand is swallowed, and then my own table is suddenly there. The browser's Back does it right: my table at once. The strip should do the same.

## Every "Show me", and my own work afterwards

| | Does it show what it says? | My table after one Undo |
|---|---|---|
| Two weights side by side | Yes. They part at 3.9 s in the model ("around four seconds"), red and blue | The same, exactly |
| In a broad patch | Yes, but the two lie so close that I see one weight and one groove. Say "you may see only one" or tint the second groove | The same |
| Add friction | Yes, both at one magnet in the model too | The same |
| Zoom in to the edge | Yes. On a shared chip the zoom began some 10 s or more after the press, and nothing on the screen said it was coming | The same |
| Colour by time | Yes | The same |

- Four shows in a hurry, one pressed in the middle of another: four Undos led back to my table. Colour by time pressed during the zoom came out right.
- Undo by keys during the zoom: the first press stops the zoom, the second brings my table back.
- My link, copied from the address bar and opened in a fresh page, gave exactly my table.
- Toy Universes and the browser's Back: exactly my table. A change of world took about a second.
- Pressing a mound during a show counts as a guess, and the page answers. Charming.
- The one outside link in the explanation answers (arxiv.org). It opens in a new tab.

## The words

The story of Lorenz and his coffee is told well, and I would read it to the end. Nothing sounds like an advertisement. Odd to an outsider:
- "a point just past it" and "an edge" are never explained outside the panel.
- "The grain of sand where the weight started then takes the colour of that magnet" is the most important idea in the text and is in the middle of a paragraph. Give it a line of its own.
- In More, "change", "pull" and "strength" stand as bare words over numbers.

## Afresh

The strip of worlds and the button at top left do not disturb the opening. The marks round the magnets are soft and good, and pushing magnets with their short rays are clear. Strong magnets (4) stay in the picture.

## Wishes

- "Two weights start together, one grain apart" stands under two weights drawn far apart, while they are still flying to their start (`w1_friction.jpg`). Say it when they are there.
- A sixth thing to try: "Move a magnet and watch the map change." It is what I did first, and the text never suggests it.

## Not checked

Phone and touch, sound, timings, a screen reader, the 1991 screen, films, "Try it slippery" at the same place, the explanation at other window sizes, and the other worlds behind the strip. Whether fault 1 also happens with "Try a tiny change", Undo, "Try a tiny change" I did not try.
