# Design review, round 3: the Art Director

30 December 2026. **[M]** seen or measured today, **[J]** judgement, **[E]** not rendered. Stills only, 2560 x 1440.

## Verdict

**Condition met. Criterion 4: PASS.** Section 5 holds the pigments, lamp, coverage and lightness rules. One gap: the camera line gives eye positions only. Add target and lens, and match the code, whose close-up eye is (0.28, 0.92, -1.12), not the page's (0.5, 0.95, -1.1).

**Your changes are right.** All of them beat my version.

**Awe-inspiring? Close, for stretches.** The best shot is empty.

## Five changes, in order

**1. Give the finale an event.** Both bobs are still from about 32 s to 68 s, and the close-up at 57 s shows an empty crossing. Let go **where three colours meet**.
- 49.5 s: steel, grain (0, 0). It hovers about four seconds, then slides to gold.
- 57 s: brass, grain (1, 0), its neighbour. It hovers, then slides to blue.
- Hold the close-up to 66 s, slump at 68 s, ghost hand from 74 s.
- Words: "Three colours meet here." "One grain to the side."

Your own model gives these endings, and escape in 4.4 s and 3.9 s [M]. It is the whole idea in one picture, unstaged. *Evidence: `ad_1_finale_before_after.png`, `ad_hero_61s.png`.*

**2. Lower, broader hills.** They are still cooling towers: grains stretch into scales on their sides, old furrows hang on them like wires, and the steel ball sinks into the blue one at 15 and 20 s.
- `cap` -0.075 (was -0.035); dome width 0.05 (was 0.02).
- Raise the hill over radius 0.02 to 0.42, separately from its colour, which spreads 0.08 to 0.34.
- Fade furrows by 80% on hills.

The ball now clears them. Shaded sides are still too steep close up. *Evidence: `ad_2_hills_and_patches_before_after.png`.*

**3. Patches should look thrown, not cut out.** Now each is a neat oval with a sunken, dark-rimmed edge.
- Vary the radius by angle, about 22%, using three waves of 3, 7 and 13 lobes.
- Core fades from 0.25 to 0.85 of the radius, with a thin scatter of grains beyond.
- Cut the relief under a patch to about a third or less; that dish made the dark rim.

**4. Light the edges.** The far bed falls to a cold purple-grey that reads as fog, and dulls the wide map.
- `fall` 0.6 (was 1), `exp` 0.72 (was 0.6), `amb` 0.5 (was 0.65).

Shadows deepen, the edge turns warm, and the wide map's median lightness goes from 0.43 to 0.49 (spread 0.50 to 0.52) [M]. Elevation 11 was muddier; stay at 14. *Evidence: `ad_3_light_before_after.png`.*

**5. Reframe the close-up and its approach.** At 51 s brass is cut off at the top; at 57 s steel is sliced by the right edge and the red hill by the left.
- Eye **(0.12, 1.0, -1.34)**, target (0.12, 0.04), lens **1.9**.
- Leave the high view at 41 s, arrive at 50 s.

Both bobs, the crossing and the blue hill are now whole. Going lower (eye 0.45 to 0.62) showed the map's end as a dark wall.

The other moves hold up: 20, 26, 32 and 48 s are all sound compositions [M]. Smoothness needs a person watching.

## Checks

| | Median L | 5th to 95th | Below L 0.20 |
|---|---|---|---|
| Yours, 4 to 84 s (five frames) | 0.43 to 0.52 | 0.37 to 0.55 | up to 2.5% |
| Mine, 20 to 61 s (four frames) | 0.47 to 0.55 | 0.42 to 0.60 | up to 5.6% |

All pass. Frame time at 40 s: yours 5.0 and 5.8 ms, mine 5.3 and 5.4 ms, median. No measurable cost.

## Smaller, not rendered [E]

- The brass ball reflects blue as grey. Raise its blue tint from 0.36 to about 0.55.
- The slump takes three seconds. Give it eight, so sand seems to settle, not switch off.

## Not tested

Touch, sound, live motion, colour vision with the new light, a real laptop, or stripes. Rerun stripes on the new close-up.

Changes are in `ad_look2_changes.diff`. Light and close-up values were page options, so they are not defaults there.
