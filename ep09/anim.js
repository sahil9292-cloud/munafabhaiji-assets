/* Ep 09 full animation: load after scenes.js and kit2d/paper/paper.js. Timing comes from sc.plan (built from the voice). */
const cl=x=>Math.max(0,Math.min(1,x));
const camZ=(c,k,cx,cy)=>`<g transform="translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})">${c}</g>`;
/* shot -> [focus x, focus y] for the push-in and the mid-shot punch-in */
const FOCUS={1:[360,470],2:[400,430],3:[300,520],4:[380,560],6:[400,600],7:[360,520],8:[420,480],9:[300,700],10:[360,600],12:[420,480],13:[350,450],14:[380,450],22:[360,560],23:[360,450],24:[360,440],25:[360,520],16:[360,600],17:[360,540],18:[360,580],19:[360,470],20:[400,520],21:[340,560]};
function cartoon(n,u,t,d){window.A.u=u;let g=ACT[n]?ACT[n](d):S[n]();
 const f=FOCUS[n]||[360,600];let k=1+.05*u;if(u>.58&&![1,8,17,19,22].includes(n))k+=.11;
 return camZ(g,k,f[0],f[1]);}
const phoneObj=()=>phoneF(0,0,230,400,R(-100,-180,200,360,14,'#d8c8f0',0)+sonuSelfie(-10,150,.42));
const PAPER={
 days:{object:cal(0,0,'10',2.6,1),cy:760,words:[{s:'बस',x:360,y:300,size:96,at:.05},{s:'10 दिन',x:360,y:450,size:150,at:.3,marker:1}],crossAt:99},
 price:{object:phoneObj(),cy:760,words:[{s:'नया फ़ोन',x:360,y:290,size:80,at:.15},{s:'₹18,000',x:360,y:440,size:138,at:.5,marker:1}],crossAt:99},
 flash:{object:note(0,0,-6,2.2,1),cy:760,words:[{s:'6 महीने पहले',x:360,y:300,size:78,at:.1},{s:'₹8,000',x:360,y:450,size:150,at:.55,marker:1}],crossAt:99},
 terms:{object:slip(0,0,0,1.55),cy:750,words:[{s:'हर महीने',x:360,y:280,size:82,at:.2},{s:'₹2,000',x:360,y:440,size:150,at:.8,marker:1}],crossAt:99},
 trust:{object:slip(0,0,0,1.5),cy:730,words:[{s:'भरोसा',x:360,y:300,size:86,at:.15},{s:'नहीं?',x:360,y:450,size:156,at:.45,marker:1}],crossAt:.7,crossScale:.36,crossDy:165}};
const sigD='M-30,86 q14,-34 22,-6 t24,-8 q10,-20 16,6 t36,-10';
function signIt(u){const k=cl((u-.25)/.8);let g=R(0,0,720,1280,0,'#8a5a30',0);for(let y=40;y<1280;y+=110)g+=P_(`M0,${y} C220,${y+30} 480,${y-30} 720,${y}`,'none','#7a4c26',6);
 g+=slip(330,540,-4,1.9,0)+G('translate(330,540) rotate(-4) scale(1.9)',`<path d="${sigD}" fill="none" stroke="#2140b0" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${k*100} 100"/>`);
 const el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',sigD);const pt=el.getPointAtLength(el.getTotalLength()*k);
 const a=-4*Math.PI/180,x=330+1.9*(pt.x*Math.cos(a)-pt.y*Math.sin(a)),y=540+1.9*(pt.x*Math.sin(a)+pt.y*Math.cos(a));
 const h=shArm('son',[760,900],[640,1010],[x+118,y-38],'grip',1.2);
 g+=h.arm+G(`translate(${x},${y}) rotate(42)`,R(-15,-240,30,215,10,'#2140b0')+R(-15,-60,30,36,4,'#c9d0d8')+P_('M-15,-25 L0,0 L15,-25Z','#d9d0c0'))+h.hand;
 return camZ(g,1+.05*cl(u/1.6),360,600);}
EXTRA.e9a=(sh,T)=>{
 const plan=window.PLAN,i=Math.max(0,plan.findIndex(p=>T>=p.s&&T<p.e)),p=plan[i<0?plan.length-1:i];
 const fr=Math.round(T*30),env=Math.min(1,(window.VOENV[fr]||0)*1.6);
 const talk={};for(const w of window.TALK)if(T>=w.s&&T<w.e)talk[w.who]=env;
 const bl=(T+.7)%3.1;window.A={u:1,t:T,tt:T-p.s,F:{},talk,blink:bl<.14?Math.max(.08,Math.abs(bl-.07)/.07):1};
 const tt=T-p.s,u=cl(tt/(p.e-p.s));
 let g=p.kind==='paper'?paperInsert(tt,PAPER[p.n]):p.kind==='sign'?signIt(tt):cartoon(p.n,u,T,p.e-p.s);
 /* torn-sheet wipe wherever the style changes */
 for(let j=1;j<plan.length;j++)if((plan[j].kind==='paper')!==(plan[j-1].kind==='paper'))g+=tornWipe((T-plan[j].s+.25)/.5);
 return g;};
