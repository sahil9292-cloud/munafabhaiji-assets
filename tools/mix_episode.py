#!/usr/bin/env python3
"""Episode audio mixer driven by a JSON job (runs in GitHub Actions: .github/workflows/mix_audio.yml, or locally).
  python3 tools/mix_episode.py mix_jobs/ep04.json
Reads: voice clips (voice/epNN/lNN.mp3), caption rows (epNN/caps.json), sfx/*.mp3, palette hits (tools/sfx_palette.mjs).
Writes: <out>/mix.flac, <out>/mix.mp3, <out>/report.md, <out>/report.json   (report.json["gate"] is PASS or FAIL)
Levels follow AUDIO_LEVELS.md: action hits peak-normalised, pads/tension/ambience RMS-normalised and ducked 6 dB under speech, final -14 LUFS.
Time references in the job: {"t": 12.5} absolute seconds, or {"row": 11, "off": 0.25, "at": "s"|"e"} relative to a caption row start/end.
"""
import sys,os,json,subprocess,numpy as np,soundfile as sf
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');SR=44100
job=json.load(open(sys.argv[1]));out=os.path.join(ROOT,job['out']);os.makedirs(out,exist_ok=True);TMP='/tmp/_mix';os.makedirs(TMP,exist_ok=True)
CAP=json.load(open(os.path.join(ROOT,job['caps'])))
db=lambda x:20*np.log10(max(float(x),1e-9));lin=lambda d:10**(d/20)
def T(r):
    if 't' in r: return float(r['t'])
    c=CAP[r['row']-1];return c['e' if r.get('at')=='e' else 's']+r.get('off',0.0)
def sh(cmd): subprocess.run(cmd,check=True)
# ---- voice ----
V=job['voice'];parts=[]
for i,c in enumerate(V['clips']):
    w=f'{TMP}/c{i:02d}.wav';sh(['ffmpeg','-y','-loglevel','error','-i',os.path.join(ROOT,c),'-filter:a',f"atempo={V.get('atempo',1.15)},aformat=sample_rates={SR}:channel_layouts=mono",w]);parts.append(w)
fc=';'.join(f"[{i}:a]apad=pad_dur={V.get('gap',0.3) if i<len(parts)-1 else 0}[a{i}]" for i in range(len(parts)))+';'+''.join(f'[a{i}]' for i in range(len(parts)))+f'concat=n={len(parts)}:v=0:a=1[o]'
ins=[];[ins.extend(['-i',p]) for p in parts];sh(['ffmpeg','-y','-loglevel','error']+ins+['-filter_complex',fc,'-map','[o]',f'{TMP}/voice.wav'])
v=sf.read(f'{TMP}/voice.wav',dtype='float32')[0];v=v if v.ndim==1 else v.mean(1)
TOTAL=CAP[-1]['e']+job.get('tail',1.25);N=int(TOTAL*SR)+SR;voice=np.zeros(N,np.float32);voice[:len(v)]=v[:N]
VREF=db(np.sqrt(np.mean(v[np.abs(v)>0.02]**2)))
# ---- helpers ----
TIERS={'action':-9,'amb':-27,'pad':-22,'tens':-23,'pal':-21}
missing=[];_cache={}
def load(name):
    if name in _cache:return _cache[name]
    p=os.path.join(ROOT,'sfx',name+'.mp3')
    if not os.path.exists(p): missing.append(name);_cache[name]=np.zeros(SR//10,np.float32);return _cache[name]
    sh(['ffmpeg','-y','-loglevel','error','-i',p,'-ar',str(SR),'-ac','1',f'{TMP}/_s.wav']);_cache[name]=sf.read(f'{TMP}/_s.wav',dtype='float32')[0];return _cache[name]
def rmsfit(x,t):
    a=x[np.abs(x)>0.004];r=np.sqrt(np.mean(a**2)) if len(a) else 1e-6;y=x*(lin(t)/r);pk=np.abs(y).max();return y*(lin(-3)/pk) if pk>lin(-3) else y
def peakfit(x,t): return x*(lin(min(t,-4))/max(np.abs(x).max(),1e-6))
def env(n,fi,fo):
    e=np.ones(n,np.float32);a,b=int(fi*SR),int(fo*SR)
    if a>0:e[:min(a,n)]=np.linspace(0,1,min(a,n))
    if b>0:e[-min(b,n):]*=np.linspace(1,0,min(b,n))
    return e
def resample(x,f): return np.interp(np.arange(0,len(x)-1,f),np.arange(len(x)),x).astype(np.float32)
w=int(0.05*SR);ve=np.convolve(np.abs(voice),np.ones(w)/w,'same');ve=np.clip(ve/np.percentile(ve[ve>0.01],90),0,1)
a_,r_=np.exp(-1/(0.08*SR)),np.exp(-1/(0.35*SR));s=0.0;sm=np.zeros_like(ve)
for i,x in enumerate(ve): s=a_*s+(1-a_)*x if x>s else r_*s+(1-r_)*x;sm[i]=s
DUCK=1-0.5*sm.astype(np.float32)
dry=np.zeros(N,np.float32);bed=np.zeros(N,np.float32);log=[]
def put(layer,x,t,tier,gain=0,fi=0.005,fo=0.05,speed=1.0,trim=None,tag=''):
    if speed!=1.0:x=resample(x,speed)
    if trim:x=x[int(trim[0]*SR):int((trim[0]+trim[1])*SR)]
    y=(peakfit(x,TIERS[tier]+gain*0.5) if tier=='action' else rmsfit(x,TIERS[tier]+gain))*env(len(x),fi,fo);i=int(t*SR);j=min(N,i+len(y));layer[i:j]+=y[:j-i];log.append((float(t),tag,tier,float(gain)))
# ---- hits ----
for h in job.get('hits',[]): put(dry,load(h['sfx']),T(h),'action',h.get('gain',0),h.get('fi',0.005),h.get('fo',0.05),h.get('speed',1.0),h.get('trim'),h.get('tag',h['sfx']));log[-1]=log[-1]+(h.get('gate',True),)
for b in job.get('beds',[]):
    x=load(b['sfx']);x=x[:int(b['dur']*SR)];put(bed,x,T(b),b['tier'],b.get('gain',0),b.get('fi',1.0),b.get('fo',1.2),tag=b.get('tag',b['sfx']))
for l in job.get('loops',[]):
    t0,t1=T(l['from']),T(l['to']);y=rmsfit(load(l['sfx']),TIERS[l['tier']]+l.get('gain',0));n=int((t1-t0)*SR);o=np.zeros(n,np.float32);c=int(0.4*SR);i=0
    while i<n:
        seg=y[:min(len(y),n-i)].copy()
        if i>0:seg[:c]*=np.linspace(0,1,min(c,len(seg)))[:c]
        o[i:i+len(seg)]+=seg;i+=max(len(y)-c,1)
    o*=env(n,l.get('fi',0.6),l.get('fo',0.8));i0=int(t0*SR);bed[i0:i0+n]+=o[:N-i0];log.append((float(t0),l.get('tag',l['sfx']),'bed',float(l.get('gain',0))))
pal=[]
for p in job.get('palette',[]):
    d={'t':T(p),'sfx':p['sfx'],'opts':p.get('opts',{}),'label':p['sfx']};pal.append(d)
for p in job.get('palette_repeat',[]):   # e.g. typing ticks: {"sfx":"type","row":31,"off":0.9,"step":0.13,"count":11,"opts":{"gain":0.35}}
    for k in range(p['count']): pal.append({'t':CAP[p['row']-1]['s']+p.get('off',0)+k*p['step'],'sfx':p['sfx'],'opts':p.get('opts',{}),'label':p['sfx']})
pl=np.zeros(N,np.float32)
if pal:
    json.dump(pal,open(f'{TMP}/hits.json','w'));sh(['node',os.path.join(ROOT,'tools','sfx_palette.mjs'),f'{TMP}/hits.json',str(round(TOTAL+1,2)),f'{TMP}/pal.wav'])
    px=sf.read(f'{TMP}/pal.wav',dtype='float32')[0];px=px if px.ndim==1 else px.mean(1);pl[:len(px)]=px[:N];pl=rmsfit(pl,TIERS['pal'])
sfx_layer=dry+bed*DUCK+pl*(0.6+0.4*DUCK)
mix=voice+sfx_layer;pk=np.abs(mix).max();mix=mix/pk*0.89 if pk>0.89 else mix;n_out=int(TOTAL*SR)
sf.write(f'{TMP}/raw.wav',mix[:n_out],SR);sh(['ffmpeg','-y','-loglevel','error','-i',f'{TMP}/raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),f'{TMP}/final.wav'])
sh(['ffmpeg','-y','-loglevel','error','-i',f'{TMP}/final.wav',os.path.join(out,'mix.flac')]);sh(['ffmpeg','-y','-loglevel','error','-i',f'{TMP}/final.wav','-b:a','192k',os.path.join(out,'mix.mp3')])
# ---- gates + report ----
m=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f'{TMP}/final.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
import re;LUFS=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',m)[-1]);TP=float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',m)[-1])
rows=[];fails=[];warns=[]
for ent in log:
    t,tag,tier,g=ent[:4];gt=ent[4] if len(ent)>4 else True
    if tier!='action':continue
    i=int(t*SR);a=sfx_layer[i:i+int(0.8*SR)];vs=voice[i:i+int(0.8*SR)];ap=db(np.abs(a).max());ar=a[np.abs(a)>0.01];arms=db(np.sqrt(np.mean(ar**2))) if len(ar) else -99;vr=db(np.sqrt(np.mean(vs**2))+1e-9)
    st='ok'
    if not gt: st='bed-like (not gated)'
    elif ap<-20: st='FAIL inaudible';fails.append(f'{t:.2f}s {tag}: sfx peak {ap:.1f} dBFS (< -20)')
    elif vr>-16 and arms>vr+1: st='FAIL covers the voice';fails.append(f'{t:.2f}s {tag}: sfx {arms:.1f} vs voice {vr:.1f} dB while speaking')
    elif arms>VREF-4: st='FAIL too loud overall';fails.append(f'{t:.2f}s {tag}: sfx rms {arms:.1f} dBFS (limit {VREF-4:.1f})')
    elif vr>-16 and arms-vr<-18: st='warn quiet';warns.append(f'{t:.2f}s {tag}: only {arms-vr:.1f} dB vs voice')
    rows.append((t,tag,ap,arms,vr,st))
if missing: fails.append('missing sfx files: '+', '.join(sorted(set(missing))))
if abs(LUFS+14)>1: fails.append(f'final loudness {LUFS} LUFS (target -14 +-1)')
if TP>-1.0: fails.append(f'true peak {TP} dBTP (> -1.0)')
gate='FAIL' if fails else 'PASS'
md=[f"# Mix report {job.get('ep','')}",f'**Gate: {gate}** | final {LUFS} LUFS, true peak {TP} dBTP | voice speech RMS {VREF:.1f} dBFS | length {TOTAL:.1f}s','']
if fails: md+=['## FAILED']+[f'- {f}' for f in fails]+['']
if warns: md+=['## Warnings']+[f'- {f}' for f in warns]+['']
md+=['## Action sounds vs voice','| time | sound | sfx peak | sfx rms | voice rms | status |','|---|---|---|---|---|---|']+[f'| {t:.2f} | {tag} | {ap:.1f} | {ar:.1f} | {vr:.1f} | {st} |' for t,tag,ap,ar,vr,st in rows]
open(os.path.join(out,'report.md'),'w').write('\n'.join(md)+'\n');json.dump({'gate':gate,'lufs':LUFS,'true_peak':TP,'fails':fails,'warns':warns,'voice_rms':VREF,'total':TOTAL},open(os.path.join(out,'report.json'),'w'),indent=1)
print(open(os.path.join(out,'report.md')).read()[:1500])
