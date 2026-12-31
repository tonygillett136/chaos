import re
s=open('n_drops.py').read(); exec(s[:s.index("N=128")]); N=128;D=60000;q=lambda t:t>np.quantile(t,.95)
for nm,mkh in (("rough",lambda k:terrain(N,3.2,k)*.06),("nearly smooth slope",lambda k:np.linspace(1,0,N)[:,None]*np.ones(N)*.3+1e-4*np.random.default_rng(k).standard_normal((N,N)))):
    A=[];B=[]
    for k in range(6):
        h0=mkh(k);b=q(rain(h0,N,D,7,-1)[1]);f=lambda a:1-(a&b).sum()/(a|b).sum()
        for sk in (0,5000): A.append(f(q(rain(h0,N,D,7,sk)[1])))
        for r in (8,9): B.append(f(q(rain(h0,N,D,r,-1)[1])))
    print(nm,"6 terrains: one drop left out moves %.2f (%.2f-%.2f) of busiest channels; entirely different rain %.2f (%.2f-%.2f)"%(np.mean(A),min(A),max(A),np.mean(B),min(B),max(B)),flush=True)
