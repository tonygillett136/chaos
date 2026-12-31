// Pictures at its own pace. node film.mjs desk|phone
import{launch,page,say,DESK,PHONE}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch(),k=process.argv[2]??'desk';
try{const p=await page(b,k==='phone'?PHONE:DESK,{init:setup});let at=0;const to=async(s,n)=>{await p.waitForTimeout(Math.max(0,(s-at)*1000));at=s;await p.screenshot({path:`shots/${k}_${n}.png`});say(n,await p.evaluate(()=>[+S().t.toFixed(1),S().mode,S().game?.n??'',S().game?.state??'',words(),P().level]))};
for(const s of[1,8,20,32,45,62])await to(s,'a'+String(s).padStart(2,0));
at=0;await p.evaluate(()=>press('One grain'));for(const s of[2,6,12,18,24,28,31,34,40])await to(s,'b'+String(s).padStart(2,0));
at=0;await p.evaluate(()=>S().throwAt(1.2,-1.5));for(const s of[1,4])await to(s,'c'+s);
at=0;await p.evaluate(()=>press('More'));await to(3,'d1');await p.evaluate(()=>choose('Set of rules',7));at=0;await to(4,'d2');say('errs',[p.errs,await p.evaluate(()=>ERR())])}finally{await b.close()}
