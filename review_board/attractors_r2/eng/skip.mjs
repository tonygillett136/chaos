// The hidden grains left out: does any pixel change where the builder's test does not look? Phone, 2560x1440, a pair flying, a lone grain, after a sudden jump of the eye. By hand, frame by frame.
import{launch,page,say,BIG,PHONE,ATT}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch();
try{for(const[n,o]of[['big',BIG],['phone',PHONE]]){const p=await page(b,o,{url:ATT+'?still=1',init:setup});say(n,await p.evaluate(async()=>{const w=T.world,q=P(),pic=q.picture,run=async s=>{for(let i=0,m=Math.round(s*60);i<m;i++){w.frame(1/60);if(i%6===5)await T.device.queue.onSubmittedWorkDone()}},rows=[];
const cmp=async k=>{const one=async h=>{pic.look.hide=h;pic.frame(0);return pic.seen()},a=await one(false),c=await one(true);delete pic.look.hide;let d=0,f=0;for(let i=0;i<a.length;i++){if(a[i])f++;if(a[i]!==c[i])d++}const L=pic.look;rows.push([k,'far '+Math.hypot(...L.cam.map((v,i)=>v-L.tgt[i])).toFixed(2),'full '+f,'other '+d])};
await run(1);await cmp('1 s');await run(1.5);await cmp('2.5');for(let i=0;i<18;i++){await run(1.3);await cmp((3.8+1.3*i).toFixed(1))}
q.same();await run(3);await cmp('pair 3 s');await run(6);await cmp('pair 9 s');
const L=pic.look,far=L.cam;for(const[k,e]of[['jump close',[-.3,.7,-.6]],['jump inside',[0,.9,-.1]],['jump far',far]]){L.cam=e;await cmp(k)}
return{size:size(),rows,errs:ERR()}}));await p.end()}}finally{await b.close()}
