#!/usr/bin/env python3
"""ep2d: spec (python dict / json) -> kit2d scene JSON + render2d job JSON.  Saves tokens: shot lengths, overlay times, SFX and accent hits are all keyed to CAPTION ROW numbers
(caps = Whisper-aligned rows, e.g. ep03/caps_raw.json), so changing a script line never needs re-timing by hand.
usage: python3 tools/ep2d.py ep03/spec.py      (spec.py defines SPEC)
SPEC = {name, caps, voice:[...], end, endRow, badge:{ep,sub}, bed:{file,db}, shots:[ {row|at, type, ..., ov:[{k,row|at,off,...}] } ], sfx:[{file,row|at,off,db}], hits:[{sfx,row|at,off,opts}]}
Auto: every overlay gets a 'pop' accent; overlays whose text has a digit also get pen_scribble."""
import json,sys,os,runpy,re,subprocess
VOICE_MEAN=-13.0   # mean level of the Cartesia voice (dB). Library sounds are quiet, so dB below are LOUDNESS RELATIVE TO THE VOICE, converted to real gain per file.
REL={'pen_scribble':-9,'sewing_machine':-13,'shop_door_bell':-9,'shutter_up':-11,'men_laugh':-9,'wall_clock_tick':-17,'footsteps_dirt':-15,'tape_snap':-9,'chair_pull':-12,'notes_count':-9}
_c={}
def lvl(f):
    if f not in _c:
        o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        _c[f]=(float(re.search(r'mean_volume: (-?[\d.]+)',o).group(1)),float(re.search(r'max_volume: (-?[\d.]+)',o).group(1)))
    return _c[f]
def gain(f,rel):  # mean-match to voice+rel, but never push the peak above -3 dBFS
    m,p=lvl(f);return round(min(VOICE_MEAN+rel-m,-3.0-p),1)
spec=runpy.run_path(sys.argv[1])['SPEC'];caps=json.load(open(spec['caps']))
rs=lambda n:caps[n-1]['s']
T=lambda d:(d['at'] if 'at' in d else rs(d['row']))+d.get('off',0)
starts=[(0.0 if i==0 else T(sh)) for i,sh in enumerate(spec['shots'])]
n=len(starts);shots=[];sfx=[];hits=[]
for i,sh in enumerate(spec['shots']):
    s={k:v for k,v in sh.items() if k not in('at','row','off','ov')};s['dur']=round((starts[i+1] if i+1<n else spec['end'])-starts[i],2);ovs=[]
    for o in sh.get('ov',[]):
        o=dict(o);ta=T(o);[o.pop(k,None) for k in('at','row','off')];o['t0']=round(ta-starts[i],2);ovs.append(o)
        hits.append({'t':round(ta,2),'label':'pop','sfx':'pop','opts':{'gain':0.32}})
        txt=str(o.get('text',''))+' '.join(l.get('txt','') if isinstance(l,dict) else l for l in o.get('lines',[]))
        if o['k']=='counter':sfx.append({'file':'sfx/notes_count.mp3','at':round(ta,2),'db':-16})
        elif any(c.isdigit() for c in txt) and o['k']=='chip':sfx.append({'file':'sfx/pen_scribble.mp3','at':round(ta,2),'db':-19})
    s['ov']=ovs;shots.append(s)
for d in spec.get('sfx',[]):sfx.append({'file':d['file'],'at':round(T(d),2),'db':d.get('db',-16)})
for d in spec.get('hits',[]):hits.append({'t':round(T(d),2),'label':d['sfx'],'sfx':d['sfx'],'opts':d.get('opts',{})})
for x in sfx:x['db']=gain(x['file'],REL.get(os.path.basename(x['file'])[:-4],-12))
sfx.sort(key=lambda x:x['at']);hits.sort(key=lambda x:x['t'])
scene={'fps':30,'edge':True,'capsFile':spec['caps'],'endRow':spec['endRow'],'badge':spec['badge'],'endCard':spec.get('endCard',False),'scale':spec.get('scale',1),'edgeW':spec.get('edgeW',44),'shots':shots}
sp=f"kit2d/scenes/{spec['name']}.json";json.dump(scene,open(sp,'w'),ensure_ascii=False,indent=0)
job={'scene':sp,'name':spec['name'],'audio':{'voice':spec['voice'],'gap':0.25,'tempo':1.15,'sfx':sfx,'hits':hits,'hits_db':-6,'bed':dict(spec['bed'],db=gain(spec['bed']['file'],spec['bed'].get('rel',-17)))}}
if spec.get('final_audio'):job['audio']['final_audio']=spec['final_audio']
jp=f"render2d_jobs/{spec.get('jobfile',spec['name'])}.json";json.dump(job,open(jp,'w'),indent=0)
print(sp,len(shots),'shots,',round(sum(x['dur'] for x in shots),1),'s |',jp,len(sfx),'sfx',len(hits),'hits')
