import {fragmentField} from './rupture'
import * as T from 'three'
import {V,group,box,glow,orb,batch} from './art'
const $=id=>document.getElementById(id)
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
export const prologue=39.5,epilogue=12.7
export const cues=[[.42,'orbit'],[5.18,'pod'],[10.16,'breach'],[14.31,'power35'],[17.77,'rise'],[23.91,'hail'],[29.42,'plea'],[36.07,'reply']]
export const finale=[[.05,'release'],[2.89,'bay'],[7.19,'last'],[10.51,'free35']]
export function music(ctx,out){
 let active=[]
 function cut(){
  for(let v of active)v.stop()
  active=[]
 }
 function chord(i,end){
  cut()
  const notes=(end?[[49,73.42,98,146.83],[65.41,98,146.83,196],[73.42,110,164.81,293.66]]:[[36.71,55,110,164.81],[32.7,49,103.83,146.83],[30.87,46.25,65.41,98],[36.71,73.42,110,146.83],[49,73.42,146.83,220],[41.2,82.4,110,220],[49,73.42,146.83,220]])[i]
  let t=ctx.currentTime,d=end||i>2?3.3:4.78
  notes.forEach((f,j)=>{
   for(let detune of [-6,6]){
    let s=ctx.createOscillator(),v=ctx.createGain()
    s.type=j===0?'triangle':'sine';s.frequency.value=f;s.detune.value=detune
    v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.071/(j+1),t+.21+j*.23)
    v.gain.exponentialRampToValueAtTime(.0001,t+d)
    s.connect(v).connect(out);s.start(t);s.stop(t+d);active.push(s)
   }
  })
 }
 return {cut,chord}
}
export function film(scene,ship,intro){
 const view=new T.PerspectiveCamera(46,1,.025,230)
 const rubble=group(scene),drift=fragmentField(rubble,false)
 rubble.visible=false
 function frame(title,line,opacity,fade,progress){
  document.body.classList.add('screening')
  $('slate').textContent=title;$('caption').textContent=line
  $('location').style.opacity=String(opacity)
  $('fade').style.opacity=String(fade)
  $('elapsed').style.width=progress*100+'%'
 }
 function restore(){
  document.body.classList.remove('screening')
  ship.position.set(intro.aspect*1.96,-.22,-10);ship.rotation.set(.25,.49,.19);ship.scale.setScalar(Math.min(1,intro.aspect*.59));rubble.visible=false
 }
 function draw(t,end,cam){
  if(!end&&t>=23.7&&t<35.7){
   const j=t-23.7
   frame('佳佳','CREW   /   09    •    救生舱通讯',smooth(j,0,.71)*(1-smooth(j,10.95,11.79)),Math.max(1-smooth(j,0,.4),smooth(j,11.68,12)),t/prologue)
   return 'jia'
  }
  if(!end&&t>=14.98&&t<23.7){
   const j=t-14.98,r=smooth(j,2.7,7.93),s=smooth(j,4,7.5)
   frame('','',0,Math.max(1-smooth(j,.49,1.34),smooth(j,8.12,8.72)),t/prologue)
   cam.position.set(56-.087*Math.sin(Math.PI*r),.67+.582*r,73.88-.37*r)
   cam.rotation.set(1.386-1.25*r+.026*Math.sin(4.6*j),.64+.408*s,-.18+.137*r+.035*Math.cos(j*2.76),'YXZ')
   cam.fov=73-7*s
   return
  }
  const actual=t
  if(!end&&t>=35.7)t-=18
  const times=end?[0,epilogue]:[0,4.98,9.94,14.98,21.5]
  let i=0
  while(i<times.length-2&&t>=times[i+1])i++
  const x=t-times[i],d=times[i+1]-times[i],u=x/d
  const label=end?(t>=7.1?['老方','NEW EARTH    /    01  •  ABOARD']:t<2.75?['手动脱钩','LIFEBOAT    /    RELEASE']:['脱离确认','09  /  09     •     LIFE SIGNS']): [
   ['新地球号','NEW EARTH    /    UTC + 00'],
   ['对接锁故障','09    /    LIFEBOAT   •   LOCKED'],
   ['信号劫持','REACTOR    /    UNAUTHORIZED'],
   ['老方','CTO   /   CRYO 07    •    ONLINE']][i]
  let veil=Math.max(1-smooth(x,0,i===3?1.15:.42),smooth(x,d-(end?1.03:.34),d))
  if(end)veil=Math.max(veil,Math.exp(-((t-7.1)**2)*73))
  if(!end&&i===3)veil=Math.max(1-smooth(x,0,1.36),.84*Math.exp(-((x-1.51)**2)*32))
  frame(...label,smooth(x,.38,1.08)*(1-smooth(x,d-1.27,d-.4))*(end?1-Math.exp(-((t-2.75)**2)*20):1),Math.max(veil,!end?Math.max(0,1-3*Math.abs(t-17.7)):0),actual/(end?epilogue:prologue))
  cam.fov=55
  if(end){
   cam.position.set(100.84+4*smooth(t,0,7),2.38+1.1*u,14.3-4.6*u)
   const flight=Math.max(0,t-2.63)
   cam.lookAt(118+flight*flight*1.11,3.7+flight,11)
   cam.fov=54-16*smooth(t,2,9)
  }else if(i===0){
   ship.userData.distress(t);drift(t);rubble.visible=true;rubble.rotation.z=t*.037;rubble.position.x=-u*1.4
   ship.position.set(-.71+1.75*u,.32-u*.23,-10);ship.rotation.set(.19+.23*u,.76-.47*u,.085+.063*u);ship.scale.setScalar(1.06)
   view.aspect=intro.aspect;view.updateProjectionMatrix()
   view.position.set(-3.1+2.7*u,1.54-u,3.2-5.9*u)
   view.lookAt(.39,.11,-10);view.rotateZ(.087-u*.08)
   return view
  }else if(i===1){
   cam.position.set(104.05+1.18*u,1.94+2.68*u,5.12+6.4*u)
   cam.lookAt(118,3.46,11);cam.rotateZ(-.08+.064*u)
   cam.fov=49+6*u
  }else if(i===2){
   cam.position.set(54.2+2.9*u,4.08+1.24*u,21.1-1.75*u)
   cam.lookAt(56,4.45,12);cam.rotateZ(.12-.24*u)
   cam.fov=59-8*u
  }else{
   const r=smooth(x,.47,5.85)
   cam.position.set(56,.71+.91*r,73.6)
   cam.rotation.set(.25-.225*r,1.36-.81*r,-.37*(1-r),'YXZ');cam.fov=64+r*6
  }
 }
 return {draw,restore,frame}
}
