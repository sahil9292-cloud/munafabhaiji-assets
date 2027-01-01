/* FACE test (Ep 09 line 11). characters.js ko chheda nahi: asli headFront ka source lekar sirf test ke liye naye option jode.
   Naye option: ang (bhaunh ka andar wala sira: + dukh, - gussa), bu (bhaunh upar), gy (nazar neeche), lid, mw/mc (muh chaudai/kone), tilt, turn. */
(function(){
let src=_hf04.toString();
const sw=(a,b,all)=>{if(!src.includes(a))throw new Error('patch miss: '+a);src=all?src.split(a).join(b):src.replace(a,()=>b);};
sw('function headFront(','function headFace(');
sw('cy="${ey+1}"','cy="${ey+1+(ex.gy||0)}"',true);
sw('cy="${ey-5}"','cy="${ey-5+(ex.gy||0)}"');
sw('const by=','if(ex.lid>0.02){const yb=-35+34*ex.lid;c+=`<path d="M${ex_-34},-46 L${ex_+34},-46 L${ex_+34},${yb} Q${ex_},${yb+7} ${ex_-34},${yb}Z" fill="${SK}"/><path d="M${ex_-31},${yb} Q${ex_},${yb+7} ${ex_+31},${yb}" stroke="#1a0f0a" stroke-width="7" fill="none" stroke-linecap="round"/>`;}const by=');
sw('c+=`<path d="M${ex_-36},${by+8}','c+=`<g transform="translate(0,${-(ex.bu||0)}) rotate(${s*(ex.ang||0)} ${ex_} ${by})">`;c+=`<path d="M${ex_-36},${by+8}');
sw('fill="${P.browC}"/>`;','fill="${P.browC}"/></g>`;');
sw('if(talk>0.12){','const MW=ex.mw||1,MC=ex.mc||0;c+=`<g transform="scale(${MW},1)">`;if(talk>0.12){');
sw('M-34,${my+4} C-18,${my} 18,${my} 34,${my+4}','M-34,${my+4-MC*7} C-18,${my+MC*2} 18,${my+MC*2} 34,${my+4-MC*7}');
sw('-34,${my+4}Z','-34,${my+4-MC*7}Z');
sw('M-32,${my+6} C-14,${my+14} 14,${my+14} 32,${my+6}','M-32,${my+9-MC*9} C-14,${my+9+MC*7} 14,${my+9+MC*7} 32,${my+9-MC*9}');
sw('c+=`<path d="M-62,110','c+=`</g>`;c+=`<path d="M-62,110');
(0,eval)(src);
})();
const _head=head;
head=function(P,cx,cy,k,o){const F=o&&o.F;if(!F)return _head(P,cx,cy,k,o);
 const Q=Object.assign({},P,{turn:F.turn,mood:null});
 return G(`translate(${cx},${cy}) scale(${k}) rotate(${F.tilt} 0 150)`,G(`scale(${P.faceW||1},1)`,headFace(Q,{blink:o.blink,talk:o.talk,brow:0,glance:F.gx,gy:F.gy,ang:F.ang,bu:F.bu,lid:F.lid,mw:F.mw,mc:F.mc})+(P.glass?specs(P.glass):'')));};

const POSE={
 normal:{gx:0,gy:0,ang:0,bu:0,lid:.08,mw:1,mc:.35,tilt:0,turn:0},
 dukhi :{gx:-4,gy:6,ang:15,bu:5,lid:.3,mw:.86,mc:-.55,tilt:-7,turn:.18},
 beech :{gx:3,gy:1,ang:3,bu:1,lid:.18,mw:.94,mc:-.25,tilt:-2,turn:.08},
 gussa :{gx:0,gy:-1,ang:-17,bu:2,lid:.24,mw:1.08,mc:-.5,tilt:2,turn:0}};
const VOF=window.VOENV||[];
const blinkAt=(T,list)=>{for(const b of list){const u=Math.abs(T-b);if(u<.08)return Math.max(.08,u/.08);}return 1;};
/* Timeline: har hissa apna number, alag delay -- aankh pehle, bhaunh +.08, sir +.15, muh aakhir */
const FACE=Object.assign({},POSE.normal);
const tf=gsap.timeline({paused:true});
const GROUP=[[['gx','gy','lid'],0,.22,'power2.out'],[['ang','bu'],.08,.34,'back.out(1.6)'],[['tilt','turn'],.15,.55,'sine.inOut'],[['mw','mc'],.2,.3,'sine.inOut']];
const go=(at,pose,slow)=>GROUP.forEach(([keys,d,dur,ease])=>{const v={};keys.forEach(k=>v[k]=POSE[pose][k]);tf.to(FACE,Object.assign(v,{duration:dur*(slow||1),ease}),at+d);});
go(.05,'dukhi');          /* "bharosa tha" */
go(1.2,'beech',.8);       /* saans / ruk kar nazar uthti hai */
go(1.62,'gussa');         /* "...chup raha" */
const faceAt=T=>{tf.seek(Math.max(0,T),false);return Object.assign({},FACE);};
const talkAt=T=>(T>.15&&T<3.45)?Math.min(.8,(VOF[Math.round(T*30)]||0)*1.15):0;
const wrapF=g=>`<g transform="translate(360,600) scale(${g.z}) translate(-360,-600)">${g.g}</g>`;
EXTRA.faceNew=(s,T)=>{const f=faceAt(T),bob=Math.sin(T*2.2)*2.5;
 return wrapF({z:1+.05*Math.min(1,T/3.4),g:shopBg()+bust('vik',{x:360,y:520+bob+(f.tilt<0?-f.tilt*.8:0),k:1.75,F:f,talk:talkAt(T),blink:blinkAt(T,[.12,1.52,3.2])})});};
EXTRA.faceOld=(s,T)=>wrapF({z:1+.05*Math.min(1,T/3.4),g:shopBg()+bust('vik',{x:360,y:520,k:1.75,mood:T<1.25?'warm':'stern',talk:talkAt(T),gl:0,blink:blinkAt(T,[.12,1.52,3.2])})});
EXTRA.facePose=(s,T)=>wrapF({z:1,g:shopBg()+bust('vik',{x:360,y:520,k:1.75,F:POSE[window.POSENAME],talk:0,blink:1})});
