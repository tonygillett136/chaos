# World 1, round 1: the art director

**NOT YET.** The desktop picture is the approved look, and in places better. Five faults break the illusion. The first removes the sand altogether on a phone.

Checked on the real page in headless Chrome: the opening at 1280x720 (scale 2, 22 moments; scale 1, 8), my own drops, every page of the row, hold, zoom to 0.0001, a dragged magnet, pushing, 12 magnets, colour by time, all ten demo layouts (run about five times fast, three moments each), 1991, phone both ways, and 2560x800. No page errors in the runs that recorded them.

## Must-fix

**1. On a phone there is no sand.** `ad_1_phone_no_sand.png`. At 390x844 the whole map is smooth enamel with cut edges. Brightness variation inside flat blue is 0.06 of the mean at scale 2 and 0.23 at scale 3, against 1.24 on the desktop. Seen in both scale 2 runs and in the one scale 3 run.
Likely cause, from reading the code, not tested: clumping depends only on the picture's height, 1440 lines or more meaning no clumps. A tall phone passes that, but its lens is pulled back to about 0.37 of normal, so grains fall below a pixel.
*Satisfied when:* clump size follows how wide a grain really is on screen, and the same patch reads at least 0.6 at scales 2 and 3.

**2. Zooming in shows the edge of the model.** `ad_2_zoom_edge.png`, `ad_2_dark_arc.png`. Two things:
- After letting go and pressing + (seen from width 0.31 down to 0.02), the sand ends in a hard dark rim in the top corners, like a plastic lid. With the low camera there is also a square-cornered notch, top centre. I saw the notch only with the view set by script. Without a patch underneath, the edge fades softly.
- A dark arc crosses the sand where the focus is sharp. In pale sand, brightness drops from 0.58 to 0.46 within about 80 pixels at scale 2. It is faint in the opening's first seconds and plain in every close view with the low camera.

*Satisfied when:* zoomed sand always fades out or fills the frame, and brightness across the focus line changes by under 5%.

**3. The paper turns to frosted glass.** `ad_3_paper_to_glass.png`. When the mouse rests, the controls drop to 60% opacity and the sand shows through them. That is a software panel, and it is in nearly every frame of the opening and demo. Readability is fine: 4.75:1 at worst in five frames. The material is wrong.
*Satisfied when:* resting paper stays opaque. Make it smaller, darker as if out of the lamp, or slide it mostly off the table.

**4. The steel ball becomes an egg.** `ad_4_eggs.png`. The low camera stretches it near the sides: about 1.3 times as wide as high at 6 s, about 1.35 at 2560x800. It is also cut by the frame at 52 and 56 s and in my first drop; the brass ball is cut at 65 s. I raised cropped balls in design round 3. The eye forgives odd sand; it does not forgive a sphere that is not round.
*Satisfied when:* no ball is wider than 1.12 times its height, and no resting ball is cut by the frame at 16:9. Stand farther back with a longer lens, or draw balls with the stretch corrected.

**5. A weight rests on a magnet that pushes it away.** `ad_5_rests_on_a_pusher.png`. Let a weight settle on blue, then choose "pushes". The hill becomes a pit, the colours change, and the ball still sits there 20 s later with its needle in the pit. The picture states something false.
*Satisfied when:* a weight at rest swings off again, or is lifted out, when its resting place stops being one.

## Wishes, in order

1. **Demo: the row of five and the slippery one** (`ad_wish_row.png`). The full map is coloured static, and in the row the hills look like lumps of rock. Stop filling at about a third, or stay close to the hills.
2. **Colour by time** (`ad_wish_time.png`). Handsome, but the white pools end in a hard line on their outer sides and the far field is one flat orange. It reads as a heat map. Soften the first step and spread the slow end.
3. **The 1991 screen** (`ad_wish_1991.png`). The old screen itself is right: hard pixels, no fake monitor. Around it are flat beige boxes, outlined browser menus and an empty box. Use the same paper, shadow and row as the sand.
4. **The row at 1280 wide.** On Map, "Whole" is cut to "Whol", and the width 0.01959 loses its last digit. Labels are 14 and 15 px, plot lettering 11 to 12. I asked for 18; nothing should be under 14.
5. **Phone upright.** The top third or more is empty wall with a faint level line across it (4, 11 and 56 s), and the red hill is cut at 4 and 11 s. Lower the horizon and stand back.
6. **Twelve magnets** (`ad_wish_twelve.png`; my own layout). The nearest hide under the row, and blue pigment covers only the back of its mound.
7. **The ball's reflection.** A blue ceiling with a hard oval edge and a second pale lamp: a studio picture, in a world with one lamp. Tony approved it, so only a wish.
8. **The ring of 64.** Outlined dots on the sand are chart marks. Let them be grains.

## What is right

- **Light and shadow:** one lamp, long true shadows. Over 16 frames median lightness is 0.47 to 0.58, and at most 4.4% of pixels are near black. The spread is 0.35 or more everywhere on this measure. Pass.
- **Stripes:** worst window 4.5 pairs against a limit of 5, in the two-pull, two-push demo. A pass, but close; the check is coarse and misses diagonals.
- **Words and type:** one serif, short sentences, real paper with the lamp on it. When opaque they belong to the table. The brass pin and brass wipe wire are lovely.
- **Hold and wipe:** the best comparison tool I have seen in a piece like this.

## Would I hang one on a wall?

Yes, two. **The thick demo** (`ad_wall_thick.png`), five pigments in broad petals, is a poster today without the controls. **The crossing at 56 s** (`ad_wall_crossing.png`) is the second, once the cropped ball is gone.

Against the best I know: it beats the ten public chaos pages I captured in design round 1, which are mostly light on black. It is not yet at the level of a good title sequence, where no frame shows how it was made. Faults 2, 3 and 4 are exactly that.

## Not tested

Smoothness, sound, a real phone or Safari, colour-blind views of the new pigments, the row of stamps, and reduced motion.
