const W=1080,H=1920,c=document.getElementById('c'),g=c.getContext('2d');
const PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,
 ease=k=>{k=cl(k);return k*k*(3-2*k)},back=k=>{k=cl(k);return 1+2.7*(k-1)**3+1.7*(k-1)**2};
const F=(s,w=800)=>`${w} ${s}px Poppins, Inter, "Noto Sans", sans-serif`;
function rr(x,y,w,h,r,f){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()}
function el(x,y,a,b,f,rot=0){g.beginPath();g.ellipse(x,y,a,b,rot,0,PI*2);g.fillStyle=f;g.fill()}
function poly(p,f){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=f;g.fill()}
function ln(p,col,w){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function tx(s,x,y,sz,col,w=800,al='center'){g.font=F(sz,w);g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)}
function grad(y0,y1,a,b){const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function pop(x,y,k,fn){if(k<=0)return;g.save();g.translate(x,y);const s=back(k);g.scale(s,s);fn();g.restore()}

/* person: feet at (x,y), about 640*s tall */
function person(x,y,s,o,t){
 const ph=(x*.013)%6, br=Math.sin(t*2.2+ph)*3, walk=o.walk?Math.sin(t*9):0;
 g.save();g.translate(x,y);g.scale(s*(o.flip?-1:1),s);
 el(0,4,150,22,'rgba(0,0,0,.18)');
 const w=o.w||1, skin=o.skin||'#b9774f';
 // legs
 for(const d of[-1,1]){const fx=d*40*w+walk*d*45;ln([[d*36*w,-270],[fx,-22]],o.pants||'#3b4256',56);ln([[fx-24,-34],[fx+24,-34]],'rgba(0,0,0,.22)',5);el(fx+14,-14,44,19,'#5a3524');ln([[fx-6,-28],[fx+16,-14],[fx+36,-24]],'#2a1a12',6)}
 g.translate(0,br);
 // torso
 const long=o.kurta||o.saree;
 poly([[-92*w,-468],[92*w,-468],[(long?118:88)*w,long?-175:-260],[-(long?118:88)*w,long?-175:-260]],o.shirt);
 el(0,-468,94*w,40,o.shirt);
 poly([[34*w,-470],[92*w,-468],[(long?118:88)*w,long?-175:-260],[52*w,long?-175:-260]],'rgba(0,0,0,.10)');
 if(!o.saree){poly([[-34,-500],[0,-470],[-44,-462]],'rgba(255,255,255,.55)');poly([[34,-500],[0,-470],[44,-462]],'rgba(255,255,255,.55)');
  rr(30*w,-420,46,50,6,'rgba(0,0,0,.12)');ln([[44*w,-440],[44*w,-405]],'#2b4f9f',7);
  if(!o.kurta){ln([[0,-465],[0,-265]],'rgba(0,0,0,.2)',4);for(let i=0;i<4;i++)el(0,-440+i*45,5,5,'#f4efe2');ln([[-88*w,-272],[88*w,-272]],'#2a1f1a',14);rr(-13,-281,26,18,4,'#d8b04a')}}
 if(o.saree){poly([[-92*w,-470],[-30*w,-480],[100*w,-270],[118*w,-180],[40*w,-180]],o.saree);ln([[-30*w,-478],[100*w,-270],[116*w,-184]],'#e8b23a',8);for(let i=0;i<7;i++)el(-100*w+i*33*w,-192,7,7,'#e8b23a');el(0,-478,30,12,'#e8b23a')}
 else if(o.kurta){ln([[0,-460],[0,-330]],'rgba(0,0,0,.18)',5);for(let i=0;i<3;i++)el(0,-440+i*42,5,5,'#b58b3a')}
 if(o.gamchha){ln([[-58,-488],[-76,-300]],'#c7452f',40);for(let i=0;i<4;i++)ln([[-84,-440+i*40],[-50,-436+i*40]],'#f3d9a8',5)}
 // arms
 const A={idle:[[120,-360],[126,-255]],up:[[165,-520],[150,-625]],point:[[175,-440],[275,-470]],hold:[[125,-330],[55,-345]],talk:[[140,-350],[175,-400+Math.sin(t*6)*22]],chin:[[115,-360],[40,-500]],shy:[[100,-350],[20,-300]]};
 for(const d of[-1,1]){const q=A[(d>0?o.r:o.l)||'idle'],m0=back((LT-.25-(d>0?0:.15))/.55),p=q.map((v,i)=>[lerp(A.idle[i][0],v[0],m0)+Math.sin(t*2.6+d+i)*5*i,lerp(A.idle[i][1],v[1],m0)+Math.sin(t*3.1+d)*7*i]);const e=[d*p[0][0]*w,p[0][1]],h=[d*p[1][0]*w,p[1][1]+(o.walk?walk*d*14:0)];
  ln([[d*78*w,-452],e],o.shirt,52);ln([e,h],o.shirt,42);el(h[0],h[1],25,25,skin);for(let f=-1;f<=1;f++)ln([[h[0]+d*14,h[1]+f*11],[h[0]+d*31,h[1]+f*13]],skin,10);
   const wx=lerp(e[0],h[0],.82),wy=lerp(e[1],h[1],.82);if(o.saree){el(wx,wy,23,9,'#d8303c',.5);el(wx,wy+8,23,7,'#e8b23a',.5)}else if(d<0){el(wx,wy,21,17,'#2a2a30');el(wx,wy,10,10,'#e8eef1')}}
 // head
 g.translate(0,-590+Math.sin(t*1.7+ph)*3);g.rotate(Math.sin(t*1.3+ph)*.035+(o.talk?Math.sin(t*5)*.02:0));
 rr(-28,60,56,62,20,skin);
 const hc=o.hair||'#22191a';
 if(o.bun){el(0,-12,108,116,hc);el(72,-92,48,44,hc)}
 el(-92,8,18,26,skin);el(92,8,18,26,skin);
 el(0,0,92,104,skin);el(-52,34,23,14,'rgba(215,80,70,.22)');el(52,34,23,14,'rgba(215,80,70,.22)');
 g.beginPath();g.ellipse(0,0,92,104,0,-.45*PI,.45*PI);g.strokeStyle='rgba(90,40,20,.18)';g.lineWidth=12;g.stroke();
 for(const d of[-1,1]){ln([[d*92,0],[d*96,14]],'rgba(90,40,20,.3)',4)}
 if(o.old){for(const y of[-62,-50])ln([[-34,y],[34,y-2]],'rgba(90,40,20,.25)',4);for(const d of[-1,1]){ln([[d*56,6],[d*70,14]],'rgba(90,40,20,.3)',4);ln([[d*24,36],[d*40,60]],'rgba(90,40,20,.25)',4)}}
 if(o.bun){g.beginPath();g.ellipse(0,-22,96,90,0,PI,PI*2);g.quadraticCurveTo(30,-62,0,-62);g.quadraticCurveTo(-30,-62,-96,-22);g.fillStyle=hc;g.fill();el(0,-48,7,7,'#c0202c');el(-94,42,9,13,'#e8b23a');el(94,42,9,13,'#e8b23a')}
 else if(o.bald){el(-78,-30,28,52,hc,.25);el(78,-30,28,52,hc,-.25)}
 else if(o.cap){g.beginPath();g.ellipse(0,-45,100,74,0,PI,PI*2);g.fillStyle=o.cap;g.fill();rr(-10,-56,132,22,11,o.cap)}
 else{g.beginPath();g.ellipse(0,-26,98,92,0,PI,PI*2);g.quadraticCurveTo(40,-78,-20,-66);g.quadraticCurveTo(-76,-56,-98,-26);g.fillStyle=hc;g.fill()}
 const m=o.mood||'calm', blink=((t+ph)%3.4)<.13;
 for(const d of[-1,1]){const ex=d*35;
  if(m==='laugh'){g.beginPath();g.arc(ex,2,15,PI*1.1,PI*1.9);g.strokeStyle='#241a18';g.lineWidth=7;g.stroke()}
  else if(blink)ln([[ex-14,-2],[ex+14,-2]],'#241a18',6);
  else{el(ex,-2,17,m==='shock'?22:16,'#fff');el(ex+(o.look||0)*6,0,9,9,'#241a18')}
  const by=m==='shock'?-42:-31, tilt=m==='sad'?-11:m==='angry'?11:0;
  ln([[ex-18*d,by+tilt],[ex+18*d,by-tilt*.3]].map(p=>p),o.brow||hc,8)}
 ln([[2,2],[10,30],[-4,34]],'rgba(80,35,20,.45)',6);
 const talk=o.talk?Math.abs(Math.sin(t*11))*14:0;
 if(o.mouche){g.beginPath();g.moveTo(0,42);g.quadraticCurveTo(-32,32,-55,60);g.quadraticCurveTo(-25,62,0,53);g.quadraticCurveTo(25,62,55,60);g.quadraticCurveTo(32,32,0,42);g.fillStyle=o.mouche;g.fill()}
 const my=o.mouche?70:56;
 if(m==='laugh'||m==='shock'){el(0,my+6,m==='shock'?17:34,m==='shock'?23:21,'#5a1e1e');if(m==='laugh')rr(-24,my-12,48,12,5,'#fff')}
 else if(talk>3)el(0,my+4,18,talk*.8,'#5a1e1e');
 else{g.beginPath();if(m==='happy'){g.arc(0,my-14,28,.2*PI,.8*PI)}else if(m==='sad'||m==='angry'){g.arc(0,my+24,26,1.25*PI,1.75*PI)}else{g.moveTo(-18,my);g.lineTo(18,my)}g.strokeStyle='#5a1e1e';g.lineWidth=7;g.lineCap='round';g.stroke()}
 if(o.tear){const a=(t*.8)%1;for(const d of[-1,1]){ln([[d*35,16],[d*37,30]],'rgba(150,210,255,.7)',5);el(d*38,30+a*44,7,11,'rgba(150,210,255,.95)')}}
 if(o.glasses){g.strokeStyle='#3a2c28';g.lineWidth=6;for(const d of[-1,1]){g.beginPath();g.roundRect(d*35-29,-22,58,44,18);g.stroke()}ln([[-6,-4],[6,-4]],'#3a2c28',6)}
 g.restore();
}
const MAMA={old:1,shirt:'#f4efe2',pants:'#e7e0d0',kurta:1,gamchha:1,hair:'#a9a5a0',mouche:'#b9b5af',glasses:1,w:1.08};
const BETA={shirt:'#2f8a78',pants:'#34415e',skin:'#c2835a'};
const UNC={shirt:'#7b3650',pants:'#4a4038',bald:1,mouche:'#2a1d18',w:1.3,skin:'#a8684a'};
const THIN={shirt:'#3f6fa8',pants:'#55524c',cap:'#e3b23c',w:.82,skin:'#c78a62'};
const DADI={shirt:'#8d8a99',saree:'#efeae0',bun:1,hair:'#d5d2cc',skin:'#c08a68',glasses:1,old:1,w:.9};
const AUNT={shirt:'#8a2f6a',saree:'#e2843a',bun:1,skin:'#c58660'};
const P=(a,b)=>Object.assign({},a,b);

function dabba(x,y,s,inv,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
 el(0,37,48,9,'rgba(0,0,0,.25)');g.save();if(inv)g.scale(1,-1);
 const m=g.createLinearGradient(-40,0,40,0);[[0,'#8d989f'],[.3,'#f7fafb'],[.55,'#b7c2c8'],[.8,'#e8eef1'],[1,'#7f8a91']].forEach(a=>m.addColorStop(...a));
 rr(-38,-26,76,60,[4,4,14,14],m);ln([[-36,-8],[36,-8]],'rgba(60,70,80,.35)',2);ln([[-36,18],[36,18]],'rgba(60,70,80,.35)',2);
 rr(-43,-38,86,16,6,m);ln([[-40,-24],[40,-24]],'#6f7a81',2);el(0,-38,30,5,'#dfe6e9');rr(-6,-49,12,11,5,'#9aa5ac');g.restore();
 rr(-25,inv?-12:-4,50,22,3,'#fff3d8');tx('MAMA JI',0,inv?-1:7,11,'#7a1f2b');g.restore()}
function stool(x,y){rr(x-62,y,124,14,4,'#9a6236');ln([[x-46,y+14],[x-56,y+80]],'#7a4a2a',12);ln([[x+46,y+14],[x+56,y+80]],'#7a4a2a',12);ln([[x-50,y+55],[x+50,y+55]],'#7a4a2a',7)}
function pot(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);for(let i=-3;i<=3;i++)el(i*11,-62-((i*i*7)%23),11,30,i%2?'#3f8a50':'#5aa862',i*.22);poly([[-38,-45],[38,-45],[26,8],[-26,8]],'#b5562f');rr(-42,-52,84,14,4,'#c8673a');g.restore()}
function marigold(x,y,w){ln([[x,y],[x+w/2,y+28],[x+w,y]],'#4f7a3a',4);for(let i=0;i<=10;i++){const u=i/10,yy=y+56*u*(1-u);el(x+w*u,yy+6,13,13,i%2?'#f5a11c':'#f7cf2a');if(i%2)el(x+w*u,yy+30,8,12,'#4f8a3a')}}
/* one whole house front, door centre at x, ground at y */
function house(x,y,i,num,t){const C=['#e9bd85','#c9d9a4','#e9a9a4','#abc9e2'][i%4],D=['#b9854f','#93a86e','#b4706c','#6f93b5'][i%4];
 rr(x-169,y-640,338,640,4,C);rr(x-180,y-668,360,34,6,D);rr(x-169,y-62,338,62,0,D);
 for(let k=0;k<14;k++){const bx=x-150+(k*83)%280,by=y-600+(k*137)%500;rr(bx,by,34,13,2,'rgba(120,60,30,.14)')}
 for(let k=0;k<7;k++)rr(x-165+k*48,y-700,36,36,[18,18,0,0],D);
 rr(x-112,y-448,224,448,[10,10,0,0],D);rr(x-92,y-428,184,428,[6,6,0,0],'#6b4128');ln([[x,y-428],[x,y]],'#3d2417',6);
 for(const d of[-1,1])for(let k=0;k<3;k++)rr(x+d*46-32,y-400+k*128,64,104,8,'rgba(255,220,180,.12)');
 el(x-13,y-205,7,7,'#e8b23a');el(x+13,y-205,7,7,'#e8b23a');
 marigold(x-112,y-462,224);
 rr(x-34,y-540,68,44,7,'#fff2d0');tx(num,x,y-517,28,'#5b3826');
 rr(x+112,y-390,50,92,6,'#5b3826');for(let k=0;k<4;k++)ln([[x+114,y-378+k*24],[x+160,y-378+k*24]],'#d9c9a8',3);ln([[x+137,y-388],[x+137,y-300]],'#d9c9a8',3);
 rr(x-84,y-4,168,16,3,'#c9b59a');rr(x-100,y+12,200,16,3,'#b39d82');pot(x-138,y-8,.8);
 const ry=y+62;for(let k=0;k<10;k++)el(x+Math.cos(k*PI/5)*38,ry+Math.sin(k*PI/5)*15,14,7,k%2?'#e8567a':'#fff4e0',k*PI/5);el(x,ry,16,8,'#f5b01c')}
function street(t,y){ln([[-400,330],[540,385],[1500,320]],'#4a3a34',4);ln([[-400,372],[540,420],[1500,365]],'#4a3a34',3);
 for(const[x,ph]of[[250,0],[300,1],[780,2]]){const yy=372+Math.sin(t*3+ph)*3;el(x,yy,17,11,'#4b3b37');el(x+14,yy-8,8,8,'#4b3b37');ln([[x-14,yy],[x-32,yy-8]],'#4b3b37',5)}}

/* sets */
function sky(a,b){g.fillStyle=grad(0,1300,a,b);g.fillRect(-200,-200,1480,2300)}
function floor(y,a,b){g.fillStyle=grad(y,H,a,b);g.fillRect(-200,y,1480,H-y+300);for(let i=-6;i<=12;i++)ln([[540+(i-3)*130,y],[540+(i-3)*360,2100]],'rgba(0,0,0,.08)',3)}
function shopBack(t,full){sky('#f3c98a','#e9ae6c');
 for(let r=0;r<3;r++){const y=470+r*170;rr(30,y,1020,20,6,'#7a4a2a');
  for(let i=0;i<9;i++){if(!full&&(i*7+r*5)%9==4)continue;const x=55+i*112,k=(i+r*2)%4,col=['#c8503c','#e2a52e','#4f8a5b','#3f6fa8'][k];
   if(k%2){rr(x,y-105,82,105,18,'rgba(255,255,255,.55)');rr(x+6,y-70,70,66,12,col);rr(x+14,y-118,54,16,6,'#8a5a34')}else{rr(x,y-90,88,90,8,col);rr(x+12,y-66,64,30,5,'#fff3d8')}}}
 shopExtras(t);for(let i=0;i<0;i++){g.save();g.translate(40+i*78,250);g.rotate(Math.sin(t*1.5+i)*.04);rr(0,0,54,110,6,['#d8443c','#3f8a60','#e6a62c'][i%3]);el(27,45,17,17,'#fff0c8');g.restore()}}
function shopExtras(t){ln([[540,-100],[540,240]],'#3a2a22',5);el(540,262,23,28,'#fff1a8');el(540,262,95,95,'rgba(255,230,140,.16)');
 rr(850,285,150,165,8,'#fff6df');rr(850,285,150,38,[8,8,0,0],'#c8332c');tx('DECEMBER',925,305,20,'#fff');for(let i=0;i<20;i++)tx(String(i+1),874+(i%5)*26,345+Math.floor(i/5)*26,15,'#5b3826');
 rr(70,285,120,150,8,'#8a5a32');rr(82,297,96,126,4,'#f1e3c4');el(130,345,24,28,'#a8704c');rr(100,375,60,48,20,'#f4efe2');marigold(72,285,116);
 for(let j=0;j<3;j++){const x=235+j*42;ln([[x,240],[x,480]],'#d9d2c4',3);for(let i=0;i<4;i++)rr(x-17,262+i*54,34,44,5,['#d8443c','#e6a62c','#3f8a60','#3f6fa8'][(i+j)%4])}}
function counter(){rr(-60,1010,1200,60,14,'#8a5432');g.fillStyle=grad(1070,1900,'#74432a','#3e2417');g.fillRect(-60,1068,1200,900);for(let i=0;i<6;i++)rr(30+i*180,1100,150,300,12,'rgba(255,255,255,.07)');
 rr(70,962,95,50,8,'#6b4128');rr(58,950,120,14,4,'#c9ced2');ln([[118,950],[118,895]],'#8b98a1',8);el(118,893,62,9,'#d5dbdf');
 for(let i=0;i<3;i++){const x=870+i*66;rr(x,938,56,74,14,'rgba(255,255,255,.5)');for(let k=0;k<9;k++)el(x+14+(k%3)*14,965+Math.floor(k/3)*14,8,8,['#e8567a','#f5b01c','#8a5a34'][i]);rr(x+8,926,40,14,5,'#c8332c')}
 rr(215,985,110,26,4,'#8a1c28');rr(219,979,102,10,2,'#fff6df');
 for(const[x,c,n]of[[95,'#e6c48a','CHAWAL'],[285,'#d9b27a','DAAL'],[880,'#e0bd84','AATA']]){rr(x-80,1175,160,230,[50,50,24,24],c);el(x,1180,66,22,'#f3e3c0');for(let k=0;k<14;k++)el(x-42+(k*13)%84,1178+(k%3)*5,6,4,'#a57b45');tx(n,x,1290,30,'#6b4128')}}
function mall(x,y,k){g.save();g.translate(x,y+(1-ease(k))*800);
 rr(-280,-760,560,760,18,grad(-760,0,'#8fd0f0','#2d6396'));for(let i=0;i<6;i++)for(let j=0;j<8;j++)rr(-262+i*90,-640+j*66,78,54,4,'rgba(255,255,255,'+(.14+.14*((i+j)%3==0))+')');
 rr(-250,-738,500,82,12,'#14304f');tx('CITY MALL',0,-696,58,'#ffe08a');rr(-105,-125,210,125,8,'#ffedb8');ln([[0,-125],[0,0]],'#2d6396',8);rr(-262,-205,135,58,8,'#e8324a');tx('SALE 50%',-195,-176,25,'#fff');rr(130,-205,135,58,8,'#e8324a');tx('OFFER',197,-176,27,'#fff');
 for(let i=0;i<8;i++){const x=-245+i*68;el(x,-55,13,13,'#27384f');rr(x-13,-42,26,42,9,['#7b3650','#3f6fa8','#2f8a78','#c8702f'][i%4])}g.restore()}
function outside(t){for(let i=0;i<9;i++){const x=-180+i*170,h=240+(i*97)%200;rr(x,900-h,140,h,6,'rgba(80,105,130,.35)');for(let k=0;k<6;k++)rr(x+18+(k%2)*66,900-h+28+Math.floor(k/2)*58,34,30,3,'rgba(255,255,255,.35)')}
 for(const x of[-40,420,1010]){ln([[x,900],[x,720]],'#7a4a2a',22);for(const[a,b,q]of[[0,700,70],[-50,740,52],[52,738,55]])el(x+a,b,q,q,'#4f8f55')}
 ln([[360,900],[360,430]],'#555a63',14);rr(330,418,70,22,8,'#555a63');ln([[-200,470],[360,450],[1300,500]],'#3f3a38',3);
 rr(-200,955,1500,135,0,'#666a72');for(let i=-2;i<12;i++)rr(i*140+((t*30)%140),1018,75,10,3,'#f5e7a0');
 const ax=(t*190)%1700-300;rr(ax,955,160,90,[60,30,10,10],'#2f8f5a');rr(ax,940,135,32,[20,20,0,0],'#f2c230');rr(ax+80,972,60,40,8,'#cfe9f5');for(const d of[30,130])el(ax+d,1048,24,24,'#222')}
function shopSmall(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rr(-150,-270,300,270,8,'#d89a5b');rr(-110,-170,220,170,6,'#5a3420');rr(-92,-92,184,30,4,'#a5673c');
 for(let i=0;i<5;i++)rr(-92+i*38,-145,28,46,5,['#c8503c','#e2a52e','#4f8a5b'][i%3]);for(let i=0;i<8;i++)poly([[-168+i*42,-250],[-126+i*42,-250],[-126+i*42,-188],[-147+i*42,-172],[-168+i*42,-188]],i%2?'#fff1d6':'#c8403a');
 rr(-160,-340,320,76,10,'#7a1f2b');tx('MAMA JI KIRANA',0,-302,31,'#ffe7ae');g.restore()}
function chalkWall(t,n,ticks){g.fillStyle=grad(0,1400,'#35564b','#24403a');g.fillRect(-600,-100,2400,2100);
 for(let i=0;i<60;i++)el((i*197)%1500-200,(i*331)%1500,30+i%40,12,'rgba(255,255,255,.025)');
 for(let k=0;k<9;k++){const y=230+k*150;rr(-40,y,70,34,3,'#9a5a40');rr(1050,y+60,70,34,3,'#9a5a40')}
 ln([[540,-100],[540,200]],'#222',5);poly([[490,245],[590,245],[563,195],[517,195]],'#c8332c');el(540,250,26,12,'#fff1a8');el(540,330,330,190,'rgba(255,230,150,.07)');
 rr(30,1190,1020,20,4,'#8a5a32');for(let i=0;i<7;i++)rr(120+i*34,1168,24,22,4,['#fff','#f6d77a','#ffb59a'][i%3]);rr(760,1140,130,50,6,'#b98552');tx('CHALK',825,1167,22,'#fff6df');
 ln([[890,520],[915,600],[895,650]],'rgba(0,0,0,.25)',4);
 const W2='#eef0e4';if(n)tx('300 GHAR KA HISAAB',500,465,54,W2);if(n)ln([[190,507],[810,507]],W2,5);
 for(let i=0;i<16;i++){const x=140+(i%4)*205,y=545+Math.floor(i/4)*160;if(i>=n)break;
  g.strokeStyle=W2;g.lineWidth=5;g.beginPath();g.moveTo(x,y+40);g.lineTo(x+45,y);g.lineTo(x+90,y+40);g.lineTo(x+90,y+105);g.lineTo(x,y+105);g.closePath();g.stroke();
  tx(String(12+i*7),x+45,y+75,34,W2);for(let j=0;j<1+(i*3)%5;j++)ln([[x+112+j*16,y+30],[x+106+j*16,y+80]],W2,5);
  tx(i%3==0?'atta':i%3==1?'doodh':'tel',x+145,y+106,30,i%3?'#f6d77a':'#ffb59a');
  if(ticks>i)ln([[x+108,y+8],[x+132,y+34],[x+182,y-16]],'#8ff08a',10)}}
function door(x,y,col,num){rr(x-130,y-520,260,520,6,col);rr(x-85,y-420,170,420,[80,80,0,0],'#5b3826');ln([[x,y-420],[x,y]],'#3d2417',6);el(x+28,y-190,10,10,'#e8b23a');rr(x-40,y-488,80,46,8,'#fff2d0');tx(num,x,y-465,30,'#5b3826')}
function bag(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(0,-100,42,PI,0);g.strokeStyle='#8a5a2a';g.lineWidth=12;g.stroke();poly([[-75,-105],[75,-105],[92,30],[-92,30]],'#d9a45c');rr(-20,-160,42,70,8,'#fff');tx('doodh',1,-125,15,'#2f6f9f');rr(-52,-60,104,56,6,'#fff3d8');tx('ATTA 5kg',0,-32,21,'#7a1f2b');g.restore()}
function cycle(x,y,t){for(const d of[-150,150]){g.beginPath();g.arc(x+d,y-80,80,0,7);g.strokeStyle='#2b2b30';g.lineWidth=16;g.stroke();for(let i=0;i<6;i++){const a=t*7+i*PI/3;ln([[x+d,y-80],[x+d+Math.cos(a)*72,y-80+Math.sin(a)*72]],'#9a9aa2',4)}}
 ln([[x-150,y-80],[x-40,y-190],[x+100,y-190],[x+20,y-80],[x-150,y-80]],'#c8403a',16);ln([[x-40,y-190],[x+20,y-80]],'#c8403a',16);ln([[x+100,y-190],[x+150,y-80]],'#c8403a',16);ln([[x+100,y-190],[x+85,y-255],[x+130,y-265]],'#2b2b30',14);rr(x-80,y-222,70,20,9,'#2b2b30')}
function hud(fn){g.save();g.setTransform(1,0,0,1,0,90);fn();g.restore()}
function chip(s,x,y,k,col='#7a1f2b'){hud(()=>pop(x,y,k,()=>{g.font=F(54);const w=g.measureText(s).width+70;rr(-w/2,-52,w,104,52,'#fff6df');g.strokeStyle=col;g.lineWidth=7;g.stroke();tx(s,0,4,54,col)}))}
function card(x,y,w,h){rr(x-w/2+10,y-h/2+16,w,h,28,'rgba(0,0,0,.25)');rr(x-w/2,y-h/2,w,h,28,'#fff6df')}
function graph(x,y,k,up){card(x,y,470,330);tx('SALE',x,y-120,40,'#7a1f2b');
 const v=up?[.15,.2,.34,.5,.72,.98]:[.95,.82,.68,.5,.34,.16],pts=v.map((a,i)=>[x-180+i*72,y+120-a*190]);
 const n=cl(k)*5,i=Math.floor(n),q=pts.slice(0,i+1);if(i<5){const f=n-i;q.push([lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f)])}
 ln([[x-190,y-70],[x-190,y+125],[x+200,y+125]],'#8a7a68',5);ln(q,up?'#2e8b4f':'#c8332c',14);el(...q[q.length-1],15,15,up?'#2e8b4f':'#c8332c')}
function lane(dawn){sky(dawn?'#ffb27a':'#8ec9ee',dawn?'#ffe3b0':'#dff1fb');el(820,330,80,80,'#fff3b8');floor(1070,'#b9916b','#6e5038')}

/* scenes: [duration, camera(k)->[zoom,fx,fy], draw, captions] */
const cam=(z0,z1,x0=540,x1=540,y0=800,y1=800)=>k=>{const e=ease(k);return[lerp(z0,z1,e),lerp(x0,x1,e),lerp(y0,y1,e)]};
const S=[
[7,null,(t,k)=>{
 if(t<3.9){shopBack(t,false);person(400,1210,1.05,P(MAMA,{mood:'sad',r:'chin',look:1}),t);counter();hud(()=>{g.translate(760,500);g.scale(.75,.75);graph(0,0,(t-.4)/2.6)})}
 else{const u=t-3.9;sky('#7a1f2b','#431018');for(let k=0;k<8;k++)rr(90,498+k*84,900,13,4,'#a8703f');for(let i=0;i<40;i++){const a=(u-i*.035)/.35;if(a>0){const x=150+(i%5)*195,y=470+Math.floor(i/5)*84;pop(x,y,a,()=>dabba(0,0,.9,false))}}chip(Math.min(40,Math.floor(u/.035))+' GHAR',540,310,u/.3)}
},['Hamare {mama ji} ki','dukaan pe {6 mahine} se','{sale gir} rahi thi.','Phir unhone {40 ghar} me','ek-ek {khaali dabba} bheja.']],
[6,cam(1,1.08,540,600),(t,k)=>{sky('#9bbfd6','#e6dccb');floor(900,'#b9a184','#6e5038');outside(t);mall(680,900,t/1.4);
 g.fillStyle='rgba(20,30,60,'+.28*ease((t-.5)/1.5)+')';g.fillRect(-200,-200,1500,2300);shopSmall(200,900,.95);
 if(t>1.2)chip('3,000 log!',600,230+90,(t-1.2)/.4,'#14304f');
 if(t>2.6){const e=ease((t-2.6)/.7);[[UNC,170,'point'],[THIN,460,'talk'],[AUNT,760,'chin']].forEach((a,i)=>person(a[1]-(1-e)*700,1310,.74,P(a[0],{r:a[2],mood:'angry',talk:i==1,walk:e<1}),t))}
},['Hua ye ki saamne','{3,000 logon} wala','mall khul gaya.','Padosi bole,','"Ab ye {dukaan band}."']],
[8,cam(1.22,1,420,540,700,800),(t,k)=>{chalkWall(t,Math.floor((t-.3)*4.2),0);person(820,1500,1.02,P(MAMA,{mood:t>5?'happy':'calm',l:t>2?'point':'idle',look:-1}),t)},
 ['Mama ji {chup} rahe.','Unki deewar par','{300 ghar} ke chalk ke nishaan.','Kiska {atta} kab','khatam hota hai,','{sab pata} tha.']],
[8,null,(t,k)=>{
 if(t<3.6){lane(0);for(let i=-1;i<5;i++){const n=i+Math.floor(t*170/340);house(i*340-((t*170)%340)+200,1070,(n+8)%4,String(21+n),t)}street(t);
  const x=lerp(280,620,ease(t/3.6));cycle(x,1140,t);person(x-40,1070,.78,P(RAJU,{r:'point',mood:'happy'}),t);rr(x-225,915,120,75,8,'#b98552');for(let i=0;i<3;i++)ln([[x-222,932+i*20],[x-108,932+i*20]],'#8a5a32',4);for(let i=0;i<5;i++)dabba(x-205+(i%3)*40,i<3?902:862,.55,false)}
 else{const u=t-3.6;g.fillStyle=grad(0,1900,'#e9c9a2','#a8704c');g.fillRect(-300,-200,1700,2400);
  for(let i=0;i<40;i++)rr((i*211)%1200-60,(i*173)%1150,42,15,2,'rgba(120,60,30,.12)');rr(40,330,420,800,[14,14,0,0],'#8a5a32');rr(70,360,360,770,6,'#f6dfae');marigold(40,330,420);
  el(760,330,75,75,'#fff6df');ln([[760,330],[760,285]],'#33261f',7);ln([[760,330],[795,345]],'#33261f',7);rr(820,880,220,18,4,'#8a5a32');pot(890,872,1);pot(990,872,.7);floor(1300,'#b9916b','#6e5038');
  person(250,1420,1.1,P(AUNT,{mood:u>2?'happy':'calm',r:'hold',look:1}),t);dabba(325,1012,1.15,false,Math.sin(u*3)*.04);
  hud(()=>pop(600,520,u/.45,()=>{g.rotate(-.035);card(0,0,620,450);tx('Chitthi',0,-165,42,'#7a1f2b');['Kuch khatam ho,','to dabba darwaze','par ULTA','rakh dena.'].forEach((s,i)=>{if(u>.5+i*.4)tx(s,0,-85+i*76,i==2?66:50,i==2?'#c8332c':'#33261f')});tx('- Mama ji',190,200,32,'#6b5648')}));
  hud(()=>pop(600,880,(u-1.9)/.4,()=>{card(0,0,620,230);dabba(-150,-18,1.25,false);dabba(150,-18,1.25,true);ln([[0,-90],[0,90]],'#d8c8a8',4);tx('SEEDHA = sab hai',-153,80,32,'#2e8b4f');tx('ULTA = bhejo',153,80,34,'#c8332c')}))}
},['{40 ghar} me khaali dabba gaya.','Saath me {chitthi}:','"Kuch khatam ho, to','dabba darwaze par','{ulta} rakh dena."']],
[6,null,(t,k)=>{
 if(t<3.5){sky('#cfe3ee','#f4f7f9');for(let r=0;r<4;r++){const y=480+r*170;rr(-50,y,1200,18,4,'#8b98a8');for(let i=0;i<16;i++)rr(i*78-((t*25)%78),y-100-(r%2)*8,62,100,8,['#d8443c','#e6a62c','#3f8a60','#3f6fa8','#8a4fa0'][(i+r)%5])}
  for(let i=0;i<5;i++){rr(i*250-20,150,170,26,10,'#fff');el(i*250+65,195,120,50,'rgba(255,255,255,.35)')}
 for(let k=0;k<4;k++)for(let i=0;i<8;i++){rr(i*150-((t*25)%150)+10,482+k*170,66,30,4,'#ffe25a');tx('₹'+(49+((i*37+k*11)%9)*10),i*150-((t*25)%150)+43,497+k*170,19,'#8a1c28')}
 floor(1150,'#d7dde3','#8d99a8');for(const x of[90,1000]){poly([[x-70,1170],[x+70,1170],[x+50,1260],[x-50,1260]],'rgba(90,100,115,.9)');for(const d of[-35,35])el(x+d,1285,14,14,'#333')}[[THIN,170],[AUNT,430],[UNC,700],[BETA,930]].forEach((a,i)=>person(a[1],1290,.72,P(a[0],{mood:'sad',l:'hold',r:'hold',look:1}),t));hud(()=>{rr(315,290,420,90,16,'#14304f');tx('BILLING: 12 log',525,336,40,'#fff')})}
 else{const u=t-3.5;shopBack(t,true);person(330,1230,1.02,P(MAMA,{mood:'happy',r:'talk',talk:1}),t);person(780,1250,.95,P(AUNT,{flip:1,mood:'happy',r:'hold'}),t);counter();hud(()=>pop(540,380,u/.35,()=>{card(0,0,700,170);tx('"Beta, atta khatam',0,-32,48,'#33261f');tx('to nahi?"',0,36,48,'#c8332c')}))}
},['Mall me {sab kuch} tha.','Par koi nahi puchhta tha,','"Beta, {atta khatam}','to nahi?"']],
[7,null,(t,k)=>{lane(1);const off=ease((t-.6)/5)*1900;
 for(let i=-1;i<10;i++){const x=200+i*340-off;if(x<-500||x>1500)continue;house(x,1070,(i+8)%4,String(33+i*3),t);stool(x+125,1010);dabba(x+125,962,1.3,true,Math.sin(t*4+i)*.02)}street(t);
 const n=Math.round(32*ease((t-.8)/4.6));hud(()=>{card(540,370,420,250);tx(String(n),540,350,140,'#c8332c');tx('ulte dabbe',540,450,42,'#33261f')})},
 ['{Agli subah}','{32 dabbe}','ulte mile.']],
[6,cam(1,1.1),(t,k)=>{if(t<3){chalkWall(t,20,Math.floor(t*8));person(830,1500,1,P(MAMA,{mood:'happy',l:'point',look:-1}),t)}
 else{shopBack(t,true);person(280,1210,1,P(MAMA,{mood:'happy',r:'hold'}),t);person(720,1230,.98,P(RAJU,{mood:'happy',l:'hold',r:'hold'}),t);counter();[150,470,610,850].forEach((x,i)=>{const a=(t-3-i*.3)/.35;pop(x,1010,a,()=>bag(0,-30,1))})}},
 ['Kya chahiye,','{puchhna bhi nahi} pada.','{Deewar} ne bata diya.']],
[17,null,(t,k)=>{
 if(t<4){sky('#8ea6c4','#e9d7bb');floor(1070,'#a98a6e','#5f4736');house(540,1070,2,'58',t);stool(665,1010);dabba(665,962,1.5,false);
  chip(t<1.4?'Din 1':t<2.6?'Din 2':'Din 3',540,330,(t%1.3)/.3+(t>3.9?1:0),'#14304f')}
 else if(t<8){chalkWall(t,0,0);card(500,760,620,400);tx('GHAR 58',500,630,60,'#7a1f2b');tx('Kamla dadi',500,720,56,'#33261f');tx('Atta: kal khatam',500,830,52,'#c8332c');g.strokeStyle='#c8332c';g.lineWidth=9;g.beginPath();g.ellipse(500,830,270*ease((t-4.6)/.6),62,-.03,0,7);g.stroke();
  person(860-ease((t-6.4)/1.6)*120,1500,1,P(MAMA,{mood:'sad',r:'chin',look:-1,walk:t>6.4}),t)}
 else{const u=t-8;g.fillStyle=grad(0,1900,'#6d6078','#3b2f3c');g.fillRect(-300,-200,1700,2400);
  rr(90,360,250,300,10,'#4a3527');rr(108,378,214,264,4,'#24385e');el(260,440,30,30,'#f4f0d0');ln([[215,378],[215,642]],'#4a3527',10);
  rr(770,380,170,210,8,'#8a5a32');rr(784,394,142,182,4,'#f1e3c4');el(855,455,34,40,'#a8704c');el(855,440,36,28,'#22191a');rr(815,495,80,70,20,'#3f6fa8');tx('beta',855,615,30,'#f1e3c4');
  el(560,330,260,200,'rgba(255,205,120,.10)');floor(1250,'#6b5142','#35261f');
  rr(60,850,40,450,8,'#7a4a2a');rr(100,930,480,190,30,'#d8d0c0');
  person(330,1300,.93,P(DADI,{mood:u<5.5?'sad':'happy',tear:u>3,l:'idle',r:u>4?'hold':'idle',talk:u>3&&u<7.5,look:1}),t);
  rr(70,1040,560,220,40,'#7b3650');for(let i=0;i<6;i++)ln([[110+i*90,1046],[90+i*90,1252]],'rgba(255,220,160,.25)',9);ln([[90,1260],[90,1340]],'#7a4a2a',22);ln([[610,1260],[610,1340]],'#7a4a2a',22);
  rr(640,1190,120,18,4,'#8a5a32');rr(668,1130,42,62,6,'rgba(220,240,255,.7)');rr(725,1160,34,30,5,'#fff');
  const e=ease(u/1.4);person(830+(1-e)*500,1360,.95,P(MAMA,{mood:'sad',look:-1,walk:e<1,l:'talk',r:'idle'}),t);bag(975,1300,1.1);
  if(u>4.2)hud(()=>pop(540,420,(u-4.2)/.4,()=>{card(0,0,700,200);tx('"Beta to phone bhi nahi karta...',0,-36,40,'#33261f');tx('tumhe kaise pata chala?"',0,36,46,'#c8332c')}))}
},['Par {Kamla dadi} ka dabba','{3 din} se seedha tha.','Deewar ke hisaab se','atta {khatam} ho chuka tha.','Mama ji {khud} gaye.','Dadi {bukhar} me akeli thi.','Aankhein bhar ke boli,','"Beta to phone bhi nahi karta,','tumhe {kaise} pata chala?"']],
[8,null,(t,k)=>{shopBack(t,true);
 if(t<3.4){person(420,1210,1.05,P(MAMA,{mood:'happy',r:'up'}),t);counter();hud(()=>{g.translate(760,520);g.scale(.75,.75);graph(0,0,(t-.4)/1.8,true)});chip('2x DOUBLE!',540,330,(t-2)/.4,'#2e8b4f')}
 else{const e=ease((t-3.4)/1.2);person(230,1210,.95,P(MAMA,{mood:'happy',look:1}),t);[[UNC,760]].forEach((a,i)=>person(a[1]+(1-e)*700,1240,.8,P(a[0],{flip:1,mood:'happy',l:'shy',r:i?'shy':'talk',talk:i==0,walk:e<1}),t));counter();
  hud(()=>pop(540,400,(t-4.6)/.4,()=>{card(0,0,660,190);tx('"Mama ji, ek dabba',0,-36,48,'#33261f');tx('humein bhi do!"',0,38,52,'#c8332c')}))}},
 ['{3 mahine} baad','sale pehle se {double}.','Aur wahi padosi aaye,','"Mama ji, ek dabba','{humein bhi} do!"']],
[7,null,(t,k)=>{if(t<3){shopBack(t,true);g.save();g.translate(540,900);const z=1+t*.04;g.scale(z,z);person(0,780,1.75,P(MAMA,{mood:'laugh',r:'idle'}),t);g.restore()}
 else{const u=t-3;sky('#dfe6ee','#c9d3de');chalkPanel(u);hud(()=>pop(310,600,u/.4,()=>{card(0,0,420,540);tx('MALL BILL',0,-215,44,'#14304f');['Atta','Doodh','Tel','Chai'].forEach((s,i)=>{tx(s,-90,-110+i*75,40,'#33261f');tx('✓',110,-110+i*75,42,'#14304f')});tx('KYA liya',0,220,52,'#14304f')}));
  hud(()=>pop(730,600,(u-1)/.4,()=>{rr(-200,-270,400,540,28,'#2c4a42');tx('DEEWAR',0,-215,44,'#fff');['Atta','Doodh','Tel','Chai'].forEach((s,i)=>{tx(s,-95,-110+i*75,40,'#eef0e4');tx([3,1,9,5][i]+' din',85,-110+i*75,40,'#f6d77a')});tx('KAB khatam',0,220,52,'#8ff08a')}));
  person(540,1660,.95,P(MAMA,{mood:'happy',r:'point'}),t)}},
 ['Mama ji hanse,','"Mall ko pata hai','tum {kya} khareedte ho.','Mujhe pata hai','{kab khatam} hota hai."']],
[6,cam(1,1.05),(t,k)=>{sky('#8a2433','#40101a');rays(t);pop(540,700,t/.45,()=>{card(0,0,840,760);rr(-190,-425,380,96,22,'#c8332c');tx('KAAM KI BAAT',0,-377,44,'#fff');
 [['Graahak ke liye',-240],['order dena',-150],['jitna AASAAN,',-60],['uska lautna',60],['utna PAKKA.',150]].forEach((a,i)=>{if(t>.4+i*.35){if(i==2||i==4)rr(-270,a[1]-42,540,84,12,'#ffdf6b');tx(a[0],0,a[1],62,i==2||i==4?'#8a1c28':'#33261f')}})
 const f=cl((t-2.3)/.8);g.save();g.translate(0,285);g.rotate(PI*ease(f));dabba(0,0,.85,false);g.restore()})},
 ['Graahak ke liye','order dena jitna {aasaan},','uska lautna','utna {pakka}.']],
[7,null,(t,k)=>{sky('#2f6f73','#163a40');pop(500,760,t/.45,()=>{rr(-330,-540,660,1020,70,'#1d1d24');rr(-305,-500,610,940,40,'#efe6da');rr(-305,-500,610,110,[40,40,0,0],'#1f7a5c');tx('Purane graahak',0,-445,42,'#fff');
 ['Sharma ji','Meena didi','Verma uncle','Pooja ji','Imran bhai'].forEach((n,i)=>{pop(0,-320+i*125,(t-.6-i*.55)/.3,()=>{rr(-265,-50,530,100,28,'#d9f5c7');tx(n+': kuch chahiye?',-28,0,32,'#24331f');tx('✓✓',225,8,34,'#2b86d6')})})})
 if(t>4){g.fillStyle='rgba(10,30,34,'+.82*ease((t-4)/.4)+')';g.fillRect(-100,-100,1300,2100);pop(540,720,(t-4)/.45,()=>{dabba(0,0,2.6,true,Math.sin(t*5)*.08);tx('?',0,-260,190,'#ffdf6b')});chip('Comment me batao',540,1040,(t-4.6)/.4)}},
 ['Is hafte {5 purane} graahakon ko','ek {message} bhejo.','Aapka "{ulta dabba}" kya hai?','{Comment} me batao.']],
[5,null,(t,k)=>{sky('#fff0cd','#f0d49a');rays(t,'rgba(160,40,40,.07)');pop(540,690,t/.6,()=>{el(0,14,370,370,'rgba(0,0,0,.2)');el(0,0,368,368,'#7a1f2b');el(0,0,350,350,'#fff');g.save();g.beginPath();g.arc(0,0,346,0,7);g.clip();g.drawImage(logo,-350,-350,700,700);g.restore()})},
 ['Main hu {MunafaBhaiJi}.','Dhandhe ki baat,','{kahani ke saath}!']]
];
function chalkPanel(){floor(1200,'#8f9aa8','#525d6c')}
function rays(t,col='rgba(255,220,150,.07)'){g.save();g.translate(540,700);g.rotate(t*.12);for(let i=0;i<14;i++){g.rotate(PI/7);poly([[0,0],[1500,-130],[1500,130]],col)}g.restore()}

function caption(i,t,d,list){const len=list.map(s=>s.replace(/[{}]/g,'').length+6),tot=len.reduce((a,b)=>a+b);let s=.15,n=0,span=d-.3;
 for(;n<list.length-1;n++){const e=s+span*len[n]/tot;if(t<e)break;s=e}
 const words=[];let hi=false;for(const w of list[n].split(' ')){if(w.includes('{'))hi=true;words.push([w.replace(/[{}]/g,''),hi]);if(w.includes('}'))hi=false}
 g.font=F(50);const lines=[[]];let lw=0;for(const w of words){const ww=g.measureText(w[0]+' ').width;if(lw+ww>640&&lw){lines.push([]);lw=0}lines.at(-1).push([...w,ww]);lw+=ww}
 const widths=lines.map(l=>l.reduce((a,w)=>a+w[2],0)),bw=Math.max(...widths)+44,bh=lines.length*66+30,y=1230;
 g.save();g.translate(525,y);const z=.9+.1*ease((t-s)/.15);g.scale(z,z);rr(-bw/2,-bh/2,bw,bh,22,'rgba(30,18,14,.86)');
 lines.forEach((l,j)=>{let x=-widths[j]/2+6;for(const w of l){tx(w[0],x,-bh/2+48+j*66,50,w[1]?'#ffd23e':'#fff',800,'left');x+=w[2]}});g.restore()}

const logo=new Image();logo.src='logo.png';
window.TOTAL=window.TL.dur.reduce((a,b)=>a+b,0);
let LT=0;
const CAM=[
[[0,1.5,540,660],[1.6,1.3,540,690],[3.85,1.12,560,720],[3.9,1.35,540,620],[7,1,540,760]],
[[0,1.25,680,620],[2.4,1,540,760],[2.9,1.1,500,800],[4.3,1.4,300,800],[6,1.25,680,800]],
[[0,1.6,800,1000],[1.3,1.45,780,960],[2.6,1.3,330,640],[5,1.3,680,760],[6.4,1.5,780,940],[8,1,540,780]],
[[0,1.3,300,850],[3.55,1.15,620,880],[3.6,1,540,800],[5,1.2,420,880],[8,1.5,330,900]],
[[0,1.35,240,900],[3.45,1.2,840,880],[3.5,1.55,330,800],[4.6,1.4,720,830],[6,1.05,540,780]],
[[0,1.6,300,1010],[1.6,1.35,420,940],[3.5,1.15,560,900],[7,1,540,800]],
[[0,1.5,330,600],[2.9,1.25,700,900],[3,1.4,280,780],[4.3,1.3,700,820],[6,1.05,520,850]],
[[0,1.25,580,850],[3.9,1.45,640,930],[4,1.15,500,820],[7.9,1.3,620,900],[8,1,540,800],[11,1.2,500,860],[17,1.3,480,800]],
[[0,1.4,540,700],[3,1.15,580,750],[3.4,1,540,780],[5,1.2,620,850],[6.4,1.35,760,850],[8,1.1,500,800]],
[[0,1,540,800],[2.9,1.3,540,700],[3,1.1,540,900],[5,1,540,850],[7,1.2,560,1050]],
[[0,1.06,525,690],[6,1,525,700]],
[[0,1.04,525,690],[4,1,525,700],[7,1.05,525,690]],
[[0,1.12,525,720],[5,1,525,760]]];
function camAt(i,t){const K=CAM[i];let j=0;while(j<K.length-2&&t>=K[j+1][0])j++;const A=K[j],B=K[j+1],e=ease((t-A[0])/(B[0]-A[0]));return[1,2,3].map(n=>lerp(A[n],B[n],e))}
function world(i,t){const[d,cm,draw]=S[i];LT=t;let[z,fx,fy]=camAt(i,t);
 /* cut inside a scene: restart gesture clock */
 const cut=S[i][4];if(cut&&t>=cut)LT=t-cut;
 fx+=Math.sin(t*1.1)*7;fy+=Math.cos(t*.9)*6;z*=1.015;
 /* keep the frame inside the painted set */
 fx=cl(fx,525/z-90,1180-555/z);fy=cl(fy,780/z-90,2050-1140/z);
 g.setTransform(1,0,0,1,0,0);g.save();g.translate(525,780);g.scale(z,z);g.translate(-fx,-fy);draw(t,t/d);g.restore();
 if(cut&&t>=cut&&t<cut+.18){g.fillStyle='rgba(255,240,215,'+(.7*(1-(t-cut)/.18))+')';g.fillRect(0,0,W,H)}}
const prev=document.createElement('canvas');prev.width=W;prev.height=H;const pg=prev.getContext('2d');
const RAJU={shirt:'#3b78b5',pants:'#4b4a55',gamchha:1,mouche:'#221816',skin:'#a86a46',w:.95};
function can(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);el(0,2,44,9,'rgba(0,0,0,.2)');const m=g.createLinearGradient(-38,0,38,0);m.addColorStop(0,'#848f97');m.addColorStop(.35,'#f4f8fa');m.addColorStop(1,'#7d8990');
 rr(-36,-92,72,92,[20,20,10,10],m);rr(-20,-118,40,30,5,m);rr(-27,-128,54,14,6,'#a9b3b9');ln([[-36,-60],[36,-60]],'rgba(0,0,0,.2)',3);tx('DOODH',0,-35,17,'#2f4f6f');g.restore()}
{const O=S.slice(),C=CAM.slice();
const L=(i,d,caps,cut)=>[d,null,O[i][2],caps,cut];
const raju=[9,null,(t,k)=>{sky('#a9c4d8','#eedfc4');floor(1070,'#b09274','#6e5038');outside(t);mall(820,1000,1);
 [0,1,2].forEach(i=>{const x=((t*90+i*260)%800)-60;person(x,1150,.5,P([AUNT,THIN,UNC][i],{walk:1,r:'hold',mood:'happy'}),t);rr(x+18,985,30,40,5,'#fff');tx('milk',x+33,1006,13,'#2f6f9f')});
 cycle(300,1300,0);can(160,1215);can(445,1215);person(300,1300,.95,P(RAJU,{mood:'sad',r:'chin',look:1}),t);
 chip('Raju doodhwala',420,330,(t-.5)/.4,'#14304f');chip(t<4.5?'200 ghar':'60 ghar chhoot gaye',540,450,t<4.5?(t-2)/.4:(t-4.5)/.4)},
 ['Pareshaan {Raju doodhwala} bhi tha.','{200} mein se {60 ghar}','chhoot gaye the.','Sab mall se {packet}','wala doodh laane lage.']];
const chai=[12,null,(t,k)=>{sky('#f0a860','#f7d9a0');floor(1150,'#a9805a','#5e4230');
 rr(60,420,960,70,12,'#7a1f2b');tx('SHARMA CHAI',540,456,46,'#ffe7ae');for(const x of[90,975])rr(x,488,22,680,4,'#6b4128');
 for(let i=0;i<9;i++)poly([[60+i*107,490],[167+i*107,490],[113+i*107,545]],i%2?'#fff1d6':'#c8403a');
 rr(650,880,330,270,8,'#8a5a32');el(750,860,58,48,'#b9c4cb');ln([[800,845],[845,815]],'#b9c4cb',18);for(let i=0;i<4;i++)rr(835+i*34,845,24,36,5,'rgba(230,180,110,.9)');
 for(let i=0;i<3;i++){const a=(t*.5+i/3)%1;el(750+Math.sin(a*9)*18,800-a*130,12+a*20,12+a*20,'rgba(255,255,255,'+(.35*(1-a))+')')}
 const happy=t>8;
 person(300,1290,.95,P(MAMA,{mood:happy?'happy':'sad',r:t<7?'talk':'hold',talk:t>1.5&&t<7,look:1}),t);
 person(650,1290,.95,P(RAJU,{flip:1,mood:happy?'laugh':'sad',l:happy?'up':'idle',r:'hold',talk:t>8,look:1}),t);
 rr(150,1150,640,34,8,'#7a4a2a');ln([[190,1184],[180,1290]],'#5e3820',22);ln([[750,1184],[760,1290]],'#5e3820',22);
 if(t>2&&t<7.6)hud(()=>pop(520,400,(t-2)/.4,()=>{card(0,0,700,190);tx('"Kiska kya khatam, pata hai.',0,-36,40,'#33261f');tx('Poochne wala koi nahi."',0,36,44,'#c8332c')}));
 if(t>8.2)hud(()=>pop(540,400,(t-8.2)/.4,()=>{card(0,0,700,190);tx('"Main roz subah',0,-36,44,'#33261f');tx('140 darwaze khatkhatata hoon!"',0,38,42,'#2e8b4f')}))},
 ['Ek shaam dono {chai} pe baithe.','Mama ji bole, "Mujhe pata hai','kiska kya {kab khatam} hota hai,','par poochne wala koi nahi."','Raju hansa,','"Main roz subah','{140 darwaze} khatkhatata hoon!"']];
const laugh=[7,null,(t,k)=>{shopBack(t,true);person(280,1200,.95,P(MAMA,{mood:'calm',look:1}),t);counter();
 person(690,1420+Math.abs(Math.sin(t*9))*-14,1.2,P(UNC,{mood:'laugh',l:'hold',r:t>3?'point':'hold',flip:1}),t);
 for(let i=0;i<4;i++)if(t>i*.5)tx('HA',600+(i%2)*260,520+i*60+Math.sin(t*8+i)*8,54,'#c8332c');
 chip('Gupta ji',540,330,(t-.3)/.4)},
 ['Gupta ji pet pakad ke hanse,','"{Khaali dabba} bech rahe ho?','Ab to {pakka band!}"']];
const door1=[10,null,(t,k)=>{sky('#8b93ad','#d9c6ae');floor(1070,'#8f7765','#4f3d33');house(540,1070,2,'58',t);stool(665,1010);dabba(665,962,1.5,false);can(385,1075,1.1);
 const e=ease(t/1.6);person(230-(1-e)*500,1300,.95,P(RAJU,{mood:'sad',r:'point',talk:t>2&&t<8,walk:e<1,look:1}),t);
 if(t>2)chip('Dabba 3 din se seedha',540,340,(t-2)/.4,'#14304f');if(t>6)chip('Kal ka doodh bhi wahin',540,460,(t-6)/.4)},
 ['Phir ek din {Raju} ka chehra utra hua tha.','"{Kamla dadi} ka dabba','{3 din} se seedha hai.','Aur kal ka {doodh}','bhi wahin pada hai."']];
const emo=O[7][2];
const door2=[14,null,(t,k)=>{if(t<3){shopBack(t,true);counter();const e=ease((t-.4)/2.4);person(300+e*800,1350,1.05,P(MAMA,{mood:'sad',walk:1}),t);chip('Dukaan khuli chhod ke!',540,340,(t-.4)/.4)}else emo(t+5,k)},
 ['Mama ji dukaan khuli chhod ke {bhaage}.','Dadi {bukhar} mein akeli padi thi.','Bharri aawaz mein boli,','"Beta phone tak nahi karta...','tumhe {kaise} pata chala?"'],3];
const lesson=[11,null,(t,k)=>{sky('#8a2433','#40101a');rays(t);pop(540,790,t/.45,()=>{card(0,0,840,800);rr(-190,-445,380,96,22,'#c8332c');tx('KAAM KI BAAT',0,-397,44,'#fff');
 [['Jo akele nahi kar sakte,',-270,0],['uske saath JUDO',-185,1],['jiske paas wo cheez',-95,0],['pehle se hai.',-15,0],['Aur graahak ke liye',120,0],['order dena AASAAN rakho.',210,1]].forEach((a,i)=>{if(t>.3+i*(i>3?.9:.6)){if(a[2])rr(-360,a[1]-40,720,80,12,'#ffdf6b');tx(a[0],0,a[1],52,a[2]?'#8a1c28':'#33261f')}});dabba(0,320,1.2,t>6)})},
 ['Seekh: jo {akele} nahi kar sakte,','uske saath {judo}','jiske paas wo cheez pehle se hai.','Aur graahak ke liye','order dena {aasaan} rakho.']];
const ask=[9,null,(t,k)=>{sky('#2f6f73','#163a40');rays(t);pop(540,850,t/.45,()=>{dabba(0,0,3,true,Math.sin(t*4)*.08);tx('?',0,-260,190,'#ffdf6b')});
 person(190,1500,.8,P(MAMA,{mood:'happy',r:'point'}),t);person(890,1500,.8,P(RAJU,{flip:1,mood:'happy',r:'up'}),t);chip('Aapka "Raju" kaun hai?',540,330,(t-3)/.4,'#14304f');chip('Comment me batao',540,1020,(t-5)/.4)},
 ['Aapka "{ulta dabba}" kya hai,','aur aapka {Raju} kaun hai?','{Comment} mein batao.']];
S.length=0;CAM.length=0;
const add=(sc,cam)=>{S.push(sc);CAM.push(cam||[[0,1.04,525,740],[sc[0],1.12,525,760]])};
add(L(0,9,['Hamare {mama ji} ki','dukaan pe {6 mahine} se','{sale gir} rahi thi.','Phir unhone {40 ghar} mein','ek-ek {khaali dabba} bheja.'],3.9),C[0]);
add(L(1,9,['Hua ye ki saamne','{3,000 logon} wala','mall khul gaya.','Padosi Gupta ji bole,','"Ab ye {dukaan band}."']),C[1]);
add(raju,[[0,1.3,360,900],[3,1.05,540,780],[9,1.25,340,950]]);
add(chai,[[0,1.05,540,800],[2,1.4,360,820],[7,1.3,420,840],[8,1.4,600,820],[12,1.05,520,800]]);
add(L(2,8,['Mama ji ne {deewar} dikhayi.','{300 ghar} ke chalk ke nishaan.','Kiska {atta} kab khatam,','{sab likha} tha.']),C[2]);
add(L(3,10,['Har dabbe mein ek {chitthi} gayi:','"Kuch khatam ho, to','dabba darwaze par','{ulta} rakh dena."'],3.6),C[3]);
add(laugh,[[0,1.05,540,800],[1.5,1.35,660,800],[7,1.15,560,820]]);
add([8,null,(t,k)=>{O[5][2](t,k);const e=ease((t-.2)/3);person(-150+e*520,1330,.95,P(RAJU,{walk:t<3.2,mood:'laugh',r:'up',l:'idle',talk:t>3.2}),t)},['Agli subah Raju daudta hua aaya,','"Mama ji! {32 dabbe ulte!}"']],C[5]);
add(L(6,9,['Kya chahiye,','{poochhna bhi nahi} pada.','{Deewar} ne bata diya.','Raju ko har order pe','{5 rupaye}.'],3),C[6]);
add(door1,[[0,1.05,480,800],[2,1.35,600,900],[6,1.4,450,950],[10,1.15,480,900]]);
add(door2,[[0,1.1,540,800],[2.9,1.1,540,800],[3,1,540,800],[6,1.2,500,860],[14,1.35,460,790]]);
add(L(8,11,['{3 mahine} baad sale double,','aur Raju ke {ghar wapas}.','Ek subah Gupta ji chupke se aaye,','"Mama ji... ek dabba','{humein bhi} do."'],3.4),C[8]);
add(L(9,8,['Mama ji hanse,','"Mall ko pata hai','tum {kya} khareedte ho.','Humein pata hai','{kab khatam} hota hai."'],3),C[9]);
add(lesson);add(ask);add(L(12,6,['Main hu {MunafaBhaiJi}.','Dhandhe ki baat,','{kahani ke saath}!']),C[12]);
}
window.TOTAL=window.TL.dur.reduce((a,b)=>a+b,0);
const TL=window.TL;
window.frame=function(T){let i=0,a=0;while(i<S.length-1&&T>=a+TL.dur[i]){a+=TL.dur[i];i++}const tn=T-a,d=TL.dur[i],t=tn*S[i][0]/d;
 const TR=.36;
 if(i&&tn<TR){world(i-1,S[i-1][0]);pg.drawImage(c,0,0);world(i,t);const e=ease(tn/TR);
   const cur=document.createElement('canvas');cur.width=W;cur.height=H;cur.getContext('2d').drawImage(c,0,0);
   g.setTransform(1,0,0,1,0,0);g.drawImage(prev,-W*e,0);g.drawImage(cur,W*(1-e),0);
   g.globalAlpha=.28*Math.sin(PI*e);g.drawImage(prev,-W*e+90,0);g.drawImage(cur,W*(1-e)+90,0);g.globalAlpha=1}
 else world(i,t);
 /* soft vignette */
 const v=g.createRadialGradient(525,800,520,540,900,1350);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.34)');g.fillStyle=v;g.fillRect(0,0,W,H);
 // header
 if(i<S.length-1){rr(110,230,360,82,41,'#fff6df');g.save();g.beginPath();g.arc(152,271,34,0,7);g.clip();g.drawImage(logo,118,237,68,68);g.restore();tx('MunafaBhaiJi',198,273,36,'#7a1f2b',800,'left');rr(110,324,150,56,28,'#7a1f2b');tx('EP 05',185,354,30,'#fff')}
 let q=TL.caps[i][0];for(const x of TL.caps[i])if(tn>=x[0])q=x;caption(i,Math.max(0,tn-q[0]),q[1],q[2]);
 return c.toDataURL('image/jpeg',.97)};
window.ready=logo.decode();
