# is there a page that lives in each recording, second by second? One in which nothing changes counts nothing, whatever its zero says. SHOW=1 prints every second
# A page that stands still has sand running and its dots shifting: some group changes by at least one step in every second. A 1991 screen, or a hung page, changes in none.
import gzip,sys,os,re
bad=0
for f in sys.argv[1:]:
    d=gzip.open(f).read(); Z=4+(192*108 if '.fine.' in f else 96*54)*3; n=len(d)//Z; name=f.split('/')[-1]
    if n<300: print('TOO SHORT',name,n); bad=1; continue
    p=[d[i*Z+5:(i+1)*Z:3] for i in range(0,n,15)]
    step=[sum(1 for a,b in zip(x,y) if a!=b) for x,y in zip(p,p[1:])]; sec=[max(step[i:i+4]) for i in range(0,len(step)-3,4)]; big=max(sum(1 for a,b in zip(x,y) if abs(a-b)>2) for x,y in zip(p,p[1:]))
    if os.environ.get('SHOW'): print(name,'groups that change, each second:',*sec,'| most by more than 2:',big)
    dead=[i for i,x in enumerate(sec) if x<50]
    still=os.path.exists(re.sub(r'(\.fine)?\.gz(\.void)?$','.still',f))      # the page was paused, by its own button: it may stand dead still after it has changed
    if big<20 or (len(dead)>1 and not still): print('NOTHING MOVES',name,'seconds',dead,'most',big); bad=1
sys.exit(bad)
