python3 - results/$1.json <<'E'
import json,sys,statistics as st
r=json.load(open(sys.argv[1]));print('==',sys.argv[1],'load',r['before']['gpu'],r['before']['top'][:2],'| after',r['after']['gpu'],r.get('fatal'),r.get('errors'))
s=r['summary'];print({k:s[k] for k in('rafGapMs','gpuFinishGapMs','droppedRaf','lateFinish','over8','busyFrames','minSpeed','octaves')});print({k:s[k] for k in('composeMs','iterateMs','resolveMs','mipsMs','cpuMs')});
K=r['keys'];n=r['key'][0]*r['key'][1];print('keys',len(K),'steps/px %.0f'%st.mean(k['steps']/n for k in K),'gpu ms med %.0f'%st.median(k['gpu'] for k in K),'total ms med %.0f'%st.median(k['total'] for k in K),'G/s med %.1f'%st.median(k['steps']/k['gpu']/1e6 for k in K),'passes',st.median(k['passes'] for k in K),'first',r['firstPictureMs'],'lead-in',r['leadInMs'])
E
