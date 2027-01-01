#!/bin/zsh
# Attractors with hc, installed 1 January: called by tony3.sh when ATT_GO is there (its first line: the sums file made at the install). The order in which parts can be cleared.
cd "${0:A:h}"; R=/private/tmp/claude-501/s/596039168403/scratchpad
go(){ out=c_$1.txt; python3 ../../tools/slot.py --first --safety --max 390 -- /bin/zsh -c "set -e; $2" > $out 2>&1; c=$?; echo "code $c" >> $out
 L=(); for g in $(grep -ohE '^[0-9]{6}_[^ ]+' $out | sed 's/\.gz$//' | sort -u); do for d in hand/ more/ ""; do [[ -f $R/eng_flash/$d$g.gz ]] && L+=($d$g.gz); done; done
 (( ${#L} )) && { for g in $L ${L/%.gz/.fine.gz}; do [[ -f $R/eng_flash/$g ]] && echo "$g $(node series.mjs $g | tail -2 | tr '\n' ' ')"; done; node darks.mjs $L; node odd.mjs $L } > c_read_$1.txt 2>&1
 if [[ $c != 0 ]] || grep -qE "Uncaught|TypeError|ReferenceError|SyntaxError|UNEQUAL|NOT FOUND|no buttons of this kind" $out; then echo "STOPPED at $out, code $c, $(date +%T)"; exit 1; fi
 shasum -c c_files.txt > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Attractors or band.js"; echo "$(date +%T) $1 done, ${#L} recordings, $(grep -c "NOT RUN" $out) not run" }
H="node hand.mjs attractors"
# Toy on app/: every way in which sand is laid again (coordinator, 1 January, 19:40). The first laying after loading is in show.mjs from the first picture on, and read 0 in seconds 0 to 12
# The way a visitor comes to another pattern, from before the press (coordinator, 1 January, 20:10: my PATTERN waits 8 s first, so neither watching nor Show me held it). One page each, from the show as it opens
( go toy_change1 "export FINE=1 BIG=1 READY=6 SECS=53 CHANGE='{\"patterns in turn\":[[1,\"More\"],[2,\"Hodge\"],[12,\"Eat\"],[22,\"NLUKY\"],[32,\"Tube\"],[42,\"Spirals\"]]}'; node hand.mjs toy" ); python3 near.py c_read_toy_change1.txt
( go toy_change2 "export FINE=1 BIG=1 READY=6 SECS=24 CHANGE='{\"back to the show\":[[1,\"More\"],[2,\"Tube\"],[12,\"Restart the show\"]],\"quick changes\":[[1,\"More\"],[2,\"Hodge\"],[4,\"Eat\"],[6,\"NLUKY\"],[8,\"Tube\"],[10,\"Spirals\"],[12,\"Hodge\"]]}'; node hand.mjs toy" ); python3 near.py c_read_toy_change2.txt
( go toy_change3 "export FINE=1 BIG=1 READY=12 SECS=13 CHANGE='{\"first Eat\":[[1,\"More\"],[2,\"Eat\"]],\"first NLUKY\":[[1,\"More\"],[2,\"NLUKY\"]],\"first Tube\":[[1,\"More\"],[2,\"Tube\"]],\"first Spirals\":[[1,\"More\"],[2,\"Spirals\"]],\"first Small waves\":[[1,\"More\"],[2,\"Small waves\"]]}'; node hand.mjs toy" ); python3 near.py c_read_toy_change3.txt
# "Try the Game of Life" in NLUKY: cut off in big_showme1 when its 390 s were up (1 January, 20:08)
( go toy_life "export FINE=1 BIG=1 READY=5 SECS=18 CHOICES=ask FROM=9; PATTERN=NLUKY node hand.mjs toy; PATTERN=Tube node hand.mjs toy" ); python3 near.py c_read_toy_life.txt
# Show me on Ripples: the page opened in the show has buttons 1 to 5, so FROM=8 in big_showme2 found none (1 repeats 2)
( go toy_ripshow "export FINE=1 BIG=1 READY=5 SECS=18 CHOICES=ask FROM=2; node hand.mjs toy" ); python3 near.py c_read_toy_ripshow.txt
( go toy_zoom "export FINE=1 BIG=1 READY=10 SECS=14 ONEWAY=1 FAR=1; node hand.mjs toy 'zoom out slow'; READY=17 node hand.mjs toy 'zoom in slow'; READY=23 node hand.mjs toy 'zoom in slow'" ); python3 near.py c_read_toy_zoom.txt
( go toy_starts "export FINE=1 BIG=1 READY=8; SECS=22 STARTS=1 node hand.mjs toy 'restart every 7 s,away and back'; SECS=12 STARTS=1 node hand.mjs toy 'restart quick'; READY=6 SPEEDS=1 SECS=20 PATTERN=Spirals node hand.mjs toy 'no hand'" ); python3 near.py c_read_toy_starts.txt
# Mandelbrot's map at Tony's screen, by true size, real clock (coordinator, 1 January, 18:40): this ticket decides about the map, two fingers and clicking. Without the true-size count it would decide nothing and is not run.
mf=m_files.txt; shasum ../../app/src/worlds/mandelbrot/*.js > $mf
if [[ -f FINE_ON ]]; then ( go man_big "export FINE=1 BIG=1 REAL=1 BUSY=1 SLOW=1 SECS=12 FAR=1 PX2=1; node hand.mjs mandelbrot 'notches,fingers,plus'" ); ( go man_big2 "export FINE=1 BIG=1 REAL=1 BUSY=1 SLOW=1 SECS=12 FAR=1; node hand.mjs mandelbrot 'slow clicks'; SECS=24 node hand.mjs mandelbrot 'set back'; GIVEUP=150 node show.mjs mandelbrot 15" ); python3 near.py c_read_man_big.txt; python3 near.py c_read_man_big2.txt; shasum -c $mf > /dev/null 2>&1 || echo "CHANGED WHILE COUNTING: files of Mandelbrot"; else echo "STOPPED before man_big: no count by true size"; fi
# Mandelbrot: changes of picture from before the press (coordinator, 1 January, 20:10)
( go man_change1 "export FINE=1 BIG=1 READY=6 SECS=53 CHANGE='{\"pictures in turn\":[[1,\"More\"],[2,\"SEAHORSE VALLEY\"],[12,\"FEATHER\"],[22,\"BOZO\"],[32,\"WHIRL\"],[42,\"Restart\"]]}'; node hand.mjs mandelbrot" ); python3 near.py c_read_man_change1.txt
( go man_change2 "export FINE=1 BIG=1 READY=6 SECS=24 CHANGE='{\"quick pictures\":[[1,\"More\"],[2,\"SEAHORSE VALLEY\"],[4,\"FEATHER\"],[6,\"BOZO\"],[8,\"WHIRL\"],[10,\"SPIN\"],[12,\"LOTUS\"]]}'; node hand.mjs mandelbrot" ); python3 near.py c_read_man_change2.txt
# Toy first: slow turns close in on Ripples, at Tony's screen. They are NOT open to Tony (coordinator, 1 January, 18:35); this ticket decides, and it runs only if the four tickets before it stayed under .7 of every limit
near=$(for f in f_read_big_open.txt f_read_big_watch.txt f_read_big_showme1.txt f_read_big_showme2.txt; do [[ -s $f ]] && python3 near.py $f || echo "NOT READ $f"; done)
if [[ -z $near ]]; then ( go toy_big_near "[[ -f FINE_ON ]] && export FINE=1 || export FINE=0; BIG=1 REAL=1 READY=10 SLOW=1 SECS=12 FAR=.35,.3 PX2=1 node hand.mjs toy 'arrows,plus,notches,fingers'" ); python3 near.py c_read_toy_big_near.txt; else echo "STOPPED before toy_big_near: $near"; fi
# 1 January, 18:50: pinch 4 of the installed show is over (1.18 % at 13 px, second 303; its builder's recording, counted again by me) and is being mended; nothing is counted on files about to be replaced. An empty file ATT_GO beside this one lets the list go on
if [[ ! -f ATT_GO ]]; then echo "STOPPED before Attractors: pinch 4 is being mended"; exit 0; fi
# BEFORE ATT_GO IS SET (coordinator, 1 January, 19:35): the builder puts in the earlier drift and the turned close look, counts all five pinches at true size on the candidate and then installs. Mine after the install: the two highest pinches again from other moments, BIG=1 FINE=1, and the highest once with alone.sh; so the two show lines below must be replaced with the new seconds and clouds, c_files.txt made anew, and the full size of its canvas (cap 3.75 million dots) put into FULL in hand.mjs
go att_show1 "COPY=app AFTER=95 GIVEUP=200 node show.mjs attractors 150"
go att_show2 "COPY=app FASTTO=16 GIVEUP=200 node show.mjs attractors 150"
go att_panels "node more.mjs slow attractors"
go att_asks "SECS=16 ASKS=1 $H; REAL=1 READY=19 ASKS=1 SECS=16 $H 'presses'"
go att_hand "export SECS=20; $H 'drag,pinch fast,arrow held,arrows by turns'; REAL=1 READY=19 $H 'arrow held'"
go att_sheets "REAL=1 SHEETS=3 SECS=20 $H"
go att_slow1 "SPEEDS=1 SECS=14 $H 'no hand,pan 100,pan 150,pan 250,pan 1000'"
go att_slow2 "SLOW=1 SECS=12 $H 'arrows,drag'; SLOW=1 REAL=1 READY=19 SECS=12 $H 'arrows,drag'"
for n in 0 2 5; do go att_tree$n "SECS=20 FAR=$n $H 'wheel fast,drag fast,pinch'"; done
go att_treeslow "SLOW=1 SECS=12 FAR=0,2 $H 'notches,fingers,drag'"
go att_slider "SECS=20 DIAL=1 FAR=0 $H"
./calm.sh attractors
echo "ATTRACTORS DONE $(date +%T)"
