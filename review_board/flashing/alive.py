# Does the picture move in every quarter of each recording? One that stands still counts nothing, whatever its zero says (BUILD.md, 2 January). After close/alive.py by Mandelbrot's builder, which looks at the recording as a whole.
import gzip,sys
bad=0
for f in sys.argv[1:]:
    d=gzip.open(f).read(); Z=4+(192*108 if f.endswith('.fine.gz') else 96*54)*3; n=len(d)//Z
    if n<300: print('TOO SHORT',f.split('/')[-1],n); bad=1; continue
    for q in range(4):
        a,b=5+(n-5)*q//4,5+(n-5)*(q+1)//4; p=[d[i*Z+5:(i+1)*Z:3] for i in range(a,b,max(1,(b-a)//20))]
        most=max(sum(1 for s,t in zip(x,y) if abs(s-t)>2) for x,y in zip(p,p[1:]))
        if most<20: print('NOTHING MOVES in quarter',q+1,'of',f.split('/')[-1],most); bad=1
sys.exit(bad)
