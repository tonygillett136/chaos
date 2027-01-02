# The Mandelbrot Sets: what's going on here?

Two stories. The page shows the first on the way down and at the top, and the second when one or two Julia sets are open. Everything below the line "Not for the page" is for us.

# Story 1: the Mandelbrot set

## What you're looking at

The black shape is the Mandelbrot set. Every place in the picture stands for a number, called c, and the page does a small sum with that number again and again. If the answers stay small however long you go on, the place is black. Everywhere else they sooner or later run away, and the colour of the sand depends on how soon. The sum begins with 0, and each time the page squares the last answer and adds c. The number c has two parts, which give its place on the map of the whole set, one from left to right and the other up and down. (Numbers with two parts have a squaring rule of their own, which you will find under The maths.) The wall around the black hole marks the edge of the set, and its height is our choice.

Close to the edge, a very small step can decide between staying and running away, so the edge is full of detail at every size. As the view zooms in, you will meet small copies of the whole black shape.

## The story behind it

Benoit Mandelbrot worked at IBM, where he could use computers at a time when few mathematicians were interested in them. In late 1979 he began to get recognisable pictures of this shape. They were crude printouts, and the black figure in the middle was surrounded by specks that could easily have been dirt or spilt ink. Mandelbrot had some of them calculated again on a larger scale, and found that they were real. Each speck was a small copy of the black figure, with smaller copies around it.

In the early 1980s Adrien Douady and John Hubbard proved that all of these copies are joined to the large figure by threads too fine for any printer, so that the whole set is a single piece. Robert Brooks and Peter Matelski had printed a rough picture of the same shape slightly earlier, in a paper that hardly anyone noticed until years later.

## Things to try

**Zoom in from the beginning.** The view starts with the whole set and goes down to a copy 640 million times smaller, then on to two more, each much smaller than the last.
[Show me]

**Find pi.** Between the two largest black parts is a narrow neck. The page takes a point just above the neck and counts how many times the sum must be done before the answer runs away. The count multiplied by the distance from the neck comes close to pi, as Dave Boll, a student in Colorado, found in 1991.
[Show me]

**Visit Seahorse Valley.** This is the valley above the neck between the two largest black parts. It is one of the pictures that came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based.
[Show me]

## The maths

The rule is *z* → *z*² + *c*, starting from *z* = 0. Both *z* and *c* are complex numbers, which have two parts, and the two parts of *c* are the position across and up on the map of the whole set. (The picture turns on the way down.) A number with the parts *a* and *b* has a square with the parts *a*² − *b*² and 2*ab*. If a value of *z* ever lies more than 2 away from 0, the values are certain to run away. Each round of the sum is called an iteration. The page counts the iterations until that happens and gives up after a limit, which you can change. Black therefore means "has not run away so far", and close to the edge a higher limit can turn a black grain into a coloured one.

The square of a number is easy to calculate, but after many zooms an ordinary computer number has too few digits to tell two neighbouring grains apart. The page works out one point with as many digits as it needs and then calculates how every other grain differs from that point.

In Boll's experiment, a point 0.001 above the neck runs away after 3,143 iterations, which gives 3.143. Ten times closer, there are 31,417.

Mitsuhiro Shishikura proved in 1991 that the edge has fractal dimension 2, as high as a set in a flat picture can have.

The values of *c* along the middle line, from −2 to 1/4, are the logistic map of the Strange Attractors world in another form: *c* = *r*(2 − *r*)/4.

The heights of the sand, the choice of colours and the way down are ours. The 1991 program drew the set in flat colours, and it also had cubic sets, which use *z*³ in place of *z*². The page has its pictures as well.

To read next: Aaron Klebanoff's "π in the Mandelbrot Set" (*Fractals*, 2001) for Boll's discovery, and John Milnor's *Dynamics in One Complex Variable* for the theory.

# Story 2: Julia sets

## What you're looking at

Each place in this picture is a number to start from. The page squares it, adds a fixed number called c, and does the same to the answer again and again, and there is a black hole in the sand where the answers never run away. The outline of the black is the Julia set. The ball jumps from each answer to the next. When only one Julia set is showing, you can click to drop the ball somewhere else.

There is a different Julia set for every c, and for this sum only two kinds are possible. Either the set is in one piece, or it has broken up into dust, with no two points of it joined. The points of a dust set are too fine to draw, so you see no black there. The crumbs lie close to the set, where the numbers take a long time to run away, and the closer they are, the larger they are. The numbers under the crumbs and on the dark grey ground between them all run away in the end. The Mandelbrot set shows which kind you will get. If c lies in the black part of the Mandelbrot set, its Julia set is in one piece, and if not, it is dust.

## The story behind it

Gaston Julia was a young French soldier when a bullet hit him in the face in January 1915. Many operations could not repair the damage. He lost his nose, and wore a leather strap across his face for the rest of his life. Between the operations, often in his hospital bed, he went on with mathematics.

In 1918, aged 25, he published 199 pages about what happens when a calculation is repeated on its own answers. The work won a grand prize of the French Academy of Sciences. Another Frenchman, Pierre Fatou, had been working on the same questions and had found many of the same results. Neither of them could see more than a rough idea of the shapes they were describing, because a picture like this one takes millions of sums.

Julia's work was largely forgotten for about fifty years. One of his students in the 1940s had been Benoit Mandelbrot, who returned to it in the 1970s and had the sets drawn by computer. Those drawings led him to the Mandelbrot set.

## Things to try

**Compare two Julia sets.** The two values of c are close together, but one lies just inside the Mandelbrot set and the other just outside. The first Julia set stays in one piece and the second breaks up into dust.
[Show me]

**Follow a ball around three places.** The ball jumps from each answer to the next. For the value of c used here, a ball dropped near the middle soon goes round and round between three places.
[Show me]

**Set c to 0.** When c is 0, the sum only squares the number, and the Julia set is a perfect circle, which you see here from an angle.
[Show me]

## The maths

The rule is again *z* → *z*² + *c*, now with *c* fixed and a different first *z* for every grain. Strictly speaking, the black part is called the filled Julia set, and the Julia set is only its edge. When the set is dust the two are the same.

Fatou and Julia proved that one number decides everything. If the values that start from 0 stay small, the Julia set is in one piece. If they run away, it is dust. The Mandelbrot set is the collection of all *c* for which the values from 0 stay small, so it is a map of the Julia sets that are in one piece.

In the comparison, the first *c* is −0.737 + 0.109i and the second is −0.755 + 0.117i. The part with the i is its position up and down in the Mandelbrot set. With the second *c*, the values that start from 0 have run away after 26 rounds of the sum. Both balls start from 0. When the picture opens, their first 16 steps have already left their marks, and the balls have begun to move apart. The ball that goes round three places uses −0.12 + 0.74i.

Real dust of this kind is too fine for any screen. The page draws crumbs instead, larger where the set is nearer, and their size and spacing are ours. CHAOS: The Software, the 1991 program by Autodesk on which this site is based, could also show the Julia set of any point.

To read next: the chapters on Julia sets in John Milnor's *Dynamics in One Complex Variable*. If you read French, Julia's own memoir of 1918 is free to read on the Numdam site.

---

# Not for the page

## What each "Show me" does

One change of the state each, so that one Undo brings the visitor's work back. If the page already shows that state, the button starts it again. The six buttons are not built. For the page's own buttons Restart, Two Julia sets, Show its Julia set and the 1991 pictures, one Undo is written in the builder's copy but not yet tested in a browser. The builder's plan for the six: each button first records where the visitor is, including an open Julia set, and then makes its whole change as one step. Limits: Undo goes back to the place the opening had reached, but the opening does not go on; Undo does not close More; Redo after Restart shows the whole set standing still.

Each story in `explain.js` also has the field `first`. It names the thing to try whose "Show me" stands at the top of the panel (`set`: `"first": "seahorse"`, `julia`: `"first": "two"`). The Mandelbrot set begins with `seahorse`: the dive is what the visitor has just watched, and "Find pi" needs the text above it. It must stay in the file when the file is made again.

| Name | Thing to try | Exact action | What must be seen |
|---|---|---|---|
| `set.dive` | Zoom in from the beginning | Restart: the opening from its first second | the whole set, the way down, the first copy, the second, the third (170 million trillion times smaller than the whole set) |
| `set.pi` | Find pi | `markers.a` to x −0.75, y 0.001; `rules.set` 'mandelbrot'; open More at One value of c | the count runs up to 3,143, and the page shows 3,143 × 0.001 = 3.14300 |
| `set.seahorse` | Visit Seahorse Valley | the entry "Mandelbrot SEAHORSE VALLEY" of Pictures from 1991: x −0.7458771984, y 0.1049027605, width 0.009096351568, 244 iterations | the picture goes dark and comes up at the place |
| `julia.two` | Compare two Julia sets | same as the button Two Julia sets: `PAIR` in `almost.js`, `rules.set` 'pair' | both the same at first, then the second breaks up; one ball stays, the other flies away |
| `julia.ball` | Follow a ball around three places | `markers.a` to −0.12, 0.74; `rules.set` 'julia', `of` 'a'; the ball starting from 0 | the Julia set with the ball going round three places |
| `julia.circle` | Set c to 0 | `markers.a` to 0, 0; `rules.set` 'julia', `of` 'a'; if possible drop the ball at 0.9 + 0.3i, because from 0 it never moves | a round black disc, seen at a slant |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| Rule, start from 0, black, running away past 2 | `model/exact.js`, own run | Checked |
| Copies are near copies; first copy 640 million times smaller, then a second beside it | DESIGN.md, `review_board` referee report, round 1 | Checked by the referee, read by me |
| Mandelbrot at IBM; recognisable pictures in late 1979; few mathematicians used computers | Horgan, *Scientific American* 1990, page read | Checked; the date is Mandelbrot's own claim |
| Specks like dirt or ink that proved to be islands with subislands | Mandelbrot, *Annals of the New York Academy of Sciences* 357 (1980), p. 251 to 252, read | Checked |
| That paper draws a variant, z → λz(1 − z), and not z² + c | the same, and Horgan | Checked; left out of the text |
| Douady and Hubbard proved the islands are joined by fine filaments, early 1980s, and named the set | Horgan, read | Checked |
| Brooks and Matelski: crude printout, preprint early 1979, published 1981; raised in public by Krantz in 1989 | Horgan, read; year 1989 from a summary | Checked, "hardly anyone noticed" is my wording for this |
| Boll, graduate student at Colorado State, 1991, checking that the neck is infinitely thin | Klebanoff's paper, read | Checked |
| 33, 315, 3,143, 31,417 and 314,160 iterations at 0.1 to 0.00001 | own run | Checked |
| First copy 637,969,556 times smaller; ball starts from 0, 0.3 + 0.2i and 0.1 − 0.3i stay, from −0.4 + 0.1i and 0.5 + 0.5i run away | builder's run; the ball starts also my own | Checked |
| Dimension 2 of the edge | Shishikura, arXiv math/9201282, abstract and theorem A read; *Annals* 147 (1998) | Checked |
| c = r(2 − r)/4 | DESIGN.md: 1,200 exact comparisons; simple algebra | Checked |
| One point with many digits, the others as differences | `model/deep.js`, DESIGN.md | Checked |
| 1991: flat colours, cubic sets, Julia set of any point | manual, chapter 2, read | Checked |
| Name of the 1991 picture and its numbers | `model/presets91.js`, printed | Checked |
| Julia's wound, January 1915, nose, leather strap, hospital, 199 pages, age 25, Grand Prix, forgotten until the 1970s | MacTutor biography, read through a page summary with short quotations | **Reported** |
| Fatou found many of the same results independently | Horgan (Fatou from 1906); mrob.com history page | **Reported** |
| Mandelbrot studied under Julia in the 1940s; Julia sets drawn by computer led to the Mandelbrot set | Horgan, read | Checked |
| One piece or dust, decided by the orbit of 0; proved by Fatou and Julia | Yale fractals pages and a Chicago REU paper, search results; manual p. 43 | **Reported**; the mathematics is standard |
| The ball's three places for −0.12 + 0.74i | own run: (−0.120, 0.740), (−0.653, 0.563), (−0.010, 0.005) | Checked |
| Pair: first stays, second leaves at 26 | own run | Checked |
| Julia's memoir free on Numdam | earlier search result | **Reported** |
| The crumbs are starting numbers close to the set that take long to run away | DESIGN.md: "the crumbs mark where the count is high" | Checked by the builder in `wgsl.js` (`crumb`): only where the count is high and close to the set, larger when closer, in a random pattern |
| Dark grey ground between the crumbs of dust | builder's copy for `app_man2`, seen by the builder in one browser picture, its check still queued. In the older app/ this ground is black, so the text needs the new copy | Reported by the builder |
| Crumbs, their size and spacing are ours | DESIGN.md | Checked |
