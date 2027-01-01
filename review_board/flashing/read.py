# the figures of a ticket, one line a recording: python3 read.py FILE
import re,sys
for l in open(sys.argv[1]):
    m=re.search(r'^(\S+?)\.gz.*?light ([\d.]+) %, red ([\d.]+) %; seconds over 25 %: (.*?) ;',l)
    if m:
        v=re.findall(r'(light|red) (13|40) px ([\d.]+) at, joint (\d+) at, joint (\d+)',l)
        print(m[1],'| window',m[2],'red',m[3],'over at',m[4],'|',' '.join(f'{a[0][0]}{a[1]} {a[2]}@{a[3]} j{a[4]}' for a in v))
    else: print(l.strip()[:260])
