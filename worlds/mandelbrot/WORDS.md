# The Mandelbrot Sets: old words and new words

Old words are quoted exactly from the version being prepared on 31 December. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **zoom**, **edge**, **small copy** (always "almost", never "exact"), **iterations**, **Julia set**, **c**, **0**. Not used: nought, rule for c, pinch, hair, steps, chip's numbers.
{click} is "click" with a mouse and "tap" on a touch screen, and {Click} is the same with a capital.

## For the next set

Not on the page yet. These lines replace the present ones when that set is installed.

| Where | Present words | New words |
|---|---|---|
| The show, .6 s (stands until the zoom is well under way) | This black shape is the Mandelbrot set. | This is the Mandelbrot set. However far you zoom in, its edge never becomes smooth. |
| The show, 9 s | However far you zoom in, its edge shows more detail. | Delete: the line before it says it. |
| The show, close to one spot on the edge, while the view moves towards the hole (decided by the lead) | (none) | This is one spot on its edge, seen very close up. The hole ahead is a tiny copy of the whole shape. |
| The show, 3 s after the view has come to rest on the copy | This is almost the same shape again, ${n} times smaller. | The copy is ${n} times smaller than the whole shape. |
| The show, second zoom, 1.4 s | The edge of this small copy has endless detail too. | Delete. |
| The show, third zoom, 24.5 s | This small copy is ${n} times smaller than the whole set. | This copy is ${n} times smaller than the shape at the beginning. |
| Button at the foot | Two Julia sets | Compare two shapes (on narrow screens, if the row is too wide: Compare two; spoken in full) |
| Two Julia sets, first caption (stands for about 7 s) | The number c is changed slightly for one of these two Julia sets. | Every number c makes a shape called a Julia set. For one of these two, c is changed slightly. |
| The same, values .05 or more apart | The number c is changed for one of these two Julia sets. | Every number c makes a shape called a Julia set. For one of these two, c is changed. |
| Under More, note at the fields for c | (none) | Each point of the picture stands for a number, c. Its two parts say how far across and how far up the point lies on the map of the whole set. |
| Under More, note at the button Show its Julia set | (none) | The Julia set of this point is the shape that the same rule makes when c stays fixed and the starting point changes. |
| Labels of the two sets | −0.7370, 0.1090 | c = −0.7370, 0.1090 |
| Two Julia sets, one ball has gone | One ball stays near its set, and the other has flown away. | One ball stays nearby, and the other has flown away. |
| The show, second zoom, 20.5 s | Zooming in on the copy brings up another small copy. | This small copy has small copies of its own, and here is one. |
| Picture shown, some points still being counted; stays until the count is done | (none) | The page is still counting, and some of the black may disappear. |
| Count stopped because it would take too long | (none) | Counting further would take too long here. About ${n}% of the picture is undecided and is shown in black. (Whole numbers. Under 1: only "Less than 1% of the picture is undecided and is shown in black." All of it: "Counting further would take too long here. The whole picture is undecided and is shown in black."; in app_man3 still without the first sentence.) |
| Note on the count, while part of the picture is undecided | The page tries at most ${n} iterations for each point. | Leave out, because it is not true there. |
| Note on the count, limit chosen by the page, up to 50,000 | The page tries at most ${n} iterations for each point. | The page tries ${n} iterations for each point, and up to ${8n} where that is not enough. |
| Note on the count, limit chosen by the page, above 50,000 | The page tries at most ${n} iterations for each point. | unchanged (app_man3 has it without "at most") |
| Note on the count, number typed by the visitor | The page tries at most ${n} iterations for each point. | unchanged |
| Zoomed into the black with the wheel, all black | There is only black here. Try a place nearer the edge. | There is only black here. Zoom out and try a place nearer the edge. |
| The wheel stops while an edge is still in the picture, because further in there is only black (decided by the lead, 1 January) | (none) | There is only black further in. Point at the edge and zoom in there instead. |
| The same, with two fingers on a touch screen | (none) | There is only black further in. Zoom in at the edge instead. |
| The wheel or two fingers stop because all that lies further in is black, but some of it only because its count ended (decided by the lead, 1 January) | (none) | Some of this black may not belong to the set. Zoom out and try a place nearer the edge. |
| Any of the lines about "only black", while points are still being counted or are undecided | (same) | Do not show it. |

## For a later set: undecided places as grey sand

The next set shows undecided places in black. These lines replace the two about black when the grey sand goes in.

| Where | Present words | New words |
|---|---|---|
| Undecided places are shown as dark grey sand, and the page is still counting them | (none) | The grey sand is undecided, because the page is still counting. |
| The page has stopped counting, and some places are still grey; same box | (none) | The grey sand is undecided, because counting further would take too long here. (If some of it is grey for the other reason, that the calculation could follow it no further: The grey sand is undecided, because the page cannot count any further here.) |
| The same box, if every grey place was counted up to the limit | (none) | The grey sand is still undecided after ${n} iterations. |

## The opening (`world.js`, WORDS)

| When | Old words | New words |
|---|---|---|
| .6 s | This black shape is the Mandelbrot set. | unchanged |
| 9 s | Its edge never runs out. | However far you zoom in, its edge shows more detail. |
| 32 s | The same shape again, ${n} times smaller. | Replaced, see the table at the top: The copy is ${n} times smaller than the whole shape. |
| Second fall, 1.4 s | Its edge is just as deep. | The edge of this small copy has endless detail too. |
| Second fall, 20.5 s | And again. | Zooming in on the copy brings up another small copy. |
| Third fall, 24.5 s | And again, ${n} times smaller than the first. | This small copy is ${n} times smaller than the whole set. |
| The show is over | Your turn. Press anywhere. | Your turn. {Click} anywhere to zoom in near that place. |
| Back at the top | Press anywhere. | {Click} anywhere to zoom in near that place. |
| At a small copy after the visitor's own press | Here it is again. | Here is another small copy of the whole shape. |

## The journey (planned)

| When | Old words | New words |
|---|---|---|
| It begins | Down into the map. | The view zooms in on one point. |
| It comes out | This is not the shape you left. | This is the Julia set of the point where the view zoomed in. |
| Button | Down here, up elsewhere | Zoom in to a Julia set |
| Under More | Here the map and this point's own Julia set look more and more alike, the closer you look. | As you zoom in here, the Mandelbrot set and the Julia set of this point look more and more alike. |

## Two Julia sets

| When | Old words | New words |
|---|---|---|
| Both the same | Two rules, the same so far. | The number c is changed slightly for one of these two Julia sets. (Stands for the first 4.5 s. If the values are .05 or more apart: The number c is changed for one of these two Julia sets.) |
| One changes | Now one of them changes, by a hair. | Delete: the line before it stays. |
| in and out, the balls still there | One holds. One is dust. | One Julia set stays in one piece, and the other has broken up into dust. |
| in and out, one ball has gone | One ball stays. One could not. | One ball stays near its set, and the other has flown away. |
| both in | Both hold. | Both Julia sets stay in one piece. |
| both out | Both are dust. | Both Julia sets have broken up into dust. |
| one or both undecided | Neither is decided. | The count gives no clear answer for at least one of these two values of c. |
| Button | Almost the same / Back | Two Julia sets / Stop comparing |

## One Julia set

| When | Old words | New words |
|---|---|---|
| Opened | Press to drop the ball. It follows the rule. | This is a Julia set. {Click} to drop a ball, and watch where the rule sends it. |
| As close as it goes | This is as close as this chip’s numbers can show a Julia set. | This is as far as you can zoom into a Julia set here. |
| Typed closer than that | That is closer than this chip’s numbers can show a Julia set. | You cannot zoom that far into a Julia set here. |

## Replies

| When | Old words | New words |
|---|---|---|
| A press has to wait for its picture, at once | (none) | Drawing the next picture. |
| A new picture takes longer than 1.5 s (typed place, link, more iterations) | (none) | Calculating the new picture, which can take several seconds. |
| Limit reached | This is as deep as this chip’s numbers can be trusted. Up goes back. | This is as far as you can zoom in here. Press Zoom out to go back. |
| Typed deeper than that | That is deeper than this chip’s numbers can be trusted. | You cannot zoom in that far here. |
| Link deeper than that | That link goes deeper than this chip’s numbers can be trusted. | This link leads to a place that is too deep to show here. |
| Pressed inside the black | It is black all the way down here. Try nearer the edge. | There is only black here. Try a place nearer the edge. |
| Centre out of range | That place is out of range. | Please type a number from −4 to 4. |
| Width out of range | (same) | Please type a number up to 8. |
| A press finds no way in, above the limit | (none) | No place to zoom in was found here. Try nearer the edge. |
| Edge not found | No edge was found near it. | No edge was found near this point. |
| Edge found | The brass ball is ${d} away, and it is on the other side. | The gold marker is now just across the edge from your point. |
| The same, under More | (none) | The two markers are ${d} apart. For comparison, the whole Mandelbrot set is about 2.5 wide. |
| Sound fails | This browser has no sound to give. | The sound could not start in this browser. |
| 1991 picture without the 1991 screen | That one needs the 1991 screen, which is not open here. | This picture needs the 1991 screen, which is not available here. |
| Saved | Kept. Press it to come back here. | Saved to the list. Press its picture to come back here. |
| Not saved | That could not be kept. | This could not be saved. |
| No longer there | That one is no longer kept. | This place is no longer in the list. |

## The panel under More (`bench.js`)

| Where | Old words | New words |
|---|---|---|
| Group | Pictures of 1991 | Pictures from 1991 |
| Button | All ${n} / Fewer | Show all ${n} / Show fewer |
| Tooltip | ${name}, on the 1991 screen | ${name} (opens on the 1991 screen) |
| Group | This place / This Julia set | This place / This Julia set |
| Fields | across, up | real part, imaginary part |
| Field | width of the view | width of the view |
| Field | steps | iterations |
| Note, whole view | The whole set. | The picture is not magnified. |
| Note, closer | ${n} times closer. | Magnified ${n} times. |
| Note | ${n} steps at most. | The page tries at most ${n} iterations for each point. |
| Note, one Julia set, the full count was given up | (none) | This picture uses ${n} iterations, because more would take too long on this device. |
| Last sentence of the note on the count, in all its forms, also over one Julia set | (none) | Where the picture is black, the values have not run away so far. |
| Typed number of iterations out of range | (none) | Please type a number from 10 to 200,000. |
| Group | One rule, c | One value of c |
| Fields | c, across / c, up | c, real part / c, imaginary part |
| Button | Place c by hand | Choose c on the picture |
| Its tooltip | Then press the sand | Then {click} a place on the picture |
| Button | Its Julia set | Show its Julia set |
| Button | Find the edge | Find an edge |
| Field | a nudge of | size of the change |
| Button | Set beside set | Compare two Julia sets |
| Group | Time | Speed |
| Button | From the start | Restart |
| Button | Step | One step |
| Speeds | Usual speed, Half speed, Quarter speed, Twice as fast | Normal speed, Half speed, Quarter speed, Twice the normal speed |
| Group | Yours | Save and share |
| Buttons | Copy a link, Copied, Copy failed, Keep this | Copy link, Copied, Copying failed, Save to list |
| Under a saved picture | Save (spoken: Save this picture) | Save picture |
| Saved picture, spoken | Back to this place | Go back to this place |
| Foot, on the map | Up | Zoom out |
| Foot, while one Julia set is open | Up | Go back |
| Foot | Pause / Go on | Pause / Play |

### What becomes of 0: `fate()` and the pi count

Each is a whole sentence. The old word "Nought" and the prefix "The orbit of nought:" go. The spoken text is the same sentence.

| Case | Old words | New words |
|---|---|---|
| in, nothing more known | Nought stays: in the set. | Starting from 0, the values never run away. This c belongs to the Mandelbrot set. |
| in, period N | Nought stays: in the set, period ${N}. | Starting from 0, the values settle into a cycle of ${N}. This c belongs to the Mandelbrot set. (N is 1: "settle on one value".) |
| in, lands on a cycle | Nought stays: in the set. It is not periodic: it lands on a cycle of ${N} after ${M} steps. | Starting from 0, the values reach an exact cycle of ${N} after ${M} iterations. This c belongs to the Mandelbrot set. (N is 1: "reach one fixed value after ${M} iterations".) |
| out | Nought leaves after ${M} steps. | Starting from 0, the values run away after ${M} iterations. This c is outside the Mandelbrot set. |
| undecided | Nought not decided in 20,000 steps. | After 20,000 iterations it is still not clear whether this c belongs to the Mandelbrot set. |
| pi, counting | Nought has taken ${n} steps, and is still here. | Starting from 0, the values have not run away after ${n} iterations. |
| pi, done | Nought leaves after ${n} steps. ${n} × ${e} = ${p}. Nearer the pinch, this comes closer and closer to pi. | Starting from 0, the values run away after ${n} iterations. ${n} × ${e} = ${p}. If c moves straight towards −0.75, this product approaches pi. |
| "Show me" at "Find pi", caption while the count runs | (none) | Counting iterations: ${n} |
| The same, first count done, for 5 seconds (no full stop after the number) | (none) | This point is 0.001 above the neck. Its values run away after 3,143 iterations: 3,143 × 0.001 = 3.143 |
| The same, second count done, until the visitor does something (no full stop) | (none) | Ten times closer, the values run away after 31,417 iterations: 31,417 × 0.0001 = 3.1417 |

## Hidden texts

| Where | Old words | New words |
|---|---|---|
| 1991 screen | Esc: back | Esc or click: go back |
| Three messages without WebGPU | (in `borrowed.js`) | See the shared list. |

## Settled with the builder
1. "Two Julia sets" is not called "Try a tiny change", because it opens a fixed comparison and does not repeat what the visitor did.
2. The line about the ball that has flown away comes only after one ball has really gone.
3. On the journey, what appears on the way out is the whole Julia set of the point where the view zoomed in.
4. For a c exactly on the edge of the main body, only this is used: "Starting from 0, the values never run away. This c belongs to the Mandelbrot set."
5. For one iteration: "1 iteration".
