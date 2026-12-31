// The same storm up to a moment, then every later drop somewhere else: what a run of random numbers put out of step would do. node later_drops.mjs CELLS LAND ROUGH
const R='../../../app/src/worlds/forgeries/';
const {createWater,waterRules}=await import(R+'model/water32.js'),{ground}=await import(R+'model/land.js'),{drain,channels,moved}=await import(R+'model/rivers.js'),{OPENING}=await import(R+'model/best.js'),{roughGround}=await import(R+'model/state.js');
const [,,N,seed,rough]=process.argv,n=+N,rules={...waterRules(),...OPENING.rules},g=Float32Array.from(ground(n,+rough?roughGround(+rough,+seed):{...OPENING.ground,seed:+seed}));
const fin=w=>{w.go(w.steps-w.step);const h=w.ground();return{h,c:channels(drain(h,n))}},base=fin(createWater(g,n,rules,{seed:7}));
for(const at of[0,.05,.1,.2,.5,.8]){const w=createWater(g,n,rules,{seed:7});w.go(Math.round(at*w.steps));const r=fin(createWater(g,n,rules,{seed:8,from:w.save()}));let b=0;for(let i=0;i<n*n;i++)if(r.h[i]!==base.h[i])b++;console.log(JSON.stringify({n,seed,rough,sameUntil:at,riversMoved:+(100*moved(base.c,r.c,n)).toFixed(2),cellsDiffer:+(100*b/n/n).toFixed(1)}))}
