#!/usr/bin/env python3
"""usage: python3 ep04/build_scene.py [out.json] -> scene for kit2d/render.py (shots keyed to caption rows; resolves entries {row,off,dur} and ov rows)"""
import sys,os,runpy,json
HERE=os.path.dirname(os.path.abspath(__file__))
spec=runpy.run_path(os.path.join(HERE,'spec04.py'));SPEC=spec['SPEC'];CAPS=spec['CAPS'];S=spec['S']
sh=SPEC['shots'];starts=[0.0 if i==0 else S(x['row']) for i,x in enumerate(sh)];out=[]
for i,x in enumerate(sh):
    t0=starts[i];s={k:v for k,v in x.items() if k not in('row','ov','entries')}
    s['dur']=round((starts[i+1] if i+1<len(sh) else SPEC['end'])-t0,2)
    if x.get('entries'):
        s['entries']=[]
        for en in x['entries']:
            e=dict(en);a=round(S(e.pop('row'))-t0+e.pop('off',0),2);d=e.pop('dur',0.8);e['t0']=a;e['t1']=round(a+d,2);s['entries'].append(e)
    ovs=[]
    for o in x.get('ov',[]):
        d={k:v for k,v in o.items() if k not in('row','off')};d['t0']=round(S(o['row'])-t0+o.get('off',0),2);ovs.append(d)
    if ovs: s['ov']=ovs
    out.append(s)
scene={'fps':30,'edge':True,'capsFile':'ep04/'+os.environ.get('E4CAPS','caps_est.json'),'endRow':SPEC['endRow'],'badge':SPEC['badge'],'endCard':SPEC['endCard'],'scale':1,'edgeW':44,'capX':360,'capY':905,'capScale':0.84,'shots':out}
json.dump(scene,open(sys.argv[1] if len(sys.argv)>1 else '/tmp/e4/ep04_scene.json','w'),ensure_ascii=False)
print(len(out),'shots',round(sum(s['dur'] for s in out),1),'s');print([(x['row'],round(s['dur'],1)) for x,s in zip(sh,out)])
