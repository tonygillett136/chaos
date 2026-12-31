# The Chaos Game, round 3: the referee

**NOT YET, by a little.** All three points of round 2 are mended. The two new things are honest in their mathematics: a leaf really is the whole set, and an added rule is really played. Three sentences or pictures are wrong in cases a visitor can reach.

Page: app_cg3, live by its own clock, 1280x720, two runs of about 80 and 60 s. The sums were done on the processor with my own chaos game and the page's own tables.
Pictures and scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/cg3ref/` (`s/*.png`, `c1.jpg`, `c2.jpg`, `d1.jpg`, `leaf.mjs`, `add.mjs`, `singular.mjs`).

## My points of round 2

1. **"One grain has drawn all of it" was untrue on close-up sets. MENDED.** Mtnrd with Start game: the whole mountain is drawn (`m_done.png`), with "A single grain drew this whole shape." at 939,999 jumps, 17 s after the start. That is true of what is on the screen. About 8 s later the picture goes to the close-up (`m_window.png`).
2. **The 1991 screen covered the dice and the sand. MENDED.** Atilla, More open, 1991 screen open, game running, 1280x720: screen, dice, sand and panel are all clear of each other (`screen_dice.png`). I pressed a die through it and the count went up by one.
3. **A finished game started itself again. MENDED.** After the game on Mtnrd I chose Sierpinski: no game started, and the button read Start game. One press started a new game.

## What must change now

1. **"NaN times smaller than the whole shape" (seen on the page).** Steps: go into any leaf of our fern, then More, Shape, "Fern, 1991", then press its stalk. At 38.6 s the label read exactly that. Barnsley's stalk rule squashes the whole fern flat onto a line (a = b = c = 0), so it cannot be undone; `into.js` divides by nought. For a second and a half the fern is drawn as a thin rod (`stalk_mid.png`), then the whole fern comes back with Zoom out still offered (`stalk.png`). If it is the first leaf of the visit, the code would say "This part is a small copy of the whole shape." instead, over the same thing (read, not run). A rule that flattens should not be entered: go one letter back, or do nothing. Any rule typed in with determinant 0 needs the same care; of the 1991 sets only this one has such a rule.
2. **"The grain started in a different place but drew the same shape." about a different shape (seen on the page).** Steps: Sierpinski, Start game, press the bare sand, then Add a rule while it plays. The game restarts with four rules, draws a triangle with a fourth, yellow piece in it, and ends with that sentence at 57.6 s (`added.png`). `world.js` sets `put` when the grain is moved and does not clear it when a changed rule restarts the game. By the code a changed number does the same.
3. **On close-up sets, going into a part does not show the part.** On 1991 sets shown as a close-up the page goes to the same close-up of the copy, not to the place pressed. Seen with Atilla: I pressed the pale upper piece, and after the flight had the same curve again (`at0.png`, `at1.png`), labelled "3.7 times smaller than the whole shape", while the picture holds 7% of the shape. Counted with my own game, the share of touched places still in the picture on arrival: Atilla 0%, Faces 0%, Planet 35%, Mtnrd 40%, Cabbage 45%, Pollock 70%, Gibson 83%; the rest 88 to 100%. The remedy exists already for the game: show such a set whole while one is inside it.

## What I checked and found honest

- **Inside a leaf is the real set.** For 48 of the 49 sets, over the leaves I sampled, the table used for the leaf undoes its rules to within 3 parts in 10^13. So the leaf shown is the set itself, not a likeness. The sizes said are right: our fern first 7.5, then 59 times smaller.
- **Added rules are played honestly.** The page's game against my own, 939,999 jumps, 64 by 64 cells: they differ by 1.3 to 2.9%, the same as two of my own games differ from each other, for one, two and three added rules, a turned one, and Sierpinski up to 20 rules. The new rule comes up as often as its share says (.200, .167, .143); the worst share was off by .0015.
- "This tree is made with four rules" and "This triangle is made with three rules" are true by count.

## Wording

Good: nearly all of it is plain and true. Still odd:
- "The grain starts again from where you pressed." After dragging the grain it starts from where it was let go (by the code). "from there" would cover both.
- "About 0 times in 100" is what a screen reader hears for Airburst's rare rule; its share is .001. "about once in 1,000" is true.
- "The plant now keeps this shape." beside "The shape is kept.": the second is stiff. "The shape now stays like this."
- "The shape cannot do without this rule." gives the shape needs. "This rule cannot be removed."

## Wishes

- On Atilla, Faces, Mtnrd and Pollock an added rule falls wholly outside the close-up, so Add a rule changes little that can be seen. Showing the set whole would mend this as well as must 3.
- When a finished close-up set goes from the whole to its close-up, no word explains the jump. "This is the part the 1991 program showed." would.
- A leaf shows only its own copy. Other sand really lies across the same place: 12 to 17% of the grains there on our fern, up to 77% on Nautilus and 99.9% on Airburst. The sentence is still true. One line for the panel would do.
- "N times smaller" is a mean of two stretches. On our fern they differ by 1.5 to 1.8 times, on the Peitgen tree by up to 9.6. "About" would be fair.

## Not checked

The second minute as film (only its counts of rules), the phone, the timings, the sound, touch, saved pictures, Triangle and Angles.
