# which recordings reach .7 of a limit: python3 near.py FILE (limits: 13 px and 1 degree 1 %, window 25 %, joint 2)
import re,sys
for l in open(sys.argv[1]):
    m=re.search(r'^(\S+?)\.gz.*?light ([\d.]+) %, red ([\d.]+) %; seconds over',l)
    if not m: continue
    v=re.findall(r'(light|red) (13|40) px ([\d.]+) at, joint (\d+) at, joint (\d+)',l);o=[]
    if max(float(m[2]),float(m[3]))>=17.5:o.append('window %s/%s'%(m[2],m[3]))
    for c,s,p,t,j in v:
        if float(p)>=.7:o.append(f'{c} {s} px {p} % at {t} s')
        if int(j)>=2:o.append(f'joint {j}')
    if o:print('NEAR A LIMIT',m[1],'|',', '.join(o))
