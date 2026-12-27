/* Ep 08 "Saaf dabba" -- kit2d untouched; new things live here */
PRESETS.maa8={skin:'#c08a60',desi:1,nath:1,sindoor:1,jhumka:1,mangal:1,hair:{style:'bun',c:'#2a1e18'},bindi:'#c8302e',earrings:'#e6b43c',lip:'#a8463c',brow:{w:.8,arch:6},top:{type:'saree',c:'#7a2438',saree:'#e8c468',border:'#7a2438'},bottom:{type:'dress',c:'#e8c468'},shoe:'#6a4a3a',height:1.55,faceW:.97,bangles:'#c8302e'};
PRESETS.sharma8=Object.assign({},PRESETS.dada,{desi:1,top:{type:'kurta',c:'#f2e6c8'},height:1.6});
PRESETS.main8=Object.assign({},PRESETS.main26,{skin:'#bb8458',desi:1,mooch:1});
PRESETS.maa8.top=Object.assign({},PRESETS.maa8.top,{design:'#f0c45a'});
PRESETS.sharma8.top={type:'kurta',c:'#f2e6c8',design:'#a8343a'};
PRESETS.main8.top={type:'kurta',c:'#4f78b4',design:'#f2d27a'};
PRESETS.main8.hair={style:'desi',c:'#1c1512'};
EXTRA.e8_room=function(s,t,P){const o=ROOMS.sharma;ROOMS.sharma=ROOMS[s.room];try{return EXTRA.e4_room(Object.assign({diary:false},s),t,P);}finally{ROOMS.sharma=o;}};
const tx=(x,y,s,c,v,w)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" fill="${c}" font-weight="${w||800}">${v}</text>`;
const rr=(x,y,w,h,r,c,e)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${e||'stroke="#4a2c16" stroke-width="3"'}/>`;
const el=(x,y,a,b,c,e)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${e||'stroke="#4a2c16" stroke-width="3"'}/>`;
/* rasoi counter: tiles, khidki ki roshni, shelf, dabbe, masale, latakte bartan */
const kitchenBg=t=>{let g=rr(0,0,720,1280,0,'#e9cf9a','');for(let x=0;x<720;x+=90)for(let y=0;y<700;y+=90)g+=rr(x+2,y+2,86,86,4,(x+y)%180?'#edd6a6':'#e5c78c','stroke="#d2ad6e" stroke-width="2"');
 g+=rr(40,130,210,230,8,'#7a4a28')+rr(55,145,180,200,2,'#ffe9a8','')+rr(141,145,8,200,0,'#7a4a28','')+rr(55,241,180,8,0,'#7a4a28','')+el(190,190,26,26,'#fff6c8','');
 g+=`<path d="M55,145 L235,145 L460,900 L120,900Z" fill="#fff0b0" opacity=".22"/>`;
 g+=rr(300,270,380,18,4,'#8a5a30');['#c8302e','#e0902a','#d8b02a','#6a7a2a','#8a4a2a'].forEach((c,i)=>{const x=315+i*72;g+=rr(x,185,58,85,12,'#dfeef0')+rr(x+5,215,48,50,8,c,'')+rr(x+6,170,46,18,5,'#9aa0a8');});
 g+=rr(300,330,380,8,3,'#666');[350,450,560].forEach((x,i)=>{const a=Math.sin(t*2+i)*4;g+=`<g transform="rotate(${a} ${x} 338)">`+rr(x-4,338,8,70,3,'#999')+el(x,430,30+i*5,24+i*4,'#b8bec6')+`</g>`;});
 g+=rr(0,700,720,40,0,'#a8743e')+rr(0,740,720,540,0,'#6a4428')+rr(40,760,640,480,10,'#4f3018');
 [880,1060,1220].forEach(y=>g+=rr(40,y,640,16,3,'#a8743e'));
 for(let i=0;i<5;i++){const x=95+i*78;g+=rr(x-30,818-(i%2)*14,60,62+(i%2)*14,10,'#b8bec6')+el(x,818-(i%2)*14,33,8,'#d8dde2');}
 g+=rr(495,825,160,55,14,'#a8743e');for(let i=0;i<7;i++)g+=el(515+i*20,822-(i%2)*14,15,15,['#d8403a','#6a9a3a','#e0902a'][i%3]);
 g+=rr(75,930,150,130,36,'#e8d8b0')+tx(150,1010,30,'#7a4a28','AATA');for(let i=0;i<4;i++)g+=el(310+i*90,1035,38,26,'#c9983c')+el(310+i*90,1020,30,10,'#e6c36a');
 return g;};
const tiffin=(x,y,s,o)=>{o=o||{};let g=`<g transform="translate(${x},${y}) scale(${s})">`;const c=o.off?'#8d8a86':'#c9d0d8';
 g+=el(0,62,62,12,'#00000033','');for(let i=0;i<2;i++)g+=rr(-55,-i*48+8,110,48,12,c)+rr(-46,-i*48+16,12,30,5,'#ffffff99','');
 g+=el(0,-40,55,13,c)+`<path d="M-62,50 L-62,-52 Q0,-105 62,-52 L62,50" fill="none" stroke="#5a626a" stroke-width="8"/>`;return g+'</g>';};
const hand=(x,y,r,sl)=>`<g transform="translate(${x},${y}) rotate(${r})">`+rr(-36,40,72,330,34,'#b17b55')+rr(-44,210,88,200,18,sl||'#7a2438')+el(0,40,44,52,'#b17b55')+[-27,-9,9,27].map((d,i)=>rr(d-8,-38+Math.abs(d)/2,16,62,8,'#b17b55')).join('')+rr(-60,40,24,56,12,'#b17b55')+rr(-40,175,80,9,4,'#c8302e','')+'</g>';
const open=(x,y,food)=>{let g=el(x,y+18,150,150,'#00000030','')+el(x,y,150,150,'#aeb6c0')+el(x,y,126,126,'#e4e9ee');
 if(food==='bacha'){g+=el(x-40,y-20,62,52,'#d8a860')+el(x-30,y-28,9,7,'#8a5a2a','')+el(x+50,y+35,55,42,'#c86a2a')+el(x+38,y+28,14,11,'#e8b030','')+el(x+65,y+45,10,9,'#6a8a2a','');}
 else g+=`<path d="M${x-80},${y-50} Q${x-40},${y-100} ${x+20},${y-95}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>`;return g;};
const spark=(x,y,t,s)=>{const k=s*(0.7+0.3*Math.sin(t*9+x));return `<path transform="translate(${x},${y}) scale(${k})" d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7Z" fill="#fff7b0" stroke="#e0a020" stroke-width="3"/>`;};
const chit=(x,y,r,a)=>`<g transform="translate(${x},${y}) rotate(${r})">`+rr(-105,-48,210,96,8,'#fff8dc')+tx(0,11,30,'#1f2a6a',a)+'</g>';
EXTRA.e8_ins=function(s,t){
 const k=ease(clamp(t/.6,0,1)),u=ease(clamp(t/s.dur,0,1));let g=kitchenBg(t),a='';
 switch(s.kind){
  case'patak':{const y=640-190*(1-Math.min(1,t/.35)**2);a=tiffin(250,640,1.5)+tiffin(470,y,1.7)+hand(590,y-130,-55,'#4f78b4');
    if(t>.35)for(let i=0;i<7;i++){const q=i*.9;a+=`<path d="M${470+Math.cos(q)*120},${650-Math.abs(Math.sin(q))*130} l${Math.cos(q)*40},${-Math.abs(Math.sin(q))*40}" stroke="#c8302e" stroke-width="9" stroke-linecap="round"/>`;}break;}
  case'count':{a=rr(40,215,640,455,24,'#fff6e0');const off=Math.floor(clamp((t-.2)/.9,0,1)*12);for(let i=0;i<20;i++)a+=tiffin(108+(i%5)*126,300+Math.floor(i/5)*100,.62,{off:i>=20-off});
    a+=rr(190,685,340,90,45,'#b3202c')+tx(360,745,42,'#fff0c8',(20-off)+' bache / '+off+' band');break;}
  case'bacha':a=open(200,390,'bacha')+open(510,620,'bacha');break;
  case'saaf':a=open(360,480,'saaf')+spark(250,350,t,1.6)+spark(480,420,t,1.1)+spark(420,620,t,1.3)+hand(150,640,40)+hand(570,640,-40)+(t>.8?tx(490,320,100,'#b3202c','क्यों?'):'');break;
  case'door':{const o=ease(clamp((t-.7)/.9,0,1));g=rr(0,0,720,1280,0,'#e2b07a','')+rr(0,0,720,110,0,'#9cc4e0','')+rr(0,870,720,410,0,'#8a8078');for(let y=130;y<860;y+=46)for(let x=(y%92?0:-45);x<720;x+=90)g+=rr(x,y,86,42,3,'none','stroke="#c4925e" stroke-width="2"');
    g+=rr(20,330,100,160,8,'#4a6a8a')+rr(600,330,100,160,8,'#4a6a8a')+rr(30,760,90,110,10,'#a84a2a')+el(75,720,62,58,'#4a7a3a')+rr(590,790,120,80,6,'#b0a090');
    a=rr(150,150,420,720,8,'#5a3a22')+rr(175,175,370,695,0,'#ffdf9a','')+rr(175,175,370*(1-o*.75),695,0,'#7a4a28')+rr(200,220,260*(1-o*.75),230,8,'#8a5a30')+rr(200,500,260*(1-o*.75),320,8,'#8a5a30')+rr(255,95,210,48,8,'#1f4a8a')+tx(360,130,30,'#fff','शर्मा निवास')+hand(600-40*Math.abs(Math.sin(t*9))*(1-o),520,-70,'#4f78b4');break;}
  case'roti':{const press=Math.sin(t*5)*18;a=el(360,640,260,95,'#2a2a2e')+el(360,625,215,72,'#3a3a40','')+el(360,610,165,56,'#e8bc74')+el(310,598,22,9,'#a8702a','')+el(420,622,28,10,'#a8702a','')+rr(350,715,20,120,8,'#222')+hand(190,430+press,125)+hand(530,480-press,-125)+`<g transform="translate(${510},${500-press})">`+rr(-10,-20,20,110,9,'#e6b43c')+el(0,95,26,18,'#fff0a8')+'</g>';
    for(let i=0;i<4;i++){const q=(t*.5+i*.25)%1;a+=`<path d="M${270+i*60},${560-q*190} q28,-30 0,-60 q-28,-30 0,-60" stroke="#fff" stroke-width="10" fill="none" opacity="${.7*(1-q)}"/>`;}break;}
  case'parchi':{const q=ease(clamp(t/1.1,0,1));a=open(360,590,'saaf')+chit(360,240+340*q,-6+6*q,'क्या बदलें?')+hand(520,200+330*q,-130,'#4f78b4')+tiffin(100,660,1)+tiffin(625,660,1);break;}
  case'phone':{const n=Math.min(12,1+Math.floor(t*11));a=rr(200,150,320,610,44,'#15151c')+rr(216,168,288,574,30,'#eef3f8','')+el(360,300,66,66,'#7a9ab8')+tx(360,322,60,'#fff',n)+tx(360,420,34,'#223','पुराने ग्राहक')+rr(235,460,250,110,22,'#fff')+tx(360,505,28,'#223','खाने में')+tx(360,545,28,'#223','क्या बदलें?')+el(360,660,42,42,'#1f9a4a')+hand(590,520,-40,'#4f78b4');break;}
  case'jawab':a=chit(250,300,-7,'मिर्च कम')+(t>.6?chit(470,460,6,'नमक कम'):'')+(t>1.2?chit(290,620,-3,'रोटी नरम'):'')+hand(610,720,-45,'#4f78b4');break;
  case'23':{const n=Math.min(23,8+Math.floor(ease(clamp(t/1.5,0,1))*15));for(let i=0;i<n;i++)a+=tiffin(110+(i%5)*125,370+Math.floor(i/5)*100,.62);a+=rr(250,185,220,100,50,'#f7d54a')+tx(360,262,76,'#3a2a1a',n);break;}
  case'chulha':{const big=ease(clamp((t-1)/.5,0,1)),w=190+330*big;const n=big>.5?4:1;a=rr(360-w/2,620,w,110,16,'#c4cad2')+rr(360-w/2,730,w,30,8,'#6a727a');for(let i=0;i<n;i++){const x=360+(i-(n-1)/2)*125;a+=el(x,615,55,18,'#222');for(let f=0;f<5;f++){const h=40+14*Math.sin(t*14+f+i);a+=`<path d="M${x-48+f*22},610 q12,${-h} 24,0Z" fill="#ff9a20" stroke="#2a6ad0" stroke-width="3"/>`;}a+=rr(x-50,500,100,80,18,'#b8bec6')+el(x,500,54,14,'#8a929a');}
    a+=rr(210,240,300,80,40,'#fff6e0')+tx(360,292,40,'#7a1a22',big>.5?'बड़ा चूल्हा!':'छोटा चूल्हा');break;}
 }
 window.E4FACES=[];window.E4BODIES=[];
 return g+`<g transform="translate(360,480) scale(${(.93+.07*k)*(1+.05*u)}) translate(-360,-480)">${a}</g>`;
};
