/* kit2d/src/side.js -- SIDE VIEW (profile) characters + side-on street
   sideChar(P,{x,y,ppm,t,face:1|-1,pose:'walk'|'stand'|'sit',talk,t0,t1,headFace,lookBack})  -> svg (x,y = feet ground point, px)
   sideStreet(t,{set,time})  -> svg of flat side-on street (shops row, footpath, kerb, road)  GROUND constants below
   Char faces +x (right) when face=1. Uses the same PRESETS colours as the front-view characters.
*/
const SIDE={WALL:600,FOOT:660,ROAD:735,PPM:140,ZOOM:1.32,DOWN:30};
function ikF(hx,hy,fx,fy,l1,l2){const dx=fx-hx,dy=fy-hy;let d=Math.hypot(dx,dy);d=Math.min(d,l1+l2-0.001);const a=Math.atan2(dy,dx),c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),an=Math.acos(c);const k1=[hx+Math.cos(a+an)*l1,hy+Math.sin(a+an)*l1],k2=[hx+Math.cos(a-an)*l1,hy+Math.sin(a-an)*l1];return k1[0]>k2[0]?k1:k2;} // knee forward (+x)

function headSide(P,ex,o={}){ // facing +x, units ~ same as headFront (300 tall)
  const SK=P.skin,SD=P.skinD,SDD=P.skinDD,{blink:op,talk}=ex,h=P.hair,hc=h.c;let c='';
  const head='M-70,140 C-125,90 -120,-90 -60,-140 C-10,-175 70,-160 100,-100 C108,-80 108,-60 106,-40 L112,-8 C128,20 134,34 118,48 C112,52 106,50 104,58 C108,70 108,80 104,88 C100,96 104,104 98,112 C100,124 96,134 84,142 C70,160 30,160 10,150 C-10,146 -40,150 -70,140Z';
  if(h.style==='bun')c+=`<circle cx="-92" cy="-112" r="44" fill="${hc}"/>`;
  if(h.style==='pigtails')c+=`<ellipse cx="-104" cy="46" rx="26" ry="62" fill="${hc}"/>`;
  c+=`<path d="${head}" fill="${SK}" stroke="${mix(SK,'#2a140a',.55)}" stroke-width="5" stroke-linejoin="round"/>`;
  c+=`<ellipse cx="52" cy="52" rx="34" ry="22" fill="url(#blush)"/>`;
  // eye
  const ey=-22,ex_=70,lid=`M${ex_-24},${ey} C${ex_-12},${ey-16*op-4} ${ex_+12},${ey-16*op-4} ${ex_+24},${ey} C${ex_+12},${ey+10*op+1} ${ex_-12},${ey+10*op+1} ${ex_-24},${ey}Z`;
  c+=`<path d="${lid}" fill="#fbf4e6"/><circle cx="${ex_+8}" cy="${ey+1}" r="${14*Math.min(1,op*1.4)}" fill="#3b2314"/><circle cx="${ex_+9}" cy="${ey+1}" r="${6.5*Math.min(1,op*1.4)}" fill="#0f0806"/><circle cx="${ex_+13}" cy="${ey-4}" r="3.5" fill="#fff"/>`;
  c+=`<path d="M${ex_-26},${ey+1} C${ex_-12},${ey-16*op-5} ${ex_+12},${ey-16*op-5} ${ex_+26},${ey+1}" stroke="#1a0f0a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  c+=`<path d="M${ex_-30},-54 C${ex_-10},-68 ${ex_+20},-66 ${ex_+36},-52 C${ex_+16},-56 ${ex_-8},-54 ${ex_-30},-46Z" fill="${P.browC}"/>`;
  if(P.specs)c+=`<circle cx="${ex_}" cy="${ey}" r="36" fill="#fff" fill-opacity=".1" stroke="#2a2420" stroke-width="5"/><path d="M${ex_-36},${ey-4} L-70,-16" stroke="#2a2420" stroke-width="5"/>`;
  // ear
  c+=`<ellipse cx="-24" cy="14" rx="19" ry="34" fill="${SD}" stroke="${SDD}" stroke-width="3"/><path d="M-26,0 C-14,10 -14,26 -26,34" stroke="${SDD}" stroke-width="3" fill="none"/>`;
  if(P.earrings)c+=`<circle cx="-24" cy="52" r="8" fill="${P.earrings}"/>`;
  // nose shadow + mouth
  c+=`<path d="M104,58 C94,60 88,56 86,52" stroke="${SDD}" stroke-width="3" fill="none" opacity=".6"/>`;
  const my=100,mo=talk>0.12?4+talk*22:0;
  if(P.stache)c+=`<path d="M104,66 C84,62 62,70 58,86 C70,84 88,84 104,82Z" fill="${P.stache}"/>`;
  if(mo>0){c+=`<path d="M100,${my-4} C86,${my-6} 72,${my-2} 66,${my} C72,${my+mo+8} 90,${my+mo+10} 98,${my+mo} Z" fill="#3d1410"/>`;}
  else c+=`<path d="M100,${my} C88,${my+4} 76,${my+4} 66,${my-2}" stroke="${P.lip||'#6b2c22'}" stroke-width="${P.lip?7:5}" fill="none" stroke-linecap="round"/>`;
  if(P.beard)c+=`<path d="M70,90 C80,140 40,158 0,148 C-10,120 20,100 70,90Z" fill="${hc}" opacity=".85"/>`;
  // hair
  const main=`M98,-104 C60,-172 -24,-180 -76,-132 C-124,-84 -126,24 -76,134 C-62,70 -52,6 -32,-30 C-10,-68 44,-70 98,-104Z`;
  if(h.style==='short'||h.style==='bun'||h.style==='pigtails')c+=`<path d="${main}" fill="${hc}"/><path d="M-60,-120 C-20,-150 40,-150 80,-120" stroke="${mix(hc,'#fff',.3)}" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>`;
  else if(h.style==='spiky'){let s='M-100,-30 ';for(let i=0;i<=8;i++){const x=-100+210*i/8,y=-120-(i%2?44:12)-Math.sin(i/8*Math.PI)*30;s+=`L${x.toFixed(0)},${y.toFixed(0)} `;}s+='L100,-96 C60,-70 10,-70 -20,-30 C-30,0 -50,40 -76,100 C-110,60 -110,10 -100,-30Z';c+=`<path d="${s}" fill="${hc}"/>`;}
  else if(h.style==='cap')c+=`<path d="${main}" fill="#f4efe0" stroke="#cfc6b0" stroke-width="4"/><path d="M96,-96 C130,-92 150,-80 158,-66 C130,-66 108,-70 90,-76Z" fill="#e0702a"/>`;
  else if(h.style==='bald')c+=`<path d="M-80,100 C-120,40 -120,-20 -98,-56 C-100,0 -94,50 -70,110Z" fill="${hc}"/>`;
  return c;
}

function sideChar(P,o){
  const {x:gx,y:gy,ppm,t}=o,face=o.face||1,pose=o.pose||'stand',sc=P.height/1.7,S=ppm*sc,T=P.top;
  const walk=pose==='walk',sit=pose==='sit',ph=t/TCYC,STR=(o.stride||0.42);
  const drop=sit?0.5:0;
  const pt=(px,py)=>[gx+face*px*S,gy-py*S];
  const ln=(A,B,w,col)=>`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${col}" stroke-width="${(w*S).toFixed(1)}" stroke-linecap="round"/>`;
  const ow=0.012,dress=P.bottom.type==='dress';
  const bob=walk?0.02*Math.abs(Math.cos(ph*Math.PI*2)):0.004*Math.sin(t*1.9);
  const hy=(sit?0.5:0.96)+bob;
  let g=`<ellipse cx="${gx+face*(sit?0.2:0)*S}" cy="${gy+2}" rx="${0.5*S}" ry="${0.07*S}" fill="#241630" opacity=".36" filter="url(#b6)"/>`;
  const dk=(c)=>mix(c,'#000',.62),fd=(c)=>mix(c,'#000',.18);
  const legPts=(k)=>{ // k 0=far 1=near
    if(sit){return {hip:[0,hy],kn:[0.42+0.03*k,0.52],an:[0.45+0.03*k,0.08]};}
    if(!walk){return {hip:[0,hy],kn:[0.03,0.5],an:[0.0+0.02*k,0.07]};}
    const [fz,fy]=footRel(ph+(k?0.5:0),STR);const fx=-fz*sc/sc*1,ay=fy+0.07;const kn=ikF(0,hy,fx,ay,0.5,0.5);return{hip:[0,hy],kn,an:[fx,ay]};};
  const drawLeg=(k)=>{const L=legPts(k),a=pt(...L.hip),b=pt(...L.kn),c=pt(...L.an);const col=k?P.bottom.c:fd(P.bottom.c),oc=dk(P.bottom.c);let s='';
    if(!dress){s+=ln(a,b,0.17+ow,oc)+ln(b,c,0.115+ow,oc)+ln(a,b,0.17,col)+ln(b,c,0.115,col);}
    else{s+=ln(b,c,0.09+ow,P.skinDD)+ln(b,c,0.09,k?P.skin:fd(P.skin));if(sit)s+=ln(a,b,0.17,P.bottom.c);}
    const q=(px,py)=>pt(L.an[0]+px,L.an[1]+py-0.07);
    const sh=[q(-0.07,0.12),q(-0.07,0),q(0.17,0),q(0.2,0.05),q(0.1,0.1),q(0.05,0.13)];
    s+=`<path d="M${sh.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')}Z" fill="${k?P.shoe:fd(P.shoe)}" stroke="${dk(P.shoe)}" stroke-width="2"/>`;return s;};
  const arm=(k)=>{const p=walk?ph+(k?0:0.5):0;const sw=walk?Math.sin(p*Math.PI*2)*0.5:(sit?0.15:0.05);const sh=[0,1.42-drop],el=[Math.sin(sw)*0.3,1.42-drop-Math.cos(sw)*0.3];
    const bend=walk?0.35+0.55*Math.max(0,Math.sin(p*Math.PI*2+0.4)):(sit?1.1:0.2),a2=sw+bend,wr=[el[0]+Math.sin(a2)*0.27,el[1]-Math.cos(a2)*0.27];
    const A=pt(...sh),B=pt(...el),C=pt(...wr),sl=k?mix(T.c,'#000',.06):mix(T.c,'#000',.22),long=(T.type==='kurta');
    let s=ln(A,B,0.11+ow,dk(T.c))+ln(B,C,0.08+ow,long?dk(T.c):P.skinDD)+ln(A,B,0.11,sl)+ln(B,C,0.08,long?sl:(k?P.skin:fd(P.skin)));
    s+=`<ellipse cx="${C[0].toFixed(1)}" cy="${(C[1]+0.04*S).toFixed(1)}" rx="${0.045*S}" ry="${0.065*S}" fill="${k?P.skin:fd(P.skin)}" stroke="${P.skinDD}" stroke-width="2"/>`;
    if(P.bangles&&k)s+=`<ellipse cx="${C[0]}" cy="${C[1]}" rx="${0.045*S}" ry="${0.014*S}" fill="${P.bangles}"/>`;return s;};
  const hemY=Math.max(0.15,(T.type==='kurta'?0.62:T.type==='tee'?0.88:T.type==='saree'?1.15:T.type==='frock'?0.95:0.8)-drop*0.3);
  const lean=walk?0.025:0.0;
  const torso=()=>{const pts=[[-0.1+lean,1.5],[0.07+lean,1.5],[0.14+lean,1.38],[0.125,1.15],[0.15,hemY],[-0.14,hemY],[-0.125,1.15],[-0.145+lean,1.34]].map(([a,b])=>pt(a,b-(b>1.0?drop:0)*1));
    let s=`<path d="${smoothPoly(pts)}" fill="${T.c}" stroke="${dk(T.c)}" stroke-width="3" stroke-linejoin="round"/>`;
    if(T.type==='saree'){const a=pt(-0.08,1.48-drop),b=pt(0.13,1.0-drop*0.5);s+=`<path d="M${a} L${b}" stroke="${T.saree}" stroke-width="${0.1*S}" stroke-linecap="round" opacity=".9"/>`;}
    if(T.type==='shirt'||T.type==='kurta'){for(let k=0;k<3;k++){const b=pt(0.13,1.36-k*0.17-drop);s+=`<circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="${0.014*S}" fill="#f0e2c0"/>`;}}
    if(P.apron){const a=pt(0.14,1.25-drop),b=pt(0.17,0.55);s+=`<path d="M${a} L${b} L${pt(-0.12,0.55)} L${pt(-0.1,1.25-drop)}Z" fill="${P.apron}" opacity=".9"/>`;}
    return s;};
  const skirt=()=>{if(!dress)return'';const hem=T.type==='saree'?0.12:0.28,w=T.type==='frock'?0.36:0.26;const pts=[pt(-0.18,hy+0.12),pt(0.2,hy+0.12),pt(w,hem),pt(-w,hem)];
    return `<path d="${smoothPoly(pts)}" fill="${P.bottom.c}" stroke="${dk(P.bottom.c)}" stroke-width="2.5"/>`;};
  // draw order
  g+=drawLeg(0)+arm(0);
  g+=drawLeg(1);
  g+=skirt();
  g+=`<path d="M${pt(-0.03+lean,1.45-drop)} L${pt(-0.04+lean,1.66-drop)} L${pt(0.06+lean,1.66-drop)} L${pt(0.06+lean,1.45-drop)}Z" fill="${P.skinD}"/>`;
  g+=torso();
  // head
  const ex=expr(t,{talk:o.talk,t0:o.t0,t1:o.t1}),hf=(o.headFace||face),hsz=0.45*P.headScale*S/310;
  const hcP=pt(0.0+lean*2,1.8-drop),nod=(walk?Math.sin(ph*Math.PI*2)*1.2:Math.sin(t*0.9)*0.8)+(ex.talk>0.2?Math.sin(t*9)*1.2:0);
  g+=`<g transform="translate(${hcP[0].toFixed(1)},${hcP[1].toFixed(1)}) scale(${hf},1) rotate(${nod}) scale(${hsz},${hsz})">${headSide(P,ex)}</g>`;
  g+=arm(1);
  return g;
}

function sideStreet(t,o={}){
  const W=SIDE.WALL,FP=SIDE.FOOT,RD=SIDE.ROAD,time=o.time||'day';
  const sky={day:'skyDay',dusk:'skyDusk',night:'skyNight'}[time]||'skyDay',road={day:'roadDay',dusk:'roadDusk',night:'roadNight'}[time]||'roadDay';
  let g=`<rect width="720" height="1280" fill="url(#${sky})"/>`;
  seed(8);let x=-40;while(x<760){const w=50+rnd()*70,h=60+rnd()*130;g+=`<rect x="${x}" y="${W-330-h}" width="${w}" height="${h+40}" fill="#a9b6c8" opacity=".55"/>`;x+=w+4;}
  const set=(typeof STREET_SETS!=='undefined'&&STREET_SETS[o.set])||{};const L=o.shops||set.L||L_SHOPS;
  const SW=380;let k=0;
  for(let sx=-30;sx<760;sx+=SW,k++){
    const sp=L[((k%L.length)+L.length)%L.length],wall=mix(sp[1],'#ffffff',.25),acc=sp[2],top=140+((k*37)%3)*14;
    g+=`<rect x="${sx}" y="${top}" width="${SW}" height="${W-top}" fill="${wall}"/><rect x="${sx}" y="${top}" width="${SW}" height="14" fill="${mix(wall,'#000',.25)}"/>`;
    for(let w=0;w<2;w++){const wx=sx+50+w*170;g+=`<rect x="${wx}" y="${top+50}" width="90" height="120" fill="#2c2328"/><rect x="${wx+6}" y="${top+56}" width="78" height="108" fill="${time==='night'?'#ffd98a':'#9cc4d8'}"/><path d="M${wx+45},${top+56} V${top+164} M${wx+6},${top+110} H${wx+84}" stroke="#2c2328" stroke-width="4"/><rect x="${wx-6}" y="${top+170}" width="102" height="10" fill="${mix(wall,'#000',.35)}"/>`;
      if((k+w)%3===0)g+=`<rect x="${wx+8}" y="${top+176}" width="20" height="26" fill="#f0e8d0"/><rect x="${wx+34}" y="${top+176}" width="20" height="30" fill="${acc}"/>`;}
    if(k%2===0)g+=`<rect x="${sx+300}" y="${top+250}" width="60" height="40" fill="#dcd8d2" stroke="#8a8480" stroke-width="3"/><circle cx="${sx+330}" cy="${top+270}" r="12" fill="#8a8480"/>`;
    // shop opening
    g+=`<rect x="${sx+14}" y="${W-190}" width="${SW-28}" height="190" fill="#2e2226"/><rect x="${sx+20}" y="${W-184}" width="${SW-40}" height="184" fill="${mix(wall,'#3a2a26',.55)}"/>`;
    for(let r=0;r<3;r++)for(let c=0;c<7;c++){const cc=['#d8503a','#e5a73a','#5a8fc0','#6aa56b','#b8483a','#f4efe0'][(c+r*2+k)%6];g+=`<rect x="${sx+34+c*46}" y="${W-170+r*52}" width="34" height="${30+((c*5+r)%3)*5}" fill="${cc}" opacity=".9"/>`;g+=`<rect x="${sx+26}" y="${W-138+r*52}" width="${SW-52}" height="4" fill="#6a4a30"/>`;}
    // sign + awning
    g+=`<rect x="${sx+20}" y="${W-285}" width="${SW-40}" height="70" rx="6" fill="${acc}" stroke="${mix(acc,'#000',.4)}" stroke-width="3"/><text x="${sx+SW/2}" y="${W-236}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="40" fill="#fff6e0" letter-spacing="3">${sp[0]}</text>`;
    for(let a=0;a<10;a++)g+=`<path d="M${sx+14+a*(SW-28)/10},${W-205} h${(SW-28)/10} l-6,34 h-${(SW-28)/10-12}Z" fill="${a%2?'#f4efe0':acc}"/>`;
    g+=`<rect x="${sx-2}" y="${top}" width="8" height="${W-top}" fill="${mix(wall,'#000',.3)}"/>`;
  }
  // bunting
  for(let b=0;b<3;b++){const x0=-20+b*300;g+=`<path d="M${x0},110 Q${x0+150},170 ${x0+300},110" stroke="#5a4a3a" stroke-width="2" fill="none"/>`;for(let f=1;f<10;f++){const u=f/10,bx=x0+300*u,by=110+60*4*u*(1-u)*0.5*1+0;g+=`<path d="M${bx-9},${by} h18 l-9,22Z" fill="${['#e0702a','#c8402e','#f2c14e','#3a8a5a','#f4efe0'][f%5]}"/>`;}}
  // footpath, kerb, road
  g+=`<rect x="0" y="${W}" width="720" height="${FP+24-W}" fill="#bdb2bc"/>`;
  for(let tx=0;tx<720;tx+=70)g+=`<path d="M${tx},${W} L${tx-20},${FP+24}" stroke="#9a8fa0" stroke-width="2" opacity=".55"/>`;
  g+=`<rect x="0" y="${FP+24}" width="720" height="8" fill="#a49aae"/><rect x="0" y="${FP+32}" width="720" height="12" fill="#8a8094"/>`;
  g+=`<rect x="0" y="${FP+44}" width="720" height="${1280-FP-44}" fill="url(#${road})"/>`;
  for(let dx=20;dx<760;dx+=150)g+=`<rect x="${dx}" y="${RD+110}" width="90" height="8" fill="#efe3c4" opacity=".85"/>`;
  // lamp post
  g+=`<rect x="640" y="150" width="9" height="${FP+24-150}" fill="#2c2833"/><path d="M644,150 q-50,-6 -84,14" stroke="#2c2833" stroke-width="7" fill="none"/><ellipse cx="560" cy="168" rx="24" ry="9" fill="#2c2833"/><ellipse cx="560" cy="178" rx="40" ry="46" fill="url(#glow)" opacity="${time==='day'?0.18:0.8}"/>`;
  if(time==='dusk')g+=`<rect width="720" height="${W}" fill="#ff9a50" opacity=".1"/>`;
  if(time==='night')g+=`<rect width="720" height="1280" fill="#101840" opacity=".35"/>`;
  return g;
}
function sideStall(x,t,ownerChar){ // front elevation stall standing on the footpath at feet-line SIDE.FOOT, left edge x; owner shown front-view behind the counter
  const FP=SIDE.FOOT,ppm=SIDE.PPM,w=270;let g='';
  const cx=x+w/2;
  // owner (front view) via the shared perspective camera
  const keep={F:CAM.F,HZ:CAM.HZ,CAMH:CAM.CAMH};CAM.F=1040;CAM.CAMH=1.4;CAM.HZ=FP-ppm*1.4;
  const Z=1040/ppm,OP=getChar(ownerChar||'dukaandar');
  g+=`<rect x="${x-8}" y="${FP-340}" width="${w+16}" height="340" fill="#6a5040" opacity=".35"/>`;
  g+=walkBody(OP,{Zc:Z,Xc:(cx+10-360)/ppm,t,walk:false,talk:true,t0:0.5,t1:2.2});
  CAM.F=keep.F;CAM.HZ=keep.HZ;CAM.CAMH=keep.CAMH;
  // counter
  g+=`<rect x="${x}" y="${FP-ppm*0.95}" width="${w}" height="${ppm*0.95}" fill="#a8743e" stroke="#6a4426" stroke-width="3"/><rect x="${x-6}" y="${FP-ppm*0.95-8}" width="${w+12}" height="12" fill="#c8924e" stroke="#6a4426" stroke-width="2"/>`;
  for(let k=1;k<4;k++)g+=`<path d="M${x+k*w/4},${FP-ppm*0.95+8} V${FP}" stroke="#7a4e2c" stroke-width="3"/>`;
  // kettle on stove, glasses, steam
  const ky=FP-ppm*0.95-8;g+=`<rect x="${x+24}" y="${ky-14}" width="64" height="14" fill="#3a3a44"/><ellipse cx="${x+56}" cy="${ky-46}" rx="34" ry="34" fill="#9a9aa4" stroke="#6a6a74" stroke-width="3"/><rect x="${x+38}" y="${ky-86}" width="36" height="12" rx="6" fill="#6a6a74"/><path d="M${x+88},${ky-52} q30,-10 24,-34" stroke="#7a7a84" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<4;i++){const ph=(t*0.7+i/4)%1;g+=`<circle cx="${x+112+Math.sin(ph*6+i)*5}" cy="${ky-90-ph*60}" r="${5+ph*9}" fill="#fff" opacity="${(0.4*(1-ph)).toFixed(2)}"/>`;}
  for(let i=0;i<5;i++)g+=`<rect x="${x+130+i*26}" y="${ky-28}" width="16" height="28" fill="#f2e6c8" stroke="#b8a888" stroke-width="2" opacity=".92"/>`;
  // posts, canopy, board
  for(const px of [x-4,x+w-4])g+=`<rect x="${px}" y="${FP-ppm*2.5}" width="8" height="${ppm*2.5}" fill="#5a3c24"/>`;
  const cy=FP-ppm*2.5;g+=`<path d="M${x-30},${cy} h${w+60} l-14,-48 h-${w+32}Z" fill="#c8402e"/>`;for(let k=0;k<8;k+=2)g+=`<path d="M${x-30+k*(w+60)/8},${cy} h${(w+60)/8} l-2,-48 h-${(w+32)/8}Z" fill="#f4efe0" transform="translate(0,0)"/>`;
  g+=`<rect x="${cx-70}" y="${cy+8}" width="140" height="48" rx="6" fill="#2a2f48" stroke="#f6d36a" stroke-width="3"/><text x="${cx}" y="${cy+44}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="34" fill="#f6d36a" letter-spacing="3">CHAI</text>`;
  return g;
}
function stoolSVG(x,y,w=70){return `<rect x="${x-w/2}" y="${y-0.46*SIDE.PPM}" width="${w}" height="9" rx="3" fill="#8a5a34" stroke="#5a3a20" stroke-width="2"/><rect x="${x-w/2+6}" y="${y-0.46*SIDE.PPM+9}" width="7" height="${0.46*SIDE.PPM-9}" fill="#6a4426"/><rect x="${x+w/2-13}" y="${y-0.46*SIDE.PPM+9}" width="7" height="${0.46*SIDE.PPM-9}" fill="#6a4426"/>`;}
