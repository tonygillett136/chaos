# Strange Attractors: what's going on here?

Two stories. The page shows the first with the flying sand and with the diagram under Change one number, and the second with the logistic map and with single values. Everything below the line "Not for the page" is for us.

# Story 1: the butterfly

## What you're looking at

The flying sand draws a shape called Lorenz's butterfly, and every grain follows the same rule. Each new cloud of sand starts small, half gold and half green, with all its grains in almost the same place. For a moment the grains travel together. Then the cloud is stretched and folded until it is spread over two wings. Each grain circles one wing for a while, crosses to the other, and never falls into a regular pattern.

The rule comes from a model of heated water by Edward Lorenz, an American meteorologist who studied why the weather is so hard to predict. In a shallow layer of water that is heated from below, warm water rises on one side and cool water sinks on the other, and so the water turns. The place of a grain in the air shows what all of this water is doing. While the grain is on one wing, the water turns one way, and while it is on the other wing, the water turns the other way.

## The story behind it

In 1961 Lorenz visited a colleague, Barry Saltzman, who was calculating how warmed water turns over. Saltzman's calculation kept track of seven numbers, and one of his results never came to rest. Lorenz noticed that four of the seven soon became very small, so the next morning he gave his own computer just the other three and found the same restless motion, which Saltzman thought was a quirk.

Lorenz published the three equations in 1963, and few people outside his own field noticed them for years. A shape like this one is now called a strange attractor, and Warwick Tucker proved in 2002 that the shape is really there in the equations, and is not an error made by the computer. The butterfly effect was named after a talk that Lorenz gave in 1972, whose title asked whether a butterfly in Brazil could set off a tornado in Texas. The likeness between this picture and a butterfly is a coincidence, though it helped the name to stick.

## Things to try

**Compare two grains.** Two grains start in almost the same place and draw their paths, which usually separate after about six seconds. Even two grains that start a thousand times closer together have usually separated within about twenty seconds.
[Show me]

**Turn down the heat.** When the heating in Lorenz's model is halved, from 28 to 14, the grains spiral in towards one of two points and come to rest.
[Show me]

**Raise the heat slowly.** The heating rises from 28 to 330. The page follows a few grains, and when one of them reaches the top of a turn round a wing, sand falls from there and draws a tree below. Where this sand is spread out, the turns keep changing in height. Where it makes one, two or four thin lines, the path repeats itself.
[Show me]

## The maths

Three numbers describe the water at any moment, one for how fast it turns and two for how its temperature differs from place to place. The same three numbers say where the grain hangs in the air. They are called *x*, *y* and *z*, and they change at these rates:

d*x*/d*t* = σ(*y* − *x*)
d*y*/d*t* = *x*(ρ − *z*) − *y*
d*z*/d*t* = *xy* − β*z*

Here *x* is the strength of the turning motion, *y* the temperature difference between the rising and the sinking water, and *z* how far the temperature from bottom to top departs from an even change. Lorenz used σ (sigma) = 10, ρ (rho) = 28 and β (beta) = 8/3. Rho stands for the heating. Above about 24.74 the steady turning motions of the model become unstable.

These equations are a drastic simplification. Saltzman's full model of a layer of fluid had 52 numbers, and the real weather needs far more.

Two grains that start close together move apart roughly exponentially, so starting a thousand times closer adds a fixed stretch of time instead of multiplying it by a thousand. The computer moves every grain in small steps by the fourth-order Runge-Kutta method, with about sixteen digits for the two compared grains and about seven for the grains of the cloud.

CHAOS: The Software, the 1991 program by Autodesk on which this site is based, used the same equations with σ, ρ and β fixed. Here you can change them.

To read more, try James Gleick's *Chaos* or Lorenz's own book, *The Essence of Chaos*.

# Story 2: the logistic map

## What you're looking at

This picture shows what becomes of a population of insects in the long run, with slower growth on the left and faster growth on the right. Where there is one line, the population stays the same every year, and where there are two, good and bad years take turns. The size of the population is written as a number between 0 (none) and 1 (as many as there could ever be), and a simple rule turns this year's number into next year's. The rule contains one number that you can choose, the growth rate, which is called *r*.

In the picture *r* rises from left to right, from 2.8 to 4. For each *r* the rule is repeated many times, and the sand piles up at the values that keep coming back, deepest where they come up most often. The one line splits into two, and then into four and eight. After that the values are mostly chaotic, with a few clear gaps where a regular pattern returns. (If you have just come from the diagram of the butterfly, you will notice that it splits the other way, from right to left.)

## The story behind it

In 1976 the ecologist Robert May published an article about this rule and what it could mean for animal numbers. If a count of insects leaps up and down from year to year, it is natural to blame the weather or the counting, but May showed that a fixed rule with nothing random in it can do the same. At the end he asked for such rules to be taught in elementary mathematics courses.

The year before, the physicist Mitchell Feigenbaum had been working out on a pocket calculator where the line splits. The calculator was slow, and the later splits took it minutes each, which gave him time to study the results. Each distance between two splits was between four and five times smaller than the one before, and that figure was nearly the same every time. Two months later he tried a different rule, based on a sine curve, and found the same figure. Laboratory experiments with heated liquids have since shown the same kind of splitting.

## Things to try

**Follow one population.** With the growth rate *r* at 3.5, the population soon repeats the same four sizes, always in the same order.
[Show me]

**Follow 24 populations.** All 24 start at almost the same size, with the growth rate *r* at 3.9. At first the populations move as one line, but after about fifteen steps they are spread over most of the range.
[Show me]

**Find a small copy of the picture.** Towards the right of the picture is the widest gap, with only three values. Each of the three then splits again, and zooming in on the middle one shows a small copy of almost the whole picture, about 40 times narrower.
[Show me]

## The maths

The rule replaces *x* with *r x* (1 − *x*). With *r* above 1, the population grows as long as *x* is small, and when it comes close to 1 the last factor makes it crash. For *r* between 0 and 4 the result always stays between 0 and 1.

The line splits first at *r* = 3, then at about 3.449 and 3.544, and the splits crowd together at about 3.570. The gap with three values begins at 1 + √8, which is about 3.828. In 1975 Tien-Yien Li and James Yorke proved that a rule of this kind which has a cycle of three also has cycles of every other length. Oleksandr Sharkovsky had already proved a wider result in 1964, but it was the title of Li and Yorke's paper, "Period Three Implies Chaos", that gave the subject its name.

The factor by which the distances between splits shrink gets closer to 4.669 with every split, and it does so for a whole family of rules with one rounded hump. A hump with a flatter top gives another number. In Lorenz's equations, rho has a narrow stretch just below 100 where the heights double in the same way, and we measured ratios of 4.31, 4.59 and 4.65 there.

In the picture of all the growth rates, and for a single value, the colours take turns, gold for one step and green for the next. When you follow many values, half of them are gold and half are green. The picture leaves out the first steps, in which a value is still on its way. Real populations depend on much more than their own size, so this is an illustration and not a forecast.

CHAOS: The Software, the 1991 program by Autodesk on which this site is based, had this map too, with a diagram, a graph over time and a plot of the hump.

To read more, try May's article, "Simple mathematical models with very complicated dynamics", published in *Nature* in 1976.

---

# Not for the page

## What each "Show me" does

Each is one change of the state, so one Undo. Where the page already shows that state, the button starts it again. The builder has confirmed that all of these are possible; none has been built or run yet.

Each story in `explain.js` also has the field `first`. It names the thing to try whose "Show me" stands at the top of the panel (`butterfly`: `"first": "two"`, `tree`: `"first": "copy"`). The logistic map begins with `copy` and not with the first in its list, because "Follow one population" needs the text above it. It must stay in the file when the file is made again.

| Name | Thing to try | Exact action | What must be seen |
|---|---|---|---|
| `butterfly.two` | Compare two grains | Flying sand, sigma 10, rho 28, beta 8/3, normal speed. The opening pair, `OPENING.twins.a`, gap 0.1 in the first direction | The paths part (5 units) after 3.95 units, 6.4 s |
| `butterfly.cool` | Turn down the heat | No pair. The flying sand at rho 14, picture "Coming to rest" | Every grain spirals to one of two points |
| `butterfly.sweep` | Raise the heat slowly | "Change one number", with rho set to 28 so that the sweep runs from its start | The full sweep; two heights near 156, four from about 219, two from about 231. Takes 35 s from 28 to 330 (builder) |
| `tree.four` | Follow one population | "Follow one value", r = 3.5, one value, start 0.3 | About 0.383, 0.827, 0.501, 0.875, over and over |
| `tree.many` | Follow 24 populations | "Follow one value", r = 3.9, 24 values from 0.3 upwards, 0.0001 apart | After 5 steps the values cover 0.05 of the range, after 12 steps 0.35, after 15 steps 0.86 |
| `tree.copy` | Find a small copy of the picture | Logistic map, first the whole tree, then the view r 3.826816177118814 to 3.857361069360578, x 0.4341358774142308 to 0.5658409023429742 (`frameOf(copyAt(3, 3.8318740552833157))`) | The copy at the middle of the three values, in a view 39 times narrower than the whole tree. The whole tree is poured first, 8 to 12 s, until the gap with three values is there; then the view zooms in to the copy. The page itself gives the 39 (builder) |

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
| Lorenz an American meteorologist who studied why weather is hard to predict | MIT News obituary, 16 April 2008, https://news.mit.edu/2008/obit-lorenz-0416 (born in West Hartford, Connecticut; "tried to explain why it is so hard to make good weather forecasts") | Read |
| "Usually" about six seconds, the closer pair "usually" within about twenty | builder's runs with the page's own code. The button always starts one fixed pair: it parts after about 6.4 s, and the pair a thousand times closer stays together 3.04 times as long. 3,000 pairs from anywhere on the shape: middle value about 5.7 s (80 in 100 between 3.1 and 9.1 s); closer pair, middle value 3.00 times as long (half between 2.5 and 3.8) | Checked by the builder |
| Six seconds, three times as long | Own run: 3.95 and 12.0 units; pace 0.62 units a second from the builder | Checked |
| Closer pair separated within about twenty seconds | Own run, 2,000 pairs from anywhere on the shape, 0.62 units a second: middle value 17.8 s, 79 in 100 within 20 s, 97 in 100 within 25 s. The button's own pair: 12.0 units, 19.4 s | Checked |
| The heating is halved | rho 14 / 28; rho is proportional to the heating | Arithmetic |
| Sand falls from the tops of the turns of a few grains | comments and code in `map.js`; the builder, by way of the editor: most of the flying sand drops nothing | Checked by reading |
| Rho 14 comes to rest | Referee, round 2: 99% within 0.007 of a still point | Checked by the referee |
| The sweep and its heights | Referee, round 2 | Checked by the referee |
| About sixteen and seven digits | 64-bit for the pair, 32-bit for the cloud, `DESIGN.md` | Checked by reading |
| 1991: same equations, three numbers fixed; logistic map, pulse, hump | `reference/manual/manual.txt`, pages 116 to 119 | Checked |
| May 1976: insects, erratic counts need not mean weather or counting errors, teaching | Nature 261, 459, read at carretero.sdsu.edu | Checked |
| Feigenbaum: calculator, August 1975, waiting, 4.669, October, sine | Stephen Wolfram's obituary of 2019 and the MacTutor biography | Checked through summaries of both pages |
| Heated liquids split in the same way | arXiv 2407.16097 (Libchaber and others 1982, ratio 4.4 plus or minus 0.1); Physics Today | Reported; Physics Today checked |
| The splits at 3, 3.449, 3.544, 3.570; 1 + root 8 | Own run: the count of values changes from 1 to 2 between 2.999 and 3.001, 2 to 4 between 3.449 and 3.450, 4 to 8 between 3.5440 and 3.5442; no short repeat at 3.5700; three from 3.8285, not at 3.8283 | Checked |
| Li and Yorke 1975, cycle of three; the name | American Mathematical Monthly 82, 985; Physics Today for the name | Theorem reported; name checked |
| Flatter hump, other number; 4.31, 4.59, 4.65 in Lorenz's equations | `worlds/attractors/DESIGN.md` (7.29 for the flat hump); recomputed by the builder on 31 December from the doublings between 99.980 and 99.526 | Measured by the builder |
| Colours take turns in the tree and for one value; half and half for many values | World's builder, from the code and films | Checked by the builder |
| Copy near r = 3.83, about 40 times narrower | `model/copies.js`, run by me: 39; up and down the view is only 7.6 times smaller (referee) | Checked |
| Sharkovsky 1964, a wider result | referee, from a summary | Reported |

Hénon and Yorke: left out, because the builder says they are not finished and are hidden on the page.

Later: a third story, `henon`, when the builder says that the picture stands. No words that promise mixing (each of five islands moves to the place of the next at every step and keeps its own sand; the chaotic part is only a thin rim), and one sentence that the rule gives the sand's place only after each whole step, and the movement between the steps is ours.
