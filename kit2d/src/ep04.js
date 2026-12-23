/* kit2d/src/ep04.js -- Ep 04 "Papa ki laal diary" (created Dec 2026, Rule 0: create, don't make do).
   INDEX
   PRESETS   papa, main26, didi, bchacha, bua         (new people)
   MOODS     over:{mood:'shy'|'sad'|'shock'|'worry'|'warm'|'stern'} on any char -> brows, lids, mouth, tear (wraps headFront)
   ROOMS.sharma + ITEMX e4_*   drawing room: golden curtain, shaadi card, marigold toran, centre door with daylight, fan, diary on table
   PROPS     e4Diary / e4Lifafa / e4Phone  (hand props via walkBody holdFn)
   SHOTS     e4_room (people walk/sit/gesture, parallax pan + push)  e4_close (closeup + mood + prop)
             e4_diary (top-down diary insert, pen writes)  e4_split (phone 5,000 vs diary 31)  e4_card (text cards, counter, comment box)
   window.E4 = per-shot flags read by room items (diary on table or not).
*/
window.EXTRA=window.EXTRA||{};window.ITEMX=window.ITEMX||{};window.E4={diary:true};
Object.assign(PRESETS,{
  papa:{skin:'#a8734c',hair:{style:'short',c:'#6f6a66'},stache:'#6f6a66',specs:true,brow:{w:1.1,arch:2},browC:'#6f6a66',top:{type:'kurta',c:'#e9dfc8'},bottom:{type:'pants',c:'#d8cfb8'},shoe:'#5a4a3a',height:1.66,faceW:1.0},
  main26:{skin:'#b0784f',hair:{style:'short',c:'#1c1512'},top:{type:'shirt',c:'#4f78b4'},bottom:{type:'pants',c:'#2b2f48'},shoe:'#2b1d17',height:1.72,faceW:.97},
  didi:{skin:'#b98860',hair:{style:'bun',c:'#241a16'},bindi:'#d4402e',earrings:'#e6b43c',lip:'#b0463c',brow:{w:.85,arch:6},top:{type:'kurta',c:'#e8b830'},bottom:{type:'pants',c:'#e8b830'},shoe:'#6a4a3a',height:1.58,faceW:.94,bangles:'#d4402e'},
  bchacha:{skin:'#9a6844',hair:{style:'short',c:'#2a211c'},stache:'#2a211c',top:{type:'kurta',c:'#7a2a3a'},bottom:{type:'pants',c:'#efe7d4'},shoe:'#3a2a20',height:1.68,faceW:1.12,headScale:1.04},
  bua:{skin:'#b17b55',hair:{style:'bun',c:'#241a16',streak:'#b8b2ac'},bindi:'#c8302e',earrings:'#e6b43c',lip:'#a8463c',brow:{w:.8,arch:6},top:{type:'saree',c:'#2f7a8a',saree:'#cfe3e0',border:'#c9983c'},bottom:{type:'dress',c:'#cfe3e0'},shoe:'#6a4a3a',height:1.56,faceW:.95,bangles:'#e6b43c'}
});

/* ---------------- moods (wrap headFront) ---------------- */
const E4MOOD={shy:{brow:4,lid:.42,mouth:'flat',sweat:1},sad:{brow:-3,lid:.34,mouth:'frown',tear:1},shock:{brow:12,lid:0,mouth:'o'},worry:{brow:-2,lid:.1,mouth:'flat',sweat:1},warm:{brow:2.5,lid:.16,mouth:'smile'},stern:{brow:-7,lid:.22,mouth:'flat'},smug:{brow:3,lid:.28,mouth:'smirk'}};
const _hf04=headFront;
headFront=function(P,ex){
  const M=P.mood&&E4MOOD[P.mood];if(!M)return _hf04(P,ex);
  const e=Object.assign({},ex);e.brow=M.brow;if(M.lid>0.3)e.blink=Math.min(e.blink,1);
  let c=_hf04(P,e);const t=window.CURT||0,SK=P.skin,my=96;
  if(M.lid>0)for(const s of [-1,1]){const x=s*44,yb=-35+34*M.lid;
    c+=`<path d="M${x-34},-44 L${x+34},-44 L${x+34},${yb} Q${x},${yb+7} ${x-34},${yb}Z" fill="${SK}"/><path d="M${x-31},${yb} Q${x},${yb+7} ${x+31},${yb}" stroke="#1a0f0a" stroke-width="7" fill="none" stroke-linecap="round"/>`;}
  if(ex.talk<0.12&&M.mouth!=='smile'){
    c+=`<path d="M-44,${my-1} L44,${my-1} L44,${my+26} L-44,${my+26}Z" fill="${SK}"/>`;
    const lc=P.lip||'#5a2218',w=P.lip?9:9;
    if(M.mouth==='flat')c+=`<path d="M-26,${my+10} Q0,${my+13} 26,${my+10}" stroke="${lc}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    if(M.mouth==='frown')c+=`<path d="M-30,${my+17} C-12,${my+3} 12,${my+3} 30,${my+17}" stroke="${lc}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    if(M.mouth==='o')c+=`<ellipse cx="0" cy="${my+14}" rx="14" ry="18" fill="#3d1410"/><ellipse cx="0" cy="${my+22}" rx="9" ry="6" fill="#c0564a"/>`;
    if(M.mouth==='smirk')c+=`<path d="M-26,${my+12} C-6,${my+14} 14,${my+10} 32,${my+2}" stroke="${lc}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  }
  if(P.mood==='shy')for(const s of [-1,1])c+=`<ellipse cx="${s*66}" cy="52" rx="34" ry="18" fill="#d8504a" opacity=".38"/>`;
  if(M.sweat){const ph=((t*0.5)%1);c+=`<path d="M96,${-92+ph*10} q-14,26 0,36 q14,-10 0,-36z" fill="#bfe4ff" stroke="#6aa8d8" stroke-width="3" opacity="${(0.95-ph*0.3).toFixed(2)}"/>`;}
  if(M.tear)for(const s of [-1,1]){const x=s*44,ph=((t*0.55+(s>0?0.3:0))%1);
    c+=`<ellipse cx="${x}" cy="-6" rx="26" ry="5" fill="#bfe4ff" opacity=".5"/><ellipse cx="${x+s*6}" cy="${6+ph*52}" rx="5" ry="${7+ph*3}" fill="#bfe4ff" opacity="${(0.9*(1-ph*0.6)).toFixed(2)}"/>`;}
  return c;
};

/* ---------------- room: Sharma ghar (drawing room, shaadi ke din) ---------------- */
Object.assign(ITEMX,{
 e4_door:(it,ZB)=>{let g='';const x0=it.x0,x1=it.x1,h=2.25;
  g+=bq(ZB,x0-0.1,x1+0.1,0,h+0.1,'#5a3a22');g+=bq(ZB,x0,x1,0,h,'#fff1c0');g+=bq(ZB,x0,x1,0,h*0.55,'#fffbe6','opacity=".55"');
  g+=bq(ZB,x0+0.08,x1-0.08,0,0.9,'#cfe6a8','opacity=".5"'); // bahar ka aangan / hari deewar
  g+=quad(proj(x0,0,ZB),proj(x0,h,ZB),proj(x0-0.42,h,ZB-0.5),proj(x0-0.42,0,ZB-0.5),'#7a4a28');
  g+=fq(0.002,x0+0.05,x1-0.05,ZB-1.5,ZB,'#fff0b8','opacity=".30"');return g;},
 e4_toran:(it,ZB)=>{let g='';const y=it.y||2.62,xs=[];for(let i=0;i<=30;i++)xs.push(-2.6+i*0.1733);
  let d='';xs.forEach((x,i)=>{const p=proj(x,y-0.1*Math.abs(Math.sin(i*Math.PI/5)),ZB);d+=(i?' L':'M')+PT(p);});g+=`<path d="${d}" stroke="#7a4a1a" stroke-width="3" fill="none"/>`;
  xs.forEach((x,i)=>{const dy=0.1*Math.abs(Math.sin(i*Math.PI/5));const a=proj(x,y-dy,ZB);const col=i%3===0?'#f08a1c':(i%3===1?'#f6c21c':'#e66a12');
   for(let k=0;k<3;k++){const q=proj(x,y-dy-0.08-k*0.075,ZB);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${8-k}" fill="${k%2?col:'#f6c21c'}" stroke="#a8561a" stroke-width="1"/>`;}});return g;},
 e4_card:(it,ZB)=>{let g='';g+=bq(ZB,it.x-0.3,it.x+0.3,it.y-0.42,it.y+0.42,'#b3202c');g+=bq(ZB,it.x-0.26,it.x+0.26,it.y-0.38,it.y+0.38,'#f4d57a');g+=bq(ZB,it.x-0.22,it.x+0.22,it.y-0.34,it.y+0.34,'#a31d2a');
  const c=proj(it.x,it.y,ZB),s=CAM.F/ZB;g+=`<circle cx="${c[0]}" cy="${c[1]-0.1*s}" r="${0.1*s}" fill="#f4d57a"/><text x="${c[0]}" y="${c[1]+0.12*s}" text-anchor="middle" font-size="${0.1*s}" fill="#f4d57a" font-family="Lora,serif" font-weight="700">Shubh</text><text x="${c[0]}" y="${c[1]+0.25*s}" text-anchor="middle" font-size="${0.1*s}" fill="#f4d57a" font-family="Lora,serif" font-weight="700">Vivah</text>`;return g;},
 e4_fan:(it,ZB)=>{const t=window.CURT||0,hub=proj(it.x,RM.H-0.1,it.z),rod=proj(it.x,RM.H,it.z),R=it.r*CAM.F/it.z;let g=`<line x1="${rod[0]}" y1="${rod[1]}" x2="${hub[0]}" y2="${hub[1]}" stroke="#3b2a20" stroke-width="4"/>`;
  for(let k=0;k<3;k++){const a=t*9+k*2.094,x=Math.cos(a)*R,y=Math.sin(a)*R*0.16;g+=`<line x1="${hub[0]}" y1="${hub[1]}" x2="${hub[0]+x}" y2="${hub[1]+y}" stroke="#d9cfc0" stroke-width="20" stroke-linecap="round" opacity=".8"/>`;}
  return g+`<ellipse cx="${hub[0]}" cy="${hub[1]}" rx="13" ry="9" fill="#5a4636"/>`;},
 e4_sofa:(it,ZB)=>{let g='';const {x0,x1,z0,z1,c}=it;g+=box(x0,x1,0,0.45,z0,z1,c);g+=box(x0,x1,0.45,1.05,z1-0.22,z1,mix(c,'#000',.12));g+=box(x0,x0+0.2,0,0.7,z0,z1,mix(c,'#000',.2));g+=box(x1-0.2,x1,0,0.7,z0,z1,mix(c,'#000',.2));const n=2,w=(x1-x0-0.4)/n;for(let k=0;k<n;k++)g+=box(x0+0.2+k*w+0.02,x0+0.2+(k+1)*w-0.02,0.45,0.58,z0+0.04,z1-0.22,mix(c,'#ffffff',.12));return g;},
 e4_diary:(it,ZB)=>{if(!(window.E4&&E4.diary))return'';return box(it.x0,it.x1,it.y,it.y+0.05,it.z0,it.z1,'#a8202c')+box(it.x0+0.02,it.x1-0.02,it.y+0.05,it.y+0.065,it.z0+0.02,it.z1-0.02,'#f1e6c8');}
});
ROOMS.sharma={wall:'#ecd7ae',side:'#d9bf93',floor:'#9a6a44',ceil:'#f4e9d0',items:[
  {t:'window',x0:-2.35,x1:-1.25,y0:1.05,y1:2.3,curtain:'#b8862a'},
  {t:'e4_door',x0:-0.6,x1:0.6},{t:'clock',x:0.0,y:2.5,r:0.2},{t:'e4_toran'},
  {t:'e4_card',x:1.55,y:1.8},{t:'frame',x0:0.85,x1:1.2,y0:1.4,y1:1.95},
  {t:'rug',x0:-1.5,x1:1.5,z0:3.2,z1:5.4,c:'#8a2f3a'},
  {t:'e4_sofa',x0:-2.0,x1:-0.15,z0:4.1,z1:5.1,c:'#7a3a2a'},
  {t:'box',x0:0.9,x1:2.6,y0:0,y1:0.45,z0:5.0,z1:6.1,c:'#2f6a6a'},{t:'box',x0:2.0,x1:2.5,y0:0.45,y1:0.75,z0:5.4,z1:5.9,c:'#d8a02a'},
  {t:'box',x0:-0.55,x1:0.05,y0:0,y1:0.5,z0:4.75,z1:5.25,c:'#6a4328'},{t:'e4_diary',x0:-0.5,x1:0.0,y:0.5,z0:4.8,z1:5.2},
  {t:'plant',x:2.35,z:4.6},{t:'e4_fan',x:0,z:3.9,r:0.62}]};

/* ---------------- hand props (walkBody holdFn: cx, cy at the hand, u hand unit) ---------------- */
const e4Diary=(cx,cy,u)=>{const w=0.2*u,h=0.28*u;return `<g transform="translate(${cx},${cy-h*0.35}) rotate(-8)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*0.06}" fill="#a8202c" stroke="#5e1018" stroke-width="${u*0.006}"/><rect x="${-w/2}" y="${-h/2}" width="${w*0.13}" height="${h}" fill="#7a1420"/><rect x="${-w*0.28}" y="${-h*0.34}" width="${w*0.62}" height="${h*0.2}" rx="${w*0.02}" fill="#e6c36a" opacity=".85"/></g>`;};
const e4Lifafa=(cx,cy,u)=>{const w=0.26*u,h=0.17*u;return `<g transform="translate(${cx},${cy-h*0.2}) rotate(6)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${u*0.006}" fill="#f6e6b8" stroke="#a8802a" stroke-width="${u*0.006}"/><path d="M${-w/2},${-h/2} L0,${h*0.08} L${w/2},${-h/2}" stroke="#a8802a" stroke-width="${u*0.006}" fill="none"/><rect x="${-w*0.09}" y="${-h*0.12}" width="${w*0.18}" height="${h*0.28}" fill="#b3202c"/></g>`;};
const e4Phone=(cx,cy,u)=>{const w=0.12*u,h=0.22*u;return `<g transform="translate(${cx},${cy-h*0.3}) rotate(-6)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*0.14}" fill="#15151c" stroke="#4a4a5a" stroke-width="${u*0.004}"/><rect x="${-w*0.43}" y="${-h*0.45}" width="${w*0.86}" height="${h*0.9}" rx="${w*0.08}" fill="#e9f1fa"/><rect x="${-w*0.43}" y="${-h*0.45}" width="${w*0.86}" height="${h*0.16}" fill="#0a66c2"/></g>`;};
const E4HOLD={diary:e4Diary,lifafa:e4Lifafa,phone:e4Phone};

/* ---------------- small helpers ---------------- */
function e4Chip(c,t){const k=clamp((t-(c.t0||0))/0.28,0,1);if(k<=0)return'';const sc=k<1?1+0.3*Math.sin(k*Math.PI)*(1-k)+(k-1)*0:1,size=c.size||30,w=c.text.length*size*0.56+36,h=size*1.5;
  return `<g transform="translate(${c.x},${c.y}) rotate(${c.rot||0}) scale(${(0.6+0.4*ease(k))*sc})" opacity="${ease(k)}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${c.bg||'#fff6e0'}" stroke="${c.edge||'#7a2a2a'}" stroke-width="3"/><text x="0" y="${size*0.36}" text-anchor="middle" font-size="${size}" fill="${c.fg||'#7a1a22'}" font-weight="800">${c.text}</text></g>`;}
function e4Chips(s,t){return (s.chips||[]).map(c=>e4Chip(c,t)).join('');}
const e4Lerp=(a,b,k)=>a+(b-a)*k;

/* ---------------- shot: room with people ---------------- */
EXTRA.e4_room=function(s,t){
  window.E4={diary:s.diary!==false};
  const R=room('sharma',t,{});roomCam();
  const e=ease(clamp(t/s.dur,0,1)),push=(s.zoom||1.1)*(1+(s.push==null?0.06:s.push)*e),pan=(s.pan||0)*e,fx=s.fx==null?360:s.fx,fy=s.fy==null?600:s.fy;
  const L=(s.people||[]).map(m=>{
    let X=m.x==null?0:m.x,Z=m.z==null?3.8:m.z,walk=false;
    if(m.path){const k=clamp((t-m.path.ta)/(m.path.tb-m.path.ta),0,1);X=e4Lerp(m.path.x0,m.path.x1,k);Z=e4Lerp(m.path.z0,m.path.z1,k);walk=k>0&&k<1;if(m.path.hide&&k<=0)return null;}
    return{m,X,Z,walk};}).filter(Boolean).sort((a,b)=>b.Z-a.Z);
  let bodies='';window.E4FACES=[];window.E4BODIES=[];
  for(const {m,X,Z,walk} of L){
    let P=getChar(m.char,Object.assign({},m.over||{},m.mood?{mood:m.mood}:{}));if(m.sit&&P.bottom.type==='dress')P=getChar(m.char,Object.assign({},m.over||{},m.mood?{mood:m.mood}:{},{bottom:{type:'pants',c:P.bottom.c}}));const tt=t+(m.toff||0);
    const hf=m.hold?E4HOLD[m.hold]:null;
    const o={Zc:Z,Xc:X,t:tt,walk,talk:m.talk,t0:m.t0,t1:m.t1,glance:m.look,lean:(m.lean||0)+Math.sin(t*0.9+(m.x||0)*3)*1.7,idle:1+(m.x||0)*2,hold:hf?1:0,holdFn:hf,both:m.shrug,bend:m.bend,spread:m.spread,gest:m.gest||(m.talk&&!m.sit&&!m.path&&m.gesticulate!==false?1:0),stride:m.stride};
    bodies+=m.sit?seatedBody(P,o):walkBody(P,o);
    {const scl=P.height/1.7,hp=proj(X,1.8*scl,Z),sh=m.sit?0.47*scl*CAM.F/Z:0,rr=0.17*scl*CAM.F/Z;window.E4FACES.push({x:(hp[0]-fx)*push+fx-pan,y:(hp[1]+sh-fy)*push+fy,r:rr*push});const ft=proj(X,0,Z),bw=0.3*scl*CAM.F/Z;window.E4BODIES.push({x0:(hp[0]-bw-fx)*push+fx-pan,x1:(hp[0]+bw-fx)*push+fx-pan,y0:(hp[1]+sh-rr-fy)*push+fy,y1:(ft[1]-fy)*push+fy});}
  }
  const chips=e4Chips(s,t);
  return `<g transform="translate(${fx},${fy}) scale(${push}) translate(${-fx},${-fy})"><g transform="translate(${-pan*0.45},0)">${R.back}</g><g transform="translate(${-pan},0)">${bodies}</g><g transform="translate(${-pan*1.7},0)">${R.front}</g></g>${chips}`;
};

/* ---------------- shot: closeup with mood + prop ---------------- */
EXTRA.e4_close=function(s,t,P){
  window.E4={diary:false};
  window.E4FACES=[{x:360,y:470+(s.dy||0),r:150}];window.E4BODIES=[{x0:40,x1:680,y0:320,y1:1280}];
  const s2=Object.assign({},s,{place:s.place||'room:sharma',prop:'none'});
  const PP=getChar(s.char,Object.assign({},s.over||{},s.mood?{mood:s.mood}:{}));
  let g=shotCloseup(s2,t,PP);
  if(s.hold){ // two hands holding a prop at the bottom of the frame
    const k=ease(clamp(t/0.5,0,1)),y=1010-k*150;
    g+=`<g transform="translate(${(1-k)*60},${(1-k)*50})"><g transform="translate(520,${y-250}) rotate(-8) scale(.72)">${s.hold==='diary'?`<rect x="-150" y="-120" width="300" height="400" rx="14" fill="#a8202c" stroke="#5e1018" stroke-width="6"/><rect x="-150" y="-120" width="40" height="400" fill="#7a1420"/><rect x="-80" y="-60" width="190" height="70" rx="8" fill="#e6c36a" opacity=".9"/>`:''}</g>${handSVG(PP,470,y-10,820,-1)}${handSVG(PP,590,y-40,820,1)}</g>`;
  }
  return g+e4Chips(s,t);
};

/* ---------------- shot: top-down diary insert; pen writes the entries ---------------- */
EXTRA.e4_diary=function(s,t){
  const e=ease(clamp(t/s.dur,0,1)),z=(s.zoom||0.92)*(1+0.05*e),cx=360,cy=560;
  let g=`<rect width="720" height="1280" fill="#7a4e2c"/>`;for(let i=0;i<8;i++)g+=`<rect x="0" y="${i*170}" width="720" height="3" fill="#4a2c16" opacity=".45"/><rect x="0" y="${i*170+60}" width="720" height="130" fill="${i%2?'#86562f':'#80512d'}" opacity=".5"/>`;
  g+=`<rect width="720" height="1280" fill="url(#vig)"/>`;
  let d=`<g transform="rotate(${s.rot==null?-3:s.rot})"><rect x="-300" y="-215" width="600" height="440" rx="18" fill="#000" opacity=".28" transform="translate(10,14)" filter="url(#b6)"/><rect x="-296" y="-212" width="592" height="424" rx="16" fill="#8e1a26" stroke="#4e0c14" stroke-width="5"/>`;
  d+=`<rect x="-280" y="-196" width="272" height="392" rx="6" fill="#f3e9cf"/><rect x="8" y="-196" width="272" height="392" rx="6" fill="#f8f0d8"/><rect x="-10" y="-196" width="20" height="392" fill="#8a7a58" opacity=".35"/>`;
  for(let i=0;i<10;i++){const y=-150+i*36;d+=`<line x1="-270" y1="${y}" x2="-18" y2="${y}" stroke="#b7c4d6" stroke-width="1.6"/><line x1="18" y1="${y}" x2="270" y2="${y}" stroke="#b7c4d6" stroke-width="1.6"/>`;}
  d+=`<line x1="40" y1="-190" x2="40" y2="190" stroke="#d98080" stroke-width="2"/><line x1="-250" y1="-190" x2="-250" y2="190" stroke="#d98080" stroke-width="2"/>`;
  d+=`<text x="144" y="-160" text-anchor="middle" font-size="25" fill="#b3202c" font-family="Lora,serif" font-weight="700">Vyavhar ka hisaab</text>`;
  (s.old||[]).forEach((r,i)=>{d+=`<text x="-246" y="${-110+i*36}" font-size="19" fill="#3a4a8a" opacity=".55" font-family="Lora,serif" font-weight="700">${r}</text>`;});
  let penPt=null;
  (s.entries||[]).forEach((en,i)=>{const y=-110+i*36*(en.gap||1.35),x0=50,wid=en.w||220,k=clamp((t-en.t0)/(en.t1-en.t0),0,1);if(t<en.t0)return;
    d+=`<clipPath id="e4c${i}"><rect x="${x0-6}" y="${y-30}" width="${(wid+10)*ease(k)}" height="40"/></clipPath><g clip-path="url(#e4c${i})"><text x="${x0}" y="${y}" font-size="${en.size||21}" fill="#1f2a6a" font-family="Lora,serif" font-weight="700">${en.txt}</text></g>`;
    if(k>0&&k<1)penPt=[x0+wid*ease(k),y];
    if(en.amt){const k2=clamp((t-en.t1)/0.5,0,1);if(en.ret!==false){}}
    if(en.circle&&t>en.t1){const k2=clamp((t-en.t1)/0.55,0,1),L=700;d+=`<ellipse cx="${en.circle.x}" cy="${y-8}" rx="${en.circle.rx||58}" ry="22" fill="none" stroke="#c8302e" stroke-width="4" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-ease(k2))}" transform="rotate(-3 ${en.circle.x} ${y})"/>`;}
    if(en.blank&&t>en.t1){d+=`<text x="50" y="${y+34}" font-size="17" fill="#7a7a8a" font-family="Inter,sans-serif" font-weight="600">wapsi:</text><line x1="112" y1="${y+34}" x2="230" y2="${y+34}" stroke="#7a7a8a" stroke-width="2" stroke-dasharray="6 6"/>`;}
  });
  if(penPt){const [px,py]=penPt;d+=`<g transform="translate(${px+4},${py+2}) rotate(28)"><rect x="-5" y="-250" width="12" height="236" rx="5" fill="#1f2a6a" stroke="#0d1440" stroke-width="2"/><rect x="-5" y="-250" width="12" height="40" rx="5" fill="#c9983c"/><path d="M-5,-14 L7,-14 L1,10Z" fill="#d8d8e0"/><ellipse cx="0" cy="-262" rx="42" ry="30" fill="${s.skin||'#a8734c'}" stroke="#4a2a16" stroke-width="3" transform="rotate(-18)"/></g>`;}
  d+='</g>';
  g+=`<g transform="translate(${cx},${cy}) scale(${z}) translate(${-(s.fx==null?0:s.fx)},${-(s.fy==null?0:s.fy)})">${d}</g>`;
  return g+e4Chips(s,t);
};

/* ---------------- shot: phone 5,000 vs diary 31 (hook) ---------------- */
EXTRA.e4_split=function(s,t){
  const e=ease(clamp(t/s.dur,0,1)),n=Math.round(5000*ease(clamp(t/1.0,0,1)));
  let g=`<rect width="720" height="1280" fill="#efe1c4"/><rect width="720" height="1280" fill="url(#vig)"/>`;
  g+=`<g transform="translate(205,505) rotate(-3) scale(${0.8*(1+0.03*e)})"><rect x="-130" y="-240" width="260" height="480" rx="34" fill="#15151c" stroke="#3a3a48" stroke-width="5"/><rect x="-116" y="-224" width="232" height="448" rx="22" fill="#eef3f8"/><rect x="-116" y="-224" width="232" height="62" rx="22" fill="#0a66c2"/><text x="-96" y="-183" font-size="30" fill="#fff" font-weight="800">LinkedIn</text><circle cx="0" cy="-90" r="36" fill="#9cb3c9"/><rect x="-60" y="-40" width="120" height="14" rx="7" fill="#c9d4df"/><text x="0" y="60" text-anchor="middle" font-size="62" fill="#0a3c75" font-weight="800">${n.toLocaleString('en-IN')}</text><text x="0" y="98" text-anchor="middle" font-size="23" fill="#4a5a6a" font-weight="600">connections</text></g>`;
  const k=clamp((t-0.9)/0.5,0,1);
  g+=`<g transform="translate(520,505) rotate(3) scale(${0.8*(1+0.03*e)})"><rect x="-130" y="-170" width="260" height="360" rx="14" fill="#000" opacity=".25" transform="translate(8,12)" filter="url(#b6)"/><rect x="-128" y="-190" width="256" height="380" rx="14" fill="#a8202c" stroke="#5e1018" stroke-width="5"/><rect x="-128" y="-190" width="34" height="380" fill="#7a1420"/><rect x="-70" y="-140" width="170" height="64" rx="8" fill="#e6c36a"/><text x="15" y="-96" text-anchor="middle" font-size="26" fill="#5e1018" font-family="Lora,serif" font-weight="700">Laal diary</text><text x="15" y="40" text-anchor="middle" font-size="${90*(0.6+0.4*ease(k))}" fill="#fff0c8" font-weight="800" opacity="${ease(k)}">31</text><text x="15" y="86" text-anchor="middle" font-size="26" fill="#fff0c8" font-weight="600" opacity="${ease(k)}">naam</text></g>`;
  g+=`<text x="360" y="690" text-anchor="middle" font-size="40" fill="#6b4a2c" font-weight="800">VS</text>`;
  return g+e4Chips(s,t);
};

/* ---------------- shot: text card / counter / comment box ---------------- */
EXTRA.e4_card=function(s,t){
  const k=ease(clamp(t/0.4,0,1));let g=s.bg==='room'?room('sharma',t,{}).back:`<rect width="720" height="1280" fill="#efe1c4"/>`;
  g+=`<rect width="720" height="1280" fill="url(#vig)"/><rect width="720" height="1280" fill="#2a1608" opacity="${s.bg==='room'?0.35:0}"/>`;
  const cw=s.w||620,ch=s.h||360,y=s.y||430;
  if(s.nocard)return g+`<rect width="720" height="1280" fill="#2a1608" opacity=".45"/>`;
  g+=`<g transform="translate(360,${y}) scale(${0.85+0.15*k})" opacity="${k}"><rect x="${-cw/2}" y="${-ch/2}" width="${cw}" height="${ch}" rx="26" fill="#fff6e0" stroke="#7a2a2a" stroke-width="5"/>`;
  let yy=-ch/2+(s.top||70);(s.lines||[]).forEach(l=>{g+=`<text x="0" y="${yy}" text-anchor="middle" font-size="${l.size||40}" fill="${l.hi?'#b3202c':'#3a2a1a'}" font-weight="800">${l.txt}</text>`;yy+=(l.size||40)*1.4;});
  if(s.counter){const c=s.counter,kk=ease(clamp((t-(c.t0||0.3))/(c.dur||1.0),0,1)),v=Math.round(c.to*kk);g+=`<text x="0" y="${ch/2-70}" text-anchor="middle" font-size="${c.size||84}" fill="#1f6a3a" font-weight="800">\u20b9${v.toLocaleString('en-IN')}</text>`;}
  if(s.box){const typed=(s.box.text||'').slice(0,Math.floor(clamp((t-0.6)/1.4,0,1)*(s.box.text||'').length));g+=`<rect x="${-cw/2+30}" y="${ch/2-110}" width="${cw-60}" height="70" rx="14" fill="#fff" stroke="#8a7a68" stroke-width="3"/><text x="${-cw/2+52}" y="${ch/2-64}" font-size="28" fill="${typed?'#2a2a3a':'#9a9aaa'}" font-weight="600">${typed||s.box.ph||''}</text>`;}
  g+=`</g>`;
  if(s.env){for(let i=0;i<s.env;i++){const kk=ease(clamp((t-0.1*i)/0.4,0,1));g+=`<g transform="translate(${95+i*106},${y+ch/2+95-24*kk}) rotate(${(i%2?5:-5)}) scale(1.7)" opacity="${kk}"><rect x="-26" y="-17" width="52" height="34" rx="3" fill="#f6e6b8" stroke="#a8802a" stroke-width="3"/><path d="M-26,-17 L0,3 L26,-17" stroke="#a8802a" stroke-width="3" fill="none"/></g>`;}}
  return g+e4Chips(s,t);
};

/* ---------------- designed cards (Dec 2026): takeaway / step / comment / cash ---------------- */
const e4Back=(s,t)=>{const R=room('sharma',t,{});return R.back+`<rect width="720" height="1280" fill="#2a1608" opacity=".62"/><rect width="720" height="1280" fill="url(#vig)"/>`;};
const e4Pop=(t,t0,d)=>{const k=clamp((t-t0)/(d||0.4),0,1),c=1.70158;return k<=0?0:1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);}; // easeOutBack (0 -> ~1)
const e4Fade=(t,t0,d)=>clamp((t-t0)/(d||0.3),0,1);
const E4CARD={
 takeaway:(s,t)=>{
  const cw=590,ch=480,y=s.y||525,p=e4Pop(t,0,0.5),L=s.lines||[];let g=e4Back(s,t);
  g+=`<g transform="translate(360,${y}) scale(${Math.max(0.01,0.8+0.2*p)})" opacity="${e4Fade(t,0,0.25)}"><rect x="${-cw/2+8}" y="${-ch/2+12}" width="${cw}" height="${ch}" rx="30" fill="#000" opacity=".3"/><rect x="${-cw/2}" y="${-ch/2}" width="${cw}" height="${ch}" rx="30" fill="#fff6e0" stroke="#7a2a2a" stroke-width="6"/><rect x="${-cw/2+14}" y="${-ch/2+14}" width="${cw-28}" height="${ch-28}" rx="22" fill="none" stroke="#c9983c" stroke-width="3"/>`;
  for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]])g+=`<circle cx="${sx*(cw/2-30)}" cy="${sy*(ch/2-30)}" r="11" fill="#f08a1c" stroke="#a8561a" stroke-width="2"/><circle cx="${sx*(cw/2-30)}" cy="${sy*(ch/2-30)}" r="5" fill="#f6c21c"/>`;
  g+=`<g transform="translate(0,${-ch/2-4})"><path d="M-150,-26 h300 l22,26 l-22,26 h-300 l-22,-26 l22,-26Z" fill="#b3202c" stroke="#5e1018" stroke-width="4"/><text x="0" y="9" text-anchor="middle" font-size="27" fill="#fff0c8" font-weight="800" letter-spacing="1.5">KAAM KI BAAT</text></g>`;
  let yy=-ch/2+105;L.forEach((l,i)=>{const k=e4Fade(t,0.35+i*0.28,0.3),sz=l.size||48;
   if(l.mark){const m=clamp((t-(0.35+i*0.28+0.55))/0.5,0,1);g+=`<rect x="${-sz*l.txt.length*0.29-10}" y="${yy-sz*0.82}" width="${(sz*l.txt.length*0.58+20)*ease(m)}" height="${sz*1.05}" rx="8" fill="#f7d54a" opacity=".75"/>`;}
   g+=`<text x="0" y="${yy+(1-k)*14}" text-anchor="middle" font-size="${sz}" fill="${l.hi?'#b3202c':'#3a2a1a'}" font-weight="800" opacity="${k}">${l.txt}</text>`;yy+=sz*1.42;});
  g+=`<g transform="translate(0,${ch/2-62})" opacity="${e4Fade(t,1.6,0.4)}"><rect x="-26" y="-26" width="52" height="52" rx="6" fill="#a8202c" stroke="#5e1018" stroke-width="3"/><rect x="-26" y="-26" width="9" height="52" fill="#7a1420"/><rect x="-8" y="-14" width="26" height="12" rx="2" fill="#e6c36a"/></g></g>`;
  return g;},
 step:(s,t)=>{
  const cw=590,ch=440,y=s.y||520,p=e4Pop(t,0,0.5);let g=e4Back(s,t);
  g+=`<g transform="translate(360,${y}) scale(${Math.max(0.01,0.8+0.2*p)})" opacity="${e4Fade(t,0,0.25)}"><rect x="${-cw/2+8}" y="${-ch/2+12}" width="${cw}" height="${ch}" rx="30" fill="#000" opacity=".3"/><rect x="${-cw/2}" y="${-ch/2}" width="${cw}" height="${ch}" rx="30" fill="#fff6e0" stroke="#7a2a2a" stroke-width="6"/><rect x="${-cw/2+14}" y="${-ch/2+14}" width="${cw-28}" height="${ch-28}" rx="22" fill="none" stroke="#c9983c" stroke-width="3"/>`;
  const bp=e4Pop(t,0.2,0.5);g+=`<g transform="translate(${-cw/2+86},${-ch/2+96}) scale(${Math.max(0.01,bp)})"><circle r="58" fill="#b3202c" stroke="#5e1018" stroke-width="5"/><text x="0" y="22" text-anchor="middle" font-size="68" fill="#fff0c8" font-weight="800">1</text></g>`;
  g+=`<text x="70" y="${-ch/2+84}" text-anchor="middle" font-size="40" fill="#3a2a1a" font-weight="800" opacity="${e4Fade(t,0.4)}">Is hafte</text><text x="70" y="${-ch/2+148}" text-anchor="middle" font-size="42" fill="#b3202c" font-weight="800" opacity="${e4Fade(t,0.6)}">kisi ki madad karo</text>`;
  g+=`<line x1="${-cw/2+50}" y1="${-ch/2+190}" x2="${cw/2-50}" y2="${-ch/2+190}" stroke="#c9983c" stroke-width="3" stroke-dasharray="4 10"/>`;
  g+=`<g transform="translate(${-cw/2+96},${40})"><rect x="-40" y="-40" width="80" height="80" rx="12" fill="#fff" stroke="#3a2a1a" stroke-width="6"/><path d="M-22,2 L-6,20 L26,-24" fill="none" stroke="#1f9a4a" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="${90*(1-ease(clamp((t-1.1)/0.45,0,1)))}"/></g><text x="62" y="52" text-anchor="middle" font-size="44" fill="#3a2a1a" font-weight="800" opacity="${e4Fade(t,0.9)}">aur diary mein</text><text x="62" y="108" text-anchor="middle" font-size="44" fill="#3a2a1a" font-weight="800" opacity="${e4Fade(t,1.0)}">likh lo</text></g>`;
  return g;},
 comment:(s,t)=>{
  const cw=600,ch=520,y=s.y||525,p=e4Pop(t,0,0.5);let g=e4Back(s,t);const rowsC=[['Maa','#d8504a','Mere 31 mein sabse upar'],['Papa','#4f78b4','Sabse pehle wahi'],['Mishra ji','#2f7a8a','Unhone bahut kiya']];
  g+=`<g transform="translate(360,${y}) scale(${Math.max(0.01,0.8+0.2*p)})" opacity="${e4Fade(t,0,0.25)}"><rect x="${-cw/2+8}" y="${-ch/2+12}" width="${cw}" height="${ch}" rx="30" fill="#000" opacity=".3"/><rect x="${-cw/2}" y="${-ch/2}" width="${cw}" height="${ch}" rx="30" fill="#fff6e0" stroke="#7a2a2a" stroke-width="6"/>`;
  g+=`<text x="0" y="${-ch/2+68}" text-anchor="middle" font-size="42" fill="#3a2a1a" font-weight="800">Tumhare 31 mein</text><text x="0" y="${-ch/2+124}" text-anchor="middle" font-size="48" fill="#b3202c" font-weight="800">kaun kaun hain?</text>`;
  rowsC.forEach((r,i)=>{const k=e4Pop(t,0.45+i*0.4,0.4),yy=-ch/2+190+i*78;if(k<=0)return;
   g+=`<g transform="translate(${(1-clamp(k,0,1))*60},${yy})" opacity="${clamp(k,0,1)}"><circle cx="${-cw/2+62}" cy="0" r="26" fill="${r[1]}"/><text x="${-cw/2+62}" y="9" text-anchor="middle" font-size="26" fill="#fff" font-weight="800">${r[0][0]}</text><rect x="${-cw/2+102}" y="-30" width="${cw-170}" height="60" rx="30" fill="#f2e6cc" stroke="#d6c39a" stroke-width="2"/><text x="${-cw/2+124}" y="-4" font-size="19" fill="#7a2a2a" font-weight="800">${r[0]}</text><text x="${-cw/2+124}" y="20" font-size="21" fill="#3a2a1a" font-weight="600">${r[2]}</text><path d="M${cw/2-64},-8 c-8,-12 -24,-2 -12,10 l12,12 l12,-12 c12,-12 -4,-22 -12,-10z" fill="#d8304a"/></g>`;});
  const txt='Mere 31 mein...',n=Math.floor(clamp((t-1.9)/1.2,0,1)*txt.length),cur=(Math.floor(t*2.5)%2===0)?'|':'';
  g+=`<rect x="${-cw/2+30}" y="${ch/2-96}" width="${cw-60}" height="66" rx="33" fill="#fff" stroke="#8a7a68" stroke-width="3"/><text x="${-cw/2+60}" y="${ch/2-54}" font-size="28" fill="${n?'#2a2a3a':'#9a9aaa'}" font-weight="600">${n?txt.slice(0,n):'Comment mein likho'}${cur}</text></g>`;
  return g;},
 cash:(s,t)=>{
  let g=e4Back(s,t);const cx=360,y=s.y||470,k=clamp((t-(s.t0||0.15))/(s.dur0||1.0),0,1),v=Math.round(230000*ease(k)),p=e4Pop(t,0,0.4);
  g+=`<g transform="translate(360,${y}) scale(${Math.max(0.01,0.85+0.15*p)})"><rect x="-290" y="-150" width="590" height="320" rx="30" fill="#000" opacity=".3" transform="translate(8,12)"/><rect x="-295" y="-160" width="590" height="320" rx="30" fill="#fff6e0" stroke="#7a2a2a" stroke-width="6"/><rect x="-281" y="-146" width="562" height="292" rx="22" fill="none" stroke="#c9983c" stroke-width="3"/><text x="0" y="-82" text-anchor="middle" font-size="46" fill="#b3202c" font-weight="800">Kul</text><text x="0" y="46" text-anchor="middle" font-size="${k>=1?96:88}" fill="#1f6a3a" font-weight="800">\u20b9${v.toLocaleString('en-IN')}</text></g>`;
  for(let i=0;i<7;i++){const kk=e4Pop(t,0.1+i*0.12,0.45),sx=105+i*85,sy=y+235-12*Math.sin(i*2),rot=(i%2?7:-7)+i*2;if(kk<=0)continue;
   g+=`<g transform="translate(${sx},${sy}) rotate(${rot}) scale(${1.9*Math.max(0.01,kk)})"><rect x="-26" y="-17" width="52" height="34" rx="3" fill="#f6e6b8" stroke="#a8802a" stroke-width="2.5"/><path d="M-26,-17 L0,3 L26,-17" stroke="#a8802a" stroke-width="2.5" fill="none"/><rect x="-5" y="-4" width="10" height="12" fill="#b3202c"/></g>`;}
  if(k>=1){const tt=t-((s.t0||0.15)+(s.dur0||1.0));for(let i=0;i<10;i++){const a=i*0.628+0.3,d=60+tt*200,al=clamp(1-tt*1.4,0,1);g+=`<circle cx="${360+Math.cos(a)*(d+130)}" cy="${y+Math.sin(a)*(d*0.6+60)-10}" r="${7-tt*3}" fill="#f6c21c" stroke="#a8802a" stroke-width="2" opacity="${al}"/>`;}}
  return g;}
};
const _card0=EXTRA.e4_card;
EXTRA.e4_card=function(s,t){return (s.kind&&E4CARD[s.kind])?E4CARD[s.kind](s,t)+e4Chips(s,t):_card0(s,t);};
