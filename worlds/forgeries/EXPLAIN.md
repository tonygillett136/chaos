# Fractal Forgeries: what's going on here?

Two stories. The page shows the first with the sand, the rain and the four views (Sand, Planet, Mountain and Map), and the second while the shore is being measured. Everything below the line "Not for the page" is for us.

# Story 1: hills and rivers

## What you're looking at

Here rain falls on dry sand and cuts rivers into it. Each drop runs downhill and takes a little sand with it. A channel that is slightly deeper than its neighbours draws in their water as well, so it grows faster than they do. After a while a few of these channels have become rivers with side valleys.

Two drops that start side by side on a ridge can end up in different rivers, far apart. The rivers themselves are much harder to disturb. If you run the same rain again with one drop missing, they nearly always end up in the same places, because each river is the work of many thousands of drops.

## The story behind it

In 1978 Loren Carpenter was making computer pictures of new aircraft for Boeing in Seattle. The company's publicity photographs always seemed to have a mountain in the background, so he wanted mountains too. A computer of that time had trouble with a hundred triangles, and a believable mountain needs millions. Then he found a book by Benoit Mandelbrot in a shop, read it twice, and within three days had mountains on his screen. He began with a few large triangles, divided each into four smaller ones, moving the new corners a little at random, and did the same again to the small ones.

Two years later he showed a short film at a conference, a flight through mountains made by a computer. The audience stood up and shouted for it to be shown again, and Lucasfilm gave him a job. There he helped to make a whole planet for the second Star Trek film.

Richard Voss, who worked with Mandelbrot at IBM, called computer landscapes of this kind fractal forgeries. The dunes on this page are also calculated, and simulated rain then cuts the valleys.

## Things to try

**Drop two on a ridge.** Two drops start side by side, and the gold and silver lines show how far apart they end.
[Show me]

**Leave out one drop.** The rain that made the rivers falls again without one of its drops, and the page compares the new rivers with the old.
[Show me]

**Change all the rain.** Just as many drops fall, but in different places. When only a single drop is left out, the rivers nearly always stay in place. This change moves many of the smaller streams and some of the large rivers, and the page tells you what share of the streams has moved.
[Show me]

**Start with rougher sand.** The large hills stay as they are, and many smaller ones are added before it rains.
[Show me]

**Bend the sand into a planet.** The hills are wrapped round a ball, and a sea is added.
[Show me]

## The maths

The roughness is a sum of many waves of different lengths, added to the dunes. Random numbers decide the exact height of each wave, but on average the short waves are lower than the long ones. How much lower decides the roughness, which is given as a fractal dimension between 2 for a smooth surface and 3. The slider here goes up to 2.5. At the beginning there are only the broad dunes and some faint wind ripples.

For the rain, the sand is divided into 768 × 768 cells. The page keeps count of the water and the sand in every cell. Water flows towards lower cells, fast water picks up sand, slow water lets it fall, and slopes that are too steep slide.

A real landscape takes far longer, and has rock of different hardness, plants, and hills that rise while they are worn down. What you have here is closer to a sand table in a classroom, where you can see how the process works.

In CHAOS: The Software, the 1991 program by Autodesk on which this site is based, the hills came from waves in the same way, and it could show them as a mountain, clouds, a planet or a map. This page shows the mountain, the planet and the map, but not the clouds. The rain, the rivers and the drops are our addition. On our planet the back is a mirror image of the front.

To read next: *The Science of Fractal Images*, edited by Heinz-Otto Peitgen and Dietmar Saupe, in which Voss and others explain how it is done.

# Story 2: the length of a shore

## What you're looking at

The page walks a ruler along a shore and counts the steps, and a shorter ruler nearly always makes the same shore come out longer. The line on the sand shows those steps. The shore is where the edge of the water would be if water covered about a third of the sand, and if there are several shores, the page takes the longest. On the sand you do not see that water. A long ruler cuts straight across the small bays, and a shorter one has to go into them. Each time you choose a shorter ruler, there are more bends for it to follow.

## The story behind it

Lewis Fry Richardson was an English scientist and a Quaker. In the First World War he had served with an ambulance unit, and later he tried to study the causes of war with numbers. He wondered whether countries with a long common border fight more often, and so he looked up how long the borders were. The figures disagreed. For the border they share, Spain and Portugal gave two different lengths, 987 kilometres and 1,214.

Richardson took maps and measured for himself with a pair of dividers. The smaller the step he set them to, the longer every winding border and coast became, and he never reached a final figure.

His results were printed in 1961, eight years after his death, and might have been overlooked. Benoit Mandelbrot came across them and wrote a short article for the journal *Science* in 1967 with the title "How Long Is the Coast of Britain?" Mandelbrot suggested measuring how quickly the length grows as the ruler gets shorter. The answer is a number that says how winding a coast is, and this idea was one of the starting points of fractal geometry.

## Things to try

**Measure the shore.** The page finds the longest shore and walks a ruler along it. Each straight piece of the line is one step of the ruler.
[Show me]

**Use the shortest ruler.** A much shorter ruler follows bends that a long one misses, and so the shore comes out longer.
[Show me]

**Measure a rougher shore.** With the same ruler, the shore is usually longer on rougher sand.
[Show me]

## The maths

There are five rulers, from 1/8 to 1/128 of the width of the sand, each half as long as the one before. If a shore with fractal dimension *D* is measured with a ruler of length *r*, the result grows roughly like *r* to the power 1 − *D*. For a smooth line *D* is 1, and the length does not change. For the west coast of Britain, Mandelbrot gave *D* as about 1.25. With that value, a ruler half as long gives a shore about 19% longer.

The increase cannot go on for ever, here or on a real coast. Our shore is traced through the cells of a grid, and nothing on it is finer than a cell.

The last step of the ruler rarely ends exactly at the end of the shore, so the lengths for the two longest rulers are only rough. If you start from the other end you may get a slightly different figure.

To read next: Mandelbrot's article in *Science*, volume 156, page 636. It is only three pages long.

---

# Not for the page

## What each "Show me" does

One change of the state each, so that one Undo brings the visitor's sand back. If the page already shows that state, the button starts it again. Where a finished landscape is needed and the visitor's sand is still dry, the opening landscape is put back with its rain finished. Today the four rain and sand actions are one step each; views and the ruler make no Undo step. The builder advises one complete state (landscape, view, ruler) set as one step for the other four. That is not built. Waits, not timed on the present copy: repeated rain at most 8 s by design, full rain on new sand about 20 s (inferred), the bend into a ball 6.5 s.

Each story in `explain.js` also has the field `first`. It names the thing to try whose "Show me" stands at the top of the panel (`rivers`: `"first": "ridge"`, `shore`: `"first": "measure"`). It must stay in the file when the file is made again.

| Name | Thing to try | Exact action | What must be seen |
|---|---|---|---|
| `rivers.ridge` | Drop two on a ridge | same as the button Drop two on a ridge, on the finished opening landscape | gold and silver lines into different rivers |
| `rivers.less` | Leave out one drop | same as Leave out one drop, opening landscape | the rain again, then the line that compares the rivers |
| `rivers.rain` | Change all the rain | same as Different rain, opening landscape | the rain again; gold and silver lines; the page prints its own figure (36.2, 31 and 27% in different runs) |
| `rivers.rough` | Start with rougher sand | Rougher sand at .6 with the opening's rain | hills, then rain |
| `rivers.planet` | Bend the sand into a planet | view Planet | the ball with its sea |
| `shore.measure` | Measure the shore | Measure, ruler 1/16 | the shore line, the steps, the figure in words |
| `shore.short` | Use the shortest ruler | Measure with ruler 5, 1/128 | the shore with short steps and a larger figure |
| `shore.roughshore` | Measure a rougher shore | one complete state: Rougher sand at .6, rain finished, Measure with ruler 1/128 | the shore, with the figure for this ruler and for one twice as long |

## Sources

Checked: I ran it, or read it in the source named. Reported: a search result or the summary of a page said so.

| Statement | Source | State |
|---|---|---|
| Channels, drops, one drop left out, different rain 36% | DESIGN.md (1,230 storms) and the referee's report, round 1: 191 of 200 moved nothing | Checked by others, read by me |
| One drop left out, rivers stay; all the rain changed, many smaller streams and some large rivers move | builder's run on the rules of app_for3, 768 cells, first rain finished, 24 lands. One drop of 192,000 left out (one per land): no large river moved on any, of the smaller streams at most 0.1%. All rain changed: smaller streams 36 to 42% (middle about 39%), large rivers 11 to 35% (middle about 21%). Large river: drains at least 1/20 of the sand; smaller stream: between 1/400 and 1/20. From app_for3 on, the page prints the share of the smaller streams only | Checked by the builder |
| Shorter ruler, longer shore, nearly always | same run, rained sand: 288 of 288 steps, 24 lands with three rains each, two of which differ in one drop only. On dry sand, 384 cells: 359 of 360 | Checked by the builder |
| Water also makes most channels shallower while a few win | referee's report | Read; left out of the text |
| Carpenter: Boeing 1978, mountain behind the aircraft, a hundred triangles, the book read twice, three days, triangles into four | his own words in the NOVA programme "Hunting the Hidden Dimension", transcript read | Checked |
| New corners moved by chance | Fournier, Fussell and Carpenter, *Communications of the ACM* 25 (1982), p. 379, read: the midpoints of the sides get their position from a random step, and this is repeated | Checked for the published method; that the first pictures of 1978 used it exactly so is inferred |
| Film of 1980, audience on its feet, asked to see it again, job at Lucasfilm | extract from the book *Droidmaker*, read on kottke.org | Checked there |
| Planet for Star Trek II | NOVA transcript; manual p. 151 | Checked |
| Voss, IBM, worked closely with Mandelbrot | SIGGRAPH archive, read | Checked |
| "Random Fractal Forgeries", 1985 | earlier search results | **Reported** |
| Rougher sand: large hills stay, many smaller ones added | builder's run on the next copy (dunes .035 at every setting; large shapes agree to 1.000 at .6). In the older app/ the dunes sink, so this text needs the next copy | Checked by the builder, code read by me |
| Sum of waves, roughness; slider to 2.5; 768 cells; dunes | `model/land.js`, `best.js`, DESIGN.md, referee's report | Checked |
| 1991: waves, four views, 2 to 3 | manual p. 171 to 173 | Checked |
| Five rulers 1/8 to 1/128 | `parting.js` | Checked |
| Shore gets longer: 1.68 to 2.94 widths | referee's own ruler | Checked by the referee; not in the text |
| With the same ruler, the shore is usually longer on rougher sand | builder's count in the browser, 50 lands at the button's roughness, end of the rain, rulers 1/64 and 1/128: true in 96 of 100 comparisons. The older sentence, that a shorter ruler makes a greater difference there, rested on four lands and was true on only 13 of the 50, so it is gone | Checked by the builder |
| Water over about a third | builder: 35% of the cells lie below one level sea, in the copy to be installed | Checked by the builder in code |
| Richardson: Quaker, Friends' Ambulance Unit 1916 to 1919, causes of war, died 30 September 1953 | MacTutor and Wikipedia, search results | **Reported** |
| 987 and 1,214 km, one from each country (several secondary sources agree, but not on which country gave which); the question whether borders matter for war | Wikipedia "Coastline paradox", read; sources differ on which country gave which | Checked there, countries not named on purpose |
| Dividers; the length keeps growing | same | Checked there |
| Printed 1961, eight years after his death in 1953 | search results | **Reported** |
| *Science* 156, 636 to 638 (1967), title; 1.25 for the west coast | search results, abstract | **Reported** |
| 19% longer | 2 to the power 0.25 = 1.189 | Checked |
| Long rulers may give a tenth less or more from the other end | referee's report | Checked by the referee |
| Voss in *The Science of Fractal Images* | table of contents in a search result | **Reported** |
