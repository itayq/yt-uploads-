const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
// Cabin door seen from inside. (x,y) = middle. o.sh = shake px, o.turn = handle angle
function door(x,y,s,t,o={}){at(x,y,s,0,()=>{rr(-235,-430,470,860,120,'#aab4cd',10);rr(-200+(o.sh||0),-395,400,790,95,'#f4f6fb',10);
  at(o.sh||0,-190,1,0,()=>{rr(-72,-90,144,180,60,'#dfe4f0',8);c.save();c.beginPath();c.roundRect(-50,-68,100,136,42);c.clip();c.fillStyle=vgrad('#2f7dfa','#bfe8ff',-68,68);c.fillRect(-60,-70,120,140);cloud(((-t*70)%220+220)%220-110,20,.5);c.restore();c.beginPath();c.roundRect(-50,-68,100,136,42);shape(null,7)});
  at(o.sh||0,60,1,o.turn||0,()=>{rr(-120,-20,240,40,20,C.red,9);circ(0,0,34,'#dfe4f0',9)});
  rr(-90+(o.sh||0),180,180,64,14,C.red,8);font(40);c.fillStyle='#fff';c.fillText('EXIT',o.sh||0,215)})}
const face=(x,y,s,t,o)=>sam(x,y,s,{t,mood:'shock',...o});
// Top view of the wall and the door. d = how far the door is pulled into the cabin
function wall(t,d,o={}){c.fillStyle='#e6ecf5';c.fillRect(0,0,640,1920);c.save();c.beginPath();c.rect(640,0,440,1920);c.clip();sky(t,undefined,undefined,300);c.restore();
  poly([[600,-20],[690,-20],[690,690],[600,640]],C.wing,9);poly([[600,1940],[690,1940],[690,1090],[600,1140]],C.wing,9);
  poly([[596-d,634],[694-d,692],[694-d,1088],[596-d,1146]],o.col||'#fff',10);
  tag('CABIN',190,480,C.white,46);tag('OUTSIDE',900,480,C.white,46)}
const push=(t,x,n,w,col)=>{for(let i=0;i<n;i++){const y=890+(i-(n-1)/2)*92;at(x+wob(t+i,10,7),y,1,1.571,()=>arrow(0,0,150,w,col))}};
window.SCENES=[
{line:0,draw(t){cabin();const sh=wob(t,9,38)*ramp(t,.1,.4);glow(720,900,620,.55+.2*Math.sin(t*9));door(720,900,.98,t,{sh,turn:-.7*ramp(t,.05,.6)});
  sam(330+wob(t,8,20),930,1.08,{t,mood:'smug',look:[.9,.2],rot:-.12,armR:[190,-120+wob(t,8,20)],armL:[-40,95]});
  hook('Opening the DOOR','in mid-air?!',t/.25+.35);
  const k=pop((t-1.7)/.3);if(t>1.7){face(170,1250+(1-k)*400,.6,t,{armL:[-60,-90],armR:[60,-90]});face(900,1250+(1-k)*400,.6,t+1,{armL:[-60,-90],armR:[60,-90]})}}},
{line:1,draw(t,p){sky(t,'#3f86e8','#a9d6ff',140);const f=ramp(t,3,4.4);planeSide(540,900+wob(t,10),1.12);
  for(let i=0;i<46;i++){const k=rnd(i),o=rnd(i+60);if(i/46>f)continue;circ(540-250+k*560+Math.sin(t*5+i)*10,900+(-20+o*62)+Math.cos(t*4+i)*8,9,C.yellow,4)}
  for(let i=0;i<9;i++)circ(80+rnd(i+7)*920,560+rnd(i+30)*640*(i%2?1:.15)+Math.sin(t*2+i)*18,9,'#fff',4);
  if(p<.6)pill('THIN AIR OUTSIDE',(t-.3)/.25,330,C.white);else pill('THICK AIR INSIDE',(t-3)/.25,330)}},
{line:2,draw(t){wall(t,0);push(t,300,5,46,C.red);if(t>2.2){at(330,1290,pop((t-2.2)/.3),-.03,()=>{rr(-270,-66,540,132,26,'#fff',11);font(72);c.fillStyle=C.red;c.fillText('10,000+ LB',0,5)})}pill('AIR PUSHES OUT',(t-.4)/.25,330)}},
{line:3,draw(t){const k=ramp(t,1.6,2.7),b=t<2.7?k:1-ramp(t,3.2,3.6);wall(t,170*b);
  if(t>1.1&&t<2.9)at(500-170*b,890,1,-1.571,()=>arrow(0,0,150,44,C.green));if(t>3.6)burst('STUCK!',390,890,(t-3.6)/.2,120);
  pill(t<3.2?'MUST MOVE IN FIRST':'LIKE A PLUG',t<3.2?(t-.6)/.25:(t-3.2)/.25,330,C.yellow,540,72)}},
{line:4,draw(t){cabin();const lose=t>3.1,sh=lose?0:wob(t,5,34);door(740,900,.98,t,{sh,turn:-.7+wob(t,.05,20)});
  for(let i=0;i<4;i++){const q=((t*1.6+i/4)%1);circ(430+q*200,640+i*170,16,C.yellow,6)}
  if(!lose)sam(330,930,1.08,{t,mood:'shock',look:[.9,.2],rot:-.28+wob(t,.04,22),armR:[190,-60],armL:[170,10]});
  else sam(290,980+30*ramp(t,3.1,3.4),1.05,{t,mood:'sad',shut:1,rot:-.16,armL:[-70,90],armR:[70,90]});
  if(lose)pill('AIR WINS!',(t-3.1)/.25,330,C.green,540,100);else pill('MAN VS AIR',(t-.3)/.25,330)}},
{line:5,draw(t,p,T,tl){cabin();door(800,900,.8,t,{turn:0});at(180,560,pop(t/.25),0,()=>{rr(-110,-70,220,140,22,C.navy,9);font(64);c.fillStyle='#fff';c.fillText('WC',-24,4);at(68,0,.45,1.571,()=>arrow(0,30,40,34,C.yellow))});
  sam(400,900,1.15,{t,mood:'happy',talk:talking(T,tl),look:[-.8,-.3],armL:[-110,-70],armR:[50,95]})}},
{line:6,draw(t,p,T,tl){cabin();glow(270,900,430,.6);door(760,900,.85,t,{});sam(270,890,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});
  hook('What would','YOU do?',(t-.15)/.25);const g=ramp(t,1.2,1.6);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
