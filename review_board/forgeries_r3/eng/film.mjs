// Pictures at its own pace. node film.mjs desk|phone
import{launch,page,say,DESK,PHONE}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch(),k=process.argv[2]??'desk';
try{const p=await page(b,k==='phone'?PHONE:DESK,{init:setup});const shot=async n=>{await p.screenshot({path:`shots/${k}_${n}.png`});say(n,await p.evaluate(()=>[+s().t.toFixed(1),s().mode,s().look,P().chip.step,words(),s().level]))};
for(const x of[1,4,8,12,16,21,28,33,38,43,49,56,62,68,72,78,82,88,94]){await p.waitForFunction(x=>s().t>=x,x,{timeout:60000});await shot('a'+String(x).padStart(2,0))}
await p.evaluate(()=>press('more'));await p.waitForTimeout(2000);await shot('b_more');for(const v of['mountain','map','planet']){await p.evaluate(v=>press(v),v);await p.waitForTimeout(5000);await shot('c_'+v)}
await p.evaluate(()=>press('sand'));await p.evaluate(()=>rest());await p.waitForTimeout(1500);await p.evaluate(()=>P().act.rough(10/10));await p.evaluate(()=>rest());await p.waitForTimeout(9000);await shot('d_rough');say('errs',[p.errs,await p.evaluate(()=>ERR())])}finally{await b.close()}
