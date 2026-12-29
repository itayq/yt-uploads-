const wob=(t,a,f=2.2)=>Math.sin(t*f)*a, LAND='#c08c57', WALL='#a9afc0';
function ground(y=1300){c.fillStyle=LAND;c.fillRect(0,y,1080,1920-y);line([[0,y],[1080,y]],8,C.ink)}
// Close view of one lock. L = water level, gl/gr = left/right gate closed 0..1
function lock(t,L,gl,sx,o={}){const lo=1170,hi=870,fl=1290;
  water(0,130,lo,fl,t);water(130,950,L,fl,t,'#3c97ee');water(950,1080,hi,fl,t);ship(sx,(sx<130?lo:L)+14+wob(t,3),.98);
  ground(fl);
  if(o.pipe){rr(800,fl+18,250,66,20,'#3c97ee',9);const f=(t*220)%90;for(let i=0;i<3;i++){const x=1020-((f+i*80)%220);if(x>830)at(x,fl+51,1,-1.571,()=>poly([[-10,8],[-10,-8],[-20,-8],[0,-28],[20,-8],[10,-8],[10,8]],'#fff',0))}
    c.fillStyle='#3c97ee';c.fillRect(975,fl-8,50,40);c.fillRect(825,fl-8,50,40)}
  const gate=(x,k)=>{const h=(fl-800)*k;if(k>0)rr(x-20,fl-h,40,h,6,WALL,9);if(k>.9)for(let i=1;i<5;i++)line([[x-18,fl-h*i/5],[x+18,fl-h*i/5]],5,C.ink)};
  gate(130,gl);gate(950,1)}
// Whole canal from the side. u = trip 0..1 (null = no ship)
const LV=[1190,1110,1030,950],XS=[150,280,410,690,820,950];
function canal(t,u,y0=0){const X=[0,...XS,1080],lev=[0,1,2,3,2,1,0].map(i=>LV[i]+y0);
  c.fillStyle='#7cbf6a';c.beginPath();c.moveTo(90,1300+y0);c.quadraticCurveTo(540,560+y0,990,1300+y0);c.fill();
  c.fillStyle=LAND;c.fillRect(0,1250+y0,1080,1920);
  for(let i=0;i<7;i++){water(X[i],X[i+1],lev[i],1300+y0,t,i===3?'#3c97ee':'#2a85de');poly([[X[i],lev[i]+70],[X[i+1],lev[i]+70],[X[i+1],1310+y0],[X[i],1310+y0]],i===0||i===6?null:LAND,0)}
  c.fillStyle=LAND;c.fillRect(0,1262+y0,1080,700);
  for(let i=1;i<7;i++){const top=Math.min(lev[i-1],lev[i])-34;rr(X[i]-10,top,20,1262+y0-top,4,WALL,6)}
  if(u!=null){const mid=i=>(X[i]+X[i+1])/2,p=clamp(u)*6,i=Math.min(5,Math.floor(p)),k=p-i,m=smooth(clamp(k*2-1)),v=smooth(clamp(k*2));
    ship(lerp(mid(i),mid(i+1),m),lerp(lev[i],lev[i+1],i<3?v:smooth(clamp(k*2-1)))+4,.25)}}
window.SCENES=[
{line:0,draw(t){sky(t);const L=1170-300*ramp(t,.15,2);lock(t,L,1,540);
  for(const x of[215,865])arrow(x,L+80,80,38,C.red);hook('This SHIP climbs','a HILL. How?!',t/.25+.35)}},
{line:1,draw(t){sky(t);canal(t,null,0);ship(75,LV[0]+4,.25);const k=ramp(t,2.6,3.2);if(k>0){line([[540,LV[0]],[540,LV[0]-(LV[0]-LV[3])*k]],14,C.ink);line([[540,LV[0]],[540,LV[0]-(LV[0]-LV[3])*k]],7,C.red);line([[500,LV[0]],[580,LV[0]]],8,C.red);line([[500,LV[0]-(LV[0]-LV[3])*k],[580,LV[0]-(LV[0]-LV[3])*k]],8,C.red);
  tag('85 FEET UP',540,790,C.white,64,(t-3)/.25,C.red)}
  pill('PANAMA CANAL',(t-.3)/.25,330)}},
{line:2,draw(t){sky(t);lock(t,1170,ramp(t,3.4,3.9),lerp(-330,540,ramp(t,.1,3)));pill('THE LOCK',(t-1.9)/.25,330)}},
{line:3,draw(t){sky(t);const L=1170-300*ramp(t,1,4);lock(t,L,1,540,{pipe:t>.2&&t<4.2});if(t>2.4)for(const x of[215,865])arrow(x,L+110,70*pop((t-2.4)/.3),36,C.green);
  pill(t<2.4?'WATER IN':'SHIP UP!',t<2.4?(t-.4)/.25:(t-2.4)/.25,330)}},
{line:4,draw(t){sky(t);lock(t,870,1,540,{pipe:1});if(t<1.7){at(540,1090,1,0,()=>{rr(-130,-85,260,170,30,'#8f98b5',10);circ(0,0,52,'#dfe4f0',9);at(0,0,1,t*8,()=>{for(let i=0;i<3;i++)at(0,0,1,i*2.09,()=>line([[0,0],[0,-36]],12,C.ink))})});cross(540,1090,110,ramp(t,.55,.8));pill('NO PUMPS',(t-.3)/.25,330)}
  else{arrow(1015,1060,-1,1,C.green,0);at(1015,940,1,Math.PI,()=>arrow(0,0,110+wob(t,12,8),34,C.yellow));pill('GRAVITY',(t-1.8)/.25,330,C.green)}}},
{line:5,draw(t,p){sky(t);canal(t,clamp(p*1.08));const n=p<.36?'3 STEPS UP':p<.62?'THE LAKE':'3 STEPS DOWN';pill(n,p<.36?(t-.15)/.25:p<.62?(p-.36)*18:(p-.62)*18,330)}},
{line:6,draw(t,p,T,tl){cabin();rr(480,560,520,700,30,'#8f98b5',10);c.save();c.beginPath();c.rect(530,640,420,570);c.clip();c.fillStyle='#bfe6ff';c.fillRect(530,640,420,570);const L=1150-170*ramp(t,.3,1.6);water(530,950,L,1220,t);ship(740,L+8,.72);c.restore();c.beginPath();c.rect(530,640,420,570);shape(null,9);
  rr(660,575,160,54,12,C.ink,0);font(40);c.fillStyle=C.yellow;c.fillText(t>.9?'85 FT':'0 FT',740,604);
  sam(250,895,1,{t,mood:'happy',talk:talking(T,tl),look:[.9,0],armR:[95,-30]})}},
{line:7,draw(t,p,T,tl){sky(t);water(0,1080,1180,1920,t);ship(790,1190+wob(t,5),.8,wob(t,.02,1.7));glow(280,850,420,.7);sam(280,830,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});
  hook('Ride it up, or sail','the long way around?',(t-.15)/.25);const g=ramp(t,1.7,2.1);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
