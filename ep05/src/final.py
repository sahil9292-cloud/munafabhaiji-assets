import json,subprocess,re
R='/home/claude/repo/sfx/'; A='a/'
D=json.load(open(A+'dur.json'))
def C(*x): return list(x)
SC=[
[('n01',C('Hamare {mama ji} ki','dukaan pe {6 mahine} se','{sale gir} rahi thi.','Phir unhone {40 ghar} mein','ek-ek {khaali dabba} bheja.'))],
[('n02',C('Hua ye ki saamne','{3,000 logon} wala','mall khul gaya.','Padosi Gupta ji bole,')),('g01',C('"Ab ye {dukaan band!}"'))],
[('n03',C('Pareshaan {Raju doodhwala} bhi tha.','{200} mein se {60 ghar}','chhoot gaye the.','Sab mall se {packet}','wala doodh laane lage.'))],
[('n04',C('Ek shaam dono {chai} pe baithe.','Mama ji bole,')),('m01_deepak',C('"Mujhe pata hai kiska kya','{kab khatam} hota hai,','par poochne wala koi nahi."')),('n05',C('Raju hansa,')),('r01',C('"Arre, main roz subah','{140 darwaze} khatkhatata hoon!"'))],
[('n06',C('Mama ji ne {deewar} dikhayi.','{300 ghar} ke chalk ke nishaan.','Kiska {atta} kab khatam,','{sab likha} tha.'))],
[('n07',C('Har dabbe mein ek {chitthi} gayi.')),('a01',C('"Kuch khatam ho, to dabba','darwaze par {ulta} rakh dena."'))],
[('n08',C('Gupta ji pet pakad ke hanse,')),('g02',C('"{Khaali dabba} bech rahe ho?','Ab to {pakka band!}"'))],
[('n09',C('Agli subah Raju daudta hua aaya,')),('r02',C('"Mama ji! {32 dabbe ulte!}','Poore battees!"'))],
[('n10',C('Kya chahiye,','{poochna bhi nahi} pada.','{Deewar} ne bata diya.','Raju ko har order pe','{5 rupaye}.'))],
[('n11',C('Phir ek din {Raju} ka chehra utra hua tha.')),('r03',C('"Mama ji... {Kamla dadi} ka dabba','{3 din} se seedha hai.','Aur kal ka {doodh} bhi','wahin pada hai."'))],
[('n12',C('Mama ji dukaan khuli chhod ke {bhaage}.','Dadi {bukhar} mein akeli padi thin.','Bharrai awaaz mein bolin,')),('d01',C('"Beta to phone tak nahi karta...','tumhe {kaise} pata chala?"'))],
[('n13',C('{3 mahine} baad sale double,','aur Raju ke {ghar wapas}.','Ek subah Gupta ji chupke se aaye,')),('g03',C('"Mama ji... ek dabba','{humein bhi} do."'))],
[('n14',C('Mama ji hanse,')),('m02_deepak',C('"Mall ko pata hai tum {kya} khareedte ho.','Humein pata hai {kab khatam} hota hai."'))],
[('n15',C('Seekh: jo {akele} nahi kar sakte,','uske saath {judo}','jiske paas wo cheez pehle se hai.','Aur graahak ke liye','order dena {aasaan} rakho.'))],
[('n16',C('Aapka "{ulta dabba}" kya hai,','aur aapka {Raju} kaun hai?','{Comment} mein batao.'))],
[('n17',C('Main hu {MunafaBhaiJi}.','Dhandhe ki baat,','{kahani ke saath}!'))]]
old=[9,9,9,12,8,10,7,8,9,10,14,11,8,11,9,6]
dur=[];caps=[];voice=[];T=0;starts=[]
for i,sc in enumerate(SC):
    t=.3;cp=[]
    for n,l in sc:
        cp.append([t,D[n]+.2,l]);voice.append((n,T+t));t+=D[n]+.25
    t+=.3 if i<15 else 1.5
    starts.append(T);dur.append(round(t,3));caps.append(cp);T+=t
json.dump({'dur':dur,'caps':caps},open('tl.json','w'))
open('tl.js','w').write('window.TL='+json.dumps({'dur':dur,'caps':caps},ensure_ascii=False))
# (scene, original scene time, file, peak dB, max seconds)
Q=[(0,0,'shop_door_bell',-10,2),(0,3.9,'ep04_page_flip',-9,1),(1,.3,'crowd_murmur',-22,8),(1,2.6,'footsteps_tile',-12,1.5),(2,0,'street_amb',-24,9),(2,.5,'scooter_pass',-12,3),
(3,0,'steel_glass_water',-10,2),(3,8.2,'ep04_family_laugh',-18,1.5),(4,.3,'pen_scribble',-10,3.5),(5,0,'birds_morning',-20,3.5),(5,3.6,'ep04_envelopes',-10,1.5),(5,5.5,'ep04_book_grab',-10,1),
(6,.2,'men_laugh',-14,3),(7,0,'birds_morning',-18,6),(7,.4,'footsteps_dirt',-10,3),(7,3.4,'notes_count',-16,1),(8,.3,'pen_scribble',-14,2),(8,3,'bag_drop',-9,1.5),(8,7,'notes_count',-10,1.5),
(9,0,'wind_soft',-22,10),(9,2,'ep04_tension_drone',-20,8),(10,0,'footsteps_tile',-8,3),(10,3,'ep04_sad_piano',-17,11),(10,3.2,'wall_clock_tick',-22,8),(10,9,'ep04_sniffle',-10,1.5),
(11,0,'shop_door_bell',-10,2),(11,.5,'ep04_warm_pad',-22,10),(11,3.4,'footsteps_tile',-12,1.5),(12,3,'ep04_page_flip',-9,1),(13,.3,'temple_bell_far',-12,3),(13,6,'steel_glass_water',-14,1),
(14,.2,'ep04_phone_tap',-8,1),(14,3,'ep04_phone_tap',-8,1),(15,0,'temple_bell_far',-12,3),(15,0,'ep04_warm_pad',-22,5)]
for i in range(1,16): Q.append((i,0,'ep04_page_flip',-13,.7))
inp=[];fil=[];k=0
for n,at in voice:
    inp+=['-i',A+n+'.wav'];ms=int(at*1000);fil.append(f'[{k}]adelay={ms}:all=1[x{k}]');k+=1
peak={}
for s,o,f,db,mx in Q:
    p=R+f+'.mp3'
    if p not in peak:
        e=subprocess.run(['ffmpeg','-i',p,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        peak[p]=float(re.search(r'max_volume: (\S+)',e).group(1))
    at=starts[s]+o*dur[s]/old[s];ms=int(at*1000)
    inp+=['-i',p];fil.append(f'[{k}]atrim=0:{mx},afade=t=out:st={max(mx-.4,0)}:d=0.4,aresample=44100,volume={db-peak[p]}dB,adelay={ms}:all=1[x{k}]');k+=1
fil.append(''.join(f'[x{j}]' for j in range(k))+f'amix=inputs={k}:normalize=0,apad,atrim=0:{T},loudnorm=I=-14:TP=-1.5,aresample=44100[o]')
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fil),'-map','[o]','-ac','2','mix.wav'],check=True)
print(round(T,2),int(round(T*30)))
