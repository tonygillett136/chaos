# The Mandelbrot Sets, round 1: the art director

**NOT YET.** Four things must change.

With the chip to itself, this fall is the best minute in the set and stands beside world 1. When the chip is shared, the sand vanishes and leaves a blank screen.

## Is my refusal of the first still answered?

1. **The halo that made a black ball of the hole: answered.** The hole is now a flat, dead black.
2. **Blue ground like plastic: answered.** It is sand, with grains on the ridges and slumped slopes.
3. **Cliff faces as stretched streaks: not answered.** See 2 below.

## How I looked

- The fall live at 1280x720 for 114 s, and at 2560x1440 with 19 stills up to 92 s. Other jobs could share the chip in both.
- The fall again at 2560x1440 for 108 s with the chip to itself (`slot.py --alone`): 6,464 frames, 14 over 20 ms, worst 33.5 ms.
- By hand at 1280x720, double density: a press, Almost the same, More, one rule, its Julia set, one 1991 picture (FEATHER).
- An emulated phone: the fall to 55 s, a tap, the pair.
- No page errors in the desktop runs. I judge motion from ordered frames; I cannot watch video.

- Light, on nine frames of the chip-alone fall, 2 to 90 s: median 0.29 to 0.53 (world 1: 0.49), 0 to 21.5% very dark, which is mostly the hole. Stripes at most 4 against my limit of 5. The pair just reaches 5, in 2 of 117 windows, by my coarse test.

## Must change

1. **The sand can disappear and leave a blank screen.** `ad_1_blank_2560_loaded.png`, `ad_3_blank_1280.png`
   - At 2560x1440 on the shared chip, all eight stills from 52 s to 92 s are empty: plain blue, then plain tan. "And again." is shown over nothing. Coarse, swollen grains come first, at 19 and 23 s.
   - At 1280x720 on the shared chip it was blank for 1.1 s at 75.6 s, then for 8.9 s from 77.1 to 86.0 s, most of the way to the third arrival.
   - With the chip to itself it never happened (`ad_2_same_fall_alone.png`). So I tie it to load, but did not measure the load or trace the cause.
   - The source points one way: `world.js` line 131 counts a frame whose sand is not ready (`behind++`) and moves on regardless. My inference is that the fall outruns the sand.
   - A slower computer may well do the same. Let the fall slow down or wait when the sand is late, and always keep the last good sand on screen. Test it on a deliberately starved chip.

2. **The cliffs are still stretched streaks.** `ad_4_cliffs.png` (2560x1440, 2 s)
   - Round grains on the flat turn into long vertical smears on every wall, like a picture pulled down over an edge. The opening holds still on this for about 5 s, and each arrival shows it again.
   - Put round grains of the same size on the walls, or cut them in layers. This is the one place where the sand stops being sand.

3. **"The other is dust" is said over the more solid of the two.** `ad_5_pair.png` (Almost the same, 17 s)
   - The left one, which "holds together", is a hole. The right one, "dust", is an unbroken cream slab with carved spirals. A passer-by will read it backwards.
   - Make the right one visibly fall into separate grains and specks, or change the words to match what is seen.

4. **On the phone the pair is tiny and cut off.** `ad_6_phone_pair.png`
   - Both shapes run off the outer edges, and together they fill about a seventh of the height. The rest is empty sand, with black above it. Stack them one over the other, each whole and nearly the full width.

## What is right, do not touch

- The spirals from 9 to 24 s: red, cream and blue under one low lamp. Awe, and it is sand.
- The first arrival out of the field of small spirals, and the second out of the cream branches and red lattice.
- The third leg. It is plainer, and I would keep it: the broad patches and small pits are a rest after the lattice, and the star that opens into the third arrival is strong.
- The black at the end, about 5 s. It works as a breath before the whole set returns.
- The dark: here it is the subject.
- The fall on the phone, to 55 s. It is as good as on the desktop.
- The short sentences.

## Wishes

- **The balls float.** In the pair their shadows lie far away, beyond the shapes, and read as stray smudges (`ad_5`). Bring the balls lower.
- **The black water mirrors the ball but not the cliff.** At the shore the silver ball's reflection is nearly as bright as the ball, so it looks like two stacked balls (`ad_7_shore.png`). Dim it, and mirror a little of the cliff.
- **Empty boxes.** Opening More during the pair shows "across", "up", "width of the view" and "steps" with nothing in them (`ad_8_empty_fields.png`). Hide them there.
- "By a hair": the labels go from -0.737, 0.109 to -0.755, 0.117. A reader may not call that a hair.

## Not checked

- The sound, the memory figures, the smallness figures and the agreement with the 64-bit model.
- A real phone, or any slower computer. The phone fall after 55 s, and the phone pair after its change.
- The other 1991 pictures, "Set beside set", "Find the edge", typed values, and reduced motion.
