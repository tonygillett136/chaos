"""Reads result files for you and ends, so that it wakes whoever started it: at once when a line is red, after every second
new line, and after 30 minutes in any case. It does not wait for a run's own notice; those get lost.

    python3 tools/results_watch.py FOLDER PATTERN [PATTERN ...]  [--red REGEX] [--line REGEX] [--over REGEX LIMIT] [--every 2] [--minutes 30]

Start it in the background, read what it prints, start it again. What it has shown once it does not show again: it keeps
the list in FOLDER/.results_seen_NAME.json (--name, if two watches share a folder). The first start shows all there is.
A line counts as a result when it matches --line, and as red when it matches --red or when a number caught by --over
(the first bracket of the REGEX; may be given several times) is above its LIMIT,
or when it says "40 of 41 passed". A file that disappears is not noticed.
--again shows everything once more. Ends with 1 when something is red, else 0.
"""
import argparse, glob, json, os, re, sys, time

a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
a.add_argument('folder'); a.add_argument('pattern', nargs='+')
a.add_argument('--line', default=r'FAIL|MISSED|VOID|NOT RUN|NO RECORDING|Error|STOPPED|RESULT|passed|caught$|exit [1-9]')
a.add_argument('--red', default=r'FAIL|MISSED|VOID|NOT RUN|NO RECORDING|Error|STOPPED|exit [1-9]')
a.add_argument('--over', nargs=2, action='append', default=[], metavar=('REGEX', 'LIMIT'))
a.add_argument('--every', type=int, default=2); a.add_argument('--minutes', type=float, default=30)
a.add_argument('--name', default='watch'); a.add_argument('--again', action='store_true')
o = a.parse_args()
if not os.path.isdir(o.folder): sys.exit('no such folder: ' + o.folder)
line, red = re.compile(o.line), re.compile(o.red); over = [(re.compile(r), float(x)) for r, x in o.over]
kept = os.path.join(o.folder, '.results_seen_' + o.name + '.json')


def bad(t):
    k = re.search(r'(\d+) of (\d+) (?:passed|faults caught|caught)', t)
    return bool(red.search(t)) or bool(k and k[1] != k[2]) or any(float(m[1]) > x for r, x in over for m in r.finditer(t))


def read():
    out = {}
    for p in sorted({f for q in o.pattern for f in glob.glob(os.path.join(o.folder, q), recursive=True)}):
        if not os.path.isfile(p): continue
        n = {}
        with open(p, errors='replace') as f:
            for t in f.read().split('\n')[:-1]:  # the last piece may still be being written
                if line.search(t):
                    t = t.strip()[:240]; n[t] = n.get(t, 0) + 1  # the same line twice in a file is two results
                    out[f'{os.path.relpath(p, o.folder)}: {t}' + (f' ({n[t]})' if n[t] > 1 else '')] = bad(t)
    return out


seen = set(json.load(open(kept))) if os.path.exists(kept) and not o.again else set(); t0 = time.time()
while True:
    now = read(); new = [k for k in now if k not in seen]
    if len(new) >= o.every or any(now[k] for k in new) or time.time() - t0 > 60 * o.minutes: break
    time.sleep(20)
with open(kept + '.new', 'w') as f: json.dump(sorted(now), f)
os.replace(kept + '.new', kept)
print(f'{(time.time() - t0) / 60:.0f} min, {len(new)} new, {sum(now[k] for k in new)} red, {len(now)} lines in all' + ('' if now else ' - NOTHING MATCHES: check folder and pattern'))
for k in sorted(new, key=lambda k: not now[k]): print('RED ' if now[k] else 'fine', k)
sys.exit(1 if any(now[k] for k in new) else 0)
