/* Ep 09 "Dosti apni jagah" -- kit2d faces (headFront + moods); body, hands, sets and props drawn here. */
window.EXTRA=window.EXTRA||{};
const INK='#4a2c16';
const R=(x,y,w,h,r,f,st,sw)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}" ${st===0?'':`stroke="${st||INK}" stroke-width="${sw||3}"`}/>`;
const E=(x,y,a,b,f,st,sw)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${st===0?'':`stroke="${st||INK}" stroke-width="${sw||3}"`}/>`;
const P_=(d,f,st,sw,x)=>`<path d="${d}" fill="${f}" ${st===0?'':`stroke="${st||INK}" stroke-width="${sw||3}"`} stroke-linejoin="round" stroke-linecap="round" ${x||''}/>`;
const T=(x,y,s,c,v,w,a)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" font-size="${s}" fill="${c}" style="font-weight:${w||800}">${v}</text>`;
const G=(tr,c)=>`<g transform="${tr}">${c}</g>`;
Object.assign(PRESETS,{
 vik:{glass:'#17130f',skin:'#b47c53',desi:1,mooch:1,hair:{style:'desi',c:'#1c1512'},top:{type:'shirt',c:'#3f8f5a'},bottom:{type:'pants',c:'#3a3f5c'},shoe:'#2b1d17',faceW:.98},
 son:{glass:'#5a3418',skin:'#bd865c',desi:1,hair:{style:'spiky',c:'#241a16'},top:{type:'tee',c:'#e0802a'},bottom:{type:'pants',c:'#34507a'},shoe:'#f0ead8',faceW:.94},
 clk:{skin:'#a8714a',desi:1,hair:{style:'spiky',c:'#3a2a20'},top:{type:'shirt',c:'#6a3a9a'},bottom:{type:'pants',c:'#2a2a3a'},shoe:'#222',faceW:1},
 ree:{skin:'#c08a60',desi:1,hair:{style:'bun',c:'#2a1e18'},bindi:'#c8302e',sindoor:1,jhumka:1,earrings:'#e6b43c',lip:'#a8463c',brow:{w:.8,arch:6},top:{type:'kurta',c:'#cc5a82'},bottom:{type:'pants',c:'#7a3458'},shoe:'#6a4a3a',faceW:.95,bangles:'#c8302e'}
});
const who=(n,mood)=>Object.assign(getChar(n,{mood:mood,turn:0}),{nm:n});
/* A = {u: shot progress 0..1, t: seconds, talk:{vik,son,ree}, blink} set by anim.js */
const U=()=>window.A?window.A.u:1, glide=(a,d)=>{const x=Math.max(0,Math.min(1,(U()-a)/d));return 1-Math.pow(1-x,3);};
/* head: cx,cy = face centre, k = scale */
const specs=c=>[-46,46].map(x=>`<rect x="${x-39}" y="-46" width="78" height="62" rx="24" fill="#ffffff" fill-opacity=".07" stroke="${c}" stroke-width="7"/>`).join('')+`<path d="M-7,-24 Q0,-32 7,-24 M-85,-24 L-110,-30 M85,-24 L110,-30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
function head(P,cx,cy,k,o){o=o||{};if(window.A)o=Object.assign({},o,{talk:window.A.talk[P.nm]||0,blink:window.A.blink});return G(`translate(${cx},${cy}) scale(${k*(P.faceW||1)},${k})`,headFront(P,{blink:o.blink==null?1:o.blink,talk:o.talk||0,brow:o.brow||0,glance:o.gl||0})+(P.glass?specs(P.glass):''));}
/* limb: outline + fill, joints round -> no gaps */
const seg=(pts,w,f)=>{const d='M'+pts.map(p=>p.join(',')).join(' L');return `<path d="${d}" fill="none" stroke="${mix(f,'#2a140a',.55)}" stroke-width="${w+7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;};
/* hand: wrist at 0,0, fingers toward +y before rotation */
function hand(P,x,y,ang,k,mode){const s=P.skin,d=P.skinDD;let g='';
 const f=(x1,y1,x2,y2,w)=>seg([[x1,y1],[x2,y2]],w,s);
 if(mode==='grip'){for(let i=0;i<4;i++)g+=f(-22+i*15,14,-20+i*15,40,13);g+=E(0,10,32,27,s,d)+f(-26,2,-42,30,15);}
 else if(mode==='point'){g+=f(-16,20,-16,34,14)+f(0,22,0,36,14)+f(15,20,15,32,14)+f(-24,10,-30,74,14)+E(0,10,30,26,s,d)+f(24,4,30,28,14);}
 else{for(let i=0;i<4;i++)g+=f(-21+i*14,16,-24+i*16,[52,62,60,46][i],12);g+=E(0,10,30,26,s,d)+f(-26,0,-46,24,14);}
 return G(`translate(${x},${y}) rotate(${ang}) scale(${k})`,g);}
/* side = -1 left edge, +1 right edge */
const holdHand=(n,x,y,side,k)=>{const P=who(n),s=P.skin,d=P.skinDD;let g=E(x+side*30*k,y+42*k,40*k,52*k,s,d);
 for(let i=0;i<4;i++)g+=seg([[x+side*34*k,y+(-34+i*27)*k],[x-side*6*k,y+(-40+i*27)*k]],23*k,s);
 g+=seg([[x+side*34*k,y+80*k],[x-side*16*k,y+70*k],[x-side*44*k,y+44*k]],30*k,s);return g;};
const elbow=(a,b,bend)=>[(a[0]+b[0])/2+bend[0],(a[1]+b[1])/2+bend[1]];
const angTo=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI-90;
/* full standing person. x centre, fy feet, h height. L/R = hand targets; returns {body,hands} so props sit between */
function man(n,o){const P=who(n,o.mood,o.turn),x=o.x,fy=o.fy,h=o.h,u=h/600;
 const hk=.34*u*(o.hs||1),drop=(o.sit?95:0)*u,hy=fy-h+60*u+drop,sh=hy+84*u,hip=fy-250*u+drop,c=P.top.c,sw=58*u,lean=(o.lean||0)*u;
 let g=E(x,fy+4,120*u,20*u,'#00000033',0);
 if(o.sit){g+=R(x-70*u,hip+22*u,150*u,20*u,6,'#8a5a30')+seg([[x-40*u,hip+40*u],[x-55*u,fy]],14*u,'#6a4224')+seg([[x+55*u,hip+40*u],[x+68*u,fy]],14*u,'#6a4224');for(const s of [1,-1]){const kx=x-100*u+s*22*u,ky=hip+18*u+s*6*u;g+=seg([[x+s*26*u,hip],[kx,ky],[kx-4*u,fy-22*u]],34*u,P.bottom.c)+P_(`M${kx-48*u},${fy} q0,${-34*u} ${30*u},${-34*u} q${34*u},0 ${36*u},${34*u}Z`,P.shoe);}}
 else for(const s of [-1,1]){const st=(o.walk?s*26:0)*u;g+=seg([[x+s*26*u,hip],[x+s*30*u+st*.5,fy-128*u],[x+s*34*u+st,fy-24*u]],34*u,P.bottom.c)+P_(`M${x+s*34*u+st-28*u},${fy} q0,${-34*u} ${30*u},${-34*u} q${34*u},0 ${36*u},${34*u}Z`,P.shoe);}
 g+=R(x-18*u+lean,hy+30*u,36*u,66*u,14*u,P.skinD,0);
 const bot=n==='ree'?hip+95*u:hip+26*u,bw=n==='ree'?64*u:44*u;
 g+=P_(`M${x-sw+lean},${sh+16*u} Q${x-sw+10*u+lean},${sh-8*u} ${x-28*u+lean},${sh-14*u} Q${x+lean},${sh+10*u} ${x+28*u+lean},${sh-14*u} Q${x+sw-10*u+lean},${sh-8*u} ${x+sw+lean},${sh+16*u} L${x+bw},${bot} Q${x},${bot+14*u} ${x-bw},${bot}Z`,c);
 if(n!=='son'){g+=P_(`M${x+lean},${sh+4*u} L${x},${bot-20*u}`,'none',P.top.d,3);for(let i=0;i<4;i++)g+=E(x+8*u,sh+(38+i*44)*u,4*u,4*u,'#f0e2c0',0);}
 else g+=P_(`M${x-34*u},${sh-8*u} Q${x},${sh+44*u} ${x+34*u},${sh-8*u}`,'none',P.top.d,10*u)+T(x,sh+110*u,44*u,'#fff0c8','★',900);
 if(n==='ree')g+=P_(`M${x-48*u},${sh} Q${x-10*u},${sh+80*u} ${x+46*u},${hip} L${x+58*u},${hip+40*u} Q${x-30*u},${sh+110*u} ${x-56*u},${sh+22*u}Z`,'#f2c14e');
 let hands='';
 const arm=(s,t,mode)=>{const a=[x+s*(sw-14*u)+lean,sh+30*u],b=t||[x+s*82*u,hip+10*u];const m=elbow(a,b,t?[s*26*u,38*u]:[s*10*u,0]);
  const sleeve=n==='vik'||n==='ree'||n==='clk';
  g+=seg([a,m,b],24*u,P.skin)+seg(sleeve?[a,m,[(m[0]+b[0])/2,(m[1]+b[1])/2]]:[a,[(a[0]+m[0])/2,(a[1]+m[1])/2]],30*u,c);
  if(n==='ree')g+=E(b[0]*.86+m[0]*.14,b[1]*.86+m[1]*.14,20*u,9*u,'none','#c8302e',6*u);
  hands+=hand(P,b[0],b[1],angTo(m,b),.62*u,mode||(t?'grip':'open'));};
 arm(-1,o.L,o.Lm);arm(1,o.R,o.Rm);
 g+=head(P,x+lean,hy,hk,o);
 return {body:g,hands};}
/* big bust for close-ups */
function bust(n,o){const P=who(n,o.mood,o.turn),x=o.x,y=o.y,k=o.k,c=P.top.c;
 let g=R(x-34*k,y+100*k,68*k,120*k,30*k,P.skinD,0);
 g+=P_(`M${x-180*k},1290 L${x-172*k},${y+330*k} Q${x-156*k},${y+200*k} ${x-60*k},${y+180*k} Q${x},${y+232*k} ${x+60*k},${y+180*k} Q${x+156*k},${y+200*k} ${x+172*k},${y+330*k} L${x+180*k},1290Z`,c);
 if(n==='vik')g+=P_(`M${x-66*k},${y+180*k} L${x-8*k},${y+252*k} L${x-70*k},${y+276*k}Z`,mix(c,'#fff',.2))+P_(`M${x+66*k},${y+180*k} L${x+8*k},${y+252*k} L${x+70*k},${y+276*k}Z`,mix(c,'#fff',.2))+P_(`M${x},${y+252*k} V1290`,'none',mix(c,'#000',.3),4);
 if(n==='son')g+=P_(`M${x-62*k},${y+182*k} Q${x},${y+270*k} ${x+62*k},${y+182*k}`,'none',mix(c,'#000',.3),16*k);
 return g+head(P,x,y,k,o);}
/* forearm coming from a frame edge to a wrist point */
function forearm(n,from,to,k,mode,ang){const P=who(n);const c=P.top.c,m=[from[0]*.45+to[0]*.55,from[1]*.45+to[1]*.55];
 return {arm:seg([m,to],42*k,P.skin)+seg([from,m],64*k,c),hand:hand(P,to[0],to[1],ang==null?angTo(from,to):ang,1.35*k,mode||'grip')};}
function shArm(n,sh,el,wr,mode,k){const P=who(n),c=P.top.c,mid=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
 const sleeve=n==='son'?[sh,mid(sh,el,.6)]:[sh,el,mid(el,wr,.55)];
 return {arm:seg([sh,el,wr],40*k,P.skin)+seg(sleeve,60*k,c),hand:hand(P,wr[0],wr[1],angTo(el,wr),1.3*k,mode||'grip')};}
/* ---------- props ---------- */
const note=(x,y,r,s,band)=>G(`translate(${x},${y}) rotate(${r||0}) scale(${s||1})`,[0,1,2].map(i=>R(-86+i*5,-44-i*9,172,88,8,'#a9d98a','#3d6a30')).join('')+E(10,-18,28,28,'#d9efc0','#3d6a30')+T(10,-6,34,'#2f5a24','₹')+(band?R(-60,-62,32,88,3,'#f4d57a'):''));
const slip=(x,y,r,s,signed)=>G(`translate(${x},${y}) rotate(${r||0}) scale(${s||1})`,R(-112,-138,224,276,6,'#00000030',0)+R(-118,-146,224,276,6,'#fff8e0')+[0,1,2,3,4].map(i=>P_(`M-100,${-70+i*40} H88`,'none','#a9c4e0',2)).join('')+T(-6,-104,34,'#a31d2a','उधार पर्ची')+T(-6,-42,30,'#1f2a3a','हर महीने की 1 तारीख़')+T(-6,12,52,'#1f2a3a','₹2,000')+T(-6,52,26,'#1f2a3a','कुल बाकी ₹8,000')+P_('M-90,96 H82','none',INK,3)+T(-60,120,20,'#7a5a3a','दस्तख़त')+(signed?P_('M-30,86 q14,-34 22,-6 t24,-8 q10,-20 16,6 t36,-10','none','#2140b0',5):''));
function phoneF(x,y,w,h,inner,r){return G(`translate(${x},${y}) rotate(${r||0})`,R(-w/2,-h/2,w,h,w*.11,'#1b1b24','#555a66',5)+R(-w/2+w*.05,-h/2+w*.07,w*.9,h-w*.14,w*.06,'#eef4fa',0)+inner+R(-w*.12,-h/2+w*.025,w*.24,w*.035,4,'#555a66',0));}
const chaiGlass=(x,y,s)=>G(`translate(${x},${y}) scale(${s||1})`,P_('M-24,-62 L24,-62 L18,0 L-18,0Z','#dff0f455')+P_('M-21,-44 L21,-44 L17,-3 L-17,-3Z','#b5763c',0)+E(0,-62,24,6,'#ffffff66')+P_('M-8,-76 q-12,-16 0,-30 q12,-14 0,-28 M10,-74 q-10,-14 0,-26','none','#ffffffcc',5));
const machine=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,R(-130,40,260,26,5,'#a8743e')+P_('M-105,40 V-72 Q-105,-96 -80,-96 H62 Q104,-96 104,-54 V40 H52 V-42 H-60 V40Z','#2b2b36')+P_('M-70,-78 H50','none','#e6b43c',7)+T(-4,-56,22,'#e6b43c','सिलाई')+E(112,-52,30,30,'#3a3a48')+E(112,-52,10,10,'#aaa')+P_('M-84,-42 V18','none','#c9d0d8',7)+E(-84,28,10,5,'#c9d0d8')+P_('M-40,-96 v-30','none','#888',5)+R(-52,-150,24,34,5,'#d8403a')+R(-124,32,120,10,3,'#e8708a'));
const cal=(x,y,d,s,ring)=>G(`translate(${x},${y}) scale(${s||1})`,R(-55,-62,110,124,8,'#fffdf4')+R(-55,-62,110,34,8,'#c8402e')+T(0,-38,20,'#fff','तारीख़')+T(0,38,62,'#1f2a3a',d)+(ring?E(0,16,38,36,'none','#c8302e',6):''));
const bubble=(x,y,t,tx,c,s)=>{const sz=s||34,w=t.length*sz*.52+56;return R(x-w/2,y-sz,w,sz*2,sz,c||'#fffdf4')+P_(`M${x+tx-16},${y+sz-3} L${x+tx+8},${y+sz+34} L${x+tx+18},${y+sz-3}`,c||'#fffdf4')+T(x,y+sz*.35,sz,'#1f2a3a',t);};
/* ---------- sets ---------- */
function shelves(x0,x1,ys,few){let g='';const C=['#d8403a','#e0902a','#d8b02a','#5a8a3a','#3a78c0','#8a4a8a'];
 ys.forEach((y,j)=>{let x=x0+10,i=j*2;while(x<x1-60){const kind=(i+j)%3,c=C[(i*5+j)%6];
   if(!(few&&i%3===0)){if(kind===0){g+=R(x,y-78,50,78,10,'#dfeef0')+R(x+5,y-52,40,47,6,c,0)+R(x+7,y-92,36,16,4,'#9aa0a8');}
    else if(kind===1){g+=R(x,y-68,44,68,4,c)+R(x+6,y-52,32,24,3,'#fff6e0',0);}
    else{g+=R(x,y-36,54,36,6,'#c9d0d8')+R(x+2,y-70,50,34,6,c)+E(x+27,y-53,11,8,'#fff6e0',0);}}
   x+=62;i++;}
  g+=R(x0,y,x1-x0,15,3,'#8a5a30');});return g;}
function shopBg(o){o=o||{};let g=R(0,0,720,1280,0,'#e8cf9c',0);
 for(let x=0;x<720;x+=48)g+=P_(`M${x},0 V860`,'none','#e0c28a',8);
 g+=shelves(52,o.sx||668,[420,520,620],o.few);
 g+=R(52,210,(o.sx||668)-52,54,8,'#7a2438')+T((52+(o.sx||668))/2,248,32,'#ffe9b0','विकास किराना स्टोर');
 for(let i=0;i<5;i++){const x=80+i*46;g+=P_(`M${x},264 v14`,'none',INK,2)+[0,1,2].map(k=>R(x-17,276+k*22,34,27,5,['#e0902a','#3a78c0','#d8403a'][(i+k)%3])).join('');}
 g+=R(0,640,720,230,0,'#b78a58',0)+[80,270,460].map(x=>P_(`M${x},870 q-10,-120 40,-150 h60 q50,30 40,150Z`,'#d9c08a')+E(x+70,722,42,14,'#e8d8a8')+T(x+70,810,24,'#7a5a30',['आटा','चावल','दाल'][(x-80)/190])).join('');
 g+=R(0,860,720,420,0,'#8a6344',0);for(let x=-400;x<1100;x+=110)g+=P_(`M${360+(x-360)*.45},860 L${x},1280`,'none','#75523a',3);[900,975,1090].forEach(y=>g+=P_(`M0,${y} H720`,'none','#75523a',3));
 g+=P_('M360,0 V150','none',INK,3)+E(360,120,0,0,'none',0)+`<circle cx="620" cy="250" r="110" fill="url(#glow)" opacity=".55"/>`+E(620,252,17,22,'#fff6c8')+P_('M620,150 V232','none',INK,3);
 return g;}
/* counter seen from the side: street on the right */
function streetPart(x,night){let g=R(x,0,720-x,1280,0,night?'#2c3566':'#bfe0f4',0);
 g+=night?E(640,220,32,32,'#f4f0d0')+E(628,208,28,28,'#2c3566',0):`<circle cx="635" cy="225" r="95" fill="url(#sunG)"/>`+E(635,225,32,32,'#ffd23a','#d89a1a');
 g+=R(x,330,720-x,530,0,night?'#4a4670':'#d9a98a');
 for(let j=0;j<2;j++)g+=R(x+20+j*105,380,70,90,6,night?'#f4d57a':'#5a7a9a')+P_(`M${x+55+j*105},380 v90`,'none',INK,3);
 g+=R(x+12,520,720-x-12,44,6,'#2f6a6a')+T(x+(720-x)/2,551,24,'#fff0c8','चाय • पान')+R(x+28,574,720-x-28,286,0,night?'#3a3658':'#8a9aa0');
 for(let y=596;y<850;y+=24)g+=P_(`M${x+28},${y} H720`,'none','#6a7a80',3);
 g+=R(x,860,720-x,420,0,night?'#3c3a50':'#9a9aa2',0);for(let y=890;y<1280;y+=64)g+=P_(`M${x},${y} H720`,'none','#86868e',3);
 g+=P_(`M${x+8},300 Q560,350 720,285`,'none','#333',3);return g;}
function counter(x,top,w,o){o=o||{};let g=R(x,top,w,880-top,6,'#9a6434')+R(x+10,top+40,w-20,860-top-60,4,'#b07a44')+R(x-18,top-22,w+36,30,8,'#6a4224');
 g+=R(x+16,top+52,w-32,66,5,'#8a5a30')+E(x+w/2,top+85,11,11,'#e6b43c')+T(x+w/2,top+148,20,'#ffe9b0','गल्ला');return g;}
function frontPosts(){return P_('M520,44 H690 L712,150 H500Z','#c8483a')+[0,1,2,3].map(i=>P_(`M${520+i*44},44 L${500+i*54},150 h27 L${542+i*44},44Z`,'#f4efe0',0)).join('');}
const naksha=(o)=>shopBg(Object.assign({sx:430},o))+streetPart(470,o&&o.night)+R(462,150,18,720,4,'#6a4224');
/* sepia + torn-calendar flashback dressing */
const FLASH=c=>`<filter id="sep"><feColorMatrix type="matrix" values=".45 .55 .15 0 .03  .35 .55 .12 0 .02  .25 .42 .12 0 0  0 0 0 1 0"/></filter><g filter="url(#sep)">${c}</g>`+R(56,56,608,1168,34,'none','#7a5230',14)+[[470,160,-14],[560,230,12],[505,300,-6]].map(([x,y,r])=>G(`translate(${x},${y}) rotate(${r}) scale(.55)`,R(-55,-62,110,124,8,'#fffdf4')+R(-55,-62,110,34,8,'#c8402e')+T(0,30,40,'#555','•••'))).join('')+'';
const sonuSelfie=(cx,by,s)=>{const m=man('son',{x:0,fy:0,h:600,mood:'warm',talk:.5,R:[118,-400],L:[-90,-270]});return G(`translate(${cx},${by}) scale(${s})`,m.body+phoneF(150,-438,70,130,R(-26,-52,52,100,8,'#8fd0ff',0),8)+m.hands);};
/* ---------- shots ---------- */
E4MOOD.chup={brow:-3,lid:.3,mouth:'flat'};
const S={};
const hall=()=>{let g=R(0,0,720,1280,0,'#f3ddb0',0);
 for(let x=40;x<720;x+=64)g+=P_(`M${x},0 V870`,'none','#ead09c',10);
 for(let j=-1;j<2;j++){const y=420+j*125;g+=R(70,y,330,14,3,'#8a5a30');for(let i=0;i<5;i++){const x=88+i*62,c=['#d8403a','#e0902a','#5a8a3a','#3a78c0','#8a4a8a'][(i+j*2+5)%5];g+=R(x,y-78,44,78,9,'#dfeef0')+R(x+5,y-52,34,46,5,c,0)+R(x+6,y-92,32,15,4,'#9aa0a8');}}
 g+=cal(440,400,'1',.7,0)+P_('M620,0 V190','none',INK,3)+`<circle cx="620" cy="208" r="90" fill="url(#glow)" opacity=".55"/>`+E(620,208,17,22,'#fff6c8');
 g+=R(0,870,720,410,0,'#c9a06c',0)+P_('M0,940 H720 M0,1050 H720','none','#b48a58',3);return g;};
const near=c=>`<g transform="translate(360,540) scale(1.17) translate(-360,-540)">${c}</g>`;
const desk=()=>R(55,640,350,250,8,'#a86c38')+R(75,685,310,180,5,'#b98048')+R(40,615,382,32,8,'#6a4224')+T(230,782,32,'#ffe9b0','गल्ला');
S[1]=()=>{let g=R(0,0,720,1280,0,'#8a5a30',0);for(let y=60;y<1280;y+=120)g+=P_(`M0,${y} C200,${y+30} 500,${y-30} 720,${y+10}`,'none','#7a4c26',6);
 /* khata */ g+=G('translate(360,848) rotate(-3)',R(-270,-85,540,230,10,'#fff6e0')+P_('M0,-85 V145','none','#c9b48e',4)+T(-132,-30,30,'#1f2a3a','खाता')+T(-135,30,34,'#b3202c','सोनू')+T(135,30,46,'#b3202c','₹8,000')+P_('M-240,55 H240','none','#a9c4e0',3)+T(135,100,26,'#1f2a3a','6 महीने से बाकी'));
 let scr=R(-187,-262,374,56,0,'#1f6a58',0)+E(-152,-234,20,20,'#f4d57a',0)+T(-118,-224,28,'#fff','सोनू • status',800,'start')+R(-170,-275,340,6,3,'#fff',0);
 scr+=R(-187,-206,374,460,0,'#d8c8f0',0)+[0,1,2].map(i=>R(-170+i*118,-170,100,140,8,'#fff')+R(-155+i*118,-155,70,100,10,'#3a3a52')).join('')+R(-150,-200+2,300,0,0,'none',0);
 scr+=sonuSelfie(-25,270,.62)+R(-160,168,320,66,33,'#ffe25a')+T(0,213,36,'#1f2a3a','नया फ़ोन • ₹18,000');
 const r=forearm('ree',[705,800],[600,640],1,'grip');
 g+=G(`translate(${(1-glide(0,.35))*420},0)`,r.arm+phoneF(360,480,420,590,G('translate(0,8)',scr))+holdHand('ree',570,600,1,1)+E(622,700,34,13,'none','#c8302e',9));return g;};
S[2]=()=>{let g=shopBg();g+=bust('vik',{x:400,y:410,k:1.22,mood:'shock'});
 const r=forearm('ree',[30,945],[215,855],.95);
 g+=r.arm+R(195,660,200,330,30,'#2d2d3a',null,5)+E(240,708,21,21,'#111')+E(240,708,9,9,'#4a6a9a',0)+holdHand('ree',205,810,-1,.95);
 return g+P_('M175,300 l-44,-30 M168,380 l-54,-4 M625,300 l40,-30 M632,380 l48,-4','none','#fff6e0',9);};
S[3]=()=>{let g=naksha();const v=man('vik',{x:165,fy:905,h:640,mood:'chup',gl:8}),r=man('ree',{x:385,fy:910,h:610,mood:'stern',gl:-8,talk:.6,L:[290,560]});
 g+=v.body+r.body+phoneF(275,505,96,166,R(-42,-72,84,142,0,'#d8c8f0',0)+sonuSelfie(-6,70,.22),-8)+v.hands+r.hands+counter(500,620,100)+frontPosts();return g;};
S[4]=()=>{let g=naksha({few:1});const v=man('vik',{x:215,fy:905,h:630,mood:'warm',turn:.5,gl:8,R:[405,555]}),s=man('son',{x:530,fy:915,h:620,mood:'warm',turn:-.5,gl:-8,L:[485,565]});
 g+=v.body+s.body+counter(400,650,90)+note(330+115*glide(.25,.4),545,-6,.85,1)+v.hands+s.hands;return FLASH(g);};
S[5]=()=>{let g=R(0,0,720,1280,0,'#d9b98a',0)+shelves(52,668,[260,390],1)+R(0,700,720,580,0,'#8a5a30',0)+R(0,690,720,26,4,'#6a4224');
 const l=forearm('vik',[-30,640],[190,610],1.15,'grip',-95),r=forearm('son',[750,660],[530,625],1.15,'grip',95);
 g+=l.arm+r.arm+note(360,585,-4,1.75,1)+l.hand+r.hand+R(270,740,180,72,36,'#fff6e0')+T(360,790,42,'#2f5a24','₹8,000');
 g=FLASH(g)+R(320,139,240,55,28,'#fff6e0')+T(440,176,27,'#7a2a2a','6 महीने पहले');return g;};
S[6]=()=>{let g=R(0,0,720,1280,0,'#d9a98a',0);for(let y=60;y<860;y+=44)for(let x=(y%88?0:-40);x<720;x+=80)g+=R(x+2,y+2,76,40,3,'none','#c4906e',2);
 g+=R(245,170,420,82,10,'#2a3a6a')+T(455,222,36,'#ffe9b0','सिलाई मशीन घर');
 g+=P_('M235,262 H675 L690,320 H220Z','#3a78c0')+R(255,320,400,480,8,'#5a3a22')+R(272,337,366,446,0,'#cfeaf4',0)+R(272,690,366,20,0,'#8a5a30')+machine(440,625,1.15)+machine(560,450,.55)+R(285,370,150,120,6,'#f6c2d2')+P_('M300,370 v120 M330,370 v120 M360,370 v120 M390,370 v120','none','#d86a8a',8);
 g+=R(362,725,180,56,10,'#ffe25a')+T(452,766,40,'#1f2a3a','₹8,000')+P_('M300,340 L380,780 M340,340 L420,780','none','#ffffff66',14);
 g+=R(0,860,720,420,0,'#9a9aa2',0)+P_('M0,900 H720 M0,990 H720 M0,1110 H720','none','#86868e',3)+E(130,820,54,56,'#4a8a3a')+R(92,840,78,80,10,'#a84a2a');
 const r=man('ree',{x:150,fy:930,h:620,mood:'chup',turn:.75,tilt:5,gl:10,R:[262,560],Rm:'open'});g+=r.body+r.hands;return g;};
S[7]=()=>{let g=shopBg({sx:668});g+=bust('vik',{x:220,y:430,k:.82,mood:'shy',gl:4})+bust('ree',{x:500,y:470,k:.74,mood:'worry',gl:-9,talk:.7});
 const h=forearm('vik',[60,1000],[300,860],.8);g+=h.arm+phoneF(315,815,100,170,R(-42,-72,84,142,0,'#8a9ab0',0),20)+holdHand('vik',355,815,1,.6);return g;};
S[8]=()=>{let g=streetPart(0);const s=man('son',{x:410+(1-glide(0,.45))*330,fy:1010-Math.abs(Math.sin(U()*18))*(U()<.45?14:0),h:760,mood:'warm',talk:.8,gl:-7,L:[250,665],Lm:'open'});
 g+=s.body+s.hands+R(0,760,720,30,6,'#6a4224')+R(0,788,720,492,0,'#9a6434')+R(40,830,640,300,8,'#b07a44');
 g+=P_('M-20,1280 V660 Q0,590 90,575 Q210,590 230,700 L260,1280Z','#3f8f5a')+R(75,500,58,100,20,'#b47c53',0)+E(105,450,82,100,'#1c1512')+E(186,462,14,26,'#b47c53')+P_('M186,440 L215,436','none','#17130f',8)+P_('M50,390 q55,-35 115,8','none','#4a3a30',6);return g;};
S[9]=()=>{let g=shopBg();g+=bust('ree',{x:500,y:300,k:.78,mood:'worry',turn:-.35,gl:-9});
 g+=R(30,560,660,720,14,'#9a6434')+R(8,540,704,44,10,'#6a4224')+R(90,640,540,250,10,'#4a2c16')+[0,1,2].map(i=>R(105+i*172,655,158,200,8,'#7a5030')).join('');
 g+=note(195,740,86,1)+note(362,745,94,1,1)+[0,1,2,3,4,5].map(i=>E(520+(i%3)*34,720+Math.floor(i/3)*60,26,26,'#e6c36a')).join('');
 const h=forearm('vik',[-20,440],[120+135*glide(.1,.7),560+130*glide(.1,.7)],1.05,'open',-55);g+=R(70,880,580,90,10,'#b07a44')+E(360,925,16,16,'#e6b43c')+h.arm+h.hand;return g;};
S[10]=()=>{let g=hall();const v=man('vik',{x:215,fy:915,h:640,mood:'stern',gl:8,R:[250+110*glide(.15,.35),590],L:[150,610]}),s=man('son',{x:525,fy:925,h:640,mood:'shock',gl:-8});
 g+=v.body+desk()+slip(262+110*glide(.15,.35),535,6,.55)+v.hands+s.body+s.hands+P_('M300,665 l-30,18 M355,675 v26 M410,665 l30,18','none','#fff6e0',9);return near(g);};
S[11]=()=>{let g=R(0,0,720,1280,0,'#8a5a30',0);for(let y=40;y<1280;y+=110)g+=P_(`M0,${y} C220,${y-30} 480,${y+30} 720,${y}`,'none','#7a4c26',6);
 g+=chaiGlass(610,300,1.3)+note(110,200,-18,.8)+slip(355,530,-3,1.9);
 const h=forearm('vik',[-30,1060],[150,890],1,'point',-128);g+=h.arm+h.hand+G('translate(600,760) rotate(38)',R(-14,-130,28,260,10,'#2140b0')+P_('M-14,130 L0,170 L14,130Z','#d9d0c0'));return g;};
S[12]=()=>{let g=streetPart(0)+R(0,330,190,530,0,'#d9a98a')+R(40,380,90,110,8,'#5a7a9a');
 g+=bust('son',{x:420,y:420,k:1,mood:'warm',talk:1,gl:-8});g+=R(0,890,720,30,6,'#6a4224')+R(0,918,720,362,0,'#9a6434');
 const h=shArm('son',[545,700],[560,925],[350,835],'open',1);g+=slip(215,790,-12,.62)+h.arm+h.hand+P_('M190,640 q-50,-6 -96,24 m0,0 l12,-34 m-12,34 l36,6','none','#7a2a2a',10);return g;};
S[13]=()=>{let g=shopBg();g+=bust('vik',{x:320,y:400,k:1.25,mood:'stern',turn:.4,gl:9,talk:.45});
 const h=shArm('vik',[492,745],[640,945],[490,868],'grip',1.15);g+=h.arm+slip(520,705,9,.9)+h.hand;return g;};
S[14]=()=>{let g=streetPart(0)+R(0,330,330,530,0,'#d9a98a')+R(40,380,90,110,8,'#5a7a9a')+R(190,380,90,110,8,'#5a7a9a');
 g+=bust('son',{x:400,y:400,k:1.25,mood:'chup',turn:-.4,gl:-7,tilt:-4});
 const h=shArm('son',[228,745],[95,955],[232,868],'grip',1.15);g+=h.arm+slip(200,705,-9,.9)+h.hand;return g;};
S[15]=()=>{let g=R(0,0,720,1280,0,'#8a5a30',0);for(let y=40;y<1280;y+=110)g+=P_(`M0,${y} C220,${y+30} 480,${y-30} 720,${y}`,'none','#7a4c26',6);
 g+=slip(330,540,-4,1.9,1);const h=forearm('son',[760,1110],[560,900],1.05,'grip',135);
 g+=h.arm+G('translate(486,820) rotate(-42)',R(-15,-150,30,240,10,'#2140b0')+R(-15,60,30,40,4,'#c9d0d8')+P_('M-15,100 L0,142 L15,100Z','#d9d0c0'))+h.hand;
 const v=forearm('vik',[-40,950],[90,780],.9,'open',-105);return g+v.arm+v.hand;};
S[16]=()=>{let g=R(0,0,720,1280,0,'#a9c8c0',0);for(let x=30;x<720;x+=60)g+=P_(`M${x},0 V800`,'none','#9fbfb6',10);
 g+=R(70,190,210,240,8,'#7a4a28')+R(86,206,178,208,2,'#bfe0f4',0)+P_('M175,206 V414 M86,310 H264','none','#7a4a28',8)+P_('M60,180 q60,100 20,280 l-30,0Z M290,180 q-60,100 -20,280 l30,0Z','#c8683a')+cal(560,300,'1',1.15,1)+R(330,220,120,160,6,'#2a2f48')+T(390,310,30,'#ffd23a','HERO');
 g+=R(0,800,720,480,0,'#8a5a44',0)+E(360,1000,330,110,'#7a3a4a')+R(80,520,560,300,60,'#5a6ab0')+R(40,640,110,230,40,'#4a5a9a')+R(570,640,110,230,40,'#4a5a9a')+R(120,710,480,110,30,'#6a7ac4')+R(120,800,480,90,20,'#4a5a9a')+R(130,560,140,150,30,'#e8b830');
 const P=who('son','warm',.15);g+=seg([[340,760],[470,790],[505,900]],42,P.bottom.c)+seg([[300,780],[240,830],[300,915]],42,P.bottom.c)+P_('M270,935 q0,-36 34,-36 q38,0 42,36Z',P.shoe)+P_('M480,925 q0,-36 34,-36 q38,0 42,36Z',P.shoe);
 g+=P_('M284,560 Q342,525 402,560 L400,770 Q345,790 288,770Z',P.top.c)+R(318,505,48,60,14,P.skinD,0)+head(P,342,450,.62,{tilt:-8,gl:3});
 g+=seg([[298,590],[246,690],[340,672]],24,P.skin)+seg([[298,590],[258,650]],32,P.top.c)+seg([[388,590],[446,690],[396,668]],24,P.skin)+seg([[388,590],[434,650]],32,P.top.c)+phoneF(368,648,70,118,R(-30,-50,60,96,4,'#8fd0ff',0),-6)+hand(P,338,668,-112,.8,'grip')+hand(P,398,668,112,.8,'grip');
 g+=E(590,880,60,18,'#e8e0d0')+[0,1,2,3].map(i=>E(565+i*17,870-(i%2)*9,13,8,'#f2c14e')).join('');return g;};
S[17]=()=>{let g=shopBg();g+=R(0,0,720,1280,0,'#3a2414',0).replace('/>',' opacity=".35"/>');
 let scr=R(-200,-318,400,64,0,'#1f6a58',0)+E(-164,-286,22,22,'#e0802a',0)+T(-126,-275,32,'#fff','सोनू',800,'start')+R(-200,-254,400,574,0,'#efe6d8',0);
 scr+=R(-184,-236,320,66,18,'#fff',0)+T(-24,-193,26,'#1f2a3a','यार, इस बार रहने दे ना?',700);
 scr+=U()>.3?G(`translate(0,${(1-glide(.3,.2))*260})`,R(-60,-148,244,306,18,'#dcf8c6',0)+slip(62,0,0,.92,1)+T(170,150,22,'#2a8ad0','✓✓')):'';
 scr+=R(-184,250,316,56,28,'#fff',0)+E(166,278,30,30,'#1f8a6a',0)+P_('M154,266 L182,278 L154,290 L160,278Z','#fff',0);
 const l=forearm('vik',[30,1150],[120,800],1),r=forearm('vik',[700,1100],[600,800],1);l.hand=holdHand('vik',140,740,-1,1.1);r.hand=holdHand('vik',580,740,1,1.1);
 g+=l.arm+r.arm+phoneF(360,545,440,680,G('translate(0,-2)',scr))+l.hand+r.hand;return g;};
S[18]=()=>{let g=R(0,0,720,1280,0,'#d8c8f0',0)+R(50,165,620,86,12,'#6a3a9a')+T(360,221,42,'#fff','मोबाइल पॉइंट');
 for(let j=0;j<2;j++){g+=R(70,385+j*130,380,14,3,'#8a6aa8');for(let i=0;i<5;i++)g+=R(88+i*74,285+j*130,46,100,10,'#2a2f48')+R(94+i*74,295+j*130,34,74,4,['#8fd0ff','#ffd23a','#f6a2c0'][(i+j)%3],0);}
 g+=R(290,285,170,190,12,'#ffe25a')+T(375,345,44,'#b3202c','EMI')+T(375,393,28,'#1f2a3a','सिर्फ़')+T(375,441,40,'#1f2a3a','₹1,500')+R(0,870,720,410,0,'#b0a0c0',0)+P_('M0,940 H720 M0,1050 H720','none','#9a8aac',3);
 const s=man('son',{x:165,fy:925,h:640,mood:'warm',talk:.6,turn:.5,gl:8,R:[330,570],L:[75,560],Lm:'grip'}),k=man('clk',{x:570,fy:905,h:600,mood:'warm',turn:-.5,gl:-8,L:[425,578]});
 const clerk=k.body.split('#3f8f5a').join('#6a3a9a');
 g+=clerk+R(360,640,330,250,8,'#7a5a9a')+R(342,618,366,32,8,'#4a2a6a')+T(525,760,30,'#fff','EMI काउंटर')+k.hands+s.body+phoneF(75,520,66,118,R(-28,-50,56,96,4,'#8fd0ff',0),-10)+note(378,560,-4,.72)+s.hands;
 g+=slip(445,915,-64,.36,1)+E(445,940,80,12,'#00000022',0);return g;};
S[19]=()=>{const half=(y0,night,time,amt,mood)=>{let g=R(44,y0,632,426,0,night?'#4a4668':'#f0dcae',0)+R(84,y0+40,160,170,8,'#7a4a28')+R(96,y0+52,136,146,0,night?'#1c2450':'#bfe0f4',0)+(night?E(196,y0+92,24,24,'#f4f0d0',0)+E(186,y0+84,20,20,'#1c2450',0)+[0,1,2,3].map(i=>E(116+i*30,y0+140+(i%2)*24,3,3,'#fff',0)).join(''):E(192,y0+94,28,28,'#ffd23a',0))+P_(`M164,${y0+52} v146`,'none','#7a4a28',6);
   g+=bust('vik',{x:215,y:y0+270,k:.62,mood:mood,turn:.4,gl:8}).replace(/1290/g,String(y0+426));
   g+=phoneF(490,y0+215,230,360,R(-100,-166,200,336,14,night?'#dfe6f4':'#fff',0)+E(0,-88,40,40,'#2f9a5a',0)+P_('M-18,-88 l13,14 l26,-30','none','#fff',10)+T(0,4,50,'#2f7a44','+'+amt)+T(0,52,26,'#1f2a3a','सोनू से मिले')+T(0,116,30,'#7a6a5a',time),night?3:-3)+P(440,y0);return g;};
 const P=()=>'';const nhand=(y0)=>{const h=forearm('vik',[690,y0+470],[585,y0+405],.62,'grip',125);return h.arm+h.hand;};
 return R(0,0,720,1280,0,'#2b1d14',0)+half(44,0,'दिन, 11:00','₹1,000','flat')+nhand(30)+(U()>.5?G(`translate(${(1-glide(.5,.15))*720},0)`,half(482,1,'रात, 9:40','₹1,000','warm')+nhand(466)):R(44,482,632,426,0,'#2c2a48',0)+E(360,640,46,46,'#f4f0d0',0)+E(342,624,40,40,'#2c2a48',0)+T(360,770,44,'#f4f0d0','रात को…'))+R(44,464,632,24,0,'#efe4cf',0);};
S[20]=()=>{let g=R(0,0,720,1280,0,'#f0d0b8',0);for(let y=80;y<800;y+=90)for(let x=60+(y%180?45:0);x<720;x+=90)g+=E(x,y,7,7,'#e4b89c',0);
 g+=R(60,190,290,230,10,'#fffdf4')+R(60,190,290,52,10,'#c8402e')+T(205,227,28,'#fff','हर महीने की 1 तारीख़');
 for(let i=0;i<4;i++){const x=98+i*72;g+=R(x-30,270,60,120,8,i?'#fff6e0':'#d9efc0')+T(x,320,36,'#1f2a3a','1')+(i?'':P_(`M${x-18},358 l13,15 l24,-30`,'none','#2f9a5a',9));}
 g+=R(400,185,250,240,10,'#cfeaf4')+machine(525,330,.82)+T(525,412,26,'#1f2a3a','₹8,000');
 const P=who('ree','warm',.25);const r=man('ree',{x:235,fy:990,h:590,mood:'warm',turn:.35,talk:.6,gl:7,L:[330,700],R:[425,610]});
 g+=R(0,880,720,400,0,'#9a6a44',0)+r.body+R(300,720,370,40,8,'#7a4a28')+R(325,760,28,190,4,'#6a4224')+R(618,760,28,190,4,'#6a4224');
 g+=R(385,620,170,104,18,'#c9d0d8')+E(470,624,85,17,'#8a9098')+T(470,692,30,'#3a3f5c','मशीन')+note(450,470+100*glide(.3,.25),78,.62)+E(610,694,58,16,'#c9d0d8')+R(552,694,116,28,8,'#b8bec6')+r.hands;return g;};
S[21]=()=>{let g=hall();const re=man('ree',{x:135,fy:890,h:570,mood:'warm',gl:7}),v=man('vik',{x:280,fy:915,h:640,mood:'warm',gl:8,R:[345,575]}),s=man('son',{x:525,fy:925,h:630,mood:'warm',gl:-8,L:[437,575]});
 g+=re.body+re.hands+v.body+desk()+slip(292,735,-3,.54,1)+chaiGlass(346,603,.9)+v.hands+s.body+chaiGlass(436,603,.9)+s.hands;return near(g);};
/* 22: childhood friends memory */
S[22]=()=>{let g=R(0,0,720,1280,0,'#d9c29a',0)+R(90,230,540,690,18,'#fff6e0',INK,8)+R(122,262,476,560,6,'#bfe0f4',0)+E(520,340,40,40,'#ffd23a',0)+R(122,690,476,132,0,'#8ab060',0);
 const hop=Math.abs(Math.sin(U()*9))*14,a=man('vik',{x:275,fy:800-hop,h:430,hs:1.35,mood:'warm',talk:.5,gl:7,R:[372,590]}),b=man('son',{x:450,fy:800-hop,h:430,hs:1.35,mood:'warm',talk:.7,gl:-7,L:[352,582]});
 g+=a.body+b.body+a.hands+b.hands+T(360,885,46,'#7a2a2a','बचपन के दोस्त');return FLASH(g);};
/* 23: Sonu asks, six months ago */
S[23]=()=>{let g=shopBg({sx:668});g+=bust('son',{x:360,y:430,k:1.1,mood:'warm',talk:1,gl:-3});
 const h=forearm('son',[720,1150],[560,800-40*glide(0,.4)],1,'open',160);return FLASH(g+h.arm+h.hand);};
/* 24: Vikas reacts to the status: shock, then anger */
S[24]=()=>{const late=U()>.5;let g=shopBg({sx:668});g+=bust('vik',{x:360,y:420,k:1.35,mood:late?'stern':'shock',gl:late?0:-4});
 if(!late)g+=P_('M120,300 l-48,-34 M112,390 l-58,-4 M600,300 l48,-34 M608,390 l58,-4','none','#fff6e0',11)+T(590,250,120,'#c8302e','!',900);
 else g+=P_('M548,262 l30,30 M578,262 l-30,30 M596,300 l22,14','none','#c8302e',11);
 return g;};
/* 25: Vikas smiles */
S[25]=()=>{let g=hall();g+=bust('vik',{x:360,y:470,k:1.15,mood:'warm',gl:3});return g+chaiGlass(520,900-30*glide(0,.4),1.7)+hand(who('vik'),545,860-30*glide(0,.4),100,1.5,'grip');};
EXTRA.e9=(s,t)=>S[s.n]();
