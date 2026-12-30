const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
// Yellow mask on a tube hanging from (x,y0)
function mask(x,y0,y,s=1,sw=0){c.beginPath();c.moveTo(x,y0);c.quadraticCurveTo(x-sw,(y0+y)/2,x+sw,y-70*s);shape(null,18);c.beginPath();c.moveTo(x,y0);c.quadraticCurveTo(x-sw,(y0+y)/2,x+sw,y-70*s);shape(null,7,'#fff');
  at(x+sw,y,s,sw*.004,()=>{line([[-84,40],[-150,-20]],8,C.ink);line([[84,40],[150,-20]],8,C.ink);
    rr(-52,-92,104,120,34,'rgba(255,255,255,.82)',9);line([[-24,-62],[-24,-10]],6,'#c9d1e5');
    c.beginPath();c.moveTo(-62,18);c.lineTo(62,18);c.bezierCurveTo(98,30,96,70,92,96);c.lineTo(-92,96);c.bezierCurveTo(-96,70,-98,30,-62,18);c.closePath();shape(C.yellow,10);ell(0,96,92,20,'#fff3b0',9)})}
function ceiling(o=0){cabin();rr(-40,400,1160,120,0,'#b9c2da',9);rr(250,498,580,34,10,'#8f98b5',8);if(o>0)at(250,520,1,.9*o,()=>rr(0,-10,190,22,8,'#dfe4f0',7))}
// Oxygen can. hot 0..1, on = bubbles
function can(x,y,s,t,hot,on){at(x,y,s,0,()=>{if(hot)glow(0,0,430,.7*hot);rr(-110,-230,220,460,50,'#c3cbdd',11);c.save();c.beginPath();c.roundRect(-103,-223,206,446,44);c.clip();c.fillStyle=`rgba(255,74,46,${.75*hot})`;c.fillRect(-110,230-460*hot,220,460);c.restore();rr(-60,-275,120,50,12,'#8f98b5',9);
  rr(-86,-60,172,120,16,'#fff',8);font(76);c.fillStyle=C.blue;c.fillText('O₂',0,6);
  if(on)for(let i=0;i<9;i++){const k=(t*.8+i/9)%1;circ(Math.sin(i*2.4+t*3)*70*(.4+k),-290-k*250,14+rnd(i)*14,`rgba(143,210,255,${1-k})`,k<.8?5:0)}})}
window.SCENES=[
{line:0,draw(t){ceiling(1);const L=1-ramp(t,.1,1.7);sam(330,960,1.15,{t,mood:'shock',look:[.9,-.1],armL:[-60,-70],armR:[90,-20]});mask(690,510,930,1.3,wob(t,26,4));
  meter(985,1200,430,L,'AIR',L>.4?C.green:C.red);hook('Your MASK runs out','in MINUTES!',t/.25+.35)}},
{line:1,draw(t){const d=pop((t-2)/.4),pull=ramp(t,4,4.4);ceiling(ramp(t,1.8,2.1));if(t<1.8){for(let i=0;i<9;i++){const x=1000-((t*900+i*190)%1200);line([[x,620+i*70],[x+110,620+i*70]],9,'#ffffff')}}
  sam(300,980,1.05,{t,mood:'shock',look:[.7,-.8],armR:t>3.6?[lerp(120,235,1),-170+pull*60]:[52,95],armL:[-50,90]});
  if(t>2){mask(610,510,510+(290+pull*70)*d,1,wob(t,14,4));mask(890,510,510+330*d,1,wob(t+1,14,4))}
  if(t>4.3){at(540,452,1,0,()=>{glow(0,0,190,.9);rr(-110,-38,220,76,30,'#ff8f6b',9);font(46);c.fillStyle='#fff';c.fillText('O₂ CAN',0,3)})}
  pill(t<2?'AIR IS LEAKING':t<4.3?'MASKS DROP':'PULL = START',t<2?(t-.3)/.25:t<4.3?(t-2)/.25:(t-4.3)/.25,330)}},
{line:2,draw(t){cabin();const h=ramp(t,2.4,4.2);can(430,960,1.05,t,h,t>.6);
  at(840,980,1,0,()=>{rr(-60,-300,120,480,60,'#fff',10);circ(0,190,84,'#fff',10);circ(0,190,62,C.red,0);const v=300*h+30;rr(-24,170-v,48,v+30,20,C.red,0);line([[70,60],[110,60]],8,C.ink)});if(t>3.4)tag('212°F',975,1040,C.white,38,(t-3.4)/.25);
  pill(t<2.6?'IT MAKES OXYGEN':'OVER 480°F',t<2.6?(t-.4)/.25:(t-2.6)/.25,330,t<2.6?C.yellow:'#ff8f6b')}},
{line:3,draw(t){cabin();const k=ramp(t,.4,2.4),x=540,y=880;circ(x,y,290,'#fff',14);c.fillStyle=C.green;c.beginPath();c.moveTo(x,y);c.arc(x,y,268,-1.571,-1.571+6.283*.333*k);c.fill();if(k>.6){c.fillStyle='#9fe6d3';c.beginPath();c.moveTo(x,y);c.arc(x,y,268,-1.571+6.283*.2,-1.571+6.283*.333*k);c.fill()}
  for(let i=0;i<12;i++){const a=i*.5236;line([[x+Math.cos(a)*236,y+Math.sin(a)*236],[x+Math.cos(a)*264,y+Math.sin(a)*264]],10,C.ink)}at(x,y,1,6.283*.333*k,()=>line([[0,0],[0,-220]],16,C.red));circ(x,y,22,C.ink,0);
  tag('12 TO 20 MIN',540,1270,C.white,76,(t-1)/.25,C.red);pill('ENOUGH?',(t-2.8)/.25,330)}},
{line:4,draw(t){sky(t,'#3f7fe0','#d6efff',200);c.fillStyle='#7cbf6a';c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,1330+Math.sin(x/170)*45);c.lineTo(1080,1920);c.fill();
  const k=ramp(t,.5,3),safe=t>3;c.setLineDash([34,26]);line([[60,1150],[1020,1150]],10,'#fff');c.setLineDash([]);planeSide(lerp(330,570,k),lerp(620,1010,k)+wob(t,8),.72,.3*Math.sin(Math.PI*clamp(k)));
  if(safe)sparkles(570,1000,330,t);tag('10,000 FT',860,1225,C.white,54,(t-1.6)/.25,C.red);pill(safe?'MASK OFF, BREATHE':'EMERGENCY DIVE',safe?(t-3)/.25:(t-.5)/.25,330,safe?C.green:C.yellow,540,72)}},
{line:5,draw(t,p,T,tl){ceiling(1);mask(830,510,900,1.1,wob(t,20,3));sam(400,900,1.2,{t,mood:'smug',talk:talking(T,tl),look:[.7,-.2],armR:[60,20],armL:[-46,92]});}},
{line:6,draw(t,p,T,tl){ceiling(1);glow(300,900,430,.6);mask(790,510,930,1.4,wob(t,22,3));sam(300,890,1.12,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armR:[62,-62],thumb:1});
  hook('Would you put YOURS','on first?',(t-.15)/.25);const g=ramp(t,1.5,1.9);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
