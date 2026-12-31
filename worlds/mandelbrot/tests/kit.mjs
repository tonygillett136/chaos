// Counting, a seeded generator, and flat pictures written straight to PNG. Node only.
import{deflateSync,inflateSync}from'node:zlib';import{writeFileSync,readFileSync}from'node:fs';
let n=0,bad=0;const t0=performance.now();
export const ok=(name,good,note='')=>{n++;if(!good)bad++;console.log(good?'ok  ':'FAIL',name,note)};
export const planted=(name,caught,note='')=>ok('planted fault is noticed: '+name,caught,note);
export const done=want=>{console.log(`${n-bad} of ${n} passed (${want} expected) in ${((performance.now()-t0)/1000).toFixed(1)} s`);process.exit(bad||n!==want?1:0)};
export const rnd=seed=>()=>(seed=seed*48271%2147483647)/2147483647;
const T=new Uint32Array(256).map((_,i)=>{for(let k=0;k<8;k++)i=i&1?0xEDB88320^i>>>1:i>>>1;return i});
export function png(file,w,h,rgb){const raw=Buffer.alloc(h*(w*3+1));for(let y=0;y<h;y++)Buffer.from(rgb.buffer,rgb.byteOffset+y*w*3,w*3).copy(raw,y*(w*3+1)+1);const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]);let c=~0;for(const v of b)c=T[(c^v)&255]^c>>>8;const o=Buffer.alloc(12+d.length);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(~c>>>0,8+d.length);return o};
 const H=Buffer.alloc(13);H.writeUInt32BE(w);H.writeUInt32BE(h,4);H[8]=8;H[9]=2;writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',H),ch('IDAT',deflateSync(raw)),ch('IEND',Buffer.alloc(0))]))}
/** A sheet of pictures. */
export function sheet(file,W,H,cols,pics){const rows=Math.ceil(pics.length/cols),g=6,w=cols*(W+g)-g,h=rows*(H+g)-g,o=new Uint8Array(w*h*3).fill(90);pics.forEach((p,i)=>{const X=(i%cols)*(W+g),Y=(i/cols|0)*(H+g);for(let y=0;y<H;y++)o.set(p.subarray(y*W*3,(y+1)*W*3),((Y+y)*w+X)*3)});png(file,w,h,o)}
/** Read a PNG of 8 bits or a palette, not interlaced. {w,h,at(x,y)->[r,g,b]}. */
export function readPng(file){const b=readFileSync(file);let p=8,w,h,bits,kind,pal;const parts=[];while(p<b.length){const n=b.readUInt32BE(p),t=b.toString('latin1',p+4,p+8),d=b.subarray(p+8,p+8+n);if(t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);bits=d[8];kind=d[9];if(d[12])throw new Error('interlaced')}else if(t==='PLTE')pal=d;else if(t==='IDAT')parts.push(d);p+=12+n}
 const ch={0:1,2:3,3:1,4:2,6:4}[kind],raw=inflateSync(Buffer.concat(parts)),row=Math.ceil(w*ch*bits/8),bpp=Math.max(1,ch*bits/8),o=Buffer.alloc(row*h);for(let y=0;y<h;y++){const f=raw[y*(row+1)];for(let x=0;x<row;x++){const v=raw[y*(row+1)+1+x],a=x>=bpp?o[y*row+x-bpp]:0,u=y?o[(y-1)*row+x]:0,c=x>=bpp&&y?o[(y-1)*row+x-bpp]:0;let q=0;if(f===1)q=a;else if(f===2)q=u;else if(f===3)q=(a+u)>>1;else if(f===4){const e=a+u-c,A=Math.abs(e-a),B=Math.abs(e-u),C=Math.abs(e-c);q=A<=B&&A<=C?a:B<=C?u:c}o[y*row+x]=v+q}}
 return{w,h,at(x,y){if(kind===3){const i=o[y*row+(x*bits>>3)]>>(8-bits-(x*bits&7))&((1<<bits)-1);return[pal[3*i],pal[3*i+1],pal[3*i+2]]}const i=y*row+x*ch;return ch<3?[o[i],o[i],o[i]]:[o[i],o[i+1],o[i+2]]}}}
