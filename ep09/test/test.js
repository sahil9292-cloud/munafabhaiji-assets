/* Ep 09 test: voice lines 10-12 (cartoon -> paper insert -> cartoon). Load after scenes.js and paper.js */
const VO=window.VOENV; /* per-30fps-frame loudness 0..1 */
const talkAt=(T,a,b)=>(T>=a&&T<=b)?Math.min(1,(VO[Math.round(T*30)]||0)*1.6):0;
const blink=T=>{const u=(T+.7)%2.9;return u<.14?Math.max(.08,Math.abs(u-.07)/.07):1;};
const zoom=(c,k,cx,cy)=>`<g transform="translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})">${c}</g>`;
/* arm that starts at the shoulder of a bust (no floating forearm) */
function armOn(n,sh,el,wr,mode){const P=who(n),c=P.top.c;return {a:seg([sh,el,wr],46,P.skin)+seg([sh,el],66,c),h:hand(P,wr[0],wr[1],angTo(el,wr),1.15,mode)};}
const shopFront=()=>R(0,890,720,30,6,'#6a4224')+R(0,918,720,362,0,'#9a6434');
function sonuLaugh(T){const bob=Math.sin(T*13)*5*(T<1.0?1:.3);let g=streetPart(0)+R(0,330,190,530,0,'#d9a98a')+R(40,380,90,110,8,'#5a7a9a');
 g+=bust('son',{x:420,y:420+bob,k:1,mood:'warm',talk:talkAt(T,.2,3.1)||(T<1.1?.5+.4*Math.abs(Math.sin(T*14)):0),gl:-8,blink:blink(T),tilt:Math.sin(T*3)*3});
 const push=pout((T-.5)/.7),h=armOn('son',[292,690+bob],[205,930],[345-push*55,858],'open');
 g+=shopFront()+slip(215-push*55,790,-12,.62)+h.a+h.h;return zoom(g,1+.06*pcl(T/1.9),400,520);}
function vikasCalm(u,T){let g=shopBg();g+=bust('vik',{x:320,y:400,k:1.25,mood:'stern',turn:.4,gl:9,talk:talkAt(T,3.5,6.8),blink:blink(T)});
 const h=armOn('vik',[482,735],[585,985],[455,895],'grip');g+=slip(520,705,9,.9)+h.a+h.h;return zoom(g,1.02+.1*pout(u/3.4),330,430);}
function sonuStops(u,T){const stop=pcl((u-.45)/.2);let g=streetPart(0)+R(0,330,330,530,0,'#d9a98a')+R(40,380,90,110,8,'#5a7a9a')+R(190,380,90,110,8,'#5a7a9a');
 g+=bust('son',{x:400,y:400+stop*14,k:1.25,mood:u<.55?'warm':'chup',turn:-.4*stop,gl:-7,tilt:-4*stop,talk:u<.45?.7:0,blink:blink(T+1.1)});
 const h=armOn('son',[236,735+stop*14],[120,990],[265,900],'grip');g+=slip(200,705+stop*26,-9,.9)+h.a+h.h;return zoom(g,1+.09*pout(u/1.9),400,400);}
const sigD='M-30,86 q14,-34 22,-6 t24,-8 q10,-20 16,6 t36,-10';
function signIt(u){const k=pcl((u-.3)/.8);let g=R(0,0,720,1280,0,'#8a5a30',0);for(let y=40;y<1280;y+=110)g+=P_(`M0,${y} C220,${y+30} 480,${y-30} 720,${y}`,'none','#7a4c26',6);
 g+=slip(330,540,-4,1.9,0)+G('translate(330,540) rotate(-4) scale(1.9)',`<path d="${sigD}" fill="none" stroke="#2140b0" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${k*100} 100"/>`);
 const el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',sigD);const pt=el.getPointAtLength(el.getTotalLength()*k);
 const a=-4*Math.PI/180,x=330+1.9*(pt.x*Math.cos(a)-pt.y*Math.sin(a)),y=540+1.9*(pt.x*Math.sin(a)+pt.y*Math.cos(a));
 const h=forearm('son',[770,880],[x+118,y-38],1,'grip',78);
 g+=h.arm+G(`translate(${x},${y}) rotate(42)`,R(-15,-240,30,215,10,'#2140b0')+R(-15,-60,30,36,4,'#c9d0d8')+P_('M-15,-25 L0,0 L15,-25Z','#d9d0c0'))+h.hand;
 const v=forearm('vik',[-40,950],[90,780],.9,'open',-105);return zoom(g+v.arm+v.hand,1+.05*pcl(u/1.6),360,600);}
EXTRA.e9t=(s,T)=>{
 let g;
 if(T<1.75)g=sonuLaugh(T);
 else if(T<3.36)g=paperInsert(T-1.75,{object:slip(0,0,0,1.5),cy:730,words:[{s:'भरोसा',x:360,y:300,size:86,at:.3},{s:'नहीं?',x:360,y:450,size:156,at:.66,marker:1}],crossAt:.85});
 else if(T<7.1)g=vikasCalm(T-3.36,T);
 else if(T<9.15)g=sonuStops(T-7.1,T);
 else g=signIt(T-9.15);
 return g+tornWipe((T-1.45)/.6)+tornWipe((T-3.06)/.6);};
