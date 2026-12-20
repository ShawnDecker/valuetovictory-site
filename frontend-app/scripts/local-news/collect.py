import re, json, time, html, urllib.request, urllib.parse, datetime as dt
AREAS={
 'roanoke':'("Roanoke" OR "Roanoke County") Virginia',
 'franklin-county':'("Franklin County" Virginia) OR "Rocky Mount, Va" OR "Smith Mountain Lake" OR "Boones Mill"',
 'bedford':'("Bedford County" Virginia) OR "Bedford, Va" OR "Moneta"',
 'botetourt':'"Botetourt"',
 'salem-vinton':'("Salem, Va" OR "City of Salem" Virginia) OR ("Vinton" Virginia)',
}
# weeks Mon..Sun, 10 full weeks ending Sun 2026-12-13, plus current week ending today
end=dt.date(2026,12,20)
weeks=[(end-dt.timedelta(days=6+7*i), end-dt.timedelta(days=7*i)) for i in range(10)]
out={}
for a,q in AREAS.items():
  out[a]={}
  for s,e in weeks:
    qq=f'{q} after:{s-dt.timedelta(days=1)} before:{e+dt.timedelta(days=1)}'
    u='https://news.google.com/rss/search?'+urllib.parse.urlencode({'q':qq,'hl':'en-US','gl':'US','ceid':'US:en'})
    x=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read().decode()
    items=[]
    for it in re.findall(r'<item>(.*?)</item>',x,re.S):
      t=html.unescape(re.search(r'<title>(.*?)</title>',it,re.S).group(1))
      src=re.search(r'<source[^>]*>(.*?)</source>',it,re.S); src=html.unescape(src.group(1)) if src else ''
      if src and t.endswith(' - '+src): t=t[:-len(src)-3]
      d=dt.datetime.strptime(re.search(r'<pubDate>(.*?)</pubDate>',it).group(1)[5:16],'%d %b %Y').date()
      if not (s<=d<=e): continue
      items.append({'t':t,'src':src,'d':str(d),'g':re.search(r'<link>(.*?)</link>',it).group(1)})
    out[a][str(s)]=items
    time.sleep(1.2)
  print(a,[len(v) for v in out[a].values()])
json.dump(out,open('raw.json','w'),indent=0)
