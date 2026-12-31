// The two doors.
// 1. Chaos Game to Forgeries, exact. A mountain's outline through points (x0,y0)...(xm,ym) is the attractor of m maps, one for each stretch (Barnsley's fractal
//    interpolation): map i squeezes the whole outline sideways into stretch i, scales it upright by d[i], and tilts it to fit. |d| < 1.
//    With evenly spaced points and D = sum |d| > 1 its dimension is 1 + log(D)/log(m).
import{ln}from'./num.js';
export const MOUNTAIN={x:[0,.25,.5,.75,1],y:[0,.375,.625,.25,0],d:[.5,-.375,.5,.4375]}; // all exact in binary
export function mapsOf({x,y,d}){const m=x.length-1;return d.map((s,i)=>({a:x[i+1]-x[i],e:x[i],c:y[i+1]-y[i]-s*(y[m]-y[0]),d:s,f:y[i]-s*y[0]}))} // (x,y) -> (a x + e, c x + d y + f), for x0 = 0, xm = 1
export const outlineDimension=p=>{const s=p.d.reduce((a,b)=>a+Math.abs(b),0);return s>1?1+ln(s)/ln(p.d.length):1};
/** The outline to a given depth: m^depth + 1 points, left to right. */
export function outline(p,depth){const M=mapsOf(p);let P=[[p.x[0],p.y[0]],[p.x.at(-1),p.y.at(-1)]];for(let k=0;k<depth;k++){const o=[];M.forEach((m,i)=>P.forEach(([x,y],j)=>{if(i&&!j)return;o.push([m.a*x+m.e,m.c*x+m.d*y+m.f])}));P=o}return P}
/** One throw of the chaos game: apply map i. */
export const throwOne=(M,i,[x,y])=>{const m=M[i];return[m.a*x+m.e,m.c*x+m.d*y+m.f]};
// 2. Pendulum to Forgeries, approximate. Where water would run on the magnets' landscape: straight down the slope, no swing. physics: app/src/model/physics.js.
/** Follow the slope from a point to a resting place: its magnet's id, 'none', or null if undecided. */
export function downhill(physics,rules,x,y,wells=physics.wells(rules).wells){const s=[x,y,0,0];for(let k=0;k<20000;k++){for(const w of wells)if((s[0]-w.x)**2+(s[1]-w.y)**2<.0004)return w.end;const a=physics.accel(s,rules),l=Math.sqrt(a[0]*a[0]+a[1]*a[1]);if(l<1e-12)return null;const h=Math.min(.02,.01/l);const b=physics.accel([s[0]+h/2*a[0],s[1]+h/2*a[1],0,0],rules);s[0]+=h*b[0];s[1]+=h*b[1]}return null}
/** Share of starts whose swinging bob ends where water would. starts: [[x,y]...]. */
export function agreement(physics,rules,starts){const W=physics.wells(rules).wells;let ok=0,c=0;for(const[x,y]of starts){const a=downhill(physics,rules,x,y,W),b=physics.run({x,y},rules,400).end;if(a===null||b==='moving')continue;c++;if(a===b)ok++}return{share:ok/c,decided:c,asked:starts.length}}
