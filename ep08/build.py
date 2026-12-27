import json,os,sys,shutil,glob,re
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));K=H+'/../kit2d'
T=['"Maa, {band} karo ye tiffin!"','20 mein se {12} grahak chhod chuke the.','Par ek dabba roz bilkul {saaf} lautta tha. {Kyun?}',
'Main us ghar pahuncha. Sharma ji hanse,','"Beta, mere {daant} nahi rahe."','"Teri maa ne wo {poochha}, jo kisi ne nahi poochha."',
'Ghar aakar dekha, maa unki roti alag se {naram} kar rahi thi.','"{Kya} poochha tha, maa?"','"Bas itna... aapse kya nahi {chabta?}"',
'Us raat maine {12} purane grahakon ko phone kiya.','Kisi ko mirch kam chahiye thi, kisi ko {namak.}','Ek mahine baad dabbe the {23.}',
'Aaj maine phir kaha, "Maa, {band} karo..."','Maa {dar} gayin.','"...ye chhota chulha. Ab {bada} laate hain!"','Sawaal: Aap {kya} karte?','A ya B comment karo, aur {follow} karein.']
TM=json.load(open(H+'/timing.json'));caps=[{'n':i+1,'s':c[0],'e':c[1],'t':x} for i,(x,c) in enumerate(zip(T,TM['caps']))];t=TM['total']
def p(c,x,z,**k): return dict(char=c,x=x,z=z,**k)
def talk(): return dict(talk=True,t0=.05,t1=9)
def room(r,people,**k): return dict(type='e8_room',room=r,people=people,**k)
def close(c,m,pl='kitchen',**k): return dict(type='e4_close',char=c,mood=m,place='room:'+pl,**k)
def ins(k): return dict(type='e8_ins',kind=k)
M,S,SJ='maa8','main8','sharma8'
chip=lambda x,y,s,**k:dict(x=x,y=y,text=s,size=34,**k)
SH=[(1,0,room('kitchen',[p(S,.42,3.4,mood='stern',**talk()),p(M,-.42,3.7,mood='shock')],push=.14)),(1,.6,ins('patak')),
(2,0,ins('count')),(2,.65,close(M,'sad')),(3,0,ins('bacha')),(3,.45,ins('saaf')),
(4,0,ins('door')),(4,.6,room('bedroom',[p(SJ,-.38,3.6,mood='warm',**talk()),p(S,.45,3.8,mood='worry')],push=.1)),(5,0,close(SJ,'warm','bedroom',**talk())),
(6,0,close(SJ,'warm','bedroom',dy=20,**talk())),(6,.55,close(S,'shock','bedroom')),
(7,0,room('kitchen',[p(M,-.3,3.5,mood='warm'),p(S,0,0,path=dict(x0=1.3,x1=.55,z0=4.6,z1=4.0,ta=0,tb=1.6),mood='shock')],push=.1,pan=30)),(7,.5,ins('roti')),
(8,0,close(S,'worry',**talk())),(9,0,close(M,'warm',**talk())),(9,.55,close(S,'sad')),
(10,0,ins('phone')),(10,.55,ins('parchi')),(11,0,ins('jawab')),(11,.55,room('kitchen',[p(M,-.35,3.2,mood='warm'),p(S,.4,3.4,mood='warm')],zoom=1.3,push=.12,pan=-30)),
(12,0,ins('23')),(13,0,close(S,'stern',**talk())),(14,0,close(M,'shock')),
(15,0,close(S,'smug',**talk())),(15,.4,ins('chulha')),
(16,0,room('kitchen',[p(M,-.42,3.6,mood='warm'),p(S,.42,3.6,mood='warm')],push=.05,chips=[chip(360,650,'Aap kya karte?'),chip(360,722,'A: Daam ghatate',t0=.6,bg='#f7d54a'),chip(360,794,'B: Khana badalte',t0=1.1,bg='#bfe4ff')])),
(17,0,room('kitchen',[p(M,-.42,3.6,mood='warm'),p(S,.42,3.6,mood='warm')],zoom=1.16,push=.05,chips=[chip(360,680,'A ya B comment karo'),chip(360,760,'MunafaBhaiJi ko follow karein',t0=.8,bg='#f7d54a')]))]
at=lambda r,f:caps[r-1]['s']+(caps[r-1]['e']-caps[r-1]['s'])*f
shots=[]
for i,(r,f,s) in enumerate(SH):
    a=0 if i==0 else at(r,f); b=at(SH[i+1][0],SH[i+1][1]) if i+1<len(SH) else caps[-1]['e']+.5
    if i+1==len(SH): b=t
    for q in s.get('people',[])+[s]:
        if q.get('talk'): q['t1']=max(.2,caps[r-1]['e']-a-.15)
    s['dur']=round(b-a,3);shots.append(s)
sc={'fps':30,'edge':True,'edgeW':44,'capX':360,'capY':905,'capScale':.84,'caps':caps,'endRow':0,'endCard':False,'badge':{'ep':'','sub':''},'shots':shots}
json.dump(sc,open(H+'/scene.json','w'));json.dump(caps,open(H+'/caps_est.json','w'))
if '--scene' in sys.argv: sys.exit(0)
out=H+'/_stills';shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox']);g=b.new_page(viewport={'width':720,'height':1280})
    g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+K+'/runner.html');g.wait_for_function('window.ready===true')
    g.add_script_tag(path=H+'/scenes.js');g.evaluate('s=>window.loadScene(s)',sc);a=0
    for i,s in enumerate(shots):
        g.evaluate('i=>window.frame(i)',int((a+s['dur']*.8)*30));g.screenshot(path=f'{out}/{i:02d}.png');a+=s['dur']
    b.close()
f=sorted(glob.glob(out+'/*.png'))
for n in range(0,len(f),9):
    S_=Image.new('RGB',(1080,1920),'white')
    for i,x in enumerate(f[n:n+9]):
        im=Image.open(x).convert('RGB').resize((360,640));ImageDraw.Draw(im).text((8,8),str(n+i+1),fill=(255,0,0));S_.paste(im,((i%3)*360,(i//3)*640))
    S_.save(f'{H}/sheet{n//9+1}.png')
print(len(f),'shots',round(t,1),'s')
