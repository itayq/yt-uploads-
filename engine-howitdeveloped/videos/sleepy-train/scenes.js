const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
const zzz=(x,y,t)=>{for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;at(x+k*110,y-k*190,.5+k*.7,.1,()=>outlined('Z',0,0,90,`rgba(255,255,255,${1-k*.5})`,.16))}};
// Train from the side, nose right. (x,y) = rail under the nose car
function train(x,y,s,t,v=1,sparks=0){at(x,y,s,0,()=>{for(const X of[-1180,-590]){rr(X,-330,560,280,34,'#fff',10);rr(X+5,-150,550,46,0,C.blue,0);for(let i=0;i<4;i++)rr(X+40+i*130,-285,92,96,18,C.pane,8)}
  c.beginPath();c.moveTo(0,-330);c.lineTo(250,-330);c.bezierCurveTo(400,-320,490,-200,520,-50);c.lineTo(0,-50);c.closePath();shape('#fff',10);poly([[5,-150],[478,-150],[494,-104],[5,-104]],C.blue,0);rr(40,-285,100,96,18,C.pane,8);poly([[300,-290],[372,-262],[430,-185],[300,-185]],C.pane,8);circ(480,-78,15,C.yellow,6);
  for(const X of[-1080,-740,-490,-150,90,400])at(X,-34,1,t*12*v,()=>{circ(0,0,40,'#6d7694',9);line([[-26,0],[26,0]],7,C.ink)});
  if(sparks)for(const X of[-150,90,400])for(let i=0;i<7;i++){const k=(t*3+i/7+X)%1,q=k<0?k+1:k;line([[X-40-q*130,-6-rnd(i+X)*70*q],[X-62-q*150,-10-rnd(i+X)*84*q]],8,i%2?C.yellow:'#ff8f3c')}})}
function land(t,v=1){sky(t,undefined,undefined,60);c.fillStyle='#7cbf6a';c.fillRect(0,1150,1080,800);line([[0,1150],[1080,1150]],8,C.ink);const o=(t*900*v)%120;for(let i=-1;i<11;i++)rr(i*120-o,1212,64,34,6,'#8a5a34',6);line([[0,1204],[1080,1204]],22,C.ink);line([[0,1204],[1080,1204]],9,'#c3cbdd')}
// Driver cab. lit = warning light 0..1
function cab(t,v,lit,alarm){c.fillStyle=alarm&&Math.sin(t*14)>0?'#8a3b52':'#5c6791';c.fillRect(0,0,1080,1920);c.save();c.beginPath();c.roundRect(90,430,900,440,60);c.clip();c.fillStyle=vgrad('#86cfff','#c4e9ff',430,870);c.fillRect(90,430,900,440);c.fillStyle='#7cbf6a';c.fillRect(90,700,900,200);
  poly([[520,700],[560,700],[760,880],[320,880]],'#a9a08f',7);for(let i=0;i<6;i++){const k=((t*v*1.6+i/6)%1)**2;line([[540-20-180*k,700+180*k],[540+20+180*k,700+180*k]],5+10*k,'#8a5a34')}line([[528,700],[380,880]],9,C.ink);line([[552,700],[700,880]],9,C.ink);c.restore();c.beginPath();c.roundRect(90,430,900,440,60);shape(null,12);}
// Desk, drawn in front of the driver
function desk(t,lit){poly([[0,1130],[1080,1130],[1080,1920],[0,1920]],'#39426b',10);
  at(850,1010,1,0,()=>{if(lit)glow(0,0,260,.95*lit);rr(-80,-10,160,140,14,'#39426b',9);circ(0,0,62,lit?C.yellow:'#6d7694',10);})}
const sleeper=(x,y,s,t,o={})=>sam(x,y,s,{t,mood:'sad',shut:1,rot:.2+wob(t,.03,1.6),armL:[-50,95],armR:[50,95],...o});
window.SCENES=[
{line:0,draw(t){cab(t,1.3,0);sleeper(420,900,1.3,t);desk(t,0);zzz(570,740,t+.6);hook('The driver is ASLEEP!','Who stops the train?!',t/.25+.35)}},
{line:1,draw(t){const on=t>4.2;cab(t,1,on?.7+.3*Math.sin(t*10):0);sam(420,890,1.2,{t,mood:on?'shock':'happy',look:on?[.9,.1]:[Math.sin(t*1.5)*.6,0],armL:[-50,95],armR:[50,95]});desk(t,on?.7+.3*Math.sin(t*10):0);
  if(t<4.2){const k=clamp((t-1.8)/2.4);at(850,730,1,0,()=>{circ(0,0,80,'#fff',10);c.fillStyle=C.red;c.beginPath();c.moveTo(0,0);c.arc(0,0,66,-1.571,-1.571+6.283*k);c.fill()})}
  pill(on?'LIGHT ON!':'ARE YOU AWAKE?',on?(t-4.2)/.25:(t-.4)/.25,330)}},
{line:2,draw(t){c.fillStyle=vgrad('#5c6791','#8e9ac0');c.fillRect(0,0,1080,1920);c.fillStyle='#39426b';c.fillRect(0,1210,1080,800);line([[0,1210],[1080,1210]],10,C.ink);
  const up=t>3?ramp(t,3,3.3)*(1-ramp(t,4,4.3)):0,a=-.28*up;at(330,1190,1,a,()=>{rr(0,-60,440,54,16,C.yellow,10);for(let i=0;i<6;i++)line([[60+i*62,-52],[60+i*62,-16]],8,C.ink)});rr(290,1160,90,54,12,'#6d7694',9);
  at(560,1112-up*170,1,a*.6,()=>{limb(-150,-470,-90,-140,120,C.navy);c.beginPath();c.moveTo(-160,-150);c.lineTo(-20,-150);c.bezierCurveTo(10,-90,170,-90,190,0);c.lineTo(-160,0);c.closePath();shape('#8a5a34',11);rr(-166,-8,362,30,8,C.ink,0)});
  if(up>.2)arrow(900,1080,150*up,44,C.green);const n=Math.max(0,Math.min(30,Math.round(30*(1-ramp(t,.3,3)))));at(840,620,1,0,()=>{circ(0,0,130,'#fff',12);font(120);c.fillStyle=n<8?C.red:C.ink;c.fillText(t>3.4?'30':n,0,8)});pill(t<3?'HOLD THE PEDAL':'NOW LIFT!',t<3?(t-.5)/.25:(t-3)/.25,330,t<3?C.yellow:C.green)}},
{line:3,draw(t){const al=t>1.1;cab(t,1,1,al);sleeper(420+(al?wob(t,8,40):0),890,1.2,t);desk(t,1);if(!al)zzz(570,740,t);else{for(const d of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.arc(850,1010,110+i*48+(t*90)%48,d<0?2.6:-.5,d<0?3.7:.6);shape(null,12,C.red)}burst('BEEP!',850,790,(t-1.1)/.2+0,110)}
  pill(al?'WAKE UP!':'NO ANSWER',al?(t-1.1)/.25:(t-.2)/.25,330,al?'#ff8f6b':C.yellow)}},
{line:4,draw(t){const b=t>2.6,v=1-ramp(t,2.6,4);const d=t<2.6?t:2.6+(4-2.6)/2*(1-Math.pow(1-clamp((t-2.6)/1.4),2));land(d);train(420+(b?wob(t,6*v,40):0),1200,1.0,d,1,b&&v>.02?1:0);
  if(t>1.2&&!b)at(210,730,1,0,()=>{poly([[20,-110],[-60,20],[-6,20],[-26,110],[60,-24],[6,-24]],C.yellow,10);cross(0,0,100,ramp(t,1.5,1.8))});
  if(v<.02)burst('STOPPED!',540,680,(t-4)/.2,130);pill(b?'BRAKES!':'POWER OFF',b?(t-2.6)/.25:(t-1.2)/.25,330,b?'#ff8f6b':C.yellow)}},
{line:5,draw(t,p,T,tl){c.fillStyle=vgrad('#2a3566','#5b6cae');c.fillRect(0,0,1080,1920);c.fillStyle='#8a5a34';c.fillRect(0,1230,1080,700);line([[0,1230],[1080,1230]],9,C.ink);at(800,1060+wob(t,6,40),1,wob(t,.05,44),()=>{for(const d of[-1,1]){circ(d*80,-135,46,C.red,9);line([[d*70,110],[d*100,160]],18,C.ink)}circ(0,0,140,C.red,11);circ(0,0,108,'#fff',9);line([[0,0],[0,-72]],12,C.ink);line([[0,0],[50,26]],12,C.ink)});
  sam(350,910,1.2,{t,mood:'smug',talk:talking(T,tl),look:[.9,.4],armR:[100,30],armL:[-46,92]})}},
{line:6,draw(t,p,T,tl){land(t,.5);train(900,1200,.62,t,.5);glow(270,820,420,.7);sam(270,800,1.1,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});
  hook('Would you ride with','NO DRIVER?',(t-.15)/.25);const g=ramp(t,1.5,1.9);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
