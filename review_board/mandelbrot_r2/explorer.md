# The Mandelbrot Sets, round 2: the explorer

**NOT YET, by one thing: the first pinch or turn of the wheel in the middle of the screen ends in plain black.** Everything else I asked for is mended, most of it splendidly. Going down by hand is now what I dreamt of in 1988.

Six visits to `app_man2`, 1280x720 and one at 390x844, mouse, wheel, keys and made fingers, on a shared chip. No errors on the page. Pictures are in `explorer_pics/`.

## Last time's list

| | Verdict | How seen |
|---|---|---|
| 1. Going down by hand ends in a blank | **MENDED** | Ten presses: six at 640,360 down to 8.5e-14, four at 420,300 down to 4.2e-9. Every landing full, 5.5 to 8 s each (`ten_presses.jpg`). I did not work out these ten views myself |
| 2. It stops and gives the wrong reason | **MENDED for presses** | It never stopped in the ten. The same kind of wrong advice is back with the wheel: see 1 below |
| 3. I cannot simply go closer | **MENDED, BUT** | Wheel at the edge of a spiral, 12 notches from 0.0091 to 4.2e-6: it goes where I point and stops where I stop, and it is superb (`wheel_at_a_spiral.jpg`). But see 1 |
| 4. "Find the edge" cannot be followed | **MENDED** | "The gold marker is now just across the edge", then Compare: exactly that pair is shown, 0.005 apart |
| 5. Julia sets are a dead end | **MENDED, BUT** | Wheel into one to a width of 0.0078; centre and width shown and typed; a new c changes the set at once; Go back works. But see 2 |
| 6. Undo and links lose things | **MENDED** | Iterations 30, Undo: picture and field both back. Five wheel moves undone one by one, back to the typed place, each at the right width. A link of two sets opens as two |
| 7. Nothing to keep finds in | **MENDED** | Save to list, go elsewhere, press the picture: the same place. Six are kept, until the page is closed |
| 8. "Period" wrong at i and -2 | **MENDED** | "The values reach an exact cycle of 2 after 2 iterations", and "one fixed value after 2". Eighteen values of c tried in the page's own code: none wrong that I could see |

## What must change now

**1. Wheel and pinch lead into the dark.** (`phone_pinch.jpg`, second and fourth; `wheel_typed_undo.jpg`, second to fourth)
- Phone: open, wait 3 s, pinch four times in the middle of the screen, where everybody puts two fingers. All black. Desktop: wheel at 560,330 after 3.5 s, 14 notches. All black.
- Then it says "There is only black here. Try a place nearer the edge." There is no edge on the screen. The page notices only when the black already fills the view.
- A press while the wheel was still turning also ended in black, that time without a word.
- The middle of the picture is the black heart, so this is the first thing a passer-by will do. The press has solved it: it looks for an edge. *Ask:* when the pointer is over black, let the wheel drift towards the nearest edge; or stop while some edge is still in sight. And offer Zoom out in the sentence.

**2. A c typed while two sets are compared is refused without a reason.** (`typed_c_refused.jpg`, twice in two tries)
Two Julia sets, More, "c, real part" -0.12, Enter. The number is struck through, nothing is said, and it goes back to the old value. In a single Julia set and on the map the same number is taken. Cause, read in the source: a new c removes the second marker, and the state may not hold a pair without one. To type a c is just what one wants while looking at two sets. *Ask:* take it, and move the second by the same small step.

**3. "Zoom out" is a switch, and does not say so.** Eight quick presses left me exactly where I was (width 0.00244635 before and after). The second press stops what the first began. An impatient visitor presses again because nothing seems to happen. *Ask:* another press goes on, or faster; let the button say Stop while it runs.

**4. After pressing any button, + and - do nothing.** Seen twice, after Undo and after More. The keys are ignored while a button is selected, and a press on the sand to free them starts a fall. Space on a button is another matter; + and - have no use there.

## The words

Better than last time, and plain. "Here is another small copy of the whole shape." "One Julia set stays in one piece, and the other has broken up into dust." Very good.
- "One value of c" stands as a heading before anything has said what c is. One sentence: "c is the number that decides the shape of a Julia set."
- "size of the change" and "Find an edge" mean nothing until one has pressed them.
- "Click to drop a ball, and watch where the rule sends it": which rule?
- Nothing sounds like an advertisement.
- Pi is there: at -0.75, 0.01, "315 × 0.01 = 3.15000". Still nothing leads anybody to it.

## Smaller

- "Stop comparing" goes to the whole set and stands still. I had been elsewhere.
- "Click to drop a ball" stays for a while over a Julia set seen so close that no ball can be seen.
- Seen once and not explained: after a long way out with the wheel, a wheel turn and a press, one Undo took me to an older place than the last. In a second, calmer visit every Undo went one step back.

## Wishes

- "-0,75" and "-3/4" are still refused ("Please type a number.").
- Say what the six saved pictures cost: they go when the page is closed.
- Named places beside the 1991 list, pi among them.
- The cubic sets, and Rudy, one day.

## Not checked

The opening left alone (not watched this time: I gave its turn to the wheel), sound, late frames, waits, 2560x1440, real phones, the saved picture file, reduced motion, high iteration counts, the 1991 pictures. My own count of the typed view (`truth_typed.png`) was compared by eye only.
