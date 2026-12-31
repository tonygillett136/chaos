# Strange Attractors: what's going on here?

Two stories. The page shows the first with the flying sand and with the diagram under Change one number, and the second with the logistic map and with single values. Everything below the line "Not for the page" is for us.

# Story 1: the butterfly

## What you're looking at

Imagine a shallow layer of water, warmed from below, in which warm water rises on one side and cool water sinks on the other. Three numbers describe how fast it turns and how the warmth is spread, and those three numbers give each grain of sand its place in the air. The wing a grain is on tells you which way the water is turning.

Each new cloud of sand starts small, half gold and half green. All the grains follow the same rule, and for a moment they travel together. Then the cloud is stretched and folded until it fills a shape with two wings. The colour only shows which half of the cloud a grain came from, so the mixture of gold and green tells you how thoroughly the cloud has been stirred. Each grain circles one wing for a while, crosses to the other, and never falls into a regular pattern.

## The story behind it

In 1961 Edward Lorenz (the man with the rounded numbers in the story of the magnets) visited another meteorologist, Barry Saltzman, who was calculating how warmed water turns over. Saltzman's calculation kept track of seven numbers, and one of his results never came to rest. Lorenz noticed that four of the seven soon became very small, so the next morning he gave his own computer just the other three and found the same restless motion. Saltzman thought it was a quirk.

Lorenz later said that he had been lucky, because Saltzman had put in a figure that suits water. With the one for air, the motion would have been regular.

Lorenz published the three equations in 1963, and few people outside his own field noticed them for years. A shape like this one is now called a strange attractor, and Warwick Tucker proved in 2002 that it really belongs to the equations. The butterfly effect was named after a talk that Lorenz gave in 1972, whose title asked whether a butterfly in Brazil could set off a tornado in Texas. The wings in this picture are a coincidence that helped the name to stick.

## Things to try

**Compare two grains.** Two grains start in almost the same place and draw their paths, which separate after about six seconds.
[Show me]

**Start the two grains a thousand times closer.** This time the grains stay together for about three times as long.
[Show me]

**Turn down the heat.** With rho at 14 instead of 28, every grain spirals in towards one of two points and comes to rest.
[Show me]

**Change rho slowly from 28 to 330.** The sand below records how high the path climbs on each turn. In some places there are only two or four heights, because the path has begun to repeat itself.
[Show me]

## The maths

The three numbers *x*, *y* and *z* change at these rates:

d*x*/d*t* = σ(*y* − *x*)
d*y*/d*t* = *x*(ρ − *z*) − *y*
d*z*/d*t* = *xy* − β*z*

Here *x* is the strength of the turning motion, *y* the temperature difference between the rising and the sinking water, and *z* how far the temperature from bottom to top departs from an even change. Lorenz used σ (sigma) = 10, ρ (rho) = 28 and β (beta) = 8/3. Rho stands for the heating. Above about 24.74 the steady turning motions of the model become unstable.

These equations are a drastic simplification. Saltzman's full model of a layer of fluid had 52 numbers, and the real weather needs far more.

Two grains that start close together move apart roughly exponentially, so starting a thousand times closer adds a fixed stretch of time instead of multiplying it by a thousand. The computer moves every grain in small steps by the fourth-order Runge-Kutta method, with about sixteen digits for the two compared grains and about seven for the grains of the cloud.

The 1991 program used the same equations with the three numbers fixed. Here you can change them under More.

To read more, try James Gleick's *Chaos* or Lorenz's own book, *The Essence of Chaos*.

# Story 2: the logistic map

## What you're looking at

Think of a population of insects, written as a number between 0 (none) and 1 (as many as there could ever be). A simple rule turns this year's number into next year's, and the same rule is used again every year. The rule contains one number that you can choose, called *r*, which says how fast the insects multiply.

In the picture *r* rises from left to right. For each *r* the rule is repeated many times, and the sand piles up at the values that keep coming back, deepest where they come up most often. On the left there is one value, so the population stays the same every year. Further along the line splits into two, so good and bad years take turns, and then into four and eight. After that the values are mostly chaotic, with a few clear gaps where a regular pattern returns.

## The story behind it

In 1976 the ecologist Robert May published an article about this rule and what it could mean for animal numbers. If a count of insects leaps up and down from year to year, it is natural to blame the weather or the counting, but May showed that a fixed rule with nothing random in it can do the same. At the end he asked for such rules to be taught in elementary mathematics courses, because they show how wildly a simple equation can behave.

The year before, the physicist Mitchell Feigenbaum had been working out on a pocket calculator where the line splits. Every split took the calculator longer than the last, in the end several minutes, which gave him time to study the results. The distance from one split to the next was shrinking by nearly the same factor each time, close to 4.669. Two months later he tried a different rule, based on a sine curve, and found the same factor. Laboratory experiments with heated liquids have since shown the same kind of splitting.

## Things to try

**Follow one value at *r* = 3.5.** The value soon goes round the same four sizes, always in the same order.
[Show me]

**Follow 24 values at *r* = 3.9.** All 24 start very close together and move as one line at first. After about fifteen steps the values are spread over most of the range.
[Show me]

**Find a small copy of the tree.** Near *r* = 3.83 there is a wide gap with only three values. Each of the three then splits again, and zooming in on the middle one shows almost the whole tree, about 40 times smaller.
[Show me]

## The maths

The rule replaces *x* with *r x* (1 − *x*). When *x* is small the population grows, and when it comes close to 1 the last factor makes it crash. For *r* between 0 and 4 the result always stays between 0 and 1.

The line splits first at *r* = 3, then at about 3.449 and 3.544, and the splits crowd together at about 3.570. The gap with three values begins at 1 + √8, which is about 3.828. In 1975 Tien-Yien Li and James Yorke proved that a rule of this kind which has a cycle of three also has cycles of every other length. The title of their paper, "Period Three Implies Chaos", gave the subject its name.

The ratios get closer to 4.669 with every split, and they do so for a whole family of rules with one rounded hump. A hump with a flatter top gives another number. In Lorenz's equations, rho has a stretch (from about 229 downwards) where the heights double in the same way, and we measured ratios of 4.31, 4.59 and 4.65 there.

In the tree and for a single value, the colours take turns, gold for one step and green for the next. When you follow many values, half of them are gold and half are green. The tree shows *r* from 2.8 to 4, and leaves out the first steps, in which a value is still on its way. Real populations depend on much more than their own size, so this is an illustration and not a forecast.

The 1991 program had this map too, with a diagram, a graph over time and a plot of the hump.

To read more, try May's article, "Simple mathematical models with very complicated dynamics", published in *Nature* in 1976.

---

# Not for the page

## What each "Show me" does

Each is one change of the state, so one Undo. Where the page already shows that state, the button starts it again. The builder has confirmed that all of these are possible; none has been built or run yet.

| Thing to try | Exact action | What must be seen |
|---|---|---|
| Compare two grains | Flying sand, sigma 10, rho 28, beta 8/3, normal speed. The opening pair, `OPENING.twins.a`, gap 0.1 in the first direction | The paths part (5 units) after 3.95 units, 6.4 s |
| Start the two grains a thousand times closer | The same start, gap 0.0001 | They part after 12.0 units, 19.4 s |
| Turn down the heat | No pair. The flying sand at rho 14, picture "Coming to rest" | Every grain spirals to one of two points |
| Change rho slowly from 28 to 330 | "Change one number", with rho set to 28 so that the sweep runs from its start | The full sweep; two heights near 156, four from about 219, two from about 231 |
| Follow one value at r = 3.5 | "Follow one value", r = 3.5, one value, start 0.3 | About 0.383, 0.827, 0.501, 0.875, over and over |
| Follow 24 values at r = 3.9 | "Follow one value", r = 3.9, 24 values from 0.3 upwards, 0.0001 apart | After 5 steps the values cover 0.05 of the range, after 12 steps 0.35, after 15 steps 0.86 |
| Find a small copy of the tree | Logistic map, first the whole tree, then the view r 3.826816177118814 to 3.857361069360578, x 0.4341358774142308 to 0.5658409023429742 (`frameOf(copyAt(3, 3.8318740552833157))`) | The copy at the middle of the three values, in a view 39 times narrower than the whole tree |

## Sources

Checked = I ran it, or read it in the source named. Reported = a search result or a summary of a page said so.

| Statement | Source | State |
|---|---|---|
| x is the strength of the turning, y the temperature difference between rising and sinking currents, z the departure from an even change; 10, 28, 8/3; 24.74 | Motter and Campbell, "Chaos at fifty", Physics Today 2013, box 1, read as arXiv 1306.5777 | Checked |
| The wing tells which way the water turns | The sign of x | Follows from the line above |
| Same rule for all grains; colour is the half of the starting cloud, always | World's builder, from the code | Checked by the builder |
| Stretched and folded until it fills the two wings | `worlds/attractors/DESIGN.md`; referee, round 2 (73 to 82% of close pairs are far apart by then) | Checked by the referee |
| Never a regular pattern | Own run, turns on each wing: 2 1 3 9 1 1 1 1 1 3 2 4 4 1 2 1 5 2 5 1 4 3 5 | Checked for a long run; Physics Today for the general statement |
| The visit of 1961, seven numbers, four of them small, "the next morning", the restless motion, "a quirk", water and air, "lucky" | Bulletin of the American Meteorological Society, "The Saltzman-Lorenz Exchange in 1961: Bridge to Chaos Theory", DOI 10.1175/BAMS-D-23-0157.1, which quotes Lorenz's *The Essence of Chaos*; also the 52 numbers | Checked in the paper |
| Published 1963; few outside the field noticed | Physics Today: fewer than 20 citations in twelve years | Checked |
| Tucker's proof, 2002 | Foundations of Computational Mathematics 2, 53 to 117 (2002), abstract. Announced in 1999 | Checked |
| Talk of 1972, its title, the likeness a coincidence that helped the name | Physics Today, text and caption of figure 2 | Checked |
| Six seconds, three times as long | Own run: 3.95 and 12.0 units; pace 0.62 units a second from the builder | Checked |
| Rho 14 comes to rest | Referee, round 2: 99% within 0.007 of a still point | Checked by the referee |
| The sweep and its heights | Referee, round 2 | Checked by the referee |
| About sixteen and seven digits | 64-bit for the pair, 32-bit for the cloud, `DESIGN.md` | Checked by reading |
| 1991: same equations, three numbers fixed; logistic map, pulse, hump | `reference/manual/manual.txt`, pages 116 to 119 | Checked |
| May 1976: insects, erratic counts need not mean weather or counting errors, teaching | Nature 261, 459, read at carretero.sdsu.edu | Checked |
| Feigenbaum: calculator, August 1975, waiting, 4.669, October, sine | Stephen Wolfram's obituary of 2019 and the MacTutor biography | Checked through summaries of both pages |
| Heated liquids split in the same way | arXiv 2407.16097 (Libchaber and others 1982, ratio 4.4 plus or minus 0.1); Physics Today | Reported; Physics Today checked |
| The splits at 3, 3.449, 3.544, 3.570; 1 + root 8 | Own run: the count of values changes from 1 to 2 between 2.999 and 3.001, 2 to 4 between 3.449 and 3.450, 4 to 8 between 3.5440 and 3.5442; no short repeat at 3.5700; three from 3.8285, not at 3.8283 | Checked |
| Li and Yorke 1975, cycle of three; the name | American Mathematical Monthly 82, 985; Physics Today for the name | Theorem reported; name checked |
| Flatter hump, other number; 4.31, 4.59, 4.65 in Lorenz's equations | `worlds/attractors/DESIGN.md` (7.29 for the flat hump) | Measured by the builder |
| Colours take turns in the tree and for one value; half and half for many values | World's builder, from the code and films | Checked by the builder |
| Copy near r = 3.83, about 40 times smaller | `model/copies.js`, run by me: 39 | Checked |

Hénon and Yorke: left out, because the builder says they are not finished and are hidden on the page.
