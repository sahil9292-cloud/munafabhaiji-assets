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
  const ex=expr(t,{talk:s.talk,t0:s.t0,t1:s.t1});const CX=345,sway=Math.sin(t*1.1)*3,tilt=Math.sin(t*0.9)*1.1+0.6,headY=450-Math.sin(t*2*Math.PI*0.3)*2.5;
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
  return L.map(({m,P,Zc})=>walkBody(P,{Zc,Xc:m.x||0,t:t+(m.toff||0),walk:s.walk,talk:m.talk,t0:m.t0,t1:m.t1,stride:s.stride})).join('');
}
function shotGossip(s,t){ // main character walks past; friends sit on a bench at a chai stall and talk about him
  const o={time:s.time||'day',speed:0,set:s.set};let g=world(t,o);streetSetup(o);
  const fz=s.fz||5.8,fxc=s.fxc==null?-0.85:s.fxc;
  g+=chaiStall(fxc,fz+1.1,t);
  const WP=getChar(s.walker||'munafa',s.walkerOver);
  const Zw=(s.z0||12.5)-(s.approach==null?1.44:s.approach)*t,Xw=s.wx==null?1.05:s.wx;
  g+=walkBody(WP,{Zc:Zw,Xc:Xw,t,walk:true,stride:s.stride});
  g+=benchSVG(fxc-0.95,fxc+0.95,fz);
  const fr=s.friends||[];
  fr.forEach((m,i)=>{const X=fxc+(i-(fr.length-1)/2)*0.45;const look=Math.max(-2.5,Math.min(4.2,(Xw-X)*2.2));
    g+=seatedBody(getChar(m.char,m.over),{Zc:fz,Xc:X,t:t+(m.toff||0),talk:m.talk,t0:m.t0,t1:m.t1,glance:m.away?-3:look,lean:m.away?0:Math.min(3,(Xw-fxc)*1.2)});});
  return g;
}
function shotSideStreet(s,t){ // side-on street: stall on footpath, friends on stools (profile), main character walks past on the road
  const ppm=SIDE.PPM,time=s.time||'day';let g=sideStreet(t,{time,set:s.set});
  const sx=s.stallX==null?430:s.stallX;g+=sideStall(sx,t,s.owner);
  const fr=(s.friends||[]).map((m,i)=>({m,i,x:(s.benchX==null?150:s.benchX)+i*s.gapX||(s.benchX||150)+i*50,y:SIDE.FOOT+i*8}));
  const WP=getChar(s.walker||'munafa',s.walkerOver),wsc=WP.height/1.7,wS=ppm*1.1*wsc,spd=1.426*wS;
  const wx=(s.wx0==null?-110:s.wx0)+spd*t,wy=SIDE.ROAD-12;
  for(const f of fr){const gx=f.x,P=getChar(f.m.char,f.m.over),dxw=wx-gx;
    g+=stoolSVG(gx+8,f.y);
    const look=(Math.abs(dxw)<330&&!f.m.away)?(dxw>0?1:-1):1;
    g+=sideChar(P,{x:gx,y:f.y,ppm,t:t+(f.m.toff||0),face:1,pose:'sit',talk:f.m.talk,t0:f.m.t0,t1:f.m.t1,headFace:look});}
  g+=sideChar(WP,{x:wx,y:wy,ppm:ppm*1.1,t,face:1,pose:'walk',stride:s.stride});
  return `<g transform="translate(360,${SIDE.FOOT+SIDE.DOWN}) scale(${SIDE.ZOOM}) translate(-360,${-SIDE.FOOT})">${g}</g>`;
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
  seed(1);
  const hand=1.4*Math.sin(t*2.3),hv=1.2*Math.sin(t*3.1);
  if(s.type==='side_street'){g=shotSideStreet(s,t+(s.tshift||0));if(s.zoom){const fx=s.fx==null?200:s.fx,fy=s.fy==null?560:s.fy,zz=s.zoom*(1+0.05*ease(t/s.dur));g=`<g transform="translate(360,620) scale(${zz}) translate(${-fx},${-fy})">${g}</g>`;}}else if(s.type==='gossip'){g=shotGossip(s,t+(s.tshift||0));if(s.zoom){const fx=s.fx==null?170:s.fx,fy=s.fy==null?560:s.fy,zz=s.zoom*(1+0.06*ease(t/s.dur));g=`<g transform="translate(360,620) scale(${zz}) translate(${-fx},${-fy})">${g}</g>`;}}else if(s.type==='closeup')g=shotCloseup(s,t,P);else if(s.type==='walk_street')g=shotWalkStreet(s,t,P);else if(s.type==='wide_room')g=shotWideRoom(s,t,P);
  document.getElementById('root').innerHTML=`<g transform="translate(${hand},${hv})">${g}</g>`;
  document.getElementById('edge').innerHTML=SCENE.edge===false?'':paperEdge();
  document.getElementById('sub').innerHTML=subtitle(s.text,840);
  document.getElementById('mark').textContent=SCENE.mark||'';
};
