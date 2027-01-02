/* kit2d/src/act.js -- REUSABLE ACTING (1 Jan 2027). Rules: kit2d/ACTING.md
   Shot:  {"type":"act","dur":4,"char":"beta","place":"room:living","talk":[[0.2,3.6]],
           "hold":{"L":"parchi"}, "table":["notes"], "hands":{"R":[{"at":0.3,"do":"chest"},{"at":2.7,"do":"slam"}]}}
   A prop is either IN A HAND ("hold") or ON THE TABLE ("table"). There is no free x,y for props, on purpose. */
window.EXTRA=window.EXTRA||{};
const ACT2=(()=>{
const cl=x=>Math.max(0,Math.min(1,x));
/* damped spring 0 -> 1, t in seconds since start */
function spr(t,d=11,k=120,m=.8){if(t<=0)return 0;const w0=Math.sqrt(k/m),z=d/(2*Math.sqrt(k*m));
  if(z<1){const wd=w0*Math.sqrt(1-z*z);return 1-Math.exp(-z*w0*t)*(Math.cos(wd*t)+z*w0/wd*Math.sin(wd*t));}
  return 1-Math.exp(-w0*t)*(1+w0*t);}
const blink=T=>{const u=(T+.7)%2.9;return u<.14?Math.max(.08,Math.abs(u-.07)/.07):1;};
const B=(x,y,w,h,r,f,st)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}" ${st===0?'':`stroke="${st||'#4a2c16'}" stroke-width="3"`}/>`;
const Tx=(x,y,s,c,v)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" fill="${c}" style="font-weight:800">${v}</text>`;

/* limb + hand drawing (same look as ep09) */
const E=(x,y,a,b,f,st,sw)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${st===0?'':`stroke="${st||'#4a2c16'}" stroke-width="${sw||3}"`}/>`;
const G=(tr,c)=>`<g transform="${tr}">${c}</g>`;
const seg=(pts,w,f)=>{const d='M'+pts.map(p=>p.join(',')).join(' L');return `<path d="${d}" fill="none" stroke="${mix(f,'#2a140a',.55)}" stroke-width="${w+7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;};
function hand(P,x,y,ang,k,mode){const s=P.skin,d=P.skinDD;let g='';
 const f=(x1,y1,x2,y2,w)=>seg([[x1,y1],[x2,y2]],w,s);
 if(mode==='grip'){for(let i=0;i<4;i++)g+=f(-22+i*15,14,-20+i*15,40,13);g+=E(0,10,32,27,s,d)+f(-26,2,-42,30,15);}
 else if(mode==='point'){g+=f(-16,20,-16,34,14)+f(0,22,0,36,14)+f(15,20,15,32,14)+f(-24,10,-30,74,14)+E(0,10,30,26,s,d)+f(24,4,30,28,14);}
 else{for(let i=0;i<4;i++)g+=f(-21+i*14,16,-24+i*16,[52,62,60,46][i],12);g+=E(0,10,30,26,s,d)+f(-26,0,-46,24,14);}
 return G(`translate(${x},${y}) rotate(${ang}) scale(${k})`,g);}
const angTo=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI-90;

/* ---- props: centred on 0,0. add new ones here. grip = where the hand closes (fraction of w,h) ---- */
const PROPS={
 parchi:{w:190,h:230,draw:o=>B(-95,-115,190,230,6,'#fff8e0')+Tx(0,-74,28,'#a31d2a',(o&&o.title)||'उधार पर्ची')+Tx(0,4,46,'#1f2a3a',(o&&o.big)||'₹2,000')+Tx(0,56,22,'#1f2a3a',(o&&o.small)||'कुल बाकी ₹8,000')+B(-70,80,140,3,0,'#4a2c16',0)},
 phone:{w:100,h:180,draw:()=>B(-50,-90,100,180,16,'#1b1b24')+B(-43,-76,86,152,8,'#cfe4f4',0)},
 notes:{w:170,h:90,draw:()=>[0,1,2].map(i=>B(-85+i*5,-45-i*8,170,86,8,'#a9d98a','#3d6a30')).join('')+Tx(10,-6,34,'#2f5a24','₹')},
 glass:{w:52,h:80,draw:()=>'<path d="M-26,-40 L26,-40 L19,40 L-19,40Z" fill="#dff0f4aa" stroke="#4a2c16" stroke-width="3"/><path d="M-21,-18 L21,-18 L17,36 L-17,36Z" fill="#b5763c"/>'}
};

/* ---- gestures: wrist (w) AND elbow (el) for the RIGHT side of the frame, from head centre, in head-scale units. Left is mirrored.
   Both are set by hand so an elbow never flares out of the frame. New gesture = add a row, then look at a still. ---- */
const POSE={
 rest :{w:[95,405], el:[178,388],e:'rest'}, chest:{w:[42,322], el:[182,378],e:'open'},
 raise:{w:[168,236],el:[200,362],e:'open'}, slam :{w:[128,408],el:[186,372],e:'open'},
 offer:{w:[100,368],el:[184,382],e:'grip'}, show :{w:[160,328],el:[198,368],e:'grip'},
 count:{w:[48,388], el:[176,386],e:'grip'}, point:{w:[170,282],el:[204,356],e:'point'}
};
/* hand lying on the table: does not follow the forearm angle */
function restHand(P,x,y,side,k){const s=P.skin,d=P.skinDD;let g=E(x,y,36*k,25*k,s,d);
  for(let i=0;i<4;i++)g+=seg([[x-side*(8+i*2)*k,y+(-15+i*10)*k],[x-side*(38-Math.abs(i-1.5)*5)*k,y+(-12+i*10)*k]],11*k,s);
  return g+seg([[x+side*4*k,y-18*k],[x-side*22*k,y-26*k]],13*k,s);}

/* holding hand: palm and fingers BEHIND the prop (peek out past its edge), only the thumb on the front face */
function gripBack(P,x,y,side,k){const s=P.skin,d=P.skinDD;let g='';
  for(let i=0;i<4;i++)g+=seg([[x+side*14*k,y+(-20+i*17)*k],[x+side*(36-i*2)*k,y+(-30+i*17)*k]],17*k,s);
  return g+E(x+side*8*k,y+14*k,33*k,36*k,s,d);}
const gripThumb=(P,x,y,side,k)=>seg([[x+side*22*k,y+24*k],[x+side*2*k,y+14*k],[x-side*18*k,y+5*k]],19*k,P.skin);
/* one arm. returns layers so the caller can stack: sleeve -> prop -> hand */
function arm(P,sh,e,w,side,k,mode,prop,popts){
  const c=P.top.c,mid=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const short=P.top.type==='tee',sleeve=short?[sh,mid(sh,e,.62)]:[sh,e,mid(e,w,.55)];
  const limb=seg([sh,e,w],44*k,P.skin)+seg(sleeve,66*k,c);
  if(!prop)return{limb,back:'',prop:'',hand:mode==='rest'?restHand(P,w[0],w[1],side,k):hand(P,w[0],w[1],angTo(e,w),1.15*k,mode),w};
  const Q=PROPS[prop];if(!Q)throw new Error('act: unknown prop '+prop+' (add it to PROPS in act.js)');
  /* prop position comes FROM the wrist: its outer lower edge sits in the palm */
  const pk=k*.8,px=w[0]-side*(Q.w/2-8)*pk,py=w[1]-(Q.h*.42)*pk,rot=-side*5;
  return{limb,back:gripBack(P,w[0],w[1],side,k),prop:`<g transform="translate(${px},${py}) rotate(${rot}) scale(${pk})">${Q.draw(popts)}</g>`,hand:gripThumb(P,w[0],w[1],side,k),w};}

/* wrist + elbow path over time from the gesture keys */
function track(keys,t,side,x,y,k){
  const abs=n=>{const p=POSE[n];if(!p)throw new Error('act: unknown gesture '+n);return[x+side*p.w[0]*k,y+p.w[1]*k,x+side*p.el[0]*k,y+p.el[1]*k];};
  const mix4=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
  let q=abs('rest'),mode='rest',hit=null;
  for(const key of (keys||[]).slice().sort((a,b)=>a.at-b.at)){
    if(key.do==='slam'){const s=cl((t-(key.at-.14))/.14);if(s>0){q=mix4(q,abs('slam'),s**4);mode='open';
        if(t>key.at+.14){const j=t-key.at-.14;q[1]-=12*Math.exp(-j*9)*Math.sin(j*28);}hit=key.at;}continue;}
    const u=spr(t-key.at,key.d||11,key.k||120);if(u<=0)continue;q=mix4(q,abs(key.do),u);if(u>.35)mode=POSE[key.do].e;}
  return{pos:[q[0],q[1]],el:[q[2],q[3]],mode,hit};}

function talking(s,t){if(s.env)return cl((s.env[Math.round(t*30)]||0)*1.6);
  for(const [a,b] of (s.talk||[]))if(t>=a&&t<=b)return Math.abs(Math.sin(t*11.5))*(.35+.65*Math.sin(t*2.7)**2);return 0;}

function shot(s,t){
  const P=getChar(s.char||'munafa',s.over),k=s.k||1.25,x=s.x||360,y0=s.y||430,hands=s.hands||{},hold=s.hold||{};
  /* first pass: find the hit time, then freeze .14 s on contact */
  let hit=null;for(const h of ['L','R'])for(const q of (hands[h]||[]))if(q.do==='slam')hit=hit==null?q.at:Math.min(hit,q.at);
  const freeze=hit!=null&&t>hit&&t<hit+.14,v=freeze?hit:t,since=hit==null?-1:t-hit;
  let body=0,tilt=0;for(const h of ['L','R'])for(const q of (hands[h]||[])){const u=spr(v-q.at,14,70,1),m=h==='R'?1:-1;
    if(q.do==='raise'){body-=24*u;tilt+=8*u*m;}if(q.do==='chest'){body-=5*u;tilt-=4*u*m;}if(q.do==='offer'){body+=6*u;tilt+=3*u*m;}
    if(q.do==='slam'){const z=cl((v-(q.at-.14))/.14)**4;body+=42*z;tilt-=14*z*m;}}
  const y=y0+body+(freeze?0:Math.sin(t*2.2)*3),tk=freeze?0:talking(s,t);tilt+=freeze?0:Math.sin(t*3.1)*1.3;
  const table=y0+415*k;
  const R_=track(hands.R,v,1,x,y,k),L_=track(hands.L,v,-1,x,y,k);
  const A=arm(P,[x+128*k,y+265*k],R_.el,R_.pos,1,k,R_.mode==='rest'&&hold.R?'grip':R_.mode,hold.R,s.prop),Bm=arm(P,[x-128*k,y+265*k],L_.el,L_.pos,-1,k,L_.mode==='rest'&&hold.L?'grip':L_.mode,hold.L,s.prop);
  /* body */
  const c=P.top.c;
  let g=B(x-34*k,y+100*k,68*k,120*k,30*k,P.skinD,0)+`<path d="M${x-180*k},1290 L${x-172*k},${y+330*k} Q${x-156*k},${y+200*k} ${x-60*k},${y+180*k} Q${x},${y+232*k} ${x+60*k},${y+180*k} Q${x+156*k},${y+200*k} ${x+172*k},${y+330*k} L${x+180*k},1290Z" fill="${c}" stroke="#4a2c16" stroke-width="3"/>`;
  const F={blink:freeze?1:blink(t),talk:tk,brow:s.brow||0,glance:s.gl||0};
  g+=`<g transform="translate(0,${tk*6}) rotate(${tilt},${x},${y+190*k})"><g transform="translate(${x},${y}) scale(${k*(P.faceW||1)},${k})">${headFront(P,F)}${P.specs?'<path d="M-85,-24 h78 M7,-24 h78" stroke="#17130f" stroke-width="7" fill="none"/>':''}</g></g>`;
  /* table and props lying on it */
  if(s.counter!==false)g+=B(0,table,720,28,6,'#6a4224')+B(0,table+28,720,460,0,'#9a6434');
  (s.table||[]).forEach((n,i)=>{g+=`<g transform="translate(${x+(i?-170:0)},${table+62}) rotate(${i?7:-7}) scale(.6)">${PROPS[n].draw(s.prop)}</g>`;});
  /* order matters: sleeves, held props, then hands on top */
  /* shoulder cap merges each sleeve into the body */
  const cap=m=>`<path d="M${x+m*60*k},${y+192*k} Q${x+m*160*k},${y+206*k} ${x+m*173*k},${y+335*k} L${x+m*108*k},${y+330*k} Q${x+m*105*k},${y+235*k} ${x+m*60*k},${y+192*k}Z" fill="${c}"/><path d="M${x+m*60*k},${y+192*k} Q${x+m*160*k},${y+206*k} ${x+m*173*k},${y+335*k}" fill="none" stroke="#4a2c16" stroke-width="3"/>`;
  g+=Bm.limb+A.limb+cap(-1)+cap(1)+Bm.back+A.back+Bm.prop+A.prop+Bm.hand+A.hand;
  if(since>0&&since<.22){const w=R_.hit!=null?A.w:Bm.w,r=40+since*500;g+=[-150,-115,-65,-30].map(a=>{const cs=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);return `<path d="M${w[0]+cs*r},${w[1]+40+sn*r} l${cs*38},${sn*38}" stroke="#fff8e0" stroke-width="9" stroke-linecap="round" opacity="${1-since/.22}"/>`;}).join('');}
  /* camera: slow push, snap on the hit, shake; background blurred and moving less */
  const dur=s.dur||3,z=1.03+.09*cl(t/dur)+(since>0?.05*cl(since/.05):0),shake=since>0?Math.exp(-since*14)*Math.sin(since*70)*13:0;
  const cam=(zz,dy)=>`translate(360,${680+dy}) scale(${zz}) translate(-360,-680)`;
  const bg=s.bgRaw||bgPlace(s.place||'room:living',t,{}).back;
  return `<g transform="translate(0,${shake})"><rect width="720" height="1280" fill="#d9b98a"/><g transform="${cam(1.08+(z-1.03)*.4,0)}"><g style="filter:blur(4px)">${bg}</g></g><g transform="${cam(z,-55)}">${g}</g></g>`;}
return{shot,arm,spr,PROPS,POSE};
})();
EXTRA.act=(s,t)=>ACT2.shot(s,t);
