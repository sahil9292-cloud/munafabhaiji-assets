/* Ep 07 -- Ep 04 style (kit2d untouched; everything new lives here) */
PRESETS.maa7={skin:'#b17b55',hair:{style:'bun',c:'#2a1e18',streak:'#c4beb8'},bindi:'#c8302e',earrings:'#e6b43c',lip:'#a8463c',brow:{w:.8,arch:6},top:{type:'saree',c:'#8a3a5a',saree:'#d98a4a',border:'#f0c860'},bottom:{type:'dress',c:'#d98a4a'},shoe:'#6a4a3a',height:1.55,faceW:.97,bangles:'#c8302e'};
EXTRA.e7_room=function(s,t,P){const o=ROOMS.sharma;ROOMS.sharma=ROOMS[s.room];try{return EXTRA.e4_room(Object.assign({diary:false},s),t,P);}finally{ROOMS.sharma=o;}};
const tx=(x,y,s,c,v,w)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" fill="${c}" font-weight="${w||800}">${v}</text>`;
const rr=(x,y,w,h,r,c,e)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${e||''}/>`;
const wood=()=>{let g=rr(0,0,720,1280,0,'#80512d');for(let i=0;i<8;i++)g+=rr(0,i*170,720,4,0,'#4a2c16');return g+`<rect width="720" height="1280" fill="url(#vig)"/>`;};
const hand=(x,y,r)=>`<g transform="translate(${x},${y}) rotate(${r})">${rr(-38,0,76,330,38,'#b0784f','stroke="#5a3418" stroke-width="4"')}${rr(-44,200,88,200,20,'#8a3a5a')}</g>`;
EXTRA.e7_ins=function(s,t){
  const k=ease(clamp(t/0.6,0,1)),u=ease(clamp(t/s.dur,0,1));let g=wood(),a='';
  const phone=body=>rr(195,190,330,600,46,'#15151c')+rr(211,208,298,564,32,'#eef3f8')+body;
  switch(s.kind){
   case'salary':a=phone(rr(211,208,298,90,32,'#1f6a3a')+tx(360,268,32,'#fff','Salary aayi')+tx(360,470,64,'#1f6a3a','+₹'+Math.round(80000*k).toLocaleString('en-IN'))+tx(360,530,28,'#556','credit ho gaye'));break;
   case'balance':a=phone(tx(360,330,34,'#445','Mera khata')+tx(360,480,70,'#b3202c','₹11,400')+rr(250,540,220*(1-.95*k)+6,20,10,'#b3202c'));break;
   case'call':a=phone(`<circle cx="360" cy="350" r="70" fill="#7a9ab8"/>`+tx(360,480,40,'#223','Rohit')+rr(230,520,260,100,24,'#fff')+tx(360,562,26,'#223','Yaar, is mahine')+tx(360,598,26,'#223','tight hai.')+`<circle cx="360" cy="700" r="44" fill="#c8302e"/>`);break;
   case'sabzi':{let v='';[['#d8403a',190],['#6a9a3a',300],['#e0902a',410],['#7a3a7a',520]].forEach(([c,x])=>{for(let i=0;i<7;i++)v+=`<circle cx="${x+(i%3)*34-30}" cy="${650-Math.floor(i/3)*34}" r="26" fill="${c}" stroke="#3a2010" stroke-width="3"/>`;});
     a=rr(130,660,470,130,14,'#a8743e')+v+hand(250,300+Math.sin(t*9)*14,150)+`<g transform="translate(${470-30*k},${380+Math.sin(t*7)*10})"><circle r="70" fill="#d8d8e0" stroke="#777" stroke-width="8"/>${tx(0,24,70,'#444','₹5')}</g>`;break;}
   case'shutter':{const y=190+330*k;let l='';for(let i=0;i<(y-190)/40;i++)l+=rr(120,270+i*34,480,30,4,'#8a96a0');
     a=rr(100,230,520,600,8,'#5a3a22')+rr(120,270,480,540,0,'#2a1a10')+l+rr(110,190,500,90,10,'#b3202c')+tx(360,250,40,'#fff0c8','Sharma General Store')+(k>.95?`<g transform="translate(360,${y+40})"><path d="M-34,0 v-34 a34,34 0 0 1 68,0 v34" stroke="#e6c36a" stroke-width="16" fill="none"/>${rr(-56,-6,112,96,16,'#e6b43c','stroke="#7a5a10" stroke-width="6"')}</g>`:'');break;}
   case'calendar':a=rr(150,230,420,480,20,'#fbf3e0')+rr(150,230,420,100,20,'#b3202c')+tx(360,300,46,'#fff','Sirf')+tx(360,540,200,'#b3202c',String(Math.max(1,8-Math.floor(t*0))))+tx(360,640,46,'#3a2a1a','din | ₹2,00,000');break;
   case'keys':{const sw=Math.sin(t*3)*6*(1-u);a=`<g transform="translate(360,330) rotate(${sw})"><circle r="80" fill="none" stroke="#c9c9d0" stroke-width="18"/>${[-28,0,28].map(r=>`<g transform="rotate(${r})">${rr(-13,70,26,250,8,'#e6b43c','stroke="#7a5a10" stroke-width="4"')}${rr(10,270,36,22,3,'#e6b43c')}</g>`).join('')}</g>`+rr(190,720,340,90,16,'#fff6e0')+tx(360,780,44,'#7a1a22','26 saal');break;}
   case'dabba':{const lid=ease(clamp((t-.3)/.8,0,1));a=rr(200,420,320,360,30,'#b8bec6','stroke="#5a626a" stroke-width="8"')+`<ellipse cx="360" cy="420" rx="160" ry="55" fill="#4a5058"/>`+`<g transform="translate(360,${470-190*lid}) rotate(${-6*lid})">${rr(-95,-70,190,130,10,'#1f4a8a','stroke="#0d2450" stroke-width="5"')}${tx(0,-12,30,'#f4d57a','Dakghar')}${tx(0,30,30,'#f4d57a','PASSBOOK')}</g>`+rr(200,480,320,300,30,'#c4cad2','stroke="#5a626a" stroke-width="8"')+tx(360,650,64,'#3a4248','AATA')+`<ellipse cx="${360+220*lid}" cy="${420-150*lid}" rx="165" ry="50" fill="#d0d6de" stroke="#5a626a" stroke-width="8" transform="rotate(${30*lid} ${360+220*lid} ${420-150*lid})"/>`+hand(190,620,35)+hand(530,620,-35);break;}
   case'passbook':{let r='';[['Jan','1,500','2,58,000'],['Feb','1,500','2,59,500'],['Mar','1,500','2,61,000'],['Apr','1,500','2,62,500'],['May','1,500','2,64,000']].forEach((e,i)=>{if(t>i*.22)r+=tx(190,370+i*56,28,'#1f2a6a',e[0],600)+tx(330,370+i*56,28,'#1f6a3a','+'+e[1],600)+tx(510,370+i*56,28,'#1f2a6a',e[2],700);});
     const z=ease(clamp((t-1.3)/.5,0,1));a=rr(100,240,520,520,18,'#f8f0d8','stroke="#1f4a8a" stroke-width="14"')+tx(360,305,34,'#1f4a8a','Dakghar Passbook')+r+`<g transform="translate(360,685) scale(${.6+.4*z})" opacity="${z}">${rr(-220,-55,440,110,55,'#fff3a8','stroke="#c8302e" stroke-width="7"')}${tx(0,22,66,'#b3202c','₹2,64,000')}</g>`;break;}
   case'stairs':{let st='';for(let i=0;i<7;i++)st+=rr(70+i*80,760-i*75,590-i*80,75,4,i%2?'#a8825a':'#96704a');
     const n=Math.min(4,t*1.3),i=Math.floor(n),f=ease(clamp((n-i)*1.6,0,1)),x=110+(i+f)*80,y=760-(i+f)*75;
     a=rr(0,0,720,900,0,'#28304a')+`<circle cx="560" cy="200" r="60" fill="#f4ecc0"/>`+st+walkBody(getChar('maa7',{mood:'sad'}),{Zc:4.2,Xc:0,t:0}).replace(/^/,`<g transform="translate(${x-360},${y-800})">`)+'</g>';break;}
   case'lesson':a=rr(80,280,560,440,30,'#fff6e0','stroke="#7a2a2a" stroke-width="6"')+tx(360,370,30,'#b3202c','KAAM KI BAAT')+tx(360,460,46,'#3a2a1a','Badi kamai nahi,')+tx(360,530,46,'#b3202c','bachayi hui chhoti')+tx(360,590,46,'#b3202c','rakam bachati hai')+tx(360,670,30,'#3a2a1a','Aaj se roz ₹50 alag rakho',600);break;
   case'ab':a=rr(80,250,560,520,30,'#fff6e0','stroke="#7a2a2a" stroke-width="6"')+tx(360,330,44,'#3a2a1a','Sawaal: Aap kya karte?')+rr(120,380,480,140,24,'#f7d54a')+tx(360,440,38,'#3a2a1a','A: Maa ke paise')+tx(360,490,38,'#3a2a1a','le lete')+rr(120,560,480,140,24,'#bfe4ff')+tx(360,620,38,'#3a2a1a','B: Koi aur raasta')+tx(360,670,38,'#3a2a1a','dhoondhte');break;
   default:a=rr(80,300,560,400,30,'#7a1a22')+tx(360,390,36,'#fff0c8','Aisi aur kahaniyan sunne ke liye')+tx(360,490,58,'#f7d54a','MunafaBhaiJi')+tx(360,560,36,'#fff0c8','ko follow karein')+rr(230,605,260,66,33,'#f7d54a')+tx(360,650,32,'#3a2a1a','+ Follow');
  }
  window.E4FACES=[];window.E4BODIES=[];
  return g+`<g transform="translate(360,480) scale(${(.92+.08*k)*(1+.04*u)}) translate(-360,-480)">${a}</g>`;
};
