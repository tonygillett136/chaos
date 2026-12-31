import sys,urllib.request,urllib.parse,re,time,html
import xml.etree.ElementTree as ET
N={'a':'http://www.w3.org/2005/Atom','x':'http://arxiv.org/schemas/atom'}
def q(params,full):
    u='https://export.arxiv.org/api/query?'+urllib.parse.urlencode(params)
    for k in range(4):
        try:
            d=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'research-client/1.0'}),timeout=60).read();break
        except Exception as e: err=e;time.sleep(8*(k+1))
    else: print('FAIL',err);return
    for e in ET.fromstring(d).findall('a:entry',N):
        g=lambda t:' '.join((e.findtext(t,'',N) or '').split())
        au=[a.findtext('a:name','',N) for a in e.findall('a:author',N)]
        print('##',g('a:id').split('/abs/')[-1],'|',g('a:published')[:10],'upd',g('a:updated')[:10],'|',g('a:title'),'|',', '.join(au[:6])+(' +%d'%(len(au)-6) if len(au)>6 else ''),'| J:',g('x:journal_ref'),'| DOI:',g('x:doi'),'| C:',g('x:comment')[:150])
        s=g('a:summary');print('  ',s if full else s[:500])
m=sys.argv[1]
if m=='id': q({'id_list':sys.argv[2],'max_results':60},True)
else:
    for t in sys.argv[2:]:
        print('\n=== ',t); q({'search_query':t,'max_results':6,'sortBy':'relevance' if m=='s' else 'submittedDate'},m=='s2'); time.sleep(3.2)
