# Fractal Forgeries: what's going on here?

Two stories. The page shows the first with the sand, the rain and the five views, and the second while the shore is being measured. Everything below the line "Not for the page" is for us.

# Story 1: hills and rivers

## What you're looking at

The sand begins as smooth, dry dunes, and after a moment it starts to rain. Each drop runs downhill and takes a little sand with it, and where water happens to gather it runs deeper and moves more sand. A channel that is slightly deeper than its neighbours draws in their water as well, and so it grows faster than they do. After a while a few of these channels have become rivers with side valleys, and nobody has drawn a single one of them.

Two drops that start side by side on a ridge can end up in different rivers, far apart. The rivers themselves are much harder to disturb. If you run the same rain again with one drop missing, they nearly always end up in the same places, because each river is the work of many thousands of drops.

## The story behind it

In 1978 Loren Carpenter was making computer pictures of new aircraft for Boeing in Seattle. The company's publicity photographs always seemed to have a mountain in the background, so he wanted mountains too. A computer of that time had trouble with a hundred triangles, and a believable mountain needs millions. Then he found a book by Benoit Mandelbrot in a shop, read it twice from cover to cover, and within three days he had mountains on his screen. He began with a few large triangles, broke each into four, moved the corners a little, and did the same again to the small ones.

Two years later he showed a short film at a conference, a flight through mountains that existed only as numbers. The audience stood up and shouted for it to be shown again, and Lucasfilm offered him a job, where he helped to make a whole planet for the second Star Trek film.

Richard Voss, who worked with Mandelbrot at IBM, called landscapes like these forgeries. The word is a good one, because they look right without having any history of rain or rock behind them. The dunes on this page are made in a similar way. The rain is added afterwards, so their valleys do have a history, though a short one.

## Things to try

**Drop two on a ridge.** Two drops start side by side, and the gold and silver lines show how far apart they end.
[Show me]

**Leave out one drop.** The same rain falls again without one of its drops, and the page compares the rivers.
[Show me]

**Change all the rain.** Just as many drops fall, but in different places. On these smooth dunes about a third of the rivers now run somewhere else.
[Show me]

**Start with rougher sand.** Here the hills are already there before it rains, and the water has less choice about where to go.
[Show me]

**Bend the sand into a planet.** The same hills are wrapped round a ball, and a sea is added.
[Show me]

## The maths

Rough sand is a sum of many waves of different lengths, whose heights are chosen by a random number and become smaller as the waves become shorter. How quickly they become smaller decides the roughness, which is given as a fractal dimension between 2 for a smooth surface and 3. The slider here goes up to 2.5. The smooth dunes at the beginning are simpler, with only broad shapes and faint wind ripples.

For the rain, the sand is divided into 768 × 768 cells. The page keeps count of the water and the sand in every cell. Water flows towards lower cells, fast water picks up sand, slow water lets it fall, and slopes that are too steep slide.

A real landscape takes far longer, and has rock of different hardness, plants, and hills that rise while they are worn down. What you have here is closer to a sand table in a classroom, where you can see how the process works.

In the 1991 program, the hills came from waves in the same way, and it could show them as a mountain, clouds, a planet or a map. The rain, the rivers and the drops are our addition. On the planet the back is a mirror image of the front.

To read next: *The Science of Fractal Images*, edited by Heinz-Otto Peitgen and Dietmar Saupe, in which Voss and others explain how it is done.

# Story 2: the length of a shore

## What you're looking at

Imagine that water covers about a third of the sand. The line is the longest shore it would make. To measure the shore, the page walks a ruler along it from end to end and counts the steps. A long ruler cuts straight across the small bays. A shorter one has to go into them, so the same shore comes out longer. Each time you choose a shorter ruler, there are more bends for it to follow, and the length goes up again.

## The story behind it

Lewis Fry Richardson was an English scientist and a Quaker. In the First World War he had served with an ambulance unit, and later he tried to study the causes of war with numbers. He wondered whether countries with a long common border fight more often, and so he looked up how long the borders were. The books disagreed. One gave 987 kilometres for the border between Spain and Portugal, and another gave 1,214.

Richardson took maps and measured for himself with a pair of dividers. The smaller the step he set them to, the longer every winding border and coast became, and the figures never came to rest at one true length.

His results were printed in 1961, eight years after his death, and might have been overlooked. Benoit Mandelbrot came across them and wrote a short article for the journal *Science* in 1967 with the title "How Long Is the Coast of Britain?" Mandelbrot suggested that we stop asking for the length, and ask instead how quickly the length grows as the ruler gets shorter. That number tells you how winding a coast is, and it became one of the starting points of fractal geometry.

## Things to try

**Measure the shore.** The page draws the shore and walks a ruler along it.
[Show me]

**Use the shortest ruler.** The ruler is now 1/128 of the width of the sand and follows bends that the longer ones missed.
[Show me]

**Measure a rougher shore.** With rougher sand, the shore winds more, and changing the ruler makes a greater difference.
[Show me]

## The maths

There are five rulers, from 1/8 to 1/128 of the width of the sand, each half as long as the one before. If a shore with fractal dimension *D* is measured with a ruler of length *r*, the result grows roughly like *r* to the power 1 − *D*. For a smooth line *D* is 1, and the length does not change. For the west coast of Britain, Mandelbrot gave *D* as about 1.25. With that value, a ruler half as long gives a shore about 19% longer.

The increase cannot go on for ever, here or on a real coast. Our shore is traced through the cells of a grid, and nothing on it is finer than a cell.

The last step of the ruler rarely ends exactly at the end of the shore, so the lengths for the two longest rulers are only rough. If you start from the other end you may get a slightly different figure.

To read next: Mandelbrot's article in *Science*, volume 156, page 636. It is only three pages long.

---

# Not for the page

## What each "Show me" does

One change of the state each, so that one Undo brings the visitor's sand back. If the page already shows that state, the button starts it again. Where a finished landscape is needed and the visitor's sand is still dry, the opening landscape is put back with its rain finished.

| Thing to try | Exact action | What must be seen |
|---|---|---|
| Drop two on a ridge | same as the button Drop two on a ridge, on the finished opening landscape | gold and silver lines into different rivers |
| Leave out one drop | same as Leave out one drop, opening landscape | the rain again, then the line that compares the rivers |
| Change all the rain | same as Different rain, opening landscape | the rain again; gold and silver lines; about 36% |
| Start with rougher sand | Rougher sand at .6 with the opening's rain | hills, then rain |
| Bend the sand into a planet | view Planet | the ball with its sea |
| Measure the shore | Measure, ruler 1/16 | the shore line, the steps, the figure in words |
| Use the shortest ruler | Measure with ruler 5, 1/128 | the shore with short steps and a larger figure |
| Measure a rougher shore | Rougher sand at .6, rain finished, Measure with ruler 1/16 | a more winding shore |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| Channels, drops, one drop left out, different rain 36% | DESIGN.md (1,230 storms) and the referee's report, round 1: 191 of 200 moved nothing | Checked by others, read by me |
| Water also makes most channels shallower while a few win | referee's report | Read; left out of the text |
| Carpenter: Boeing 1978, mountain behind the aircraft, a hundred triangles, the book read twice, three days, triangles into four | his own words in the NOVA programme "Hunting the Hidden Dimension", transcript read | Checked |
| "moved the corners a little" | the usual method; not in the words I read | **Reported** |
| Film of 1980, audience on its feet, asked to see it again, job at Lucasfilm | extract from the book *Droidmaker*, read on kottke.org | Checked there |
| Planet for Star Trek II | NOVA transcript; manual p. 151 | Checked |
| Voss, IBM, worked closely with Mandelbrot | SIGGRAPH archive, read | Checked |
| "Random Fractal Forgeries", 1985 | earlier search results | **Reported** |
| Sum of waves, roughness; slider to 2.5; 768 cells; dunes | `model/land.js`, `best.js`, DESIGN.md, referee's report | Checked |
| 1991: waves, four views, 2 to 3 | manual p. 171 to 173 | Checked |
| Five rulers 1/8 to 1/128 | `parting.js` | Checked |
| Shore gets longer: 1.68 to 2.94 widths | referee's own ruler | Checked by the referee; not in the text |
| A rougher shore winds more: one shore 1.15, 1.24, 1.31 at H .8, .6, .4 | DESIGN.md | Checked by the builder, dry sand; after rain not checked |
| Water over about a third | WORDS.md; the code I read still said half | **Ask the builder** |
| Richardson: Quaker, Friends' Ambulance Unit 1916 to 1919, causes of war, died 30 September 1953 | MacTutor and Wikipedia, search results | **Reported** |
| 987 and 1,214 km; the question whether borders matter for war | Wikipedia "Coastline paradox", read; sources differ on which country gave which | Checked there, countries not named on purpose |
| Dividers; the length keeps growing | same | Checked there |
| Printed 1961, eight years after his death in 1953 | search results | **Reported** |
| *Science* 156, 636 to 638 (1967), title; 1.25 for the west coast | search results, abstract | **Reported** |
| 19% longer | 2 to the power 0.25 = 1.189 | Checked |
| Long rulers may give a tenth less or more from the other end | referee's report | Checked by the referee |
| Voss in *The Science of Fractal Images* | table of contents in a search result | **Reported** |
