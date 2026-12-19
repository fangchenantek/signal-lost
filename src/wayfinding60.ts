import {Vector3} from 'three'
import {targets} from './layout'
import {actions} from './station22'

// A control is reachable at arm's length from its approach point. Use the
// actual panel coordinates, and retain the original reach for older saves.
export function inReach(p,id){
 const [x,z,y]=targets[id]
 if(Math.abs(p.y-y)>=.6)return false
 const a=actions[id]
 return Math.hypot(p.x-x,p.z-z+1.1)<2.75 || !!a&&Math.hypot(p.x-a.x,p.z-a.z)<3.17
}
export function objective60(nav,feedback){
 const hud=document.getElementById('hud')
 const mark=document.createElement('div')
 mark.id='target60';mark.hidden=true
 mark.innerHTML='<div><kbd></kbd><span></span></div><i></i><b></b>'
 const kbd=mark.querySelector('kbd'),text=mark.querySelector('span')
 hud.append(mark)
 const p=new Vector3()
 let last='',ready='',latch=0
 function reset(){
  ready=last='';mark.hidden=true;latch=0
  hud.classList.remove('point60','first60')
 }
 // Keep the red dot clear of the control while the weapon is at rest.
 function relax(dt,near,calm){
  latch+=((calm&&near?1:0)-latch)*(1-Math.exp(-dt*9))
  return latch
 }
 function show(cam,feet,selected,near,q,scan,t,visible){
  hud.classList.toggle('first60',visible&&!q.awake)
  const id=near||selected
  const a=actions[id]
  let dot=false
  if(visible&&a&&(!near||near===selected||!q[near])){
   const [x,z,y]=targets[id],dist=Math.hypot(feet.x-x,feet.z-z)
   if(dist<7.3&&Math.abs(feet.y-y)<.75&&(near||nav.line(feet,p.set(x,y,z)))){
    cam.updateMatrixWorld()
    p.set(a.x,a.y+a.h*.57+.069,a.z+.04).project(cam)
    dot=p.z>-1&&p.z<1&&Math.abs(p.x)<.75&&p.y<.5&&p.y>-.38
   }
  }
  const pinned=!!(near&&dot)
  const go=dot&&!near&&!q.awake&&t>1.3&&Math.abs(p.x)<.32
  const need=near==='sample'&&!scan
  mark.hidden=!dot
  hud.classList.toggle('point60',pinned)
  if(dot){
   const key=pinned?(need?'Q':'E'):go?'W':''
   const word=pinned?(need?'扫描样本阵列':id==='sample'?'接入并提取脉搏':targets[id][3]):go?'走近舱锁':''
   if(last!==id+key){
    kbd.textContent=key;text.textContent=word
    mark.className=pinned?'reach60':go?'approach60':''
    last=id+key
   }
   const px=Math.round((p.x*.5+.5)*innerWidth),py=Math.round((.5-p.y*.5)*innerHeight)
   mark.style.transform='translate3d('+px+'px,'+py+'px,0)'
  }else last=''
  if(pinned&&ready!==near)feedback(641,.108,1048,.024,'triangle')
  ready=pinned?near:''
 }
 return {relax,show,reset}
}

export function deckHint(route,feet,target){
 if(Math.abs(target[2]-feet.y)<.6)return ''
 const rising=target[2]>feet.y
 let last=feet,distance=0
 for(const [x,z,y] of route){
  if(Math.abs(y-feet.y)>.28)break
  distance+=Math.hypot(last.x-x,last.z-z)
  last={x,z}
 }
 const action=rising?'上坡至 02 层':'下坡至 01 层'
 return (distance>2?Math.ceil(distance)+' m   ·   ':'')+action
}

// Short, open compartments have no floor map. Point at the next walkable
// station on demand, or after the player stops closing the distance. Never
// steer the camera. An explicit request to hide lasts for the whole leg.
export function bearing60(parent:HTMLElement,tone:Function){
 const icon=document.createElement('div')
 icon.className='bearing60';icon.hidden=true
 icon.innerHTML='<i></i><b></b>'
 parent.append(icon)
 const label=icon.querySelector('b')!,point=new Vector3()
 let shortest=Infinity,progress=0,preference=0,on=false
 function hide(){icon.hidden=true}
 function reset(){hide();shortest=Infinity;progress=0;preference=0;on=false}
 function toggle(){
  on=!on;preference=on?1:-1
  tone(on?418:676,.14,on?811:357,.036,'triangle')
 }
 function draw(cam,x:number,z:number,time:number,tx:number,tz:number,reach:boolean,visualX=tx,visualZ=tz){
  const d=Math.hypot(x-tx,z-tz)
  if(d<shortest-.45||reach){
   shortest=d;progress=time
  }
  if(!preference&&time-progress>7.5)on=true
  icon.hidden=!on
  if(on){
   cam.updateMatrixWorld()
   point.set(visualX,9.39,visualZ).project(cam)
   let a=point.x,b=-point.y
   const out=!Number.isFinite(a+b)||point.z>=1||point.z<=-1||Math.abs(a)>.77||b<-.45||b>.365
   if(out){
    const angle=Math.atan2(visualX-x,z-visualZ)+cam.rotation.y
    const behind=Math.cos(angle)<.015
    const theta=behind?(Math.sin(angle)<0?Math.PI-.243:.243):Math.atan2(b,a)
    a=.77*Math.cos(theta);b=.376*Math.sin(theta)
    icon.style.setProperty('--turn60',theta+'rad')
   }
   icon.style.transform='translate3d('+Math.round((1+a)*innerWidth*.5)+'px,'+Math.round((1+b)*innerHeight*.5)+'px,0)'
   icon.classList.toggle('side60',out)
   icon.classList.toggle('near60',reach)
   const s=reach?'E':Math.max(1,Math.round(d))+' m'
   if(s!==label.textContent)label.textContent=s
  }
  return on?'　 ·　 V　关闭领航':'　 ·　 V　领航'
 }
 return {toggle,draw,hide,reset}
}
