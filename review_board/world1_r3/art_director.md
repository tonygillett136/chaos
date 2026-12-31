# World 1, final check of `app_r4`: the art director

**PASS.** Both must-fixes are closed. Nothing left has to be fixed before Tony judges.

1. **Hills: closed.** From 0.4 to 5 s the outlines are smooth and the tops are rounded, with no flat steps. The hills in the saved films are clean too. The first shot is now one I would put on a poster. `ad_r4_hills.png`, `ad_r4_opening.png`
2. **End of the fall: closed.** Seen in two full runs, on a sharp and an ordinary screen. The fall stops on a curve at about 105 s, rests, and rises to the whole shattered map by about 114 s. The map then fills the frame for about 5 s until the next table. There was no plate and no rim in either run. This is now the best ending in the piece. `ad_r4_hold.png`, `ad_r4_fall_and_return.png`

**Films:** all three now end on the whole map, at about 15.6 s long. That answers my complaint. I accept the reason for tall being no closer, and its last frame fills the height well. `ad_r4_films.png`

**The rest of the opening:** 31 stills from 0.4 to 100 s. I found nothing harmed before the fall begins, and no page errors. `ad_r4_whole_opening.png`

## One new flaw, a wish

**The cream hill turns into rings as the fall begins.** For about a second going in (about 99.5 to 100.6 s), and again coming out (about 112 to 113 s), the hill sinks into a small target shape, with a crescent of shadow standing apart from it. It happened in both runs. I did not see it in `app_r3b`, where the hill simply flattened, so it probably came with these changes; I have not traced the cause. It is a drawing fault, not a matter of taste. I do not block on it because it is brief, moving, and away from where the eye is being led. Fix it first if there is time, because anyone who pauses there will see it. `ad_r4_hill_rings.png`

## Other wishes

- Brass still hides behind steel at 56 s.

## What this rests on

Stills, plus frames sampled about two to seven times a second from 99 to 119 s, and frames from the saved films. I cannot judge smoothness or rhythm. Not checked this time: sound, the phone, a real phone, twelve magnets, or a fall started by the visitor.

---

*Below: the earlier review, of `app_r3b`. Its two must-fixes are the ones closed above.*

# World 1, round 3: the art director

**NOT YET.** Two faults to fix before Tony judges. Both are short, and they sit at the two worst moments: the first three seconds and the last one. Everything between them is the best this world has looked.

Page judged: `app_r3b/index.html`, headless Chrome, one page at a time, browser closed. No page errors in any run. I formed this view without reading the other round 3 reviews.

## Must-fix

**1. The hills are broken in the opening shot.** From about 0.6 s to nearly 3 s the red and blue hills have flat tops and stepped, overhanging edges, like stacked plates. It shows on an ordinary screen as well as a sharp one. By 3.6 s, with the camera higher, they are smooth again, and round 2 did not show it at 3 s. This is the first thing anyone sees, close up. `ad_1_stepped_hills.png`, `ad_opening_1s.png`

*Likely cause, from reading the code, not tested:* `march` in `src/picture/wgsl/scene.js` looks for the ground in 22 even steps (`VIEW_STEPS`). At this low angle each step is long enough to jump over the top of a hill. Try more steps when the camera is low.

**2. The fall ends on a plate.** Coming back up, the pattern shrinks into an oval disc with a hard raised rim, off centre on bare sand, with the blue hill half outside it. About half a second later the next table starts to mix into it. I saw this in two separate runs, on an ordinary and a sharp screen. The great shattered map is never shown again. `ad_2_plate.png`, `ad_2_plate_sequence.png`

*Done when:* the way up lands on the whole map, filling the frame as it does at 94 s, with no rim, and holds before the next table begins.

## What you asked me to judge

**Composition at the start.** Right in every way except the hills. Haze, a ball crossing close to us, a long shadow leaving the frame, and the balls still look round. The drama I missed in round 2 is back.

**The shattering (88 to 95 s).** Superb. Islands open inside the calm colours while the outside breaks to dust, and the three plain centres hold the picture together. `ad_wall_shattered.png`, `ad_3_shatter_and_fall.png`

**The fall.** From 97 to about 103 s it is the best passage in the piece: an eye, folds, a flame. `ad_wall_98s.png`

**Does it hold as straight bands?** The rival is right about my runs too. As a still the bands hold: the grain is rich and the colours are strong. As an ending they do not. From about 106 s to past 120 s nothing new arrives, and red, cream and blue diagonals start to look like a flag or a deckchair. `ad_fall_bottom.png`

**What would end it better.** Stop falling at about 103 s, while a curve is still in the frame. Hold for two seconds. Then rise in one smooth move to the whole shattered map and hold that for three seconds with one card. The meaning is in the return: all of that was inside one small place. If the full 10,000 times matters, pass through the bands quickly and do not rest there.

**Films.** All three shapes saved and played, about 12 s each, and nothing important is cropped. Wide is the best composed, square is good, tall has a lot of empty sand above and below. The first frame is clean. The weakness is the last frame: brown sand with one small patch of colour. The picture people would share is missing. `ad_film_wide_last.png`, `ad_film_square_last.png`, `ad_film_tall_last.png`

**Phone, 390 by 844.** Good. All hills are whole, cards are readable, and the map and the shattering look grand. In the fall the top tenth or so is a dark band with a curved edge. It reads as lamplight, so I accept it. `ad_phone_sheet.png`, `ad_phone_fall.png`

## Was anything lost since round 2?

Apart from the hills, I found nothing lost. The map at 36 s and the crossing are intact. Paper is still opaque at rest. The far corners now darken and keep their colour, as I asked. Two weights let go together read clearly, and part well.

Twelve magnets (set by script) are now all inside the frame, but the lower right one is still partly under the buttons. `ad_twelve.png`

Lightness on six frames, including the opening, the shatter and the fall: median 0.49 to 0.53, at most 1.2% very dark. Both pass. The stripe test goes over its limit at 98 s, but that is the real pattern, not an error.

## Wishes, in order

1. End the fall as described above.
2. End each film on the whole map, for the last three seconds.
3. Bring the tall film closer, so the action fills more of the height.
4. Brass still hides behind steel at 56 s.
5. Keep magnets clear of the buttons.

## What I saw, and how

- **Stills:** the opening every one to four seconds to 118 s, the phone, the twelve magnets, the saved pictures, and frames taken from the saved films.
- **Moving:** I cannot watch video. For 85 to 128 s I looked at frames sampled from captures of about ten a second. They show order, framing and what appears when. They do not show smoothness, rhythm, or how one grain giving way feels, so I give no verdict on "one by one".
- **Not checked:** sound, a real phone, and a fall started by the visitor, which may or may not show the plate.
