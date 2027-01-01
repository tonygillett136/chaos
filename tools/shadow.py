# names taken in from another file that the same file declares again: the inner one hides the outer, and no tool complains
import re,sys,os
bad=0
for f in sys.argv[1:]:
    s=re.sub(r'/\*.*?\*/|(?<!:)//[^\n]*','',open(f).read(),flags=re.S);names=set()
    for m in re.finditer(r'import\s*\{([^}]*)\}\s*from',s):names|={n.split(' as ')[-1].strip() for n in m[1].split(',') if n.strip()}
    body=re.sub(r'import\s*\{[^}]*\}\s*from[^;\n]*;?','',s)
    for n in sorted(names):
        for m in re.finditer(r'(?:\b(?:const|let|var|function)\s+|[,{]\s*)'+re.escape(n)+r'\s*=(?![=>])|\bfunction\s+'+re.escape(n)+r'\b',body):
            bad+=1;print(os.path.basename(os.path.dirname(f))+'/'+os.path.basename(f),n,'declared again:',body[max(0,m.start()-25):m.end()+35].replace('\n',' '))
print('hidden names:',bad);sys.exit(bool(bad))
