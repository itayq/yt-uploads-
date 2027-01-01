const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
const flip=(x,y,s,r,f)=>{c.save();c.translate(x,y);c.scale(-1,1);c.rotate(r||0);c.scale(s,s);f();c.restore()};
// Supermarket chicken, flying right
function chicken(x,y,s=1,r=0){at(x,y,s,r,()=>{const S='#f6c9a0';for(const d of[-1,1]){at(-78,d*34-4,1,d*.25,()=>{line([[-90,0],[-20,0]],26,C.ink);line([[-90,0],[-20,0]],12,'#fff');circ(-94,-10,13,'#fff',6);circ(-94,10,13,'#fff',6);ell(-12,0,52,34,S,8)})}
  ell(20,0,104,76,S,9);c.beginPath();c.arc(40,10,40,.2,2.6);shape(null,7);line([[10,-46],[34,-52]],7,'#fff')})}
const speed=(x,y,t,n=5,L=190)=>{for(let i=0;i<n;i++){const Y=y-70+i*140/(n-1),o=(t*1400+i*97)%90;line([[x-120-o,Y],[x-120-o-L,Y]],11,'#fff')}};
// Air cannon, muzzle at (x,y), pointing right. cut = see inside
function cannon(x,y,s,t,o={}){at(x,y,s,o.r||0,()=>{rr(-760,-130,270,260,60,C.blue,11);rr(-700,-40,150,80,16,'#fff',8);font(46);c.fillStyle=C.ink;c.fillText('AIR',-625,4);rr(-500,-74,500,148,18,'#8f98b5',11);rr(-40,-92,52,184,14,'#6d7694',10);if(o.cut){rr(-440,-52,370,104,20,'#e6ecf5',8);chicken(-250,0,.52)}})
  if(!o.noleg){rr(x-470*s,y+70*s,60*s,190*s,8,'#6d7694',9);rr(x-180*s,y+70*s,60*s,190*s,8,'#6d7694',9)}}
function bird(x,y,s,t){at(x,y,s,0,()=>{const f=Math.sin(t*16)*40;poly([[-60,0],[-130,-26],[-126,30]],'#6d7694',8);ell(0,0,76,44,'#8f98b5',9);circ(66,-26,34,'#8f98b5',9);poly([[96,-34],[136,-20],[96,-10]],C.yellow,7);circ(74,-32,7,C.ink,0);poly([[-34,-10],[26,-10],[-10,-90-f]],'#6d7694',9)})}
// Big cockpit window. crack 0..1, th = glass layers
function win(x,y,s,o={}){at(x,y,s,0,()=>{poly([[-330,-300],[250,-300],[330,300],[-330,300]],'#fff',13);poly([[-270,-240],[200,-240],[266,240],[-270,240]],C.pane,10);line([[-200,-180],[-90,-180]],14,'#fff');line([[-200,-140],[-140,-140]],14,'#fff');
  if(o.crack){const P=[[-250,-90],[-120,-220],[90,-210],[180,-40],[150,170],[-60,200],[-220,120]];P.forEach(([a,b],i)=>line([[-20,0],[a*.5+((i%2)*26-13),b*.5+13],[a*o.crack,b*o.crack]],8,C.ink))}})}
window.SCENES=[
{line:0,draw(t){hangar();const x=lerp(330,560,clamp(t/2.6)*1);flip(930,870+wob(t,4),.98,0,()=>planeSide(0,0,1,0));cannon(210,905,.62,t);if(t<.35)burst('BOOM!',300,690,t/.1+.4,110);
  speed(x,905,t);chicken(x,905+wob(t,10,9),.95,wob(t,.16,7));sam(190,1215,.7,{t,mood:'smug',hat:1,look:[.8,-.5],armR:[70,-60]});
  hook('Shooting a CHICKEN','at a PLANE?!',t/.25+.35)}},
{line:1,draw(t){sky(t,'#3f86e8','#b9e2ff',240);if(t<2.1){planeFront(540,900+wob(t,8),1.05,{t,bend:60});const k=ramp(t,.1,2);bird(lerp(60,420,k),lerp(560,790,k),lerp(.7,1.1,k),t)}
  else{const u=t-2.1,k=(u*1.1)%1;bird(290,760,1.5,t);speed(250,760,t,4,90);outlined('=',540,765,170,C.yellow);circ(800,760,120,'#39426b',12);circ(765,715,26,'#8f98b5',0);}
  pill(t<2.1?'BIRD STRIKE':'LIKE A CANNONBALL',t<2.1?(t-.5)/.25:(t-3.6)/.25,330,t<2.1?C.yellow:'#ff8f6b',540,72);if(t>2.1)tag('HUNDREDS OF MPH',540,1120,C.white,56,(t-2.3)/.25,C.red)}},
{line:2,draw(t){hangar();const k=ramp(t,1.6,2.6);cannon(900,950,1,t,{cut:k>.98});if(k<=.98){sam(330,lerp(1090,1090,k),.01,{t});chicken(lerp(360,650,k),lerp(640,950,k)-90*Math.sin(Math.PI*k),.8,wob(t,.08))}
  sam(200,690,.95,{t,mood:'happy',hat:1,look:[.8,.5],armR:k<1?[110,-10]:[62,-62],thumb:k>=1});pill(k<1?'DEAD CHICKEN':'AIR CANNON',k<1?(t-1)/.25:(t-2.6)/.25,330)}},
{line:3,draw(t){const hit=1.3;sky(t);c.fillStyle=vgrad('#5c6791','#8e9ac0');c.fillRect(0,0,1080,1920);const sh=t>hit&&t<hit+.5?wob(t,14,60):0;win(700+sh,900,1,{crack:t>hit?.55*ramp(t,hit,hit+.2):0});
  if(t<hit){const k=clamp(t/hit);const x=lerp(-60,640,k);speed(x,900,t,6,240);chicken(x,900,1.25,t*1.2)}
  else{const u=t-hit;chicken(640-300*u,900+620*u*u-180*u,1.2,-u*3);if(u<.9)burst('BAM!',430,660,u/.12,170);for(let i=0;i<10;i++){const a=i*.63;if(u<.7)line([[560+Math.cos(a)*(140+u*300),900+Math.sin(a)*(140+u*300)],[560+Math.cos(a)*(200+u*380),900+Math.sin(a)*(200+u*380)]],14,C.yellow)}}
  if(t>2)at(540,1290,pop((t-2)/.3),-.03,()=>{rr(-230,-66,460,132,26,'#fff',11);font(76);c.fillStyle=C.red;c.fillText('350 MPH',0,5)});pill('CAN IT HOLD?',(t-.4)/.25,330)}},
{line:4,draw(t){if(t<2.3){hangar();const fix=t>1.2;win(600,880,.9,{crack:fix?0:1});if(!fix)cross(600,880,150,ramp(t,.2,.45));else{at(600,880,.9,0,()=>{for(let i=1;i<4;i++)poly([[-270+i*16,-240+i*16],[200-i*12,-240+i*16],[266-i*14,240-i*16],[-270+i*16,240-i*16]],null,7)});sparkles(600,880,330,t)}sam(160,1050,.9,{t,mood:fix?'happy':'sad',hat:1,look:[.8,-.4],armR:fix?[62,-62]:[52,95],thumb:fix});
    pill(fix?'BUILD IT STRONGER':'IT BROKE!',fix?(t-1.2)/.25:(t-.15)/.25,330,fix?C.yellow:'#ff8f6b',540,72)}
   else{const u=t-2.3,k=ramp(u,.1,1.8);sky(t);c.fillStyle='#7cbf6a';c.fillRect(0,1240,1080,700);c.fillStyle='#6d7694';c.fillRect(0,1180,1080,90);line([[0,1180],[1080,1180]],8,C.ink);planeSide(lerp(250,560,k),lerp(690,985,k),.98,.12*(1-k));if(k>.97)sparkles(560,960,420,t);pill('STILL LANDS SAFELY',(u-.3)/.25,330,C.green,540,70)}}},
{line:5,draw(t,p,T,tl){cabin();planeWindow(830,740,.68,t,{});sam(390,900,1.2,{t,mood:'happy',talk:talking(T,tl),look:[.8,.4],armR:[150,40],armL:[-46,92]});rr(560,1085,420,34,14,'#8f98b5',9);chicken(690,1035,.62);ell(880,1066,90,26,'#fff',8);for(let i=0;i<5;i++){c.beginPath();c.arc(840+i*20,1050,26,3.3,6.1);shape(null,9,C.yellow)}}},
{line:6,draw(t,p,T,tl){sky(t,undefined,undefined,120);win(720,900,.86,{});at(700,920,1,0,()=>sam(0,0,.95,{t,talk:talking(T,tl),look:[-.9+Math.sin(t*2)*.2,0],armL:[-60,-60],armR:[60,-60]}));chicken(190+wob(t,30,2),860+wob(t,20,3),.8,wob(t,.2,4));
  hook('Would you sit','behind that WINDOW?',(t-.15)/.25);const g=ramp(t,1.3,1.7);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
