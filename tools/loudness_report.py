#!/usr/bin/env python3
"""Loudness report + fixer for episode audio (Sahil's rule: every SFX must be clearly audible, nothing may cover the voice).

  python3 tools/loudness_report.py report  sfx/ep04_*.mp3 sfx/pen_scribble.mp3     # LUFS, true peak, active RMS, crest per file
  python3 tools/loudness_report.py check   final.mp4|mix.wav                       # whole mix vs the -14 LUFS / TP -1.5 target
  python3 tools/loudness_report.py fix     in.mp3 out.wav --tier action|pad|tens|amb|pal [--gain dB]   # normalise one sound

Why two kinds of normalising: short hits (pen, gulp, page) are matched by PEAK (an RMS match under-scales sparse sounds);
long beds/pads/ambience are matched by active RMS (a peak match over-scales them). Tiers are relative to the voice:
  voice speech RMS ~ -11 dBFS | action hit peak -9 | pad rms -22 | tension rms -23 | palette rms -21 | ambience rms -27 (ducked 6 dB under speech)
Final mix: integrated -14 LUFS (+-1), true peak <= -1.5 dBTP.  Same numbers are used by ep04/mix04.py (copy it for the next episode).
"""
import sys,re,subprocess,numpy as np,soundfile as sf
SR=44100
TIERS={'action':('peak',-9),'pad':('rms',-22),'tens':('rms',-23),'pal':('rms',-21),'amb':('rms',-27)}
db=lambda x:20*np.log10(max(float(x),1e-9));lin=lambda d:10**(d/20)
def load(p):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ar',str(SR),'-ac','1','/tmp/_lr.wav'],check=True);return sf.read('/tmp/_lr.wav',dtype='float32')[0]
def ebur(p):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=re.findall(r'I:\s+(-?[\d.]+) LUFS',r);P=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',r)
    return (float(I[-1]) if I else None),(float(P[-1]) if P else None)
def active_rms(x):
    a=x[np.abs(x)>0.004];return db(np.sqrt(np.mean(a**2))) if len(a) else -99
def cmd_report(files):
    print(f"{'file':32s}{'LUFS':>8s}{'peak':>8s}{'rms':>8s}{'crest':>7s}  note")
    for p in files:
        x=load(p);I,P=ebur(p);r=active_rms(x);pk=db(np.abs(x).max());note=''
        if pk<-20: note='VERY QUIET - fix before use'
        elif r<-45: note='mostly silence'
        print(f"{p.split('/')[-1][:31]:32s}{(I if I is not None else float('nan')):8.1f}{pk:8.1f}{r:8.1f}{pk-r:7.1f}  {note}")
def cmd_check(p):
    I,P=ebur(p);print(f'integrated {I} LUFS, true peak {P} dBTP')
    ok=I is not None and abs(I+14)<=1 and P is not None and P<=-1.0
    print('OK (YouTube/Instagram standard)' if ok else 'WARN: target is -14 LUFS (+-1) and true peak <= -1.5 dBTP: rerun loudnorm=I=-14:TP=-1.5')
def cmd_fix(i,o,tier,gain=0.0):
    x=load(i);kind,t=TIERS[tier];t+=gain
    y=x*(lin(t)/max(np.abs(x).max(),1e-6)) if kind=='peak' else x*(lin(t)/lin(active_rms(x)))
    pk=np.abs(y).max();y=y*(lin(-3)/pk) if pk>lin(-3) else y
    sf.write(o,y,SR);print(f'{i} -> {o}  tier {tier} ({kind} {t} dB)')
if __name__=='__main__':
    a=sys.argv[1:]
    if not a: print(__doc__);sys.exit(0)
    if a[0]=='report': cmd_report(a[1:])
    elif a[0]=='check': cmd_check(a[1])
    elif a[0]=='fix': cmd_fix(a[1],a[2],a[a.index('--tier')+1] if '--tier' in a else 'action',float(a[a.index('--gain')+1]) if '--gain' in a else 0.0)
