// The bobs now on the bed. Fixed steps only: how often advance() is called changes when a bob is drawn, never where it goes.
import{swing,defaultRules,rulesKey,MAX_TIME}from'./physics.js';
export const MOST=8;                                         // swinging at once
export const SHOWN=2;                                        // finished bobs that obey a change of rules: the picture never shows more than two at rest
export const KEPT=128,FURROWS=32;                             // finished bobs kept, enough for every undo step and the two on show; and those that keep their path
const copyRules=r=>({magnets:r.magnets.map(m=>({...m})),k:r.k,g:r.g,h2:r.h2,step:r.step});
/** run: {id,start,p,s,frac,done,end,t,path} and
 *  steps; endAt (steps taken when it was decided); still (at rest, nothing more to draw); rules and key (what it ran under);
 *  mixed (the rules changed on the way, so its start alone does not replay it). path is x,y,x,y..., one pair a step, start first.
 *  done, end, endAt, rules and key belong to the first journey for good. A finished bob whose resting place is taken away by new rules sets
 *  off again: woken is then true, and its path goes on. lies: where it is now, id|'none'|'moving', or null while on its way. */
export function createSim(rules=defaultRules()){
 let now=copyRules(rules),key=rulesKey(now),auto=1;const runs=[],hear={},emit=(e,r)=>{for(const f of[...(hear[e]??[])])f(r)};
 const T=new WeakMap();                                      // private: the swing, and where its clock and limit stand
 const pace=r=>T.get(r).w.S.c.step,minute=r=>Math.round(MAX_TIME/pace(r));
 const decide=(r,end)=>{r.lies=end;T.get(r).rest=r.steps+minute(r);if(r.done){emit('rested',r);return}r.done=true;r.end=end;r.endAt=r.steps;emit(typeof end==='string'?end:'caught',r)};
 const tock=(r,quiet)=>{const q=T.get(r),w=q.w;if(r.still)return;
  for(let i=0;i<4;i++)r.p[i]=w.s[i];
  if(r.lies===null){const e=w.n>=q.limit?w.last()??'moving':w.go();if(e!==null){decide(r,e);w.drift()}}
  else{if(r.lies!=='moving'&&(w.still()||r.steps>=q.rest)){r.still=true;r.frac=0;return}w.drift()}
  r.steps=w.n;r.t=q.t0+(w.n-q.n0)*pace(r);if(r.lies!=='moving'||r.steps<=q.rest)r.path.push(w.s[0],w.s[1]);if(!quiet)emit('step',r)};
 const settle=r=>{while(!r.still&&r.lies!=='moving')tock(r,true);for(let i=0;i<4;i++)r.p[i]=r.s[i];r.still=true;r.frac=0};
 const finish=r=>{if(r.still)return r;while(r.lies===null)tock(r,true);settle(r);return r};
 const tidy=()=>{for(let i=0;i<runs.length-MOST;i++)if(runs[i].done&&!runs[i].still)settle(runs[i]);
  // a long visit: old furrows have long sunk, so their paths go, and after them the bobs. Starts and endings live on in the state and the patches.
  let n=0;for(let i=runs.length-1;i>=0;i--)if(runs[i].done&&runs[i].still){if(++n>KEPT)runs.splice(i,1);else if(n>FURROWS&&runs[i].path.length>2)runs[i].path=[runs[i].s[0],runs[i].s[1]]}};
 // New rules for one bob already going, from where it is.
 const change=(r,S)=>{const q=T.get(r);q.t0=r.t;q.n0=q.w.n;q.w.use(S);q.key=key;q.limit=q.rest=q.w.n+minute(r)};
 // The finished bobs on show obey the rules of the bed. One still at rest (within half a grain) is left alone; one still caught by the same magnet follows it;
 // any other is woken, once. While it is on its way, further changes only bend its path.
 const rouse=()=>{const S=swing({x:0,y:0},now).S;for(const r of runs.filter(q=>q.done).slice(-SHOWN)){const q=T.get(r);if(r.held||q.key===key)continue;
  const w=q.w,s=w.s,cut=r.lies==='moving'&&r.steps>q.rest;change(r,S);
  const bed=r.still&&s[2]*s[2]+s[3]*s[3]<4e-4&&S.wells.find(h=>(h.x-s[0])*(h.x-s[0])+(h.y-s[1])*(h.y-s[1])<9e-6);if(bed){r.lies=bed.end;continue}
  const was=r.still;r.still=false;if(r.lies===null||w.last()===r.lies)continue;
  if(cut)r.path=[s[0],s[1]];                                 // its path had stopped being kept: begin another, not a line across the gap
  if(was&&s[2]*s[2]+s[3]*s[3]<1e-4){s[0]+=.0006;s[1]+=.0008}  // nothing real balances exactly on a hilltop: a fifth of a grain, once
  r.woken=true;r.lies=null;emit('woken',r)}};
 return{runs,get rules(){return now},
  /** Let go. With {rules} the bob keeps those rules whatever happens to the bed: the held side of a comparison. */
  drop(start,{rules:own}={}){const R=own?copyRules(own):now,w=swing(start,R),st={...start};
   const r={id:start.id??'r'+auto++,start:st,p:w.s.slice(),s:w.s,frac:0,done:false,end:null,t:0,path:[w.s[0],w.s[1]],steps:0,endAt:null,lies:null,woken:false,still:false,rules:R,key:own?rulesKey(R):key,mixed:false,held:!!own};
   T.set(r,{w,key:r.key,n0:0,t0:0,limit:Math.round(MAX_TIME/R.step),rest:0});
   const busy=runs.filter(q=>!q.done);for(let i=0;i<=busy.length-MOST;i++)finish(busy[i]);
   runs.push(r);tidy();emit('drop',r);return r},
  /** Seconds of swing time. The caller sets the pace: screen seconds times SPEED (1.55) times state.speed. */
  advance(seconds){if(!(seconds>0)||seconds===Infinity)return;for(const r of[...runs]){if(r.still)continue;r.frac+=seconds/pace(r);while(r.frac>=1&&!r.still){r.frac-=1;tock(r)}}},
  /** Exactly n steps for every bob still going (the "." key). */
  tick(n=1){for(const r of[...runs]){r.frac=0;for(let i=0;i<n&&!r.still;i++)tock(r)}},
  finish,
  /** New rules act at once on every bob still undecided, and on the finished ones on show, which keep the ending they had. */
  setRules(next){const k=rulesKey(next);if(k===key)return;now=copyRules(next);key=k;for(const r of runs)if(!r.done&&!r.held){change(r,swing(r.start,now).S);if(r.steps>0)r.mixed=true;r.rules=now;r.key=key}rouse()},
  remove(id){const i=runs.findIndex(r=>r.id===id);if(i>=0){runs.splice(i,1);rouse()}return i>=0},
  clear(){runs.length=0},
  on(e,f){(hear[e]??=[]).push(f);return()=>{hear[e]=hear[e].filter(g=>g!==f)}}}}
