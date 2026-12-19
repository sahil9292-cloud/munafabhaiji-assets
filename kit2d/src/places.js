/* kit2d/src/places.js -- INDEX
   More places (data presets added to ROOMS) + extra item types (ITEMX) + phone_chat shot.
   ROOMS added: bank hotel hospital station mandir police court car village
   ITEMX types: sign table chair bench bars counterwin tokenboard cot door tree hut well train
   Table scene: room 'hotel' + crew [{char,x,z:4.3,sit:true,talk,t0,t1}] -- table item (front:true) hides the legs.
   Shot 'phone_chat': {type:'phone_chat',dur,who:'Maa',msgs:[{from:'in'|'out',text,at}],text:'subtitle',bg:'room:bedroom'}
*/
(function(){
const FZ=(z)=>CAM.F/z;
function T(txt,x,y,sz,fill,wt){return `<text x="${x}" y="${y}" font-size="${sz}" font-weight="${wt||800}" fill="${fill}" text-anchor="middle" font-family="Noto Sans Devanagari,Arial,sans-serif">${txt}</text>`;}
const SKY='<defs><linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ab8e0"/><stop offset="1" stop-color="#f6e6b8"/></linearGradient></defs>';
window.ITEMX={
 sign(it,ZB){const c=proj((it.x0+it.x1)/2,(it.y0+it.y1)/2,ZB),s=FZ(ZB);let g=bq(ZB,it.x0,it.x1,it.y0,it.y1,it.c||'#2a4a7a')+bq(ZB,it.x0+0.04,it.x1-0.04,it.y0+0.04,it.y1-0.04,it.c2||'#f2c14e','opacity=".25"');
  return g+T(it.txt,c[0],c[1]+0.07*s*(it.size||1),0.2*s*(it.size||1),it.fg||'#fff');},
 table(it){let g='';const y=it.h||0.75;for(const xx of [it.x0+0.06,it.x1-0.1])for(const zz of [it.z0+0.06,it.z1-0.1])g+=box(xx,xx+0.05,0,y,zz,zz+0.05,mix(it.c,'#000',0.35));
  g+=box(it.x0,it.x1,y,y+0.05,it.z0,it.z1,it.c);if(it.cloth)g+=box(it.x0-0.02,it.x1+0.02,y-0.12,y+0.05,it.z0-0.02,it.z1+0.02,it.cloth);
  const n=it.dishes||0;for(let k=0;k<n;k++){const x=it.x0+(it.x1-it.x0)*(k+0.5)/n,p=proj(x,y+0.05,(it.z0+it.z1)/2),s=FZ((it.z0+it.z1)/2);g+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${0.16*s}" ry="${0.04*s}" fill="#f4f0e6" stroke="#8a6a4a" stroke-width="${0.01*s}"/><ellipse cx="${p[0]}" cy="${p[1]-0.012*s}" rx="${0.09*s}" ry="${0.022*s}" fill="${['#e5a73a','#c8402e','#6aa56b'][k%3]}"/>`;}return g;},
 chair(it){const y=0.45;let g='';for(const xx of [it.x-0.2,it.x+0.16])for(const zz of [it.z-0.2,it.z+0.16])g+=box(xx,xx+0.04,0,y,zz,zz+0.04,mix(it.c,'#000',0.3));return g+box(it.x-0.22,it.x+0.22,y,y+0.05,it.z-0.22,it.z+0.22,it.c)+box(it.x-0.22,it.x+0.22,y,y+0.5,it.z+0.2,it.z+0.24,it.c);},
 bench(it){let g='';for(const xx of [it.x0+0.08,it.x1-0.12])for(const zz of [it.z0+0.05,it.z1-0.09])g+=box(xx,xx+0.05,0,0.45,zz,zz+0.05,mix(it.c,'#000',0.3));return g+box(it.x0,it.x1,0.45,0.5,it.z0,it.z1,it.c)+(it.back?box(it.x0,it.x1,0.5,0.95,it.z1-0.05,it.z1,it.c):'');},
 bars(it,ZB){let g=bq(ZB,it.x0,it.x1,it.y1-0.05,it.y1,'#2a2a30')+bq(ZB,it.x0,it.x1,it.y0,it.y0+0.05,'#2a2a30');for(let x=it.x0;x<=it.x1+0.001;x+=0.14)g+=bq(ZB,x-0.015,x+0.015,it.y0,it.y1,'#34343c');return g;},
 counterwin(it,ZB){ // bank/ticket counter with glass + grille on the back wall side
  let g=box(it.x0,it.x1,0,1.0,it.z0,it.z1,it.c)+box(it.x0-0.04,it.x1+0.04,1.0,1.06,it.z0-0.06,it.z1+0.02,mix(it.c,'#fff',0.2));
  g+=bq(it.z0,it.x0,it.x1,1.06,2.0,'#bfe0ea','opacity=".35"');for(let x=it.x0+0.1;x<it.x1;x+=0.1)g+=bq(it.z0,x,x+0.015,1.06,2.0,'#444','opacity=".6"');
  g+=bq(it.z0,it.x0,it.x1,2.0,2.1,'#3a3a42');return g;},
 tokenboard(it,ZB){const c=proj(it.x,it.y,ZB),s=FZ(ZB);return bq(ZB,it.x-0.45,it.x+0.45,it.y-0.2,it.y+0.2,'#15151c')+T(it.txt||'TOKEN 24',c[0],c[1]+0.07*s,0.2*s,'#ff5a3a',900);},
 cot(it){let g=box(it.x0,it.x1,0.3,0.4,it.z0,it.z1,'#cfd8dc');g+=box(it.x0,it.x1,0.4,0.5,it.z0,it.z1,'#f4f8fa');g+=box(it.x0+0.05,it.x0+0.45,0.5,0.6,it.z0+0.05,it.z0+0.4,'#fff');for(const xx of [it.x0,it.x1-0.05])for(const zz of [it.z0,it.z1-0.05])g+=box(xx,xx+0.05,0,0.3,zz,zz+0.05,'#8a9aa0');return g;},
 door(it,ZB){const m=(it.x0+it.x1)/2;return bq(ZB,it.x0-0.06,it.x1+0.06,0,it.y1+0.06,'#5a3a22')+bq(ZB,it.x0,it.x1,0,it.y1,it.c||'#8a5a34')+bq(ZB,m-0.015,m+0.015,0,it.y1,'#4a2a14')+bq(ZB,m+0.08,m+0.12,0.9,1.1,'#d4a94a');},
 train(it,ZB){ // train coach side seen from the platform: windows + door
  let g=bq(ZB,it.x0,it.x1,0.2,2.6,it.c||'#2a5a9a')+bq(ZB,it.x0,it.x1,1.2,1.3,'#f2c14e');for(let x=it.x0+0.2;x<it.x1-0.5;x+=0.9)g+=bq(ZB,x,x+0.6,1.4,2.2,'#bfe0ea')+bq(ZB,x+0.28,x+0.32,1.4,2.2,'#2a5a9a');
  return g;},
 tree(it){const b=proj(it.x,0,it.z),s=FZ(it.z);return `<rect x="${b[0]-0.09*s}" y="${b[1]-1.3*s}" width="${0.18*s}" height="${1.3*s}" fill="#6b4a2a"/><ellipse cx="${b[0]}" cy="${b[1]-1.9*s}" rx="${0.8*s}" ry="${0.7*s}" fill="#4a8a3a"/><ellipse cx="${b[0]-0.35*s}" cy="${b[1]-1.6*s}" rx="${0.5*s}" ry="${0.45*s}" fill="#5a9a44"/><ellipse cx="${b[0]+0.38*s}" cy="${b[1]-1.65*s}" rx="${0.5*s}" ry="${0.45*s}" fill="#3f7a32"/>`;},
 hut(it){const b=proj(it.x,0,it.z),s=FZ(it.z);return `<rect x="${b[0]-0.9*s}" y="${b[1]-1.0*s}" width="${1.8*s}" height="${1.0*s}" fill="#c9a070"/><path d="M${b[0]-1.1*s},${b[1]-1.0*s} L${b[0]},${b[1]-1.9*s} L${b[0]+1.1*s},${b[1]-1.0*s}Z" fill="#a8743e"/><rect x="${b[0]-0.18*s}" y="${b[1]-0.75*s}" width="${0.36*s}" height="${0.75*s}" fill="#5a3a22"/>`;},
 well(it){const b=proj(it.x,0,it.z),s=FZ(it.z);return `<rect x="${b[0]-0.45*s}" y="${b[1]-0.5*s}" width="${0.9*s}" height="${0.5*s}" fill="#9a9aa2"/><ellipse cx="${b[0]}" cy="${b[1]-0.5*s}" rx="${0.45*s}" ry="${0.12*s}" fill="#2a3a4a"/><rect x="${b[0]-0.5*s}" y="${b[1]-1.2*s}" width="${0.05*s}" height="${0.75*s}" fill="#6b4a2a"/><rect x="${b[0]+0.45*s}" y="${b[1]-1.2*s}" width="${0.05*s}" height="${0.75*s}" fill="#6b4a2a"/><rect x="${b[0]-0.55*s}" y="${b[1]-1.25*s}" width="${1.1*s}" height="${0.07*s}" fill="#6b4a2a"/>`;}
};
const sign=(txt,x0,x1,y0,y1,c,fg)=>({t:'sign',txt,x0,x1,y0,y1,c,fg});
Object.assign(ROOMS,{
 bank:{wall:'#dde6ee',side:'#c4d0dc',floor:'#9aa2a8',ceil:'#eef2f6',items:[
  sign('BANK',-0.8,0.8,2.2,2.75,'#1f4a8a'),{t:'clock',x:1.8,y:2.4,r:0.2},{t:'tokenboard',x:-1.4,y:2.2,txt:'TOKEN 24'},
  {t:'counterwin',x0:-2.5,x1:-0.4,z0:5.4,z1:6.0,c:'#7a5a3a'},{t:'counterwin',x0:0.4,x1:2.5,z0:5.4,z1:6.0,c:'#7a5a3a'},
  {t:'bench',x0:-1.4,x1:1.4,z0:3.4,z1:3.8,c:'#8a6a4a',front:true},{t:'plant',x:-2.4,z:4.0},{t:'bulb',x:0,z:3.8,drop:0.3}]},
 hotel:{wall:'#e8c9a0',side:'#d2b080',floor:'#8a5a3a',ceil:'#f2e2c4',items:[
  sign('RESTAURANT',-1.1,1.1,2.2,2.7,'#8a2a2a','#ffe39a'),{t:'window',x0:1.5,x1:2.4,y0:1.1,y1:2.1,curtain:'#c8402e'},{t:'frame',x0:-2.3,x1:-1.5,y0:1.3,y1:2.0},{t:'clock',x:0,y:1.9,r:0.2},
  {t:'door',x0:-0.5,x1:0.5,y1:1.9,c:'#7a4a2a'},{t:'table',x0:-2.4,x1:-1.2,z0:5.2,z1:5.8,c:'#a8743e',cloth:'#f4ecd8',dishes:2},{t:'table',x0:1.2,x1:2.4,z0:5.2,z1:5.8,c:'#a8743e',cloth:'#f4ecd8',dishes:2},
  {t:'table',x0:-0.9,x1:0.9,z0:3.4,z1:4.0,c:'#a8743e',cloth:'#c8402e',dishes:3,front:true},{t:'bulb',x:-1,z:3.8,drop:0.5},{t:'bulb',x:1,z:3.8,drop:0.5}]},
 hospital:{wall:'#e6f2f0',side:'#cde0de',floor:'#b8c8c8',ceil:'#f4faf8',items:[
  sign('CLINIC +',-0.8,0.8,2.2,2.7,'#2a8a6a'),{t:'clock',x:1.9,y:2.4,r:0.2},{t:'calendar',x:-2.0,y:1.8},{t:'frame',x0:0.8,x1:1.6,y0:1.3,y1:2.0},
  {t:'cot',x0:-2.2,x1:-0.6,z0:5.0,z1:6.0},{t:'desk',x0:0.6,x1:2.2,z0:5.2,z1:5.9,c:'#cfd8dc'},{t:'plant',x:2.4,z:4.2},
  {t:'bench',x0:-1.3,x1:0.9,z0:3.4,z1:3.8,c:'#5a8a9a',front:true},{t:'bulb',x:0,z:3.8,drop:0.2}]},
 station:{wall:'#d8d2c0',side:'#c2bba6',floor:'#8a8a86',ceil:'#e8e2d0',items:[
  sign('PLATFORM 2',-1.0,1.0,2.3,2.75,'#1a1a22','#ffd24a'),{t:'clock',x:-2.0,y:2.4,r:0.24},{t:'train',x0:-2.7,x1:2.7,c:'#2a5a9a'},
  {t:'bench',x0:-1.8,x1:0.0,z0:4.4,z1:4.9,c:'#6a4a2a',back:true},{t:'bench',x0:0.6,x1:2.4,z0:4.4,z1:4.9,c:'#6a4a2a',back:true},{t:'bulb',x:0,z:3.8,drop:0.3}]},
 mandir:{wall:'#f4dca0',side:'#e0c070',floor:'#d8c8a0',ceil:'#f6e8b8',items:[
  {t:'god',x:0,y:1.8},{t:'box',x0:-1.0,x1:1.0,y0:0,y1:0.9,z0:5.3,z1:6.1,c:'#c8402e'},{t:'lamp',x:-0.5,y:0.9,z:5.7},{t:'lamp',x:0.5,y:0.9,z:5.7},
  {t:'bars',x0:-2.7,x1:-1.4,y0:0,y1:2.3},{t:'bars',x0:1.4,x1:2.7,y0:0,y1:2.3},{t:'rug',x0:-1.4,x1:1.4,z0:3.4,z1:5.2,c:'#c8402e'},{t:'bulb',x:0,z:4,drop:0.8}]},
 police:{wall:'#d6dcc4',side:'#bfc6a8',floor:'#7a7a72',ceil:'#e2e6d2',items:[
  sign('POLICE',-0.8,0.8,2.2,2.7,'#1f3a6a'),{t:'clock',x:1.9,y:2.3,r:0.2},{t:'calendar',x:-2.0,y:1.8},{t:'bars',x0:-2.5,x1:-1.0,y0:0,y1:2.2},
  {t:'desk',x0:0.3,x1:2.3,z0:4.8,z1:5.6,c:'#5a4a3a'},{t:'shelf',x0:1.4,x1:2.6,y1:2.1,z0:5.8,z1:6.2,c:'#5a5a52'},{t:'bench',x0:-1.4,x1:0.6,z0:3.4,z1:3.8,c:'#6a5a44',front:true},{t:'bulb',x:0,z:3.8,drop:0.3}]},
 court:{wall:'#e6d8c0',side:'#cfbf9e',floor:'#6a4a32',ceil:'#efe4cc',items:[
  sign('SATYAMEV JAYATE',-1.2,1.2,2.25,2.7,'#5a3a22','#f2c14e'),{t:'clock',x:-2.0,y:2.4,r:0.22},{t:'frame',x0:1.5,x1:2.2,y0:1.4,y1:2.1},
  {t:'box',x0:-0.9,x1:0.9,y0:0,y1:1.15,z0:5.2,z1:6.0,c:'#6a4328'},{t:'box',x0:-0.9,x1:0.9,y0:1.15,y1:1.22,z0:5.15,z1:6.05,c:'#4a2a14'},
  {t:'bench',x0:-2.4,x1:-1.0,z0:3.6,z1:4.0,c:'#6a4328',front:true},{t:'bench',x0:1.0,x1:2.4,z0:3.6,z1:4.0,c:'#6a4328',front:true},{t:'bulb',x:0,z:3.8,drop:0.3}]},
 village:{outdoor(t){const hz=CAM.HZ;let g=SKY+`<rect x="-100" y="0" width="920" height="${hz}" fill="url(#skyD)"/>`;
   g+=`<ellipse cx="120" cy="${hz+4}" rx="300" ry="55" fill="#8aa86a" opacity=".7"/><ellipse cx="560" cy="${hz+4}" rx="340" ry="70" fill="#7a9a5a" opacity=".7"/>`;
   g+=fq(0,-60,60,1.3,80,'#86b04e','',0.5);for(let z=2;z<40;z*=1.5)g+=fq(0.001,-60,60,z,z*1.18,'#7aa444','',0.5);
   g+=fq(0.002,-1.3,1.3,1.3,80,'#b8905a','',0.5);g+=fq(0.003,-0.25,0.25,1.3,80,'#a67f4a','',0.5);return g;},
  items:[{t:'tree',x:-4,z:9},{t:'tree',x:5,z:11},{t:'hut',x:-2.9,z:7},{t:'well',x:3.2,z:6.4},{t:'tree',x:2.6,z:16},{t:'hut',x:7,z:14}]},
 car:{outdoor(t){const hz=CAM.HZ;let g=SKY+`<rect width="720" height="1280" fill="#1a1a1e"/><rect x="40" y="260" width="640" height="${hz-200}" fill="url(#skyD)"/>`;
   g+=`<path d="M40,${hz} L680,${hz} L680,${hz+120} L40,${hz+120}Z" fill="#7a9a5a"/>`;
   const pr=(X,Z)=>[360+900*X/Z,hz+900*1.0/Z];const a=pr(-2.2,1.5),b=pr(2.2,1.5),c=pr(0.3,30),d=pr(-0.3,30);g+=`<path d="M${a[0]},${a[1]+(t*40%60)*0} L40,${hz+240} L680,${hz+240} L${b[0]},${b[1]} L${360+14},${hz} L${360-14},${hz}Z" fill="#6a6a70"/>`;
   for(let k=0;k<8;k++){const z=2+((k*1.2+t*6)%9);const y=hz+900/z*0.9;g+=`<rect x="${360-4*900/z/20}" y="${y}" width="${8*900/z/20}" height="${14*900/z/20}" fill="#f4f0e0"/>`;}
   g+=`<path d="M40,260 L40,${hz+240} L90,${hz+240} L120,300 L600,300 L630,${hz+240} L680,${hz+240} L680,260Z" fill="#2a2a32"/>`;return g;},
  outdoorFront(t){let g=`<path d="M0,${CAM.HZ+250} Q360,${CAM.HZ+150} 720,${CAM.HZ+250} L720,1280 L0,1280Z" fill="#3a3a44"/><rect x="0" y="${CAM.HZ+250}" width="720" height="30" fill="#2a2a32"/>`;
   g+=`<ellipse cx="560" cy="${CAM.HZ+330}" rx="110" ry="110" fill="none" stroke="#1a1a20" stroke-width="22"/><ellipse cx="560" cy="${CAM.HZ+330}" rx="30" ry="30" fill="#2a2a32"/>`;return g;},items:[]}
});
// village/car items are drawn by drawItem via ITEMX (so they use perspective 'proj')
// ---------- phone chat shot ----------
function wrap(txt,n){const w=txt.split(' ');const L=[];let c='';for(const x of w){if((c+' '+x).trim().length>n){L.push(c.trim());c=x;}else c+=' '+x;}if(c.trim())L.push(c.trim());return L;}
window.shotPhone=function(s,t){
  const bg=s.bg?bgPlace(s.bg,t,{}):null;let g=bg?(typeof bg==='string'?bg:bg.back):`<rect width="720" height="1280" fill="#c9b99a"/>`;
  g+=`<rect width="720" height="1280" fill="#2a1a10" opacity=".35"/>`;
  const x=130,y=150,w=460,h=760;
  g+=`<rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="52" fill="#15151a"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="40" fill="#e8dfd0"/>`;
  g+=`<path d="M${x},${y+40} Q${x},${y} ${x+40},${y} L${x+w-40},${y} Q${x+w},${y} ${x+w},${y+40} L${x+w},${y+96} L${x},${y+96}Z" fill="#1f6a5a"/><circle cx="${x+50}" cy="${y+50}" r="24" fill="#f2c14e"/>`;
  g+=`<text x="${x+90}" y="${y+60}" font-size="28" font-weight="800" fill="#fff" font-family="Noto Sans Devanagari,Arial,sans-serif">${s.who||'Maa'}</text>`;
  let yy=y+130;const msgs=(s.msgs||[]).filter(m=>t>=(m.at||0));
  for(const m of msgs){const age=Math.min(1,(t-(m.at||0))/0.25);const L=wrap(m.text,21),bw=Math.min(380,Math.max(...L.map(l=>l.length))*15+36),bh=L.length*30+22;
    const out=m.from==='out',bx=out?x+w-bw-16:x+16;
    g+=`<g opacity="${age}" transform="translate(0,${(1-age)*14})"><rect x="${bx}" y="${yy}" width="${bw}" height="${bh}" rx="16" fill="${out?'#d9f2c4':'#fff'}"/>`;
    L.forEach((l,i)=>g+=`<text x="${bx+16}" y="${yy+32+i*30}" font-size="24" fill="#222" font-family="Noto Sans Devanagari,Arial,sans-serif">${l}</text>`);
    g+=`</g>`;yy+=bh+14;}
  return g;};
})();
