import json
caps=json.load(open('../caps.json'))
S=lambda r:caps[r-1]['s']
def sh(row,ty,**k): return dict(type=ty,row=row,text='',**k)
shots=[sh(1,'e6_company',time='day',push=0.1),sh(3,'e6_board'),sh(5,'e6_memory'),sh(6,'e6_wipe',day=True,push=0.1),
 sh(7,'e6_company',talk=True,sub='naya board',push=0.05),
 sh(9,'e6_money'),sh(10,'e6_money',chart=True,push=0.05),sh(11,'e6_fees'),sh(12,'e6_talk',son=True,push=0.08),
 sh(13,'e6_face',char='papa',mood='sad',push=0.14),sh(14,'e6_face',char='papa',mood='warm',talk=True),
 sh(15,'e6_talk',smood='shy',pmood='warm',dim=0.25,push=0.03),
 sh(16,'e6_face',char='main26',mood='shock',night=True,push=0.16),sh(17,'e6_walk'),
 sh(18,'e6_night',push=0.1),sh(19,'e6_close',push=0.05),sh(20,'e6_close',talk=True,zoom=1.12,push=0.08),
 sh(21,'e6_company',time='morning',sub='naya board',mood='sad'),sh(22,'e6_pen'),
 sh(23,'e6_face',char='papa',mood='sad',talk=True,push=0.14,shop='morning'),
 sh(24,'e6_card'),sh(28,'e6_card',follow=True)]
END=round(caps[-1]['e']+2.0,2)
starts=[0 if i==0 else S(x['row']) for i,x in enumerate(shots)]+[END]
for i,x in enumerate(shots):
    r=x.pop('row'); x['dur']=round(starts[i+1]-starts[i],3)
    if x['type']=='e6_card' and not x.get('follow'): x['at']=[round(S(n)-starts[i],2) for n in (24,25,26,27)]
# rounding drift: cut on exact frames
f=0
for i,x in enumerate(shots):
    n=round(starts[i+1]*30)-f; x['dur']=n/30; f+=n
FIX={5:'Maa ko gaye {4 saal}\nho gaye',6:'Par Papa aaj bhi dukaan\nkholne se pehle\n{board pochhte} hain',14:'Phir bole, {theek hai} beta,\nlaga do'}
caps=[dict(c,t=FIX.get(i+1,c['t'])) for i,c in enumerate(caps)]
json.dump([dict(c,t=c['t'].replace('|','\n')) for c in caps if c['t']],open('caps_full.json','w'),ensure_ascii=False)
base={'fps':30,'edge':True,'capsFile':'ep06/v2/caps_full.json','scale':1,'edgeW':44,'capX':360,'capY':935,'capScale':0.84,'shots':shots}
json.dump(base,open('full.json','w'))
# one still per shot
st=[int((starts[i]+min(starts[i+1]-starts[i]-0.1,max(1.2,(starts[i+1]-starts[i])*0.6)))*30) for i in range(len(shots))]
print(' '.join(map(str,st)))
