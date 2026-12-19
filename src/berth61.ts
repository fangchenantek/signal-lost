import {latches61,latch61} from './coupler61'
import {iris61} from './iris61'
import * as T from 'three'
import {reflections} from './materials'
import {sky,glow,V,box,tube,orb} from './art'
import {at,bevel,black,steel,pipe,flatten,print} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
import {lathe,ring as torus,link,copper,coal,silver,white,cold,hot,amber,dark,rubber,lifeboat} from './hull53'
import {locks55} from './newEarth53'
import {airlock} from './airlock35'
import {well} from './ejection56'
import {emitter55} from './lance37'
import {approachPose,tailPose,berth61 as B,muzzlePivot} from './flight61'
const S=T.MathUtils.smoothstep,P=Math.PI

// The four empty rail sockets remain visible behind the deployed, reinforced
// rescue tunnel. All load-bearing legs disappear into the actual pressure wall.
function gantry(dock){
 const f=at(dock,0,0,0)
 for(const [z,r,h,m] of [[5.87,3.91,1.87,dark],[4.32,3.14,2.66,coal],[2.35,2.6,2.41,silver],[1.48,2.44,1.78,rubber]]){
  const mesh=box(f,m,0,0,z,1,1,1,new T.CylinderGeometry(r,r,h,48,1,true));mesh.rotation.x=P/2
 }
 for(let i=0;i<18;i++){
  const spoke=at(f,0,0,0);spoke.rotation.z=i*P/9
  bevel(spoke,i%3?dark:white,0,3.13,3.94,.87,1.21,4.56,.128)
  bevel(spoke,silver,0,3.21,1.93,.73,.654,1.23,.084)
  box(spoke,i%3?amber:cold,0,3.56,2.07,.394,.033,.66)
 }
 for(const s of [-1,1])for(const k of [-1,1]){
  bevel(f,coal,4.03*k,2.5*s,4.03,2.73,2.57,5.5,.31)
  link(f,dark,[k*6.62,3.21*s,6.72],[k*2.14,s*1.34,.29],.546)
  link(f,copper,[k*6.64,3.26*s,6.55],[k*2.48,s*1.2,.48],.246)
  link(f,silver,[k*6.71,3.18*s,5.71],[k*2.32,s*1.19,.67],.113)
  bevel(f,silver,k*5.65,s*2.9,5.5,3.74,.974,1.66,.18)
 }
 for(const s of [-1,1]){
  const unit=at(f,4.09*s,0,2.83,-s*P/2)
  bevel(unit,coal,0,0,0,4.63,2.79,.81,.166)
  bevel(unit,white,0,0,-.42,4.48,2.53,.324,.126)
  print(unit,'E9    /    DOCK   09',0,.436,-.594,3.74,.662,'#152932','#e7e6e1',P)
  for(let j=-5;j<=5;j++)box(unit,coal,j*.31,-.514,-.6,.157,.742,.04).rotation.z=.31
  const pad=at(f,0,3.99*s,-.07,P)
  bevel(pad,coal,0,0,0,5.68,.874,.339,.09)
  print(pad,'STARBOARD     /     09',0,0,.178,4.72,.568,'#9dffef','#071922')
  for(const j of [-1,1])box(pad,cold,j*2.61,0,.187,.23,.5,.03)
 }
 flatten(f)
}

// Each side has its own sealed bulkhead. Only the projecting dogs retract.
// K-07 is a relief pod carried in the aft B-03 service section.
function splitRing(forward,stern){
 const dogs=[],valves=[],lamps=[]
 for(const s of [-1,1]){
  const f=at(s<0?forward:stern,B.hinge+s*.29,0,0)
  lathe(f,dark,0,0,0,2.966,.497)
  lathe(f,coal,-s*.208,0,0,2.669,.118)
  for(const [r,m,b] of [[.813,silver,.116],[1.231,rubber,.124],[2.26,silver,.18],[2.72,copper,.096],[2.93,silver,.096]])torus(f,m,-s*.242,0,0,r,b)
  for(let j=0;j<24;j++){
   const u=at(f,0,0,0);u.rotation.x=j*P/12
   bevel(u,j%3?silver:white,-s*.291,1.77,0,.162,.947,.277,.06)
   bevel(u,j%3?steel:cold,-s*.394,1.928,0,.044,.32,.127)
   lathe(u,rubber,-s*.234,2.53,0,.124,.205)
  }
  iris61(f,-s*.313,0,0,.59,'',-s*P/2,true)
  flatten(f)
 }
 for(let i=0;i<latches61;i++){
  const {bearing:a,shoe,lamp}=latch61(forward,i,true)
  dogs.push(shoe);lamps.push(lamp)
  const leak=at(a,.64,2.807,0);valves.push(leak)
  for(let j=0;j<8;j++){
   const w=glow(leak,j<3?0x6adfff:0xcbeefe,.427*j,.52*j,.23*Math.sin(i+j),.832+j*.32,1.04+.45*j,.48)
   w.renderOrder=4
  }
 }
 return t=>{
  const open=S(t,1.21,2.89)
  dogs.forEach((v,i)=>{
   const k=S(t,1.21+.126*(i%4),2.49+.125*(i%4))
   v.position.x=-.977*k;v.position.y=3.003+.41*Math.sin(k*P/2)
   lamps[i].color.setHex(k>.94?0x74fbff:0xff9826)
   const age=t-3.01-.044*(i%4),leak=valves[i]
   leak.visible=age>=0&&age<1.224
   if(leak.visible){
    leak.scale.setScalar(.092+.77*age)
    leak.children.forEach((o,n)=>o.material.opacity=(1-S(age,.02,1.224))*(.72-.068*n))
   }
  })
  return open
 }
}

function armature(scene,pod){
 const hatch=airlock(scene)
 const ring=at(pod,-13.44,0,0,-P/2)
 iris61(ring,0,0,.181,.831,'',0,true)
 const ports=[]
 for(let j=0;j<3;j++)box(ring,j===1?black:alloy,0,0,.085*j,1,1,1,new T.TorusGeometry(1.11-.024*j,.076,8,64))
 for(let j=0;j<24;j++){
  const a=at(ring,0,0,0);a.rotation.z=j*P/12
  bevel(a,enamel,0,1.096,.12,.174,.202,.277,.021)
  box(a,j%3?alloy:'#a1ffff',0,1.09,.267,.126,.063,.015)
  if(j%12===6)ports.push(glow(a,0x40ceff,0,1.081,.279,1.41,1.38,.89))
 }
 const collar=at(scene,0,0,0)
 for(let i=0;i<5;i++){
  box(collar,[black,enamel,steel,black,alloy][i],0,0,-.102-.211*i,1,1,1,new T.TorusGeometry(1.44+i*.011,.174,9,56))
 }
 for(let j=0;j<28;j++){
  const f=at(collar,0,0,0);f.rotation.z=P*j/14
  bevel(f,ceramic,0,1.61,-.46,.328,.289,.866,.043)
  box(f,j%7?black:'#ff8237',0,1.763,-.378,.226,.048,.303)
 }
 flatten(collar)
 const arms=[]
 for(let j=0;j<4;j++){
  const a=at(scene,0,0,0);a.rotation.z=P/4+P/2*j
  const beam=at(a,0,0,0)
  for(let s of [-1,1]){
   tube(beam,steel,s*.108,0,0,.082,2.21,.082).rotation.x=P/2
   for(let q=0;q<6;q++)tube(beam,black,s*.108,0,.17+q*.074,.113,.038,.113).rotation.x=P/2
   pipe(beam,black,[[.091*s,.09,1.1],[.207*s,.09,.33],[.247*s,.09,-.41],[.124*s,0,-.923]],.023)
  }
  bevel(beam,ceramic,0,0,-.81,.322,.245,.729,.042)
  bevel(beam,enamel,0,-.164,-1.061,.295,.285,.176)
  box(beam,'#ff9132',0,-.04,-.427,.259,.063,.077)
  for(let k=0;k<5;k++)box(beam,k%2?black:'#ff8521',0,-.205,-.968,.232,.028,.008).position.y+=k*.036
  tube(a,steel,0,1.281,-1.416,.152,2.105,.152).rotation.x=P/2
  tube(a,black,0,1.319,-1.087,.217,.773,.217).rotation.x=P/2
  flatten(beam);arms.push(beam)
 }

 return {hatch,advance(clamp,u,t){
  hatch.extend(clamp?u:0)
  const lock=clamp?S(u,.84,2.57):0
  arms.forEach(a=>{a.position.set(0,1.54-.155*lock,-1.006-1.989*(clamp?S(u,.014,1.675):0))})
  ports.forEach(p=>p.material.opacity=.61+.38*Math.cos(t*6))
 }}
}

// All close-ups, the pullback, the airlock and the return to this exact shot
// after the evacuation share one scene and the same docking transform.
export function bay61(kit){
 if(kit.bay61)return kit.bay61
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(46,1,.03,850),stars=sky(scene)
 stars.scale.setScalar(3.7);reflections(scene);scene.environmentIntensity=.47
 const sun=new T.DirectionalLight(0xffe1bd,3.27),rim=new T.DirectionalLight(0x75baff,2.44)
 sun.position.set(-5,7,3);rim.position.set(4,-.38,-5)
 scene.add(sun,rim,new T.HemisphereLight(0xc3edff,0x383848,.88))
 const hull=kit.ship.userData.hull55()
 scene.add(hull)
 const old=locks55(scene)
 old.draw(14)
 const dock=at(scene,B.x,0,B.z,P)
 gantry(dock)
 const {forward,stern}=kit.capsule.userData.split61()
 const tail=at(scene,0,0,0)
 scene.add(forward);tail.add(stern);stern.position.x=-B.centre
 // Visible line of windows belongs to the evacuated, retained section.
 const dogs=splitRing(forward,stern),capture=armature(dock,forward)
 const vent=at(scene,B.well,-8.51,0);vent.rotation.x=P/2
 const bay=well(vent);bay.g.position.set(0,0,0);bay.draw(0)
 const turret=at(scene,...muzzlePivot.toArray(),P/2)
 const emitter=emitter55(at(turret,0,0,-8))
 const neutral=approachPose()
 let report={}
 const v=(x,y,z)=>new V(x,y,z)
 function look(pos,to,fov,roll=0){
  cam.aspect=innerWidth/innerHeight
  cam.fov=2*Math.atan(Math.tan(fov*P/360)*Math.max(1,1.54/cam.aspect))*180/P
  cam.position.copy(pos);cam.up.set(0,1,0);cam.lookAt(to);cam.rotateZ(roll)
  cam.updateProjectionMatrix()
 }
 function expose(r,t,tilt=-.22,turn=.04,roll=.23){
  stars.position.copy(cam.position)
  stars.quaternion.copy(cam.quaternion);stars.rotateX(tilt);stars.rotateY(turn);stars.rotateZ(roll)
  stars.material.uniforms.orbitTime.value=.11*t
  r.render(scene,cam)
 }
 function unite(pos){
  forward.position.copy(pos.center);forward.quaternion.copy(pos.q)
  tail.position.copy(pos.aft);tail.quaternion.copy(pos.q)
 }
 function moor(t,after){
  unite(neutral);capture.advance(true,9.45,t)
  tail.visible=!after
  dogs(after?20:t)
  bay.draw(after?t:0)
  if(!after){
   const free=tailPose(t)
   tail.position.copy(free.p);tail.quaternion.copy(free.q)
  }
 }
 function meet(r,m,t,act,u){
  if(act==='seal34'){capture.hatch.inside(r,u);return}
  const clamp=act==='clamp34',move=clamp?1-S(u,0,.97):1
  const range=clamp?B.throat+(m.range-B.throat)*move:m.range
  const pos=approachPose(range,m.dx*move,m.dy*move,.736*S(range,6,34)*move,.12*Math.sin(t*.66)*move*S(range,4,13))
  if(kit.salvo61)kit.salvo61.clear()
  unite(pos)
  tail.visible=true;bay.draw(0);dogs(0);capture.advance(clamp,u,t)
  if(!clamp||u<2.80){
   look(v(B.x,0,B.z),v(B.x,0,100),46)
   // The flight reticle is calibrated to this vertical field of view.
   cam.fov=46;cam.updateProjectionMatrix()
  }else if(u<5.46){
   const f=S(u,2.7,5.61)
   look(v(-11.47+2.33*f,2.06-.63*f,18.71+1.44*f),v(-3,.06,17.03+.52*f),50-6*f,-.063)
  }else if(u<7.44){
   const f=S(u,5.35,7.66)
   look(v(-6.72-.58*f,1.056+.474*f,17.26+.69*f),v(-4.16,.24,18.91),43,-.052)
  }else{
   const f=S(u,7.28,9.84)
   look(v(-38.4-15.6*f,10.2+5.5*f,45.76+8.68*f),v(-3,0,24.62),44,-.065+.044*f)
  }
  expose(r,t,-.365,.041,.38)
  report={mode:act,position:pos.center.toArray(),collar:pos.face.toArray(),aft:pos.aft.toArray(),
   projected:pos.face.clone().project(cam).toArray(),connected:clamp&&u>=7.9}
 }
 // Set the cameras and meshes before compileAsync, including the empty
 // rack. A scene selection can load the pressure lock or the gun directly.
 unite(neutral);dogs(0);capture.advance(false,0,0)
 look(v(-30,8,38),v(-3,0,20),44)
 return kit.bay61={scene,cam,stars,dock,forward,stern,tail,vent,bay,emitter,turret,meet,moor,look,expose,info:()=>report,prepare:r=>r.compileAsync(scene,cam)}
}
