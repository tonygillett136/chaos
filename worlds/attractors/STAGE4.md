# Stage 4: Hénon and Yorke (design, nothing built)

**The idea: do not plot points, stir the sand.** In 1991 a point hopped and left a dot. Here a whole bed of sand, half gold and half green, is carried by the rule, one step after another, and one watches it being marbled. No other picture in this world does that.

## Hénon: "Stir the sand"
1. A square of sand, left half gold, right half green, lies there for two seconds.
2. One step: the sand is bent (a shear) and turned. Both are smooth motions, so every grain slides visibly to its place. About 1.5 s a step for the first five.
3. The steps come faster. Sand that is carried too far slides away for good. In a trial with 40,000 starting places, 39% of the square was still there after 3,000 steps.
4. What stays winds itself up into a spiral, with five islands round it. At every step each island moves to the place of the next, and keeps its own sand.
5. After about 200 steps the picture slows and rests. Then the hand is offered.

- **The dial, Rotation (0 to 4):** letting go of it starts again from the square. `henon_eight_rotations`: every setting gives another figure, from a drop to a triangle.
- **A press** changes the colour of a small patch, and one watches where it goes. In an island it stays together.
- It is exact: each spot of the bed is traced back to where its sand came from. The rule neither piles up nor thins the sand, so the bed stays even, and colour and edge tell the story.

## Yorke: "Sheets without an edge"
- What leaves at one side comes back at the other. The rule pushes the sand together, so ridges grow by themselves, like dunes: here height tells the story.
- Low strength gives gold and green dune crests that trade places. Higher strength gives folded veils. Torus, Klein bottle and projective plane are three ways to join the edges.
- Here grains must be carried forward and counted; tracing back does not work once the sheet folds over itself.

## Order
Hénon first, alone. Yorke only if Hénon passes the board. The horseshoe of 1991 is left out: it is one curve in many layers, and the logistic map already has the zoom.

## Doubts
- **Little chaos in Hénon.** At the setting shown the chaotic part is a thin rim; the picture is about order. My try to show a patch being torn up failed, because the place I chose lay in an island. The words must not promise mixing.
- **Between the steps the motion is ours.** The rule only says where the sand is after each whole step.
- **Cost not measured.** 200 steps back for each of about 600,000 cells looks cheap on paper. That is an estimate.
- **It is flat.** The stills are lit from above by a small program, not by our lamp and camera. The first test in the page is one still of step 220 beside the dust.
- 32-bit numbers: near the rim single spots will be wrong after some dozens of steps. To be compared with 64 bits before anything is claimed.

## Stills
`worlds/progress/attractors_stage4_*.jpg`. Start with `henon_stirred_220_steps` and `yorke_steps_…`. The steps are at 0, 1, 2, 5, 12, 40, 200, 1,000 (Hénon) and 0, 1, 3, 8, 20, 60, 200, 201 (Yorke). The rules are those of `model/old1991.js`, in 64 bits. Program: `tests/stage4-stills.mjs`.
