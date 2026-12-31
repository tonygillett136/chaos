# same parameters as the look test: slim-fractal depth; grain colours as drawn; twins; shaken hook; watershed; own map colour purity
import numpy as np, numba as nb, time, sys
sys.argv=['x']
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()): from look1 import *
part=__import__('os').environ.get('P','ABCD')
@nb.njit(parallel=True)
def split(a,b,y,h,m,T):
    n=len(a);o=np.zeros((n,m+1),np.int8)
    for i in nb.prange(n):
        for j in range(m+1):
            x=a[i]+(b[i]-a[i])*j/m; yy=y[i];u=v=0.;c=-1
            for q in range(int(T/h)):
                x,yy,u,v=step(x,yy,u,v,h)
                if q%8==0 and (u*u+v*v)/2+Vn(x,yy)<PASS-.01: c=near(x,yy);break
            o[i,j]=c if c>=0 else 9
    return o
if 'A' in part:
    for h in (.02,.01):
        n=60000;y=rng.uniform(-3,3,n);a=rng.uniform(-3,3,n);b=a+1e-2;out=[]
        for d in range(3,14):
            o=split(a,b,y,h,10,80.);i,j=np.nonzero(o[:,1:]!=o[:,:-1]);w=(b-a)/10;K=len(a)
            if d>3: out.append((d,K,round(float(np.log10(len(i)/K)),3)))
            q=rng.permutation(len(i))[:12000];i,j=i[q],j[q];a,b,y=a[i]+w[i]*j,a[i]+w[i]*(j+1),y[i]
        print("step",h,"cut dimension (error 1e-d, parents, dim)",out,flush=True)
if 'B' in part:   # grains: colour = bilinear sample of map at grain centre
    @nb.njit(parallel=True)
    def grain(C):
        n=len(C);o=np.zeros((n,3))
        for i in nb.prange(n):
            x,y=C[i];tx=(x+H)/(2*H)*N-.5;ty=(y+H)/(2*H)*N-.5;ix=np.floor(tx);iy=np.floor(ty);fx=tx-ix;fy=ty-iy;w=np.zeros(3)
            for a in range(2):
                for b in range(2):
                    q=run32((ix+a+.5)/N*2*H-H,(iy+b+.5)/N*2*H-H,.04,700); w[own(q[0],q[1])]+=(fx if a else 1-fx)*(fy if b else 1-fy)
            t=run(x,y,.01,4000);tr=own(t[0],t[1]); o[i]=np.array((w.max(),(0. if np.argmax(w)==tr else 1.),w[tr]))
        return o
    for R in (2.,3.):
        n=60000;r=np.sqrt(rng.random(n))*R;t=rng.random(n)*2*np.pi;o=grain(np.c_[r*np.cos(t),r*np.sin(t)])
        print("grains r<%g: blended from two or more magnets' pigment (purest share <.9): %.3f; main pigment is the wrong magnet: %.4f; right pigment under half: %.4f"%(R,(o[:,0]<.9).mean(),o[:,1].mean(),(o[:,2]<.5).mean()),flush=True)
if 'C' in part:   # demo twin, exactly look.js twin(), then live at several frame rates
    seed=7
    def rnd():
        global seed; seed=seed*48271%2147483647; return seed/2147483647
    @nb.njit
    def tw(x,y):
        p=(x,y,0.,0.);q=(x+GR,y,0.,0.);tp=0.
        for i in range(1000):
            p=step(*p,.03);q=step(*q,.03)
            if tp==0 and np.hypot(p[0]-q[0],p[1]-q[1])>.3: tp=i*.03
        return near(p[0],p[1]),near(q[0],q[1]),tp
    found=[]
    while len(found)<200:
        a=rnd()*6.283;r=1.5+rnd()*.9;x,y=r*np.cos(a),r*np.sin(a)
        if x>1.9 or y>1.7 or y<-1.5: continue
        m,k_,tp=tw(x,y)
        if m!=k_ and 4.5<tp<9: found.append((x,y,tp,m,k_))
    print("the demo twin",[round(float(v),4) for v in found[0]])
    for nm,h in (("60 Hz",1.55/240),("30 Hz",1.55/120),("120 Hz",1.55/480),("dt cap 20 Hz",1.55*.05/4)):
        A_=[(live(x,y,h)[2],live(x+GR,y,h)[2]) for x,y,*_ in found]; print("  live",nm,"demo twin ends",A_[0],"; of 200 such twins: end pair as planned",sum(a==f[3] and b==f[4] for (a,b),f in zip(A_,found)),"still part",sum(a!=b for a,b in A_),flush=True)
    q=[(own(*run32(x,y,.04,700)[:2]),own(*run32(x+GR,y,.04,700)[:2])) for x,y,*_ in found]; print("  map f32 gives same pair for",sum(a==f[3] and b==f[4] for (a,b),f in zip(q,found)),"of 200")
if 'D' in part:
    @nb.njit(parallel=True)
    def sh(As,w,n0,n1,ns,N_=300):
        o=np.empty((len(As),ns))
        for z in nb.prange(len(As)*ns):
            i=z//ns;Am=As[i];np.random.seed(z);s=np.zeros(8);s[0]=2*np.random.random()-1;s[1]=2*np.random.random()-1;s[4]=1.;hh=2*np.pi/w/N_;S=0.
            def f(t,s):
                x,y,u,v,a,b,c,d=s;ax=-k*(x-Am*np.cos(w*t))-g*u;ay=-k*y-g*v;bx=-k*a-g*c;by=-k*b-g*d
                for m in range(3):
                    p=M[m,0]-x;r=M[m,1]-y;R=p*p+r*r+h2;r3=R**-1.5;e=3*(p*a+r*b)*R**-2.5
                    ax+=p*r3;ay+=r*r3;bx+=-a*r3+p*e;by+=-b*r3+r*e
                return np.array((u,v,ax,ay,c,d,bx,by))
            for n in range(n0+n1):
                for q in range(N_):
                    t=q*hh;a=f(t,s);b=f(t+hh/2,s+hh/2*a);c=f(t+hh/2,s+hh/2*b);d=f(t+hh,s+hh*c);s=s+hh/6*(a+2*b+2*c+d)
                r=np.sqrt((s[4:]**2).sum());s[4:]/=r
                if n>=n0: S+=np.log(r)
            o[i,z%ns]=S/(n1*2*np.pi/w)
        return o
    for w in (2.,2.5,3.):
        As=np.array([2.,4.,6.,8.]);o=sh(As,w,3000,600,20)
        for a,x in zip(As,o): print("hook a",a,"w",w,"chaotic after 3000 periods: %d of 20, mean exponent %.3f"%((x>.05).sum(),x[x>.05].mean() if (x>.05).any() else 0),flush=True)
