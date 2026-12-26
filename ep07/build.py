# Ep 07 "Pachaas rupaye wali Maa" -- python3 build.py  (stills: one mid-frame per shot -> contact.png)
import re,json,os,sys,glob,subprocess,shutil
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));K=os.path.join(H,'..','kit2d')
T=["\"Maa, aapko paison ki {samajh} nahi hai.\"","Ye main {har mahine} kehta tha.","Meri tankhwah {80,000} thi.","Maa sabziwale se {5 rupaye} ke liye ladti thi.",
"Phir ek din Papa ki dukaan par {taala} lagne ki naubat aa gayi.","{8 din} mein {2 lakh} chahiye the.","Maine apna khata dekha. {11,400} rupaye.","Doston ko phone kiya.",
"\"Yaar, is mahine {tight} hai.\"","Papa dukaan ki chaabi liye chup baithe the.","{26 saal} ki dukaan thi.","Tabhi Maa rasoi se {aate ka dibba} le aayin.",
"Andar aata nahi, {passbook} thi.","Aakhri panne par likha tha: {2,64,000}","\"Ye kahan se aaye, Maa?\"","\"Roz ke {50 rupaye}. {12 saal} se.\"",
"Wahi 5 rupaye, jinke liye main {hansta} tha.","\"Ye to tere {ghutne} ke operation ke liye the na?\"","\"Ghutna to ruk jayega.","Tumhari {dukaan} nahi rukni chahiye.\"",
"Us raat maine {pehli baar} dekha,","Maa seedhi {ek-ek pair} rakhkar chadhti hain.","\"Aapne kabhi {bataya} kyun nahi?\"","\"Beta, tujhe paison ki {samajh} nahi hai.\"",
"Badi kamai se ghar {nahi} bachta.","{Bachayi hui} chhoti rakam bachati hai.","","",""]
T=[re.sub(r'\{([^}]*)\}',lambda m:' '.join('{%s}'%w for w in m.group(1).split()),x) for x in T]
caps=[];t=0.3
for i,x in enumerate(T):
    d=2.6 if not x else max(1.6,0.42*len(x.split())+0.5)
    caps.append({'n':i+1,'s':round(t,2),'e':round(t+d,2),'t':x});t+=d+0.15
json.dump(caps,open(H+'/caps_est.json','w'),indent=0,ensure_ascii=False)
def p(c,x,z,**k):return dict(char=c,x=x,z=z,**k)
M,PA,S='maa7','papa','main26'
def room(r,people,**k):return dict(type='e7_room',room=r,people=people,**k)
def close(c,mood,place='kitchen',**k):return dict(type='e4_close',char=c,mood=mood,place='room:'+place,**k)
def ins(kind,**k):return dict(type='e7_ins',kind=kind,**k)
def talk(a=0.2,b=2.4):return dict(talk=True,t0=a,t1=b)
SH=[(1,close(S,'stern',**talk())),
(2,room('kitchen',[p(S,.45,3.7,mood='smug',**talk()),p(M,-.45,4.1,mood='sad')],push=.08,pan=40)),
(3,ins('salary')),(4,ins('sabzi')),(5,ins('shutter')),(6,ins('calendar')),(7,ins('balance')),
(8,close(S,'worry','living',hold=None)),(9,ins('call')),
(10,room('living',[p(PA,.1,4.0,sit=True,mood='sad'),p(S,.8,4.4,mood='worry')],push=.14,pan=-30)),
(11,ins('keys')),
(12,room('living',[p(M,0,0,path=dict(x0=-1.1,x1=-.25,z0=5.6,z1=3.7,ta=0,tb=2.2),mood='warm'),p(PA,.55,4.3,mood='sad'),p(S,1.0,4.8,mood='shock')],push=.08,pan=30)),
(13,ins('dabba')),(14,ins('passbook')),
(15,close(S,'shock','living',**talk(.1,1.6))),(16,close(M,'warm','living',**talk())),
(17,close(S,'sad','living')),
(18,close(PA,'worry','living',**talk())),
(19,close(M,'warm','living',**talk(.1,1.5))),
(20,room('living',[p(M,-.35,3.6,mood='warm',**talk()),p(PA,.45,3.8,mood='sad')],push=.14)),
(21,close(S,'shock','living')),(22,ins('stairs')),
(23,room('kitchen',[p(S,.4,3.6,mood='sad',**talk()),p(M,-.4,3.8,mood='warm')],push=.1,pan=-30)),
(24,close(M,'warm',**talk(.2,3.0))),
(25,ins('lesson')),(27,ins('ab')),(29,ins('follow'))]
shots=[]
for i,(row,s) in enumerate(SH):
    a=0 if i==0 else caps[row-1]['s'];b=caps[SH[i+1][0]-1]['s'] if i+1<len(SH) else caps[-1]['e']+.5
    s['dur']=round(b-a,2);shots.append({k:v for k,v in s.items() if v is not None})
sc={'fps':30,'edge':True,'edgeW':44,'capX':360,'capY':905,'capScale':0.84,'caps':[c for c in caps if c['t']],'endRow':26,'endCard':False,'badge':{'ep':'','sub':''},'shots':shots}
json.dump(sc,open(H+'/scene.json','w'),ensure_ascii=False)
out=H+'/_stills';shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox']);g=b.new_page(viewport={'width':720,'height':1280})
    g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+K+'/runner.html');g.wait_for_function('window.ready===true')
    g.add_script_tag(path=H+'/scenes.js');print(g.evaluate('s=>window.loadScene(s)',sc))
    a=0
    for i,s in enumerate(shots):
        g.evaluate('i=>window.frame(i)',int((a+s['dur']*.75)*30));g.screenshot(path=f'{out}/{i:02d}.png');a+=s['dur']
    b.close()
f=sorted(glob.glob(out+'/*.png'));W,Hh=288,512;S_=Image.new('RGB',(6*W,((len(f)+5)//6)*Hh),'white')
for i,x in enumerate(f):
    S_.paste(Image.open(x).convert('RGB').resize((W,Hh)),((i%6)*W,(i//6)*Hh))
S_.save(H+'/contact.png');print(len(f),'shots',round(t,1),'s')
