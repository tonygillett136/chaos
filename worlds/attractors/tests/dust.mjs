// The opening's dust: when it tears, when it is a butterfly, when the colours are lost, and what the turn really does.
import*as D from'../model/dust.js';import{defaultRules,STEP}from'../model/lorenz.js';import{OPENING}from'../model/best.js';import{ok,planted,done,near}from'./kit.mjs';
const R=defaultRules(),P=OPENING.pinch,sec=s=>Math.round(s*OPENING.pace/STEP),n=40000;
const story=(at,seed,dir,R)=>{const d=D.pinch(n,at,seed,dir),ref=D.reference(defaultRules(),5e5),o={};let t=0;for(const s of[0,2,4,5,6,10,15,30,40]){D.flow(d,R,sec(s-t));t=s;const m=D.measure(d,ref);o[s]={spread:m.spread,right:m.right,like:m.like,apart:D.apart(d)}}o.d=d;return o};
const s=D.stretch(P,R,2.2);ok('the frozen colour split is the direction that will be stretched most',s.dir.every((v,i)=>near(v,OPENING.split[i],1e-9)),`stretched ${s.times.toFixed(0)} times by 4.4 s`);
const a=story(P,P.seed,OPENING.split,R),f=o=>[0,2,4,5,6,10,15,30].map(k=>`${k}s ${o[k].spread.toFixed(1)}/${(100*o[k].right).toFixed(0)}%/${o[k].like.toFixed(2)}/${o[k].apart.toFixed(2)}`).join('  ');
console.log('     spread / on the right / like the finished butterfly / colours apart\n     '+f(a));
ok('goes round as one, all on one wing at 2 s and still a short arc at 4 s',a[2].spread<2&&(a[2].right<.02||a[2].right>.98)&&a[4].spread<4);
ok('torn across both wings by 5 s, each colour mostly keeping to its own',a[5].spread>8&&a[5].right>.25&&a[5].right<.75&&a[5].apart>.9);
ok('at 15 s it is over half the finished butterfly, and still marbled',a[15].like>.5&&a[15].like>5*a[5].like&&a[15].apart>.25);ok('by 30 s it is the butterfly, and the colours are nearly lost',a[30].like>.8&&a[30].apart<.2,`left at 40 s ${a[40].apart.toFixed(2)}`);
{const b=story(P,99,OPENING.split,R),c=[2,5,15].every(k=>near(a[k].spread,b[k].spread,.6)&&near(a[k].like,b[k].like,.03));ok('another seed tells the same story',c)}
{const z=story(P,P.seed,OPENING.split,{...R,r:20});ok('control: at rho 20 no tear on to both wings by 30 s, and it shrinks to a point',z[40].spread<1&&[5,10,15,30].every(k=>z[k].right<.02||z[k].right>.98),`spread at 40 s ${z[40].spread.toFixed(2)}`)}
{const w=D.stretch(P,R,2.2).dir,c=[w[1],-w[0],0],m=Math.hypot(...c),q=story(P,P.seed,c.map(v=>v/m),R);ok('control: split across another direction, the tear does not part the colours',q[5].apart<a[5].apart-.2,`${q[5].apart.toFixed(2)} against ${a[5].apart.toFixed(2)} at 5 s`)}
{const d=a.d,b=D.thinnest(d.p),wing=side=>{const o=[];for(let i=0;i<d.n;i++)if(side*d.p[3*i]>1)o.push(d.p[3*i],d.p[3*i+1],d.p[3*i+2]);return Float64Array.from(o)},r=wing(1),t=D.thinnest(r),wide=Math.max(...Array.from({length:36},(_,i)=>D.blade(r,5*i).shadow.thin)),e=t.dust,g=t.shadow;
 ok('THE PLAN IS WRONG HERE: the whole butterfly is never a thin blade',b.dust.thin>8&&b.dust.thin/b.dust.long>.28&&near(b.turn,OPENING.turnWhole,3),`thinnest at ${b.turn} degrees: ${b.dust.long.toFixed(1)} by ${b.dust.thin.toFixed(1)}, shadow ${b.shadow.long.toFixed(1)} by ${b.shadow.thin.toFixed(1)}`);
 ok('but one wing is, with its shadow a wing: at the opening turn',near(t.turn,OPENING.turn,2)&&e.long/e.thin>11&&g.thin/wide>.75,`turn ${t.turn}: wing ${e.long.toFixed(1)} by ${e.thin.toFixed(1)}, its shadow ${g.long.toFixed(1)} by ${g.thin.toFixed(1)} (widest it ever gets ${wide.toFixed(1)})`);
 const q=D.blade(r,OPENING.turn+90);planted('a quarter turn away it is no blade',q.dust.thin>10,q.dust.thin.toFixed(1))}
{const x=new Float64Array(2000),y=new Float64Array(2000);for(let i=0;i<2000;i++){const t=i/2000*40-20,w=(i*7919%2000)/1000-1;x[i]=t*.8-w*.6;y[i]=t*.6+w*.8}const z=D.sizes(x,y);ok('the ruler measures a known strip, 40 by 2, middle nine tenths',near(z.long,36,.5)&&near(z.thin,1.8,.1),z.long.toFixed(1)+' '+z.thin.toFixed(2))}
done(12);
