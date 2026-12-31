# World 1, round 2: the art director

**PASS.** All five must-fixes are closed. I found no new must-fix.

The longer lens did cost the opening some drama. That is my first wish, and I would do it before anything else on the list.

Page judged: `app_r2/index.html`, in headless Chrome, one page at a time. No page errors were reported in any run. Smoothness was not judged.

## The old findings

| Round 1 must-fix | Now | How I know |
|---|---|---|
| 1. No sand on a phone | **Closed** | Grain variation in flat blue was 0.06 and 0.23. It is now 1.05 (scale 2) and 1.10 (scale 3); my floor was 0.6. All three hills fit in portrait. `ad_phone_sand.png` |
| 2. Hard bed edge and dark arc when zoomed | **Closed** | No rim, notch or arc seen at any width I tried from 10 down to 0.0003. See below. `ad_2_zoom_corners.png` |
| 3. Paper turned to glass at rest | **Closed** | The resting card is opaque. Worst text contrast is 8.4 to 1; it was 4.75. |
| 4. Egg-shaped balls | **Closed** | Read off the stills: 1.03 (2560 by 800, 6 s), 1.05 (10 s), about 1.0 (52 s), 1.06 (65 s). My limit was 1.12. No ball was cut by the frame in the opening stills. `ad_3_balls.png` |
| 5. Weight at rest on a pusher | **Closed** | About 1 s after choosing "pushes" it had swung right across the bed; by 18 s it had settled on gold. `ad_4_leaves_the_pusher.png` |

**The soft corners.** Acceptable. They read as the lamp's reach ending, not as a hole in the world. One reservation: the colour drains to grey before the light does, so at width 0.02 the corner looks like fog over red sand. If you touch it again, darken the corners and keep their colour.

**The arc, in numbers.** In round 1 brightness fell from 0.58 to 0.46 at the focus line. Now, down the middle of the same zoom, it falls gradually from about 0.52 to 0.39 towards the top edge. Neighbouring strips still differ by up to 9%, more than the 5% I asked for, but that is grain and falloff. I see no line in the picture.

**Light and stripes.** Fourteen frames measured, including the row of five, slippery, thick, six and twelve magnets. Median lightness 0.45 to 0.61 (target 0.40 to 0.70). At most 5.1% of pixels very dark (limit 10%). Worst stripes 4 pairs (limit under 5). All pass. The stripe test is coarse and can miss diagonals.

## Did the longer lens cost drama?

Yes in the first twelve seconds, no after that. `ad_1_drama_before_after.png`

- **Lost:** in the approved still the sand runs away into haze, the near hills loom over the far one, and the shadows fall out of the frame towards you. Now it is a neat tabletop seen from a chair. The three hills are nearly one size, and the leaning strings now hang almost straight.
- **Gained:** the balls are balls. The crossing at 56 s is better than before, and the full map at 36 s is at least as strong as the approved still. `ad_wall_crossing.png`

It breaks no illusion and I would not be ashamed to show it, so by our definition it is a wish.

## New: must-fix

None.

## New: wishes, in order

1. **Lower the camera for the opening, and keep the long lens.** The egg shape comes from the wide angle, not from being low. Start nearer the sand, let the far hill go hazy, let one shadow leave the frame, then rise to the present view by the time the map spreads. I have not tested this; check the balls stay under 1.12.
2. **The Compare row cuts off its first choice.** At 1280 wide, after "Ring of 64", the result pushes the row along and "Almost the same" reads "nost the same". Put the result on the caption card. `ad_wish_compare_row.png`
3. **Many magnets fall out of frame.** With twelve magnets, set by script, one is cut by the bottom edge and another is mostly behind the buttons. The framing now follows the window's shape; let it follow the layout too. `ad_wish_twelve.png`
4. **Brass hides behind steel at 56 s.** This is the best shot in the opening. A few degrees of turn would show both.

## Worth saying

- "Thick" is the best new picture here: huge plain petals of colour with a cross and a square pressed into them. It could hang on a wall. `ad_wall_thick.png`
- The time colours are now soft and readable, and the scale strip explains them. My round 1 wish is answered.
- "Moved by about 7 grains. Red, not blue." is the whole idea of the world in one card.

## What I did not check

Real phones (I used phone-sized windows), sound, smoothness, and magnets placed by hand in the twelve-magnet case. Ball proportions were read by eye from enlarged stills, so allow about 0.02 either way.
