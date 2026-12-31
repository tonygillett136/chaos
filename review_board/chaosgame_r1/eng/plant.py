# plant.py NAME[,NAME]|all: puts faults in the private copy; clean: takes them out. Run from the private copy.
import sys,shutil,os
D=os.getcwd();assert 'scratchpad/cgcopy' in D;A=D+'/app_cg1/src'
F={
'never_softer':('world.js',"if (m > .0215)","if (m > 9)",'the picture never gives way on a slow machine'),
'throw_elsewhere':('stage.js',"twin = [t, x, y, S.SECOND.share, ...S.SECOND.beside, was ? 1 : 0, 2.6]","twin = [t, -x, y, S.SECOND.share, ...S.SECOND.beside, was ? 1 : 0, 2.6]",'a handful falls on the other side from where you pressed'),
'faster_dead':('ui.js',"stage.setSpeed(stage.speed * 2)","stage.setSpeed(stage.speed)",'Faster does nothing'),
'wheel_dead':('world.js',"stage.zoomBy(2 ** (","(2 ** (",'the wheel does nothing'),
'even_dead':('ui.js',"put('weights', { ...e, stem: r.stem });","put('weights', r);",'Even out does nothing'),
'one_sound':('sound.js',"const hz = 146.8 * 2 ** (-Math.min(1.5, Math.abs(bend)) * .55)","const hz = 146.8",'the note never sinks as the stem bends'),
'wrong_plant':('ui.js',"checkRule(asRule(CAT[+v]))","checkRule(asRule(CAT[(+v + 1) % CAT.length]))",'every plant of 1991 is the next one in the list'),
'undo_twin':('stage.js',"flick = 0; const l = lastThrow(); twin = l ? [-99 + poured, l.x, l.y, S.SECOND.share, ...S.SECOND.beside, 1, 1] : NONE.slice();","flick = 0;",'undo of a handful leaves its plant standing'),
'buffers_leak':('picture.js',"for (const b of made) b.destroy(); seen","seen",'closing frees none of its buffers'),
'words_wrong':('words.js',"landed: 'It still makes the same plant.'","landed: 'It makes a different plant.'",'the words after a handful say the opposite'),
'link_no_throws':('model/state.js',"throws:[keys,...s.throws.map(","throws:[keys,...[].map(",'a link forgets the handfuls'),
}
shutil.rmtree(A);shutil.copytree(D+'/src_clean',A)
n=sys.argv[1]
for k in ([] if n=='clean' else F if n=='all' else n.split(',')):
  f,a,b,w=F[k];p=A+'/worlds/chaosgame/'+f;s=open(p).read()
  assert s.count(a)==1,(k,s.count(a));open(p,'w').write(s.replace(a,b));print('planted:',k,'|',w)
