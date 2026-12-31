# The Chaos Game, round 4: the referee

**PASS.** My three points are mended and seen on the page. Every number in the explanation and every "N times smaller" that I computed is true. One sentence of the explanation about history should be put right in passing.

Page: app_cg4, 1280x720, four runs (the first leaves and Atilla; the explanation and its "Show me" buttons through `index.html`; the stalk and the added rule; a fourth for the timing of two buttons). The sums were done on the processor with the page's own rules.
Pictures and scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/cg4ref/` (`a.jpg`, `d.jpg`, `g1.jpg`, `g2.jpg`, `side.png`, `s/`, `a.log`, `b2.log`, `c.log`, `d.log`, `leaf.mjs`, `far.mjs`, `n.mjs`).

## My points of round 3

1. **"NaN times smaller". MENDED.** Fern (1991), pressed on a grain of the stalk at 397, 531: the page went into the nearest leaf, 20 pixels away, 3.03 times smaller, and said "This part is a small copy of the whole shape." (`s/stalk.png`). A part that is squeezed flat, or more than about ten to one, is no longer entered.
2. **"Drew the same shape" about a different shape. MENDED.** Sierpinski, Watch one grain, press the bare sand, Add a rule. The grain began again and the page ended with "A single grain drew this whole shape.", which is true.
3. **Going into a part of a close-up set did not show the part. MENDED.** Atilla, pressed on the pale upper piece: the set stands whole in the picture, and "3.6 times smaller" is right.

## The numbers

- **"N times smaller"**: the first leaf is 7.4 times smaller, the second is said to be 58 and is 57.76. For all 49 sets the way into a part undoes its rules to thirteen decimals. The number is the mean of two directions, since a leaf is not squeezed equally both ways: the two differ by a factor of 1.5 to 1.8 on our fern, but up to 9.6 on the Peitgen tree and 41 on Axes.
- **The explanation**: four rules, the shares "about 78, 10, 11, 1", "about thirty jumps" until two grains with the same dice are together (within a thousandth of the height after 26 jumps in 95 of 100 tries, after 32 in 99), two rules for the dragon: all true.
- **"Without the rule for the lowest right-hand leaf ... the fern has leaves on the left only"**: true of the finished shape (`side.png`), and on the page from seven seconds after the press (`d.jpg`).

## The checks changed after they had failed

- **Phone, size of the drawing:** fair. The reason is a judgement of the picture, and it is said who made it.
- **Neighbours on arrival, removed:** fair. A check that misses its planted fault is worth nothing.
- **The old plant is gone:** fair; it still fails on its two planted faults.
- **`deep_thin` missed:** told openly, still open. Until it is sharpened, nothing guards the sharpness of a leaf's edge.
- **A chosen shape is seen, 1.5 s of real time:** fair.
- **Four hard pulls, clock with the pictures:** fair, and it still fails on its planted fault. **But a second limit in the same file was changed and is not in the list:** "at first it hops slowly enough to follow" asked for 3 to 8 hops in five seconds; now it is "the first half dozen", 2 to 6 hops in 3.2 seconds. The reason stands beside it in the file and is good. It belongs in the list.
- **The way out of a leaf:** I ran `leaving.mjs`, 11 of 11. The limits are loose for what they guard: measured 13 of 1,200 against 36 allowed, 3 against 18, 0 against 12. Set after the numbers were known, they should lie at about twice the measured value.
- **The fern before the game, 5.9 to 9% lighter:** I looked for a ghost of the fern at three jumps with the contrast more than doubled (`ghost.jpg`). There is none, only the smooth light of the lamp. The builder's explanation holds, for this one window. The check should still ask for a difference in either direction, against the light of the lamp.
- `line_catches_phone` has never been recorded as run. Not a pass until it is.

## The four sentences

All four are plain, and true where I met them. "There is no part here to zoom into." I did not see come up; by the code it appears only where no part can be entered.

## What must change now

Nothing that should hold the page back.

## Wishes, the first two for the next set of words

- **"Stonemasons in Rome had been laying patterns like it since the Middle Ages"**: my source for the Sierpinski patterns (the abstract of a paper of 2011 on medieval Roman floors, https://iris.uniroma3.it/handle/11590/145871) speaks of the Middle Ages, not of a custom that went on. "Stonemasons in Rome were laying patterns like it in the Middle Ages" says what is known.
- "This leaf is **about** 58 times smaller", because the leaf is not squeezed equally in both directions.
- On Pollock, 6 in 10 places are parts too thin to enter. The nearest one that can be entered is mostly close (a fortieth of the shape), but for 1 in 20 of these places it is more than a third of the shape away.
- The small pictures under More are blank for a moment after "Show all".
- "Take away one of the leaf rules": about five seconds after the press a pale flap still hangs on the right at the top, beside the words "leaves on the left only" (`d.jpg`, second picture). At seven seconds it is gone. It is sand on its way, but the eye catches it.

## Not checked

Phone, touch, sound, timings and the cost of the way into a leaf (for the engineer), the change into Nautilus, saved shapes and links, "Surprise me" beyond two presses, the planted faults themselves.
