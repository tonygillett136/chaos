// Flat pictures for looking at, no graphics chip: an RGB canvas written straight to PNG.
import{deflateSync,crc32}from'node:zlib';import{writeFileSync}from'node:fs';
const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(b.length+8);o.writeUInt32BE(d.length,0);b.copy(o,4);o.writeUInt32BE(crc32(b)>>>0,b.length+4);return o};
export const BED=[196,184,166],RED=[176,62,34],BLUE=[44,72,132],GOLD=[222,196,132],INK=[40,34,30],GREEN=[70,130,116];
export function canvas(w,h,bg=BED){const d=new Uint8Array(w*h*3);for(let i=0;i<w*h;i++)d.set(bg,i*3);const c={w,h,d,
 dot(x,y,k,a=1){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=w||y>=h)return;const i=(x+y*w)*3;for(let j=0;j<3;j++)d[i+j]=d[i+j]*(1-a)+k[j]*a},
 line(x0,y0,x1,y1,k,a=1){const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1));for(let i=0;i<=n;i++)c.dot(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,k,a)},
 box(x,y,q,v,k,a=1){for(let j=0;j<v;j++)for(let i=0;i<q;i++)c.dot(x+i,y+j,k,a)},
 save(f){const r=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)Buffer.from(d.buffer,y*w*3,w*3).copy(r,y*(w*3+1)+1);const H=Buffer.alloc(13);H.writeUInt32BE(w,0);H.writeUInt32BE(h,4);H[8]=8;H[9]=2;writeFileSync(f,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',H),chunk('IDAT',deflateSync(r)),chunk('IEND',Buffer.alloc(0))]))}};return c}
