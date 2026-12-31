# Nine faults of my own, all put at once into a private copy of the world's files. The suites are told to serve them with SRC=folder. python3 plant.py FOLDER
import sys;D=sys.argv[1]+'/';assert 'scratchpad/for2src' in D
F=[('world.js',"redo: () => travel('redo', YOURS.redone)","redo: () => {}",'Redo does nothing'),
('world.js',"s.pace = Math.min(4, s.pace * 2)","s.pace = Math.min(4, s.pace)",'Faster does nothing'),
('world.js',"exact({ at: chip.step, x: clamp(at.x","exact({ at: chip.step, x: clamp(1 - at.x",'the rain of the hand falls on the other side of the land'),
('sound.js',"m * .9 * v","0 * v",'the rivers are never heard'),
('world.js',"restart(s.storm + 1)","restart(s.storm)",'the show begins again with the same storm'),
('world.js',"if (e.button || e.shiftKey)","if (e.button)",'Shift no longer turns the land, it rains instead'),
('world.js',"2 ** (clamp(e.deltaY","2 ** (-clamp(e.deltaY",'the wheel goes the wrong way'),
('ui.js',"() => act.restore(k.id)","() => {}",'a kept land does not come back'),
('world.js',"{ seed: s.storm, skip: skip() }), p =","{ seed: s.storm, skip: -1 }), p =",'after a lost device the drop left out falls after all')]
for f,a,b,w in F:
  s=open(D+f).read();assert s.count(a)==1,(w,s.count(a));open(D+f,'w').write(s.replace(a,b));print('planted:',w)
