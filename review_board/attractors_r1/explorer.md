# Strange Attractors, round 1: THE EXPLORER

**NOT YET.** The dust, its shadow and the sand tree are the loveliest pictures of these things I know. But I ran out of questions the page can answer long before half an hour. It shows chaos; it does not yet let me look into it.

Tried on `app_att1`, headless Chrome at 1280 by 720, through the queue: four visits, about three and a half minutes of page time in all. "Seen" is the running page. "Source" is code I read. Pictures named here are in my scratch folder, not in the project.

## What must change

**1. I cannot set or read an exact value, and the page's best question cannot be asked.**
- *Lorenz has no dial.* There are three buttons: 28, 14 and 350, and the page never prints those numbers. DESIGN.md asks "Lorenz is chaotic at 28. Can you find where it repeats, and catch it doubling?" It repeats near 100, where nothing on the page goes. My own sum: tops repeat every 3 at 100.5 and every 6 at 99.65.
- *A code for counting those repeats is already written* (source: `model/repeats.js`), and links accept any value. I put 100.5 in a link: the state said 100.5 and the page drew 28, without a word.
- *The logistic dial is coarse and mute.* It is 320 pixels wide for 1,500 steps, so a mouse skips about 5 at a time. The arrow keys do reach each thousandth. The value appears only in a line that fades. There is nowhere to type.
- *Would satisfy me:* a number I can read and type for Lorenz and for the logistic rule, with "comes back every N tops" for Lorenz. A link with a value the page cannot show must say so.

**2. The tree cannot be entered.** Seen: the wheel does nothing, and a double click opens one value. The point of that picture, in the book too, is that each branch holds the whole tree again. The 1991 program ships a view only 0.00002 wide (`file_LOGZOOM.png`), and it is all there. Here the finest step is 0.001, so the doublings run out at 32 and Feigenbaum's 4.669 cannot be found.
*Would satisfy me:* go closer into the tree, with the edges of the view in figures. The state already has room for a view (source).

**3. Two printed readings are false, at the places an explorer goes first.** Seen:
- "3.000 comes back every 2 steps." At 3 it still settles on one value, only very slowly. Two begins just above 3.
- "3.544 comes back every 8 steps." It is 4; eight begins at 3.54409.

I checked all 1,501 places of the dial against my own longer run, using the page's own function. These two were the only ones that differed.
*Would satisfy me:* both right, with a test at each doubling.

**4. What I make is not kept.** Seen:
- I placed four grains and copied a link. The link opened with none.
- Undo was greyed out after placing them.
- There are no stamps and no way to keep a picture; world 1 has both.
- Ctrl or Cmd Z does nothing.
- Every arrow press on the dial is its own undo step, so a walk of 100 thousandths uses up all the history.

*Would satisfy me:* grains and pairs in undo and links, stamps, the undo key, and one walk of the dial counted as one change.

**5. A must-have for this wave is missing:** "choose 1 to 80 points, click to add one" (MUSTS.md). There are four grains at most. On the cobweb a second press replaces the first value.

**6. Nothing says that I can place a grain.** It needs a press held for half a second, and no words told me. I knew only from the source. Once placed, the thread is mostly lost inside the dust. This is the gate's own line, so it must be findable.
*Would satisfy me:* a visible "Place a grain", with the dust thinned while it runs.

## Beside the 1991 program

Compared from the captures and the research notes; I did not run it.

| 1991 | Here |
|---|---|
| Lorenz, up to 80 points, bursting from what looks like one | Far better to watch; four grains at most |
| Lorenz seen along x, y, z, or from a flying point | Turn it by hand; no exact views |
| Lorenz constants fixed | **Better:** three rules, though only three |
| Hénon's map: rings, islands and a chaotic sea; chaoticity by 0.001 | **Missing** |
| Hénon's horseshoe | **Missing** |
| Yorke's map on torus, Klein and projective worlds | **Missing** |
| Logistic map, endless sweep | **Better:** depth shows how often each value is visited |
| Zoom into any of the flat maps | **Missing** |
| Pulse and cobweb | **Better:** both together, joined by the same bead |
| Movable hump | Rightly gone; the promised sine curve is not there either |
| Stamps, saved settings, saved pictures | **Missing**, but for a link |

Hénon and Yorke are marked "Later" in the plan, so I do not hold the gate for them. Zoom, points and stamps are different.

## Does it answer what it raises?

| Question | Answer |
|---|---|
| Why do neighbours part, and when? | **Yes, very well.** A band on a clock says when, before it happens. My run ended before they parted |
| What does the dial do to one number? | **Yes.** The tree, then the cobweb at any place I touch |
| What is inside the gap where it repeats every three? | No (2) |
| Where does each doubling come, and is there a pattern? | Only roughly (1, 2, 3) |
| Does the butterfly ever repeat? | No (1) |
| Do other rules do the same? | No |

## Wishes

1. Hénon's area-preserving map next. It is a different kind of order, and would look wonderful in this sand.
2. The sine curve beside the logistic one, to show that the pattern is not special to one rule.
3. A predicted band for two nearly equal values on the cobweb too. It says "Parted after 15 steps" but never when it should.
4. Name the rules: "The butterfly, 28", "Two still points, 14", "One loop, 350".

## What I would not touch

The opening tear, the shadow, the hand smoothing the sand, the tree poured as a curtain, and the clock's band.

## Not checked

Speed, sound, phones, a physical mouse, a screen reader, the builder's figures (97.8%, 91%), and world 1's current copy. The page logged a 404 for one missing file on every visit; I did not find which. No other errors.
