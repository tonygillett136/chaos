// The page's stop when a number comes to rest: gaps between frames and the page's own time, in the butterfly's tree and with the three dials of More. node typed.mjs
import{launch,page,say,load,DESK}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch();say('load',load());
try{const p=await page(b,DESK,{init:setup});say('typed',await p.evaluate(async()=>{const enter=(n,v)=>{n.focus();n.value=v;const a=performance.now();n.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));return+(performance.now()-a).toFixed(1)};
const F=T.world.frame.bind(T.world);let c=[];T.world.frame=d=>{const a=performance.now();F(d);c.push(performance.now()-a)};
const gaps=async(ms,f)=>{const g=[];let l=0,r;c=[];const t0=performance.now();await new Promise(d=>{let n=0;const go=t=>{if(l)g.push(t-l);l=t;if(n++===5)r=f();performance.now()-t0<ms?requestAnimationFrame(go):d()};requestAnimationFrame(go)});c.sort((a,b)=>a-b);return{'handler ms':r,late:g.filter(x=>x>21).length+' of '+g.length,longest:Math.round(Math.max(...g)),'script mid/most':[c[c.length>>1],c.at(-1)].map(v=>+v.toFixed(1))}};
const o={},vis=()=>[...document.querySelectorAll('.sa-num')].filter(e=>e.offsetHeight);await nap(2500);press('One number');await nap(7000);
for(const v of['313.36','229.79','200','160','317.47','313.36'])o['tree '+v]=await gaps(2500,()=>enter(vis()[0],v));
{const d=[...document.querySelectorAll('.sa-dialr')].find(e=>e.offsetHeight);o['dial let go at 316']=await gaps(2500,()=>{d.value=316.1;d.dispatchEvent(new Event('input',{bubbles:true}));const a=performance.now();d.dispatchEvent(new Event('change',{bubbles:true}));return+(performance.now()-a).toFixed(1)})}
o.undo=await gaps(2500,()=>{const a=performance.now();P().bench.store.undo();return+(performance.now()-a).toFixed(1)});
press('Back to the dust');await nap(5000);press('More');await nap(500);const q=vis();o.fields=q.map(e=>e.getAttribute('aria-label')+' '+e.value);
const by=s=>q.find(e=>e.getAttribute('aria-label').startsWith(s));
o['dust rho 313.36']=await gaps(3000,()=>enter(by('rho'),'313.36'));o['dust, beta 2.6']=await gaps(4000,()=>enter(by('beta'),'2.6'));o['dust, sigma 30']=await gaps(4000,()=>enter(by('sigma'),'30'));o['left alone after']=await gaps(3000,()=>0);
return{size:size(),o,errs:ERR()}}));say('page errors',p.errs);await p.end()}finally{await b.close()}
