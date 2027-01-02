/* kit2d/src/ov.js -- Ep02-style credits layer (logo pill, EP badge, caption pill with ONE yellow {key} word) + data-driven shot overlays.
   scene: {caps:[{n,s,e,t}] (or capsFile, inlined by render.py), endRow, badge:{ep,sub}}  shot: {ov:[{k:'chip'|'sign'|'card'|'counter'|'title'|'box', t0, x, y, ...}]}  all coords 720x1280. */
const OV=(()=>{
 const MAROON='#6B2234',INK='#2B1D14',PAPER='#f3ebdd',YEL='#F5C84B';
 const bk=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
 const pop=(t,t0,d=0.28)=>{const k=(t-t0)/d;return k<=0?0:k>=1?1:bk(k);};
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const wrap=(x,y,sc,rot,inner,op)=>`<g transform="translate(${x},${y}) rotate(${rot||0}) scale(${Math.max(0.01,sc)})" opacity="${op}">${inner}</g>`;
 function chip(o,t){const p=pop(t,o.t0);if(p<=0)return'';const size=o.size||30,w=o.text.length*size*0.6+46,h=size*1.7;
  return wrap(o.x,o.y,p,o.rot,`<rect x="${-w/2+4}" y="${-h/2+6}" width="${w}" height="${h}" rx="${h/2}" fill="#2B1D14" opacity=".25"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${o.bg||'#fff6e0'}" stroke="${MAROON}" stroke-width="4"/><text x="0" y="${size*0.36}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${o.fg||MAROON}">${esc(o.text)}</text>`,Math.min(1,p*1.5));}
 function icon(kind){
  if(kind==='job')return `<rect x="-34" y="-18" width="68" height="46" rx="8" fill="#fff6e0"/><path d="M-14,-18 v-10 h28 v10" fill="none" stroke="#fff6e0" stroke-width="7"/><rect x="-34" y="2" width="68" height="6" fill="${MAROON}" opacity=".5"/><rect x="-6" y="-2" width="12" height="14" rx="3" fill="${MAROON}"/>`;
  if(kind==='clock')return `<circle r="36" fill="#fff6e0"/><path d="M0,-24 V0 L18,10" fill="none" stroke="${MAROON}" stroke-width="7" stroke-linecap="round"/>`;
  if(kind==='chat')return `<rect x="-36" y="-26" width="72" height="46" rx="12" fill="#fff6e0"/><path d="M-12,20 l-6,18 l24,-18z" fill="#fff6e0"/><rect x="-22" y="-12" width="44" height="6" rx="3" fill="${MAROON}"/><rect x="-22" y="0" width="28" height="6" rx="3" fill="${MAROON}"/>`;
  if(kind==='step')return `<path d="M-30,24 h22 v-16 h22 v-16 h22 v-16 h-14" fill="none" stroke="#fff6e0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  return '';}
 function card(o,t){const p=pop(t,o.t0,0.4);if(p<=0)return'';const w=o.w||620,h=o.h||240;
  let inner=`<rect x="${-w/2+5}" y="${-h/2+8}" width="${w}" height="${h}" rx="28" fill="#2B1D14" opacity=".22"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="28" fill="#fff6e0" stroke="${MAROON}" stroke-width="5"/><g transform="translate(${-w/2+84},0)"><circle r="58" fill="${MAROON}"/>${icon(o.icon)}</g>`;
  let ty=-(o.lines.reduce((a,l)=>a+(l.size||34)*1.3,0))/2;for(const l of o.lines){const sz=l.size||34;ty+=sz;inner+=`<text x="${-w/2+170}" y="${ty}" font-size="${sz}" font-weight="${l.w||800}" fill="${l.fill||(l.hi?MAROON:INK)}">${esc(l.txt)}</text>`;ty+=sz*0.3;}
  return wrap(o.x,o.y,p,o.rot,inner,Math.min(1,p*1.6));}
 function counter(o,t){const p=pop(t,o.t0,0.3);if(p<=0)return'';const k=Math.min(1,Math.max(0,(t-o.t0)/(o.dur||0.9))),v=Math.round(o.from+(o.to-o.from)*(1-Math.pow(1-k,3))),size=o.size||150,w=size*3.3,h=size*1.55;
  return wrap(o.x,o.y,p,o.rot,`<rect x="${-w/2+6}" y="${-h/2+9}" width="${w}" height="${h}" rx="40" fill="#2B1D14" opacity=".25"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="40" fill="#fff6e0" stroke="${MAROON}" stroke-width="7"/><text x="0" y="${size*0.34}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${MAROON}">${esc(o.prefix||'')}${v}</text><text x="0" y="${h/2-18}" text-anchor="middle" font-size="${size*0.2}" font-weight="700" fill="${INK}">${esc(o.sub||'')}</text>`,Math.min(1,p*1.6));}
 function title(o,t){const p=pop(t,o.t0,0.4);if(p<=0)return'';const sz=o.size||64;let inner='',ty=-(o.lines.length*sz*1.2)/2;
  for(const l of o.lines){ty+=sz;inner+=`<text x="0" y="${ty}" text-anchor="middle" font-size="${sz}" font-weight="800" fill="${l.fill||(l.hi?MAROON:INK)}">${esc(l.txt||l)}</text>`;ty+=sz*0.2;}
  return wrap(o.x,o.y,p,o.rot,inner,Math.min(1,p*1.6));}
 function box(o,t){const p=pop(t,o.t0,0.35);if(p<=0)return'';const w=o.w||620,h=o.h||110,txt=(o.text||'').slice(0,Math.floor(Math.max(0,t-o.t0-0.5)*14)),cur=(Math.floor(t*2)%2===0)?'|':'';
  return wrap(o.x,o.y,p,0,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="#fff6e0" stroke="${MAROON}" stroke-width="5"/><circle cx="${-w/2+h/2}" cy="0" r="${h*0.32}" fill="${MAROON}"/><text x="${-w/2+h+8}" y="${h*0.13}" font-size="${h*0.34}" font-weight="700" fill="${txt?INK:'#9a8a78'}">${esc(txt||o.ph||'')}${cur}</text>`,Math.min(1,p*1.6));}
 const aw=t=>{let L=t.split('\n');if(L.length===1){const pl=t.replace(/[{}]/g,'');if(pl.length>22){const w=t.split(' ');let best=1,bd=1e9;for(let k=1;k<w.length;k++){const a=w.slice(0,k).join(' ').replace(/[{}]/g,'').length,b=w.slice(k).join(' ').replace(/[{}]/g,'').length;if(Math.abs(a-b)<bd){bd=Math.abs(a-b);best=k;}}L=[w.slice(0,best).join(' '),w.slice(best).join(' ')];}}return L;};
 const K={chip,card,counter,title,box};
 function shotOv(s,t){return (s.ov||[]).map(o=>(K[o.k]||(()=>''))(o,t)).join('');}
 function credits(i,fps,sc){const t=i/fps,caps=sc.caps||[],ex=(sc.edgeW||26)+18;let o='';const endT=sc.endRow?caps[sc.endRow-1].s:1e9;
  if(t<endT-0.1)o+=`<g transform="translate(${ex},139)"><rect width="236" height="55" rx="27.5" fill="${PAPER}" opacity=".88"/><clipPath id="lgc"><circle cx="29" cy="27.5" r="25"/></clipPath><image href="../kit3d/public/brand/logo.png" x="4" y="2.5" width="50" height="50" clip-path="url(#lgc)"/><text x="66" y="36" font-family="Lora,serif" font-weight="700" font-size="22.7" fill="${MAROON}">MunafaBhaiJi</text></g>`;
  if(sc.endCard&&t>=endT){const f=i-Math.round(endT*fps),sp=bk(Math.min(1,f/9)),fa=Math.min(1,f/6);
   o+=`<rect width="720" height="1280" fill="#ecdfc4" opacity="${0.94*fa}"/><g transform="translate(360,480) scale(${Math.max(0.01,sp)})" opacity="${fa}"><circle r="262" fill="#2B1D14" opacity=".18" cx="6" cy="10"/><circle r="258" fill="#fff6e0" stroke="${MAROON}" stroke-width="6"/><clipPath id="elg"><circle r="248"/></clipPath><image href="../kit3d/public/brand/logo.png" x="-248" y="-248" width="496" height="496" clip-path="url(#elg)"/></g>`;}
  const b=sc.badge;if(b){const bw=b.ep.length*14.5+44,sw=b.sub.length*9.6+30;
   o+=`<g transform="translate(${ex},203)"><rect width="${bw}" height="36" rx="18" fill="${MAROON}"/><text x="${bw/2}" y="24.5" text-anchor="middle" font-size="17.3" font-weight="800" letter-spacing="2.1" fill="#fff">${esc(b.ep)}</text><rect y="41" width="${sw}" height="30" rx="14" fill="${PAPER}" opacity=".88"/><text x="${sw/2}" y="62" text-anchor="middle" font-size="15.3" font-weight="600" fill="${INK}">${esc(b.sub)}</text></g>`;}
  for(const c of caps){const f0=Math.round(c.s*fps),len=Math.max(4,Math.round((c.e+0.03)*fps)-f0);if(i<f0||i>=f0+len)continue;
   const f=i-f0,sp=Math.min(1.05,bk(Math.min(1,f/7))),out=Math.min(1,Math.max(0,(f0+len-i)/2)),lines=aw(c.t),h=lines.length*41+30;let mx=0;lines.forEach(l=>mx=Math.max(mx,l.replace(/[{}]/g,'').length));const w=mx*20.6+60;let tx='';
   let wi=0;const nw=c.t.replace(/[{}]/g,'').split(/\s+/).length,step=Math.min(.22,(c.e-c.s)*.6/nw)*fps;
   const vis=()=>sc.wordPop?Math.min(1,Math.max(0,(f-step*wi++)/3)):1;
   lines.forEach((l,k)=>{const parts=l.split(/(\{[^}]+\})/).filter(Boolean).map(p=>{const y=p.startsWith('{'),col=y?YEL:'#fff',tx0=y?p.slice(1,-1):p;return sc.wordPop?tx0.split(/(\s+)/).filter(Boolean).map(w=>/^\s+$/.test(w)?w:`<tspan fill="${col}" fill-opacity="${vis()}">${esc(w)}</tspan>`).join(''):`<tspan fill="${col}">${esc(tx0)}</tspan>`;}).join('');tx+=`<text x="0" y="${-h/2+31+k*41}" text-anchor="middle" font-size="34.7" font-weight="800" xml:space="preserve">${parts}</text>`;});
   o+=`<g transform="translate(${sc.capX||307},${sc.capY||813}) scale(${(0.9+0.1*sp)*(sc.capScale||1)})" opacity="${Math.min(1,sp*1.6)*out}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="19" fill="rgba(43,29,20,0.93)"/>${tx}</g>`;}
  return o;}
 return{shotOv,credits};
})();
window.OV=OV;
