// The grains now in the air, 1 to 80, in 64 bits and fixed steps, and the clock on each pair. How often advance() is called changes when a grain is drawn, never where it goes.
import{step,STEP,defaultRules}from'./lorenz.js';import{predict,KNOWN,PARTED}from'./clock.js';
export const TRAIL=128,MOST_AT_ONCE=1;                        // points of trail; Lorenz units one call may cover, so a page left in the background comes back at once
/** run: {id,p:[x,y,z],b:[x,y,z] one step back,trail,at}. pair: {a,b,gap,left,now,most,clock,parted,inside,void}. */
export function createSim(rules=defaultRules()){let R={...rules},known=null,frac=0,n=0;const runs=[],pairs=[],hear={},emit=(e,d)=>{for(const f of[...(hear[e]??[])])f(d)};
 const isOpening=()=>R.s===10&&R.r===28&&R.b===8/3,clock=()=>known??(isOpening()?KNOWN:null);
 const far=(a,b)=>{const x=a.p[0]-b.p[0],y=a.p[1]-b.p[1],z=a.p[2]-b.p[2];return Math.sqrt(x*x+y*y+z*z)};
 const tock=()=>{n++;for(const r of runs){r.b[0]=r.p[0];r.b[1]=r.p[1];r.b[2]=r.p[2];step(r.p,R);if(n%4===0){r.trail.push(r.p[0],r.p[1],r.p[2]);if(r.trail.length>3*TRAIL)r.trail.splice(0,3)}}
  for(const q of pairs){q.now=far(q.A,q.B);if(q.now>q.most)q.most=q.now;if(q.parted===null&&q.now>PARTED){q.parted=(n-q.left)*STEP;q.inside=q.clock&&!q.void?q.parted>=q.clock.from&&q.parted<=q.clock.to:null;emit('parted',q)}}};
 const drop=(g)=>{const r={id:g.id,p:Float64Array.of(g.x,g.y,g.z),b:Float64Array.of(g.x,g.y,g.z),trail:[g.x,g.y,g.z],at:n};runs.push(r);
  const A=g.twin===undefined?null:runs.find(q=>q.id===g.twin&&q.at===n);if(A){const gap=far(A,r);if(gap>0)pairs.push({a:A.id,b:r.id,A,B:r,gap,left:n,now:gap,most:gap,clock:clock()&&predict(gap,clock()),parted:null,inside:null,void:false})}return r};
 return{runs,pairs,get frac(){return frac},get rules(){return R},get time(){return n*STEP},
  /** Follow the state: grains that are new are let go together, grains that have gone are taken away, the rest fly on. again: let every one go afresh (links, undo of a rule). */
  follow(state,{again=false}={}){this.setRules(state.rules);if(again){runs.length=0;pairs.length=0}const want=new Map(state.grains.map(g=>[g.id,g]));for(let i=runs.length-1;i>=0;i--)if(!want.has(runs[i].id))runs.splice(i,1);const have=new Set(runs.map(r=>r.id));for(let i=pairs.length-1;i>=0;i--)if(!have.has(pairs[i].a)||!have.has(pairs[i].b))pairs.splice(i,1);for(const g of state.grains)if(!have.has(g.id))drop(g)},
  /** New rules bend every grain from where it is. A clock already running was set under the old ones, so it is struck out, not quietly moved. */
  setRules(next){if(next.s===R.s&&next.r===R.r&&next.b===R.b)return;R={s:next.s,r:next.r,b:next.b};known=null;for(const q of pairs)if(q.parted===null)q.void=true},
  /** What clock.learn() found for these rules. Pairs let go afterwards get a band. */
  setClock(k){known=k},
  advance(units){if(!(units>0))return;frac+=Math.min(units,MOST_AT_ONCE)/STEP;while(frac>=1){frac-=1;tock()}},
  tick(k=1){frac=0;for(let i=0;i<k;i++)tock()},
  on(e,f){(hear[e]??=[]).push(f);return()=>{hear[e]=hear[e].filter(g=>g!==f)}}}}
