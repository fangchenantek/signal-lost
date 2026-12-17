import {V} from './art'
// Commit to the player's last position once the eyes flare. Strafing can avoid the leap.
export function pursue(b,delta,distance,dt,bugs,confine,tone,nav){
 const a=b.g.position
 b.cd-=dt;b.flash-=dt
 if(!b.wind&&b.cd<=0&&distance<b.size*1.55+.72){
  b.wind=.76;b.lock=delta.clone().normalize()
  tone(216,.36,760,.055,'triangle')
 }
 let crouch=0,jump=0,contact=false
 if(b.wind>0){
  let prev=b.wind;b.wind=Math.max(0,b.wind-dt)
  crouch=Math.sin(Math.min(1,(.76-b.wind)/.57)*Math.PI*.73)
  if(b.wind<.25){
   jump=Math.sin(b.wind/.25*Math.PI)
   a.addScaledVector(b.lock,dt*3.3)
   if(prev>=.12&&b.wind<.12){
    contact=distance<1.68*b.size+.28&&delta.normalize().dot(b.lock)>.45
   }
  }
  if(!b.wind)b.cd=.85
 }else{
  b.g.rotation.y=Math.atan2(delta.x,delta.z)
  if(distance>b.size*1.26){
   let step=dt*(b.kind==='dart'?3.77:b.kind==='ram'?1.81:b.size>1?1.45:1.96)*b.pace
   a.addScaledVector(delta.normalize(),step)
   b.phase=(b.phase||0)+step*6/b.size
  }
  for(let other of bugs)if(b!==other){
   let away=a.clone().sub(other.g.position)
   if(away.length()<(b.size+other.size)*.85)a.addScaledVector(away.normalize(),dt*1.84)
  }
 }
 confine(a)
 let u=b.phase||0
 b.eyes.material.opacity=.75+2*crouch
 b.sack.scale.setScalar(1+.06*Math.sin(u+performance.now()*.004)+.26*Math.min(1,b.spitWind*2))
 b.shell.rotation.y=.063*Math.sin(u)
 b.shell.scale.y=1+.027*Math.sin(performance.now()*.003+a.x)
 b.shell.position.y=.04*Math.sin(2*u)-.17*crouch+.55*jump
 b.shell.position.z=.32*jump-.12*crouch
 b.shell.rotation.x=b.flash>0?-.24:-jump*.4+Math.sin(u)*.068
 const cy=Math.cos(b.g.rotation.y),sy=Math.sin(b.g.rotation.y)
 for(let joint of b.legs){
  const {leg,shin,s,j}=joint
  let phi=u+j*Math.PI+s*1.57,raise=Math.max(0,Math.sin(phi))
  leg.position.y=.68+.46*jump-.11*crouch
  // Pin the support foot in world space, solve the two segments in its radial plane.
  const r=(j-1)*.69,sz=b.size
  let x=s*(.26+1.08*Math.cos(r)),z=leg.position.z-1.08*Math.sin(r)+.25*Math.cos(phi)
  if(raise>.001||jump||!joint.pin||joint.pin.distanceTo(a)>2.26*sz){
   const pin=new V(a.x+sz*(x*cy+z*sy),a.y,a.z+sz*(z*cy-x*sy))
   const cell=nav.locate(pin.x,pin.z,a.y)
   if(cell>=0)pin.y=nav.height[cell]
   joint.pin=pin
  }
  const pin=joint.pin,dx=(pin.x-a.x)/sz,dz=(pin.z-a.z)/sz
  x=dx*cy-dz*sy-leg.position.x;z=dx*sy+dz*cy-leg.position.z
  const h=leg.position.y-(pin.y-a.y)/sz-.18*raise-.41*jump
  const reach=Math.hypot(x,z),d=Math.min(2.06,Math.max(.41,Math.hypot(reach,h)))
  const angle=(l,m)=>Math.acos(Math.max(-1,Math.min(1,(l*l+d*d-m*m)/(2*l*d))))
  const alpha=angle(.868,1.21),beta=angle(1.21,.868)
  leg.rotation.order='YXZ';leg.rotation.y=Math.atan2(-z*s,x*s)
  leg.rotation.z=s*(alpha-Math.atan2(h,reach)-.572)
  shin.rotation.x=0;shin.rotation.z=s*(1.84-alpha-beta)
 }
 return contact
}
