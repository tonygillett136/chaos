import sys,urllib.request,urllib.parse,json,re,time
for q in sys.argv[1:]:
    if q.startswith('10.'): u='https://api.crossref.org/works/'+urllib.parse.quote(q)
    else: u='https://api.crossref.org/works?rows=2&query.bibliographic='+urllib.parse.quote(q)
    try: d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'research-client/1.0'}),timeout=40))['message']
    except Exception as e: print('FAIL',q,e);continue
    print('\n==',q)
    for w in ([d] if q.startswith('10.') else d['items']):
        a=', '.join((x.get('given','')[:1]+' '+x.get('family',x.get('name',''))) for x in w.get('author',[])[:5])
        print('-',w['DOI'],'|',(w.get('title') or [''])[0],'|',a,'|',(w.get('container-title') or [''])[0],w.get('volume',''),w.get('article-number',w.get('page','')),w['issued']['date-parts'][0],'\n    ',re.sub('<[^>]+>','',w.get('abstract',''))[:900])
    time.sleep(.5)
