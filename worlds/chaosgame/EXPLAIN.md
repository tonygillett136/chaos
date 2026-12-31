# The Chaos Game: what's going on here?

Two stories. The page shows the first with the fern and with the visitor's own plant, and the second with any other shape. Everything below the line "Not for the page" is for us.

# Story 1: the fern

## What you're looking at

Every leaf here is a small copy of the whole fern, so four rules are enough to draw it. One rule makes the stem, and two make the lowest leaves on the left and right. The fourth adds all the leaves above them, by copying the whole fern again and again, each time a little smaller and higher up. You can pull a leaf, and the whole plant changes with it.

The chaos game is a way to draw the fern with one grain of sand. Dice choose one of the four rules, some more often than others. The grain jumps to where that rule sends it and leaves a mark there, and the dice are thrown again. For a while the marks look like a mess. After some five hundred jumps you can guess that a fern is coming, and after twenty thousand it is plain to see. It makes no difference where the grain starts.

## The story behind it

Michael Barnsley, a British mathematician, worked on this at the Georgia Institute of Technology in the 1980s. He wanted to begin with a picture from nature and find the rules that draw it. His answer was to lay small copies of the picture on top of it, as if making a collage, until they covered it. If the copies cover it well, then the rules that made those copies will draw something very close to the picture.

For a fern called black spleenwort, four copies were enough, and the whole plant fitted into twenty-four numbers. Barnsley saw in this a way to store photographs in very little space. With Alan Sloan he founded a company in 1987, and its method was later used for pictures in Microsoft's Encarta, an encyclopedia sold on compact disc.

## Things to try

**Take away one rule.** Without the rule for the lowest leaf on the right, all the leaves on that side disappear, because there is nothing there to copy.
[Show me]

**Let one grain draw the fern.** The sand is cleared away and a single grain starts to jump. At first you can watch the dice choose the rule for each jump.
[Show me]

**Throw the sand somewhere else.** A new handful of sand falls well away from the plant and still forms the same fern.
[Show me]

**Zoom into a leaf.** The view moves in on one leaf, which has leaves of its own that you can zoom into next.
[Show me]

## The maths

Each rule takes a point (*x*, *y*) to a new one:

*x*′ = *ax* + *by* + *e*
*y*′ = *cx* + *dy* + *f*

Six numbers describe a rule, and a seventh, its share, says how often the dice choose it. The shares decide how the sand is spread, but the finished shape stays the same as long as no share is 0. Each of the four rules of our fern brings points closer together, so two grains that start in different places but get the same throws of the dice are too close to tell apart after about thirty jumps. John Hutchinson proved in 1981 that rules which shrink all distances have exactly one shape that is made up of its own copies in this way.

Our fern has numbers of its own, which we fitted to a leaf we drew ourselves. In the four shares, the rule for the rest of the plant gets about 78 throws in 100, the two leaves about 10 and 11, and the stem about 1. Barnsley's own twenty-four numbers make another fern, which came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based. The page has that fern too.

When the show or a pull moves the plant, all the sand moves at once, because the page works out each grain's place directly from its list of rules. Only in the game does a single grain jump from place to place as the dice fall. The height of the leaves above the ground, the swaying and the colours are ours, because the mathematics itself makes a flat fern. The page also spreads the sand on the stem evenly.

To read next: Michael Barnsley's *Fractals Everywhere*.

# Story 2: other shapes

## What you're looking at

This shape is made up of copies of itself, and there is one rule for each copy. A grain of sand that jumps by these rules, with one of them picked at random for each jump, will end up drawing the whole shape.

The simplest shape to understand is Sierpiński's triangle, which has three rules. Each of them moves the grain half of the way towards one corner. Going half-way to a corner always takes a grain inside the triangle to the small triangle at that corner, so it can never come down in the large hole in the middle. After the next jump it cannot be in the middle of any of the three small triangles either, and so on for smaller and smaller holes.

## The story behind it

The Polish mathematician Wacław Sierpiński described this triangle in 1915. He was interested in it as a very strange kind of curve. Stonemasons in Rome were laying patterns like it in the Middle Ages. In 2011 Laura Tedeschini Lalli and Elisa Conversano described medieval church floors there, and in every example they found there were triangles inside triangles inside triangles.

The triangle also turns up in arithmetic. In Pascal's triangle every number is the sum of the two above it. If only the odd numbers are coloured, and there are enough rows, the coloured numbers form the same pattern.

## Things to try

**Start with the triangle.** The sand forms Sierpiński's triangle from its three rules.
[Show me]

**Play the game on the triangle.** One grain jumps again and again, each time half-way to one of the three corners. After the first few jumps, the holes in the triangle stay empty.
[Show me]

**Look at a dragon.** This curled shape has only two rules. It came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based.
[Show me]

**Make a new shape.** The page picks new rules at random. Every press gives a different shape.
[Show me]

## The maths

For the triangle, the three rules halve both coordinates and then add a different amount for each corner. The triangle is made of three copies of itself, each half as large. Its fractal dimension is therefore log 3 / log 2, about 1.585, which is more than a line and less than a filled area.

The page cannot make a shape from every set of rules. If the rules stretch more than they shrink, the grain wanders off, and the page tells you that no shape would form. When you ask for a new shape, the page throws away sets that would give a poor picture, such as a line or scattered dust.

The 1991 program came with 21 shapes and more in files, and the page has nearly all of them, with their old names and views. Its records do not say who found the numbers for most of them. The page can also draw a shape the way the 1991 program did, in the old colours. Shapes without a stem are coloured by rule, so each colour marks the part of the shape that one rule makes.

To read next: Peitgen, Jürgens and Saupe, *Chaos and Fractals*, whose sixth chapter is about the chaos game.

---

# Not for the page

## What each "Show me" does

One change of the state each, so that one Undo brings the visitor's shape back. If the page already shows that state, the button starts it again. The game is not part of the state, but Undo ends it: set the shape in one step, then start the game. The builder tried this without a browser for the fern actions. Before anything has been changed, Undo ends the game.

Each story in `explain.js` also has the field `first`. It names the thing to try whose "Show me" stands at the top of the panel (`fern`: `"first": "side"`, `shapes`: `"first": "triangle"`). It must stay in the file when the file is made again.

| Name | Thing to try | Exact action | What must be seen |
|---|---|---|---|
| `fern.side` | Take away one rule | our fern with rule 4 (the right leaf) switched off | no leaves on the right side, nor on the right side of any leaf |
| `fern.game` | Let one grain draw the fern | `rule` to FERN, then Start game; one Undo for both | bare ground, one grain, the dice, a fern after some time |
| `fern.throw` | Throw the sand somewhere else | on our fern: one throw at the show's second place (`SECOND.from` in `show.js`) | sand falls beside the plant and becomes the same plant |
| `fern.leaf` | Zoom into a leaf | our fern, then the view set to its left lowest leaf, as a click on it does | the leaf fills the view |
| `shapes.triangle` | Start with the triangle | shape Sierpinski | the triangle |
| `shapes.trianglegame` | Play the game on the triangle | shape Sierpinski, then Start game; one Undo for both | one grain, the triangle after some time |
| `shapes.dragon` | Look at a dragon | shape Dragon | the dragon |
| `shapes.surprise` | Make a new shape | the same as Surprise me | another shape each time |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| Four rules and what each makes; our own numbers; shares .793, .099, .108, .012, which the dice divide by their sum: 78.3, 9.8, 10.7 and 1.2 in 100 | `model/presets.js`, printed | Checked |
| "Left" and "right" for rules 3 and 4 | `model/doors.js` names them in this order | Checked by the builder: 20,000 grains projected to the screen, fern at rest |
| Guess at about 500 jumps, plain at 20,000 | referee report, round 2 | Checked by the referee, read by me |
| Start forgotten in about 30 jumps | own run of 2,001 pairs of starts: half within a thousandth of the height after 16 jumps, 95 in 100 after 27 | Checked |
| Our four rules bring points closer together; grains with the same throws are together after about thirty jumps | builder's run of 4,000 pairs from places in the plant: after 30 jumps the middle pair is 2 millionths of the plant's height apart, 99 in 100 under a thousandth. Some 1991 shapes and visitors' rules stretch, hence "our fern" | Checked by the builder |
| No leaves on the right without rule 4 | builder's run of 20,000 jumps: 10,023 grains right of the midrib with the rule, none without | Checked by the builder |
| Barnsley at Georgia Tech in the 1980s with Sloan; company 1987 | Wikipedia "Fractal compression", read | Checked there, secondary source |
| The collage idea and its theorem; black spleenwort as the model; a leaf covered by four copies | US patent 4,941,193 by Barnsley and Sloan (1990), text read | Checked |
| Four rules, six numbers each | the 24 numbers are in `presets1991.js` | Checked |
| Method used in Encarta | Wikipedia "Fractal compression", read; EDUCAUSE article of 1999 in a search result. Two secondary sources, no original found | **Reported** |
| Hutchinson 1981, one shape only | *Indiana Univ. Math. J.* 30, 713 to 747; the theorem (one closed, bounded shape that is not empty) as stated in Vrscay's lecture, read, and in Hutchinson's own later survey, read for two examples | Checked in later sources; the 1981 paper not opened |
| Sierpinski 1915, a curve of which every point is a branch point | Ian Stewart, *Mathematical Intelligencer* 17 (1995), p. 53, read by the referee: every point but the three corners | Checked by the referee |
| Church floors in Rome, medieval, at least three levels | abstract of Tedeschini Lalli and Conversano, *Aplimat* 4 (2011), 113 to 122, quoted in two searches: all instances "at least iterated up to three levels". The full paper was not found. Date left at "Middle Ages", because sources give the 11th and the 13th century | **Reported**, and the text says no more than the abstract |
| Church floors, medieval | https://iris.uniroma3.it/handle/11590/145871, the authors' university record. It speaks of medieval floors only, so the text must not say "since" | Read by the referee; the page refused me |
| Odd numbers of Pascal's triangle | DESIGN.md of this world and of Toy: 177,147 cells match exactly | Checked by our tests, read by me |
| Three rules of the triangle halve and move; Dragon has 2 rules | `presets1991.js`, printed | Checked |
| Dimension log 3 / log 2 = 1.585 | arithmetic | Checked |
| Refused rules, surprises sifted, colours by rule, stems evened out | DESIGN.md, WORDS.md | Checked in the text, not seen |
| 21 shapes and files of 1991, origin mostly not stated | `presets1991.js`, manual | Checked |
| Peitgen, Jürgens and Saupe, chapter 6 | table of contents, in a search result | **Reported** |
| Holes of the triangle | halving towards a corner takes the triangle to one of its three halves; simple geometry | Checked |
