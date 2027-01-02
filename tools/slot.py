"""Wait for a turn on the graphics chip, then run a command. At most three run at once, for everybody together.
   python3 tools/slot.py [--alone] [--max SECONDS] -- node tests/whole/smoke.mjs OUT
--first goes ahead of the queue for two of the three turns: only for the world the lead has named (31 Dec); with --alone it takes the turns as they fall free, and nobody of the ordinary queue starts meanwhile.
--frozen (with --first) goes ahead of --safety: only the counts of a frozen set, one ticket at a time per person, when the lead has said so (2 Jan: Toy).
--alone waits until nobody else has a turn (for timings), and prints the load of the whole computer before and after: other programs still run. Killed after --max seconds (default 300) so that nobody holds a turn for ever.
Runs with --max over 400 are "long": whoever wants to be alone waits for them outside the door. Better to split them.
--first --safety counts as if it had waited 30 minutes already: only to mend something that can hurt a visitor (1 Jan: a flashing screen), and only when the lead says so. (Before 12:46 on 1 Jan it went ahead of everybody, and seven with --first waited 30 to 45 minutes without a turn.)"""
import fcntl,os,signal,subprocess,sys,time
D=os.path.join(os.environ.get('SLOTS','/tmp/chaos_slots'));os.makedirs(D,exist_ok=True)
a=sys.argv[1:]
if '--' not in a:sys.exit(__doc__)
i=a.index('--');o,cmd=a[:i],a[i+1:];alone='--alone' in o;first='--first' in o;most=float(o[o.index('--max')+1]) if '--max' in o else 300
def take(name,how,wait=False):
    f=open(os.path.join(D,name),'w')
    try:fcntl.flock(f,how|(0 if wait else fcntl.LOCK_NB));return f
    except BlockingIOError:f.close();return None
t0=time.time();held=[]
long=gate=None
T=os.path.join(D,'tickets_first' if first else 'tickets');os.makedirs(T,exist_ok=True)
def older(me):
    for n in sorted(os.listdir(T)):                 # names begin with the time, so the oldest comes first
        if n>=me:return False
        try:f=open(os.path.join(T,n))
        except OSError:continue
        try:fcntl.flock(f,fcntl.LOCK_SH|fcntl.LOCK_NB)
        except BlockingIOError:return True          # its owner lives and waits
        finally:f.close()
        try:os.unlink(os.path.join(T,n))            # its owner is gone
        except OSError:pass
    return False
# a lock alone lets anybody in, not whoever came first (31 Dec: one waited 80 minutes while others passed); --first has a line of its own
me=f'{t0-(5400 if "--frozen" in o else 1800 if "--safety" in o else 0):017.6f}-{os.getpid()}';tmp=os.path.join(D,'new-'+me);ticket=open(tmp,'w');fcntl.flock(ticket,fcntl.LOCK_EX);os.rename(tmp,os.path.join(T,me))
while older(me):time.sleep(.05 if first else .3)
def before():                                   # does somebody with --first wait?
    F=os.path.join(D,'tickets_first')
    for n in os.listdir(F) if os.path.isdir(F) else ():
        try:f=open(os.path.join(F,n))
        except OSError:continue
        try:fcntl.flock(f,fcntl.LOCK_SH|fcntl.LOCK_NB)
        except BlockingIOError:return True
        finally:f.close()
    return False
while not first:
    gate=take('gate',fcntl.LOCK_EX,True)            # one at the door at a time, so whoever waits to be alone gets a turn
    if ticket:os.unlink(os.path.join(T,me));ticket.close();ticket=None
    if not alone:break
    if before() and time.time()-t0<2700:            # somebody with --first waits: an ordinary --alone stays outside for up to 45 minutes (1 Jan: one of them held two turns empty while twelve with --first waited)
        gate.close();time.sleep(2);continue
    free=take('long',fcntl.LOCK_EX)                 # a long run is on: wait outside, not in the doorway (31 Dec: one shut out 20 others)
    if free:free.close();break
    gate.close();time.sleep(2)
shut=take('shut',fcntl.LOCK_EX,True) if first and alone else None   # nobody of the ordinary queue starts while one with --first --alone waits: else they refill two turns while it waits for the third (31 Dec)
if alone:held=[take(f'slot{k}',fcntl.LOCK_EX,True) for k in range(3)]
if alone:held.append(take('alone',fcntl.LOCK_EX,True))   # tools/dry.py pauses the work without the chip while this is held (2 Jan)
else:
    def queue():                                    # does somebody of the ordinary queue stand at the door?
        g=take('gate',fcntl.LOCK_SH)
        if g:g.close()
        return not g
    def closed():
        g=take('shut',fcntl.LOCK_SH)
        if g:g.close()
        return not g
    while not held:
        if not first and closed():time.sleep(.25);continue
        for k in (2,) if not first and before() else range(2 if first and queue() else 3):   # then only the third turn (31 Dec: three of the ordinary queue ran while eleven with --first waited)
            f=take(f'slot{k}',fcntl.LOCK_EX)
            if f:held=[f];break
        else:time.sleep(.02 if first else .25)
if ticket:os.unlink(os.path.join(T,me));ticket.close()      # --first: the next in its line may look for a turn
if most>400 and not alone:long=take('long',fcntl.LOCK_SH,True)
if gate:gate.close()
if shut:shut.close()
w=time.time()-t0
if w>2:print(f'[slot] waited {w:.0f} s',file=sys.stderr)
load=lambda t:print(f'[slot] load {t}: '+' '.join(f'{x:.1f}' for x in os.getloadavg()),file=sys.stderr)
if alone:load('at the start')
import shutil
room=lambda:min(shutil.disk_usage(q).free for q in ('/',os.path.expanduser('~')))/1e9;low=float(os.environ.get('CHAOS_ROOM',6));w=0
while room()<low:                                # 2 Jan: a test filled the system disk; no recording starts on a full one
    if not w:print(f'[slot] only {room():.1f} GB free, waiting for {low:g}',file=sys.stderr,flush=True)
    time.sleep(5);w+=5
    if w>=600:sys.exit('[slot] NOT RUN: no room on the system disk')
p=subprocess.Popen(cmd,start_new_session=True,env={**os.environ,'CHAOS_SLOT':'1'})   # a browser helper can ask whether it has a turn
def stop(*_):
    for s in (signal.SIGTERM,signal.SIGKILL):
        try:os.killpg(p.pid,s)
        except (ProcessLookupError,PermissionError):return   # gone already (macOS says "not permitted" of a dead group)
        try:p.wait(2)
        except subprocess.TimeoutExpired:pass
signal.signal(signal.SIGTERM,lambda *_:(stop(),sys.exit(143)))
try:code=p.wait(most)
except subprocess.TimeoutExpired:print(f'[slot] stopped after {most:.0f} s',file=sys.stderr);stop();code=124
except KeyboardInterrupt:stop();code=130
if alone:load('at the end')
sys.exit(code)
