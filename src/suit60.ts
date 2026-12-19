import {graphics} from './graphics58'

// Navigation tracks the floor under the boots (including ramps and stacked decks).
// Flight is integrated in ship coordinates. A rising ramp shortens the flight.
export function suitMotion(tone,step){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const gravity=18.4
 let y=0,vy=0,since=9,airborne=false,floor=0,absY=0,lastVy=0,peak=0,count=0,evaded=0
 let tag='',tagTime=0,hitTime=0,direction=0,killed=false,angle=0,threat=0,warning=0,low=false,first=true
 const root=document.createElement('div')
 root.id='visor60';root.hidden=true
 root.innerHTML='<div class="edge60"><svg viewBox="0 0 100 100"><path d="M32 10Q50 2 68 10" /><path d="M45 4L50 10L55 4"/></svg></div><div class="cross60"><i></i><i></i><i></i><i></i></div><span></span>'
 document.body.append(root)
 const arc=root.querySelector<HTMLElement>('.edge60')!,cross=root.querySelector<HTMLElement>('.cross60')!,label=root.querySelector('span')!
 function clear(){
  y=vy=lastVy=peak=0;since=9;airborne=false
  warning=threat=tagTime=hitTime=0;root.hidden=true
 }
 function jump(ground=0,rise=.66){
  if(airborne||since<.12)return false
  count++;floor=ground;absY=ground;airborne=true
  vy=Math.sqrt(2*gravity*rise);peak=y=0
  tone(91,.122,211,.036,'triangle');tone(208,.085,456,.017)
  return true
 }
 function tick(dt,ground=0,limit=.82){
  since+=dt;floor=ground
  hitTime-=dt;tagTime-=dt;warning-=dt;threat=0
  if(!airborne)return
  absY+=dt*(vy-.5*gravity*dt)
  vy-=dt*gravity
  if(absY>ground+limit){absY=ground+limit;vy=Math.min(0,vy)}
  y=absY-ground;peak=Math.max(peak,y)
  if(y<=0){
   y=0;airborne=false;since=0;lastVy=Math.min(1.4,Math.abs(vy)/4.9);vy=0
   if(peak>.1){step();tone(95,.18,32,.078*lastVy);tone(310,.06,105,.02,'triangle')}
  }
 }
 function note(s){tag=s;tagTime=.78}
 function dodge(b){
  // Jump over a low sweep, not an armoured ram or a projectile at chest height.
  if(!airborne||y<.31||b.kind==='ram'||b.kind==='carrier'||b.size>1.04)return false
  evaded++;first=false;note('闪避');tone(410,.12,790,.046,'triangle');return true
 }
 function strike(fatal=false,air=false,victim=null){
  if(air&&victim&&victim.size<=1.04&&victim.kind!=='carrier'){
   victim.wind=0;victim.cd=Math.max(victim.cd,.85)
  }
  killed=fatal;hitTime=fatal?.235:.13
  if(air)note('跃击')
 }
 function track(x,z,yaw,p,wind,damaged=false,canEvade=false){
  const dx=p.x-x,dz=p.z-z
  const bearing=Math.atan2(dx,-dz)+yaw
  if(damaged){
   warning=.42;direction=bearing;return
  }
  if(wind>0&&warning<=0){
   const power=.24+.75*(1-Math.min(.76,wind)/.76)
   if(power>threat){angle=bearing;threat=power;low=canEvade}
  }
 }
 function draw(show){
  root.hidden=!show||!(tagTime>0||hitTime>0||warning>0||threat>0)
  if(root.hidden)return
  const hurt=warning>0
  arc.hidden=!hurt&&!threat
  if(!arc.hidden){
   arc.classList.toggle('hurt60',hurt)
   arc.style.opacity=String(hurt?Math.min(1,warning*5):threat)
   arc.style.transform='rotate('+(hurt?direction:angle)+'rad)'
  }
  cross.hidden=hitTime<=0
  if(!cross.hidden){
   cross.classList.toggle('kill60',killed)
   cross.style.opacity=String(Math.min(1,hitTime*12))
   cross.style.transform='rotate(45deg) scale('+(1+Math.max(0,hitTime-.08)*2.1)+')'
  }
  const suggest=first&&low&&!airborne&&threat>.41&&warning<=0&&tagTime<=0
  label.hidden=tagTime<=0&&!suggest
  if(!label.hidden){
   label.textContent=suggest?'空格　跃起闪避':tag
   label.classList.toggle('dodge60',suggest)
   label.style.opacity=suggest?'1':String(Math.min(1,tagTime*4))
  }
 }
 function compression(){
  return since<.27&&graphics.shake&&!reduced.matches?Math.sin(since/.27*Math.PI)*Math.exp(-since*9)*lastVy:0
 }
 return {jump,tick,clear,dodge,track,draw,strike,
  get airborne(){return airborne},get height(){return y},get offset(){return y-.178*compression()},
  get kick(){return -.008*vy+.06*compression()},get grounded(){return !airborne&&since>.1},
  text:()=>({airborne,height:y,velocity:vy,floor,jumps:count,evaded})}
}
