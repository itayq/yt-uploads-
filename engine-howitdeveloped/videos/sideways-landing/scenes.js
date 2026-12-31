const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
// Runway from above. off = metres scrolled (px)
function runway(off,cx=540,w=470){c.fillStyle='#7cbf6a';c.fillRect(0,0,1080,1920);for(let i=0;i<16;i++){const y=((i*137+off)%2100+2100)%2100-90,x=(i%2?1:-1)*(330+rnd(i)*190)+540;ell(x,y,34,16,'#69ab59',0)}
  c.fillStyle='#6d7694';c.fillRect(cx-w/2,0,w,1920);for(const d of[-1,1]){line([[cx+d*w/2,-20],[cx+d*w/2,1940]],10,C.ink);line([[cx+d*(w/2-30),-20],[cx+d*(w/2-30),1940]],9,'#fff')}
  for(let i=-1;i<10;i++){c.fillStyle='#fff';c.fillRect(cx-10,((i*230+off)%2300+2300)%2300-230,20,120)}}
const shadow=(x,y,s,r,d,o)=>{c.save();c.globalAlpha=.25;c.filter='brightness(0)';planeTop(x+d,y+d*.8,s,r,o);c.restore()};
const wind=(t,n=7,col='#fff')=>{for(let i=0;i<n;i++){const x=((t*900+i*430)%1700)-420,y=470+i*(820/n);line([[x,y],[x+230,y]],20,C.ink);line([[x,y],[x+230,y]],9,col);poly([[x+220,y-30],[x+276,y],[x+220,y+30]],col,8)}};
const smoke=(x,y,t)=>{for(let i=0;i<8;i++){const k=clamp(t*1.3-rnd(i)*.3);if(k>0&&k<1)circ(x+(rnd(i+4)-.5)*120*k,y+k*210,20+50*k,`rgba(255,255,255,${.85*(1-k)})`,0)}};
const B52={col:'#7d879f',wing:'#9aa3ba',engCol:'#4a5480',eng:2,span:470,fin:'#4a5480'};
window.SCENES=[
{line:0,draw(t){runway(t*760);const r=-.52+wob(t,.05,5),d=90-20*t;shadow(545,890,1.02,r,d);planeTop(545+wob(t,10,4),890,1.02,r);
  hook('Landing SIDEWAYS?!','Will it CRASH?',t/.25+.35);sam(165,1190,.72,{t,mood:'shock',look:[.7,-.6],armL:[-60,-90],armR:[60,-90]})}},
{line:1,draw(t){runway(t*620);const dr=ramp(t,.6,2.4)*(1-ramp(t,3.4,4.8)),r=-.45*ramp(t,3.2,4.1);shadow(540+dr*250,890,1,r+.06*dr,80);planeTop(540+dr*250,890,1,r+.06*dr);
  wind(t);if(dr>.6&&t<3.2)burst('OH NO!',300,1180,(t-2)/.2,110);pill(t<3.2?'STRONG WIND':'NOSE INTO THE WIND',t<3.2?(t-.7)/.25:(t-3.2)/.25,330,t<3.2?C.white:C.yellow,540,t<3.2?80:70)}},
{line:2,draw(t){runway(t*620);c.setLineDash([44,30]);line([[540,440],[540,1360]],16,C.green);c.setLineDash([]);const r=-.45;shadow(540,960,.95,r,80);planeTop(540,960,.95,r);
  const f=pop((t-.4)/.3);if(t>.4)at(540-190,960-330,f,r,()=>arrow(0,0,60,34,C.yellow));if(t>2.3)at(540,560,pop((t-2.3)/.3),0,()=>arrow(0,0,70,44,C.green));
  tag('NOSE: SIDEWAYS',235,480,C.yellow,42,(t-.5)/.25);tag('PATH: STRAIGHT',835,560,C.green,42,(t-2.4)/.25);wind(t,3)}},
{line:3,draw(t){const v=1-.35*ramp(t,1.2,4);runway(620*t*v);const r=-.45*(1-ramp(t,1.15,1.9)),d=70*(1-ramp(t,0,1.1))+10;
  shadow(540,900,1.1,r,d);if(t>1.1){smoke(470,960,t-1.1);smoke(610,960,t-1.1)}planeTop(540+(t>1.1&&t<1.8?wob(t,7,50):0),900,1.1,r);
  if(t>1.9)sparkles(540,900,470,t);pill(t<1.2?'TOUCHDOWN':'SWING STRAIGHT!',t<1.2?(t-.2)/.25:(t-1.2)/.25,330,t<1.2?C.yellow:C.green)}},
{line:4,draw(t){runway(t*560);const r=-.34,o=B52;shadow(500,900,.98,r,16,o);planeTop(500,900,.98,r,o);
  // wheels under the body, turned to the runway line
  const k=ramp(t,2.7,3.5);for(const[a,b]of[[-24,-150],[24,-150],[-24,130],[24,130]]){const x=500+Math.cos(r)*a-Math.sin(r)*b,y=900+Math.sin(r)*a+Math.cos(r)*b;at(x,y,1,r*(1-k),()=>rr(-13,-38,26,76,10,C.ink,0))}
  if(t>2.6){at(840,1130,pop((t-2.6)/.3),0,()=>{circ(0,0,175,'#fff',12);at(0,0,1,r,()=>{c.setLineDash([16,14]);line([[0,-150],[0,150]],8,'#8f98b5');c.setLineDash([])});at(0,0,1,r*(1-k),()=>{rr(-34,-105,68,210,28,C.ink,0);for(let i=0;i<5;i++)line([[-20,-76+i*38],[20,-76+i*38]],7,'#6d7694')})});if(t>3.6)burst('20°',840,900,(t-3.6)/.2,130)}
  pill(t<2.6?'B-52 BOMBER':'WHEELS TURN!',t<2.6?(t-.4)/.25:(t-2.6)/.25,330)}},
{line:5,draw(t,p,T,tl){c.fillStyle='#8e9ac0';c.fillRect(0,0,1080,1920);for(let i=0;i<5;i++)line([[90+i*290,430],[90+i*290,980]],14,'#fff');
  const car=(x,y,r,col)=>at(x,y,1,r,()=>{for(const a of[-1,1])for(const b of[-1,1])rr(a*104-18,b*130-36,36,72,12,C.ink,0);rr(-104,-215,208,430,64,col,10);rr(-78,-110,156,80,24,C.pane,8);rr(-78,120,156,56,20,C.pane,8);rr(-80,-24,160,138,20,col,7)});
  car(235,700,0,C.blue);car(690,700,-.55,C.red);sam(330,1010,1.15,{t,mood:'smug',talk:talking(T,tl),look:[.8,-.6],armR:[110,-50],armL:[-46,92]})}},
{line:6,draw(t,p,T,tl){cabin();planeWindow(760,860,.95,t,{});glow(270,900,430,.6);sam(270,900,1.12,{t,talk:talking(T,tl),look:[.6+Math.sin(t*2)*.3,0],armR:[62,-62],thumb:1});
  hook('Would you keep','your EYES open?',(t-.15)/.25);const g=ramp(t,1.2,1.6);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
