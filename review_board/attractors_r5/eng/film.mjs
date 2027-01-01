// Pictures at its own pace: the pour, the finished tree, the dial, the way back, the pair. node film.mjs desk|phone
import{launch,page,say,DESK,PHONE}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch(),k=process.argv[2]??'desk';
try{const p=await page(b,k==='phone'?PHONE:DESK,{init:setup});const t=s=>p.waitForTimeout(s*1000),shot=async n=>{const z=Date.now();await p.screenshot({path:`shots/${k}_${n}.png`});say(n,await p.evaluate(()=>[words(),+(P().map.rho??0).toFixed(1),+P().picture.life.table.toFixed(2),P().picture.look.scale]))},press=n=>p.evaluate(n=>press(n),n);
await t(4);await shot('a_dust');await press('Change one number');for(const[n,s]of[['b1',.7],['b2',1],['b3',2],['b4',6],['b5',12],['b6',16],['b7',8],['b8',10]]){await t(s);await shot(n)}
await press('Show flying sand');for(const[n,s]of[['c1',.2],['c2',.5],['c3',.7],['c4',1],['c5',2],['c6',4]]){await t(s);await shot(n)}
await press('Try a tiny change');for(const[n,s]of[['d0',1],['d1',1.5],['d2',3],['d3',5]]){await t(s);await shot(n)}say('errs',[p.errs,await p.evaluate(()=>ERR())])}finally{await b.close()}
