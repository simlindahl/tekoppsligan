// The knots define the rise and fall of each chapter, in world coordinates.
const Adventure=(()=>{
 const routes=[
  [310,354,295,390,241,219,420,358,201,450,304,230,398,488,212,190,418,290,346,430,185,334,500,284,208,464,336,179,423,289,375,223,410,323,295,311],
  [310,321,389,247,380,278,431,296,420,254,398,211,456,246,435,205,458,253,309,442,307,420,201,411,313,227,494,203,437,247,403,246,418,268,355,310],
  [310,394,462,261,236,422,496,274,168,318,506,424,250,449,526,450,213,181,429,477,266,190,423,501,212,187,372,533,405,168,228,425,493,206,293,310]
 ];
 const stages=[
  [1610,4510,7280,10150,13050,15700,19030,21600,25000,28040,30950],
  [1940,4630,7500,10300,12880,15640,18080,21200,24080,26950,30100],
  [1810,4420,7010,9920,12800,15140,17890,20980,24100,26950,30280]
 ];
 const toys=[[0,1,4,0,3,2,4,1,0,3,4],[3,2,1,3,0,2,1,4,3,2,0],[2,4,0,1,2,3,4,0,2,1,4]];
 const weather=['Morgondimma','Sommarregn','Solstrålar','Eldflugor','Stjärnte'];
 const shelves=['Vänner','Väder','Bakverk','Tillsammans','Målfoton'];
 const cards=[['Mus','Fisk','Val'],weather,['Småbröd','Glasyr','Körsbär'],['Vågen','Turbo','Äggvakt','Guld'],['Molnsundet','Skedviken','Valens afton']];
 const icons=[['🐭','🐟','🐳'],['🌫','🌧','☀','✨','🌙'],['🍪','🧁','🍒'],['🌊','⚡','🥚','🏆'],['📷','📷','📷']];
 const api={weight:.58,grace:.32,weather:0,page:0,round:0,stages,toys};
 const mode=()=>pair?styleId:-1;
 function height(a,base){
  const knots=routes[course],u=Math.max(0,Math.min(34.999,a/1000)),i=Math.floor(u),f=u-i;
  const h=knots[i]+(knots[i+1]-knots[i])*f*f*(3-2*f);
  const local=[28*Math.sin(a/219),47*Math.sin(a/139),38*Math.sin(a/178)][course];
  const keep=Math.min(1,Math.abs(a-Story.marks[course])/1080,Math.max(0,(a-800)/1300));
  return base+(h+local-base)*api.weight*keep
 }
 const found=new Set();
 function find(page,index){found.add(page+'-'+index)}
 function saveFinds(){
  const prev=read('scraps',[]);
  save('scraps',[...new Set([...prev,...found])]);found.clear()
 }
 function album(){
  const page=api.page,known=read('scraps',[]);
  $('leafTitle').textContent=shelves[page];
  const deck=$('stickers');deck.replaceChildren();
  cards[page].forEach((name,i)=>{
   const photo=page===4&&read('finishPhoto'+i,null),have=photo||known.includes(page+'-'+i);
   const b=document.createElement('button');b.disabled=!have;
   b.setAttribute('aria-label',have?name:'Ej hittad');
   const animal=page===0&&['mouse',null,'whale'][i];
   const pic=document.createElement(photo||animal?'img':'span');
   if(photo||animal)pic.src=photo||pictures[animal].src;else pic.textContent=icons[page][i];
   const caption=document.createElement('b');caption.textContent=have?name:'?';
   b.append(pic,caption);
   b.onclick=()=>{
    audio.play([['pop','splash','full','win','shutter'][page]]);
    if(!reduced.matches)pic.animate([{transform:'scale(1)'},{transform:'scale(1.3) rotate(-12deg)'},{transform:'translateY(-15%) rotate(9deg)'},{transform:'none'}],{duration:540})
   };
   deck.append(b)
  })
 }
 function mount(){
  $('journal').onclick=()=>{$('scraps').hidden=false;$('house').hidden=true;album()};
  $('closeBook').onclick=()=>{$('scraps').hidden=true;$('house').hidden=false};
  for(const [id,n] of [['turnBack',-1],['turnPage',1]])$(id).onclick=()=>{
   api.page=(api.page+n+shelves.length)%shelves.length;album()
  }
 }
 function begin(){
  found.clear();
  api.weather=(api.round++ + course)%5;
  find(1,api.weather);
  Object.assign(match,{berries:[0,0],balloons:[3,3],shell:3,risk:0,crack:0,shield:[0,0],shot:[0,0],secret:false});
  $('contest').classList.remove('danger');$('contest').hidden=mode()<3;
  status()
 }
 function status(){
  if(mode()<3)return;
  const value=mode()===3?'🍓 '+match.berries.join('　·　') : mode()===4?'🎈 '+match.balloons.join('　·　'):'🥚 '+('♥'.repeat(match.shell)||'×');
  if($('contest').textContent!==value)$('contest').textContent=value
 }
 function play(d,actions,a,b){
  const q=match;
  if(mode()===4){
   for(let i=0;i<2;i++){
    q.shield[i]-=d;
    if(actions.pressed.has('slide'+(i+1)))q.shield[i]=.42;
    if(q.shot[i]>0&&(q.shot[i]-=d)<=0){
     if(q.shield[i]>0)audio.play(['full']);
     else if(q.balloons[i]){q.balloons[i]--;audio.play(['pop'])}
    }
   }
  }
  if(mode()===5){
   q.crack-=d;
   const rough=Math.max(a.y,b.y)>555||Math.min(a.y,b.y)<105||Math.abs(a.y-b.y)>200||Math.abs(a.v-b.v)>760;
   q.risk=rough?Math.min(1,q.risk+d*2):Math.max(0,q.risk-d*3);
   $('contest').classList.toggle('danger',q.risk>.1&&q.shell>0);
   if(q.crack<=0&&q.shell>0&&q.risk>=1){
    q.shell--;q.risk=0;q.crack=2;audio.play(['crunch'])
   }
  }
  if(partners()&&q.bursts&&a.riding&&b.riding&&Math.min(a.x,b.x)>19200&&Math.max(a.x,b.x)<25400)q.secret=true;
  if(q.wave)find(3,0);
  if(q.bursts)find(3,1);
  status()
 }
 function result(){
  const q=match;
  if(mode()===3||mode()===4){
   const scores=mode()===3?q.berries:q.balloons;
   return {delta:scores[1]-scores[0],text:(mode()===3?'🍓 Bärjakten':'🎈 Ballongbus')+'　'+scores.join(' – ')}
  }
  if(mode()===5){
   if(q.shell)find(3,2);
   return {delta:0,text:q.shell?'🥚 Helt ägg! '+'♥'.repeat(q.shell):'Ägget sprack!'}
  }
 }
 return Object.assign(api,{mode,height,begin,play,result,find,saveFinds,mount,status})
})();

// Paint near the race line before drawing the players. No random state in render.
function playground(c,W,x,t,course,line,streak,hitAt,lastToy,hideout,still){
 const {oval}=Story,spots=Adventure.stages[course],now=still?0:t;
 c.save();
 if(hideout>0){
  c.save();c.globalAlpha=Math.min(1,hideout*3,(3-hideout)*3);
  const a=W*.63+(still?0:(hideout-1.5)*55),b=164+8*Math.sin(now*2);
  if(course===2){
   c.fillStyle='#0964955e';c.fillRect(0,-400,W,1500)
  }
  // Reuse the painted shoreline as a floating bakery or submerged harbour.
  function vignette(img,cx,cy,w){
   const h=w*img.height/img.width;
   c.drawImage(img,cx-w/2,cy-h/2,w,h)
  }
  vignette(pictures['cloud'+course],a,b+38,550);
  vignette(pictures.isle1,a,b,334);
  if(course!==2)vignette(pictures.cloud0,a,b+46,422);
  vignette(pictures.mouse,a-95,b+15+9*Math.sin(now*4),80);
  for(let i=0;i<13;i++){
   const k=a-166+i*28,h=b+40-(now*45+i*31)%120;
   if(course===2)oval(c,k,h,4+i%5,4+i%5,'#adfffb66','white');
   else glint(c,k,h,4+3*Math.sin(i+now*4))
  }
  oval(c,a+99,b-24,29,29,'#fff6da','#c18729');
  c.textAlign='center';c.font='36px system-ui';c.fillStyle='#ad3341';
  c.fillText(match.secret?'♥':['🧁','🍪','🐭'][course],a+99,b-11);c.restore()
 }
 for(let i=0;i<spots.length;i++){
  const a=spots[i]-x;
  if(a< -360||a>W-100)continue;
  const k=Adventure.toys[course][i],age=lastToy===k&&!still?t-hitAt:10;
  c.save();c.translate(a+210,line(a)+13);
  c.rotate(Math.atan((line(a+22)-line(a-22))/44));
  const pulse=age<1?Math.sin(age*21)*Math.exp(-age*4):0;
  c.scale(1+pulse*.29,1-pulse*.49);
  if(k===0){
   c.fillStyle='#ff9dba';c.beginPath();c.roundRect(-41,-22,82,52,15);c.fill();
   oval(c,0,-13,40,13,'#fff0ed','#ffbdcd');
   for(const dx of [-11,11])oval(c,dx,7,3,5,'#893a4a')
  }else if(k===1){
   for(let j=-2;j<3;j++){
    c.save();c.translate(j*33,age<1?Math.min(115,210*age*age)*(1-Math.abs(j)*.25):0);
    if(age<1){c.globalAlpha=1-age;c.rotate(j*age)}
    c.fillStyle='#e99a41';c.strokeStyle='#8c471b';c.lineWidth=3;
    c.beginPath();c.roundRect(-16,-9,32,28,5);c.fill();c.stroke();
    for(let n=-1;n<=1;n++)oval(c,8*n,4,2,2,'#733822');c.restore()
   }
  }else if(k===2){
   oval(c,0,10,48,22,'#bb2554','#ffdadb');oval(c,0,-3,40,25,'#fe5273cb');
   oval(c,-12,-16,15,5,'#fff3c9');oval(c,7,-28,8,8,'#ce123c')
  }else if(k===3){
   c.fillStyle='#ad4a21';c.beginPath();c.roundRect(-94,-12,188,28,14);c.fill();
   c.fillStyle='#ffc574';c.fillRect(-82,-8,166,5);
   oval(c,82,2,11,14,'#713525','#ffbf6a');oval(c,82,2,5,7,'#371d11')
  }else{
   for(let j=0;j<6;j++)oval(c,Math.sin(j+now*4)*6,19-10*j,44-6*j,10,j%2?'#fff9e1':'#ffe6b4','#d29a53')
  }
  c.restore()
 }
 if(Adventure.mode()===3)for(let n=Math.max(0,Math.floor(x/640)-1);n*640<x+W;n++){
  const dx=640+n*640-x;
  if(dx<0)continue;
  const py=line(dx)-[0,67,-40][n%3];
  oval(c,210+dx,py,28,28,'#fff7dd','#ce5234');
  c.font='36px system-ui';c.textAlign='center';c.fillText('🍓',210+dx,py+13)
 }
 c.restore()
}
function surfTrail(c,time,level,y,still){
 if(!level)return;
 c.save();c.lineCap='round';
 const colors=level>=4?['#ea4360','#fda838','#fff084','#66e8bc','#7dc0fb','#d5a5ff']:['#ffc332','#fff09e'];
 colors.forEach((color,i)=>{
  c.strokeStyle=color;c.lineWidth=6;c.beginPath();
  for(let j=0;j<=15;j++)c.lineTo(182-j*12,y-8+i*5+Math.sin(j*.5+(still?0:time*8))*j*.9);
  c.stroke()
 });
 if(level>=2)for(let j=0;j<7;j++)glint(c,33+j*22,y-20+12*Math.sin(j+(still?0:time*8)),7);
 c.restore()
}
function weatherPass(c,w,h,t,still){
 const kind=Adventure.weather,u=still?0:t;
 c.save();
 c.fillStyle=['#fff9da16','#385b901e','#ffb42c19','#43284a29','#17276950'][kind];c.fillRect(0,0,w,h);
 if(kind===0){
  for(let i=0;i<4;i++)Story.oval(c,w*i/3+62*Math.sin(i+u*.44),h*.77+42*Math.sin(i),w*.39,42,'#fffce833')
 }else if(kind===1){
  c.strokeStyle='#e6feff99';c.lineWidth=1.6;c.beginPath();
  for(let i=0;i<74;i++){
   const a=(i*173+w*40-u*116)%w,b=(i*71+u*428)%h;
   c.moveTo(a,b);c.lineTo(a-4,b+15)
  }c.stroke()

 }else if(kind===2){
  c.fillStyle='#fff9ab22';
  for(let i=0;i<5;i++){
   const a=w*.58+Math.sin(u*.32)*44+i*72;
   c.beginPath();c.moveTo(a,0);c.lineTo(a+12,0);c.lineTo(a-220,h);c.lineTo(a-321,h);c.fill()
  }
 }else{
  for(let i=0;i<29;i++){
   const a=(i*173+u*17)%w,b=(i*91)%h+Math.sin(i+u*2)*16;
   glint(c,a,b,3+3*Math.sin(i*7+u*3))
  }
 }
 c.restore()
}
