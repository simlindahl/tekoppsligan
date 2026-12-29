// Both atlases have four columns. Keep one coordinate system for DOM and canvas.
const Gouache=(()=>{
 // Hysteresis prevents flicker on occasional slow frames. Only decoration changes.
 let last=0,slow=0,fast=0;
 function budget(now){
  const gap=now-last;last=now;
  if(gap>200||gap<4)return;
  slow=gap>23?slow+1:Math.max(0,slow-1);
  fast=gap<19?fast+1:0;
  if(slow>=12)Gouache.rich=false;
  if(fast>=120)Gouache.rich=true
 }
 function stamp(c,n,x,y,w){
  c.drawImage(pictures[n<16?'gouache':'fika'],n%4*200,Math.floor(n%16/4)*200,200,200,x-w/2,y-w/2,w,w)
 }
 function icon(n){
  const i=document.createElement('i');
  i.className='enamel';i.setAttribute('aria-hidden','true');
  i.style.backgroundImage='url('+(n<16?'gouache':'fika')+'.webp)';
  i.style.backgroundPosition=n%4*100/3+'% '+Math.floor(n%16/4)*100/3+'%';
  return i
 }
 function paint(b,n,pips=-1){
  const key=n+'/'+pips;
  if(b.dataset.paint===key)return;
  b.dataset.paint=key;b.replaceChildren(icon(n));
  if(pips>=0){
   const dots=document.createElement('small');
   for(let j=0;j<3;j++)dots.append(document.createElement(j<pips?'b':'i'));
   b.append(dots)
  }
 }
 function motion(node,frames,ms,remove=false){
  if(reduced.matches){if(remove)node.remove();return}
  const a=node.animate(frames,{duration:ms,easing:'ease-in-out'});
  if(remove)a.onfinish=a.oncancel=()=>node.remove()
 }
 function demo(n){
  const target=$('travelers');
  target.querySelectorAll('.preview').forEach(el=>el.remove());
  // Show the action as two beats, first the gesture, then the reward.
  const mark=icon(n);
  const action=icon([31,8,9,3,9,1][n]);
  action.classList.add('preview');target.append(action);
  motion(action,[{transform:'translate(-190%,-50%) scale(.6)',opacity:0},
   {transform:'translate(-140%,-108%) rotate(-12deg)',opacity:1},
   {transform:'translate(-35%,-68%) scale(.4)',opacity:0}],660,true)
  mark.classList.add('preview');target.append(mark);
  const arc=n===4?-190:n===5?-48:-110;
  motion(mark,[{transform:'translate(-120%,10%) scale(.3)',opacity:0},
   {transform:'translate(0,'+arc+'%) rotate(14deg) scale(1.2)',opacity:1},
   {transform:'translate(18%,-75%) rotate(-7deg)',opacity:1},
   {transform:'translate(55%,20%) scale(.4)',opacity:0}],1220,true)
 }
 function cut(){
  if(reduced.matches)return;
  const veil=document.createElement('div');veil.className='wash';
  root.append(veil);veil.append(icon([18,21,20][course]));
  motion(veil,[{transform:'translateX(-105%)'},{transform:'translateX(105%)'}],560,true)
 }
 function setup(){
  for(const [id,n] of Object.entries({gear:7,journal:6,travel:26,sail:26,returnHome:25,closeBook:25,settingsBack:25,
   turnBack:25,turnPage:25,again:24,next:26,home:11,resume:26,restart:24,exit:11,back:10,skip:26}))paint($(id),n);
  document.querySelectorAll('.arrow,.facepick').forEach(b=>paint(b,25));
  document.querySelectorAll('#hands span').forEach(s=>paint(s,27));
  Array.from($('modes').children).forEach((b,i)=>{
   b.firstChild.replaceWith(icon(i));b.addEventListener('click',()=>demo(i))
  });
  for(const id of ['travel','returnHome','sail','home','again','next'])$(id).addEventListener('click',cut);
  document.addEventListener('pointerdown',e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled)return;
   const art=b.querySelector('.enamel')||b;
   motion(art,[{scale:'1'},{scale:'1.22 .68',rotate:'-9deg'},{scale:'.9 1.16',rotate:'5deg'},{scale:'1'}],285)
  },true);
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled||reduced.matches)return;
   const art=b.querySelector('.enamel');
   if(art)motion(art,[{translate:'0 0'},{translate:'-6% -19%',rotate:'-12deg'},{translate:'4% 4%',rotate:'7deg'},{translate:'0 0'}],440)
  },true)
 }
 // In the trimmed character's local space. The gag follows the head pose.
 function gag(c,i,t,eye){
  const u=(t+3*i)%17;
  if(u<6||u>7.45)return;
  const f=Math.sin((u-6)*Math.PI/1.45)**2,[x,y]=eye;
  c.save();c.globalAlpha=f;
  if(i===3)stamp(c,12,164,92-44*Math.sin(f*3),76);
  else if(i===1){
   c.translate(x,y-38);c.rotate(.49*f);
   for(const a of [-30,30])Story.oval(c,a,0,29,23,'#529097cf','#8f4c27',6)
  }else{
   const img=drivers[i],h=img.height*400/627;
   c.translate(185+93*f,y);c.rotate(i===0?1.4*f:-1.6*f);
   c.beginPath();c.ellipse(0,0,68,59,0,0,7);c.clip();
   c.drawImage(img,-92,-h*.29,400,h)
  }
  c.restore()
 }
 function china(c,t,sink,lean){
  const slosh=Math.sin(t*8)*.055+Math.max(-.19,Math.min(.19,lean));
  c.save();c.translate(-7,-23);c.rotate(-slosh);
  Story.oval(c,0,0,25,3.8,'#ae5124','#ffcb63');
  Story.oval(c,8,-1,10,1,'#fffada');
  if(Math.abs(sink)>1||Math.abs(lean)>.1){
   const f=t*3%1;
   Story.oval(c,(slosh<0?1:-1)*(24+19*f),9*f-16*Math.sin(f*Math.PI),2.6,3.4,'#ffb634','#fff5a8')
  }
  c.restore();
  Story.oval(c,Math.sin(t*3)*11-15,-9,2,5,'#fffef2bb')
 }
 function surface(c,w,x,t,line,on,outfit){
  c.save();c.lineCap='round';
  c.beginPath();
  for(let a=-36;a<w*1.2;a+=Gouache.rich?12:24)c.lineTo(a,line(a-210)-10+1.6*Math.sin((x+a)*.056+t*4));
  c.strokeStyle='#c37a35ac';c.lineWidth=7;c.stroke();
  c.strokeStyle='#fff5ba';c.lineWidth=3;c.stroke();
  if(!reduced.matches)for(let j=0;j<(Gouache.rich?18:6);j++){
   const k=(t*.46+j*.618)%1,a=(j*237-x*.91+w*30)%w;
   Story.oval(c,a,line(a-210)+13*Math.sin(j)+12,3+12*k,1.9,'#fff4c791')
  }
  if(on){
   c.globalAlpha=.23;c.translate(206,line(0)+14);c.scale(1,-.38);
   c.drawImage(porcelain[outfit],-42,-26,84,53)
  }
  c.restore()
 }
 return {rich:true,budget,setup,cut,paint,icon,stamp,gag,china,surface}
})();
