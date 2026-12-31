const M='/Volumes/SSD1/code/research/chaos/app_toy2/src/worlds/toy/';const{replay,advance,act,cloneBed}=await import(M+'model/bed.js');const{PRESETS}=await import(M+'model/rules.js');const{tips}=await import(M+'model/excitable.js');
const mk=(how,seed=1,block=20)=>replay({size:[304,171],wrap:true,t:0,log:[{t:0,do:'rule',rule:PRESETS.Ripples,over:0},{t:0,do:'start',how,seed,block}]});
const push=(b,s)=>{for(let i=0;i<b.f.u.length;i++)b.f.u[i]=Math.min(1,b.f.u[i]+s)},end=b=>{const n=tips(b.f,b.rule).length,l=b.f.u.some(v=>v>.1);return l?n+' ends':'still'};
const S=[.02,.05,.1,.2,.4,1];
for(const seed of[48,35]){const base=mk('ridges',seed,5);advance(base,1200);console.log('storm',seed,'ends',tips(base.f,base.rule).length);
for(const s of S){const o=[];for(const d of[0,40,80,120,160]){const b=cloneBed(base);advance(b,d);push(b,s);advance(b,1200);o.push(end(b))}console.log(' one push',s,'at five moments:',o.join(' | '))}
for(const s of[.05,.1])for(const gap of[60,120,200,250]){const b=cloneBed(base);for(let k=0;k<6;k++){push(b,s);advance(b,gap)}advance(b,1200);console.log(' six pushes',s,'every',gap,':',end(b))}}
// one ring, no spirals; press again behind it at different delays
for(const off of[8,14,20]){const o=[];for(const d of[40,60,80,100,120,140,160,180,200,240,300]){const b=mk('blank',1,1);act(b,{do:'draw',pts:[[152,85]],w:9});advance(b,d);act(b,{do:'draw',pts:[[152+off,85]],w:9});advance(b,90);const n=tips(b.f,b.rule).length;advance(b,1300);o.push(d+':'+n+'>'+end(b))}console.log('second press',off,'cells off, after',o.join('  '))}
// push on all the sand behind one flat wave
