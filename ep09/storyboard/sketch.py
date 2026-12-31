# Rough storyboard: direction check only, not final art.
from PIL import Image, ImageDraw, ImageFont
F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
INK=(35,35,35);V=(150,205,150);S=(245,175,95);R=(235,150,180);W=(255,255,255);G=(215,215,215);N=(150,210,120);SEPIA=(232,214,180)
W_,H_=360,640
def new(bg=(250,248,242)):
    im=Image.new('RGB',(W_,H_),bg);return im,ImageDraw.Draw(im)
def ln(d,p,w=5,c=INK):d.line(p,fill=c,width=w,joint='curve')
def box(d,b,f=W,w=4):d.rectangle(b,fill=f,outline=INK,width=w)
def txt(d,x,y,t,s=30,c=INK):d.text((x,y),t,font=F(s),fill=c,anchor='mm')
def face(d,x,y,r,mood,look=0):
    d.ellipse([x-r,y-r,x+r,y+r],fill=(250,220,185),outline=INK,width=4)
    d.pieslice([x-r,y-r,x+r,y+r],200,340,fill=INK)
    e=r*.36;dx=look*r*.18;w=max(3,r//12)
    for sx in(-e,e):
        rr=r*(.13 if mood=='shock' else .08)
        d.ellipse([x+sx+dx-rr,y-rr,x+sx+dx+rr,y+rr],fill=INK)
    if mood in('sad','serious'):
        k=r*.14 if mood=='sad' else -r*.14
        ln(d,[(x-e-r*.18,y-r*.22),(x-e+r*.18,y-r*.22-k)],w)
        ln(d,[(x+e-r*.18,y-r*.22-k),(x+e+r*.18,y-r*.22)],w)
    my=y+r*.45;m=r*.32
    if mood=='happy':d.chord([x-m,my-m,x+m,my+m*.8],0,180,fill=W,outline=INK,width=w)
    elif mood=='shock':d.ellipse([x-m*.45,my-m*.4,x+m*.45,my+m*.7],fill=INK)
    elif mood=='sad':d.arc([x-m,my,x+m,my+m*1.4],200,340,fill=INK,width=w)
    else:ln(d,[(x-m*.7,my+4),(x+m*.7,my+4)],w)
def person(d,x,feet,h,col,mood='flat',lh=None,rh=None,look=0,hair=False):
    r=int(h*.13);hy=feet-h+r;sh=hy+r+8;hip=feet-h*.32;bw=h*.14
    for s in(-1,1):ln(d,[(x+s*bw*.5,hip),(x+s*bw*.7,feet)],10)
    d.polygon([(x-bw,sh),(x+bw,sh),(x+bw*.85,hip),(x-bw*.85,hip)],fill=col,outline=INK,width=4)
    for s,t in((-1,lh),(1,rh)):
        a=(x+s*bw,sh+10);t=t or (x+s*bw*1.5,hip)
        m=((a[0]+t[0])/2+s*14,(a[1]+t[1])/2+14)
        ln(d,[a,m,t],9);d.ellipse([t[0]-10,t[1]-10,t[0]+10,t[1]+10],fill=(250,220,185),outline=INK,width=3)
    if hair:d.ellipse([x-r-10,hy-r-6,x+r+10,hy+r+14],fill=INK)
    face(d,x,hy,r,mood,look)
def counter(d,y=450):box(d,[0,y,W_,y+46],(190,140,95))
def shelf(d):
    for y in(90,170):
        ln(d,[(20,y),(340,y)],4)
        for x in range(40,330,50):box(d,[x,y-40,x+30,y],G,3)
def notes(d,x,y,k=3):
    for i in range(k):box(d,[x-34+i*6,y-18-i*6,x+34+i*6,y+18-i*6],N,3)
def phone(d,x,y,w,h,f=(200,230,255)):
    d.rounded_rectangle([x-w/2,y-h/2,x+w/2,y+h/2],14,fill=INK);box(d,[x-w/2+8,y-h/2+16,x+w/2-8,y+h/2-16],f,2)
def parchi(d,x,y,w=90,h=110,signed=False):
    box(d,[x-w/2,y-h/2,x+w/2,y+h/2],W,3)
    txt(d,x,y-h*.24,'₹2,000',int(w*.2));txt(d,x,y,'1 तारीख़' if False else '1st',int(w*.2))
    ln(d,[(x-w*.35,y+h*.3),(x+w*.35,y+h*.3)],2)
    if signed:ln(d,[(x-w*.25,y+h*.28),(x-w*.1,y+h*.18),(x,y+h*.28),(x+w*.1,y+h*.2),(x+w*.25,y+h*.26)],3,(30,60,200))
def machine(d,x,y,k=1.0):
    p=lambda a,b:(x+a*k,y+b*k)
    d.rectangle([*p(-70,30),*p(70,48)],fill=(190,140,95),outline=INK,width=4)
    d.polygon([p(-60,30),p(-60,-30),p(45,-30),p(60,30),p(30,30),p(25,-4),p(-35,-4),p(-35,30)],fill=(80,80,90),outline=INK)
    d.ellipse([*p(48,-26),*p(84,10)],outline=INK,width=5);ln(d,[p(-50,-4),p(-50,24)],3)

P=[]
def panel(fn,bg=None):
    im,d=new(bg) if bg else new();fn(d);P.append(im)

def p1(d):  # over Vikas shoulder -> phone in his hand
    phone(d,205,255,230,400)
    person(d,215,405,260,S,'happy',rh=(262,235));phone(d,272,212,46,80,(120,220,255))
    box(d,[110,75,300,117],(255,235,90));txt(d,205,96,'₹18,000',30)
    d.polygon([(0,640),(0,500),(60,470),(150,480),(215,640)],fill=V,outline=INK)
    d.ellipse([-10,340,140,495],fill=(60,45,35),outline=INK,width=4);d.ellipse([122,400,154,445],fill=(250,220,185),outline=INK,width=4)
    ln(d,[(170,600),(250,470)],34,V);d.ellipse([225,425,290,485],fill=(250,220,185),outline=INK,width=4)
    box(d,[196,560,346,612]);txt(d,271,586,'₹8,000 ?',26)
def p2(d):
    shelf(d);face(d,180,340,120,'shock');d.polygon([(40,640),(90,470),(270,470),(320,640)],fill=V,outline=INK,width=4)
def p3(d):  # wide shop, Reena shows status
    shelf(d);person(d,100,560,330,V,'sad',look=1);counter(d)
    person(d,275,590,320,R,'serious',lh=(180,330),look=-1,hair=True);phone(d,172,315,52,88)
def p4(d):  # flashback wide
    shelf(d);person(d,95,560,320,V,'happy',rh=(175,395),look=1);person(d,265,560,320,S,'happy',lh=(190,395),look=-1)
    counter(d);notes(d,182,385)
    box(d,[252,20,340,104]);box(d,[252,20,340,44],(230,90,80));txt(d,296,74,'-6M',30)
def p5(d):  # insert hands
    d.polygon([(0,330),(120,300),(150,360),(0,430)],fill=V,outline=INK,width=4)
    d.polygon([(360,330),(240,300),(210,360),(360,430)],fill=S,outline=INK,width=4)
    notes(d,180,320,5)
    for x in(130,230):d.ellipse([x-30,312,x+30,372],fill=(250,220,185),outline=INK,width=4)
    box(d,[110,430,250,480]);txt(d,180,455,'₹8,000',34)
def p6(d):  # Vikas hand/notes leaving, Reena behind at machine shop
    box(d,[60,80,330,430],(220,235,245),5);machine(d,195,300,1.3);box(d,[150,375,250,415],(255,235,90));txt(d,200,395,'₹8,000',26)
    person(d,75,610,350,R,'sad',rh=(150,330),look=1,hair=True)
def p7(d):  # two shot
    shelf(d);person(d,100,580,350,V,'sad',rh=(150,450));phone(d,155,470,40,70)
    person(d,265,580,340,R,'serious',lh=(175,360),look=-1,hair=True)
def p8(d):  # Sonu arrives from right
    shelf(d);person(d,90,540,300,V,'flat',look=1);counter(d)
    person(d,265,620,370,S,'happy',lh=(150,380),look=-1);box(d,[20,40,150,90],(255,235,90));txt(d,85,65,'+₹2,000',26)
def p9(d):  # insert hand to galla, Reena watching
    person(d,285,330,250,R,'shock',hair=True,look=-1)
    box(d,[40,380,320,560],(190,140,95));box(d,[70,330,290,400],(150,105,70));notes(d,180,385,4)
    d.polygon([(0,200),(60,180),(170,330),(130,370)],fill=V,outline=INK,width=4);d.ellipse([130,320,190,380],fill=(250,220,185),outline=INK,width=4)
def p10(d): # drawer shut, slip forward
    shelf(d);person(d,110,540,340,V,'serious',rh=(215,440),look=1);counter(d)
    parchi(d,235,455,80,70)
    for a in((300,420,340,395),(305,465,350,465),(165,420,130,395)):ln(d,[a[:2],a[2:]],6)
def p11(d): # insert slip
    d.rectangle([0,0,360,640],fill=(190,140,95));parchi(d,180,300,250,330)
    d.ellipse([20,420,120,520],fill=(250,220,185),outline=INK,width=4);ln(d,[(0,640),(60,500)],60,V)
def p12(d): # Sonu laughs, pushes back
    shelf(d);person(d,250,540,340,S,'happy',lh=(130,440),look=-1);counter(d);parchi(d,105,450,70,60)
    ln(d,[(190,410),(130,410)],6);d.polygon([(120,410),(145,398),(145,422)],fill=INK)
def p13(d): # close Vikas
    face(d,180,290,135,'serious',1);d.polygon([(30,640),(90,430),(270,430),(330,640)],fill=V,outline=INK,width=4)
def p14(d): # close Sonu
    face(d,180,290,135,'sad',-1);d.polygon([(30,640),(90,430),(270,430),(330,640)],fill=S,outline=INK,width=4)
def p15(d): # insert signing
    d.rectangle([0,0,360,640],fill=(190,140,95));parchi(d,180,300,250,330,True)
    ln(d,[(215,395),(300,300)],16,(30,60,200));d.ellipse([255,310,345,400],fill=(250,220,185),outline=INK,width=4);ln(d,[(320,370),(380,470)],60,S)
def p16(d): # new place wide: Sonu at home
    box(d,[220,60,330,200],(200,225,250));box(d,[30,400,330,520],(150,160,210));box(d,[30,300,80,520],(150,160,210))
    person(d,185,560,320,S,'happy',lh=(165,385),rh=(215,385));phone(d,190,380,46,76)
    box(d,[215,235,340,285]);txt(d,277,260,'...',34)
def p17(d): # Vikas sends slip photo
    phone(d,180,300,250,450);parchi(d,200,260,130,160,True)
    d.ellipse([20,420,130,540],fill=(250,220,185),outline=INK,width=4);ln(d,[(0,640),(65,520)],60,V)
def p18(d): # Sonu sees photo; new phone EMI vs udhaar
    person(d,180,620,400,S,'sad',lh=(130,400),rh=(230,400));phone(d,180,395,90,70)
    box(d,[20,40,170,190]);phone(d,75,115,50,90);txt(d,135,115,'✓',60,(30,150,60))
    box(d,[190,40,340,190]);parchi(d,245,115,60,80);txt(d,310,115,'✗',56,(210,40,40))
def p19(d): # two payments
    d.polygon([(0,330),(150,320),(170,390),(0,440)],fill=V,outline=INK,width=4)
    d.ellipse([140,335,205,400],fill=(250,220,185),outline=INK,width=4)
    notes(d,205,330,2);box(d,[60,120,170,175],W);txt(d,115,148,'₹1,000',26)
    notes(d,205,460,2);box(d,[190,120,300,175],W);txt(d,245,148,'₹1,000',26)
def p20(d): # Reena saves, 3 dates left
    machine(d,265,160,.7);person(d,120,540,320,R,'happy',rh=(210,400),hair=True)
    box(d,[180,420,300,520],(200,160,110));notes(d,235,400,2)
    for i in range(4):
        box(d,[60+i*62,560,108+i*62,610],N if i==0 else W)
def p21(d): # wide chai, sides kept
    shelf(d);person(d,85,540,310,V,'happy',rh=(140,430),look=1);person(d,275,540,310,S,'flat',lh=(220,430),look=-1);counter(d)
    for x in(135,220):box(d,[x-14,422,x+14,450],(200,120,70))
    parchi(d,180,475,56,44,True)

# ---- v2: weak frames redone ----
def hand(d,x,y,r=30):d.ellipse([x-r,y-r,x+r,y+r],fill=(250,220,185),outline=INK,width=4)
def bust(d,x,y,r,col,mood,look=0):
    d.polygon([(x-r*1.3,640),(x-r*.9,y+r+8),(x+r*.9,y+r+8),(x+r*1.3,640)],fill=col,outline=INK,width=4);face(d,x,y,r,mood,look)
def window(d,x,y,night=False):
    box(d,[x,y,x+110,y+120],(40,50,95) if night else (190,225,250))
    d.ellipse([x+55,y+20,x+90,y+55],fill=(245,245,220) if night else (255,210,60))
    if night:d.ellipse([x+45,y+14,x+78,y+47],fill=(40,50,95))
def old(d):
    d.rounded_rectangle([6,6,354,634],30,outline=(130,95,60),width=14)
    for x,y in((200,28),(250,48),(300,28)):box(d,[x,y,x+34,y+40]);box(d,[x,y,x+34,y+11],(230,90,80),2)
def p1(d):
    phone(d,180,205,250,370);person(d,170,370,260,S,'happy',rh=(225,200));phone(d,238,175,48,84,(120,220,255))
    box(d,[90,38,280,80],(255,235,90));txt(d,185,59,'₹18,000',30)
    bust(d,105,495,85,V,'sad',1);box(d,[205,505,345,575],N);txt(d,275,540,'₹8,000',30);hand(d,215,575)
def p2(d):
    shelf(d);bust(d,180,285,105,V,'shock');phone(d,180,520,150,200);person(d,170,600,140,S,'happy');phone(d,205,505,24,40)
    hand(d,100,560);hand(d,260,560)
def p4(d):
    ln(d,[(20,170),(230,170)],4);box(d,[40,130,70,170],G,3)
    person(d,95,560,320,V,'happy',rh=(175,395),look=1);person(d,265,560,320,S,'happy',lh=(190,395),look=-1)
    counter(d);notes(d,182,385);old(d)
def p5(d):
    d.polygon([(0,330),(130,300),(160,360),(0,430)],fill=V,outline=INK,width=4)
    d.polygon([(360,330),(230,300),(200,360),(360,430)],fill=S,outline=INK,width=4)
    notes(d,180,320,5);hand(d,135,340,34);hand(d,228,340,34);bust(d,270,160,55,S,'happy',-1) if False else face(d,265,185,55,'happy',-1)
    face(d,95,185,55,'happy',1);old(d)
def p13(d):
    shelf(d);bust(d,180,270,110,V,'serious',1);parchi(d,230,500,140,170);hand(d,165,560,34)
def p14(d):
    shelf(d);bust(d,180,270,110,S,'sad',-1);parchi(d,110,520,120,140);hand(d,170,560,34)
    ln(d,[(300,200),(315,235)],8,(80,150,230))
def p18(d):  # Sonu happily pays the phone shop, Vikas' slip waits
    window(d,20,30);box(d,[215,40,345,90],(255,235,90));txt(d,280,65,'EMI',30)
    person(d,90,570,330,S,'happy',rh=(185,405),look=1);person(d,285,570,320,(170,170,220),'happy',lh=(200,405),look=-1)
    counter(d,460);notes(d,192,395);parchi(d,75,555,90,100,True)
def p19(d):
    for top,night in((0,False),(320,True)):
        box(d,[0,top,360,top+320],(70,75,120) if night else (250,248,242))
        window(d,125,top+15,night);face(d,75,top+165,50,'happy',1);face(d,285,top+165,50,'flat',-1)
        d.rectangle([30,top+220,120,top+320],fill=V,outline=INK,width=4);d.rectangle([240,top+220,330,top+320],fill=S,outline=INK,width=4)
        hand(d,135,top+255,24);notes(d,180,top+255,3);hand(d,230,top+255,24)
def p20(d):
    box(d,[30,40,170,190]);box(d,[30,40,170,75],(230,90,80))
    for i in range(3):
        x=55+i*45;txt(d,x,130,'1',30);d.ellipse([x-20,110,x+20,150],outline=(210,40,40),width=4)
    box(d,[200,50,335,185],(255,252,235));machine(d,262,110,.75)
    person(d,120,590,340,R,'happy',rh=(215,440),look=1,hair=True);box(d,[190,450,320,560],(200,160,110));notes(d,250,430,3)
for i,f in enumerate([p1,p2,p3,p4,p5,p6,p7,p8,p9,p10,p11,p12,p13,p14,p15,p16,p17,p18,p19,p20,p21]):
    panel(f,SEPIA if i in(3,4) else None)
for n,(a,b) in enumerate([(0,8),(8,16),(16,21)],1):
    cols=4;rows=2
    sheet=Image.new('RGB',(cols*W_+(cols+1)*16,rows*H_+(rows+1)*16),(60,60,60));d=ImageDraw.Draw(sheet)
    for j,i in enumerate(range(a,b)):
        x=16+(j%cols)*(W_+16);y=16+(j//cols)*(H_+16);sheet.paste(P[i],(x,y))
        d.ellipse([x+6,y+6,x+54,y+54],fill=INK);txt(d,x+30,y+30,str(i+1),24,W)
    sheet.save(f'ep09_board_{n}.png')
pick=[0,1,3,4,12,13,17,18,19]
sh=Image.new('RGB',(5*W_+96,2*H_+48),(60,60,60));d=ImageDraw.Draw(sh)
for j,i in enumerate(pick):
    x=16+(j%5)*(W_+16);y=16+(j//5)*(H_+16);sh.paste(P[i],(x,y));d.ellipse([x+6,y+6,x+54,y+54],fill=INK);txt(d,x+30,y+30,str(i+1),24,W)
sh.save('ep09_fixed.png')
