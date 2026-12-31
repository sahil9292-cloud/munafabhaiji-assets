exec(open('sketch.py',encoding='utf-8').read().split('P=[]')[0])
SK=(250,220,185)
def hand(d,x,y,r=30):d.ellipse([x-r,y-r,x+r,y+r],fill=SK,outline=INK,width=4)
def set_(d,old=False):
    # left = inside shop, right = street. Counter seen from the side.
    d.rectangle([0,0,200,640],fill=(232,214,180) if old else (245,226,190))
    d.rectangle([200,0,360,640],fill=(214,205,180) if old else (190,225,250))
    d.rectangle([0,540,200,640],fill=(170,130,95));d.rectangle([200,540,360,640],fill=(150,150,155))
    for y in(150,230,310):
        ln(d,[(10,y),(110,y)],5)
        for x in(20,55,90):
            if not(old and x>20):box(d,[x,y-40,x+24,y],G,3)
    d.ellipse([285,50,335,100],fill=(255,210,60))
    box(d,[225,330,345,540],(225,215,200),3);box(d,[245,380,325,450],(190,225,250),3)
    d.polygon([(0,40),(215,40),(250,110),(0,110)],fill=(200,80,70),outline=INK,width=4)
    ln(d,[(200,110),(200,400)],10,(120,85,60))
def ctr(d):box(d,[168,430,214,560],(190,140,95));box(d,[154,416,228,434],(150,105,70))
def old_frame(d):
    d.rounded_rectangle([6,6,354,634],30,outline=(130,95,60),width=14)
    for x,y in((240,130),(285,155),(330,130)):box(d,[x-16,y,x+16,y+38]);box(d,[x-16,y,x+16,y+11],(230,90,80),2)
def p1(d):  # Vikas POV: his hands, his phone, his ledger
    d.rectangle([0,0,360,640],fill=(150,105,70))
    box(d,[30,440,330,640],(255,250,230));txt(d,180,560,'SONU  ₹8,000',30,(190,30,30));ln(d,[(60,590),(300,590)],3)
    phone(d,180,245,270,440,(190,225,250))
    box(d,[75,68,285,112],(120,90,170));txt(d,180,90,'PHONE SHOP',24,W)
    person(d,165,440,270,S,'happy',rh=(215,265));phone(d,232,235,52,90,(120,220,255))
    box(d,[95,120,265,162],(255,235,90));txt(d,180,141,'₹18,000',28)
    for s,x in((-1,45),(1,315)):
        d.polygon([(x-30,400),(x+30,400),(x+s*75,640),(x-s*5,640)],fill=V,outline=INK,width=4);hand(d,x,385,36)
def p2(d):  # reverse: Vikas, phone back towards us
    d.rectangle([0,0,360,640],fill=(245,226,190));shelf(d)
    d.polygon([(30,640),(90,420),(270,420),(330,640)],fill=V,outline=INK,width=4);face(d,180,290,110,'shock')
    d.rounded_rectangle([105,455,255,640],22,fill=(45,45,55),outline=INK,width=4);d.ellipse([122,470,152,500],fill=(110,110,125))
    hand(d,100,560,34);hand(d,260,560,34)
def p4(d):
    set_(d,True);person(d,85,570,320,V,'happy',rh=(176,395),look=1)
    person(d,285,585,320,S,'happy',lh=(212,395),look=-1);ctr(d);notes(d,192,392);old_frame(d)
def p21(d):
    set_(d);person(d,80,570,320,V,'happy',rh=(150,400),look=1)
    box(d,[255,480,335,500],(150,105,70));ln(d,[(265,500),(260,570)],7);ln(d,[(325,500),(330,570)],7)
    person(d,295,575,300,S,'flat',lh=(228,400),look=-1);ctr(d)
    for x in(162,222):box(d,[x-12,388,x+12,416],(200,120,70))
    parchi(d,191,478,62,70,True)
P=[]
for f in(p1,p2,p4,p21):
    im,d=new();f(d);P.append(im)
sh=Image.new('RGB',(2*W_+48,2*H_+48),(60,60,60));d=ImageDraw.Draw(sh)
for j,(im,n) in enumerate(zip(P,(1,2,4,21))):
    x=16+(j%2)*(W_+16);y=16+(j//2)*(H_+16);sh.paste(im,(x,y));d.ellipse([x+6,y+6,x+54,y+54],fill=INK);txt(d,x+30,y+30,str(n),24,W)
sh.save('ep09_pov.png')
