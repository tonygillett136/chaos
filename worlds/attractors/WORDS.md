# Strange Attractors: old words and new words

Old words are quoted exactly from the round 3 version. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **sand** and **grain**, **path** (what one grain follows), **turn** (once round a wing), **height** (how high a turn rises), **chaotic**, **logistic map**, **tree** (the forking diagram, explained once as a bifurcation diagram). Not used: storm, tops, dial, dust, pinch, hop, strand.

## For the next set (app_att5)

On the picture, "rho" is not used. It stands only in the labels and in The maths.

| Where | Present words | New words |
|---|---|---|
| The heating is set to 14 / 350 | Rho, the heating in Lorenz's model, is now 14. / ... 350. | The heating in Lorenz’s model is now 14. / ... 350. |
| "Change one number" or the picture of the butterfly's tree, only if sigma was not 10 or beta was not 8/3; the next row follows | (none) | For this picture, the page has set sigma to 10 and beta to 8/3. |
| The butterfly draws its tree (both places) | As the heating rises, the sand records how high the turns of the path reach. | As the heating rises, sand falls from the path’s high points and draws a tree. |
| Few heights | Its turns reach only a few heights. | Now the sand falls along only a few lines. |
| The heating rises from 148 to 166: eight lines at 148, four from 149, two from 155 (by the builder's count) | Now the sand falls along only a few lines. | The sand falls along eight lines, then four, then two. |
| Two heights (both places) | Now its turns reach only two heights. | Now the sand falls along only two lines. |
| Four heights | The path repeats again, at four heights. | The path repeats again and draws four lines of sand. |
| Button under More | Logistic map | A simpler tree |
| The same at the foot | Show another tree | Show a simpler tree |
| Button that ends "Try a tiny change" | Stop comparing | Remove both grains |
| Press on the sand while two grains are there | You cannot add sand while two grains are being compared. Drag to turn the view, or press Stop comparing. | To add sand here, press Remove both grains first. |
| Note under More, near 327 | When rho is near 327, about two grains in a hundred never join the loop. | When the heating is near 327, about two grains in a hundred never join the loop. |
| Link outside the tree | This diagram only covers rho from 28 to 330. | This diagram only covers heating from 28 to 330. |
| Names of saved entries | rho ${v}, ${n} grains / Tree at rho ${v} / Logistic map from r ${v} | Heating ${v}, ${n} grains / Tree at heating ${v} / Simpler tree from r ${v} |
| Answer after "At ${v}:", a loop | the path repeats, with ${times}. | the path repeats, and its turns reach ${times}. |
| The same, almost a loop | the path almost repeats, with ${times}. | the path almost repeats, and its turns reach ${times}. |
| The same, two heights that are almost one | the path repeats, with two heights that are almost the same. | the path repeats, and its turns reach two heights that are almost the same. |
| The opening, first line, .9 to 5.9 s | This small cloud of sand is half gold and half green. | The flying sand started as one small cloud, half gold and half green. |
| Labels of the slider and the field | Heating (rho) | unchanged |

## After round 4 (replaces the present lines)

| When | Present words | New words |
|---|---|---|
| "Try a tiny change": from the moment the two grains and the dotted line appear until the grains separate | Two grains start in almost exactly the same place. Watch how long they stay together. / The two grains will probably separate somewhere along the dotted line. | Two grains side by side will probably separate somewhere along the dotted line. |
| "Start them closer" | (its two texts, then the forecast) | unchanged; the forecast goes the moment the grains separate |
| The butterfly's tree, rho about 105 to 142, while the gap near 100 is in view | For a moment, the path repeats itself. | The gap in the sand is where the path repeated itself for a short time. (If the gap cannot be made out: For a short time, the path repeated itself.) |

## With Yorke's buttons (after Hénon and the opening; not built yet)

| Where | Present words | New words |
|---|---|---|
| Button that leads from a lying picture (tree, logistic map, Hénon, Yorke) to the sand in the air | Show flying sand | Back to Lorenz |
| Yorke's torus, shown repeated beyond its edges | This is Yorke's map on a torus. A point that leaves at one edge comes back at the opposite edge. | Left joins right and top joins bottom, so the picture repeats in every direction. |
| Yorke's Klein bottle | This is Yorke's map on a Klein bottle. One pair of opposite edges is joined with a twist. | On Yorke’s Klein bottle, one pair of edges is joined with a twist. |
| Yorke's projective plane | This is Yorke's map on a projective plane. Both pairs of edges are joined with a twist. We chose the strength 2.5, because the 1991 program gave none. | On Yorke’s projective plane, both pairs of edges are joined with a twist. |
| The same, note under More | (none) | We chose the strength 2.5, because the 1991 program gave none. |

## The Hénon picture (on the page since 31 December)

| When | New words |
|---|---|
| At the start, during the ten slow steps | At each step, the same rule bends and turns the sand. |
| When the ten slow steps are over, once | From here on, you see only every ${nth} step. (nth in words: second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth, eleventh, twelfth.) |
| The same, when every step is still shown | No line. |
| Later, once the spiral can be seen, if the middle winds up by more than one whole turn and nearly all the sand along all four sides goes (rotation 0.8 to 2.2 in the model) | The middle winds up into a spiral, and the edges are torn away. |
| The same, if the middle winds up and at least half of the outer sand goes, but not nearly all of it along all four sides | The middle winds up into a spiral, and much of the sand further out is torn away. |
| The same, if the middle winds up but less than half of the outer sand goes (rotation 3.22 to 3.74, by the builder's count) | The middle winds into a spiral, and much of the sand around it stretches into streaks. |
| The same, if the middle does not wind up (0.4, 2.5, 2.7 and 3.8 in the model) | No second caption. |

The builder tried 16 settings in the model. For the settings between them, the page works out which case is true.
Not said: that the sand gets mixed, or anything about single grains near the edge.

## The flying sand (`show.js`, LINES and `caption`)

| When | Old words | New words |
|---|---|---|
| .12 s | A pinch of dust, half gold, half green. | This small cloud of sand is half gold and half green. |
| 2 s | One rule moves every grain. | Every grain follows the same rule, published by Edward Lorenz in 1963. |
| 3 s | It is torn over both wings. | The cloud is stretched until it reaches both wings. |
| 5.2 s | Folded, and folded again. | The cloud of sand is stretched and folded, again and again. |
| Neighbours far apart | Most grains that began side by side are far apart. | Most grains that started side by side are now far apart. |
| Later, if no grain was followed | Hold a finger on the dust, and one grain draws its path. | Press and hold on the sand to follow a single grain. |
| Rho 14, still moving | Every grain is winding in. | Every grain is spiralling in towards a point where it will rest. |
| Rho 14, settled | Nearly every grain is at rest. | Nearly all the grains have come to rest. |
| Rho 350 | The dust has found one loop. | The sand now runs along a single loop. |
| Rho set to 28 | The butterfly again. | This is Lorenz’s butterfly again. |
| Rho set to 14 | A lower dial. | Rho, the heating in Lorenz’s model, is now 14. |
| Rho set to 350 | A much higher dial. | Rho, the heating in Lorenz’s model, is now 350. |

## After the visitor does something

| When | Old words | New words |
|---|---|---|
| Press on the sand | Your pinch, from where you touched. | A new cloud of sand starts where you pressed. |
| The same, but moved to the shape | Your pinch, from the nearest strand. | A new cloud of sand starts on the nearest part of the shape. |
| Press and hold | One grain, and the line it draws. | The line shows the path of one grain. |
| Again | Another grain, from its own place. | Another grain starts from a different place. |
| Press while two grains are compared | These two run by themselves. Turn them, or go back to the dust. | You cannot add sand while two grains are being compared. Drag to turn the view, or press Stop comparing. |
| Sound fails | Sound could not start. | The sound could not start. |

## Try a tiny change (two grains)

| When | Old words | New words |
|---|---|---|
| Start | Two grains, almost in one place. Watch them. | Two grains start in almost exactly the same place. Watch how long they stay together. |
| Second try | The same start, a thousand times closer. | The two grains start again, this time a thousand times closer together. |
| Third try | And a thousand times closer again. | The two grains start again, another thousand times closer together. |
| The forecast | They should part on the dotted stretch. | The two grains will probably separate somewhere along the dotted line. |
| They did | Now they part, on the dotted stretch. | The two grains separated on the dotted line, as expected. |
| The fixed pair behind "Show me" separates | (none) | The two grains separated. We chose this pair because it separates soon. |
| They did not | They part, but not on the dotted stretch. One pair in ten does that. | The two grains separated, but not on the dotted line. That happens to about one pair in ten. |
| After the second or third | Parted. A thousand times closer lasted ${x} times as long. | Starting a thousand times closer kept the two grains together ${x} times as long. |
| Afterwards, a closer start is possible | Same rule, two lives. Start them closer? | Both grains follow the same rule but go different ways. Press Start them closer to try again. |
| Afterwards, closest start | However close they start, they part. | Even when they start this close together, the two grains separate. |
| Button | Almost the same | Try a tiny change |
| Same button while comparing | Back to the dust | Stop comparing |
| Button | Closer still | Start them closer |

## The number rho (the tree of the butterfly)

| When | Old words | New words |
|---|---|---|
| Button | One number | Change one number |
| Opens; 28 to 60 | Sand marks the top of every swing. | Rho, the heating in Lorenz’s model, rises to the right. The sand marks the height of each turn. |
| The page opens it by itself after the first minute | (none) | Rho, the heating in Lorenz’s model, rises slowly. The sand marks the height of each turn. |
| 105 | For a moment, the storm repeats itself. | For a moment, the path repeats itself. |
| 147.5 | Order. Only a few heights are left. | The path repeats again, and reaches only a few heights. |
| 156 | Now only two. | Only two heights are left. |
| 167 | And the storm comes back. | The path becomes chaotic again. |
| 216 | It calms again: eight heights. | Delete: it stood too short a time to be read. |
| 219 | Then four. | The path settles again, on four heights. |
| 231 | Then two. | The four heights have become two. |
| 329 | The storm has calmed into one loop. | The path has settled into a single loop. |
| The sweep is over | Turn the dial, or type a number. | Your turn. Move the slider or type a number. |
| The diagram did not load | The tree could not be fetched. | This diagram could not be loaded. |
| Slider, visible name before the number | (none) | Heating (rho) (under the logistic map: Growth (r)) |
| Slider, spoken name | The dial, rho / The dial r / The dial, r | Heating (rho) / Growth (r) / Growth (r) |

### The answer under rho (`kinds.js`)

It is shown after the number, now "${v}. ". New: "At ${v}: " followed by the sentence, which then begins with a small letter.
${times} is "one height" or "two different heights". Numbers up to twelve are written as words.

| Case | Old words | New words |
|---|---|---|
| Being worked out | Still settling. | working out what happens. |
| From 320 up | Nearly every grain finds one loop. | nearly every grain ends up on the same loop. |
| near, n is 2 | Two heights, almost one. | the path repeats, with two heights that are almost the same. |
| near, n over 2 | Next to a split: ${n} heights, in pairs almost alike. | the path repeats with ${n} heights, in pairs that are almost the same. |
| still, rho up to 1 | Every grain sinks to one still point. | every grain sinks to the same point and stays there. |
| still | Every grain comes to rest. | every grain comes to rest. |
| storm, almost | Its tops nearly repeat, at ${times}. | the path almost repeats, with ${times}. |
| storm | A storm: nothing repeated while we watched. | the path did not repeat while we watched. |
| loop, n is 1 | One loop. Every top is as high as the last. | the path is a loop, and every turn reaches the same height. |
| loop, n over 1 | A loop. Its tops repeat, at ${times}. | the path repeats, with ${times}. |
| still and storm | Some grains come to rest. Others storm on. | some grains come to rest, and others kept moving without repeating while we watched. |
| storm and loop | Its tops settle, very slowly, on ${times}. | the path settles very slowly, with ${times} in the end. |
| still and loop | Some grains come to rest. Others find a loop. | some grains come to rest, and others end up on a loop. |
| storm and loop, both seen | (none) | some grains end up on a loop, and others kept moving without repeating while we watched. |
| two loops, different counts | Two ends here: ${times}, or ${n}. | there are two possible endings, one with ${n0} heights and one with ${n1}. (For 1: "one height".) |
| two loops, same count | Two different loops, each with ${times}. | there are two different loops, each with ${times}. |

"Without repeating" in the case of still and storm means "while we watched". If that must be said: "and others kept moving without repeating while we watched."

## The logistic map

| When | Old words | New words |
|---|---|---|
| Opened from the flying sand | One dial, turned slowly. | Here a very simple rule draws a tree. The rule can also become chaotic. |
| Opened from the tree of rho | The simplest rule that splits like this. | Here a much simpler rule draws a tree that splits in a similar way. |
| First split (stands 1.4 s) | One answer becomes two. | One value splits into two. |
| Second | Then four. | Two split into four. |
| Further | Eight, sixteen, faster and faster. | Each branch splits again and again. |
| 3.62 | Then no pattern holds. | From here on, the values are mostly chaotic. |
| 3.83 | And suddenly, only three. | Suddenly only three are left. |
| Pressed near a small copy, or the button | Almost the whole tree again, ${n} times smaller. | This small part looks almost like the whole tree, but ${n} times smaller. |
| The same, until two splits are on the sand | (none) | This view shows r from ${a} to ${b}. |
| Label of the small print of the whole tree | (none) | The whole tree |
| The range in the row of buttons | ${a} to ${b} | r from ${a} to ${b} |
| Pressed elsewhere, or zoomed | From ${a} to ${b}. | This view shows r from ${a} to ${b}. |
| At the limit | That is as close as this arithmetic can go. | You cannot zoom in any further here. |
| No copy | No copy is in sight here. Go further out first. | No small copy was found in this view. Zoom out and try again. |
| Button | The tree inside the tree | Find a small copy |
| Button | Further out | Zoom out |
| Button, from the tree | One value | Follow one value |
| Button, from one value | The tree | Show the tree |
| Button, from the tree of rho | The simplest rule | Logistic map |
| Button | The cobweb | Cobweb plot |
| Same button | The pulse | Plot over time |
| Button | Back to the dust | Show flying sand |

### One value (`reading.js`, and after a press)

| Case | Old words | New words |
|---|---|---|
| unsure | ${k} is still settling, very slowly. | At r = ${k}, the value settles too slowly to say where it ends. |
| n is 0 | ${k}: no repeat in 64 steps. | At r = ${k}, the value does not repeat within 64 steps. |
| n is 1 | ${k} settles on one value. | At r = ${k}, it settles on one value. |
| n is 1, slow | ${k} settles slowly on one value. | At r = ${k}, it slowly settles on one value. |
| n over 1, slow | ${k} settles slowly, on ${n} values. | At r = ${k}, it slowly settles into ${n} repeating values. |
| n over 1 | ${k} comes back every ${n} steps. | At r = ${k}, the values repeat every ${n} steps. |
| Several opened | ${n} values, side by side. One rule for all. | ${n} values start side by side and follow the same rule. (Only if they start close together. Otherwise: ${n} values follow the same rule.) |
| Number typed | ${n} values, a ten thousandth apart. | ${n} values start only a ten thousandth apart. |
| Number typed | One value. | There is one value. |
| Press | ${n} values now. This one starts at ${x}. | There are now ${n} values. The latest one starts at ${x}. |
| They separate | After ${n} steps they have parted. | After ${n} steps, the values are no longer together. |
| They do not | Here they stay together. | Here the values stay together. |

## Hénon and Yorke (stage 4)

| When | Old words | New words |
|---|---|---|
| Hénon | Hénon's rule turns and bends the sheet: rings, islands, and chaos between. | Hénon’s map turns and bends the plane at every step. It makes rings, islands, and chaotic areas between them. |
| Torus | Yorke's rule, on a sheet whose edges are joined like a ring's. | This is Yorke’s map on a torus. A point that leaves at one edge comes back at the opposite edge. |
| Klein | Yorke's rule, where one pair of edges is joined with a twist. | This is Yorke’s map on a Klein bottle. One pair of opposite edges is joined with a twist. |
| Projective | Yorke's rule, with both pairs of edges twisted. The push of 2.5 is our choice; 1991 had none here. | This is Yorke’s map on a projective plane. Both pairs of edges are joined with a twist. We chose the strength 2.5, because the 1991 program gave none. |
| Slider name | The turn / The push | Rotation / Strength |
| Press | Another point, from there. | Another point starts where you pressed. |

## The panel under More (`bench.js`)

| Where | Old words | New words |
|---|---|---|
| Pause | Pause / Go on | Pause / Play |
| Group | Time | Speed |
| Speed 1 | As it was. | Normal speed. |
| Speed ½, ¼ | Half speed. / A quarter speed. | Half speed. / Quarter speed. |
| Speed 2, 4 | Twice as fast. / Four times as fast. | Twice the normal speed. / Four times the normal speed. |
| Speed, spoken value | ${speed} times | ${speed} times normal speed |
| Group | Where to look | Choose a picture |
| Pictures | The butterfly, Two still points, One loop | Lorenz’s butterfly, Coming to rest, Single loop |
| Pictures | Its tree, The simplest rule, One value | The butterfly’s tree, Logistic map, One value |
| Field names | rho, the push / sigma / beta | heating (rho) / sigma / beta |
| Not a number | That is not a number. | Please type a number. |
| Out of range | It goes from ${a} to ${b}. | Please type a number from ${a} to ${b}. |
| Note | Near 327 about two starts in a hundred never join the loop. | When rho is near 327, about two grains in a hundred never join the loop. |
| Group | One value | Values of r |
| Buttons | Two, Four, Three, No pattern | 2 values, 4 values, 3 values, No pattern |
| Note | The rule: x becomes r x (1 − x), again and again. | The rule of the logistic map: replace x with r x (1 − x), then do the same with the result, and so on. |
| Group | How many values | How many starting values |
| Out of range | From 1 to 80. | Please type a number from 1 to 80. |
| Group | A point on a sheet | Other maps |
| Buttons | Hénon; Yorke, torus; Klein bottle; Projective | Hénon; Yorke, torus; Yorke, Klein bottle; Yorke, projective |
| Group | A grain | Single grains |
| Buttons | Place a grain, Take them away | Follow a grain, Remove them |
| Group | Yours | Save and share |
| Buttons | Copy a link, Keep this, Save a picture | Copy link, Save to list, Save picture |
| Nothing left | Nothing to undo. / Nothing to redo. | unchanged |
| Copied | The link is copied. | Link copied. |
| Copy refused | Copy it from the slip. | Copying did not work. You can copy the link from the box. |
| Kept | Kept. Press its name to come back to it. | Saved to the list. Press its name to come back to it. |
| No picture | No picture came. | The picture could not be saved. |
| Picture | The picture is saved where your browser keeps its downloads. | The picture is in your downloads. |
| Names of saved entries | rho ${v}, ${n} grains / Its tree, at ${v} / Tree from ${v} / r ${v} | rho ${v}, ${n} grains / Tree at rho ${v} / Logistic map from r ${v} / One value, r ${v} |
| Entry, spoken | Back to: ${label} | Go back to: ${label} |
| Link with unknown parts | Part of this link cannot be shown here. | Part of this link could not be opened. |
| Link beyond what the page can make | | This link asks for something this page cannot make, so you will see the nearest thing it can. |
| Link outside the tree | This tree goes from 28 to 330 only. | This diagram only covers rho from 28 to 330. |

## Hidden texts

| Where | Old words | New words |
|---|---|---|
| The picture, spoken | Dust in lamplight. Arrow keys turn it. Enter drops a new pinch. | Sand flying in the shape of the Lorenz attractor. Use the arrow keys to turn the view, and Enter to drop a new cloud of sand. |
| No graphics support | This picture needs WebGPU, which this browser does not have. | See the shared list. |

## Questions for the builder
1. The first two splits stand for 1.4 s. The new lines are short enough, but 2 s would be kinder if the sand allows it.
2. "Now it is mostly chaotic" stands from 3.62 to 3.74, where narrow windows exist: hence "mostly".
3. "Show flying sand" does not say "butterfly", because the shape there may be a loop or a point.
