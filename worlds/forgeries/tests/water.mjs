// Rain: the books balance, nothing goes negative, any speed is the same storm, hollows fill level, ground dries, 32-bit is enough, and the rivers are rivers.
import{kit,f}from'./kit.mjs';import{readFileSync}from'node:fs';import*as W from'../model/water.js';import*as W32 from'../model/water32.js';import{to64}from'../tools/make64.mjs';import{ground,land}from'../model/land.js';import{drain,channels,moved,network}from'../model/rivers.js';import{split}from'../model/almost.js';import{mean}from'../model/num.js';
const inner=(n,i)=>i%n>0&&i%n<n-1&&i>=n&&i<n*n-n; // the edge ring only collects what runs off

const{check,end}=kit(22),n=96,R=W.waterRules(),G=s=>ground(n,{seed:s,H:.8,relief:.03,tilt:.2,grit:0}),g=G(4),same=(a,b)=>a.every((v,i)=>v===b[i]);
check('water.js is water32.js without the rounding',readFileSync(new URL('../model/water.js',import.meta.url),'utf8')===to64(readFileSync(new URL('../model/water32.js',import.meta.url),'utf8')));
const w=W.createWater(g,n,R,{seed:7});let low=0;for(let i=0;i<6;i++){w.go(Math.round(w.steps/4));low=Math.min(low,...w.h,...w.s)}const l=w.ledger();
check('water: rained = standing + run off + dried',Math.abs(l.waterError)<1e-11,l.waterError);check('sand: cut = laid + carried',Math.abs(l.sandError)<1e-12,l.sandError);check('no depth or load below nothing',low>=0,low);
check('every drop fell',w.dropsFallen===R.drops,w.dropsFallen);check('and brought the rain asked for',Math.abs(w.rained/(R.rain*n*n)-1)<1e-9);
{const h=w.h.slice();w.h[n*50+50]+=1e-6;check('planted: a millionth of a map width of water added is seen',Math.abs(w.ledger().waterError)>1e-9);w.h.set(h)}
{const a=W.createWater(g,n,R,{seed:7}),b=W.createWater(g,n,R,{seed:7});a.go(200);for(let i=0;i<200;i++)b.go(1);check('any speed: 200 steps at once = 1 at a time, bit for bit',same(a.h,b.h)&&same(a.d,b.d))
 const k=a.save();a.go(60);const h=a.h.slice();a.load(k).go(60);check('save, go on, put back, go on: bit for bit',same(a.h,h));const c=W.createWater(g,n,R,{seed:7,from:k});c.go(60);check('and in a new storm made from the saved land',same(c.h,h))}
{const b=new Float64Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=(x+.5)/n-.5,Y=(y+.5)/n-.5;b[y*n+x]=.4*(X*X+Y*Y)}const q=W.createWater(b,n,{...R,cap:0,creep:0,slip:0,dry:0,dryAfter:0},{seed:3});q.go(q.steps*3);let hi=-1,lo=9,c=0;for(let i=0;i<n*n;i++)if(q.h[i]>.005&&inner(n,i)){const t=b[i]+q.h[i];hi=Math.max(hi,t);lo=Math.min(lo,t);c++}check('a hollow fills to a level surface',c>50&&hi-lo<2e-4,`${c} cells, ${(hi-lo).toExponential(1)}`);
 // the volume against the exact bowl: V = pi t^2 / (2 * .4)
 const V=q.h.reduce((s,v,i)=>s+(inner(n,i)?v:0),0)/n/n,t=(hi+lo)/2;check('and holds what a bowl to that level holds',Math.abs(V/(Math.PI*t*t/.8)-1)<.05,f(V/(Math.PI*t*t/.8)))}
{const q=W.createWater(g,n,R,{seed:7});q.go(q.steps);const a=q.ledger().standing;q.go(q.steps);const z=q.ledger().standing;check('the ground dries after the rain',z<.1*a,`${f(a,1)} -> ${f(z,1)}`)}
{const hard={...R,cap:2000,rate:.05,rest:.2,creep:3,rain:.05};const q=W.createWater(ground(n,{seed:2,H:.05,relief:.1,tilt:.5,grit:.01}),n,hard,{seed:1});q.go(q.steps*2);check('the harshest settings stay finite and in balance',q.d.every(Number.isFinite)&&q.h.every((v,i)=>v>=0&&(v<.5||!inner(n,i)))&&Math.abs(q.ledger().waterError)<1e-9)}
{const a=W32.createWater(g,n,R,{seed:7});a.go(a.steps);const b=W.createWater(g,n,R,{seed:7});b.go(b.steps);const m=a.ledger(),A=a.ground(),B=b.ground();let e=0,c=0;for(let i=0;i<n*n;i++){e+=(A[i]-B[i])**2;c+=(B[i]-g[i])**2}
 check('32-bit: water in balance to 1 part in 10,000',Math.abs(m.waterError)<1e-4,m.waterError);check('32-bit: sand in balance to 1 part in 10,000',Math.abs(m.sandError)<1e-4,m.sandError);check('32-bit: the land differs from the reference by under 5% of what the rain did',Math.sqrt(e/c)<.05,f(Math.sqrt(e/c),4))}
const T=8,A=[],Z=[],S0=[],S1=[];for(let s=0;s<T;s++){const b=G(20+s),q=W.createWater(b,n,R,{seed:s});q.go(q.steps*1.4|0);const h=q.ground();A.push(network(b,n));Z.push(network(h,n));S0.push(split(drain(b,n),b));S1.push(split(drain(h,n),h))}
const av=(a,k)=>mean(a.map(v=>v[k]));console.log(`before -> after rain, ${T} lands: Hack ${f(av(A,'hack'))} -> ${f(av(Z,'hack'))}, area tail ${f(av(A,'tail'))} -> ${f(av(Z,'tail'))}, slope-area ${f(av(A,'hollow'))} -> ${f(av(Z,'hollow'))}, drops reaching the edge ${f(av(S0,'edge'))} -> ${f(av(S1,'edge'))}, run ${f(av(S0,'run'))} -> ${f(av(S1,'run'))}`);
check('Hack\'s exponent after rain is in the range of real rivers, .5 to .65',av(Z,'hack')>.5&&av(Z,'hack')<.65,f(av(Z,'hack')));
check('rain makes roads: a drop runs at least 1.4 times as far after as before',av(S1,'run')>1.4*av(S0,'run'),f(av(S1,'run')/av(S0,'run')));check('channels join',Z.every(z=>z.joins>=20),Z.map(z=>z.joins).join(' '));
{const p=ground(n,{seed:1,H:.8,relief:0,tilt:.2,grit:0}),m=network(p,n);check('control: a bare plane has no joins',m.joins===0,m.joins)}
{const q=W.createWater(g,n,{...R,cap:0},{seed:7});q.go(q.steps);const h=q.ground(),a=network(h,n),b=network(g,n);check('control: rain that cannot carry sand leaves the hollows (over half of them)',a.pits>.5*b.pits,`${f(b.pits)} -> ${f(a.pits)}`)}
end();
