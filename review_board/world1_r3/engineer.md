# World 1, round 3: the graphics engineer

**Verdict: PASS.** I found nothing in my area that must be fixed before Tony judges on an M4 Mac. All seven round 2 findings are fixed in the page; the seventh, the tests, still has holes, listed below.

Page checked: `app_r3`, 30 Dec 2026, 16:07 to 16:41, headless Chrome on this Mac, one page of mine open at a time, others sharing the graphics chip. Everything under "measured" was run; "read" means from the code only. Scripts and raw output are in `eng/`.

## Round 2 findings, one by one (measured)

| | Round 2 | Now | What I ran |
|---|---|---|---|
| 1 | Silent faults | **Fixed** | Four-magnet shader refused: "The map could not be made for these magnets. The weights still swing truly." The old map goes, undo brings the right one back, redo says it again. Deep shader refused during a fall: same words, bare sand. Drawing that throws every frame: the message after 6 errors (89 before). |
| 2 | Slow start | **Fixed** | Graphics held back 16 s: nothing at 0.7 s, "Getting the sand ready." at 3.7 s, a 1991 button at 13 s. 1991 opened, was closed after the sand was ready, and the sand came up. |
| 3 | Sixth lost device | **Fixed** | Five quick losses, 66 s of good frames, two more: all recovered. More quick ones: it gave up at the sixth since the good spell, with words, focus on the 1991 button, and 1991 opened. |
| 4 | Resolution without timers | **Fixed** | `timestamp-query` hidden and frames made late: scale 1 to 0.5 within 10 s. Freed: back to 0.72 after 80 s and still rising. Not run in Firefox itself. |
| 5 | World structure | **Fixed** | `close()` at rest, while rebuilding, falling, filming, taking a still, and just after asking for a twin: each time 0 frames asked for, 0 devices, 0 workers, 0 controls, no errors. Opened and closed five times in one page: 30 listeners and 1 device each time, none piling up. |
| 6 | Links name their world | **Fixed** | Good link opens. Name changed, cut short, one letter changed, no name: each refused in words. A correctly sealed link from another world gets its own sentence (read, not run). |
| 7 | Weak smoke test | **Better, not finished** | On the frozen copy, one page at a time: smoke 24 of 24, meets 8 of 8, its planted faults 7 of 7, wonder 11 of 11. My own faults: see below. |

## Spare capacity: real, not worth holding for (measured)

Round 2 against round 3, turn about, four runs each, both fixed at 2566x1443, load 1.3 to 3.3:

| | Round 2 | Round 3 |
|---|---|---|
| One picture, back to back (middle value) | 5.7 to 5.8 ms | 7.9 to 8.0 ms |
| Drawn twice a frame, late | 0 of about 240 | 0 of 240 |
| Drawn three times, late | 3 to 6 of about 235 | 72 to 73 of about 167 |

So a still picture costs about 38% more, and the whole of it still fits twice into a frame. Three redraws are 24 ms of work in a 16.7 ms frame; they must be late.
The case that matters is the fall. Three whole falls to 10,000 times at full size: 1 to 3 late frames of about 1,810, longest 33 ms, and the resolution never dropped.
Inferred: the extra cost comes from reading more bed layers for every pixel, even at rest. A weaker chip will feel it. A shader without the moving layers, used at rest, would probably win most of it back.

Do not repeat my first set of figures (`run4.txt`): the resolution changed between runs, so it compares different pictures.

## New code (measured unless marked)

**Films.** Four in a row: 7 s, 11 to 13 MB each, page memory the same before and after (4 MB), graphics memory 159 MB, canvas and show put back. Page told it is hidden: stops cleanly. World closed mid-film: stops cleanly. 1991 is out of reach during a film; forced open for 4 s, the film simply holds still for that time.
- *Fault, rare:* a device lost mid-film gives a "finished" film with 0.3 s of black in it, and no word said.
- Read, not run: a film that has been made but not saved is not let go when the world closes (`ui.js:428` never calls `unmake()`), about 12 MB each time.

**Falls.** Device lost in a fall: it recovers and lands on exact sand. Rules changed, or a table held, in a fall: clean. 25 quick stops and starts: exact sand, no errors.
- Memory: 178 MB before, 355 MB at most over seven falls, 290 MB at rest afterwards. The 112 MB left are up to 18 packed sheets that stay until the world closes, even for tables no longer in use. Phone-sized page: 172 MB before, 311 MB with a held table after falls (round 2's peak was 339).

**Pair and dive.** Nine awkward tables (no friction, high friction, no magnets, one, eight, all pushing, two on one spot) and four awkward starts: none threw or hung; slowest 1.5 s, and in the page this runs in a worker.

**A long visit.** 1,000 let go: 130 runs and 1.7 MB of paths kept, 59 frames a second. The 4,097th start is accepted and the oldest goes. Ten minutes away: the demo no longer starts at once.

## The tests still miss things (measured)

I planted eight faults of my own in `meets.mjs`, chosen by reading what it does not look at. It caught one, the twin never found. I did not run the other suites against these, so some may be caught there.

1. **"A lost graphics device comes back" cannot fail this way.** With the rebuild removed, the page is dead (`lost: true`, no words) and the check still says ok: it swallows its own timeout and then measures the last picture left on the canvas. It is also the one check with no planted fault. Fix: fail when the wait fails.
2. `onFail` not passed to the picture, or passed and ignored: not caught. This is round 2's finding 1 returning unseen.
3. Closing that leaves the device and worker alive: not caught; it counts only frames and controls.
4. Sand drawing on behind 1991; sound not stopped when hidden; no way out of an endless start: not caught.

## Lists

**Before Tony judges on an M4 Mac:** nothing from me.

**Before release:**
1. The four test gaps above, the first one first.
2. A device lost mid-film: stop and say so.
3. Drop packed sheets when the table changes or after a rest.
4. Drawing that fails five frames in every six never says so (75 errors in 1.5 s); count failures over a second, not in a row.
5. A real phone, Firefox and Safari. None was tried.

**Before world 2:** the planned `engine/` split; release an unsaved film on closing; the cheaper shader at rest, if world 2 is heavier.

## Not tried

A real hidden tab, a real driver crash (I destroyed the device from the page), a visible window, a film with sound, a visit of real hours, and how any of it looks in motion.
