const wob=(t,a,f=2.2)=>Math.sin(t*f)*a;
// Big plane wheel. o: ang, hot 0..1, plug 0..1 (melted), sq = squash
function wheel(x,y,r,o={}){at(x,y,r/300,0,()=>{c.save();c.scale(1+(o.sq||0),1-(o.sq||0));circ(0,0,300,'#2b3350',16);c.restore();
  at(0,0,1,o.ang||0,()=>{for(let i=0;i<24;i++)at(0,0,1,i*.2618,()=>line([[0,-286],[0,-252]],10,'#4a5480'));circ(0,0,236,null,8);
    circ(0,0,170,'#dfe4f0',13);if(o.hot){c.save();c.globalAlpha=o.hot*.75;circ(0,0,164,C.red,0);c.restore()}for(let i=0;i<6;i++)at(0,0,1,i*1.047,()=>rr(-20,-142,40,66,16,'#6d7694',8));circ(0,0,50,'#8f98b5',11);
    if(o.plug!=null)for(let i=0;i<3;i++)at(0,0,1,i*2.094+.52,()=>{circ(0,-122,22,o.plug>.5?'#2b3350':C.yellow,8);if(o.plug>0&&o.plug<.98)ell(0,-100+30*o.plug,12,20*(1-o.plug)+5,C.yellow,5)})})})}
const smoke=(x,y,t,n=16,s=1)=>{for(let i=0;i<n;i++){const k=(t*.9+i/n)%1;circ(x-k*460*s-rnd(i)*40,y-k*150*s*(.4+rnd(i+3))-10,(34+90*k)*s,`rgba(255,255,255,${.85*(1-k)})`,0)}};
function strip(t,v,y=1200){sky(t,undefined,undefined,60+v*.2);c.fillStyle='#6d7694';c.fillRect(0,y,1080,1920-y);line([[0,y],[1080,y]],9,C.ink);for(let i=-1;i<6;i++){const x=((i*280-t*v)%1680+1680)%1680-280;c.fillStyle='#fff';c.fillRect(x,y+120,150,22)}}
const sparksAt=(x,y,t)=>{for(let i=0;i<9;i++){const k=(t*3+i/9)%1;line([[x-60-k*240,y-8-rnd(i)*110*k],[x-96-k*270,y-12-rnd(i)*124*k]],8,i%2?C.yellow:'#ff8f3c')}};
// Jet with its wheels down
function jet(x,y,s,r,a=0){at(x,y,s,r,()=>{for(const X of[-70,10,330])limb(X,60,X,150,12,'#8f98b5');planeSide(0,0,1,0);for(const X of[-100,-40,40,330])wheel(X,172,34,{ang:a})})}
window.SCENES=[
{line:0,draw(t){strip(t,900);smoke(480,1180,t,18,1.1);rr(505,400,110,420,20,'#8f98b5',12);wheel(560,905+wob(t,4,40),300,{ang:t*2,sq:.02,hot:.5+.3*Math.sin(t*9)});sparksAt(560,1196,t);sam(930,1080,.72,{t,mood:'shock',look:[-.9,-.3],armL:[-60,-90],armR:[60,-90]});
  hook('This tire is SMOKING','Will it EXPLODE?!',t/.25+.35)}},
{line:1,draw(t){strip(t,800,1290);const k=ramp(t,0,3);jet(lerp(360,480,k),lerp(700,870,k)+wob(t,6),.92,-.06);at(820,1130,pop((t-2.6)/.3),0,()=>{circ(0,0,190,'#fff',12);wheel(0,0,140,{ang:.3});cross(0,0,0,0)});
  if(t>2.9)tag('NOT SPINNING',790,895,C.white,46,(t-2.9)/.25,C.red);pill('150 MPH',(t-.8)/.25,330,C.yellow,540,100)}},
{line:2,draw(t){const td=.5,v=900;strip(t,v);const k=ramp(t,td+.5,3),a=t<td?0:9*Math.pow(Math.max(0,t-td),2)*.5;if(t>td)smoke(480,1180,t,18,1.1*(1-.8*k));rr(505,400,110,420-130*(1-ramp(t,0,td)),20,'#8f98b5',12);wheel(560,905-130*(1-ramp(t,0,td)),300,{ang:a,sq:t>td?.03*Math.exp(-(t-td)*4):0});if(t>td&&t<2)sparksAt(560,1196,t);
  if(t>2.5){c.beginPath();c.arc(560,905,350,-2.5,-.7);shape(null,24,C.ink);c.beginPath();c.arc(560,905,350,-2.5,-.7);shape(null,11,C.green);at(560+350*Math.cos(-.7),905+350*Math.sin(-.7),1,-.7+3.14,()=>poly([[-34,10],[34,10],[0,-44]],C.green,8))}
  pill(t<2.4?'SKID + SMOKE':'NOW IT SPINS!',t<2.4?(t-.6)/.25:(t-2.4)/.25,330,t<2.4?C.white:C.green)}},
{line:3,draw(t){hangar();const g=(x,y,v,l,k)=>at(x,y,pop(k),0,()=>{circ(0,0,104,'#fff',11);for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,76,Math.PI*(.8+i*.47),Math.PI*(.8+(i+1)*.47));shape(null,18,[C.green,C.yellow,C.red][i])}at(0,0,1,-2.2+4.4*v*ramp(t,1,2.2),()=>line([[0,0],[0,-72]],11,C.ink));tag(l,0,150,C.white,44,1,C.red)});
  wheel(260,1080,150,{ang:0});wheel(730,930,300,{ang:0});tag('CAR',260,1290,C.yellow,46,1);tag('PLANE',730,1290,C.yellow,46,1);g(260,640,.14,'~33 PSI',(t-.5)/.3);g(730,560,.95,'~200 PSI',(t-1.5)/.3);
  if(t>2)burst('6×',480,790,(t-2)/.2,170);pill('SUPER STRONG',(t-.3)/.25,300)}},
{line:4,draw(t){hangar();const h=ramp(t,.3,1.6)*(1-.7*ramp(t,3.4,4.8)),m=ramp(t,2.1,3.1);glow(540,870,560,.8*h);wheel(540,870,390,{ang:0,hot:h,plug:m});
  if(m>.9)for(let j=0;j<3;j++){const a=j*2.094+.52-1.571;for(let i=0;i<8;i++){const k=(t*1.1+i/8)%1;circ(540+Math.cos(a)*(165+k*330),870+Math.sin(a)*(165+k*330),16+46*k,`rgba(255,255,255,${.9*(1-k)})`,0)}}
  pill(t<1.9?'FAR TOO HOT':t<3.3?'PLUGS MELT':'GAS GETS OUT',t<1.9?(t-.5)/.25:t<3.3?(t-1.9)/.25:(t-3.3)/.25,300,t<1.9?'#ff8f6b':t<3.3?C.yellow:C.green)}},
{line:5,draw(t,p,T,tl){sky(t);c.fillStyle='#7cbf6a';c.fillRect(0,1240,1080,700);line([[0,1240],[1080,1240]],8,C.ink);at(700,1110,1,0,()=>{for(const x of[-150,190]){const f=x>0;c.save();c.translate(x,f?20:0);c.scale(1,f?.86:1);circ(0,0,118,null,24);circ(0,0,118,null,9);for(let i=0;i<8;i++)line([[0,0],[Math.cos(i*.785)*106,Math.sin(i*.785)*106]],4,C.ink);c.restore()}
    for(const[w,q]of[[24,C.ink],[11,C.red]]){line([[-150,0],[-80,-170],[120,-170],[20,0],[-150,0]],w,q);line([[20,0],[-80,-170]],w,q);line([[190,10],[110,-230],[160,-250]],w,q)}rr(-130,-206,100,28,14,C.ink,0);for(let i=0;i<4;i++){const k=(t*1.3+i/4)%1;circ(250+k*120,120-k*40,8+20*k,`rgba(255,255,255,${1-k})`,0)}});
  sam(260,900,1.15,{t,mood:'sad',talk:talking(T,tl),look:[.9,.7],armR:[110,10],armL:[-46,92]})}},
{line:6,draw(t,p,T,tl){cabin();planeWindow(790,830,.9,t,{});glow(330,900,430,.6);const cl=Math.abs(Math.sin(t*9))*36;sam(330,900,1.15,{t,talk:talking(T,tl),look:[Math.sin(t*2)*.5,0],armsFront:1,armL:[44-cl,30],armR:[-44+cl,30]});for(let i=0;i<4;i++)if(cl<14)line([[330+(i-1.5)*50,1010-20],[330+(i-1.5)*84,1010-74]],9,C.yellow);
  hook('Do you CLAP when','the plane LANDS?',(t-.15)/.25);const g=ramp(t,1.3,1.7);if(g>0)tag('TELL US BELOW',540,1625,C.yellow,56,g)}}
];
