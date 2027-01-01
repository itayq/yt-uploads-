const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
const park=t=>{sky(t,undefined,undefined,40);c.fillStyle='#7cbf6a';c.fillRect(0,1270,1080,700);line([[0,1270],[1080,1270]],8,C.ink)};
// One car standing on the track at (0,0); riders look out on top
function car(t,i,o={}){for(const d of[-1,1])at(d*58,-176,1,0,()=>{sam(0,-20,.52,{t:t+i+d,mood:o.mood||'shock',look:o.look||[.5,0],armL:[-50,o.up===0?70:-120],armR:[50,o.up===0?70:-120]})});
  c.beginPath();c.moveTo(-142,-128);c.lineTo(120,-128);c.bezierCurveTo(160,-110,160,-40,140,-22);c.lineTo(-142,-22);c.closePath();shape(i===0?C.yellow:C.red,10);rr(-120,-90,220,26,13,'#fff',0);for(const d of[-88,88])circ(d,-16,20,'#2b3350',7)}
// Round loop. a = angle of the first car, 0 = bottom, rides on the inside
function loop(cx,cy,R,s,a,t,n=3,o={}){for(let i=0;i<40;i++){const q=i/40*6.283;line([[cx+Math.sin(q)*(R+6),cy+Math.cos(q)*(R+6)],[cx+Math.sin(q)*(R+44*s+10),cy+Math.cos(q)*(R+44*s+10)]],9,C.ink)}
  circ(cx,cy,R+44*s+12,null,18);circ(cx,cy,R+44*s+12,null,7);c.beginPath();c.arc(cx,cy,R+44*s+12,0,7);shape(null,7,C.blue);c.beginPath();c.arc(cx,cy,R+5,0,7);shape(null,22);c.beginPath();c.arc(cx,cy,R+5,0,7);shape(null,10,C.blue);
  for(let i=n-1;i>=0;i--){const q=a-i*(300*s/R);at(cx+Math.sin(q)*(R-4),cy+Math.cos(q)*(R-4),s,-q,()=>car(t,i,o))}}
// Rail seen from the front with the three wheels; k = [top, side, under] 0..1
function grip(t,k,o={}){line([[0,70],[0,250]],50,C.ink);line([[0,70],[0,250]],32,'#6d7694');
  rr(-250,-330,370,96,24,C.red,12);line([[-190,-240],[-190,170]],54,C.ink);line([[-190,-240],[-190,170]],34,'#8f98b5');
  const W=(x,y,w,h,p,vert)=>{if(p<=0)return;at(x,y,pop(p),0,()=>{rr(-w/2,-h/2,w,h,24,'#2b3350',11);const m=(t*260)%40;c.save();c.beginPath();c.roundRect(-w/2+6,-h/2+6,w-12,h-12,18);c.clip();for(let i=-1;i<6;i++)vert?line([[-w/2,-h/2+i*40+m],[w/2,-h/2+i*40+m]],5,'#4a5480'):line([[-w/2+0,-h/2+i*40+m],[w/2,-h/2+i*40+m]],5,'#4a5480');c.restore()})};
  line([[-190,-154],[-20,-154]],26,C.ink);line([[-190,160],[-40,160]],26,C.ink);
  W(0,-154,120,170,k[0]);W(-118,0,92,92,k[1]);W(-64,136,84,130,k[2]);circ(0,0,70,C.blue,14);line([[-26,-36],[12,-42]],11,'#fff')}
window.SCENES=[
{line:0,draw(t){park(t);c.save();c.beginPath();c.rect(0,0,1080,1270);c.clip();loop(540,1235,620,1.02,3.35+.35*clamp(t/3)-.15,t,3);c.restore();line([[0,1270],[1080,1270]],8,C.ink);for(let i=0;i<5;i++){const k=(t*.8+i/5)%1;at(330+i*110,760+k*420,1,t*4+i,()=>i%2?rr(-16,-26,32,52,8,C.navy,6):circ(0,0,15,C.yellow,6))}
  hook('UPSIDE DOWN!','Why no one FALLS?',t/.25+.35)}},
{line:1,draw(t){park(t);const a=.1+t*1.75;loop(500,860,335,.5,a,t,3);const x=500+Math.sin(a)*330,y=860+Math.cos(a)*330;if(t>1.3)at(x,y,1,-a+1.571,()=>{c.setLineDash([22,16]);c.setLineDash([]);arrow(0,-70,120,30,C.yellow)});
  pill(t<1.9?'SPEED!':t<3.4?'BODY GOES STRAIGHT':'TRACK CURVES',t<1.9?(t-.4)/.25:t<3.4?(t-1.9)/.25:(t-3.4)/.25,330,t<1.9?C.yellow:t<3.4?C.yellow:C.blue,540,72)}},
{line:2,draw(t){sky(t,undefined,undefined,500);line([[0,520],[1080,520]],44,C.ink);line([[0,520],[1080,520]],26,C.blue);for(let i=-1;i<9;i++){const x=(i*150-(t*900)%150);line([[x,440],[x,500]],18,C.ink)}line([[0,435],[1080,435]],18,C.ink);
  at(540,560,1,Math.PI,()=>{rr(-310,-120,620,110,30,C.red,12);for(const d of[-210,210])circ(d,-8,32,'#2b3350',9);rr(-180,-236,360,120,40,C.navy,11);sam(0,-560,1.25,{t,mood:t<2.2?'shock':'happy',look:[0,-.2],armL:[-60,-70],armR:[60,-70]});for(const d of[-1,1]){line([[d*96,-210],[d*70,-400]],44,C.ink);line([[d*96,-210],[d*70,-400]],26,C.yellow)}});
  if(t>.9)for(const d of[-1,1])at(540+d*330,800,1,Math.PI,()=>arrow(0,0,(110+wob(t,10,8))*pop((t-.9)/.3),46,C.green));
  pill(t<2.3?'SEAT PUSHES YOU':'PRESSED IN!',t<2.3?(t-.9)/.25:(t-2.3)/.25,310,t<2.3?C.yellow:C.green)}},
{line:3,draw(t){hangar();at(590,860,1.15,0,()=>grip(t,[(t-2.3)/.3,(t-3.6)/.3,(t-4.3)/.3]));
  if(t>2.3)tag('ON TOP',850,680,C.yellow,50,(t-2.3)/.25);if(t>3.6)tag('BESIDE',190,860,C.yellow,50,(t-3.6)/.25);if(t>4.3)tag('UNDER',790,1040,C.yellow,50,(t-4.3)/.25);pill('3 KINDS OF WHEELS',(t-1.6)/.25,330,C.white,540,72)}},
{line:4,draw(t){sky(t);const k=ramp(t,.5,1.5);glow(540,860,520,.6*k);at(540,860,1.05,Math.PI*k,()=>grip(t,[1,1,1]));if(k>=1){at(180,980,1,Math.PI,()=>arrow(0,0,100+wob(t,10,7),38,C.red));tag('GRAVITY',190,930,C.white,42,(t-1.6)/.25,C.red)}
  if(t>1.9)sparkles(540,860,400,t);pill(k<1?'FLIP IT...':'STILL HOLDS!',k<1?(t-.2)/.25:(t-1.6)/.25,330,k<1?C.yellow:C.green)}},
{line:5,draw(t,p,T,tl){park(t);loop(820,900,210,.3,t*2.4,t,3);sam(350,950,1.2,{t,mood:'sad',talk:talking(T,tl),look:[.3,.7],armsFront:1,armL:[30,80],armR:[-30,80],rot:wob(t,.07,4)});c.save();c.globalAlpha=.35;c.fillStyle='#5fc46a';c.beginPath();c.arc(350,950,130,0,7);c.fill();c.restore()}},
{line:6,draw(t,p,T,tl){park(t);line([[0,1180],[1080,1180]],30,C.ink);line([[0,1180],[1080,1180]],14,C.blue);for(let i=0;i<3;i++)at(880-i*300+wob(t,8,3),1175,.95,0,()=>car(t,i,{mood:'happy',look:[.2,0]}));at(880,760,1,Math.PI,()=>arrow(0,0,60,34,C.yellow));at(280,760,1,Math.PI,()=>arrow(0,0,60,34,C.yellow));tag('FRONT',880,700,C.white,48,1);tag('BACK',280,700,C.white,48,1);
  hook('FRONT row','or BACK row?',(t-.15)/.25);const g=ramp(t,1,1.4);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
