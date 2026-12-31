const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
// Cruise ship from the front, (0,0) = middle of the water line. o.cut = see inside 0..1, o.air = highlight the top
function bow(x,y,s,r,t,o={}){at(x,y,s,r,()=>{
  rr(-62,-770,124,90,16,C.red,10);line([[0,-770],[0,-850]],10,C.ink);
  [[380,-690],[450,-560],[500,-430],[530,-300]].forEach(([w,Y],j)=>{rr(-w/2,Y,w,140,16,o.air?'#dff3ff':'#fff',9);const n=5+j;for(let q=0;q<2;q++)for(let i=0;i<n;i++)rr(-w/2+26+i*(w-52-34)/(n-1),Y+20+q*56,34,34,7,o.air?'#fff':(rnd(i+j*9+q*31)>.35?C.yellow:C.pane),5)});
  c.beginPath();c.moveTo(-275,-170);c.lineTo(275,-170);c.bezierCurveTo(270,40,235,150,150,160);c.lineTo(-150,160);c.bezierCurveTo(-235,150,-270,40,-275,-170);c.closePath();shape(C.navy,11);
  c.save();c.clip();c.fillStyle='#ff5a45';c.fillRect(-300,30,600,200);if(o.cut){c.globalAlpha=o.cut;c.fillStyle='#dfe4f0';c.fillRect(-300,-60,600,300)}c.restore();
  c.beginPath();c.moveTo(-275,-170);c.lineTo(275,-170);c.bezierCurveTo(270,40,235,150,150,160);c.lineTo(-150,160);c.bezierCurveTo(-235,150,-270,40,-275,-170);c.closePath();shape(null,11);
  if(!o.cut)for(const d of[-1,1])circ(d*170,-90,20,'#dfe4f0',8);
  if(o.in)o.in()})}
function sea(y,t,front,amp=16,col='#2a85de'){c.save();if(front)c.globalAlpha=.55;c.fillStyle=col;c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=12)c.lineTo(x,y+Math.sin(x/95+t*2.6)*amp);c.lineTo(1080,1920);c.fill();c.restore();c.beginPath();for(let x=-10;x<=1090;x+=12)c[x<0?'moveTo':'lineTo'](x,y+Math.sin(x/95+t*2.6)*amp);shape(null,8,front?'#d6efff':C.ink)}
const storm=(t)=>{sky(t,'#40598f','#9db7dd',120);for(let i=0;i<26;i++){const k=(t*1.6+rnd(i))%1,x=rnd(i+40)*1200-40-k*160,y=380+k*1000;line([[x,y],[x-14,y+50]],6,'rgba(255,255,255,.6)')}};
window.SCENES=[
{line:0,draw(t){storm(t);const r=.1+.24*ramp(t,0,1.4)+wob(t,.03,4);sea(1190,t+1,false,30,'#23659f');bow(500,1200,.88,r,t);sea(1230,t,true,34);sam(180,1215+wob(t,16,3),.62,{t,mood:'shock',look:[.8,-.8],armL:[-60,-90],armR:[60,-90]});sea(1330,t+2,true,26);
  hook('This SHIP is leaning!','Why doesn\'t it TIP?',t/.25+.35)}},
{line:1,draw(t){sky(t);sea(1170,t,false);bow(470,1180,.92,wob(t,.015),t);sea(1180,t,true);const k=ramp(t,.6,1.9),top=1180-700*.92;line([[850,1180],[850,1180-(1180-top)*k]],24,C.ink);line([[850,1180],[850,1180-(1180-top)*k]],10,C.red);for(const y of[1180,1180-(1180-top)*k])line([[815,y],[885,y]],14,C.red);
  tag('20 DECKS',905,820,C.white,46,(t-1.1)/.25,C.red);if(t>2.9){line([[850,1190],[850,1320]],24,C.ink);line([[850,1190],[850,1320]],10,C.blue);tag('UNDER WATER',880,1260,C.white,34,(t-2.9)/.25,C.navy)}pill('TOP-HEAVY?',(t-3.6)/.25,330)}},
{line:2,draw(t){sky(t);sea(1200,t,false);glow(540,760,470,.6*ramp(t,.4,.8));bow(540,1210,.95,0,t,{air:t>.5});sea(1210,t,true);for(let i=0;i<8;i++){const k=(t*.5+i/8)%1;if(t>.5)cloud(330+rnd(i)*420,1060-k*460,.36,`rgba(143,210,255,${.9*(1-k)})`)}
  pill('LIGHT ON TOP',(t-.5)/.25,330)}},
{line:3,draw(t){c.fillStyle='#8fc7f7';c.fillRect(0,0,1080,1920);sea(760,t,false,12,'#3c97ee');bow(540,900,1.75,0,t,{cut:ramp(t,.4,.9),in(){
    const drop=(a)=>-420*(1-ramp(t,a,a+.35)),al=a=>t>a;
    if(al(1.4))at(-128,65+drop(1.4)*.3,1,0,()=>{rr(-66,-60,132,112,14,'#6d7694',8);for(let i=0;i<3;i++)rr(-52+i*38,-84,28,34,6,C.red,6);circ(0,0,26,'#dfe4f0',7);at(0,0,1,t*9,()=>line([[-18,0],[18,0]],7,C.ink))});
    if(al(2.2))at(14,68+drop(2.2)*.3,1,0,()=>{rr(-58,-52,116,104,18,C.yellow,8);font(32);c.fillStyle=C.ink;c.fillText('FUEL',0,4)});
    if(al(2.9))at(142,58+drop(2.9)*.3,1,0,()=>{rr(-54,-50,108,100,18,C.blue,8);font(23);c.fillStyle='#fff';c.fillText('WATER',0,4)})}});
  pill('HEAVY AT THE BOTTOM',(t-.6)/.25,330,C.yellow,540,66)}},
{line:4,draw(t){sky(t);const r=t<2.9?.27*ramp(t,.2,1.3):.27*(1-ramp(t,2.9,3.9))+.05*Math.sin((t-3.9)*3)*ramp(t,3.9,4.2)*Math.exp(-(t-3.9));sea(1080,t,false,12);bow(500,1090,.82,r,t);sea(1090,t,true,12);
  if(t>1.5&&t<3.9){const u=pop((t-1.5)/.3);c.save();c.globalAlpha=.85;arrow(735,1420-60*ramp(t,2.6,3.6),130*u,60,C.green);c.restore()}
  if(t>1.2&&t<2.7)tag('SINKS DEEPER',800,985,C.white,40,(t-1.2)/.25,C.navy);
  pill(t<1.4?'A WAVE HITS':t<2.7?'LOW SIDE GOES DOWN':'PUSHED BACK UP!',t<1.4?(t-.2)/.25:t<2.7?(t-1.4)/.25:(t-2.7)/.25,330,t<2.7?C.yellow:C.green,540,68)}},
{line:5,draw(t,p,T,tl){cabin();const a=wob(t,.13,3);at(540,960,1,a,()=>{sam(-190,-70,1.15,{t,mood:'sad',talk:talking(T,tl),look:[.8,.6],armR:[90,40],armL:[-46,92]});rr(-560,230,1120,50,12,'#8a5a34',10);
    at(190,190,1,0,()=>{c.beginPath();c.moveTo(-150,-60);c.bezierCurveTo(-130,60,130,60,150,-60);c.closePath();shape('#fff',10);ell(0,-60,150,32,'#ff9a3c',10);for(let i=0;i<7;i++){const k=(t*1.3+i/7)%1;circ(100+k*160,-80-Math.sin(k*3.14)*120+k*90,15,'#ff9a3c',6)}})})}},
{line:6,draw(t,p,T,tl){storm(t);sea(1160,t+1,false,24,'#23659f');bow(790,1170,.62,wob(t,.12,1.9),t);sea(1190,t,true,24);glow(260,860,420,.7);sam(260,860,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});
  hook('Sleep on the TOP deck','in a STORM?',(t-.15)/.25);const g=ramp(t,1.7,2.1);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
