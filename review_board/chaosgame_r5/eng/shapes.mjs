// What is held after many shapes: every shape of the list three times over, "Surprise me" 60 times, 20 rounds of the show unseen. Graphics MB, objects, heap after collection. node shapes.mjs
import{launch,page,say,DESK}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch();
const heap=async p=>{const c=await p.context().newCDPSession(p);await c.send('HeapProfiler.enable');await c.send('HeapProfiler.collectGarbage');await c.send('HeapProfiler.collectGarbage');const r=await c.send('Runtime.getHeapUsage');await c.detach();return[+(r.usedSize/1e6).toFixed(1),+((r.backingStorageSize??0)/1e6).toFixed(1)]};
try{const p=await page(b,DESK,{init:setup}),m=async k=>say(k,{'graphics MB, objects':await p.evaluate(()=>[MEM.mb,MEM.count]),'heap used, arrays MB':await heap(p),'elements':await p.evaluate(()=>document.querySelectorAll('*').length),listeners:await p.evaluate(()=>LIS.n)});
await p.waitForTimeout(3000);await m('open, 3 s');await p.evaluate(()=>{P().ui.open(true)});
const n=await p.evaluate(()=>[...document.querySelectorAll('.mp select')].find(s=>s.getAttribute('aria-label')==='Shape').options.length);say('shapes in the list',n);
for(let r=1;r<=3;r++){await p.evaluate(async n=>{for(let i=0;i<n;i++){choose('Shape',i);await nap(150)}},n);await p.waitForTimeout(1500);await m('all shapes, round '+r)}
for(let r=1;r<=2;r++){await p.evaluate(async()=>{for(let i=0;i<30;i++){press('Surprise me');await nap(200)}});await p.waitForTimeout(1500);await m('30 surprises, '+r)}
await p.evaluate(()=>{S().again();T.manual=true});for(let r=1;r<=4;r++){await p.evaluate(async()=>{for(let i=0;i<400*30;i++){const f=S().frame(1/30);P().picture.words(f);if(i%15===0){P().picture.show(f);await P().picture.done()}}});await m('the show, minutes '+[S_(r)].join())}
say('errs',[p.errs,await p.evaluate(()=>ERR())]);await p.end()}finally{await b.close()}
function S_(r){return(r*400/60).toFixed(0)}
