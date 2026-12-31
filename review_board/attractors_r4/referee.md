# Strange Attractors, round 4: the referee

**PASS.** Both of my points are mended, "Try a tiny change" is now right after another rho, and the new sentences for r from 0 to 1 are true.

Page: app_att4 (with the change to the logistic sentences made during the round), 1280x720. One live run with real presses and keys (about 55 s), and two stepped runs at 30 frames a second. The sums are my own program, not the page's.
Pictures and scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/att4ref/` (`a.jpg`, `a.log`, `b.log`, `e.log`, `num.mjs`, `low.mjs`).

## My points of round 3

1. **A second number typed in the box was refused. MENDED.** Pressed into the box and typed key by key, each followed by Enter, one after another without leaving the box: 229.6, 99.53, 330, 146,88 (with a comma), 27, 60. All were taken as typed. 27 was refused rightly, "Please type a number from 28 to 330.", and the old number came back.
2. **The jolt measure left out the largest jolt. MENDED**, both the measure and the motion. `finger.mjs` now measures across the moment of letting go, and my seven places are in it or were in it already. My own measure, from one second after the press to 14 seconds, against the limit of .0393:

   | pressed at | round 3 | now |
   |---|---|---|
   | 1220, 560 | .178 | .0251 |
   | 60, 60 | .106 | .0087 |
   | 400, 520 | .091 | .0157 |
   | 90, 420 | .079 | .0185 |
   | 1190, 250 | .076 | .0158 |
   | 700, 120 | .031 | .0082 |
   | 1000, 650 (new) | - | .0152 |
   | 200, 640 (new) | - | .0129 |

The two sentences I called not quite right are changed ("stretched until it reaches both wings"; the eight heights are gone), and so are the odd wordings I named, except "with 24 heights, in pairs that are almost the same", which is rare.

## "Try a tiny change" after another rho: MENDED

Real presses under More, then the button at once:

| before | the grains start | flew under | parted at | by my program |
|---|---|---|---|---|
| rho 14, "Coming to rest" | 3.0 s after the press | 28 only | 1.870 | 1.870 |
| rho 350, "Single loop", pressed 1 s later | 1.4 s | 28 only | 3.355 | 3.350 |

Both lie inside the dotted stretch (1.35 to 6.43). That stretch is meant to hold nine pairs in ten: from 400 starting places I find 1.5 to 6.6 for the middle nine tenths.

"Change one number" sweeps by itself again after the slider was used: 62.9, and 2.5 s later 94.4.

## The logistic page, r from 0 to 1 (changed during the round)

I compared the sentence with 200,000 steps of my own at 3,989 values of r from 0 to 4, leaving out only the closest neighbourhood of 1 and 3, where nothing settles in that time. None differs. At .95 "slowly dies away to 0", at 1 "dies away to 0, but very slowly", at 1.001 "slowly settles on one value": all true.

## The three changed tests

- **`finger`, 25 pixels to 1:** fair, and tighter. The builder says himself that it does not catch the planted slip any better. That is honest, and it leaves a hole: in 10 of 20 places the slip passes. Since hardly anything can be seen there, I do not mind.
- **`explore`:** fair. The sentence about the small copy now has to wait for its sand, which is what I had wished for, and the check asks for that. That somebody who only watches never sees the tip about pressing is a choice, not a fault of the test.
- **`chip`:** fair. It compared sand under 104 with a model at 28, so the test was wrong and not the page. It now also demands that the sand flew under 28, which is stricter.
- **The limit on cost, .3 to .8 ms:** raised after the timing, told openly, and joined to a live run. The engineer should judge it. The cheaper floor was timed once only, so "about a millisecond" is a guess until there are three against three.

## The explanation, computed

True: two grains usually part "after about six seconds" (my middle value 5.5 s at the page's speed); a thousand times closer keeps them together "about three times as long" (3.07; half of the pairs lie between 2.5 and 3.9); 24 populations at r = 3.9 are spread over most of the range after about fifteen steps (11 to 13 steps from three starts, 19 from the exact middle); four sizes at 3.5; the small copy about 40 times narrower than the picture (42).

Not computed anew: the ratios 4.31, 4.59 and 4.65 below rho 100, and the history.

## What must change now

Nothing.

## Wishes

- "The two grains have now separated" came 2.3 units of the model's time after they had parted at rho 350, nearly four seconds, because the sentence before it was still up. Let the news push the forecast off.
- The jolt measure still looks only at where the eye stands, not at which way it looks. On a fresh page the turn at 400, 520 is now gentler than before: its largest change is .022 degrees a frame, against .123 in app_att3. But with nobody touching, I find one change of .7 degrees between two frames (30 a second) at 1.9 s, about 9 pixels, and about the same (.72 to .76) in three presses that followed earlier ones: five frames after letting go at 400, 520 and at 90, 420, and 43 frames after at 700, 120. app_att3 has one of .9 untouched, so it is not new, and nobody has complained. I did not look at a picture of it or find the cause. Measure the turn as well.
- At exactly r = 3 the page says "the value settles too slowly to say where it ends". It ends at two thirds.

## Not checked

Phone, touch, sound, timings, the closing look at 2560x1440, the tree's table opening, the cobweb and time plots, Hénon and Yorke, links and the saved list, the page's own show from beginning to end. `finger`, `explore` and `chip` I read and did not run.
