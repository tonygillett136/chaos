// tools/gate.mjs : n, terrains, out
import{writeFileSync}from'node:fs';
import{ground,land}from'../model/land.js';import{drain,channels,moved,mismatch,network}from'../model/rivers.js';import*as W from'../model/water.js';import*as W32 from'../model/water32.js';import{runDrops,dropRules}from'../model/drops.js';import{mean,spread}from'../model/num.js';import{split}from'../model/almost.js';
const n=+process.argv[2],T=+process.argv[3],doses=process.argv[4]==='doses',out={n,terrains:T,date:new Date().toISOString(),rows:{}};
const G={smooth:{H:.8,relief:0,tilt:.2,grit:1e-4},rough:{H:.8,relief:.03,tilt:.2,grit:0}};
const put=(k,v)=>(out.rows[k]??=[]).push(v),save=()=>{out.summary=Object.fromEntries(Object.entries(out.rows).map(([k,a])=>[k,{mean:+mean(a).toFixed(4),sd:+spread(a).toFixed(4),min:+Math.min(...a).toFixed(4),max:+Math.max(...a).toFixed(4),n:a.length}]));writeFileSync(new URL(`../evidence/gate_${n}${doses?'_doses':''}.json`,import.meta.url),JSON.stringify(out,null,1))};
for(let s=0;s<T;s++){for(const k in G){const g=ground(n,{seed:100+s,...G[k]}),R=W.waterRules();
  const go=(o={},M=W,r=R)=>{const w=M.createWater(g,n,r,{seed:7+s,...o});w.go(w.steps);const h=w.ground(),d=drain(h,n);return{h,c:channels(d),big:channels(d,1/50),d,w}};
  const b=go(),cmp=(name,x)=>{put(`water ${k} ${name}`,moved(b.c,x.c,n));put(`water ${k} ${name} (big rivers, 1/50)`,moved(b.big,x.big,n))};
  if(doses){for(const m of[1,10,100,1000,10000,96000]){// leave out drops 5000..5000+m*1 spread evenly
    const every=Math.floor(R.drops/m),w=W.createWater(g,n,R,{seed:7+s,skipIf:q=>q%every===Math.min(5000,every-1)});w.go(w.steps);cmp('without '+m,{c:channels(drain(w.ground(),n)),big:channels(drain(w.ground(),n),1/50)})}}
  else{cmp('identical',go());cmp('one drop (5000th)',go({skip:5000}));cmp('one drop (first)',go({skip:0}));cmp('other rain',go({seed:1007+s}));cmp('32-bit rounding only',go({},W32));
   put(`water ${k} unrelated land (chance)`,moved(b.c,channels(drain(land(n,.8,5000+s),n)),n));
   const m=network(b.h,n),m0=network(g,n);for(const q of['hack','tail','hollow','pits','joins'])if(k==='rough'){put(`rivers ${q} after`,m[q]);put(`rivers ${q} before`,m0[q])}
   if(k==='rough'){const a=split(drain(g,n),g),z=split(b.d,b.h);for(const q in a){put(`pairs ${q} before`,a[q]);put(`pairs ${q} after`,z[q])}}
   const l=b.w.ledger();put(`ledger water ${k}`,Math.abs(l.waterError));put(`ledger sand ${k}`,Math.abs(l.sandError))}
  save()}
 if(!doses)for(const[k,g]of[['smooth',ground(n,{seed:100+s,H:.8,relief:0,tilt:.3,grit:1e-4})],['rough',land(n,.6,100+s).map(v=>v*.06)]]){const to=Math.round(n*n*3.7),go=(o={})=>{const h=Float64Array.from(g),t=new Float64Array(n*n);runDrops(h,n,dropRules(),{seed:7+s,trace:t,traceFrom:to>>1,...o});return{t,c:channels(drain(h,n))}},b=go();
  for(const[name,o]of[['identical',{}],['one drop',{skip:5000}],['other rain',{seed:1007+s}]]){const x=go(o);put(`drops ${k} ${name} (plan's measure)`,mismatch(b.t,x.t));put(`drops ${k} ${name}`,moved(b.c,x.c,n))}}
 save()}
for(const[k,v]of Object.entries(out.summary))console.log(k.padEnd(52),v.mean,`(${v.min} to ${v.max}) sd ${v.sd} n ${v.n}`);
