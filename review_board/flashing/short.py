import re,sys
n=0
for l in open(sys.argv[1]):
  m=re.match(r'(ok   |OVER )(.*?) light (\d+) joint.*?\(most at once (\d+)%\), ([\d.]+)% by place \| red (\d+) joint.*?, ([\d.]+)% by place',l)
  if m:
    n+=1
    if int(m[3])>=2 or float(m[5])>1 or int(m[6])>=2 or float(m[7])>1 or 'page errors' in l:print(l.strip()[:330])
  else:print(l.strip()[:420])
print(n,'cases counted')
