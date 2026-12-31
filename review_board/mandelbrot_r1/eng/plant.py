# plant.py NAME[,NAME]|all: puts faults in the private copy; clean: takes them out. Run from the private copy.
import sys,shutil,os
D=os.getcwd();assert 'scratchpad/mancopy' in D;A=D+'/app_man1/src'
F={
'quiet_deaf':('sound.js',"quiet(q) { muted = q;","quiet(q) { muted = false;",'a hidden page is not made silent'),
'wrong_times':('world.js',"inWords(1 / f.size)","inWords(30 / f.size)",'"times smaller" is thirty times too large'),
'link_steps':('world.js',"d.rules.steps = h.steps;","d.rules.steps = null;",'a link forgets the steps that were typed'),
'undo_julia':('world.js',"if (q.rules.set === 'julia') { dipTo(startJulia); return; } const h","const h",'undo and links never bring a Julia set back'),
'pair_words':('world.js',"'One holds together. The other is dust.'","'Both hold together.'",'the words under two sets are wrong'),
'edge_ball':('world.js',"d.markers.b = { x: e.to.x, y: e.to.y };","d.markers.b = { ...d.markers.a };",'the ball put over the edge lies on this side'),
'twins_same':('world.js',"b: [m.b.x, m.b.y] }); startPair","b: [m.a.x, m.a.y] }); startPair",'Set beside set shows the same set twice'),
'ball_rule':('world.js',"one.to = [x * x - y * y + one.c[0], 2 * x * y + one.c[1]];","one.to = [x * x - y * y, 2 * x * y];",'the ball does not follow the rule of its set'),
'press_mirror':('world.js',"speed: Math.max(0, pace) }), spot)","speed: Math.max(0, pace) }), [-spot[0], spot[1]])",'a press falls to the other side of the picture'),
'sound_still':('world.js',"sound?.follow(octaves, speed);","sound?.follow(0, 0);",'the sound does not follow the fall'),
'caps_same':('world.js',"t > 7.5 ? brief(almost.pair.b)","t > 7.5 ? brief(almost.pair.a)",'both sets carry the same numbers'),
}
shutil.rmtree(A);shutil.copytree(D+'/src_clean',A)
n=sys.argv[1]
for k in ([] if n=='clean' else F if n=='all' else n.split(',')):
  f,a,b,w=F[k];p=A+'/worlds/mandelbrot/'+f;s=open(p).read()
  assert s.count(a)==1,(k,s.count(a));open(p,'w').write(s.replace(a,b));print('planted:',k,'|',w)
