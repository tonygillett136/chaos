# The Mandelbrot Sets, round 2: the referee

**Verdict: NOT YET. Black is not always what the page says it is.** Last time's three items are mended.

Page: `app_man2`, 1280x720. "Mine" means my own counts: long numbers where the place is deep, ordinary double precision elsewhere. "The model" means the page's own 64-bit code run outside the browser.

## Last time

1. **The pi reading contradicted itself.** MENDED. Typed live: .1 gives "after 33 iterations. 33 × 0.1 = 3.30000", and .00001 gives "314,160 × 0.00001 = 3.14160". Neither is called pi, and "not decided" is gone.
2. **"Dust" over a solid slab.** MENDED. The right-hand set is now separate crumbs on grey ground. The left c is inside the set and the right c is outside (mine: runs away after 26). The crumbs' size and spacing are the builder's choice, as he says.
3. **The 1991 pictures.** MENDED. "Show all 72" is there. LOTUS opens, and FEATHER and BOZO have their inside patterns. MENDED BUT: on that screen "Esc or click: go back" is cut off behind the picture and reads "Esc or cli".

Smaller ones: the size of the third copy is now "than the whole set" and right (1.65e20, shown as 170 million trillion). The sentences for -2 and i are right.

## Must change now

**1. Places on the needle and at its tips turn wholly black when close in.** (on the screen, on the chip, and in the model)
- Typed live: (-2, 0) at width .001, and (0, 1) at width .0001. The whole page is black. On the chip also -1.62 and -1.5437 at width 1e-6.
- Of 900 grains at each of -2, i and -1.62, mine all run away within the stated count. One step wider all is well: -2 at .01, -1.62 at .0001.
- -2 and i are among the first places a reader of the book will type.
- Cause: when the orbit of the place never leaves and is long, numbers in the table of leaps overflow and become "not a number". In the places I looked into, every falsely black one had such entries. The builder has since confirmed the fault with his own count, the coordinator tells me.

**2. A second false black, which mending the first will not cure.** (screen, chip and model)
- At rest a grain is given up after 5,000 leaps (`LONGEST` in `model/leaps.js`). The panel says "The page tries at most 200,000 iterations for each point".
- Typed live, both wholly black: (-1.25, .0003) and (-.75, .0003), width 1e-6.
- In the model, 63% and 21% of the points in the middle of these views run away within 200,000. Without the leap limit the model gets all of them right but one. On the chip, over the whole sheet at -.75, 90 of 900 grains are wrong.
- The middle of the second view itself runs away after about 10,500 iterations, and "One value of c" says so. The two parts of one panel then contradict each other.
- Milder: seahorse place at width 1e-7, 5% of points wrong.
- Fix: carry on past the limit in pieces, or tell the visitor that the count was cut short, as the page already does when the device is slow.

**3. Nothing on the screen says what black means.** (read in `words.js`)
- The brief says "never runs away" or "not decided". The visitor is told only "This black shape is the Mandelbrot set."
- At (-.75, 0) a black point can be either. Add one sentence by the iteration count: "Black points have not run away by then."

**4. A value just typed is lost if the next one follows before the picture has come.** (typed live, at a person's speed)
- At (-.75, .0003), width 1e-5: I typed -1.25 as the real part, waited half a second, then typed .0004 as the imaginary part at 80 thousandths of a second a key. The page went to (-.75, .0004). The same happened at width 1e-6: 2 of 2.
- The field also jumps back to the old number while the new picture is being worked out, and nothing says that the first value was dropped.
- At an easy place (width .01), with .3 s between fields, nothing was lost.
- Cause, from reading: each field sends its own value together with the place on the screen, which is still the old one (`goTo` in `world.js`).
- Fix: take the other values from the place last asked for.

## The depth, and the numbers

| Checked | Result |
|---|---|
| Colours at 1e-14, on the chip | Right. 898 land grains of 900: every count agrees with my long numbers; distances to the set within 0.8%. One of the 2 black grains should be land, and it lies less than a grain from the edge |
| The same at 1e-20 | Right. 900 of 900, distances within 0.001% |
| The picture at 1e-14 | Seen: rings and spirals round a small dark middle, sharp |
| "Magnified ... times", seven widths | Right, taking 3.4 as the whole picture |
| "640 million", "170 million trillion" | Right |
| "about 2.5 wide" | Right (2.47) |
| 28 values under "One value of c" | None contradicted by my counts, including 8,057 iterations at the seahorse place, where ordinary numbers give 8,068, and a cycle of 987 |

## Words

- "11 thousand trillion", which the list can produce, is hard to read. It is not shown in the opening.
- "Two Julia sets" at the foot means nothing to a newcomer. "Compare two Julia sets", as in the panel, is better.
- Nothing sounds like an advertisement.

## Wishes

- After a typed place that is one flat colour, offer "Zoom out" in words. At 1e-14 a small slip in the last digits gives a page of plain sand.

## Not checked

The opening from start to end, smoothness, presses in a row, wheel and pinch, phones, sound, the waits, the planted faults, the 1.71% while moving, and most of the 72 pictures one by one.
