// Short effects only. Continuous water, ambience and music use separate buses.
const Feel=(()=>{
 const priority=new Set(['win','finish','shutter','loaded','tap','rimTap','rush']);
 const accents=new Set(['pearl','glug','pip','pop','skim','ringCup','boing']);
 const delays={crunch:.38,gust:.45,splash:.31,skim:.24,rimTap:.12,tap:.06,full:.25};
 function mixer(){
  const until=new Map(),voices=[];
  let turn=0;
  return (event,time,length)=>{
   if(time<(until.get(event)??-1))return null;
   for(let i=voices.length-1;i>=0;i--)if(voices[i]<=time)voices.splice(i,1);
   const essential=priority.has(event);
   if(voices.length>=(essential?9:5))return null;
   until.set(event,time+(delays[event]??.11));
   voices.push(time+length);
   const accent=accents.has(event);
   const pitch=accent?[1,.972,1.036,.987][turn++%4]:1;
   return {pitch,gain:(essential?1:.76)*(accent?2-pitch:1)}
  }
 }
 function camera(q,active,dist,d){
  if(!active||dist>=300){q.stable=0;q.linked=false;return}
  if(q.linked)return;
  q.stable=dist<155?(q.stable||0)+d:0;
  q.linked=q.stable>=.18
 }
 function icons(){
  for(const [id,n] of Object.entries({sound:29,pauseMusic:19,wind:8,cam:2,hand0:27,hand1:27})){
   const b=$(id);
   if(!b.querySelector('i'))b.prepend(Gouache.icon(n))
  }
 }
 // The signal follows distance, so slower players get the same approach to the finish.
 function lastStretch(c,w,h,top,fraction,time){
  if(fraction<.915||fraction>=1)return;
  c.save();
  const amount=Math.min(1,(fraction-.915)*30);
  c.globalAlpha=amount;
  const r=reduced.matches?0:Math.sin(time*5);
  for(const dir of [-1,1]){
   c.save();c.translate(dir<0?0:w,126-top);c.scale(-dir,1);
   c.beginPath();c.moveTo(0,-29);c.lineTo(112,0);c.lineTo(0,29);
   c.fillStyle='#be3036';c.fill();c.strokeStyle='#ffda91';c.lineWidth=4;c.stroke();
   Gouache.stamp(c,2,33,0,49+r*3);c.restore()
  }
  c.restore()
 }
 return {mixer,camera,icons,lastStretch}
})();
