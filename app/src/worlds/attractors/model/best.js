// The best places and moments for the opening and the demo: constants, found and checked by find.js and tests/. Lorenz units throughout.
/** pace: Lorenz units a second. The pinch goes round as one, is on both wings about 5 s after it is let go, and is a marbled butterfly at 15 s. */
export const OPENING={pace:.5,
 pinch:{n:700000,seed:5,x:6.064,y:9.312,z:18.122,size:1.25},
 split:[.23521062078379545,-.2770352442089635,.9316262326365555],
 // right: the turn (degrees, eye and lamp as in dust.js) at which the right wing alone is a blade; whole: at which the whole butterfly is thinnest, which is no blade
 turn:21,turnWhole:43,
 // chosen from 1,500 by find.js: a thousandth of a unit apart, seen apart (half a unit) at 7.6, parted (5 units) at 9.9, on opposite wings for 90% of the 2 units after
 // almost the same: these two start a tenth of a unit apart and part (5 units) at 3.955; a thousand times closer at 12.005; a thousand times closer again at 20.27. Chosen from 6,000 (tests/pairs.mjs)
 twins:{a:[-9.03932003198547,-14.60538159203494,18.28101828621536],gaps:[.1,1e-4,1e-7],parted:[3.955,12.005,20.27]},
 pair:{a:[-3.8587416370903895,-7.248190647212374,9.33155818633458],b:[-3.8577416370903896,-7.248190647212374,9.33155818633458],parted:9.895}};
/** Where Lorenz repeats as rho moves (sigma 10, b 8/3), and where it doubles: by Newton's method on the closed orbit, not by eye. k: tops before the orbit repeats.
 *  Best for a visitor: `wide`. It settles in 3 to 10 units and its first doubling opens a gap you can see. `narrow` is the plan's: 28 times narrower on the dial (1.27 against 35.6, taking the wide one from 214.4 to the end of our dial). */
export const REPEATS={
 wide:{from:250,show:240,k:2,doubles:[229.44155922,218.20940392]},
 middle:{from:166.06,show:160,k:4,doubles:[148.43094747,147.15081576,146.87330781]},
 narrow:{from:100.79497513,show:100.5,k:3,doubles:[99.97965624,99.62855137,99.54711340,99.52935370,99.52553580]}};
