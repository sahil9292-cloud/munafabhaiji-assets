/* kit2d/src/characters.js -- INDEX
   PRESETS (munafa, maa, beta, dada, bachchi, dukaandar) -> add new people here (only data)
   finalize(P)      derive shade colors
   expr(t,o)        blink/talk/brow/glance state from time
   headFront(P,ex)  front face (local coords, ~300 tall, centred)
   closeupBody(P,t) neck+shoulders+torso for close-ups (abs coords, centre x=345)
   closeupProp(P,kind,t) kulhad | phone
   walkBody(P,o)    full body facing camera; o={Zc,Xc,t,walk:true|false}  (uses CAM)
*/
const PRESETS={
  munafa:{skin:'#b9835a',hair:{style:'short',c:'#1c1512'},stache:'#1c1512',top:{type:'shirt',c:'#c9983c'},bottom:{type:'pants',c:'#3a3f5c'},shoe:'#2b1d17',height:1.7},
  maa:{skin:'#b17b55',hair:{style:'bun',c:'#241a16',streak:'#b8b2ac'},bindi:'#d4402e',earrings:'#e6b43c',lip:'#a8463c',brow:{w:.8,arch:6},top:{type:'saree',c:'#a31d33',saree:'#e2d3b0',border:'#a31d33'},bottom:{type:'dress',c:'#e2d3b0'},shoe:'#6a4a3a',height:1.58,faceW:.96,bangles:'#e6b43c'},
  beta:{skin:'#a8734c',hair:{style:'spiky',c:'#1c1512'},top:{type:'tee',c:'#2f8f8a'},bottom:{type:'pants',c:'#2f3550'},shoe:'#e8e0cc',height:1.62,faceW:.94},
  dada:{skin:'#9a6a46',hair:{style:'bald',c:'#d8d4cc'},stache:'#d8d4cc',specs:true,top:{type:'kurta',c:'#efe8d8'},bottom:{type:'pants',c:'#e8e0cc'},shoe:'#5a4a3a',height:1.64,brow:{w:1.2,arch:0},browC:'#c8c4bc'},
  bachchi:{skin:'#b98860',hair:{style:'pigtails',c:'#1c1512'},bindi:'#d4402e',earrings:'#e6b43c',lip:'#b0584a',top:{type:'frock',c:'#d85a8a'},bottom:{type:'dress',c:'#d85a8a'},shoe:'#c8402e',height:1.15,headScale:1.18,brow:{w:.7,arch:5}},
  dukaandar:{skin:'#a8734c',hair:{style:'short',c:'#2a211c'},stache:'#2a211c',beard:true,top:{type:'shirt',c:'#6aa56b'},bottom:{type:'pants',c:'#3a3f5c'},shoe:'#2b1d17',height:1.7,apron:'#f4efe0'}
};

Object.assign(PRESETS,{
  chacha:{skin:'#a06c48',hair:{style:'short',c:'#2a211c',},stache:'#2a211c',top:{type:'kurta',c:'#5f8f9a'},bottom:{type:'pants',c:'#e8e0cc'},shoe:'#4a3a2e',height:1.68,faceW:1.04},
  dadi:{skin:'#a8734c',hair:{style:'bun',c:'#e2ded6'},specs:true,bindi:'#b8362a',lip:'#9a5a48',brow:{w:.8,arch:3},browC:'#c8c4bc',top:{type:'saree',c:'#6a4a8a',saree:'#d8cfe6',border:'#6a4a8a'},bottom:{type:'dress',c:'#d8cfe6'},shoe:'#6a4a3a',height:1.5,faceW:.98,bangles:'#d8d4cc'},
  seth:{skin:'#b58a62',hair:{style:'bald',c:'#2a211c'},stache:'#2a211c',top:{type:'kurta',c:'#e4b448'},bottom:{type:'pants',c:'#f2ead8'},shoe:'#3a2a20',height:1.68,faceW:1.1,headScale:1.04},
  teacher:{skin:'#b8845c',hair:{style:'bun',c:'#1c1512'},specs:true,bindi:'#2a2a6a',earrings:'#e6b43c',lip:'#a8463c',brow:{w:.85,arch:5},top:{type:'saree',c:'#2f7a5a',saree:'#4a9a72',border:'#e8d8a0'},bottom:{type:'dress',c:'#4a9a72'},shoe:'#3a2a20',height:1.62,faceW:.95,bangles:'#e6b43c'},
  bhabhi:{skin:'#c09068',hair:{style:'bun',c:'#1c1512'},bindi:'#c8302e',earrings:'#e6b43c',lip:'#b0463c',brow:{w:.8,arch:6},top:{type:'saree',c:'#d8742a',saree:'#e89a3a',border:'#8a2f2a'},bottom:{type:'dress',c:'#e89a3a'},shoe:'#6a4a3a',height:1.6,faceW:.95,bangles:'#e6b43c'},
  yuva:{skin:'#b58058',hair:{style:'spiky',c:'#241a16'},top:{type:'tee',c:'#c8402e'},bottom:{type:'pants',c:'#2a2f48'},shoe:'#f0ead8',height:1.74},
  chhotu:{skin:'#b98860',hair:{style:'short',c:'#1c1512'},top:{type:'tee',c:'#3a78c0'},bottom:{type:'pants',c:'#d8cfa8'},shoe:'#c8402e',height:1.2,headScale:1.16,faceW:.98,brow:{w:.7,arch:3}},
  delivery:{skin:'#a8734c',hair:{style:'cap',c:'#e0702a'},top:{type:'tee',c:'#e0702a'},bottom:{type:'pants',c:'#2a2f48'},shoe:'#2b1d17',height:1.7},
  boss:{skin:'#c09068',hair:{style:'short',c:'#1c1512'},specs:true,top:{type:'shirt',c:'#dfe6ee'},bottom:{type:'pants',c:'#2a2f48'},shoe:'#1c1612',height:1.74}
});
function finalize(P){
  const f=Object.assign({},P);
  f.skinD=mix(f.skin,'#4a2a16',.25);f.skinDD=mix(f.skin,'#2a140a',.45);f.skinL=mix(f.skin,'#ffffff',.2);
  f.hair=f.hair||{style:'short',c:'#1c1512'};
  const t=f.top||{type:'shirt',c:'#c9983c'};f.top=Object.assign({},t);f.top.d=mix(t.c,'#000000',.2);f.top.l=mix(t.c,'#ffffff',.18);
  f.bottom=f.bottom||{type:'pants',c:'#3a3f5c'};f.bottom=Object.assign({},f.bottom);f.bottom.d=mix(f.bottom.c,'#000000',.28);
  f.shoe=f.shoe||'#2b1d17';f.height=f.height||1.7;f.headScale=f.headScale||1;f.faceW=f.faceW||1;
  f.browC=f.browC||f.hair.c;
  return f;
}
function getChar(name,over){return finalize(Object.assign({},PRESETS[name]||PRESETS.munafa,over||{}));}

function expr(t,o={}){
  let blink=1;for(const b of (o.blinks||[0.9,2.9,4.1,6.2,8.4])){const d=Math.abs(t-b);if(d<0.09)blink=Math.min(blink,0.08+(d/0.09)*0.92);}
  const talkOn=o.talk&&t>(o.t0||0.35)&&t<(o.t1||1e9);
  const talk=talkOn?Math.abs(Math.sin(t*11.5))*(0.45+0.55*Math.sin(t*2.7)**2):0;
  const brow=Math.max(0,Math.sin(t*2.1))*4+(o.talk&&t>1.5&&t<2.1?3:0);
  return{blink,talk,brow,glance:Math.sin(t*1.3)*2.5};
}

/* ---------------- hair (front) -> {back, front} ---------------- */
function hairSVG(P){
  const h=P.hair,c=h.c,hl=mix(c,'#ffffff',.3);let back='',front='';
  const cap=`M-114,-20 C-126,-128 -62,-180 4,-176 C70,-180 128,-130 114,-20 C102,-70 74,-98 30,-104 C0,-80 -30,-96 -52,-98 C-82,-90 -102,-62 -114,-20Z`;
  const sides=`<path d="M-114,-20 C-112,-10 -108,0 -104,10 C-104,-20 -108,-40 -114,-20Z" fill="${c}"/><path d="M114,-20 C112,-10 108,0 104,10 C104,-20 108,-40 114,-20Z" fill="${c}"/>`;
  if(h.style==='short'){front=`<path d="${cap}" fill="${c}"/><path d="M-70,-130 C-40,-160 20,-166 60,-148" stroke="${hl}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/>${sides}`;}
  else if(h.style==='desi'){front=`<path d="M-114,-18 C-132,-118 -100,-172 -56,-176 C-34,-218 70,-224 108,-162 C130,-130 122,-70 114,-18 C106,-68 88,-98 52,-112 C14,-94 -34,-98 -60,-118 C-90,-100 -108,-68 -114,-18Z" fill="${c}"/><path d="M-56,-176 C-64,-156 -64,-136 -60,-118" stroke="${P.skinDD}" stroke-width="4" fill="none"/><path d="M-46,-164 C-6,-204 62,-200 96,-156 M-44,-144 C-6,-176 50,-176 86,-140 M-70,-160 C-92,-140 -104,-112 -108,-80" stroke="${hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/><path d="M-112,-30 L-106,34 L-96,4Z M112,-30 L106,34 L96,4Z" fill="${c}"/>`;}
  else if(h.style==='spiky'){let s='M-112,-30 ';const n=9;for(let i=0;i<=n;i++){const x=-112+224*i/n;const y=-120-(i%2?42:12)-Math.sin(i/n*Math.PI)*34;s+=`L${x.toFixed(1)},${y.toFixed(1)} `;}s+='L112,-30 C100,-80 70,-100 30,-106 C0,-84 -30,-98 -52,-100 C-82,-92 -100,-66 -112,-30Z';front=`<path d="${s}" fill="${c}"/>${sides}`;}
  else if(h.style==='bun'){back=`<circle cx="0" cy="-190" r="42" fill="${c}"/><circle cx="-8" cy="-198" r="18" fill="${hl}" opacity=".25"/>`;front=`<path d="${cap}" fill="${c}"/><path d="M0,-176 C-6,-150 -4,-120 -10,-100" stroke="${P.skinDD}" stroke-width="4" fill="none"/><path d="M-52,-150 C-30,-170 -8,-174 8,-172" stroke="${h.streak||hl}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>`;}
  else if(h.style==='bald'){front=`<path d="M-112,-40 C-114,-20 -112,10 -104,26 C-104,0 -106,-20 -108,-34Z" fill="${c}"/><path d="M112,-40 C114,-20 112,10 104,26 C104,0 106,-20 108,-34Z" fill="${c}"/><path d="M-40,-132 C-20,-146 20,-146 40,-132" stroke="#fff" stroke-width="9" fill="none" opacity=".18" stroke-linecap="round"/>`;}
  else if(h.style==='pigtails'){back=`<ellipse cx="-132" cy="-6" rx="26" ry="62" fill="${c}" transform="rotate(8 -132 -6)"/><ellipse cx="132" cy="-6" rx="26" ry="62" fill="${c}" transform="rotate(-8 132 -6)"/><circle cx="-130" cy="-60" r="11" fill="#e6b43c"/><circle cx="130" cy="-60" r="11" fill="#e6b43c"/>`;front=`<path d="${cap}" fill="${c}"/><path d="M-100,-80 C-60,-40 -40,-96 0,-110 C40,-96 60,-40 100,-80 C80,-130 40,-110 0,-112 C-40,-110 -80,-130 -100,-80Z" fill="${c}"/>${sides}`;}
  else if(h.style==='cap'){front=`<path d="M-108,-60 C-110,-150 -50,-176 0,-176 C50,-176 110,-150 108,-60 C80,-80 40,-86 0,-86 C-40,-86 -80,-80 -108,-60Z" fill="#f4efe0" stroke="#cfc6b0" stroke-width="3"/><path d="M-100,-66 C-60,-86 60,-86 100,-66" stroke="#cfc6b0" stroke-width="4" fill="none"/>`;}
  return{back,front};
}

/* ---------------- face ---------------- */
function headFront(P,ex){
  const SK=P.skin,SD=P.skinD,SDD=P.skinDD,SL=P.skinL;const {blink:op,talk,brow,glance}=ex;
  const face='M0,-150 C70,-150 108,-95 106,-20 C105,50 85,120 40,150 C20,162 -20,162 -40,150 C-85,120 -105,50 -106,-20 C-108,-95 -70,-150 0,-150 Z';
  const H=hairSVG(P);const TN0=(P.turn||0)*12;let c=`<g transform="translate(${TN0},0)">${H.back}</g>`;
  const TN=P.turn||0;for(const s of [-1,1]){if(Math.abs(TN)>0.3&&Math.sign(TN)===s)continue;c+=`<ellipse cx="${s*108}" cy="12" rx="19" ry="38" fill="${s<0?SK:SD}"/><ellipse cx="${s*110}" cy="14" rx="9" ry="22" fill="${SDD}" opacity=".5"/>`;if(P.earrings)c+=`<circle cx="${s*109}" cy="56" r="9" fill="${P.earrings}" stroke="${mix(P.earrings,'#000',.35)}" stroke-width="2"/>`;}
  const AT=Math.abs(TN);c+=`<g transform="translate(${TN*24},0) scale(${1-0.17*AT},1)">`;
  if(AT>0.25)c+=`<path d="M${TN*96},-12 C${TN*(96+34*AT)},14 ${TN*(96+30*AT)},36 ${TN*92},50 L${TN*80},30Z" fill="${SK}" stroke="${mix(SK,'#2a140a',.55)}" stroke-width="5" stroke-linejoin="round"/>`;
  const F2=P.desi?'M0,-150 C74,-150 112,-92 108,-18 C108,52 88,112 46,143 C24,160 -24,160 -46,143 C-88,112 -108,52 -108,-18 C-112,-92 -74,-150 0,-150 Z':face;
  c+=`<path d="${F2}" fill="${SK}" stroke="${mix(SK,'#2a140a',.55)}" stroke-width="5"/><g clip-path="url(#faceClip)"><rect x="-120" y="-160" width="240" height="330" fill="url(#faceShade)"/><rect x="-120" y="-160" width="240" height="90" fill="url(#foreheadSh)"/><path d="M-100,60 Q-60,150 0,160 Q60,150 100,60 Q70,125 0,138 Q-70,125 -100,60Z" fill="${SDD}" opacity=".14"/><ellipse cx="-48" cy="-60" rx="38" ry="22" fill="${SL}" opacity=".35"/></g>`;
  c+=`<g transform="translate(${TN*34},0)">`;
  c+=`<ellipse cx="-64" cy="52" rx="34" ry="22" fill="url(#blush)" opacity=".3"/><ellipse cx="64" cy="52" rx="34" ry="22" fill="url(#blush)" opacity=".3"/>`;
  const bw=P.brow?P.brow.w:1,ba=P.brow?P.brow.arch:0;
  for(const s of [-1,1]){const ex_=s*44,ey=-14;
    const lid=`M${ex_-30},${ey} C${ex_-18},${ey-17*op-4} ${ex_+18},${ey-17*op-4} ${ex_+30},${ey} C${ex_+18},${ey+11*op+1} ${ex_-18},${ey+11*op+1} ${ex_-30},${ey} Z`;
    const ir=(P.desi?17:16)*Math.min(1,op*1.4);
    if(P.desi)c+=`<g transform="rotate(${-s*5} ${ex_} ${ey})">`;
    c+=`<path d="${lid}" fill="#fbf4e6"/><circle cx="${ex_+glance}" cy="${ey+1}" r="${ir}" fill="#3b2314"/><circle cx="${ex_+glance}" cy="${ey+1}" r="${ir*.47}" fill="#0f0806"/><circle cx="${ex_+glance+6}" cy="${ey-5}" r="${ir*.25}" fill="#fff"/>`;
    c+=`<path d="M${ex_-31},${ey+1} C${ex_-18},${ey-17*op-5} ${ex_+18},${ey-17*op-5} ${ex_+31},${ey+1}" stroke="#1a0f0a" stroke-width="${P.lip?8:7}" fill="none" stroke-linecap="round"/>`;
    if(P.lip)c+=`<path d="M${ex_+s*28},${ey-2} l${s*8},-6" stroke="#1a0f0a" stroke-width="4" stroke-linecap="round"/>`;
    if(P.desi){if(P.lip)c+=`<path d="M${ex_-29},${ey+1} C${ex_-18},${ey+11*op+2} ${ex_+18},${ey+11*op+2} ${ex_+29},${ey+1}" stroke="#1a0f0a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;c+='</g>';}
    const by=-58-brow*(s>0?1:.6)-ba*0.3;
    c+=`<path d="M${ex_-36},${by+8} C${ex_-18},${by-8-ba} ${ex_+14},${by-10-ba} ${ex_+38},${by+(s>0?4:6)} C${ex_+14},${by-2-ba+(1-bw)*6} ${ex_-16},${by+(1-bw)*6} ${ex_-36},${by+8+6*bw}Z" fill="${P.browC}"/>`;
    if(P.specs)c+=`<circle cx="${ex_}" cy="${ey}" r="42" fill="#fff" fill-opacity=".08" stroke="#2a2420" stroke-width="5"/>`;
  }
  if(P.specs)c+=`<path d="M-4,-16 Q0,-24 4,-16" stroke="#2a2420" stroke-width="5" fill="none"/><path d="M-86,-18 L-112,-26 M86,-18 L112,-26" stroke="#2a2420" stroke-width="5"/>`;
  c+=`<path d="M-3,-22 C-12,22 -26,38 -22,52 C-12,62 12,62 22,52 C26,38 12,22 5,-22" fill="${SD}" opacity=".45"/><path d="M6,-20 C14,20 26,36 22,52" stroke="${SDD}" stroke-width="3" fill="none" opacity=".5"/><ellipse cx="-11" cy="55" rx="7" ry="4.5" fill="#4a2a16"/><ellipse cx="11" cy="55" rx="7" ry="4.5" fill="#4a2a16"/><ellipse cx="-4" cy="43" rx="8" ry="5" fill="${SL}" opacity=".5"/>`;
  if(P.bindi)c+=`<circle cx="0" cy="-72" r="8" fill="${P.bindi}"/>`;
  const my=96,mh=6+talk*26;
  if(P.nath)c+=`<circle cx="21" cy="47" r="5" fill="#f4c445" stroke="#8a5a10" stroke-width="1.5"/>`;
  if(P.tilak)c+=`<path d="M0,-108 L0,-66" stroke="#c8302e" stroke-width="9" stroke-linecap="round"/><path d="M-13,-106 Q-12,-68 0,-62 Q12,-68 13,-106" stroke="#f3e2b0" stroke-width="4" fill="none"/>`;
  if(P.mooch)c+=`<path d="M-36,${my-7} Q-18,${my-19} 0,${my-13} Q18,${my-19} 36,${my-7} Q18,${my-11} 0,${my-7} Q-18,${my-11} -36,${my-7}Z" fill="${P.hair.c}"/>`;
  if(P.stache){const sc=P.stache;c+=`<path d="M-46,${my-6} C-24,${my-30} -4,${my-22} 0,${my-18} C4,${my-22} 24,${my-30} 46,${my-6} C32,${my-10} 12,${my-2} 0,${my-6} C-12,${my-2} -32,${my-10} -46,${my-6}Z" fill="${sc}"/>`;}
  if(talk>0.12){c+=`<path d="M-34,${my+4} C-18,${my} 18,${my} 34,${my+4} C30,${my+mh+6} 16,${my+mh+14} 0,${my+mh+14} C-16,${my+mh+14} -30,${my+mh+6} -34,${my+4}Z" fill="#3d1410"/><path d="M-26,${my+5} C-10,${my+2} 10,${my+2} 26,${my+5} L24,${my+10} C10,${my+8} -10,${my+8} -24,${my+10}Z" fill="#f6efe0"/><ellipse cx="0" cy="${my+mh+6}" rx="16" ry="${Math.max(2,mh*.28)}" fill="#c0564a"/>`;if(P.lip)c+=`<path d="M-34,${my+4} C-18,${my-1} 18,${my-1} 34,${my+4}" stroke="${P.lip}" stroke-width="6" fill="none" stroke-linecap="round"/>`;}
  else{c+=`<path d="M-32,${my+6} C-14,${my+14} 14,${my+14} 32,${my+6}" stroke="${P.lip||'#6b2c22'}" stroke-width="${P.lip?8:6}" fill="none" stroke-linecap="round"/>`;}
  c+=`<path d="M-62,110 C-40,150 40,150 62,110 C50,130 -50,130 -62,110Z" fill="${P.hair.c}" opacity="${P.beard?.55:0}"/>`;
  if(P.beard)c+=`<path d="M-70,70 C-60,130 -30,150 0,152 C30,150 60,130 70,70 C60,100 30,120 0,122 C-30,120 -60,100 -70,70Z" fill="${P.hair.c}" opacity=".85"/>`;
  c+=`<path d="M-58,60 C-62,80 -54,96 -44,104" stroke="${SDD}" stroke-width="2.4" fill="none" opacity=".4"/><path d="M58,60 C62,80 54,96 44,104" stroke="${SDD}" stroke-width="2.4" fill="none" opacity=".4"/>`;
  c+=`</g></g>`;
  c+=`<g transform="translate(${TN0},0)">${H.front}</g>`;
  if(P.sindoor)c+=`<path d="M1,-170 Q-2,-148 -1,-126" stroke="#d4202a" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if(P.jhumka)for(const s of [-1,1])c+=`<path d="M${s*109},62 l0,10 M${s*109-13},90 Q${s*109-12},70 ${s*109},70 Q${s*109+12},70 ${s*109+13},90Z" fill="#e6b43c" stroke="#8a5a10" stroke-width="2.5"/><circle cx="${s*109}" cy="97" r="4" fill="#e6b43c"/>`;
  return c;
}

/* ---------------- close-up torso (abs coords, centre x=345) ---------------- */
function closeupBody(P,t,o={}){
  const CX=345,T=P.top,breathe=Math.sin(t*2*Math.PI*0.3),bs=1+breathe*0.006;let c='';
  c+=`<g transform="translate(${CX},1000) scale(0.8,${bs}) translate(${-CX},-1000)">`;
  const base=T.type==='saree'?T.c:T.c;
  c+=`<path d="M${CX-320},1280 L${CX-320},840 C${CX-310},735 ${CX-190},690 ${CX-60},672 L${CX},740 L${CX+60},672 C${CX+190},690 ${CX+310},735 ${CX+320},840 L${CX+320},1280 Z" fill="${base}" stroke="${mix(base,'#000',.6)}" stroke-width="4"/>`;
  c+=`<path d="M${CX+60},672 C${CX+190},690 ${CX+310},735 ${CX+320},840 L${CX+320},1280 L${CX+150},1280 C${CX+190},1050 ${CX+170},820 ${CX+60},672Z" fill="${T.d}" opacity=".55"/>`;
  c+=`<path d="M${CX-210},800 Q${CX-150},900 ${CX-170},1010" stroke="${T.d}" stroke-width="5" fill="none" opacity=".5"/><path d="M${CX-120},760 Q${CX-60},860 ${CX-80},990" stroke="${T.l}" stroke-width="4" fill="none" opacity=".6"/>`;
  if(T.type==='shirt'){c+=`<path d="M${CX},740 L${CX},1280" stroke="${T.d}" stroke-width="4"/>`;for(let k=0;k<5;k++)c+=`<circle cx="${CX+9}" cy="${790+k*95}" r="7" fill="#f0e2c0" stroke="${T.d}" stroke-width="2"/>`;
    c+=`<path d="M${CX-76},664 L${CX-14},760 L${CX-52},780 L${CX-120},690 Z" fill="${T.l}" stroke="${T.d}" stroke-width="3"/><path d="M${CX+76},664 L${CX+14},760 L${CX+52},780 L${CX+120},690 Z" fill="${T.c}" stroke="${T.d}" stroke-width="3"/>`;}
  else if(T.type==='kurta'){c+=`<path d="M${CX-62},668 Q${CX},752 ${CX+62},668 L${CX+50},664 Q${CX},728 ${CX-50},664Z" fill="${T.l}" stroke="${T.d}" stroke-width="3"/><path d="M${CX},740 L${CX},900" stroke="${T.d}" stroke-width="4"/>`;for(let k=0;k<3;k++)c+=`<circle cx="${CX}" cy="${775+k*48}" r="7" fill="#c9983c" stroke="${T.d}" stroke-width="2"/>`;}
  else if(T.type==='tee'){c+=`<path d="M${CX-86},664 Q${CX},780 ${CX+86},664 L${CX+66},660 Q${CX},740 ${CX-66},660Z" fill="${T.d}"/>`;c+=`<circle cx="${CX+110}" cy="880" r="34" fill="${T.l}" opacity=".35"/>`;}
  else if(T.type==='saree'||T.type==='frock'){
    c+=`<path d="M${CX-70},668 Q${CX},760 ${CX+70},668 L${CX+56},664 Q${CX},736 ${CX-56},664Z" fill="${P.skinD}"/>`;
    if(T.type==='saree'){c+=`<path d="M${CX-300},1280 L${CX-290},900 C${CX-200},880 ${CX},880 ${CX+60},1010 L${CX+300},1280Z" fill="${T.saree}"/>`;
      c+=`<path d="M${CX-320},840 C${CX-300},740 ${CX-200},690 ${CX-100},672 L${CX+130},1000 L${CX+320},1280 L${CX+140},1280 L${CX-110},720Z" fill="${T.saree}"/><path d="M${CX-100},672 L${CX+130},1000 L${CX+170},1000 L${CX-70},672Z" fill="${T.border}"/>`;
      for(let k=0;k<6;k++)c+=`<path d="M${CX+20+k*34},${930+k*40} Q${CX+10+k*34},1100 ${CX-30+k*40},1280" stroke="${T.d}" stroke-width="3" fill="none" opacity=".35"/>`;}
    if(P.mangal)c+=`<path d="M${CX-58},690 Q${CX-30},800 ${CX},822 Q${CX+30},800 ${CX+58},690" stroke="#1a1210" stroke-width="7" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/><circle cx="${CX}" cy="826" r="13" fill="#e6b43c" stroke="#8a5a10" stroke-width="3"/>`;
    else c+=`<path d="M${CX-60},700 Q${CX},790 ${CX+60},700" stroke="${P.bangles||'#e6b43c'}" stroke-width="5" fill="none" opacity=".9"/>`;}
    if(T.design){const d=T.design,bt=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0,-17 C13,-6 13,10 0,17 C-13,10 -13,-6 0,-17Z" fill="${d}"/><circle cy="3" r="4" fill="${T.c}"/><circle cy="-26" r="3.5" fill="${d}"/></g>`;
      for(const [x,y] of [[-190,830],[190,830],[-120,940],[120,940],[-200,1060],[200,1060],[-110,1170],[110,1170]])c+=bt(CX+x,y);
      if(T.type!=='saree')c+=`<path d="M${CX-84},678 L${CX},776 L${CX+84},678" fill="none" stroke="${d}" stroke-width="13" stroke-linejoin="round"/><path d="M${CX-100},684 L${CX},800 L${CX+100},684" fill="none" stroke="${d}" stroke-width="7" stroke-dasharray="1 17" stroke-linecap="round"/>`;}
  c+=`</g>`;
  // hanging sleeves so the silhouette reads as arms, not a box
  const sl=(sx)=>`<path d="M${CX+sx*205},885 Q${CX+sx*180},1040 ${CX+sx*190},1280" fill="none" stroke="${mix(T.c,'#000',.45)}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
  c+=sl(-1);if(!o.prop)c+=sl(1);
  // neck
  c=`<path d="M${CX-43},590 L${CX-42},690 Q${CX},730 ${CX+42},690 L${CX+43},590 Z" fill="${P.skinD}"/>`+c;
  return c;
}
function closeupProp(P,kind,t){
  if(!kind||kind==='none')return'';let g='';const T=P.top;
  // arm (upper arm from shoulder, forearm raised so the held object is visible beside the face)
  g+=`<path d="${limbP([[560,640],[606,790],[548,690]],[96,84,66])}" fill="${mix(T.c,'#000',.1)}" stroke="${mix(T.c,'#000',.62)}" stroke-width="5" stroke-linejoin="round"/>`;
  g+=`<g transform="translate(548,690) scale(1.55)">`;
  if(kind==='kulhad')g+=`<path d="M-34,-60 L34,-60 L26,10 Q0,20 -26,10 Z" fill="#a8532e"/><path d="M-34,-60 L34,-60 L31,-40 L-31,-40Z" fill="#c8704a"/><ellipse cx="0" cy="-60" rx="34" ry="9" fill="#6b3018"/><ellipse cx="0" cy="-60" rx="28" ry="6" fill="#d9a05a"/>`;
  if(kind==='phone')g+=`<rect x="-30" y="-96" width="60" height="104" rx="9" fill="#1a1a22" stroke="#4a4a5a" stroke-width="3"/><rect x="-25" y="-90" width="50" height="92" rx="5" fill="#8fb4d8"/><path d="M-22,-86 L10,-86 L-10,0 L-22,0Z" fill="#fff" opacity=".18"/>`;
  g+=`<path d="M-40,-8 C-44,14 -30,36 -6,40 C16,42 38,30 40,6 C42,-8 36,-14 30,-10 L-36,-14Z" fill="${P.skin}" stroke="${P.skinDD}" stroke-width="3"/>`;
  for(let k=0;k<4;k++)g+=`<path d="M${-30+k*20},-14 Q${-32+k*20},14 ${-26+k*20},26" stroke="${P.skinDD}" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>`;
  g+=`<ellipse cx="44" cy="12" rx="11" ry="22" transform="rotate(-18 44 12)" fill="${P.skin}" stroke="${P.skinDD}" stroke-width="3"/></g>`;
  if(kind==='kulhad')for(let k=0;k<3;k++){const ph=(t*0.55+k*0.33)%1;const x=548+(k-1)*20+Math.sin(ph*9+k)*10,y=520-ph*120;g+=`<ellipse cx="${x}" cy="${y}" rx="${9+ph*7}" ry="${13+ph*8}" fill="#fff" opacity="${(0.4*(1-ph)).toFixed(3)}" filter="url(#b6)"/>`;}
  return g;
}

/* ---------------- full body facing camera (walk / stand) ---------------- */

/* relaxed hand: palm + 4 separate fingers + thumb, outlined. unit u=hs, wrist at y=-0.05 */
function handSVG(P,x,y,u,side){
  const sk=P.skin,ol=P.skinDD,cap=(x1,y1,x2,y2,w)=>`<line x1="${x1*u}" y1="${y1*u}" x2="${x2*u}" y2="${y2*u}" stroke-width="${w*u}" stroke-linecap="round"`;
  let o='';const fx=[-0.03,-0.01,0.01,0.03],fl=[0.05,0.062,0.058,0.044];
  const th=[[-side*0.036,-0.03],[-side*0.052,0.022]];
  o+=cap(th[0][0],th[0][1],th[1][0],th[1][1],0.024)+` stroke="${ol}"/>`;
  for(let k=0;k<4;k++){const sx=side*0.0015*k;o+=cap(fx[k],0.02,fx[k]+sx,0.02+fl[k],0.02+0.008)+` stroke="${ol}"/>`;}
  o+=`<path d="M-0.04,-0.05 L0.04,-0.05 Q0.048,-0.005 0.043,0.03 Q0,0.04 -0.043,0.03 Q-0.048,-0.005 -0.04,-0.05Z" fill="${ol}"/>`;
  for(let k=0;k<4;k++){const sx=side*0.0015*k;o+=cap(fx[k],0.02,fx[k]+sx,0.02+fl[k],0.02)+` stroke="${sk}"/>`;}
  o+=cap(th[0][0],th[0][1],th[1][0],th[1][1],0.016)+` stroke="${sk}"/>`;
  o+=`<path d="M-0.037,-0.05 L0.037,-0.05 Q0.044,-0.005 0.04,0.027 Q0,0.036 -0.04,0.027 Q-0.044,-0.005 -0.037,-0.05Z" fill="${sk}"/>`;
  return `<g transform="translate(${x},${y})">${o}</g>`;
}
const TCYC=0.95,STANCE=0.62;
function footRel(p,STR){p=((p%1)+1)%1;if(p<STANCE){const u=p/STANCE;return[-STR+2*STR*u,0];}const u=(p-STANCE)/(1-STANCE),e=ease(u);return[STR-2*STR*e,Math.sin(u*Math.PI)*0.13];}
function walkBody(P,o){
  const {Zc,Xc,t}=o,walk=o.walk!==false,F=CAM.F,sc=P.height/1.7,ph=t/TCYC,T=P.top;
  const STR=(o.stride||0.42)*sc;
  const breathe=Math.sin(t*2*Math.PI*0.3);
  const hy0=(0.96*sc)+(walk?0.022*sc*Math.abs(Math.cos(ph*Math.PI*2)):0.004*breathe);
  const sway=walk?Math.sin(ph*Math.PI*2)*0.025*sc:0;
  const loc=(x,y,dz=0)=>proj(Xc+x*sc+sway*0.5,y*sc,Zc+dz*sc);
  const s=F/Zc;let g='';
  const sp=proj(Xc,0,Zc);g+=`<ellipse cx="${sp[0]}" cy="${sp[1]+4}" rx="${0.55*s*sc}" ry="${0.1*s*sc}" fill="#241630" opacity=".38" filter="url(#b6)"/>`;
  const dress=P.bottom.type==='dress';
  const legs=[];
  for(const side of [-1,1]){const p=walk?ph+(side>0?0.5:0):0;const [fz,fy]=walk?footRel(p,STR/sc):[0,0];const foot=[fz*sc,fy*sc+0.07*sc];const knee=ik2(0,hy0,fz*sc,foot[1],0.5*sc,0.5*sc);
    const mk=(x,y,dz)=>proj(Xc+x+sway*0.5,y,Zc+dz);
    legs.push({side,hip:mk(side*0.1*sc,hy0,0),knee:mk(side*0.11*sc,knee[1],knee[0]),ank:mk(side*0.11*sc,foot[1],fz*sc),zc:Zc+fz*sc});}
  legs.sort((a,b)=>b.zc-a.zc);
  for(const L of legs){
    if(!dress){g+=`<path d="${limbP([L.hip,L.knee,L.ank],[0.17*sc*F/Zc,0.145*sc*F/(L.zc-0.15),0.105*sc*F/L.zc])}" fill="${P.bottom.c}"/><path d="M${PT(L.hip)} L${PT(L.knee)} L${PT(L.ank)}" stroke="${P.bottom.d}" stroke-width="${0.012*F/Zc}" fill="none" opacity=".7" stroke-linecap="round"/>`;}
    else g+=`<path d="${limbP([L.knee,L.ank],[0.1*sc*F/L.zc,0.08*sc*F/L.zc])}" fill="${P.skin}"/>`;
    const scl=F/L.zc*sc,ax=L.ank[0],ay=L.ank[1]+0.05*scl;
    g+=`<path d="M${ax-0.095*scl},${ay+0.035*scl} Q${ax-0.1*scl},${ay-0.06*scl} ${ax},${ay-0.075*scl} Q${ax+0.1*scl},${ay-0.06*scl} ${ax+0.095*scl},${ay+0.035*scl}Z" fill="${P.shoe}"/><rect x="${ax-0.1*scl}" y="${ay+0.03*scl}" width="${0.2*scl}" height="${0.026*scl}" rx="${0.012*scl}" fill="#e2d4b4"/>`;
  }
  if(dress){ // dress / saree skirt over legs
    const sar=P.top.type==='saree',hem=sar?0.12:0.28,w0=sar?0.235:0.2,w1=P.top.type==='frock'?0.42:0.32;const sk=[loc(-w0,sar?1.24:1.08),loc(w0,sar?1.24:1.08),loc(w1,hem),loc(0,hem-0.03),loc(-w1,hem)];
    g+=`<path d="${smoothPoly(sk)}" fill="${P.bottom.c}"/>`;
    for(let k=-3;k<=3;k++){g+=`<path d="M${PT(loc(k*0.05,1.05))} L${PT(loc(k*0.085,hem))}" stroke="${P.bottom.d}" stroke-width="${0.01*s*sc}" opacity=".45"/>`;}
    if(P.top.type==='saree')g+=`<path d="M${PT(loc(-0.32,hem+0.02))} L${PT(loc(0.32,hem+0.02))}" stroke="${P.top.border}" stroke-width="${0.05*s*sc}"/>`;
    if(P.top.type==='frock')g+=`<path d="M${PT(loc(-0.4,hem+0.03))} Q${PT(loc(0,hem+0.09))} ${PT(loc(0.4,hem+0.03))}" stroke="#fff" stroke-width="${0.03*s*sc}" fill="none" opacity=".7"/>`;
  }
  const TNb=P.turn||0,kk=1-0.14*Math.abs(TNb),x0=proj(Xc,0,Zc)[0];
  g+=`<g transform="translate(${x0*(1-kk)+TNb*0.05*sc*F/Zc},0) scale(${kk},1)">`;
  // torso
  const shY=1.46,hemY=T.type==='kurta'?0.62:(T.type==='tee'?0.88:(T.type==='saree'?1.15:(T.type==='frock'?0.95:0.8))),wY=1.12,tw=walk?Math.sin(ph*Math.PI*2)*0.01:0;
  const TT=[loc(-0.23+tw,shY),loc(-0.06,1.53),loc(0.06,1.53),loc(0.23+tw,shY),loc(0.21,wY),loc(0.24,hemY),loc(0,hemY-0.03),loc(-0.24,hemY),loc(-0.21,wY)];
  g+=`<path d="M${PT(loc(-0.058,1.5))} L${PT(loc(-0.06,1.65))} L${PT(loc(0.06,1.65))} L${PT(loc(0.058,1.5))}Z" fill="${P.skinD}"/>`;
  g+=`<path d="${smoothPoly(TT)}" fill="${T.c}"/><path d="M${PT(loc(0.07,1.5))} L${PT(loc(0.23+tw,shY))} L${PT(loc(0.21,wY))} L${PT(loc(0.24,hemY))} L${PT(loc(0.09,hemY-0.02))}Z" fill="${T.d}" opacity=".5"/>`;
  if(T.type==='shirt'||T.type==='kurta'){g+=`<path d="M${PT(loc(0,1.5))} L${PT(loc(0,hemY-0.02))}" stroke="${T.d}" stroke-width="${0.012*s}"/>`;for(let k=0;k<4;k++){const b=loc(0.015,1.38-k*0.17);g+=`<circle cx="${b[0]}" cy="${b[1]}" r="${0.014*s}" fill="#f0e2c0"/>`;}}
  if(T.type==='shirt'){g+=`<path d="M${PT(loc(-0.075,1.52))} L${PT(loc(0,1.38))} L${PT(loc(-0.12,1.34))} L${PT(loc(-0.17,1.48))}Z" fill="${T.l}" stroke="${T.d}" stroke-width="${0.006*s}"/><path d="M${PT(loc(0.075,1.52))} L${PT(loc(0,1.38))} L${PT(loc(0.12,1.34))} L${PT(loc(0.17,1.48))}Z" fill="${T.c}" stroke="${T.d}" stroke-width="${0.006*s}"/><path d="M${PT(loc(-0.19,1.33))} L${PT(loc(-0.08,1.33))} L${PT(loc(-0.08,1.2))} L${PT(loc(-0.185,1.2))}Z" fill="none" stroke="${T.d}" stroke-width="${0.009*s}"/>`;}
  if(T.type==='saree'){g+=`<path d="M${PT(loc(-0.2,1.46))} L${PT(loc(0.2,0.9))} L${PT(loc(0.26,0.9))} L${PT(loc(-0.12,1.5))}Z" fill="${T.saree}"/><path d="M${PT(loc(-0.2,1.46))} L${PT(loc(0.2,0.9))}" stroke="${T.border}" stroke-width="${0.035*s}"/>`;}
  if(T.type==='saree')g+=`<path d="M${PT(loc(-0.232,1.17))} Q${PT(loc(0,1.13))} ${PT(loc(0.232,1.17))}" stroke="${T.saree}" stroke-width="${0.04*s}" fill="none" stroke-linecap="round"/>`;
  if(T.design){const dot=(x,y)=>{const p=loc(x,y),r=0.011*s;return `<path d="M${p[0]},${p[1]-r*1.5} L${p[0]+r},${p[1]} L${p[0]},${p[1]+r*1.5} L${p[0]-r},${p[1]}Z" fill="${T.design}"/>`;};
    for(const [x,y] of [[-0.13,1.36],[0.13,1.36],[-0.09,1.22],[0.09,1.22],[-0.13,1.06],[0.13,1.06]])g+=dot(x,y);
    if(T.type==='saree')for(const [x,y] of [[-0.14,0.75],[0,0.8],[0.14,0.75],[-0.14,0.5],[0,0.55],[0.14,0.5]])g+=dot(x,y);
    else for(let i=0;i<5;i++)g+=dot(0,1.44-i*0.07);}
  if(P.apron)g+=`<path d="M${PT(loc(-0.17,1.25))} L${PT(loc(0.17,1.25))} L${PT(loc(0.22,0.55))} L${PT(loc(-0.22,0.55))}Z" fill="${P.apron}" opacity=".95"/>`;
  // arms
  for(const side of [-1,1]){const p=walk?ph+(side>0?0:0.5):0;const carry=!!o.holdFn&&side===(o.holdSide||1);const holdIt=carry||(!walk&&((side>0&&(o.hold||o.gest))||o.both));const swv=(walk&&!carry)?Math.sin(p*Math.PI*2)*0.5:(holdIt?0.22:0.04*side+(o.idle?Math.sin(t*1.25+side*1.7+(o.idle||0))*0.07:0));
    const up=[-Math.sin(swv)*0.3*sc,(1.42-Math.cos(swv)*0.3)*sc];const bend=(walk&&!carry)?0.35+0.55*Math.max(0,-Math.sin(p*Math.PI*2+0.4)):(carry&&!o.both?-1.35:(o.both?-((o.bend==null?1.2:o.bend)+0.18*Math.sin(t*3.1+side)):(holdIt?-(o.hold?1.5:(1.15+0.5*Math.sin(t*5.5))):0.25)));const a2=swv-bend;const fo=[up[0]-Math.sin(a2)*0.27*sc,up[1]-Math.cos(a2)*0.27*sc];
    const P0=loc(side*0.215,1.41),P1=proj(Xc+side*(0.262+(o.spread||0)*0.5)*sc,up[1],Zc+up[0]),P2=proj(Xc+side*(0.285+(o.spread||0))*sc,fo[1],Zc+fo[0]);const zup=Zc+up[0],zfo=Zc+fo[0];
    const sleeve=T.type==='saree'||T.type==='frock'||T.type==='tee'?T.c:T.c;const longS=(T.type==='kurta'||T.type==='saree');
    {const w1=0.105*sc*F/zup,w2=0.078*sc*F/zfo,ow=0.011*sc*F/Zc,sl=mix(sleeve,'#000',.08),fc=(longS&&T.type==='kurta')?sl:P.skin,fo2=(longS&&T.type==='kurta')?mix(sleeve,'#000',.6):P.skinDD,so=mix(sleeve,'#000',.6);
     const ln=(A,B,w,c)=>`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
     g+=ln(P0,P1,w1+ow,so)+ln(P1,P2,w2+ow,fo2)+ln(P0,P1,w1,sl)+ln(P1,P2,w2,fc);
     const q=[P0[0]+(P1[0]-P0[0])*0.55,P0[1]+(P1[1]-P0[1])*0.55];
     g+=`<path d="M${PT(loc(side*0.11,1.49))} Q${PT(loc(side*0.255,1.485))} ${P0[0]+side*w1*0.5},${P0[1]} L${q[0]+side*w1*0.46},${q[1]} L${q[0]-side*w1*0.46},${q[1]} L${PT(loc(side*0.17,1.2))}Z" fill="${sl}"/>`;}
    if(P.bangles&&side>0)g+=`<ellipse cx="${P2[0]}" cy="${P2[1]}" rx="${0.05*sc*F/zfo}" ry="${0.014*sc*F/zfo}" fill="${P.bangles}"/>`;
    const hs=F/zfo*sc,ps=P2[1]+0.012*hs;
    if(holdIt&&o.hold&&!o.holdFn){const cw=0.085*hs*1.25,ch=0.17*hs*1.25,cx=P2[0],cb=ps+0.035*hs*1.25;
      g+=`<path d="M${cx-cw},${cb-ch} L${cx+cw},${cb-ch} L${cx+cw*0.7},${cb} L${cx-cw*0.7},${cb}Z" fill="#b5683a" stroke="#7a4222" stroke-width="${0.006*hs*1.25}" stroke-linejoin="round"/><ellipse cx="${cx}" cy="${cb-ch}" rx="${cw}" ry="${cw*0.28}" fill="#7a4a2a" stroke="#7a4222" stroke-width="${0.005*hs*1.25}"/>`;
      if(o.steam!==false)for(let q=0;q<2;q++){const ph2=(t*0.8+q/2)%1;g+=`<circle cx="${cx+Math.sin(ph2*6+q)*3}" cy="${cb-ch-cw*0.3-ph2*0.18*hs}" r="${0.025*hs*(1+ph2)}" fill="#fff" opacity="${(0.4*(1-ph2)).toFixed(2)}"/>`;}}
    if(carry)g+=o.holdFn(P2[0],ps,hs*1.25,t);g+=handSVG(P,P2[0],ps,hs*1.25,side);
  }
  g+='</g>';
  // head
  const hc=loc(0,1.765),hsz=0.45*P.headScale*sc*F/Zc/310,tilt=walk?Math.sin(ph*Math.PI*2)*1.4:Math.sin(t*0.9)*0.8;
  const ex=expr(t,{talk:o.talk,t0:o.t0,t1:o.t1});if(o.glance!=null)ex.glance=o.glance;
  g+=`<g transform="translate(${hc[0]},${hc[1]}) rotate(${tilt+(o.lean||0)}) scale(${hsz*P.faceW},${hsz})">${headFront(P,ex)}</g>`;
  return g;
}

/* seated person (front view, on a bench): upper body from walkBody shifted down + clipped at the seat, thighs forward, shins down */
let _seatId=0;
function seatedBody(P,o){
  const {Zc,Xc}=o,sc=P.height/1.7,F=CAM.F,dy=0.47*sc*F/Zc,id='seatclip'+(_seatId++);
  const ySeat=proj(Xc,0.5*sc,Zc)[1];
  let g=`<clipPath id="${id}"><rect x="-50" y="-50" width="820" height="${ySeat+50}"/></clipPath>`;
  const sp=proj(Xc,0,Zc-0.4*sc);g+=`<ellipse cx="${sp[0]}" cy="${sp[1]}" rx="${0.55*F/Zc*sc}" ry="${0.1*F/Zc*sc}" fill="#241630" opacity=".38" filter="url(#b6)"/>`;
  g+=`<g clip-path="url(#${id})"><g transform="translate(0,${dy})">${walkBody(P,{...o,walk:false})}</g></g>`;
  const dress=P.bottom.type==='dress',tc=P.bottom.c,sc2=dress?P.skin:P.bottom.c;
  const ln=(A,B,w,col)=>`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  for(const side of [-1,1]){
    const hip=proj(Xc+side*0.1*sc,0.5*sc,Zc),kn=proj(Xc+side*0.13*sc,0.5*sc,Zc-0.42*sc),an=proj(Xc+side*0.13*sc,0.08*sc,Zc-0.45*sc);
    const w1=0.17*sc*F/(Zc-0.2),w2=0.115*sc*F/(Zc-0.44),ol=0.011*sc*F/Zc,dk=mix(tc,'#000',.6);
    g+=ln(hip,kn,w1+ol,dk)+ln(kn,an,w2+ol,dress?P.skinDD:dk)+ln(hip,kn,w1,tc)+ln(kn,an,w2,sc2);
    const s=F/(Zc-0.45*sc)*sc;g+=`<path d="M${an[0]-0.095*s},${an[1]+0.05*s} Q${an[0]-0.1*s},${an[1]-0.04*s} ${an[0]},${an[1]-0.06*s} Q${an[0]+0.1*s},${an[1]-0.04*s} ${an[0]+0.095*s},${an[1]+0.05*s}Z" fill="${P.shoe}"/>`;
  }
  return g;
}
