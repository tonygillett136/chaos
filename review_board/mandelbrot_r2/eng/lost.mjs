// The graphics device taken away at awkward moments, on the real page, which mends itself. node lost.mjs [names]
import{launch,page,say,DESK,HOST}from'./lib.mjs';import{setup}from'./setup.mjs';const b=await launch(),only=process.argv[2]?.split(',');
const more=()=>{window.kill=()=>DEV.destroy();window.away=async()=>{for(let i=0;i<300&&P().picture;i++)await nap(4);return!P().picture};window.back=async()=>{for(let i=0;i<120;i++){await nap(100);if(DEVS.made>DEVS.lost&&P().picture)return true}return false};
 window.how=async(ms=1200)=>{const s=P().s;await nap(ms);const h=P().here();return{mode:P().mode,act:P().act,s:[s,P().s].map(v=>+v.toFixed(2)),light:await lit(),waiting:P().waiting,busy:P().busy,rising:P().rising,here:[h.x.slice(0,14),h.w],state:[P().store.state.rules.set,P().store.state.view.w],undo:P().store.canUndo,words:words(),errs:ERR(),unh:window.UNH??[],sorry:document.querySelector('#sorry')?.innerText??''}}};
const X="'-0.74364388703715870475219150611477','0.13182590420531197049313205638514','1e-9'";
const C={
 'falling':`await nap(5000);kill();await back();return how()`,
 'just opened':`kill();await back();return how(2500)`,
 'just after a press':`await nap(4000);P().press(.62,.45);await nap(30);const w=P().busy;kill();await back();return[{working:w},await how(4000)]`,
 'pressed while away':`await nap(4000);kill();const a=await away();const t=P().press(.62,.45);await back();return[{a,taken:t},await how(4000)]`,
 'a typed place while away':`await nap(3000);kill();const a=await away();P().visit({...P().here(),x:'-0.74364388703715870475219150611477',y:'0.13182590420531197049313205638514',w:'1e-9',steps:null});await back();return[{a},await how(4000)]`,
 'a link while away':`await nap(3000);const l=deepLink(${X});await nap(500);kill();const a=await away();W().openLink(l);await back();return[{a},await how(4000)]`,
 'at the edge, two balls':`await nap(1500);press('Two Julia sets');await nap(3500);kill();await back();return how(9000)`,
 'side by side, one changing':`await nap(1500);P().dipTo(()=>{P().startAlmost();P().startPair()});await nap(5000);kill();await back();return how(5000)`,
 'Almost the same pressed while away':`await nap(2500);kill();const a=await away();press('Two Julia sets');await back();return[{a},await how(4000)]`,
 'one Julia set':`await nap(1500);P().dipTo(P().startJulia);await nap(2500);kill();await back();return how(1500)`,
 'climbing':`await nap(9000);press('Zoom out');await nap(1500);kill();await back();return how(1500)`,
 'stopped':`await nap(5000);press('Pause');await nap(300);kill();await back();return how(1500)`,
 'twice, the second while being mended':`await nap(2500);kill();for(let i=0;i<600&&DEVS.made<2;i++)await nap(5);kill();await nap(200);const ok=await back();return[ok,DEVS,await how(2500)]`,
 'twice, a tenth of a second apart':`await nap(2500);kill();for(let i=0;i<600&&DEVS.made<2;i++)await nap(5);await nap(100);kill();await nap(200);const ok=await back();return[ok,DEVS,await how(2500)]`,
 'five, two seconds apart':`const o=[];for(let i=0;i<5;i++){await nap(2000);kill();if(!await back())return['stopped at',i+1,document.querySelector('#sorry')?.innerText];o.push([MEM.mb,MEM.count])}return[o,await how()]`};
try{for(const[k,f]of Object.entries(C)){if(only&&!only.some(o=>k.startsWith(o.replace(/_/g,' '))))continue;const p=await page(b,DESK,{url:HOST,init:`(${setup})();(${more})()`});let r;try{r=await Promise.race([p.evaluate(`(async()=>{${f}})()`),new Promise(r=>setTimeout(r,32000,'32 s, gave up'))])}catch(e){r='THREW '+e.message.slice(0,300)}say('* '+k,r);await p.screenshot({path:`shots/lost_${k.replace(/\W+/g,'_')}.png`});if(p.errs.length)say('   page errors',p.errs.slice(0,3));await p.end()}}finally{await b.close()}
