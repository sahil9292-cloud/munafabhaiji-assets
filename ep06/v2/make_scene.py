import json,sys
S=lambda ty,row,**k:dict(type=ty,dur=3,text='',row=row,**k)
shots=[S('e6_offer',1),S('e6_night',18),S('e6_close',20,talk=False),S('e6_pen',23)]
caps=json.load(open('../caps.json'))
# stills scene: each shot 3 s, with that row's caption
out=[]
for i,x in enumerate(shots):
    r=x.pop('row');out.append(dict(caps[r-1],t=caps[r-1]['t'].replace('|','\n'),s=i*3+0.2,e=i*3+2.9))
json.dump(out,open('caps_stills.json','w'),ensure_ascii=False)
json.dump({'fps':30,'edge':True,'capsFile':'ep06/v2/caps_stills.json','scale':1,'edgeW':44,'capX':360,'capY':935,'capScale':0.84,'shots':shots},open('stills.json','w'))
