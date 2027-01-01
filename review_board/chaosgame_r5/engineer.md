# The Chaos Game, round 5: the engineer

**NOT YET, by the live run alone.** The rule allows 2 pictures late or left out together; I counted 3 in the long run at 2560x1440. Two are the very first picture, and the third most likely comes from the browser or the system, not from this world. I do not think a visitor would notice any of them. Nothing else holds it back.

Frozen page `app_cg5`, headless Chrome, this Mac mini, 1 January 2027, 05:42 to 08:22. Scripts and raw output: `review_board/chaosgame_r5/eng/`.

## Last time's list

I had nothing under "must change". My two wishes of last time:

1. "A single grain again, this time for a different shape." **NOT MENDED.** Still not a whole thought.
2. The fern hanging in the air in pieces. **MENDED BUT:** on the way out it now rolls up into the Nautilus, and that is beautiful. On the way back, at about 124 s, it still hangs in separate pieces (`eng/shots/desk_a118.png`).

## Live run, alone, 2560x1440

| | Frames | Late | Left out |
|---|---|---|---|
| The show, 205 s (load 9.0) | 12,303 | 0 | **3**: two at 0 s, one at 179.4 s |
| First second of a fresh page | 60 | 0 | 1 |
| Two leaves, a pull inside, more sand thrown, the eye near, one grain | 4,981 | 0 | 0 |
| Far eye, three games (the builder's `live_far`) | 2,189 | 0 | 1, at 0.1 s |

### What runs at 0 and at 179.7 s

- **At 0 s: the first picture itself.** The chip takes 37 to 47 ms for it, against about 13 later. Two are then already waiting, so the page leaves out one or two. It is over after 40 ms.
- **At 179.7 s: not the show.** Two pictures in a row took the chip 39 ms. The page wrote no more to the chip than in the frames around it, made nothing new, and its script took about 1 ms.
  - I wound a fresh page on to that same moment of the show three times: nothing left out, dearest 17 ms.
  - I wound the show on by about a minute and left the page alone: the chip stumbled again at 179.7 s of the **page's age**, at another moment of the show (25 to 30 ms, nothing left out).
  - Strange Attractors, left alone, shows a small one at the same age (19.9 ms at 179.8 s).
  - So it goes by the age of the page.
  - A bare page with none of our code, about 10 ms of steady work for the chip, 205 s, alone (load 11.2): of 11,704 pictures the dearest, 18.9 ms, came at 179.5 s. So the same stumble most likely comes from the browser or the system, not from us. That was one run, and the stumble was smaller than ours; what does it I do not know.

### What runs at 70 s, where the first game begins

In the ordinary run nothing was left out there (24 ms at most). In the run wound on, two were. So I wound fresh pages on eight more times (load 17 to 19, more than in the other live runs):

| How it got to 70 s | Left out there | Dearest picture near 70 s |
|---|---|---|
| Wound to 40 s, then left to run, four times | 1, 1, 0, 0 | 31.5 and 37.8 ms where one was left out; below 20 throughout in the other two |
| Wound to 66 s, four times | 0, 0, 0, 0 | 17 to 21.5 ms |

- **Winding on does not bring it every time,** and drawing some pictures while winding makes no difference. I cannot rule winding out: I have only one ordinary run to compare, and that one was clean.
- Where a picture was left out in these eight, it was at 70.05 or 70.08 s of the show. So this dear moment belongs to this world. Why it costs a picture one time and not the next I do not know; the busy machine may play a part.

## Must change

1. **The live run has to come under three.** The place to do it is the first picture, for example by not counting or not skipping until it has been drawn once. The one at 180 s is most likely not this world's to mend. The beginning of the first game, at 70 s, is the next place to look: it cost nothing in the ordinary run, but it has little to spare.

## The far eye

- Four games in pictures, wide and phone, leaning over and bent back: the grain and every mark of its first jumps stay in the picture, and the eye comes home evenly.
- The plant bent back on the phone is the weak one, as the builder says: from about 8 to 15 s a flat thing in a large empty picture, then it rises and fills the width (`eng/shots/far_phone_back_0010.png`, `..._0020.png`). I would leave it.

## A lost chip: MENDED

- The page stopped, and the first picture after the loss held against the last before it. While the fern turns into the next shape, `app_cg4` shows a wrong first picture (13% of the values far off). `app_cg5` shows the same picture to the last value.
- 16 cases on the real page all came back without an error, and what was pressed while the chip was away was done.

## Memory after many shapes

- 130.3 MB and 18 objects on the chip at the start. The same after all 50 shapes of the list three times over; 126.3 MB after 60 surprises and after 27 minutes of the show.
- The page's own memory grows by 15 MB once, when the show first turns one shape into another, and then stays.
- Eleven awkward closings leave nothing.

## Are the limits changed after a result fair?

Most are: the grain before its first hop (.7 s), the free part (.65), the first hops, the lost chip judged from the first picture, the Dragon left red. They are named, and each was seen to fail on a fault since.

**One is not: the far eye on the phone.** The limit for the finished shape is .15 of the height; the page gives .22. I planted two faults in private copies, and both pass 34 of 34:

| Planted, phone only | Shape at least | `sight` |
|---|---|---|
| The eye takes 40 s to come home instead of 7.5 | .20 | passes |
| The eye stands up to 1.6 times too far off | .18 | passes |

The plant bent back on the phone (.08) has no limit at all. What is missing is a limit close to what the page gives, and one on how long the eye stays away. This is about the tests; the page is right today.

## Wishes

- "There is no part here to zoom into." I would still say "You cannot zoom in here."
- On the way back from the Nautilus the fern could unroll as it rolled up.

## Flashing

- **The 1991 screen of this world: counted, nothing over the limit** (in the live `app/`; light and red). Buttons, lists and fastest speed: at most 1 flash a second, on the files before 07:49:50. Every key held for two seconds: at most 2, on the files after it. The colour buttons are being counted again on the new files.
- **The modern world: NOT counted yet.** Both go into `review_board/flashing/REPORT.md` and can still change this verdict.
- The 1991 screens in `app/` throw "Cannot read properties of null (reading 'spin')" when Restart is held: 155 errors in three seconds here, before 07:49:50. The builder has changed it since; I have not yet pressed it again. `app_cg5` has an older version of that screen; I did not look for the error there.

## Not checked

The explanation beside the page this round; the builder's 61 planted faults in the browser; `sides`, `band`, `choose` and the other suites, which I did not run again; phone size in the live run; a real phone, Safari, a slower Mac, sound by ear.
