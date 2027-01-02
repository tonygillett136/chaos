# Flashing, counted on the drawn picture (the graphics engineer's own sheet)

Begun 1 January 2027, 10:19. In work: the figures are still in the files beside this one and come in here world by world.

## What the limits rest on
- READ at the source: WCAG 2.2, definition of general and red flash thresholds (https://www.w3.org/TR/WCAG22/#dfn-general-flash-and-red-flash-thresholds).
- READ (sentences searched out of the full text, not the whole paper): Fisher and others, "Visually sensitive seizures: An updated review by the Epilepsy Foundation", Epilepsia 2022, doi 10.1111/epi.17175.
  - "A pattern might provoke seizures if there are at least five clearly discernible oscillating stripes (eight if drifting smoothly) brighter than 50 candelas per square meter, enduring for over one-half second."
  - In the other direction: "Drifting gratings that induce both discomfort and a large hemodynamic response do not provoke seizures, presumably because they fail to synchronize the activity they evoke."
  - "Striped patterns are restricted if they last more than 0.5 seconds, occupy at least 25% of the screen at typical viewing distances, and have luminance above 50 candela per meter squared." (guidelines for television, as the review reports them)
  - So stripes that swing to and fro are the worse case, and a picture gliding one way the milder one. The two sentences do not agree fully on gliding stripes.
- SEEN ONLY IN A SEARCH RESULT, paper not opened (the page refused): 2 to 4 cycles a degree as the worst stripes (PMC5438467). That would be stripes of about 5 to 10 px on our page, if 40 px are 1 degree.
- MY INFERENCE: both the 1 degree mean and the 13 px mean can hide such stripes when light and dark cancel out. Single places and 4 px blocks are therefore still worth reading beside them.

## The third limit and falling sand (1 January, 10:44; asked after results)
READ at the source (the passages, not the whole documents):
- W3C, Understanding "Three flashes or below threshold" (WCAG 2.2): "The combined area of flashes occurring concurrently and contiguously means the total area that is actually flashing at the same time. It is calculated by adding up the contiguous area that is flashing simultaneously within any 10 degree angle of view."
- ITU-R BT.1702-3 (2023), guidance for television: harmful patterns are REGULAR ones, "light and dark pairs of clearly discernible stripes", which "may be formed by rows of repetitive elements such as polka dots"; with more than five pairs, over 25 % of the screen if they "change direction, oscillate, flash, or reverse in contrast", over 40 % if they stand. "If the patterns obviously flow smoothly across, into, or out of the screen in one direction they are exempt from restriction."
- Fisher and others 2022: "A large neural response and synchronization of neural activity are both necessary for a PPR."
READ ONLY AS A PICTURE CAPTION, through a reading tool: Hermes and others, Current Biology 2017, 10.1016/j.cub.2017.03.076: noise patterns "do not elicit large gamma oscillations and are also unlikely to trigger epileptiform activity".
NOT FOUND: any source that tested random flicker of elements larger than .1 degree, or a guideline that lets it pass. WCAG's exception names white noise, but only for squares under .1 degree.
CORRECTION of mine: I called the third limit "WCAG's own window". The window is WCAG's; counting places that flash at different moments of the same second, and adding up places that do not touch, is mine and is stricter than the W3C's explanation.
TRIED, `pattern.mjs` (light only, 13 px): of the places with three flashes in the same second, those whose light over that second goes with that of the places 2 to 3 blocks away, the same or the opposite way (mean r squared). Chosen after seeing these cases, so not proven by them. The results are in the answer to the coordinator; the 100 ms idea does not work, because at 3 to 5 flashes a second nearly everything meets within 100 ms.

## Cases on my list for every world before its freeze (kept here from 2 January 2027)
1. The longest quick way, widest to nearest and out again (whole notches, two fingers, held key), true size, over the most contrast.
2. More and "What's going on here?" opened and shut, over the opening picture and at the widest view.
3. More and "What's going on here?" opened at the FULLEST moment of the show and left open 10 s while the show goes on (coordinator, 2 January: two worlds went over a limit that way). The fullest moment is taken from the count of the whole show, and pressed half a second before and after it too.
4. Left alone after the last touch for longer than the slowest movement (Chaos Game 85 s, Attractors 90 s, Magnets and Toy 60 s or more, Forgeries 30 s), or until the figures fall.
5. Less motion switched while the world runs: `calmswitch.mjs`, every Show me.
6. The 1991 screen and a phone-sized screen, on the final page.
