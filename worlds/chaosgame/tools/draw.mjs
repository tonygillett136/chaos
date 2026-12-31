// Flat pictures for judging shapes: sand on the plain bed, coloured by map. Not the look of the world.
import{writePng}from'./png.mjs';import{gates,lay}from'../model/address.js';import{box,seat}from'../model/rules.js';
export const INK=[[214,176,96],[74,150,132],[186,84,52],[52,78,150],[150,130,160],[120,140,70],[200,140,120],[90,110,120]];
/** tiles: rows of {rule, n, view, xy, who}. Each tile w by h. */
export function tile(o,X,Y,w,h,W,rgb){const r=o.rule,p=o.start??seat(r),g=o.xy?o:lay(r.maps,o.n??60000,{start:p,turns:o.turns??40}),b=o.view??box(r);if(!b)return;const s=Math.min((w-16)/(b[2]-b[0]),(h-16)/(b[3]-b[1])),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;const c=new Float32Array(w*h),k=new Float32Array(w*h*3);
 for(let i=0;i<g.xy.length/2;i++){const x=Math.floor(w/2+(g.xy[2*i]-cx)*s),y=Math.floor(h/2-(g.xy[2*i+1]-cy)*s);if(x<0||y<0||x>=w||y>=h)continue;const q=y*w+x,ink=INK[(g.who?g.who[i]:1)%8];c[q]++;for(let j=0;j<3;j++)k[q*3+j]+=ink[j]}
 const base=[126,116,104];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=y*w+x,o2=((Y+y)*W+X+x)*3,a=c[q]?1-Math.exp(-c[q]*.9):0;for(let j=0;j<3;j++)rgb[o2+j]=base[j]*(1-a)+(c[q]?k[q*3+j]/c[q]*(.75+.25*Math.min(1,c[q]/6)):0)*a}}
export function sheet(file,rows,w=300,h=300){const nx=Math.max(...rows.map(r=>r.length)),W=nx*(w+6),H=rows.length*(h+6),rgb=new Uint8Array(W*H*3).fill(20);rows.forEach((r,j)=>r.forEach((o,i)=>{if(o)tile(o,i*(w+6),j*(h+6),w,h,W,rgb)}));writePng(file,W,H,rgb)}
