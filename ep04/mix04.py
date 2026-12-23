#!/usr/bin/env python3
"""Ep 04 audio mix: voice + SFX sheet + emotion beds. usage: python3 ep04/mix04.py voice.wav out_prefix
Levels are set relative to the measured voice (speech RMS), so every sound is clearly audible (Sahil's rule)."""
import sys,os,json,subprocess,numpy as np,soundfile as sf
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(HERE,'..');SR=44100
voice_f,outp=sys.argv[1],sys.argv[2]
CAP=json.load(open(os.path.join(HERE,'caps.json')));R=lambda n,off=0.0:CAP[n-1]['s']+off;RE=lambda n,off=0.0:CAP[n-1]['e']+off
v=sf.read(voice_f,dtype='float32')[0];v=v if v.ndim==1 else v.mean(1)
TOTAL=CAP[-1]['e']+1.25;N=int(TOTAL*SR)+SR;voice=np.zeros(N,np.float32);voice[:len(v)]=v[:N]
db=lambda x:20*np.log10(max(x,1e-9));lin=lambda d:10**(d/20)
act=v[np.abs(v)>0.02];VREF=db(np.sqrt(np.mean(act**2)))   # speech rms in dBFS
def load(name):
    p=os.path.join(ROOT,'sfx',name+'.mp3');subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ar',str(SR),'-ac','1','/tmp/_s.wav'],check=True)
    return sf.read('/tmp/_s.wav',dtype='float32')[0]
def fit(x,target_db):  # scale active rms to target, peak limited to -3 dBFS
    a=x[np.abs(x)>0.004];r=np.sqrt(np.mean(a**2)) if len(a) else 1e-6;g=lin(target_db)/r;y=x*g;pk=np.abs(y).max()
    return y*(lin(-3)/pk) if pk>lin(-3) else y
def peakfit(x,pk_db):
    pk=np.abs(x).max();return x*(lin(min(pk_db,-4))/max(pk,1e-6))
def env(n,fi,fo):
    e=np.ones(n,np.float32);a=int(fi*SR);b=int(fo*SR)
    if a>0:e[:min(a,n)]=np.linspace(0,1,min(a,n))
    if b>0:e[-min(b,n):]*=np.linspace(1,0,min(b,n))
    return e
def resample(x,f): return np.interp(np.arange(0,len(x)-1,f),np.arange(len(x)),x).astype(np.float32)
# voice envelope for ducking the beds
w=int(0.05*SR);ve=np.convolve(np.abs(voice),np.ones(w)/w,'same');ve=np.clip(ve/ (np.percentile(ve[ve>0.01],90)),0,1)
sm=np.zeros_like(ve);a_,r_=np.exp(-1/(0.08*SR)),np.exp(-1/(0.35*SR));s=0.0
for i,x in enumerate(ve): s=a_*s+(1-a_)*x if x>s else r_*s+(1-r_)*x; sm[i]=s
DUCK=1-0.5*sm.astype(np.float32)       # -6 dB under speech
tiers={'action':-9,'amb':-27,'pad':-22,'tens':-23,'pal':-21}
dry=np.zeros(N,np.float32);bed=np.zeros(N,np.float32);log=[]
def put(layer,x,t,tier,gain=0,fi=0.01,fo=0.05,speed=1.0,trim=None,tag=''):
    if speed!=1.0:x=resample(x,speed)
    if trim:x=x[int(trim[0]*SR):int((trim[0]+trim[1])*SR)]
    y=(peakfit(x,tiers[tier]+gain*0.5) if tier=='action' else fit(x,tiers[tier]+gain))*env(len(x),fi,fo);i=int(t*SR);j=min(N,i+len(y));layer[i:j]+=y[:j-i]
    log.append((round(t,2),tag,tier,gain))
def loop(layer,name,t0,t1,tier,gain=0,fi=0.6,fo=0.8,tag=''):
    x=load(name);y=fit(x,tiers[tier]+gain);n=int((t1-t0)*SR);out=np.zeros(n,np.float32);c=int(0.4*SR);i=0
    while i<n:
        seg=y[:min(len(y),n-i)].copy();seg[:c]*=np.linspace(0,1,min(c,len(seg)))[:c] if i>0 else 1;
        out[i:i+len(seg)]+=seg;i+=len(y)-c
    out*=env(n,fi,fo);i0=int(t0*SR);layer[i0:i0+n]+=out[:N-i0];log.append((round(t0,2),tag or name,'bed',gain))
# ---------- ambience ----------
loop(bed,'ep04_ceiling_fan',R(3),RE(29)+0.5,'amb',0,tag='fan room tone')
loop(bed,'crowd_murmur',R(24,0.2),RE(25,0.6),'amb',0,fi=1.0,fo=1.0,tag='relatives murmur')
# ---------- emotion beds (tension -> shame -> sad -> warm) ----------
def one(layer,name,t,dur,tier,gain=0,fi=1.0,fo=1.2,tag=''):
    x=load(name);x=x[:int(dur*SR)];put(layer,x,t,tier,gain,fi,fo,tag=tag or name)
one(bed,'ep04_tension_drone',R(4,0.2),6.0,'tens',-2,tag='tension: Didi ki shaadi, paise kam')
one(bed,'ep04_tension_drone',R(7),7.0,'tens',0,tag='tension: haath tang hai -> diary')
one(bed,'ep04_tension_drone',R(11,0.5),8.0,'tens',+2,tag='tension climax: Chacha ka naam padha')
one(bed,'ep04_sad_piano',R(15,0.2),7.0,'pad',0,fi=0.8,fo=1.8,tag='sad: ye maangne ke liye nahi likhi thi')
one(bed,'ep04_sad_piano',R(18,1.5),7.0,'pad',+1,fi=0.8,fo=1.8,tag='sad: Bua ki aankhein bhar aayi')
one(bed,'ep04_warm_pad',R(21,0.2),8.0,'pad',0,tag='warm: kaun kab saath khada tha')
one(bed,'ep04_warm_pad',R(26),8.0,'pad',0,tag='warm: 5,000 vs 31')
one(bed,'ep04_warm_pad',R(30),RE(32)-R(30)+0.6,'pad',-1,fi=0.8,fo=1.6,tag='warm: takeaway + end')
# ---------- action sounds (clearly audible) ----------
H=lambda name,t,gain=0,speed=1.0,trim=None,tag='',fo=0.05,fi=0.005:put(dry,load(name),t,'action',gain,fi,fo,speed,trim,tag or name)
H('ep04_phone_tap',0.15,0,tag='phone: 5,000 counts up')
H('pen_scribble',R(2,0.2),+1,1.0,tag='pen: 31')
H('ep04_family_laugh',R(3,-0.1),+6,trim=(0,2.6),fo=0.5,tag='family laughs')
H('footsteps_tile',R(4,0.2),-5,trim=(0,2.8),fo=0.4,tag='main walks')
H('ep04_phone_tap',R(6,-1.6),0,tag='dials')
H('ep04_gasp',R(8,1.3),0,trim=(0,1.8),tag='Chacha: haath tang hai (awkward)')
H('ep04_book_grab',R(9,0.05),+1,trim=(0,1.2),tag='main snatches diary')
H('footsteps_tile',R(9,0.5),-5,trim=(0,2.4),fo=0.4,tag='main walks angry')
H('ep04_page_flip',R(11,-0.4),+1,tag='diary page')
H('pen_scribble',R(11,0.25),+1,0.92,tag='pen: Bade Chacha');H('pen_scribble',R(11,0.65),0,1.0,tag='pen')
H('pen_scribble',R(11,1.15),+1,1.05,tag='pen: bete ki shaadi');H('pen_scribble',R(11,1.55),-4,0.97,tag='pen')
H('pen_scribble',R(11,1.85),-3,1.12,tag='pen: 21,000')
H('ep04_gasp',R(12,0.05),+3,tag='shock: chehra utar gaya')
H('ep04_heartbeat',R(12,0.3),+1,trim=(0,2.4),fo=0.4,tag='heartbeat: sharm');H('ep04_heartbeat',R(13,0.1),+1,trim=(0,2.4),fo=0.5,tag='heartbeat: sannata')
H('ep04_gulp',R(12,0.75),-1,tag='Chacha gulp (sharminda)')
H('wall_clock_tick',R(13,-0.1),+3,trim=(0,2.4),fo=0.5,tag='silence: clock tick')
H('ep04_page_flip',R(16,0.1),+7,tag='Papa opens page')
H('pen_scribble',R(17,0.15),+1,0.95,tag='pen: 1998');H('pen_scribble',R(17,0.75),+4,1.03,tag='pen')
H('pen_scribble',R(18,0.25),+1,0.9,tag='pen: Chhoti Bua');H('pen_scribble',R(18,0.9),+5,1.0,tag='pen');H('pen_scribble',R(18,1.5),+2,1.1,tag='pen: 50,000')
H('ep04_sniffle',R(19,0.25),+9,tag='Bua sniffle')
H('door_chime',R(23,0.3),+1,trim=(0,2.2),fo=0.5,tag='door: Chacha aaya')
H('footsteps_tile',R(23,0.35),-5,trim=(0,2.6),fo=0.4,tag='Chacha walks in')
H('ep04_envelopes',R(23,2.0),+9,tag='lifafa on table')
H('footsteps_tile',R(24,0.1),-6,trim=(0,2.0),fo=0.4,tag='relatives walk in');H('ep04_envelopes',R(24,1.0),+9,tag='more lifafe')
H('notes_count',R(25,0.05),+7,trim=(0,2.0),fo=0.3,tag='notes count: 2,30,000')
H('pen_scribble',R(30,0.5),+1,1.0,tag='pen: likh lo')
# ---------- palette hits (pop, thud, bell, type...) ----------
pal=[{'t':R(4,0.12),'sfx':'pop'},{'t':R(23,0.0),'sfx':'pop'},{'t':R(26,0.0),'sfx':'pop'},{'t':R(27,0.0),'sfx':'pop','opts':{'pitch':'C6'}},
 {'t':R(9,0.0),'sfx':'thud'},{'t':R(12,0.0),'sfx':'sub'},{'t':R(14,0.3),'sfx':'tok'},
 {'t':R(25,0.8),'sfx':'coins','opts':{'gain':0.45}},{'t':R(25,1.3),'sfx':'coins','opts':{'gain':0.4,'pitch':'E5'}},
 {'t':R(27,1.9),'sfx':'bell','opts':{'gain':0.4,'pitch':'G5','len':2,'verb':0.4}},{'t':R(29,0.9),'sfx':'bell','opts':{'gain':0.4,'pitch':'C6','len':2,'verb':0.4}},
 {'t':R(32,0.1),'sfx':'bell','opts':{'gain':0.4,'pitch':'G5','len':2.4,'verb':0.4}},{'t':R(28),'sfx':'pop'},{'t':R(30),'sfx':'pop'},{'t':R(31),'sfx':'pop'}]
for k in range(11): pal.append({'t':R(31,0.9+k*0.13),'sfx':'type','opts':{'gain':0.35}})
for p in pal: p.setdefault('opts',{});p['label']=p['sfx']
json.dump(pal,open('/tmp/_hits.json','w'));subprocess.run(['node',os.path.join(ROOT,'tools','sfx_palette.mjs'),'/tmp/_hits.json',str(round(TOTAL+1,2)),'/tmp/_pal.wav'],check=True,cwd=ROOT)
px=sf.read('/tmp/_pal.wav',dtype='float32')[0];px=px if px.ndim==1 else px.mean(1);pl=np.zeros(N,np.float32);pl[:len(px)]=px[:N]
pl=fit(pl,tiers['pal'])
# ---------- mix ----------
sfx=dry+bed*DUCK+pl*(0.6+0.4*DUCK)
mix=voice+sfx;pk=np.abs(mix).max();mix=mix/pk*0.89 if pk>0.89 else mix
out=mix[:int(TOTAL*SR)];sf.write(outp+'_raw.wav',out,SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',outp+'_raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','44100',outp+'.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',outp+'.wav','-b:a','192k',outp+'.mp3'],check=True)
sf.write(outp+'_sfxonly.wav',(dry+bed*DUCK+pl*(0.6+0.4*DUCK))[:int(TOTAL*SR)],SR)
# ---------- audibility report ----------
rep=[];so=sf.read(outp+'_sfxonly.wav',dtype='float32')[0]
for t,tag,tier,g in log:
    if tier=='action':
        i=int(t*SR);a=so[i:i+int(0.5*SR)];vs=voice[i:i+int(0.5*SR)]
        ar=a[np.abs(a)>0.01];ra=db(np.sqrt(np.mean(ar**2))) if len(ar) else -99;rv=db(np.sqrt(np.mean(vs**2))+1e-9)
        rep.append((float(t),tag,float(round(ra,1)),float(round(rv,1))))
json.dump({'voice_ref_db':float(round(VREF,1)),'hits':rep,'log':[(float(a),b,c,float(d)) for a,b,c,d in log]},open(outp+'_log.json','w'))
print('voice speech rms',round(VREF,1),'dBFS; total',round(TOTAL,1),'s;',len(log),'sounds + palette')
