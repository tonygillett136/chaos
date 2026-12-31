# Seven faults of my own, new for round 2, all put at once into the private copy. Run in the copy.
import os;D=os.getcwd();assert 'scratchpad/cg2copy' in D;A=D+'/app_cg2/src/worlds/chaosgame/'
F=[('stage.js',"begin(bare(px, py), 3)","begin(null, 3)",'the one grain, dropped somewhere, starts from its usual place'),
('sound.js',"for (const l of knock) hop(l);","",'the dice are not heard'),
('stage.js',"game.n > 60 && !paused","true",'the one grain can never be picked up'),
('ui.js',"keep = b('Keep it', () => stage.keep())","keep = b('Keep it', () => {})",'Keep it does nothing'),
('ui.js',"play","play",None),
('world.js',"stage.panBy(p[0] - g.p[0], p[1] - g.p[1])","0",'dragging the sand does not move the eye'),
('world.js',"store.redo() : stage.undo()","stage.undo() : stage.undo()",'Ctrl Shift Z undoes instead of redoing'),
('stage.js',"if (g.n > .3 * g.full","if (g.n > 2 * g.full",'the plant of the one grain never gets up')]
for f,a,b,w in F:
  if not w: continue
  s=open(A+f).read();assert s.count(a)==1,(w,s.count(a));open(A+f,'w').write(s.replace(a,b));print('planted:',w)
