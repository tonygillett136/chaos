# Fractal Forgeries, round 1: the referee

**NOT YET.** The rain is honest, and so are both answers about "almost the same". What fails is the sea, the heights and the dimension: the page draws a sea that runs uphill, and prints a dimension that is not the one it measured.

Checked with four live runs at 1280x720; my own copy of the water model in C, which gave the same land as your 32-bit model to the last bit on 256 cells; 18 storms at 768 cells and 200 more, one drop short, at 256; my own ruler, my own way of draining the land, and my own look at roughness scale by scale. "Land" is the width of the map.

## What must change

**1. The sea runs uphill, and "These heights again" is not true.** The table slopes: it falls by .25 of its width from back to front, about 14 degrees. Before it draws a planet, clouds, a mountain or a map, and before it finds the shore, the page takes that slope away. Then it lays the colours back on the sloping land.
- Seen in "Mountain" (picture `a_mountain`): blue sea fills the valleys from the front edge right up to the skyline.
- Seen with the ruler (`b_10`, `b_6`): the shore climbs the hill from front to back.
- Measured, on the dry and the rained land at slider 0, 6 and 10: 36 to 45% of the ground is on the wrong side of a level sea. The heights in the pictures follow the true heights only loosely (correlation .33 to .55).
- So "If water covered the lower half, this is its longest shore." is false of the land on view. With a level sea the opening land's shore, after rain, is 1.68, 2.01, 2.26, 2.55 and 2.94 lands long at the five rulers. The page's shore on that same land gives 1.09, 1.31, 1.78, 2.18 and 2.51.

Either use the true heights, or lay the table flat, in sight, when one of these pictures or the ruler is chosen, and say so: "The table laid level. The same hills."

**2. "Dimension measured: 2.00" was not measured.** The opening land measures 1.49, which no surface can have. The page then writes 2.00, because it never shows less than 2.

| Slider | Asked for | Before rain, measured | Shown | After rain, measured | Shown |
|---|---|---|---|---|---|
| 0 (opening) | 2.05 | 1.49 | 2.00 | 2.17 | 2.17 |
| 1 | 2.10 | 1.53 | 2.00 | 2.19 | 2.19 |
| 2 | 2.14 | 1.69 | 2.00 | 2.19 | 2.19 |
| 3 | 2.19 | 1.89 | 2.00 | 2.17 | 2.17 |
| 4 | 2.23 | 2.07 | 2.07 | 2.17 | 2.17 |
| 5 | 2.28 | 2.20 | 2.20 | 2.14 | 2.14 |
| 6 | 2.32 | 2.29 | 2.29 | 2.08 | 2.08 |
| 7 | 2.37 | 2.36 | 2.36 | 2.02 | 2.02 |
| 8 | 2.41 | 2.41 | 2.41 | 1.99 | 2.00 |
| 9 | 2.46 | 2.46 | 2.46 | 1.95 | 2.00 |
| 10 | 2.50 | 2.50 | 2.50 | 1.91 | 2.00 |

"Before" was read live at every place but 7 and 9, and agrees with mine. "After" is my model at the end of the rain; live, at slider 0, I read 2.16.
- *Is it the one asked for?* Yes from 6 upwards, to within .03. Not below: there the smooth dunes, which have no dimension of their own, still make up much of the land.
- *After rain there is no one dimension.* On the roughest land the smoothness H goes from 1.4 at 4 to 8 cells down to .43 at 64 to 128: smooth close to, broken from afar. The printed number is a straight line through a bend.
- *"Now" does not stay now.* On the opening land it read 2.16 soon after the rain and 2.33 some 700 steps later, as the land dried. My model gives 2.17 and 2.33. The number is taken once and then stands.

Say "Smooth: no dimension of its own." where it measures below 2. After rain, give two numbers, near and far, or say in words what rain does. It is a real find: it smooths rough land close to, and roughens smooth land.

**3. "Every small channel draws more water, and grows." is not so.** From 13 s to the end of the rain, about a third of the wet ground (32%) becomes shallower. A few channels win. "The channels that draw more water grow." is true, and is the better story.

**4. The two drops depend on the moment.** Undisturbed, the opening was the same three times out of three: .437 of the land apart, both drops at the front edge. In my first run the pictures I was taking held the page up. The same pair then ended .64 apart, with the steel drop stuck in a pool halfway down (`a_42`), after a promise of "two different rivers". The river beds silt up as they dry: about 160 steps after the rain a drop already stops just short of the edge, and by 800 steps the best pair both end in hollows. Look for the pair at a fixed step, not at a fixed time, so that a slow machine gets the same ending.

## What holds
- **"One drop fewer. No river moved."** I left out 200 drops, 40 on each of five pairs of land and storm you had not tried (storms 8 and 9, another land, slider 3 and 6; 256 cells). 191 moved nothing, and the most was .09%. Live at 768 cells, four of six moved nothing and two moved .06%, shown honestly as "0.1% of the rivers moved."
- What the measure forgives: by exact cells, up to 2.2% of the channel cells changed, and in the middle case a fifth of the ground differs in its last figures. "No river moved" is fair. "Nothing changed" would not be.
- **"Other rain. 36% of the rivers moved."** Mine 36.2%, live 36.4%. Rougher land: 14% at slider 6, 10% at 10.
- **The ridge is a true watershed.** With my own draining, seven rows of 14 cells around the pair split along one clean line, to .13 and .59 along the front edge. .46 at the end of the rain agrees with your .43 to .47.
- **The ruler counts rightly.** My ruler gives the page's five lengths to the last figure shown. Live I read 1.06, 1.14, 1.58, 2.00 and 2.43; the builder's 1.16, 1.61 and 1.88 belong to another moment. Walked from the other end, the long rulers can give a tenth less or more, so do not lean on the first number.
- "Nobody drew these valleys. Water did.", "Side by side, then more than half the land apart." and the bands of "about a third", "about a quarter" hold.

## Wishes
- The slider stops at 2.50. In 1991 the range was 2 to 3, and the opening land stood at 2.6. A reader of the book will look for the wild end.
- "No valley anywhere": there is a broad trough between the dunes in that very picture. "No river has run here." is safer.
- "Wrapped twice round a ball": the sides are blended and the poles pressed flat. "Wrapped twice round a ball, its edges smoothed." is true.
- Measure can be pressed while it still rains. The line then stays where it was while the land changes under it.

## Not checked
Sound, phones, 2560x1440, chip cost and late pictures; links and Undo; planted faults; the 1991 lands; the shore theory of one shore against all shores; one drop left out on rough land live. Slider 7 and 9 were not read live, nor any "after rain" but slider 0. By the source, the globe is blended; I did not measure how much.
Pictures: `/private/tmp/claude-501/s/596039168403/scratchpad/for1ref/s/`.
