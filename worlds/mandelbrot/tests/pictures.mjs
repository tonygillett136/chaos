// Not a test: draws the sheets in evidence/, to be looked at. Colours and light are stand-ins.
import*as D from'../model/decimal.js';import*as C from'../model/copies.js';import{orbit}from'../model/deep.js';import{FALLS,at}from'../model/falls.js';import{juliaAt,game,fill}from'../model/julia.js';import{grid,shade}from'./draw.mjs';import{sheet,png,rnd}from'./kit.mjs';
const E=new URL('../evidence/',import.meta.url).pathname,W=384,H=216,ends=[];
for(const f of FALLS){const c=C.copyNear(D.parse(f.x),D.parse(f.y),f.size*.1),ref=orbit(c.c[0],c.c[1],0,c.F.P,c.period),v=s=>{const p=at(f,s);return shade(grid(null,null,p.w,W,H,{ref,ox:p.ox,oy:p.oy,turn:p.turn,max:p.steps}))};sheet(`${E}fall_${f.id}.png`,W,H,4,[0,2,4,6,8,10,12,14,16,18,20,21,22,24,26,28].map(v));ends.push(shade(grid(null,null,3.4*c.size,W,H,{ref,ox:-.6*c.s[0],oy:-.6*c.s[1],turn:c.turn,max:12000})))}
sheet(E+'four_shores.png',W,H,2,[shade(grid(D.parse('-0.6'),D.parse('0'),3.4,W,H,{max:2000})),...ends]);
const J=(x,y)=>{const g=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++)g.push(juliaAt(x,y,((i+.5)/W-.5)*3.6,(.5-(j+.5)/H)*3.6*H/W,2000));Object.assign(g,{W,H,w:3.6});return shade(g)};
const dots=o=>{const p=new Uint8Array(W*H*3).fill(200);for(let i=0;i<o.length;i+=2){const x=Math.floor((o[i]/3.6+.5)*W),y=Math.floor((.5-o[i+1]/3.6*W/H)*H);if(x>=0&&x<W&&y>=0&&y<H)p.fill(30,(y*W+x)*3,(y*W+x)*3+3)}return p};
sheet(E+'one_piece_and_dust.png',W,H,2,[J(-.12,.74),J(-.12,.9),dots(game(-.12256,.74486,20000,rnd(3))),dots(fill(-.12256,.74486,512,2))]);
