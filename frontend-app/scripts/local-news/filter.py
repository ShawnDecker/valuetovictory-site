import json,re
raw=json.load(open('raw.json'))
BAD=re.compile(r"\b(kill|killed|murder|shoot|shot|shooting|dead|death|dies|died|stab|crash|fatal|arrest|arrested|charged|charges|sentenced|guilty|police|deputies|sheriff|missing|assault|abuse|rape|sex|drug|overdose|fire kills|bomb|threat|lockdown|lawsuit|sues|victim|obituar|funeral|suspect|jail|prison|inmate|homicide|manslaughter|wreck|injur|trial|indict|court|stolen|theft|robbery|scam|weapon|gun)\w*",re.I)
LOCAL=['WDBJ','WSLS','WFXR','WSET','Cardinal News','Roanoke Times','Roanoke Rambler','Smith Mountain Eagle','Franklin News-Post','Bedford Bulletin','Fincastle Herald','Salem Times-Register','Vinton Messenger','Laker','Virginia Business','Roanoker','Big Lick','Lynchburg News','Botetourt','Radford','WVTF','Radio IQ','Daily Progress','Virginia Mercury','Cardinal']
def norm(t):return re.sub(r'[^a-z0-9 ]','',t.lower())
out={}
for a,weeks in raw.items():
  out[a]={}
  for w,items in weeks.items():
    seen=[];keep=[]
    for it in items:
      if BAD.search(it['t']):continue
      n=set(norm(it['t']).split())
      if any(len(n&s)/max(1,len(n|s))>0.5 for s in seen):continue
      seen.append(n)
      it['local']=any(l.lower() in it['src'].lower() for l in LOCAL)
      keep.append(it)
    keep.sort(key=lambda x:(not x['local']))
    out[a][w]=keep[:14]
json.dump(out,open('cand.json','w'),indent=1)
for a in out: print(a,[len(v) for v in out[a].values()])
