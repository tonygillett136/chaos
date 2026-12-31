# The Mandelbrot Sets: what's going on here?

Two stories. The page shows the first on the way down and at the top, and the second when one or two Julia sets are open. Everything below the line "Not for the page" is for us.

# Story 1: the Mandelbrot set

## What you're looking at

Every place in this picture stands for a number, called c. For each one the page does the same small sum again and again: square the last answer and add c. The sum begins with 0. For some values of c the answers stay small however long you go on, and those places are black. Together they make up the Mandelbrot set. Everywhere else the answers sooner or later run away, and the colour of the sand depends on how soon.

Close to the edge, a very small step can decide between staying and running away, so the edge is full of detail at every size. As the view zooms in, you will meet small copies of the whole black shape. Each one is slightly bent, and the threads and spirals around it depend on where in the big shape it lies.

## The story behind it

Benoit Mandelbrot worked at IBM, where he could use computers that few mathematicians of the time cared about. In late 1979 he began to get recognisable pictures of this shape. They were crude printouts, and the black figure in the middle was surrounded by specks that could easily have been dirt or spilt ink. Mandelbrot had some of them calculated again on a larger scale, and found that they were real. Each of those specks was an island with nearly the same outline as the mainland, and it had smaller islands of its own.

The small copies you meet on the way down are islands of this kind. In the early 1980s Adrien Douady and John Hubbard proved that all of them are joined to the mainland by threads too fine for any printer, so that the whole set is a single piece. The two mathematicians also gave the set Mandelbrot's name. Robert Brooks and Peter Matelski had printed a rough picture of the same shape slightly earlier, in a paper that hardly anyone noticed until years later.

## Things to try

**Zoom in from the beginning.** The view starts with the whole set and goes down to a copy 640 million times smaller, then on to two more, each much smaller than the last.
[Show me]

**Find pi.** Dave Boll, a student in Colorado, was checking in 1991 how thin the neck is between the two largest black parts. He counted the iterations at a point just above it and multiplied the count by the distance from the neck. At a distance of 0.001 there are 3,143 iterations, which gives 3.143. A smaller distance brings the answer closer to pi.
[Show me]

**Visit Seahorse Valley.** This is one of the pictures that came with the 1991 program, shown here in sand.
[Show me]

## The maths

The rule is *z* → *z*² + *c*, starting from *z* = 0. Both *z* and *c* are complex numbers, which have two parts, and the two parts of *c* are the position across and up in the picture. If a value of *z* ever lies more than 2 away from 0, the values are certain to run away. The page counts the iterations until that happens and gives up after a limit, which you can change under More. (For smoother colours it follows the values further, until they are 1,000 away from 0.) Black therefore means "has not run away so far", and close to the edge a higher limit can turn a black grain into a coloured one.

The square of a number is easy to calculate, but after many zooms an ordinary computer number has too few digits to tell two neighbouring grains apart. The page works out one point with as many digits as it needs and then calculates how every other grain differs from that point.

Mitsuhiro Shishikura proved in 1991 that the edge has fractal dimension 2, as high as a set in a flat picture can have.

The values of *c* along the middle line, from −2 to 1/4, are the logistic map of the Strange Attractors world in another form: *c* = *r*(2 − *r*)/4.

The heights of the sand, the choice of colours and the way down are ours. The 1991 program drew the set in flat colours, and it also had cubic sets, which use *z*³ in place of *z*². You will find its pictures under More.

To read next: Aaron Klebanoff's "π in the Mandelbrot Set" (*Fractals*, 2001) for Boll's discovery, and John Milnor's *Dynamics in One Complex Variable* for the theory.

# Story 2: Julia sets

## What you're looking at

In the Mandelbrot set every place has its own c. Here c stays the same for the whole picture, and each place is a different number to start from. The sum is still "square it and add c". When the set is in one piece, the black part holds the starting numbers whose answers never run away, and the outline of the black is the Julia set. The ball jumps from each answer to the next. With one Julia set open, you can click to drop it somewhere else.

There is a different Julia set for every c, and for this sum only two kinds are possible. Either the set is in one piece or it has broken up into dust, with no two points of it joined. The black between the crumbs of dust is only empty ground. The Mandelbrot set shows which kind you will get: if c lies in the black, its Julia set is in one piece.

## The story behind it

Gaston Julia was a young French soldier when a bullet hit him in the face in January 1915. Many operations could not repair the damage. He lost his nose, and wore a leather strap across his face for the rest of his life. Between the operations, often in his hospital bed, he went on with mathematics.

In 1918, aged 25, he published 199 pages about what happens when a calculation is repeated on its own answers. The work won a grand prize of the French Academy of Sciences. Another Frenchman, Pierre Fatou, had been working on the same questions and had found many of the same results. Neither of them could see more than a rough idea of the shapes they were describing, because a picture like this one takes millions of sums.

Julia's work was largely forgotten for about fifty years. One of his students in the 1940s had been Benoit Mandelbrot, who returned to it in the 1970s and had the sets drawn by computer. Those drawings led him to the Mandelbrot set.

## Things to try

**Compare two Julia sets.** The two values of c are close together, but one lies just inside the Mandelbrot set and the other just outside. The first Julia set stays in one piece and the second breaks up into dust.
[Show me]

**Follow a ball around three places.** With c = −0.12 + 0.74i, a ball dropped near the middle soon goes round and round between three places.
[Show me]

**Set c to 0.** Without anything to add, only the squaring is left, and the Julia set is a perfect circle.
[Show me]

## The maths

The rule is again *z* → *z*² + *c*, now with *c* fixed and a different first *z* for every grain. Strictly speaking, the black part is called the filled Julia set, and the Julia set is only its edge. When the set is dust the two are the same.

Fatou and Julia proved that one number decides everything. If the values that start from 0 stay small, the Julia set is in one piece. If they run away, it is dust. The Mandelbrot set is the collection of all *c* for which the values from 0 stay small, so it is a map of the Julia sets that are in one piece.

In the comparison, the first *c* is −0.737 + 0.109i and the second is −0.755 + 0.117i. With the second, the value has run away after 26 iterations.

Real dust of this kind is too fine for any screen. The page draws crumbs instead, larger where the set is nearer, and their size and spacing are ours. The 1991 program could also show the Julia set of any point.

To read next: the chapters on Julia sets in John Milnor's *Dynamics in One Complex Variable*. If you read French, Julia's own memoir of 1918 is free to read on the Numdam site.

---

# Not for the page

## What each "Show me" does

One change of the state each, so that one Undo brings the visitor's work back. If the page already shows that state, the button starts it again. None of this is built. Today only Seahorse Valley, from the map, is one step. The builder's plan: each button first records where the visitor is, including an open Julia set, and then makes its whole change as one step. Limits: Undo goes back to the place the opening had reached, but the opening does not go on; Undo does not close More; Redo after Restart shows the whole set standing still.

| Thing to try | Exact action | What must be seen |
|---|---|---|
| Zoom in from the beginning | Restart: the opening from its first second | the whole set, the way down, the first copy, the second, the third (170 million trillion times smaller than the whole set) |
| Find pi | `markers.a` to x −0.75, y 0.001; `rules.set` 'mandelbrot'; open More at One value of c | the count runs up to 3,143, and the page shows 3,143 × 0.001 = 3.14300 |
| Visit Seahorse Valley | the entry "Mandelbrot SEAHORSE VALLEY" of Pictures from 1991: x −0.7458771984, y 0.1049027605, width 0.009096351568, 244 iterations | the picture goes dark and comes up at the place |
| Compare two Julia sets | same as the button Two Julia sets: `PAIR` in `almost.js`, `rules.set` 'pair' | both the same at first, then the second breaks up; one ball stays, the other flies away |
| Follow a ball around three places | `markers.a` to −0.12, 0.74; `rules.set` 'julia', `of` 'a'; the ball starting from 0 | the Julia set with the ball going round three places |
| Set c to 0 | `markers.a` to 0, 0; `rules.set` 'julia', `of` 'a'; if possible drop the ball at 0.9 + 0.3i, because from 0 it never moves | a round black disc, seen at a slant |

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
| Crumbs, their size and spacing are ours | DESIGN.md | Checked |
