// The chosen still: three pairs of curls, 760 steps after settling, just before the last bare hollow between them closes.
export const STILL={seed:1,block:38,from:120,steps:760,inks:[0,1,2],look:{eye:[.55,2.15,-2],to:[.15,0,-.2],lens:1.75,lamp:[12,165],pool:[-.1,.2,1.7,.1],ambient:.3}};
import{SWIMMERS}from'./model/excitable.js';
/** The swimmer, cut in two and healing: 1,500 steps to grow, 600 to cross the bed, the finger, then a little while. */
export const SWIM={swim:{x:264,y:85,turn:0,ink:0},rule:SWIMMERS,steps:2100,then:[{press:[158.6,86.5,114.7,82.5,4],steps:170}],look:{eye:[-.47,.76,-.93],to:[-.11,0,-.045],lens:1.75,lamp:[13,150],pool:[-.15,.05,.75,.1],exposure:.86}};
