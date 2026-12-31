#!/usr/bin/env python3
"""Rebuild reference/captures/INDEX.tsv from the scenario files and check it against the PNGs on disk."""
import glob, os, re, struct
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '../../reference/captures')
rows, seen = [], set()
for sc in sorted(glob.glob(H + '/scenarios/*.txt')):
    cyc = run = ''; be = 'dosbox'; keys = []
    for line in open(sc):
        c, *a = line.split() or ['']
        if c == 'cycles': cyc = a[0]
        elif c == 'run': run = ' '.join(a).split('&& ')[-1]
        elif c == 'backend': be = 'dosbox-x'
        elif c == 'wait': keys.append(f'({a[0]}s)')
        elif c == 'key': keys += a
        elif c in ('load', 'mclick', 'mto', 'type'): keys.append(f"[{c} {' '.join(a)}]")
        elif c in ('shot', 'seq'):
            fs = [a[0] + '.png'] if c == 'shot' else sorted(os.path.relpath(f, R) for f in glob.glob(f'{R}/{a[0]}_[0-9][0-9][0-9]_t*.png'))
            for f in fs:
                p = os.path.join(R, f)
                if not os.path.exists(p): print('MISSING', f, os.path.basename(sc)); continue
                w, h = struct.unpack('>II', open(p, 'rb').read(24)[16:24])
                if f in seen: print('DUPLICATE', f)
                seen.add(f); rows.append([f, f'{w}x{h}', run or 'CHAOS.BAT', cyc, be, os.path.basename(sc), ' '.join(keys)])
            if c == 'seq': keys.append(f'(seq {a[0]})')
disk = {os.path.relpath(p, R) for p in glob.glob(R + '/*/*.png')}
for f in sorted(disk - seen): print('NOT IN ANY SCENARIO', f)
with open(R + '/INDEX.tsv', 'w') as o:
    o.write('file\tsize\tprogram\tcycles\tbackend\tscenario\tinput_so_far (waits in seconds)\n')
    for r in sorted(rows): o.write('\t'.join(r) + '\n')
print(len(rows), 'indexed;', len(disk), 'on disk')
