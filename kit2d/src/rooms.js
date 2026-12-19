/* kit2d/src/rooms.js -- INDEX
   ROOMS: presets  living | kitchen | bedroom | chai   (each = wall/floor colours + list of items)
   room(name,t)  -> {back, front}   back = behind the character, front = counters/tables drawn AFTER the character
   item types: window clock frame calendar jars utensils bulb box plant rug god lamp sofa bed
   To add a new house/room: add an entry to ROOMS (data only) and, if needed, a new item type in drawItem().
   Room box: x -2.7..2.7, z 1.3..6.2 (back wall), height 2.9.  Character usually stands at z~4.2.
*/
const RM={W:2.7,ZB:6.2,H:2.9};
function roomCam(){CAM.F=1000;CAM.HZ=480;CAM.CAMH=1.3;CAM.CX=360;PAL.haze='#e8d8b8';PAL.hazeK=0.0;PAL.tint='#000000';PAL.tintK=0;}

const ROOMS={
 living:{wall:'#e9d4b0',side:'#d7bf98',floor:'#9a6a44',ceil:'#f3e8d0',items:[
   {t:'window',x0:-1.9,x1:-0.7,y0:1.0,y1:2.3,curtain:'#a82f3a'},{t:'clock',x:0.7,y:2.25,r:0.24},
   {t:'frame',x0:1.3,x1:2.1,y0:1.35,y1:2.05},{t:'frame',x0:-0.35,x1:0.25,y0:1.5,y1:2.0},
   {t:'rug',x0:-1.5,x1:1.5,z0:3.2,z1:5.4,c:'#8a2f3a'},
   {t:'sofa',x0:-2.4,x1:-0.1,z0:5.1,c:'#7a2e3a'},{t:'box',x0:1.2,x1:2.6,y0:0,y1:0.5,z0:5.5,z1:6.1,c:'#6a4328'},{t:'box',x0:1.4,x1:2.4,y0:0.5,y1:1.15,z0:5.8,z1:5.9,c:'#1c1c24',screen:true},
   {t:'plant',x:2.35,z:4.9},{t:'bulb',x:0,z:3.6,drop:0.55},
   {t:'box',x0:-2.3,x1:-1.3,y0:0,y1:0.42,z0:3.3,z1:4.2,c:'#7a4a2a',front:true}]},
 kitchen:{wall:'#efe3c4',side:'#dccfae',floor:'#b89a78',ceil:'#f6eedc',tiles:1.3,items:[
   {t:'window',x0:0.9,x1:2.1,y0:1.3,y1:2.3,curtain:'#e0702a'},{t:'clock',x:-0.4,y:2.4,r:0.22},{t:'calendar',x:-1.6,y:1.9},
   {t:'box',x0:-2.7,x1:0.6,y0:0,y1:0.9,z0:5.5,z1:6.2,c:'#6a8a9a'},{t:'box',x0:-2.7,x1:0.6,y0:0.9,y1:0.97,z0:5.4,z1:6.2,c:'#e8e0d0'},{t:'box',x0:-1.8,x1:-0.8,y0:0.97,y1:1.05,z0:5.7,z1:6.0,c:'#2a2a30'},
   {t:'jars',x0:-2.6,x1:-0.4,y:1.75},{t:'utensils',x0:-0.1,x1:0.8,y:2.25},
   {t:'box',x0:1.5,x1:2.6,y0:0,y1:1.85,z0:5.3,z1:6.1,c:'#d8dce0'},{t:'bulb',x:0,z:3.6,drop:0.5},
   {t:'box',x0:-1.4,x1:0.6,y0:0,y1:0.78,z0:3.2,z1:4.0,c:'#b5773f',front:true},{t:'plates',x0:-1.2,x1:0.4,y:0.78,z:3.6,front:true}]},
 bedroom:{wall:'#d8d4ea',side:'#c4bfdc',floor:'#a9825c',ceil:'#ece9f6',items:[
   {t:'window',x0:-2.2,x1:-1.0,y0:1.0,y1:2.3,curtain:'#4a6aa8'},{t:'frame',x0:0.9,x1:1.7,y0:1.5,y1:2.2},{t:'frame',x0:-0.6,x1:0.2,y0:1.7,y1:2.2},
   {t:'rug',x0:-1.4,x1:1.4,z0:3.4,z1:5.2,c:'#5a7a6a'},
   {t:'bed',x0:-1.3,x1:1.3,z0:4.9,c:'#c96a5a'},{t:'box',x0:1.5,x1:2.6,y0:0,y1:2.1,z0:5.4,z1:6.2,c:'#8a5a34',wardrobe:true},
   {t:'box',x0:-2.4,x1:-1.8,y0:0,y1:0.5,z0:5.4,z1:5.9,c:'#7a4a2a'},{t:'lamp',x:-2.1,y:0.5,z:5.65},{t:'clock',x:0.6,y:2.45,r:0.2}]},
 chai:{wall:'#e1c9a0',side:'#c9ad80',floor:'#7a6a58',ceil:'#d8c6a4',items:[
   {t:'window',x0:1.0,x1:2.1,y0:1.2,y1:2.2,curtain:'#a82f3a'},{t:'calendar',x:-2.0,y:2.0},{t:'god',x:0.0,y:2.1},
   {t:'jars',x0:-2.5,x1:-0.5,y:1.6},{t:'jars',x0:-2.5,x1:-0.5,y:2.15},{t:'clock',x:1.5,y:2.6,r:0.2},
   {t:'box',x0:-2.7,x1:-1.0,y0:0,y1:0.85,z0:5.4,z1:6.1,c:'#9a7a52'},{t:'kettle',x:-1.85,y:0.85,z:5.75},
   {t:'bulb',x:0.8,z:4.0,drop:0.6},{t:'bulb',x:-1.2,z:4.0,drop:0.8},
   {t:'box',x0:-2.7,x1:2.7,y0:0,y1:0.98,z0:3.2,z1:3.9,c:'#a8743e',front:true,counter:true},{t:'glasses',x0:0.6,x1:1.8,y:0.98,z:3.5,front:true}]}
};

function drawItem(it,wall,B,Fr){
  const ZB=RM.ZB;let g='';
  const tgt=it.front?Fr:B;
  switch(it.t){
   case'window':{g+=bq(ZB,it.x0-0.07,it.x1+0.07,it.y0-0.07,it.y1+0.07,'#6b3f22');g+=bq(ZB,it.x0,it.x1,it.y0,it.y1,'#ffe39a');g+=bq(ZB,it.x0,it.x1,it.y0,(it.y0+it.y1)/2,'#fff0b8','opacity=".6"');
    g+=bq(ZB,(it.x0+it.x1)/2-0.03,(it.x0+it.x1)/2+0.03,it.y0,it.y1,'#6b3f22');g+=bq(ZB,it.x0,it.x1,(it.y0+it.y1)/2-0.03,(it.y0+it.y1)/2+0.03,'#6b3f22');
    const c=it.curtain,w=0.32;g+=quad(proj(it.x0-0.12,it.y1+0.1,ZB),proj(it.x0+w,it.y1+0.1,ZB),proj(it.x0+w*0.6,it.y0-0.2,ZB),proj(it.x0-0.12,it.y0-0.2,ZB),c);g+=quad(proj(it.x1+0.12,it.y1+0.1,ZB),proj(it.x1-w,it.y1+0.1,ZB),proj(it.x1-w*0.6,it.y0-0.2,ZB),proj(it.x1+0.12,it.y0-0.2,ZB),c);
    const gl=proj((it.x0+it.x1)/2,it.y0,ZB);g+=`<ellipse cx="${gl[0]}" cy="${gl[1]+120}" rx="260" ry="120" fill="#fff0b0" opacity=".12"/>`;break;}
   case'clock':{const c=proj(it.x,it.y,ZB),r=it.r*CAM.F/ZB;g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r*1.1}" fill="#6b4a3a"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="#f7f1e2"/>`;for(let k=0;k<12;k++){const a=k*Math.PI/6;g+=`<line x1="${c[0]+Math.sin(a)*r*0.82}" y1="${c[1]-Math.cos(a)*r*0.82}" x2="${c[0]+Math.sin(a)*r*0.95}" y2="${c[1]-Math.cos(a)*r*0.95}" stroke="#4a3a30" stroke-width="${r*0.05}"/>`;}
    g+=`<line x1="${c[0]}" y1="${c[1]}" x2="${c[0]+r*0.5}" y2="${c[1]-r*0.3}" stroke="#2a2220" stroke-width="${r*0.09}" stroke-linecap="round"/><line x1="${c[0]}" y1="${c[1]}" x2="${c[0]-r*0.1}" y2="${c[1]-r*0.72}" stroke="#2a2220" stroke-width="${r*0.06}" stroke-linecap="round"/><circle cx="${c[0]}" cy="${c[1]}" r="${r*0.07}" fill="#c8402e"/>`;break;}
   case'frame':{g+=bq(ZB,it.x0-0.06,it.x1+0.06,it.y0-0.06,it.y1+0.06,'#6b4a2a');g+=bq(ZB,it.x0,it.x1,it.y0,it.y1,'#d8e8d8');const yh=it.y0+(it.y1-it.y0)*0.45;g+=bq(ZB,it.x0,it.x1,it.y0,yh,'#7aa86a');g+=bq(ZB,it.x0+(it.x1-it.x0)*0.5,it.x1,yh,it.y1,'#a8c8e0');g+=bq(ZB,it.x0,it.x0+(it.x1-it.x0)*0.5,yh,it.y1,'#e8c88a');break;}
   case'calendar':{const c=proj(it.x,it.y,ZB),s=CAM.F/ZB;g+=`<g transform="translate(${c[0]-0.22*s},${c[1]-0.3*s})"><rect width="${0.44*s}" height="${0.6*s}" fill="#fbf3e0" stroke="#c9ab7d"/><rect width="${0.44*s}" height="${0.14*s}" fill="#b3342f"/>`;for(let r=0;r<4;r++)for(let k=0;k<5;k++)g+=`<rect x="${(0.05+k*0.075)*s}" y="${(0.2+r*0.09)*s}" width="${0.045*s}" height="${0.045*s}" fill="#9b8664" opacity=".7"/>`;g+=`<circle cx="${0.27*s}" cy="${0.38*s}" r="${0.05*s}" fill="none" stroke="#b3342f" stroke-width="${0.014*s}"/></g>`;break;}
   case'jars':{g+=bq(ZB,it.x0,it.x1,it.y-0.05,it.y,'#7a4a2a');const cols=['#d8503a','#e5a73a','#6aa56b','#c97d3a','#b8483a','#5a8fc0'];const n=Math.floor((it.x1-it.x0)/0.34);for(let i=0;i<n;i++){const x=it.x0+0.08+i*0.34;const h=0.26+((i*7)%3)*0.05;g+=bq(ZB,x,x+0.24,it.y,it.y+h,cols[i%6]);g+=bq(ZB,x-0.01,x+0.25,it.y+h,it.y+h+0.05,'#e9dcc0');g+=bq(ZB,x+0.04,x+0.08,it.y+0.04,it.y+h-0.04,'#fff','opacity=".28"');}break;}
   case'utensils':{g+=bq(ZB,it.x0,it.x1,it.y,it.y+0.03,'#4a3a30');for(let i=0;i<5;i++){const x=it.x0+0.1+i*0.18;const a=proj(x,it.y,ZB),b=proj(x,it.y-0.4-((i*3)%3)*0.08,ZB);g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#6a6a72" stroke-width="${0.02*CAM.F/ZB}"/><ellipse cx="${b[0]}" cy="${b[1]+0.05*CAM.F/ZB}" rx="${0.06*CAM.F/ZB}" ry="${0.07*CAM.F/ZB}" fill="#9a9aa2"/>`;}break;}
   case'god':{g+=bq(ZB,it.x-0.32,it.x+0.32,it.y-0.4,it.y+0.4,'#7a2a2a');g+=bq(ZB,it.x-0.26,it.x+0.26,it.y-0.34,it.y+0.34,'#f2c14e');const c=proj(it.x,it.y,ZB),s=CAM.F/ZB;g+=`<circle cx="${c[0]}" cy="${c[1]-0.05*s}" r="${0.12*s}" fill="#4a8fc0"/><path d="M${c[0]-0.2*s},${c[1]+0.3*s} Q${c[0]},${c[1]+0.0*s} ${c[0]+0.2*s},${c[1]+0.3*s}Z" fill="#d8503a"/>`;g+=`<path d="M${c[0]-0.34*s},${c[1]-0.4*s} Q${c[0]},${c[1]+0.2*s} ${c[0]+0.34*s},${c[1]-0.4*s}" stroke="#e8812a" stroke-width="${0.05*s}" fill="none"/>`;break;}
   case'bulb':{const top=proj(it.x,RM.H,it.z),b=proj(it.x,RM.H-it.drop,it.z),s=CAM.F/it.z;g+=`<line x1="${top[0]}" y1="${top[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#3b2a20" stroke-width="3"/><circle cx="${b[0]}" cy="${b[1]+0.1*s}" r="${0.9*s}" fill="url(#glow)" opacity=".7"/><path d="M${b[0]-0.16*s},${b[1]+0.18*s} Q${b[0]},${b[1]-0.1*s} ${b[0]+0.16*s},${b[1]+0.18*s}Z" fill="#8a2f3a"/><ellipse cx="${b[0]}" cy="${b[1]+0.16*s}" rx="${0.07*s}" ry="${0.06*s}" fill="#fff6c8"/>`;break;}
   case'plant':{const b=proj(it.x,0,it.z),s=CAM.F/it.z;g+=`<path d="M${b[0]-0.18*s},${b[1]-0.4*s} L${b[0]+0.18*s},${b[1]-0.4*s} L${b[0]+0.13*s},${b[1]} L${b[0]-0.13*s},${b[1]}Z" fill="#b5652f"/>`;for(let k=0;k<7;k++){const a=-1.2+k*0.4;g+=`<ellipse cx="${b[0]+Math.sin(a)*0.3*s}" cy="${b[1]-0.7*s-Math.cos(a)*0.35*s}" rx="${0.12*s}" ry="${0.3*s}" transform="rotate(${a*57} ${b[0]+Math.sin(a)*0.3*s} ${b[1]-0.7*s-Math.cos(a)*0.35*s})" fill="${k%2?'#3f7a35':'#4a8a3a'}"/>`;}break;}
   case'rug':{g+=fq(0.001,it.x0,it.x1,it.z0,it.z1,it.c);g+=fq(0.002,it.x0+0.12,it.x1-0.12,it.z0+0.12,it.z1-0.12,mix(it.c,'#f2c14e',0.5),'opacity=".5"');g+=fq(0.003,it.x0+0.25,it.x1-0.25,it.z0+0.25,it.z1-0.25,it.c);break;}
   case'lamp':{const b=proj(it.x,it.y,it.z),s=CAM.F/it.z;g+=`<rect x="${b[0]-0.02*s}" y="${b[1]-0.3*s}" width="${0.04*s}" height="${0.3*s}" fill="#4a3a30"/><path d="M${b[0]-0.16*s},${b[1]-0.28*s} L${b[0]+0.16*s},${b[1]-0.28*s} L${b[0]+0.1*s},${b[1]-0.5*s} L${b[0]-0.1*s},${b[1]-0.5*s}Z" fill="#f2c14e"/><circle cx="${b[0]}" cy="${b[1]-0.4*s}" r="${0.7*s}" fill="url(#glow)" opacity=".5"/>`;break;}
   case'sofa':{const z0=it.z0,z1=RM.ZB-0.1;g+=box(it.x0,it.x1,0.0,0.45,z0,z1,it.c);g+=box(it.x0,it.x1,0.45,1.05,z1-0.25,z1,mix(it.c,'#000',0.12));g+=box(it.x0,it.x0+0.22,0.0,0.7,z0,z1,mix(it.c,'#000',0.2));g+=box(it.x1-0.22,it.x1,0.0,0.7,z0,z1,mix(it.c,'#000',0.2));
    const n=3,w=(it.x1-it.x0-0.44)/n;for(let k=0;k<n;k++)g+=box(it.x0+0.22+k*w+0.02,it.x0+0.22+(k+1)*w-0.02,0.45,0.58,z0+0.05,z1-0.25,mix(it.c,'#ffffff',0.12));break;}
   case'bed':{const z0=it.z0,z1=RM.ZB-0.1;g+=box(it.x0,it.x1,0,0.35,z0,z1,'#6a4328');g+=box(it.x0+0.03,it.x1-0.03,0.35,0.55,z0+0.03,z1-0.1,'#f4efe0');g+=box(it.x0+0.03,it.x1-0.03,0.45,0.6,z0+0.03,z0+0.9,it.c);g+=box(it.x0,it.x1,0.35,1.0,z1-0.1,z1,'#6a4328');g+=box(it.x0+0.15,it.x0+0.7,0.55,0.68,z1-0.45,z1-0.15,'#f8f4ea');g+=box(it.x1-0.7,it.x1-0.15,0.55,0.68,z1-0.45,z1-0.15,'#f8f4ea');break;}
   case'kettle':{const b=proj(it.x,it.y,it.z),s=CAM.F/it.z;g+=`<path d="M${b[0]-0.22*s},${b[1]} L${b[0]+0.22*s},${b[1]} L${b[0]+0.16*s},${b[1]-0.34*s} L${b[0]-0.16*s},${b[1]-0.34*s}Z" fill="#b8b8c0"/><rect x="${b[0]-0.07*s}" y="${b[1]-0.42*s}" width="${0.14*s}" height="${0.08*s}" fill="#8a8a92"/><path d="M${b[0]+0.2*s},${b[1]-0.28*s} Q${b[0]+0.42*s},${b[1]-0.3*s} ${b[0]+0.3*s},${b[1]-0.08*s}" stroke="#2a2a30" stroke-width="${0.04*s}" fill="none"/>`;for(let k=0;k<3;k++){const ph=(Date.now()/1000+k*0.33)%1;}break;}
   case'glasses':{const b=proj(0,it.y,it.z);const s=CAM.F/it.z;const n=5;for(let k=0;k<n;k++){const x=it.x0+(it.x1-it.x0)*k/(n-1);const p=proj(x,it.y,it.z);g+=`<path d="M${p[0]-0.06*s},${p[1]-0.13*s} L${p[0]+0.06*s},${p[1]-0.13*s} L${p[0]+0.045*s},${p[1]} L${p[0]-0.045*s},${p[1]}Z" fill="#e8d8b8" opacity=".85"/><rect x="${p[0]-0.045*s}" y="${p[1]-0.06*s}" width="${0.09*s}" height="${0.05*s}" fill="#c8802e" opacity=".85"/>`;}break;}
   case'plates':{for(let k=0;k<3;k++){const x=it.x0+(it.x1-it.x0)*k/2;const p=proj(x,it.y,it.z),s=CAM.F/it.z;g+=`<ellipse cx="${p[0]}" cy="${p[1]-0.02*s}" rx="${0.2*s}" ry="${0.05*s}" fill="#e8f0f0" stroke="#5a8fa0" stroke-width="${0.012*s}"/><ellipse cx="${p[0]}" cy="${p[1]-0.03*s}" rx="${0.12*s}" ry="${0.03*s}" fill="#e5a73a"/>`;}break;}
   case'box':{g+=box(it.x0,it.x1,it.y0,it.y1,it.z0,it.z1,it.c);
    if(it.screen){g+=bq(it.z0,it.x0+0.06,it.x1-0.06,it.y0+0.06,it.y1-0.06,'#2a3a52');g+=bq(it.z0,it.x0+0.06,it.x0+(it.x1-it.x0)*0.5,it.y0+0.06,it.y1-0.06,'#fff','opacity=".07"');}
    if(it.wardrobe){const xm=(it.x0+it.x1)/2;g+=bq(it.z0,xm-0.015,xm+0.015,it.y0,it.y1,'#4a2a14');g+=bq(it.z0,xm-0.12,xm-0.07,0.9,1.2,'#d4a94a');g+=bq(it.z0,xm+0.07,xm+0.12,0.9,1.2,'#d4a94a');}
    if(it.counter){g+=box(it.x0,it.x1,it.y1,it.y1+0.05,it.z0-0.08,it.z1+0.02,'#c99456');for(let k=0;k<7;k++){const x=it.x0+(it.x1-it.x0)*(k+0.5)/7;g+=bq(it.z0,x-0.01,x+0.01,0.05,it.y1-0.05,'#7a4a24');}}
    break;}
   case'board':{g+=bq(ZB,it.x0-0.08,it.x1+0.08,it.y0-0.08,it.y1+0.08,'#6b4a2a');g+=bq(ZB,it.x0,it.x1,it.y0,it.y1,'#2f4a3e');for(let k=0;k<4;k++)g+=bq(ZB,it.x0+0.15,it.x0+0.15+(0.5+((k*37)%7)*0.12),it.y1-0.2-k*0.17,it.y1-0.19-k*0.17,'#e8eee8','opacity=".7"');break;}
   case'desk':{g+=box(it.x0,it.x1,0.62,0.7,it.z0,it.z1,it.c);for(const xx of [it.x0+0.05,it.x1-0.09])for(const zz of [it.z0+0.05,it.z1-0.09])g+=box(xx,xx+0.04,0,0.62,zz,zz+0.04,mix(it.c,'#000',0.3));break;}
   case'shelf':{g+=box(it.x0,it.x1,0,it.y1,it.z0,it.z1,it.c);for(let y=0.4;y<it.y1;y+=0.4)g+=bq(it.z0,it.x0+0.04,it.x1-0.04,y,y+0.03,mix(it.c,'#000',0.4));const cs=['#d8503a','#e5a73a','#5a8fc0','#6aa56b','#b8483a'];for(let y=0.03,r=0;y<it.y1-0.3;y+=0.4,r++)for(let x=it.x0+0.08,k=0;x<it.x1-0.15;x+=0.16,k++)g+=bq(it.z0,x,x+0.11,y+0.03,y+0.03+0.18+((k*7+r*3)%4)*0.04,cs[(k+r*2)%5]);break;}
   default:{if(window.ITEMX&&ITEMX[it.t])g+=ITEMX[it.t](it,ZB);}
  }
  tgt.push(g);
}
function room(name,t,opts={}){
  roomCam();const R=ROOMS[name]||ROOMS.living;const B=[],Fr=[];const ZB=RM.ZB,W=RM.W,H=RM.H;let g='';
  g+=`<rect width="720" height="1280" fill="#2a1a10"/>`;
  if(R.outdoor){g+=R.outdoor(t);if(R.outdoorFront)Fr.push(R.outdoorFront(t));}else{
  g+=fq(H,-W,W,1.3,ZB,R.ceil)+bq(ZB,-W,W,0,H,R.wall)+wq(-W,1.3,ZB,0,H,R.side)+wq(W,1.3,ZB,0,H,mix(R.side,'#000',0.08));
  // wallpaper stripes
  for(let x=-W+0.2;x<W;x+=0.4)g+=bq(ZB,x,x+0.14,0.15,H,mix(R.wall,'#000',0.04));
  if(R.tiles){const th=R.tiles;g+=bq(ZB,-W,W,0.0,th,'#f1f4f2');for(let y=0.3;y<th;y+=0.3)g+=bq(ZB,-W,W,y-0.012,y+0.012,'#c5cfcc');for(let x=-W;x<W;x+=0.3)g+=bq(ZB,x-0.01,x+0.01,0,th,'#c5cfcc');g+=bq(ZB,-W,W,th,th+0.05,'#8a9aa0');}
  g+=fq(0,-W,W,1.3,ZB,R.floor);
  for(let x=-W;x<=W;x+=0.45){const a=proj(x,0,1.3),b=proj(x,0,ZB);g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${mix(R.floor,'#000',0.28)}" stroke-width="1.6" opacity=".7"/>`;}
  for(let z=1.6;z<ZB;z+=0.9){const a=proj(-W,0,z),b=proj(W,0,z);g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${mix(R.floor,'#000',0.2)}" stroke-width="1.2" opacity=".5"/>`;}
  g+=bq(ZB,-W,W,0,0.14,mix(R.wall,'#4a3020',0.5))+wq(-W,1.3,ZB,0,0.14,mix(R.side,'#4a3020',0.5))+wq(W,1.3,ZB,0,0.14,mix(R.side,'#4a3020',0.5));
  }
  B.push(g);
  const order=R.items.slice();
  for(const it of order)drawItem(it,R,B,Fr);
  // warm light pool
  B.push(`<ellipse cx="360" cy="${proj(0,0,4.5)[1]+30}" rx="330" ry="90" fill="#ffd98a" opacity=".12"/>`);
  return{back:B.join(''),front:Fr.join('')};
}

Object.assign(ROOMS,{
 puja:{wall:'#f0d88a',side:'#dcc070',floor:'#b08a5a',ceil:'#f6e8b8',items:[
   {t:'god',x:0,y:1.9},{t:'god',x:-1.2,y:1.7},{t:'god',x:1.2,y:1.7},{t:'box',x0:-1.0,x1:1.0,y0:0,y1:0.75,z0:5.4,z1:6.1,c:'#b8782e'},{t:'lamp',x:-0.6,y:0.75,z:5.75},{t:'lamp',x:0.6,y:0.75,z:5.75},
   {t:'rug',x0:-1.2,x1:1.2,z0:3.4,z1:5.0,c:'#c8402e'},{t:'bulb',x:0,z:4.0,drop:0.7},{t:'window',x0:1.6,x1:2.4,y0:1.2,y1:2.2,curtain:'#e0702a'}]},
 gareeb:{wall:'#cdb890',side:'#b8a37c',floor:'#7a6650',ceil:'#bba886',items:[
   {t:'window',x0:-1.8,x1:-0.9,y0:1.2,y1:2.1,curtain:'#8a7a6a'},{t:'calendar',x:0.8,y:1.9},{t:'god',x:1.8,y:1.8},{t:'clock',x:0.1,y:2.3,r:0.18},
   {t:'bed',x0:1.0,x1:2.5,z0:5.0,c:'#7a8a9a'},{t:'box',x0:-2.5,x1:-1.2,y0:0,y1:0.7,z0:5.5,z1:6.1,c:'#6a5a44'},{t:'kettle',x:-1.85,y:0.7,z:5.8},{t:'bulb',x:0,z:4.0,drop:0.9}]},
 bachcha:{wall:'#bfe0d8',side:'#a8cbc2',floor:'#c8a070',ceil:'#e6f4ee',items:[
   {t:'window',x0:0.8,x1:2.0,y0:1.1,y1:2.3,curtain:'#e0702a'},{t:'frame',x0:-2.0,x1:-1.2,y0:1.5,y1:2.1},{t:'frame',x0:-0.9,x1:-0.3,y0:1.7,y1:2.2},{t:'clock',x:0.0,y:2.5,r:0.2},
   {t:'rug',x0:-1.3,x1:1.3,z0:3.2,z1:4.8,c:'#e0a02a'},{t:'bed',x0:-2.5,x1:-0.8,z0:4.9,c:'#3a78c0'},{t:'desk',x0:0.6,x1:2.0,z0:5.2,z1:5.9,c:'#a8743e'},{t:'plant',x:2.35,z:4.4},{t:'bulb',x:0,z:3.8,drop:0.5}]},
 dukaan:{wall:'#e6d2a8',side:'#cdb888',floor:'#8a7a68',ceil:'#d6c49e',items:[
   {t:'shelf',x0:-2.6,x1:-0.2,y1:2.2,z0:5.7,z1:6.2,c:'#8a5a34'},{t:'shelf',x0:0.2,x1:2.6,y1:2.2,z0:5.7,z1:6.2,c:'#8a5a34'},{t:'calendar',x:0,y:2.2},{t:'god',x:0,y:1.5},
   {t:'clock',x:0,y:2.6,r:0.18},{t:'bulb',x:-1,z:4.0,drop:0.6},{t:'bulb',x:1,z:4.0,drop:0.6},
   {t:'box',x0:-2.7,x1:2.7,y0:0,y1:0.98,z0:3.2,z1:3.9,c:'#a8743e',front:true,counter:true},{t:'jars',x0:-2.2,x1:-0.6,y:1.0,front:true}]},
 school:{wall:'#e8e4d0',side:'#d4d0b8',floor:'#a89070',ceil:'#f0ecd8',items:[
   {t:'board',x0:-1.5,x1:1.5,y0:0.9,y1:2.2},{t:'window',x0:1.9,x1:2.5,y0:1.2,y1:2.3,curtain:'#e8e4d0'},{t:'clock',x:-2.0,y:2.4,r:0.2},{t:'calendar',x:2.1,y:1.0},
   {t:'desk',x0:-2.0,x1:-0.8,z0:4.6,z1:5.2,c:'#a8743e'},{t:'desk',x0:-0.5,x1:0.7,z0:4.6,z1:5.2,c:'#a8743e'},{t:'desk',x0:1.0,x1:2.2,z0:4.6,z1:5.2,c:'#a8743e'},
   {t:'desk',x0:-2.0,x1:-0.8,z0:3.2,z1:3.8,c:'#a8743e',front:true},{t:'desk',x0:1.0,x1:2.2,z0:3.2,z1:3.8,c:'#a8743e',front:true},{t:'bulb',x:0,z:3.8,drop:0.5}]},
 office:{wall:'#dfe4e8',side:'#c8ced4',floor:'#8a8e96',ceil:'#eef0f2',items:[
   {t:'window',x0:-2.0,x1:-0.5,y0:1.0,y1:2.3,curtain:'#6a7a8a'},{t:'frame',x0:0.6,x1:1.4,y0:1.5,y1:2.1},{t:'clock',x:1.9,y:2.4,r:0.22},{t:'calendar',x:0.0,y:1.8},
   {t:'shelf',x0:1.4,x1:2.6,y1:2.1,z0:5.7,z1:6.2,c:'#6a5a4a'},{t:'desk',x0:-1.4,x1:1.0,z0:4.4,z1:5.4,c:'#5a4a3a'},{t:'plant',x:-2.35,z:5.2},{t:'bulb',x:0,z:4.0,drop:0.3},
   {t:'box',x0:-0.6,x1:0.2,y0:0.7,y1:1.1,z0:3.5,z1:3.52,c:'#2a3a52',front:true}]},
 hall:{wall:'#f2e4c4',side:'#decfa4',floor:'#8a5a38',ceil:'#f8f0da',items:[
   {t:'window',x0:-2.2,x1:-0.9,y0:0.9,y1:2.5,curtain:'#c89a2a'},{t:'window',x0:0.9,x1:2.2,y0:0.9,y1:2.5,curtain:'#c89a2a'},{t:'frame',x0:-0.5,x1:0.5,y0:1.4,y1:2.3},{t:'clock',x:0,y:2.65,r:0.22},
   {t:'rug',x0:-1.8,x1:1.8,z0:3.0,z1:5.4,c:'#2f5a8a'},{t:'sofa',x0:-2.4,x1:-0.2,z0:5.1,c:'#c8a02a'},{t:'sofa',x0:0.2,x1:2.4,z0:5.1,c:'#c8a02a'},{t:'plant',x:2.4,z:3.6},{t:'plant',x:-2.4,z:3.6},{t:'bulb',x:0,z:3.8,drop:0.5}]}
});
