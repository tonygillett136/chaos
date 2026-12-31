# Toy Universes: what's going on here?

Two stories. The page shows the first with Spirals and Swimmers, and the second with Hodge, NLUKY, Eat, Tube and the other rules from 1991. Everything below the line "Not for the page" is for us.

# Story 1: spirals

## What you're looking at

Think of the sand as divided into small patches. A patch lies flat until enough of the sand beside it is raised, and then it rises too. Afterwards it sinks back and has to rest for a moment before anything can raise it again. That rest is why a wave only moves forwards: the sand in front is ready, and the sand behind is still resting.

Nothing in this rule mentions spirals, and yet they appear whenever a wave is broken. At a broken end there is no wave to the side, so the end can bend round into the sand behind it as soon as that sand has rested. The end goes on turning about the same spot and sends out one new wave after another. A cut through a wave therefore usually leaves you with two spirals, one for each end.

## The story behind it

In the early 1950s a Russian chemist, Boris Belousov, mixed a solution that should have changed from yellow to colourless and stayed that way. The yellow came back after about a minute, faded, and came back again. Journals refused his report because the editors thought it impossible, and he published only a short note in the proceedings of a conference. Years later a student, Anatol Zhabotinsky, took up the recipe and showed that Belousov had been right.

In a thin layer in a dish, a version of this mixture lies quiet and red until something starts a blue wave. The American biologist Arthur Winfree had convinced himself that such a wave could only keep turning if there was a hole in the layer for it to turn around. When he tried it on 10 October 1970, there were spirals turning steadily in a dish without any hole. He called it "a bewildering surprise".

Waves like these have since been seen in colonies of slime mould and in heart muscle, where a turning spiral can upset the beat of the heart. The sand here follows a simple model of the same kind of wave.

## Things to try

**Cut a wave.** One long wave is cut in the middle, and both of the cut ends curl up into spirals.
[Show me]

**Make the same cut slightly to one side.** Gold marks every place where the two versions differ, and the page tells you after a while how much of the pattern that is.
[Show me]

**Watch the small waves swim.** With one number raised, waves hold each other back over a distance, and only small ones survive. Each keeps its size and travels on its own.
[Show me]

**Cut a small wave from front to back.** If both halves survive, each grows to full size again.
[Show me]

## The maths

There are 304 × 171 patches, and each has two numbers. The first, *u*, is how strongly the patch is raised, and the second, *v*, is how tired it is.

d*u*/d*t* = *u*(1 − *u*)(*u* − (*v* + *b* + *gS*)/*a*)/*e* + the flow of *u* from the neighbouring patches
d*v*/d*t* = *u* − *v*

With *g* = 0 this is a model that Dwight Barkley published in 1991. Under More, *b* is called threshold, *a* wave width, *e* delay and *g* crowding. *S* is an average of *u* around the patch, and range sets how far it reaches. The spirals use *a* = 0.75, *b* = 0.06, *e* = 0.02 and *g* = 0. For the swimmers, *b* is 0.07 and *g* is 2.5. We found the numbers for the swimmers by trying many, and waves held together by crowding were known before.

A real reaction has many more substances in it, and heart muscle is more complicated still. The left edge of the sand is joined to the right edge and the top to the bottom. The heights of the dunes, the colours and the sliding of the grains are ours, and the rule never looks at them.

To read next: Arthur Winfree's *When Time Breaks Down*, about waves in chemistry and in the heart.

# Story 2: the rules from 1991

## What you're looking at

Here the sand is a grid of square cells, and each cell holds a whole number. At every step all the cells look at their eight neighbours and change their numbers by the same short rule. We draw a cell's number as a height and a colour.

The rules are easy to tell. In Hodge, a cell takes the average of its neighbours and adds a little, until it reaches the top and drops to the bottom. In Eat, the kinds of cell are arranged in a ring, and each kind is eaten by the next. In Tube, every cell is a worm that hides when too many of its neighbours are out. NLUKY switches a cell on when the right number of its neighbours are on, and afterwards makes it rest. When Hodge starts from random numbers, blots form first, and after about twelve seconds you can see curling waves that nobody put into the rule.

## The story behind it

Martin Gerhardt and Heike Schuster, at the University of Bielefeld in Germany, invented the first of these rules and called it the hodgepodge machine. They told it as the story of a disease. A healthy cell catches something from its neighbours, gets worse from step to step, and is suddenly well again when it is as ill as it can be. On the screen, this imaginary epidemic produced spirals like the ones in Belousov's dish, although it contains no chemistry at all.

A. K. Dewdney described the machine in his *Scientific American* column on computer recreations in August 1988, and the writer and mathematician Rudy Rucker put a version into the program from which this world descends. The other rules came from other people who were working on the same kind of toy. NLUKY is Rucker's own, David Griffeath and Bob Fisch made Eat, and Norman Margolus and Tommaso Toffoli made Tube. The worms, the disease and the eating are only ways to remember the rules, and all the computer ever sees is a grid of whole numbers.

## Things to try

**Watch Hodge begin.** The grid starts from random numbers, and rounded waves form within a short time.
[Show me]

**Cut a maze.** NLUKY makes waves with square corners. When you cut through them, the pattern grows back over the gap.
[Show me]

**Try the Game of Life.** John Conway's famous rule is one of the settings of NLUKY. A cell switches on with exactly three active neighbours, and stays on with two or three.
[Show me]

**Give Hodge a smaller increment.** The cells take more than twice as long to come round, and the neat spirals break up into irregular patches.
[Show me]

## The maths

All the cells change at the same moment, and everything is done in whole numbers.

**Hodge.** The numbers run from 0 to *n*. A cell between the two ends takes the average of its eight neighbours plus the increment *i*, but never more than *n*. A cell at *n* goes to 0, and a cell at 0 starts to climb once the average of its neighbours, rounded down, is at least 1.

**Eat.** The numbers go round in a ring of *m*. A cell takes the next number if a neighbour already has it. With Deterministic at 0, only one neighbour picked at random is asked.

**NLUKY.** *L* and *U* are the fewest and the most active neighbours that switch a resting cell on, *K* and *Y* are the same for keeping it on, and *N* is how many steps it rests afterwards. The Game of Life is 0, 3, 3, 2, 3.

**Tube.** A worm takes alarm when at least a certain number of its neighbours are out. It needs a few steps to hide and stays hidden for a few more.

The rules are the ones from 1991, and we compared ours with pictures of the old program cell by cell. The heights and the sand are ours, and so are the colours. Hodge in the 1991 program differs from Gerhardt and Schuster's own version in some details.

To read next: Dewdney's column "The Hodgepodge Machine Makes Waves", *Scientific American*, August 1988.

---

# Not for the page

## What each "Show me" does

The state of this world is a list of events (`log` in `model/state.js`), so each action below should replace the list and be one Undo. If the page already shows that state, the button starts it again. Today a rule with its start is one step. A start with a later cut is not, and the builder would have to add it (Cut a wave, Cut a maze, Cut a small wave). The comparison of Try a tiny change is not in the list: one Undo ends it and takes back the last step, but Redo does not bring it back.

| Thing to try | Exact action | What must be seen |
|---|---|---|
| Cut a wave | the opening's first start (rule `OPENING`, start 'ridges' seed 48 block 5) with its first cut at 5 s | a wave, the cut, two ends curling up |
| Make the same cut slightly to one side | the same start and cut, then Try a tiny change | gold patches, then the line with the share that differs |
| Watch the small waves swim | rule Swimmers with its own start | small waves that travel |
| Cut a small wave from front to back | Swimmers, with a cut from nose to tail through one of them, start 'swimmers' seed 1 block 4; at step 400 a cut from (36.5, 84.8) to (36.5, 52.8), width 4 | five small waves where there were four |
| Watch Hodge begin | rule Hodge, start Random (1991) | noise, then waves |
| Cut a maze | rule NLUKY, start '1991' seed 1 block 20, 140 steps, then 90 steps later a cut from (176, 66) to (132, 92), width 10, as in `maze()` in `scenes.js` | the maze, the cut, the pattern closing over it |
| Try the Game of Life | rule LIFE (NLUKY 0, 3, 3, 2, 3), start 'static' seed 2 block 2, as in `bench.js` | the Game of Life, busy at first and thinning out |
| Give Hodge a smaller increment | Hodge running, then `i` from 5 to 2, cells kept | the curls stay for about a second, then break up; after some 5 seconds irregular patches with few curls |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| The rule, its numbers, 304 × 171, joined edges | `model/excitable.js`, DESIGN.md | Checked |
| Hodge from random numbers: blots at 20 to 50 steps, curls by 100, about 12 s at the page's pace | builder's run, one seed | Checked by the builder |
| Smaller increment: more than twice as long, spirals break up | builder's run, one seed: back to 0 every 19 steps, not 9; my own program from the manual's rule, another start: every 22.7, not 9.0 | Checked for the time by both, for the look by the builder |
| A front-to-back cut gives one more small wave | builder's run, 24 of 24 | Checked by the builder |
| A cut wave gives two spirals | referee report, round 1: in all four opening minutes | Checked by the referee, read by me |
| Belousov: yellow to colourless, back after about a minute, 1950s, one unrefereed note | Epstein's review, *Dalton Transactions* 2003, p. 1202, read | Checked |
| Editors called it impossible; Zhabotinsky was a graduate student | Wikipedia "Boris Belousov", read | Checked there, secondary source |
| Winfree: red mixture, blue wave, the hole, 10 October 1970, his words | Strogatz, obituary, *Physics Today* 2003, read | Checked |
| Winfree an "American biologist" | same: "theoretical biologist", born in Florida | Checked |
| Spirals in slime mould and heart tissue, linked to arrhythmias | same | Checked |
| Barkley 1991 | *Physica D* 49, 61 to 70, search result | **Reported** |
| Waves held together by crowding known before | DESIGN.md: Krischer and Mikhailov 1994, abstract read by the builder | **Reported** |
| Both halves of a swimmer regrow | DESIGN.md; the referee found 9 of 32 random visitor cuts give two, hence "if" | Checked by others, read by me |
| *When Time Breaks Down*, 1987 | search result | **Reported** |
| Hodge, Eat, NLUKY, Tube: what they do | `model/rules1991.js`, WORDS.md, manual p. 186 to 205 | Checked |
| Who made which rule | manual p. 202 | Checked there |
| Gerhardt and Schuster, Bielefeld, told as a disease, spirals; a cell at the top is "ill" | the Cellab manual by Rucker and Walker, page read | Checked there |
| Dewdney's column, August 1988, title | Burkardt's page, read | Checked there |
| Rucker put a version into the 1991 program | manual names him for NLUKY and as an author | Partly checked: that he himself wrote the Hodge part is inferred. Please check |
| Differs from Gerhardt and Schuster's version | manual's own rule for cells at 0; Cellab manual describes theirs with other constants | Checked in outline |
| Game of Life = 0, 3, 3, 2, 3 | `rules1991.js` LIFE; manual p. 191 | Checked |
| Compared cell by cell with the old program | DESIGN.md: 140 pictures; the referee's own version agrees | Checked by others, read by me |
