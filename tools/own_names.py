# a function of the file's own top level that is declared again further in: python3 tools/own_names.py FILES (beside tools/shadow.py, which looks only at imported names)
import re, sys, os
bad = 0
for f in sys.argv[1:]:
    s = re.sub(r'/\*.*?\*/|(?<!:)//[^\n]*', '', open(f).read(), flags=re.S)
    own = set(re.findall(r'^(?:export )?const (\w+) = (?:\([^)]*\)|\w+) =>', s, re.M)) | set(re.findall(r'^(?:export )?function\*? (\w+)', s, re.M))
    for n in sorted(own):
        for m in re.finditer(r'(?<!^)(?<!export )(?:(?:const|let|var) |, )' + n + r' = (?!=)|(?<=[ ;{}])function\*? ' + n + r'\b', s, re.M):
            a = s.rfind('\n', 0, m.start()) + 1
            if s[a:m.start()].strip() in ('', 'export') and s[a] not in ' \t': continue
            bad += 1; print(os.path.basename(f), n, 'declared again:', s[max(0, m.start() - 25):m.end() + 40].replace('\n', ' '))
print('own functions hidden:', bad)
