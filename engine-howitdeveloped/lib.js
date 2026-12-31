// HowItDeveloped look: flat colours, thick dark outlines, Sam, hook card, yellow pills, word captions.
const C = { ink:'#1d1d2e', skin:'#ffcf94', hair:'#5f3b22', shirt:'#ff7a45', blush:'#ffab8c', red:'#ff4a2e',
  yellow:'#ffd62e', white:'#ffffff', blue:'#419fff', pane:'#8fd2ff', wing:'#cfd6e4', green:'#0cc09a', navy:'#28468c' };
const cv = document.getElementById('c'), c = cv.getContext('2d');
const clamp = (x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp = (a,b,k)=>a+(b-a)*k;
const smooth = k=>{k=clamp(k);return k*k*(3-2*k)};
const ramp = (t,a,b)=>smooth((t-a)/(b-a));
const pop = k=>{k=clamp(k);return k===0?0:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2)};
const rnd = n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const font = s=>{c.font=`700 ${s}px Poppins`;c.textAlign='center';c.textBaseline='middle'};

function shape(fill,lw=8,stroke=C.ink){ if(fill){c.fillStyle=fill;c.fill()} if(lw){c.lineWidth=lw;c.strokeStyle=stroke;c.lineJoin=c.lineCap='round';c.stroke()} }
function rr(x,y,w,h,r,fill,lw){c.beginPath();c.roundRect(x,y,w,h,r);shape(fill,lw)}
function circ(x,y,r,fill,lw){c.beginPath();c.arc(x,y,r,0,7);shape(fill,lw)}
function ell(x,y,a,b,fill,lw){c.beginPath();c.ellipse(x,y,a,b,0,0,7);shape(fill,lw)}
function poly(p,fill,lw){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();shape(fill,lw)}
function line(p,lw,col){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));shape(null,lw,col)}
function limb(x1,y1,x2,y2,w,col){line([[x1,y1],[x2,y2]],w+14,C.ink);line([[x1,y1],[x2,y2]],w,col)}
function at(x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);f();c.restore()}
function vgrad(a,b,y0=0,y1=1920){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}

function outlined(s,x,y,size,col=C.white,ow=.2){font(size);c.lineJoin='round';c.lineWidth=size*ow;c.strokeStyle=C.ink;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
function cloud(x,y,s=1,col='#fff'){c.fillStyle=col;for(const[a,b,r]of[[-62,8,36],[0,-14,54],[62,8,38],[-25,20,34],[30,22,34]]){c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,7);c.fill()}}
function sky(t,a='#86cfff',b='#c4e9ff',speed=60){c.fillStyle=vgrad(a,b);c.fillRect(0,0,1080,1920);
  [[150,560,1.3],[820,640,1],[420,1230,1.1],[980,1330,1.4],[60,1560,1],[640,1700,1.2]].forEach(([x,y,s],i)=>cloud(((x-t*speed*(.6+.2*(i%3)))%1400+1400)%1400-160,y,s))}
function cabin(){c.fillStyle=vgrad('#e6ecf5','#c9d1e5');c.fillRect(0,0,1080,1920);line([[0,420],[1080,420]],6,'#b4bdd6');line([[0,1380],[1080,1380]],6,'#b4bdd6')}
function hangar(){c.fillStyle=vgrad('#5c6791','#8e9ac0');c.fillRect(0,0,1080,1920);
  for(let i=0;i<7;i++)line([[i*180,0],[i*180,1240]],6,'#6f7ba6');line([[0,470],[1080,470]],18,'#4a5480');
  c.fillStyle='#c6cbdb';c.fillRect(0,1240,1080,680);line([[0,1240],[1080,1240]],8,C.ink)}
function glow(x,y,r,a=.75){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,214,46,${a})`);g.addColorStop(1,'rgba(255,214,46,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function sparkles(x,y,r,t,n=14){for(let i=0;i<n;i++){const a=i/n*6.283+rnd(i),k=(t*.9+rnd(i+9))%1,d=r*(.5+.6*k);
  at(x+Math.cos(a)*d,y+Math.sin(a)*d,(1-k)*1.1,k*3,()=>poly([[0,-20],[5,-5],[20,0],[5,5],[0,20],[-5,5],[-20,0],[-5,-5]],C.yellow,0))}}

// Hook card: line 1 dark, line 2 red. k = 0..1 entrance.
function hook(a,b,k=1){font(86);const w=Math.max(c.measureText(a).width,c.measureText(b).width)+110,s=Math.min(1,960/w);
  at(540,268,pop(k)*s,0,()=>{rr(-w/2,-134,w,268,34,C.white,11);font(86);c.fillStyle=C.ink;c.fillText(a,0,-46);c.fillStyle=C.red;c.fillText(b,0,52)})}
function pill(s,k=1,y=300,fill=C.yellow,x=540,size=80){font(size);const w=c.measureText(s).width+88;
  at(x,y,pop(k),-.035,()=>{rr(-w/2,-size*.85,w,size*1.7,24,fill,11);font(size);c.fillStyle=C.ink;c.fillText(s,0,5)})}
function meter(x,y,h,v,label,col=C.red){rr(x-38,y-h,76,h,38,'#fff',10);c.save();c.beginPath();c.roundRect(x-31,y-h+7,62,h-14,31);c.clip();c.fillStyle=col;c.fillRect(x-38,y-h*clamp(v),76,h);c.restore();outlined(label,x,y+52,46)}
function arrow(x,y,len,w,col,ang=0){at(x,y,1,ang,()=>poly([[-w/2,0],[-w/2,-len],[-w*1.15,-len],[0,-len-w*1.7],[w*1.15,-len],[w/2,-len],[w/2,0]],col,8))}
function burst(s,x,y,k,size=150){at(x,y,pop(k),-.06,()=>outlined(s,0,0,size,C.yellow,.15))}

// Sam. o: mood happy|shock|sad|smug, look [-1..1,-1..1], armL/armR = hand offset from shoulder, thumb, hat, blink, talk
function sam(x,y,s=1,o={}){const t=o.t||0,look=o.look||[0,0];at(x,y,s,o.rot||0,()=>{
  const arm=(sx,d)=>limb(sx,136,sx+d[0],136+d[1],24,C.shirt);
  rr(-81,100,162,190,72,C.shirt,8);
  const L=o.armL||[-52,95],R=o.armR||[52,95];
  if(!o.armsFront){arm(-68,L);arm(68,R)}
  circ(0,0,112,C.skin,8);
  c.save();c.beginPath();c.rect(-130,-140,260,112);c.clip();circ(0,0,112,C.hair,8);c.restore();
  line([[-110,-28],[110,-28]],8,C.ink);c.fillStyle=C.hair;[[-57,-100,30],[-8,-104,30],[38,-100,30]].forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r,0,7);c.fill()});
  c.fillStyle=C.blush;for(const a of[-72,72]){c.beginPath();c.arc(a,46,15,0,7);c.fill()}
  const blink=o.shut||(t%3.1>2.98);
  for(const a of[-41,41]){if(blink)line([[a-20,8],[a,14],[a+20,8]],8,C.ink);
    else{const big=o.mood==='shock'?1.12:1;ell(a,6,25*big,30*big,'#fff',7);const px=a+look[0]*10,py=6+look[1]*11;circ(px,py,11,C.ink,0);circ(px+4,py-5,4,'#fff',0)}}
  if(o.mood==='shock')ell(0,70,15,20+(o.talk||0)*6,C.ink,0);
  else if(o.mood==='sad'){c.beginPath();c.arc(0,88,24,Math.PI*1.15,Math.PI*1.85);shape(null,8)}
  else if(o.mood==='smug')line([[-24,64],[10,70],[30,58]],8,C.ink);
  else{const h=30*(1-(o.talk||0)*.45);c.beginPath();c.moveTo(-37,52);c.lineTo(37,52);c.bezierCurveTo(34,52+h*1.3,-34,52+h*1.3,-37,52);c.closePath();shape('#8a2b2b',8)}
  if(o.hat){c.beginPath();c.arc(0,-32,114,Math.PI,0);c.closePath();shape(C.yellow,8);rr(-128,-42,256,24,12,C.yellow,8)}
  if(o.armsFront){arm(-68,L);arm(68,R);for(const[q,d]of[[-68,L],[68,R]])circ(q+d[0],136+d[1],24,C.skin,8)}
  if(o.thumb){const hx=68+R[0],hy=136+R[1];rr(hx-11,hy-58,22,52,11,C.skin,8);circ(hx,hy,29,C.skin,8)}
})}

// Plane seen from the side (nose right)
function planeSide(x,y,s=1,r=0){at(x,y,s,r,()=>{poly([[-435,-235],[-350,-235],[-240,-92],[-350,-80]],C.blue,9);
  c.beginPath();c.moveTo(-435,-35);c.bezierCurveTo(-370,-90,-260,-95,-150,-95);c.lineTo(250,-95);c.bezierCurveTo(360,-90,430,-50,437,0);c.bezierCurveTo(425,45,350,65,250,65);c.lineTo(-150,65);c.bezierCurveTo(-300,65,-390,10,-435,-35);c.closePath();shape('#fff',9);
  for(let i=0;i<9;i++)rr(-213+i*54,-54,34,42,12,C.pane,6);poly([[340,-64],[392,-42],[407,-16],[340,-16]],C.pane,7);
  poly([[55,25],[148,25],[-45,185],[-125,185]],C.wing,9);rr(-22,92,130,52,24,C.blue,9)})}
// Plane seen from the front. bend = how far the wing tips rise (px). thick = wing thickness
function planeFront(x,y,s=1,o={}){const bend=o.bend||0,th=o.thick||34,span=o.span||360,r=o.r||0;at(x,y,s,r,()=>{
  poly([[-13,-110],[-8,-300],[8,-300],[13,-110]],C.blue,9);
  for(const d of[-1,1]){line([[d*20,-150],[d*150,-172]],26,C.ink);line([[d*20,-150],[d*150,-172]],12,C.wing);
    const Y=k=>45-22*k-bend*k*k,top=[],bot=[];
    for(let i=0;i<=20;i++){const k=i/20,X=d*(95+span*k),h=th*(1-.72*k);top.push([X,Y(k)-h/2]);bot.unshift([X,Y(k)+h/2])}
    poly([...top,...bot],C.wing,9);
    const k=.3,ex=d*(95+span*k),ey=Y(k)+th*.4+38;rr(ex-9,Y(k)+5,18,34,4,C.wing,7);circ(ex,ey+10,44,C.blue,9);circ(ex,ey+10,28,'#2b3350',6);
    at(ex,ey+10,1,(o.t||0)*14,()=>{for(let i=0;i<4;i++)at(0,0,1,i*1.571,()=>line([[0,0],[0,-20]],6,'#aeb8d6'))})}
  circ(0,0,122,'#fff',10);
  poly([[-72,-38],[-60,-72],[-6,-80],[-6,-36]],C.pane,8);poly([[72,-38],[60,-72],[6,-80],[6,-36]],C.pane,8);
  c.beginPath();c.arc(0,34,34,.25,2.9);shape(null,8)})}
const tipY=(y,s,bend)=>y+s*(23-bend);
// Cabin window with the wing outside. shade 0..1
function planeWindow(x,y,s,t,o={}){at(x,y,s,0,()=>{rr(-261,-360,522,720,205,'#fff',10);c.save();c.beginPath();c.roundRect(-198,-297,396,594,152);c.clip();
  c.fillStyle=vgrad('#2f7dfa','#bfe8ff',-297,297);c.fillRect(-200,-300,400,600);
  for(let i=0;i<4;i++)cloud(((i*190-t*90)%760+760)%760-330,190+(i%2)*60,1);
  const b=o.bend||0,top=[],bot=[];for(let i=0;i<=16;i++){const k=i/16,X=-210+420*k,Y=110-60*k-b*k*k;top.push([X,Y-42+26*k]);bot.unshift([X,Y+42-26*k])}poly([...top,...bot],C.wing,8);
  if(o.shade){const h=594*o.shade;c.fillStyle='#eef1f8';c.fillRect(-200,-300,400,h);line([[-200,-300+h],[200,-300+h]],10,C.ink);rr(-50,-300+h-40,100,20,10,C.wing,6)}
  c.restore();c.beginPath();c.roundRect(-198,-297,396,594,152);shape(null,9)})}

// Plane seen from above, nose up. o: col body, eng engines per side, span, tank 0..1 = fuel shown in the wings
function planeTop(x,y,s=1,r=0,o={}){const B=o.col||'#fff',W=o.wing||C.wing,sp=o.span||400;at(x,y,s,r,()=>{
  for(const d of[-1,1]){const n=o.eng||1;for(let i=0;i<n;i++){const k=n===1?.36:.32+.36*i;rr(d*(40+sp*k)-24-(n>1?16:0),-118+k*150,n>1?80:48,92,20,o.engCol||C.blue,8)}
    const w=[[d*40,-90],[d*(40+sp),108],[d*(40+sp),156],[d*40,70]];poly(w,W,9);
    if(o.tank!=null){const T=[[d*62,-50],[d*(20+sp),112],[d*(20+sp),138],[d*62,46]];poly(T,'#fff',0);c.save();c.beginPath();T.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();c.fillStyle=C.yellow;c.fillRect(d>0?0:-600,-60+(1-o.tank)*200,600,400);c.restore();poly(T,null,6)}
    poly([[d*26,262],[d*160,330],[d*160,362],[d*26,334]],W,8)}
  c.beginPath();c.moveTo(0,-330);c.bezierCurveTo(46,-310,52,-250,52,-190);c.lineTo(52,190);c.bezierCurveTo(50,280,20,350,0,366);c.bezierCurveTo(-20,350,-50,280,-52,190);c.lineTo(-52,-190);c.bezierCurveTo(-52,-250,-46,-310,0,-330);c.closePath();shape(B,10);
  poly([[-32,-262],[-20,-290],[20,-290],[32,-262],[24,-244],[-24,-244]],C.pane,7);rr(-9,215,18,140,9,o.fin||C.blue,7)})}

// Cruise ship, (x,y) = middle of the water line. rot in radians
function ship(x,y,s=1,rot=0){at(x,y,s,rot,()=>{
  rr(28,-240,52,56,8,'#ff5a45',8);
  [[188,-193],[262,-158],[312,-123],[350,-88]].forEach(([w,Y],r)=>{rr(-w/2-10+(r===0?5:0),Y,w,34,8,'#fff',7);const n=5+r*2;for(let i=0;i<n;i++)circ(-w/2+14+i*(w-44)/(n-1||1),Y+17,7,C.pane,4)});
  poly([[-239,-54],[239,-54],[200,42],[-208,42]],C.navy,9);poly([[-216,20],[208,20],[200,42],[-208,42]],'#ff5a45',0);poly([[-239,-54],[239,-54],[200,42],[-208,42]],null,9)})}
// Water block from x0 to x1, surface y, down to y1
function water(x0,x1,y,y1,t,col='#2a85de'){c.fillStyle=col;c.beginPath();c.moveTo(x0,y1);for(let x=x0;x<x1;x+=12)c.lineTo(x,y+Math.sin(x/60+t*2)*6);c.lineTo(x1,y+Math.sin(x1/60+t*2)*6);c.lineTo(x1,y1);c.fill()}
function cross(x,y,r,k=1){if(k<=0)return;for(const d of[-1,1]){line([[x-r*k*d,y-r*k],[x+r*k*d,y+r*k]],34,C.ink);line([[x-r*k*d,y-r*k],[x+r*k*d,y+r*k]],20,C.red)}}
function tag(s,x,y,col=C.white,size=50,k=1,ink=C.ink){font(size);const w=c.measureText(s).width+56;at(x,y,pop(k),0,()=>{rr(-w/2,-size*.8,w,size*1.6,20,col,9);font(size);c.fillStyle=ink;c.fillText(s,0,4)})}

// Word captions: up to 3 words, active word yellow, at y 1440
function captions(t,tl){const L=tl.lines.find(l=>t>=l.t0-.02&&t<l.t1+.12);if(!L)return;
  let i=L.words.findIndex(w=>t<w.b);if(i<0)i=L.words.length-1;const g=L.groups.find(g=>i>=g[0]&&i<=g[1]);
  const ws=L.words.slice(g[0],g[1]+1);font(88);const sp=24,wd=ws.map(w=>c.measureText(w.w.toUpperCase()).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1),s=Math.min(1,970/tot);
  const k=clamp((t-ws[0].a)/.1);at(540,1440,s*lerp(.88,1,smooth(k)),0,()=>{let x=-tot/2;const P=ws.map((w,j)=>{const q=x+wd[j]/2;x+=wd[j]+sp;return[w.w.toUpperCase(),q,g[0]+j===i]});
    font(88);c.lineJoin='round';c.lineWidth=20;c.strokeStyle=C.ink;P.forEach(p=>c.strokeText(p[0],p[1],0));P.forEach(p=>{c.fillStyle=p[2]?C.yellow:C.white;c.fillText(p[0],p[1],0)})});
  if(L.who==='sam')at(540,1335,1,0,()=>{rr(-62,-30,124,60,30,C.blue,7);font(36);c.fillStyle='#fff';c.fillText('SAM',0,3)})}
const talking=(t,tl)=>{const L=tl.lines.find(l=>t>=l.t0&&t<l.t1);return L?Math.abs(Math.sin(t*17)):0};

async function init(tl,only){await document.fonts.load('700 80px Poppins');window.TL=tl}
function frame(t){const S=window.SCENES,tl=window.TL;let i=0;S.forEach((s,j)=>{if(t>=tl.lines[s.line].t0-(j?.12:0))i=j});
  const s0=i?tl.lines[S[i].line].t0-.12:0,s1=i+1<S.length?tl.lines[S[i+1].line].t0-.12:tl.dur;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1080,1920);
  const z=1+.05*Math.pow(1-clamp((t-s0)/.3),2)*(i?1:0);c.save();c.translate(540,960);c.scale(z,z);c.translate(-540,-960);
  S[i].draw(t-s0,(t-s0)/(s1-s0),t,tl);c.restore();captions(t,tl)}
const shot=(t,q=.93)=>{frame(t);return cv.toDataURL('image/jpeg',q).slice(23)};
