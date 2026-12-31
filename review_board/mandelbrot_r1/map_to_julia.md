# From the map into the Julia set of the same point: three places

By the referee. Tan Lei's theorem, checked here by my own count for these three points.

**What may honestly be said on screen:** "Here the map and this point's own Julia set look more and more alike, the closer you look."
Never "the same": they agree only in the limit. The map keeps tiny black copies of itself at every depth; this Julia set has no black in it at all.

**How to lay one over the other.** For a place c + u on the map, the matching place in the Julia set of c is

    z = c + mu * u

So centre the Julia set on the point z = c (the same number as on the map, not 0). Its view is |mu| times as wide as the map's and turned by the angle of mu.

**My choice: number 3.** Five arms, almost no turn (1.1 degrees), and the closest of the three at 10 times. Number 1 is the closest from 1,000 times on.

## The three points

All three land on the fixed point alpha = (1 - sqrt(1 - 4c)) / 2, so the period is 1. "Steps from c" counts from z = c; counted from 0 it is one more.

| | 1. Three arms | 2. Four arms | 3. Five arms |
|---|---|---|---|
| c, across | -0.251678474925173943466591166495153343106840 | 0.349371783438970306190262315387152282645301 | -0.570584863357661852135503688626326499388185 |
| c, up | 0.766785477663373438269467769378398065524551 | 0.512074445978292255902631775906779405288539 | 0.562236165840929327121113890216465199158402 |
| Steps from c to alpha (from 0) | 9 (10) | 8 (9) | 10 (11) |
| Period | 1 | 1 | 1 |
| mu, across | 1.10795892739149739828 | 0.83253923727212537288 | 1.14748576999652404671 |
| mu, up | 0.28193066190859322696 | -1.18675919010480555748 | 0.02153396197561515887 |
| Scale by | 1.1432663 | 1.4496617 | 1.1476878 |
| Turn by (anticlockwise) | 14.2765 degrees | -54.9494 degrees | 1.0751 degrees |
| Centre of the Julia set | z = c | z = c | z = c |
| The picture repeats every (one arm falls on another) | 1.138945 times, turned 126.9123 degrees | 1.117391 times, turned 85.8416 degrees | 1.080764 times, turned 146.9039 degrees |

The digits come from Newton's method at 400 bits. After the steps given the orbit is on alpha to better than 1e-135, and on no earlier step is it nearer than .29.

## How far apart the two are

The view is 3.4 / zoom wide on the map, and square. Every figure is a share of the width of the view.

- **Sets:** from each dot of one set to the nearest dot of the other, both ways, on 1,200 x 1,200 dots. "Mean", then "worst" (the Hausdorff distance).
- **Landmarks:** the centre of a small copy on the map against the point of the Julia set that it should lie on. The middle one of 400. This still measures where the dots are too coarse.

| Zoom | 1: mean / worst / landmarks | 2: mean / worst / landmarks | 3: mean / worst / landmarks |
|---|---|---|---|
| 10 | 2.1% / 19% / 17% | 2.1% / 17% / 11% | 1.5% / 17% / 13% |
| 1,000 | .12% / 2.0% / .66% | .22% / 3.3% / 1.3% | .16% / 3.0% / 1.3% |
| 100,000 | under .01% / .2% / .020% | under .01% / .2% / .040% | under .01% / .1% / .035% |
| 10 million | below what dots can show / .00034% | the same / .00064% | the same / .00064% |

The dots themselves cannot tell less than about .14% for "worst": the Julia set against itself, moved half a dot, gives that. So the worst figures at 100,000 are at or near that limit.

What the eye sees: at 10 times they are plainly different (the map has its great black discs). At 1,000 times they already look like one picture.

## Where to change over

- **At 1 million times for number 1, 10 million for numbers 2 and 3.** At 1 million the landmarks are off by .003% to .005% of the width, about a tenth of a dot on a screen 2,560 wide. At 100,000 the middle one is off by half a dot to one dot, and one in ten by one to two dots: a fine shimmer could show.
- **Turn and scale first.** Without mu, at 1,000 times the mean difference is 4 to 19 times as large (1.1%, 4.1% and .58%).
- **Colour and relief.** The map's count, begun at z = 0, is one more than the Julia set's, begun at its own place. Take one off, or the colours jump. What is left after that, for nine places in ten: at 1 million times, up to .15 of a step for number 1, .6 for number 2 and 1.4 for number 3; at 10 million, .02, .06 and .17. This is why 2 and 3 should wait. Distances in the Julia set are |mu| times the map's, so measured in view widths they agree as they stand.
- After the change, pull back in the Julia set: the likeness is then lost again, and that is worth seeing. Do not call it the way you came.

## Not checked

The chip's own arithmetic, and how the change looks in sand. The likeness was measured in the square view only. The theorem is as I know it; I did not look up the paper.
