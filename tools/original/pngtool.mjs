// pngtool.mjs sheet out.png cols a.png b.png ...   contact sheet, half size, for reviewing only
// pngtool.mjs colours a.png ...                    exact colours and pixel counts, top to bottom by count
// Only reads the filter-0 RGB PNGs that chaos.mjs writes.
import fs from 'fs'; import zlib from 'zlib';
const T=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^(c>>>8);return(~c)>>>0};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const b=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(b));return Buffer.concat([l,b,c])};
export function read(f){const b=fs.readFileSync(f);const w=b.readUInt32BE(16),h=b.readUInt32BE(20);const n=b.readUInt32BE(33);const raw=zlib.inflateSync(b.subarray(41,41+n));
 const p=Buffer.alloc(w*h*3);for(let y=0;y<h;y++)raw.copy(p,y*w*3,y*(w*3+1)+1,(y+1)*(w*3+1));return{w,h,p}}
export function write(f,w,h,p){const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih.set([8,2,0,0,0],8);const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)p.copy(raw,y*(w*3+1)+1,y*w*3,(y+1)*w*3);
 fs.writeFileSync(f,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]))}
const [,,cmd,...a]=process.argv;
if(cmd==='sheet'){const [out,cols,...fsx]=a;const C=+cols,cw=640,ch=480,g=8,R=Math.ceil(fsx.length/C),W=C*(cw+g),H=R*(ch+g);const o=Buffer.alloc(W*H*3,255);
 fsx.forEach((f,i)=>{const im=read(f),x0=(i%C)*(cw+g),y0=Math.floor(i/C)*(ch+g);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const s=(Math.floor(y*im.h/ch)*im.w+Math.floor(x*im.w/cw))*3;im.p.copy(o,((y0+y)*W+x0+x)*3,s,s+3)}});write(out,W,H,o)}
if(cmd==='colours')for(const f of a){const im=read(f),m=new Map();for(let i=0;i<im.p.length;i+=3){const k=im.p.subarray(i,i+3).toString('hex');m.set(k,(m.get(k)||0)+1)}
 console.log(f,im.w+'x'+im.h,[...m].sort((x,y)=>y[1]-x[1]).slice(0,+process.env.TOP||16).map(([k,n])=>`#${k}:${n}`).join(' '),m.size>16?`(${m.size} total)`:'')}
