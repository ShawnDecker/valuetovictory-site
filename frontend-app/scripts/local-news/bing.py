import re,html,urllib.request,urllib.parse,difflib
def find(headline, outlet=''):
    u='https://www.bing.com/news/search?'+urllib.parse.urlencode({'q':headline,'format':'rss'})
    x=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read().decode('utf-8','replace')
    best=(0,None)
    for it in re.findall(r'<item>(.*?)</item>',x,re.S):
        t=html.unescape(re.search(r'<title>(.*?)</title>',it,re.S).group(1))
        l=html.unescape(re.search(r'<link>(.*?)</link>',it,re.S).group(1))
        m=re.search(r'[?&]url=([^&]+)',l); l=urllib.parse.unquote(m.group(1)) if m else l
        r=difflib.SequenceMatcher(None,t.lower(),headline.lower()).ratio()
        if r>best[0]: best=(r,l)
    return best
if __name__=='__main__':
    import json
    c=json.load(open('cand2.json'))
    for k in [4,6]:
        i=c['roanoke']['2026-10-19'][k]; print(i['src'],'|',i['t']); print(find(i['t']))
