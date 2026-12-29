// Presentation only. All distances refer to the unmodified course.
const Story=(()=>{
 const marks=[18500,16950,15800];
 const tau=2*Math.PI;
 const scene={detail:1,secret:0,round:0,marks};
 const clamp01=v=>Math.min(1,Math.max(0,v));
 function oval(c,x,y,w,h,fill,edge){
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=fill;c.fill();
  if(edge){c.strokeStyle=edge;c.lineWidth=2;c.stroke()}
 }
 function pot(c,x,y,angle){
  c.save();c.translate(x,y);c.rotate(angle);
  const gold='#bb7528',dark='#66382c';
  const glaze=c.createRadialGradient(-26,-27,4,0,0,103);
  ['#fffdf0','#8ed8cc','#16777c','#183752'].forEach((col,i)=>glaze.addColorStop(i/3,col));
  for(const [w,col] of [[22,dark],[18,gold],[12,'#fce5a2']]){
   c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.ellipse(82,-12,41,46,.45,0,tau);c.stroke()
  }
  c.beginPath();c.moveTo(-48,37);c.bezierCurveTo(-127,43,-103,-26,-161,-39);
  c.lineTo(-136,-57);c.bezierCurveTo(-88,-56,-104,-13,-46,-22);
  c.fillStyle=glaze;c.fill();c.strokeStyle=gold;c.lineWidth=5;c.stroke();
  oval(c,-149,-48,16,6,dark,'#ffc464');
  oval(c,0,0,83,70,glaze,gold);oval(c,0,-59,53,18,glaze,gold);
  oval(c,0,-78,13,10,'#ffc864',dark);oval(c,0,64,43,7,'#ffc864',dark);
  for(let i=-1;i<=1;i++){
   c.save();c.translate(i*46,7+Math.abs(i)*10);c.scale(i?.68:1,i?.68:1);
   for(let j=0;j<7;j++){c.rotate(tau/7);oval(c,0,15,6,12,'#fff6d6')}
   oval(c,0,0,9,9,'#ffb229','#b95531');c.restore()
  }
  c.restore()
 }
 function fish(c,x,y,angle,gold){
  c.save();c.translate(x,y);c.rotate(angle);
  const col=gold?'#ffbf2f':'#42cac4';
  c.fillStyle=col;c.beginPath();c.moveTo(-13,0);c.lineTo(-34,-15);c.lineTo(-31,14);c.fill();
  oval(c,0,0,24,14,col,'#7f4828');oval(c,0,6,15,5,'#fff3be');
  oval(c,12,-3,6,6,'#fff');oval(c,14,-3,3,4,'#35253a');c.restore()
 }
 function spectacle({c,W,H,offset,x,t,course,art,star,line,still,impact,ride,view}){
  const at=marks[course],d=x-at,u=still?0:t,floor=H-offset;
  const intensity=clamp01(1-Math.abs(d)/1100);
  c.save();
  if(intensity>0){
   const b=210-d*.45;
   c.save();c.globalAlpha=Math.min(1,intensity*3);
   if(course===0){
    const y=151-offset*.36,angle=-.67+.12*Math.cos(u*2);
    const lip=b+183-149*Math.cos(angle)+48*Math.sin(angle),h=y-149*Math.sin(angle)-48*Math.cos(angle);
    c.lineCap='round';
    for(let i=0;i<5;i++){
     c.beginPath();c.moveTo(lip,h);
     c.bezierCurveTo(lip-80,h+25,lip+12,line(0)-15,210,line(0)+7+i*5);
     c.lineWidth=48-i*10;c.strokeStyle=['#a24d27b0','#ee8928','#ffb438','#ffdf77','#fff3ce'][i];c.stroke()
    }
    for(let j=0;j<22;j++){
     const v=(j*.61+u*1.6)%1;
     oval(c,lip-87*v*(1-v)+Math.sin(j*3)*21,h+(line(0)-h)*v,2,4,'#fff4c4ae')
    }
    pot(c,b+183,y,angle)
   }else if(course===1){
    const pop=clamp01(d/460);
    for(let j=0;j<22*scene.detail;j++){
     const a=b+95+Math.sin(j*5.2)*(95+220*pop);
     const y=line(0)-64-((j*79)%140)-Math.sin(pop*Math.PI)*130+12*Math.sin(u*3+j);
     art('sugar',a,y,19+j%6*4,j+u*.53)
    }
   }else{
    const y=floor+76-147*intensity;
    for(let j=0;j<19*scene.detail;j++){
     const k=(j*.618+u*.84)%1;
     const a=b+Math.sin(j*31)*k*k*202;
     const h=y-56-Math.sin(k*2.7)*(y-line(0)+103);
     star(a,h,4+j%9,j%2?'#fff5b4':'#afffff')
    }
    c.save();c.globalAlpha*=.54;c.fillStyle='#bdfdfb';
    c.beginPath();c.moveTo(b-16,y);c.quadraticCurveTo(b,line(0),b-75,line(0)-50);
    c.quadraticCurveTo(b+25,line(0)-80,b+19,y);c.fill();c.restore();
    art('whale',b+63,y,238,.12*Math.sin(u))
   }
   c.restore()
  }
  // Bank residents react to the closest cup. They stay below the driving line.
  const bank=210+((x+1200)%2800-1400)*-.77;
  if(bank>-100&&bank<W+100){
   const jump=still?0:clamp01(1-Math.abs(bank-210)/240);
   art('mouse',bank,floor-83-49*jump,91,.18*jump*Math.sin(u*17));
   if(jump>.4)star(bank+37,floor-206,jump*13,'#fff2a1');
   if(jump)fish(c,bank+115,floor-60-130*jump,-.55*Math.cos(u*4),false)
  }
  if(t-impact<1.4&&!still&&intensity<.2){
   const k=(t-impact)/1.4;
   art('rower',W*.68,floor-80,96,.18*Math.sin(k*12));
   c.save();c.translate(W*.68-9+61*k,floor-115-148*Math.sin(k*Math.PI));c.rotate(k*5);
   oval(c,0,0,29,6,'#f5cb6b','#994c24');oval(c,0,-7,17,10,'#db9437','#994c24');c.restore()
  }
  const rare=scene.secret;
  const r=x-7800-rare*430;
  if(Math.abs(r)<1250){
   c.globalAlpha=clamp01((1250-Math.abs(r))/410);
   if(rare===0){
    for(let i=0;i<5;i++){
     c.strokeStyle=['#fc8993aa','#ffd07baa','#fff1a1aa','#95ffe0aa','#b7ccffaa'][i];c.lineWidth=10;
     c.beginPath();c.arc(W*.56,365,286-i*10,Math.PI,tau);c.stroke()
    }
   }else if(rare===1){
    c.save();c.translate(W*.5-r*.24,143+16*Math.sin(u*2));c.rotate(-.18);
    art('mouse',0,0,105);
    oval(c,21,-30,6,6,'#ead2b1');c.beginPath();c.arc(21,-32,5,.25,2.9);
    c.strokeStyle='#54362b';c.lineWidth=1.6;c.stroke();c.restore();
    c.font='italic bold 28px Georgia';c.fillStyle='ivory';c.fillText('z Z',W*.5-r*.24+40,105)
   }else if(rare===2)fish(c,121,view+26*Math.sin(u*5),.17*Math.sin(u*5),true);
   else{
    for(let i=0;i<50;i++){
     const a=i*W/49;const y=104+35*Math.sin(a*.008+u);
     const color=c.createLinearGradient(a,y-95,a,y+90);
     color.addColorStop(0,'#44ffee00');color.addColorStop(.55,'#8effd987');color.addColorStop(1,'#da9aff00');
     c.fillStyle=color;c.fillRect(a,y-95,W/49+1,185)
    }
    for(let j=0;j<7;j++){
     const a=(W*4+j*177-u*245)%W,h=61+(j*51+u*107)%180;
     c.beginPath();c.moveTo(a,h);c.lineTo(a+58,h-24);c.strokeStyle='#fff9aeaa';c.lineWidth=2;c.stroke();star(a,h,7,'white')
    }
   }
  }
  c.restore()
 }
 function liquid(c,W,x,t,course,line,ride,still){
  const speed=[42,91,29][course],time=still?0:t,step=12/scene.detail;
  const color=['#ffc566','#91eafa','#e4bcff'][course];
  c.save();c.lineCap='round';
  for(let k=0;k<3*scene.detail;k++){
   c.beginPath();
   for(let px=-30;px<W*1.2;px+=step){
    const a=px+x+time*speed;
    const hit=ride&&!still?Math.exp(-Math.abs(px-210)*.014)*Math.sin(px*.07-time*12)*9:0;
    c.lineTo(px,line(px-210)+[2,16,31][k%3]+hit+Math.sin(a*.019+k)*5+3*Math.sin(a*.047-time*3+k))
   }
   c.strokeStyle=['#fffaddbd','#fff1c280',color+'95'][k%3];c.lineWidth=[3,6,4][k%3];c.stroke()
  }
  c.restore()
 }
 return Object.assign(scene,{spectacle,liquid,oval})
})();

// Short original instrumental gestures. They share the soundtrack's gain and pause bus.
function orchestra(ctx,bus){
 const last=new Map();
 return function play(kind){
  const now=ctx.currentTime;
  if(now-(last.get(kind)??-1)<(kind==='pluck'?.42:.29))return;
  last.set(kind,now);
  const notes={
   pluck:[392],flute:[523,784],land:[659,988],duet:[294,440],burst:[392,494,587,784],
   pour:[784,659,523,392],spoon:[330,494,659,988],stars:[392,587,880,1175],toast:[784,988]
  }[kind];
  const breath=kind==='flute'||kind==='stars';
  notes.forEach((f,i)=>{
   const at=now+i*(kind==='duet'?.01:.083),duration=breath?.42:kind==='pluck'?.15:.26;
   const o=ctx.createOscillator(),gain=ctx.createGain();
   o.type=breath?'sine':'triangle';o.frequency.setValueAtTime(f*(breath?.91:1.04),at);
   o.frequency.exponentialRampToValueAtTime(f,at+.05);
   gain.gain.setValueAtTime(.0001,at);
   gain.gain.exponentialRampToValueAtTime(kind==='duet'?.052:.118,at+(breath?.06:.009));
   gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
   o.connect(gain).connect(bus);o.start(at);o.stop(at+duration+.01)
  })
 }
}

const Picnic=(()=>{
 const treats=[0,0],cheers=[-9,-9],jumps=[-9,-9];
 const age=()=>(performance.now()-party)/1000;
 function reset(){
  Playtime.picnic();treats.fill(0);cheers.fill(-9);jumps.fill(-9);
  $('friendSeat').hidden=!pair
 }
 function tap(i,tickle=false){
  if(run||!panel.classList.contains('finished'))return;
  const now=age();
  if(tickle){jumps[0]=now;audio.play(['chirp'+pilots[0],'pip']);return}
  Playtime.touch(i,now);
  if(i===2){
   jumps.fill(now+.42);cheers.fill(now);audio.play(['full']);musicPlayer.note('toast')
  }else{
   treats[i]=(treats[i]+1)%4;jumps[i]=now;
   audio.play(['pop']);musicPlayer.note('pluck')
  }
 }
 function paint(){
  const c=pod,t=age(),u=reduced.matches?0:t;
  const {oval}=Story;
  const sky=c.createLinearGradient(0,0,0,228);
  sky.addColorStop(0,'#174658');sky.addColorStop(1,'#58a596');c.fillStyle=sky;c.fillRect(0,0,840,320);
  for(let i=0;i<20;i++){
   const x=i*45,y=10+24*Math.abs(Math.sin(i*.34));
   oval(c,x,y,6,8,i%2?'#ffcd72':'#fff4bc');
   if(i%3===0)glint(c,x,y,9+4*Math.sin(u*3+i))
  }
  c.fillStyle='#ffedcd';c.fillRect(0,180,840,108);
  c.fillStyle='#d6564733';
  for(let x=0;x<840;x+=42)c.fillRect(x,180,21,108);
  for(let y=180;y<285;y+=42)c.fillRect(0,y,840,21);
  const toast=reduced.matches?0:Math.sin(Math.PI*clamp((t-cheers[0])/1.15,0,1));
  awards.forEach(({id,skin,first,time},i)=>{
   const dir=i?-1:1,center=pair?202+i*436:262;
   const hop=reduced.matches?0:Math.sin(Math.PI*clamp((t-jumps[i])/.72,0,1));
   const exit=reduced.matches?1:clamp((u-.1)/.7,0,1);
   c.save();c.translate(center,0);c.scale(dir,1);
   oval(c,0,211,85,11,'#8236214c');
   c.save();c.translate((pair?65:116)*(1-exit),207-57*Math.sin(exit*Math.PI)-[42,22,54,30][pilots[i]]*hop-10*Math.abs(Math.sin(u*[5,7,9,4][pilots[i]])));
   c.rotate(.06*Math.sin(u*4+i));actor(c,pilots[i],157,u+i,t-jumps[i],0,hop>.8);c.restore();
   const bx=(pair?91:123)+toast*(pair?76:38);
   c.save();c.translate(bx,184-toast*42);c.rotate(.22*toast);
   c.drawImage(porcelain[skin],-70,-55,142,97);c.restore();
   if(pair&&!partners())teaCup(c,-145,179,wins[i]/2*(reduced.matches?1:clamp(u,0,1)));
   if(first)glint(c,-78,73,18+3*Math.sin(u*5));
   c.restore();
   const px=pair?166+i*508:152;
   oval(c,px,243,76,15,'#fffdf9','#b68c44');
   for(let j=0;j<3-treats[i];j++){
    const a=px+(j-1)*35,y=235-9*(j%2);
    Gouache.stamp(c,[13,22,23][j],a,y-9,46)
   }
   if(treats[i]===3)glint(c,px,225,19);
   c.fillStyle=i?'#15555b':'#973144';c.fillRect(pair?i*420:0,274,pair?420:840,46);
   c.textAlign='center';c.font='bold 25px Georgia';c.fillStyle='ivory';
   c.fillText(names[pilots[i]]+' · '+seconds(time),pair?210+i*420:420,306)
  });
  if(!pair){
   c.save();c.translate(579-37*toast,152-10*toast);c.scale(-1,1);c.rotate(-toast*.24);
   c.drawImage(pictures.mouse,-112,-88,225,166);c.restore()
  }
  const x=pair?420:465;
  oval(c,x,222,52,36,'#17615a','#ffce67');
  c.textAlign='center';c.fillStyle='#fff4c4';c.font='bold 40px Georgia';Gouache.stamp(c,1,x,223,56);
  Playtime.table(c,t);
  if(toast>.35||t-cheers[0]<.3)glint(c,x,99,30)
 }
 return {reset,tap,paint}
})();
