/* kit2d/src/core.js  --  shared helpers. INDEX: math, color, camera(proj), svg shapes, limbs/IK, defs, finish(edge/subtitle) */
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const lerp=(a,b,t)=>a+(b-a)*t;
let _s=1; const rnd=()=>{_s=(_s*16807)%2147483647;return (_s-1)/2147483646;};
const seed=n=>{_s=Math.abs(Math.floor(n))%2147483646+1;};
const f$=n=>n.toFixed(1);
const PT=p=>f$(p[0])+','+f$(p[1]);

/* ---- color + haze/tint (palette is set by the place before drawing) ---- */
function hex2(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];}
function mix(a,b,t){const A=hex2(a),B=hex2(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
const PAL={haze:'#d9a090',hazeK:0.72,hazeNear:5,hazeFar:48,tint:'#000000',tintK:0};
function hz(c,Z){let o=mix(c,PAL.haze,clamp((Z-PAL.hazeNear)/PAL.hazeFar,0,PAL.hazeK)); if(PAL.tintK>0)o=mix(o,PAL.tint,PAL.tintK); return o;}

/* ---- camera: one-point perspective. place modules set CAM before drawing ---- */
const CAM={F:1040,HZ:440,CAMH:1.4,CX:360};
function proj(X,Y,Z){return[CAM.CX+CAM.F*X/Z, CAM.HZ-CAM.F*(Y-CAMH_())/Z];}
function CAMH_(){return CAM.CAMH;}
function quad(a,b,c,d,fill,extra=''){return `<path d="M${PT(a)} L${PT(b)} L${PT(c)} L${PT(d)}Z" fill="${fill}" ${extra}/>`;}
/* quad on a wall plane X=const (z0..z1, y0..y1) */
function wq(X,z0,z1,y0,y1,fill,extra='',nearClip=1.3){z0=Math.max(z0,nearClip);if(z1<=z0)return'';const Zm=(z0+z1)/2;return quad(proj(X,y0,z0),proj(X,y0,z1),proj(X,y1,z1),proj(X,y1,z0),hz(fill,Zm),extra);}
/* quad on the floor/ceiling plane Y=const (x0..x1, z0..z1) */
function fq(Y,x0,x1,z0,z1,fill,extra='',nearClip=1.3){z0=Math.max(z0,nearClip);if(z1<=z0)return'';const Zm=(z0+z1)/2;return quad(proj(x0,Y,z0),proj(x1,Y,z0),proj(x1,Y,z1),proj(x0,Y,z1),hz(fill,Zm),extra);}
/* quad on a back-wall plane Z=const (x0..x1,y0..y1) */
function bq(Z,x0,x1,y0,y1,fill,extra=''){return quad(proj(x0,y0,Z),proj(x1,y0,Z),proj(x1,y1,Z),proj(x0,y1,Z),hz(fill,Z),extra);}
/* box with visible faces (camera at X=0). faces: front(z0), top(if below eye), sides */
function box(x0,x1,y0,y1,z0,z1,col,o={}){
  let g='';const Zm=(z0+z1)/2;
  const dk=mix(col,'#000000',0.28), lt=mix(col,'#ffffff',0.18);
  if(x0>0) g+=quad(proj(x0,y0,z0),proj(x0,y0,z1),proj(x0,y1,z1),proj(x0,y1,z0),hz(dk,Zm));
  if(x1<0) g+=quad(proj(x1,y0,z0),proj(x1,y0,z1),proj(x1,y1,z1),proj(x1,y1,z0),hz(dk,Zm));
  if(y1<CAM.CAMH) g+=quad(proj(x0,y1,z0),proj(x1,y1,z0),proj(x1,y1,z1),proj(x0,y1,z1),hz(lt,Zm));
  g+=quad(proj(x0,y0,z0),proj(x1,y0,z0),proj(x1,y1,z0),proj(x0,y1,z0),hz(col,z0),o.stroke?`stroke="${o.stroke}" stroke-width="1.5"`:'');
  return g;
}
/* text on a wall plane, side -1 left wall / +1 right wall (runs along Z) */
function wtext(X,zA,zB,y0,size,txt,fill,side){
  const za=Math.max(zA,1.3); if(zB<=za||zA<2.8)return'';
  const fade=clamp((zA-2.8)/1.6,0,1); let P0,Pu,Pv;
  if(side<0){P0=proj(X,y0,za);Pu=proj(X,y0,za+1);Pv=proj(X,y0+1,za);}else{P0=proj(X,y0,zB);Pu=proj(X,y0,zB-1);Pv=proj(X,y0+1,zB);}
  const a=Pu[0]-P0[0],b=Pu[1]-P0[1],c=Pv[0]-P0[0],d=Pv[1]-P0[1];
  return `<g opacity="${fade.toFixed(2)}" transform="matrix(${a},${b},${-c},${-d},${P0[0]},${P0[1]})"><text x="${(zB-za)/2}" y="0" text-anchor="middle" font-size="${size}" fill="${hz(fill,(zA+zB)/2)}" font-weight="800">${txt}</text></g>`;
}

/* ---- limbs / smooth shapes / IK ---- */
function limbP(pts,ws){const L=[],R=[];for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const nx=-dy,ny=dx,w=ws[i]/2;L.push([pts[i][0]+nx*w,pts[i][1]+ny*w]);R.push([pts[i][0]-nx*w,pts[i][1]-ny*w]);}const all=L.concat(R.reverse());let d='M'+PT(all[0]);for(let i=1;i<all.length;i++){const p=all[i-1],q=all[i];d+=' Q'+PT(p)+' '+PT([(p[0]+q[0])/2,(p[1]+q[1])/2]);}return d+'Z';}
function smoothPoly(pts){const n=pts.length;let d='';for(let i=0;i<n;i++){const p0=pts[i],p1=pts[(i+1)%n],m=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2];if(i===0){const pl=pts[n-1];d+='M'+PT([(pl[0]+p0[0])/2,(pl[1]+p0[1])/2]);}d+=' Q'+PT(p0)+' '+PT(m);}return d+'Z';}
function ik2(hz_,hy,fz,fy,l1,l2){const dx=fz-hz_,dy=fy-hy;let d=Math.hypot(dx,dy);d=Math.min(d,l1+l2-0.001);const a=Math.atan2(dy,dx);const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1);const ang=Math.acos(c);const k1=[hz_+Math.cos(a+ang)*l1,hy+Math.sin(a+ang)*l1],k2=[hz_+Math.cos(a-ang)*l1,hy+Math.sin(a-ang)*l1];return k1[0]<k2[0]?k1:k2;}

/* ---- shared <defs> (filters, gradients) ---- */
const DEFS=`
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.1  0 0 0 0.55 -0.12"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.5 -0.2"/></filter>
<filter id="sil" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values="0 0 0 0 0.13  0 0 0 0 0.09  0 0 0 0 0.17  0 0 0 1 0"/><feGaussianBlur stdDeviation="0.8"/></filter><filter id="shade" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values="0.46 0 0 0 0.02  0 0.42 0 0 0.01  0 0 0.52 0 0.06  0 0 0 1 0"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b2"><feGaussianBlur stdDeviation="2"/></filter><filter id="b14"><feGaussianBlur stdDeviation="14"/></filter><filter id="bdof"><feGaussianBlur stdDeviation="1.6"/></filter>
<radialGradient id="vig" cx="50%" cy="42%" r="78%"><stop offset="58%" stop-color="#2a1608" stop-opacity="0"/><stop offset="100%" stop-color="#2a1608" stop-opacity=".5"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffd37a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd37a" stop-opacity="0"/></radialGradient>
<radialGradient id="sunG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d0" stop-opacity="1"/><stop offset=".25" stop-color="#ffd890" stop-opacity=".75"/><stop offset="1" stop-color="#ff9a6a" stop-opacity="0"/></radialGradient>
<linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d5c96"/><stop offset=".55" stop-color="#d98a86"/><stop offset=".9" stop-color="#ffcf92"/><stop offset="1" stop-color="#ffe2b0"/></linearGradient>
<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a9fd8"/><stop offset=".6" stop-color="#a9d3ee"/><stop offset="1" stop-color="#e8f3f6"/></linearGradient>
<linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1233"/><stop offset=".6" stop-color="#24306a"/><stop offset="1" stop-color="#4a5090"/></linearGradient>
<linearGradient id="roadDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6f86"/><stop offset=".3" stop-color="#6a5873"/><stop offset="1" stop-color="#4a4258"/></linearGradient>
<linearGradient id="roadDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9aa4"/><stop offset=".3" stop-color="#7c7c88"/><stop offset="1" stop-color="#5c5c68"/></linearGradient>
<linearGradient id="roadNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f6a"/><stop offset=".3" stop-color="#2a2e52"/><stop offset="1" stop-color="#1a1d38"/></linearGradient>
<radialGradient id="blush" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#d4604a" stop-opacity=".55"/><stop offset="1" stop-color="#d4604a" stop-opacity="0"/></radialGradient>
<linearGradient id="faceShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b3f22" stop-opacity="0"/><stop offset=".55" stop-color="#6b3f22" stop-opacity="0"/><stop offset="1" stop-color="#6b3f22" stop-opacity=".42"/></linearGradient>
<linearGradient id="foreheadSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a16" stop-opacity=".45"/><stop offset="1" stop-color="#4a2a16" stop-opacity="0"/></linearGradient>
<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dfbd"/><stop offset="1" stop-color="#dcc196"/></linearGradient>
<linearGradient id="coneG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0" stop-opacity=".5"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></linearGradient>
<clipPath id="faceClip"><path d="M0,-150 C70,-150 108,-95 106,-20 C105,50 85,120 40,150 C20,162 -20,162 -40,150 C-85,120 -105,50 -106,-20 C-108,-95 -70,-150 0,-150 Z"/></clipPath>`;

/* ---- finishing layers: paper edge, subtitle pill ---- */
function paperEdge(){seed(77);const m=26;let p='M0,0 L720,0 L720,1280 L0,1280Z M';const pts=[];const jit=()=>(rnd()-0.5)*7;for(let x=m;x<=720-m;x+=9)pts.push([x,m+jit()]);for(let y=m;y<=1280-m;y+=9)pts.push([720-m+jit(),y]);for(let x=720-m;x>=m;x-=9)pts.push([x,1280-m+jit()]);for(let y=1280-m;y>=m;y-=9)pts.push([m+jit(),y]);p+=pts.map(PT).join(' L')+'Z';return `<path d="${p}" fill="#efe4cf" fill-rule="evenodd"/><path d="${p}" fill="none" stroke="#c9b48e" stroke-width="2" opacity=".6"/>`;}
function subtitle(txt,y){if(!txt)return'';const words=txt.split(' ');let lines=[txt];if(txt.length>26){let best=0,bd=1e9;for(let i=1;i<words.length;i++){const a=words.slice(0,i).join(' ').length,b=words.slice(i).join(' ').length;if(Math.abs(a-b)<bd){bd=Math.abs(a-b);best=i;}}lines=[words.slice(0,best).join(' '),words.slice(best).join(' ')];}
  const mx=Math.max(...lines.map(l=>l.length));const w=mx*17.2+54,h=lines.length*44+26;let o=`<g transform="translate(345,${y})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="#1f2a3a" opacity=".93"/>`;lines.forEach((l,i)=>{o+=`<text x="0" y="${-h/2+35+i*44}" text-anchor="middle" font-size="31" fill="#fff6e0" font-weight="600">${l}</text>`;});return o+'</g>';}
