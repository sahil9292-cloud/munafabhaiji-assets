/* kit2d/src/shots.js -- INDEX
   buildScene(json)  frame(i)   -> window API used by runner.html
   shot types:
     closeup      {place:'room:chai'|'room:living'..|'street', char, dur, text, prop:'kulhad'|'phone'|'none', talk:true, push:0.1, time:'dusk'}
     walk_street  {char, dur, text, time:'dusk|day|night', walk:true, speed:1.2, shopsL, shopsR}
     wide_room    {place:'room:living'.., char, dur, text, talk:true, stand:'walk'|'stand', x:0, z:4.2}
   Scene JSON: {"fps":30,"edge":true,"mark":"MunafaBhaiJi","shots":[ ... ]}   characters = PRESETS names (override with "over":{...})
*/
let SCENE=null,SHOTS=[],TOTAL=0;
function buildScene(sc){SCENE=sc;SHOTS=[];let f0=0;const fps=sc.fps||30;for(const s of sc.shots){const n=Math.round(s.dur*fps);SHOTS.push({s,f0,f1:f0+n});f0+=n;}TOTAL=f0;return{total:TOTAL,fps};}

function bgPlace(place,t,o){ // returns {back,front} using CAM already set by the generator
  if(place&&place.startsWith('room:'))return room(place.slice(5),t,o);
  return{back:world(t,o),front:''};
}
function shotCloseup(s,t,P){
  const push=1+(s.push==null?0.10:s.push)*ease(t/s.dur),cs=1+0.16*ease(t/s.dur);
  const place=s.place||'room:living';const bgo={time:s.time||'dusk',speed:0.3};
  const R=bgPlace(place,t,bgo);
  // the room/street is a wide picture: zoom into the part behind the speaker (DOF blur) so the walls look like a close-up backdrop
  const zoom=s.zoom||(place.startsWith('room:')?2.1:1.0),fx=s.fx==null?360:s.fx,fy=s.fy==null?(place.startsWith('room:')?480:560):s.fy;
  let o=`<g transform="translate(${CAMX(s)},${620}) scale(${push*zoom}) translate(${-fx},${-fy})" filter="url(#bdof)">${R.back}</g>`;
  const ex=expr(t,{talk:s.talk,t0:s.t0,t1:s.t1});const CX=345,sway=Math.sin(t*1.1)*3,tilt=Math.sin(t*0.9)*1.1+0.6+(s.rot||0)*ease(Math.min(1,t/0.6)),headY=450-Math.sin(t*2*Math.PI*0.3)*2.5+(s.dy||0)*ease(Math.min(1,t/0.6));
  let c=`<g transform="translate(${CX},610) scale(${cs}) translate(${-CX},-610)">`;
  c+=closeupBody(P,t,{prop:s.prop&&s.prop!=='none'});
  c+=closeupProp(P,s.prop,t);
  c+=`<g transform="translate(${CX+sway},${headY}) rotate(${tilt}) scale(${P.faceW*P.headScale},${P.headScale})">${headFront(P,ex)}</g>`;
  c+='</g>';
  return o+c;
}
function CAMX(s){return 360;}
function crewBody(s,t,zOf){ // s.crew:[{char,x,z,talk,t0,t1,toff,over}] drawn far->near
  const L=s.crew.map(m=>({m,P:getChar(m.char,m.over),Zc:zOf(m,t)})).sort((a,b)=>b.Zc-a.Zc);
  return L.map(({m,P,Zc})=>m.sit?seatedBody(P,{Zc,Xc:m.x||0,t:t+(m.toff||0),talk:m.talk,t0:m.t0,t1:m.t1,glance:m.look||0,lean:m.lean||0}):walkBody(P,{Zc,Xc:m.x||0,t:t+(m.toff||0),walk:s.walk,talk:m.talk,t0:m.t0,t1:m.t1,stride:s.stride})).join('');
}
function shotGossip(s,t){ // front view: friends sit on a bench at a chai stall on the LEFT sidewalk (camera panned left, road visible on the right)
  const o={time:s.time||'day',speed:0,set:s.set};let g=world(t,o);streetSetup(o);
  const fz=s.fz||8.2,fxc=s.fxc==null?-3.0:s.fxc;
  g+=chaiStall(fxc,fz+1.1,t);
  const Xw=s.wx==null?0.75:s.wx;
  if(!s.noWalker){const WP=getChar(s.walker||'munafa',s.walkerOver);const Zw=(s.z0||12.5)-(s.approach==null?1.44:s.approach)*t;g+=walkBody(WP,{Zc:Zw,Xc:Xw,t,walk:true,stride:s.stride});}
  g+=benchSVG(fxc-0.95,fxc+0.95,fz);
  const fr=s.friends||[];
  fr.forEach((m,i)=>{const X=fxc+(i-(fr.length-1)/2)*0.45;const look=m.look!=null?m.look:0;
    g+=seatedBody(getChar(m.char,m.over),{Zc:fz,Xc:X,t:t+(m.toff||0),talk:m.talk,t0:m.t0,t1:m.t1,glance:look,lean:m.lean||0});});
  return `<g transform="translate(${s.pan==null?330:s.pan},0)">${g}</g>`;
}

/* ---- storyboard pair: "main POV" and "friends POV", linked by shaded side-view figures ---- */
function shotSBWide(s,t){ // camera on the road facing the sidewalk: friends + stall FRONT view; main character passes as a shaded SIDE figure
  const ppm=SIDE.PPM,tt=t+(s.tshift||0);let g=sideStreet(tt,{time:s.time||'day',set:s.set||'bazaar'});
  const sx=s.stallX==null?350:s.stallX;g+=sideStall(sx,tt,s.owner);
  const bx=s.benchX==null?130:s.benchX,FP=SIDE.FOOT,fr=s.friends||[];
  if(!s.noExtras){const e1=getChar('bhabhi'),e2=getChar('dadi');const ex1=((tt*34+40)%900)-120,ex2=620-((tt*22+100)%900);g+=sideChar(e1,{x:ex1,y:FP+12,ppm:ppm*0.9,t:tt,face:1,pose:'walk',stride:0.3});g+=sideChar(e2,{x:ex2,y:FP+10,ppm:ppm*0.86,t:tt+0.3,face:-1,pose:'walk',stride:0.26});}
  g+=`<rect x="${bx-60}" y="${FP-0.46*ppm}" width="${(fr.length-1)*66+120}" height="10" rx="3" fill="#8a5a34" stroke="#5a3a20" stroke-width="2"/>`;
  const keep={F:CAM.F,HZ:CAM.HZ,CAMH:CAM.CAMH};CAM.F=1040;CAM.CAMH=1.4;CAM.HZ=FP-ppm*1.4;
  fr.forEach((m,i)=>{const X=(bx+i*66-360)/ppm;g+=seatedBody(getChar(m.char,m.over),{Zc:1040/ppm,Xc:X,t:tt+(m.toff||0),talk:m.talk,t0:m.t0,t1:m.t1,glance:m.look||0,lean:m.lean||0,hold:m.hold,gest:m.gest});});
  CAM.F=keep.F;CAM.HZ=keep.HZ;CAM.CAMH=keep.CAMH;
  g+=`<g transform="translate(360,${FP+SIDE.DOWN}) scale(${SIDE.ZOOM}) translate(-360,${-FP})">`.replace(/^/,'')?'':'';
  const WP=getChar(s.walker||'munafa',s.walkerOver),wp=ppm*1.12;
  const wx=s.wx==null?-80:s.wx;
  const fig=sideChar(WP,{x:wx,y:SIDE.ROAD-12,ppm:wp,t:tt,face:1,pose:'walk'});
  g+=fig;
  return `<g transform="translate(360,${SIDE.FOOT+SIDE.DOWN}) scale(${SIDE.ZOOM}) translate(-360,${-SIDE.FOOT})">${g}</g>`;
}
function shotSBMain(s,t){ // camera on the street looking along it: main character FRONT view; friends at the stall on the left sidewalk seen in SIDE view (shaded)
  const o={time:s.time||'day',speed:0,set:s.set||'food'};let g=world(t,o);streetSetup(o);
  const Z0=s.sz||8.0,XS=-3.15;
  // stall seen obliquely: counter box + fascia facing the road
  g+=box(XS-0.95,XS-0.1,0,0.98,Z0+0.2,Z0+2.2,'#a8743e');
  g+=wq(XS+0.0,Z0,Z0+2.4,2.2,2.5,'#c8402e')+wq(XS+0.0,Z0+0.3,Z0+0.8,2.2,2.5,'#f4efe0')+wq(XS+0.0,Z0+1.3,Z0+1.8,2.2,2.5,'#f4efe0');
  g+=wq(XS+0.0,Z0+0.5,Z0+1.9,1.7,2.15,'#2a2f48')+wtext(XS+0.0,Z0+0.5,Z0+1.9,1.78,0.3,'CHAI','#f6d36a',-1);
  for(const zz of [Z0,Z0+2.3])g+=box(XS-0.04,XS+0.04,0,2.25,zz,zz+0.08,'#5a3c24');
  // bench along the kerb, friends seated in profile facing the road (staggered in depth)
  const fr=s.friends||[];
  g+=benchSVG(-3.0,-2.5,Z0+1.1)+box(-3.0,-2.5,0.42,0.47,Z0+0.2,Z0+2.1,'#8a5a34');
  fr.slice().reverse().forEach((m,ri)=>{const i=fr.length-1-ri,Z=Z0+0.45+i*0.65;
    g+=seatedBody(getChar(m.char,{...(m.over||{}),turn:0.85}),{Zc:Z,Xc:-2.75,t:t+(m.toff||0),talk:m.talk,t0:m.t0,t1:m.t1,hold:m.hold,gest:m.gest,steam:false});});
  const WP=getChar(s.walker||'munafa',s.walkerOver);
  const Zw=s.wz||4.6;g+=walkBody(WP,{Zc:Zw-0.24*t,Xc:s.wxm==null?-0.3:s.wxm,t,walk:true,glance:s.glance==null?-3:s.glance});
  return `<g transform="translate(${s.pan==null?150:s.pan},0)">${g}</g>`;
}
function shotShadow(s,t){ // side-on silhouette cutaway: main character walks past as a dark shadow
  const tt=t+(s.tshift||0),ppm=s.ppm||200,WP=getChar(s.walker||'munafa',s.walkerOver),S=ppm*WP.height/1.7;
  let g=sideStreet(tt,{time:s.time||'day',set:s.set});
  g+=`<rect width="720" height="1280" fill="#fff3da" opacity=".62"/>`;
  const wx=(s.x0==null?-90:s.x0)+1.426*S*t,wy=s.y||770;
  const fig=sideChar(WP,{x:wx,y:wy,ppm,t,face:1,pose:'walk'});
  g+=`<g transform="translate(0,${wy*2}) scale(1,-0.28) translate(0,${-wy*0})" opacity=".0"></g>`;
  g+=`<g filter="url(#sil)" opacity=".92"><g transform="translate(0,${wy}) scale(1,-0.22) translate(0,${-wy})" opacity=".35">${fig}</g>${fig}</g>`;
  return g;
}
function shotWalkStreet(s,t,P){
  if(s.crew){const o={time:s.time||'dusk',speed:s.speed||1.2,set:s.set};return world(t,o)+crewBody({...s,walk:true},t,(m)=>(m.z||5.6)-(s.approach==null?0.24:s.approach)*t);}
  const o={time:s.time||'dusk',speed:s.speed||1.2,set:s.set,shopsL:s.shopsL,shopsR:s.shopsR};
  const bg=world(t,o);
  const Zc=(s.z0||5.6)-(s.approach==null?0.24:s.approach)*t,Xc=s.x==null?-0.75:s.x;
  return bg+walkBody(P,{Zc,Xc,t,walk:s.walk!==false,talk:s.talk,t0:s.t0,t1:s.t1,stride:s.stride});
}
function shotWideRoom(s,t,P){
  const place=s.place||'room:living';const R=bgPlace(place,t,{});roomCam();
  if(s.crew){const dl=1+(s.push==null?0.05:s.push)*ease(t/s.dur);return `<g transform="translate(360,560) scale(${dl}) translate(-360,-560)">${R.back}${crewBody({...s,walk:false},t,(m)=>m.z||3.7)}${R.front}</g>`;}
  const Zc=s.z||3.7,Xc=s.x==null?0:s.x;
  const body=walkBody(P,{Zc,Xc,t,walk:s.stand==='walk',talk:s.talk,t0:s.t0,t1:s.t1});
  const dolly=1+(s.push==null?0.05:s.push)*ease(t/s.dur);
  return `<g transform="translate(360,560) scale(${dolly}) translate(-360,-560)">${R.back}${body}${R.front}</g>`;
}

window.KIT={buildScene,get total(){return TOTAL;}};
window.frame=function(i){
  const fps=SCENE.fps||30;const sh=SHOTS.find(x=>i>=x.f0&&i<x.f1)||SHOTS[SHOTS.length-1];const s=sh.s;const t=(i-sh.f0)/fps;
  const P=getChar(s.char||(s.crew&&s.crew[0].char)||'munafa',s.over);let g='';
  seed(1);window.CURT=t;window.SEW=false;
  const hand=1.4*Math.sin(t*2.3),hv=1.2*Math.sin(t*3.1);
  if(s.type==='sb_wide'||s.type==='sb_main'){g=(s.type==='sb_wide'?shotSBWide:shotSBMain)(s,t);if(s.zoom){const fx=s.fx==null?360:s.fx,fy=s.fy==null?560:s.fy,zz=s.zoom;g=`<g transform="translate(360,620) scale(${zz}) translate(${-fx},${-fy})">${g}</g>`;}}else if(s.type==='shadow'){g=shotShadow(s,t);}else if(s.type==='side_street'){g=shotSideStreet(s,t+(s.tshift||0));if(s.zoom){const fx=s.fx==null?200:s.fx,fy=s.fy==null?560:s.fy,zz=s.zoom*(1+0.05*ease(t/s.dur));g=`<g transform="translate(360,620) scale(${zz}) translate(${-fx},${-fy})">${g}</g>`;}}else if(s.type==='gossip'){g=shotGossip(s,t+(s.tshift||0));if(s.zoom){const fx=s.fx==null?170:s.fx,fy=s.fy==null?560:s.fy,zz=s.zoom*(1+0.06*ease(t/s.dur));g=`<g transform="translate(360,620) scale(${zz}) translate(${-fx},${-fy})">${g}</g>`;}}else if(s.type==='phone_chat')g=shotPhone(s,t);else if(window.EXTRA&&EXTRA[s.type])g=EXTRA[s.type](s,t,P);else if(s.type==='closeup')g=shotCloseup(s,t,P);else if(s.type==='walk_street')g=shotWalkStreet(s,t,P);else if(s.type==='wide_room')g=shotWideRoom(s,t,P);
  document.getElementById('root').innerHTML=`<g transform="translate(${hand},${hv})">${g}</g>`;
  document.getElementById('edge').innerHTML=SCENE.edge===false?'':paperEdge(SCENE.edgeW);
  if(window.OV&&SCENE.caps){document.getElementById('ov').innerHTML=OV.shotOv(s,t);document.getElementById('cr').innerHTML=OV.credits(i,fps,SCENE);document.getElementById('sub').innerHTML='';document.getElementById('mark').textContent='';}else{document.getElementById('ov').innerHTML='';document.getElementById('sub').innerHTML=subtitle(s.text,s.subY||840);document.getElementById('mark').textContent=SCENE.mark||'';}
};
