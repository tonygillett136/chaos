// Three small changes, one land, one storm (page's exact 32-bit rules on the processor). node onecell.mjs CELLS LAND ROUGH COUNT GRAIN(map widths)
const R='../../../app/src/worlds/forgeries/';
const {createWater,waterRules}=await import(R+'model/water32.js'),{ground}=await import(R+'model/land.js'),{drain,channels,moved}=await import(R+'model/rivers.js'),{OPENING}=await import(R+'model/best.js'),{roughGround}=await import(R+'model/state.js');
const [,,N,seed,rough,count,grain]=process.argv,n=+N,M=n*n,rules={...waterRules(),...OPENING.rules},g=Float32Array.from(ground(n,+rough?roughGround(+rough,+seed):{...OPENING.ground,seed:+seed}));
const run=(o={},g1=g)=>{const w=createWater(g1,n,rules,{seed:7,...o});w.go(w.steps);const h=Float64Array.from(w.ground());return{h,c:channels(drain(h,n))}};
let z=12345;const rnd=()=>(z=z*48271%2147483647)/2147483647;const base=run();
let lo=1e9,hi=-1e9;for(const v of base.h){lo=Math.min(lo,v);hi=Math.max(hi,v)}
const cmp=(q,at)=>{let bit=0,s=0,mx=0,t6=0,t4=0;for(let i=0;i<M;i++){const e=Math.abs(q.h[i]-base.h[i]);if(e)bit++;if(e>1e-6)t6++;if(e>1e-4)t4++;s+=e*e;mx=Math.max(mx,e)}return{rivers:100*moved(base.c,q.c,n),anyBit:100*bit/M,over1e6:100*t6/M,over1e4:100*t4/M,rms:Math.sqrt(s/M),max:mx}};
const sum=(name,a)=>{const f=k=>{const v=a.map(q=>q[k]).sort((x,y)=>x-y);return{mid:+v[v.length>>1].toPrecision(3),most:+v.at(-1).toPrecision(3)}};console.log(JSON.stringify({name,tried:a.length,riversUnchanged:a.filter(q=>!q.rivers).length,rivers:f('rivers'),anyBit:f('anyBit'),over1e6:f('over1e6'),over1e4:f('over1e4'),rms:f('rms'),max:f('max')}))};
console.log(JSON.stringify({n,seed,rough,steps:Math.round(rules.steps/(1024/n)),relief:hi-lo,grain:+grain,volDrop:rules.rain/rules.drops,sameAgain:cmp(run())}));
const C=[],D=[];for(let i=0;i<+count;i++){const x=1+Math.floor(rnd()*(n-2)),y=1+Math.floor(rnd()*(n-2)),g1=g.slice();g1[y*n+x]=Math.fround(g1[y*n+x]+ +grain);C.push(cmp(run({},g1)));D.push(cmp(run({skip:Math.floor(rnd()*rules.drops)})))}
sum('one cell raised, same rain',C);sum('one drop left out, others the same',D);sum('other rain',[8,9,10].map(s=>cmp(run({seed:s}))));
