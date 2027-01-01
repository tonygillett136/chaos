import{go}from'./kvi.mjs';
await go(async p=>{const f=async(t,ms)=>{let l='';const t0=Date.now();while(Date.now()-t0<ms){const q=await p.said();if(q!==l){console.log('   ',t,((Date.now()-t0)/1000).toFixed(1),q);l=q}await p.w(150)}};
await p.w(3000);await p.locator('.xp-ask').click();await p.w(800);await p.sh('v3_xp');const n=await p.locator('.xp-show').count();p.log('text',await p.evaluate(()=>document.querySelector('.xp-ask')?.parentElement?.innerText?.slice(0,2600)));const names=await p.evaluate(()=>[...document.querySelectorAll('.xp-show')].map(e=>e.parentElement.innerText.replace(/\n/g,' ').slice(0,200)));
for(let i=0;i<n;i++){await p.locator('.xp-show').nth(i).click();p.log('SHOW',i,names[i]);await f('show'+i,3000);await p.sh('v3_s'+i+'a');await f('show'+i,i<2?9000:6500);await p.sh('v3_s'+i+'b')}
await p.locator('.xp-shut').first().click().catch(()=>{});
});
