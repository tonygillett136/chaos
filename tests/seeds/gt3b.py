import numpy as np
for N in(256,1024):
  for seed in(0,1,2):
    x=np.linspace(-np.pi,np.pi,N,endpoint=False);rng=np.random.default_rng(seed);A=.995;al=np.pi/2-.18
    th=6*rng.uniform(-.5,.5,N)*np.exp(-.76*x**2);c,s=np.cos(x),np.sin(x)
    def F(th):
        z=np.exp(1j*th);H=z.mean()+A*(c*(z*c).mean()+s*(z*s).mean());return -np.imag(np.exp(1j*(th+al))*np.conj(H))
    dt=.05
    for i in range(int(3000/dt)):
        k1=F(th);k2=F(th+dt/2*k1);k3=F(th+dt/2*k2);k4=F(th+dt*k3);th=th+dt/6*(k1+2*k2+2*k3+k4)
        if i==int(1000/dt):t0=th.copy()
    w=(th-t0)/(2000);h,e=np.histogram(w,200);m=e[h.argmax()]+(e[1]-e[0])/2;L=abs(w-m)<.01
    print(N,seed,'locked freq',m.round(4),'drifting frac',(~L).mean().round(3),'global R',abs(np.exp(1j*th).mean()).round(3))
