# Toy Universes: what's going on here?

Five stories. The page shows the first with Spirals and Small waves (called Swimmers before), and one each for Hodge, Eat, NLUKY and Tube, chosen by the kind of rule that is on, so that the Game of Life shows NLUKY's. The four have the same last paragraph of maths. Everything below the line "Not for the page" is for us.

# Story 1: spirals

## What you're looking at

The rule behind this sand says nothing about spirals, but they usually appear when a long wave is broken. Each broken end curls round into the sand behind it. The sand passes each wave on from one small patch to the next. A patch lies flat until enough of the sand beside it is raised, and then it rises too. Afterwards it sinks back and has to rest for a moment before anything can raise it again. That rest is why a wave only moves forwards: the sand in front is ready, and the sand behind is still resting.

At a broken end there is flat sand to the side. The wave spreads into it, and then round into the sand behind, once that has rested. The end goes on turning about the same spot and sends out one new wave after another. After a cut right through a long wave, the wave itself soon closes again, but usually a piece of it stays behind, and the two ends of that piece wind up into two spirals. If only the front of the wave is cut, nothing is left behind. A small wave that is cut in two can grow back into two whole waves instead.

## The story behind it

In the early 1950s a Russian chemist, Boris Belousov, mixed a solution that should have changed from yellow to colourless and stayed that way. The yellow came back after about a minute, faded, and came back again. One journal refused his report, and another wanted it cut down to a letter. Belousov gave up, and published only a short note in the proceedings of a conference. Years later a student, Anatol Zhabotinsky, took up the recipe and showed that Belousov had been right.

In a thin layer in a dish, a version of this mixture lies quiet and red until something starts a blue wave. The American biologist Arthur Winfree had convinced himself that such a wave could only keep turning if the layer had a hole in it for the wave to turn around. When he tried it on 10 October 1970, there were spirals turning steadily in a dish without any hole, which he called "a bewildering surprise".

Waves like these have since been seen in colonies of slime mould and in heart muscle, where a turning spiral can upset the beat of the heart. The sand here follows a simple model of the same kind of wave.

## Things to try

**Cut a wave.** One long wave is cut in the middle, and both of the cut ends curl up into spirals.
[Show me]

**Make the cut slightly to one side.** The page runs two copies of the same sand at once, and in the second the cut is slightly to one side. Gold marks where the two differ, and after a while the page tells you how large the difference is.
[Show me]

**Watch the small waves travel.** In this version of the rule, raised sand holds back the sand around it, and only small waves survive. Each keeps about the same size and travels on its own.
[Show me]

**Cut a small wave in two.** One of the small waves is cut along its path, the direction in which it travels. If both halves survive, each grows to full size again.
[Show me]

## The maths

There are 304 × 171 patches, and each has two numbers. The first, *u*, is how strongly the patch is raised, and the second, *v*, is how tired it is.

d*u*/d*t* = *u*(1 − *u*)(*u* − (*v* + *b* + *gS*)/*a*)/*e* + the flow of *u* from the neighbouring patches
d*v*/d*t* = *u* − *v*

With *g* = 0 this is a model that Dwight Barkley published in 1991. Here *b* is a threshold, *a* sets the width of the waves, *e* is a delay, and *g* says how strongly the raised sand around a patch holds it back. *S* is an average of *u* around the patch. The spirals use *a* = 0.75, *b* = 0.06, *e* = 0.02 and *g* = 0. For the small waves, *b* is 0.07 and *g* is 2.5. We found these numbers by trying many, and small waves held together in this way were known before.

A real reaction has many more substances in it, and heart muscle is more complicated still. The left edge of the sand is joined to the right edge and the top to the bottom. The heights of the dunes, the colours and the sliding of the grains are ours, and the rule never looks at them.

To read next: Arthur Winfree's *When Time Breaks Down*, about waves in chemistry and in the heart.

# Story 2: Hodge

## What you're looking at

Curling waves form here, made by numbers that climb and fall. Each square cell of the sand holds a whole number, drawn as a height and a colour. The number climbs to the highest value allowed, drops to 0 and later starts again. While a cell climbs, it takes the average of its eight neighbours at every step and adds a little. After the drop it stays at 0 until the average of its neighbours is at least 1. When Hodge begins from random numbers, blots form first, and the waves come after about twelve seconds.

## The story behind it

Hodge was invented by Martin Gerhardt and Heike Schuster at the University of Bielefeld in Germany, and their name for it was the hodgepodge machine. The two told it as the story of a disease. The number in a cell says how ill it is. A healthy cell stays well until its neighbours are ill enough to infect it. After that it usually gets worse from step to step, and once it has been as ill as it can be, it is suddenly well again. On the screen this imaginary epidemic produced spirals like those seen in certain chemical mixtures, although the rule has nothing to do with chemistry.

A. K. Dewdney described the machine in his *Scientific American* column in August 1988. The version here comes from CHAOS: The Software, the 1991 program by Autodesk on which this site is based. The writer and mathematician Rudy Rucker wrote this part of the program.

## Things to try

**Watch Hodge begin.** The grid starts from random numbers, and you can watch the first blots turn into waves.
[Show me]

**Make the cells climb more slowly.** Normally a climbing cell adds 5 to the average of its neighbours. Here it adds only 2, so it takes more than twice as long to go from 0 to the top and back, and the neat spirals break up into irregular patches.
[Show me]

## The maths

The numbers run from 0 to *n*, which is 31 at first. A cell between the two ends takes the average of its eight neighbours plus the increment *i*, which is 5 at first, but never more than *n*. A cell at *n* goes to 0, and a cell at 0 starts to climb once the average of its neighbours, rounded down, is at least 1. Hodge in the 1991 program differs from Gerhardt and Schuster's own version in some details.

(shared maths)

To read next: Dewdney's column "The Hodgepodge Machine Makes Waves", *Scientific American*, August 1988.

# Story 3: Eat

## What you're looking at

Large spirals form here, made by cells that eat one another. Each square cell of the sand belongs to one of nine kinds, drawn as heights and colours. The kinds are arranged in a ring, and each kind is eaten by the next. At every step a cell looks at one of its eight neighbours, picked at random. If that neighbour is of the kind that eats it, the cell turns into that kind too. Small patches form first, and the spirals follow within about half a minute.

## The story behind it

The mathematicians David Griffeath and Bob Fisch studied rules of this kind in the 1980s. What such a rule would do on a flat grid was a mystery until the two ran it on a machine built for such experiments and saw spirals form. It came as a surprise that this seemed to happen with any number of kinds from three upwards. The version here comes from CHAOS: The Software, the 1991 program by Autodesk on which this site is based, in a part written by Rudy Rucker.

## Things to try

**Watch the spirals form.** The cells start as a random mixture. Patches of one kind appear, and then bands of all nine kinds that curl up into spirals.
[Show me]

**Let every neighbour eat.** Normally only one neighbour, picked at random, can eat a cell at each step. Here any of the eight can, and the pattern settles within a few seconds and stays very fine.
[Show me]

## The maths

The kinds are numbered from 0 to *m* − 1, where *m* is 9 at first. A cell takes the next number if the neighbour it asks already has it, and after *m* − 1 the count goes back to 0. We also ran the version in which all eight neighbours are asked, from two random starts. Within thirty steps every cell was being eaten at every step, so the whole pattern came back after nine steps.

(shared maths)

To read next: Dewdney's column "The Hodgepodge Machine Makes Waves", *Scientific American*, August 1988. It is about Hodge, a rule of the same family.

# Story 4: NLUKY

## What you're looking at

With its usual numbers, NLUKY makes waves that have square corners and look like a maze. Each square cell of the sand can be switched on by its neighbours, and after it has been on it has to rest. A cell that is off switches on when two or three of its eight neighbours are on. It stays on only while exactly two of them are on, and afterwards it rests for seven steps. The five letters of the name stand for five numbers you can change, which are explained under The maths.

## The story behind it

The writer and mathematician Rudy Rucker devised NLUKY as a single description for two rules that were already known. One was John Conway's Game of Life, which became famous in 1970. The other was Brian Silverman's Brain, in which a cell has to rest after it has been on. It turned out that many other settings make spirals. The rule was part of CHAOS: The Software, the 1991 program by Autodesk on which this site is based.

## Things to try

**Cut a maze.** NLUKY makes waves with square corners. The page cuts through them, and the pattern grows back over the gap.
[Show me]

**Try the Game of Life.** John Conway's Game of Life, a famous rule from 1970, is one of the settings of NLUKY. A cell switches on when exactly three of its neighbours are on, and stays on with two or three. The sand is busy at first and then thins out.
[Show me]

## The maths

*L* and *U* are the fewest and the most active neighbours that switch a cell on, *K* and *Y* are the same for keeping it on, and *N* is how many steps it rests afterwards. In the order of the name, the maze is 7, 2, 3, 2, 2 and the Game of Life is 0, 3, 3, 2, 3.

(shared maths)

To read next: Dewdney's column "The Hodgepodge Machine Makes Waves", *Scientific American*, August 1988. It is about Hodge, a rule of the same family.

# Story 5: Tube

## What you're looking at

Here whole patches of sand come to rise and sink together. Each square cell of the sand is a worm that lives in a tube, and the sand is raised where worms are out. A worm stays out until three or more of its eight neighbours are out as well, which alarms it. The worm takes a few steps to react, then hides for a while and comes out again. When Tube begins from a random start, neighbouring worms soon fall into step, and that is how the patches form.

## The story behind it

Norman Margolus and Tommaso Toffoli published this rule in 1987 in their book *Cellular Automata Machines*. The two were interested in the chemical mixture whose waves turn into spirals, and compared it to a reef of tubeworms, which stretch out to feed and draw back when they are disturbed. The version here comes from CHAOS: The Software, the 1991 program by Autodesk on which this site is based, in a part written by Rudy Rucker.

## Things to try

**Watch the patches grow.** The worms start at random. Within a minute there are large patches that come out and hide together, with curled shapes along their edges.
[Show me]

**Make the worms more nervous.** Normally a worm takes fright when three of its neighbours are out. Here two are enough, and then the large patches do not form and the pattern stays very fine.
[Show me]

## The maths

A worm that is out counts the neighbours that are out. If the count is 3 or more, the worm takes a few steps to hide. It stays hidden for four steps and then comes out. An alarmed worm still counts as being out until it has hidden.

(shared maths)

To read next: Dewdney's column "The Hodgepodge Machine Makes Waves", *Scientific American*, August 1988. It is about Hodge, a rule of the same family.

# Shared maths for stories 2 to 5

All the cells change at the same moment, and everything is done in whole numbers. The rules are the ones from 1991, and we compared ours with pictures of the old program cell by cell. The heights and the sand are ours, and so are the colours.

---

# Not for the page

## What each "Show me" does

The state of this world is a list of events (`log` in `model/state.js`), so each action below should replace the list and be one Undo. If the page already shows that state, the button starts it again. Today a rule with its start is one step. A start with a later cut is not, and the builder would have to add it (Cut a wave, Cut a maze, Cut a small wave). The comparison of Try a tiny change is not in the list: one Undo ends it and takes back the last step, but Redo does not bring it back.

`hodge.slow` needs Hodge with its spirals already formed (about 200 steps from its own start) before the change from 5 to 2, all as one step. A link to the rule 'copier' has no story and should open none.

Each story in `explain.js` also has the field `first`. It names the thing to try whose "Show me" stands at the top of the panel (`spirals`: `"first": "cut"`, `hodge`: `"first": "hodge"`, `eat`: `"first": "eat"`, `nluky`: `"first": "maze"`, `tube`: `"first": "tube"`). It must stay in the file when the file is made again.

| Name | Thing to try | Exact action | What must be seen |
|---|---|---|---|
| `spirals.cut` | Cut a wave | the opening of the show: the spirals' numbers (a 0.75, b 0.06, e 0.02, g 0), start 'long' seed 1 block 20, no steps beforehand; one cut, width 18, from (66, 60) to (66, 110), beginning at step 250 and drawn over 55 steps (about 6.3 to 7.6 s at 40 steps a second). From the builder's code for the set after app_toy3, not yet watched on the screen; app_toy3 itself still has the old start with several waves | a wave, the cut, two ends curling up |
| `spirals.shift` | Make the cut slightly to one side | the opening's first start (rule `OPENING`, start 'ridges' seed 48 block 5, several waves) with its first cut at 5 s, then Try a tiny change. It keeps this start, although `spirals.cut` now has the one long wave | gold patches, then the line with the share that differs |
| `spirals.swim` | Watch the small waves travel | rule Small waves (Swimmers before) with its own start | small waves that travel |
| `spirals.halve` | Cut a small wave in two | Small waves, with a cut from nose to tail through one of them, start 'swimmers' seed 1 block 4; at step 400 a cut from (36.5, 84.8) to (36.5, 52.8), width 4 | five small waves where there were four |
| `hodge.hodge` | Watch Hodge begin | rule Hodge, start Random cells (called Random (1991) before) | noise, then waves |
| `hodge.slow` | Make the cells climb more slowly | Hodge running, then `i` from 5 to 2, cells kept | the curls stay for about a second, then break up; after some 5 seconds irregular patches with few curls |
| `eat.eat` | Watch the spirals form | rule Eat with its own start (1991, seed 1, block 20) | patches, then large spirals within half a minute (at 40 steps a second) |
| `eat.every` | Let every neighbour eat | rule 'Eat, crisp' (Deterministic 1) from the same start | a very fine pattern that is settled after about 5 seconds |
| `nluky.maze` | Cut a maze | rule NLUKY, start '1991' seed 1 block 20, 140 steps, then 90 steps later a cut from (176, 66) to (132, 92), width 10, as in `maze()` in `scenes.js` | the maze, the cut, the pattern closing over it |
| `nluky.life` | Try the Game of Life | rule LIFE (NLUKY 0, 3, 3, 2, 3), start 'static' seed 2 block 2, as in `bench.js` | the Game of Life, busy at first and thinning out |
| `tube.tube` | Watch the patches grow | rule Tube with its own start (1991, seed 1, block 20) | patches after about 15 seconds, large ones with curled shapes within a minute (at 4 steps a second) |
| `tube.nervous` | Make the worms more nervous | rule SQUARES (Tube, Alarm 2) from the same start, not with the cells kept | a pattern that stays very fine |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| The rule, its numbers, 304 × 171, joined edges | `model/excitable.js`, DESIGN.md | Checked |
| Hodge: what a cell does at 0, while climbing and at the top | `table91` in `model/rules1991.js`, read; own run, two starts, 60 steps after step 300: a climbing cell rose in more than 99 of 100 steps at increment 5, and in about 91 to 92 at 2, hence "usually" | Checked |
| Hodge from random numbers: blots at 20 to 50 steps, curls by 100, about 12 s at the page's pace | builder's run, one seed | Checked by the builder |
| Smaller increment: more than twice as long, spirals break up | builder's run, one seed: back to 0 every 19 steps, not 9; my own program from the manual's rule, another start: every 22.7, not 9.0 | Checked for the time by both, for the look by the builder |
| A front-to-back cut gives one more small wave | builder's run, 24 of 24 | Checked by the builder |
| A cut wave gives two spirals | referee report, round 1: in all four opening minutes | Checked by the referee, read by me |
| Belousov: yellow to colourless, back after about a minute, 1950s, one unrefereed note | Epstein's review, *Dalton Transactions* 2003, p. 1202, read | Checked |
| One journal refused, another wanted a letter, he gave up | review in *Chaos* 16, 037101 (2006), read by the referee | Checked by the referee |
| Zhabotinsky was a graduate student | Wikipedia "Boris Belousov", read | Checked there, secondary source |
| Winfree: red mixture, blue wave, the hole, 10 October 1970, his words | Strogatz, obituary, *Physics Today* 2003, read | Checked |
| Winfree an "American biologist" | same: "theoretical biologist", born in Florida | Checked |
| Spirals in slime mould and heart tissue, linked to arrhythmias | same | Checked |
| Barkley 1991 | *Physica D* 49, 61 to 70, search result | **Reported** |
| Waves held together by crowding known before | DESIGN.md: Krischer and Mikhailov 1994, abstract read by the builder | **Reported** |
| Both halves of a small wave regrow | DESIGN.md; the referee found 9 of 32 random visitor cuts give two, hence "if" | Checked by others, read by me |
| A long wave usually breaks into two spirals; a partial cut closes | own run with `model/excitable.js`, the long wave alone, cut at steps 120, 240, 360 and 500: right through and 3 to 18 cells wide leaves two ends at 120, 400 and 1,000 steps, 20 of 20; only 2 cells wide closes, 4 of 4; from the front to the middle, 4 wide, closes, 4 of 4. Second run, 15 cuts of each kind at five moments, 4 and 18 wide: right through 30 of 30 leave two ends, the front half or three quarters 60 of 60 close, the back half alone 30 of 30 leave two. Builder, on the show's own opening wave, 6 wide, at five moments: front half and front three quarters closed 10 of 10, by step 400 at the latest (10 s); right through and back half two ends, 10 of 10. Hence not "whenever" | Checked, also by the builder |
| After a cut right through, the wave joins up again in front and the two ends stay behind | builder: 80 hand cuts, 6 wide, the long wave closed within two seconds in all; in 72 a piece with both loose ends stayed behind and grew, in 8 nothing. Own run, straight cuts through the thickness, 4 to 60 wide, at four moments: at step 700 one wave again spans the whole bed, 28 of 28, with two loose ends behind it; the cut of the show (50 by 18), builder on the real show: open 160 steps after it, whole at 240, 4 to 6 seconds | Checked, also by the builder |
| *When Time Breaks Down*, 1987 | search result | **Reported** |
| Hodge, Eat, NLUKY, Tube: what they do | `model/rules1991.js`, WORDS.md, manual p. 186 to 205 | Checked |
| Eat: spirals within half a minute | own run of the page's model, three starts, 1,200 steps, pictures looked at | Checked |
| Eat with Deterministic 1: fine, every cell eaten at every step from about step 40, repeats after 9 | own run, one start; builder's run, two starts, from step 26 or 27 | Checked |
| Tube: patches at 60 steps, large ones with curls at 240; at Alarm 2 it stays fine | own run, three starts at Alarm 3, two at Alarm 2, pictures looked at | Checked |
| NLUKY 7, 2, 3, 2, 2; Tube 4, 3, 3 | `model/rules1991.js` | Checked |
| Eat: Fisch and Griffeath, a mystery on a flat grid until run on a Cellular Automaton Machine, spirals, a surprise that it seemed to work for any number of colours from three | Fisch, Gravner and Griffeath, *Statistics and Computing* 1 (1991), 23 to 39, section 1, read; it cites Griffeath's article of 1988 | Checked |
| NLUKY made to describe both Life and Silverman's Brain; many settings make spirals | manual p. 205 | Checked there |
| Game of Life made public in Martin Gardner's column, October 1970 | search results, several agreeing | **Reported** |
| Tube: Margolus and Toffoli 1987, the comparison of the reaction with a reef of tubeworms | the Cellab manual by Rucker and Walker, page on the rules, read; the book itself not opened | Checked there |
| Raised sand where worms are out | `heights` in `table.js`: 0.66 when just out, falling to 0.13 when just hidden and 0 after | Checked by reading |
| Who made which rule | manual p. 202 | Checked there |
| Gerhardt and Schuster, Bielefeld, told as a disease, spirals; a cell at the top is "ill" | the Cellab manual by Rucker and Walker, page read | Checked there |
| Dewdney's column, August 1988, title | Burkardt's page, read | Checked there |
| Rucker put a version into the 1991 program | manual names him for NLUKY and as an author | Checked by the referee: manual p. 221, he wrote the code of Toy Universes |
| Differs from Gerhardt and Schuster's version | manual's own rule for cells at 0; Cellab manual describes theirs with other constants | Checked in outline |
| Game of Life = 0, 3, 3, 2, 3 | `rules1991.js` LIFE; manual p. 191 | Checked |
| Compared cell by cell with the old program | DESIGN.md: 140 pictures; the referee's own version agrees | Checked by others, read by me |
