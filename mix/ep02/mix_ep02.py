import numpy as np, soundfile as sf, subprocess, json
SR=44100; END=84.2
T=json.load(open('timing.json')); st=T['starts']; du=T['durs']; total=T['total']
N=int(END*SR); SFX='/home/claude/munafabhaiji-assets/sfx/'
def load(path):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',path,'-ar',str(SR),'-ac','1','tmp.wav'],check=True)
    x,_=sf.read('tmp.wav'); return x.copy()
voice,_=sf.read('voice_only_fast.wav'); V=np.zeros(N); V[:len(voice)]=voice[:N]
fr=int(0.05*SR); nfr=len(V)//fr
fr_rms=np.sqrt(np.mean(V[:nfr*fr].reshape(nfr,fr)**2,axis=1))
act=fr_rms>0.02; vrms=np.sqrt(np.mean(fr_rms[act]**2)); vpeak=np.abs(V).max()
print('voice speech rms dBFS',round(20*np.log10(vrms),1),'peak',round(20*np.log10(vpeak),1))
# speech mask 0..1 (smoothed) for ducking beds
m=np.repeat(np.clip((fr_rms-0.015)/0.03,0,1),fr); m=np.pad(m,(0,N-len(m)))
k=int(0.25*SR); m=np.convolve(m,np.ones(k)/k,mode='same'); duck=1-0.5*m
def rms_scale(x,rel_db): r=np.sqrt(np.mean(x**2)); return x*(vrms*10**(rel_db/20)/max(r,1e-9))
def peak_scale(x,rel_db): return x*(vpeak*10**(rel_db/20)/max(np.abs(x).max(),1e-9))
def shape(x,fi=0.05,fo=0.3,length=None):
    if length: x=x[:int(length*SR)]
    x=x.copy(); a=int(fi*SR); b=int(fo*SR)
    if a>0: x[:a]*=np.linspace(0,1,min(a,len(x)))[:len(x[:a])]
    if b>0 and len(x)>b: x[-b:]*=np.linspace(1,0,b)
    return x
beds=np.zeros(N); acts=np.zeros(N)
def put(arr,x,t):
    s=int(t*SR); e=min(N,s+len(x))
    if 0<=s<N: arr[s:e]+=x[:e-s]
at=lambda i,f=0.0: st[i]+f*du[i]          # i = voice line index 0..13 (l01..l14)
# ---- beds (ducked under voice) ----
empty=load(SFX+'rest_empty_room.mp3'); busy=load(SFX+'rest_busy_amb.mp3'); street=load(SFX+'street_amb.mp3'); crowd=load(SFX+'crowd_murmur.mp3')
put(beds,shape(rms_scale(empty,-18),0.8,0.8,length=6.4),0.0)                              # l01 quiet restaurant
put(beds,shape(rms_scale(street,-19),0.6,0.8,length=4.4),at(1,-0.02))                     # l02 street, mocked
put(beds,shape(rms_scale(empty,-17),1.0,2.0),at(2,-0.04))                                 # l03 empty hall begins
put(beds,shape(rms_scale(empty,-17),2.0,2.0),at(2,-0.04)+18)                              # extend (xfade)
put(beds,shape(rms_scale(street,-23),0.5,1.0,length=4.4),at(3,0.0))                       # l04 passers-by outside, soft
put(beds,shape(rms_scale(busy,-17),3.0,3.0),at(7,0.45))                                   # l08 hall fills, bed switches
put(beds,shape(rms_scale(busy,-17),3.0,2.5),at(7,0.45)+22)                                # extend to l12
put(beds,shape(rms_scale(crowd,-21),1.0,1.5,length=6.0),at(10,0.0))                       # l11 owners gather
# fade the empty bed out while busy fades in (l08): cut empty bed after 44.2
e0=int(44.0*SR); e1=int(46.5*SR); beds[e0:e1]*=0  # empty copies were length-limited; keep explicit
# ---- action sounds (only where picture shows them) ----
chime=load(SFX+'door_chime.mp3'); chair=load(SFX+'chair_pull.mp3'); cut=load(SFX+'cutlery_eat.mp3')
tawa=load(SFX+'tawa_sizzle.mp3'); glass=load(SFX+'steel_glass_water.mp3'); foot=load(SFX+'footsteps_tile.mp3')
laugh=load(SFX+'men_laugh.mp3'); scoot=load(SFX+'scooter_pass.mp3')
put(acts,shape(peak_scale(cut,-17),0.1,0.5,length=3.4),1.7)                               # l01 eating
put(acts,shape(peak_scale(laugh,-13),0.05,0.6,length=3.0),at(1,0.02))                     # l02 laugh on "hanste the"
put(acts,shape(peak_scale(tawa,-24),0.5,1.2,length=6.0),12.0)                             # l03 far kitchen
put(acts,shape(peak_scale(scoot,-16),0.2,0.8),17.4)                                       # l04 scooter passes
put(acts,shape(peak_scale(chime,-15),0.02,0.8,length=2.2),35.45)                          # l07 he enters
put(acts,shape(peak_scale(chair,-14),0.02,0.4,length=2.4),36.30)                          # sits
put(acts,shape(peak_scale(glass,-16),0.02,0.4,length=2.4),37.65)                          # water
put(acts,shape(peak_scale(cut,-18),0.3,0.6,length=3.8),39.35)                             # eats
for tt,g in [(41.95,-16),(43.15,-17),(44.40,-18)]:                                        # l08 three groups walk in
    put(acts,shape(peak_scale(chime,g),0.02,0.8,length=1.8),tt)
put(acts,shape(peak_scale(foot,-19),0.2,0.8,length=5.0),42.0)                             # footsteps tile
put(acts,shape(peak_scale(chime,-18),0.02,0.8,length=1.6),62.6)                           # l11 another owner arrives
mix=V+beds*duck+acts
pal=load('palette.wav'); pal=np.pad(pal,(0,max(0,N-len(pal))))[:N]; mix+=pal*0.5
mix=np.pad(mix,(0,0)); mix/=max(1,np.abs(mix).max()/0.95)
sf.write('mix_ep02.wav',mix,SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mix_ep02.wav','-af','loudnorm=I=-14:TP=-1.5','-b:a','160k','/mnt/user-data/outputs/ep02_voice_sfx_v1.mp3'],check=True)
# ---- checks (0.4 s windows where the voice is speaking >60% of the time) ----
w=int(0.4*SR); nw=N//w
Vw=V[:nw*w].reshape(nw,w); Rw=(beds*duck+acts+pal*0.5)[:nw*w].reshape(nw,w)
vr=np.sqrt(np.mean(Vw**2,axis=1)); rr=np.sqrt(np.mean(Rw**2,axis=1))
speaking=np.mean(np.abs(Vw)>0.02,axis=1)>0.6
ratio=20*np.log10(np.maximum(rr,1e-9)/np.maximum(vr,1e-9))[speaking]
print('windows',int(speaking.sum()),'non-voice vs voice (dB): median',round(float(np.median(ratio)),1),'p95',round(float(np.percentile(ratio,95)),1),'max',round(float(ratio.max()),1))
tt=np.where(speaking)[0][np.argsort(-ratio)[:5]]*0.4
print('loudest vs voice at t=',[round(float(t),1) for t in tt])
out=subprocess.run(['ffmpeg','-hide_banner','-i','/mnt/user-data/outputs/ep02_voice_sfx_v1.mp3','-af','loudnorm=I=-14:TP=-1.5:print_format=summary','-f','null','-'],capture_output=True,text=True).stderr
print([l.strip() for l in out.splitlines() if 'Input Integrated' in l or 'Input True Peak' in l])
