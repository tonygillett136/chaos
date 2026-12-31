# Design review, round 1: the passer-by

Reviewed: `design/DESIGN.md` draft 1, 30 December 2026. I read it alone and noted my reaction before opening `research/03`, `research/06`
or the captures. No strangers were tested. **Every "leaves at" time below is my prediction, not data.**

Labels: **[E]** evidence, with its source. **[M]** measured by me for this review. **[T]** my taste or judgement.

## (a) Verdicts

| Test | Verdict | Why |
|---|---|---|
| Criterion 1: first 60 seconds of every world, believable | **Fail** | The design gives each world one table cell per layer, with no timeline. Only the pendulum has one, and it is in `research/06` section 9, not the design. I believe the pendulum and Toy Universes. I believe the opening 20 to 30 s of the attractors. I do not believe the front door, the fern, the Mandelbrot or the forgeries for 60 s |
| Criterion 7: scope can be finished at this quality | **Fail** | Six worlds of four layers, a front door, seven doors, demo mode, 1991 mode, sound, stamps and links, with no cut line. Distill's editors burned out at 50+ hours an article; the research's advice was "Set a finish line per module" [E, 06 section 5.2]. The design sets none |
| Double appeal, design as a whole | **Fail** | Explorer material is specified in detail. Passer-by material is mostly a noun and a verb |

Double appeal by world, my judgement [T]: pendulum **pass**; Toy Universes **pass**; attractors **pass for watching, fail for the revelation**;
Mandelbrot **marginal**; Chaos Game **fail** as described; Forgeries **fail** for the stranger until the rain starts.

## The first 60 seconds, stranger by stranger

**Front door: Unstir. Leaves at about 12 s, or at the grey.**
- 0 to 3 s: a picture. Of what? The design does not say.
- 3 to 8 s: it dissolves to grey. I am watching something get worse.
- 8 to 15 s: it comes back. Nice, but it looks like a video played backwards. Nothing on screen proves otherwise.
- 15 to 30 s: "one bit is flipped". I do not know what a bit is. Now it does *not* come back.
- 30 s on: a grey screen "for ever". I think it broke. I have not been shown that there are six other things.

**Magnets and Pendulum. Stays 60 s. The best plan here.**
- 0 to 10 s: a light swings, dithers, gets caught. I understand it with no words. The 1991 capture at 5 s already has this suspense: it loops one
  magnet and ends at another [E, `magnetx/tl_layout1_010_t5.0s.png`].
- 10 to 30 s: I guess, I am wrong, I go again. This is the hook.
- 30 to 60 s: my dots are slow. Three swings give three dots, and no picture. This is the risky stretch.
- Leaves when: the third or fourth dot shows no pattern, or the coloured ground has already told me the answer.

**Strange Attractors. Stays about 30 s, longer if I can spin it.**
- 0 to 5 s: one spark, or a clump. Quiet.
- 5 to 20 s: it tears into a butterfly. Phone comes out.
- 20 to 40 s: I spin it. Good.
- 40 s: a machine "learns the motion", "forecasts", a clock. This is a lecture. Gone.

**The Mandelbrot Sets. Stays 20 to 40 s.**
- 0 to 10 s: falling into it. Good.
- 10 to 25 s: "I have seen this one." Still pretty.
- 25 s: I touch. If it falls where I touched, I stay. If a second odd shape appears under my finger instead, I do not know which picture I am in.
- The digit count means nothing to me.

**The Chaos Game. Leaves at about 20 s. Weakest world.**
- 0 to 8 s: dots. Oh, a fern. That is the one good moment.
- 8 to 20 s: it is still a fern, getting slightly more ferny. 1991 did the same: "Outline readable at once, still filling at 64 s" [E, 03 section 3].
- I "throw it" and the same fern comes back. To me, nothing happened.
- "Drag the shapes that make the shape": boxes on a plant. Gone.

**Fractal Forgeries. Leaves at about 15 s. Second weakest.**
- 0 to 10 s: scenery that swells between smooth and spiky. Games and films have shown me better.
- 10 to 15 s: Roughness, Seed, Sea level. That is a settings panel. Gone.
- If rain falls and rivers cut the hills while I watch, I stay. That is currently filed under "Revelation".

**Toy Universes. Stays 60 s or more.**
- 0 to 5 s: fizz, then little rings [E, seen at 1.5 s in `tl_hodge_opening_003`].
- 5 to 20 s: rings spread, collide and curl [E, seen at 18 s in `_036`]. I want to know who wins.
- 20 to 60 s: I cut it and it heals. If it is a *creature* that I cut, I fetch someone.
- Risk: the spirals are busy and harsh. Some people will turn away [T].

**What makes someone call a friend over [T]:** cutting a creature in half and watching it grow back; "bet you can't make it land on red";
the butterfly tearing open. All three are things you can say in one sentence. No other item in the design is.

## (b) Findings, worst first

### 1. BLOCKER. The front door ends on a grey screen, and its point is invisible
**Evidence.** Section 3: "stirred to grey, then rewound ... Then one bit is flipped in each grain and the same rewind gives grey for ever."
- The high point is in the middle and the finale is a blank. "Bit" is the research's word, not a stranger's.
- It is built as surprise then explanation. The Exploratorium tried nearly a dozen counterintuitive exhibits, and only one that opened with a surprise led to
  prolonged engagement [E, 06 section 4.1; hands-on museum exhibits, so an analogy].
- Public glances are typically under 800 ms [E, reported, 06 section 4.2]. For a good part of its cycle this screen is grey.
- The proposed map may not look like stirring at all. I ran the map in 04 section 5.1 (K = 7) in floating point on a large disc of 60,000 points. Large-scale contrast
  fell to 28% of its starting value in **3 steps** and 14% in 5 [M]. Played a step at a time, that is a picture turning to static, not cream into coffee.

**Fix.** Open on the pendulum, already swinging, with the way to the other five visible. Keep Unstir as a later piece or an explorer's find. If it stays in front:
let the visitor stir with a finger, make the picture something they care about, disturb **one small patch** so that most of the picture returns with a visible wound,
animate between steps, and never end on grey.

### 2. BLOCKER. "Nudge" is a thesis, not something a stranger can see
**Evidence.** Section 1: "make the smallest change and see what becomes of it."
- The smallest change is by definition invisible. With no untouched twin beside it, I press and see the thing carry on. First touch must pay off at once [E, 06 principle 6].
- It is not one gesture. The table has: move the bob slightly; perturb a spark; change c; "throw it anywhere"; change a seed; cut. "Throw it anywhere" is not a small change,
  and a new seed is just a shuffle.
- "It grows / fades / heals" is only visible to someone who visits three worlds and compares. My passer-by visits one.

**Fix.** Always show the twin: the old path stays as a pale ghost and the new one departs from it. Drop "nudge" as a public word and a uniform button. Use each world's own verb:
drop, spin, dive, scatter, rain, cut. Keep the three answers as the explorer's thread.

### 3. BLOCKER. Nothing says how a stranger learns what to touch, or that there are six worlds
**Evidence.** Section 4: type "small, quiet, at the foot", "Controls fade when still". Section 5: "One obvious touch per world", never named. No world-to-world navigation for
a stranger is described; the doors are "a piece of true mathematics". The 1991 menu showed six named buttons beside six different balls [E, `sheet_1991.png`].
The research proposed a ghost hand that performs one real action per scene, and text "readable from three metres" [E, 06 section 10]. Both are missing from the design.
People often notice interactivity only after walking past [E, reported, 06 section 4.2].

**Fix.** Restore the ghost hand, and use it in the first 10 s, not only after 60 s idle. Name the one touch for each world in the table. Make the line of text legible at three metres in demo mode.
Keep a small, permanent, moving strip of the six worlds: one touch takes you there.

### 4. MAJOR. The Chaos Game is weakest: it finishes in 8 seconds and then resists you
**Evidence.** "Fades: throw it anywhere, the same fern returns". Research files the outline as "readable at once". Liking falls with over-exposure, as an inverted U [E, 06 section 3].
A picture that finishes and does not change also breaks the design's own "next minute is not guessable" idea (section 2).

**Fix.** Make the revelation the opening. The fern bends to fire, to spiral, to something unnamed, and never settles. One touch: grab the plant itself and bend it, every leaf bending with it.
No boxes until "look closer". If a prototype cannot hold 60 s, fold this world into another.

### 5. MAJOR. The pendulum has lost its bet, and its ground may give away the answer
**Evidence.** The research timeline has "Where will it stop? Pick one." and a second swing from almost the same place landing elsewhere [E, 06 section 9]. Neither is in DESIGN.md. Instead
"The ground *is* the map of every possible drop, filling as you watch". If I can see the colour under my drop, there is no suspense. Making a prediction raises curiosity [E, one study, numerical facts, 06 section 3].
"A precision dial ... only about fourfold" is an expert's treat and should not sit on the stranger's screen.

**Fix.** Put the bet and the near-identical second swing into the design as the first 20 seconds. Keep the ground dark until the visitor has dropped several. Then make each drop develop a patch
of map, not one dot, so the third drop already shows a picture.

### 6. MAJOR. Forgeries opens as a settings panel, with its best idea hidden
**Evidence.** Play is "Roughness, seed, sea level, live on one landscape". Rain is under "Revelation". The research says to use handles on the picture, "not a slider labelled X" [E, 06 section 5.1].

**Fix.** Touch the land and it rains there; rivers cut, lakes fill. "Breathing" can be the idle state. The three controls go under "look closer".

### 7. MAJOR. There is no cut line
**Evidence.** Section 8 order, step 4: "The other five, two at a time; then front door, doors, and the whole." Seven doors serve the explorer. A stranger sees a nice transition at best [T].

**Fix.** Release after three worlds: pendulum, Toy Universes, attractors. These are the three I believe. Each later world must beat a 60 s watching test to get in. Build two doors, not seven.
Treat 1991 mode as per-world and optional.

### 8. MINOR. Expert's ideas of what a layperson likes
- "with the digit count shown": numbers as spectacle. Show depth as a comparison, once: "The first picture is now wider than ..." with the figure checked.
- "*Teach it*: a small machine learns the motion": two ideas in one, on top of a third. To a stranger, one ghost butterfly peeling away from another says it all.
- Constellation dots as "the signature of every arrival": charming to those who remember 1991. To others it may read as slow loading. Keep it under about 2 s [T].
- "One light ... one dark space" for all six: it risks six similar dark thumbnails. The 1991 sheet is unruly and bright, and you can tell every world apart at a glance [E, `sheet_1991.png`; the preference is T].

**Fix.** Move the first two under "look closer", cap the arrival, and require that the six worlds can be told apart in a one-second glance at thumbnail size.

## (c) The single change that would most increase staying power

**Open directly on the swinging pendulum and ask "Where will it stop? Pick one."** within 10 seconds, followed by a second swing from almost the same spot that ends somewhere else, with the first path still showing.
It needs no vocabulary, gives a reason to stay for the next swing, and gives a reason to call someone. This is judgement, supported by the prediction study above. Test it against Unstir with real strangers before building either in full.

## (d) What must not be lost

- **Alive within a second, with no title card, tour or "beginner or expert?".** The best paragraph in the design.
- **You cannot break it**, and any touch takes over the running scene.
- **The hesitation before the magnet catches the bob.** Do not speed it up or explain it.
- **Cut it and it grows back.** Give it the stranger's first touch in Toy Universes, not the "Revelation" column.
- **Real simulation in demo mode**, never a loop.
- **Twelve words or fewer, no praise, no lesson.**
- **The colour and nerve of 1991.** Tasteful and dim is a way to be ignored.

## What I did not check

No stranger has seen any of this, and no source found speaks for the 1991 passer-by except Tony's memory [E, 06 section 2.3]. I viewed the contact sheet and four individual captures, not live motion.
My Unstir run measured one shape on a coarse 16 x 16 grid and did not render the animation; smooth in-between frames could change how it looks.
