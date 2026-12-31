import numpy as np, math
from numba import njit
# double pendulum, equal m,l, g=9.81,l=1 ; Hyperion
@njit
def dp(s,g,L):
    a,b,w,u=s;d=a-b;c=math.cos(d);sn=math.sin(d);D=2-c*c
    # equal masses: 2 a'' + c b'' = -sn u^2 -2g/L sin a ; c a'' + b'' = sn w^2 - g/L sin b
    r1=-sn*u*u-2*g/L*math.sin(a);r2=sn*w*w-g/L*math.sin(b)
    return np.array([w,u,(r1-c*r2)/D,(2*r2-c*r1)/D])
@njit
def rk(s,dt,g,L):
    k1=dp(s,g,L);k2=dp(s+dt/2*k1,g,L);k3=dp(s+dt/2*k2,g,L);k4=dp(s+dt*k3,g,L);return s+dt/6*(k1+2*k2+2*k3+k4)
@njit
def lam(a,b,g,L,T,dt):
    s=np.array([a,b,0.,0.]);p=s.copy();p[0]+=1e-8;S=0.;n=int(T/dt)
    for i in range(n):
        s=rk(s,dt,g,L);p=rk(p,dt,g,L)
        if (i+1)%10==0:
            d=p-s;q=math.sqrt((d*d).sum());S+=math.log(q/1e-8);p=s+d*1e-8/q
    a,b,w,u=s;E=w*w+.5*u*u+w*u*math.cos(a-b)-2*g/L*math.cos(a)-g/L*math.cos(b)
    return S/T,E
for a,b in ((90,90),(120,120),(120,-10),(170,170),(20,20)):
    l,E=lam(math.radians(a),math.radians(b),9.81,1.,20000.,.001);E0=-2*9.81*math.cos(math.radians(a))-9.81*math.cos(math.radians(b));print('dbl pend L=1',a,b,'lambda',round(l,4),'/s','E drift',E-E0)
@njit
def hyp(th,w,n,w2,e):
    # theta'' = -(w0^2/2) (a/r)^3 sin 2(theta-f), mean motion 1; integrate in E
    d0=1e-8;S=0.;dt=2*math.pi/400;P=0.;x=np.array([th,w,th+d0,w])
    def rhs(x,M):
        E=M
        for _ in range(12):E-= (E-e*math.sin(E)-M)/(1-e*math.cos(E))
        r=1-e*math.cos(E);f=2*math.atan2(math.sqrt(1+e)*math.sin(E/2),math.sqrt(1-e)*math.cos(E/2))
        return np.array([x[1],-w2/2/r**3*math.sin(2*(x[0]-f)),x[3],-w2/2/r**3*math.sin(2*(x[2]-f))])
    for i in range(n*400):
        t=(i%400)*dt
        k1=rhs(x,t);k2=rhs(x+dt/2*k1,t+dt/2);k3=rhs(x+dt/2*k2,t+dt/2);k4=rhs(x+dt*k3,t+dt);x=x+dt/6*(k1+2*k2+2*k3+k4)
        if i%10==9:
            dx=x[2]-x[0];dy=x[3]-x[1];q=math.hypot(dx,dy);S+=math.log(q/d0);x[2]=x[0]+dx*d0/q;x[3]=x[1]+dy*d0/q
    return S/(n*2*math.pi)
for th,w in((0.,.5),(1.57,1.),(0.,2.0),(0.3,1.6)):
    l=hyp(th,w,20000,.79,.1);print('Hyperion planar w0^2=.79 e=.1 start',th,w,'lambda (per rad mean anomaly)',round(l,4),'-> 1/lambda days', round(21.276/(2*math.pi)/l,1) if l>0 else None)
# chimera Abrams-Strogatz
N=256;x=np.linspace(-np.pi,np.pi,N,endpoint=False);rng=np.random.default_rng(0);A=.995;al=np.pi/2-.18
th=6*rng.uniform(-.5,.5,N)*np.exp(-.76*x**2)
def F(th):
    z=np.exp(1j*th);h0=z.mean();hc=(z*np.cos(x)).mean();hs=(z*np.sin(x)).mean()
    H=h0+A*(np.cos(x)*hc+np.sin(x)*hs);return -np.imag(np.exp(1j*(th+al))*np.conj(H))
dt=.025;R=[]
for i in range(int(4000/dt)):
    k1=F(th);k2=F(th+dt/2*k1);k3=F(th+dt/2*k2);k4=F(th+dt*k3);th=th+dt/6*(k1+2*k2+2*k3+k4)
    if i==int(2000/dt):t0=th.copy()
w=(th-t0)/2000;m=np.median(w);print('chimera: fraction drifting',(np.abs(w-w[np.argmax(np.abs(np.convolve(np.r_[np.exp(1j*th)]*3,np.ones(9)/9,'same')[N:2*N]))])>1e-3).mean() if False else (np.abs(w-np.round(np.sort(w)[np.argmin(np.diff(np.sort(w),n=20))+10],6))>1e-3).mean(),'w range',w.min(),w.max(),'R',abs(np.exp(1j*th).mean()))
# DP 1+1 site percolation decay delta
@njit
def dps(p,L,T,seed):
    np.random.seed(seed);a=np.ones(L,np.uint8);b=np.zeros(L,np.uint8);out=np.zeros(T)
    for t in range(T):
        for i in range(L):b[i]=1 if (a[i] or a[(i+1)%L]) and np.random.random()<p else 0
        a,b=b,a;out[t]=a.mean()
    return out
for p in(.70,.705485,.711):
    r=sum(dps(p,200000,10000,s) for s in range(3))/3;print('DP site p',p,'local slope t=100..10000',math.log(r[9999]/r[99])/math.log(100),'(delta=0.159464 at pc)')
