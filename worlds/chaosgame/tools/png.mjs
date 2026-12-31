import fs from'node:fs';import zlib from'node:zlib';
const T=new Uint32Array(256).map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;return c});
const crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^(c>>>8);return~c>>>0};
const chunk=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4,'latin1');d.copy(b,8);b.writeUInt32BE(crc(b.subarray(4,8+d.length)),8+d.length);return b};
/** rgb: W*H*3 bytes. */
export function writePng(file,W,H,rgb){const raw=Buffer.alloc(H*(W*3+1));for(let y=0;y<H;y++)Buffer.from(rgb.buffer,rgb.byteOffset+y*W*3,W*3).copy(raw,y*(W*3+1)+1);
 const h=Buffer.alloc(13);h.writeUInt32BE(W,0);h.writeUInt32BE(H,4);h[8]=8;h[9]=2;fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]))}
/** Reads 8-bit PNGs, palette or RGB(A), any filter, not interlaced. {W,H,rgb} */
export function readPng(file){const b=fs.readFileSync(file);let o=8,W,H,bits,type,pal=null,z=[];while(o<b.length){const n=b.readUInt32BE(o),t=b.toString('latin1',o+4,o+8),d=b.subarray(o+8,o+8+n);if(t==='IHDR'){W=d.readUInt32BE(0);H=d.readUInt32BE(4);bits=d[8];type=d[9]}if(t==='PLTE')pal=d;if(t==='IDAT')z.push(d);o+=12+n}
 const ch={0:1,2:3,3:1,6:4}[type],bpp=Math.max(1,ch*bits>>3),row=Math.ceil(W*ch*bits/8),r=zlib.inflateSync(Buffer.concat(z)),out=new Uint8Array(row*H);
 for(let y=0;y<H;y++){const f=r[y*(row+1)];for(let x=0;x<row;x++){const v=r[y*(row+1)+1+x],A=x>=bpp?out[y*row+x-bpp]:0,B=y?out[(y-1)*row+x]:0,C=x>=bpp&&y?out[(y-1)*row+x-bpp]:0;let p=0;if(f===1)p=A;else if(f===2)p=B;else if(f===3)p=(A+B)>>1;else if(f===4){const q=A+B-C,a=Math.abs(q-A),bb=Math.abs(q-B),c=Math.abs(q-C);p=a<=bb&&a<=c?A:bb<=c?B:C}out[y*row+x]=v+p}}
 const rgb=new Uint8Array(W*H*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*3;if(type===3){const byte=out[y*row+(x*bits>>3)],i=byte>>(8-bits-(x*bits&7))&((1<<bits)-1);rgb.set(pal.subarray(i*3,i*3+3),k)}else for(let c=0;c<3;c++)rgb[k+c]=out[y*row+x*ch+(ch<3?0:c)]}return{W,H,rgb}}
/** Tiles of fields side by side: panels = list of rows of (x,y)=>[r,g,b], all w by h. */
export function sheet(file,rows,w,h,zoom=1,gap=6){const nx=Math.max(...rows.map(r=>r.length)),W=nx*(w*zoom+gap)-gap,H=rows.length*(h*zoom+gap)-gap,o=new Uint8Array(W*H*3).fill(24);
 rows.forEach((r,j)=>r.forEach((f,i)=>{const X=i*(w*zoom+gap),Y=j*(h*zoom+gap);for(let y=0;y<h*zoom;y++)for(let x=0;x<w*zoom;x++){const c=f(x/zoom|0,y/zoom|0),k=((Y+y)*W+X+x)*3;o[k]=c[0];o[k+1]=c[1];o[k+2]=c[2]}}));writePng(file,W,H,o)}
