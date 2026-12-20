/* kit2d/src/darzi.js -- tailor shop props + rooms. ITEMX: machine (animated, window.SEW), clothrolls, rack, tape, hangboard, opendoor. ROOMS: darzi (Mohan, warm), darzi2 (Raju, dull).
   Animated items read window.CURT (shot time in seconds, set by frame()). */
window.CURT=0;window.SEW=false;
Object.assign(ITEMX,{
 plate(it){ // flat price plate on the counter front: it.x0,x1,y0,y1,z, lines[{txt,size(m),fill}]
  const c=proj((it.x0+it.x1)/2,(it.y0+it.y1)/2,it.z),s=CAM.F/it.z;let g=bq(it.z,it.x0,it.x1,it.y0,it.y1,'#f3e7cf')+bq(it.z,it.x0,it.x0+0.02,it.y0,it.y1,'#6b4a2a')+bq(it.z,it.x1-0.02,it.x1,it.y0,it.y1,'#6b4a2a');
  let ty=c[1]-((it.lines.length*0.115)*s)/2;for(const l of it.lines){const sz=(l.size||0.09)*s;ty+=sz*0.95;g+=`<text x="${c[0]}" y="${ty}" text-anchor="middle" font-size="${sz}" font-weight="800" fill="${l.fill||'#6B2234'}">${l.txt}</text>`;ty+=sz*0.12;}
  return g;},
 spools(it){const cols=['#c8402e','#4a7ab0','#6aa56b','#e5a73a','#8a4a8c'];let g='';
  for(let k=0;k<5;k++){const p=proj(it.x+k*0.075,it.y||0.9,it.z),s=CAM.F/it.z;g+=`<rect x="${p[0]-0.03*s}" y="${p[1]-0.11*s}" width="${0.06*s}" height="${0.11*s}" rx="${0.01*s}" fill="${cols[k]}" stroke="#2B1D14" stroke-width="${0.006*s}"/>`;}return g;},
 mannequin(it,ZB){ // dress form with a half-made shirt, on the back floor: it.x,it.z
  const x=it.x,z=it.z,c=it.c||'#4a7ab0',p=proj(x,0,z),s=CAM.F/z;
  let g=`<line x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${p[1]-1.0*s}" stroke="#3a2a20" stroke-width="${0.03*s}"/><ellipse cx="${p[0]}" cy="${p[1]+0.01*s}" rx="${0.22*s}" ry="${0.05*s}" fill="#3a2a20"/>`;
  g+=`<path d="M${p[0]-0.2*s},${p[1]-1.25*s} Q${p[0]},${p[1]-1.38*s} ${p[0]+0.2*s},${p[1]-1.25*s} L${p[0]+0.17*s},${p[1]-0.78*s} Q${p[0]},${p[1]-0.72*s} ${p[0]-0.17*s},${p[1]-0.78*s}Z" fill="${c}" stroke="#2B1D14" stroke-width="${0.01*s}"/>`;
  g+=`<circle cx="${p[0]}" cy="${p[1]-1.0*s-0.46*s}" r="${0.045*s}" fill="#3a2a20"/>`;return g;},
 machine(it){ // on the counter: it.x,it.z,it.y(counter top)
  const x=it.x,z=it.z,y=it.y||1.03,s=CAM.F/z,t=window.CURT||0,sew=window.SEW;
  let g=box(x-0.32,x+0.32,y,y+0.12,z-0.17,z+0.17,'#1f2a3a');
  g+=box(x-0.32,x-0.1,y+0.12,y+0.6,z-0.12,z+0.12,'#2a3a52')+box(x-0.32,x+0.22,y+0.5,y+0.62,z-0.12,z+0.12,'#2a3a52');
  const a=proj(x+0.16,y+0.5,z-0.12),b=proj(x+0.16,y+0.16+(sew?0.05+0.06*Math.abs(Math.sin(t*34)):0.1),z-0.12);
  g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#d8d8e0" stroke-width="${0.014*s}"/>`;
  const w=proj(x+0.36,y+0.36,z-0.12),r=0.11*s,ang=(sew?t*22:0.5);
  g+=`<circle cx="${w[0]}" cy="${w[1]}" r="${r}" fill="#c8402e" stroke="#4a1623" stroke-width="${0.015*s}"/><line x1="${w[0]}" y1="${w[1]}" x2="${w[0]+Math.cos(ang)*r*0.9}" y2="${w[1]+Math.sin(ang)*r*0.9}" stroke="#4a1623" stroke-width="${0.02*s}"/>`;
  g+=box(x-0.12,x+0.42,y+0.12,y+0.16,z-0.14,z+0.14,it.cloth||'#e5a73a');
  return g;},
 tape(it){ // measuring tape coil + strip on the counter
  const p=proj(it.x,it.y||1.03,it.z),s=CAM.F/it.z;
  return `<ellipse cx="${p[0]}" cy="${p[1]-0.03*s}" rx="${0.11*s}" ry="${0.04*s}" fill="#f2c14e" stroke="#7a5a1a" stroke-width="${0.01*s}"/><path d="M${p[0]+0.1*s},${p[1]-0.03*s} q${0.25*s},${0.02*s} ${0.4*s},${0.0}" fill="none" stroke="#f2c14e" stroke-width="${0.035*s}"/>`;},
 clothrolls(it,ZB){
  const cols=['#c8402e','#e5a73a','#4a7ab0','#6aa56b','#8a4a8c','#d98b3a','#2f5a6a'],sd=it.seed||0;let g=bq(ZB,it.x0,it.x1,it.y0-0.04,it.y0,'#6b4a2a');
  const n=Math.floor((it.x1-it.x0)/0.26);
  for(let k=0;k<n;k++){const x=it.x0+0.05+k*0.26,h=0.62+((k*5)%3)*0.06,c=cols[(k+sd)%7];g+=bq(ZB,x,x+0.2,it.y0,it.y0+h,c)+bq(ZB,x,x+0.2,it.y0+h-0.04,it.y0+h,mix(c,'#fff',0.35));}
  g+=bq(ZB,it.x0,it.x1,it.y0+0.78,it.y0+0.82,'#6b4a2a');
  for(let k=0;k<n;k++){const x=it.x0+0.05+k*0.26,h=0.5+((k*7)%3)*0.06;g+=bq(ZB,x,x+0.2,it.y0+0.82,it.y0+0.82+h,cols[(k*2+1+sd)%7]);}
  return g;},
 rack(it,ZB){
  const cols=['#e8d8b0','#4a7ab0','#c8402e','#6aa56b','#d98b3a'],sd=it.seed||0;let g=bq(ZB,it.x0,it.x1,it.y1-0.03,it.y1,'#5a3a22');
  const n=Math.floor((it.x1-it.x0)/0.36);
  for(let k=0;k<n;k++){const x=it.x0+0.1+k*0.36,c=cols[(k+sd)%5];g+=bq(ZB,x+0.1,x+0.12,it.y1-0.1,it.y1,'#3a2a20')+bq(ZB,x,x+0.22,it.y1-0.75,it.y1-0.1,c)+bq(ZB,x-0.08,x,it.y1-0.5,it.y1-0.1,mix(c,'#000',0.15))+bq(ZB,x+0.22,x+0.3,it.y1-0.5,it.y1-0.1,mix(c,'#000',0.15));}
  return g;},
 opendoor(it,ZB){ // bright open doorway on the back wall
  const x0=it.x0,x1=it.x1,y1=it.y1,m=(x0+x1)/2;
  let g=bq(ZB,x0-0.08,x1+0.08,0,y1+0.08,'#5a3a22')+bq(ZB,x0,x1,0,y1,'#fff0c4')+bq(ZB,x0,x1,0,y1*0.45,'#f2d9a0','opacity=".7"');
  g+=bq(ZB,x0+0.05,x0+0.2,0,1.1,'#6a8a5a','opacity=".55"')+bq(ZB,m+0.05,m+0.22,0,1.3,'#c8402e','opacity=".5"')+bq(ZB,x1-0.25,x1-0.08,0,1.0,'#4a7ab0','opacity=".5"');
  const c=proj(m,0.02,ZB);g+=`<ellipse cx="${c[0]}" cy="${c[1]+20}" rx="${(x1-x0)*CAM.F/ZB*0.55}" ry="26" fill="#fff0b0" opacity=".3"/>`;
  return g;},
 hangboard(it){ // hanging sign facing the camera: it.x,it.y(centre),it.z,it.w,it.h, it.lines:[{txt,size(m),fill}]
  const t=window.CURT||0,sw=Math.sin(t*2.1)*0.018*Math.max(0.35,1-Math.max(0,t-(it.t0||0))/3);
  const top=proj(it.x,RM.H,it.z),c=proj(it.x,it.y,it.z),s=CAM.F/it.z,w=it.w*s,h=it.h*s;
  let g=`<g transform="rotate(${sw*57.3} ${top[0]} ${top[1]})">`;
  g+=`<line x1="${c[0]-w*0.38}" y1="${top[1]}" x2="${c[0]-w*0.38}" y2="${c[1]-h/2}" stroke="#3a2a20" stroke-width="${0.012*s}"/><line x1="${c[0]+w*0.38}" y1="${top[1]}" x2="${c[0]+w*0.38}" y2="${c[1]-h/2}" stroke="#3a2a20" stroke-width="${0.012*s}"/>`;
  g+=`<rect x="${c[0]-w/2-0.04*s}" y="${c[1]-h/2-0.04*s}" width="${w+0.08*s}" height="${h+0.08*s}" rx="${0.05*s}" fill="#6b4a2a"/><rect x="${c[0]-w/2}" y="${c[1]-h/2}" width="${w}" height="${h}" rx="${0.03*s}" fill="#f3e7cf" stroke="#2B1D14" stroke-width="${0.01*s}"/>`;
  let ty=c[1]-h/2+0.03*s;for(const l of it.lines){const sz=(l.size||0.09)*s;ty+=sz*0.95;g+=`<text x="${c[0]}" y="${ty}" text-anchor="middle" font-size="${sz}" font-weight="800" fill="${l.fill||'#6B2234'}">${l.txt}</text>`;ty+=sz*0.18;}
  return g+'</g>';}
});
const dzSign=(txt,c,fg)=>({t:'sign',txt,x0:-1.25,x1:1.25,y0:2.18,y1:2.78,c,fg,size:0.95});
Object.assign(ROOMS,{
 darzi:{wall:'#ead8ae',side:'#d2bd8c',floor:'#8a7a68',ceil:'#d6c49e',items:[
   dzSign('MOHAN TAILORS','#6b2234','#f6d36a'),{t:'opendoor',x0:-0.55,x1:0.55,y1:2.05},
   {t:'clothrolls',x0:-2.55,x1:-0.75,y0:0.95,seed:0},{t:'rack',x0:0.8,x1:2.5,y1:2.0,seed:1},{t:'calendar',x:-0.2,y:1.55},{t:'clock',x:2.1,y:2.55,r:0.2},
   {t:'bulb',x:-1.0,z:3.8,drop:0.6},{t:'bulb',x:1.0,z:3.8,drop:0.6},{t:'rug',x0:-1.5,x1:1.5,z0:3.0,z1:5.4,c:'#a8452e'},
   {t:'box',x0:-2.7,x1:2.7,y0:0,y1:0.9,z0:2.2,z1:2.8,c:'#a8743e',front:true,counter:true},
   {t:'plate',x0:-0.45,x1:0.95,y0:0.14,y1:0.76,z:2.2,front:true,lines:[{txt:'BUTTON \u20b91',size:0.13},{txt:'HEM \u20b940',size:0.09,fill:'#2B1D14'}]},
   {t:'machine',x:-0.85,z:2.5,y:0.95,front:true},{t:'tape',x:0.3,z:2.5,y:0.95,front:true},{t:'spools',x:0.6,z:2.5,y:0.95,front:true},{t:'mannequin',x:1.45,z:5.2,c:'#4a7ab0'},
   {t:'hangboard',x:0.7,y:2.0,z:3.0,w:0.7,h:0.7,t0:0,front:true,lines:[{txt:'KOI BHI KAPDA',size:0.072,fill:'#2B1D14'},{txt:'BUTTON SIRF',size:0.08,fill:'#2B1D14'},{txt:'\u20B91',size:0.3}]}]},
 darzi2:{wall:'#d8cba8',side:'#c2b58f',floor:'#776c5e',ceil:'#c9bd9c',items:[
   dzSign('RAJU TAILORS','#3a4a5c','#d8d0b8'),{t:'opendoor',x0:-0.55,x1:0.55,y1:2.05},
   {t:'clothrolls',x0:-2.55,x1:-0.75,y0:0.95,seed:3},{t:'rack',x0:0.8,x1:2.5,y1:2.0,seed:2},{t:'clock',x:2.1,y:2.55,r:0.2},
   {t:'bulb',x:0,z:3.8,drop:0.7},{t:'box',x0:-2.7,x1:2.7,y0:0,y1:0.98,z0:2.2,z1:2.8,c:'#8a6a4a',front:true,counter:true},
   {t:'machine',x:-0.85,z:2.5,y:1.03,front:true}]}
});

ROOMS.darzifront={...ROOMS.darzi,items:ROOMS.darzi.items.filter(it=>it.t!=='hangboard'&&it.t!=='mannequin')};
