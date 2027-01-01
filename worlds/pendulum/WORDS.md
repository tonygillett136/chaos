# Magnets and a pendulum: old words and new words

Old words are quoted exactly from `app/`. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **weight** (the thing that hangs and swings), **magnet**, by its colour ("the gold magnet"), **map** (the coloured picture), **edge** (where two colours meet), **friction**, **grain** (one grain of sand on the map). Not used: hill, bob (except on the 1991 screen), nudge, stamp, held, hair, aim as a noun.
{click} is "click" with a mouse and "tap" on a touch screen, and {Click} is the same with a capital.

## For the set after the board

Not on the page yet. These lines replace the present ones when that set is installed.

| Where | Present words | New words |
|---|---|---|
| Button, after the first zoom (about 50 times) | (none) | Zoom in further |
| End of the second zoom (about 1,000 times), if the stripes are nearly straight there | From here on there is less detail. | Seen this close, the stripes are almost straight. |
| End of the second zoom, all other cases | From here on there is less detail. | unchanged |
| The offer after it, if friction is not yet low | With less friction, you may be able to zoom in further. | With less friction, you may find more detail. |
| Button, while the whole map is shown | Show my starts only | Hide the map (where the button is called Show map on narrow screens: Hide map) |
| Caption after it, if the visitor has let a weight go | (none) | Only the places where you let a weight go are still coloured. |
| Radio | Show: my starts, whole map, nothing | Show: my starting points, whole map, nothing |
| "Try a tiny change" pressed, second weight at most 10 grains away | The weight starts about ${n} grains away, at the closest place we found that ends differently. | unchanged |
| The same, more than 10 grains away | (same) | We found no tiny change here that leads to another magnet, so the second weight starts about ${n} grains away. |
| Explanation page, button beside the "Show me" just pressed | (none) | Undo (spoken: Undo Show me) |
| Beside it, the first time only, if the visitor had changed something | (none) | Undo brings back what you had before. |
| Map coloured by time (both places) | Pale places stop sooner. Dark places take longer. | The darker the colour, the longer a weight that starts there takes to stop. |
| Button, first zoom | Zoom in to the edge | Zoom in where colours meet |
| No good place found | We found no edge that still shows detail when magnified. Try less friction. | We found no edge between colours that still shows detail when magnified. Try less friction. |
| Button, second offer after "Try a tiny change" | Again, slightly to one side / Again, one grain away / Again, a few grains away / Again, further away | Start slightly to one side / Start one grain away / Start a few grains away / Start further away |
| Deepest zoom | The map cannot be magnified any further. You can still type a more exact starting point. | The map cannot be magnified any further. |
| Pair let go | Two weights start together, less than one grain apart. / one grain apart. / about ${n} grains apart. | Two weights start less than one grain apart. / Two weights start one grain apart. / Two weights start about ${n} grains apart. |
| For screen readers only: two weights let go separately stop within a moment of each other, at different magnets | The weight stopped at the ${a} magnet. The weight stopped at the ${b} magnet. | One weight stopped at the ${a} magnet, and the other at the ${b} one. |
| The same, both at one magnet | (two single sentences) | Both weights stopped at the ${a} magnet. |
| The same, one at a magnet and one at none | (two single sentences) | One weight stopped at the ${a} magnet, and the other did not stop at any magnet. |
| The same, neither at a magnet | (two single sentences) | Neither of the two weights stopped at a magnet. |
| The same, one at a magnet, the other watched to the limit | (two single sentences) | One weight stopped at the ${a} magnet, and the other was still moving when we stopped watching. |
| The same, one stopped at no magnet, the other watched to the limit | (two single sentences) | One weight stopped, but not at a magnet, and the other was still moving when we stopped watching. |
| The same, both watched to the limit | (two single sentences) | Both weights were still moving when we stopped watching. |
| The same, if one of the two sentences says "again" or "This time" | (two single sentences) | unchanged: two sentences |
| Explanation page, title in "Things to try" | Zoom in to the edge. | Zoom in where colours meet. |

Measured by the builder at 390 px, where the row holds 366 px: "Zoom in where colours meet" and "Hide map" take 336 px together. At 360 px the row holds just 336 px, so neither may grow. "Try a tiny change" and "Start slightly to one side" take 355 px.

The button "Try a tiny change" keeps its name, which it shares with other worlds.

## The show (`show/words.js`)

| When | Old words | New words |
|---|---|---|
| The weight swings | Where will it stop? | Which magnet will the weight stop at? |
| A second start | Again. Almost. | The weight starts again from almost the same place. |
| The map appears | Let go here, and this colour is where it stops. | The colours form a map. Each one shows which magnet a weight stops at if it starts there. |
| The middle | Three colours meet here. | All three colours meet at this point. |
| The next start | One grain to the side. | This weight starts one grain of sand to the side. |
| Invitation | Your turn. | Your turn. {Click} anywhere to let a weight go. |
| Less friction | Less friction. Finer pattern. | With less friction, the pattern becomes finer. |
| `four` | A fourth hill. / Again. Almost. | There is a fourth magnet. / The weight starts again from almost the same place. |
| `unequal` | One hill pulls harder. / Almost the same place. | One magnet pulls harder than the others. / This weight starts in almost the same place. |
| `two` | Two hills, nearly even. / One grain along. | There are two magnets, almost equally strong. / This weight starts one grain to the side. |
| `pusher` | The middle one pushes. / One grain away. | The magnet in the middle pushes the weight away. / This weight starts one grain to the side. |
| `slippery` | Less friction. It takes its time. / The same path, for a while. | With less friction, the weight swings for longer. / For a while, both weights follow almost the same path. |
| `six` | Six hills now. / The next grain along. | There are six magnets. / This weight starts one grain to the side. |
| `cluster` | Three hills, close together. / Again, one grain over. | Three magnets stand close together. / This weight starts one grain to the side. |
| `row` | Five in a row. / Nearly the same start. | Five magnets stand in a row. / This weight starts in almost the same place. |
| `pushpull` | Two pull. Two push. / One grain between them. | Two of these magnets pull, and two push. / The two weights start one grain apart. |
| `thick` | More friction. A calmer map. / Even here, there is an edge. | With more friction, the map is simpler. / Two weights that start on either side of an edge still end apart. |
| Zoom ends | ${n} times closer. | Magnified ${n} times. |
| The same, very deep | This whole view would fit across one grain of the map about ${n} times. | This whole view would fit about ${n} times across a single grain of the full map. |
| Spoken | The demonstration is playing. Your own sand is kept. | The demonstration is playing. Your own layout is saved. |
| Spoken | Your sand is back as you left it. | Your own layout is back as you left it. |
| Spoken | The demonstration has stopped. This layout is yours now. Undo brings the last one back. | The demonstration has stopped. You can change this layout now. Undo brings back the one before. |
| Spoken | Stopped, ${n} times closer. | Stopped, magnified ${n} times. |
| Spoken | Settled on hill ${n}. | The weight stopped at magnet ${n}. |

### How the examples were chosen (CHOSEN)

| Old words | New words |
|---|---|
| These two starts were chosen, not found by luck. They are one grain apart, picked by a search because they stay together for a while and then part. Most neighbouring grains end on the same hill. | We did not find these two starting points by luck. A search picked them, one grain apart, because the two weights stay together for a while and then separate. Most neighbouring grains lead to the same magnet. |
| The crossing is the exact middle of the ring. These two starts were chosen because the endings differ there. | The colours meet at the exact middle of the ring of magnets. We chose these two starting points because they lead to different magnets. |
| These two starts were chosen. They are neighbouring grains, let go at the same moment, and were picked because they part and stop on different hills. | We chose these two starting points. The points are neighbouring grains, and the weights are let go at the same moment but stop at different magnets. |
| This place was chosen. A search kept it because all three colours are still there at every tenfold step on the way in. | A search chose this place, because all three colours are still there each time the view is magnified another ten times. |
| These two starts were chosen. We tried ${n} pairs of neighbouring grains in this layout; ${k} ended on different hills. This pair was kept because it stays together for ${s} seconds before it parts. The bobs after it are random starts, kept if they settle soon and on different hills. | We tried ${n} pairs of neighbouring grains in this layout, and ${k} of them led to different magnets. We kept this pair because the weights stay together for ${s} seconds before they separate. The weights that follow start at random places. We kept those that stop soon and at different magnets. |

## After a weight stops (`ui/lines.js`)

${colour} is the name of the magnet: gold, red, blue and so on.

| Case | Old words | New words |
|---|---|---|
| Stopped at a magnet | ${Colour}. | The weight stopped at the ${colour} magnet. |
| At none | The weight stopped on no hill. | The weight did not stop at any magnet. |
| Too long | Still moving when we stopped watching. | The weight was still moving when we stopped watching. |
| The same again | ${Colour} again. / No hill again. | The weight stopped at the ${colour} magnet again. / Again, the weight did not stop at any magnet. |
| Another one | ${Colour} this time. | This time the weight stopped at the ${colour} magnet. |
| Another one, start moved | ${Colour}, not ${other}. | The weight stopped at the ${colour} magnet, not the ${other} one. |
| Spoken | Settled on ${colour}. | The weight stopped at the ${colour} magnet. |
| Visitor guesses | You said ${colour}. | Your guess is the ${colour} magnet. |
| Guess right | ${Colour}, as you said. | You were right. The weight stopped at the ${colour} magnet. |
| Guess wrong | ${Colour}. You said ${guess}. | The weight stopped at the ${colour} magnet. Your guess was ${guess}. |
| Guess, none | The weight stopped on no hill. You said ${guess}. | The weight did not stop at any magnet. Your guess was ${guess}. |
| Guess, still moving | Still moving when we stopped watching. You said ${guess}. | The weight was still moving when we stopped watching. Your guess was ${guess}. |
| Guess too late | It has already stopped. | The weight has already stopped. |
| Time | ${Colour}, after ${t} s. The one before took ${u} s. | The weight stopped at the ${colour} magnet after ${t} seconds. The one before took ${u} seconds. |
| Time, none | No hill, after ${t} s. | The weight stopped after ${t} seconds, but not at a magnet. |
| Time of a pair | It took ${t} s. / They took ${t} s and ${u} s. | The weight took ${t} seconds. / The two weights took ${t} and ${u} seconds. |
| Pushed off later | Moved off. It now lies on ${colour} / no hill. | The weight moved away and stopped at the ${colour} magnet. / The weight moved away and did not stop at any magnet. |
| Pushed off, still moving | Moved off, and still moving when we stopped watching. | The weight moved away and was still moving when we stopped watching. |

## Trying again nearby

| When | Old words | New words |
|---|---|---|
| Button | Almost the same | Try a tiny change |
| Button, second offer | A hair over / One grain over / A few grains over / A fair way over | Again, slightly to one side / Again, one grain away / Again, a few grains away / Again, further away |
| Pair let go | Two this time, a hair apart. / one grain apart. / about ${n} grains apart. | Two weights start together, less than one grain apart. / one grain apart. / about ${n} grains apart. |
| Pair let go together, at different magnets | (a sentence about the distance and one about "the weight") | The first weight stopped at the ${a} magnet. The second started ${distance} and stopped at the ${b} one. |
| Pair let go together, both at the same magnet | (a sentence about the distance and one about "the weight") | The first weight stopped at the ${a} magnet. The second started ${distance} and stopped at the same one. |
| Pair let go together, the second at no magnet | (a sentence about the distance and one about "the weight") | The first weight stopped at the ${a} magnet. The second started ${distance} and did not stop at a magnet. |
| Pair let go together, the first at no magnet | (a sentence about the distance and one about "the weight") | The first weight did not stop at a magnet. The second started ${distance} and stopped at the ${b} magnet. |
| Pair let go together, both at no magnet | (a sentence about the distance and one about "the weight") | The second weight started ${distance}. Neither weight stopped at a magnet. |
| Pair let go together, the second still moving | (a sentence about the distance and one about "the weight") | The first weight stopped at the ${a} magnet. The second was still moving when we stopped watching. |
| Pair let go together, the first still moving | (a sentence about the distance and one about "the weight") | The second weight stopped at the ${b} magnet. The first was still moving when we stopped watching. |
| Pair let go together, both still moving | (as above) | Both weights were still moving when we stopped watching. |
| Pair let go together, the first at no magnet, the second still moving | (as above) | The first weight did not stop at a magnet. The second was still moving when we stopped watching. |
| Pair let go together, the second at no magnet, the first still moving | (as above) | The second weight did not stop at a magnet. The first was still moving when we stopped watching. |
| Any of these lines, longer than 120 letters | (as above) | The same line without the distance: "The second stopped at the ${b} one." |
| ${distance} in these lines | (as before) | less than one grain away / one grain away / about ${n} grains away |
| Searching | Looking for a place close by that ends differently. / Looking for a near place that ends differently. | Looking for a starting point nearby that ends differently. |
| Button while searching | Stop looking | Stop looking |
| None | Every place we tried ends the same way. Try moving a magnet. | Every starting point we tried nearby ends in the same way. Try moving a magnet. |
| None | We found nowhere near here that ends differently. Try another spot. | We found no starting point nearby that ends differently. Try another place. |
| Moved start | Moved by less than a grain. / Moved by about one grain. / Moved by about ${n} grains. / Moved a fair way, about ${n} grains. | The weight starts less than one grain away. / The weight starts about one grain away. / The weight starts about ${n} grains away. / The weight starts quite far away, about ${n} grains. |
| The same while it swings | ..., to the nearest we found. | The weight starts about ${n} grains away, at the closest place we found that ends differently. |
| Rules changed | The rules changed while one was swinging. Let one go again to compare. | The settings changed while a weight was swinging. Let one go again to compare. |
| Rules changed | The rules have changed since these were let go. Try one now. | The settings have changed since these weights were let go. Try one now. |
| Rules changed, film | The rules have changed since this was let go. Let one go now to film it. | The settings have changed since this weight was let go. Let one go again to film it. |
| Nothing let go yet | Let one go first. | Let a weight go first. |
| No pair yet | Let one go, then almost the same. | Let a weight go, then press Try a tiny change. |
| Outside | The sand ends there. | You can only start a weight on the sand. |
| Paused | Paused. / Paused. It will go when you say so. / Going. | Paused. / The weight will start when you press Play. / Playing. |
| Friction 0 | Nothing stops it now. | Without friction, the weight does not come to rest. |

## The map

| When | Old words | New words |
|---|---|---|
| Button | The whole map / Whole map | Show whole map / Show map |
| Same button | Only mine | Show my starts only |
| Shown | The whole map. | Each colour shows where a weight stops if it starts there. (While the map is coloured by time: Pale places stop sooner. Dark places take longer.) |
| Shown | Only the places let go. | Only your own starting points are shown now. |
| Shown | Bare sand. | The map is hidden. |
| By ending | Colour shows where it stops. | The colour shows which magnet the weight stops at. |
| By time | Pale is quick. Dark is slow. | Pale places stop sooner. Dark places take longer. |
| Working | The map is on its way. / The map is clearing. / Paused. The map will change when you go on. | The map is being drawn. / The map is being cleared. / The map will change when you press Play. |
| Little friction | With this little friction, the map can only guess at single grains. | With so little friction, the colour of a single grain may be wrong. |
| Grey | Speckled grey: still moving when we stopped. | In the grey places, the weight was still moving when we stopped watching. |
| Grey, if any | Any speckled grey was still moving when we stopped. | In any grey places, the weight was still moving when we stopped watching. |
| Deepest | The map stops here. A weight can still be placed finer. | The map cannot be magnified any further. You can still type a more exact starting point. |
| Deep | At this scale the step size matters. Halve it and compare. | At this magnification, small errors in the calculation can show. Press Use smaller time steps and compare. |
| Button | Fall in (spoken: Fall into the edge) | Zoom in to the edge |
| Searching | Looking for a good place to fall in. | Looking for a good place to zoom in. |
| None | Too much is still moving when we stop watching. Try more friction. | Too many weights are still moving when we stop watching. Try more friction. |
| None | Everything we tried ends the same way, so we found no edge. | Every place we tried ends in the same way, so we found no edge. |
| None | We found no edge that stays busy close up. Try less friction. | We found no edge that still shows detail when magnified. Try less friction. |
| Zoom ends | Stopped here. | Delete: the picture has stopped. |
| Zoom ends, plain | Closer in, fewer stripes. | From here on there is less detail. |
| The offer | A slipperier table may go deeper. / Try it slippery | With less friction, you may be able to zoom in further. / Use less friction |

## Magnets and settings

| When | Old words | New words |
|---|---|---|
| Added | A new magnet, ${colour}. Drag it anywhere. | You added a ${colour} magnet. Drag it wherever you like. ("an ochre magnet") |
| Removed | ${Colour} is gone. | You removed the ${colour} magnet. |
| Too many | Twelve magnets is the most. | You can have up to 12 magnets. |
| Last | One magnet has to stay. | You need at least one magnet. |
| Preset chosen | ${name}. Undo brings yours back. | You are now using the layout ${name}. Press Undo to get yours back. |
| Restart | Back to the start. Undo brings yours back. | Everything is back to the start. Press Undo to get your own layout back. |
| Speed of a throw | Speed ${v}. | Speed of the throw: ${v}. |
| Size of the change | Nudge ${v}. / Smaller: ... / Bigger: ... | Size of the change: ${v}. / Smaller: ... / Bigger: ... |
| Spoken | ${Colour} moved. | You moved the ${colour} magnet. |
| No map possible | The map could not be made for these magnets. The weights still swing truly. | The map could not be drawn for these magnets. The swinging weights are still correct. |

## The row under More (`strip.js`)

| Where | Old words | New words |
|---|---|---|
| Pages | Numbers, Layouts, Map, Compare, Time, Keep, Notes | Settings, Layouts, Map, Compare, Speed, Save, Notes |
| Fields | start x, start y; Start, across; Start, up | start x, start y; Start, left to right; Start, bottom to top |
| Button | Let go (spoken: Let go from this start) | Let go (spoken: Let a weight go from this start) |
| Fields | nudge / strength / friction / pull | change / strength / friction / pull |
| Spoken | Size of the nudge / Strength of every magnet / Pull to the middle | Size of the tiny change / Strength of all magnets / Pull towards the middle |
| Buttons | Add a magnet, Throw | Add a magnet, Throw |
| Presets | Three equal, Two, One strong, One pushes, Slippery, Thick | Three equal, Two, One strong, One pushes, Low friction, High friction |
| Magnet | It pulls / It pushes; Remove; Done | unchanged |
| Radio | Show: mine, all, none | Show: my starts, whole map, nothing |
| Radio | Colour: where, how long | Colour: which magnet, how long |
| Menu | alike: no two / ${a} + ${b} (spoken: Paint two hills alike) | same colour for: no two / ${a} + ${b} (spoken: Give two magnets the same colour) |
| Field, spoken | Width of sand shown / Farther / Closer | Width of the view / Zoom out / Zoom in |
| Buttons | Whole, Halve the step | Show all, Use smaller time steps |
| Button | Nudge (spoken: Nudge: let go beside the start, by the size and way set) | Move start (spoken: Let a weight go beside the start, at the distance and in the direction you set) |
| Buttons | Find the edge, Ring of 64, Time apart, Test my aim | Find an edge, Try 64 nearby starts, When do they separate?, Does better aim help? |
| Button | Go on from there | Start from there |
| Time | One step, Ten steps, Speed | unchanged |
| Keep | Hold / Swap | Hold to compare / Swap |
| Keep | Stamp, Picture or film, Copy link, Start again | Save to list, Picture or film, Copy link, Restart |
| Notes | Say what is there; Keys; Note before; Next note | Describe the picture; Keys; Previous note; Next note |

## Answers under Compare

| Case | Old words | New words |
|---|---|---|
| Edge found | Edge: at most ${d}, ${way}. Just past it: ${x}, ${y}. | There is an edge no more than ${d} away, ${way}. A point just past it is ${x}, ${y}. |
| None | We found no edge within 0.5 of here. | We found no edge within 0.5 of this starting point. |
| Too slow | This one takes too long to settle, so we did not look. | This weight takes too long to stop, so we did not look for an edge. |
| Stopped | Stopped looking. | Delete. |
| Last digit | That is the last digit our numbers have. The edge lies closer still. | These two starting points differ only in the last digit that the page can store. The edge lies between them. |
| 64 starts | ${n} let go within ${d}: ${k} ${colour}, ${k} on no hill, ${k} still moving when we stopped. | We let ${n} weights go within ${d} of the start. Where they stopped: ${colour} ${k}, at no magnet ${k}, still moving ${k}. |
| Better aim | Ten times finer aim: ${r} times fewer changes, on average (${a} to ${b}). | If the starting point is ten times more exact, the ending changes ${r} times less often on average (between ${a} and ${b}). |
| Better aim, no gain | Ten times finer aim: hardly any fewer changes, on average. | Even if the starting point is ten times more exact, the ending changes almost as often. |
| Not enough | Too few endings changed to give an average. | Too few endings changed to work out an average. |
| Left out | ${k} of ${all} tries were still moving when we stopped, and are not counted. | We did not count ${k} of the ${all} weights, because they were still moving when we stopped watching. |
| Separated, different | Parted at ${t} s. One ended on ${a}, the other on ${b}. | The two weights separated after ${t} seconds. One stopped at the ${a} magnet and the other at the ${b} one. |
| Separated, same | Parted at ${t} s. Both ended on ${a}. / Parted at ${t} s, then ended alike, on ${a}, together from ${u} s. | The two weights separated after ${t} seconds, but both stopped at the ${a} magnet. (At none: The two weights separated after ${t} seconds, but neither stopped at a magnet.) / Add, if known: The weights have been together again since ${u} seconds. |
| Never | They never parted: both ended on ${a}. | The two weights stayed together, and both stopped at the ${a} magnet. (At none: The two weights stayed together, but neither stopped at a magnet.) |
| Not yet | They had not parted. One ${...}, the other ${...}. | The two weights had not separated by the time we stopped watching. |
| An ending inside these sentences | stopped on no hill / was still moving when we stopped watching / ended on ${a} | did not stop at any magnet / was still moving when we stopped watching / stopped at the ${a} magnet |
| Plot, spoken | Distance between the pair against time, each line up is a hundred times more | Distance between the two weights over time. Each line up means a hundred times further apart. |
| Scale, spoken | How long it takes: pale is quick, dark is slow. Marked at 2, 4, 8 and 30 seconds. | How long the weight takes to stop, from pale (soon) to dark (late), with marks at 2, 4, 8 and 30 seconds. |
| Plot, spoken | Share that ended differently, by size of nudge / nudge ${s}: ${p} per cent of ${n}, ${k} changed | How often the ending changed, by the size of the change / change ${s}: ${p} per cent of ${n}, ${k} changed |

## Holding a layout to compare

| When | Old words | New words |
|---|---|---|
| Hold pressed | Held. What you change now shows beside it. | This layout is held on the left. Your changes will show on the right. |
| On a phone | Held. Swap to see one, then the other. | This layout is held. Press Swap to switch between it and your changes. |
| Ended | Let the held one go. | The comparison is closed. |
| Labels on the line | held / now | held / now |
| Slider, spoken | Wipe between held and now / ${p} per cent held | Move the line between the held layout and the current one / ${p} per cent held |
| A weight on each side stops | Now: ${ending} Held: ${ending}. | In the current layout, the weight stopped at the ${a} magnet. In the held layout, it stopped at the ${b} one. |
| Undo label | let go of the held one | the comparison |

## Notes

| Old words | New words |
|---|---|
| A weight on a string swings over magnets under sand. The string pulls it to the middle, friction slows it, each magnet pulls or pushes. | A weight on a string swings over magnets that lie under the sand. The string pulls it towards the middle, friction slows it down, and each magnet pulls it or pushes it away. |
| Pull ${k} times distance, friction ${g} times speed, and each magnet falling off as the square of distance, softened by ${s}. | The pull towards the middle is ${k} times the distance, and friction is ${g} times the speed. The force of each magnet falls with the square of the distance, softened by ${s} so that it stays finite. |
| Each grain was let go from its own centre and coloured by where it stopped. The weight and the map use the same rules and the same steps. | For the map, the page starts a weight at the centre of every grain and colours the grain by the magnet where it stops. The swinging weight uses the same rules and the same time steps. |
| Motion is worked out in fixed steps of ${step}, by the fourth-order Runge-Kutta method, in 64-bit numbers. The map uses shorter numbers. | The movement is calculated in fixed time steps of ${step} with the fourth-order Runge-Kutta method. The weight uses 64-bit numbers, and the map uses less exact ones. |
| A time is counted from letting go until one hill has the weight for good, in seconds at speed 1. It may rock a little longer. Steps are in the swing’s own units, 1.55 to the second. | Times are in seconds at normal speed. They count from letting go until one magnet has caught the weight for good, although it may rock a little longer. The page shows these last movements more slowly, which does not change the times. The time steps use a unit of their own, with 1.55 of them to a second. |
| Seen from far off, one grain covers many endings and shows only its own. Come closer and more appear, down to a width of 0.0001. | Each grain covers many possible starting points but shows the ending of only one. When you zoom in, more of them appear, down to a view 0.0001 wide. |
| Come closer and an edge has fewer folds. With three equal magnets at friction 0.7, most edges are one plain line in a view 0.0001 wide. | An edge has fewer folds the closer you look. With three equal magnets and friction 0.7, most edges are a single plain line in a view 0.0001 wide. |
| This began as Magnets and Pendulum in James Gleick’s CHAOS: The Software, Autodesk, 1991. Its screen can be played here, under Layouts. | This world is based on Magnets and Pendulum from James Gleick’s CHAOS: The Software (Autodesk, 1991). You can play the original screen here, under Layouts. |

## Keys and hidden texts

| Where | Old words | New words |
|---|---|---|
| Keys | almost the same / one grain over, or the nudge set / find the edge / look closer / the map / colour by time / add a magnet | try a tiny change / start again a little to one side / find an edge / open More / show or hide the map / colour by time / add a magnet |
| Keys | hold / swap / stamp / start again / smaller or larger nudge / closer or farther / a magnet’s own row / remove a magnet / ten times / a tenth / leave | hold to compare / swap / save to list / restart / smaller or larger change / zoom in or out / settings of a magnet / remove a magnet / ten times larger steps / ten times smaller steps / close |
| The picture, spoken | The bed of sand | Sand with magnets under it. Press on it to let a weight go. |
| Group, spoken | From the last start | Try the last start again |
| Slider, spoken | Direction of the nudge | Direction of the tiny change |
| The weight, spoken | Weight, ready at ${x}, ${y} | The weight is ready at ${x}, ${y} |
| List, spoken | Stamps / Stamp ${i}: ${n} magnets, friction ${g}, ${k} let go | Saved layouts / Saved layout ${i}: ${n} magnets, friction ${g}, ${k} weights let go |
| Description, spoken | ${n} magnets: ... ${k} swinging, paused. / All is still. | There are ${n} magnets: ... ${k} weights are swinging, paused. / Nothing is moving. |
| Button | Keep this | Save this moment |

## The 1991 screen (`x1991/`)

Everything drawn inside the 1991 picture stays as it was. So do the names Charge, Cap, Rad, Pull, Freq, Friction, Lively, Physical, REPEL, bob, club and basins. Only the text of the page around it is listed here. Texts that are not listed stay.

| Where | Old words | New words |
|---|---|---|
| Buttons | Let go / Push / Drop; Stop / Run; Step; Turn round; Start again; Close | Let go / Push / Drop; Stop / Run; One step; Reverse; Restart; Close |
| Speed | A slow 1991 PC, A fast 1991 PC, Ten times faster, As fast as it will go | A slow PC of 1991, A fast PC of 1991, Ten times faster, As fast as possible |
| Trace | Lines, fading / Lines and bobs, fading | Fading lines / Fading lines and bobs |
| Heading | Numbers and switches | Settings |
| Field | Clock number | Starting number |
| Note | Layouts 4 and 7 were placed by the PC’s clock. The same number gives the same places. | In 1991 the clock of the PC decided where the magnets of layouts 4 and 7 went. The same starting number always gives the same places. |
| Button | Remove the one you hold | Remove the magnet you are holding |
| Keys, note | They work when the picture is selected. | {Click} the picture first, and then these keys work. |
| Keys | Turn the bob round / Hold the bob where it is / Kind of trace, length of trace / Basins: patience, and colour by time | Reverse the bob / Hold the bob in place / Change the kind and the length of the trace / Basins: how long to wait, and colour by time |
| Keys | Charge, capture size, magnet size. With Shift, more / Pull, Freq, friction. With Shift, more / Smaller ring. With Shift, larger | Less charge, capture size or magnet size, or more with Shift / Less Pull, Freq or friction, or more with Shift / Smaller ring, or larger with Shift |
| Heading | Faults kept from 1991 (${n}) | Faults of the 1991 program that we kept (${n}) |
| Heading | How close is it? | How close is this to the original? |
| Text | Picture for picture, it matched the 1991 program in every run we stopped and compared. That includes a finished basin map, almost four million steps long. | In every run that we stopped and compared, the picture was the same as in the 1991 program. One of them was a finished basin map, which takes almost four million steps. |
| Text | Speed cannot be matched. The original ran as fast as its PC allowed. | The speed cannot be the same, because the original ran as fast as each PC allowed. |
| Text | Left out: the help pages, menus, palettes and picture files. Those buttons open the lists here instead. | We left out the help pages, menus, palettes and picture files. Their buttons open the lists on this page instead. |
| Link | Their source | Their source code |
| Status | The bob is waiting. Let it go. | The bob is ready. Press Let go. |
| Status | Caught by magnet ${i}. The club can knock it loose. | The bob is caught by magnet ${i}. You can knock it loose with the club. |
| Status | Stopped. / Waiting. | Stopped. Press Run to go on. / Waiting. |
| The screen, spoken | The 1991 screen. Enter lets the bob go, arrow keys move the club, Space stops. Tab leaves. | The 1991 screen. Press Enter to let the bob go, the arrow keys to move the club, Space to stop, and Tab to leave. |

### The faults (`faults91.js`)

| Old words | New words |
|---|---|
| The push is the wrong way round. The further off the club is, the harder it hits. The manual says the opposite. The gentler push was worked out, then never used. | The strength of the push is the wrong way round. The further away the club is, the harder it hits, although the manual says the opposite. The program works out the weaker push but never uses it. |
| Magnets have an edge. About 370 pixels away, a magnet stops pulling at once. Sums were done in whole numbers, and there the pull rounds down to nothing. Nearer in, it changes in steps. | Magnets stop working at a distance. About 370 pixels away, the pull of a magnet suddenly becomes zero. The program calculates in whole numbers, and so small a pull is rounded down to nothing. Closer in, the pull changes in steps. |
| Square friction works one way. Square friction slows a bob going right or down. Going left or up, it does not. | Square friction works in only two directions. It slows a bob that moves right or down, but not one that moves left or up. |
| Files keep part of the last layout. A file does not bring its own friction law, and the pull inside each magnet still uses the last layout’s size. The same file can run differently after a different layout. | Files keep part of the last layout. A file does not contain a friction law, and inside each magnet the pull still depends on the size used in the last layout. So the same file can run differently after a different layout. |
| REPEL opens empty. REPEL was saved by an older version. This one cannot read its five magnets, so the bob only swings. | REPEL opens without magnets. The file was saved by an older version of the program, and this version cannot read its five magnets. The bob only swings under the central Pull. |
| Reversing needs a switch. The program saves up what it loses in rounding and pays it back later. Turned round, a bob then misses its old path. With Reversible on, nothing is saved, and it goes back exactly. | Reversing only works with a switch. The program adds up its rounding errors and corrects them later, so a reversed bob does not follow its old path. With Reversible on, it makes no such corrections, and the bob goes back exactly the way it came. |
| A very fast bob is misread. Speeds above 32,767 do not fit the number that friction uses. The speed comes back wrong, sometimes backwards. | Friction goes wrong for a very fast bob. A speed above 32,767 is too large for the number that the friction calculation uses. The result is wrong and can even point backwards. |
| Far magnets count as touching. With Physical and Inverse linear together, distances past 181 pixels overflow. Some far magnets then pull as if the bob were inside them. | Some distant magnets act as if they were close. When Physical and Inverse linear are both on, distances over 181 pixels become too large for the program’s numbers. Some distant magnets then pull as if the bob were inside them. |
| Physical is not what it says. The manual calls this the Runge-Kutta method. It is not. It averages the force at four nearby points and takes the usual step. | Physical is not the method the manual describes. The manual calls it the Runge-Kutta method, but it takes the average force at four nearby points and then makes the usual step. |
| Physical ignores Reversible. With both on, the bob keeps the last speed it had in Lively and coasts in a straight line. No force reaches it. | Physical does not work with Reversible. When both are on, no force acts on the bob. It keeps the last speed it had in Lively and moves in a straight line. |
| Some magnets are hollow. With a high Freq and a large Rad, the pull inside a magnet rounds down to nothing. | Some magnets do not pull on the inside. With a high Freq and a large Rad, the pull inside a magnet is rounded down to zero. |
| A trace of 512 never fades. The trace is counted from 0 to 511, so the count never gets to 512, and rubbing out never starts. | A trace of 512 never fades. The program counts from 0 to 511 and starts to erase at 512, which it never reaches. |
| The first dot is wrong. When basins start, the first dot takes its colour from wherever the bob was waiting, not from its own corner. | The first dot has the wrong colour. When the program starts to draw basins, the first dot is coloured for the place where the bob was waiting, not for its own place in the corner. |
| Black means gave up. Each dot of the basins is a whole journey. One that has not been caught after 2,000 steps is left black. The catch is a square, and the first magnet on the list wins. | Black means that the program gave up. For each dot of the basins, the program follows one bob from start to finish. If no magnet has caught it after 2,000 steps, the dot stays black. The area where a magnet catches the bob is a square, and if two overlap, the magnet that comes earlier in the list wins. |
| Friction can get stuck off. Type 0 for friction and it switches off for good. Typing another number changes the display and nothing else. Shift F brings it back. | Friction can stay switched off. If you type 0 for friction, it is switched off. Typing another number then only changes the display. Press Shift F to switch friction on again. |

## What Undo and Redo name

They follow "Undone: " and "Redone: ". Proposed by the builder.

| Where | Old words | New words |
|---|---|---|
| After a start | (names in `ui.js`) | the last start / the tiny change / the throw |
| After a search | (names in `ui.js`) | finding an edge |
| After a setting | (names in `ui.js`) | the size of the change / the direction of the change / smaller time steps |
| After a change to a magnet | (names in `ui.js`) | moving the ${colour} magnet / adding the ${colour} magnet / removing the ${colour} magnet |
| After a change of layout | (names in `ui.js`) | the layout ${name} / the restart / holding the layout / the swap |

## Spoken help

| Where | Old words | New words |
|---|---|---|
| The picture | (in `ui.js`) | Use the arrow keys to move the view when you are zoomed in, and plus and minus to zoom. |
| The weight | (in `ui.js`) | Use the arrow keys to move the weight, with Shift for larger steps and Alt for smaller ones. Press Enter to let it go. |
| More | (in `ui.js`) | Opens the row of controls. |
| A magnet | (in `ui.js`) | Use the arrow keys to move the magnet. Press Enter to guess while a weight is swinging, or to open the settings of the magnet. Press Delete to remove it. |
| Fields of a magnet | (in `ui.js`) | ${Colour} magnet, left to right / ${Colour} magnet, bottom to top / Strength of the ${colour} magnet |
| Axis of the plot | nudge | change |

## Settled with the builder
1. The held layout is always on the left on a desktop. On a phone, Swap shows one or the other.
2. The stored pairs of `thick` all end at different magnets.
3. The code writes "an ochre magnet".
4. A weight can also stop at no magnet, so the lines about a search say "ends differently" and "ends in the same way".
