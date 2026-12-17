import * as T from 'three'
import {V} from './art'
import {at,ao} from './atelier'
import {times as m} from './call38'

const S=T.MathUtils.smoothstep
// +Z is the wall with the vending machine. Stay on the window side of the pair.
export function messageScene(group,fang,jia){
 const lights=at(group,8.01,0,0)
 const a=-.724,b=.697
 for(const [x,z] of [[a,-.722],[b,-.56]]){
  ao(lights,x,.004,z,.973,.741)
  ao(lights,x,.006,z,.692,.484)
 }
 function source(color,x,y,z,power,range){
  const light=new T.PointLight(color,power,range)
  light.position.set(x,y,z);lights.add(light)
  return light
 }
 source(0xffdeb2,-1.54,2.53,-1.96,2.08,3.35)
 source(0xb4e5ff,1.64,2.34,-1.83,2.14,3.55)
 source(0x95ecff,.06,2.05,.203,1.61,2.65)
 const link=source(0x62efff,.304,1.389,-1.024,0,1.05)
 function draw(t,cam,mouth){
  lights.visible=true
  fang.pose(t,'idle');jia.pose(t,'idle',mouth)
  fang.root.position.set(8.01+a,.006,-.722)
  jia.root.position.set(8.01+b,.006,-.56)
  const beat=(in0,in1,out0,out1)=>S(t,in0,in1)*(1-S(t,out0,out1))
  const listening=beat(m.safe38-.98,m.safe38+.67,m.rule38+1.36,m.fix38+.24)
  const wrist=beat(.4,1.64,m.safe38+1.3,m.safe38+2.62)
  const gesture=beat(m.fix38+.25,m.fix38+1.19,m.fix38+2.31,m.fix38+3.22)
  const reply=beat(m.leave38+.14,m.leave38+.77,m.leave38+1.84,m.leave38+2.41)
  const home=beat(m.bed38+1.02,m.bed38+2.16,m.leave38-.56,m.leave38+.59)
  const joke=beat(m.leave38+2.68,m.leave38+3.8,m.leave38+5.09,m.leave38+6.3)
  const look=beat(1.3,2.14,m.safe38+1.01,m.safe38+2.44)
  const glance=beat(m.chance38+2.17,m.chance38+3.04,m.label38+.18,m.label38+1.04)
  const admit=beat(m.owner38+1,m.owner38+2,m.drill38,m.drill38+.81)
  const agree=beat(m.rule38+.71,m.rule38+1.11,m.rule38+1.13,m.rule38+1.65)
  const talk=t>m.what36&&t<m.safe38||t>m.bed38&&t<m.leave38
  const other=t<m.what36||t>m.leave38&&t<m.call
  const turn=listening*(1-glance)
  fang.root.rotation.y=2.118
  jia.root.rotation.y=-2.193
  fang.torso.rotation.y=.18*turn+.26*home
  jia.chest.rotation.y=-.124*turn
  fang.torso.rotation.x+=.078*look+.052*joke
  jia.chest.rotation.x+=.063*wrist+.053*reply
  fang.head.rotation.set(.078+.154*look+.064*admit+.104*agree+.19*joke+.036*Math.sin(4.81*t)*Number(talk),
   -.355+.56*turn+.497*home-.24*joke+.034*Math.sin(t*1.804),.034*Math.cos(t)+.111*glance-.102*joke)
  jia.head.rotation.set(-.068+.31*wrist+.085*turn+.114*reply+.044*Math.sin(t*4.99)*Number(other)-.076*joke,
   .411-.486*turn-.215*wrist+.064*Math.sin(t*.98),-.09*glance+.043*Math.sin(t*1.28)+.138*joke)
  // The incoming call is routed to Jia's forearm. Lower it once Xia starts speaking.
  link.intensity=wrist*(.143+.043*Math.sin(17.58*t))
  for(const {s,upper,fore,glove} of jia.limbs){
   if(s!==1)continue
   const reach=wrist+.59*reply
   jia.reach(upper,fore,glove,new V(343-320*reach,-151+424*reach,64+327*reach),
    new V(.94,-1,-.42),-.09-1.29*reach,-1.014*reach,.09+.62*reach)
  }
  for(const {s,upper,fore,glove} of fang.limbs){
   if(s!==-1)continue
   const move=gesture+.64*beat(m.wake37+.25,m.wake37+.87,m.wake37+1.74,m.wake37+2.74)
   fang.reach(upper,fore,glove,new V(-414+155*move,-135+299*move,48+432*move),new V(-.89,-1,-.37),-.08-1.51*move,.31*move,-.13-.6*move)
  }
  if(t>=m.call-.06){
   const watch=S(t,m.call,m.connect+.36)*(1-S(t,m.look,m.look+.93))
   fang.head.rotation.y+=.528*watch
   fang.head.rotation.x+=.122*watch+.17*S(t,m.look,m.look+.96)
   jia.head.rotation.y-=.642*watch
   jia.head.rotation.x+=.152*watch
   jia.head.rotation.z-=.167*S(t,m.look+.08,m.look+.91)
   cam.position.set(8.07,1.56,-3.46)
   cam.lookAt(8.53,1.395,-.585);cam.fov=44
   return
  }
  function shot(x,y,z,tx,ty,tz,fov){
   cam.position.set(8.01+x,y,z);cam.lookAt(8.01+tx,ty,tz);cam.fov=fov
  }
  // Leave the left part of the picture clear for the two attachments.
  if(t<m.safe38)shot(.18-.36*S(t,0,m.safe38),1.46,-3.46+.29*S(t,0,m.safe38),0,1.412,-.43,49)
  else if(t<m.chance38)shot(-.27,1.62,-1.937,.916,1.456,-.57,37)
  else if(t<m.label38)shot(.43,1.698,-2.158,-.43,1.562,-.714,36)
  else if(t<m.owner38)shot(-.065,1.51,-1.82,.98,1.463,-.595,36)
  else if(t<m.drill38)shot(.379,1.623,-2.01,-.451,1.581,-.738,38)
  else if(t<m.fix38)shot(.46-.22*S(t,m.drill38,m.fix38),1.71,-3.22,.433,1.472,-.63,42)
  else if(t<m.wake37)shot(-.214,1.46,-2.978,.013,1.393,-.72,42)
  else if(t<m.leave38)shot(.377,1.647,-1.45,-.698,1.652,-.721,32)
  else if(t<m.leave38+2.69)shot(-.309,1.622,-1.42,.645,1.53,-.573,32)
  else {
   const pull=S(t,m.leave38+2.69,m.leave38+6.91)
   shot(.15-.31*pull,1.487,-2.891-.62*pull,0,1.413,-.571,41+7*pull)
  }
 }
 return {draw,hide:()=>{lights.visible=false}}
}
