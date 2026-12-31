// The first minute, event by event: what DESIGN.md says happens is measured here, and does not happen in the control.
import{ok,planted,done}from'./kit.mjs';import{sheet}from'./png.mjs';import{replay,advance,cloneBed,act}from'../model/bed.js';import{initial}from'../model/state.js';import{STORY,PACE,STATIC,TURN_UP}from'../model/places.js';
import{tips,firing,at,SWIMMERS,OPENING}from'../model/excitable.js';import{pieces,differ}from'../model/measure.js';
const s={...initial(),log:STORY.events,t:STORY.from},sec=t=>((t-STORY.from)/PACE).toFixed(1)+' s',b=replay(s),frames=[],WHOLE=n=>n>=55&&n<=85,next=[...STORY.events.slice(3)],keep={};
const shot=()=>{const f=cloneBed(b).f;frames.push((x,y)=>{const i=at(f,x,y),u=f.u[i],v=Math.min(1,f.v[i]*1.3);return[90+130*u+20*v,85+50*u*(1-v)+30*v,75-30*u+70*v]})};
const go=t=>{while(next.length&&next[0].t<=t){const e=next.shift();advance(b,e.t-b.t);keep[e.t]=cloneBed(b);act(b,e)}advance(b,t-b.t)};
shot();let p=pieces(b.f);ok('0 s: one swimmer of its own size, in the left half of the picture',p.length===1&&WHOLE(p[0].n)&&p[0].x>40&&p[0].x<152,JSON.stringify(p));
go(2110);p=pieces(b.f);ok('5 s: cut from nose to tail, it is two halves',p.length===2&&p.every(q=>q.n<45),p.map(q=>q.n).join('+'));shot();
go(2690);p=pieces(b.f);ok('10 s: both halves are whole swimmers',p.length===2&&p.every(q=>WHOLE(q.n)),p.map(q=>q.n).join('+'));shot();
go(4290);p=pieces(b.f);ok('23 s: cut again, there are four, all whole',p.length===4&&p.every(q=>WHOLE(q.n)),p.map(q=>q.n).join('+'));shot();
go(4840);let T=tips(b.f),f=firing(b.f);ok('28 s: let off the crowd, each swimmer has opened into a pair of opposite spirals',T.length===8&&T.reduce((a,t)=>a+t.turn,0)===0&&f>.1,`${T.length} centres, ${(100*f).toFixed(0)}% firing`);shot();
go(5100);let far=0;for(let y=0;y<171;y+=9)for(let x=0;x<304;x+=8)if(b.f.v[at(b.f,x,y)]>.02||b.f.u[at(b.f,x,y)]>.02)far++;ok('30 s: the ripples have reached nearly the whole bed',far/(19*38)>.9,`${(100*far/722).toFixed(0)}% of 722 places`);
go(6490);T=tips(b.f);ok('42 s: still eight centres, as they will stay',T.length===8);shot();
go(7100);shot();go(7700);T=tips(b.f);const cut8=T.length;ok('52 s: after the cut there are more',cut8>=12&&cut8%2===0,`${cut8} centres`);shot();
{const c=cloneBed(keep[6500]);advance(c,1200);ok('control: without the cut there are still eight',tips(c.f).length===8)}
{const c=cloneBed(keep[2100]);advance(c,590);const q=pieces(c.f);ok('control: without the first cut there is still one',q.length===1&&WHOLE(q[0].n))}
{const c=cloneBed(keep[4300]);advance(c,540);ok('control: with the dial left alone there are no spirals',firing(c.f)<.02&&pieces(c.f).length<=4,`${pieces(c.f).length} swimmers`)}
act(b,{do:'rule',rule:SWIMMERS,over:TURN_UP});advance(b,TURN_UP);p=pieces(b.f);const t0=p.length;advance(b,1000);p=pieces(b.f);ok('afterwards: the dial turned up over 20 s tears the spirals into a flock',firing(b.f)<.05&&p.length>=5,`${t0} pieces, ${p.length} a little later`);shot();
{const c=replay({...s,log:STORY.events.slice(0,3)});act(c,{do:'cut',pts:STORY.events[3].pts,w:2});advance(c,600);planted('a cut only two cells wide',pieces(c.f).length!==2,`${pieces(c.f).length} swimmer`)}
sheet(new URL('../evidence/first_minute.png',import.meta.url).pathname,[frames.slice(0,3),frames.slice(3,6),frames.slice(6)],304,171,2);
done(13);
