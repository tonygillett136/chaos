# Magnets and Pendulum: what's going on here?

Page text first. Everything below the line "Not for the page" is for us.

## What you're looking at

A weight hangs on a string above three magnets, which lie under mounds of gold, red and blue sand. The colours of the sand tell you where the weight will stop, so if you let it go above a blue grain, the blue magnet will catch it. On the way the magnets pull it aside again and again, until friction slows it down and it stops at one of them.

Close to a magnet the sand is one broad patch of colour. Further out the colours fold into thinner and thinner stripes, where a start one grain to the side can end at a different magnet. Most of the things to try below show a map of the whole pattern.

## The story behind it

One day around 1960 the meteorologist Edward Lorenz wanted a second look at some weather he had simulated on a computer. He typed in some numbers from an earlier printout and went for a coffee, and when he came back the new weather was nothing like the old. Lorenz suspected a fault in the computer, but the printed numbers had been rounded to three decimal places, and that tiny error had kept on growing.

Small differences that grow in this way are the best-known sign of what we now call chaos. The same happens here among the thin stripes, where one grain to the side can be enough to send the weight to another magnet.

## Things to try

**Let two weights go side by side.** The two weights start about one grain apart and swing together for around four seconds before they separate and stop at different magnets.
[Show me]

**Do the same in a broad patch of the map.** Here two weights stay close all the way and stop at the same magnet.
[Show me]

**Add friction.** The weight stops sooner, and most of the thin stripes give way to broad patches. The two weights from the first example now stay together.
[Show me]

**Zoom in where colours meet.** The friction is set low, which makes the pattern finer. The view then moves in on an edge between two colours, and stripes that looked solid turn out to have more stripes inside them.
[Show me]

**Colour the map by time.** White marks the places where the weight is caught quickly. The longer it swings, the darker the colour, from yellow through orange to red-brown.
[Show me]

## The maths

We treat the weight as a point moving over a flat surface. If **p** is its position and **v** its velocity, its acceleration is

**a** = −*k* **p** − *g* **v** + Σ *q* **d** / (*d*² + *h*²)^(3/2)

The terms are the pull to the middle, friction, and the sum of the pulls of the magnets, where **d** points from the weight to the magnet and *d* is its length. On arrival the magnets lie on a circle of radius 1, with *k* = 0.5, *g* = 0.2, *q* = 1 for every magnet, and *h* = 0.25. Think of *h* as the height at which the weight passes over a magnet. A negative *q* gives a magnet that pushes.

The computer moves the weight in small fixed steps, using the fourth-order Runge-Kutta method. The rules leave nothing to chance, so the same start always ends in the same way. Because friction only takes energy away, a weight with too little energy left to escape from a magnet must stop there. On the map in three colours, darker sand, which also lies a little lower, marks a longer journey.

Physics teachers show the same effect with a real pendulum over three magnets. A real pendulum moves on part of a sphere, and real magnets have a more complicated force.

The starting points that lead to one magnet are called its basin of attraction. The edges of these basins look like fractals, but the detail does not go on for ever. If you zoom in far enough the stripes thin out, because friction ends every swing.

CHAOS: The Software, the 1991 program by Autodesk on which this site is based, had the same three kinds of force, but with a different rule very close to a magnet, and with friction that grew with the square of the speed. Its manual warned that a complete map would take hours. The page can also run the 1991 rules.

To read more, try *Chaos and Fractals* by Peitgen, Jürgens and Saupe, James Gleick's *Chaos*, or the 2013 paper "Doubly Transient Chaos" by Motter and colleagues, which studies a pendulum like this one.

---

# Not for the page

## What each "Show me" does

All start from the arrival rules (three equal magnets, pull 0.5, friction 0.2) unless stated, are one Undo step, and keep the visitor's own state underneath. Coordinates are in ring radii. All times of swings in this file are seconds on the screen at normal speed; the model's own time runs 1.55 times as fast, so 1.59 s here is 2.46 in the model. The endings and times were worked out with `app/src/worlds/pendulum/model/physics.js` on 31 December. If the rules on the screen differ, set the stated rules first, as part of the same Undo step.

The story in `explain.js` also has the field `"first": "pair"`. It names the thing to try whose "Show me" stands at the top of the panel. The page does not use the field yet, and it must stay in the file when the file is made again.

| Name | Thing to try | Exact action | What must be seen |
|---|---|---|---|
| `magnets.pair` | Let two weights go side by side | Bare sand (`map.show` = drops), whole view. Let go at the same moment: (-1.4130757709479542, 0.9832085226501718) and (-1.4064880354065712, 0.9795433047617409). These are `OPEN.split` in `show/show.js` | 1.37 grains apart. Less than 0.1 apart until 3.5 s, more than 0.5 after 4.2 s. The first stops at red after 5.5 s, the second at blue after 4.7 s |
| `magnets.patch` | Do the same in a broad patch of the map | Whole map shown, so that the broad patch can be seen. Let go together at (-1.12, 0.08) and one grain to the right, (-1.1145, 0.08) | Both stop at red, after 1.59 and 1.55 s. Never more than 0.017 apart until they are caught, 0.027 if followed until they lie still. No other colour within 62 grains in 32 directions. Worked out by the builder (`tests/model/examples.mjs`) and again by me with `physics.js`, with the same results. Seen on the page by the builder at 1280x720 and 390x844 |
| `magnets.friction` | Add friction | Friction to 0.7, whole map shown. When the map is complete, let go the same two starts as in the first row | Both stop at blue after 1.7 s, never more than 0.008 apart |
| `magnets.edge` | Zoom in where colours meet | Friction to 0.13, whole map shown. When it is complete, fall towards (-1.2580019391461361, 2.04388298398664), which is `SLICK` in `model/questions.js`, and stop at width 0.01 | More stripes appear all the way in, in all three colours |
| `magnets.time` | Colour the map by time | Whole map shown, `map.by` = time, whole view | White round the magnets, then yellow and orange, and red-brown at the outer edge, in place of the three colours |

## Sources

Checked = I ran it, or read it in the source named. Reported = a search result or a summary of the page said so, and I have not read the original.

| Statement | Source | State |
|---|---|---|
| Gravity brings the weight to the middle, friction slows, magnets pull; a grain takes the colour of the magnet that catches the weight started there | `model/physics.js`; referee, rounds 1 to 3 | Checked |
| One broad patch close to each magnet, folded stripes further out | Own count, 6,000 starts within 4 ring radii: closer than 0.4 to a magnet, 99% end at it and no neighbouring grain differed; beyond 1, 25% and 8.4% | Checked |
| Let go above a blue grain, the blue magnet catches it | Builder: a press starts the weight at the grain's own point; of 7,500 starts none changed its ending when moved by a millionth of a unit. A throw does not start from rest and is not meant | Checked by the builder in the model |
| By time: white, yellow, orange, red-brown | Builder, friction 0.2, by distance from the middle. 0 to 1.5: 54% white, 43% yellow, 3% orange. 1.5 to 2.6: 21% yellow, 79% orange. 2.6 to 4: 76% orange, 24% red-brown. Each colour is darker than the one before on a picture of the page | Checked by the builder; the picture seen by me |
| Darker and lower sand means a longer journey | `picture/wgsl/sheet.js`, `lengthOf` | Checked by reading |
| Beyond the broad patches, a start one grain to the side can end at another magnet | Own count: 5.8% of neighbouring grains differ, among 4,000 starts within 3 ring radii. "Can" is as far as this goes | Checked |
| (No longer in the text) Grain under a millimetre if the magnets stand around the rim of a dinner plate | Grain 0.0055 ring radii. A plate 25 cm wide gives 0.7 mm | Checked (the size of the plate is ours). "Finer than most of us could aim by hand" is our judgement |
| Lorenz: numbers from an earlier printout, coffee, back after about an hour, nothing like the old ones, suspected a weak vacuum tube ("valve" in British English), differences that grew slowly, rounding to three decimals | Lorenz's own words, quoted in Motter and Campbell, "Chaos at fifty", Physics Today 2013, read as arXiv 1306.5777 | Checked |
| Around 1960, not 1961 | Lorenz, "A Scientist by Choice", Kyoto Prize lecture, 1991, pp. 129-131, https://www.kyotoprize.org/wp-content/uploads/2019/07/1991_B.pdf: tells the whole story himself (printed row, coffee, three decimal places), gives no year for it, and says that having a computer of his own was first suggested to him in 1958. Lewis and Lakshmivarahan, "The Saltzman-Lorenz Exchange in 1961", Bull. Amer. Meteor. Soc. 2024: put the experiment in 1959, and quote Lorenz (interview of 1986) that he mentioned the three-decimal errors at the Tokyo symposium of 1960 | Both read. The year 1961, given by APS News and MIT Technology Review, is too late: 1961 is the year of his visit to Saltzman |
| (No longer in the text) Poincaré, 1908, small differences, weather as an example | "Chance", in *Science and Method*, read at stat.cmu.edu/~cshalizi/462/readings/Poincare.pdf | Text checked. The book is of 1908; the essay came out in the *Revue du mois* in 1907 (reported by the referee) |
| Physics teachers use a real one, over three magnets | University of Colorado Boulder, demonstration 3A95.52, "Magnetic Pendulum", https://physicslabs.colorado.edu/demos/oscillations-and-waves/oscillations/non-linear-systems/magnetic-pendulum/: "Students observe how small changes in release position lead to capture by different attractors"; "swings over three base magnets on a metal plate" | Page read |
| Nothing is left to chance | Fixed steps in 64-bit; link tests in the referee's reports | Checked for our model |
| Endings and times in Things to try | Table above | Checked |
| More friction: broader patches, sooner stopped | Own count: 0.6% of neighbours differ at 0.7, against 5.8% at 0.2; half the starts are caught within 1.8 s, against 4.5 s | Checked |
| Less friction: finer pattern, longer swings | Referee, round 3 (134 colour changes along a line at 0.2, 625 at 0.13) | Checked by the referee |
| More stripes inside the stripes | Own count, 600 points on a line through the place at friction 0.13. Colour changes at widths 1, 0.1, 0.01, 0.001: 138, 64, 31, 16 | Checked. The number also falls as you go in, which is why the maths says that the stripes thin out |
| (No longer in the text) Starts beside an edge take longer | Own count: median 5.5 s beside an edge, 4.4 s elsewhere | Checked |
| Equation, numbers, Runge-Kutta, capture by energy | `model/physics.js` | Checked |
| Edges look fractal, but not for ever | Motter, Gruiz, Károlyi and Tél, Phys. Rev. Lett. 111, 194101 (2013), read as arXiv 1310.4209; referee, round 2 (at friction 0.7, 35 of 40 edges are one plain line in a view 0.0001 wide, 6 of 40 at 0.2) | Checked in the paper, which uses three magnets in a triangle; the counts by the referee |
| 1991: three kinds of force, another rule inside a magnet, friction by the square of the speed, a full map takes hours | `reference/manual/manual.txt`, pages 50 and 74 to 77 | Checked. The program also offered other friction and force types |
| *Chaos and Fractals* has a model of this kind | robertdickau.com/magneticpendulum.html, which takes its equations from the book | Reported |

Left out because I could not check it: who first drew the map of a pendulum over magnets.
