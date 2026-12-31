# Strange Attractors, round 3: THE EXPLORER

**PASS, if three sentences that are not true are put right first.** All six points of my last report are mended. In round 1 I ran out of questions the page could answer; now I run out of time.

My last report was round 1 (`app_att1`); I wrote none in round 2. Tried on `app_att3`, headless Chrome, 1280x720, three visits, about three minutes of page time in all. The two visits that ran to their end had no page errors; the first was stopped by my own script. "Model" is the page's own code run in node, against my own longer sums. Pictures and scripts: `/Volumes/SSD1/code/research/chaos/review_board/attractors_r3/explorer_pics/`.

## My list of last time

| | Verdict | How I saw it |
|---|---|---|
| 1. Exact numbers for Lorenz and the logistic map | **MENDED, superbly** | Typed 100.5: "the path repeats, with 3 different heights". 99.65: 6. My own sums agree on both. At 24.06 and 24.4 it says that some grains rest and others go on, which is right and which few books show |
| 2. Go into the tree | **MENDED** | Five turns of the wheel: r from 3.6248 to 3.6371, printed. "Find a small copy" three times: 135, 7,646, 80,916 times smaller. The link keeps the view |
| 3. Two false readings (3.000, 3.544) | **MENDED, BUT** | Both now say that the value settles too slowly to tell. There is a new one: see 1 below |
| 4. What I make is kept | **MENDED** | 12 grains came back the same from the link and from the list. Undo and Redo exact. Cmd Z works. A walk of 30 arrow presses is one Undo |
| 5. 1 to 80 points | **MENDED** | On the logistic map: 80 typed and drawn. Lorenz stops at 12 grains; with the whole cloud beside them I do not miss the rest |
| 6. Nothing says that I can place a grain | **MENDED** | A button, "Follow a grain", and the press on the sand |

**I tried to break it, and could not.** 1000000000, -5 and r = 5 are refused with the range. Rho 0 and 400, sigma 30 with beta 0.2: drawn. Four presses on the sand at those last numbers placed four grains. The link of those numbers opened exactly. Three spoiled links each said so and left the page running.

## What must change now: three sentences

**1. "At r = 3.5644, the value does not repeat within 64 steps."** It repeats every 8. The next doubling comes at 3.564407, so it is only very slow. This is just where a reader looks who hunts for Feigenbaum's 4.669, and "chaotic" is the worst wrong answer there. In the model it was the only false one of 947 readings (steps of 0.001 from 2.9, 0.0001 from 3.56 to 3.57, 0.0002 from 3.82 to 3.86). *Fix:* "settles too slowly to say", as at 3.4494.

**2. "There is no small copy in this view. Zoom out and try again."** Said after the third copy, four presses running. There are copies: at r = 3.63404858 the values repeat every 216 steps, inside that very view (my sum). The page looks only up to 40 steps (source). It also contradicts the line before it, that this part looks like the whole tree, for the whole tree has copies. *Fix:* "The next copy is too small to find here."

**3. "The path settles very slowly, with one height in the end."** At rho 100.5, sigma 30, beta 0.2. There are two endings side by side: some grains join a loop, others never repeat. Three of my starts still wandered after 1,500 to 4,000 units, and the page's own test still called them chaotic after 5,000. The model says this sentence whenever some starts loop and others do not. It is rare: once in 400 random settings, and wrong that once too. *Fix:* as at 24.4, "some grains end on a loop, and others did not repeat while we watched."

## Would a reader of the book find what he wants to try?

| He wants to | Does the page let him? |
|---|---|
| Start two grains almost together, then closer still | Yes, with the dotted line drawn before they part. Still the best thing here |
| Find where chaos stops for a while | Yes, for both: typed numbers and an honest sentence |
| Find the doublings, and their ratio | **Nearly.** He can type his way to 3.4495, 3.5441, 3.5644, but the readings near each doubling say "too slowly", and nothing lets him note down three values and compare the gaps |
| See the tree in the tree | Yes |
| Let 80 values go at once on the cobweb | Yes. "After 12 steps, the values are no longer together" |
| See that another hump gives the same number | No. The sine curve is in the state, but no button reaches it |
| Hénon's rings and islands | Not opened yet (source); I know that it is planned |

## Smaller

- After sigma or beta is changed, the sentence still begins "At 100.5:". Name the number that was changed.
- Beta shows 2.6667 but is 8/3. Typing 8/3 is refused ("Please type a number"), so only Butterfly brings the exact value back. Accept a fraction.
- About seven seconds after the last zoom, the tree was still only half poured (`tree_and_cobweb.jpg`, third). Whoever zooms quickly sees bare sand. Let the last picture stay until the new one is there.
- "Values of r: 2 values, 4 values, 3 values, No pattern" says "values" for two things. "Repeats every 2, every 4, every 3, never" would do.

## Wishes

1. The sine curve beside the logistic one. It is the surprise that made Feigenbaum famous, and the page has it already.
2. A mark I can leave in the tree, with its r printed, and the gaps between marks.
3. Hénon next.

## Not checked

Sound; speed and late frames, the dive included; the changed measures for the pinch; phone, touch, other sizes; reduced motion; the first minute watched untouched; "Changing rho" (Lorenz's own tree); "Start them closer"; the saved picture; the builder's suites.
