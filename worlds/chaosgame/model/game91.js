// The Chaos Game of 1991 as it played: sixteen dots, whole-number arithmetic with ten binary places in sixteen bits, on a 560 by 479 picture.
// Written from a description of what the program did (research/02_original_b.md and a reading of the released source); no line is copied.
import{mix}from'./address.js';import{stretch}from'./affine.js';
export const WIDTH=560,HEIGHT=479,ONE=1024;
const cut=x=>Math.trunc(x*ONE)<<16>>16,wrap=x=>x<<16>>16,times=(a,b)=>wrap(a*b>>10);
export const COLOURINGS=['Mono','One Map','Pile up','Two Map','Average','Sum','Overlay','Three Sum','Product'],FLOCKS=['Dots','Rectangle'],DEFAULT={colouring:5,flock:0,trace:true};
const FREE=[2,3,5,6,9,10,11,12,13,14],C=v=>FREE[v%10],R=v=>v&15||15;
/** Weights as the program took them, in 1024ths, the last map taking what is left. Those of a file were first scaled to total one, or made equal if the total was under a thousandth; those built in were used as they stood. */
export function cuts({maps,origin}){const s=origin?1:maps.reduce((a,m)=>a+m[6],0),w=maps.map(m=>s<.001?1/maps.length:m[6]/s);let h=0;const c=w.map(x=>h=Math.trunc(h+x*ONE));c[c.length-1]=ONE;return c}
/** preset: {maps:[[a,b,c,d,e,f,weight]...], window}. The dice are ours: the original's depended on a register it forgot to set, so its exact order of dots cannot be known.
 *  step(n) plays n turns of the flock on `screen` (0 is empty). Faults kept: coefficients cut to 1/1024; a dot that leaves the window recolours the last pixel drawn. */
export function createGame91(preset,{colouring=5,flock=0,trace=true,seed=17}={}){const W=preset.window,real=preset.maps.length&&((W[2]-W[0])/(WIDTH-1)<1/ONE||(W[3]-W[1])/(HEIGHT-1)<1/ONE||W[0]<-15.999||W[2]>15.999||W[1]<-15.999||W[3]>15.999);
 const M=preset.maps.map(m=>real?m.slice(0,6):m.slice(0,6).map(cut)),hi=cuts(preset),B=real?W:W.map(cut),dx=B[2]-B[0],dy=B[3]-B[1],screen=new Uint8Array(WIDTH*HEIGHT),P=[];
 if(flock===0)for(let j=0;j<4;j++)for(let i=0;i<4;i++)P.push([B[0]+dx*(i+.5)/4,B[1]+dy*(j+.5)/4]);else{for(let i=0;i<WIDTH;i++)P.push([B[0]+dx*i/(WIDTH-1),B[1]],[B[0]+dx*i/(WIDTH-1),B[3]]);for(let j=0;j<HEIGHT;j++)P.push([B[0],B[1]+dy*j/(HEIGHT-1)],[B[2],B[1]+dy*j/(HEIGHT-1)])}
 if(!real)for(const p of P){p[0]=Math.trunc(p[0]);p[1]=Math.trunc(p[1])}
 const old=P.map(()=>[0,0]),at=P.map(()=>-1);let turn=0,rolls=0,last=0;
 const colour=(m,o,px)=>{switch(colouring){case 0:return 15;case 1:return C(m);case 2:{let v=(px+1)&15;while(!FREE.includes(v))v=(v+1)&15;return v}case 3:{const c=C(2*(o[0]+m));o[0]=m;return c}case 4:return o[0]=R(2*(o[0]+m));case 5:return o[0]=R(o[0]+m%4+1);case 6:{const c=C(o[0]^o[1]^m);o[1]=o[0];o[0]=m;return c}case 7:{const c=C(o[0]+o[1]+m);o[1]=o[0];o[0]=m;return c}default:{const c=C((o[0]+1)*(o[1]+1)*(m+1));o[1]=o[0];o[0]=c;return c}}};
 const step=(n=1)=>{for(let k=0;k<n;k++){for(let i=0;i<P.length;i++){const p=P[i];if(!trace&&at[i]>=0)screen[at[i]]=0;const r=mix(seed+rolls++)&1023;let j=0;while(r>=hi[j])j++;const m=M[j];
   if(real){const x=m[0]*p[0]+m[1]*p[1]+m[4];p[1]=m[2]*p[0]+m[3]*p[1]+m[5];p[0]=x}else{const x=wrap(times(m[0],p[0])+times(m[1],p[1])+m[4]);p[1]=wrap(times(m[2],p[0])+times(m[3],p[1])+m[5]);p[0]=x}
   const inside=p[0]>=B[0]&&p[0]<=B[2]&&p[1]>=B[1]&&p[1]<=B[3];if(inside)last=Math.trunc((p[1]-B[3])*(HEIGHT-1)/-dy)*WIDTH+Math.trunc((p[0]-B[0])*(WIDTH-1)/dx);const c=colour(j,old[i],screen[last]);if((flock||turn>20)&&(inside||!real)){screen[last]=c;at[i]=last}}turn++}};
 return{screen,step,real,get turn(){return turn}}}
/** Any preset or file as a rule for the modern game. */
export const asRule=p=>{return{maps:p.maps.map((m,i)=>({a:m[0],b:m[1],c:m[2],d:m[3],e:m[4],f:m[5],w:p.equal?1/p.maps.length:Math.min(1,Math.max(0,m[6]))})),stem:null}};
/** The random maps of 1991 (key Z), with our own dice. rnd() gives 0 to 1. Nothing checked that they shrink; `tame` presses each map down to that limit, which the original did not do. */
export function randomMaps(n,window,rnd,tame=null){const u=()=>{const v=2*rnd()-1;return Math.abs(v)<.1?(v<0?-.1:.1)+v:v},cx=(window[0]+window[2])/2,cy=(window[1]+window[3])/2,maps=[];for(let i=0;i<n;i++){const r=u(),s=u(),t=Math.PI*rnd(),q=Math.PI*(.25+.5*rnd()),C=Math.cos(t),S=Math.sin(t),K=Math.cos(q);let m={a:r*C,b:s*(C*K-S),c:r*S,d:s*(S*K+C),e:cx+(rnd()-.5)*.6*(window[2]-window[0]),f:cy+(rnd()-.5)*.6*(window[3]-window[1]),w:.05+.95*rnd()};if(tame){const k=stretch(m);if(k>tame)for(const j of'abcd')m[j]*=tame/k}
  // the shift is where the centre of the window goes, so the pieces stay in sight
  m.e-=m.a*cx+m.b*cy;m.f-=m.c*cx+m.d*cy;maps.push(m)}return{maps,stem:null}}
