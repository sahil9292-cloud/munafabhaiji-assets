/* kit2d/src/mb05p.js -- Ep 05 PREMIUM visual layer (15s demo): painted 2.5D look, no thick cartoon outlines.
   Shots: p5_dukaan (sale gir rahi thi), p5_dabbe (40 khaali dabba), p5_subah (32 dabbe ulte), p5_mall (3,000 log vs chhoti dukaan).
   All drawing is custom (own lighting, texture, layered parallax). Does not touch kit2d source. */
window.EXTRA=window.EXTRA||{};
const P5={};

/* ---------- shared premium helpers ---------- */
P5.defs=function(extra){return `<defs>
<filter id="p5grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="2" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 .30  0 0 0 0 .20  0 0 0 0 .11  0 0 0 .9 -.34"/></filter>
<filter id="p5paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".016 .028" numOctaves="3" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .30  0 0 0 0 .15  0 0 0 .9 -.36"/></filter>
<radialGradient id="p5vig" cx="50%" cy="44%" r="76%"><stop offset="52%" stop-color="#160c06" stop-opacity="0"/><stop offset="100%" stop-color="#160c06" stop-opacity=".6"/></radialGradient>
${extra||''}</defs>`;};
function p5lin(id,stops,x1,y1,x2,y2){return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')}</linearGradient>`;}
function p5rad(id,stops,cx,cy,r){return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')}</radialGradient>`;}
function p5blot(n,x0,x1,y0,y1,c,o,rmax,sv){seed(sv);let s='';for(let i=0;i<n;i++){const x=lerp(x0,x1,rnd()),y=lerp(y0,y1,rnd()),r=lerp(rmax*.35,rmax,rnd()),ry=r*lerp(.35,.8,rnd());s+=`<ellipse cx="${f$(x)}" cy="${f$(y)}" rx="${f$(r)}" ry="${f$(ry)}" fill="${c}" opacity="${f$(o*rnd())}" transform="rotate(${f$((rnd()-.5)*70)} ${f$(x)} ${f$(y)})"/>`;}return s;}
function p5finish(grain){return `<rect width="720" height="1280" fill="url(#p5paper)" opacity=".28" style="mix-blend-mode:multiply"/><rect width="720" height="1280" filter="url(#p5grain)" opacity=".26" style="mix-blend-mode:multiply"/><rect width="720" height="1280" fill="url(#p5vig)"/>`+(grain||'');}
function p5dust(n,t,x0,x1,y0,y1,col,sv,sp){seed(sv);let s='';for(let i=0;i<n;i++){const bx=lerp(x0,x1,rnd()),by=lerp(y0,y1,rnd()),r=lerp(1.2,3.4,rnd()),ph=rnd()*6.28,v=.25+rnd()*.5;const x=bx+Math.sin(t*v+ph)*14+((sp||1)*t*6*(.3+rnd()))%40-20, y=by-Math.cos(t*v*.8+ph)*18-t*(3+rnd()*7);const o=.25+.45*(0.5+0.5*Math.sin(t*(1.3+rnd())+ph));s+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(r)}" fill="${col}" opacity="${f$(o)}"/>`;}return s;}

/* ---------- steel dabba (premium): 100-unit wide, bottom at y=0 ---------- */
function p5tin(flip,opt){
  opt=opt||{}; const band=opt.band||'#2f5f96', dent=opt.dent!==false;
  return `<g transform="${flip?'rotate(180)':''}">
  ${opt.shadow===false?'':'<ellipse cx="0" cy="4" rx="31" ry="7" fill="#000" opacity=".28"/>'}
  <path d="M-29,-13 L-29,-78 Q-29,-97 -12,-99 L12,-99 Q29,-97 29,-78 L29,-13 Q0,-1 -29,-13Z" fill="url(#p5steel)" stroke="#42525f" stroke-width="1.6"/>
  <path d="M-24,-14 L-24,-78 Q-24,-90 -12,-93" stroke="#ffffff" stroke-width="4" opacity=".55" fill="none" stroke-linecap="round"/>
  <path d="M21,-20 L21,-78" stroke="#2c3a46" stroke-width="5" opacity=".35" fill="none"/>
  <rect x="-29" y="-63" width="58" height="15" fill="${band}"/><rect x="-29" y="-63" width="58" height="3" fill="#ffffff" opacity=".22"/>
  <text x="0" y="-51.5" text-anchor="middle" font-size="9.5" fill="#f3e8cf" font-weight="800" letter-spacing="1.4">MAMA</text>
  <ellipse cx="0" cy="-96" rx="22" ry="7.5" fill="#dbe4ea" stroke="#42525f" stroke-width="1.6"/><ellipse cx="0" cy="-98" rx="14" ry="4" fill="#aebcc7"/>
  <rect x="-9" y="-109" width="18" height="11" rx="3.6" fill="${band}" stroke="#22384f" stroke-width="1.2"/>
  ${dent?'<path d="M-19,-33 q18,7 36,-1" stroke="#8ea0ae" stroke-width="2" fill="none" opacity=".8"/>':''}
  </g>`;
}
const P5_STEEL=`<linearGradient id="p5steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d7f8d"/><stop offset=".18" stop-color="#e8eff4"/><stop offset=".34" stop-color="#ffffff"/><stop offset=".5" stop-color="#a8b9c6"/><stop offset=".74" stop-color="#7b8d9c"/><stop offset=".9" stop-color="#c3d0da"/><stop offset="1" stop-color="#5f7180"/></linearGradient>`;

/* =====================================================================================
   SHOT 1 -- p5_dukaan : interior, dusk, Mama worried, SALE chart girta hua
   ===================================================================================== */
function p5mama(t,blink,e,mood){
  const sm=mood==='smile'||mood==='laugh', lau=mood==='laugh';
  const br=Math.sin(t*(lau?3.2:1.45))*2.2, tilt=Math.sin(t*0.7)*1.1-1.2+(lau?Math.sin(t*3.4)*1.6:0), look=sm?0:clamp((t-2.2)/0.5,0,1);
  const gam=Math.sin(t*1.5)*2.6, wr=Math.sin(t*0.9)*0.9;
  const lw='#e9e4dc', lws='#8f867c';
  let g='';
  /* ---- torso ---- */
  g+=`<g transform="translate(0,${f$(br*0.5)})">
  <path d="M-38,94 L-42,126 C-90,138 -132,168 -146,226 L-158,320 L158,320 L146,226 C132,168 90,138 42,126 L38,94 Z" fill="url(#p5kurta)" stroke="#9a8460" stroke-width="2"/>
  <path d="M-120,160 C-134,200 -140,250 -146,318 L-92,318 C-96,262 -100,208 -88,158Z" fill="#b7a279" opacity=".45"/>
  <path d="M30,140 C52,176 60,232 58,318 L96,318 C96,250 84,182 58,140Z" fill="#b7a279" opacity=".38"/>
  <path d="M-30,132 Q0,154 30,132 L26,110 Q0,128 -26,110Z" fill="#f3ead4" stroke="#9a8460" stroke-width="1.8"/>
  <line x1="0" y1="150" x2="0" y2="316" stroke="#b49d74" stroke-width="2"/>
  <circle cx="0" cy="178" r="4.6" fill="#8f6f44"/><circle cx="-1" cy="220" r="4.6" fill="#8f6f44"/><circle cx="1" cy="264" r="4.6" fill="#8f6f44"/>
  <path d="M-74,186 C-64,214 -64,246 -72,272 M78,196 C70,224 72,254 80,286" stroke="#b29c74" stroke-width="2.2" fill="none" opacity=".6"/>
  <g transform="rotate(${f$(gam)} -112 148)"><path d="M-132,150 Q-166,214 -152,326 L-106,326 Q-112,238 -84,146Z" fill="#c9482c" stroke="#7e2816" stroke-width="1.8"/><path d="M-124,164 Q-150,228 -140,324 M-112,156 Q-136,226 -124,324" stroke="#f0b23a" stroke-width="3" fill="none" opacity=".85"/><path d="M-146,326 l40,0 l-3,10 l-34,0Z" fill="#a83a20"/></g>
  </g>`;
  /* ---- head ---- */
  g+=`<g transform="rotate(${f$(tilt)} 0 100) translate(0,${f$(br)})">`;
  g+=`<ellipse cx="-66" cy="4" rx="12" ry="18" fill="#c08a5e" stroke="#8a5634" stroke-width="1.8"/><path d="M-70,-4 q6,6 -1,14" stroke="#9a6642" stroke-width="1.8" fill="none"/>`;
  /* face */
  g+=`<path d="M-62,-34 C-65,-96 -34,-122 2,-116 C40,-122 66,-92 64,-30 C63,20 52,62 28,86 C13,100 -10,100 -26,86 C-50,62 -61,20 -62,-34Z" fill="url(#p5skin)" stroke="#7a452c" stroke-width="2.2" stroke-opacity=".5"/>`;
  /* shade side */
  g+=`<path d="M2,-116 C40,-122 66,-92 64,-30 C63,20 52,62 28,86 C20,93 10,97 0,97 C22,70 36,30 36,-16 C36,-58 26,-92 2,-116Z" fill="#7a452c" opacity=".22"/>`;
  g+=`<path d="M-50,56 C-30,84 -8,92 10,88 C-8,98 -32,88 -50,56Z" fill="#7a452c" opacity=".25"/>`;
  /* forehead + cheek warm lights */
  g+=`<ellipse cx="-22" cy="-74" rx="34" ry="22" fill="#ffd9a8" opacity=".33" transform="rotate(-12 -22 -74)"/><ellipse cx="-34" cy="22" rx="18" ry="13" fill="#e0805e" opacity=".3"/><ellipse cx="36" cy="22" rx="14" ry="11" fill="#e0805e" opacity=".2"/>`;
  /* wrinkles */
  g+=`<path d="M-38,-92 Q-6,-100 30,-92 M-34,-80 Q-4,-88 28,-80" stroke="#8a5634" stroke-width="1.8" fill="none" opacity=".55" stroke-linecap="round"/>`;
  g+=`<path d="M-26,28 C-34,40 -36,54 -32,66 M26,28 C34,40 36,52 32,64" stroke="#8a5634" stroke-width="1.8" fill="none" opacity=".45" stroke-linecap="round"/>`;
  /* hair: silver, receding, soft */
  g+=`<path d="M-68,-34 C-74,-104 -36,-138 4,-136 C50,-138 78,-102 70,-38 C68,-56 60,-72 46,-82 C34,-62 10,-52 -14,-56 C-34,-58 -52,-46 -68,-34Z" fill="url(#p5hair)" stroke="#8a847c" stroke-width="1.8"/>`;
  g+=`<path d="M-58,-72 C-40,-108 -10,-124 14,-122 M-36,-108 C-10,-128 20,-128 44,-110 M40,-104 C56,-88 64,-72 68,-56" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-62,-56 C-48,-76 -30,-92 -8,-100 M10,-96 C26,-92 40,-84 50,-74" stroke="#9a938a" stroke-width="1.6" fill="none" opacity=".6" stroke-linecap="round"/>`;
  /* brows: worried (inner up) / relaxed arch when smiling */
  const B1=sm?'M-54,-30 Q-36,-46 -12,-36':'M-54,-28 Q-36,-42 -12,-36';
  const B2=sm?'M54,-30 Q38,-46 12,-36':'M54,-28 Q38,-42 12,-36';
  g+=`<path d="${B1}" stroke="${lw}" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${B1}" transform="translate(0,3)" stroke="${lws}" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`;
  g+=`<path d="${B2}" stroke="${lw}" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${B2}" transform="translate(0,3)" stroke="${lws}" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`;
  /* eyes */
  for(const sd of [-1,1]){
    const cx=sd*32, cy=-8+look*2.2, op=1-blink*0.96, sq=sm?(lau?0.58:0.78):1;
    if(blink>0.82){g+=`<path d="M${cx-15},-10 Q${cx},-2 ${cx+15},-10" stroke="#3a2416" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M${cx-12},-18 Q${cx},-23 ${cx+12},-18" stroke="#8a5634" stroke-width="2" fill="none" opacity=".6"/>`;}
    else{g+=`<ellipse cx="${cx}" cy="${cy}" rx="15" ry="${f$(8.8*op*sq)}" fill="#f6efe2"/><circle cx="${cx+sd*1.5+look*1.2}" cy="${f$(cy+look*2.6)}" r="6.6" fill="#4b2e19"/><circle cx="${cx+sd*1.5+look*1.2}" cy="${f$(cy+look*2.6)}" r="3.2" fill="#150c06"/><circle cx="${cx-2+look*1.2}" cy="${f$(cy-2.4+look*2.6)}" r="1.9" fill="#fff"/><path d="M${cx-16},${f$(cy-4)} Q${cx},${f$(cy-12)} ${cx+16},${f$(cy-4)}" stroke="#3a2416" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M${cx-15},${f$(cy+9)} Q${cx},${f$(cy+15)} ${cx+15},${f$(cy+9)}" stroke="#9a6642" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>${lau?`<path d="M${cx-sd*17},${f$(cy-4)} l${sd*7},-4 M${cx-sd*17},${f$(cy+5)} l${sd*7},4" stroke="#8a5634" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>`:''}`;}
  }
  /* glasses */
  g+=`<g fill="none" stroke="#2f2218" stroke-width="4.2"><rect x="-58" y="-27" width="48" height="38" rx="13"/><rect x="10" y="-27" width="48" height="38" rx="13"/><path d="M-10,-10 Q0,-16 10,-10"/><path d="M-58,-12 L-68,-8 M58,-12 L68,-8"/></g>`;
  g+=`<path d="M-52,-22 L-32,-22 L-44,-2 Z" fill="#ffffff" opacity=".3"/><path d="M-18,2 L-34,6 L-40,4" stroke="#cfe8ff" stroke-width="3" opacity=".45" fill="none"/><path d="M16,-22 L36,-22 L24,-2 Z" fill="#ffffff" opacity=".22"/>`;
  /* nose */
  g+=`<path d="M-4,-8 C-10,8 -20,22 -18,30 C-16,38 -6,40 0,38 C8,40 18,38 20,30 C20,22 12,10 6,-6" fill="#c48a5c" opacity=".55"/><path d="M-2,-2 C-6,10 -12,22 -10,30" stroke="#ffe0b8" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/><path d="M-14,34 Q-8,38 -4,35 M14,34 Q8,38 4,35" stroke="#6b3c22" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  /* moustache */
  g+=`<path d="M-38,46 C-26,34 -8,36 0,41 C8,36 26,34 38,46 C26,50 12,52 0,50 C-12,52 -26,50 -38,46Z" fill="${lw}" stroke="${lws}" stroke-width="1.8"/><path d="M-24,42 q6,-3 12,0 M24,42 q-6,-3 -12,0" stroke="${lws}" stroke-width="1.4" fill="none" opacity=".7"/>`;
  /* mouth: worried, slight tremble */
  const mq=wr*1.6;
  if(sm){const mo=lau?(5+4*Math.sin(t*5.4)):1.5;
    g+=`<path d="M-27,58 Q0,${f$(64+mo)} 27,58 Q0,${f$(86+mo*2)} -27,58Z" fill="#6b2a1e"/><path d="M-19,62 Q0,${f$(68+mo)} 19,62 Q0,${f$(65+mo)} -19,62Z" fill="#f6efe2" opacity=".92"/><path d="M-27,58 Q0,${f$(64+mo)} 27,58" stroke="#5a2a1e" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-29,55 q-5,-2 -6,-8 M29,55 q5,-2 6,-8" stroke="#7a452c" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>`;
  }else{
    g+=`<path d="M-20,63 Q0,${f$(57+mq)} 20,63" stroke="#5a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M-12,70 Q0,${f$(74+mq)} 12,70" stroke="#a85a48" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/><path d="M-24,62 q-4,4 -3,8 M24,62 q4,4 3,8" stroke="#7a452c" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>`;
  }
  /* sweat drop of worry near temple */
  if(!sm){const sp=(t*0.42)%1; g+=`<path d="M62,${f$(-58+sp*16)} q-7,13 0,18 q7,-5 0,-18z" fill="#d6ecff" stroke="#7fb4dc" stroke-width="1.6" opacity="${f$(0.9-sp*0.25)}"/>`;}
  g+=`</g>`;
  return g;
}

EXTRA.p5_dukaan=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const pan=-9*e, push=1.04+0.065*e;
  const blink=[1.15,3.25].reduce((a,b)=>Math.max(a,clamp(1-Math.abs(t-b)/0.12,0,1)),0);
  const sw=Math.sin(t*1.9); /* bulb swing */
  const D=p5lin('p5wall',[[0,'#8a5a34'],[.45,'#b98252'],[1,'#d6a06a']],0,0,0,1)+p5lin('p5skin',[[0,'#e2ae80'],[.55,'#c98f60'],[1,'#a86e44']],0,0,.6,1)
    +p5lin('p5kurta',[[0,'#f7f0dc'],[.5,'#dcceb0'],[1,'#b09a78']],0,0,.2,1)+p5lin('p5hair',[[0,'#f4f2ee'],[.5,'#c9c6c0'],[1,'#9a948c']],0,0,0,1)
    +p5lin('p5cnt',[[0,'#8a5a34'],[.25,'#a06a3c'],[.6,'#6e4326'],[1,'#3a2114']],0,0,0,1)+p5lin('p5glass',[[0,'#cfeaff',.9],[.5,'#8ec2ee',.85],[1,'#ffd58a',.9]],0,0,1,1)
    +p5rad('p5bulb',[[0,'#fff6cc',1],[.18,'#ffd97a',.85],[.5,'#ffb04a',.32],[1,'#ff9a3a',0]],'50%','50%','50%')
    +p5rad('p5door',[[0,'#ffe1a6',1],[.45,'#ffb469',.85],[1,'#a85e7e',0]],'50%','50%','50%')
    +p5rad('p5lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.28],[1,'#ffd27a',0]],'50%','50%','50%')
    +p5lin('p5botG',[[0,'#4a2a16',0],[.45,'#2c180c',.8],[1,'#1c0f08',1]],0,0,0,1)
    +p5lin('p5cpap',[[0,'#ffffff',.25],[.5,'#dcbf86',.15],[1,'#a8884a',.35]],0,0,1,1)
    +P5_STEEL;
  /* ---------- BACK LAYER ---------- */
  let back=`<rect x="-60" y="-40" width="840" height="1360" fill="#3a2214"/>`;
  back+=`<rect x="58" y="270" width="604" height="492" fill="url(#p5wall)"/>`;
  back+=`<g filter="url(#b14)" opacity=".85">`+p5blot(22,60,660,280,750,'#6f4526',.22,80,31)+p5blot(18,60,660,280,750,'#f0c890',.2,70,47)+`</g>`;
  back+=`<path d="M120,300 C140,360 128,420 150,470 M540,300 C520,340 536,390 520,430" stroke="#6a4326" stroke-width="2" fill="none" opacity=".4"/>`;
  /* tiled lower wall band */
  back+=`<rect x="58" y="612" width="604" height="152" fill="#8a6a4e" opacity=".55"/>`;
  for(let i=0;i<9;i++)back+=`<line x1="${70+i*68}" y1="614" x2="${70+i*68}" y2="762" stroke="#5a4028" stroke-width="1.6" opacity=".4"/>`;
  back+=`<line x1="60" y1="660" x2="660" y2="660" stroke="#5a4028" stroke-width="1.6" opacity=".35"/>`;
  /* ceiling beam + top dark */
  back+=`<rect x="58" y="246" width="604" height="28" fill="#4a2a16"/><rect x="58" y="246" width="604" height="5" fill="#7a4a26" opacity=".7"/>`;
  /* window right: dusk light */
  back+=`<rect x="572" y="298" width="92" height="180" fill="#2f1c10"/><rect x="580" y="306" width="76" height="164" fill="url(#p5glass)"/>`;
  back+=`<rect x="616" y="306" width="4" height="164" fill="#3a2414"/><rect x="580" y="386" width="76" height="4" fill="#3a2414"/>`;
  back+=`<path d="M580,306 L656,306 L656,340 L580,306Z" fill="#fff" opacity=".18"/>`;
  back+=`<rect x="566" y="474" width="104" height="10" fill="#5a3a20"/>`;
  /* light shaft from window onto counter */
  back+=`<path d="M584,312 L652,470 L420,760 L300,760Z" fill="#ffd890" opacity=".14"/>`;
  /* shelves right */
  for(const sh of [{y:352,h:10,x0:428,x1:560},{y:470,h:10,x0:428,x1:560}]){
    back+=`<rect x="${sh.x0}" y="${sh.y}" width="${sh.x1-sh.x0}" height="${sh.h}" fill="#6b3f22"/><rect x="${sh.x0}" y="${sh.y}" width="${sh.x1-sh.x0}" height="3" fill="#b07a44" opacity=".8"/><rect x="${sh.x0+6}" y="${sh.y+sh.h}" width="10" height="14" fill="#4a2a14"/><rect x="${sh.x1-16}" y="${sh.y+sh.h}" width="10" height="14" fill="#4a2a14"/>`;
  }
  /* jars on top shelf (y 352 => items sit above: bottoms at 352) */
  const jars=[{x:446,w:30,h:58,c:'#e8942a'},{x:482,w:28,h:48,c:'#b5372c'},{x:516,w:30,h:62,c:'#6d8a3a'},{x:548,w:22,h:40,c:'#e8dcc0'}];
  seed(91);
  for(const j of jars){const x=j.x,y=352-j.h;back+=`<rect x="${x}" y="${y+8}" width="${j.w}" height="${j.h-8}" rx="5" fill="${j.c}" opacity=".88"/><rect x="${x}" y="${y+8}" width="${j.w}" height="${j.h-8}" rx="5" fill="url(#p5glass)" opacity=".35"/><rect x="${x+2}" y="${y+2}" width="${j.w-4}" height="8" rx="3" fill="#8a8f96"/><rect x="${x+3}" y="${y+j.h*0.45}" width="${j.w-6}" height="${j.h*0.3}" fill="#f6ecd4" opacity=".85"/>`;
    for(let k=0;k<4;k++)back+=`<line x1="${x+6}" y1="${y+j.h*0.5+k*4}" x2="${x+j.w-6}" y2="${y+j.h*0.5+k*4}" stroke="#5a3a20" stroke-width="1.4" opacity=".55"/>`;}
  /* second shelf: boxes + tins */
  const bxs=[{x:436,w:26,h:34,c:'#c8402e'},{x:466,w:26,h:26,c:'#e0b23a'},{x:496,w:24,h:38,c:'#2f6a9a'},{x:524,w:32,h:22,c:'#4a8a4a'}];
  for(const b of bxs){const y=470-b.h;back+=`<rect x="${b.x}" y="${y}" width="${b.w}" height="${b.h}" rx="3" fill="${b.c}" stroke="#3a2010" stroke-width="1.4" opacity=".95"/><rect x="${b.x+3}" y="${y+b.h*0.3}" width="${b.w-6}" height="${b.h*0.34}" fill="#f6ecd4" opacity=".8"/><rect x="${b.x}" y="${y}" width="${b.w*0.3}" height="${b.h}" fill="#fff" opacity=".14"/>`;}
  /* ---------- SALE CHART on left wall ---------- */
  const gk=ease(clamp(t/(dur*0.86),0,1));
  const cpts=[[100,356],[132,362],[162,384],[194,392],[226,428],[256,470]];
  let cline='M'+cpts.map(p=>p.join(',')).join(' L');
  let chart=`<g transform="rotate(-1.6 174 406)">`;
  chart+=`<rect x="86" y="304" width="180" height="208" rx="4" fill="#000" opacity=".3" transform="translate(7,9)" filter="url(#b6)"/>`;
  chart+=`<rect x="84" y="300" width="180" height="208" rx="4" fill="#f4e7c8"/>`;
  chart+=p5blot(8,92,256,308,500,'#c9a25a',.25,34,13);
  chart+=`<rect x="84" y="300" width="180" height="208" rx="4" fill="url(#p5cpap)" opacity=".55"/>`;
  chart+=`<rect x="122" y="290" width="44" height="16" fill="#d9c79a" opacity=".85" transform="rotate(-3 144 298)"/><rect x="212" y="290" width="44" height="16" fill="#d9c79a" opacity=".85" transform="rotate(4 234 298)"/>`;
  chart+=`<text x="174" y="340" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="31" fill="#8a2420" letter-spacing="3">SALE</text>`;
  chart+=`<text x="174" y="358" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#5a4430" letter-spacing="1.6">6 MAHEENE SE</text>`;
  chart+=`<line x1="104" y1="372" x2="104" y2="486" stroke="#5a4430" stroke-width="2"/><line x1="104" y1="486" x2="250" y2="486" stroke="#5a4430" stroke-width="2"/><path d="M98,480 L104,490 L110,480Z" fill="#5a4430"/>`;
  for(let i=0;i<5;i++)chart+=`<line x1="104" y1="${386+i*21}" x2="248" y2="${386+i*21}" stroke="#8a7a5a" stroke-width="1" opacity=".35"/>`;
  for(let i=0;i<6;i++)chart+=`<text x="${114+i*26}" y="500" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="9.5" fill="#6a5a44">${['J','F','M','A','M','J'][i]}</text>`;
  chart+=`<clipPath id="p5cclip"><rect x="96" y="366" width="${f$(160*gk)}" height="120"/></clipPath><g clip-path="url(#p5cclip)"><path d="${cline}" stroke="#b3261e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const hx=256,hy=470; const gk2=clamp((t-dur*0.78)/0.35,0,1);
  chart+=`<circle cx="${cpts[5][0]}" cy="${cpts[5][1]}" r="6" fill="#b3261e" opacity="${f$(gk)}"/>`;
  if(gk2>0)chart+=`<g transform="translate(214,444) rotate(-11) scale(${f$((0.7+0.3*ease(gk2))*(1+0.22*Math.sin(gk2*Math.PI)))})" opacity="${f$(clamp(gk2*1.6,0,1))}"><circle r="29" fill="none" stroke="#b3261e" stroke-width="3.4" opacity=".9"/><path d="M-9,-8 L9,8 M9,-8 L-9,8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="round"/><text x="0" y="23" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#b3261e">SALE DOWN</text></g>`;
  chart+=`</g>`;
  back+=chart;
  /* hanging strips (mid, top) */
  back+=`<g transform="rotate(${f$(sw*0.8)} 470 280)"><line x1="470" y1="196" x2="470" y2="270" stroke="#3a2a1c" stroke-width="2.4"/>`;
  back+=`<path d="M456,270 L484,270 L488,300 L452,300Z" fill="#5a4632"/><circle cx="470" cy="300" r="13" fill="url(#p5lamp)"/><ellipse cx="470" cy="300" rx="10" ry="13" fill="#fff2bf"/></g>`;
  /* ---------- MID LAYER: mama + counter items ---------- */
  let mid=`<g transform="translate(346,468)">${p5mama(t,blink,e)}</g>`;
  /* counter surface top */
  mid+=`<rect x="40" y="726" width="640" height="22" fill="#c08a52"/><rect x="40" y="726" width="640" height="5" fill="#e8b878" opacity=".75"/><rect x="40" y="744" width="640" height="8" fill="#4a2a14" opacity=".55"/>`;
  /* ledger (open copy) in front of Mama */
  mid+=`<g transform="translate(396,706) rotate(-3)"><rect x="-76" y="-10" width="156" height="40" rx="3" fill="#000" opacity=".3" transform="translate(4,5)" filter="url(#b2)"/><rect x="-78" y="-14" width="76" height="40" rx="3" fill="#7a2a22"/><rect x="2" y="-14" width="76" height="40" rx="3" fill="#f6ecd2"/><path d="M0,-14 L0,26" stroke="#3a1a12" stroke-width="3"/>`;
  for(let i=0;i<4;i++)mid+=`<line x1="8" y1="${-8+i*8}" x2="70" y2="${-8+i*8}" stroke="#8a7a5e" stroke-width="1.2" opacity=".6"/>`;
  mid+=`</g>`;
  /* Mama's hand with pen resting on ledger (our right side of counter) */
  const wr2=Math.sin(t*7.5)*1.6, wr3=Math.cos(t*7.5)*1.2;
  mid+=`<g transform="translate(${f$(436+wr2)},${f$(716+wr3)}) rotate(-24)"><path d="M0,0 C18,-6 34,-14 46,-26 C52,-32 46,-40 38,-36 C24,-30 10,-22 -4,-16Z" fill="#f0e6d0" stroke="#9a8460" stroke-width="1.6"/><path d="M40,-30 C48,-36 58,-38 62,-32 C64,-26 56,-20 48,-20Z" fill="#c48a5c" stroke="#7a452c" stroke-width="1.8"/><rect x="52" y="-70" width="8" height="48" rx="3" fill="#2f4a8a" transform="rotate(14 56 -46)"/><path d="M60,-26 l8,10" stroke="#2f4a8a" stroke-width="5" stroke-linecap="round"/></g>`;
  /* brass tarazu on counter right */
  mid+=`<g transform="translate(616,726) scale(1.02)"><ellipse cx="2" cy="2" rx="52" ry="8" fill="#000" opacity=".35"/><path d="M-48,-2 L48,-2 L40,-16 L-40,-16Z" fill="#8a5c1e"/><path d="M-48,-2 L48,-2 L44,-7 L-44,-7Z" fill="#d9a23c"/><rect x="-6" y="-64" width="12" height="50" fill="#b8822a"/><rect x="-4" y="-64" width="3" height="50" fill="#f6d27a" opacity=".7"/><rect x="-52" y="-66" width="104" height="9" rx="4" fill="#c9922e"/><path d="M-50,-66 L-50,-40 M50,-66 L50,-40" stroke="#7a5a1c" stroke-width="2"/><path d="M-72,-36 L-28,-36 L-34,-24 L-66,-24Z" fill="#d9a23c" stroke="#7a5a1c" stroke-width="2"/><path d="M28,-36 L72,-36 L66,-24 L34,-24Z" fill="#d9a23c" stroke="#7a5a1c" stroke-width="2"/><circle cx="0" cy="-56" r="7" fill="#f6d27a" stroke="#7a5a1c" stroke-width="2"/></g>`;
  /* chai glass left on counter */
  mid+=`<g transform="translate(116,702)"><ellipse cx="2" cy="26" rx="26" ry="6" fill="#000" opacity=".3"/><path d="M-16,-22 L16,-22 L13,22 Q0,28 -13,22Z" fill="#e8c48a" opacity=".92"/><path d="M-15,-14 L15,-14 L13,18 Q0,23 -13,18Z" fill="#b5652e"/><ellipse cx="0" cy="-14" rx="15" ry="5" fill="#e2a25a"/><path d="M-10,-20 L-9,18" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/><rect x="-17" y="-24" width="34" height="5" rx="2" fill="#f6ecd4" opacity=".8"/>`;
  for(let i=0;i<3;i++){const ph=(t*0.5+i/3)%1;mid+=`<path d="M${-6+i*6},${-26-ph*44} q${8*Math.sin(ph*6+i)},-16 ${4*Math.sin(ph*6+i+1)},-30" stroke="#fff6e6" stroke-width="4" fill="none" opacity="${f$((1-ph)*0.5)}" stroke-linecap="round" filter="url(#b2)"/>`;}
  mid+=`</g>`;
  /* ---------- FRONT LAYER (blurred, parallax) ---------- */
  let front='';
  /* hanging sachet strip left, blurred */
  front+=`<g transform="rotate(${f$(-sw*1.6)} 70 236)" filter="url(#b6)" opacity=".97"><line x1="70" y1="220" x2="70" y2="296" stroke="#3a2414" stroke-width="4"/>`;
  for(let r=0;r<6;r++)for(let c=0;c<2;c++){const x=40+c*30,y=296+r*46;front+=`<rect x="${x}" y="${y}" width="27" height="38" rx="3" fill="${(r+c)%3===0?'#d84a3a':((r+c)%3===1?'#e8b23a':'#3a7a9a')}" stroke="#3a2414" stroke-width="1.6"/><rect x="${x+4}" y="${y+8}" width="19" height="13" rx="2" fill="#fff6e0" opacity=".75"/>`;}front+=`</g>`;
  /* blurred jar bottom-right (bright bokeh) */
  front+=`<g filter="url(#b6)" opacity=".95"><rect x="588" y="842" width="150" height="230" rx="30" fill="#4a2a14"/><rect x="598" y="866" width="130" height="184" rx="24" fill="#cc6e2c" opacity=".85"/><rect x="616" y="854" width="30" height="170" rx="12" fill="#fff" opacity=".3"/><ellipse cx="654" cy="868" rx="60" ry="16" fill="#ffd27a" opacity=".6"/></g>`;
  /* light rays + dust */
  let fx=`<ellipse cx="470" cy="300" rx="150" ry="150" fill="url(#p5lamp)" opacity=".55"/>`;
  fx+=`<path d="M600,318 L654,330 L560,760 L470,760Z" fill="#ffe2a8" opacity=".1"/>`;
  fx+=p5dust(30,t,110,640,330,740,'#ffe9b8',21,1.2);
  /* comp */
  let g=`<rect width="720" height="1280" fill="#24140a"/>`;
  g+=`<g transform="translate(360,620) scale(${f$(push)}) translate(${f$(-360+pan)},-620)"><g transform="translate(${f$(pan*0.35)},0)">${back}</g><g transform="translate(${f$(pan*0.7)},0)">${mid}</g><g transform="translate(${f$(pan*1.5)},0)">${front}</g></g>${fx}`;
  /* counter front + dark bottom + warm grade */
  g+=`<rect x="0" y="758" width="720" height="120" fill="url(#p5cnt)"/><rect x="0" y="758" width="720" height="4" fill="#2a160c" opacity=".8"/>`;
  for(let i=0;i<7;i++)g+=`<path d="M${30+i*104},760 C${36+i*104},830 ${22+i*104},900 ${34+i*104},980" stroke="#3a2010" stroke-width="2" fill="none" opacity=".45"/>`;
  g+=`<rect x="0" y="878" width="720" height="402" fill="url(#p5botG)"/>`;
  g+=`<g filter="url(#b6)" opacity=".92"><g transform="translate(70,1092) scale(2.5)">${p5tin(false,{band:'#2f5f96'})}</g></g>`;
  g+=`<rect x="0" y="884" width="720" height="3" fill="#ffcf8a" opacity=".18"/>`;
  g+=`<rect width="720" height="1280" fill="#ffb86a" opacity=".07" style="mix-blend-mode:screen"/><rect width="720" height="330" fill="#1a0f08" opacity=".35"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#0c0704"/>${g}`+p5finish();
};

/* =====================================================================================
   SHOT 2 -- p5_dabbe : counter-top still life, crate of 40 steel dabba + chits, warm light
   ===================================================================================== */
EXTRA.p5_dabbe=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const pan=14*e, push=1.02+0.07*e;
  const D=p5lin('p5steel',[[0,'#6d7f8d'],[.18,'#e8eff4'],[.34,'#ffffff'],[.5,'#a8b9c6'],[.74,'#7b8d9c'],[.9,'#c3d0da'],[1,'#5f7180']],0,0,1,0)
    +p5lin('p5wood',[[0,'#6e4020'],[.35,'#8a5528'],[.7,'#5a3318'],[1,'#38200f']],0,0,1,1)
    +p5lin('p5wood2',[[0,'#a06a38'],[.5,'#7a4a24'],[1,'#4a2a14']],0,0,0,1)
    +p5lin('p5crate',[[0,'#b47c42'],[.5,'#8f5e2e'],[1,'#5f3a1c']],0,0,0,1)
    +p5lin('p5bgd',[[0,'#3a2214'],[.5,'#6e4424'],[1,'#24140a']],0,0,0,1)
    +p5rad('p5lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.28],[1,'#ffd27a',0]],'50%','50%','50%')
    +p5rad('p5shaft',[[0,'#ffe0a0',.55],[.6,'#ffc878',.18],[1,'#ffc878',0]],'50%','50%','50%')
    +p5lin('p5papg',[[0,'#fff8e2'],[1,'#d9c79a']],0,0,1,1);
  /* background: dark warm shop bokeh */
  let bg=`<rect width="720" height="1280" fill="url(#p5bgd)"/>`;
  bg+=p5blot(14,60,660,120,700,'#a86a34',.35,120,77)+p5blot(10,60,660,120,700,'#ffcf8a',.2,90,78);
  const bk=[[130,330,64,'#ffc46a',.4],[600,300,80,'#ffb85a',.34],[520,470,46,'#ffe0a0',.3],[100,540,58,'#ffd27a',.28],[640,660,70,'#e88a3a',.25],[260,220,52,'#ffe9b8',.24]];
  for(const b of bk)bg+=`<g filter="url(#b14)" opacity="${b[4]}"><circle cx="${b[0]+Math.sin(t*0.5+b[0])*4}" cy="${b[1]}" r="${b[2]}" fill="${b[3]}"/></g>`;
  /* soft jars silhouette on shelf far behind */
  bg+=`<g filter="url(#b6)" opacity=".45"><rect x="80" y="250" width="70" height="150" rx="10" fill="#c8803a"/><rect x="180" y="230" width="80" height="170" rx="10" fill="#8a5a2a"/><rect x="520" y="240" width="74" height="160" rx="10" fill="#b86a30"/><rect x="610" y="262" width="60" height="140" rx="10" fill="#7a5a3a"/></g>`;
  bg+=`<rect x="40" y="150" width="640" height="12" fill="#2a160c" opacity=".7"/>`;
  /* light shaft from top-left */
  bg+=`<path d="M-40,120 L240,120 L640,820 L200,860Z" fill="#ffd68a" opacity=".12"/>`;
  /* counter top surface (perspective table) */
  const CTOP=`<path d="M-40,760 L760,760 L760,1280 L-40,1280Z" fill="url(#p5wood)"/>`;
  let ctop=`<rect x="0" y="752" width="720" height="6" fill="#e0aa62" opacity=".7"/><rect x="0" y="752" width="720" height="540" fill="url(#p5wood)"/>`;
  ctop+=`<path d="M-10,840 C180,832 420,846 730,836 M-10,960 C220,950 460,966 730,954 M-10,1090 C200,1082 480,1096 730,1086" stroke="#3a2010" stroke-width="2.4" fill="none" opacity=".4"/>`;
  ctop+=`<ellipse cx="360" cy="860" rx="420" ry="130" fill="#ffcf8a" opacity=".14"/>`;
  /* crate: slatted wooden tray with 40 dabba (5x3 visible + back rows) */
  const cx=360, cy=686;
  let cr=`<g transform="translate(${cx},${cy})">`;
  cr+=`<ellipse cx="6" cy="112" rx="270" ry="26" fill="#000" opacity=".38" filter="url(#b6)"/>`;
  /* back wall of crate */
  cr+=`<path d="M-252,-44 L252,-44 L232,96 L-232,96Z" fill="#5a3518"/>`;
  /* back rows of tins (peeking) */
  for(let r=0;r<3;r++){const n=5,x0=-214+r*4,y0=-18-r*26,sc=0.9-r*0.07;
    for(let i=0;i<n;i++){const x=x0+i*96*sc+i*4,y=y0;cr+=`<g transform="translate(${f$(x)},${f$(y)}) scale(${sc})" opacity="${0.9-r*0.16}">${p5tin(false,{dent:false})}</g>`;}}
  /* visible front two rows of tins (bottom at their y) */
  const tins=[];
  for(let r=0;r<2;r++){const n=5,sc=0.98-r*0.1,x0=-206+r*22,y=46-r*54;for(let i=0;i<n;i++)tins.push({x:x0+i*(186*sc),y:y,sc:sc,ph:i*0.3});}
  /* easing lift: 3 tins get placed with bounce */
  tins.forEach((tn,i)=>{const t0=0.5+i*0.42, k=clamp((t-t0)/0.5,0,1);const drop=(1-ease(k))*70;const sq=k>0&&k<1?Math.sin(k*Math.PI)*0.08:0;
    const gl=0.5+0.5*Math.sin(t*2.2+i*1.7);
    cr+=`<g transform="translate(${f$(tn.x)},${f$(tn.y-drop)}) scale(${f$((tn.sc+sq)*1.06)})">${p5tin(false,{dent:i%3===0})}<rect x="-24" y="-70" width="6" height="50" fill="#fff" opacity="${f$(0.16*gl)}"/></g>`;
    if(drop>26)cr+=`<ellipse cx="${f$(tn.x)}" cy="${f$(tn.y+4)}" rx="24" ry="5" fill="#2a160c" opacity=".35"/>`;
  });
  /* crate front plank */
  cr+=`<path d="M-258,-6 L258,-6 L238,114 L-238,114Z" fill="url(#p5crate)" stroke="#3f2410" stroke-width="2.5"/>`;
  cr+=`<path d="M-258,-6 L258,-6 L256,8 L-256,8Z" fill="#d09a5a" opacity=".75"/>`;
  cr+=`<path d="M-250,76 L250,76 L246,98 L-246,98Z" fill="#000" opacity=".22"/>`;
  for(let i=0;i<5;i++)cr+=`<circle cx="${-220+i*110}" cy="8" r="4" fill="#3f2410"/><circle cx="${-214+i*110}" cy="108" r="4" fill="#3f2410"/>`;
  cr+=`<path d="M-240,56 C-160,62 160,62 240,56" stroke="#5f3a1c" stroke-width="2" fill="none" opacity=".6"/>`;
  /* hand-painted "40" on crate front with brush texture + drip */
  cr+=`<g transform="translate(-4,66)"><text x="0" y="0" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="76" fill="#f3e2c0" opacity=".92">40</text><text x="60" y="-6" text-anchor="start" font-family="Inter,sans-serif" font-weight="800" font-size="19" fill="#f3e2c0" opacity=".88" letter-spacing="2">GHAR</text><path d="M-40,8 q-2,16 2,30 M24,8 q3,12 0,24" stroke="#f3e2c0" stroke-width="4" stroke-linecap="round" opacity=".7" fill="none"/></g>`;
  cr+=`</g>`;
  /* chits (parchi) on tins: cream slips tied with jute, one readable tag in front */
  let chits='';
  const tagTiles=[[166,770,-13],[590,800,11]];
  tagTiles.forEach((q,i)=>{const fl=Math.sin(t*1.8+i*1.3)*3.2;
    chits+=`<g transform="translate(${q[0]},${q[1]}) rotate(${q[2]+fl})"><rect x="-34" y="-24" width="72" height="50" rx="4" fill="#000" opacity=".3" transform="translate(3,4)" filter="url(#b2)"/><rect x="-36" y="-28" width="72" height="50" rx="4" fill="url(#p5papg)" stroke="#b89a5a" stroke-width="1.6"/><path d="M-24,-14 h48 M-24,-4 h40 M-24,6 h44 M-24,16 h28" stroke="#5a4a34" stroke-width="2.2" opacity=".7" stroke-linecap="round"/><circle cx="-28" cy="-18" r="3.4" fill="none" stroke="#7a5a2c" stroke-width="1.6"/><path d="M-28,-18 q-10,-12 -20,-8 q10,2 12,10" stroke="#a8803c" stroke-width="2" fill="none"/></g>`;});
  /* readable parchi standing in front-right */
  let parchi=`<g transform="translate(602,524) rotate(${f$(7+Math.sin(t*1.7)*2.2)}) scale(.98)">`;
  parchi+=`<rect x="-70" y="-88" width="146" height="176" rx="6" fill="#000" opacity=".33" transform="translate(6,8)" filter="url(#b6)"/>`;
  parchi+=`<rect x="-74" y="-92" width="146" height="176" rx="6" fill="url(#p5papg)" stroke="#bd9c5a" stroke-width="2"/>`;
  parchi+=`<path d="M-74,-92 q20,10 34,-4 q16,14 38,-2 q18,12 36,-6 q20,10 38,2 l0,20 l-146,0Z" fill="#e2cfa0" opacity=".8"/>`;
  parchi+=`<text x="-56" y="-40" font-family="Lora,serif" font-weight="700" font-size="23" fill="#8a2420">Dabba ULTA</text>`;
  parchi+=`<text x="-56" y="-12" font-family="Lora,serif" font-weight="700" font-size="23" fill="#8a2420">rakh do...</text>`;
  parchi+=`<path d="M-56,2 L60,2 M-56,14 L30,14" stroke="#5a4a34" stroke-width="2" opacity=".55" stroke-linecap="round"/>`;
  parchi+=`<text x="-56" y="46" font-family="Lora,serif" font-weight="700" font-size="21" fill="#1f5e3a">Doodh 2 litre</text>`;
  parchi+=`<text x="-56" y="68" font-family="Lora,serif" font-weight="700" font-size="16" fill="#3a2a1a">— Mama</text>`;
  parchi+=`<g transform="translate(22,-74)"><circle r="9" fill="none" stroke="#b89a5a" stroke-width="2.4"/><path d="M-8,4 q-22,16 -34,2" stroke="#a8803c" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  parchi+=`</g>`;
  /* foreground: blurred chai glass bottom-left + steel lid glints */
  let fg=`<g filter="url(#b2)" opacity=".96"><g transform="translate(84,1076) scale(.86)"><ellipse cx="4" cy="20" rx="76" ry="14" fill="#000" opacity=".4"/><path d="M-44,-54 L44,-54 L36,20 Q0,34 -36,20Z" fill="#e8c48a" opacity=".9"/><path d="M-42,-38 L42,-38 L36,12 Q0,24 -36,12Z" fill="#b5652e"/><ellipse cx="0" cy="-38" rx="42" ry="11" fill="#e2a25a"/><path d="M-26,-46 L-22,12" stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"/></g></g>`;
  const ph0=(t*0.42)%1, ph1=(t*0.42+.5)%1;
  fg+=`<g filter="url(#b6)" opacity=".5">`;
  for(const ph of [ph0,ph1])fg+=`<path d="M${70+Math.sin(ph*7)*22},${1000-ph*150} q${26*Math.sin(ph*7+.6)},-36 ${6*Math.sin(ph*7+1)},-70" stroke="#fff4e0" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  fg+=`</g>`;
  /* dust + light */
  let fx=`<ellipse cx="190" cy="180" rx="330" ry="240" fill="url(#p5shaft)" opacity=".5"/>`+p5dust(24,t,80,660,260,900,'#ffe9b8',33,1);
  /* glint sweep across all tins */
  const gs=(t*0.9)%1;
  fx+=`<g opacity=".9"><path d="M${-160+gs*1000},520 l36,0 l-70,300 l-36,0Z" fill="#fff6d8" opacity=".12"/></g>`;
  /* compose layers with parallax */
  let g=`${P5.defs(D)}<rect width="720" height="1280" fill="#24140a"/>`;
  g+=`<g transform="translate(360,620) scale(${f$(push)}) translate(${f$(-360+pan)},-620)">`;
  g+=`<g transform="translate(${f$(pan*0.3-20)},${f$(-10)})"><g transform="scale(1.07)">${bg}</g></g>`;
  g+=`<g transform="translate(${f$(pan*0.7)},0)">${ctop}<g transform="translate(0,-16)">${cr}</g>${chits}<g transform="translate(-6,-8)">${parchi}</g></g>`;
  g+=`<g transform="translate(${f$(pan*1.4)},0)">${fg}</g></g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#ff9a4a" opacity=".07" style="mix-blend-mode:screen"/>`;
  g+=p5finish();
  return g;
};

/* =====================================================================================
   SHOT 3 -- p5_subah : dawn lane, 32 steel dabbe ULTE on doorsteps, mist, birds
   ===================================================================================== */
function p5house(x,y,w,h,wall,roof,doorC,lit,win){
  /* simple storybook house elevation, door center-left, window right, roof overhang */
  let g=`<g transform="translate(${x},${y})">`;
  g+=`<rect x="0" y="${-h}" width="${w}" height="${h}" fill="${wall}"/>`;
  g+=`<rect x="0" y="${-h}" width="${w}" height="${h}" fill="url(#p5hsh)"/>`;
  g+=p5blot(6,4,w-4,-h+8,-8,'#ffd9a0',.25,w*0.3,x+w);
  g+=`<path d="M-16,${-h+6} L${w/2},${-h-44} L${w+16},${-h+6}Z" fill="${roof}"/><path d="M-16,${-h+6} L${w/2},${-h-44} L${w/2+8},${-h-36} L-2,${-h+6}Z" fill="#ffcf8a" opacity=".35"/>`;
  g+=`<rect x="-16" y="${-h+4}" width="${w+32}" height="8" fill="#2a1c1e" opacity=".55"/>`;
  /* door */
  const dw=w*0.3,dh=h*0.6,dx=w*0.16,dy=-dh;
  g+=`<rect x="${dx-5}" y="${dy-6}" width="${dw+10}" height="${dh+6}" fill="#3a2420"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="${doorC}"/>`;
  g+=`<rect x="${dx}" y="${dy}" width="${dw*0.5}" height="${dh}" fill="#000" opacity=".18"/><circle cx="${dx+dw*0.82}" cy="${dy+dh*0.55}" r="3" fill="#e8b24a"/><rect x="${dx+4}" y="${dy+6}" width="${dw-8}" height="${dh*0.34}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`;
  /* diya / toran dot above door */
  g+=`<circle cx="${dx+dw/2}" cy="${dy-16}" r="5" fill="#ffd27a" opacity="${lit?1:.4}"/><circle cx="${dx+dw/2}" cy="${dy-16}" r="13" fill="url(#p5lamp)" opacity="${lit?.9:.3}"/>`;
  /* window */
  const wx=w*0.56,wy=-h*0.78,ww=w*0.3,wh=h*0.3;
  g+=`<rect x="${wx-4}" y="${wy-4}" width="${ww+8}" height="${wh+8}" fill="#3a2420"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${win||'#ffcf7a'}"/>`;
  g+=`<line x1="${wx+ww/2}" y1="${wy}" x2="${wx+ww/2}" y2="${wy+wh}" stroke="#3a2420" stroke-width="3"/><line x1="${wx}" y1="${wy+wh/2}" x2="${wx+ww}" y2="${wy+wh/2}" stroke="#3a2420" stroke-width="3"/>`;
  g+=`<rect x="${wx-2}" y="${wy+wh/2+2}" width="${ww+4}" height="4" fill="#ffb45a" opacity=".7"/>`;
  g+=`</g>`;return g;
}
EXTRA.p5_subah=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.035+0.06*e, pan=-6*e;
  const D=p5lin('p5sky',[[0,'#1f2c5c'],[.35,'#4a4a86'],[.62,'#c2708a'],[.82,'#f6a35e'],[1,'#ffdd9e']],0,0,0,1)
    +p5rad('p5sun',[[0,'#fff8d8',1],[.2,'#ffd27a',.9],[.5,'#ff9a5a',.35],[1,'#ff9a5a',0]],'50%','50%','50%')
    +p5lin('p5road',[[0,'#b88a7a'],[.2,'#8a6f78'],[.6,'#4f4058'],[1,'#2a2238']],0,0,0,1)
    +p5lin('p5hsh',[[0,'#1a1230',.1],[.6,'#1a1230',.28],[1,'#ffb86a',.22]],0,0,0,1)
    +p5lin('p5steel',[[0,'#6d7f8d'],[.18,'#f4f8fb'],[.34,'#fff'],[.5,'#b8c8d4'],[.74,'#8a9cab'],[.9,'#ffd9a0'],[1,'#7a8c9a']],0,0,1,0)
    +p5lin('p5mist',[[0,'#ffe6c8',0],[.5,'#ffe6c8',.55],[1,'#ffe6c8',0]],0,0,1,0)
    +p5rad('p5lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.28],[1,'#ffd27a',0]],'50%','50%','50%')
    +p5lin('p5warm5',[[0,'#ffb86a'],[.5,'#ffe2b0'],[1,'#5a4a8a']],0,0,0,1);
  let g=`${P5.defs(D)}<rect width="720" height="1280" fill="#2a2a58"/>`;
  /* sky + sun */
  let sky=`<rect x="0" y="0" width="720" height="820" fill="url(#p5sky)"/>`;
  seed(55);for(let i=0;i<46;i++){const x=rnd()*720,y=rnd()*260,r=.5+rnd()*1.3;sky+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(r)}" fill="#fff" opacity="${f$(.25+.5*rnd()*(1-y/300))}"/>`;}
  const sunY=556-8*e;
  sky+=`<circle cx="560" cy="${f$(sunY)}" r="300" fill="url(#p5sun)" opacity=".9"/><circle cx="560" cy="${f$(sunY)}" r="48" fill="#fff2c4"/><circle cx="560" cy="${f$(sunY)}" r="42" fill="#ffe6a0"/>`;
  /* soft clouds streaks */
  sky+=`<g opacity=".55"><ellipse cx="180" cy="252" rx="140" ry="12" fill="#ffb08a"/><ellipse cx="560" cy="212" rx="120" ry="10" fill="#ffc09a"/><ellipse cx="360" cy="320" rx="180" ry="13" fill="#ff9a7a" opacity=".7"/><ellipse cx="120" cy="400" rx="130" ry="10" fill="#ffd09a" opacity=".6"/><ellipse cx="620" cy="430" rx="110" ry="9" fill="#ffe0b0" opacity=".6"/></g>`;
  /* far skyline silhouettes */
  let far=`<g opacity=".8">`;
  const fs=[[0,690,90,120],[70,706,70,90],[130,680,86,140],[210,700,64,100],[290,690,80,126],[560,700,90,100],[640,676,90,140]];seed(12);
  for(const b of fs){far+=`<rect x="${b[0]}" y="${b[1]-b[3]+30}" width="${b[2]}" height="${b[3]}" fill="#6a5684"/><rect x="${b[0]}" y="${b[1]-b[3]+30}" width="${b[2]}" height="${b[3]}" fill="url(#p5hsh)" opacity=".6"/>`;}
  for(let i=0;i<9;i++){const x=20+((i*83)%660),y=640+((i*29)%40);far+=`<rect x="${x}" y="${y}" width="5" height="6" fill="#ffd27a" opacity=".75"/>`;}
  far+=`</g>`;
  /* wires + poles */
  let wires=`<g stroke="#241a30" fill="none" stroke-width="2.2" opacity=".8"><path d="M-10,470 Q360,520 730,452"/><path d="M-10,500 Q360,552 730,484"/></g>`;
  wires+=`<g fill="#2a1e2e"><rect x="60" y="330" width="8" height="400"/><rect x="34" y="346" width="60" height="6"/><rect x="40" y="372" width="48" height="5"/><rect x="650" y="352" width="7" height="340"/><rect x="628" y="366" width="50" height="6"/></g>`;
  /* birds on wire */
  for(let i=0;i<3;i++){const bx=250+i*26,by=500+i*1.5+(i===1?3:0);wires+=`<path d="M${bx-8},${by} q4,-9 8,-2 q4,-7 8,2" fill="#241a30"/><circle cx="${bx+8}" cy="${by-6}" r="4" fill="#241a30"/><path d="M${bx+11},${by-6} l6,1 l-6,2z" fill="#241a30"/>`;}
  /* flying birds (flap) */
  for(let i=0;i<6;i++){const bx=90+i*46+((t*26+i*11)%120)-40,by=300-i*16+((i%2)*18),fl=Math.sin(t*6+i*1.2)*0.5+0.5;wires+=`<path d="M${f$(bx-9)},${f$(by-fl*5)} Q${f$(bx-4)},${f$(by+2)} ${f$(bx)},${f$(by)} Q${f$(bx+4)},${f$(by+2)} ${f$(bx+9)},${f$(by-fl*5)}" stroke="#2a1e2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;}
  /* road */
  let road=`<rect x="0" y="692" width="720" height="588" fill="url(#p5road)"/>`;
  road+=`<path d="M0,692 L720,692 L720,734 L0,734Z" fill="#ffb46a" opacity=".22"/>`;
  for(let i=0;i<12;i++)road+=`<path d="M${-20+i*66},${f$(708+i*4)} L${f$(-180+i*90)},${f$(1280)}" stroke="#ffd08a" stroke-width="${f$(2+i*0.3)}" opacity=".16"/>`;
  seed(9);for(let i=0;i<40;i++){const x=rnd()*720,y=740+rnd()*520;road+=`<ellipse cx="${f$(x)}" cy="${f$(y)}" rx="${f$(10+rnd()*18)}" ry="${f$(3+rnd()*4)}" fill="#1a1428" opacity="${f$(.12+.2*rnd())}"/>`;}
  /* ---- houses row (ground line y=726) ---- */
  let hs='';
  hs+=p5house(84,692,150,250,'#7a4c4e','#3a2434','#4a2a2c',1,'#ffd27a');
  hs+=p5house(258,692,136,226,'#8a5a52','#40283a','#3f2a2c',1,'#ffc46a');
  hs+=p5house(420,692,122,206,'#6e4a58','#38263a','#3a2628',1,'#ffd890');
  /* wall shadow + plants */
  hs+=`<path d="M84,642 L84,692 L234,692 L234,642Z" fill="#1a1230" opacity=".18"/>`;
  for(const bx of [246,406,552]){const sw=Math.sin(t*1.4+bx)*2.4;hs+=`<g transform="translate(${bx},692)"><ellipse cx="0" cy="2" rx="16" ry="5" fill="#1a1428" opacity=".4"/><path d="M0,0 C-2,-22 0,-40 4,-54" stroke="#3a2a1c" stroke-width="4" fill="none"/><g transform="rotate(${f$(sw)} 4 -50)"><ellipse cx="-12" cy="-58" rx="16" ry="6" fill="#3a5a44" transform="rotate(-28 -12 -58)"/><ellipse cx="18" cy="-60" rx="16" ry="6" fill="#476a50" transform="rotate(24 18 -60)"/><ellipse cx="4" cy="-68" rx="13" ry="6" fill="#4f7658"/></g></g>`;}
  /* ---- ULTE dabbe on doorsteps (rotated 180) ---- */
  let tins='';
  const spots=[{x:158,y:692+16,s:1.42},{x:326,y:692+14,s:1.26},{x:482,y:692+12,s:1.12}];
  spots.forEach((sp,i)=>{
    const gl=(t*0.8+i*0.35)%1;
    tins+=`<ellipse cx="${sp.x+4}" cy="${sp.y+2}" rx="${34*sp.s}" ry="${8*sp.s}" fill="#1a1020" opacity=".5"/>`;
    tins+=`<g transform="translate(${sp.x},${sp.y}) scale(${sp.s})">${p5tin(true,{band:i===1?'#2f5f96':'#2f6a5a'})}</g>`;
    /* chit next to dabba under a stone */
    const fl=Math.sin(t*2.0+i*1.7)*3;
    tins+=`<g transform="translate(${sp.x-46*sp.s},${sp.y+6}) rotate(${f$(-8+fl)}) scale(${sp.s})"><rect x="-20" y="-12" width="40" height="26" rx="3" fill="#f6ecd2" stroke="#b89a5a" stroke-width="1.4"/><path d="M-12,-4 h24 M-12,4 h18" stroke="#5a4a34" stroke-width="1.8" opacity=".7" stroke-linecap="round"/><ellipse cx="2" cy="-10" rx="13" ry="6" fill="#6a6a78"/><ellipse cx="0" cy="-12" rx="10" ry="5" fill="#8a8a98"/></g>`;
    /* sparkle glint */
    if(gl<0.35){const a=1-gl/0.35;tins+=`<g transform="translate(${sp.x+18*sp.s},${sp.y-78*sp.s}) scale(${(0.6+a*0.7)*sp.s})" opacity="${f$(a)}"><path d="M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z" fill="#fff6d8"/></g>`;}
  });
  /* silhouette aunty at first door, bending to pick dabba, dupatta sway */
  const bend=6+4*Math.sin(t*1.3);
  let ppl=`<g transform="translate(206,692)"><ellipse cx="0" cy="2" rx="34" ry="8" fill="#1a1020" opacity=".45"/>`;
  ppl+=`<g transform="rotate(${f$(bend)})"><path d="M-18,0 L-14,-64 Q-12,-92 2,-98 Q18,-94 20,-64 L22,0Z" fill="#3a2340"/><path d="M14,-92 Q34,-64 30,-4 L16,-4 Q18,-58 2,-86Z" fill="#c8402e" opacity=".9"/><path d="M-14,-64 Q-30,-40 -34,-8 L-22,-6 Q-18,-36 -6,-60Z" fill="#3a2340"/><circle cx="2" cy="-110" r="16" fill="#3a2340"/><path d="M-14,-108 Q2,-132 20,-112 L14,-100 Q2,-114 -10,-104Z" fill="#c8402e"/><path d="M18,-96 Q34,-70 36,-24" stroke="#3a2340" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`;
  /* mist bands drifting */
  let mist='';
  for(let i=0;i<5;i++){const y=676+i*26,mx=((t*16*(i%2?-1:1)+i*160)%900+900)%900-90;mist+=`<rect x="${f$(mx)}" y="${y}" width="420" height="${f$(20+i*7)}" fill="url(#p5mist)" opacity="${f$(.38-i*0.04)}" filter="url(#b6)"/>`;}
  /* tree + beta on cycle with crate of dabba (far lane, moving left) */
  let life=`<g transform="translate(648,692)"><ellipse cx="0" cy="2" rx="46" ry="8" fill="#1a1020" opacity=".4"/><path d="M-6,0 C-4,-40 -2,-80 2,-118 L12,-118 C8,-80 8,-40 10,0Z" fill="#2a1e34"/><path d="M2,-86 C-22,-88 -40,-108 -34,-132 C-14,-128 6,-108 2,-86Z" fill="#3a2c44"/><path d="M6,-96 C26,-102 48,-126 46,-150 C24,-142 8,-120 6,-96Z" fill="#33263e"/><path d="M6,-104 C10,-136 30,-156 56,-160 C50,-134 32,-112 6,-104Z" fill="#3f3050"/><path d="M10,-110 C0,-140 -18,-160 -42,-164 C-34,-138 -14,-118 10,-110Z" fill="#35283f"/></g>`;
  const ck=clamp(t/(dur*0.95),0,1), cx2=lerp(702,470,ck), cy2=760;
  life+=`<g transform="translate(${f$(cx2)},${cy2}) scale(.92)"><ellipse cx="0" cy="2" rx="44" ry="5" fill="#1a1020" opacity=".45"/><circle cx="-28" cy="-18" r="19" fill="none" stroke="#241a30" stroke-width="4"/><circle cx="28" cy="-18" r="19" fill="none" stroke="#241a30" stroke-width="4"/><path d="M-28,-18 L-8,-46 L24,-46 L28,-18 M-8,-46 L8,-18 L-28,-18" stroke="#241a30" stroke-width="4" fill="none"/><rect x="34" y="-74" width="8" height="30" rx="3" fill="#241a30"/><g transform="translate(-26,-50)"><rect x="-22" y="-26" width="42" height="26" rx="3" fill="#3a2a1c"/><g transform="translate(-14,-26) scale(.36)">${p5tin(true,{band:'#2f6a5a',dent:false})}</g><g transform="translate(0,-26) scale(.36)">${p5tin(true,{band:'#2f5f96',dent:false})}</g></g><path d="M10,-52 Q14,-78 22,-86 Q34,-84 34,-64 L24,-46Z" fill="#2f2338"/><circle cx="24" cy="-94" r="10" fill="#2f2338"/><path d="M22,-70 L38,-66" stroke="#2f2338" stroke-width="6" stroke-linecap="round"/></g>`;
  /* compose */
  g+=`<g transform="translate(360,620) scale(${f$(push)}) translate(${f$(-360+pan)},-620)">`;
  g+=`<g transform="translate(${f$(pan*0.2)},0)">${sky}</g>`;
  g+=`<g transform="translate(${f$(pan*0.4)},0)">${far}</g>`;
  g+=`<g transform="translate(${f$(pan*0.6)},0)">${wires}</g>`;
  g+=`<g transform="translate(${f$(pan*0.8)},0)">${road}${hs}${tins}${ppl}${mist}</g>`;
  g+=`<g transform="translate(${f$(pan*0.85)},0)">${life}</g></g>`;
  g+=`<g filter="url(#b2)" opacity=".98"><g transform="translate(110,1244) scale(3.35)">${p5tin(true,{band:'#2f5f96',dent:true})}</g></g>`;
  g+=`<g filter="url(#b6)" opacity=".9"><g transform="translate(676,1232) scale(2.1)">${p5tin(true,{band:'#2f6a5a'})}</g></g>`;
  /* sun flare + grade */
  g+=`<ellipse cx="486" cy="${f$(sunY-8)}" rx="260" ry="90" fill="url(#p5lamp)" opacity=".5"/><rect width="720" height="1280" fill="#ffb05a" opacity=".07" style="mix-blend-mode:screen"/><rect width="720" height="1280" fill="url(#p5warm5)" opacity=".45" style="mix-blend-mode:soft-light"/>`;
  g+=p5finish();
  return g;
};

/* =====================================================================================
   SHOT 4 -- p5_mall : flashback, cold CITY MALL + 3,000 log crowd vs chhoti MAMA KIRANA dukaan
   ===================================================================================== */
function p5walker(x,y,sc,ph,col,rim,bag){
  const sw=Math.sin(ph)*0.9, bob=Math.abs(Math.sin(ph))*2;
  let s=`<g transform="translate(${f$(x)},${f$(y-bob)}) scale(${sc})">`;
  s+=`<ellipse cx="0" cy="2" rx="13" ry="3.6" fill="#0a1426" opacity=".4"/>`;
  s+=`<path d="M-5,0 L${f$(-3+sw*3)},-14 M5,0 L${f$(3-sw*3)},-14" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  s+=`<path d="M-9,-10 Q-10,-34 0,-40 Q10,-34 9,-10Z" fill="${col}"/>`;
  if(bag)s+=`<rect x="${8}" y="-30" width="11" height="13" rx="2" fill="#3a2a1c"/>`;
  s+=`<circle cx="0" cy="-46" r="8.4" fill="${col}"/>`;
  s+=`<path d="M6,-50 Q11,-46 8,-38" stroke="${rim}" stroke-width="2.4" fill="none" opacity=".8" stroke-linecap="round"/>`;
  return s+`</g>`;
}
EXTRA.p5_mall=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const zoom=1.06-0.06*e, px=lerp(0,18,e), py=560;
  const D=p5lin('p5sky4',[[0,'#0b1630'],[.45,'#1c3158'],[.8,'#3a5a8a'],[1,'#6a86aa']],0,0,0,1)
    +p5lin('p5glass4',[[0,'#7ac4ee'],[.35,'#3a78b4'],[.7,'#1f4a80'],[1,'#122c50']],0,0,.6,1)
    +p5lin('p5mall',[[0,'#16305a'],[.5,'#22467a'],[1,'#0f2244']],0,0,0,1)
    +p5lin('p5road4',[[0,'#2a3e62'],[.35,'#1a2a48'],[1,'#0c1426']],0,0,0,1)
    +p5rad('p5ent',[[0,'#fff6dc',1],[.25,'#ffe0a0',.85],[.6,'#ffb86a',.3],[1,'#ffb86a',0]],'50%','50%','50%')
    +p5rad('p5cy',[[0,'#fff0c0',.95],[.5,'#ffc978',.4],[1,'#ffc978',0]],'50%','50%','50%')
    +p5lin('p5glassR',[[0,'#ffffff',0],[.45,'#ffffff',.4],[.55,'#ffffff',.12],[1,'#ffffff',0]],0,0,1,1)
    +p5lin('p5refl',[[0,'#ffe2a8',0],[.3,'#ffe2a8',.5],[1,'#ffe2a8',0]],0,0,0,1)
    +p5lin('p5shw',[[0,'#ffcf8a',.5],[.5,'#c0602a',.2],[1,'#2a1208',.5]],0,0,0,1)
    +p5lin('p5win',[[0,'#fff2c4',.6],[.6,'#ffb45a',.2],[1,'#a83a1a',.45]],0,0,0,1)
    +p5rad('p5lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.28],[1,'#ffd27a',0]],'50%','50%','50%');
  let g=`<rect width="720" height="1280" fill="#0b1630"/>`;
  /* ---------- back: sky ---------- */
  let sky=`<rect width="720" height="1280" fill="url(#p5sky4)"/>`;
  seed(41);for(let i=0;i<40;i++){const x=rnd()*720,y=rnd()*300,r=.5+rnd()*1.2;sky+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(r)}" fill="#fff" opacity="${f$(.2+.5*rnd()*(1-y/320))}"/>`;}
  sky+=`<g opacity=".5"><ellipse cx="180" cy="360" rx="170" ry="16" fill="#2a4a7a"/><ellipse cx="560" cy="300" rx="150" ry="13" fill="#33558a"/></g>`;
  /* far city blocks */
  let far=`<g opacity=".85">`;
  const bl=[[20,430,70,260],[96,470,54,220],[168,448,58,240],[596,420,70,270],[672,460,60,230]];
  for(const b of bl){far+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="#14284a"/>`;}
  seed(17);for(let i=0;i<26;i++){const x=24+rnd()*700,y=450+rnd()*220;if(x>250&&x<650)continue;far+=`<rect x="${f$(x)}" y="${f$(y)}" width="4" height="5" fill="${rnd()>.35?'#ffd27a':'#8fd0ff'}" opacity="${f$(.4+.5*rnd())}"/>`;}
  far+=`</g>`;
  /* ---------- mall building ---------- */
  const MX0=236,MX1=716,MY0=268,MY1=668, flick=0.86+0.14*Math.sin(t*17)*Math.sin(t*3.1+1);
  let mall=`<g>`;
  /* roof slab + top sign frame */
  mall+=`<rect x="${MX0-14}" y="${MY0-10}" width="${MX1-MX0+28}" height="22" fill="#0f2244"/><rect x="${MX0-14}" y="${MY0+12}" width="${MX1-MX0+28}" height="4" fill="#3f6aa4" opacity=".8"/>`;
  /* glass body */
  mall+=`<rect x="${MX0}" y="${MY0}" width="${MX1-MX0}" height="${MY1-MY0}" fill="url(#p5glass4)"/>`;
  /* glass fins + mullions */
  for(let i=0;i<=12;i++){const x=MX0+i*(MX1-MX0)/12;mall+=`<rect x="${f$(x-2)}" y="${MY0}" width="4" height="${MY1-MY0}" fill="#0e2546" opacity=".75"/>`;}
  for(let r=1;r<5;r++){const y=MY0+r*(MY1-MY0)/5;mall+=`<rect x="${MX0}" y="${f$(y-2)}" width="${MX1-MX0}" height="4" fill="#0e2546" opacity=".55"/>`;}
  /* diagonal reflections on glass */
  mall+=`<path d="M300,268 L360,268 L300,668 L240,668Z" fill="#fff" opacity=".12"/><path d="M420,268 L446,268 L386,668 L360,668Z" fill="#fff" opacity=".08"/><path d="M600,268 L680,268 L620,668 L540,668Z" fill="#cfeaff" opacity=".1"/>`;
  /* interior glow shapes behind glass (shops, mannequins, lights) */
  for(let i=0;i<6;i++){const x=MX0+14+i*76;mall+=`<g opacity=".5"><rect x="${x}" y="${MY0+56+i%2*10}" width="58" height="80" fill="${['#ffd27a','#8fd0ff','#ffb06a','#b8f0ff','#ffe0a0','#ffc46a'][i]}" opacity=".33"/><circle cx="${x+29}" cy="${MY0+48+i%2*10}" r="14" fill="#fff6dc" opacity=".5"/></g>`;}
  /* warm interior entrance zone */
  mall+=`<rect x="${MX0}" y="560" width="${MX1-MX0}" height="108" fill="#ffd890" opacity=".22"/>`;
  /* side pillars */
  mall+=`<rect x="${MX0-6}" y="${MY0}" width="12" height="${MY1-MY0}" fill="#0f2244"/><rect x="${MX1-6}" y="${MY0}" width="12" height="${MY1-MY0}" fill="#0f2244"/>`;
  /* entrance: recessed dark + glowing door + canopy */
  mall+=`<rect x="392" y="576" width="128" height="92" fill="#0e1c36"/><rect x="398" y="582" width="116" height="86" fill="#ffe6b0"/><rect x="398" y="582" width="116" height="86" fill="url(#p5ent)" opacity=".8"/>`;
  mall+=`<line x1="456" y1="582" x2="456" y2="668" stroke="#7a5a2a" stroke-width="3" opacity=".7"/>`;
  for(let i=0;i<2;i++){const dx=i?476:416;mall+=`<rect x="${dx}" y="${594+i*6}" width="20" height="60" rx="8" fill="#3a5a7a" opacity=".35"/>`;}
  mall+=`<rect x="376" y="566" width="160" height="10" fill="#e8eef4"/><rect x="376" y="566" width="160" height="4" fill="#a8c4dc"/><path d="M384,576 L528,576 L540,668 L372,668Z" fill="#ffe2a8" opacity=".2"/>`;
  /* palm pots at entrance */
  for(const pxp of [374,532]){mall+=`<g transform="translate(${pxp},668)"><path d="M-12,0 L12,0 L9,-20 L-9,-20Z" fill="#2a3a5a"/><path d="M0,-20 C-4,-40 -2,-54 0,-62" stroke="#1a3a3a" stroke-width="4" fill="none"/><path d="M0,-58 Q-22,-70 -34,-56 Q-18,-58 0,-52 Q22,-72 34,-56 Q16,-58 0,-52 Q-6,-78 6,-84 Q10,-70 0,-52Z" fill="#1f5a54"/></g>`;}
  /* roof sign: CITY MALL letters glowing (per-letter flicker) */
  const sign='CITY MALL';
  mall+=`<g transform="translate(462,330)"><text x="0" y="0" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="56" fill="#bde6ff" letter-spacing="4" filter="url(#b6)" opacity="${f$(0.6*flick)}">${sign}</text><text x="0" y="0" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="56" fill="#ffffff" letter-spacing="4">${sign}</text></g>`;
  mall+=`<g transform="translate(462,364)"><rect x="-96" y="-15" width="192" height="26" rx="13" fill="#ffd76a"/><text x="0" y="4" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="#1f2f5a" letter-spacing="1">3,000 LOG • SALE</text></g>`;
  mall+=`<rect x="286" y="270" width="368" height="2" fill="#8fd0ff" opacity=".5"/><rect x="286" y="266" width="368" height="60" fill="#8fd0ff" opacity=".06" filter="url(#b6)"/>`;
  mall+=`</g>`;
  /* ---------- road / plaza ---------- */
  let road=`<rect x="0" y="668" width="720" height="612" fill="url(#p5road4)"/>`;
  road+=`<path d="M0,668 L720,668 L720,676 L0,676Z" fill="#8fd0ff" opacity=".25"/>`;
  /* reflections of mall light on wet tiles */
  for(let i=0;i<9;i++){const x=256+i*52;road+=`<rect x="${x}" y="${700+i%2*22}" width="16" height="${90-i%3*20}" fill="url(#p5refl)" opacity="${f$(.2+.1*(i%3))}"/>`;}
  road+=`<ellipse cx="456" cy="700" rx="150" ry="40" fill="#ffd890" opacity=".28"/>`;
  road+=`<g opacity=".25" stroke="#8fb8e0" stroke-width="2">`;
  for(let i=0;i<6;i++)road+=`<line x1="${i*140-20}" y1="672" x2="${i*220-260}" y2="1280"/>`;
  road+=`</g>`;
  for(let i=0;i<5;i++)road+=`<line x1="0" y1="${740+i*100}" x2="720" y2="${740+i*100}" stroke="#8fb8e0" stroke-width="1.6" opacity=".12"/>`;
  /* passing scooter with headlight streak */
  {const k=clamp(t/(dur*0.9),0,1),sx2=lerp(730,-70,k),sy2=736;
   road+=`<g transform="translate(${f$(sx2)},${sy2})" opacity=".9"><ellipse cx="0" cy="2" rx="44" ry="5" fill="#0a1426" opacity=".5"/><circle cx="-22" cy="-12" r="11" fill="none" stroke="#0c1830" stroke-width="4"/><circle cx="24" cy="-12" r="11" fill="none" stroke="#0c1830" stroke-width="4"/><path d="M-22,-12 L-6,-30 L18,-30 L24,-12" stroke="#0c1830" stroke-width="4" fill="none"/><path d="M-6,-30 Q-2,-52 8,-58 Q20,-56 20,-38 L14,-28Z" fill="#0c1830"/><circle cx="10" cy="-64" r="8" fill="#0c1830"/><path d="M14,-44 L30,-34" stroke="#0c1830" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="-36" r="5" fill="#fff2c4"/><path d="M32,-36 L-90,12 L-80,26Z" fill="url(#p5refl)" opacity=".85"/></g>`;}
  road+=`<rect x="260" y="678" width="410" height="86" fill="url(#p5refl)" opacity=".3"/>`;
  /* ---------- crowd: 3,000 log streams into mall ---------- */
  let crowd=''; const cols=['#0e1c34','#122444','#16294c','#1a2240','#101c38','#20304f'];
  /* two streams: left-bottom -> entrance ; right-bottom -> entrance */
  for(let i=0;i<34;i++){
    const sd=i%2, r1=(i*37%97)/97, r2=(i*53%89)/89, spd=.085+.05*r2;
    let p=((t*spd+r1*1.05)%1.05)/1.0; if(p>1)p=1;
    const pe=ease(p);
    const sx=sd? 704-r2*60 : 24+r2*96, sy=sd? 772-r1*46 : 782-r1*52;
    const ex=456+(r1-.5)*64, ey=666+r2*5;
    const x=lerp(sx,ex,pe)+Math.sin(p*8+i)*6*(1-p), y=lerp(sy,ey,Math.pow(p,1.35));
    const sc=lerp(.8,1.26,p), alpha=clamp(p*7,0,1)*clamp((1.02-p)*14,0,1);
    if(alpha<=0.02)continue;
    crowd+=`<g opacity="${f$(alpha)}">${p5walker(x,y,sc,t*(5.2+r2*2.4)+i*1.7,cols[i%cols.length],'#ffd890',i%5===0)}</g>`;
  }
  /* a few standing/entering at the doors, with phone glow */
  for(let i=0;i<7;i++){const a=(i*.9+t*.2)%1;const x=404+i*15+Math.sin(t*2+i)*2,y=668-6;crowd+=`<g opacity="${f$(clamp((1-a)*3,0,1))}">${p5walker(x,y,.95,t*5+i,'#0e1c34','#ffe6b0',false)}</g><circle cx="${x+6}" cy="${y-40}" r="7" fill="#bfe8ff" opacity="${f$((1-a)*.55)}" filter="url(#b2)"/>`;}
  /* ---------- small warm shop left (MAMA KIRANA) ---------- */
  const SX=48,SY=560,SW=164,SH=162;
  let shop=`<g transform="translate(${SX},${SY})">`;
  /* warm glow halo */
  shop+=`<ellipse cx="${SW/2}" cy="${SH/2+10}" rx="168" ry="150" fill="url(#p5cy)" opacity=".75"/>`;
  shop+=`<ellipse cx="${SW/2}" cy="${SH+26}" rx="120" ry="22" fill="#ffc46a" opacity=".28" filter="url(#b6)"/>`;
  /* wall */
  shop+=`<rect x="0" y="0" width="${SW}" height="${SH}" fill="#7a4a2c" stroke="#2a1810" stroke-width="2.5"/>`;
  shop+=`<rect x="0" y="0" width="${SW}" height="${SH}" fill="url(#p5shw)" opacity=".7"/>`;
  shop+=p5blot(5,6,SW-6,8,SH-8,'#ffb86a',.3,26,88);
  /* sign board */
  shop+=`<rect x="-8" y="-40" width="${SW+16}" height="48" rx="4" fill="#3a1c10"/><rect x="-6" y="-38" width="${SW+12}" height="42" rx="3" fill="#f0dfb4"/><text x="${SW/2}" y="-11" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="20" fill="#8a2420" letter-spacing=".6">MAMA KIRANA</text>`;
  /* bulbs over sign */
  for(let i=0;i<7;i++){const bx=8+i*26,fl=.65+.35*Math.sin(t*5+i*1.4);shop+=`<circle cx="${bx}" cy="-44" r="4.4" fill="#ffe6a0" opacity="${f$(fl)}"/><circle cx="${bx}" cy="-44" r="11" fill="url(#p5lamp)" opacity="${f$(fl*.7)}"/>`;}
  /* awning stripes */
  shop+=`<path d="M-12,12 L${SW+12},12 L${SW+2},34 L-2,34Z" fill="#c8402e"/>`;
  for(let i=0;i<7;i++){shop+=`<path d="M${-8+i*26},12 L${i*26+6},12 L${i*26+4}+0,34 L${-6+i*26},34Z" fill="#f3e2c0" opacity=".9"/>`;}
  shop+=`<path d="M-2,34 Q13,46 28,34 Q43,46 58,34 Q73,46 88,34 Q103,46 118,34 Q133,46 148,34 Q163,46 178,34 L176,42 L0,42Z" fill="#7a2218" opacity=".55"/>`;
  /* counter window (warm lit interior with jars) */
  const wx=12,wy=50,ww=92,wh=82;
  shop+=`<rect x="${wx-4}" y="${wy-4}" width="${ww+8}" height="${wh+8}" fill="#3a1c10"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#ffcf7a"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#p5win)" opacity=".7"/>`;
  /* jars silhouette on window shelf */
  for(let i=0;i<5;i++){const jx=wx+6+i*17;shop+=`<rect x="${jx}" y="${wy+wh-34}" width="12" height="24" rx="2" fill="#8a3a1c" opacity=".75"/><rect x="${jx+2}" y="${wy+wh-36}" width="8" height="4" rx="1" fill="#5a2410"/><rect x="${jx}" y="${wy+wh-22}" width="12" height="6" fill="#fff6e0" opacity=".6"/>`;}
  shop+=`<rect x="${wx}" y="${wy+wh-8}" width="${ww}" height="8" fill="#7a3a1c"/>`;
  shop+=`<line x1="${wx+ww/2}" y1="${wy}" x2="${wx+ww/2}" y2="${wy+wh}" stroke="#7a3a1c" stroke-width="3"/><line x1="${wx}" y1="${wy+wh*0.42}" x2="${wx+ww}" y2="${wy+wh*0.42}" stroke="#7a3a1c" stroke-width="2.4"/>`;
  /* door: open, warm, with Mama silhouette looking at mall */
  const dx=118,dy=48,dw=42,dh=96;
  shop+=`<rect x="${dx-4}" y="${dy-6}" width="${dw+8}" height="${dh+10}" fill="#3a1c10"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="#ffd27a"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="url(#p5win)" opacity=".55"/>`;
  /* Mama silhouette standing in doorway (dhoti-kurta, specs hint, hand on frame) */
  const nod=Math.sin(t*1.3)*1.2;
  shop+=`<g transform="translate(${dx+dw*0.56},${dy+dh}) rotate(${f$(nod)})"><path d="M-10,0 L-9,-34 Q-8,-46 -1,-50 Q7,-46 8,-34 L9,0Z" fill="#3a1c14"/><circle cx="-1" cy="-56" r="7.4" fill="#3a1c14"/><circle cx="-3.6" cy="-56.6" r="2.4" fill="none" stroke="#ffd27a" stroke-width="1.4"/><circle cx="0.6" cy="-56.6" r="2.4" fill="none" stroke="#ffd27a" stroke-width="1.4"/><path d="M-2,-63 Q-1,-68 2,-66" stroke="#e8e4dc" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-9,-36 Q-16,-24 -15,-12" stroke="#3a1c14" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  /* steps */
  shop+=`<rect x="${dx-10}" y="${dy+dh}" width="${dw+20}" height="10" fill="#4a2a1c"/><rect x="${dx-10}" y="${dy+dh}" width="${dw+20}" height="3" fill="#c08a52" opacity=".8"/>`;
  /* board 'kirana + home delivery' small hanging */
  shop+=`<rect x="${wx-2}" y="${wy+wh+10}" width="${ww+4}" height="26" rx="3" fill="#f3e2c0" opacity=".92"/><text x="${wx+ww/2}" y="${wy+wh+28}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="10" fill="#7a2420" letter-spacing=".4">GHAR TAK SAAMAN</text>`;
  shop+=`</g>`;
  /* foreground: blurred railing / bike handle bottom-right */
  let fg=`<g filter="url(#b6)" opacity=".9"><path d="M470,1280 C500,1180 560,1130 720,1100" stroke="#0a1426" stroke-width="26" fill="none"/><path d="M470,1280 C500,1180 560,1130 720,1100" stroke="#3a5a8a" stroke-width="4" fill="none" opacity=".5"/><circle cx="628" cy="940" r="76" fill="#0a1426"/><circle cx="628" cy="940" r="54" fill="none" stroke="#3a5a8a" stroke-width="6" opacity=".6"/></g>`;
  /* crowd walking bokeh foreground bottom corners */
  fg+=`<g filter="url(#b14)" opacity=".85"><ellipse cx="66" cy="1120" rx="46" ry="96" fill="#0c1830"/><circle cx="66" cy="1006" r="30" fill="#0c1830"/><ellipse cx="694" cy="1090" rx="42" ry="88" fill="#0c1830"/><circle cx="694" cy="986" r="27" fill="#0c1830"/></g>`;
  /* dust / bokeh lights */
  let fx=`<g filter="url(#b6)" opacity=".55">`;
  seed(61);for(let i=0;i<8;i++){const x=240+rnd()*440,y=300+rnd()*380,r=3+rnd()*5;fx+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(r)}" fill="${i%2?'#bfe8ff':'#ffe2a8'}" opacity="${f$(.35+.4*rnd())}"/>`;}
  fx+=`</g>`;
  /* flashback flash-in (first 0.45s) */
  const fl=clamp(1-t/0.45,0,1);
  let flash='';
  if(fl>0){flash+=`<rect width="720" height="1280" fill="#fff3d8" opacity="${f$(fl*0.6)}"/>`;
    for(let i=0;i<9;i++)flash+=`<rect x="${60+i*76}" y="${-100+ (1-fl)*200}" width="${f$(6+fl*20)}" height="1500" fill="#fff6e2" opacity="${f$(fl*0.35)}"/>`;}
  /* compose */
  g+=`<g transform="translate(360,${py}) scale(${f$(zoom)}) translate(${f$(-360+px)},${-py})">`;
  g+=`<g transform="translate(${f$(px*0.3)},0)">${sky}</g>`;
  g+=`<g transform="translate(${f$(px*0.5)},0)">${far}</g>`;
  g+=`<g transform="translate(${f$(px*0.75)},0)">${road}${mall}</g>`;
  g+=`<g transform="translate(${f$(px*1.05)},0)">${crowd}</g>`;
  g+=`<g transform="translate(${f$(px*1.25)},0)">${shop}</g>`;
  g+=`<g transform="translate(${f$(px*1.9)},0)">${fg}</g></g>`;
  g+=fx;
  /* cool grade + warm shop contrast */
  g+=`<rect width="720" height="1280" fill="#2a5a9a" opacity=".12" style="mix-blend-mode:screen"/><ellipse cx="112" cy="640" rx="230" ry="200" fill="url(#p5cy)" opacity=".32" style="mix-blend-mode:screen"/>`;
  g+=`<rect width="720" height="250" fill="#060b1c" opacity=".35"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#060b12"/>${g}`+p5finish()+flash;
};
