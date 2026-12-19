import {returnBoat,passengers} from './return53'
import * as T from 'three'
import {group,box,batch} from './art'
import {locks55} from './newEarth53'
import {bevel,dark,white,amber} from './hull53'

// Same pressure vessel and four-abreast seats as the interactive cutaway.
export function raft(scene,pod){
 // Interior run ~23 m including the aft rack. End caps and the two
 // pressure doors extend outside that run.
 pod.scale.set(1,1,13.42/7.164)
 const signals=[]
 pod.userData.signals=signals
 const dock=group(scene)
 dock.rotation.y=Math.PI/2;dock.position.set(105.35,3.7,8)
 const locks=locks55(dock)
 for(const side of [-1,1]){
  bevel(dock,dark,-3,side*5.53,12.34,28.1,.68,5.77)
  for(let j=0;j<14;j++){
   const x=-16.016+2*j
   bevel(dock,white,x,side*5.32,13.587,1.931,.524,3.19)
   box(dock,amber,x,side*5.012,13.183,1.347,.031,.136)
  }
 }
 const boat=returnBoat(pod,true)
 pod.userData.split61=boat.split
 boat.root.rotation.y=Math.PI/2
 boat.root.scale.x=1/pod.scale.z
 boat.people.userData.crew52=true
 boat.plumes.visible=false
 for(const [i,id] of passengers.entries()){
  const mark=group(boat.root)
  mark.position.set(-8.59+Math.floor((id-1)/4)*2.06+((id-1)%4-1.5)*.281,-.74,-2.984)
  box(mark,'#72f6a4',0,0,0,.216,.058,.052)
  mark.userData.seat=id;signals.push(mark)
 }
 return (t,p)=>{
  pod.visible=p.x>62&&p.z<46
  dock.visible=pod.visible
  if(dock.visible)locks.draw(Math.min(16,t*5))
  boat.plumes.visible=t>1.42
  const near=p.x>83&&p.z<36&&t<4.7
  boat.people.visible=near
  if(pod.visible)boat.draw(t,false,near)
  signals.forEach((l,i)=>l.visible=t>.18*i)
  pod.rotation.y=-.43*T.MathUtils.smoothstep(t,1.6,5)
  pod.rotation.x=.21*T.MathUtils.smoothstep(t,1.44,5)
 }
}
