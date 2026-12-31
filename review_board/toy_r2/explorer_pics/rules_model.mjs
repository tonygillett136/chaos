const M='/Volumes/SSD1/code/research/chaos/app_toy2/src/worlds/toy/model/';const{replay,advance,act,cloneBed}=await import(M+'bed.js');const{PRESETS}=await import(M+'rules.js');
const mk=(rule,how,seed=1,block=20)=>replay({size:[304,171],wrap:true,t:0,log:[{t:0,do:'rule',rule,over:0},{t:0,do:'start',how,seed,block}]});
const n=b=>{let k=0;for(let y=1;y<=171;y++)for(let x=1;x<=304;x++)k+=b.g.c[y*306+x]>0;return k},same=(a,b)=>a.g.c.every((v,i)=>v===b.g.c[i]);
for(const k of['Hodge','Eat','NLUKY','Tube','LIFE','BRAIN']){const R=PRESETS[k];console.log('\n'+k,'long wave=random',same(mk(R,'ridge'),mk(R,'1991')),'handful=random',same(mk(R,'handful'),mk(R,'1991')),'swimmers=one cell',same(mk(R,'swimmers'),mk(R,'one')));
for(const h of['square','diamond','ring','one']){const b=mk(R,h);const o=[n(b)];for(const t of[1,10,60,200]){advance(b,t-b.t);o.push(n(b))}const c=cloneBed(b);advance(c,1);console.log(' ',h,o.join(' '),same(b,c)?'STOPPED':'')}}
// spread of a one-cell difference
for(const k of['Hodge','NLUKY','Tube','Eat, crisp','LIFE','BRAIN']){const b=mk(PRESETS[k],'1991');advance(b,200);const c=cloneBed(b);act(c,{do:'flip',x:150,y:85});const o=[];for(const t of[1,20,60,150,300]){while(c.t<200+t){advance(b,1);advance(c,1)}let d=0;for(let y=1;y<=171;y++)for(let x=1;x<=304;x++)d+=b.g.c[y*306+x]!==c.g.c[y*306+x];o.push(t+':'+d)}console.log('flip',k,o.join(' '))}
// rule swap that keeps cells
for(const[x,y]of[['Hodge','NLUKY'],['NLUKY','Tube'],['Tube','Hodge'],['Hodge','Eat, crisp'],['NLUKY','LIFE'],['NLUKY','BRAIN'],['Eat, crisp','Hodge']]){const b=mk(PRESETS[x],'1991');advance(b,200);act(b,{do:'rule',rule:PRESETS[y],over:0});const a=n(b);advance(b,200);const c=cloneBed(b);advance(c,1);console.log('swap',x,'>',y,a,n(b),same(b,c)?'STOPPED':'lives')}
