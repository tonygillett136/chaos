# Fractal Forgeries, first board: the explorer

**NOT YET.** In the design round I called this the weakest world: no event, no surprise. That is no longer true. The rain cutting the valleys, and the two drops, are a real event and a real surprise. There is depth too, more than the page tells. But several answers it gives do not hold when I check them, and I cannot yet put a question of my own to the land.

Seen in four visits to `app_for1`, headless Chrome at 1280x720, about six minutes of page time. No page errors. Pictures are in `/Volumes/SSD1/code/research/chaos/review_board/forgeries_r1/explorer_pics/`.

## What must change

**1. "One land, five pictures" throws my land away.** (`five_pictures_roughness.jpg`)
- After the storm I pressed Map and Mountain: my land, rivers and all. Then Clouds: the slider jumped to .6, the storm went back to step 0, and the page said "Rougher sand, the same rule."
- The storm waits while another picture is up, so Clouds and Planet showed a land no rain had touched. Planet said "These heights again", but they are other heights. Undo brings mine back.
- *Would satisfy me:* the planet and clouds of the land I have, however plain. Offer the rougher land as a choice, not as the price.

**2. "Nearest ridge" is often feeble, and its words are too big.** I asked from six places. The ends lay .052, .057, .083, .095, .353 and .460 of the land apart. The page called the first four "about a tenth of the land"; two of those are nearer a twentieth. This is the world's one great moment, and four times in six it falls flat. In `model/almost.js` any pair ending more than .05 apart counts as a ridge, and the nearest is taken. Ask for at least a quarter of the land, and say the true figure.

**3. The ruler contradicts itself while the land is still moving.** Measured at four times speed after the rain: 1/32 gave 2.63 lands; one press later, 1/64 said that twice its ruler gave 2.53. At 1/128 it said 2.75 where 1/64 had said 2.86. With the page paused, every figure agreed: 1.31, 1.78, 2.21, 2.51. Hold the land while a shore is being measured. The paused figures are splendid: the shore never stops growing.

**4. A checkerboard on the hills.** (`checkerboard_close.png`) Roughness at full, then Other sand: about 6 s later a patch of light and dark squares appears on a ridge at the left, and stays. Seen on both visits that went there.

**5. The best discovery here is printed small and never said.** Measured dimension, before rain and after:

| Slider | Before | After |
|---|---|---|
| smooth | 2.00 | 2.17 |
| .5 | 2.20 | 2.14 |
| .6 | 2.29 | 2.08 |
| rough | 2.50 | 2.00 |

Rain roughens smooth ground and smooths rough ground. That answers my question "does rain change that number?" better than I hoped. Say it once, in words, when a visitor has seen two such lands. (Four lands, one seed, one storm: check it on more before saying it. The page never prints less than 2.00, so the last figure may be lower.)

**6. "Same land, other roughness" is only half true.** The slider keeps the seed, but it also sinks the dunes and raises other hills. With the general slope taken out, the smooth land and the roughest agree by only .42 (1 is the same land); smooth and .5 agree by .74. (Worked out with the page's own code, 256 cells.) So I cannot see what roughness alone does. Keep the large hills, and change only the fine ones.

## The pieces marked "Later": which I need

**Needed for a pass**
1. **Type the dimension and the seed, and show both.** Now the slider has eleven unnamed places, "Other sand" adds one to a seed it never shows, and I can neither note a land nor return to it, except by link or Keep. The state holds both numbers already. Showing the dimension asked for beside the one measured answers another of my questions.
2. **Move one hill.** It is the only question that starts from me: raise the ground here, let the same rain fall, and see whether the rivers move. Leaving out a drop says "no". Other rain says "28%". A hill is the third experiment, and the one that says why: the ground decides.

**Not needed for a pass:** height of the sea, time of day, power, the glide, the 1991 lands by name, the doors. Of these I would take the 1991 lands first: their numbers and the drawing rule are already in `model/forge91.js`, and nothing on the page shows that 1991 ever happened.

## The builder's claims, held against my table

| Claim | What I found |
|---|---|
| Two drops end far apart | True in the first minute: .638 apart when I looked at 50 s |
| Leave out one raindrop | True and honest: "No river moved", then 0.2% on a second try. About 18 s each time |
| Other rain | Works, and the brass and steel rivers read well. It gave 28% where the builder says 36%. I ran it at four times speed and later in the drying, so I do not call either wrong |
| Four views of one field | Two of the four, on the opening land (1) |
| Same land, other roughness | Half (6) |
| Shore and ruler | Yes, if paused (3) |
| Undo | Twelve steps back to the start, each about .2 to .3 s, lands and rivers right to the eye |
| A link makes the same land | The land looks right and came back in 22 s. I did not get to compare it bit for bit: the water had moved on between my two readings |

## Wishes

- Four taps of my own, each with its twin, all ended "The same river, the same end." True, but a poor first answer. After the first, offer the ridge before the twin.
- When rivers are compared, dim those that did not move. At present brass covers everything.
- A line for the two storms: smooth land, the rain decides; rough land, the hills do. The builder has measured it, and the visitor is never told.
- At 720 high, Keep and Copy a link are below the fold of the panel.
- "Your turn" comes at 49 s. A hint about holding for rain could come while it rains.

## Not checked

Sound; late frames and cost (the page did lower its own pixels on this shared chip); phone, touch and turning the land; 2560x1440; reduced motion; the link bit for bit; Keep and its return; undo beyond twelve; the water against the exact model; the one-drop table; whether the checkerboard shows on other lands or at full pixels.
