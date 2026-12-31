import numpy as np, math
from scipy.integrate import solve_ivp
from scipy.optimize import brentq,fsolve
def nb(t,s):
    r=s[:6].reshape(3,2);v=s[6:];a=np.zeros((3,2))
    for i in range(3):
        for j in range(3):
            if i!=j:
                d=r[j]-r[i];a[i]+=d/np.dot(d,d)**1.5
    return np.concatenate([v,a.ravel()])
def E(s):
    r=s[:6].reshape(3,2);v=s[6:]
    return .5*np.dot(v,v)-sum(1/np.linalg.norm(r[i]-r[j]) for i in range(3) for j in range(i))
def ret(s,T):
    o=solve_ivp(nb,(0,T),s,method='DOP853',rtol=1e-13,atol=1e-14);f=o.y[:,-1];return np.abs(f-s).max(),abs(E(f)-E(s))
x1=np.array([0.97000436,-0.24308753]);v3=np.array([-0.93240737,-0.86473146])
s=np.concatenate([x1,-x1,[0,0],-v3/2,-v3/2,v3]);print('fig8 E',E(s),'L',sum(np.cross(np.append(s[2*i:2*i+2],0),np.append(s[6+2*i:8+2*i],0))[2] for i in range(3)),'return err @6.32591398',ret(s,6.32591398))
for n,a,b,T in [('butterfly I',.30689,.12551,6.2356),('bumblebee',.18428,.58719,63.5345),('moth I',.46444,.39606,14.8939),('goggles',.08330,.12789,10.4668),('dragonfly',.08058,.58884,21.2710),('yin-yang I',.51394,.30474,17.3284),('yarn',.55906,.34919,55.5018)]:
    s=np.array([-1,0,1,0,0,0,a,b,a,b,-2*a,-2*b]);print(n,'E',round(E(s),6),'ret',ret(s,T))
# Lorenz AB orbit: Newton on (x,y,T) with z=27
def f(t,s):x,y,z=s;return [10*(y-x),x*(28-z)-y,x*y-8/3*z]
def F(u):
    o=solve_ivp(f,(0,u[2]),[u[0],u[1],27],method='DOP853',rtol=1e-13,atol=1e-13).y[:,-1];return [o[0]-u[0],o[1]-u[1],o[2]-27]
u,i,ok,m=fsolve(F,[-13.7636,-19.5788,1.5586],xtol=1e-13,full_output=1);print('Lorenz AB UPO',u,'resid',F(u),m)
# CR3BP
mu=0.0121505856
g=lambda x:x-(1-mu)*(x+mu)/abs(x+mu)**3-mu*(x-1+mu)/abs(x-1+mu)**3
print('EM L1',brentq(g,.5,.98),'L2',brentq(g,1.0,1.5),'L3',brentq(g,-1.5,-.5))
mr=(1-math.sqrt(23/27))/2;print('Routh mu',mr)
# f32 vs f64 Lorenz
def rk(s,dt,T):
    d=s.dtype.type
    F=lambda s:np.array([d(10)*(s[1]-s[0]),s[0]*(d(28)-s[2])-s[1],s[0]*s[1]-d(8)/d(3)*s[2]],dtype=s.dtype)
    out=[s]
    for i in range(int(T/dt)):
        k1=F(s);k2=F(s+d(dt/2)*k1);k3=F(s+d(dt/2)*k2);k4=F(s+d(dt)*k3);s=s+d(dt/6)*(k1+d(2)*k2+d(2)*k3+k4);out.append(s)
    return np.array(out,dtype=np.float64)
rng=np.random.default_rng(1)
for q in range(4):
    s0=rk(rng.normal(size=3)*5+np.array([0,0,25.]),.005,30)[-1].astype(np.float32).astype(np.float64)
    a=rk(s0,.005,45);b=rk(s0.astype(np.float32),.005,45);c=rk(s0,.0025,45)[::2]
    fd=lambda e:np.argmax(np.linalg.norm(e,axis=1)>1)*.005
    print('f32/f64 same dt separate by 1 unit at t=',round(fd(a-b),2),' f64 dt vs dt/2:',round(fd(a-c),2))
