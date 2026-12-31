// The named risk: a creature that regrows when cut in half. Yes. Here is the evidence and its controls.
import{ok,planted,done}from'./kit.mjs';import{SWIMMERS as R,OPENING,createField,cloneField,step,at,cut,tips,firing}from'../model/excitable.js';import{pieces,gap}from'../model/measure.js';import{splitLine}from'../model/finder.js';import{dice}from'../model/dice.js';
const N=170,WHOLE=n=>n>=55&&n<=85,seg=(L,w=12)=>{const f=createField(N,N,{wrap:true});for(let y=Math.round(85-L/2);y<85+L/2;y++)for(let x=60;x<60+w;x++){f.u[at(f,x,y)]=x>=60+w/2?1:0;f.v[at(f,x,y)]=x<60+w/2?.5:0}return f},sizes=f=>pieces(f).map(p=>p.n);
const a=step(seg(12),R,2500),b=step(seg(20),R,2500);ok('two different beginnings settle to one size',sizes(a).length===1&&sizes(b).length===1&&Math.abs(sizes(a)[0]-sizes(b)[0])<=8,`from 72 and 120 firing cells to ${sizes(a)} and ${sizes(b)}`);
const p=pieces(a)[0],half=(f,th,off=0)=>{const g=cloneField(f);for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(gap(p.x,x,N,true)*Math.cos(th)+gap(p.y,y,N,true)*Math.sin(th)>off){const i=at(g,x,y);g.u[i]=0;g.v[i]=0}return g};
const whole=(R2,k)=>{const o=[];for(let i=0;i<k;i++)o.push(sizes(step(half(a,(i+.5)/k*2*Math.PI),R2,1500)));return o};
{const o=whole(R,16);ok('half of it wiped away, on a line at any angle: what is left grows whole',o.every(q=>q.length&&q.every(WHOLE)),`16 of 16; sizes ${o.map(q=>q.join('+')).join(' ')}`)}
{const l=splitLine(a,p),go=(rule,w,n=1200)=>{const g=cloneField(a);cut(g,...l[0],...l[1],w);return step(g,rule,n)};const two=sizes(go(R,4)),thin=sizes(go(R,2));
 ok('a drawn cut from nose to tail makes two whole swimmers',two.length===2&&two.every(n=>n>=50&&n<=85),two.join('+'));ok('a cut half as wide closes again',thin.length===1&&WHOLE(thin[0]),thin.join('+'));
 const c=go({...R,g:0},4,2400);ok('control: the same cut with the crowd left out: no size of its own, it floods the bed',firing(c)>.1,`${(100*firing(c)).toFixed(0)}% firing against ${(100*70/N/N).toFixed(1)}%`)}
{const d=dice(5),n=[0,0,0,0];for(let k=0;k<16;k++){const g=cloneField(a),t=d()*Math.PI,x=p.x+(d()-.5)*4,y=p.y+(d()-.5)*12;cut(g,x-25*Math.cos(t),y-25*Math.sin(t),x+25*Math.cos(t),y+25*Math.sin(t),4);n[Math.min(3,pieces(step(g,R,1500)).length)]++}ok('a careless cut, any angle, never kills it and usually makes two',n[0]===0&&n[2]>=9,`none ${n[0]}, one ${n[1]}, two ${n[2]}`)}
{const g=cloneField(a);let one=true,lo=999,hi=0;for(let k=0;k<40;k++){step(g,R,200);const s=sizes(g);one&&=s.length===1;lo=Math.min(lo,s[0]);hi=Math.max(hi,s[0])}ok('left alone it neither divides nor fades',one&&lo>55&&hi<85,`8,000 steps, ${lo} to ${hi} cells`)}
{const g=step(half(a,.2),{...R,g:9},1500);planted('a crowd felt far too strongly',!sizes(g).length||!sizes(g).every(WHOLE))}
{const g=step(half(a,.2),{...R,r:4},1500);planted('a crowd felt only close by',!sizes(g).every(WHOLE)||sizes(g).length!==1,`${sizes(g).length} pieces`)}
done(9);
