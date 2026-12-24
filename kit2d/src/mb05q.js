/* kit2d/src/mb05q.js -- Ep 05 PREMIUM shots part 2 (loaded after mb05p.js).
   Overrides p5_dabbe + p5_subah, adds: p5_chitthi, p5_deewar, p5_deewar2, p5_mallandar, p5_double, p5_hanse, p5_order, p5_signal, p5_end.
   All content is composed inside the safe rect (x 0..612, y 150..1030); the runner masks the rest black (IG / YT UI zones). */
window.EXTRA=window.EXTRA||{};
const P5_CHALK='#f8f2e2';

/* ---------- shared helpers ---------- */
function p5tinOpen(opt){
  opt=opt||{}; const band=opt.band||'#2f5f96';
  const lid=(opt.lid!==false)?`<g transform="translate(40,-4) rotate(18)"><ellipse cx="0" cy="-4" rx="25" ry="8" fill="#dbe4ea" stroke="#42525f" stroke-width="1.6"/><ellipse cx="0" cy="-7" rx="15" ry="4.4" fill="#aebcc7"/></g>`:'';
  return `<g>
  <ellipse cx="0" cy="4" rx="31" ry="7" fill="#000" opacity=".28"/>
  <path d="M-29,-13 L-29,-82 Q-29,-100 -13,-102 L13,-102 Q29,-100 29,-82 L29,-13 Q0,-1 -29,-13Z" fill="url(#p5steel)" stroke="#42525f" stroke-width="1.6"/>
  <path d="M-24,-14 L-24,-82 Q-24,-94 -12,-97" stroke="#ffffff" stroke-width="4" opacity=".55" fill="none" stroke-linecap="round"/>
  <path d="M21,-20 L21,-82" stroke="#2c3a46" stroke-width="5" opacity=".35" fill="none"/>
  <rect x="-29" y="-63" width="58" height="15" fill="${band}"/><rect x="-29" y="-63" width="58" height="3" fill="#ffffff" opacity=".22"/>
  <text x="0" y="-51.5" text-anchor="middle" font-size="9.5" fill="#f3e8cf" font-weight="800" letter-spacing="1.4">MAMA</text>
  <ellipse cx="0" cy="-102" rx="28" ry="8.6" fill="#dfe7ec" stroke="#42525f" stroke-width="1.6"/>
  <ellipse cx="0" cy="-102" rx="21.5" ry="5.8" fill="#241a12"/>
  <path d="M-22,-98 Q0,-90 22,-98" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".5"/>
  ${lid}
  </g>`;
}
function p5tinU(band,opt){ opt=opt||{}; return `<g transform="rotate(180 0 -54.5)">${p5tin(false,{band:band||'#2f6a5a',dent:opt.dent!==false,shadow:false})}</g>`; }
function p5chalkTxt(x,y,txt,sz,rot,o){
  o=o||{}; const col=o.c||P5_CHALK, op=o.o==null?.88:o.o, fam=o.fam||'Lora,serif', an=o.anchor||'start';
  return `<g transform="rotate(${rot||0} ${x} ${y})" opacity="${op}"><text x="${x+1.2}" y="${y+1.4}" text-anchor="${an}" font-family="${fam}" font-weight="700" font-size="${sz}" fill="${col}" opacity=".22">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="${fam}" font-weight="700" font-size="${sz}" fill="${col}">${txt}</text></g>`;
}
function p5tally(x,y,n,rot,c,o){
  o=o||{}; let s=`<g transform="rotate(${rot||0} ${x} ${y})" opacity="${o.op==null?.85:o.op}" stroke="${c||P5_CHALK}" stroke-width="${o.sw||3.2}" stroke-linecap="round" fill="none">`;
  let gx=x;
  for(let g=0;g<Math.ceil(n/5);g++){const m=Math.min(5,n-g*5);
    for(let i=0;i<Math.min(4,m);i++)s+=`<path d="M${gx+i*9},${y} l${i%2?-1.5:1.5},-26"/>`;
    if(m===5)s+=`<path d="M${gx-4},${y-6} L${gx+32},${y-22}"/>`;
    gx+=48;}
  return s+`</g>`;
}

/* =====================================================================================
   p5_dabbe (rework) : "Phir unhone 40 ghar mein ek-ek khaali dabba bheja."
   upright KHAALI steel dabbe (lid off, dark empty mouth) + chits + 40 GHAR sign
   ===================================================================================== */
EXTRA.p5_dabbe=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.03+0.05*e, py=lerp(8,-6,e), sw=Math.sin(t*1.6)*1.4;
  const D=P5_STEEL
   +p5lin('p5d_wall',[[0,'#1a0c06'],[.45,'#4e2c16'],[1,'#8a5228']],0,0,0,1)
   +p5lin('p5d_tbl',[[0,'#b0703a'],[.28,'#8a5228'],[.7,'#5a3318'],[1,'#2e180a']],0,0,0,1)
   +p5lin('p5d_pap',[[0,'#fff8e4'],[1,'#dcc898']],0,0,1,1)
   +p5rad('p5d_pool',[[0,'#ffe2a8',.5],[.6,'#ffcf8a',.16],[1,'#ffcf8a',0]],'50%','50%','50%');
  let bg=`<rect x="-40" y="-20" width="800" height="1320" fill="url(#p5d_wall)"/>`;
  bg+=p5blot(16,20,700,180,800,'#3a2010',.24,120,71)+p5blot(12,20,700,180,800,'#ffb86a',.18,90,72);
  bg+=`<g filter="url(#b6)" opacity=".55"><rect x="10" y="196" width="700" height="14" fill="#2a160c"/><rect x="10" y="330" width="700" height="14" fill="#2a160c"/></g>`;
  const bj=[[62,300,60,'#ffc46a',.42],[548,290,64,'#ffb85a',.36],[600,400,44,'#ffe0a0',.3]];
  for(const b of bj)bg+=`<g filter="url(#b14)" opacity="${b[4]}"><circle cx="${b[0]+Math.sin(t*.5+b[0])*4}" cy="${b[1]}" r="${b[2]}" fill="${b[3]}"/></g>`;
  bg+=`<path d="M640,140 L420,140 L140,740 L430,740Z" fill="#ffd68a" opacity=".10"/>`;
  let tb=`<rect x="-20" y="752" width="760" height="560" fill="url(#p5d_tbl)"/>`;
  tb+=`<rect x="-20" y="752" width="760" height="5" fill="#e8b070" opacity=".75"/>`;
  tb+=`<ellipse cx="300" cy="850" rx="360" ry="120" fill="url(#p5d_pool)"/>`;
  tb+=`<path d="M-10,830 C170,822 430,836 740,824 M-10,930 C200,920 470,938 740,924" stroke="#2e180a" stroke-width="2.4" fill="none" opacity=".35"/>`;
  let dabs='';
  [172,276,380,484].forEach((x,i)=>{const t0=0.10+i*0.08,k=clamp((t-t0)/0.36,0,1);if(k<=0)return;const drop=(1-ease(k))*46;
    dabs+=`<ellipse cx="${x+4}" cy="690" rx="29" ry="7" fill="#1a0c05" opacity="${f$(.4*k)}"/>`;
    dabs+=`<g transform="translate(${x},${f$(690-drop)}) scale(${f$(0.86*(0.82+0.18*ease(k)))})" opacity="${f$(clamp(k*2.2,0,1))}">${p5tin(false,{band:i%2?'#2f5f96':'#2f6a5a',dent:i%2===0})}</g>`;});
  [150,258,366,474].forEach((x,i)=>{const t0=0.22+i*0.09,k=clamp((t-t0)/0.36,0,1);if(k<=0)return;const drop=(1-ease(k))*50;
    dabs+=`<ellipse cx="${x+4}" cy="752" rx="31" ry="8" fill="#140a04" opacity="${f$(.45*k)}"/>`;
    dabs+=`<g transform="translate(${x},${f$(752-drop)}) scale(${f$(0.98*(0.82+0.18*ease(k)))})" opacity="${f$(clamp(k*2.2,0,1))}">${p5tin(false,{band:i%2?'#2f6a5a':'#2f5f96',dent:i%2===1})}</g>`;
    const fl=Math.sin(t*2.2+i*1.4)*4;
    dabs+=`<g transform="translate(${x+8},${f$(752-drop-118)}) rotate(${f$(9+fl)})"><path d="M-4,0 q-8,10 -12,16" stroke="#a8803c" stroke-width="2" fill="none"/><rect x="-14" y="12" width="34" height="22" rx="2" fill="#f6ecd2" stroke="#b89a5a" stroke-width="1.4"/><path d="M-8,20 h22 M-8,27 h16" stroke="#6a5a44" stroke-width="1.6" opacity=".7" stroke-linecap="round"/></g>`;});
  const hk=ease(clamp((t-0.35)/0.45,0,1)), hb=Math.sin(t*2.0)*2;
  let fg2=`<g filter="url(#b6)" opacity=".92"><g transform="translate(48,1008) scale(2.0)">${p5tin(false,{band:'#2f6a5a'})}</g><g transform="translate(566,974) rotate(8)"><rect x="-30" y="-20" width="60" height="38" rx="3" fill="#f6ecd2" opacity=".85"/><rect x="-34" y="6" width="70" height="38" rx="3" fill="#ecd9b0" opacity=".85"/></g></g>`;
  let hero=`<g transform="translate(78,${f$(748+hb)}) scale(${f$(1.5*(0.86+0.14*hk))})" opacity="${f$(hk)}">`;
  hero+=`<ellipse cx="6" cy="6" rx="44" ry="10" fill="#140a04" opacity=".5"/>${p5tinOpen({band:'#2f5f96'})}`;
  hero+=`<g transform="translate(20,-100) rotate(10)"><path d="M-4,0 q10,6 22,-2" stroke="#a8803c" stroke-width="2.2" fill="none"/><rect x="14" y="-4" width="40" height="26" rx="3" fill="url(#p5d_pap)" stroke="#b89a5a" stroke-width="1.4"/><path d="M20,4 h26 M20,12 h20" stroke="#6a5a44" stroke-width="1.8" opacity=".7" stroke-linecap="round"/></g></g>`;
  let sign=`<g transform="rotate(${f$(sw)} 306 150)"><line x1="200" y1="150" x2="200" y2="304" stroke="#2a160c" stroke-width="4"/><line x1="412" y1="150" x2="412" y2="304" stroke="#2a160c" stroke-width="4"/>`;
  sign+=`<rect x="146" y="308" width="332" height="102" rx="10" fill="#000" opacity=".35" transform="translate(6,8)" filter="url(#b2)"/>`;
  sign+=`<rect x="140" y="302" width="332" height="102" rx="10" fill="#3a1f10"/><rect x="150" y="311" width="312" height="84" rx="6" fill="url(#p5d_pap)"/>`;
  sign+=p5blot(5,160,450,314,388,'#c9a25a',.25,30,19);
  sign+=`<text x="306" y="366" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="50" fill="#8a2420" letter-spacing="2">40 GHAR</text>`;
  sign+=`<text x="306" y="386" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13.5" fill="#5a4430" letter-spacing="2.2">EK-EK KHAALI DABBA</text>`;
  sign+=`<circle cx="160" cy="320" r="5" fill="#8a6a3a"/><circle cx="452" cy="320" r="5" fill="#8a6a3a"/></g>`;
  let fx=p5dust(26,t,40,580,240,760,'#ffe9b8',41,1.1);
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(-306,-590)">`;
  g+=`<g transform="translate(${f$(-py*0.6)},${f$(py*0.3)})">${bg}</g><g transform="translate(0,${f$(-py*0.4)})">${sign}</g><g transform="translate(0,${f$(py*0.5)})">${tb}${dabs}${hero}${fg2}</g></g>${fx}`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#1a0c05"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_chitthi : "40 ghar mein khaali dabba gaya. Saath mein chitthi: Kuch khatam ho, to dabba darwaze par ulta rakh dena."
   ===================================================================================== */
EXTRA.p5_chitthi=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.03+0.06*e, py=lerp(8,-8,e);
  const D=P5_STEEL
   +p5lin('p5c_wall',[[0,'#2e1a0e'],[.5,'#6a3f20'],[1,'#a86a36']],0,0,0,1)
   +p5lin('p5c_tbl',[[0,'#b07038'],[.3,'#8a5026'],[.7,'#563016'],[1,'#2a1508']],0,0,0,1)
   +p5lin('p5c_pap',[[0,'#fffaea'],[.55,'#f6ead0'],[1,'#dcc694']],0,0,1,1)
   +p5rad('p5c_lamp',[[0,'#fff0b8',.8],[.5,'#ffd27a',.3],[1,'#ffd27a',0]],'50%','50%','50%')
   +p5lin('p5c_pen',[[0,'#3a2f6a'],[.5,'#211a44'],[1,'#151030']],0,0,1,0);
  let bg=`<rect x="-40" y="-20" width="800" height="1320" fill="url(#p5c_wall)"/>`;
  bg+=p5blot(14,10,700,150,800,'#2a150a',.25,130,73)+p5blot(10,10,700,150,800,'#ffb86a',.2,90,74);
  bg+=`<g filter="url(#b6)" opacity=".55"><rect x="0" y="196" width="720" height="14" fill="#22120a"/><rect x="0" y="430" width="720" height="14" fill="#22120a"/></g>`;
  const herd=[[70,600],[140,640],[210,560],[560,590],[620,650],[120,330],[560,330]];
  for(const b of herd)bg+=`<g filter="url(#b14)" opacity=".5"><g transform="translate(${b[0]},${b[1]}) scale(2.1)">${p5tin(false,{band:'#2f5f96',dent:false,shadow:false})}</g></g>`;
  let tb=`<rect x="-20" y="760" width="760" height="560" fill="url(#p5c_tbl)"/>`;
  tb+=`<rect x="-20" y="760" width="760" height="5" fill="#e8b070" opacity=".7"/><ellipse cx="306" cy="900" rx="380" ry="130" fill="#ffcf8a" opacity=".14"/>`;
  tb+=`<path d="M-10,850 C180,842 450,858 740,846 M-10,970 C210,960 480,978 740,964" stroke="#241208" stroke-width="2.4" fill="none" opacity=".4"/>`;
  let p=`<g transform="translate(306,468) rotate(-2.4)">`;
  p+=`<rect x="-242" y="-232" width="492" height="478" rx="10" fill="#000" opacity=".4" transform="translate(10,14)" filter="url(#b6)"/>`;
  p+=`<rect x="-236" y="-224" width="472" height="460" rx="8" fill="url(#p5c_pap)" stroke="#c2a264" stroke-width="2.4"/>`;
  p+=p5blot(12,-220,220,-210,220,'#c9a25a',.18,46,29)+p5blot(6,-220,220,-210,220,'#8a6a3a',.12,40,30);
  p+=`<path d="M186,-224 L236,-224 L236,-174Z" fill="#e2cfa0"/><path d="M186,-224 L236,-174 L186,-174Z" fill="#cdb684" opacity=".7"/>`;
  p+=`<line x1="-208" y1="-190" x2="-208" y2="212" stroke="#c0503a" stroke-width="2" opacity=".45"/>`;
  const dk=ease(clamp((t-0.15)/0.6,0,1));
  p+=`<g opacity="${f$(dk)}">`;
  p+=`<ellipse cx="-136" cy="-70" rx="24" ry="5" fill="#3a2a1a" opacity=".18"/><g transform="translate(-136,-70) scale(0.6)">${p5tin(false,{band:'#2f5f96',dent:false,shadow:false})}</g>`;
  p+=`<g transform="translate(-76,-100)"><path d="M0,0 L52,0" stroke="#8a2420" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M42,-9 L56,0 L42,9" stroke="#8a2420" stroke-width="4.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  p+=`<text x="-46" y="-124" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="19" fill="#8a2420">ULTA</text>`;
  p+=`<g transform="translate(104,-70) scale(0.6)">${p5tinU('#2f6a5a')}</g>`;
  p+=`<circle cx="104" cy="-104" r="38" fill="none" stroke="#b3261e" stroke-width="2.6" stroke-dasharray="7 6" opacity=".7"/>`;
  p+=`</g>`;
  const L=[{t:'Kuch khatam ho,',x:-194,y:-22,sz:34,c:'#3a2a1a',t0:1.2},{t:'to dabba darwaze par',x:-194,y:24,sz:34,c:'#3a2a1a',t0:2.6},{t:'ULTA rakh dena.',x:-194,y:78,sz:42,c:'#9a2420',t0:4.3},{t:'— Mama',x:78,y:146,sz:30,c:'#3a2a1a',t0:6.3}];
  let pen=null;
  L.forEach((l,i)=>{
    const k=clamp((t-l.t0)/1.15,0,1); if(k<=0) return;
    const w=(l.t.length*l.sz*0.52+16)*ease(k);
    p+=`<clipPath id="p5cl${i}"><rect x="${l.x-8}" y="${l.y-l.sz*1.05}" width="${f$(w)}" height="${l.sz*1.5}"/></clipPath>`;
    p+=`<g clip-path="url(#p5cl${i})"><text x="${l.x}" y="${l.y}" font-family="Lora,serif" font-weight="700" font-size="${l.sz}" fill="${l.c}">${l.t}</text></g>`;
    if(i===2){const k2=ease(clamp((t-4.3)/0.5,0,1));if(k2>0)p+=`<path d="M-194,92 L${f$(-194+300*k2)},92" stroke="#9a2420" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;}
    if(k>0&&k<1) pen=[l.x+(l.t.length*l.sz*0.52)*ease(k)+4, l.y-6+i*2];
  });
  if(pen){const [px,py2]=pen;
    p+=`<g transform="translate(${f$(px)},${f$(py2)}) rotate(30)"><rect x="-4" y="-152" width="11" height="140" rx="5" fill="url(#p5c_pen)"/><rect x="-4" y="-152" width="11" height="28" rx="5" fill="#c9983c"/><path d="M-4,-12 L7,-12 L1.5,6Z" fill="#e2e2ea"/><path d="M-1,-4 L4,-4 L1.5,6Z" fill="#1a1a2a"/></g>`;
    p+=`<g transform="translate(${f$(px+10)},${f$(py2-162)}) rotate(22)"><path d="M0,0 C18,-10 34,-8 42,2 C46,10 34,16 20,14 C10,12 2,8 0,0Z" fill="#c48a5c" stroke="#7a452c" stroke-width="1.8"/><path d="M14,2 C22,-2 30,-2 36,4" stroke="#8a5634" stroke-width="1.6" fill="none" opacity=".6"/></g>`;}
  p+=`<circle cx="-196" cy="-196" r="7" fill="#8a6a3a"/><circle cx="-198" cy="-198" r="3" fill="#d9b46a"/></g>`;
  let fg=`<g filter="url(#b2)" opacity=".96"><g transform="translate(64,1012) scale(.82)"><ellipse cx="4" cy="20" rx="70" ry="12" fill="#000" opacity=".4"/><path d="M-42,-52 L42,-52 L34,18 Q0,32 -34,18Z" fill="#e8c48a" opacity=".9"/><path d="M-40,-36 L40,-36 L34,10 Q0,22 -34,10Z" fill="#b5652e"/><ellipse cx="0" cy="-36" rx="40" ry="10" fill="#e2a25a"/><path d="M-24,-44 L-20,10" stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"/></g></g>`;
  fg+=`<g filter="url(#b6)" opacity=".5">`;
  for(let i=0;i<2;i++){const ph=(t*.4+i*.5)%1;fg+=`<path d="M${64+Math.sin(ph*7)*18},${950-ph*130} q${22*Math.sin(ph*7+.6)},-30 ${5*Math.sin(ph*7+1)},-58" stroke="#fff4e0" stroke-width="12" fill="none" stroke-linecap="round"/>`;}
  fg+=`</g>`;
  let fx=p5dust(24,t,50,580,250,760,'#ffe9b8',45,1)+`<ellipse cx="100" cy="200" rx="300" ry="220" fill="url(#p5c_lamp)" opacity=".45"/>`;
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(-306,-590)">`;
  g+=`<g transform="translate(${f$(-py*0.5)},${f$(py*0.3)})">${bg}</g><g transform="translate(0,${f$(py*0.6)})">${tb}${p}${fg}</g></g>${fx}`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#1c0d06"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_subah (rework) : "Agli subah 32 dabbe ulte mile." houses + clear ULTE dabbe on doorsteps, dawn
   ===================================================================================== */
function p5house2(x,gy,w,h,o){
  o=o||{};
  const wall=o.wall||'#8a5a52', roof=o.roof||'#3a2434', doorC=o.doorC||'#7a3a2a';
  let g=`<g transform="translate(${x},${gy})">`;
  g+=`<rect x="0" y="${-h}" width="${w}" height="${h}" fill="${wall}"/>`;
  g+=`<rect x="0" y="${-h}" width="${w}" height="${h}" fill="url(#p5s_sh)"/>`;
  g+=p5blot(5,6,w-6,-h+10,-14,'#ffd9a0',.22,w*.28,o.sd||1);
  g+=`<path d="M-18,${-h+6} L${w/2},${-h-52} L${w+18},${-h+6}Z" fill="${roof}"/>`;
  g+=`<path d="M-18,${-h+6} L${w/2},${-h-52} L${w/2+10},${-h-42} L-2,${-h+6}Z" fill="#ffcf8a" opacity=".38"/>`;
  g+=`<rect x="-18" y="${-h+2}" width="${w+36}" height="9" fill="#1c1424" opacity=".6"/>`;
  for(let i=0;i<5;i++)g+=`<line x1="${-8+i*(w+16)/5}" y1="${-h+4}" x2="${-8+i*(w+16)/5}" y2="${-h+11}" stroke="#ffd9a0" stroke-width="2" opacity=".25"/>`;
  const dw=o.dw||Math.round(w*.32), dh=o.dh||Math.round(h*.56), dx=o.dx==null?Math.round((w-dw)/2):o.dx, dy=-dh-8;
  g+=`<rect x="${dx-7}" y="${dy-8}" width="${dw+14}" height="${dh+10}" fill="#2a1a18"/>`;
  g+=`<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="${doorC}"/>`;
  g+=`<path d="M${dx},${dy} L${dx+dw/2},${dy} L${dx+dw/2},${dy+dh} L${dx},${dy+dh}Z" fill="#000" opacity=".14"/>`;
  g+=`<rect x="${dx+7}" y="${dy+10}" width="${dw-14}" height="${dh*.32}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.4"/>`;
  g+=`<rect x="${dx+7}" y="${dy+dh*.44}" width="${dw-14}" height="${dh*.42}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.4"/>`;
  g+=`<circle cx="${dx+dw*.8}" cy="${dy+dh*.55}" r="4" fill="#e8b24a"/><circle cx="${f$(dx+dw*.8-1)}" cy="${dy+dh*.55-1}" r="1.6" fill="#fff0c0"/>`;
  const dyx=dx+dw/2, dyy=dy-20, fl=.7+.3*Math.sin((o.t||0)*6+(o.ph||0));
  g+=`<circle cx="${dyx}" cy="${dyy}" r="24" fill="url(#p5s_lamp)" opacity="${f$(.9*fl)}"/><ellipse cx="${dyx}" cy="${dyy}" rx="8" ry="4" fill="#c8782a"/><path d="M${dyx},${dyy-2} q-4,-8 0,-12 q4,4 0,12z" fill="#ffe9a0" opacity="${f$(fl)}"/>`;
  g+=`<rect x="${dx-16}" y="-10" width="${dw+32}" height="12" fill="#4a3038"/><rect x="${dx-16}" y="-10" width="${dw+32}" height="3" fill="#ffcf8a" opacity=".55"/>`;
  const ww=Math.round(w*.26), wh=Math.round(h*.26), wx=Math.round(w*.66), wy=Math.round(-h*.8);
  g+=`<rect x="${wx-5}" y="${wy-5}" width="${ww+10}" height="${wh+10}" fill="#2a1a18"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${o.win||'#ffc96a'}"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#p5s_wing)" opacity=".55"/>`;
  g+=`<line x1="${wx+ww/2}" y1="${wy}" x2="${wx+ww/2}" y2="${wy+wh}" stroke="#2a1a18" stroke-width="3.4"/><line x1="${wx}" y1="${wy+wh/2}" x2="${wx+ww}" y2="${wy+wh/2}" stroke="#2a1a18" stroke-width="3.4"/>`;
  g+=`<path d="M${dx-14},${dy-14} L${dx+dw+14},${dy-14} L${dx+dw+22},${dy-2} L${dx-22},${dy-2}Z" fill="${o.awn||'#c8402e'}"/>`;
  for(let i=0;i<4;i++){const x0=dx-14+i*(dw+28)/4;g+=`<path d="M${x0},${dy-14} L${x0+(dw+28)/8},${dy-14} L${x0+(dw+28)/8-5},${dy-2} L${x0-5},${dy-2}Z" fill="#f3e2c0" opacity=".85"/>`;}
  return g+`</g>`;
}
EXTRA.p5_subah=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.04+0.055*e, pan=-6*e;
  const D=p5lin('p5s_sky',[[0,'#141d44'],[.34,'#3a3d7a'],[.56,'#a85a80'],[.76,'#f08a56'],[1,'#ffd48a']],0,0,0,1)
   +p5rad('p5s_sun',[[0,'#fff8d8',1],[.22,'#ffd27a',.85],[.55,'#ff9a5a',.32],[1,'#ff9a5a',0]],'50%','50%','50%')
   +p5lin('p5s_road',[[0,'#c0907a'],[.16,'#8a6f78'],[.55,'#4a3c56'],[1,'#221c36']],0,0,0,1)
   +p5lin('p5s_sh',[[0,'#1a1230',.1],[.55,'#1a1230',.3],[1,'#ffb86a',.2]],0,0,0,1)
   +p5lin('p5s_wing',[[0,'#fff2c4',.7],[.6,'#ffb45a',.35],[1,'#a83a1a',.4]],0,0,0,1)
   +P5_STEEL
   +p5lin('p5s_mist',[[0,'#ffe6c8',0],[.5,'#ffe6c8',.6],[1,'#ffe6c8',0]],0,0,1,0)
   +p5rad('p5s_lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.3],[1,'#ffd27a',0]],'50%','50%','50%');
  const sunY=352-10*e;
  let g=`<rect width="720" height="1280" fill="#141d44"/>`;
  let sky=`<rect x="-30" y="0" width="780" height="860" fill="url(#p5s_sky)"/>`;
  seed(55);for(let i=0;i<40;i++){const x=rnd()*720,y=150+rnd()*180,r=.5+rnd()*1.2;sky+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(r)}" fill="#fff" opacity="${f$((.2+.45*rnd())*(1-(y-150)/260))}"/>`;}
  sky+=`<circle cx="512" cy="${f$(sunY)}" r="260" fill="url(#p5s_sun)" opacity=".92"/><circle cx="512" cy="${f$(sunY)}" r="48" fill="#fff0b8"/><circle cx="512" cy="${f$(sunY)}" r="40" fill="#ffcf7a"/>`;
  sky+=`<g opacity=".6"><ellipse cx="150" cy="290" rx="130" ry="11" fill="#ffb08a"/><ellipse cx="420" cy="248" rx="110" ry="9" fill="#ffc09a"/><ellipse cx="270" cy="360" rx="160" ry="12" fill="#ff9a7a" opacity=".7"/><ellipse cx="80" cy="430" rx="120" ry="9" fill="#ffd09a" opacity=".6"/><ellipse cx="600" cy="452" rx="100" ry="8" fill="#ffe0b0" opacity=".6"/></g>`;
  let wires=`<g stroke="#241a30" fill="none" stroke-width="2.2" opacity=".8"><path d="M-10,438 Q360,486 730,420"/><path d="M-10,466 Q360,514 730,448"/></g>`;
  wires+=`<g fill="#2a1e2e"><rect x="40" y="150" width="8" height="600"/><rect x="16" y="166" width="56" height="6"/><rect x="22" y="190" width="44" height="5"/></g>`;
  for(let i=0;i<3;i++){const bx=210+i*26,by=462+i*1.5+(i===1?3:0);wires+=`<path d="M${bx-8},${by} q4,-9 8,-2 q4,-7 8,2" fill="#241a30"/><circle cx="${bx+8}" cy="${by-6}" r="4" fill="#241a30"/><path d="M${bx+11},${by-6} l6,1 l-6,2z" fill="#241a30"/>`;}
  for(let i=0;i<5;i++){const bx=80+i*42+((t*30+i*13)%140)-50,by=270-i*14+((i%2)*16),fl=Math.sin(t*6+i*1.2)*.5+.5;wires+=`<path d="M${f$(bx-9)},${f$(by-fl*5)} Q${f$(bx-4)},${f$(by+2)} ${f$(bx)},${f$(by)} Q${f$(bx+4)},${f$(by+2)} ${f$(bx+9)},${f$(by-fl*5)}" stroke="#2a1e2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;}
  let lane=`<rect x="-40" y="742" width="800" height="540" fill="url(#p5s_road)"/><rect x="-40" y="742" width="800" height="5" fill="#ffcf8a" opacity=".5"/><path d="M0,742 L720,742 L720,782 L0,782Z" fill="#ffb46a" opacity=".2"/>`;
  seed(9);for(let i=0;i<34;i++){const x=rnd()*720,y=790+rnd()*220;lane+=`<ellipse cx="${f$(x)}" cy="${f$(y)}" rx="${f$(10+rnd()*18)}" ry="${f$(3+rnd()*4)}" fill="#1a1428" opacity="${f$(.12+.2*rnd())}"/>`;}
  for(let i=0;i<10;i++)lane+=`<path d="M${-20+i*68},${f$(760+i*4)} L${f$(-160+i*92)},${f$(1020)}" stroke="#ffd08a" stroke-width="${f$(2+i*.25)}" opacity=".15"/>`;
  const gy=742; let hs='';
  hs+=p5house2(6,gy,208,300,{wall:'#8a5a52',roof:'#33203a',doorC:'#7a3a2a',awn:'#c8402e',win:'#ffd27a',sd:3,t,ph:0});
  hs+=p5house2(212,gy,196,272,{wall:'#96605a',roof:'#3a2438',doorC:'#4a5a6a',awn:'#2f6a5a',win:'#ffc46a',sd:5,t,ph:1.2});
  hs+=p5house2(406,gy,182,246,{wall:'#7a5262',roof:'#2e1e34',doorC:'#6a3a2a',awn:'#b06a2a',win:'#ffd890',sd:7,t,ph:2.1});
  for(const bx of [206,400]){const sw=Math.sin(t*1.4+bx)*2.4;hs+=`<g transform="translate(${bx},${gy})"><ellipse cx="0" cy="2" rx="15" ry="5" fill="#1a1428" opacity=".45"/><path d="M-9,0 L9,0 L7,-16 L-7,-16Z" fill="#7a3a2a"/><path d="M0,-16 C-2,-34 0,-48 4,-60" stroke="#3a2a1c" stroke-width="4" fill="none"/><g transform="rotate(${f$(sw)} 4 -56)"><ellipse cx="-12" cy="-64" rx="16" ry="6" fill="#3a5a44" transform="rotate(-28 -12 -64)"/><ellipse cx="18" cy="-66" rx="16" ry="6" fill="#476a50" transform="rotate(24 18 -66)"/><ellipse cx="4" cy="-74" rx="13" ry="6" fill="#4f7658"/></g></g>`;}
  let tins='';
  const spots=[{x:172,y:746,s:2.05,band:'#2f5f96',dt:.15},{x:366,y:744,s:1.72,band:'#2f6a5a',dt:.55},{x:540,y:742,s:1.5,band:'#2f5f96',dt:.9}];
  spots.forEach((sp,i)=>{
    const k=ease(clamp((t-sp.dt)/.42,0,1)); if(k<=0) return;
    const bob=Math.sin(t*1.6+i)*1.2;
    tins+=`<ellipse cx="${sp.x+4}" cy="${sp.y+4}" rx="${f$(38*sp.s)}" ry="${f$(9*sp.s)}" fill="#140c1e" opacity="${f$(.55*k)}"/>`;
    const ss=sp.s*0.86;
    tins+=`<g transform="translate(${sp.x},${f$(sp.y+bob)}) scale(${f$(ss*(0.82+0.18*k))})" opacity="${f$(clamp(k*2.4,0,1))}">${p5tinU(sp.band,{dent:i%2===0})}</g>`;
    tins+=`<path d="M${f$(sp.x+26*sp.s)},${f$(sp.y-90*sp.s)} L${f$(sp.x+26*sp.s)},${f$(sp.y-10*sp.s)}" stroke="#ffe2a8" stroke-width="${f$(3*sp.s)}" opacity="${f$(.45*k)}" stroke-linecap="round"/>`;
    const fl=Math.sin(t*2+i*1.6)*3;
    tins+=`<g transform="translate(${f$(sp.x-52*sp.s)},${f$(sp.y+2)}) rotate(${f$(-8+fl)}) scale(${f$(sp.s*.9)})"><rect x="-20" y="-11" width="40" height="24" rx="3" fill="#f6ecd2" stroke="#b89a5a" stroke-width="1.4"/><path d="M-12,-3 h24 M-12,4 h18" stroke="#5a4a34" stroke-width="1.8" opacity=".7" stroke-linecap="round"/><ellipse cx="2" cy="-9" rx="12" ry="5" fill="#6a6a78"/><ellipse cx="0" cy="-11" rx="9" ry="4" fill="#8a8a98"/></g>`;
    const gl=(t*.75+i*.33)%1;
    if(gl<.32){const a=1-gl/.32;tins+=`<g transform="translate(${f$(sp.x+14*sp.s)},${f$(sp.y-70*sp.s)}) scale(${f$((0.5+a*.6)*sp.s)})" opacity="${f$(a)}"><path d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5Z" fill="#fff6d8"/></g>`;}
  });
  let mist='';
  for(let i=0;i<4;i++){const y=724+i*22,mx=((t*18*(i%2?-1:1)+i*180)%900+900)%900-100;mist+=`<rect x="${f$(mx)}" y="${y}" width="420" height="${f$(18+i*6)}" fill="url(#p5s_mist)" opacity="${f$(.34-i*.05)}" filter="url(#b6)"/>`;}
  let fg=`<g filter="url(#b6)" opacity=".8"><path d="M-20,1030 C40,980 110,960 150,930 C100,980 80,1010 70,1030Z" fill="#241a2a"/><path d="M-10,1000 C30,960 80,950 110,930 C80,970 50,990 40,1010Z" fill="#33243a"/></g>`;
  g+=`<g transform="translate(306,590) scale(${f$(push)}) translate(${f$(pan-306)},-590)">`;
  g+=`<g transform="translate(${f$(pan*.3)},0)">${sky}</g><g transform="translate(${f$(pan*.55)},0)">${wires}</g><g transform="translate(${f$(pan*.8)},0)">${lane}${hs}${tins}${mist}</g><g transform="translate(${f$(pan*1.2)},0)">${fg}</g></g>`;
  g+=`<ellipse cx="470" cy="${f$(sunY+20)}" rx="230" ry="80" fill="url(#p5s_lamp)" opacity=".45"/><rect width="720" height="1280" fill="#ffb05a" opacity=".07" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#141d44"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_deewar : "Mama ji chup rahe. Unki deewar par 300 ghar ke chalk ke nishaan the. Kiska atta kab khatam hota hai, sab pata tha."
   ===================================================================================== */
const P5_CHALK_LINES=[['Sharma ji — atta 5 kg'],['Gupta ji — doodh 2 L'],['Verma ji — dawai, shaam'],['Kaka — chawal 5 kg'],['Rani aunty — dahi, doodh'],['Bitto — biscuit'],['Pandit ji — ghee 1 kg'],['Sita didi — atta 10 kg']];
EXTRA.p5_deewar=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.03+0.075*e, pan=lerp(6,-6,e);
  const blink=[2.2,5.1,8.4].reduce((a,b)=>Math.max(a,clamp(1-Math.abs(t-b)/.14,0,1)),0);
  const D=p5lin('p5w_plaster',[[0,'#6a4226'],[.5,'#9a6a42'],[1,'#d4a06a']],0,0,0,1)
   +p5lin('p5w_skin',[[0,'#e2ae80'],[.55,'#c98f60'],[1,'#a86e44']],0,0,.6,1)
   +p5lin('p5w_kurta',[[0,'#f7f0dc'],[.5,'#dcceb0'],[1,'#b09a78']],0,0,.2,1)
   +p5lin('p5w_hair',[[0,'#f4f2ee'],[.5,'#c9c6c0'],[1,'#9a948c']],0,0,0,1)
   +p5lin('p5w_cnt',[[0,'#a06a3c'],[.3,'#6e4326'],[1,'#2a170c']],0,0,0,1)
   +P5_STEEL
   +p5rad('p5w_bulb',[[0,'#fff6cc',1],[.2,'#ffd97a',.8],[.55,'#ffb04a',.3],[1,'#ff9a3a',0]],'50%','50%','50%')
   +p5rad('p5w_cone',[[0,'#ffe2a8',.55],[.6,'#ffcf8a',.16],[1,'#ffcf8a',0]],'50%','50%','50%');
  let wall=`<rect width="720" height="1280" fill="url(#p5w_plaster)"/>`;
  wall+=p5blot(16,-20,740,150,1040,'#5a3820',.22,130,85)+p5blot(12,-20,740,150,1040,'#ffe2b0',.16,100,86);
  wall+=`<path d="M0,250 C180,262 420,244 720,258" stroke="#4a2e18" stroke-width="2" fill="none" opacity=".25"/>`;
  wall+=`<path d="M236,160 C232,300 246,420 238,720" stroke="#4a2e18" stroke-width="2" fill="none" opacity=".2"/>`;
  wall+=`<g transform="rotate(${f$(Math.sin(t*1.7)*1.1)} 552 150)"><line x1="552" y1="150" x2="552" y2="232" stroke="#2a1a0e" stroke-width="2.6"/><path d="M540,232 L564,232 L568,260 L536,260Z" fill="#5a4632"/><circle cx="552" cy="262" r="16" fill="url(#p5w_bulb)"/><ellipse cx="552" cy="262" rx="10" ry="14" fill="#fff2bf"/></g>`;
  /* chalk wall writing */
  wall+=`<g opacity=".94">`;
  wall+=p5chalkTxt(446,352,'300 GHAR',46,-1.5,{anchor:'middle',c:'#fff6dc'});
  wall+=`<path d="M348,364 Q446,373 548,362" stroke="#f8f2e2" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  wall+=p5chalkTxt(446,392,'(har ghar ka hisaab)',19,-1.2,{anchor:'middle',o:.72});
  P5_CHALK_LINES.forEach((ln,i)=>{
    const y=448+i*37, rot=((i*7)%5-2)*.5;
    const hi=clamp(1-Math.abs(t-(1.4+i*.52))/.4,0,1);
    if(hi>0)wall+=`<g filter="url(#b2)" opacity="${f$(hi)}"><text x="306" y="${y}" font-family="Lora,serif" font-weight="700" font-size="21" fill="#ffe9a8" transform="rotate(${rot} 306 ${y})">${ln[0]}</text></g>`;
    wall+=p5chalkTxt(306,y,ln[0],21,rot,{});
    const tx=572+(i%2)*4;
    wall+=`<path d="M${tx},${y-8} l5,6 l10,-13" stroke="#ffe9a8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${f$(hi>0?.55+.45*hi:.5)}"/>`;
  });
  wall+=`</g>`;
  let mid=`<g transform="translate(150,430) scale(.9)">${p5mama(t,blink,e,'sad')}</g>`;
  let ct=`<rect x="-20" y="722" width="760" height="30" fill="#d09a58"/><rect x="-20" y="722" width="760" height="5" fill="#f6cf92" opacity=".75"/><rect x="-20" y="748" width="760" height="300" fill="url(#p5w_cnt)"/><rect x="-20" y="748" width="760" height="4" fill="#22120a" opacity=".8"/>`;
  for(let i=0;i<6;i++)ct+=`<path d="M${20+i*110},752 C${28+i*110},840 ${12+i*110},930 ${26+i*110},1010" stroke="#1c0e06" stroke-width="2.4" fill="none" opacity=".45"/>`;
  ct+=`<g filter="url(#b2)" opacity=".95"><g transform="translate(58,1012) scale(.78)"><ellipse cx="4" cy="20" rx="66" ry="12" fill="#000" opacity=".4"/><path d="M-40,-52 L40,-52 L32,18 Q0,32 -32,18Z" fill="#e8c48a" opacity=".9"/><path d="M-38,-36 L38,-36 L32,10 Q0,22 -32,10Z" fill="#b5652e"/><ellipse cx="0" cy="-36" rx="38" ry="10" fill="#e2a25a"/></g></g>`;
  ct+=`<g filter="url(#b6)" opacity=".9"><g transform="translate(548,1006) scale(2.0)">${p5tin(false,{band:'#2f5f96'})}</g></g>`;
  let fx=`<ellipse cx="540" cy="280" rx="260" ry="260" fill="url(#p5w_cone)" opacity=".55"/>`+p5dust(30,t,240,600,260,720,'#ffe9b8',71,1.2)+p5dust(14,t,50,220,400,720,'#fff0c8',72,.7);
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(${f$(pan-306)},-590)">${wall}${mid}${ct}</g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#ffb86a" opacity=".05" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#2a160c"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_deewar2 : "Kya chahiye, puchhna bhi nahi pada. Deewar ne bata diya." morning chalk wall, 32 ticked + circled
   ===================================================================================== */
EXTRA.p5_deewar2=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.02+0.08*e;
  const D=p5lin('p5w2_wall',[[0,'#b98a5a'],[.45,'#d9a870'],[1,'#f6d49a']],0,0,1,1)
   +p5rad('p5w2_glow',[[0,'#fff2c4',.85],[.5,'#ffd27a',.28],[1,'#ffd27a',0]],'50%','50%','50%');
  let g=`<rect width="720" height="1280" fill="#c9945e"/>`;
  let wall=`<rect x="-40" y="-20" width="800" height="1320" fill="url(#p5w2_wall)"/>`;
  wall+=p5blot(16,-20,720,150,1040,'#8a5a30',.2,120,81)+p5blot(12,-20,720,150,1040,'#fff0c8',.22,100,82);
  wall+=`<path d="M612,150 L320,150 L-40,760 L260,760Z" fill="#fff0c8" opacity=".18"/>`;
  wall+=p5chalkTxt(84,372,'32 GHAR',68,-2,{c:'#fff8e8'});
  wall+=p5chalkTxt(88,418,'ulte dabbe, subah',24,-1.4,{c:'#fff2d8',o:.82});
  let tally='';
  for(let i=0;i<32;i++){
    const gx=i%16, gy=Math.floor(i/16);
    const x=72+gx*32+(gy?10:0), y=566+gy*74;
    const ti=0.25+i*0.052, k=clamp((t-ti)/.16,0,1);
    const op=0.32+0.58*k;
    tally+=`<path d="M${x},${y} l${i%2?2:-2},-40" stroke="#fff6e4" stroke-width="${f$(3.4+1.4*k)}" stroke-linecap="round" opacity="${f$(op)}"/>`;
    if(k>.5) tally+=`<circle cx="${x}" cy="${y-44}" r="${f$(4*(k-.5)*2)}" fill="#c8302e" opacity=".8"/>`;
  }
  wall+=tally;
  wall+=`<g transform="translate(486,464) scale(1.95)" opacity=".9"><g transform="rotate(180 0 -54.5)" fill="none" stroke="#fff8e8" stroke-width="2.8" stroke-linejoin="round"><path d="M-29,-13 L-29,-78 Q-29,-97 -12,-99 L12,-99 Q29,-97 29,-78 L29,-13 Q0,-1 -29,-13Z"/><path d="M-29,-63 L29,-63 M-29,-48 L29,-48"/><rect x="-9" y="-109" width="18" height="11" rx="3"/><ellipse cx="0" cy="-96" rx="22" ry="7.5"/><path d="M-19,-33 q18,7 36,-1" stroke-width="2" opacity=".7"/></g></g>`;
  const rk=ease(clamp((t-2.2)/1.2,0,1));
  if(rk>0)wall+=`<ellipse cx="226" cy="342" rx="170" ry="44" transform="rotate(-3 226 342)" fill="none" stroke="#c8302e" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${f$(720*rk)} 760" opacity=".85"/>`;
  const ak=ease(clamp((t-3.3)/.6,0,1));
  if(ak>0){const ex=366+100*ak, ey=352+62*ak;wall+=`<path d="M366,352 Q${f$(366+54*ak)},${f$(352+16*ak)} ${f$(ex)},${f$(ey)}" fill="none" stroke="#c8302e" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${f$(130*ak)} 200"/><path d="M${f$(ex)},${f$(ey)} l-17,-1 M${f$(ex)},${f$(ey)} l-3,-16" stroke="#c8302e" stroke-width="5.5" stroke-linecap="round" opacity="${f$(ak)}"/>`;}
  let dust='';seed(44);for(let i=0;i<26;i++){const x=80+rnd()*440, ph=(t*.4+rnd())%1, y=380+ph*380; dust+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(1+rnd()*1.8)}" fill="#fff8e8" opacity="${f$((1-ph)*.45)}"/>`;}
  const hk=ease(clamp((t-.4)/.5,0,1));
  let hand='';
  if(hk>0){const hx=lerp(660,470,ease(clamp((t-.4)/(dur-.5),0,1)))+Math.sin(t*5)*4, hy=672+Math.cos(t*4)*6;
    hand=`<g transform="translate(${f$(hx)},${f$(hy)}) rotate(-14)" opacity="${f$(hk)}"><path d="M56,-30 L240,-44 L236,42 L50,58Z" fill="#f3e8d0" stroke="#b49d74" stroke-width="2"/><path d="M56,-30 L84,-30 L80,54 L50,58Z" fill="#c9983c" opacity=".7"/><path d="M-4,6 L60,-24 L66,44 L2,58Z" fill="#c48a5c" stroke="#7a452c" stroke-width="2"/><path d="M-34,10 C-22,-10 10,-8 16,12 C22,34 6,50 -16,46 C-34,42 -44,26 -34,10Z" fill="#d39a6a" stroke="#7a452c" stroke-width="2"/><path d="M-18,4 C-8,-14 12,-12 18,2 C22,12 12,20 0,20 C-10,20 -16,14 -18,4Z" fill="#e0aa7a" stroke="#7a452c" stroke-width="1.8"/><path d="M-10,26 C0,22 12,24 16,32 M-12,36 C-2,32 10,34 14,42" stroke="#9a6642" stroke-width="1.8" fill="none" opacity=".7" stroke-linecap="round"/><rect x="-62" y="12" width="44" height="13" rx="5" fill="#fffaf0" transform="rotate(-22 -40 18)"/></g>`;}
  g+=`<g transform="translate(306,590) scale(${f$(push)}) translate(-306,-590)">${wall}${dust}${hand}</g>`;
  g+=`<rect width="720" height="1280" fill="#ffcf8a" opacity=".08" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}${g}`+p5finish();
};

/* =====================================================================================
   p5_mallandar : "Mall mein sab kuch tha. Par koi nahi puchhta tha, Beta, atta khatam to nahi?"
   cold stocked shelves, indifferent shoppers, nobody asks
   ===================================================================================== */
EXTRA.p5_mallandar=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.02+0.06*e;
  const flick=.82+.18*Math.abs(Math.sin(t*9.3)*Math.sin(t*2.1+.4));
  const D=p5lin('p5m_bg',[[0,'#1c2c46'],[.5,'#2e4868'],[1,'#4a6a8c']],0,0,0,1)
   +p5lin('p5m_floor',[[0,'#3a5674'],[.35,'#223850'],[1,'#0e1a2c']],0,0,0,1)
   +p5lin('p5m_hdr',[[0,'#2a4a80'],[1,'#162c52']],0,0,0,1)
   +p5rad('p5m_tube',[[0,'#eaf6ff',1],[.4,'#bfe2ff',.55],[1,'#bfe2ff',0]],'50%','50%','50%')
   +p5rad('p5m_glow',[[0,'#fff2c4',.9],[.5,'#ffd27a',.3],[1,'#ffd27a',0]],'50%','50%','50%');
  let bg=`<rect width="720" height="1280" fill="url(#p5m_bg)"/>`;
  bg+=`<rect x="0" y="140" width="720" height="110" fill="#101c30"/>`;
  for(const tx of [150,400]){const fl=flick*(tx===150?1:.92);
    bg+=`<ellipse cx="${tx+70}" cy="204" rx="160" ry="70" fill="url(#p5m_tube)" opacity="${f$(.5*fl)}"/>`;
    bg+=`<rect x="${tx}" y="198" width="140" height="10" rx="5" fill="#eaf8ff" opacity="${f$(fl)}"/>`;}
  const SX=26,SY=252,SW=560,SH=490;
  let sh=`<rect x="${SX-8}" y="${SY-6}" width="${SW+16}" height="${SH+14}" rx="6" fill="#0e1828"/>`;
  sh+=`<rect x="${SX}" y="${SY}" width="${SW}" height="56" fill="url(#p5m_hdr)"/>`;
  sh+=`<text x="${SX+SW-14}" y="${SY+36}" text-anchor="end" font-family="Inter,sans-serif" font-weight="800" font-size="20" fill="#eaf4ff" letter-spacing="1.6">CITY MALL · AISLE 4</text>`;
  const RY=[SY+56,SY+56+108,SY+56+216,SY+56+324], RH=108;
  const pal=[[['#e8b23a','#c8402e','#3a7a9a','#4a8a4a','#e8dcc0','#8a5aa8','#d87a2a']][0],[['#f3e6c8','#3a6a9a','#c8402e','#e0b23a','#5a9a6a','#b85a3a']][0],[['#d84a3a','#e8b23a','#3a7a9a','#f6ecd4','#6aa56b','#e88a3a']][0],[['#e8d2a0','#c8402e','#2f6a9a','#e0b23a','#4a8a4a','#d87a2a']][0]];
  for(let r=0;r<4;r++){
    const by=RY[r]+RH;
    sh+=`<rect x="${SX+4}" y="${RY[r]}" width="${SW-8}" height="${RH}" fill="#162438"/>`;
    sh+=`<rect x="${SX+2}" y="${by-9}" width="${SW-4}" height="9" fill="#43597a"/><rect x="${SX+2}" y="${by-9}" width="${SW-4}" height="3" fill="#9fc2e0" opacity=".7"/>`;
    for(let c=0;c<9;c++){
      const x=SX+18+c*61, pal2=pal[r], col=pal2[(c+r*2)%pal2.length];
      const typ=(r*3+c*2)%5;
      const hgt=62+((r*7+c*13)%26); const wdt=40+((c*5+r)%10);
      const yy=by-10-hgt;
      if(r===2&&c===4){
        const gl=.55+.45*Math.sin(t*3.2);
        sh+=`<circle cx="${x+24}" cy="${by-10-hgt/2}" r="58" fill="url(#p5m_glow)" opacity="${f$(.5+.2*gl)}"/>`;
        sh+=`<path d="M${x},${by-10} L${x+2},${by-10-hgt+8} Q${x+24},${by-10-hgt-8} ${x+46},${by-10-hgt+8} L${x+48},${by-10}Z" fill="#f3e2bc" stroke="#b89a5a" stroke-width="2"/>`;
        sh+=`<rect x="${x+4}" y="${f$(by-10-hgt*.72)}" width="40" height="${f$(hgt*.5)}" fill="#fff6e0" opacity=".9"/>`;
        sh+=`<text x="${x+24}" y="${f$(by-10-hgt*.42)}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="#8a2420">ATTA</text>`;
        sh+=`<text x="${x+24}" y="${f$(by-10-hgt*.26)}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="9" fill="#5a4430">5 KG</text>`;
        continue;
      }
      if(typ===0){
        sh+=`<rect x="${x+12}" y="${f$(yy+8)}" width="16" height="18" rx="4" fill="${col}"/><rect x="${x+9}" y="${f$(yy-2)}" width="22" height="14" rx="5" fill="${col}" stroke="#0e1828" stroke-width="1.5"/><rect x="${x+4}" y="${f$(yy+22)}" width="32" height="${f$(hgt-22)}" rx="8" fill="${col}" stroke="#0e1828" stroke-width="1.5"/><rect x="${x+7}" y="${f$(yy+24)}" width="6" height="${f$(hgt-26)}" rx="3" fill="#fff" opacity=".3"/><rect x="${x+8}" y="${f$(yy+hgt*.56)}" width="24" height="${f$(hgt*.3)}" fill="#f6efe0" opacity=".9"/>`;
      }else if(typ===1){
        sh+=`<path d="M${x+5},${f$(yy+6)} L${x+4},${by-10} L${x+4+wdt},${by-10} L${x+3+wdt},${f$(yy+6)}Z" fill="${col}" stroke="#0e1828" stroke-width="1.5"/><path d="M${x+5},${f$(yy+6)} l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" fill="none" stroke="${col}" stroke-width="2" opacity=".8"/><rect x="${x+10}" y="${f$(yy+hgt*.32)}" width="${wdt-12}" height="${f$(hgt*.34)}" fill="#fff6e0" opacity=".88"/><rect x="${x+13}" y="${f$(yy+hgt*.42)}" width="${wdt-20}" height="4" fill="${col}" opacity=".8"/>`;
      }else if(typ===2){
        sh+=`<rect x="${x+6}" y="${f$(yy+4)}" width="${wdt-8}" height="10" rx="3" fill="${col}"/><rect x="${x+3}" y="${f$(yy+14)}" width="${wdt-2}" height="${f$(hgt-18)}" rx="7" fill="${col}" stroke="#0e1828" stroke-width="1.5" opacity=".95"/><rect x="${x+6}" y="${f$(yy+16)}" width="6" height="${f$(hgt-24)}" rx="3" fill="#fff" opacity=".3"/><rect x="${x+7}" y="${f$(yy+hgt*.5)}" width="${wdt-10}" height="${f$(hgt*.32)}" fill="#f6efe0" opacity=".9"/>`;
      }else if(typ===3){
        sh+=`<rect x="${x+2}" y="${f$(yy+8)}" width="${wdt}" height="${f$(hgt-8)}" fill="${col}" stroke="#0e1828" stroke-width="1.5"/><rect x="${x+2}" y="${f$(yy+8)}" width="${wdt}" height="10" fill="#fff" opacity=".18"/><rect x="${x+8}" y="${f$(yy+hgt*.36)}" width="${wdt-12}" height="${f$(hgt*.34)}" fill="#fff6e0" opacity=".86"/><rect x="${x+12}" y="${f$(yy+hgt*.46)}" width="${wdt-20}" height="4" fill="${col}" opacity=".8"/>`;
      }else{
        sh+=`<ellipse cx="${x+22}" cy="${f$(yy+8)}" rx="20" ry="6" fill="#c9d6e0" stroke="#0e1828" stroke-width="1.4"/><rect x="${x+2}" y="${f$(yy+8)}" width="40" height="${f$(hgt-10)}" fill="${col}" stroke="#0e1828" stroke-width="1.4"/><rect x="${x+5}" y="${f$(yy+10)}" width="6" height="${f$(hgt-14)}" fill="#fff" opacity=".32"/><rect x="${x+6}" y="${f$(yy+hgt*.5)}" width="32" height="${f$(hgt*.34)}" fill="#f6efe0" opacity=".88"/>`;
      }
      if(c%2===0)sh+=`<rect x="${x+12}" y="${by-8}" width="22" height="12" rx="2" fill="#fff6e0" opacity=".92"/><line x1="${x+16}" y1="${by-2}" x2="${x+30}" y2="${by-2}" stroke="#2a3a52" stroke-width="2"/>`;
    }
  }
  sh+=`<rect x="${SX-10}" y="${SY-6}" width="12" height="${SH+14}" fill="#12203a"/><rect x="${SX+SW-2}" y="${SY-6}" width="12" height="${SH+14}" fill="#12203a"/>`;
  sh+=`<rect x="${SX}" y="${SY}" width="${SW}" height="6" fill="#bfe2ff" opacity="${f$(.5+.3*flick)}"/>`;
  let fl2=`<rect x="-20" y="752" width="760" height="300" fill="url(#p5m_floor)"/><rect x="-20" y="752" width="760" height="4" fill="#9fc2e0" opacity=".55"/>`;
  for(let i=0;i<6;i++)fl2+=`<ellipse cx="${f$(110+i*96+Math.sin(t*.7+i)*10)}" cy="${f$(800+i%2*40)}" rx="${f$(60+i%3*20)}" ry="60" fill="url(#p5m_tube)" opacity="${f$(.14+.05*(i%3))}" filter="url(#b14)"/>`;
  for(let i=0;i<6;i++)fl2+=`<line x1="${i*140-20}" y1="756" x2="${i*220-280}" y2="1030" stroke="#9fc2e0" stroke-width="1.6" opacity=".16"/>`;
  const cols=['#0c1a30','#10223c','#162a48'];
  let ppl='';
  for(let i=0;i<3;i++){
    const dir=i%2?-1:1; const spd=.05+.02*i;
    let p=((t*spd+i*.33)%1); if(dir<0)p=1-p;
    const x=lerp(-60,660,p), y=800+i*34, sc=2.2+i*.25;
    ppl+=p5walker(x,y,sc,t*(4.4+i*.7)+i*1.9,cols[i],'#bfe2ff',i===1);
    if(i===1)ppl+=`<circle cx="${f$(x+8)}" cy="${f$(y-64*2.2)}" r="12" fill="#bfe8ff" opacity=".6" filter="url(#b2)"/>`;
  }
  const bub=Math.sin(t*1.6)*3;
  let bb=`<g transform="translate(452,566) rotate(${f$(4+bub)})" opacity=".9"><rect x="-62" y="-40" width="124" height="66" rx="26" fill="#eaf4ff" opacity=".92"/><path d="M-14,26 L-24,48 L6,26Z" fill="#eaf4ff" opacity=".92"/>`;
  for(let i=0;i<3;i++){const on=(Math.floor(t*2+i)%3===0);bb+=`<circle cx="${-26+i*26}" cy="-7" r="6" fill="#3a5674" opacity="${on?1:.5}"/>`;}
  bb+=`</g>`;
  let fx=p5dust(22,t,40,580,260,780,'#dff2ff',51,1.4)+p5dust(10,t,60,560,300,720,'#ffffff',52,.7);
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(-306,-590)"><g transform="translate(0,${f$(-6*e)})">${bg}${sh}${fl2}${ppl}${bb}</g></g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#3a78c8" opacity=".10" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#101c30"/>${g}`+p5finish();
};

/* =====================================================================================
   premium aunty (padosi) : saree, bun, bindi, jhumka, warm smile
   ===================================================================================== */
function p5aunty(t,blink,e){
  const br=Math.sin(t*1.5)*2.0, tilt=Math.sin(t*1.1+0.5)*1.4;
  let g='';
  g+=`<g transform="translate(0,${f$(br*.5)})">
  <path d="M-36,92 L-40,124 C-86,136 -126,164 -140,220 L-152,320 L152,320 L140,220 C126,164 86,136 40,124 L36,92Z" fill="url(#p5a_saree)" stroke="#6b2234" stroke-width="2"/>
  <path d="M-30,132 Q0,154 30,132 L26,110 Q0,128 -26,110Z" fill="#f3ead4" stroke="#8a5a2a" stroke-width="1.8"/>
  <path d="M-120,158 C-136,200 -142,252 -148,318 L-92,318 C-96,262 -100,208 -88,156Z" fill="#f0c46a" opacity=".35"/>
  <path d="M34,138 C56,176 64,230 62,318 L100,318 C100,250 88,180 62,138Z" fill="#f0c46a" opacity=".28"/>
  <path d="M-146,300 L144,300 L152,320 L-152,320Z" fill="#6b2234" opacity=".85"/><path d="M-148,304 L146,304" stroke="#f0c46a" stroke-width="4" opacity=".8"/>
  <path d="M-58,124 C-20,142 22,140 54,122 L60,140 C22,160 -24,160 -62,142Z" fill="#6b2234"/>
  <path d="M-24,112 Q0,142 24,112" stroke="#e8b24a" stroke-width="3.4" fill="none"/><circle cx="0" cy="141" r="6" fill="#e8b24a" stroke="#8a5a1a" stroke-width="1.4"/><circle cx="-1" cy="140" r="2" fill="#fff0b8"/>
  <path d="M62,140 C96,180 108,250 104,320 L152,320 L140,220 C126,164 86,136 62,140Z" fill="#a83a54"/>
  <path d="M70,150 C98,190 108,250 106,318" stroke="#f0c46a" stroke-width="4" fill="none" opacity=".8"/>
  ${[0,1,2,3,4].map(i=>`<circle cx="${84+i*10}" cy="${190+i*26}" r="3" fill="#f0c46a" opacity=".75"/>`).join('')}
  </g>`;
  g+=`<g transform="rotate(${f$(tilt)} 0 100) translate(0,${f$(br)})">`;
  g+=`<ellipse cx="0" cy="-90" rx="66" ry="48" fill="url(#p5a_hair)"/><circle cx="48" cy="-110" r="26" fill="#2a1e1e"/><path d="M34,-126 q22,-10 34,8 M30,-112 q24,-8 38,6" stroke="#8a7f78" stroke-width="3" fill="none" opacity=".6"/>`;
  g+=`<ellipse cx="-62" cy="6" rx="11" ry="16" fill="#b9815a" stroke="#7a452c" stroke-width="1.8"/><ellipse cx="62" cy="6" rx="11" ry="16" fill="#b9815a" stroke="#7a452c" stroke-width="1.8"/>`;
  g+=`<circle cx="-62" cy="24" r="4.6" fill="#e8b24a"/><path d="M-72,36 Q-62,28 -52,36 Q-54,46 -62,48 Q-70,46 -72,36Z" fill="#e8b24a" stroke="#8a5a1a" stroke-width="1.4"/>`;
  g+=`<circle cx="62" cy="24" r="4.6" fill="#e8b24a"/><path d="M52,36 Q62,28 72,36 Q70,46 62,48 Q54,46 52,36Z" fill="#e8b24a" stroke="#8a5a1a" stroke-width="1.4"/>`;
  g+=`<path d="M-60,-30 C-62,-92 -32,-118 2,-112 C38,-118 64,-88 62,-28 C61,22 50,62 26,84 C12,97 -10,97 -26,84 C-50,62 -59,22 -60,-30Z" fill="url(#p5a_skin)" stroke="#7a452c" stroke-width="2.2" stroke-opacity=".5"/>`;
  g+=`<path d="M2,-112 C38,-118 64,-88 62,-28 C61,22 50,62 26,84 C20,90 12,94 1,94 C22,68 34,28 34,-16 C34,-56 24,-90 2,-112Z" fill="#7a452c" opacity=".2"/>`;
  g+=`<ellipse cx="-20" cy="-70" rx="32" ry="20" fill="#ffd9a8" opacity=".32" transform="rotate(-12 -20 -70)"/><ellipse cx="-34" cy="22" rx="19" ry="13" fill="#e0805e" opacity=".34"/><ellipse cx="36" cy="22" rx="16" ry="12" fill="#e0805e" opacity=".24"/>`;
  g+=`<path d="M-64,-28 C-70,-96 -34,-128 2,-126 C44,-128 72,-96 66,-30 C62,-56 52,-74 36,-86 C20,-100 10,-108 2,-112 C-8,-106 -22,-96 -36,-86 C-52,-72 -60,-54 -64,-28Z" fill="url(#p5a_hair)" stroke="#3a2e2c" stroke-width="1.8"/>`;
  g+=`<path d="M2,-112 C-2,-80 -2,-56 0,-34 M2,-112 C8,-80 10,-56 8,-34" stroke="#3a2e2c" stroke-width="2" fill="none" opacity=".5"/>`;
  g+=`<path d="M-44,-94 C-34,-112 -18,-122 -2,-124 M30,-112 C44,-96 56,-74 60,-52" stroke="#c9c0b8" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/><path d="M40,-92 C50,-78 56,-64 58,-50" stroke="#e8e0d8" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`;
  g+=`<circle cx="0" cy="-58" r="6" fill="#c8302e"/><circle cx="0" cy="-58" r="2.4" fill="#ff8a6a"/>`;
  g+=`<path d="M-50,-26 Q-34,-38 -12,-32" stroke="#2e211c" stroke-width="6.5" fill="none" stroke-linecap="round"/><path d="M50,-26 Q34,-38 12,-32" stroke="#2e211c" stroke-width="6.5" fill="none" stroke-linecap="round"/>`;
  for(const sd of [-1,1]){const cx=sd*30, cy=-8, op=1-blink*.96;
    g+=`<ellipse cx="${cx}" cy="${cy}" rx="14" ry="${f$(8.4*op*.8)}" fill="#f6efe2"/><circle cx="${cx+sd*1.4}" cy="${f$(cy+.6)}" r="6.2" fill="#3a2214"/><circle cx="${cx+sd*1.4}" cy="${f$(cy+.6)}" r="3" fill="#120904"/><circle cx="${cx-2}" cy="${f$(cy-1.6)}" r="1.8" fill="#fff"/><path d="M${cx-15},${f$(cy-4)} Q${cx},${f$(cy-13)} ${cx+15},${f$(cy-4)}" stroke="#22150e" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M${cx+sd*16},${f$(cy-2)} l${sd*6},-3" stroke="#22150e" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  g+=`<path d="M-4,-8 C-10,8 -18,20 -16,28 C-14,36 -6,38 0,36 C8,38 16,36 18,28 C18,20 12,10 6,-6" fill="#c48a5c" opacity=".55"/><path d="M-2,-2 C-6,10 -10,20 -8,28" stroke="#ffe0b8" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/><circle cx="14" cy="26" r="7" fill="none" stroke="#e8b24a" stroke-width="2.6"/><circle cx="18" cy="24" r="2" fill="#fff0b8"/>`;
  g+=`<path d="M-22,56 Q0,72 22,56 Q0,86 -22,56Z" fill="#7a2a20"/><path d="M-16,60 Q0,68 16,60 Q0,64 -16,60Z" fill="#f6efe2" opacity=".9"/><path d="M-22,56 Q0,66 22,56" stroke="#5a2418" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M-27,54 q-4,-2 -5,-7 M27,54 q4,-2 5,-7" stroke="#7a452c" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>`;
  return g+`</g>`;
}

/* =====================================================================================
   p5_double : "3 mahine baad sale pehle se double. Aur wahi padosi aaye, Mama ji, ek dabba humein bhi do!"
   ===================================================================================== */
EXTRA.p5_double=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.03+0.055*e, pan=lerp(-6,4,e);
  const blink=[1.2,3.6,6.1].reduce((a,b)=>Math.max(a,clamp(1-Math.abs(t-b)/.14,0,1)),0);
  const D=P5_STEEL
   +p5lin('p5a_skin',[[0,'#e8b688'],[.55,'#cf9868'],[1,'#ad7448']],0,0,.6,1)
   +p5lin('p5a_saree',[[0,'#e87a92'],[.5,'#c9586e'],[1,'#8a2f48']],0,0,.3,1)
   +p5lin('p5a_hair',[[0,'#4a3a38'],[.5,'#2a1e1e'],[1,'#151010']],0,0,0,1)
   +p5lin('p5x_wall',[[0,'#8a5a34'],[.45,'#c08a54'],[1,'#e0b076']],0,0,0,1)
   +p5lin('p5x_skin',[[0,'#e2ae80'],[.55,'#c98f60'],[1,'#a86e44']],0,0,.6,1)
   +p5lin('p5x_kurta',[[0,'#f7f0dc'],[.5,'#dcceb0'],[1,'#b09a78']],0,0,.2,1)
   +p5lin('p5x_hair',[[0,'#f4f2ee'],[.5,'#c9c6c0'],[1,'#9a948c']],0,0,0,1)
   +p5lin('p5x_cnt',[[0,'#c58a4a'],[.3,'#8a5228'],[.75,'#4a2a14'],[1,'#241208']],0,0,0,1)
   +p5lin('p5x_pap',[[0,'#fffaea'],[.55,'#f6ead0'],[1,'#ddc794']],0,0,1,1)
   +p5rad('p5x_lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.3],[1,'#ffd27a',0]],'50%','50%','50%')
   +p5rad('p5x_sun',[[0,'#fff6d8',.75],[.5,'#ffe2a8',.25],[1,'#ffe2a8',0]],'50%','50%','50%');
  let bg=`<rect x="-40" y="-20" width="800" height="1320" fill="url(#p5x_wall)"/>`;
  bg+=p5blot(14,10,700,160,800,'#8a5a30',.2,120,83)+p5blot(10,10,700,160,800,'#ffe2b0',.22,90,84);
  bg+=`<rect x="560" y="250" width="120" height="200" fill="#3a2414"/><rect x="572" y="262" width="96" height="176" fill="#ffe2a8"/><path d="M572,262 L668,262 L668,300 L572,262Z" fill="#fff" opacity=".3"/><line x1="620" y1="262" x2="620" y2="438" stroke="#3a2414" stroke-width="4"/><line x1="572" y1="350" x2="668" y2="350" stroke="#3a2414" stroke-width="4"/>`;
  bg+=`<path d="M580,270 L660,430 L360,760 L200,760Z" fill="#fff0c0" opacity=".16"/>`;
  bg+=`<rect x="26" y="420" width="132" height="12" fill="#6b3f22"/><rect x="26" y="420" width="132" height="4" fill="#ffcf8a" opacity=".7"/>`;
  const jc=['#e8942a','#b5372c','#6d8a3a','#e8dcc0'];
  for(let i=0;i<4;i++){const jx=32+i*31,jh=[54,44,58,38][i];bg+=`<rect x="${jx}" y="${420-jh}" width="26" height="${jh}" rx="5" fill="${jc[i]}" opacity=".9"/><rect x="${jx+2}" y="${420-jh}" width="22" height="7" rx="3" fill="#8a8f96"/><rect x="${jx+3}" y="${f$(420-jh*.62)}" width="20" height="${f$(jh*.32)}" fill="#f6ecd4" opacity=".85"/>`;}
  bg+=`<rect x="26" y="300" width="132" height="12" fill="#6b3f22"/><rect x="26" y="300" width="132" height="4" fill="#ffcf8a" opacity=".6"/>`;
  for(let i=0;i<4;i++){const jx=32+i*31,jh=[46,56,40,50][i];bg+=`<rect x="${jx}" y="${300-jh}" width="26" height="${jh}" rx="5" fill="${['#d87a2a','#4a8a4a','#e8b23a','#8a5a3a'][i]}" opacity=".88"/><rect x="${jx+2}" y="${300-jh}" width="22" height="7" rx="3" fill="#8a8f96"/><rect x="${jx+3}" y="${f$(300-jh*.62)}" width="20" height="${f$(jh*.32)}" fill="#f6ecd4" opacity=".8"/>`;}
  bg+=`<g transform="rotate(${f$(Math.sin(t*1.8)*.9)} 306 150)"><line x1="306" y1="150" x2="306" y2="240" stroke="#3a2a1c" stroke-width="2.4"/><path d="M294,240 L318,240 L322,268 L290,268Z" fill="#5a4632"/><circle cx="306" cy="268" r="14" fill="url(#p5x_lamp)"/><ellipse cx="306" cy="268" rx="10" ry="13" fill="#fff2bf"/></g>`;
  /* SALE chart with rising line + x2 stamp */
  let ch=`<g transform="translate(340,300) rotate(-2.2) scale(.9)">`;
  ch+=`<rect x="-84" y="-106" width="168" height="212" rx="5" fill="#000" opacity=".32" transform="translate(7,9)" filter="url(#b6)"/>`;
  ch+=`<rect x="-88" y="-110" width="168" height="212" rx="5" fill="url(#p5x_pap)"/>`;
  ch+=p5blot(7,-80,72,-100,94,'#c9a25a',.22,30,15);
  ch+=`<text x="-44" y="-74" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="28" fill="#2f6a3a" letter-spacing="2">SALE</text>`;
  ch+=`<text x="34" y="-74" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#5a4430" letter-spacing="1">3 MAHINE</text>`;
  ch+=`<line x1="-62" y1="-52" x2="-62" y2="70" stroke="#5a4430" stroke-width="2.2"/><line x1="-62" y1="70" x2="64" y2="70" stroke="#5a4430" stroke-width="2.2"/><path d="M-68,64 L-62,74 L-56,64Z" fill="#5a4430"/>`;
  for(let i=0;i<4;i++)ch+=`<line x1="-62" y1="${-28+i*24}" x2="60" y2="${-28+i*24}" stroke="#8a7a5a" stroke-width="1" opacity=".35"/>`;
  const G=[[-52,52],[-24,42],[6,26],[34,4],[58,-30]];
  const ck=ease(clamp((t-.3)/2.6,0,1));
  let path='M'+G[0].join(','), total=0; const segs=[];
  for(let i=1;i<G.length;i++){const dx=G[i][0]-G[i-1][0],dy=G[i][1]-G[i-1][1];const len=Math.sqrt(dx*dx+dy*dy);segs.push({x0:G[i-1][0],y0:G[i-1][1],x1:G[i][0],y1:G[i][1],len});total+=len;path+=' L'+G[i].join(',');}
  let rem=total*ck, tip=G[0];
  for(const sg of segs){const k=clamp(rem/sg.len,0,1);if(k>0)tip=[sg.x0+(sg.x1-sg.x0)*k,sg.y0+(sg.y1-sg.y0)*k];rem-=sg.len;}
  ch+=`<clipPath id="p5x_cc"><rect x="-70" y="-90" width="${f$(140*ck)}" height="180"/></clipPath>`;
  ch+=`<g clip-path="url(#p5x_cc)"><path d="${path}" stroke="#2f8a4a" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  ch+=`<circle cx="${f$(tip[0])}" cy="${f$(tip[1])}" r="6" fill="#2f8a4a"/><circle cx="${f$(tip[0])}" cy="${f$(tip[1])}" r="11" fill="#2f8a4a" opacity=".25"/>`;
  const sk=clamp((t-2.3)/.4,0,1);
  if(sk>0){const sc2=(0.7+0.3*ease(sk))*(1+0.22*Math.sin(sk*Math.PI));
    ch+=`<g transform="translate(26,-20) rotate(-12) scale(${f$(sc2)})" opacity="${f$(clamp(sk*1.6,0,1))}"><circle r="40" fill="#fff8e8" opacity=".55"/><circle r="40" fill="none" stroke="#b3261e" stroke-width="4.2"/><text x="0" y="8" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="38" fill="#b3261e">x2</text></g>`;
    ch+=`<g transform="translate(30,82) rotate(-3) scale(${f$(clamp(sk*1.4,0,1))})" opacity="${f$(clamp(sk*1.6,0,1))}"><rect x="-52" y="-15" width="104" height="28" rx="14" fill="#2f6a3a"/><text x="0" y="5" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="14" fill="#f6ffe8" letter-spacing="1">DOUBLE</text></g>`;}
  ch+=`<rect x="-36" y="-116" width="40" height="14" fill="#d9c79a" opacity=".85" transform="rotate(-3 -16 -109)"/></g>`;
  let ct=`<rect x="-20" y="744" width="760" height="30" fill="#d09a58"/><rect x="-20" y="744" width="760" height="5" fill="#f6cf92" opacity=".8"/><rect x="-20" y="770" width="760" height="300" fill="url(#p5x_cnt)"/><rect x="-20" y="770" width="760" height="4" fill="#2a160c" opacity=".8"/>`;
  for(let i=0;i<6;i++)ct+=`<path d="M${20+i*110},772 C${28+i*110},850 ${12+i*110},920 ${26+i*110},1010" stroke="#2a160c" stroke-width="2.4" fill="none" opacity=".4"/>`;
  let ppl=`<g transform="translate(468,436) scale(.98)">${p5mama(t,blink,e,'smile')}</g>`;
  ppl+=`<g transform="translate(138,480) scale(.86)">${p5aunty(t,blink,e)}</g>`;
  const arm=Math.sin(t*1.7)*2;
  ppl+=`<g transform="translate(${f$(210+arm)},640) rotate(18)"><path d="M0,0 C30,10 62,26 86,48 C96,58 86,74 70,68 C40,56 12,40 -10,26Z" fill="#c9586e" stroke="#8a2f48" stroke-width="2"/><path d="M0,4 C30,14 62,30 84,50" stroke="#f0c46a" stroke-width="4" fill="none" opacity=".7"/><path d="M78,46 C94,48 108,56 108,68 C108,80 92,84 80,76 C72,70 70,56 78,46Z" fill="#d39a6a" stroke="#7a452c" stroke-width="2"/></g>`;
  const dk=ease(clamp((t-.5)/.5,0,1));
  ppl+=`<ellipse cx="336" cy="748" rx="40" ry="9" fill="#140a04" opacity="${f$(.45*dk)}"/>`;
  ppl+=`<g transform="translate(332,${f$(748-Math.sin(t*2)*1.5)}) scale(${f$(1.12*(.8+.2*dk))})" opacity="${f$(clamp(dk*2,0,1))}">${p5tinOpen({band:'#2f6a5a'})}</g>`;
  let fg=`<g filter="url(#b2)" opacity=".95"><g transform="translate(58,1010) scale(.8)"><ellipse cx="4" cy="20" rx="66" ry="12" fill="#000" opacity=".4"/><path d="M-40,-52 L40,-52 L32,18 Q0,32 -32,18Z" fill="#e8c48a" opacity=".9"/><path d="M-38,-36 L38,-36 L32,10 Q0,22 -32,10Z" fill="#b5652e"/><ellipse cx="0" cy="-36" rx="38" ry="10" fill="#e2a25a"/></g></g>`;
  let fx=`<ellipse cx="560" cy="330" rx="280" ry="230" fill="url(#p5x_sun)" opacity=".7"/>`+p5dust(24,t,60,560,280,760,'#fff0c8',91,1);
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(${f$(pan-306)},-590)">${bg}<g transform="translate(${f$(pan*.4)},0)">${ch}</g><g transform="translate(${f$(pan*.8)},0)">${ct}${ppl}${fg}</g></g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#ffcf8a" opacity=".07" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#3a2214"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_hanse : "Mama ji hanse, Mall ko pata hai tum kya khareedte ho. Mujhe pata hai kab khatam hota hai."
   ===================================================================================== */
EXTRA.p5_hanse=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.03+0.07*e;
  const blink=[2.3,5.6].reduce((a,b)=>Math.max(a,clamp(1-Math.abs(t-b)/.14,0,1)),0);
  const D=p5lin('p5h_wall',[[0,'#3a2113'],[.45,'#7a4a26'],[1,'#b8723a']],0,0,0,1)
   +p5lin('p5h_skin',[[0,'#e2ae80'],[.55,'#c98f60'],[1,'#a86e44']],0,0,.6,1)
   +p5lin('p5h_kurta',[[0,'#f7f0dc'],[.5,'#dcceb0'],[1,'#b09a78']],0,0,.2,1)
   +p5lin('p5h_hair',[[0,'#f4f2ee'],[.5,'#c9c6c0'],[1,'#9a948c']],0,0,0,1)
   +p5lin('p5h_cnt',[[0,'#a06a3c'],[.3,'#6e4326'],[1,'#2a170c']],0,0,0,1)
   +P5_STEEL
   +p5rad('p5h_lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.3],[1,'#ffd27a',0]],'50%','50%','50%')
   +p5rad('p5h_sun',[[0,'#ffd9a0',.6],[.5,'#ffb86a',.22],[1,'#ffb86a',0]],'50%','50%','50%');
  let bg=`<rect width="720" height="1280" fill="url(#p5h_wall)"/>`;
  bg+=p5blot(14,-20,740,150,1000,'#2a160c',.22,130,93)+p5blot(10,-20,740,150,1000,'#ffcf8a',.2,90,94);
  let ck=`<g opacity=".55">`+p5tally(446,520,10,-3,'#f8f2e2',{sw:3.2,op:.8})+p5chalkTxt(446,558,'300 ghar',27,-3,{o:.75})+`</g><g opacity=".4">`+p5tally(452,660,5,2,'#f8f2e2',{sw:3.2,op:.7})+`</g>`;
  bg+=`<g filter="url(#b14)" opacity=".55"><rect x="18" y="250" width="120" height="14" fill="#2a160c"/><rect x="18" y="250" width="60" height="70" rx="8" fill="#b06a2a"/><rect x="82" y="262" width="46" height="58" rx="8" fill="#7a3a24"/></g>`;
  const bk=[[80,360,70,'#ffc46a',.4],[590,420,80,'#ffb85a',.34],[520,620,54,'#ffe0a0',.28],[70,650,60,'#ffd27a',.3]];
  for(const b of bk)bg+=`<g filter="url(#b14)" opacity="${b[4]}"><circle cx="${b[0]+Math.sin(t*.5+b[0])*4}" cy="${b[1]}" r="${b[2]}" fill="${b[3]}"/></g>`;
  bg+=`<ellipse cx="306" cy="200" rx="250" ry="230" fill="url(#p5h_sun)" opacity=".8"/>`;
  let mama=`<g transform="translate(${f$(300+Math.sin(t*3.4)*3)},${f$(462+Math.abs(Math.sin(t*3.2))*4)}) scale(1.34)">${p5mama(t,blink,e,'laugh')}</g>`;
  let ct=`<rect x="-20" y="820" width="760" height="260" fill="url(#p5h_cnt)"/><rect x="-20" y="820" width="760" height="5" fill="#e8b070" opacity=".7"/>`;
  ct+=`<g filter="url(#b2)" opacity=".96"><g transform="translate(70,978) scale(.9)"><ellipse cx="4" cy="20" rx="72" ry="12" fill="#000" opacity=".4"/><path d="M-42,-54 L42,-54 L34,18 Q0,32 -34,18Z" fill="#e8c48a" opacity=".9"/><path d="M-40,-38 L40,-38 L34,10 Q0,22 -34,10Z" fill="#b5652e"/><ellipse cx="0" cy="-38" rx="40" ry="10" fill="#e2a25a"/></g></g>`;
  ct+=`<g filter="url(#b6)" opacity=".9"><g transform="translate(560,1006) scale(1.7)">${p5tin(false,{band:'#2f5f96'})}</g></g>`;
  let steam=`<g filter="url(#b6)" opacity=".5">`+[0,1].map(i=>{const ph=(t*.4+i*.5)%1;return `<path d="M${70+Math.sin(ph*7)*18},${916-ph*130} q${22*Math.sin(ph*7+.6)},-30 ${5*Math.sin(ph*7+1)},-58" stroke="#fff4e0" stroke-width="12" fill="none" stroke-linecap="round"/>`;}).join('')+`</g>`;
  let fx=p5dust(26,t,40,580,260,760,'#fff0c8',95,1.1)+`<ellipse cx="300" cy="470" rx="300" ry="300" fill="url(#p5h_lamp)" opacity=".35"/>`;
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(-306,-590)">${bg}${ck}${mama}${ct}${steam}</g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#ffb86a" opacity=".06" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#24140a"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_order : "Graahak ke liye order dena jitna aasaan, uska lautna utna pakka."
   morning doorstep: door opens, ULTA dabba + chit, delivery bag (doodh / atta)
   ===================================================================================== */
EXTRA.p5_order=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.03+0.06*e, pan=lerp(-6,4,e);
  const D=p5lin('p5o_wall',[[0,'#c98f5a'],[.5,'#e2b47a'],[1,'#f6d49c']],0,0,1,1)
   +p5lin('p5o_door',[[0,'#8a5630'],[.5,'#5a3420'],[1,'#3a2012']],0,0,1,1)
   +p5lin('p5o_floor',[[0,'#c09068'],[.4,'#96684a'],[1,'#4a3224']],0,0,0,1)
   +p5lin('p5o_bag',[[0,'#e07a52'],[.5,'#c9583a'],[1,'#8a3420']],0,0,.2,1)
   +p5lin('p5o_pap',[[0,'#fffaea'],[1,'#dcc794']],0,0,1,1)
   +P5_STEEL
   +p5rad('p5o_sun',[[0,'#fff6d8',.9],[.5,'#ffd27a',.35],[1,'#ffd27a',0]],'50%','50%','50%')
   +p5rad('p5o_in',[[0,'#fff2c4',1],[.4,'#ffd27a',.85],[1,'#b06a2a',0]],'50%','50%','50%');
  let bg=`<rect width="720" height="1280" fill="url(#p5o_wall)"/>`;
  bg+=p5blot(16,-20,740,150,720,'#a86a3c',.2,120,121)+p5blot(12,-20,740,150,720,'#fff0c8',.22,100,122);
  bg+=`<path d="M0,300 C160,310 420,292 720,306" stroke="#8a5a34" stroke-width="2" fill="none" opacity=".25"/>`;
  /* door frame + warm doorway */
  const op=ease(clamp((t-1.4)/1.1,0,1));
  bg+=`<rect x="140" y="184" width="308" height="520" rx="4" fill="#4a2a18"/><rect x="152" y="196" width="284" height="504" fill="url(#p5o_in)"/>`;
  bg+=`<ellipse cx="330" cy="520" rx="130" ry="160" fill="url(#p5o_in)" opacity=".8"/>`;
  /* door leaf swings inward (hinge left) */
  const x2=152+284*(1-.52*op), tiltY=12*op;
  bg+=`<clipPath id="p5o_leaf"><path d="M152,196 L${f$(x2)},${f$(196+tiltY)} L${f$(x2)},${f$(700-tiltY)} L152,700Z"/></clipPath>`;
  bg+=`<g clip-path="url(#p5o_leaf)"><rect x="150" y="194" width="290" height="508" fill="url(#p5o_door)"/>`;
  bg+=`<rect x="168" y="218" width="108" height="196" fill="none" stroke="#2a160c" stroke-width="4" opacity=".55"/><rect x="168" y="436" width="108" height="228" fill="none" stroke="#2a160c" stroke-width="4" opacity=".55"/>`;
  for(let i=0;i<5;i++)bg+=`<line x1="${176+i*20}" y1="226" x2="${176+i*20}" y2="406" stroke="#3a2012" stroke-width="1.6" opacity=".35"/>`;
  bg+=`<circle cx="${f$(x2-22)}" cy="470" r="9" fill="#e0b24a" stroke="#8a5a1a" stroke-width="2"/><circle cx="${f$(x2-24)}" cy="468" r="3" fill="#fff0c0"/>`;
  bg+=`<path d="M152,196 L${f$(x2)},${f$(196+tiltY)}" stroke="#ffcf8a" stroke-width="4" opacity="${f$(.5*op)}"/></g>`;
  /* nameplate + toran */
  bg+=`<g transform="translate(${f$(-71*op)},0)"><rect x="228" y="330" width="132" height="40" rx="4" fill="#f6ecd2" stroke="#b89a5a" stroke-width="2"/><text x="294" y="358" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="21" fill="#7a2420">SHARMA JI</text></g>`;
  for(let i=0;i<12;i++){const lx=148+i*24, sw2=Math.sin(t*2+i*.7)*3;bg+=`<path d="M${lx},192 C${lx-8},212 ${lx-4},236 ${lx+sw2},252 C${lx+8},236 ${lx+10},212 ${lx+4},192Z" fill="${i%2?'#2f6a4a':'#3a7a56'}" opacity=".92"/>`;}
  bg+=`<line x1="140" y1="192" x2="456" y2="192" stroke="#8a6a2a" stroke-width="3"/>`;
  /* floor + step + mat */
  let floo=`<rect x="-20" y="700" width="760" height="340" fill="url(#p5o_floor)"/>`;
  floo+=`<path d="M-20,700 C160,698 480,702 740,700" stroke="#ffcf8a" stroke-width="4" fill="none" opacity=".5"/>`;
  floo+=`<rect x="120" y="700" width="352" height="18" fill="#b98a5e"/><rect x="120" y="700" width="352" height="4" fill="#ffe2b0" opacity=".7"/>`;
  floo+=`<rect x="188" y="718" width="236" height="46" rx="3" fill="#7a4a2a"/><rect x="188" y="718" width="236" height="46" rx="3" fill="none" stroke="#c9983c" stroke-width="3"/><path d="M210,718 L210,764 M240,718 L240,764 M270,718 L270,764 M300,718 L300,764 M330,718 L330,764 M360,718 L360,764 M390,718 L390,764" stroke="#c9983c" stroke-width="4" opacity=".65"/>`;
  floo+=`<path d="M152,700 L${f$(x2)},${f$(700-tiltY)} L${f$(x2)},760 L190,790Z" fill="#ffe2a8" opacity="${f$(.3*op)}"/>`;
  seed(31);for(let i=0;i<24;i++){const x=rnd()*700,y=740+rnd()*280;floo+=`<ellipse cx="${f$(x)}" cy="${f$(y)}" rx="${f$(8+rnd()*16)}" ry="${f$(3+rnd()*4)}" fill="#2a1a0c" opacity="${f$((.1+.16*rnd()))}"/>`;}
  /* rangoli */
  let rng=`<g transform="translate(146,742)" opacity=".85">`;
  for(let i=0;i<8;i++){const a=i*Math.PI/4;rng+=`<ellipse cx="${f$(Math.cos(a)*24)}" cy="${f$(Math.sin(a)*9)}" rx="12" ry="5" fill="${i%2?'#e0553a':'#e8a23a'}" opacity=".8"/>`;}
  rng+=`<ellipse rx="8" ry="3.4" fill="#2f7a5a"/></g>`;
  /* tulsi pot left */
  const sw3=Math.sin(t*1.5)*2.6;
  let tul=`<g transform="translate(68,722)"><ellipse cx="2" cy="2" rx="34" ry="9" fill="#2a1a0c" opacity=".45"/><path d="M-22,0 L22,0 L16,-40 L-16,-40Z" fill="#b0583a" stroke="#6a2f1c" stroke-width="2"/><rect x="-20" y="-44" width="40" height="10" rx="3" fill="#c9683e"/><path d="M0,-44 C-3,-74 0,-98 4,-120" stroke="#3a2a1c" stroke-width="5" fill="none"/><g transform="rotate(${f$(sw3)} 4 -116)"><ellipse cx="-22" cy="-126" rx="26" ry="9" fill="#3a6a4a" transform="rotate(-30 -22 -126)"/><ellipse cx="30" cy="-130" rx="26" ry="9" fill="#4a7a54" transform="rotate(26 30 -130)"/><ellipse cx="4" cy="-144" rx="20" ry="8" fill="#5a8a5e"/></g></g>`;
  /* ULTA dabba on mat + chit + stone */
  const dk=ease(clamp((t-.3)/.45,0,1)), bob=Math.sin(t*1.8)*1.2;
  let tins=`<ellipse cx="308" cy="762" rx="82" ry="15" fill="#1a0e06" opacity="${f$(.5*dk)}"/>`;
  tins+=`<g transform="translate(304,${f$(760+bob)}) scale(${f$(1.85*(.84+.16*dk))})" opacity="${f$(clamp(dk*2.2,0,1))}">${p5tinU('#2f5f96')}</g>`;
  tins+=`<path d="M${f$(304+45)},${f$(760-160)} L${f$(304+45)},${f$(760-16)}" stroke="#ffe2a8" stroke-width="5" opacity="${f$(.5*dk)}" stroke-linecap="round"/>`;
  const fl=Math.sin(t*2.2)*3;
  tins+=`<g transform="translate(222,752) rotate(${f$(-9+fl)})"><rect x="-28" y="-16" width="56" height="34" rx="4" fill="#000" opacity=".3" transform="translate(3,4)"/><rect x="-28" y="-16" width="56" height="34" rx="4" fill="url(#p5o_pap)" stroke="#b89a5a" stroke-width="1.8"/><path d="M-18,-6 h36 M-18,3 h28" stroke="#5a4a34" stroke-width="2.2" opacity=".75" stroke-linecap="round"/><ellipse cx="4" cy="-14" rx="14" ry="6" fill="#6a6a78"/><ellipse cx="2" cy="-16" rx="11" ry="5" fill="#8a8a98"/></g>`;
  const gl=(t*.85)%1;
  if(gl<.3){const a=1-gl/.3;tins+=`<g transform="translate(332,560) scale(${f$(.6+a*.7)})" opacity="${f$(a)}"><path d="M0,-26 L6,-6 L26,0 L6,6 L0,26 L-6,6 L-26,0 L-6,-6Z" fill="#fff6d8"/></g>`;}
  /* delivery bag with doodh bottle + atta + biscuit */
  const bg2=Math.sin(t*1.5+1)*1.6;
  let bag=`<g transform="translate(474,762) rotate(${f$(bg2)})"><ellipse cx="2" cy="2" rx="58" ry="12" fill="#1a0e06" opacity=".5"/>`;
  bag+=`<rect x="-24" y="-176" width="30" height="72" rx="8" fill="#f6f2e8" stroke="#8a98a4" stroke-width="2"/><rect x="-22" y="-152" width="26" height="26" fill="#3a7ac0" opacity=".9"/><rect x="-18" y="-192" width="18" height="18" rx="4" fill="#2f5f96"/>`;
  bag+=`<path d="M6,-150 L4,-10 L58,-10 L54,-150 Q30,-166 6,-150Z" fill="#f3e2bc" stroke="#b89a5a" stroke-width="2"/><rect x="10" y="-122" width="42" height="64" rx="3" fill="#fff6e0" opacity=".92"/><text x="31" y="-84" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="18" fill="#8a2420">ATTA</text><text x="31" y="-66" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#5a4430">5 KG</text>`;
  bag+=`<path d="M-46,0 L-32,-116 Q0,-132 32,-116 L46,0Z" fill="url(#p5o_bag)"/>`;
  bag+=`<path d="M-40,-70 Q0,-58 40,-70 M-44,-30 Q0,-18 44,-30 M-24,-112 Q0,-98 24,-112" stroke="#8a3420" stroke-width="2.4" fill="none" opacity=".55"/>`;
  bag+=`<path d="M-30,-116 Q-26,-168 0,-170 Q26,-168 30,-116" stroke="#8a3420" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  bag+=`<path d="M-34,-52 C-20,-48 20,-48 34,-52" stroke="#f0c46a" stroke-width="3" fill="none" opacity=".6"/></g>`;
  let fx=`<ellipse cx="580" cy="210" rx="290" ry="230" fill="url(#p5o_sun)" opacity=".85"/>`+p5dust(26,t,40,580,240,760,'#fff0c8',121,1.1);
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(${f$(pan-306)},-590)">${bg}${floo}${rng}${tul}${tins}${bag}</g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#ffd27a" opacity=".07" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#a86a3c"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_signal : "Is hafte 5 purane graahakon ko ek message bhejo. Aapka ulta dabba kya hai? Comment mein batao."
   ===================================================================================== */
EXTRA.p5_signal=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.02+0.05*e;
  const D=p5lin('p5g_bg',[[0,'#2a170c'],[.5,'#6a3f20'],[1,'#a86a36']],0,0,0,1)
   +p5lin('p5g_frame',[[0,'#3a332c'],[.5,'#1c1814'],[1,'#0c0a08']],0,0,1,1)
   +p5lin('p5g_scr',[[0,'#fff8e8'],[.55,'#f6ecd4'],[1,'#e8d8b4']],0,0,.4,1)
   +p5lin('p5g_bub',[[0,'#fffdf6'],[1,'#f3ead6']],0,0,0,1)
   +p5lin('p5g_sent',[[0,'#d9f2d0'],[1,'#b8e0ac']],0,0,1,1)
   +P5_STEEL
   +p5rad('p5g_halo',[[0,'#ffe2a8',.55],[.55,'#ffb86a',.2],[1,'#ffb86a',0]],'50%','50%','50%');
  let bg=`<rect width="720" height="1280" fill="url(#p5g_bg)"/>`;
  bg+=p5blot(12,-20,740,150,1040,'#2a150a',.24,120,97)+p5blot(8,-20,740,150,1040,'#ffcf8a',.2,90,98);
  bg+=`<g filter="url(#b14)" opacity=".5"><g transform="translate(74,330) scale(2.4)">${p5tin(false,{band:'#2f5f96',dent:false,shadow:false})}</g></g>`;
  bg+=`<g filter="url(#b14)" opacity=".4"><g transform="translate(590,300) scale(2.1)">${p5tinU('#2f6a5a')}</g></g>`;
  bg+=`<ellipse cx="306" cy="470" rx="270" ry="320" fill="url(#p5g_halo)"/>`;
  let ph=`<g transform="translate(352,470) rotate(-1.4) scale(.84)">`;
  ph+=`<rect x="-140" y="-282" width="280" height="564" rx="40" fill="#000" opacity=".45" transform="translate(8,12)" filter="url(#b6)"/>`;
  ph+=`<rect x="-140" y="-282" width="280" height="564" rx="40" fill="url(#p5g_frame)" stroke="#5a5048" stroke-width="2.4"/>`;
  ph+=`<rect x="-130" y="-272" width="260" height="544" rx="32" fill="url(#p5g_scr)"/>`;
  ph+=`<rect x="-36" y="-262" width="72" height="14" rx="7" fill="#1c1814"/>`;
  ph+=`<rect x="-130" y="-268" width="260" height="66" fill="#fdf6e6"/>`;
  ph+=`<circle cx="-98" cy="-236" r="20" fill="#c98f60" stroke="#8a5a2a" stroke-width="2"/><text x="-98" y="-229" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="21" fill="#fff6e0">M</text>`;
  ph+=`<text x="-68" y="-232" font-family="Inter,sans-serif" font-weight="800" font-size="17" fill="#6B2234">Mama Kirana</text>`;
  ph+=`<text x="-68" y="-214" font-family="Inter,sans-serif" font-weight="600" font-size="11" fill="#8a7a68">purane graahak · 5 ghar</text>`;
  ph+=`<line x1="-130" y1="-202" x2="130" y2="-202" stroke="#d9c9a8" stroke-width="1.6"/>`;
  for(let i=0;i<5;i++)for(let j=0;j<6;j++)ph+=`<circle cx="${-105+i*52}" cy="${-170+j*70}" r="2.2" fill="#c9b48a" opacity=".28"/>`;
  const b1=ease(clamp((t-.25)/.35,0,1));
  ph+=`<g transform="translate(-112,${f$(-182+10*(1-b1))})" opacity="${f$(b1)}"><rect x="0" y="0" width="200" height="92" rx="16" fill="url(#p5g_bub)" stroke="#d9c9a8" stroke-width="1.6"/><path d="M0,16 L-10,30 L0,34Z" fill="#fffdf6"/>`;
  ph+=`<text x="16" y="28" font-family="Inter,sans-serif" font-weight="700" font-size="13.5" fill="#3a2a1a">Kuch khatam ho,</text>`;
  ph+=`<text x="16" y="48" font-family="Inter,sans-serif" font-weight="700" font-size="13.5" fill="#3a2a1a">to dabba darwaze par</text>`;
  ph+=`<text x="16" y="68" font-family="Inter,sans-serif" font-weight="800" font-size="14" fill="#9a2420">ULTA rakh dena.</text>`;
  ph+=`<g transform="translate(170,64) scale(.36)">${p5tinU('#2f6a5a')}</g></g>`;
  const b2=ease(clamp((t-1.3)/.35,0,1));
  if(b2>0){
    ph+=`<g transform="translate(112,${f$(-72+10*(1-b2))})" opacity="${f$(b2)}"><rect x="-176" y="0" width="176" height="52" rx="16" fill="url(#p5g_sent)" stroke="#9cc890" stroke-width="1.6"/><path d="M0,16 L10,30 L0,34Z" fill="#b8e0ac"/>`;
    for(let i=0;i<3;i++){const on=(Math.floor(t*3.2-i)%3===0);ph+=`<circle cx="${-140+i*20}" cy="26" r="5.5" fill="#3a6a2a" opacity="${on?1:.35}"/>`;}
    ph+=`</g>`;
  }
  const b3=ease(clamp((t-2.2)/.3,0,1));
  if(b3>0){
    ph+=`<g transform="translate(112,${f$(-72+10*(1-b3))})" opacity="${f$(b3)}"><rect x="-214" y="0" width="214" height="92" rx="16" fill="url(#p5g_sent)" stroke="#9cc890" stroke-width="1.6"/><path d="M0,16 L10,30 L0,34Z" fill="#b8e0ac"/>`;
    ph+=`<text x="-196" y="30" font-family="Inter,sans-serif" font-weight="700" font-size="14.5" fill="#23421c">Aapka <tspan font-weight="800" fill="#9a2420">&quot;ulta dabba&quot;</tspan></text>`;
    ph+=`<text x="-196" y="52" font-family="Inter,sans-serif" font-weight="700" font-size="14.5" fill="#23421c">kya hai?</text>`;
    ph+=`<text x="-196" y="74" font-family="Inter,sans-serif" font-weight="600" font-size="11.5" fill="#5a7a50">— bhejo sabko</text></g>`;
  }
  const sk=ease(clamp((t-3.9)/.3,0,1));
  ph+=`<rect x="-114" y="196" width="172" height="44" rx="22" fill="#fffdf6" stroke="#c9b48a" stroke-width="1.6"/>`;
  ph+=`<text x="-100" y="223" font-family="Inter,sans-serif" font-weight="600" font-size="12.5" fill="${sk>.5?'#6B2234':'#a89880'}">${sk>.5?'Aapka ulta dabba?':'Message likho...'}</text>`;
  ph+=`<g transform="translate(${f$(88+sk*4)},218)"><circle r="24" fill="${sk>.5?'#e07a2a':'#c9b48a'}"/><path d="M-10,-9 L12,0 L-10,9 L-6,0Z" fill="#fff"/></g>`;
  if(sk>0.4){for(let i=0;i<4;i++){const p=(t*0.55+i*.25)%1;ph+=`<g transform="translate(${f$(-70+i*46+Math.sin(p*6+i)*10)},${f$(180-p*120)}) scale(${f$(0.5+0.4*Math.sin(p*Math.PI))})" opacity="${f$((1-p)*.8)}"><path d="M0,10 C-14,-2 -11,-15 0,-9 C11,-15 14,-2 0,10Z" fill="${i%2?'#e0553a':'#e08a2a'}"/></g>`;}}
  ph+=`</g>`;
  let hs='';
  for(let i=0;i<5;i++){
    const hx=96+i*105, hy=998;
    const on=ease(clamp((t-(0.5+i*0.42))/.3,0,1));
    hs+=`<g transform="translate(${hx},${hy})"><ellipse cx="2" cy="4" rx="34" ry="7" fill="#120a04" opacity=".45"/>`;
    hs+=`<path d="M-30,-42 L-30,-8 L30,-8 L30,-42 L38,-42 L0,-74 L-38,-42Z" fill="${on>0?'#e8c48a':'#8a6a4a'}" stroke="#4a2f16" stroke-width="2.4"/>`;
    hs+=`<rect x="-11" y="-32" width="22" height="24" fill="${on>0?'#9a5a2a':'#5a4630'}"/><rect x="8" y="-58" width="14" height="13" fill="${on>0?'#ffd76a':'#6a5a44'}"/>`;
    hs+=`<g transform="translate(24,-8) scale(.3)">${p5tinU(i%2?'#2f6a5a':'#2f5f96')}</g>`;
    if(on>0)hs+=`<g transform="translate(34,-66) scale(${f$((0.6+0.4*on)*(1+0.25*Math.sin(on*Math.PI))) })"><circle r="15" fill="#2f8a4a" stroke="#f6ffe8" stroke-width="2.6"/><path d="M-7,0 L-1,6 L8,-6" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    hs+=`</g>`;
  }
  let fx=p5dust(24,t,40,580,240,760,'#ffe9b8',99,1);
  let g=`<g transform="translate(306,590) scale(${f$(push)}) translate(-306,-590)">${bg}${hs}${ph}</g>${fx}`;
  g+=`<rect width="720" height="1280" fill="#ffb86a" opacity=".06" style="mix-blend-mode:screen"/>`;
  return `${P5.defs(D)}<rect width="720" height="1280" fill="#24140a"/>${g}`+p5finish();
};

/* =====================================================================================
   p5_end : "Main hu MunafaBhaiJi. Dhandhe ki baat, kahani ke saath!" premium end card (inside safe area)
   ===================================================================================== */
EXTRA.p5_end=function(s,t){
  const D=p5rad('p5e_bg',[[0,'#fff8e4'],[.55,'#f6e8cc'],[1,'#e6d0a6']],'50%','46%','72%');
  const k=ease(clamp(t/.5,0,1)), pop=1+0.06*Math.sin(clamp(t/.6,0,1)*Math.PI);
  let g=`<rect width="720" height="1280" fill="url(#p5e_bg)"/>`;
  g+=p5blot(16,-20,740,150,1030,'#c9a25a',.2,110,111)+p5blot(10,-20,740,150,1030,'#fff6e0',.3,90,112);
  g+=`<g opacity="${f$(.55*k)}">`+p5tally(30,398,10,-3,'#8a6a3a',{sw:4,op:.5})+p5chalkTxt(28,442,'300 ghar',30,-3,{c:'#8a6a3a',o:.6})+p5tally(470,392,10,2,'#8a6a3a',{sw:4,op:.5})+p5chalkTxt(470,438,'32 ulte',30,2,{c:'#8a6a3a',o:.6})+`</g>`;
  g+=`<g transform="translate(306,420) scale(${f$(k*pop)})" opacity="${f$(k)}">`;
  g+=`<circle cx="0" cy="8" r="122" fill="#2B1D14" opacity=".2"/>`;
  g+=`<circle r="122" fill="#fff6e0" stroke="#6B2234" stroke-width="6"/>`;
  g+=`<clipPath id="p5e_lg"><circle r="110"/></clipPath><image href="../kit3d/public/brand/logo.png" x="-110" y="-110" width="220" height="220" clip-path="url(#p5e_lg)"/>`;
  g+=`</g>`;
  const k2=ease(clamp((t-.25)/.45,0,1));
  g+=`<g transform="translate(306,632) scale(${f$(0.9+0.1*k2)})" opacity="${f$(k2)}"><text x="0" y="0" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="64" fill="#6B2234">MunafaBhaiJi</text></g>`;
  const k3=ease(clamp((t-.45)/.45,0,1));
  g+=`<g transform="translate(306,672)" opacity="${f$(k3)}"><line x1="-130" y1="0" x2="130" y2="0" stroke="#6B2234" stroke-width="3" opacity=".5"/><circle cx="0" cy="0" r="5" fill="#c9983c"/>`;
  g+=`<text x="0" y="34" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="24" fill="#3a2a1a">Dhandhe ki baat, kahani ke saath!</text></g>`;
  g+=p5dust(16,t,40,580,200,740,'#ffd27a',113,.8);
  return `${P5.defs(D)}${g}`+p5finish();
};

/* =====================================================================================
   p5_subah v2 : "Agli subah 32 dabbe ulte mile." full-bleed dawn lane, normal-size ULTE dabbe at each doorstep, aunty picks one
   ===================================================================================== */
EXTRA.p5_subah=function(s,t){
  const dur=s.dur,e=ease(clamp(t/dur,0,1));
  const push=1.02+0.05*e, pan=-5*e;
  const D=p5lin('p5s2_sky',[[0,'#101a40'],[.32,'#353a78'],[.55,'#a85a80'],[.76,'#f08a56'],[1,'#ffd48a']],0,0,0,1)
   +p5rad('p5s2_sun',[[0,'#fff8d8',1],[.22,'#ffd27a',.85],[.55,'#ff9a5a',.32],[1,'#ff9a5a',0]],'50%','50%','50%')
   +p5lin('p5s2_road',[[0,'#c89478'],[.14,'#8a6f78'],[.5,'#4a3c56'],[1,'#1c1730']],0,0,0,1)
   +p5lin('p5s2_sh',[[0,'#140e28',.12],[.55,'#140e28',.32],[1,'#ffb86a',.18]],0,0,0,1)
   +p5lin('p5s2_wing',[[0,'#fff2c4',.75],[.6,'#ffb45a',.38],[1,'#a83a1a',.45]],0,0,0,1)
   +P5_STEEL
   +p5lin('p5s2_mist',[[0,'#ffe6c8',0],[.5,'#ffe6c8',.6],[1,'#ffe6c8',0]],0,0,1,0)
   +p5lin('p5s2_sar',[[0,'#4a8a8a'],[.5,'#2f6a70'],[1,'#1c444c']],0,0,.3,1)
   +p5rad('p5s2_lamp',[[0,'#fff0b8',.85],[.5,'#ffd27a',.3],[1,'#ffd27a',0]],'50%','50%','50%');
  let g=`<rect width="720" height="1280" fill="#101a40"/>`;
  const sunY=352-10*e;
  let sky=`<rect x="-30" y="0" width="780" height="860" fill="url(#p5s2_sky)"/>`;
  seed(55);for(let i=0;i<40;i++){const x=rnd()*720,y=20+rnd()*280,r=.5+rnd()*1.2;sky+=`<circle cx="${f$(x)}" cy="${f$(y)}" r="${f$(r)}" fill="#fff" opacity="${f$((.18+.42*rnd())*(1-y/380))}"/>`;}
  sky+=`<circle cx="512" cy="${f$(sunY)}" r="270" fill="url(#p5s2_sun)" opacity=".92"/><circle cx="512" cy="${f$(sunY)}" r="48" fill="#fff0b8"/><circle cx="512" cy="${f$(sunY)}" r="40" fill="#ffcf7a"/>`;
  sky+=`<g opacity=".6"><ellipse cx="150" cy="290" rx="130" ry="11" fill="#ffb08a"/><ellipse cx="420" cy="248" rx="110" ry="9" fill="#ffc09a"/><ellipse cx="270" cy="360" rx="160" ry="12" fill="#ff9a7a" opacity=".7"/><ellipse cx="80" cy="430" rx="120" ry="9" fill="#ffd09a" opacity=".6"/><ellipse cx="600" cy="452" rx="100" ry="8" fill="#ffe0b0" opacity=".6"/></g>`;
  let wires=`<g stroke="#241a30" fill="none" stroke-width="2.2" opacity=".8"><path d="M-10,438 Q360,486 730,420"/><path d="M-10,466 Q360,514 730,448"/></g>`;
  wires+=`<g fill="#2a1e2e"><rect x="40" y="150" width="8" height="600"/><rect x="16" y="166" width="56" height="6"/><rect x="22" y="190" width="44" height="5"/><rect x="690" y="190" width="7" height="540"/><rect x="668" y="205" width="50" height="6"/></g>`;
  for(let i=0;i<3;i++){const bx=210+i*26,by=462+i*1.5+(i===1?3:0);wires+=`<path d="M${bx-8},${by} q4,-9 8,-2 q4,-7 8,2" fill="#241a30"/><circle cx="${bx+8}" cy="${by-6}" r="4" fill="#241a30"/><path d="M${bx+11},${by-6} l6,1 l-6,2z" fill="#241a30"/>`;}
  for(let i=0;i<5;i++){const bx=80+i*42+((t*30+i*13)%140)-50,by=270-i*14+((i%2)*16),fl=Math.sin(t*6+i*1.2)*.5+.5;wires+=`<path d="M${f$(bx-9)},${f$(by-fl*5)} Q${f$(bx-4)},${f$(by+2)} ${f$(bx)},${f$(by)} Q${f$(bx+4)},${f$(by+2)} ${f$(bx+9)},${f$(by-fl*5)}" stroke="#2a1e2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;}
  let lane=`<rect x="-40" y="742" width="800" height="540" fill="url(#p5s2_road)"/><rect x="-40" y="742" width="800" height="5" fill="#ffcf8a" opacity=".5"/><path d="M0,742 L720,742 L720,782 L0,782Z" fill="#ffb46a" opacity=".2"/>`;
  seed(9);for(let i=0;i<40;i++){const x=rnd()*720,y=790+rnd()*300;lane+=`<ellipse cx="${f$(x)}" cy="${f$(y)}" rx="${f$(10+rnd()*18)}" ry="${f$(3+rnd()*4)}" fill="#1a1428" opacity="${f$((.1+.18*rnd()))}"/>`;}
  for(let i=0;i<10;i++)lane+=`<path d="M${-20+i*68},${f$(760+i*4)} L${f$(-160+i*92)},${f$(1120)}" stroke="#ffd08a" stroke-width="${f$(2+i*.25)}" opacity=".15"/>`;
  const gy=742; let hs='';
  hs+=p5house2(-6,gy,208,300,{wall:'#8a5a52',roof:'#33203a',doorC:'#7a3a2a',awn:'#c8402e',win:'#ffd27a',sd:3,t,ph:0});
  hs+=p5house2(206,gy,196,272,{wall:'#96605a',roof:'#3a2438',doorC:'#4a5a6a',awn:'#2f6a5a',win:'#ffc46a',sd:5,t,ph:1.2});
  hs+=p5house2(400,gy,182,246,{wall:'#7a5262',roof:'#2e1e34',doorC:'#6a3a2a',awn:'#b06a2a',win:'#ffd890',sd:7,t,ph:2.1});
  hs+=`<g opacity=".72">${p5house2(606,gy,190,236,{wall:'#6a4c5a',roof:'#2a1c30',doorC:'#5a3a2a',awn:'#8a4a2a',win:'#ffd27a',sd:9,t,ph:2.8})}</g>`;
  for(const bx of [206,400,596]){const sw=Math.sin(t*1.4+bx)*2.4;hs+=`<g transform="translate(${bx},${gy})"><ellipse cx="0" cy="2" rx="15" ry="5" fill="#1a1428" opacity=".45"/><path d="M-9,0 L9,0 L7,-16 L-7,-16Z" fill="#7a3a2a"/><path d="M0,-16 C-2,-34 0,-48 4,-60" stroke="#3a2a1c" stroke-width="4" fill="none"/><g transform="rotate(${f$(sw)} 4 -56)"><ellipse cx="-12" cy="-64" rx="16" ry="6" fill="#3a5a44" transform="rotate(-28 -12 -64)"/><ellipse cx="18" cy="-66" rx="16" ry="6" fill="#476a50" transform="rotate(24 18 -66)"/><ellipse cx="4" cy="-74" rx="13" ry="6" fill="#4f7658"/></g></g>`;}
  let tins='';
  const spots=[{x:98,y:gy+16,s:.8,band:'#2f5f96',dt:.08},{x:304,y:gy+15,s:.72,band:'#2f6a5a',dt:.3},{x:491,y:gy+14,s:.64,band:'#2f5f96',dt:.5}];
  spots.forEach((sp,i)=>{
    const k=ease(clamp((t-sp.dt)/.36,0,1)); if(k<=0)return;
    const bob=Math.sin(t*1.8+i*1.4)*.8;
    tins+=`<ellipse cx="${sp.x+2}" cy="${sp.y+2}" rx="${f$(30*sp.s)}" ry="${f$(7*sp.s)}" fill="#140c1e" opacity="${f$(.55*k)}"/>`;
    tins+=`<g transform="translate(${sp.x},${f$(sp.y+bob)}) scale(${f$(sp.s*(.84+.16*k))})" opacity="${f$(clamp(k*2.4,0,1))}">${p5tinU(sp.band,{dent:i%2===0})}</g>`;
    const fl=Math.sin(t*2+i*1.6)*2.4;
    tins+=`<g transform="translate(${f$(sp.x-34*sp.s)},${f$(sp.y+2)}) rotate(${f$(-8+fl)}) scale(${f$(sp.s*.9)})"><rect x="-20" y="-11" width="40" height="24" rx="3" fill="#f6ecd2" stroke="#b89a5a" stroke-width="1.4"/><path d="M-12,-3 h24 M-12,4 h18" stroke="#5a4a34" stroke-width="1.8" opacity=".7" stroke-linecap="round"/><ellipse cx="2" cy="-9" rx="12" ry="5" fill="#6a6a78"/><ellipse cx="0" cy="-11" rx="9" ry="4" fill="#8a8a98"/></g>`;
    const gl=(t*.85+i*.33)%1;
    if(gl<.3){const a=1-gl/.3;tins+=`<g transform="translate(${f$(sp.x+10*sp.s)},${f$(sp.y-74*sp.s)}) scale(${f$((0.5+a*.55)*sp.s)})" opacity="${f$(a)}"><path d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5Z" fill="#fff6d8"/></g>`;}
  });
  const bend=12+3.5*Math.sin(t*2.2);
  let aunty=`<g transform="translate(64,${gy+18})"><ellipse cx="4" cy="3" rx="32" ry="8" fill="#140c1e" opacity=".5"/><g transform="rotate(${f$(bend)})">`+
    `<path d="M-20,0 L-16,-56 Q-12,-84 0,-92 Q14,-88 18,-56 L20,0Z" fill="url(#p5s2_sar)"/>`+
    `<path d="M12,-86 Q32,-52 26,-4 L12,-4 Q16,-50 0,-80Z" fill="#c8463a"/>`+
    `<path d="M-14,-60 Q-28,-36 -28,-8 L-16,-6 Q-16,-34 -4,-54Z" fill="#2a5a62"/>`+
    `<path d="M16,-66 Q36,-44 40,-14" stroke="#2f6a70" stroke-width="10" fill="none" stroke-linecap="round"/>`+
    `<circle cx="41" cy="-11" r="6" fill="#c48a5c"/>`+
    `<circle cx="1" cy="-103" r="15" fill="#d39a6a"/>`+
    `<path d="M-14,-104 Q0,-124 16,-106 Q14,-118 2,-120 Q-10,-118 -14,-104Z" fill="#c9c6c0"/>`+
    `<path d="M-10,-98 Q0,-112 12,-100 L8,-90 Q0,-100 -8,-92Z" fill="#c8463a"/>`+
    `<circle cx="-4" cy="-101" r="2" fill="#2a1a12"/><circle cx="4" cy="-101" r="2" fill="#2a1a12"/>`+
    `</g></g>`;
  let mist='';
  for(let i=0;i<4;i++){const y=728+i*22,mx=((t*18*(i%2?-1:1)+i*180)%900+900)%900-100;mist+=`<rect x="${f$(mx)}" y="${y}" width="420" height="${f$(18+i*6)}" fill="url(#p5s2_mist)" opacity="${f$(.32-i*.05)}" filter="url(#b6)"/>`;}
  g+=`<g transform="translate(360,640) scale(${f$(push)}) translate(${f$(pan-360)},-640)">`;
  g+=`<g transform="translate(${f$(pan*.3)},0)">${sky}</g><g transform="translate(${f$(pan*.55)},0)">${wires}</g><g transform="translate(${f$(pan*.8)},0)">${lane}${hs}${tins}${aunty}${mist}</g></g>`;
  g+=`<ellipse cx="470" cy="${f$(sunY+20)}" rx="230" ry="80" fill="url(#p5s2_lamp)" opacity=".45"/><rect width="720" height="1280" fill="#ffb05a" opacity="0.07" style="mix-blend-mode:screen"/>`;
  g+=`<rect width="720" height="330" fill="#0c0a1e" opacity=".28"/>`;
  return `${P5.defs(D)}${g}`+p5finish();
};

