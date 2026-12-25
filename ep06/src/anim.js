const at_=r=>CAP[r-1].s, en=r=>CAP[r-1].e, since=r=>T-at_(r);
// walking pose: legs and arms swing while w>0
function walk(o,w){if(w<=0)return o;const a=Math.sin(T*9)*26*w;return{...o,lL:[[-38,150-a*.5],[-42,240-a]],lR:[[38,150+a*.5],[42,240+a]],aL:o.aL||[[-92,-35+a*.6],[-96,40+a]],aR:o.aR||[[92,-35-a*.6],[96,40-a]]}}
const moving=(a,b)=>T>a&&T<b?1:0;
function dust(x,y,wp){ // dusty board, cloth wipes it clean from left
 const edge=-215+430*clamp(wp);at(x,y,0,1.08,()=>{g.save();g.beginPath();g.rect(edge,-78,215-edge,156);g.clip();rr(-210,-78,420,156,12,'rgba(190,170,135,.62)');for(let i=0;i<160;i++)circ(-205+((i*97)%410),-72+((i*53)%144),2+i%3,'rgba(225,210,175,.7)');g.restore();
 if(wp>0&&wp<1.25)for(let i=0;i<4;i++){const sx=edge-30-i*34,sy=-50+((i*71)%100),r=(Math.sin(T*7+i*2)+1)*6;line([[sx-r,sy],[sx+r,sy]],'#fff7c9',3);line([[sx,sy-r],[sx,sy+r]],'#fff7c9',3)}})}
function maa(x,y,p,a){if(a<=0)return;g.save();g.globalAlpha=a*.85;g.setLineDash([2600*clamp(p),3000]);const col='#e9f3ff';
 g.strokeStyle=col;g.lineWidth=4;g.lineCap='round';g.shadowColor='#bfe0ff';g.shadowBlur=14;at(x,y+Math.sin(T*1.7)*5,0,1,()=>{g.beginPath();g.ellipse(0,-150,40,47,0,0,7);g.moveTo(34,-190);g.arc(36,-182,22,-2,2.6);g.moveTo(-42,-160);g.bezierCurveTo(-30,-215,40,-215,46,-150);g.bezierCurveTo(80,-60,60,60,82,190);g.lineTo(-70,190);g.bezierCurveTo(-55,40,-70,-60,-42,-160);g.moveTo(-40,-85);g.bezierCurveTo(-90,-50,-100,-20,-60,-10);g.moveTo(-34,-98);g.bezierCurveTo(10,-40,30,60,62,120);g.moveTo(-16,-150);g.lineTo(-6,-150);g.moveTo(10,-150);g.lineTo(20,-150);g.moveTo(-12,-125);g.quadraticCurveTo(2,-116,16,-125);g.stroke();circ(2,-168,4,'#ff6b6b')});g.restore()}
const WIPE=t=>Math.sin(t*7)*55;
const SC=[
{r:1,cam:[[1,306,640],[1.07,306,560]],d(){floor('#8a6a52',120,'rgba(0,0,0,.14)');shopSet();board(300,720,-.05,1.02*(1+.015*Math.sin(T*3)));
 const q=ease((T-at_(1))/.6);paper(mix(-80,215,q),375,-.16,.82,'AGREEMENT');hand(mix(760,465,q),400,190,-90,'#b8332c');
 for(let i=0;i<7;i++){const k=pop((T-.2-i*.16)/.45);if(k>0&&T>.2+i*.16)note(mix(720,430+(i%5)*12,k),mix(250,375+(i%5)*30,k),-.5+(i%5)*.17+(1-k)*3,1.25)}
 const z=pop((T-.9)/.4);if(T>.9)at(305,537,0,z,()=>{rr(-155,-42,310,82,41,'#ffd43b');tx('₹30,000 / mahina',0,0,32,'#3a2500','X')})}},
{r:3,cam:[[1.05,300,520],[1.14,300,560]],d(){floor('#8a6a52',120,'rgba(0,0,0,.14)');shopSet();board(310,360,0,1.05);dust(310,360,since(3)/(en(6)-at_(3)));
 photo(150,590,-.1,.8*(1+.03*Math.sin(T*2)));
 const sw=WIPE(T),cx=mix(170,450,(Math.sin(T*1.5)+1)/2),w=moving(at_(6),at_(6)+1);
 person(walk({k:PAPA,x:mix(520,385,ease(since(3)/1.4)),y:700,rot:-.16,mood:since(5)>0?'sad':'calm',look:-1,aL:[[-100,-190],[-75+sw*.6,-272+Math.cos(T*7)*14]],aR:[[90,-30],[70,45]]},moving(at_(3),at_(3)+1.4)));
 at(312+sw*.75,410+Math.cos(T*7)*14,-.3,1,()=>{sh();rr(-48,-30,96,62,20,'#f08c00');sh(false)})}},
{r:7,cam:[[1,306,640],[1.08,320,560]],d(){floor('#8a6a52',120,'rgba(0,0,0,.14)');const sw=since(8)>.9;shopSet(sw?1:0);
 const k=ease(since(8)/.9),sm=sw?Math.max(0,1-since(8)*1.0+.9):0;board(mix(330,225,k),mix(380,365,k),-.28*k,mix(1,.78,k));
 if(since(8)>0)board(mix(900,385,k),525,.08,.88,'new');
 const w=ease(since(7)/1.6);person(walk({k:MAN,x:mix(720,420,w),y:830,s:.9,mood:'calm',look:-1,aR:since(8)>0?[[120,-150],[100,-238]]:undefined},w<1?1:0));
 person({k:PAPA,x:150,y:800,s:.86,rot:.2,mood:'sad',look:1})}},
{r:9,cam:[[1,306,620],[1.12,330,640]],d(){floor('#6f5646',120,'rgba(0,0,0,.18)');shopSet();g.fillStyle='rgba(30,16,8,.35)';g.fillRect(X0,Y0,540,860);lamp(520,300);
 sh();rr(95,260,300,260,14,'#6b3f1f');sh(false);rr(115,280,260,220,8,'#3b2414');
 [[170,340],[215,372],[180,420]].forEach(([x,y],i)=>{const gone=since(10)-.4-i*.45,q=ease(gone/.5);if(q<1){g.save();g.globalAlpha=1-q;at(x,y-q*90,0,1,()=>{g.scale(Math.abs(Math.cos(q*9)),1);circ(0,0,24,'#d4a017','#8a6a0a',4);tx('₹1',0,0,20,'#5a4300','X')});g.restore()}});tx('GALLA',245,545,26,'#f3e4c6');
 const f=ease(since(11)/.5);paper(mix(760,425,f),420,.12+(1-f)*.6,.9,'FEES SLIP',()=>{tx('Chhoti - College',0,55,22,'#333');if(since(11)>1){const z=pop((since(11)-1)/.35);at(0,103,0,mix(2,1,z),()=>{rr(-85,-23,170,46,8,null,'#c92a2a',5);tx('BAAKI',0,1,28,'#c92a2a')})}});
 const l=clamp(since(10)/1.4);paper(230,790,-.08,1.05,'KHAATA',()=>{g.setLineDash([320*l,900]);line([[-80,-40],[-20,0],[20,-5],[80,70]],'#c92a2a',7);g.setLineDash([]);if(l>.95)line([[55,70],[82,72],[78,45]],'#c92a2a',7)});
 const hx=mix(160,310,l),hy=mix(748,865,l);hand(hx+50,hy+10,230,140,'#2f6690');pen(hx+25,hy-35,-.7)}},
{r:12,cam:[[1,306,640],[1.18,320,600]],d(){floor('#9a7258',150,'rgba(0,0,0,.12)');roomSet();rug(320,640,250,190,'#9c3f3f');bed(145,395,.82);
 sh();circ(310,590,105,'#7a4a28');sh(false);circ(310,590,90,'#8d5a33');const push=ease(since(12)/1);paper(mix(270,345,push),590,.2,.34,'FEES');
 const stop=since(12)>.9,cy=mix(575,505,ease(since(12)/.9));
 person({k:BETA,x:135,y:690,rot:.22,s:.88,mood:since(13)>0?'sad':'firm',look:1,aR:[[118,-60],[150,-105]]});
 person({k:PAPA,x:482,y:690,rot:-.22,s:.88,mood:since(13)>0?'sad':stop?'shock':'calm',look:since(14)>0?0:-1,aL:[[-118,-60],[-150,-105]]});
 at(345,since(13)>0?mix(505,590,ease(since(13)/1.6)):cy,0,1,()=>{sh();circ(0,0,30,'#e9ecef');sh(false);circ(0,0,21,'#b5651d');for(let i=0;i<3;i++){const q=(T*.5+i/3)%1;g.beginPath();g.moveTo(-10+i*10,-26-q*50);g.quadraticCurveTo(i*10+8*Math.sin(T*3+i),-46-q*50,-8+i*10,-66-q*50);g.strokeStyle=`rgba(255,255,255,${.6*(1-q)})`;g.lineWidth=5;g.stroke()}})}},
{r:16,cam:[[1.04,306,600],[1.14,400,520]],d(){floor('#7a5c4a',150,'rgba(0,0,0,.18)');roomSet(1);
 sh();rr(85,330,200,440,10,'#7a4a22');sh(false);for(let y=350;y<760;y+=34)line([[100,y],[270,y]],'#d8c49a',12);at(185,480,.25,1,()=>rr(-80,-60,160,200,30,'#8c6f9e'));rr(135,345,100,70,22,'#eee6d6');
 sh();circ(445,330,88,'#2b2b33');sh(false);circ(445,330,74,'#f5f0e1');line([[445,330],[490,304]],'#222',9);const a=Math.floor(T*2)*P/30;line([[445,330],[445+Math.sin(a)*60,330-Math.cos(a)*60]],'#c92a2a',4);tx('2:00',445,455,42,'#fff');
 const w=ease((since(16)-1.4)/1.9);person(walk({k:BETA,x:mix(330,450,w),y:mix(700,860,w),s:.82,rot:-.25,mood:'shock',look:since(16)<1.2?-1:1,aL:w>0?undefined:[[-100,-90],[-120,-160]]},w>0&&w<1?1:0));
 [[250,830,2.3],[300,850,2.2],[320,905,2.5],[375,920,2.4],[395,975,2.6]].forEach((p,i)=>{if(since(16)>.5+i*.3)prints([p])});night(.6,440,340,800)}},
{r:17,cam:[[1,306,620],[1.28,300,480]],d(){floor('#565063',130,'rgba(0,0,0,.2)');streetSet();lamp(105,780);const fl=1+.06*Math.sin(T*13)*Math.sin(T*5);
 sh();circ(520,150,44*fl,'#fff3bf');sh(false);circ(542,136,38,'#2b3350');
 if(T<at_(18)){const w=ease(since(17)/(en(17)-at_(17)+.2));board(300,340,-.02,1.08);ladder(300,400,210,640);person(walk({k:BETA,x:mix(520,495,w),y:mix(1100,790,w),s:.75,rot:-.2,mood:'shock',look:-1},1-w))}
 else{board(300,340,-.02,1.08);dust(300,340,since(18)/4);ladder(300,400,210,640);const sw=since(20)>0?WIPE(T*.45)*.5:WIPE(T*.8);
  maa(120,650,since(19)/2.2,since(19)>0?1-clamp((T-en(20))/1):0);
  person({k:PAPA,x:300,y:690,mood:'cry',aL:[[-118,-200],[-70+sw*.5,-305+Math.cos(T*4)*9]],aR:[[104,-150],[108,-262]],lL:[[-60,140],[-72,215]],lR:[[55,155],[72,268]]});
  at(228+sw*.5,372+Math.cos(T*4)*9,-.4,1,()=>{sh();rr(-45,-30,92,60,20,'#f08c00');sh(false)})}
 night(.62,300,360,660);if(since(19)>0)maa(120,650,since(19)/2.2,(1-clamp((T-en(20))/1))*.55)}},
{r:21,cam:[[1,306,640],[1.1,310,600]],d(){floor('#b08a62',120,'rgba(0,0,0,.10)');shopSet(1);const k=pop(since(21)/.7);board(300,mix(60,330,k),.04,.9,'new');
 const g_=ease(since(22)/1),sh_=since(22)>1.2?Math.sin(T*26)*2:0;
 person({k:PAPA,x:mix(60,175,ease(since(21)/1)),y:700,rot:.12,mood:'sad',look:1,aR:[[115,-65],[mix(100,175,g_),mix(40,-70,g_)]]});
 person({k:BETA,x:450,y:705,rot:-.12,mood:since(22)>.8?'shock':'calm',look:-1,aL:[[-110,-55],[mix(-96,-130,g_),mix(40,-72,g_)]]});
 paper(mix(262,318,g_)+sh_,615,-.1,.48,'KAGAZ');pen(mix(300,350,g_)+sh_,605,.8)}},
{r:23,cam:[[1,306,640],[1.16,330,690]],d(){floor('#8a6a52',120,'rgba(0,0,0,.14)');shopSet(1);sh();rr(70,300,500,600,18,'#8a5a32');sh(false);
 paper(305,575,-.05,2.15,'AGREEMENT',()=>{line([[-80,112],[80,112]],'#222',2);tx('Signature',0,130,13,'#555')});
 const q=ease(since(23)/(en(23)-at_(23))),tr=(1-clamp((T-en(23))/.3))*Math.sin(T*31)*3;
 const px=mix(520,372,q)+tr,py=mix(930,735,q);hand(px+45,py+10,230,180,'#2f6690','#bd825a');pen(px,py-30,.75);
 board(mix(175,120,q),245,-.2,.55);const beat=Math.pow(Math.max(0,Math.sin(T*7)),8);night(.35+.2*beat,330,760,620)}},
{r:24,cam:[[1,306,640],[1,306,640]],d(){floor('#3f342e',120,'rgba(0,0,0,.25)');shopSet();g.fillStyle='rgba(20,12,10,.6)';g.fillRect(X0,Y0,540,860);
 const z=(r,o,fn)=>{if(T>at_(r)+o){const k=pop((since(r)-o)/.4);g.save();g.translate(306,0);g.translate(0,(1-k)*60);g.translate(-306,0);g.globalAlpha=clamp(k);fn();g.restore()}};
 z(24,0,()=>{tx('Sawaal:',306,285,62,'#ffd43b');tx('Aap kya karte?',306,365,52,'#fff')});
 const opt=(y,l,col,a,b)=>{sh();rr(70,y,472,170,28,'#fbf7ea');sh(false);circ(135,y+85,44,col);tx(l,135,y+87,46,'#fff');tx(a,355,y+62,29,'#222');tx(b,355,y+108,29,'#222')};
 z(25,0,()=>opt(440,'A','#2b8a3e','Sign kar dete,','behen ki padhai pehle'));z(26,0,()=>opt(640,'B','#c92a2a','Mana kar dete,','naya raasta nikaalte'));
 z(27,0,()=>tx('A ya B comment karo',306,880,40,'#ffd43b'));z(28,0,()=>tx('Aisi aur kahaniyon ke liye follow karo',306,940,24,'#fff'))}}];
function chalkIn(k){ // new set is drawn in chalk, then colour comes through
 g.save();g.globalAlpha=1-ease((k-.6)/.4);g.fillStyle='#3b302b';g.fillRect(0,0,720,1280);seed=5;const p=clamp(k/.65);g.setLineDash([2400*p,9000]);
 box(X0,Y0,540,860,null,7);chalk([[0,0],[X0,Y0]]);chalk([[720,0],[X1,Y0]]);chalk([[0,1280],[X0,Y1]]);chalk([[720,1280],[X1,Y1]]);box(120,330,390,160);box(150,620,130,240);box(360,620,130,240);g.restore();g.setLineDash([])}
window.render=t=>{T=t;let i=0;while(i+1<SC.length&&t>=at_(SC[i+1].r)-.12)i++;const s=SC[i],t0=i?at_(s.r)-.12:0,t1=i+1<SC.length?at_(SC[i+1].r)-.12:CAP[CAP.length-1].e+3;
 g.setTransform(1.5,0,0,1.5,0,0);sh(false);g.globalAlpha=1;g.setLineDash([]);g.fillStyle='#000';g.fillRect(0,0,720,1280);seed=11+i;
 const u=ease((t-t0)/(t1-t0)),[a,b]=s.cam;let z=mix(a[0],b[0],u);const fx=mix(a[1],b[1],u),fy=mix(a[2],b[2],u);if(s.r==23)z*=1+.018*Math.pow(Math.max(0,Math.sin(t*7)),8);
 g.save();g.translate(360,640);g.scale(z,z);const cx=Math.max(360/z,Math.min(720-360/z,fx+54*(z-1))),cy=Math.max(640/z,Math.min(1280-640/z,fy));g.translate(-cx,-cy);s.d();sh(false);g.restore();
 if(i>0&&i<9&&s.r!=23&&t-t0<.65)chalkIn((t-t0)/.65);
 const lg=document.getElementById('logo');rr(24,166,262,58,29,'rgba(40,12,16,.82)');g.save();g.beginPath();g.arc(53,195,25,0,7);g.clip();g.drawImage(lg,28,170,50,50);g.restore();tx('MunafaBhaiJi',174,196,26,'#fff');
 const n=CAP.findIndex((c,k)=>t>=c.s-.05&&t<(CAP[k+1]?CAP[k+1].s-.05:c.e+.3));if(n>=0&&CAP[n].t){const c=CAP[n],parts=c.t.split('|'),L=parts.join('').length;let acc=0,txt=parts[parts.length-1],ps=c.s;
  for(const p of parts){const dur=(c.e-c.s)*p.length/L;if(t<c.s+acc+dur){txt=p;ps=c.s+acc;break}acc+=dur;ps=c.s+acc}
  const w=txt.split(/[{}]/);g.font='800 36px I';const W=w.reduce((q,v)=>q+g.measureText(v).width,0),fit=Math.min(1,540/W),k=.85+.15*pop((t-ps)/.18);
  at(306,989,0,fit*k,()=>{rr(-W/2-22,-35,W+44,70,35,'rgba(15,12,18,.9)');let x=-W/2;g.font='800 36px I';w.forEach((v,j)=>{tx(v,x,1,36,j%2?'#ffd43b':'#fff','I','left');g.font='800 36px I';x+=g.measureText(v).width})})}};
window.shot=t=>{render(t);return c.toDataURL('image/jpeg',.93).slice(23)};
window.ready=Promise.all([document.fonts.load('800 20px I'),document.fonts.load('800 20px X','₹'),document.fonts.load('20px L'),document.getElementById('logo').decode()]);
</script>
