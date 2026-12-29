// Sagolika upptåg. Time is simulation time except at the picnic.
const Playtime=(()=>{
 const tau=2*Math.PI;
 const shows=[[2,4,12,5],[1,3,7,10],[6,8,9,11]];
 const profiles={A:[.19,7,1],B:[.33,4,.85],C:[.14,9,1.3],mix:[.28,6.6,1]};
 const api={profile:'mix'};
 let round,photo,score,request,lock,contact,dance,previous,pass,shutter,waveAt;
 const limited=n=>Math.min(1,Math.max(0,n));
 function reset(){
  round=read('show'+course,0)%4;
  photo=null;score=0;request=0;previous=-1;lock=0;contact=0;dance=-10;pass=0;waveAt=-10;shutter=0;
  api.counts=[0,0,0];api.shows=[];
 }
 function sprite(c,i,x,y,w,r=0,mirror=false){
  c.save();c.translate(x,y);c.rotate(r);if(mirror)c.scale(-1,1);
  const a=pictures.upptag,h=a.width/4;
  c.drawImage(a,i%4*h,Math.floor(i/4)*h,h,h,-w/2,-w/2,w,w);c.restore()
 }
 // The pouring lip makes an optional upper stream. It never replaces the ordinary route.
 function river(t,dx){
  return 5<t&&t<9.3?Math.sin(Math.PI*(t-5)/4.3)*(100+19*Math.sin(dx/62+t*4)):0
 }
 function event(t){
  if(t>=5&&t<9.3)return [0,(t-5)/4.3];
  const starts=api.profile==='A'?[10,20,34,48]:api.profile==='C'?[10,39]:[10,26,42];
  const i=starts.findIndex(a=>t>=a&&t<a+4);
  return i<0?null:[shows[course][(round+i)%4],(t-starts[i])/4]
 }
 function nominate(n){if(n>score)request=Math.max(request,n)}
 function step(t,land,boost,near){
  const show=event(t);
  if(show&&previous!==show[0]){
   api.shows.push(show[0]);audio.play([show[0]===0?'splash':'pip'])
  }
  previous=show?show[0]:-1;
  if(show&&show[0]===0&&show[1]>.58&&show[1]<.585)audio.play(['gust','pearl']);
  if(t>2&&t<55){
   if(show&&show[1]>.32&&show[1]<.7)nominate(3+Number(near)+Number(show[0]!==0));
   if(boost)nominate(2);
   if(land)nominate(4);
   if(t>3)nominate(1)
  }
 }
 function duet(a,b,d){
  if(!partners())return;
  const [window,cool]=profiles[api.profile],gap=Math.abs(a.x-b.x);
  lock-=d;
  const both=a.riding&&b.riding;
  contact=both&&gap<56&&Math.abs(a.y-b.y)<55?contact+d:0;
  const wake=gap>(api.profile==='mix'?30:65)&&gap<270&&(a.x>b.x?a:b).riding;
  pass=wake?pass+d:0;
  if(a.t<2)return;
  // A rescue can interrupt the cooldown, but never a just-started trick.
  const rescue=api.profile==='mix'&&pass>.16&&a.t-waveAt>5&&lock<cool-1;
  if(lock>0&&!rescue)return;
  if(gap<210&&a.flip&&b.flip&&Math.abs(a.flip-b.flip)<window){
   dance=a.t;api.counts[1]++;audio.play(['spin','full']);nominate(9);
   lanes.forEach(l=>l.share(.87));
   if(!reduced.matches&&slowTicks===0)slowTicks=16
  }else if(contact>.52&&!rescue){
   api.counts[0]++;lanes.forEach(l=>l.springUp());audio.play(['ringCup','boing']);nominate(7)
  }else if(rescue||api.profile!=='mix'&&pass>.28){
   waveAt=a.t;
   api.counts[2]++;lanes[a.x>b.x?1:0].rescue();audio.play(['skim']);nominate(6)
  }else return;
  lock=cool;contact=pass=0
 }
 function cube(t,j){
  const f=((t-5)/4.3-.57)*3-j*.033;
  if(f>0&&f<1)return [498-f*(200+17*j),178-320*f*(1-f)+f*f*218,f]
 }
 function draw(c,W,x,t,line,y,impact,jump,star,collected){
  const still=reduced.matches,u=still?0:t;
  const bloom=410-(x%720),base=line(bloom-210);
  if(bloom>-50&&bloom<W+50)sprite(c,12,bloom,base-35,85,still?0:.1*Math.sin(t*4)+.74*Math.exp(-Math.abs(bloom-210)/75));
  if(jump&&!still)sprite(c,5,110,line(-100)-104*Math.sin(Math.PI*jump/.64),70,.8*Math.cos(jump*5));
  if(partners()&&t-dance<.94&&!still){
   const f=(t-dance)/.94;
   for(let j=0;j<21;j++){
    const a=j*.3+u*12;
    star(210+125*Math.cos(a),y-37+Math.sin(a)*35-105*f,8*(1-f),j%2?'#febe54':'#f1ffff')
   }
  }
  const show=event(t);if(!show)return;
  const [n,k]=show,p=still?.5:k;
  c.save();c.globalAlpha=Math.min(1,k*7,(1-k)*7);
  const a=345+(1-2*p)*Math.min(215,W*.24),b=line(a-210);
  if(!n){
   const px=Math.min(584,W-122),py=150+9*Math.sin(u*4);
   const sneeze=Math.max(0,1-Math.abs(p-.59)*12);
   c.lineCap='round';c.lineJoin='round';
   const lip=px-112,join=px-244;
   c.beginPath();c.moveTo(lip,py+16);
   c.bezierCurveTo(lip-68,py+10,join+61,line(join-210)-.79*river(t,join-210),join,line(join-210)-.79*river(t,join-210));
   for(let j=join-10;j>=-30;j-=10)c.lineTo(j,line(j-210)-.79*river(t,j-210));
   for(const [w,col] of [[35,'#994420ba'],[29,'#e89432'],[14,'#ffc752'],[5,'#fff6d5']]){
    c.lineWidth=w;c.strokeStyle=col;c.stroke()
   }
   sprite(c,0,px,py,246+22*sneeze,-.46-.18*sneeze);
   for(let j=0;j<9;j++){
    const at=cube(t,j);
    if(at&&!collected.has(j))sprite(c,13,at[0],at[1],38,at[2]*7+j)
   }
  }else if(n===5){
   const arc=Math.sin(Math.PI*p);
   sprite(c,5,a,b-36-166*arc,132,Math.cos(p*Math.PI)*.82,true);
   for(let j=0;j<8;j++)star(a+j*9,b-26-arc*(140-j*14),6,"#fff4c4")
  }else if(n===6){
   sprite(c,6,355,b-90,220,.15*Math.sin(u*3));
   for(let j=0;j<9;j++)Story.oval(c,224+j*4,line(0)-170*((j*.17+u*2)%1),8,16,'#b4faffb8')
  }else if(n===4){
   sprite(c,4,a,b-62,139);
   const f=limited((t-impact)*1.8);
   if(f<1)for(let j=-1;j<2;j++)Gouache.stamp(c,13,a+80*j*f,b-115+f*f*142,40)
  }else if(n===3){
   sprite(c,3,a,b-70,198,.65*Math.sin(u*5));
   for(let j=0;j<6;j++)star(a+Math.sin(u*5+j)*77,b+Math.cos(u*5+j)*18,8,'#fff9dd')
  }else{
   const lift=[1,7,12].includes(n)?60:n===2?65+160*(1-limited((p-.27)*3)):159;
   sprite(c,n,a,Math.max(112,b-lift+14*Math.sin(u*4)),n===9?180:146,.17*Math.sin(u*5),n===1||n===7);
   if(n===1||n===7||n===2&&p>.6){
    for(let j=0;j<7;j++)Story.oval(c,a+38+j*11,b-9-24*Math.sin(j+u*6),8,4,'#fffadaaf')
   }
   if(n===9)for(let j=0;j<3;j++)star(a+70+j*22,Math.max(78,b-190)-j*17,6+3*j,'#fff7bd');
   if(n===11){
    const glow=c.createRadialGradient(a,b-150,12,a,b-150,134);
    glow.addColorStop(0,'#ffec7999');glow.addColorStop(1,'#ffdf6400');
    Story.oval(c,a,b-150,134,134,glow)
   }
   if(n===10||n===8||n===11)for(let j=0;j<5;j++)star(a-50+j*25,b-60+32*Math.sin(j+u*4),8,n===10?'#ff6460':'#ffedab')
  }
  c.restore()
 }
 function kick(c,age){
  if(reduced.matches||age>1.92)return;
  const push=Math.sin(Math.PI*limited(age/.2)),settle=Math.sin(Math.PI*limited((age-1.6)/.32));
  const f=.24*push-.13*settle;
  c.scale(1+f,1-f);
  if(age<.7)for(let j=0;j<8;j++){
   const k=(age*2+j*.125)%1;
   sprite(c,13,-37-149*k,-22+Math.sin(7*j)*49*k,23*(1-k),k*8)
  }
 }
 function capture(){
  if(!request||request<=score||!run||countdown||lanes.some(l=>l.done))return;
  const card=document.createElement('canvas');card.width=420;card.height=244;
  const ctx=card.getContext('2d'),wide=$('wide').classList.contains('live');
  const src=wide?[$('wide').firstChild]:lanes.map(l=>l.canvas);
  src.forEach((v,j)=>{
   const w=420/src.length,h=Math.min(v.height,v.width*244/w);
   if(h)ctx.drawImage(v,0,(v.height-h)/2,h*w/244,h,j*w,0,w,244)
  });
  score=request;request=0;photo=card
 }
 function develop(){
  save('show'+course,(round+1)%4);
  if(!photo)return;
  try{save('finishPhoto'+course,photo.toDataURL('image/jpeg',.84))}catch{}
  shutter=performance.now();audio.play(['shutter'])
 }
 let tower=0,fall=-10,feed=-10,side=0;
 function picnic(){tower=0;fall=feed=-10}
 function touch(i,t){
  if(i===2){side=1-side;feed=t;return}
  if(++tower===4){fall=t;tower=0;audio.play(['crunch','boing'])}
 }
 function table(c,t){
  if(photo){
   const f=reduced.matches?1:limited((performance.now()-shutter)/670);
   c.save();c.translate(420,85-134*(1-f));c.rotate(-.08*f);c.fillStyle='#ffefcb';c.fillRect(-94,-57,188,121);
   c.globalAlpha=f;c.drawImage(photo,-89,-52,178,103);sprite(c,15,85,43,46);c.restore()
  }
  const a=reduced.matches?1:limited((t-fall)/.81);
  for(let i=0;i<(a<1?4:tower);i++){
   const dx=i%2?1:-1;
   sprite(c,14,420+dx*(a<1?a*147:0),187-19*i+(a<1?70*a*a-47*Math.sin(a*Math.PI):0),61,a<1?dx*a*5:0)
  }
  const k=limited((t-feed)/.88);
  if(k<1&&!reduced.matches)Gouache.stamp(c,13,300+240*(side?k:1-k),147-90*Math.sin(k*Math.PI),46)
 }
 return Object.assign(api,{cube,event,reset,step,river,duet,draw,kick,capture,develop,picnic,touch,table,
  whirl:t=>Math.sin(Math.PI*limited((t-dance)/.94)),
  pace:()=>profiles[api.profile][2]})
})();
