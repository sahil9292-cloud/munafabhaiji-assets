/* Vikas, voice line 11. OLD = only mouth + zoom. NEW = GSAP-eased keys: wind-up, overshoot, freeze on contact, settle. */
const VO=window.VOENV;
const blink=T=>{const u=(T+.7)%2.9;return u<.14?Math.max(.08,Math.abs(u-.07)/.07):1;};
const talk=T=>(T>.15&&T<3.45)?Math.min(1,(VO[Math.round(T*30)]||0)*1.6):0;
const zoom=(c,k,cx,cy)=>`<g transform="translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})">${c}</g>`;
function armOn(n,sh,el,wr,mode){const P=who(n),c=P.top.c;return {a:seg([sh,el,wr],46,P.skin)+seg([sh,el],66,c),h:hand(P,wr[0],wr[1],angTo(el,wr),1.15,mode)};}
EXTRA.old=(s,T)=>{let g=shopBg();g+=bust('vik',{x:320,y:400,k:1.25,mood:'stern',gl:9,talk:talk(T),blink:blink(T)});
 const h=armOn('vik',[482,735],[585,985],[455,895],'grip');g+=slip(520,705,9,.9)+h.a+h.h;return zoom(g,1.02+.1*(1-Math.pow(1-Math.min(1,T/3.4),3)),330,430);};
const HIT=2.75, STOP=.14;
/* r = right hand (the acting one), e = its elbow; b = body drop, z = camera */
const P={rx:500,ry:905,ex:590,ey:960,b:0,z:1.04};
const tl=gsap.timeline({paused:true});
const to=(at,dur,ease,v)=>tl.to(P,Object.assign({duration:dur,ease},v),at);
to(0,.22,'sine.inOut',{ry:920,b:6});                                   /* anticipation */
to(.22,.5,'back.out(1.7)',{rx:345,ry:800,ex:525,ey:985,b:-6});      /* hand on chest: "bharosa tha" */
to(.74,.45,'sine.inOut',{b:0,ry:808,z:1.07});
to(1.25,.5,'power2.inOut',{rx:560,ry:735,ex:625,ey:900,b:-20});    /* wind-up in the pause */
to(1.9,.6,'sine.inOut',{ry:700,rx:570,b:-26,z:1.1});
to(HIT-.14,.14,'power4.in',{rx:490,ry:915,ex:600,ey:930,b:18,z:1.15});/* slam */
to(HIT+STOP,.42,'back.out(3)',{b:4,ry:906});                        /* settle */
const at=T=>{tl.seek(Math.max(0,T),false);return Object.assign({},P);};
EXTRA.neu=(s,T)=>{const freeze=T>HIT&&T<HIT+STOP, Tm=freeze?HIT:T;
 const h=at(Tm);
 const y=400+h.b+Math.sin(T*2.2)*2.5;
 let g=shopBg();
 g+=bust('vik',{x:320,y,k:1.25,mood:T<1.25?'warm':'stern',gl:9,talk:freeze?0:talk(T),blink:freeze?1:blink(T)});
 g+=R(0,915,720,28,6,'#6a4224')+R(0,943,720,340,0,'#9a6434')+slip(478,940,-7,.56);
 const L=armOn('vik',[158,735+h.b],[85,960],[190,915],'open'), Rr=armOn('vik',[482,735+h.b],[h.ex,h.ey],[h.rx,h.ry],(T>.4&&T<1.2)||T>=HIT-.14?'open':'grip');
 g+=L.a+L.h+Rr.a+Rr.h;
 const k=T-HIT; if(k>0&&k<.22){const r=40+k*500;g+=[-150,-115,-65,-30].map(a=>{const c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);return `<path d="M${490+c*r},${955+sn*r} l${c*38},${sn*38}" stroke="#fff8e0" stroke-width="9" stroke-linecap="round" opacity="${1-k/.22}"/>`}).join('');}
 const sh=k>0?Math.exp(-k*14)*Math.sin(k*70)*13:0;
 return `<g transform="translate(0,${sh})">${zoom(g,h.z,330,680)}</g>`;};
