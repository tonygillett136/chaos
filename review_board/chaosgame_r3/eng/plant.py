# Ten faults of my own, all at once, in a private copy.
import sys
A=sys.argv[1]+'/app_cg3/src/worlds/chaosgame/'
F=[('stage.js',"begin(bare(px, py), 3)","begin(null, 3)",'the grain, put somewhere, starts from its usual place'),
('sound.js',"for (const l of knock) hop(l);","",'the dice are not heard'),
('world.js',"stage.adopt(); stage.panBy(p[0] - g.p[0], p[1] - g.p[1])","stage.adopt()",'dragging the sand does not move the picture'),
('world.js',"e.shiftKey ? ui.redo() : stage.undo()","stage.undo()",'Ctrl Shift Z undoes instead of redoing'),
('ui.js',"build(dropRule(own(), map), R_.last);","",'Remove this rule does nothing'),
('ui.js',"if (rule) { keepOwn();","if (0) { keepOwn();",'Surprise me does nothing'),
('ui.js',"link(store.toLink())","link('')",'Copy link copies an address with nothing in it'),
('ui.js',"b(W.out, () => stage.out(),","b(W.out, () => {},",'Zoom out does nothing'),
('ui.js',"b(W.less, () => weigh(-1))","b(W.less, () => weigh(1))",'Less sand gives more'),
('words.js',"This tree is made with four rules.","This tree is made with nine rules.",'the show says a wrong number of rules')]
for f,a,b,w in F:
  s=open(A+f).read();n=s.count(a)
  if n!=1: print('DOES NOT FIT',n,w); continue
  open(A+f,'w').write(s.replace(a,b));print('planted:',w)
