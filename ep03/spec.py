# Ep 03 "Pehle Rs 1 ka button" -- shot list keyed to caption rows (ep03/caps_raw.json). Build: python3 tools/ep2d.py ep03/spec.py
MOH={'char':'dukaandar','over':{'top':{'type':'shirt','c':'#d98b3a'}}}
RAJ={'char':'chacha','over':{'top':{'type':'kurta','c':'#7a5a8c'}}}
def P(who,**k): d=dict(who); d.update(k); return d
M=lambda **k:P(MOH,x=-0.2,z=3.3,**k)
def enter(who,x1,ta=0.0,tb=1.8,z1=3.5,**k): return P(who,x0=0.05,x1=x1,z0=5.8,z1=z1,ta=ta,tb=tb,**k)
def chip(row,text,x,y,off=0.0,size=30,rot=0): return {'k':'chip','row':row,'off':off,'text':text,'x':x,'y':y,'size':size,'rot':rot}
def W(who,x0,x1,ta,tb,face,ppm=205): return {'char':who['char'],'over':who.get('over'),'x0':x0,'x1':x1,'ta':ta,'tb':tb,'face':face,'ppm':ppm}
SHARMA={'char':'seth'}; YUVA={'char':'yuva'}; BHABHI={'char':'bhabhi'}; DADA={'char':'dada'}
BUSY=[P(SHARMA,x=0.55,z=3.5),P(YUVA,x=0.95,z=4.0),P(BHABHI,x=-0.7,z=4.3),P(DADA,x=1.4,z=4.7)]
SPEC={'name':'ep03','caps':'ep03/caps_raw.json','endRow':46,'endCard':True,'final_audio':'ep03/final_audio.mp3','end':80.6,
 'badge':{'ep':'EP 03','sub':'\u20b91 ka button'},
 'voice':[f'ep03/voice/l{i:02d}.mp3' for i in range(1,12)],'bed':{'file':'sfx/street_amb.mp3','db':-24},
 'shots':[
  {'row':1,'type':'shop','sew':True,'people':[M()],'push':0.07},
  {'row':3,'type':'facade','sew':True,'walkers':[W(BHABHI,-90,340,0,3.0,1),W(DADA,820,470,0.3,3.0,-1)],'ov':[chip(3,'PAGAL?!',470,330,0.3,38,-5)]},
  {'row':4,'type':'facade','sew':True,'walkers':[W(RAJ,880,590,0.2,2.1,-1)],'ov':[chip(5,'Rival darzi seekhne aaya!',400,310,0.0,28)]},
  {'row':6,'type':'facade','shutter':[0.1,1.4],'ov':[chip(6,'1 mahina pehle',470,330,0.0,32)]},
  {'row':7,'type':'facade','zoom':1.9,'fx':105,'fy':690,'push':0.05},
  {'row':8,'type':'closeup','place':'street','time':'day','char':'chacha','over':RAJ['over'],'talk':True,'t0':0.2,'t1':3.3,'ov':[chip(9,'\u20b910 / button',500,340,0.7,32)]},
  {'row':10,'type':'facade','sew':[2.3,3.6],'walkers':[W(YUVA,880,600,1.2,2.4,-1),W(BHABHI,900,520,2.1,3.3,-1)],
   'ov':[chip(10,'Din 1',250,330,0.0,28),chip(10,'Din 2',380,330,0.6,28),chip(10,'Din 3',510,330,1.2,28),chip(10,'sirf 2 customer',400,420,2.6,28)]},
  {'row':12,'type':'shop','zoom':1.6,'fx':560,'fy':380,'people':[M()]},
  {'row':13,'type':'shop','sew':[0.3,3.4],'zoom':1.5,'fx':140,'fy':520,'people':[P(MOH,x=-0.2,z=3.3,talk=True,tt0=0.2,tt1=3.3)],
   'ov':[chip(13,'2 min',420,430,1.2,32),chip(14,'50 paise',420,500,0.9,32)]},
  {'row':15,'type':'shop','people':[M()],'ov':[chip(16,'Asli kamai: button ke BAAD',360,330,0.0,28)]},
  {'row':17,'type':'facade','walkers':[W(YUVA,880,650,0.0,1.3,-1)],'ov':[chip(18,'Andar jaun?',500,560,0.0,28,3)]},
  {'row':19,'type':'facade','mtalk':[0.2,2.6],'walkers':[W(YUVA,650,590,0.0,1.2,-1)],'ov':[chip(20,'\u20b91 = pehla kadam',360,330,0.8,30)]},
  {'row':21,'type':'facade','walkers':[W(SHARMA,880,590,0.2,2.3,-1)],'ov':[chip(22,'Raju ke purane customer',390,330,0.1,26)]},
  {'row':23,'type':'shop','sew':[0,2.0],'people':[P(MOH,x=-0.2,z=3.3,talk=True,tt0=0.5,tt1=1.9)]},
  {'row':24,'type':'closeup','place':'room:darzi','char':'dukaandar','over':MOH['over'],'talk':True,'t0':0.1,'t1':3.0,'ov':[chip(25,'\u20b940',520,340,0.0,40)]},
  {'row':26,'type':'facade','mtalk':[0.1,1.4],'walkers':[W(SHARMA,590,590,0,1,-1)],'ov':[chip(26,'Koi dabav nahi',390,330,0.2,30)]},
  {'row':28,'type':'facade','sew':True,'walkers':[W(SHARMA,480,480,0,1,-1,190),W(BHABHI,575,575,0,1,-1,190),W(YUVA,665,665,0,1,-1,190)],'ov':[chip(28,'30 log / din',470,600,0.9,28)]},
  {'row':30,'type':'facade','sew':True,'walkers':[W(SHARMA,480,480,0,1,-1,190),W(BHABHI,575,575,0,1,-1,190),W(YUVA,665,665,0,1,-1,190)],'ov':[chip(30,'10 aur kaam',470,600,0.3,28),chip(31,'\u20b980 har ek',470,670,0.3,28)]},
  {'row':32,'type':'closeup','place':'room:darzi','char':'dukaandar','over':MOH['over'],'ov':[{'k':'counter','row':32,'off':0.5,'x':360,'y':610,'from':0,'to':800,'prefix':'\u20b9','sub':'roz ki kamai','size':110,'dur':0.9}]},
  {'row':33,'type':'split','left':{'room':'darzi2','people':[P(RAJ,x=0.1,z=3.4)]},'right':{'room':'darzi','sew':True,'people':[M()]+BUSY[:3]},
   'ov':[chip(33,'Raju ki dukaan',180,330,0.2,22),chip(33,'Mohan ki dukaan',540,330,0.2,22)]},
  {'row':34,'type':'facade','walkers':[W(RAJ,880,590,0.2,2.0,-1)]},
  {'row':35,'type':'shop','people':[P(MOH,x=-0.2,z=3.3,talk=True,tt0=2.4,tt1=3.8),P(RAJ,x=0.8,z=3.5,talk=True,tt0=0.2,tt1=2.0)]},
  {'row':37,'type':'plain','ov':[{'k':'title','row':37,'off':0.1,'x':360,'y':500,'size':58,'lines':[{'txt':'Tumhare kaam','hi':True},{'txt':'mein bhi yahi'},{'txt':'chalta hai'}]}]},
  {'row':39,'type':'plain','ov':[{'k':'card','row':39,'off':0.1,'x':360,'y':520,'icon':'job','w':660,'h':380,'lines':[{'txt':'Naukri mein','size':50,'hi':True},{'txt':'Bada project maangne se pehle,','size':30},{'txt':'boss ka chhota kaam bina kahe','size':30}]}]},
  {'row':40,'type':'plain','ov':[{'k':'card','row':40,'off':0.1,'x':360,'y':400,'icon':'clock','w':660,'h':300,'lines':[{'txt':'Kuch naya seekhna?','size':44,'hi':True},{'txt':'Pehle din sirf 10 minute','size':34}]},{'k':'counter','row':41,'off':0.5,'x':360,'y':660,'from':0,'to':10,'prefix':'','sub':'minute','size':120,'dur':0.8}]},
  {'row':42,'type':'facade','sew':True,'ov':[{'k':'card','row':43,'off':0.0,'x':360,'y':560,'icon':'step','w':620,'h':200,'lines':[{'txt':'Chhota kadam','size':40,'hi':True},{'txt':'= mana karna mushkil','size':28}]}]},
  {'row':44,'type':'plain','ov':[{'k':'title','row':44,'off':0.0,'x':360,'y':400,'size':56,'lines':[{'txt':'Tumhara \u20b91 wala','hi':True},{'txt':'button kya hai?'}]},{'k':'box','row':45,'off':0.0,'x':360,'y':640,'w':560,'h':100,'ph':'Comment mein likho...'}]},
  {'row':46,'type':'shop','sew':True,'people':[M()],'push':0.05}],
 'sfx':[{'file':'sfx/shop_door_bell.mp3','row':4,'off':0.4,'db':-16},{'file':'sfx/footsteps_dirt.mp3','row':4,'off':0.3,'db':-21},{'file':'sfx/shutter_up.mp3','row':6,'off':0.1,'db':-18},
  {'file':'sfx/men_laugh.mp3','row':8,'off':0.3,'db':-15},{'file':'sfx/wall_clock_tick.mp3','row':10,'off':0.0,'db':-21},{'file':'sfx/shop_door_bell.mp3','row':10,'off':1.3,'db':-19},{'file':'sfx/shop_door_bell.mp3','row':10,'off':2.1,'db':-20},
  {'file':'sfx/sewing_machine.mp3','row':13,'off':0.3,'db':-17},{'file':'sfx/footsteps_dirt.mp3','row':17,'off':0.0,'db':-21},{'file':'sfx/shop_door_bell.mp3','row':19,'off':0.2,'db':-18},
  {'file':'sfx/shop_door_bell.mp3','row':21,'off':0.3,'db':-17},{'file':'sfx/footsteps_dirt.mp3','row':21,'off':0.2,'db':-20},{'file':'sfx/sewing_machine.mp3','row':23,'off':0.0,'db':-18},
  {'file':'sfx/tape_snap.mp3','row':24,'off':1.3,'db':-16},{'file':'sfx/sewing_machine.mp3','row':28,'off':0.0,'db':-20},{'file':'sfx/shop_door_bell.mp3','row':34,'off':0.4,'db':-17},
  {'file':'sfx/footsteps_dirt.mp3','row':34,'off':0.3,'db':-20},{'file':'sfx/chair_pull.mp3','row':36,'off':0.2,'db':-17},{'file':'sfx/wall_clock_tick.mp3','row':41,'off':0.9,'db':-21},{'file':'sfx/sewing_machine.mp3','row':46,'off':0.2,'db':-22}],
 'hits':[{'sfx':'whoosh','row':6,'off':-0.15,'opts':{'gain':0.3,'from':300,'to':3000}},{'sfx':'riser','row':17,'off':-1.4,'opts':{'gain':0.28,'len':1.4}},
  {'sfx':'bell','row':32,'off':1.4,'opts':{'pitch':'G5','gain':0.34,'len':1.5,'verb':0.4}},{'sfx':'whoosh','row':33,'off':0.0,'opts':{'gain':0.28}},{'sfx':'whoosh','row':34,'off':0.3,'opts':{'gain':0.26}},
  {'sfx':'swell','row':43,'off':0.0,'opts':{'gain':0.3}},{'sfx':'type','row':45,'off':0.5,'opts':{'gain':0.22,'len':0.9}},{'sfx':'bell','row':46,'off':0.0,'opts':{'pitch':'C6','gain':0.26,'len':1.6,'verb':0.4}}]}
