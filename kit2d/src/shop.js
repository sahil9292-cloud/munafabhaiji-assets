/* kit2d/src/shop.js -- extra shot types (window.EXTRA): shop (room + people that walk in/out), split (two shops side by side), facade (street front of the shop), plain (paper bg for cards)
   shop: {room:'darzi', people:[{char,over,x|x0,x1,z0,z1,ta,tb (move window),in,out,talk,tt0,tt1,look}], sew:true|[t0,t1], push, zoom,fx,fy}
   split: {left:{room,people},right:{room,people}}   facade: {walkers:[{char,x0,x1,ta,tb,face}], sew:true, shutter:[t0,t1]} */
window.EXTRA=window.EXTRA||{};
(function(){
 const ez=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
 function peopleSVG(list,t,stride){
  const L=(list||[]).filter(p=>(p.in==null||t>=p.in)&&(p.out==null||t<p.out)).map(p=>{
   const ta=p.ta==null?0:p.ta,tb=p.tb==null?ta:p.tb,k=tb>ta?Math.min(1,Math.max(0,(t-ta)/(tb-ta))):1,e=ez(k);
   const x0=p.x0==null?(p.x||0):p.x0,x1=p.x1==null?(p.x||0):p.x1,z0=p.z0==null?(p.z||3.0):p.z0,z1=p.z1==null?z0:p.z1;
   return{p,P:getChar(p.char,p.over),Z:z0+(z1-z0)*e,X:x0+(x1-x0)*e,mv:k>0&&k<1};}).sort((a,b)=>b.Z-a.Z);
  return L.map(({p,P,Z,X,mv})=>walkBody(P,{Zc:Z,Xc:X,t:t+(p.toff||0),walk:mv,talk:p.talk,t0:p.tt0,t1:p.tt1,glance:p.look||0,stride:stride||0.38})).join('');}
 function sewing(s,t){const v=s.sew;return v===true||(Array.isArray(v)&&t>=v[0]&&t<=v[1]);}
 function shopInner(s,t){window.CURT=t;window.SEW=sewing(s,t);const R=room(s.room||'darzi',t,{});roomCam();
  const P=s.par;if(!P)return R.back+peopleSVG(s.people,t,s.stride)+R.front;
  // parallax: far wall moves least, people medium, counter + foreground most (depth feel). par:{dx} = total sideways camera travel in px
  const dx=(P.dx||0)*(ez(Math.min(1,t/s.dur))-0.5);
  const shaft=`<polygon points="300,320 420,320 600,990 110,990" fill="#fff3c0" opacity=".17"/>`;
  let coin='';if(s.coin){const c=s.coin,k=Math.min(1,Math.max(0,(t-c.t0)/0.45));if(t>=c.t0){const y=c.y0+(c.y1-c.y0)*k*k-(k>=1?Math.abs(Math.sin((t-c.t0-0.45)*14))*26*Math.max(0,1-(t-c.t0-0.45)/0.5):0);coin=`<g transform="translate(${c.x},${y})"><circle r="24" fill="#f2c14e" stroke="#7a5a1a" stroke-width="4"/><text y="9" text-anchor="middle" font-size="24" font-weight="800" fill="#6B2234">\u20B91</text></g>`;}}
  let fg='';if(s.fg){fg=`<defs><filter id="fgb"><feGaussianBlur stdDeviation="6"/></filter></defs><g filter="url(#fgb)" transform="translate(${-dx*2.2-170},0)"><line x1="-40" y1="190" x2="330" y2="190" stroke="#3a2a20" stroke-width="10"/><line x1="110" y1="190" x2="110" y2="225" stroke="#3a2a20" stroke-width="6"/><path d="M20,235 L110,225 L200,235 L250,300 L205,330 L180,305 L185,620 L35,620 L40,305 L15,330 L-30,300Z" fill="#a8452e" opacity=".92"/></g>`;}
  return `<g transform="translate(${-dx*0.45},0)">${R.back}${shaft}</g><g transform="translate(${-dx},0)">${peopleSVG(s.people,t,s.stride)}</g><g transform="translate(${-dx*1.8},0)">${R.front}${coin}</g>${fg}`;}
 function zoomWrap(g,s,t){const dl=1+(s.push==null?0.04:s.push)*ez(Math.min(1,t/s.dur));
  if(s.zoom){const fx=s.fx==null?360:s.fx,fy=s.fy==null?560:s.fy,zz=1+(s.zoom-1)*ez(Math.min(1,t/Math.min(s.dur,2.0)));return `<g transform="translate(360,620) scale(${zz*dl}) translate(${-fx},${-fy})">${g}</g>`;}
  return `<g transform="translate(360,560) scale(${dl}) translate(-360,-560)">${g}</g>`;}
 EXTRA.shop=(s,t)=>zoomWrap(shopInner(s,t),s,t);
 EXTRA.split=(s,t)=>{const A=shopInner(Object.assign({dur:s.dur},s.left),t),B=shopInner(Object.assign({dur:s.dur},s.right),t);
  return `<defs><clipPath id="spl"><rect x="0" y="0" width="357" height="1280"/></clipPath><clipPath id="spr"><rect x="363" y="0" width="357" height="1280"/></clipPath></defs>
  <g clip-path="url(#spl)"><g transform="translate(-180,0)">${A}</g><rect width="357" height="1280" fill="#4a5568" opacity=".22"/></g><g clip-path="url(#spr)"><g transform="translate(180,0)">${B}</g></g><rect x="357" y="0" width="6" height="1280" fill="#2B1D14"/>`;};
 EXTRA.plain=(s,t)=>{let g=`<rect width="720" height="1280" fill="${s.bg||'#ecdfc4'}"/>`;for(let k=0;k<9;k++){g+=`<circle cx="${(k*211)%720}" cy="${((k*397)%1000)+90}" r="${60+(k*23)%80}" fill="#fff6e0" opacity=".28"/>`;}return g+`<rect x="0" y="900" width="720" height="380" fill="#e0d0ac" opacity=".5"/>`;};
 EXTRA.facade=(s,t)=>{ // OUTSIDE view: street + open-front shop. Customers (sideChar) stand on the footpath at the counter; Mohan works inside.
  window.CURT=t;window.SEW=sewing(s,t);
  let g=`<g filter="url(#bdof)" transform="translate(360,660) scale(1.2) translate(-360,-560)">${world(t,{time:'day',speed:0.2,set:'bazaar'})}</g>`;
  g+=`<rect x="0" y="890" width="720" height="390" fill="#8a8a94"/><rect x="0" y="890" width="720" height="22" fill="#c9bfa8"/><rect x="0" y="1210" width="720" height="70" fill="#7a7a84"/>`;
  g+=`<rect x="0" y="290" width="720" height="610" fill="#e9d5a8"/><rect x="0" y="290" width="720" height="14" fill="#b9a070"/>`;
  for(let y=330;y<890;y+=46)g+=`<line x1="0" y1="${y}" x2="720" y2="${y}" stroke="#d8c394" stroke-width="2"/>`;
  const OX=215,OY=450,OW=505,OH=440;
  g+=`<rect x="${OX-14}" y="${OY-14}" width="${OW+14}" height="${OH+14}" fill="#5a3a22"/>`;
  roomCam();const R=room('darzifront',t,{}),mo=getChar('dukaandar',{top:{type:'shirt',c:'#d98b3a'}}),mt=s.mtalk||[0,0];
  const body=walkBody(mo,{Zc:3.3,Xc:-0.2,t,walk:false,talk:t>=mt[0]&&t<mt[1],t0:mt[0],t1:mt[1]});
  g+=`<clipPath id="opn"><rect x="${OX}" y="${OY}" width="${OW}" height="${OH}"/></clipPath><g clip-path="url(#opn)"><g transform="translate(${OX+OW*0.52},${OY+OH*0.66}) scale(0.82) translate(-360,-560)">${R.back}${body}${R.front}</g></g>`;
  const sh=s.shutter,k=sh?Math.min(1,Math.max(0,(t-sh[0])/Math.max(0.01,sh[1]-sh[0]))):1,hh=(sh?(1-ez(k)):0)*OH;
  g+=`<g clip-path="url(#opn)"><rect x="${OX}" y="${OY}" width="${OW}" height="${hh+36}" fill="#9aa3ad"/>`;for(let y=OY+10;y<OY+hh+32;y+=18)g+=`<line x1="${OX}" y1="${y}" x2="${OX+OW}" y2="${y}" stroke="#7a838d" stroke-width="3"/>`;g+=`</g>`;
  g+=`<rect x="${OX-14}" y="${OY-54}" width="${OW+14}" height="40" fill="#8a9aa4"/><rect x="${OX-14}" y="880" width="${OW+14}" height="26" fill="#6b4a2a"/>`;
  g+=`<rect x="30" y="318" width="660" height="112" rx="14" fill="#6b2234" stroke="#f6d36a" stroke-width="5"/><text x="360" y="394" text-anchor="middle" font-size="68" font-weight="900" fill="#f6d36a">MOHAN TAILORS</text>`;
  const sw=Math.sin(t*2.3)*2.2*Math.max(0.4,1-t/4);
  g+=`<g transform="rotate(${sw} 105 450)"><line x1="30" y1="450" x2="50" y2="560" stroke="#3a2a20" stroke-width="5"/><line x1="180" y1="450" x2="160" y2="560" stroke="#3a2a20" stroke-width="5"/><rect x="10" y="556" width="190" height="290" rx="16" fill="#6b4a2a"/><rect x="19" y="565" width="172" height="272" rx="10" fill="#f3e7cf" stroke="#2B1D14" stroke-width="3"/><text x="105" y="615" text-anchor="middle" font-size="25" font-weight="800" fill="#2B1D14">KOI BHI</text><text x="105" y="645" text-anchor="middle" font-size="25" font-weight="800" fill="#2B1D14">KAPDA</text><text x="105" y="690" text-anchor="middle" font-size="23" font-weight="800" fill="#2B1D14">BUTTON SIRF</text><text x="105" y="800" text-anchor="middle" font-size="104" font-weight="900" fill="#6B2234">\u20B91</text></g>`;
  for(const w of (s.walkers||[])){const ta=w.ta||0,tb=w.tb==null?1:w.tb,k2=Math.min(1,Math.max(0,(t-ta)/Math.max(0.01,tb-ta))),x=w.x0+(w.x1-w.x0)*ez(k2),mv=k2>0&&k2<1&&w.x1!==w.x0;
   g+=sideChar(getChar(w.char,w.over),{x,y:w.y||1015,ppm:w.ppm||205,t:t+(w.toff||0),face:w.face||((w.x1>=w.x0)?1:-1),pose:mv?'walk':'stand',stride:0.32});}
  return zoomWrap(g,s,t);};
})();
