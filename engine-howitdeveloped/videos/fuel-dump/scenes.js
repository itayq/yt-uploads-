const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
// Fuel spray blown back from (x,y). dx,dy = direction, L = length
function spray(x,y,dx,dy,L,t,w=1){for(let i=0;i<44;i++){const k=(t*1.7+i/44)%1,s=(rnd(i)-.5)*150*k*w;circ(x+dx*L*k-dy*s,y+dy*L*k+dx*s,(9+30*k)*w,k<.35?`rgba(255,226,110,.95)`:`rgba(255,240,190,${.95*(1-k)})`,k<.3?4:0)}}
function scale(x,y,k,t){rr(x-330,y,660,60,18,'#8f98b5',10);rr(x-150,y+56,300,240,34,'#fff',11);at(x,y+226,1,0,()=>{for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,104,Math.PI*(1+i/3),Math.PI*(1+(i+1)/3));shape(null,30,[C.green,C.yellow,C.red][i])}at(0,0,1,-1.4+2.75*k+(k>.95?wob(t,.05,40):0),()=>line([[0,0],[0,-104]],12,C.ink));circ(0,0,17,C.ink,0)})}
function umbrella(x,y,s=1){at(x,y,s,0,()=>{line([[0,0],[0,250]],20,C.ink);line([[0,0],[0,250]],8,'#c3cbdd');c.beginPath();c.arc(0,20,210,Math.PI,0);for(let i=0;i<4;i++)c.quadraticCurveTo(210-i*105-52,-30,105-i*105,20);c.closePath();shape(C.red,10)})}
window.SCENES=[
{line:0,draw(t){sky(t,'#3f86e8','#b9e2ff',260);const y=850+wob(t,12);spray(570-105,y+178,-1,.22,720,t,1.35);planeSide(570,y,1.04,-.03);
  hook('Throwing away FUEL','in MID-AIR?!',t/.25+.35);sam(860,1230+wob(t,5),.62,{t,mood:'shock',look:[-.8,-.5],armL:[-60,-90],armR:[60,-90]})}},
{line:1,draw(t){if(t<2.5){sky(t,undefined,undefined,200);c.fillStyle='#7cbf6a';c.fillRect(0,1230,1080,700);c.fillStyle='#6d7694';c.fillRect(0,1230,1080,80);line([[0,1230],[1080,1230]],8,C.ink);const k=ramp(t,.1,2.4);planeSide(lerp(330,640,k),lerp(1060,800,k),.95,-.26*ramp(t,.3,1.2));
    at(lerp(330,640,k)-20,lerp(1060,800,k)-190,pop((t-.8)/.3),0,()=>{poly([[-100,50],[-66,-50],[66,-50],[100,50]],'#6d7694',10);circ(0,-64,22,null,12);font(52);c.fillStyle='#fff';c.fillText('FULL',0,6)});pill('VERY HEAVY',(t-.6)/.25,330)}
   else{const u=t-2.5;cabin();planeWindow(800,820,.8,t,{});rr(130,1010,420,330,70,C.navy,10);sam(340,900,1.15,{t,mood:'sad',look:[0,.6],rot:wob(t,.06,3),armL:[30,70],armR:[-30,70],armsFront:1});c.save();c.globalAlpha=.38*ramp(u,0,.6);c.fillStyle='#5fc46a';c.beginPath();c.arc(340,900,126,0,7);c.fill();c.restore();
    for(let i=0;i<3;i++){const a=t*3+i*2.1;at(340+Math.cos(a)*170,725+Math.sin(a)*34,.9,a,()=>poly([[0,-26],[7,-7],[26,0],[7,7],[0,26],[-7,7],[-26,0],[-7,-7]],C.yellow,5))}
    pill(u<1.5?'SOMEONE IS SICK':'LAND NOW!',u<1.5?u/.25:(u-1.5)/.25,330,u<1.5?C.white:'#ff8f6b')}}},
{line:2,draw(t){hangar();const k=ramp(t,.5,1.9),sq=t>1.8?wob(t,5,40):0;scale(540,1010,k,t);planeSide(540+sq,870,1.02);if(t>1.9){c.save();c.globalAlpha=.25+.2*Math.sin(t*12);c.fillStyle=C.red;c.fillRect(0,0,1080,1920);c.restore()}
  pill(t<1.6?'FULL TANKS':'TOO HEAVY!',t<1.6?(t-.4)/.25:(t-1.6)/.25,330,t<1.6?C.yellow:'#ff8f6b')}},
{line:3,draw(t){sky(t,'#3f86e8','#7fbcf8',40);const f=1-.7*ramp(t,.7,4.3),x=540,y=800+wob(t,8);if(t>.7)for(const d of[-1,1])spray(x+d*395,y+150,d*.05,1,640,t+d+1,1);planeTop(x,y,1,0,{tank:f});
  if(t>2.2)at(540,1260,pop((t-2.2)/.3),-.03,()=>{rr(-250,-60,500,120,24,'#fff',11);font(60);c.fillStyle=C.red;c.fillText('TONS / MINUTE',0,5)});pill('PUMPS OUT',(t-.4)/.25,330)}},
{line:4,draw(t){sky(t,'#3f7fe0','#d6efff',30);c.fillStyle='#7cbf6a';c.fillRect(0,1290,1080,700);line([[0,1290],[1080,1290]],8,C.ink);const px=600+wob(t,10);spray(px-75,725,-1,.25,470,t,.8);planeSide(px,610,.62);
  const vap=ramp(t,2.1,2.9);for(let i=0;i<34;i++){const k=(t*.5+rnd(i))%1,x=90+rnd(i+5)*900,y=770+k*(vap>.5?270:420),a=vap?clamp(1-k*1.15*vap):1;if(a<=0)continue;at(x,y,1,0,()=>{c.globalAlpha=a;if(vap&&k>.35)circ(Math.sin(i+t*2)*20,0,18+44*k,'rgba(255,255,255,.6)',0);else{c.beginPath();c.moveTo(0,-22);c.bezierCurveTo(22,6,14,22,0,22);c.bezierCurveTo(-14,22,-22,6,0,-22);shape(C.yellow,5)}c.globalAlpha=1})}
  sam(540,1165,.72,{t,mood:t<2.4?'shock':'happy',look:[0,-1],armR:[70,-60]});umbrella(638,985,.55);
  if(t>2.9)tag('MOSTLY VAPOR',250,1010,C.white,44,(t-2.9)/.25);pill(t<2.1?'FUEL RAIN?':'IT TURNS TO VAPOR',t<2.1?(t-.3)/.25:(t-2.3)/.25,330,t<2.1?C.yellow:C.green,540,72)}},
{line:5,draw(t,p,T,tl){sky(t);c.fillStyle='#7cbf6a';c.fillRect(0,1240,1080,700);line([[0,1240],[1080,1240]],8,C.ink);for(let i=0;i<12;i++){const k=(t*.55+rnd(i))%1;at(80+rnd(i+3)*920,480+k*720,1,wob(t+i,.5,3),()=>{rr(-50,-28,100,56,8,'#8fdc9a',7);circ(0,0,15,'#fff',5)})}
  sam(480,960,1.2,{t,mood:'smug',talk:talking(T,tl),look:[.5,-.8],armR:[110,-40],armL:[-46,92]});umbrella(695,860,.95)}},
{line:6,draw(t,p,T,tl){sky(t,'#3f86e8','#b9e2ff',60);c.setLineDash([30,24]);ell(720,860,270,190,null,10);c.setLineDash([]);const a=t*1.5;planeTop(720+Math.cos(a)*270,860+Math.sin(a)*190,.33,a+Math.PI);glow(260,960,420,.7);
  sam(260,960,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});hook('DUMP the fuel, or','CIRCLE for hours?',(t-.15)/.25);const g=ramp(t,1.6,2);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
