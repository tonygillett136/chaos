# The Mandelbrot Sets, round 2: the rival

**NOT YET.** Left alone, this is now the best-looking Mandelbrot descent I have seen in a browser, and it no longer goes blank. Under the hand it still loses to a plain free zoomer: nobody can move the picture sideways, and many presses end on bare sand without a word.

Marks: [ran] seen in my own runs, 1280x720 at 2x, chip shared with other jobs; [read] the builder's notes or another page; [code] the source; [view] my opinion. Runs: untouched 0 to 116 s (35 stills); seven presses 13 s apart; wheel and Julia sets; two runs with wheel, presses and Undo; four rival pages, opened and zoomed. I judged stills, not motion, and heard nothing.

## My list from round 1

1. **The ground disappears when the chip is busy: MENDED as far as I saw.** No still of the opening after the first moment is a flat colour, and none of the eleven from the seven presses (`rival_1` to `rival_3`) [ran]. I did not load the chip on purpose.
2. **The wheel does nothing: MENDED BUT.** It goes in and out at the pointer. With a mouse, though, a drag counts as a press: I tried to pull the picture sideways and fell instead [ran, code; the builder confirms it]. See must 1.
3. **Presses can end in the dark: MENDED BUT.** No press ended in black. Many ended on almost nothing. See must 2.
4. **Several seconds of black on the way up: MENDED.** No black still on the way back, about 98 to 103 s, at one still every 3.4 s [ran]. The builder measured 0.23 s [read].
5. **The ball does not teach the rule: HALF MENDED.** The button is now called "Two Julia sets", the ball leaves its landings as small mounds, and "One ball stays near its set, and the other has flown away." is clear (`rival_4`) [ran]. But the untouched page still shows neither a ball nor a Julia set in 116 s [ran].

## What must change now

**1. Let the mouse drag the picture.** [ran, code]
Mouse down, move, up: the page started a fall at the moment of pressing. edobrb's explorer lists it first among its controls, and it is the second thing any hand tries, after the wheel. Without it a visitor who has gone in with the wheel and missed the edge by a finger's width must go out and in again.
*Satisfied when:* a drag moves the ground under the hand, and only a press without movement falls.

**2. A press must end at something, or say that it did not.** [ran, code]
How seen: `rival_5`, second row. After 25 notches of the wheel at the edge of the red band I pressed three times, with 20 to 24 s for each. They ended on cream sand under blue, on nearly plain blue with a scrap of shore in one corner, and on some shore. No copy, no words. The page's own state shows why: when it finds no copy near, it goes up to 100 times closer and stops there [code, read].
In the run of seven presses, only the first two showed "Here is another small copy of the whole shape." For the other five I had no landing line by 13 s, and cannot say which had finished.
The caption has just promised "Click anywhere to zoom in near that place." It keeps that promise and gives nothing for it.
*Satisfied when:* in twenty presses at mixed places, each ends with a copy or with rich shore filling most of the view; where that is impossible, a sentence says so and says where to press.

**3. A block of sand stands inside the black shape.** [ran; repeatable, amended 31 December in the evening]
How seen: `rival_6`, top left, 3 s after Undo. A large cream block fills the left part of the black shape. The landing before it, top right, has none. I repeated the same steps with stills at 1, 3, 6 and 12 s after Undo: the presses led elsewhere and no block came. Later I opened two places found by the builder, straight from links, with no Undo and a load of 3.2 to 3.7 (`rival_7_block_of_sand.jpg`). The block stood at both, and was the same at 6 and at 14 s: at x -0.61118691581028890980142471, y 0.60973664023545859988005162, width 4.88062e-14; and at x -0.611186915809418650476901, y 0.60973664023525241894098, width 2.58746e-12. At half the first width it was not there at 14 s. So it needs neither Undo nor a busy machine, and it does not go away. That my first picture has the same cause is likely, not shown. The builder names a rounding fault and has a mend for the next set [read]; I have tested neither. In this world black is a statement of mathematics, so a false one matters more than an ugly one.
*Satisfied when:* the cause is named, and a check that fails on this copy passes on the next.

**4. The untouched page should show the ball once.** Point 5 above. The opening is one idea, "it goes on", told three times in 100 s. The reason why it goes on is behind a button.

## What ours has that a good free zoomer has not

- **Weight.** Real light, cliffs over black glass, ripples in the sand. Beside it, the explorers I ran look like charts (`rival_7`) [view].
- **A guide.** Untouched, it finds three copies one inside the other and says how small each is: 640 million times, then 170 million trillion times. In the free ones I ran, 20 turns of the wheel at a spot I had chosen badly gave grey bands or a flat blue field. Mandel Zoom Abyss also dives by itself, to 10^69 [read].
- **Two Julia sets with a ball in each,** one that stays and one that flies away, and the broken set drawn as crumbs. I found this in none of the pages I ran.
- **72 pictures from the 1991 program** in the panel.

## What a visitor would miss here

- **Dragging.** Must 1.
- **The depth in sight.** Both DeepMandelbrot and Mandel Zoom Abyss show the scale all the time. Here the figure is in the panel, and after a press the caption does not say how small the copy is. The opening does; the visitor's own copy deserves the same sentence.
- **Depth.** Ours stops near 1e-22 by a press [read]. DeepMandelbrot claims 10^-500 [read]. Do not compete there.
- **The whole shape.** In the first view the bulbs and hairs hide in the cliffs, so the famous outline is hard to recognise [view]. Every free one shows it at once.
- **Other colours.** Blue, red and cream from first to last. Three of the explorers have a choice of colours in plain view.
- **A link and a saved picture in plain sight.** Both exist here, under More.

**The single change that would leave them behind** has not moved since round 1: fall into the map and land in the Julia set of that very place, without a cut. It would also mend must 4.

## The words

No sentence sounds like an advertisement. "However far you zoom in, its edge shows more detail." is true of the set, but the page itself stops; add nothing, but be ready for the question. Odd to a newcomer [view]:
- "Zooming in on the copy brings up another small copy."
- "One ball stays near its set": which is "its set"? "One ball stays, and the other has flown away." is enough.
- "Click to drop a ball" stood there while a ball was already moving.

## Not checked

Sound; motion and speed; phones and pinch; typing places and the waits listed; a chip loaded on purpose; the opening coming round again; saving and links; the 1991 pictures; false black at the edge; whether each statement about c is right; any rival beyond 20 turns of the wheel. DeepMandelbrot gave no picture after my zoom, probably my browser.

Stills: `rival_1_0_to_58s.jpg`, `rival_2_61_to_116s.jpg`, `rival_3_seven_presses.jpg`, `rival_4_wheel_and_julia.jpg`, `rival_5_presses_without_a_copy.jpg`, `rival_6_after_undo.jpg`, `rival_7_free_zoomers.jpg`, `rival_7_block_of_sand.jpg`.
