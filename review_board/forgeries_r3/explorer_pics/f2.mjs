import{go}from'./ks.mjs';import{watch,st}from'./lib7.mjs';
const note=p=>p.notes().then(s=>s.split(' / ').filter(q=>/One drop|drop was|Most of|rivers|Gold|gold|hill was/.test(q)).join(' || '));
await go(async p=>{await p.w(1500);await p.open_(true);await p.b('faster');await p.b('faster');await p.idle(30000);await p.w(800);const a=await st(p);await p.sh('f2_0');
for(const[n,ms]of[['hill',17000],['less',17000],['rain',17000],['hill',17000]]){await p.b(n);await watch(p,'f2_'+n+(n==='hill'&&globalThis.h1?'2':''),ms,[700,1800,3500,6000,9500,16000]);if(n==='hill')globalThis.h1=1;console.log(n,'NOTE',await note(p),await st(p))}
for(let i=0;i<4;i++){await p.b('undo');await p.w(500);const t=await p.idle(20000);console.log('undo',i,t,await p.said(),await st(p)===a)}await p.sh('f2_undone')});
