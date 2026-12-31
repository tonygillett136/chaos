# The Referee: design draft 3 and look2, round 3 (30 December 2026)

[V] computed or run by me (`tests/seeds/doors/l3.py`, `press.mjs`). [I] inferred.

## Verdict on criterion 3: FAIL, narrowly

The mathematics is right. The opening world fails: its caption is false for about a quarter of presses on the finished map, and some sentences describe things look2 does not do. With the wording below and a passing press test, I need no further round.

## Round 2 findings

| # | Finding | Status |
|---|---|---|
| 1 | The 1e-10 floor | **Fixed** (name layout) |
| 2 | Hook and watershed numbers | **Fixed** for watersheds; hook **partly**: frequency missing |
| 3 | Cuts breed spirals | **Fixed**; say "deterministic Eat" |
| 4 | Raindrop figures | **Fixed** |
| 5 | One ending per grain | **Partly**: map correct, drawing and pressing not |

## New findings

**1. BLOCKER. You press one grain and the bob leaves from another.** [V] `pick` intersects the flat plane y = 0, but the filled bed stands up to 0.25 away from it. On the real page at 42 s, map filled, 900 presses on clearly red or blue grains:

| Bed | Bob ended on the colour pressed |
|---|---|
| As shipped (`rel=1.9`) | **77.2%** |
| Flattened (`rel=0`, control) | 95.6% |

My own model agrees: 28% differ, with a typical offset of nine grains. "Let go here, and this colour is where it stops" is therefore false as experienced.
**Fix:** march the press ray against the bed's height, as the shader does, then call `grainAt`. Place the ghost hand the same way. Add a tenth check: at least 95% on this press test, with `rel=0` as control.

**2. MAJOR. "One grain where it was let go takes that hill's colour" is false for the opening's own steel bob.** [V] Coverage is capped at 0.8, so 19.9% of grains can never be coloured. Grain (-159, 238), the steel start, is one of them.
**Fix:** always colour the grain a bob was let go from. **Until then, wording:** "A patch of colour spreads from where it was let go."

**3. MAJOR. "Never blended" fails below about 1440 lines.** [V] In the high view the weight on single-grain colour is 0.96 at 1440 lines, 0.46 at 1080 and **0 at 720**, where the drawn bed is an average.
**Wording:** "One ending per grain, never blended where a grain is at least two pixels wide. Smaller than that, the bed shows an average, and look closer says so."

## Sentences to change in DESIGN.md

| Where | Problem | Replacement |
|---|---|---|
| Section 4, world 1 | No layout is given anywhere, though section 7 demands it | Add: "Layout for every pendulum number here: magnets on a ring of radius 1, spring 0.5, friction 0.2, softening squared 0.0625, let go from rest." |
| Table, "about 6 s" | Caught at 7.0 s [V, page log] | "7 s" |
| Table, "22 s Caught by another hill. The camera starts to rise" | Caught at 16.5 s; the camera leaves its low position at 17 s [V] | "16 s Caught by another hill. The camera starts to rise" |
| Section 3, 0.016 | Region missing | add "for starts within 2 to 3 ring radii" |
| Section 3, "245 of 250" | Search distance missing. I found 96% within 0.4, 78% within 0.1 [V] | add the search radius used |
| Section 5, "how long the swing wandered" | It is distance; hills are reshaped | "Height is how far the swing wandered: lower is farther. Hills are domed by hand." |
| Section 7, "same step and method as the map" | look2's map uses 32-bit and step 0.04; the bob 64-bit and 0.02 | Change the map to 0.02: agreement rises from 99.68% to 100.00% of 60,000 [V]. Then: "the same step and method as the map, which runs in 32-bit" |
| Doors, hook | Frequency missing | "Swing the hook twelve times as wide as the ring, at frequency 4, ..." |
| World 2, Eat | Variant missing | "in the 1991 Eat rule, deterministic, a cut simply closes" |

I found no other false statement; the five doors do join six worlds. Not re-checked: frame rates, deep zoom, sand conservation, prior art.

## look2, point by point [V]

- **PASS is right and safe.** -2.912474 at 0.141 from the centre is the true pass. By symmetry three such rays wall off the wells. Recompute it when magnets move.
- **The hash agrees.** Half a grain of error would give 95.4%, so the check would catch it.
- **Captions** are fine except "Let go here..." (finding 1).

**`check.mjs` passes 9 of 9 for me (99.72%). It misses:**
1. Where a press lands (finding 1).
2. The drawn frame. It reads the map texture, in a window too small to draw single grains.
3. Whether a grain ever lands (finding 2).
4. The twins, which its header promises.

## Confirmation (look3 and the revised DESIGN.md)

**Criterion 3: PASS for the design stage**, with the three wordings below.

- **Real clicks** [V, `press3.mjs`, `press3b.mjs`]: live page, filled raised bed, 1440 lines, mouse clicks on clearly red or blue pixels, scored by the page's own log of where each bob stopped. **163 of 165 ended on the colour clicked** (80 of 82, then 83 of 83). Flat control: 82 of 82. Seven further raised-bed clicks and five flat ones could not be scored.
- **`check.mjs`**: 12 of 12 for me. Map and bob now agree in 100.00% of 4,000 starts.
- **Opening times** match the page: red at 5.0 s, furrow left at 12.7 s, gold at 14.4 s; at the crossing, gold at 54.6 s and blue at 61.6 s, after hovering 3.9 and 3.4 s.

| Sentence | Replacement |
|---|---|
| "Steel is let go exactly there" (it starts 0.003 away; exactly there it would never move) | "Steel is let go from the grain nearest to it" |
| "A press ends on the colour pressed 99.6% of 900 times" (no press was made) | "The grain found under the pointer had the colour seen 99.6% of 900 times, and 163 of 165 real clicks ended on the colour clicked [M, red and blue grains, 1440 lines, headless]" |
| "Full coverage: never above 0.75" (patches reach 0.8) | "0.75 for the map, 0.8 in patches" |

**Checks that are hollow or thin**
- "A press ends on the colour pressed" calls `R.pickAt` and the model. It never clicks, so a broken pointer handler would pass. Add a few real clicks.
- Nothing checks that the let-go grain is always coloured.
- The twin check has its own typed copy of the coordinates, so changing the pair in `look.js` would not fail it.
