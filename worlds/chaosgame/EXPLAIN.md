# The Chaos Game: what's going on here?

Two stories. The page shows the first with the fern and with the visitor's own plant, and the second with any other shape. Everything below the line "Not for the page" is for us.

# Story 1: the fern

## What you're looking at

This fern is made with only four rules. Each rule says how to shrink, turn and move the whole plant so that it covers one part of itself. One rule makes the stem, two make the lowest leaves on the left and right, and the fourth takes the whole plant to a slightly smaller plant a little higher up. That is why every leaf looks like the fern it grows on, and why the whole plant changes when you pull a single leaf.

The chaos game is a way to draw the fern with one grain of sand. Dice choose one of the four rules, the grain jumps to where that rule sends it, and the dice are thrown again. For a while the sand looks like a mess. After some five hundred jumps you can guess that a fern is coming, and after twenty thousand it is plain to see. It makes no difference where the grain starts, because every rule shrinks distances, and after about thirty jumps nothing is left of the starting place.

## The story behind it

Michael Barnsley, a British mathematician, worked on this at the Georgia Institute of Technology in the 1980s. He wanted to go the other way: to begin with a picture from nature and find the rules that draw it. His answer was to cover the picture with smaller copies of itself, as if making a collage. If the copies cover it well, then the rules that made those copies will draw something very close to the picture.

For a fern called black spleenwort, four copies were enough. Each takes six numbers to describe, so a whole plant fitted into twenty-four numbers, and Barnsley saw a way to store photographs in very little space. With Alan Sloan he founded a company in 1987, and its method was used for pictures in Microsoft's Encarta, an encyclopedia sold on compact disc. If you ever looked something up there, you may have seen a photograph that was put together from shrunken copies of its own parts, as this fern is.

## Things to try

**Let one grain draw the fern.** The sand is cleared away and a single grain starts to jump. At first you can watch the dice choose the rule for each jump.
[Show me]

**Throw the sand somewhere else.** A new handful falls well away from the plant and still forms the same fern.
[Show me]

**Zoom into a leaf.** The leaf fills the view, and it has leaves of its own that you can zoom into next.
[Show me]

**Switch off the rule for one side.** The fern keeps its stem and grows leaves on the other side only.
[Show me]

## The maths

Each rule takes a point (*x*, *y*) to a new one:

*x*′ = *ax* + *by* + *e*
*y*′ = *cx* + *dy* + *f*

Six numbers describe a rule, and a seventh, its share, says how often the dice choose it. The shares decide how the sand is spread, but the finished shape stays the same as long as no share is 0. John Hutchinson proved in 1981 that rules which shrink all distances have exactly one shape that is made up of its own copies in this way.

Our fern has numbers of its own, which we fitted to a leaf we drew ourselves. In the four shares, the rule for the rest of the plant gets about 78 throws in 100, the two leaves about 10 and 11, and the stem about 1. Barnsley's own twenty-four numbers belong to the shape called Fern under More, which came with the 1991 program.

When the show or a pull moves the plant, all the sand moves at once, because the page works out each grain's place directly from its list of rules. Only in the game does a single grain jump from place to place as the dice fall. The height of the leaves above the ground, the swaying and the colours are ours, because the mathematics itself makes a flat fern. The page also spreads the sand on the stem evenly.

To read next: Michael Barnsley's *Fractals Everywhere*.

# Story 2: other shapes

## What you're looking at

The sand now follows a different set of rules, and so it forms a different shape. Nothing else about the game has changed. Each rule still shrinks the whole shape on to one of its parts, and a grain that jumps by those rules will end up drawing it.

The simplest one to understand is the triangle called Sierpinski, which has three rules. Each of them moves the grain half of the way towards one corner. A jump that starts inside the triangle can therefore never end in the large hole in the middle. After one more jump the middles of the three smaller triangles are out of reach as well, and every further jump rules out a set of still smaller holes.

## The story behind it

The Polish mathematician Wacław Sierpiński described this triangle in 1915. He was interested in it as a very strange curve, one that branches at every point. Stonemasons in Rome had been making the same pattern for centuries by then. Two researchers from the city, Laura Tedeschini Lalli and Elisa Conversano, looked at the floors of its churches and found triangles set inside triangles, repeated at least three times over, in pavements that go back to the eleventh century.

The triangle also turns up in arithmetic. Write out Pascal's triangle, in which every number is the sum of the two above it, and colour only the odd numbers. The more rows you write, the more the coloured numbers look like the sand in front of you.

## Things to try

**Start with the triangle.** The sand forms Sierpiński's triangle from its three rules.
[Show me]

**Play the game on the triangle.** One grain jumps half-way to a corner each time. After the first few jumps, the holes stay empty.
[Show me]

**Look at a dragon.** This curled shape from the 1991 program has only two rules.
[Show me]

**Make a new shape.** The page picks new rules at random. Every press gives a different shape.
[Show me]

## The maths

For the triangle, the three rules halve both coordinates and then add a different amount for each corner. The triangle is made of three copies of itself, each half as large. Its fractal dimension is therefore log 3 / log 2, about 1.585, which is more than a line and less than a filled area.

The page cannot make a shape from every set of rules. If the rules stretch more than they shrink, the grain wanders off, and the page tells you that no shape would form. When you ask for a new shape, the page throws away sets that would give a poor picture, such as a line or scattered dust.

The 1991 program came with 21 shapes and more in files, and you will find them under More with their old names and views. Its records do not say who found the numbers for most of them. The 1991 screen shows the same shapes in the old colours. Shapes without a stem are coloured by rule, so each colour marks the part of the shape that one rule makes.

To read next: Peitgen, Jürgens and Saupe, *Chaos and Fractals*, whose sixth chapter is about the chaos game.

---

# Not for the page

## What each "Show me" does

One change of the state each, so that one Undo brings the visitor's shape back. If the page already shows that state, the button starts it again. The game is not part of the state, but Undo ends it: set the shape in one step, then start the game. The builder tried this without a browser for the fern actions. Open point: before anything has been changed, Undo has nothing to undo and does not end the game; it should. The buttons are not built.

| Thing to try | Exact action | What must be seen |
|---|---|---|
| Let one grain draw the fern | `rule` to FERN, then Start game; one Undo for both | bare ground, one grain, the dice, a fern after some time |
| Throw the sand somewhere else | on our fern: one throw at the show's second place (`SECOND.from` in `show.js`) | sand falls beside the plant and becomes the same plant |
| Zoom into a leaf | our fern, then the view set to its left lowest leaf, as a click on it does | the leaf fills the view |
| Switch off the rule for one side | our fern with rule 4 (the right leaf) switched off | stem and left leaves only |
| Start with the triangle | shape Sierpinski | the triangle |
| Play the game on the triangle | shape Sierpinski, then Start game; one Undo for both | one grain, the triangle after some time |
| Look at a dragon | shape Dragon | the dragon |
| Make a new shape | the same as Surprise me | another shape each time |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| Four rules and what each makes; our own numbers; shares .793, .099, .108, .012, which the dice divide by their sum: 78.3, 9.8, 10.7 and 1.2 in 100 | `model/presets.js`, printed | Checked |
| "Left" and "right" for rules 3 and 4 | `model/doors.js` names them in this order | Checked by the builder: 20,000 grains projected to the screen, fern at rest |
| Guess at about 500 jumps, plain at 20,000 | referee report, round 2 | Checked by the referee, read by me |
| Start forgotten in about 30 jumps | own run of 2,001 pairs of starts: half within a thousandth of the height after 16 jumps, 95 in 100 after 27 | Checked |
| Barnsley at Georgia Tech in the 1980s with Sloan; company 1987 | Wikipedia "Fractal compression", read | Checked there, secondary source |
| The collage idea and its theorem | search results (Barnsley and Sloan paper, cut-the-knot) | **Reported** |
| Black spleenwort, four maps, six numbers each | Wikipedia "Barnsley fern", summary; the 24 numbers are in `presets1991.js` | **Reported** for the plant, Checked for the numbers |
| Method used in Encarta | Wikipedia "Fractal compression", read; EDUCAUSE article of 1999 in a search result | **Reported** |
| Hutchinson 1981, one shape only | *Indiana Univ. Math. J.* 30, 713 to 747; the theorem as quoted in search results | **Reported** |
| Sierpinski 1915, a curve of which every point is a branch point | title of his note, in a search result | **Reported** |
| Church floors in Rome, eleventh century, at least three levels | abstract by Tedeschini Lalli and Conversano, 2011, in a search result | **Reported** |
| Odd numbers of Pascal's triangle | DESIGN.md of this world and of Toy: 177,147 cells match exactly | Checked by our tests, read by me |
| Three rules of the triangle halve and move; Dragon has 2 rules | `presets1991.js`, printed | Checked |
| Dimension log 3 / log 2 = 1.585 | arithmetic | Checked |
| Refused rules, surprises sifted, colours by rule, stems evened out | DESIGN.md, WORDS.md | Checked in the text, not seen |
| 21 shapes and files of 1991, origin mostly not stated | `presets1991.js`, manual | Checked |
| Peitgen, Jürgens and Saupe, chapter 6 | table of contents, in a search result | **Reported** |
| Holes of the triangle | halving towards a corner takes the triangle to one of its three halves; simple geometry | Checked |
