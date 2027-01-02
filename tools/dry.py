#!/usr/bin/env python3
"""Runs work that needs no graphics chip (dry searches, truth suites, recounts) without spoiling the timings.
   python3 tools/dry.py -- node app/tests/toy/truth.mjs
At most five such jobs run at once, the others wait. While a ticket of tools/slot.py with --alone has the chip, all of them are paused, and go on by themselves afterwards.
Only for work that does not watch the real clock: a pause would spoil it."""
import fcntl,os,shutil,signal,subprocess,sys,time
D=os.environ.get('SLOTS','/tmp/chaos_slots');os.makedirs(D,exist_ok=True)
a=sys.argv[1:]
if '--' not in a:sys.exit(__doc__)
cmd=a[a.index('--')+1:]
if os.environ.get('CHAOS_DRY') or os.environ.get('CHAOS_SLOT'):os.execvp(cmd[0],cmd)     # inside another one, or inside a turn on the chip
def take(name,how):
    f=open(os.path.join(D,name),'a')
    try:fcntl.flock(f,how|fcntl.LOCK_NB);return f
    except BlockingIOError:f.close();return None
def alone():
    f=take('alone',fcntl.LOCK_SH)
    if f:f.close()
    return not f
t0=time.time();mine=None
while not mine:
    for k in range(5):
        mine=take(f'dry{k}',fcntl.LOCK_EX)
        if mine:break
    else:time.sleep(1)
if time.time()-t0>2:print(f'[dry] waited {time.time()-t0:.0f} s',file=sys.stderr)
p=subprocess.Popen(cmd,start_new_session=True,env={**os.environ,'CHAOS_DRY':'1'})
def send(s):
    try:os.killpg(p.pid,s)
    except (ProcessLookupError,PermissionError):pass
def stop(*_):
    send(signal.SIGCONT);send(signal.SIGTERM)
    try:p.wait(3)
    except subprocess.TimeoutExpired:send(signal.SIGKILL)
    sys.exit(143)
signal.signal(signal.SIGTERM,stop);signal.signal(signal.SIGINT,stop)
paused=False;total=0;told=False;low=float(os.environ.get('CHAOS_ROOM',6))   # a job that fills the disk is held, not killed (2 Jan)
while p.poll() is None:
    full=shutil.disk_usage(os.path.expanduser('~')).free/1e9<low
    if full and not told:print(f'[dry] STOPPED for a while: less than {low:g} GB free on the system disk; look at what this job writes',file=sys.stderr,flush=True);told=True
    q=alone() or full
    if q!=paused:send(signal.SIGSTOP if q else signal.SIGCONT);paused=q
    time.sleep(1);total+=paused
if total:print(f'[dry] paused {total} s for a timing',file=sys.stderr)
sys.exit(p.returncode if p.returncode>=0 else 128-p.returncode)
