/* kit2d/paper -- paper-documentary INSERT and torn-sheet transition (SVG, 720x1280). Load after the scene file.
   paperInsert(t,{object, words:[{s,x,y,size,at,marker}], crossAt, cx, cy})   t = seconds since the insert began
   tornWipe(k)   k 0..1; sheet fully covers the frame at k = .5, so swap the shot there. */
const PC={page:'#D2CEC4',ink:'#2B2826',red:'#B3211B',yel:'#DDD23A',deep:'#A02428'};
const pcl=x=>Math.max(0,Math.min(1,x)), pout=x=>1-Math.pow(1-pcl(x),3);
const prnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function tornD(x,y,w,h,seed,a){const r=prnd(seed),pts=[];[[x,y,x+w,y],[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y]].forEach(([ax,ay,bx,by])=>{const L=Math.hypot(bx-ax,by-ay),n=Math.ceil(L/14),nx=-(by-ay)/L,ny=(bx-ax)/L;for(let i=0;i<n;i++){const u=i/n,o=(r()-.5)*(a||12);pts.push((ax+(bx-ax)*u+nx*o).toFixed(1)+','+(ay+(by-ay)*u+ny*o).toFixed(1));}});return 'M'+pts.join(' L')+'Z';}
const sheet=(x,y,w,h,seed,f)=>`<path d="${tornD(x+6,y+10,w,h,seed)}" fill="#000" opacity=".22"/><path d="${tornD(x,y,w,h,seed)}" fill="#f8f6f0"/><path d="${tornD(x+8,y+8,w-16,h-16,seed+1,8)}" fill="${f}"/>`;
function redStroke(p0,p1,p2,k){if(k<=0)return'';const q=[0,1].map(i=>p0[i]+(p1[i]-p0[i])*k),m=[0,1].map(i=>(1-k)*(1-k)*p0[i]+2*(1-k)*k*p1[i]+k*k*p2[i]);
 return `<path d="M${p0} Q${q} ${m}" fill="none" stroke="${PC.red}" stroke-width="17" stroke-linecap="round" opacity=".95"/>`;}
const penBody=(x,y)=>`<g transform="translate(${x},${y}) rotate(-48)"><path d="M0,0 L44,-17 L44,17Z" fill="#b9b5ac"/><circle cx="4" cy="0" r="5" fill="${PC.red}"/><rect x="42" y="-21" width="330" height="42" rx="8" fill="${PC.ink}"/><rect x="262" y="-24" width="120" height="48" rx="12" fill="${PC.red}"/></g>`;
function paperInsert(t,o){
 const z=1+.07*pcl(t/1.8), land=pout(t/.4), s=1.2-.2*land, cx=o.cx||360, cy=o.cy||700;
 let g=`<filter id="pgr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .2  0 0 0 0 .18  0 0 0 0 .15  0 0 0 .22 0"/></filter><radialGradient id="pvg" cx=".5" cy=".47" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>`;
 g+=`<rect width="720" height="1280" fill="${PC.page}"/><path d="M-100,520 L720,-20 L720,190 L-100,730Z M-100,800 L720,260 L720,340 L-100,880Z" fill="#000" opacity=".07"/>`;
 g+=`<g transform="translate(360,640) scale(${z}) rotate(${-.6+1.2*pcl(t/1.8)}) translate(-360,-640)">`;
 g+=sheet(-60,300,430,330,11,'#b9b5ac')+sheet(90,830,700,210,21,PC.deep);
 g+=`<g transform="translate(${cx},${cy}) rotate(-3) scale(${s})" opacity="${pcl(t/.1)}">${o.object}</g>`;
 (o.words||[]).forEach(w=>{const k=pout((t-w.at)/.22);if(k<=0)return;
   if(w.marker){const m=pout((t-w.at-.15)/.35),bw=w.size*w.s.length*.56;g+=`<path d="M${w.x-bw/2},${w.y-w.size*.82} h${bw*m} l6,${w.size*1.08} h${-bw*m-10}Z" fill="${PC.yel}" opacity="${m>0?1:0}"/>`;}
   g+=`<text x="${w.x-(1-k)*40}" y="${w.y}" text-anchor="middle" font-size="${w.size}" fill="${PC.ink}" opacity="${k}" style="font-weight:800;font-family:'Noto Serif Devanagari',Lora,serif">${w.s}</text>`;});
 const c=o.crossAt, A=[[cx-175,cy-190],[cx+5,cy-20],[cx+170,cy+180]], B=[[cx+175,cy-200],[cx+10,cy+20],[cx-170,cy+175]];
 const k1=pout((t-c)/.16), k2=pout((t-c-.25)/.16);
 const cs=o.crossScale||1,dy=o.crossDy||0;g+=`<g transform="translate(${cx},${cy+dy}) scale(${cs}) translate(${-cx},${-cy})">`;
 g+=redStroke(...A,t>c?k1:0)+redStroke(...B,t>c+.25?k2:0);
 if(t>c-.35&&t<c+.8){let p;if(t<c){const k=pout((t-c+.35)/.35);p=[A[0][0]+(1-k)*330,A[0][1]+(1-k)*200];}
   else if(t<c+.25){const k=t<c+.16?k1:1;p=[0,1].map(i=>(1-k)*(1-k)*A[0][i]+2*(1-k)*k*A[1][i]+k*k*A[2][i]);if(t>=c+.16){const j=(t-c-.16)/.09;p=[0,1].map(i=>A[2][i]+(B[0][i]-A[2][i])*j);}}
   else{const k=k2;p=[0,1].map(i=>(1-k)*(1-k)*B[0][i]+2*(1-k)*k*B[1][i]+k*k*B[2][i]);if(t>c+.45){const j=pcl((t-c-.45)/.35);p=[p[0]+j*560,p[1]+j*330];}}
   g+=penBody(p[0],p[1]);}
 g+='</g>';
 g+=`</g><rect width="720" height="1280" filter="url(#pgr)"/><rect width="720" height="1280" fill="url(#pvg)"/>`;
 return g;}
function tornWipe(k){if(k<=0||k>=1)return'';const x=760-k*1800;return sheet(x,-40,1000,1360,31,PC.page);}
