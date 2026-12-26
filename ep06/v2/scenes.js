/* ep06b/scenes.js -- "Shanti Store", Ep 04 style. New shot types only; kit2d source untouched. */
window.EXTRA=window.EXTRA||{};
const E6SKY={day:['#8ec3e6','#f6e3bd'],night:['#0b1030','#2b3566'],morning:['#f3b789','#fdeccb']};
const E6={goods:(y)=>{let g='';const C=['#c8402e','#e6b43c','#2f8f8a','#d8742a','#5f8f4a','#7a4a8a'];seed(11+y);for(let x=130;x<590;){const w=26+rnd()*30,h=34+rnd()*44;g+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="5" fill="${C[Math.floor(rnd()*6)]}"/><rect x="${x+4}" y="${y-h*0.62}" width="${w-8}" height="${h*0.24}" fill="#fff6e0" opacity=".8"/>`;x+=w+7;}return g+`<rect x="112" y="${y}" width="496" height="12" fill="#5a3a22"/>`;},
 board:(x,y,s,o={})=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot||0})"><rect x="-270" y="-76" width="540" height="152" rx="14" fill="${o.bg||'#7a2030'}" stroke="${o.edge||'#e6b43c'}" stroke-width="8"/><text x="0" y="${o.sub?8:22}" text-anchor="middle" font-size="${o.size||64}" font-family="Lora,serif" font-weight="700" fill="${o.fg||'#fff0c8'}">${o.txt||'Shanti Store'}</text>${o.sub?`<text x="0" y="52" text-anchor="middle" font-size="24" font-weight="600" fill="${o.fg||'#fff0c8'}">${o.sub}</text>`:''}</g>`,
 shop:(time,o={})=>{const [a,b]=E6SKY[time];let g=`<defs><linearGradient id="e6s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="720" height="1280" fill="url(#e6s)"/>`;
  g+=`<rect x="50" y="235" width="620" height="720" fill="#d9b98a"/><rect x="30" y="215" width="660" height="34" fill="#8a5a34"/>`;
  g+=`<rect x="100" y="455" width="520" height="500" fill="#3a2416"/>`+E6.goods(560)+E6.goods(660)+E6.goods(760);
  for(let i=0;i<12;i++)g+=`<path d="M${82+i*46},430 h46 v44 q-23,20 -46,0z" fill="${i%2?'#f4efe0':'#c8402e'}"/>`;
  if(o.board!==false)g+=E6.board(360,343,0.92);
  g+=`<rect x="0" y="950" width="720" height="330" fill="#8f8274"/><rect x="60" y="940" width="600" height="30" fill="#b7a58e"/>`;return g;},
 dim:(c,op)=>`<rect width="720" height="1280" fill="${c}" opacity="${op}" style="mix-blend-mode:multiply"/>`,
 glow:(x,y,r,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" opacity="${op}" style="mix-blend-mode:screen"/>`,
 bulb:(x,y)=>`<line x1="${x}" y1="215" x2="${x}" y2="${y-16}" stroke="#222" stroke-width="3"/><circle cx="${x}" cy="${y}" r="17" fill="#fff3b0"/>`,
 person:(P,X,Z,t,o={})=>{CAM.F=1040;CAM.CAMH=1.4;CAM.HZ=o.hz==null?520:o.hz;return walkBody(P,Object.assign({Zc:Z,Xc:X,t,walk:false},o));},
 tie:(x,y)=>`<path d="M${x-15},${y} h30 l-7,24 l17,100 l-25,30 l-25,-30 l17,-100z" fill="#b3202c" stroke="#5e1018" stroke-width="4"/>`,
 cloth:(x,y,u)=>`<g transform="translate(${x},${y}) scale(${u})"><path d="M-52,-28 C-20,-44 24,-36 54,-22 C46,2 58,26 30,36 C6,28 -28,44 -50,24 C-42,6 -62,-10 -52,-28Z" fill="#e9dfc8" stroke="#9a8a6a" stroke-width="4"/></g>`};
const E6push=(g,s,t,fx=360,fy=620)=>{const z=(s.zoom||1)*(1+(s.push==null?0.07:s.push)*ease(t/s.dur));return `<g transform="translate(${fx},${fy}) scale(${z}) translate(${-fx},${-fy})">${g}</g>`;};

/* hook: company wala naya board aage karta hai */
EXTRA.e6_offer=(s,t)=>{let g=E6.shop('day');
 g+=E6.person(getChar('boss',{specs:false,stache:'#1c1512',top:{type:'shirt',c:'#2a6ab8'}}),-0.43,2.45,t,{hz:700});
 g+=E6.person(getChar('papa',{mood:'worry'}),0.43,2.35,t,{hz:700});
 g+=E6.tie(178,652)+E6.board(225,795,0.6,{rot:-5,bg:'#1757a6',edge:'#fff',txt:'SuperMart',sub:'har mahine \u20b930,000'});
 g+=handSVG(getChar('boss'),72,801,620,-1)+handSVG(getChar('boss'),380,785,620,1);
 return E6push(g,s,t,500,560);};

/* raat 2 baje: seedhi par Papa */
EXTRA.e6_night=(s,t)=>{let g=E6.shop('night',{board:false})+E6.board(272,305,0.76);
 const lad=x=>`<line x1="${x}" y1="1010" x2="${x+(x<360?38:-38)}" y2="520" stroke="#6b4a2c" stroke-width="16" stroke-linecap="round"/>`;
 g+='<g transform="translate(175,0)">'+lad(245)+lad(475);for(let y=960;y>560;y-=68)g+=`<line x1="${255+(960-y)*0.075}" y1="${y}" x2="${465-(960-y)*0.075}" y2="${y}" stroke="#8a6238" stroke-width="12"/>`;g+='</g>';
 g+=E6.person(getChar('papa',{mood:'sad'}),0.5,2.75,t,{hz:420});
 const hx=448+Math.sin(t*2.2)*26;g+=`<path d="M486,520 Q${hx+85},440 ${hx},335" stroke="#e9dfc8" stroke-width="30" fill="none" stroke-linecap="round"/>`+handSVG(getChar('papa'),hx,325,660,1)+E6.cloth(hx,305,0.95);
 g+=E6.dim('#27337a',0.62)+E6.bulb(150,285)+E6.glow(150,290,330)+E6.glow(470,390,280,0.55);
 return E6push(g,s,t,460,480);};

/* sabse bada pal: chehra paas se */
EXTRA.e6_close=(s,t)=>{const P=getChar('papa',{mood:'sad'});
 let g=`<rect width="720" height="1280" fill="#101640"/><g filter="url(#b2)">${E6.board(290,300,0.98)}</g>`;
 let c=closeupBody(P,t,{})+`<g transform="translate(345,${500+Math.sin(t*1.6)*3}) rotate(4) scale(${P.faceW*1.05},1.05)">${headFront(P,expr(t,{talk:s.talk,t0:0.4}))}</g>`;
 g+=c;const hx=585+Math.sin(t*2)*30;g+=`<path d="M560,830 Q680,640 ${hx},390" stroke="#d8cdb4" stroke-width="66" fill="none" stroke-linecap="round"/>`+handSVG(P,hx,372,1050,1)+E6.cloth(hx,335,1.3);
 g+=E6.dim('#3a4590',0.45)+E6.glow(80,420,520,0.85);
 return E6push(g,s,t,345,520);};

/* subah: kagaz aur pen bete ke haath mein */
EXTRA.e6_pen=(s,t)=>{const P=getChar('papa',{mood:'sad'});
 let g=`<g filter="url(#b2)">${E6.shop('morning')}</g>`;
 g+=`<g transform="translate(0,-40)">`+closeupBody(P,t,{})+`<g transform="translate(345,470) rotate(-5) scale(${P.faceW*0.9},0.9)">${headFront(P,expr(t,{}))}</g></g>`;
 const y=760-30*ease(Math.min(1,t/0.8));
 g+=`<g transform="translate(330,${y}) rotate(-5) scale(.82)"><rect x="-205" y="-150" width="410" height="340" rx="10" fill="#fdf8ea" stroke="#8a7a58" stroke-width="4"/><text x="0" y="-98" text-anchor="middle" font-size="32" font-weight="800" fill="#1757a6">SuperMart Agreement</text>${[0,1,2,3].map(i=>`<rect x="-165" y="${-65+i*36}" width="${i==3?200:330}" height="9" rx="4" fill="#b9b2a0"/>`).join('')}<line x1="-20" y1="130" x2="165" y2="130" stroke="#3a2a1a" stroke-width="3"/><text x="-10" y="158" font-size="20" font-weight="600" fill="#6a5a4a">sign</text></g>`;
 g+=`<g transform="translate(505,${y+20}) rotate(35)"><rect x="-13" y="-130" width="26" height="230" rx="11" fill="#1f2a6a"/><path d="M-13,100 L13,100 L0,138Z" fill="#c9983c"/></g>`;
 g+=handSVG(P,165,y+75,850,-1)+handSVG(P,520,y+45,850,1);
 g+=E6.glow(600,260,420,0.6);return E6push(g,s,t,345,640);};
/* logo path: this folder is two levels deep */
{const c=OV.credits;OV.credits=(...a)=>c(...a).split('href="../kit3d').join('href="../../kit3d');}
