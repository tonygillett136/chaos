// The opening and the demo: where, when and what. Found by tests/find.mjs and finder.js, proven by tests/story.mjs. All times are steps, all places cells.
import{OPENING,SWIMMERS}from'./excitable.js';
/** The living bed. Drawn over 1,824 grains it gives six grains to a cell, so a ripple is about 125 grains from crest to crest. */
export const BED=Object.freeze([304,171]);
/** Steps shown in a second. A cell under spirals fires once in about 200 steps, 0.6 times a second: well under three flashes. */
export const PACE=120;
/** One finger: the width of a cut that always tells. Two cells closes again; see DESIGN. */
export const BRUSH=4;
const ev=(t,d,o)=>({t,do:d,...o});
/** The first minute, as events of the log. The picture opens at `from`, when the swimmer has reached its own size. */
export const STORY=Object.freeze({from:1500,events:Object.freeze([
 ev(0,'rule',{rule:{...SWIMMERS},over:0}),ev(0,'start',{how:'blank',seed:1,block:1}),ev(0,'swimmer',{x:264,y:85,turn:0}),
 ev(2100,'cut',{pts:[[158.6,86.5],[114.7,82.5]],w:4}),                                                        //  5 s  one becomes two
 ev(2700,'cut',{pts:[[191.5,30.1],[161,61.8]],w:4}),ev(2760,'cut',{pts:[[197,140.4],[163.4,112]],w:4}),       // 10 s  two become four
 ev(4300,'rule',{rule:{...OPENING},over:240}),                                                                // 23 s  they stop minding the crowd
 ev(6500,'cut',{pts:[[28.9,57.2],[132.1,95.2]],w:4})]),                                                       // 42 s  a cut through the spirals
 end:8700});
/** Back again: the dial turned up slowly, and the spirals tear into swimmers. Faster than about 1,000 steps and everything can die. */
export const TURN_UP=2400;
/** Static that settles into a few well-placed spirals. [seed, block, spirals] */
export const STATIC=Object.freeze([[8,56,2],[87,56,4],[58,45,4],[34,45,4],[105,56,4]]);
/** Generations a second for the whole-number rules, so that a cell goes round its colours about once a second. 1991 on its reference machine ran about 6.6. Fast sets off three flashes a second. */
export const PACES=Object.freeze({ripples:120,hodge:8,eat:40,'eat every':8,nluky:10,tube:4,copier:2});
/** No place of the picture may go from light to dark and back more than twice a second, whatever a visitor does. That takes about two generations of a whole-number rule, so there are at least GAP seconds between any two of them, by every way a visitor has; .25 would be enough if the sand went straight from one height to the next, but the count finds places where it swings twice. The ripples change little from one step to the next: for them it is enough to end at the quickest pace that was counted (app/tests/toy/flash.mjs). The show keeps the paces of its own scenes. */
export const GAP=.4,QUICKEST=Object.freeze({ripples:160,swimmers:320});
