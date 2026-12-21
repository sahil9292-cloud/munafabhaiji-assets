# Ep 04 shot spec: shots keyed to caption rows (caps_est.json now; real Whisper-aligned caps after voice). Built by ep04/build_scene.py
import json,os
HERE=os.path.dirname(os.path.abspath(__file__))
CAPS=json.load(open(os.path.join(HERE,os.environ.get('E4CAPS','caps_est.json')),encoding='utf-8'))
S=lambda n:CAPS[n-1]['s']
E=lambda n:CAPS[n-1]['e']
def rel(row0,row,off=0.0): return round(S(row)-S(row0)+off,2)     # seconds from start of shot (starting at row0) to row
def chip(row,text,x,y,off=0.0,size=32,rot=0,**k): d={'k':'chip','row':row,'off':off,'text':text,'x':x,'y':y,'size':size,'rot':rot};d.update(k);return d
def pe(char,**k): d={'char':char};d.update(k);return d
def seat(char,x,**k): return pe(char,x=x,z=4.75,sit=True,**k)
CH,BU,PA,MA='bchacha','bua','papa','main26'
def sofa_people(row0,chm='smug',bum=None,chtalk=None,butalk=None,chlook=None):
    a=seat(CH,-1.05,mood=chm);b=seat(BU,-0.45,mood=bum)
    if chtalk: a.update(talk=True,t0=chtalk[0],t1=chtalk[1])
    if butalk: b.update(talk=True,t0=butalk[0],t1=butalk[1])
    return [a,b]
REL=[pe('seth',x=0.9,z=6.0),pe('bhabhi',x=0.9,z=6.0),pe('yuva',x=0.9,z=6.0),pe('dadi',x=0.9,z=6.0),pe('teacher',x=0.9,z=6.0),pe('boss',x=0.9,z=6.0)]
def enter_people():
    L=[pe(PA,x=-0.75,z=3.9,mood='warm'),pe(MA,x=0.75,z=3.9,mood='shock')]
    L.append(pe(CH,path=dict(x0=0.0,x1=-0.15,z0=6.0,z1=4.2,ta=0.3,tb=3.2),hold='lifafa',mood='warm'))
    base=rel(23,24,0.0)
    for i,c in enumerate(['seth','bhabhi','yuva','dadi','teacher','boss']):
        xx=[-1.0,0.35,-0.5,0.85,-0.05,1.15][i];zz=[5.0,5.4,5.5,5.0,5.5,5.4][i];ta=base+0.15*i+0.0
        L.append(pe(c,path=dict(x0=(0.0 if i%2 else 0.1),x1=xx,z0=6.0,z1=zz,ta=ta,tb=ta+2.0,hide=True),hold='lifafa'))
    return L
SPEC={
 'end':round(E(32)+1.2,2),'endRow':32,'badge':{'ep':'EP 04','sub':'Papa ki laal diary'},'endCard':True,
 'shots':[
  {'row':1,'type':'e4_split','text':''},
  {'row':3,'type':'e4_room','push':0.08,'pan':50,'people':[seat(CH,-1.05,mood='smug',talk=True,t0=0.1,t1=1.4),seat(BU,-0.45,talk=True,t0=0.4,t1=1.4),pe(PA,x=0.05,z=4.2,mood='warm'),pe(MA,x=0.6,z=3.5,talk=False,hold='phone')]},
  {'row':4,'type':'e4_room','push':0.1,'pan':-40,'people':[seat(CH,-1.05),seat(BU,-0.45),pe(MA,path=dict(x0=0.7,x1=-0.1,z0=4.0,z1=4.0,ta=0.0,tb=3.0),hold='phone',mood='smug')],
     'ov':[chip(4,'\u20b92 lakh kam',500,195,0.1,30,-3)]},
  {'row':6,'type':'e4_close','push':0.12,'char':MA,'mood':'smug','talk':True,'t0':0.2,'t1':2.0,'fx':330,'zoom':1.0},
  {'row':7,'type':'e4_room','push':0.08,'pan':-50,'people':[seat(BU,-0.7,look=-3),pe(CH,x=0.1,z=3.8,shrug=True,bend=2.0,spread=0.22,mood='worry',talk=True,t0=rel(7,8,0.2),t1=rel(7,8,1.6))]},
  {'row':9,'type':'e4_room','push':0.1,'pan':40,'people':[seat(CH,-1.05,mood='worry'),seat(BU,-0.45),pe(PA,x=0.55,z=4.3,mood='shock'),pe(MA,path=dict(x0=-0.25,x1=0.25,z0=4.5,z1=4.1,ta=0.1,tb=2.4),hold='diary',mood='stern')]},
  {'row':11,'type':'e4_diary','old':['Mama ji - 2004 - 11,000','Nani - 2006 - 5,100'],'skin':'#b0784f',
     'entries':[{'txt':'Bade Chacha - 2009','row':11,'off':0.2,'dur':0.9,'w':210},{'txt':'bete ki shaadi','row':11,'off':1.1,'dur':0.7,'w':170,'gap':1.0},{'txt':'\u20b9 21,000','row':11,'off':1.8,'dur':0.7,'w':130,'size':28,'circle':{'x':108,'rx':70},'gap':1.0}]},
  {'row':12,'type':'e4_close','push':0.12,'char':CH,'mood':'shy','fx':300,'dy':34,'rot':-5},
  {'row':13,'type':'e4_room','push':0.12,'pan':0,'fx':300,'people':[seat(CH,-1.05,mood='shy'),seat(BU,-0.45,mood='worry'),pe(PA,x=0.5,z=4.0,mood='warm'),pe(MA,x=-0.1,z=3.9,mood='stern',hold='diary')]},
  {'row':14,'type':'e4_close','push':0.12,'char':PA,'mood':'warm','talk':True,'t0':rel(14,15,0.1),'t1':rel(14,15,2.4),'hold':'diary','fx':340},
  {'row':16,'type':'e4_diary','old':['Mama ji - 2004 - 11,000','Nani - 2006 - 5,100','Bade Chacha - 2009 - 21,000'],'skin':'#a8734c','rot':-2,
     'entries':[{'txt':'1998 - Ghar girvi tha','row':17,'off':0.0,'dur':1.0,'w':220},{'txt':'Chhoti Bua - \u20b9 50,000','row':18,'off':0.1,'dur':1.4,'w':230,'gap':1.0,'blank':True,'circle':{'x':170,'rx':80}}]},
  {'row':19,'type':'e4_close','push':0.12,'char':BU,'mood':'sad','fx':420},
  {'row':20,'type':'e4_close','push':0.12,'char':PA,'mood':'warm','talk':True,'t0':0.2,'t1':rel(20,21,2.0),'fx':340},
  {'row':22,'type':'e4_close','push':0.12,'char':MA,'mood':'warm','fx':330},
  {'row':23,'type':'e4_room','push':0.1,'pan':0,'diary':False,'people':enter_people(),'ov':[chip(23,'Agli subah',500,195,0.0,30)]},
  {'row':25,'type':'e4_card','bg':'room','y':470,'h':300,'lines':[{'txt':'Kul','size':44,'hi':True}],'counter':{'to':230000,'t0':0.2,'dur':1.0},'env':6},
  {'row':26,'type':'e4_room','push':0.08,'pan':30,'diary':False,'people':[pe(MA,x=0.05,z=4.1,mood='warm',lean=3),pe(PA,x=0.55,z=4.1,mood='warm',lean=-3)],
     'ov':[chip(26,'5,000',460,195,0.0,30,-2),chip(27,'31',610,195,0.0,34,2)]},
  {'row':28,'type':'e4_card','bg':'room','y':500,'h':420,'lines':[{'txt':'Jo bina maange','size':46,'hi':True},{'txt':'madad karta hai,','size':46},{'txt':'mushkil mein akela','size':42},{'txt':'nahi padta','size':42,'hi':True}]},
  {'row':30,'type':'e4_card','bg':'room','y':490,'h':330,'lines':[{'txt':'Is hafte','size':44},{'txt':'1 ki madad karo','size':50,'hi':True},{'txt':'aur likh lo','size':44}]},
  {'row':31,'type':'e4_card','bg':'room','y':490,'h':380,'lines':[{'txt':'Tumhare 31 mein','size':44},{'txt':'kaun kaun hain?','size':50,'hi':True}],'box':{'text':'Maa, Papa, Mishra ji...','ph':'Comment mein likho'}},
  {'row':32,'type':'e4_card','bg':'room','nocard':True},
 ]}
