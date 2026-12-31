# look2: PASS, pair timing, seen-grain vs let-go point (parallax), pixels blending, grains that never land, step mismatch
import numpy as np, numba as nb, time
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()): from look1 import step,run,run32,near,Vn,M,k,h2
GR=.0055;N=1824;H=N*GR/2;MK=(1<<32)-1
r=np.arange(.02,9,.0005); v=np.array([Vn(0.,-q) for q in r]); P=v[r<.9].min(); print("PASS %.6f at r=%.3f; lowest on whole mirror ray to 9: %.6f; three rays by symmetry"%(P,r[v.argmin()],v.min()))
@nb.njit
def hsh(a,b):
    x=(a*1664525+1013904223)&MK;y=(b*1013904223+1664525)&MK;x=(x+y*1664525)&MK;y=(y+x*1664525)&MK;x^=x>>16;y^=y>>16;x=(x+y*1664525)&MK;y=(y+x*1664525)&MK;x^=x>>16;y^=y>>16
    return x/4294967295,y/4294967295
@nb.njit
def cen(i,j):
    a,b=hsh(i+100000,j+100000); return (i+.5+(a-.5)*.86)*GR,(j+.5+(b-.5)*.86)*GR
@nb.njit(parallel=True)
def themap():
    c=np.zeros((N,N),np.int8);a=np.zeros((N,N))
    for j in nb.prange(N):
        for i in range(N):
            wx,wy=cen(i-N//2,j-N//2);x,y,u,w=wx,wy,0.,0.;L=0.
            if wx*wx+wy*wy>18: a[j,i]=-.1;continue
            for _ in range(700): x,y,u,w=step(x,y,u,w,.04);L+=np.sqrt(u*u+w*w)*.04
            c[j,i]=near(x,y);d=L-np.sqrt(wx*wx+wy*wy)*.9+.4;e=np.log2(.5*(d+np.sqrt(d*d+1.2))+.3)
            hd=min([np.sqrt((wx-M[m,0])**2+(wy-M[m,1])**2) for m in range(3)]);top=-.035+.05*np.exp(-hd*hd/.02);z=-.16*np.tanh((e-1.3)*.55);q=min(max(.5+.5*(top-z)/.02,0),1);a[j,i]=top*(1-q)+z*q-.02*q*(1-q)
    return c,a
t=time.time();C,A=themap();print("map %.0fs"%(time.time()-t))
from scipy.ndimage import map_coordinates,gaussian_filter
h=(gaussian_filter(A,1.3)+.115)*1.9; R=np.hypot(*np.meshgrid(*(2*[(np.arange(N)-N/2+.5)*GR]))); print("bed height where filled, r<3: 5/50/95%%, max: %s"%np.round(np.r_[np.percentile(h[R<3],[5,50,95]),h[R<3].max()],3))
hat=lambda x,y:map_coordinates(h,[y/GR+N/2-.5,x/GR+N/2-.5],order=1,mode='nearest')
def look(o,t,f,n=4000,asp=16/9,rmax=3.):
    o,t=map(np.array,(o,t));fw=(t-o)/np.linalg.norm(t-o);rt=np.cross([0,1,0],fw);rt/=np.linalg.norm(rt);up=np.cross(fw,rt);g=np.random.default_rng(0);x=(2*g.random(n)-1)*asp;y=2*g.random(n)-1
    d=fw*f+x[:,None]*rt+y[:,None]*up;k0=-o[1]/d[:,1];p0=o+d*k0[:,None];ok=(d[:,1]<0)&(np.hypot(p0[:,0],p0[:,2])<rmax);d=d[ok];p0=p0[ok]
    s=np.linspace(.6,1.05,1800);q=o[None,None]+d[:,None]*(k0[ok][:,None]*s)[:,:,None];below=q[...,1]<hat(q[...,0],q[...,2]);i=below.argmax(1);hit=q[np.arange(len(d)),i]
    return p0,hit
gi=lambda p:np.clip(np.floor(p/GR).astype(int)+N//2,0,N-1)
for nm,o,t_,f in (("HIGH",(0,3.35,-2.45),(0,-.02,.06),2.25),("LOW",(0,1.25,-1.47),(0,-.02,.15),1.75),("MEET",(.28,.92,-1.12),(.02,-.02,-.12),2.2)):
    p0,p1=look(o,t_,f);off=np.hypot(p1[:,0]-p0[:,0],p1[:,2]-p0[:,2]);a=C[gi(p0[:,2]),gi(p0[:,0])];b=C[gi(p1[:,2]),gi(p1[:,0])]
    print(nm,"presses",len(p0),"grain seen vs start used: distance median %.3f 95%% %.3f; different ending: %.3f"%(np.median(off),np.percentile(off,95),(a!=b).mean()))
for lines in (720,1080,1440,2160):
    px=np.linalg.norm(np.array([0,3.37,-2.51]))/(lines/2*2.25);print("HIGH view",lines,"lines: weight on single-grain colour %.2f"%np.clip(GR/px*.95-1.05,0,1))
# local area-mean colour purity when fully averaged at lod
for lines in (720,1080):
    px=4.2/(lines/2*2.25);w=px/GR;g=np.random.default_rng(1);n=40000;q=np.sqrt(g.random(n))*3;th=g.random(n)*6.2832;x=q*np.cos(th)/GR+N/2-.5;y=q*np.sin(th)/GR+N/2-.5
    sh=np.array([map_coordinates((C==m).astype(float),[y,x],order=1) for m in range(3)]);print(lines,"lines: averaged colour, purest share<.9 in %.3f of places r<3; single-grain weight above applies on top"%((sh.max(0)<.9).mean()))
def lands(i,j,f):
    a,b=i+100000,j+100000;m=a|b;lv=0 if m%16==0 else 1 if m%8==0 else 2 if m%4==0 else 3 if m%2==0 else 4;r=hsh(i+91+100000,j+5000+100000)[0];return (r/256 if lv==0 else (1+3*r)*4.**(lv-1)/256)<f
g=np.random.default_rng(3);I=g.integers(-500,500,(40000,2))
print("grains never coloured at the .8 cap: %.3f"%(1-np.mean([lands(i,j,.8) for i,j in I])),"; the opening pair coloured:",lands(-159,238,.8),lands(-158,238,.8))
SP=1.55
A1,B1=[cen(-159,238),cen(-158,238)]
def tr(p):
    s=(*p,0.,0.);o=[];c=None
    for n in range(2000):
        s=step(*s,.02);o.append(s)
        if c is None and (s[2]**2+s[3]**2)/2+Vn(s[0],s[1])<P-.005:c=n*.02/SP
    return np.array(o),c,near(s[0],s[1])
a,b=tr(A1),tr(B1);d=np.hypot(*(a[0][:,:2]-b[0][:,:2]).T)
print("steel: set down .3, released 1.0, caught at %.1f s by %d; brass set 9, released 9.7, caught %.1f s by %d; leaves furrow (.17) at %.1f s"%(1+a[1],a[2],9.7+b[1],b[2],9.7+(d>.17).argmax()*.02/SP))
@nb.njit(parallel=True)
def agree(Q):
    o=np.zeros((len(Q),3))
    for i in nb.prange(len(Q)):
        x,y=Q[i];t=run(x,y,.02,2500);t=near(t[0],t[1]);p=run32(x,y,.04,700);q=run32(x,y,.02,1400);z=run32(x+.5*GR,y,.04,700);o[i,0]=near(p[0],p[1])==t;o[i,1]=near(q[0],q[1])==t;o[i,2]=near(z[0],z[1])==t
    return o
q=np.sqrt(g.random(60000))*4;th=g.random(60000)*6.2832;print("agreement with bob: map as built (32-bit, .04) %.4f; 32-bit at the bob's .02 %.4f; centre wrong by half a grain %.4f"%tuple(agree(np.c_[q*np.cos(th),q*np.sin(th)]).mean(0)))
@nb.njit(parallel=True)
def edge(Q,R):
    o=np.zeros(len(Q))
    for i in nb.prange(len(Q)):
        x,y=Q[i];a=run(x,y,.02,2000);a=near(a[0],a[1])
        for n in range(1,41):
            hit=False
            for m in range(24):
                z=run(x+R*n/40*np.cos(m*np.pi/12),y+R*n/40*np.sin(m*np.pi/12),.02,2000)
                if near(z[0],z[1])!=a: hit=True;break
            if hit: o[i]=R*n/40;break
    return o
q=np.sqrt(g.random(1000))*3;th=g.random(1000)*6.2832;e=edge(np.c_[q*np.cos(th),q*np.sin(th)],.4);print("find the edge, r<3: another ending within .4 for %.3f, within .1 %.3f"%((e>0).mean(),((e>0)&(e<=.1)).mean()))
