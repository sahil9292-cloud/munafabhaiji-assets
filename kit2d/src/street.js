/* kit2d/src/street.js -- INDEX
   STREET  {L,R shop lists, pal}   streetSetup(opts)  (opts.time 'dusk'|'day'|'night', opts.shopsL/shopsR [[name,wall,awning],..])
   world(t,opts)   whole perspective street (sky, road, facades, bunting, lamps, wires, people, cart, autos, dog)
   props: person(X,Z,t,{type:man|woman|kid|uncle|vendor,...}) dog() cart() auto()   (add new props here)
   facade(side,k,Zs) one building segment (shop + 3 floors)   lampPost() bunting() wires()
*/
const F=1040,HZ=440;
const STREET={L:null,R:null,pal:null};
const STREET_PALS={
  dusk:{sky:'skyDusk',road:'roadDusk',haze:'#d9a090',tint:'#000000',tintK:0,sun:true,stars:false,litK:0.66,glass:'#3c4468',shopLit:'.55',lampGlow:'.75'},
  day:{sky:'skyDay',road:'roadDay',haze:'#c9d9e2',tint:'#000000',tintK:0,sun:false,stars:false,litK:0.05,glass:'#8fb4cc',shopLit:'.35',lampGlow:'0'},
  night:{sky:'skyNight',road:'roadNight',haze:'#2a3060',tint:'#101838',tintK:0.5,sun:false,stars:true,litK:0.9,glass:'#2a3050',shopLit:'.8',lampGlow:'.95'}
};
function streetSetup(opts){
  const pal=STREET_PALS[opts.time||'dusk'];STREET.pal=pal;
  const SET=STREET_SETS[opts.set]||{};STREET.L=opts.shopsL||SET.L||L_SHOPS;STREET.R=opts.shopsR||SET.R||R_SHOPS;
  PAL.haze=pal.haze;PAL.tint=pal.tint;PAL.tintK=pal.tintK;PAL.hazeK=0.72;PAL.hazeNear=5;PAL.hazeFar=48;
  CAM.F=F;CAM.HZ=HZ;CAM.CAMH=1.4;CAM.CX=360;
}
const SEG=6.5;
const L_SHOPS=[['CHAI','#e5b65e','#c8402e'],['KIRANA','#9ccaa8','#2f7a5a'],['MEDICAL','#ecc8c6','#c3405c'],['SWEETS','#f6bd82','#e0702a'],['SALON','#b9bbe0','#4a4d9a'],['PAN','#d6c28f','#6d8f3a'],['DHABA','#e8a58a','#9a3a2a']];
const R_SHOPS=[['STORE','#c9b6d8','#6a4a9a'],['CHAI','#e5b65e','#c8402e'],['BAKERY','#f3d6a8','#b5652f'],['MOBILE','#a8cfe0','#2a6a8f'],['FRUIT','#c5dd9a','#4a8a2f'],['TAILOR','#e6bcbc','#a03a4a'],['TEA','#e5b65e','#c8402e']];
function facade(side,k,Zs){
  const X=side*4.0; const z0=Zs, z1=Zs+SEG;
  if(z1<1.3||z0>46) return '';
  const SL=(side<0?STREET.L:STREET.R);const S=SL[((k%SL.length)+SL.length)%SL.length];
  const [nm,wall,aw]=S; let o='';
  // full wall
  o+=wq(X,z0,z1+0.02,0,13,wall);
  // base dado
  o+=wq(X,z0,z1+0.02,0,0.6,mix(wall,'#5a3b2a',0.45));
  // vertical edge between buildings (shadow)
  o+=wq(X,z1-0.06,z1+0.02,0,13,'#3a2a30');
  // shop opening
  const oz0=z0+0.7, oz1=z1-0.7;
  o+=wq(X,oz0,oz1,0.1,2.75,'#33231f');
  o+=wq(X,oz0,oz1,0.1,2.75,'#ffcf74',`opacity="${STREET.pal.shopLit}"`);
  // shelves + goods
  seed((k+5)*13+(side<0?1:2));
  for(const sy of [0.9,1.7]){ o+=wq(X,oz0+0.1,oz1-0.1,sy,sy+0.07,'#7a4a2a'); for(let g=oz0+0.25;g<oz1-0.3;g+=0.42){ const h=0.25+rnd()*0.3; o+=wq(X,g,g+0.3,sy+0.07,sy+0.07+h,['#d8503a','#e5a73a','#6aa56b','#c97d3a','#b8483a','#5a8fc0'][Math.floor(rnd()*6)]); } }
  // counter in front
  o+=quad(proj(X,0.1,oz0),proj(X,0.1,oz1),proj(X+side*-0.0+(-side)*0.0,0.1,oz1),proj(X,0.1,oz0),'#000','opacity="0"');
  // sign board
  o+=wq(X,z0+0.25,z1-0.25,3.15,4.05,'#3a2824');
  o+=wq(X,z0+0.32,z1-0.32,3.22,3.98,mix('#3a2824','#ffd978',0.12));
  o+=wtext(X,z0+0.3,z1-0.3,3.35,0.62,nm,'#ffd978',side);
  // awning (slanted striped)
  const nStr=8; for(let s=0;s<nStr;s++){ const za=oz0-0.3+(oz1-oz0+0.6)*s/nStr, zb=oz0-0.3+(oz1-oz0+0.6)*(s+1)/nStr; if(zb<1.3) continue; const Zm=(za+zb)/2; const col=s%2?'#faf0e0':aw;
    o+=quad(proj(X,3.1,Math.max(za,1.3)),proj(X,3.1,zb),proj(X-side*0.95,2.55,zb),proj(X-side*0.95,2.55,Math.max(za,1.3)),hz(col,Zm)); }
  // awning front lip
  o+=quad(proj(X-side*0.95,2.55,Math.max(oz0-0.3,1.3)),proj(X-side*0.95,2.55,oz1+0.3),proj(X-side*0.95,2.33,oz1+0.3),proj(X-side*0.95,2.33,Math.max(oz0-0.3,1.3)),hz(mix(aw,'#000',0.2),(oz0+oz1)/2));
  // upper floors windows
  for(const [ya,yb] of [[4.9,6.5],[7.6,9.2],[10.3,11.9]]){
    for(let w=0;w<2;w++){ const wa=z0+0.6+w*3.0, wb=wa+1.9; if(wb<1.3) continue;
      const lit=((k+w+Math.floor(ya))%100)/100<STREET.pal.litK;
      o+=wq(X,wa-0.12,wb+0.12,ya-0.1,yb+0.1,mix(wall,'#4a2f26',0.55));
      o+=wq(X,wa,wb,ya,yb,lit?'#ffd58a':STREET.pal.glass);
      o+=wq(X,(wa+wb)/2-0.04,(wa+wb)/2+0.04,ya,yb,mix(wall,'#4a2f26',0.55));
      o+=wq(X,wa,wb,(ya+yb)/2-0.04,(ya+yb)/2+0.04,mix(wall,'#4a2f26',0.55));
      // balcony rail
      o+=wq(X,wa-0.2,wb+0.2,ya-0.55,ya-0.5,'#2c2328'); o+=wq(X,wa-0.2,wb+0.2,ya-0.1,ya-0.0,'#4a3a3c');
    } }
  // AC unit / water tank / pipe
  o+=wq(X,z0+4.9,z0+5.6,5.2,5.8,'#d9d5cf'); o+=wq(X,z0+4.9,z0+5.6,5.1,5.2,'#8a8480');
  o+=wq(X,z0+2.65,z0+2.78,0.6,11,mix(wall,'#3a2a30',0.35));
  // laundry on some
  if(k%3===0){ for(let c=0;c<4;c++) o+=wq(X,z0+1.0+c*0.45,z0+1.35+c*0.45,7.0,7.9,['#d8503a','#f4efe0','#5a8fc0','#e5a73a'][c]); o+=wq(X,z0+0.8,z0+3.0,7.95,7.99,'#222'); }
  for(const ya of [4.9,7.6]) for(let w=0;w<2;w++){ const wa=z0+0.6+w*3.0; if(wa+1.9<1.3) continue; for(let p=0;p<3;p++) o+=wq(X,wa+0.1+p*0.55,wa+0.5+p*0.55,ya-0.47,ya-0.1,['#4a8a3a','#3f7a35','#5a9a42'][p]); }
  { const zz=z0+1.4; if(zz>7.5){ const col=['#c8402e','#2a6a8f','#e0702a'][((k%3)+3)%3]; o+=quad(proj(X,3.4,zz),proj(X-side*0.9,3.4,zz),proj(X-side*0.9,4.5,zz),proj(X,4.5,zz),hz(col,zz)); o+=quad(proj(X-side*0.9,3.4,zz),proj(X-side*0.95,3.4,zz),proj(X-side*0.95,4.5,zz),proj(X-side*0.9,4.5,zz),hz(mix(col,'#000',0.35),zz)); } }
  return o;
}
function lampPost(side,Zw){
  const Z=Zw; if(Z<1.3||Z>46) return '';
  const X=side*3.3; const base=proj(X,0,Z), top=proj(X,5.2,Z); const w=Math.max(1.5,0.12*F/Z);
  const armEnd=proj(X-side*0.9,5.4,Z); const bulb=proj(X-side*0.85,5.3,Z);
  const r=0.35*F/Z;
  let o=`<line x1="${base[0]}" y1="${base[1]}" x2="${top[0]}" y2="${top[1]}" stroke="${hz('#33292e',Z)}" stroke-width="${w}"/>`;
  o+=`<line x1="${top[0]}" y1="${top[1]}" x2="${armEnd[0]}" y2="${armEnd[1]}" stroke="${hz('#33292e',Z)}" stroke-width="${w*0.8}"/>`;
  o+=`<circle cx="${bulb[0]}" cy="${bulb[1]}" r="${r*4}" fill="url(#glow)" opacity="${STREET.pal.lampGlow}"/><ellipse cx="${bulb[0]}" cy="${bulb[1]}" rx="${r}" ry="${r*0.6}" fill="#fff2b8"/>`;
  return o;
}
function bunting(Z){
  if(Z<1.6||Z>40) return ''; let o=''; const n=14;
  const pts=[]; for(let i=0;i<=n;i++){ const u=i/n; const X=-3.9+7.8*u; const Y=6.3-1.0*Math.sin(u*Math.PI); pts.push(proj(X,Y,Z)); }
  o+=`<path d="M${pts.map(PT).join(' L')}" stroke="${hz('#2a2227',Z)}" stroke-width="${Math.max(1,0.03*F/Z)}" fill="none"/>`;
  for(let i=0;i<n;i++){ const a=pts[i], b=pts[i+1]; const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2; const h=0.45*F/Z; const col=['#d8503a','#f2c14e','#4a9a6a','#e8e0cc','#d86aa0'][i%5];
    o+=`<path d="M${PT(a)} L${PT(b)} L${mx},${my+h}Z" fill="${hz(col,Z)}"/>`; }
  return o;
}
function wires(D){ // overhead cables from left to right poles converging
  let o=''; for(const [X,Y] of [[-3.3,5.3],[3.3,5.3],[-3.5,5.0],[3.5,5.0]]){ const a=proj(X,Y,1.4), b=proj(X,Y,46); o+=`<path d="M${PT(a)} Q${PT([(a[0]+b[0])/2,(a[1]+b[1])/2+14])} ${PT(b)}" stroke="#2a2227" stroke-width="2" fill="none" opacity=".75"/>`; }
  return o;
}
const SKT=['#b9835a','#a8734c','#c99068','#946540'];
function person(X,Z,t,o){
  if(Z<2.2||Z>44) return ''; const s=F/Z; const base=proj(X,0,Z); const bx=base[0], by=base[1];
  const kid=o.type==='kid', woman=o.type==='woman', uncle=o.type==='uncle', vend=o.type==='vendor';
  const H=kid?1.15:(woman?1.58:1.7); const skin=SKT[Math.floor(Z*3.7)%4]; const sk=hz(skin,Z);
  const still=o.still, w=t*(kid?9:6.5)+X*5, sw=still?0:Math.sin(w)*0.2*s*(kid?0.7:1);
  const col=hz(o.col,Z), col2=hz(o.col2||'#2d3150',Z), pant=hz(o.pants||'#2d3150',Z);
  const bob=still?0:Math.abs(Math.sin(w))*0.012*s;
  let g=`<ellipse cx="${bx}" cy="${by}" rx="${0.36*s}" ry="${0.06*s}" fill="#241630" opacity=".3"/>`;
  const hipY=by-H*0.53*s-bob, shY=by-H*0.83*s-bob, headY=by-H*0.93*s-bob, hr=(kid?0.125:0.105)*s;
  // legs / dress
  if(woman){ g+=`<path d="M${bx-0.21*s},${shY+0.05*s} L${bx-0.3*s+sw*0.2},${by-0.06*s} L${bx+0.3*s+sw*0.2},${by-0.06*s} L${bx+0.21*s},${shY+0.05*s}Z" fill="${col}"/><path d="M${bx-0.08*s},${shY+0.05*s} L${bx-0.16*s},${by-0.06*s} L${bx-0.05*s},${by-0.06*s}Z" fill="${hz(o.col2||'#f2c14e',Z)}" opacity=".7"/>`; g+=`<ellipse cx="${bx-0.1*s+sw*0.3}" cy="${by-0.02*s}" rx="${0.06*s}" ry="${0.03*s}" fill="${sk}"/><ellipse cx="${bx+0.1*s-sw*0.3}" cy="${by-0.02*s}" rx="${0.06*s}" ry="${0.03*s}" fill="${sk}"/>`; }
  else { const lw=(kid?0.1:0.125)*s; const lc=uncle?hz('#efe8d8',Z):pant;
    g+=`<line x1="${bx-0.075*s}" y1="${hipY}" x2="${bx-0.08*s+sw}" y2="${by-0.03*s}" stroke="${lc}" stroke-width="${lw}" stroke-linecap="round"/><line x1="${bx+0.075*s}" y1="${hipY}" x2="${bx+0.08*s-sw}" y2="${by-0.03*s}" stroke="${lc}" stroke-width="${lw}" stroke-linecap="round"/>`;
    g+=`<ellipse cx="${bx-0.08*s+sw}" cy="${by-0.02*s}" rx="${0.07*s}" ry="${0.035*s}" fill="${hz('#2b1d17',Z)}"/><ellipse cx="${bx+0.08*s-sw}" cy="${by-0.02*s}" rx="${0.07*s}" ry="${0.035*s}" fill="${hz('#2b1d17',Z)}"/>`; }
  // arms
  const aw=0.085*s; const asw=still?0:-sw*0.9;
  g+=`<line x1="${bx-0.23*s}" y1="${shY+0.06*s}" x2="${bx-0.27*s+asw}" y2="${hipY+0.05*s}" stroke="${woman?sk:col}" stroke-width="${aw}" stroke-linecap="round"/><line x1="${bx+0.23*s}" y1="${shY+0.06*s}" x2="${bx+0.27*s-asw}" y2="${hipY+0.05*s}" stroke="${woman?sk:col}" stroke-width="${aw}" stroke-linecap="round"/>`;
  // torso
  if(!woman){ const hem=uncle?by-0.55*s:hipY+0.1*s; g+=`<path d="M${bx-0.24*s},${shY} Q${bx},${shY-0.06*s} ${bx+0.24*s},${shY} L${bx+0.22*s},${hem} L${bx-0.22*s},${hem}Z" fill="${col}"/><path d="M${bx+0.05*s},${shY-0.02*s} L${bx+0.22*s},${hem} L${bx+0.1*s},${hem}Z" fill="#000" opacity=".1"/>`; if(vend) g+=`<path d="M${bx-0.2*s},${shY+0.1*s} L${bx+0.2*s},${shY+0.1*s} L${bx+0.22*s},${hipY+0.2*s} L${bx-0.22*s},${hipY+0.2*s}Z" fill="${hz('#f4efe0',Z)}"/>`; }
  else { g+=`<path d="M${bx-0.22*s},${shY} Q${bx},${shY-0.05*s} ${bx+0.22*s},${shY} L${bx+0.2*s},${hipY} L${bx-0.2*s},${hipY}Z" fill="${col}"/><path d="M${bx-0.22*s},${shY} L${bx+0.2*s},${hipY+0.1*s} L${bx+0.26*s},${hipY+0.1*s} L${bx-0.12*s},${shY-0.02*s}Z" fill="${hz(o.col2||'#f2c14e',Z)}"/>`; }
  if(kid){ g+=`<rect x="${bx-0.2*s}" y="${shY+0.02*s}" width="${0.4*s}" height="${0.34*s}" rx="${0.06*s}" fill="${hz('#d8503a',Z)}" opacity=".95"/><rect x="${bx-0.14*s}" y="${shY+0.1*s}" width="${0.28*s}" height="${0.1*s}" rx="${0.03*s}" fill="${hz('#f2c14e',Z)}"/>`; }
  // head
  g+=`<rect x="${bx-0.045*s}" y="${headY+hr*0.6}" width="${0.09*s}" height="${0.1*s}" fill="${hz(skin,Z)}" opacity=".9"/><circle cx="${bx}" cy="${headY}" r="${hr}" fill="${sk}"/>`;
  g+=`<circle cx="${bx-hr*0.35}" cy="${headY-hr*0.05}" r="${hr*0.09}" fill="#1c1512"/><circle cx="${bx+hr*0.35}" cy="${headY-hr*0.05}" r="${hr*0.09}" fill="#1c1512"/>`;
  if(uncle) g+=`<path d="M${bx-hr*1.0},${headY-hr*0.25} Q${bx},${headY-hr*1.7} ${bx+hr*1.0},${headY-hr*0.25}Z" fill="${hz('#f4efe0',Z)}"/>`;
  else if(woman) g+=`<path d="M${bx-hr*1.05},${headY+hr*0.1} Q${bx-hr*1.1},${headY-hr*1.25} ${bx},${headY-hr*1.2} Q${bx+hr*1.1},${headY-hr*1.25} ${bx+hr*1.05},${headY+hr*0.1} Q${bx+hr*0.6},${headY-hr*0.5} ${bx},${headY-hr*0.55} Q${bx-hr*0.6},${headY-hr*0.5} ${bx-hr*1.05},${headY+hr*0.1}Z" fill="${hz('#1c1512',Z)}"/><circle cx="${bx+hr*0.7}" cy="${headY-hr*0.9}" r="${hr*0.42}" fill="${hz('#1c1512',Z)}"/>`;
  else g+=`<path d="M${bx-hr*1.02},${headY-hr*0.05} Q${bx-hr*1.1},${headY-hr*1.2} ${bx},${headY-hr*1.15} Q${bx+hr*1.1},${headY-hr*1.2} ${bx+hr*1.02},${headY-hr*0.05} Q${bx},${headY-hr*0.6} ${bx-hr*1.02},${headY-hr*0.05}Z" fill="${hz('#1c1512',Z)}"/>`;
  return g;
}
function dog(X,Z,t){
  if(Z<3||Z>40) return ''; const s=F/Z; const b=proj(X,0,Z); const x=b[0], y=b[1]; const w=t*8; let g=`<ellipse cx="${x}" cy="${y}" rx="${0.4*s}" ry="${0.05*s}" fill="#241630" opacity=".3"/>`;
  const c=hz('#b9854a',Z), d=hz('#8a5a2a',Z);
  for(const [dx,ph] of [[-0.18,0],[-0.12,Math.PI],[0.16,Math.PI],[0.22,0]]) g+=`<line x1="${x+dx*s}" y1="${y-0.3*s}" x2="${x+dx*s+Math.sin(w+ph)*0.07*s}" y2="${y-0.02*s}" stroke="${d}" stroke-width="${0.05*s}" stroke-linecap="round"/>`;
  g+=`<ellipse cx="${x}" cy="${y-0.36*s}" rx="${0.28*s}" ry="${0.13*s}" fill="${c}"/><ellipse cx="${x+0.3*s}" cy="${y-0.5*s}" rx="${0.12*s}" ry="${0.1*s}" fill="${c}"/><ellipse cx="${x+0.42*s}" cy="${y-0.47*s}" rx="${0.07*s}" ry="${0.05*s}" fill="${d}"/><path d="M${x+0.25*s},${y-0.58*s} L${x+0.3*s},${y-0.7*s} L${x+0.34*s},${y-0.57*s}Z" fill="${d}"/><path d="M${x-0.27*s},${y-0.4*s} Q${x-0.42*s},${y-0.5*s+Math.sin(w)*0.04*s} ${x-0.4*s},${y-0.62*s}" stroke="${c}" stroke-width="${0.045*s}" fill="none" stroke-linecap="round"/>`;
  return g;
}
function cart(X,Z){
  if(Z<1.8||Z>44) return ''; const s=F/Z; const b=proj(X,0,Z); const x=b[0], y=b[1]; let o='';
  o+=`<ellipse cx="${x}" cy="${y}" rx="${0.95*s}" ry="${0.1*s}" fill="#241630" opacity=".3"/>`;
  // wheels
  for(const dx of [-0.66,0.66]){ o+=`<circle cx="${x+dx*s}" cy="${y-0.3*s}" r="${0.3*s}" fill="${hz('#2a2227',Z)}"/><circle cx="${x+dx*s}" cy="${y-0.3*s}" r="${0.2*s}" fill="${hz('#d8cfc0',Z)}"/><circle cx="${x+dx*s}" cy="${y-0.3*s}" r="${0.05*s}" fill="${hz('#2a2227',Z)}"/>`; for(let k=0;k<6;k++){ const a=k*Math.PI/3; o+=`<line x1="${x+dx*s}" y1="${y-0.3*s}" x2="${x+dx*s+Math.cos(a)*0.2*s}" y2="${y-0.3*s+Math.sin(a)*0.2*s}" stroke="${hz('#2a2227',Z)}" stroke-width="${0.012*s}"/>`; } }
  // body planks
  o+=`<rect x="${x-0.85*s}" y="${y-0.98*s}" width="${1.7*s}" height="${0.5*s}" fill="${hz('#a56d3e',Z)}"/>`;
  for(let k=1;k<4;k++) o+=`<line x1="${x-0.85*s}" y1="${y-0.98*s+k*0.125*s}" x2="${x+0.85*s}" y2="${y-0.98*s+k*0.125*s}" stroke="${hz('#7a4a28',Z)}" stroke-width="${0.01*s}"/>`;
  o+=`<rect x="${x-0.9*s}" y="${y-1.02*s}" width="${1.8*s}" height="${0.07*s}" fill="${hz('#6d4222',Z)}"/>`;
  o+=`<rect x="${x-0.45*s}" y="${y-0.9*s}" width="${0.9*s}" height="${0.28*s}" rx="${0.02*s}" fill="${hz('#f4efe0',Z)}"/><text x="${x}" y="${y-0.68*s}" text-anchor="middle" font-size="${0.2*s}" fill="${hz('#c8402e',Z)}" font-weight="800">FAL</text>`;
  // fruit heap
  seed(7); for(let i=0;i<34;i++){ const row=Math.floor(i/12); const fx=x+(((i%12)/11)-0.5)*1.5*s*(1-row*0.2), fy=y-1.05*s-row*0.12*s-rnd()*0.04*s; const c=['#e8812a','#d8503a','#f2c14e','#7aa84a'][(i+row)%4]; o+=`<circle cx="${fx}" cy="${fy}" r="${0.095*s}" fill="${hz(c,Z)}"/><circle cx="${fx-0.03*s}" cy="${fy-0.03*s}" r="${0.025*s}" fill="#fff" opacity=".35"/>`; }
  // hanging bananas + bulb + scale
  o+=`<path d="M${x+0.5*s},${y-2.05*s} Q${x+0.56*s},${y-1.75*s} ${x+0.46*s},${y-1.5*s}" stroke="${hz('#e8c24a',Z)}" stroke-width="${0.1*s}" fill="none" stroke-linecap="round"/>`;
  o+=`<line x1="${x-0.6*s}" y1="${y-2.0*s}" x2="${x-0.6*s}" y2="${y-1.7*s}" stroke="#222" stroke-width="${0.012*s}"/><circle cx="${x-0.6*s}" cy="${y-1.65*s}" r="${0.07*s}" fill="#fff2b8"/><circle cx="${x-0.6*s}" cy="${y-1.65*s}" r="${0.4*s}" fill="url(#glow)" opacity=".6"/>`;
  // umbrella
  o+=`<line x1="${x}" y1="${y-1.0*s}" x2="${x}" y2="${y-2.35*s}" stroke="${hz('#5a3b2a',Z)}" stroke-width="${0.05*s}"/>`;
  const un=8; for(let k=0;k<un;k++){ const a0=-1.35+2.7*k/un, a1=-1.35+2.7*(k+1)/un; o+=`<path d="M${x},${y-2.4*s} L${x+a0*0.9*s},${y-2.0*s} Q${x+(a0+a1)/2*0.9*s},${y-1.92*s} ${x+a1*0.9*s},${y-2.0*s}Z" fill="${hz(k%2?'#f4efe0':'#c8402e',Z)}"/>`; }
  return o;
}
function auto(X,Z){
  if(Z<3||Z>45) return ''; const s=F/Z; const b=proj(X,0,Z); const x=b[0], y=b[1]; let o='';
  const Y=hz('#f2c14e',Z), G=hz('#2f8f5a',Z), K=hz('#262226',Z);
  o+=`<ellipse cx="${x}" cy="${y}" rx="${0.85*s}" ry="${0.09*s}" fill="#241630" opacity=".32"/>`;
  // canopy roof (black) + overhang
  o+=`<path d="M${x-0.74*s},${y-1.88*s} Q${x},${y-2.08*s} ${x+0.74*s},${y-1.88*s} L${x+0.7*s},${y-1.76*s} L${x-0.7*s},${y-1.76*s}Z" fill="${K}"/>`;
  // pillars + windshield glass
  o+=`<rect x="${x-0.64*s}" y="${y-1.78*s}" width="${0.07*s}" height="${0.8*s}" fill="${K}"/><rect x="${x+0.57*s}" y="${y-1.78*s}" width="${0.07*s}" height="${0.8*s}" fill="${K}"/>`;
  o+=`<rect x="${x-0.57*s}" y="${y-1.76*s}" width="${1.14*s}" height="${0.75*s}" fill="${hz('#a9c4d4',Z)}"/><path d="M${x-0.4*s},${y-1.74*s} L${x-0.12*s},${y-1.74*s} L${x-0.34*s},${y-1.02*s} L${x-0.57*s},${y-1.02*s}Z" fill="#fff" opacity=".28"/>`;
  // driver
  o+=`<path d="M${x-0.38*s},${y-1.0*s} Q${x-0.3*s},${y-1.32*s} ${x-0.1*s},${y-1.34*s} Q${x+0.1*s},${y-1.32*s} ${x+0.14*s},${y-1.0*s}Z" fill="${hz('#9a8a5a',Z)}"/><circle cx="${x-0.12*s}" cy="${y-1.5*s}" r="${0.13*s}" fill="${hz('#a8734c',Z)}"/><path d="M${x-0.26*s},${y-1.52*s} Q${x-0.12*s},${y-1.72*s} ${x+0.02*s},${y-1.52*s}Z" fill="${hz('#1c1512',Z)}"/>`;
  o+=`<line x1="${x-0.5*s}" y1="${y-1.2*s}" x2="${x+0.5*s}" y2="${y-1.22*s}" stroke="#fff" stroke-width="${0.014*s}" opacity=".7"/>`;
  // nose / body
  o+=`<path d="M${x-0.66*s},${y-1.0*s} L${x+0.66*s},${y-1.0*s} L${x+0.62*s},${y-0.38*s} Q${x},${y-0.3*s} ${x-0.62*s},${y-0.38*s}Z" fill="${Y}"/>`;
  o+=`<path d="M${x-0.66*s},${y-0.7*s} L${x+0.66*s},${y-0.7*s} L${x+0.62*s},${y-0.38*s} Q${x},${y-0.3*s} ${x-0.62*s},${y-0.38*s}Z" fill="${G}"/>`;
  o+=`<line x1="${x}" y1="${y-1.0*s}" x2="${x}" y2="${y-0.35*s}" stroke="#000" stroke-width="${0.012*s}" opacity=".25"/>`;
  // headlight + indicators + plate + bumper
  o+=`<circle cx="${x}" cy="${y-0.86*s}" r="${0.5*s}" fill="url(#glow)" opacity=".45"/><circle cx="${x}" cy="${y-0.86*s}" r="${0.11*s}" fill="#fff2b8" stroke="${K}" stroke-width="${0.02*s}"/>`;
  for(const dx of [-0.52,0.52]) o+=`<circle cx="${x+dx*s}" cy="${y-0.86*s}" r="${0.045*s}" fill="#e8812a"/>`;
  o+=`<rect x="${x-0.19*s}" y="${y-0.56*s}" width="${0.38*s}" height="${0.12*s}" rx="${0.01*s}" fill="#f4efe0"/><text x="${x}" y="${y-0.46*s}" text-anchor="middle" font-size="${0.085*s}" fill="#222" font-weight="800">DL 1R 4287</text>`;
  o+=`<rect x="${x-0.6*s}" y="${y-0.38*s}" width="${1.2*s}" height="${0.05*s}" rx="${0.02*s}" fill="${hz('#9a9aa0',Z)}"/>`;
  // mirrors
  for(const dx of [-0.78,0.78]) o+=`<circle cx="${x+dx*s}" cy="${y-1.3*s}" r="${0.06*s}" fill="${K}"/><line x1="${x+dx*s*0.88}" y1="${y-1.2*s}" x2="${x+dx*s}" y2="${y-1.3*s}" stroke="${K}" stroke-width="${0.015*s}"/>`;
  // front wheel + fender
  o+=`<circle cx="${x}" cy="${y-0.22*s}" r="${0.22*s}" fill="${K}"/><circle cx="${x}" cy="${y-0.22*s}" r="${0.09*s}" fill="${hz('#b0b0b8',Z)}"/>`;
  o+=`<path d="M${x-0.26*s},${y-0.22*s} Q${x},${y-0.55*s} ${x+0.26*s},${y-0.22*s} L${x+0.2*s},${y-0.22*s} Q${x},${y-0.46*s} ${x-0.2*s},${y-0.22*s}Z" fill="${G}"/>`;
  return o;
}
function world(t,opts={}){
  const D=(opts.speed||1.2)*t; let o='';
  streetSetup(opts);
  // sky + sun at vanishing point
  o+=`<rect x="-900" width="2520" height="1280" fill="url(#${STREET.pal.sky})"/>`;
  if(STREET.pal.sun)o+=`<circle cx="360" cy="${HZ-30}" r="260" fill="url(#sunG)" opacity=".9"/>`;
  if(STREET.pal.stars){seed(5);for(let i=0;i<40;i++)o+=`<circle cx="${rnd()*720}" cy="${rnd()*330}" r="${0.8+rnd()*1.4}" fill="#fff" opacity="${(0.4+rnd()*0.6).toFixed(2)}"/>`;o+=`<circle cx="560" cy="150" r="34" fill="#f4efd8"/><circle cx="572" cy="142" r="30" fill="#24306a"/>`;}
  seed(3); for(let i=0;i<5;i++){ const cx=(i*260-t*6+720*2)%1100-190, cy=130+i*52; o+=`<g opacity=".45" fill="#ffe0cc"><ellipse cx="${cx}" cy="${cy}" rx="120" ry="20"/><ellipse cx="${cx+50}" cy="${cy-12}" rx="70" ry="20"/></g>`; }
  // far skyline closing the street
  seed(31); let fx=300; while(fx<430){ const w=14+rnd()*22, h=40+rnd()*110; o+=`<rect x="${fx}" y="${HZ-h+10}" width="${w}" height="${h}" fill="#a07c8c" opacity=".7"/>`; fx+=w+1; }
  // road & sidewalks
  const Zn=1.3, Zf=60;
  o+=quad(proj(-4.0,0,Zn),proj(4.0,0,Zn),proj(4.0,0,Zf),proj(-4.0,0,Zf),'#8f8398');                           // sidewalks base
  o+=quad(proj(-2.6,0,Zn),proj(2.6,0,Zn),proj(2.6,0,Zf),proj(-2.6,0,Zf),`url(#${STREET.pal.road})`);
  if(STREET.pal.sun)o+=quad(proj(-0.9,0,Zf),proj(0.9,0,Zf),proj(2.0,0,Zn),proj(-2.0,0,Zn),'#ffd9a0','opacity=".17"');
  // road wear (patches)
  seed(12); for(let i=0;i<16;i++){ const zz=((2+i*4.3+D*1.0)%60); const xx=-2.2+rnd()*4.4; o+=quad(proj(xx,0,zz),proj(xx+0.9,0,zz),proj(xx+0.9,0,zz+1.1),proj(xx,0,zz+1.1),'#4a4258','opacity=".35"'); }
  // curbs
  for(const sd of [-1,1]){ o+=quad(proj(sd*2.6,0,Zn),proj(sd*2.6,0.18,Zn),proj(sd*2.6,0.18,Zf),proj(sd*2.6,0,Zf),'#c9bfce'); o+=quad(proj(sd*2.6,0.18,Zn),proj(sd*2.85,0.18,Zn),proj(sd*2.85,0.18,Zf),proj(sd*2.6,0.18,Zf),'#aaa0b4'); }
  // sidewalk tiles lines + lane dashes
  for(let z=-3;z<60;z+=1.3){ const zz=z+((D)%1.3); if(zz<Zn) continue; for(const sd of [-1,1]){ o+=`<line x1="${proj(sd*2.85,0,zz)[0]}" y1="${proj(sd*2.85,0,zz)[1]}" x2="${proj(sd*4,0,zz)[0]}" y2="${proj(sd*4,0,zz)[1]}" stroke="#6f667b" stroke-width="${Math.max(1,0.03*F/zz)}" opacity=".5"/>`; } }
  for(let z=-6;z<60;z+=4){ const zz=z+((D)%4); const za=Math.max(zz,Zn), zb=zz+1.8; if(zb<Zn) continue; o+=quad(proj(-0.07,0,za),proj(0.07,0,za),proj(0.07,0,zb),proj(-0.07,0,zb),hz('#efe3c4',zz),'opacity=".9"'); }
  // facades far->near
  const items=[];
  for(let k=-2;k<9;k++){ const Zs=k*SEG+D; for(const side of [-1,1]) items.push([Zs+SEG/2,'f',side,k,Zs]); }
  items.sort((a,b)=>b[0]-a[0]);
  for(const it of items) o+=facade(it[2],it[3],it[4]);
  // props (sorted far->near)
  const pr=[];
  {const zc=6.2+D;const sx=proj(-3.05,0,zc)[0];if(!(zc<12&&sx<130))pr.push([zc,cart(-3.05,zc)]);}
  pr.push([17+D,auto(1.35,17+D)]);
  pr.push([30+D,auto(-1.2,30+D)]);
  for(const p of [
    {X:3.3,Z:9,type:'man',col:'#4a8fa8',mv:-1.1},{X:-3.45,Z:12,type:'woman',col:'#c8402e',col2:'#f2c14e',mv:-0.9},
    {X:3.5,Z:15,type:'kid',col:'#e8e0cc',pants:'#3a4a8a',mv:-1.2},{X:-3.2,Z:20,type:'uncle',col:'#d9cfa8',mv:0.6},
    {X:3.65,Z:8.2,type:'vendor',col:'#d8503a',still:true},{X:-3.65,Z:14.5,type:'man',col:'#6aa56b',still:true},
    {X:0.9,Z:26,type:'woman',col:'#9a6ab0',col2:'#e8e0cc',mv:-0.8},{X:-0.5,Z:34,type:'man',col:'#d8a84a',mv:0.9},
    {X:3.3,Z:23,type:'man',col:'#b8483a',mv:-0.7},{X:-3.5,Z:30,type:'kid',col:'#f4efe0',pants:'#3a4a8a',mv:-1.0}]){
    const Zp=p.Z+D+(p.mv||0)*t; const sx=proj(p.X,0,Zp)[0]; if(Zp<11&&(sx<90||sx>630))continue; pr.push([Zp,person(p.X,Zp,t,p)]); }
  pr.push([14+D-0.4*t,dog(2.0,14+D-0.4*t,t)]);
  pr.sort((a,b)=>b[0]-a[0]); for(const q of pr) o+=q[1];
  for(const zz of [3,15,27,39]) { const Z=zz+((D+3)%12)-3; o+=lampPost(-1,Z+0); o+=lampPost(1,Z+6); }
  for(const zz of [5,15,25,35]) o+=bunting(zz+(D%10)-2);
  o+=wires(D);
  return o;
}


const STREET_SETS={
 bazaar:{L:[['KAPDA','#e8b8c8','#c83a6a'],['JEWELLERS','#f2d890','#b8862a'],['SAREE','#d8b8e8','#7a3aa8'],['SHOES','#c8d8e8','#3a6a9a'],['CHUDI','#f2b8a0','#c8502e']],R:[['SWEETS','#f6bd82','#e0702a'],['SPICES','#e8c890','#a8502a'],['KAPDA','#e8b8c8','#c83a6a'],['BAGS','#c8d8b0','#5a8a3a'],['STORE','#c9b6d8','#6a4a9a']]},
 colony:{L:[['CLINIC','#d8ece8','#2f8a7a'],['SCHOOL','#f2e4a0','#c8a02a'],['PHARMA','#ecc8c6','#c3405c'],['TUITION','#c8d8f0','#3a5a9a']],R:[['KIRANA','#9ccaa8','#2f7a5a'],['GYM','#c8c8d8','#4a4a6a'],['SALON','#b9bbe0','#4a4d9a'],['PAN','#d6c28f','#6d8f3a']]},
 food:{L:[['CHAI','#e5b65e','#c8402e'],['DHABA','#e8a58a','#9a3a2a'],['MOMOS','#f0d8c0','#c8502e'],['JUICE','#c5dd9a','#4a8a2f']],R:[['SWEETS','#f6bd82','#e0702a'],['BAKERY','#f3d6a8','#b5652f'],['CHAAT','#f2c890','#c8802e'],['TEA','#e5b65e','#c8402e']]}
};

function benchSVG(X0,X1,Z){return box(X0,X1,0.42,0.47,Z-0.2,Z+0.2,'#8a5a34')+box(X0+0.05,X0+0.12,0,0.42,Z-0.15,Z-0.08,'#6a4426')+box(X1-0.12,X1-0.05,0,0.42,Z-0.15,Z-0.08,'#6a4426');}
function chaiStall(X,Z,t){
  let o='';const w=0.95,ks=CAM.F/Z;
  for(const sx of [-1,1])o+=box(X+sx*w-0.04,X+sx*w+0.04,0,2.4,Z+0.55,Z+0.63,'#5a3c24');
  const aw=(a,b,col)=>quad(proj(a,2.4,Z-0.25),proj(b,2.4,Z-0.25),proj(b,2.65,Z+0.7),proj(a,2.65,Z+0.7),hz(col,Z));
  o+=aw(X-w-0.2,X+w+0.2,'#c8402e');
  for(let k=0;k<8;k+=2){const a=X-w-0.2+(2*w+0.4)*k/8,b=X-w-0.2+(2*w+0.4)*(k+1)/8;o+=aw(a,b,'#f4efe0');}
  o+=quad(proj(X-w-0.2,2.4,Z-0.25),proj(X+w+0.2,2.4,Z-0.25),proj(X+w+0.2,2.25,Z-0.25),proj(X-w-0.2,2.25,Z-0.25),hz('#9a2f22',Z));
  const bc=proj(X,2.0,Z+0.7);o+=quad(proj(X-0.5,2.15,Z+0.7),proj(X+0.5,2.15,Z+0.7),proj(X+0.5,1.78,Z+0.7),proj(X-0.5,1.78,Z+0.7),hz('#2a2f48',Z));
  o+=`<text x="${bc[0]}" y="${bc[1]+0.11*ks}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="${0.3*ks}" fill="#f6d36a">CHAI</text>`;
  o+=box(X-w,X+w,0,0.95,Z,Z+0.6,'#a8743e');
  const k=proj(X-0.4,0.95,Z+0.3);o+=`<ellipse cx="${k[0]}" cy="${k[1]-0.16*ks}" rx="${0.17*ks}" ry="${0.19*ks}" fill="#9a9aa4"/><rect x="${k[0]-0.12*ks}" y="${k[1]-0.38*ks}" width="${0.24*ks}" height="${0.06*ks}" rx="${0.03*ks}" fill="#6a6a74"/>`;
  for(let i=0;i<6;i++){const g=proj(X+i*0.15,0.95,Z+0.12);o+=`<rect x="${g[0]-0.03*ks}" y="${g[1]-0.1*ks}" width="${0.06*ks}" height="${0.1*ks}" fill="#f2e6c8" opacity=".85"/>`;}
  for(let i=0;i<3;i++){const ph=(t*0.6+i/3)%1;o+=`<circle cx="${k[0]+Math.sin(ph*6+i)*6}" cy="${k[1]-0.45*ks-ph*0.5*ks}" r="${0.05*ks*(1+ph)}" fill="#fff" opacity="${(0.35*(1-ph)).toFixed(2)}"/>`;}
  return o;
}
