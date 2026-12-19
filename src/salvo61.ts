import * as T from 'three'
import {at,flatten,steel,ice,black,bevel} from './atelier'
import {V,box,glow,tube} from './art'
import {canister55} from './treatment55'
import {discharge} from './accelerator38'
import {nova,fireAt,impactAt} from './nova37'
import {bay61} from './berth61'
import {tailPose,caskPose,breakTime,muzzlePivot,berth61 as B,point61} from './flight61'
import {graphics} from './graphics58'
const P=Math.PI,S=T.MathUtils.smoothstep
const v=(x,y,z)=>new V(x,y,z)
const add=(p,x,y,z)=>p.clone().add(v(x,y,z))
const polar=(p,q)=>p.clone().sub(q).normalize()
const smoothViewer=matchMedia('(prefers-reduced-motion: reduce)')

// Trace the first strike against the actual armoured silhouette at the time
// of arrival. The witness is local to the moving part, not a painted-on decal.
function witness(mesh,flight,offset){
 const end=flight(impactAt)
 mesh.position.copy(end.p);mesh.quaternion.copy(end.q)
 mesh.updateWorldMatrix(true,true)
 const pip=point61(end,offset)
 const ray=new T.Raycaster(muzzlePivot,polar(pip,muzzlePivot))
 const hit=ray.intersectObject(mesh,true).find(o=>o.object.isMesh&&!o.object.isSprite)
 if(!hit)throw Error('No contact with the disposal module')
 const point=hit.point.clone(),local=mesh.worldToLocal(point.clone())
 return {local,point,depth:hit.distance}
}

// Heated plating and strips from the marked side blow off the envelope,
// followed by a faster fan of blue plasma and then the secondary flash.
function fracture(scene){
 const root=at(scene,0,0,0)
 const arc=glow(root,0xccffff,0,0,0,1,1,0)
 const cut=glow(root,0x53deff,0,0,0,1,1,0)
 const trail=glow(root,0xff8b1f,0,0,0,1,1,0)
 const A=new T.MeshBasicMaterial({color:0xffcb68,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const ring=box(root,A,0,0,0,1,1,1,new T.TorusGeometry(1,.042,8,56))
 const heat=new T.PointLight(0x6edfff,0,15);root.add(heat)
 heat.position.z=.93
 const spark=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xffffff}),196)
 const metal=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.36,metalness:.59}),57)
 root.add(spark,metal);spark.frustumCulled=metal.frustumCulled=false
 const random=i=>Math.sin(i*89.475+5)*.5+.5
 const parts=Array.from({length:196},(_,i)=>{
  spark.setColorAt(i,new T.Color([0xff7724,0xffdeb8,0x97f5ff,0xffa120,0xe6f7ff][i%5]))
  if(i<metal.count)metal.setColorAt(i,new T.Color([0x5c687e,0xeb7c3c,0xd3d1c8,0x303133,0xffbb4f][i%5]))
  const a=i*2.3999,r=.63+random(i*8)*.61
  const launch=v(r*Math.sin(a),r*Math.cos(a),.163+.866*random(i+81)).normalize()
  return {launch,span:random(i*16)*.83+.18,delay:random(i+150)*.197,size:random(i*15),p:i*3.1}
 })
 const tmp=new T.Object3D(),zAxis=v(0,0,1)
 return (age,pos,normal,ash)=>{
  root.visible=age>=-.034&&age<6.1
  if(!root.visible){heat.intensity=0;return}
  root.position.copy(pos).addScaledVector(normal,.096)
  root.quaternion.setFromUnitVectors(zAxis,normal)
  const energy=S(age,-.034,.05)*(1-S(age,.209,.549))
  cut.scale.set(16*energy,.17+energy*.593,1);cut.material.opacity=energy
  arc.scale.setScalar(1+energy*8.44);arc.material.opacity=energy
  trail.scale.set(8*energy,5*energy,1);trail.material.opacity=.96*S(age,.03,.19)*(1-S(age,.25,.67))
  ring.scale.setScalar(.076+S(age,-.016,.315)*2.821);A.opacity=energy
  heat.intensity=energy*68
  for(let i=0;i<parts.length;i++){
   const {span,delay,launch,size,p}=parts[i],dt=age-delay
   const d=Math.max(dt,0),fade=dt>=0?1-S(d,.14,span+.242):0
   tmp.position.copy(launch).multiplyScalar(.043+d*(14+34*size))
   tmp.quaternion.setFromUnitVectors(zAxis,launch)
   tmp.scale.setScalar(fade*.022);tmp.scale.z=(.16+1.421*size)*fade
   tmp.updateMatrix();spark.setMatrixAt(i,tmp.matrix)
   if(i>=metal.count)continue
   const q=dt>=0?(ash?.4:1)*(.14+.65*size)*(1-S(d,1.42+span,3.68+span*2)):0
   tmp.position.copy(launch).multiplyScalar(.107+d*(1.71+13.42*span))
   tmp.rotation.set(i+3*d,p+d*(3+7*size),d*5+span)
   tmp.scale.set(q*.82,q*.17,q*(1+span))
   tmp.updateMatrix();metal.setMatrixAt(i,tmp.matrix)
  }
  metal.instanceMatrix.needsUpdate=spark.instanceMatrix.needsUpdate=true
 }
}

export function salvo61(kit){
 if(kit.salvo61)return kit.salvo61
 const stage=bay61(kit),{scene,cam,emitter,turret,tail,moor,look,expose}=stage
 const {body,rotor,jaws,focus,ring}=emitter
 const can=at(scene,0,0,0),canister=canister55(can).g
 // Cylinder axis is originally Y. A separate pivot handles the rail orientation.
 canister.rotation.x=P/2
 const apertures=[witness(tail,tailPose,v(1.31,.78,.37)),witness(can,caskPose,v(.54,.02,-.447))]
 const fx=at(scene,0,0,0),bloomRoot=at(fx,0,0,0)
 const bloom=nova(bloomRoot),rupture=fracture(fx)
 const field=at(body,0,0,-3.61),coils=[],aura=[]
 for(let i=0;i<8;i++)coils.push(ring(field,i%3?ice:'#228dff',1,0,.017))
 for(const [c,w,h] of [[0x13aaff,15,15],[0x53eeff,10,10],[0xffffff,4,4],[0x70deff,42,.135],[0x25bfff,23,.469]])aura.push([glow(field,c,0,0,-.74,w,h,0),w,h])
 const flash=new T.PointLight(0x34dcff,0,30);field.add(flash);flash.position.z=-1.2
 const beam=at(fx,0,0,0)
 for(const [r,c,o] of [[.49,0xffffff,1],[.92,0x8affff,.8],[1.67,0x0ccfff,.29],[2.86,0x087eff,.14],[5.25,0x124fff,.046]]){
  const m=new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false})
  tube(beam,m,0,0,-.5,r,1,r).rotation.x=P/2
 }
 const burst=discharge(beam)
 const pressure=at(fx,0,0,0),panels=[]
 for(let i=0;i<3;i++){
  const m=new T.MeshBasicMaterial({color:i===1?0xff824a:0x4acbff,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const wave=box(pressure,m,0,0,0,1,1,1,new T.RingGeometry(.968,1,128))
  panels.push(wave)
 }
 const jets=at(tail,0,0,0)
 for(const sign of [-1,1]){
  for(const s of [-1,1]){
   const unit=at(jets,sign*2.88,1.14*s,-2.816,P)
   for(let i=0;i<7;i++)glow(unit,i<3?0xffffff:0x57dcff,0,0,.171+i*.306,1.63-i*.105,1.63-i*.105,.88-i*.117)
  }
 }
 const cameraShake=()=>graphics.shake&&!smoothViewer.matches
 let report={}
 function clear(){
  fx.visible=can.visible=field.visible=jets.visible=false
  turret.rotation.set(0,P/2,0);body.position.z=0;rotor.rotation.z=0
  jaws.forEach(a=>{a.position.y=a.position.z=0})
  focus(0,0,0)
 }
 clear()
 function render(renderer,t,ash=false){
  const age=t-impactAt,shot=t-fireAt,charge=S(t,ash?7.81:7.37,fireAt)
  const dirTime=ash?1:0
  const surface=apertures[dirTime]
  const path=ash?caskPose:tailPose,pose=path(t)
  const impact=surface.point,truth=point61(pose,surface.local)
  const pulse=(charge+.024*Math.sin(t*23))*(1-S(age,.19,.78)),kick=S(shot,0,.077)*(1-S(shot,.112,.927))
  const unit=polar(impact,muzzlePivot)
  const shift=ash?.172:.277
  const clock=age-shift
  moor(t,ash)
  fx.visible=true
  tail.visible=!ash&&clock<.119
  can.visible=ash&&clock<.112
  if(ash){can.position.copy(pose.p);can.quaternion.copy(pose.q)}
  jets.visible=!ash&&t>4.096&&t<7.832
  if(jets.visible)jets.scale.z=.915+Math.sin(t*53)*.092
  // The trunnion is below the bow. Pivot the L-01 at the fixed bearing,
  // with the rear sleeve inside its armoured socket. One ballistic solution
  // drives the muzzle, the leading edge, the local hit and the ejecta.
  const point=new T.Quaternion().setFromUnitVectors(v(0,0,-1),unit)
  turret.quaternion.setFromAxisAngle(v(0,1,0),P/2).slerp(point,S(t,4.94,10.66)*(1-S(t,19.1,24.45)))
  rotor.rotation.z=.16*t+charge*charge*5.711
  body.position.z=kick*.814
  for(const a of jaws){
   a.position.y=S(t,7,9.34)*.697+.141*kick
   a.position.z=-.54*S(t,9,10.4)+kick*.637
  }
  field.position.z=focus(t,charge,kick)
  field.visible=pulse>.001&&t>=7.19
  flash.intensity=218*pulse*pulse+698*kick
  for(const [o,w,h] of aura){
   o.scale.set(w*(pulse*.63+.71*kick),h*(pulse*.63+.71*kick),1)
   o.material.opacity=Math.min(1,pulse*.78+kick)
  }
  coils.forEach((o,i)=>{
   const f=(t*(.62+charge*.17)+i/8)%1
   o.position.z=-1.32*f+.51;o.scale.setScalar((1.8-.82*pulse)*(1-f));o.visible=f>1-pulse
  })
  const origin=field.getWorldPosition(v(0,0,0)),run=impact.distanceTo(origin)
  // The pulse continues *through* a translating target. Clamping the tip
  // to the first hit would leave it hanging metres behind the tumbling hull.
  const endAt=(time:number)=>{
   const age=time-impactAt
   return age<0?run*(1-(1-flightFraction(time))**1.48):run+(ash?35:26)*age+(ash?16:26)*S(age,.042,.18)
  }
  function flightFraction(time:number){return T.MathUtils.clamp((time-fireAt)/(impactAt-fireAt),0,1)}
  const leading=endAt(t),trailing=endAt(t-.273)
  const width=(ash?.715:1)*(.893+.071*Math.sin(67*t)+.52*kick)
  beam.visible=shot>=0&&age<.341
  if(beam.visible){
   burst(shot)
   beam.position.copy(origin).addScaledVector(unit,trailing)
   beam.quaternion.copy(point);beam.rotateZ(t*3.47)
   beam.scale.set(width,width,Math.max(.001,leading-trailing))
  }
  pressure.visible=shot>=0&&shot<.964
  pressure.position.copy(origin);pressure.quaternion.copy(point)
  panels.forEach((o,i)=>{
   const f=S(shot,.061*i,.74+.073*i)
   o.position.z=-1.4-12*f
   o.scale.setScalar(1+f*(9-i));o.material.opacity=(1-f)*.57
  })
  // Let the first hot contact stay on the turning hull. Once split, all
  // debris keeps the module's translational velocity instead of stopping.
  const star=path(impactAt),inertia=path(impactAt+.02).p.sub(star.p).multiplyScalar(50)
  const debris=impact.clone().addScaledVector(inertia,age)
  const normal=polar(muzzlePivot,impact)
  const streak=truth.clone().lerp(debris,S(age,.03,.219))
  rupture(age,streak,normal,ash)
  const shell=debris.clone().lerp(pose.p,ash?.1:.39)
  bloomRoot.position.copy(shell);bloomRoot.rotation.set(ash?-.9:.247,ash?-.21:1.27,ash?-.29:.47)
  bloomRoot.scale.setScalar(ash?.78:1.12)
  bloom(clock,0)
  const sh=cameraShake()?1:0
  let cut='',roll=.3,skyPitch=-.36,slip=.05
  const shotCam=(id,eye,aim,fov,bank=0)=>{cut=id;look(eye,aim,fov,bank)}
  const mounted=(x,y,z)=>turret.localToWorld(v(x,y,z-8))
  if(t<6.82&&!ash){
   // First frame is the closing shot of clamp34. Hold the near window bank
   // on the left as the aft package separates to the right.
   if(t<1.62){
    const f=S(t,-.19,1.89)
    shotCam('return',v(-52.7+11*f,15-4*f,54.10-5.23*f),v(-3,0,24.7+4.6*f),44-6*f,-.026-.044*f)
   }else if(t<3.92){
    const f=S(t,1.41,4.07)
    shotCam('unlock',v(-11.79-3.25*f,2.31+.963*f,32.463+1.54*f),v(-3,0,34.32+1.89*f),39+6.8*f,-.109+.089*f)
   }else{
    const f=S(t,3.865,6.942)
    shotCam('detach',v(-42.43-10.48*f,12.42+2.48*f,53.12+4*f),v(-3-8*f,0,29.1+10.2*f),48+7.55*f,-.042-.12*f)
   }
  }else if(t<6.82){
   const f=S(t,0,3.42),r=S(t,3.16,6.82)
   if(t<2.921){
    shotCam('ventral',v(67.3-17*f,-46.64+15*f,53.93-23.04*f),v(11.39+14.16*f,-7.71,3.06-3*f),51-15*f,-.079)
   }else{
    shotCam('catapult',v(16.14-3.21*r,-21.75-11.77*r,9.21+5.38*r),v(25.27-4.3*r,-15.87-10.17*r,0),46+13*r,-.137+.196*r)
   }
   roll=-.63;skyPitch=-.12
  }else if(t<8.935){
   const f=S(t,6.51,9.25)
   if(!ash)shotCam('battery',v(-127.6+22*f,-34.96+7*f,81.21-16*f),v(-36-8.66*f,-4.1,17.67-9.81*f),46+.93*f,-.192)
   else shotCam('battery',v(-132.14+17*f,-46.49+7*f,-36.36+1*f),v(-51.61,-12.657,-4),41.8,-.16+.219*f)
   skyPitch=-.18;roll=.31
  }else if(t<11.61){
   const f=S(t,8.81,11.91)
   const s=ash?-1:1
   shotCam('charge',mounted(s*(-9.42+6.421*f),2.942-1.93*f,-9.426-3.67*f),mounted(0,.17,-.018-3.195*f),51-7.2*f,s*(.15-.31*f))
   skyPitch=-.49;roll=.3
  }else if(t<13.71){
   const f=S(t,11.49,13.79)
   if(!ash)shotCam('tumble',add(pose.p,-24.46+5.42*f,5.37-2.4*f,3.58+7.4*f),add(pose.p,0,0,-.95),39+4*f,.079-.191*f)
   else shotCam('tumble',add(pose.p,-10.48-f,-3.29+.7*f,4.4-3*f),add(pose.p,0,.342,0),38+6*f,-.091)
   skyPitch=-.181;roll=-.337
  }else if(t<14.921){
   const f=S(t,13.51,15.11),s=ash?-1:1
   const j=kick*sh
   shotCam('fire',mounted(s*(-13.87-1.55*f)-j*.64,-3.48+.97*f+.23*j*Math.cos(t*99),-.612-2.26*f+j*.66),mounted(0,.13*j*Math.sin(103*t),-8.14-4.177*f),57+6*j,.178*s+.035*j)
   skyPitch=-.21;roll=-.53
  }else if(t>=20.07){
   const f=S(t,19.72,24.91)
   if(ash){
    shotCam('secured',v(-145-26*f,-39.51-6*f,65.4+11*f),v(-21+26*f,-6,3),40-4*f,-.224+.107*f)
    skyPitch=-.197;roll=-.427
   }else{
    // Return to the mooring. Its captured pressure face and the last five
    // lit windows let the eye follow the surviving half across the cut.
    shotCam('retained',v(-25.82-13.14*f,6.309+5.12*f,48.73+1.94*f),v(-3,0,28.58-5.57*f),42+1.45*f,-.083-.027*f)
    skyPitch=-.352;roll=.247
   }
  }else{
   const u=Math.max(0,clock),f=S(t,14.8,16.37),pull=S(u,0,2.41),j=sh*(.094*S(age,0,.075)*(1-S(age,.18,.416))+.444*Math.exp(-u*2.4)*S(u,0,.079))
   const axis=ash?v(.656,.717,-.827):v(.84,.409,.725)
   axis.x+=.142*pull;axis.y+=.241*pull;axis.z+=.53*pull
   const distance=(ash?9.19:19.43)+(ash?2.3:3.48)*f+pull*(ash?23:29)+u*2.64
   const anchor=pose.p.clone().lerp(shell,S(age,.029,.823))
   const eye=anchor.clone().addScaledVector(axis.normalize(),distance)
   const aim=anchor.clone().addScaledVector(normal,(ash?.86:1.424)*(1-pull)).add(v(j*Math.sin(105*t),j*Math.cos(82*t),.106))
   const a=S(t,14.882,15.921)
   if(cameraShake()){eye.y+=j*.32;eye.x+=j*.52}
   shotCam(clock<0?'strike':'burn',eye,aim,(ash?39:36)+pull*11.75+2.8*f-.785*S(u,3.52,6.31),ash?-.244+.165*f:.095-.148*a-.129*pull)
   roll=ash?-.47:.412;slip=ash?-.35:-.245;skyPitch=ash?-.374+pull*.133:-.669+.079*pull
  }
  expose(renderer,t,skyPitch,slip,roll)
  report={time:t,cut,kind:ash?'X-07':'B-03/K-07',forward:stage.forward.position.toArray(),position:pose.p.toArray(),
   locked:true,separated:t>breakTime,local:surface.local.toArray(),contact:impact.toArray(),origin:origin.toArray(),
   axis:unit.toArray(),along:leading,muzzleToTarget:run,lit:beam.visible,breach:age>=0,blast:clock>=0,visible:ash?can.visible:tail.visible}
 }
 return kit.salvo61={render,clear,info:()=>report}
}
