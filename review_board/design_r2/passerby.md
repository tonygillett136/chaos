# Design review, round 2: the passer-by

Reviewed: `design/DESIGN.md` draft 2, and the look test in `prototypes/look/`. I looked at 13 captures from 0.5 to 60 s in order, plus the three supplied stills,
then ran the page live twice: once untouched, once clicking the sand at 8, 19 and 35.5 s.

Labels: **[M]** seen or measured by me now. **[J]** my prediction or taste. No strangers were tested, and I saw stills, not smooth motion.

## Verdicts, for the design stage

| Test | Verdict | Why |
|---|---|---|
| Criterion 1: the first 60 s of every world, believable | **Fail, narrowly** | Four worlds now have a first minute I can tell and mostly believe. Mandelbrot has one entry, "0 s falling", and Forgeries stops at 3 s. World 1's own first minute puts its best sight last (new finding 1). Text changes and re-timing would fix this; no rebuild is needed |
| Criterion 7: scope can be finished | **Pass, marginal** | Risk tests first, fallbacks named, world 1 finished alone, then "Tony decides". That is a real stopping point. Weakness: nothing is released until all six pass (finding 7) |
| Double appeal | **Pass** | One screen and one state serve both. In world 1 the look test shows it: the stranger's patches are the explorer's map. For the other five it is a plan, not yet shown |

## The look test, as a stranger

| Time | What I see [M] | What I do [J] |
|---|---|---|
| 0.5 s | Beige sand, three little cones, a steel ball at the edge | Might walk past. It is handsome, and it is beige |
| 3 s | The ball has cut a long groove. "Where will it stop?" | I get it at once. I guess |
| 6 s | It loops the far cone | Caught. I was right or wrong. Good |
| 9 to 14 s | A splash of red, yellow and blue where it began. The ball jiggles. The caption still asks where it will stop | What is the splash? It *has* stopped. First moment I could leave |
| 15 to 18 s | "Again, from almost the same place." Two balls so close they look like one | Leaning in |
| 21 to 30 s | They split. Steel at the far cone, brass at the near left one, the fork plain in the sand | **The best moment.** No words needed. I would point at it |
| 31 to 38 s | "Each grain is a place to let go." Faint speckle | I read it twice. Second moment I could leave |
| 45 s | A ghostly pattern under everything | Oh. Something is coming |
| 60 s | The whole floor is a red, blue and gold mandala | **This is what I would photograph.** Many will have gone |

It is much better than I expected. It looks like a real object, not a screensaver, and the twin swing explains itself.

## Round 1 findings

| # | Finding | Status | Evidence |
|---|---|---|---|
| 1 | Front door ends on grey | **Fixed** | The pendulum opens. Unstir is demoted, with "one visible wound" and never "for ever" |
| 2 | "Nudge" is invisible | **Fixed** | "The untouched twin is always shown." At 24 s the fork is obvious [M]. "Find the edge" stops dull nudges. Each world has its own verb |
| 3 | No clue what to touch, or that there are six worlds | **Partly** | Ghost hand, moving strip and keys 1 to 6 are in the text. The strip "appears with" the quiet controls, so whether a stranger who never touches sees it is unsaid. The look test has no hand, and first says "Touch anywhere" at 80 s [M, source] |
| 4 | Chaos Game finishes, then resists | **Fixed on paper** | Wind takes the fern at 10 s; bend the plant and every leaf bends. Needs the watching test |
| 5 | Pendulum lost its bet; the ground gives the answer | **Partly** | The question and the twin are back, bare sand keeps the secret, and patches replace dots. But there is no way to *pick*, and the question outlives its answer: caught at 5.6 s, still asking at 14 s [M] |
| 6 | Forgeries is a settings panel | **Fixed on paper** | Rain at 3 s; touch the land and it rains there |
| 7 | No cut line | **Partly** | Waves with end tests. But "A world that cannot hold a stranger for a minute is reworked, not shipped thin", with release only at wave 4, lets one stubborn world hold back five good ones |
| 8 | Expert's ideas of fun | **Mostly fixed** | Digit count gone from the first layer; arrival is grains landing. The six being "tellable apart at a glance" is promised but untested, and one sand under one lamp makes it harder |

## New findings

### 1. MAJOR. The picture that stops people arrives after they have left
**Evidence [M].** No colour at 0.5, 3 or 6 s; the first splash is there at 9 s. The full-floor map starts at 31 s, is about 15% laid at 45 s, 75% at 60 s and complete at about 65 s.
The design says "full colour is what stops people" (section 5), then opens without any. Glances at public screens are reported as typically under 800 ms (`research/06` section 4.2).

**Fix.** Give the first second colour, without giving away the answer: colour the three cones, and colour the ball's groove or shadow edge if needed. Start the map as soon as the twins part, at about 24 s, and finish by 45 s.
In demo mode, open on the finished mandala, let it be swept clean in 2 s, and then drop the bob. Test that against the bare opening.

### 2. MAJOR. The colours have no key until it is too late
**Evidence [M].** At 9 s the ball stops at a *beige* cone, and a splash of *three* colours appears somewhere else, at the start. Nothing links them. "Its colour is where the swing ends" comes at 38 s, while the cones
still look nearly beige. At 60 s, when each cone sits in its own colour, it is clear without words.

**Fix.** The cones carry their colour from the start (with the second cue section 7 requires). When the ball is caught, the grain at its starting point turns that colour first; the splash spreads from it afterwards. Clear the question at the catch.
Let the visitor answer it by touching a cone. That is the missing bet, and it doubles as the first safe touch.

### 3. MAJOR. The show takes the sand back from the visitor
**Evidence [M].** I dropped a bob at 35.5 s. At 37 s the script removed it, still swinging, and dropped its own elsewhere. The source runs every cue after 30 s even when `user` is set. My drop never got
to finish. This is a prototype, but the design has no rule against it: section 6 protects work only from *demo mode* after 60 s idle.

**Fix.** Add the rule: the first touch ends the opening script for good. The map may go on developing, quietly. Captions then answer what the visitor did.

### 4. MAJOR. The thing I would fetch a friend for has been cut
**Evidence.** Round 1 named "cut it and it grows back" as a thing not to lose. Now: "A small nick usually closes; halve it and it dies [M]", and the regrowing creature is "kept only if it can be done simply". The honesty is right. But the
stranger's natural touch is a big cut, so the likely first result is that they kill it.

**Fix.** Lead with the cut that pays: cutting the *spirals*, where new ones are born from the ends. Make the regrowing creature a named risk test at the start of wave 2, with a yes or no, not an aside. If the answer is no, find another
one-sentence wonder for this world before building it. If a creature can die, let the next one drift in within seconds.

## Needed for criterion 1 to pass

1. Write Mandelbrot at 0, 15, 30 and 60 s, and say what changes, since a steady fall is the same event for a minute.
2. Write Forgeries from 3 to 60 s. What happens when the rain stops?
3. Re-time world 1 (new findings 1 and 2), and add the first-touch rule (3).

## To be tested, not counted as failures

- Median watching time with real strangers: bare opening against mandala-swept-clean opening.
- What do they say the colours mean, asked at 30 s and at 60 s?
- Do they touch, when, and is it the sand?
- One-second glance at six thumbnails: can they tell them apart?
- Is the attractor's dust as striking as the pendulum's floor? Does the bent fern hold for 60 s? Is rain on hills watchable?
- Does "Each grain is a place to let go" mean anything to anyone?

## Do not lose

The fork in the sand at 24 s. The real shadows. The strong red, blue and gold. The short captions on their paper label, legible and calm.
