// Does the graphics chip run the same rule? Its numbers, read back, against the 64-bit model. python3 tools/slot.py -- node app/tests/toy/chip.mjs
import{launch,AT}from'./page.mjs';
let bad=0,n=0;const ok=(name,yes,say)=>{n++;if(!yes)bad++;console.log(yes?'pass':'FAIL',name,'|',say)},e=v=>v.toExponential(1),show=o=>`largest ${e(o.most)}, mean ${e(o.mean)}, ${o.side} cells on the other side of firing`;
const b=await launch(),p=await b.newPage();p.on('pageerror',x=>console.log('page:',x.message));p.on('console',m=>m.type()==='error'&&!/favicon|404/.test(m.text())&&console.log('console:',m.text()));
try{await p.goto(AT+'tests/toy/chip.html');await p.waitForFunction(()=>window.ok,null,{timeout:30000});
 const near=(A,B)=>A.length===B.length?Math.max(...A.map(q=>Math.min(...B.map(r=>Math.hypot(q.x-r.x,q.y-r.y))))):Infinity;
 for(const[s,k,t]of[[5,38,100],[5,38,800],[8,56,3000]]){const r=await p.evaluate(a=>spirals(...a),[s,k,t]),d=near(r.tips64,r.tipsChip);ok(`spirals, seed ${s}, ${t} steps`,r.to64.most<.02&&r.tips64.length>1&&d<=1&&!r.errs.length,`${show(r.to64)}; ${r.tips64.length} centres, farthest apart ${d.toFixed(2)} cells; 32 bits on the processor: ${show(r.cpu32to64)} ${r.errs}`)}
 const w=await p.evaluate(()=>spirals(5,38,800,.0002));ok('planted: b out by .0002 is seen',w.to64.most>.02,show(w.to64));
 const s=await p.evaluate(()=>swimmer(600));ok('a swimmer, 600 steps, feeling the crowd',s.to64.most<.02&&s.alone[1].length===1&&!s.errs.length,`${show(s.to64)}; cells ${JSON.stringify(s.alone)} ${s.errs}`);ok('cut in two on the chip, both halves grow whole',s.halves.length===2&&s.halves.every(c=>c>=55&&c<=90),s.halves.join('+'));
 const z=await p.evaluate(()=>swimmer(600,.02));ok('planted: g out by .02 is seen',z.to64.most>.02,show(z.to64));
const c=await p.evaluate(()=>cutting());ok('a finger drawn at real pace, then 300 steps',c.to64.most<.02&&c.tips[1]===c.tips[0]+2&&c.tips[2]===c.tips[1]&&!c.errs.length,`${show(c.to64)}; centres before, after (64 bits), after (chip) ${c.tips} ${c.errs}`);
 const y=await p.evaluate(()=>cutting(.5));ok('planted: a finger half a cell wider is seen',y.to64.most>.02,show(y.to64));
}finally{await b.close()}
console.log(`${n-bad} of ${n}`);process.exit(bad||n!==9?1:0);
