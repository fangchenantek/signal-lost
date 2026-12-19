import * as T from 'three'
import {within,bridges} from './layout'
import {V,texture,glow,group,box} from './art'

// One short-lived arc per pulse, with a white centre and additive blue falloff.
export function impacts(scene){
 const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
 const beam=group(scene)
 const layers=[[.016,0xeaffff,1],[.037,0x26eaff,.65],[.063,0x008cff,.32],[.104,0x026eff,.105]].map(([r,c,k])=>{
  const m=new T.MeshBasicMaterial({...add,color:c})
  const o=box(beam,m,0,0,0,1,1,1,new T.CylinderGeometry(r*.58,r,1,12))
  o.rotation.x=Math.PI/2
  return {m,o,k}
 })
 const ring=new T.Mesh(new T.RingGeometry(.9,1,40),new T.MeshBasicMaterial({...add,color:0x81eaff,side:T.DoubleSide}))
 beam.add(ring)
 const flares=[glow(beam,0x30eaff,0,0,0,1.26),glow(beam,0x77faff,0,0,0,2.42,.106),glow(beam,0xffefae,0,0,0,.44)]
 const contact=new T.PointLight(0x7feeff,0,3.5);scene.add(contact)
 const spark=glow(scene,0x8dfaff,0,0,0,1.67)
 let remaining=0,length=0,fluid=false
 function arc(from,to,live,solid=false){
  layers.forEach(({m,o},i)=>{m.color.set((solid?[0xfff3d8,0xffaa41,0xff6619,0xf26211]:[0xeaffff,0x26eaff,0x008cff,0x026eff])[i]);o.scale.x=o.scale.z=solid?.21:1})
  ring.visible=!solid;flares.forEach(f=>f.visible=!solid)
  length=from.distanceTo(to)
  beam.position.copy(from);beam.lookAt(to);beam.visible=true
  for(const {o} of layers){o.position.z=length/2;o.scale.y=length}
  fluid=live
  spark.position.copy(to).lerp(from,.025);contact.position.copy(spark.position)
  contact.color.set(live?0xadff35:solid?0xff8b21:0x53cfff)
  spark.material.color.copy(contact.color)
  remaining=solid?.047:.119
  animate(0)
 }
 function animate(dt){
  remaining=Math.max(0,remaining-dt)
  const a=remaining/.119
  spark.visible=beam.visible=a>0
  contact.intensity=a*a*(fluid?3.1:8)
  if(!a)return
  for(let {m,k} of layers)m.opacity=k*Math.min(1,a*1.56)
  ring.position.z=Math.min(length*.72,.34+(1-a)*1.66)
  ring.scale.setScalar(.057+.22*(1-a));ring.material.opacity=a*.47
  for(let f of flares)f.material.opacity=a*a*1.9
  spark.material.opacity=a*(fluid?.4:1.46)
 }
 // The two decal layers follow the struck triangle even when a shutter moves.
 const scorch=texture(256,256,c=>{
  c.translate(128,128)
  const grad=c.createRadialGradient(0,0,1,0,0,118)
  ;['#030103','#0a0709','#171014','#50423f','#110c0dcc','#08030900'].forEach((v,i)=>grad.addColorStop([0,.23,.31,.35,.47,1][i],v))
  c.fillStyle=grad;c.fillRect(-128,-128,256,256)
  for(let j=0;j<165;j++){
   const a=j*2.4;c.rotate(a);c.fillStyle=j%6?'#15090a87':'#f0c38b9a'
   c.fillRect(31+16*Math.random(),0,Math.random()**3*55,Math.random()*4)
  }
 })
 const marks=Array.from({length:80},()=>{
  const root=new T.Group(),hole=box(root,new T.MeshBasicMaterial({map:scorch,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),0,0,0,1,1,1,new T.PlaneGeometry())
  const core=box(root,new T.MeshBasicMaterial({...add}),0,0,.004,1,1,1,new T.CircleGeometry(.16,22))
  const aura=glow(root,0xff6b0d,0,0,.022,1.37)
  root.visible=false;return {root,core,aura,age:9}
 })
 let markId=0
 function scar(h,solid){
  if(!h.face)return
  const a=marks[markId++%marks.length],o=a.root
  o.removeFromParent();o.matrixAutoUpdate=true
  const normal=h.face.normal.clone().applyNormalMatrix(new T.Matrix3().getNormalMatrix(h.object.matrixWorld))
  o.position.copy(h.point).addScaledVector(normal,.005)
  o.quaternion.setFromUnitVectors(new V(0,0,1),normal);o.rotateZ(Math.random()*6.28);o.scale.setScalar(solid?.24:.45)
  o.updateMatrix();o.matrix.premultiply(h.object.matrixWorld.clone().invert());o.matrixAutoUpdate=false
  h.object.add(o);o.visible=true;a.age=solid?2.05:0
  cool(a,0)
 }
 function cool(a,dt){
  a.age+=dt
  const v=Math.max(0,1-a.age/2.65)
  a.aura.visible=a.core.visible=v>0
  a.core.material.color.setRGB(3*v,2.1*v**4,3.6*v**10)
  a.aura.material.color.setRGB(1,.16+.36*v**4,.047+v**8)
  a.aura.material.opacity=v*v*2.4
 }
 const count=440,dummy=new T.Object3D(),end=new V()
 const drop=new T.SphereGeometry(.5,9,9),vertex=drop.attributes.position
 for(let j=0;j<vertex.count;j++){
  const z=vertex.getZ(j),w=.83+.92*z
  vertex.setXYZ(j,vertex.getX(j)*w+.28*z*z,vertex.getY(j)*w,z)
 }
 const cloud=new T.InstancedMesh(drop,new T.MeshBasicMaterial(),count)
 // Allocate instanceColor before the first hit, so splashes use the precompiled variant.
 cloud.setColorAt(0,new T.Color(0xffffff))
 cloud.frustumCulled=false;scene.add(cloud)
 const parts=Array.from({length:count},()=>({p:new V(),v:new V(),life:0,r:0,organic:false}))
 const splatter=texture(256,256,c=>{
  for(let i=0;i<250;i++){
   let a=Math.random()*6.28,d=114*Math.random()**1.5,b=.8+Math.random()**3*(1-d/126)*13
   c.fillStyle=i%3?'#67931ce0':'#b4df3fcc'
   c.beginPath();c.ellipse(128+Math.cos(a)*d,128+Math.sin(a)*d,b,b*.53,a,0,7);c.fill()
  }
 })
 const pools=Array.from({length:32},()=>{
  const o=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:splatter,transparent:true,depthWrite:false}))
  scene.add(o);o.visible=false;o.rotation.x=-Math.PI/2;return o
 })
 const spray=texture(512,512,c=>{
  c.translate(256,256)
  for(let j=0;j<26;j++){
   c.rotate(2.39+Math.random()*.24)
   const len=49+Math.random()**2*187,w=2+12*Math.random()
   c.beginPath();c.moveTo(0,-w)
   c.bezierCurveTo(len*.66,-w*.21,len*.55,-w*1.6,len,-w*2)
   c.quadraticCurveTo(len*.62,-w,0,w)
   c.fillStyle=['#93bd19da','#b4e434c9','#699409c8','#415e07e4'][j%4];c.fill()
   for(let k=0;k<9;k++){
    const d=Math.random()*len
    c.beginPath();c.ellipse(d+12,Math.random()*42-34,1+Math.random()**2*17,1+Math.random()*3,-.22,0,7);c.fill()
   }
  }
 })
 const sheets=Array.from({length:14},()=>{
  const o=new T.Sprite(new T.SpriteMaterial({map:spray,depthWrite:false,transparent:true}))
  scene.add(o);o.visible=false;return o
 })
 let sheet=0,cursor=0,index=0
 function burst(point,amount,organic=false,heavy=false,ground=0,viewer=null){
  if(organic&&amount>=9){
   const o=sheets[sheet++%sheets.length]
   o.visible=true;o.position.copy(point);o.material.rotation=Math.random()*6.28
   o.scale.setScalar(.08);o.material.opacity=1;o.userData.age=0;o.userData.span=heavy?2.12:1.32
   if(viewer){
    const dist=viewer.distanceTo(point)
    o.userData.span=Math.min(o.userData.span,dist*1.32)
    o.position.lerp(viewer,.13)
   }
  }
  const jets=Array.from({length:heavy?10:5},()=>new V(Math.random()-.5,Math.random()-.21,Math.random()-.5).normalize())
  for(let i=0;i<amount*(organic?2:1);i++){
   const id=cursor++%count,p=parts[id],r=Math.random
   p.p.copy(point);p.organic=organic;p.floor=ground+.013
   p.v.set(r()-.5,r()-.25,r()-.5).multiplyScalar(heavy?8.8:organic?6.1:9.2)
   if(organic)p.v.multiplyScalar(.22).addScaledVector(jets[i%jets.length],(.32+.68*r())*(heavy?6.45:4.85))
   p.life=organic?.32+r()*.41:.12+r()*.24
   p.r=organic?.011+r()**2*(heavy?.064:.043):.01+r()*.018
   cloud.setColorAt(id,new T.Color(organic?[0x729217,0x95bc28,0x59740e,0xb6d239,0x374907][i%5]:[0xff732e,0xffffce,0xffbc37][i%3]))
  }
  cloud.instanceColor.needsUpdate=true
 }
 function update(dt){
  animate(dt)
  for(let o of sheets)if(o.visible){
   const t=(o.userData.age+=dt)/.29,r=o.userData.span*Math.sqrt(t)
   o.scale.set(r*1.16,r,.1);o.visible=t<1;o.material.opacity=Math.min(1,1.45*(1-t));o.position.y-=dt*t*1.49
  }
  for(let a of marks)if(a.age<2.65)cool(a,dt)
  for(let i=0;i<count;i++){
   const p=parts[i];p.life-=dt
   if(p.life>0){
    p.v.y-=dt*13;p.p.addScaledVector(p.v,dt)
    if(p.p.y<p.floor){
     if(p.organic&&p.r>.049&&(p.floor<.05||p.floor>=8&&p.p.x>23.31&&p.p.x<42&&Math.abs(p.p.z+8.7)<2.65||p.floor>4&&bridges.some(b=>within(b,p.p.x,p.p.z)))){
      const o=pools[index++%pools.length];o.visible=true;o.position.copy(p.p);o.position.y=p.floor
      o.rotation.z=Math.atan2(p.v.z,p.v.x);o.scale.set((13+Math.min(12,p.v.length()*2))*p.r,6*p.r,1)
     }
     p.life=0
    }
   }
   if(p.life<=0)dummy.scale.setScalar(0)
   else{
    dummy.position.copy(p.p);dummy.lookAt(end.copy(p.p).add(p.v))
    let r=p.r*Math.min(1,p.life*8)
    dummy.scale.set(r,r*.68,r*(p.organic?1.18+Math.min(5.3,p.v.length()*(i%3?.94:.36))*Math.min(1,p.life*3):8))
   }
   dummy.updateMatrix();cloud.setMatrixAt(i,dummy.matrix)
  }
  cloud.instanceMatrix.needsUpdate=true
 }
 function clear(){sheets.forEach(o=>o.visible=false);marks.forEach(a=>a.root.removeFromParent());parts.forEach(p=>p.life=0);pools.forEach(o=>o.visible=false);remaining=0;update(0)}
 clear()
 return {burst,arc,update,clear,scar,get marks(){return marks.filter(m=>m.root.parent).map(m=>m.age)}}
}
