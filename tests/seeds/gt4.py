import numpy as np, math, time
from numba import njit
from mpmath import mp,mpf
import mpmath as mm
mp.dps=40
# alpha check with known c_inf
ci=mpf('-1.401155189092050612')
def it(n):
    x=mpf(0)
    for i in range(n):x=x*x+ci
    return x
print('alpha seq',[mp.nstr(it(2**k)/it(2**(k+1)),9) for k in range(3,11)])
# Lorenz data
def f(s):x,y,z=s;return np.array([10*(y-x),x*(28-z)-y,x*y-8/3*z])
def rk(s,h):
    k1=f(s);k2=f(s+h/2*k1);k3=f(s+h/2*k2);k4=f(s+h*k3);return s+h/6*(k1+2*k2+2*k3+k4)
def traj(s,dt,n,sub=4):
    o=[s]
    for i in range(n):
        for _ in range(sub):s=rk(s,dt/sub)
        o.append(s)
    return np.array(o)
# SINDy
X=traj(rk(np.array([1.,1,20]),.01),.01,2000);
for noise in(0,.05,.5):
    Y=X+np.random.default_rng(0).normal(size=X.shape)*noise
    dX=(Y[2:]-Y[:-2])/.02;P=Y[1:-1];x,y,z=P.T
    T=np.stack([np.ones_like(x),x,y,z,x*x,x*y,x*z,y*y,y*z,z*z],1);nm='1 x y z xx xy xz yy yz zz'.split()
    W=np.linalg.lstsq(T,dX,rcond=None)[0]
    for _ in range(10):
        W[abs(W)<.3]=0
        for k in range(3):
            b=abs(W[:,k])>0;W[b,k]=np.linalg.lstsq(T[:,b],dX[:,k],rcond=None)[0]
    print('SINDy noise',noise,[' + '.join(f'{W[i,k]:.3f}{nm[i]}' for i in range(10) if W[i,k]) for k in range(3)])
# reservoir
def res(Nr,seed,ntr,dt=.02):
    r=np.random.default_rng(seed);D=traj(r.normal(size=3)*3+np.array([0,0,25.]),dt,1000+ntr+2500)[1000:]
    mu=D[:ntr].mean(0);sd=D[:ntr].std(0);U=(D-mu)/sd
    A=r.uniform(-1,1,(Nr,Nr))*(r.random((Nr,Nr))<6/Nr);A*=.6/abs(np.linalg.eigvals(A)).max();Wi=r.uniform(-1,1,(Nr,3))*.3;b=r.uniform(-1,1,Nr)*.5
    t0=time.time();h=np.zeros(Nr);H=np.zeros((ntr,Nr))
    for i in range(ntr):h=np.tanh(A@h+Wi@U[i]+b);H[i]=h
    g=lambda H:np.concatenate([H,H**2],-1);w=200
    G=g(H[w:]);Wo=np.linalg.solve(G.T@G+1e-6*np.eye(2*Nr),G.T@U[w+1:ntr+1]);tt=time.time()-t0
    u=g(h)@Wo;e=[]
    for i in range(2400):
        e.append(np.linalg.norm(u-U[ntr+i]));h=np.tanh(A@h+Wi@u+b);u=g(h)@Wo
    e=np.array(e);v=np.argmax(e>.4*math.sqrt(3))*dt*.906;return v,tt,(abs(u)<10).all()
for Nr in(100,300,500):
    q=[res(Nr,s,5000) for s in range(10)];print('reservoir',Nr,'valid time median (Lyap times)',round(np.median([a[0] for a in q]),1),'min/max',round(min(a[0] for a in q),1),round(max(a[0] for a in q),1),'train s',round(np.mean([a[1] for a in q]),2),'bounded',sum(a[2] for a in q),'/10')
# OGY Henon
a0,b=1.4,.3;xf=(-.7+math.sqrt(.49+5.6))/2.8;J=np.array([[-2*a0*xf,b],[1.,0]]);w,V=np.linalg.eig(J);iu=np.argmax(abs(w));fl=np.linalg.inv(V)[iu];lu=w[iu]
g=np.array([-xf*xf,0]);print('OGY lambda_u',lu)
ws=[];mx=[]
for s in range(200):
    r=np.random.default_rng(s);x=np.array([r.uniform(-.5,.5),r.uniform(-.5,.5)])
    for _ in range(100):x=np.array([1-a0*x[0]**2+b*x[1],x[0]])
    n=0;c=0;ok=0
    for i in range(20000):
        d=x-xf;dp=-lu*(fl@d)/(fl@g);dp=dp if abs(dp)<.05 else 0
        x=np.array([1-(a0+dp)*x[0]**2+b*x[1],x[0]]);ok=ok+1 if abs(x[0]-xf)<1e-6 else 0
        if ok==20:ws.append(i-20);break
print('OGY |da|<0.05: captured',len(ws),'/200 median wait',np.median(ws),'iterations')
# uncertainty exponent Newton z^3-1 and magnets
@njit
def newt(x,y):
    z=complex(x,y)
    for i in range(200):
        if z==0:return 3
        z=z-(z*z*z-1)/(3*z*z)
        if abs(z-1)<1e-6:return 0
        if abs(z-complex(-.5,.8660254037844386))<1e-6:return 1
        if abs(z-complex(-.5,-.8660254037844386))<1e-6:return 2
    return 3
@njit
def mag(x,y):
    vx=0.;vy=0.;h=.01;n=0
    def ac(x,y,vx,vy):
        ax=-.5*x-.2*vx;ay=-.5*y-.2*vy
        for k in range(3):
            a=1.5*math.cos(k*2.0943951023931953);b=1.5*math.sin(k*2.0943951023931953);dx=a-x;dy=b-y;d=(dx*dx+dy*dy+.09)**1.5;ax+=dx/d;ay+=dy/d
        return ax,ay
    for i in range(12000):
        a1,b1=ac(x,y,vx,vy);a2,b2=ac(x+h/2*vx,y+h/2*vy,vx+h/2*a1,vy+h/2*b1);a3,b3=ac(x+h/2*(vx+h/2*a1),y+h/2*(vy+h/2*b1),vx+h/2*a2,vy+h/2*b2);a4,b4=ac(x+h*(vx+h/2*a2),y+h*(vy+h/2*b2),vx+h*a3,vy+h*b3)
        x+=h*vx+h*h/6*(a1+a2+a3);y+=h*vy+h*h/6*(b1+b2+b3);vx+=h/6*(a1+2*a2+2*a3+a4);vy+=h/6*(b1+2*b2+2*b3+b4)
        if i>4000 and vx*vx+vy*vy<1e-8:break
    m=0;bd=1e9
    for k in range(3):
        d=(x-1.5*math.cos(k*2.0943951023931953))**2+(y-1.5*math.sin(k*2.0943951023931953))**2
        if d<bd:bd=d;m=k
    return m
@njit
def unc(which,eps,n,R,seed):
    np.random.seed(seed);c=0
    for i in range(n):
        x=np.random.uniform(-R,R);y=np.random.uniform(-R,R)
        if which==0:
            a=newt(x,y);c+=(newt(x+eps,y)!=a) or (newt(x-eps,y)!=a)
        else:
            a=mag(x,y);c+=(mag(x+eps,y)!=a) or (mag(x-eps,y)!=a)
    return c/n
for w,nm,E,n,R in((0,'Newton z^3-1',[1e-2,1e-3,1e-4,1e-5],2_000_000,1.5),(1,'magnets',[1e-2,1e-3,1e-4,1e-5],12000,3.)):
    F=[unc(w,e,n,R,1) for e in E];al=np.polyfit(np.log(E),np.log(F),1)[0];print(nm,'uncertain fraction',F,'alpha',al,'boundary dim',2-al,flush=True)
