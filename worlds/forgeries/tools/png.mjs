// Flat pictures for looking at, straight from numbers to PNG.
import{deflateSync,crc32}from'node:zlib';import{writeFileSync}from'node:fs';
export function png(path,w,h,rgb){const raw=Buffer.alloc(h*(w*3+1));for(let y=0;y<h;y++)for(let x=0;x<w*3;x++)raw[y*(w*3+1)+1+x]=Math.max(0,Math.min(255,rgb[y*w*3+x]));
 const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(8+b.length);o.writeUInt32BE(d.length,0);b.copy(o,4);o.writeUInt32BE(crc32(b),4+b.length);return o},hd=Buffer.alloc(13);hd.writeUInt32BE(w,0);hd.writeUInt32BE(h,4);hd[8]=8;hd[9]=2;
 writeFileSync(path,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',hd),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]))}
/** Shaded ground lit from the upper left. mark(i) may return [r,g,b,strength]. up: how much heights are exaggerated */
export function shade(h,n,{up=1,mark=()=>null,scale=1,light=.45}={}){const W=n*scale,o=new Uint8ClampedArray(W*W*3);let m=0;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,a=h[y*n+Math.max(0,x-1)],b=h[y*n+Math.min(n-1,x+1)],c=h[Math.max(0,y-1)*n+x],d=h[Math.min(n-1,y+1)*n+x],gx=(b-a)/2*n*up,gy=(d-c)/2*n*up,l=Math.sqrt(gx*gx+gy*gy+1),v=Math.max(0,(gx*.65+gy*.65+light)/l/Math.sqrt(.845+light*light)*1.0);
  let r=60+175*v,g=48+150*v,q=36+105*v;const k=mark(i);if(k){r+=(k[0]-r)*k[3];g+=(k[1]-g)*k[3];q+=(k[2]-q)*k[3]}
  for(let s=0;s<scale;s++)for(let t=0;t<scale;t++){const p=((y*scale+s)*W+x*scale+t)*3;o[p]=r;o[p+1]=g;o[p+2]=q}}return{w:W,h:W,rgb:o}}
/** Several pictures of one size in rows. */
export function sheet(path,pics,cols,gap=6){const{w,h}=pics[0],R=Math.ceil(pics.length/cols),W=cols*w+(cols-1)*gap,H=R*h+(R-1)*gap,o=new Uint8ClampedArray(W*H*3).fill(20);
 pics.forEach((p,k)=>{const X=k%cols*(w+gap),Y=Math.floor(k/cols)*(h+gap);for(let y=0;y<h;y++)o.set(p.rgb.subarray(y*w*3,(y+1)*w*3),((Y+y)*W+X)*3)});png(path,W,H,o)}
