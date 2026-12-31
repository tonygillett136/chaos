// Chosen places, seeds and moments, from tools/opening.mjs run on 1,024 cells in 32-bit (evidence/opening_seed9.json). Times are seconds at 240 steps a second.
// Smooth dunes, so that every line on the land is the rain's own work. The same rivers stand at 768 and 1,024 cells (tests/forgeries/lands.mjs); 768 costs .42 as much.
export const OPENING={ground:{seed:4,H:.8,relief:0,tilt:.25,grit:0,dune:.035,wind:.0003},storm:7,rules:{creep:.8},cells:768};
/** The opening of 30 December, on rough hills: evidence/opening_seed9*. */
export const ROUGH={ground:{seed:9,H:.8,relief:.03,tilt:.2,grit:0,dune:0,wind:0},storm:7,cells:1024,stepsPerSecond:240};
/** When things happen in the opening storm. */
export const MOMENTS={rivulets:6,firstRiver:10,everythingFlows:21,rainStops:25,twins:27,dry:36};
/** Ridges on the land as it stands at MOMENTS.twins: let one drop go here and one a cell to the side (turn: 0 right, 2 down).
 *  runs: how far each goes; ends: how far apart they stop, in map widths. Look them up again with almost.ridges on the live land before use: 0.7 s in a worker. */
export const RIDGE={x:.322,y:.182,runs:[.914,.999],ends:.457};
/** The same for ROUGH. */
export const RIDGES=[
 {x:.22216796875,y:.14892578125,turn:2,size:1/1024,runs:[1.095,.907],ends:.476},
 {x:.62646484375,y:.12451171875,turn:2,size:1/1024,runs:[1.106,.243],ends:.648},
 {x:.32666015625,y:.44873046875,turn:2,size:1/1024,runs:[.862,.590],ends:.476}];
/** Other lands seen to make good rivers (looked at, 256 cells). */
export const LANDS=[9,4,1];
/** Smooth ground, where the rain decides and not the hills: the place to try another storm. */
export const SMOOTH={seed:9,H:.8,relief:0,tilt:.2,grit:1e-4,dune:0,wind:0};
