// The state made real on its grid: replay, go on, touch, save, put back.
import*as W64 from'./water.js';import{ground}from'./land.js';
const rulesOf=s=>{const{seed,...r}=s.storm;return r};
/** water: which arithmetic, water.js (64-bit) or water32.js. */
export function createPlay(state,water=W64){let w,land,rules,n=state.cells;
 const make=(s,r,saved=null)=>{rules=r;const out=new Set(s.leftOut);w=water.createWater(land,n,r,{seed:s.storm.seed,skipIf:k=>out.has(k),from:saved})};
 const act=(s,q)=>{if(q.set)make(s,{...rules,...q.set},w.save());else w.pour(q.x,q.y,q.v)};
 /** Build the land of a state from nothing. Same bits every time on the same kind of machine. */
 const replay=s=>{n=s.cells;land=ground(n,s.ground);make(s,rulesOf(s));let k=0;for(;k<s.done.length;k++){w.go(s.done[k].at-w.step);act(s,s.done[k])}w.go(s.step-w.step);return play};
 /** Put back a land the store kept, for the state it belongs to. */
 const putBack=(s,kept)=>{n=s.cells;land=ground(n,s.ground);let r=rulesOf(s);for(const q of s.done)if(q.set)r={...r,...q.set};make(s,r,kept);return play};
 const play={replay,putBack,act,go:c=>w.go(c),save:()=>w.save(),get water(){return w},get step(){return w.step}};
 replay(state);return play}
