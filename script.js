const FOTO="img.jpg",TEXTO="Mi princesita hermosa ❤️ Sé que este mes no fue nada fácil, que tuvimos momentos complicados y días en los que las cosas no salieron como esperábamos. Pero me pone muy feliz saber que, a pesar de todo, supimos salir adelante, hablando, entendiéndonos y buscando siempre la manera de estar bien juntos. Porque eso es lo que quiero, que nunca dejemos de ser un equipo y que podamos superar cualquier dificultad de la mano. Quiero que sepas lo muchísimo que te amo, lo importante que sos para mí y lo feliz que me hace tenerte en mi vida. Siempre voy a estar para vos, para apoyarte, escucharte, cuidarte y darte fuerzas cuando lo necesites. Nunca quiero que sientas que estás sola, porque conmigo siempre vas a tener un abrazo y alguien que te ama incondicionalmente. Te amo con todo mi corazón, mi niña. Y quiero seguir compartiendo muchísimos momentos más a tu lado. ❤️";
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms)),rnd=(a,b)=>a+Math.random()*(b-a);
const W=innerWidth,H=innerHeight,world=$('#world'),cv=$('#fx'),ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);
const P=Math.min(W*.5,230),TL=H*.27;
document.documentElement.style.setProperty('--h',H+'px');
document.documentElement.style.setProperty('--p',P+'px');
document.documentElement.style.setProperty('--tl',TL+'px');
world.style.transformOrigin=`50% ${1.5*H}px`;
cv.width=W*dpr;cv.height=2*H*dpr;ctx.scale(dpr,dpr);

/* decoracion */
const mk=(p,n,f)=>{for(let k=0;k<n;k++){const e=document.createElement('i');f(e,k);p.append(e)}};
mk(document.body,28,e=>{e.className='snow';const s=rnd(2,5);e.style.cssText=`left:${rnd(0,100)}%;width:${s}px;height:${s}px;animation-duration:${rnd(8,16)}s;animation-delay:${-rnd(0,16)}s;--dx:${rnd(-50,50)}px`});
mk($('#fl'),14,e=>{e.className='fh';e.innerHTML='<svg viewBox="0 0 24 22"><use href="#h"/></svg>';e.style.cssText=`left:${rnd(0,95)}%;width:${rnd(14,34)}px;animation-duration:${rnd(9,18)}s;animation-delay:${-rnd(0,18)}s`});
const LC=['#ff4d6d','#ffd6e0','#fff3e0','#c9a7ff'],n=Math.max(2,Math.round(W/200)),w=W/n;
let d='',b='';
for(let k=0;k<n;k++){const a=k*w,e=a+w,m=a+w/2;d+=`M${a} 6Q${m} 74 ${e} 6`;
for(let j=1;j<8;j++){const t=j/8,q=1-t;b+=`<circle class="bl" cx="${q*q*a+2*q*t*m+t*t*e}" cy="${q*q*6+2*q*t*74+t*t*6+9}" r="4.5" fill="${LC[j%4]}" style="animation-delay:${(j*.4+k*.3)%2}s"/>`}
b+=`<circle cx="${a}" cy="8" r="9" fill="#e9c46a"/>`}
b+=`<circle cx="${W}" cy="8" r="9" fill="#e9c46a"/>`;
let o=`<svg width="${W}" height="72"><path d="${d}" fill="none" stroke="#1b4d33" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#2f8050" stroke-width="5" stroke-dasharray="2 5" stroke-linecap="round"/>${b}</svg>`;
const rose=(x,y,r,c)=>`<g transform="translate(${x} ${y})"><ellipse cx="${-r*1.1}" cy="${r*.5}" rx="${r*.8}" ry="${r*.35}" fill="#2f8050" transform="rotate(-25 ${-r*1.1} ${r*.5})"/><ellipse cx="${r*1.1}" cy="${r*.5}" rx="${r*.8}" ry="${r*.35}" fill="#2f8050" transform="rotate(25 ${r*1.1} ${r*.5})"/><circle r="${r}" fill="${c}"/><circle r="${r*.7}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/><circle r="${r*.4}" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1.2"/><path d="M${-r*.25} 0a${r*.25} ${r*.25} 0 1 1 ${r*.25} ${r*.25}" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.3"/></g>`;
let ro='';
for(let k=0;k<n;k++){const a=k*w,e=a+w,m=a+w/2;for(let j=2;j<7;j+=2){const t=j/8,q=1-t;ro+=rose(q*q*a+2*q*t*m+t*t*e,q*q*6+2*q*t*74+t*t*6+4,9,j==4?'#ff7a9c':'#e5174a')}ro+=rose(a,8,14,'#ff4d79')}
ro+=rose(W,8,14,'#ff4d79');
o=o.replace('</svg>',ro+'</svg>');
[[.07,6],[.2,5],[.36,3],[.64,3],[.8,5],[.93,6]].forEach(([x,m],k)=>{let s='',h=14;for(let j=0;j<m;j++){const z=32-j*4;s+=`<svg viewBox="0 0 24 22" style="width:${z}px;margin:${j?6:12}px 0 0 ${-z/2}px;fill:${['#ff5c8a','#e5174a','#f6dc8e','#ffb3c6'][(j+k)%4]}"><use href="#h"/></svg>`;h+=z*.92+(j?6:12)}o+=`<div class="orn" style="left:${x*W}px;animation-delay:${-k*.7}s"><i style="position:absolute;top:0;--l:${h}px"></i>${s}</div>`});
const ted=(a,b,c)=>`<svg viewBox="0 0 100 126"><g fill="${a}"><circle cx="25" cy="22" r="12"/><circle cx="75" cy="22" r="12"/><ellipse cx="50" cy="94" rx="30" ry="30"/><ellipse cx="17" cy="82" rx="10" ry="16" transform="rotate(25 17 82)"/><ellipse cx="83" cy="82" rx="10" ry="16" transform="rotate(-25 83 82)"/><ellipse cx="32" cy="120" rx="14" ry="9"/><ellipse cx="68" cy="120" rx="14" ry="9"/><circle cx="50" cy="42" r="27"/></g><g fill="${b}"><circle cx="25" cy="22" r="6"/><circle cx="75" cy="22" r="6"/><ellipse cx="50" cy="98" rx="18" ry="21"/><ellipse cx="50" cy="52" rx="13" ry="10"/><ellipse cx="32" cy="120" rx="8" ry="5"/><ellipse cx="68" cy="120" rx="8" ry="5"/></g><g fill="#3a1f2a"><circle cx="40" cy="38" r="3.2"/><circle cx="60" cy="38" r="3.2"/><ellipse cx="50" cy="48" rx="4.5" ry="3.2"/></g><g fill="#ff7a9c" opacity=".6"><circle cx="31" cy="47" r="4.5"/><circle cx="69" cy="47" r="4.5"/></g><path d="M44 56q6 5 12 0" stroke="#3a1f2a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M50 70L36 63V77Z M50 70L64 63V77Z" fill="${c}"/><circle cx="50" cy="70" r="4" fill="${c}"/><use href="#h" x="36" y="88" width="28" height="26" style="fill:#e5174a"/></svg>`;
const bn=(c,s)=>`<div class="bn ${s}"><svg viewBox="0 0 90 230"><path d="M28 70Q40 150 45 225M62 100Q55 160 45 225M40 138Q42 180 45 225" stroke="rgba(255,255,255,.6)" fill="none"/>${[[10,32,c[0]],[44,62,c[1]],[22,102,c[2]]].map(([x,y,k])=>`<use href="#h" x="${x}" y="${y}" width="36" height="34" style="fill:${k}"/><ellipse cx="${x+10}" cy="${y+9}" rx="4" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-35 ${x+10} ${y+9})"/>`).join('')}</svg></div>`;
o+=bn(['#ff4d79','#ffb3c6','#e5174a'],'l')+bn(['#ffd6e0','#ff5c8a','#c9a7ff'],'r');
o+=`<div class="tree l">${ted('#f4a6bd','#ffd7e2','#e5174a')}</div><div class="tree r">${ted('#d9a679','#f3d9bc','#ff5c8a')}</div>`;
{const y0=.55*H,S=46,hs=['#ff5c8a','#e5174a','#ffb3c6','#f6dc8e','#ff7a9c'];let t='';for(let k=1;k<12;k++){const f=k/12;t+=`<use href="#h" x="${f*W-13}" y="${4*S*f*(1-f)+2}" width="26" height="24" style="fill:${hs[k%5]}"/>`}
o+=`<svg style="position:absolute;left:0;top:${y0}px" width="${W}" height="${S+40}"><path d="M0 0Q${W/2} ${2*S} ${W} 0" fill="none" stroke="#e9c46a" stroke-width="1.6"/>${t}</svg>`}
$('#dec').innerHTML=o;
mk($('#dec'),34,(e,k)=>{e.className='pt';e.style.cssText=`left:${rnd(0,96)}%;top:${rnd(1.53,1.97)*H}px;width:${rnd(9,16)}px;height:${rnd(6,10)}px;background:${['#ff7a9c','#ff4d79','#ffb3c6','#e5174a'][k%4]};transform:rotate(${rnd(0,180)}deg)`});
mk($('#dec'),30,e=>{e.className='sp';e.style.cssText=`left:${rnd(2,98)}%;top:${rnd(40,1.4*H)}px;animation-delay:${-rnd(0,3)}s`});
mk(document.body,9,e=>{e.className='fh2';e.innerHTML='<svg viewBox="0 0 24 22"><use href="#h"/></svg>';e.style.cssText=`left:${rnd(0,95)}%;width:${rnd(12,28)}px;animation-duration:${rnd(10,20)}s;animation-delay:${-rnd(0,20)}s`});

/* pinata */
const HP='M100 178C18 120-2 62 28 28C52 2 90 12 100 38C110 12 148 2 172 28C202 62 182 120 100 178Z';
const PS=`<svg viewBox="0 0 200 182"><g clip-path="url(#hc)"><rect width="200" height="182" fill="#b80f36"/>${[22,42,62,82,102,122,142,162].map((y,k)=>`<path d="M0 ${y}H200" stroke="${['#e63a62','#f6dc8e','#fff3e0','#2e8b57'][k%4]}" stroke-width="15" stroke-dasharray="5 3"/>`).join('')}<ellipse cx="62" cy="52" rx="26" ry="14" fill="#fff" opacity=".22" transform="rotate(-30 62 52)"/></g><path d="${HP}" fill="none" stroke="#e9c46a" stroke-width="4"/><path d="M100 0L58 16M100 0L142 16" stroke="#e9c46a" stroke-width="2" fill="none"/><circle cx="100" cy="3" r="4" fill="#e9c46a"/></svg>`;
const pin=$('#pin'),HL=$('.hf.l'),HR=$('.hf.r'),env=$('#env'),love=$('#love'),letter=$('#letter'),au=$('#au'),mu=$('#mu');
const pb=$('#pb');
for(let k=0;k<9;k++){const t=(k-4)/4,e=document.createElement('div');e.className='ly';e.style.transform=`translateZ(${t*30}px) scale(${1-t*t*.13})`;e.style.filter=`brightness(${.55+.45*k/8})`;e.innerHTML=PS;pb.append(e)}
const gx=document.createElement('div');gx.className='ly';gx.style.transform='translateZ(38px)';
let gl='';for(let k=0;k<16;){const x=rnd(34,166),y=rnd(34,150);if(((x-100)/72)**2+((y-88)/66)**2<1){k++;gl+=`<circle class="bl" cx="${x}" cy="${y}" r="${rnd(1.3,2.8)}" fill="${k%2?'#fff':'#ffe9a8'}" style="animation-delay:${rnd(0,2)}s"/>`}}
gx.innerHTML=`<svg viewBox="0 0 200 182">${gl}<g stroke-linecap="round" stroke-width="3"><path d="M88 176v26" stroke="#ff5c8a"/><path d="M100 178v32" stroke="#f6dc8e"/><path d="M112 176v26" stroke="#e5174a"/></g><g fill="#e9c46a"><ellipse cx="78" cy="30" rx="22" ry="10" transform="rotate(-28 78 30)"/><ellipse cx="122" cy="30" rx="22" ry="10" transform="rotate(28 122 30)"/></g><circle cx="100" cy="33" r="8" fill="#f6dc8e" stroke="#b8923a" stroke-width="2"/></svg>`;pb.append(gx);
const ph=$('.ph'),tx=$('.tx');
if(FOTO){const im=new Image(),L=[FOTO,'img.jpg','img1.jpg','img.jpeg','img.png','img.JPG','img.jpeg'];let n=0;im.alt='Foto';im.onerror=()=>{if(++n<L.length)im.src=L[n]};im.onload=()=>ph.replaceChildren(im);im.src=L[0]}
let tw=0;
function type(){const id=++tw,a=document.createElement('span'),g=document.createElement('span');a.className='a';g.className='g';g.textContent=TEXTO;tx.replaceChildren(a,g);tx.classList.add('typing');let i=0;
const f=()=>{if(id!==tw)return;i++;a.textContent=TEXTO.slice(0,i);g.textContent=TEXTO.slice(i);if(i<TEXTO.length)setTimeout(f,/[.,;:!?\n]/.test(TEXTO[i-1])?240:rnd(30,60));else tx.classList.remove('typing')};setTimeout(f,1100)}

/* particulas */
const F=[],C=[],COL=[['#d81b4a','#ffd1dc'],['#fff3e0','#d81b4a'],['#d4a73b','#fff1b8'],['#2e8b57','#c8f5d8'],['#ff7aa2','#fff']],CF=['#e63a62','#f6dc8e','#fff3e0','#2e8b57','#ff7aa2','#d4a73b'];
const u=Math.min(W*.76/32,H*.4/29),cx=W/2,cy=1.5*H,S=Math.max(9,u*.9);
const HT=[];
[[1,.46],[.74,.3],[.48,.17],[.22,.07]].forEach(([s,sh])=>{const m=Math.round(300*sh);for(let k=0;k<m;k++){const t=k/m*6.2832+s*2;HT.push([s*16*Math.pow(Math.sin(t),3),-s*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))])}});
function spawn(x,y,nc,nf,sp=0){
for(let k=0;k<nf;k++)F.push({a:1,x:x+rnd(-sp,sp),y:y+rnd(-sp,sp)*.8,vx:rnd(-9,9),vy:rnd(-13,-2),r:rnd(0,6),vr:rnd(-.3,.3),c:CF[k%6],w:rnd(4,12),t:rnd(0,6),fy:rnd(1.5,1.95)*H});
for(let k=0;k<nc&&C.length<HT.length;k++){const q=HT[C.length];C.push({x:x+rnd(-sp,sp),y:y+rnd(-sp,sp)*.8,vx:rnd(-8,8),vy:rnd(-12,-1),r:rnd(0,6),vr:rnd(-.25,.25),fy:rnd(1.52,1.9)*H,hx:cx+q[0]*u,hy:cy+q[1]*u,ha:rnd(-.7,.7),sd:rnd(-30,30),s:1,st:1,c:COL[C.length%5]})}
go()}
function candy(x,y,r,k,m=1){const s=S*m;ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle=k[0];ctx.beginPath();ctx.moveTo(-s*.45,0);ctx.lineTo(-s*.95,-s*.34);ctx.lineTo(-s*.95,s*.34);ctx.moveTo(s*.45,0);ctx.lineTo(s*.95,-s*.34);ctx.lineTo(s*.95,s*.34);ctx.fill();ctx.beginPath();ctx.ellipse(0,0,s*.55,s*.4,0,0,6.3);ctx.fill();ctx.fillStyle=k[1];ctx.beginPath();ctx.ellipse(-s*.14,-s*.12,s*.3,s*.1,-.5,0,6.3);ctx.fill();ctx.restore()}
let run=0,last=0,mode=0,TH=0,txt=0;
const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
function go(){if(!run){run=1;last=performance.now();requestAnimationFrame(loop)}}
function loop(t){
if(!run)return;requestAnimationFrame(loop);
const k=Math.min(2,(t-last)/16.7||1);last=t;ctx.clearRect(0,0,W,2*H);
for(const f of F){
if(f.y<f.fy){f.vx*=.97;f.vy=f.vy*.96+.12*k;f.t+=.09*k;f.x+=(f.vx+Math.sin(f.t)*.8)*k;f.y+=f.vy*k;f.r+=f.vr*k;if(f.y>f.fy)f.y=f.fy}
if(f.y>=f.fy)f.a-=.012*k;if(f.a<=0)continue;ctx.globalAlpha=f.a;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.r);ctx.scale(1,Math.cos(f.t*2.2));ctx.fillStyle=f.c;ctx.fillRect(-f.w/2,-f.w/4,f.w,f.w/2);ctx.restore()}ctx.globalAlpha=1;
const pu=1+(mode&&!txt?Math.min(1,(t-TH)/3500)*.035:0)*Math.pow(Math.max(0,Math.sin((t-TH)/260)),3);
C.forEach((a,i)=>{let x,y,r,z=a.s;
if(!mode){a.vy+=.62*k;a.x+=a.vx*k;a.y+=a.vy*k;a.r+=a.vr*k;if(a.y>=a.fy){a.y=a.fy;if(a.vy>3){a.vy*=-.42;a.vx*=.7;a.vr*=.6}else a.vy=a.vx=a.vr=0}x=a.x;y=a.y;r=a.r}
else{const p=Math.min(1,Math.max(0,(t-TH-a.dl)/a.du)),e=ease(p),b=Math.sin(Math.PI*e);z=a.s+(a.st-a.s)*e;
if(p<1){const L=Math.hypot(a.sx,a.sy),R=Math.hypot(a.tx,a.ty),q=Math.atan2(a.sy,a.sx);let dq=Math.atan2(a.ty,a.tx)-q;dq-=Math.round(dq/6.2832)*6.2832;const th=q+(dq+6.2832*a.tn)*e,rr=L+(R-L)*e;x=cx+rr*Math.cos(th)*(1-.35*b);y=cy+rr*Math.sin(th)*(1-.15*b)-b*a.lf;r=a.r+(a.ha-a.r)*e+e*(1-e)*14*a.sp}
else{x=cx+a.tx*pu;y=cy+a.ty*pu+(txt?Math.sin(t/500+i)*1.2:0);r=a.ha;z=a.st}}
candy(x,y,r,txt&&mode&&(t-TH-a.dl)/a.du>.4?COL[[1,2,4][i%3]]:a.c,z)})}

function swirl(T,tn,m,lf){C.forEach((a,i)=>{if(mode){a.x=cx+a.tx;a.y=cy+a.ty;a.r=a.ha}a.sx=a.x-cx;a.sy=a.y-cy;a.tx=T[i][0];a.ty=T[i][1];a.tn=tn;a.lf=lf*rnd(.5,1.3);a.sp=rnd(-1,1);a.s=a.st;a.st=T[i][2]??m;a.ha=rnd(-.8,.8);a.dl=i*1200/C.length;a.du=rnd(2300,2900)});mode=1;TH=performance.now()}
async function toText(){
await document.fonts.load("80px 'Great Vibes'");
const o=document.createElement('canvas'),w=Math.ceil(W),h=Math.ceil(H*.5),g=o.getContext('2d');o.width=w;o.height=h;
await document.fonts.load("900 80px 'Avenir Next'");
const F=n=>`900 ${n}px 'Avenir Next','Arial Black','Helvetica Neue',Arial,sans-serif`,mask=(s,f,y)=>{g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle=g.strokeStyle='#000';g.lineJoin='round';g.font=F(f);while(g.measureText(s).width>w*.88){f*=.95;g.font=F(f)}g.lineWidth=f*.07;g.fillText(s,w/2,h*y);g.strokeText(s,w/2,h*y);return g.getImageData(0,0,w,h).data};
const M=[mask('Te amo',W*.45,.3),mask('mi princesita',W*.2,.72)];
const grid=(d,k)=>{const o=[],m=d*1.05/(1.9*S);for(let j=0,y=d/2;y<h;j++,y+=d*.87)for(let x=d/2+(j%2)*d/2;x<w;x+=d)if(M[k][(Math.floor(y)*w+Math.floor(x))*4+3]>128)o.push([x-w/2,y-h/2,m]);return o};
let p=[];
for(let c=14;c>=3.5&&p.length<620;c-=.25)p=grid(c,0).concat(grid(c*.62,1));
const n0=C.length;
for(let k=0;C.length<p.length;k++){const b=C[k*7%n0];C.push({tx:b.tx,ty:b.ty,ha:rnd(-.8,.8),st:0,c:COL[k%5]})}
p.sort((a,b)=>a[0]-b[0]);
C.sort((a,b)=>a.tx-b.tx);txt=1;swirl(p,.7,1,40)}
const PL=[['#c8123c','#ff7d9a'],['#ff4d79','#ffc2d1'],['#ff9db5','#fff'],['#e0b04a','#fff3c4'],['#fff3e0','#ffb3c6']];
const RH=Math.min(W*.34,H*.185),dH=RH*.083,HW=dH*1.14,SPR={};
HT.length=0;
{const ins=(X,Y)=>Math.pow(X*X+Y*Y-1,3)-X*X*Y*Y*Y<=0;
for(let j=0,y=-1.3*RH;y<1.1*RH;j++,y+=dH*.87)for(let x=-1.2*RH+(j%2)*dH/2;x<=1.2*RH;x+=dH){const X=x/RH,Y=-y/RH+.12;if(!ins(X,Y))continue;const t=(Y+1)/2.25,edge=!ins(X*1.1,(Y-.12)*1.1+.12);HT.push([x,y,edge?3:Math.random()<.08?4:t>.66?2:t>.33?1:0])}}
HT.sort((a,b)=>b[1]-a[1]);
function mkS([a,b]){const c=document.createElement('canvas');c.width=96;c.height=60;const g=c.getContext('2d');g.translate(48,30);g.fillStyle=a;g.beginPath();g.moveTo(-22,0);g.lineTo(-46,-17);g.lineTo(-46,17);g.moveTo(22,0);g.lineTo(46,-17);g.lineTo(46,17);g.fill();const d=g.createRadialGradient(-9,-9,2,0,0,30);d.addColorStop(0,b);d.addColorStop(1,a);g.fillStyle=d;g.beginPath();g.ellipse(0,0,28,21,0,0,6.3);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-8,-9,10,4,-.5,0,6.3);g.fill();return c}
function candy(x,y,r,col,z){const s=SPR[col[0]]||(SPR[col[0]]=mkS(col)),h=z*.625;ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.drawImage(s,-z/2,-h/2,z,h);ctx.restore()}
function spawn(x,y,nc,nf,sp=0){
for(let k=0;k<nf;k++)F.push({a:1,x:x+rnd(-sp,sp),y:y+rnd(-sp,sp)*.8,vx:rnd(-9,9),vy:rnd(-13,-2),r:rnd(0,6),vr:rnd(-.3,.3),c:CF[k%6],w:rnd(4,12),t:rnd(0,6),fy:rnd(1.5,1.95)*H});
for(let k=0;k<nc&&C.length<HT.length;k++){const q=HT[C.length];C.push({x:x+rnd(-sp,sp),y:y+rnd(-sp,sp)*.8,vx:rnd(-8,8),vy:rnd(-12,-1),r:rnd(0,6),vr:rnd(-.25,.25),fy:rnd(1.52,1.9)*H,ha:rnd(-.7,.7),s:HW,st:HW,c:PL[q[2]]})}
go()}
function swirl(T,tn,lf){C.forEach((a,i)=>{if(mode){a.x=cx+a.tx;a.y=cy+a.ty;a.r=a.ha}a.sx=a.x-cx;a.sy=a.y-cy;a.tx=T[i][0];a.ty=T[i][1];a.tn=tn;a.lf=lf*rnd(.5,1.3);a.sp=rnd(-1,1);a.s=a.st;a.st=T[i][3]||HW;a.ha=rnd(-.5,.5);a.dl=i*1200/C.length;a.du=rnd(2300,2900)});mode=1;TH=performance.now()}
async function toText(){
await document.fonts.load("800 80px 'Avenir Next'");
const w=Math.ceil(W),h=Math.ceil(H*.9),o=document.createElement('canvas'),g=o.getContext('2d');o.width=w;o.height=h;
const FT=n=>`800 ${n}px 'Avenir Next','Arial Black','Helvetica Neue',Arial,sans-serif`;
const mask=(s,f,y)=>{g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle=g.strokeStyle='#000';g.lineJoin='round';g.font=FT(f);while(g.measureText(s).width>w*.88){f*=.95;g.font=FT(f)}g.lineWidth=f*.03;g.fillText(s,w/2,h/2+y*H);g.strokeText(s,w/2,h/2+y*H);return g.getImageData(0,0,w,h).data};
const M=[mask('Te',H*.2,-.19),mask('amo',H*.2,.03),mask('mi princesita',H*.075,.22)],R=[1,1,.55];
const grid=(c,k)=>{const d=c*R[k],o=[],m=d*1.12;for(let j=0,y=d/2;y<h;j++,y+=d*.87)for(let x=d/2+(j%2)*d/2;x<w;x+=d)if(M[k][(Math.floor(y)*w+Math.floor(x))*4+3]>128)o.push([x-w/2,y-h/2,0,m]);return o};
let p=[];
for(let c=16;c>=4&&p.length<C.length;c-=.25)p=grid(c,0).concat(grid(c,1),grid(c,2));
const n0=C.length;
for(let k=0;C.length<p.length;k++){const b=C[k*7%n0];C.push({tx:b.tx,ty:b.ty,ha:rnd(-.5,.5),s:0,st:0,c:b.c})}
while(p.length<C.length)p.push(p[(p.length*7)%p.length]);
p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
C.sort((a,b)=>a.tx-b.tx);txt=1;swirl(p,.7,40)}
/* flujo */
const hint=t=>{$('#hint').textContent=t;$('#hint').classList.toggle('on',!!t)};
const cam=(y,s,ms)=>{world.style.transition=`transform ${ms}ms cubic-bezier(.65,0,.3,1)`;world.style.transform=`translate3d(0,${-y}px,0) scale(${s})`;return wait(ms)};
let hits=0,busy=1,canOpen=0;
$('#go').onclick=async()=>{
au.volume=.75;au.play().catch(()=>{});mu.hidden=false;
$('#intro').classList.add('off');
await wait(1000);
$('#hang').classList.add('go');
await wait(2400);
pin.classList.add('ready');hint('Tócala');busy=0};
mu.onclick=()=>{au.muted=!au.muted;mu.classList.toggle('off',au.muted)};
pin.onpointerdown=()=>{
if(busy)return;hits++;hint('');
const R=pin.getBoundingClientRect(),x=R.left+R.width/2,y=R.top+R.height/2,s=hits%2?1:-1;
if(hits<5){pin.animate([{transform:'rotate(0)'},{transform:`rotate(${s*16}deg) translateY(-6px)`},{transform:`rotate(${-s*7}deg)`},{transform:'rotate(0)'}],{duration:520,easing:'ease-out'});spawn(x,y,4,26)}
else pop(x,y)};
async function pop(x,y){
busy=1;pin.classList.remove('ready');
pin.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.3)',opacity:1,offset:.4},{transform:'scale(1.7)',opacity:0}],{duration:450,easing:'ease-out',fill:'forwards'});
spawn(x,y,HT.length,340,P*.35);
await wait(500);cam(H,1,2400);
await wait(3300);
swirl(HT,1.6,70);$('.dim').classList.add('on');cam(H,1.08,4200);
await wait(6800);await toText();
await wait(9000);
cam(0,1,3200);await wait(1500);env.classList.add('show');
await wait(1800);run=0;
env.classList.add('ready');canOpen=1;hint('Ábrelo')}
env.onclick=async()=>{
if(!canOpen)return;hint('');env.classList.remove('ready');
if(!env.classList.contains('open')){env.classList.add('open');await wait(1700)}
letter.classList.add('on');letter.setAttribute('aria-hidden','false');type()};
$('.x').onclick=()=>{tw++;letter.classList.remove('on');letter.setAttribute('aria-hidden','true');setTimeout(()=>{env.classList.remove('open');setTimeout(()=>{env.classList.add('ready');hint('Ábrelo')},1900)},700)};
letter.onclick=e=>{if(e.target===letter)$('.x').onclick()};
