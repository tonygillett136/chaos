import numpy as np, math
from numba import njit
@njit
def lor(s,o):
    x,y,z=s[0],s[1],s[2]; o[0]=10*(y-x);o[1]=x*(28-z)-y;o[2]=x*y-8/3*z
    for k in range(3):
        a,b,c=s[3+k],s[6+k],s[9+k]
        o[3+k]=10*(b-a);o[6+k]=(28-z)*a-b-x*c;o[9+k]=y*a+x*b-8/3*c
@njit
def ros(s,o):
    x,y,z=s[0],s[1],s[2]; o[0]=-y-z;o[1]=x+.2*y;o[2]=.2+z*(x-5.7)
    for k in range(3):
        a,b,c=s[3+k],s[6+k],s[9+k]
        o[3+k]=-b-c;o[6+k]=a+.2*b;o[9+k]=z*a+(x-5.7)*c
@njit
def spec(f,s0,dt,n,trans,every):
    s=np.zeros(12);s[:3]=s0
    for i in range(3): s[3+4*i]=1
    k1=np.zeros(12);k2=np.zeros(12);k3=np.zeros(12);k4=np.zeros(12);S=np.zeros(3);T=0.
    for i in range(n+trans):
        f(s,k1);f(s+dt/2*k1,k2);f(s+dt/2*k2,k3);f(s+dt*k3,k4)
        s=s+dt/6*(k1+2*k2+2*k3+k4)
        if (i+1)%every==0:
            for k in range(3):
                for j in range(k):
                    d=0.
                    for r in range(3): d+=s[3+3*r+k]*s[3+3*r+j]
                    for r in range(3): s[3+3*r+k]-=d*s[3+3*r+j]
                q=0.
                for r in range(3): q+=s[3+3*r+k]**2
                q=math.sqrt(q)
                for r in range(3): s[3+3*r+k]/=q
                if i>=trans: S[k]+=math.log(q)
            if i>=trans:T+=dt*every
    return S/T
for seed in (1.,2.,3.):
    L=spec(lor,np.array([seed,1.,20.]),.002,50_000_000,50000,10);print('Lorenz T=1e5',L,'sum',L.sum(),'DKY',2+(L[0]+L[1])/abs(L[2]))
for seed in (1.,2.):
    L=spec(ros,np.array([seed,1.,0.]),.005,40_000_000,50000,10);print('Rossler T=2e5',L,'DKY',2+(L[0]+L[1])/abs(L[2]))
@njit
def henon(n,x,y):
    a,b=1.4,.3;vx,vy=1.,0.;S=0.
    for i in range(1000): x,y=1-a*x*x+y,b*x
    for i in range(n):
        vx,vy=-2*a*x*vx+vy,b*vx; x,y=1-a*x*x+y,b*x
        q=math.hypot(vx,vy);S+=math.log(q);vx/=q;vy/=q
    return S/n
for x in (.1,.2,.3):
    l=henon(300_000_000,x,.1);print('Henon',l,math.log(.3)-l,'DKY',1+l/(l-math.log(.3)))
xf=(-.7+math.sqrt(.49+5.6))/2.8;import numpy.linalg as la
print('Henon fixed pt',xf,.3*xf,'eig',la.eigvals([[-2.8*xf,1],[.3,0]]))
@njit
def std(K,n,x,p):
    vx,vp=1.,0.;S=0.
    for i in range(n):
        c=K*math.cos(x); vp=vp+c*vx; vx=vx+vp
        p=(p+K*math.sin(x))%(2*math.pi);x=(x+p)%(2*math.pi)
        q=math.hypot(vx,vp);S+=math.log(q);vx/=q;vp/=q
    return S/n
for K in (5.,7.,10.,20.): print('std map K',K,std(K,100_000_000,1.234,.567),'ln(K/2)',math.log(K/2))
print('logistic r=4 ln2',math.log(2),'period3',1+math.sqrt(8),'period4 onset',1+math.sqrt(6))
# Feigenbaum by superstable
from mpmath import mp,mpf
mp.dps=60
def ss(k,c):
    for _ in range(100):
        x=mpf(0);d=mpf(0)
        for i in range(2**k): d=2*x*d+1;x=x*x+c
        s=x/d;c-=s
        if abs(s)<mpf(10)**-50:break
    return c
c=[mpf(0),mpf(-1)];c.append(ss(2,mpf('-1.31')));D=(c[1]-c[0])/(c[2]-c[1])
for k in range(3,15):
    D=(c[-2]-c[-3])/(c[-1]-c[-2]);c.append(ss(k,c[-1]+(c[-1]-c[-2])/D));
print('delta',mp.nstr((c[-2]-c[-3])/(c[-1]-c[-2]),13),'c_inf',mp.nstr(c[-1]+(c[-1]-c[-2])/(mpf('4.669201609')-1),14))
ci=c[-1]
def it(n):
    x=mpf(0)
    for i in range(n):x=x*x+ci
    return x
print('alpha',mp.nstr(it(2**10)/it(2**11),10))
# rule 30
N=200;import itertools
def ca(rule,T):
    a={0:1};w=2*T+3;r=np.zeros(w,int);r[w//2]=1;out=[1];cnt=1
    for t in range(T-1):
        n=4*np.roll(r,1)+2*r+np.roll(r,-1);r=(rule>>n)&1;out.append(int(r[w//2]));cnt+=int(r.sum())
    return out,cnt
o,_=ca(30,1000);print('R30 centre',''.join(map(str,o[:48])),'ones in first 1000',sum(o));print('R90 cells rows0-255',ca(90,256)[1],'=3^8',3**8, 'R110 rows0-255',ca(110,256)[1])
