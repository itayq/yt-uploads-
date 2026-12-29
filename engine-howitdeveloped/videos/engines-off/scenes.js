const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
const puff=(x,y,t)=>{for(let i=0;i<5;i++){const k=(t*.9+i/5)%1;c.fillStyle=`rgba(90,96,120,${.55*(1-k)})`;c.beginPath();c.arc(x-k*230,y-k*50,18+k*42,0,7);c.fill()}};
const streaks=(t,n=8,col='#ffffffdd',v=700)=>{for(let i=0;i<n;i++){const y=600+i*82+rnd(i)*30,x=1200-((t*v+rnd(i+4)*1500)%1500);line([[x,y],[x+130+rnd(i)*90,y]],9,col)}};
const dash=(P,col,lw,off)=>{c.setLineDash([34,26]);c.lineDashOffset=off;line(P,lw,col);c.setLineDash([])};
window.SCENES=[
{line:0,draw(t){sky(t,undefined,undefined,130);const y=860+wob(t,12,3);puff(500,y+118,t);planeSide(540,y,1.06,.03);cross(586,y+127,58,ramp(t,.05,.3));hook('BOTH engines STOPPED.',"Why doesn't it FALL?!",t/.25+.35)}},
{line:1,draw(t){sky(t,undefined,undefined,130);const y=850+wob(t,10,3),k=pop((t-2)/.3);planeSide(500,y,.98);
  if(t<1.95){at(330,1140,1,1.571,()=>arrow(0,0,300*clamp(t/.4)+wob(t,14,9),42,C.red));pill('ENGINES PUSH',(t-.25)/.25,330)}
  else if(t>2){for(const x of[330,470,610])arrow(x,1240,95*k+wob(t+x,8,6),36,C.green);pill('WINGS LIFT',(t-2)/.25,330,C.green)}}},
{line:2,draw(t){sky(t,undefined,undefined,150);const k=ramp(t,.6,1.6);dash([[40,640],[1060,640+390*k]],'#fff',12,-t*160);planeSide(520+wob(t,10),830+k*30,.95,.17*k);
  if(t>2.7)at(860,1010,1,Math.PI,()=>arrow(0,0,130*pop((t-2.7)/.3)+wob(t,10,7),42,C.red));pill(t<2.7?'SLOPE DOWN':'GRAVITY',t<2.7?(t-.9)/.25:(t-2.7)/.25,330)}},
{line:3,draw(t){sky(t,undefined,undefined,260);streaks(t);const y=860+wob(t,14,2.4);planeSide(520,y,1,.08);
  if(t>2){at(860,560+wob(t,16,3),.42,.08,()=>{poly([[-250,-10],[150,-34],[260,0],[150,26],[-250,8]],'#fff',14);poly([[-260,-100],[-210,-100],[-190,-5],[-250,-5]],C.red,14);poly([[-10,0],[60,0],[-40,150],[-80,150]],C.red,14)})}
  pill(t<2?'AIR FLOWS':'A GIANT GLIDER',t<2?(t-.25)/.25:(t-2)/.25,330)}},
{line:4,draw(t){c.fillStyle=vgrad('#1b2350','#4b5a9c');c.fillRect(0,0,1080,1920);for(let i=0;i<40;i++)circ(rnd(i)*1080,rnd(i+50)*1000,3+rnd(i+9)*3,'#ffffffcc',0);circ(900,520,62,'#ffe9a8',8);water(0,1080,1230,1920,t,'#234a9a');
  planeSide(470,860+wob(t,10,3),.86,.04);const f=1-ramp(t,1.6,4);meter(985,1130,420,f,'FUEL',f>.4?C.green:C.red);if(f<.03)cross(506,975,50,ramp(t,4,4.3));pill(t<3.4?'2001':'NO FUEL',t<3.4?(t-1)/.25:(t-3.5)/.25,330)}},
{line:5,draw(t){c.fillStyle=vgrad('#ff9e6b','#ffe0b0',0,1300);c.fillRect(0,0,1080,1920);water(0,1080,1230,1920,t);
  c.fillStyle='#6fae5e';c.beginPath();c.moveTo(330,1300);c.quadraticCurveTo(420,1170,560,1165);c.lineTo(1080,1165);c.lineTo(1080,1300);c.closePath();shape('#6fae5e',9);rr(560,1150,540,30,6,'#5b6380',7);for(let i=0;i<5;i++)rr(600+i*100,1161,50,8,2,'#fff',0);
  const k=ramp(t,.1,3.2),x=lerp(120,760,k),y=lerp(620,1093,k);if(t>3.3)glow(760,1000,420,.7);dash([[60,575],[700,1060]],'#ffffffcc',10,-t*160);planeSide(x,y,.5,.2*(1-ramp(t,2.4,3.2)));
  const m=Math.min(19,Math.round(19*ramp(t,.3,2.2)));tag(m+' MIN',860,620,C.white,80,(t-.3)/.25,C.red);if(t>3.3){sparkles(760,1000,300,t);pill('EVERYONE SURVIVED',(t-3.3)/.25,330,C.green,540,72)}}},
{line:6,draw(t,p,T,tl){cabin();planeWindow(810,850,.72,t,{});rr(150,790,340,520,70,C.blue,10);sam(320,860,1.12,{t,mood:'shock',talk:talking(T,tl),look:[Math.sin(t*9)*.6,0],armL:[-38,80],armR:[38,80]})}},
{line:7,draw(t,p,T,tl){cabin();glow(270,900,430,.6);planeWindow(730,880,1,t,{bend:40});sam(270,880,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});hook('Would you stay calm,','or SCREAM?!',(t-.15)/.25);const g=ramp(t,1.1,1.5);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
