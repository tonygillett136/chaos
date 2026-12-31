# The Mandelbrot Sets, first board: the explorer

**NOT YET.** The opening is the finest thing in the project, and typed places are exact and go deeper than 1991 did. But when it says "Your turn. Press anywhere", my own hand reaches an empty sheet of sand by the third to fifth press, and it still says "Here it is again."

All runs were at 1280x720, with a real mouse and keys, on `app_man1`. Pictures are in `/Volumes/SSD1/code/research/chaos/review_board/mandelbrot_r1/explorer_pics/`.

## What must change

**1. Going down by hand ends in a blank.** (`presses_alone.jpg`, `presses_left.jpg`, `typed_and_land.jpg`)
- Steps: open, wait 4 s, press the same spot, wait for each landing, press again.
- I dived from four starting points, and repeated two of them with nobody else on the chip. All of them went blank. From 640,360 and 820,430 the third press shows plain beige sand through the whole fall and landing. From 420,300 it is the fourth press. Starting on land, the first two landings are superb, the third and fourth are torn, and the fifth is blank.
- It does not mend. Alone on the chip, 10 s after landing, the picture is all or nearly all black.
- The picture is wrong, not empty by nature. At -0.73993632596084409628, -0.136704234997235341173, width 2.5e-8, my own 64-bit count shows a whole copy (`truth_2p5e-8.png`), with 81% of the points leaving. The same place *typed* into this page draws the copy too. Reached by pressing, it is beige and then black. So the claim that the sand agrees with the model at every depth fails here.
- Read in the page: these blank landings ask for 400,000 steps a grain, on copies of period 1,863 to 19,600, and the page's own count of late frames climbs from 0 into the thousands. Inferred: the sand is never laid in time. Prefer copies of low period, and never say "Here it is again" over a picture that is not ready.

**2. Then it stops, and gives the wrong reason.** In one dive, after four presses and 46 s, I was at width 6.4e-10. Eight presses in a row each took about 5 s and said "Nothing was found just there. Try nearer the edge." The screen had no edge on it. The chip's real limit is about 5e-23. The deepest I reached by hand was 3.5e-18, and that was a blank.

**3. I cannot simply go closer.** A press always means a fall of 7 to 26 s to some small copy. From a seahorse valley view, nine presses would land between 110 and 180,000 times closer, and none would stop at the spiral I pointed to (worked out with the page's own code). Wheel, right click, +, =, -, z and the down and left arrows do nothing. In 1991 a click went in by 0.35, a right click came out, and there was a zoom box. Give me a plain "closer here" and "farther", by wheel, pinch and keys, stopping where I stop.

**4. "Find the edge" cannot be followed.** With c at -0.12, 0.74 it says the brass ball is 0.091 away, on the other side. That is the best moment in the page. Then "Set beside set" throws that ball away, puts one at -0.11, 0.74, and says "Both hold together." It must show the pair it has just found: one whole, one dust.

**5. Julia sets are a dead end.** (`rule_julia_pairs.jpg`)
- No zoom, centre or width. "This place" goes on showing the Mandelbrot numbers. 1991 zoomed Julia sets like any other picture.
- Typing a new c changes the numbers and not the set, until "Its Julia set" is pressed again. So the screen shows one rule and names another.
- 1991 needed one click on a point. Here it is More, One rule, press, scroll, "Its Julia set". DESIGN promises two markers with two live sets. I can place only one marker by hand.

**6. Undo and links lose things.**
- Type steps 30, then Undo: the state goes back to automatic, but the picture and the field stay at 30. `apply()` in `world.js` compares only place and width.
- "Copy a link" while two sets stand side by side opens as one Julia set.

**7. Nothing to keep finds in.** No stamps and no saved picture, only a link and undo. Stamps that restore settings are a must for all worlds, and 1991 had four.

**8. "Period" is wrong at two famous places.** c = i says "in the set, period 2" and c = -2 says "period 1". Neither is periodic: nought only lands on a cycle, and it never returns. Say "lands on a cycle of 2".

## Against 1991

| 1991 | Here |
|---|---|
| Typed centre, width, steps, c | **Better.** 52 decimals kept; 2e-20 drew superbly (1991 stopped at 1e-13) |
| Presets | 20 of 21 by name. Rudy LOTUS is left out without a word, and so are the 51 files, though their numbers are in the source |
| Cubic sets | 12 fixed pictures on the 1991 screen. Any click closes it: no zoom, slice, typed value, or click for a cubic Julia set |
| Bullseyes and feathers | Gone from the main world. BOZO and FEATHER keep their names but show plain black, which is not the picture named |
| Band width, colour | Gone |

DESIGN leaves cubics and Rudy for later, so I do not block on them. But "The program's own names and places" is not true of BOZO and FEATHER: open those two on the 1991 screen, or say so.

## Good, keep

- The opening held me for 104 s, with no errors.
- Typed values come back digit for digit, and so does a linked place. Nonsense is refused, and too deep is refused with a reason.
- Up climbs back through every fall to the whole set. Undo of places works.
- Pi at the pinch: -0.75, 0.01 gives 315 steps, 3.15. A real find, but nothing leads anyone to it.

## Wishes

- "Press anywhere" comes at 104 s. Hint sooner that pressing works.
- Typed and pressed places land dim and blue. The orange and cream of the fall are mostly gone on arrival.
- Hold the fall while "One rule" is open. I was placing a marker on moving ground.
- Accept "-0,75" and "-3/4".
- Offer three or four named places beside the 1991 list, pi among them.
- "Back" from two sets goes to the top of the whole set, not to where I was.

## Not checked

The sound; timings and late frames as such; memory; phone and touch; reduced motion; 2560x1440; the smallness figures; the 1991 pictures against the originals number by number (I only looked). Blank landings were seen in headless Chrome on this one Mac. I did not try a slower or faster machine.
