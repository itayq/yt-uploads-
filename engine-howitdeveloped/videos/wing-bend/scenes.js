const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
window.SCENES=[
{line:0,draw(t){sky(t);const b=150*ramp(t,.05,.9)+wob(t,14,7)*ramp(t,.6,1);
  planeFront(540,900,1.08,{bend:b,t});
  for(const d of[-1,1])arrow(540+d*430,1190-wob(t,10,6),90,38,C.red);
  hook('This wing BENDS UP.',"Why doesn't it SNAP?!",t/.25+.35)}},
{line:1,draw(t){sky(t);planeFront(540,880+wob(t,10),1.08,{bend:95+wob(t,10,3),t});
  for(const d of[-1,1])for(const[i,x]of[[0,250],[1,350],[2,450]])arrow(540+d*x,1150-i*14,90*pop((t-.2-i*.12)/.3)+wob(t+i,8,6),32,C.green);
  pill('LIFT',(t-.45)/.25,330)}},
{line:2,draw(t,p){sky(t,'#a9b9d6','#dfe6f2');const k=ramp(t,1.9,3);planeFront(445,820+k*150,.84,{bend:0,thick:34+70*ramp(t,.1,.5),t});
  meter(958,1130,460,.3+.65*k,'WEIGHT',k>.6?C.red:C.green);pill(k>.4?'TOO HEAVY':'STIFF WING',k>.4?(t-2.4)/.25:(t-.3)/.25,330);}},
{line:3,draw(t){sky(t);c.fillStyle='#2f8fe0';c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,1150+Math.sin(x/70+t*2)*12);c.lineTo(1080,1920);c.fill();
  const pull=ramp(t,.4,1.2)*(1+wob(t,.12,9)),by=wob(t,8,2);
  at(330,1130+by,1,0,()=>{sam(0,-255,.95,{t,mood:pull>.5?'shock':'happy',look:[.8,.2],armR:[105,-10],armL:[-40,95]});
    poly([[-230,0],[250,0],[180,95],[-160,95]],'#c77a3c',9)});
  // rod: bends down toward the fish
  const rx=500,ry=990+by,P=[];for(let i=0;i<=24;i++){const k=i/24;P.push([rx+380*k,ry-330*k+pull*230*k*k])}
  line(P,22,C.ink);line(P,10,'#e0a24c');const e=P[24];line([e,[e[0]+10,1140]],5,'#fff');
  at(e[0]+10,1235+wob(t,10,8),1.15,-1.2,()=>{poly([[-60,0],[-105,-32],[-105,32]],'#ff9a3c',8);ell(0,0,66,36,'#ff9a3c',8);circ(30,-8,9,C.ink,0)});
  pill('IT FLEXES',(t-.9)/.25,330)}},
{line:4,draw(t){sky(t,'#7fb3dd','#c0dcef',220);const h=Math.exp(-Math.max(0,t-.5)*1.5)*(t>.5?1:0),q=Math.sin((t-.5)*11)*h;
  for(let i=0;i<5;i++){const x=140+i*200,y=1290-((t*500+i*170)%420);line([[x,y],[x+22,y-45],[x-14,y-90],[x+10,y-140]],10,'#ffffffcc')}
  planeFront(540,880-q*16,1.08,{bend:95+q*85,t});if(t>.5)burst('BUMP!',540,410,(t-.5)/.2,130)}},
{line:5,draw(t){hangar();const k=ramp(t,1.7,3.6),b=k*136,s=1.02,X=540,Y=930;
  for(const d of[-1,1]){const x=X+d*s*452,y=tipY(Y,s,b);line([[x,470],[x,y-8]],10,C.ink);rr(x-34,452,68,44,12,C.yellow,8);circ(x,y,15,C.yellow,7)}
  rr(X-60,Y+110,120,205,14,'#6d7694',9);planeFront(X,Y,s,{bend:b});
  if(k>0){const x=X+s*452,y0=tipY(Y,s,0),y1=tipY(Y,s,b);line([[x-30,y0],[x+30,y0]],8,C.red);line([[x,y0],[x,y1+20]],10,C.red);
    at(925,y0+75,pop((t-3.4)/.25),0,()=>{rr(-108,-46,216,92,24,'#fff',9);font(54);c.fillStyle=C.red;c.fillText('25 FEET',0,4)})}
  sam(190,1150,.62,{t,hat:1,mood:k>.3?'shock':'happy',look:[.6,-.9]});pill('BREAK TEST',(t-.1)/.25,300)}},
{line:6,draw(t){hangar();const s=1.02,X=540,Y=930,ok=t>2.9,b=136+wob(t,4,20)*(ok?0:1);if(ok)glow(X,Y-60,620,.7);
  for(const d of[-1,1]){const x=X+d*s*452,y=tipY(Y,s,b);line([[x,470],[x,y-8]],10,C.ink);rr(x-34,452,68,44,12,C.yellow,8);circ(x,y,15,C.yellow,7)}
  rr(X-60,Y+110,120,205,14,'#6d7694',9);planeFront(X,Y,s,{bend:b});
  sam(190,1150,.62,{t,hat:1,mood:ok?'happy':'shock',look:[.6,-.9],armL:ok?[-60,-90]:null,armR:ok?[60,-90]:null});
  if(ok){sparkles(X,Y,480,t);pill('IT HELD!',(t-2.9)/.25,300,C.green,540,100)}else pill('150% LOAD',(t-.2)/.25,300)}},
{line:7,draw(t){cabin();planeWindow(730,880,1,t,{bend:90+wob(t,18,4)});
  sam(250,895,1,{t,mood:'sad',shut:1,armsFront:1,armL:[27,-124],armR:[-27,-124]})}},
{line:8,draw(t,p,T,tl){cabin();const g=ramp(t,2.1,2.6);glow(270,900,430,.6);planeWindow(730,880,1,t,{bend:90+wob(t,18,4),shade:.5+.42*Math.sin(t*2.4-1.4)});
  sam(270,880,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});
  hook('Watch the wing','or close the window?',(t-.15)/.25);if(g>0)at(540,1625,pop(g),0,()=>{rr(-250,-58,500,116,58,C.yellow,10);font(56);c.fillStyle=C.ink;c.fillText('TELL US BELOW',0,4)})}}
];
