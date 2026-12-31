# Nine faults of my own, all put at once into the private copy. Run in the copy.
import os;D=os.getcwd();assert 'scratchpad/for1copy' in D;A=D+'/app_for1/src/worlds/forgeries/'
F=[('world.js',"redo: () => travel('redo', YOURS.redone)","redo: () => {}",'Redo does nothing'),
('world.js',"s.pace = Math.min(4, s.pace * 2)","s.pace = Math.min(4, s.pace)",'Faster does nothing'),
('world.js',"exact({ at: chip.step, x: at.x, y: at.y","exact({ at: chip.step, x: 1 - at.x, y: at.y",'the rain of the hand falls on the other side of the land'),
('sound.js',"m * .9 * v","0 * v",'the rivers are never heard'),
('world.js',"restart(s.storm + 1)","restart(s.storm)",'the show begins again with the same storm'),
('world.js',"(g.seed + 1) >>> 0","(g.seed + 0) >>> 0",'Other sand does nothing'),
('world.js',"2 ** (clamp(e.deltaY","2 ** (-clamp(e.deltaY",'the wheel goes the wrong way'),
('ui.js',"() => act.restore(k.id)","() => {}",'a kept land does not come back'),
('world.js',"{ seed: s.storm, skip: skip() }), p =","{ seed: s.storm, skip: -1 }), p =",'after a lost device the drop left out falls after all')]
for f,a,b,w in F:
  s=open(A+f).read();assert s.count(a)==1,(w,s.count(a));open(A+f,'w').write(s.replace(a,b));print('planted:',w)
