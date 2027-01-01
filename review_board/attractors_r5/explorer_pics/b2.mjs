import{go,num,line,clip}from'./kq.mjs';import{mk}from'./lib5.mjs';
await go(async p=>{const{log,st,f,has}=mk(p,line);await p.w(2500);await p.btn('More');await p.w(500);const N=(await p.evaluate(()=>[...document.querySelectorAll('#controls input[type=text]')].map(e=>e.getAttribute('aria-label')))).find(x=>/rho/.test(x));log(await has());
await num(p,N,350);await f('350',5000);await p.sh('b2_350');await p.btn('Try a tiny change');await f('compare after 350',15000);await p.sh('b2_cmp350');log(await has());await p.btn('Start them closer');await f('closer',17000);await p.sh('b2_closer');
await p.btn('Undo');await f('undo',1500);await p.btn('Undo');await f('undo',1500);await p.btn('Undo');await f('undo',3000);await p.sh('b2_undone');
await num(p,N,14);await f('14',3500);await p.btn('Try a tiny change');await f('compare after 14',4000);await p.btn('Remove both grains');await f('removed',2500);log(await has());
await num(p,'beta','8/3');await num(p,'sigma',16);await f('sigma 16',3000);await p.btn('More');await p.btn('Change one number');await f('change one number after sigma',5000);await p.sh('b2_sigma');await p.btn('Try a tiny change');await f('compare from the tree',9000);await p.sh('b2_tree');
await p.btn('More');await p.btn('One value');await p.w(1200);const G='Growth (r)';for(const v of[0,5,3.7])
{await num(p,G,v);await f('r '+v,3500)}});
