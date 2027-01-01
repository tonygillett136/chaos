import{go}from'./ks.mjs';
await go(async p=>{const t0=Date.now();let was='',n=0;const T=[2,17,24,34,43,51,57,63,66,67.5,69,71,74,78,82,85,87,89,92,96,100,104,108];while(Date.now()-t0<110000){const s=(Date.now()-t0)/1000,q=await p.said();if(q!==was){console.log(s.toFixed(1),'SAYS',q);was=q}if(s>=T[n]){await p.sh('f1_'+String(T[n]).padStart(3,'0'));n++}await p.w(200)}console.log(await p.st())});
