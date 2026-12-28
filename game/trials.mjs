import {createLoop} from './runtime/loop.mjs';
import {createInput} from './runtime/input.mjs';
import {createEffects} from './runtime/effects.mjs';
import {damp,pulse} from './runtime/feel.mjs';
const $=q=>document.querySelector(q),book=$('main'),canvas=$('canvas'),ctx=canvas.getContext('2d');
const cards=[...document.querySelectorAll('nav button')],reduced=matchMedia('(prefers-reduced-motion: reduce)');
let c=ctx;
const bg=new Image(),cast=new Image();bg.src='dawn.webp';cast.src='cast.webp';
await Promise.all([bg.decode(),cast.decode()]);
const {sin,cos,PI,abs}=Math,lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),colors=['#efa622','#208694','#be3726'];
function at(x,y,r,fn){c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
function box(x,y,w,h,r,fill,line){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
 if(line){c.lineWidth=3;c.strokeStyle=line;c.stroke()}
}
function poly(points,fill){
 c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);c.closePath();c.fillStyle=fill;c.fill();
}
function text(s,x,y,size,color='#633318'){
 c.fillStyle=color;c.textAlign='center';c.font='bold '+size+'px Georgia';c.fillText(s,x,y)
}
function letter(a,b,k,scale=1,angle=0){
 at(a,b,angle,()=>{
  c.scale(scale,scale);c.shadowColor='#ffad39';c.shadowBlur=22;
  box(-44,-29,88,58,5,'#fff2c6','#a25925');c.shadowBlur=0;
  poly([-42,-26,0,9,42,-26,0,16],'#ae6337');
  box(-15,-12,30,30,16,colors[k]);text(['☀','≈','♥'][k],0,11,23,'#fff4cd')
 })
}
function sprite(n,x,y,w,r=0,face=1){
 at(x,y,r,()=>{c.scale(face,1);c.drawImage(cast,n%2*627,Math.floor(n/2)*627,627,627,-w/2,-w*.94,w,w)})
}
function leaf(x,y,r,col,a){
 at(x,y,a,()=>{
  c.fillStyle=col;c.beginPath();c.ellipse(0,0,r,r*.49,0,0,PI*2);c.fill();
  poly([-r,0,r,0,-r*.55,3],'#64361345')
 })
}
function bush(x,y,k=1){
 at(x,y,0,()=>{
  c.scale(k,k);c.shadowColor='#49231261';c.shadowOffsetY=5;c.shadowBlur=4;
  for(let i=0;i<9;i++){
   const a=PI*i/8;leaf(cos(a)*70,-25-sin(a)*87,49,['#536f32','#82993c','#a3ac41'][i%3],-a)
  }
  for(let i=0;i<7;i++)leaf(74-i*24,-22-36*sin(i),39,'#71883e',i-1);
  for(let i=0;i<5;i++)text('✿',sin(i*4)*71,-41-i*17,32,i%2?'#ffbf68':'#ffedde')
 })
}
function wind(x,y,k){
 at(x,y,0,()=>{c.scale(k,k);for(let i=0;i<4;i++){
  c.beginPath();c.moveTo(0,i*24);c.bezierCurveTo(-40,i*24-22,-85,i*24+22,-124,i*24);
  c.arc(-124,i*24-10,10,PI/2,PI*2);c.strokeStyle='#fff9db';c.lineWidth=6;c.stroke()
 }})
}
function tree(x,y,angle){
 at(x,y,angle,()=>{
  c.shadowColor='#593a2955';c.shadowBlur=7;c.shadowOffsetY=7;
  poly([-23,0,-13,-219,8,-228,21,0],'#853f21');
  poly([-12,0,-4,-218,5,-218,8,0],'#cc7b39');
  for(let i=0;i<8;i++)leaf(sin(i*3)*38,-145-i*11,48,['#c85329','#e79332','#f3c149'][i%3],i)
 })
}
function card(i){
 c=cards[i].querySelector('canvas').getContext('2d');
 c.drawImage(bg,720,20,670,670,0,0,400,290);
 sprite(0,264,275,275,i===0?-.14:.08);
 if(i===0)bush(234,293,1.08);
 if(i===1){wind(166,170,.95);text('!',335,80,74,'#a33923')}
 if(i===2){tree(48,281,1.3);poly([180,290,243,235,320,290],'#ffe8b6')}
 sprite(2,81,277,141);letter(135,194,i,.55,-.22);
 c=ctx
}
cards.forEach((cardButton,i)=>{card(i);cardButton.onclick=()=>begin(i)});
const input=createInput({root:book,onDisconnect:pause,bindings:{
 left:{keys:['ArrowLeft','KeyA'],buttons:[14],axis:[0,-1]},right:{keys:['ArrowRight','KeyD'],buttons:[15],axis:[0,1]},
 use:{keys:['Space','Enter','KeyE'],buttons:[0]},back:{keys:['Escape'],buttons:[1]},pause:{keys:['KeyP'],buttons:[9]}
}});
const sound=createEffects({page:[['noise',1200,350,.36,.15]],snap:[['triangle',470,860,.2,.17]],sneeze:[['noise',3200,220,.61,.45]],oops:[['triangle',480,125,.31,.16]],mail:[['sine',510,1520,.55,.16]],rustle:[['noise',160,930,.24,.14]]});
const fx=name=>sound.play([name]);
let sheltered,mode,trial=0,t,x,v,dir,walk,goal,clock,house,fold,latch,bridge,armed,wall,fall,flight,hit,drag,muted=false,opened,spin,found,peek,wait,escaped,visits;
const bushes=[420,740,1060],period=3.8;
const hidden=()=>bushes.some(p=>abs(p-x)<93);
const edge=()=>1090-360*fold;
const safe=()=>trial===0?hidden():trial===1&&wall&&abs(x-933)<94;
const end=()=>house-182;
const floor=a=>trial===0?633-52*Math.exp(-(((a-585)/120)**2)):627;
function select(i){
 trial=(i+3)%3;
 cards.forEach((b,j)=>b.classList.toggle('selected',j===trial))
}
function show(m){
 mode=book.dataset.scene=m;
 $('#menu').hidden=m!=='menu';$('#hud').hidden=m!=='play';$('#panel').hidden=!['pause','win'].includes(m);
 if(m==='win'||m==='pause'){
  const win=m==='win';
  $('section small').textContent=cards[trial].querySelector('b').textContent;
  $('h2').textContent=win?'Brevet är framme!':'En liten rast';
  $('p').textContent=win?['Huset vågade till slut kika fram. Nu vill det ha en brevvän.','Herr Nys fick en näsduk. Snart kanske löven vågar komma tillbaka.','Du vek ihop en hel bäck för att lämna ett litet brev.'][trial]:['Gå när huset blundar. Stanna i en buske när det tittar.','Vänd kvarnhjulet. Dra upp busken och vänta bakom den tills nysningen är över.','Dra i den blå fliken vid bäcken. Fäll sedan trädet med den gula fliken.'][trial];
  $('#resume').textContent=win?'Spela igen':'Fortsätt'
 }
}
function begin(i){
 sound.unlock();fx('page');select(i);show('play');
 t=v=walk=clock=fold=bridge=fall=flight=hit=opened=spin=wait=escaped=visits=0;
 x=135;dir=1;house=1370;drag=goal=null;sheltered=latch=armed=wall=found=peek=false;
 canvas.dataset.stage='start'
}
function pause(){if(mode==='play'&&!flight){drag=null;show('pause')}}
function menu(){show('menu');select(trial)}
$('#pause').onclick=pause;$('#back').onclick=$('#other').onclick=menu;
$('#resume').onclick=()=>mode==='win'?begin(trial):show('play');
$('#volume').onclick=()=>{muted=!muted;sound.mute(muted);$('#volume').textContent=muted?'Ljud av':'Ljud på'};
addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
menu();
function deliver(){
 if(x<end()-85||flight||hit||trial===2&&(!escaped||fold>.01))return;
 flight=.001;goal=null;v=0;fx('mail');pulse(60,.2)
}
function action(){
 sound.unlock();
 if(mode==='menu'||mode==='win')return begin(trial);
 if(mode==='pause')return show('play');
 if(flight||hit)return;
 if(x>=end()-85&&(trial!==2||escaped))return deliver();
 if(trial===1){
  if(!armed){armed=true;fx('snap');return}
  if(!wall){wall=true;fx('rustle');return}
 }
 if(trial===2){
  if(found&&!escaped){escaped=1;fx('page');return}
  if(!latch){latch=true;fx('page');return}
  if(!fall){fall=.001;fx('rustle');return}
 }
 goal=trial===0?bushes.find(b=>b>x+40)??end():trial===1&&x<835?933:end()
}
function point(e){
 const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*1600/b.width,(e.clientY-b.top)*900/b.height]
}
canvas.onpointerdown=e=>{
 if(mode!=='play'||flight||hit)return;
 sound.unlock();const [a,b]=point(e);
 if(trial===2&&(!latch||found&&!escaped)&&a>650&&b>510){
  drag={a,b,id:e.pointerId};canvas.setPointerCapture(e.pointerId);return
 }
 if(trial===2&&a<580&&b>325&&a>275&&!fall){
  if(!latch){wait=1;fx('oops')}else action();return
 }
 if(trial===1&&a<410&&b<545&&!armed){action();return}
 if(trial===1&&abs(a-933)<130&&b>425&&!wall){wall=true;fx('rustle');return}
 if(a>house-220&&b<680){if(trial===2&&!escaped&&found)return;if(x>=end()-85)deliver();else goal=end();return}
 const bush=trial===0&&bushes.find(p=>abs(p-a)<95);
 goal=bush||lim(a,95,end())
};
canvas.onpointermove=e=>{if(drag&&e.pointerId===drag.id)shift(lim((found?1:0)+(drag.a-point(e)[0])/360))};
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag.a-point(e)[0];drag=null;
 if(found){if(d< -135||abs(d)<12){escaped=1;fx('page')}return}
 if(d>176||abs(d)<12){latch=true;fx('page')}else{wait=1;fx('oops')}
};
canvas.onpointercancel=()=>drag=null;
function shift(value){
 if(found){x+=360*(fold-value);if(!escaped)goal=null}
 fold=value;house=1370-360*fold
}
function hint(){
 if(flight)return 'Posten är på väg!';
 if(hit)return trial===0?'Oj! Huset fick syn på dig.':'Atjooo! Ta skydd i busken.';
 if(trial===2&&found&&!escaped)return 'Dra ut sidan igen  →';
 if(x>=end()-85)return 'Lämna brevet  ✉';
 if(trial===0)return peek?'Stå still i busken!':clock>1.82?'Snart tittar huset!':'Smyg till nästa buske';
 if(trial===1)return !armed?'Vänd kvarnhjulet  ↶':bridge<1?'Vänta på en nysning …':!wall?'Fäll upp busken  ↑':sheltered?'Spring till herr Nys!':safe()?'Vänta på nästa nysning …':'Ta skydd i busken!';
 return !latch?(wait?'Trädet är för kort! Vik ihop bäcken.':'←  Dra i den blå fliken'):!fall?'Fäll trädet över bäcken  ↓':found?'Fram till brevlådan!':'Gå över trädet'
}
function update(dt){
 const {pressed,held}=input.sample();
 if(pressed.has('back')){if(mode==='play')pause();else menu();return}
 if(pressed.has('pause')){if(mode==='pause')show('play');else pause();return}
 if(mode==='menu'){
  if(pressed.has('left'))select(trial-1);
  if(pressed.has('right'))select(trial+1)
 }
 if(pressed.has('use'))action();
 if(mode!=='play')return;
 opened=lim(opened+dt*(reduced.matches?6:1.35));
 if(opened<1)return;
 t+=dt;wait=Math.max(0,wait-dt);
 if(flight){
  flight+=dt;
  if(flight>2.25){cards[trial].classList.add('won');show('win')}
  return
 }
 clock+=dt;
 const cycle=trial===0?period:4.8;
 if(clock>=cycle){
  clock-=cycle;
  if(trial===1){
   fx('sneeze');pulse(80,.32);spin=1;
   if(armed)latch=true;
   if(safe()&&bridge===1)sheltered=true;
   if(!safe()&&x>306){hit=.72;goal=null;v=0}
  }
 }
 peek=clock>=2.52;
 if(trial===1){
  if(latch)bridge=lim(bridge+dt*1.6);
  spin=Math.max(0,spin-dt);
 }
 if(trial===2){
  if(!drag)shift(damp(fold,latch&&!escaped?1:0,10,dt));
  if(fall&&fold>.98)fall=lim(fall+dt*1.8);
 }
 if(hit){
  hit=Math.max(0,hit-dt);
  if(trial===1)x=Math.max(190,x-1420*dt*hit/.72);
  else{
   x=damp(x,visits?bushes[visits-1]:135,10,dt);
   house=1370+145*sin(PI*hit/.85)
  }
  if(!hit){house=1370;dir=1}
  return
 }
 let d=+held.has('right')-held.has('left');
 if(d)goal=null;
 if(goal!=null){
  d=Math.sign(goal-x);
  if(abs(goal-x)<7){x=goal;goal=null;v=d=0}
 }
 if(d)dir=d;
 v=damp(v,330*d,28,dt);
 if(trial===2&&found&&fold>.01)v=0;
 const closed=trial===1&&bridge<1||trial===2&&fall<1;
 let limit=closed?425:end();
 if(trial===1&&!closed&&!sheltered)limit=933;
 if(trial===2&&found&&!escaped)limit=790;
 x=lim(x+v*dt,found&&trial===2?edge()+28:84,limit);
 if(x===limit&&(closed||limit===933)){goal=null;v=0}
 if(trial===2&&!found&&x>=edge()+35){found=true;goal=null;v=0;fx('snap')}
 walk+=abs(v)*dt*.038;
 if(trial===0){
  if(hidden())visits=bushes.findIndex(p=>abs(p-x)<93)+1;
  if(peek&&x>215&&!hidden()&&x<end()-85){
   hit=.85;goal=null;v=0;fx('oops');pulse(60,.2)
  }
 }
 canvas.dataset.shelter=safe()?'yes':'no';
 canvas.dataset.gust=spin>.35?'wind':'quiet';
 const stage=flight?'mail':trial===0?(peek?'look':'sleep'):trial===1?(bridge===1?'cross':armed?'armed':'wheel'):found?(escaped?(fold<.01?'open':'opening'):'unfold'):fall===1?'cross':latch?'tree':'fold';
 if(canvas.dataset.stage!==stage)canvas.dataset.stage=stage;
}
function wheel(angle){
 at(189,402,0,()=>{
  c.scale(.83,1);c.rotate(angle);
  for(let i=0;i<8;i++)at(0,0,i*PI/4,()=>box(-6,-83,12,86,4,'#c87936','#75351e'));
  c.strokeStyle='#ffb555';c.lineWidth=10;c.beginPath();c.arc(0,0,80,0,2*PI);c.stroke();
  box(-20,-20,40,40,20,'#edb667','#653123')
 })
}
function tag(a,b,label,color='#226e83'){
 at(a,b,0,()=>{
  box(-63,-40,126,80,20,color,'#fff0c8');
  text(label,0,18,53,'#fff6d8')
 })
}
function drawCreek(){
 // The two banks move with the paper. Narrow pleats keep the centre anchored.
 const l=480,r=edge(),width=r-l;
 // Curled paper waves, clipped by the moving banks.
 c.save();c.beginPath();c.rect(l,538,width,279);c.clip();
 const blues=['#337c91','#1e6688','#418ca0','#266781','#4087aa','#1b6685','#3c8aaa','#265d78'];
 for(let i=0;i<8;i++){
  const y=561+i*34;
  c.beginPath();c.moveTo(l-10,833);
  for(let px=-10;px<=width+12;px+=4)c.lineTo(l+px,y+6*sin(px/28+i*3+t)+2*cos(px/11+t));
  c.lineTo(r+10,833);c.closePath();c.fillStyle=blues[i];c.fill();
  c.strokeStyle=i%2?'#b8e4df':'#8fc5d0';c.lineWidth=4;c.stroke()
 }
 for(let i=0;i<18;i++){
  const a=l+(i*87+t*16)%width;
  box(a,581+(i*41)%203,32,3,2,'#e1fcff9c')
 }
 for(let j=0;j<6;j++){
  c.fillStyle=j%2?'rgba(26,41,60,'+(.27*fold)+')':'rgba(255,244,181,'+(.19*fold)+')';
  c.fillRect(l+j*width/6,540,width/6,295)
 }
 c.restore();
 for(const a of [l,r]){box(a-12,558,24,164,9,'#74452f');box(a-15,551,30,17,5,'#ffdea0')}
}
function bridgeArt(){
 const a=480,r=edge();
 if(trial===1){
  for(const sign of [1,-1])at(sign===1?a:r,624,-sign*(1-bridge)*1.44,()=>{
   c.scale(sign,1);box(0,0,311,21,5,'#613c25');
   for(let i=0;i<10;i++)box(i*31,-6,30,22,4,i%2?'#b36935':'#d58b41','#704321')
  });
 }else{
  tree(a-3,623,fall*PI/2);
  if(!fall)tag(418,681,'↷','#a55323');
  if(!latch||found&&!escaped){
   const b=r+34;
   c.setLineDash([11,9]);c.strokeStyle='#fff4c2';c.lineWidth=4;c.beginPath();c.moveTo(696,724);c.lineTo(1156,724);c.stroke();c.setLineDash([]);
   tag(b,724,found?'→':'←')
  }
 }
}
function draw(){
 if(mode!=='play')return;
 const still=reduced.matches,osc=still?0:sin(t*3);
 const msg=hint();if($('output').textContent!==msg)$('output').textContent=msg;
 const nys=trial===1,folding=trial===2;
 c.drawImage(bg,0,0,1600,900);
 if(folding&&fold>0){
  const w=610-360*fold;
  for(let j=0;j<6;j++){
   const a=480+j*w/6;
   c.drawImage(bg,(480+j*610/6)*bg.width/1600,0,610/6*bg.width/1600,bg.height*.633,a,0,w/6+1,570);
   c.fillStyle=j%2?'rgba(56,26,12,'+(.27*fold)+')':'rgba(255,232,179,'+(.24*fold)+')';
   c.fillRect(a,0,w/6,570)
  }
  c.drawImage(bg,1090*bg.width/1600,0,510*bg.width/1600,bg.height*.93,edge(),0,1600-edge(),837)
 }
 if(trial!==0)drawCreek();
 const up=lim(opened*1.55);
 at(0,515,0,()=>{c.scale(1,up);sprite(1,267,0,380)});
 if(nys){
  wheel((armed?-1:1)*(t*.25+(1-spin)*PI*2));
  if(!armed)tag(194,404,'↶');
 }
 if(trial!==0)bridgeArt();
 const bend=nys&&clock>3.82?(clock-3.82)*.16:0;
 at(house,636,0,()=>{
  c.scale(1,lim((opened-.19)*1.5));
  sprite(0,0,0,476,still?0:osc*.018+bend-(nys?spin*.22:0)+sin(flight*12)*.08);
  if(!trial&&peek&&!hit)for(const [a,b] of [[-105,-192],[-47,-209]]){
   box(a-19,b-18,38,38,20,'#fff3c9','#59371f');box(a-13,b-6,16,19,10,'#4e281e')
  }
  if(nys){box(-147,-130,62,47,24,'#df5f43','#943725');text(clock>3.82?'Aaa…':spin>.4?'ATJOO!':'',-88,-390,48,'#812619')}
  if(!trial){
   tag(-188,-370,hit?'!':peek?'':'Z z',peek?'#ab4529':'#316d68');
   if(peek&&!hit){leaf(-188,-370,34,'#fff8d8',0);box(-200,-382,24,24,12,'#632919')}
  }
  if(folding&&fold>.2)tag(-105,-131,'×','#965a30')
 });
 if(nys&&spin>.25)for(let i=0;i<4;i++)wind(1260-(1-spin)*1210-i*214,404+i*37,1.8);
 if(nys&&!wall)tag(933,533,'↑','#477235');
 const y=floor(x)-(hit&&nys&&!still?94*sin(PI*hit/.72):0);
 const jump=still?0:abs(sin(walk))*Math.min(1,abs(v)/260)*13;
 c.fillStyle='#683b2744';c.beginPath();c.ellipse(x,floor(x),62,8,0,0,PI*2);c.fill();
 sprite(2,x,y-jump,198,still?0:hit&&nys?hit*8:sin(walk)*.08,dir);
 if(!flight)letter(x+dir*94,y-110-jump,trial,.75,-.12);
 if(!trial)for(const a of bushes)bush(a,floor(a)+10);
 if(nys&&wall)bush(933,640);
 if(safe()&&!flight)text('✓',x,y-185,60,'#235e3c');
 if(!flight&&x>=end()-85&&(!folding||escaped))letter(house-172,355+9*osc,trial,1.08,-.14);
 if(flight){
  const k=lim(flight*1.65);
  if(k<1)letter(x+90+(house-195-x)*k,y-110-170*sin(k*PI),trial,.84,-k*.3);
  else for(let j=0;j<20;j++){
   const z=flight-.6;
   text(j%2?'♥':'✦',house-100+sin(j*3.1)*z*190,481-z*(145+j*9),34,j%2?'#bb3a26':'#ffed91')
  }
 }
 if(!trial||nys){
  const width=330;
  box(637,135,width,20,10,'#fff2cd','#814824');
  box(641,139,(width-8)*lim(clock/(nys?4.8:period)),12,6,clock>(nys?3.7:2)?'#bc502b':'#34776b')
 }
 if(opened<1){
  const w=1600*(1-opened);c.fillStyle='#ffedc8';c.fillRect(1600-w,0,w,900);
  poly([1600-w,0,1600-w,900,1600-w-180*sin(opened*PI),810],'#dba86d')
 }
}
createLoop({update,render:draw}).start();
