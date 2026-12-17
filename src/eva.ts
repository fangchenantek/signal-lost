import * as T from 'three'
import {V,group} from './art'
import {sculptCrew} from './face24'
import {jiajia,dome} from './jia38'
import {print,flatten} from './atelier'

// A common rig for every crew role. Store geometry once per rigid link. Merge
// neighbouring vertices within material boundaries and retain hard edge normals.
const white=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.32,side:T.DoubleSide})
const hanging=white.clone(),fallen=white.clone()
hanging.color.setHex(0xccd5df);fallen.color.setHex(0xadb2bb)
fallen.roughness=.61
const off=new T.MeshStandardMaterial({color:0x182530,metalness:.79,roughness:.19,envMapIntensity:1.45})
const glow=new T.MeshBasicMaterial({vertexColors:true})
const cache=new Map(),heads=new Map()
const complexion=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.76,metalness:0,envMapIntensity:.28})
// In-helmet fill is disabled on fallen personnel.
const litFace=complexion.clone()
litFace.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  outgoingLight=outgoingLight*.81+diffuseColor.rgb*vec3(.215,.174,.152);
  #include <opaque_fragment>`)
}
litFace.userData.deforms=true
function passenger(variant:number,rest=false,moving=false){
 const key=variant+(rest?4:0)
 if(!heads.has(key))heads.set(key,sculptCrew(variant,rest))
 if(moving){
  // The same vertex order on the neutral and closed lids makes blinking independent of the armature.
  const motionKey=8+variant
  if(!heads.has(motionKey)){
   const opened=heads.get(key),geo=new T.BufferGeometry()
   for(const [name,attr] of Object.entries(opened.attributes))geo.setAttribute(name,attr)
   geo.setIndex(opened.index)
   const closed=passenger(variant,true).geometry
   geo.morphAttributes.position=[closed.attributes.position]
   geo.morphAttributes.normal=[closed.attributes.normal]
   heads.set(motionKey,geo)
  }
  return new T.Mesh(heads.get(motionKey),litFace)
 }
 return new T.Mesh(heads.get(key),rest?complexion:litFace)
}
const profiles=[1,0,3,2,1,0,2,1,3]

function kit(){
 const actor=jiajia(new T.Group(),true),{root,head,chest,limbs}=actor
 const links=[head,chest,actor.pelvis,...limbs.flatMap(l=>[l.upper,l.fore,l.glove,l.thigh,l.shin,l.boot])]
 root.updateMatrixWorld(true)
 const bins=links.map(b=>({b,inverse:b.matrixWorld.clone().invert(),pieces:new Map()}))
 const pos=new V(),normal=new V()
 root.traverse(o=>{
  if(!o.isMesh||o.isSprite)return
  let b=o
  while(b&&!links.includes(b))b=b.parent
  if(!b)return
  const {inverse,pieces}=bins[links.indexOf(b)],m=o.material
  const surface=m.isMeshBasicMaterial?glow:m.name==='Crew visor'||m.transparent?m:white
  if(!pieces.has(surface))pieces.set(surface,{xyz:[],n:[],rgb:[],uv:[],indices:[],cell:new Map()})
  const bin=pieces.get(surface)
  const mat=new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(mat)
  const {position:p,normal:n,uv}=o.geometry.attributes,ix=o.geometry.index
  const step=surface!==white?.8:b===head?3.5:4.1
  const ids=new Uint32Array(p.count)
  for(let i=0;i<p.count;i++){
   pos.fromBufferAttribute(p,i).applyMatrix4(mat)
   normal.fromBufferAttribute(n,i).applyNormalMatrix(nm)
   if(!Number.isFinite(pos.x))continue
   const key=Math.round(pos.x/step)+Math.round(pos.y/step)*1024+Math.round(pos.z/step)*1048576+
    (Math.round(normal.x*2)+Math.round(normal.y*2)*8+Math.round(normal.z*2)*64)*1073741824
   if(bin.cell.has(key)){ids[i]=bin.cell.get(key);continue}
   ids[i]=bin.xyz.length/3;bin.cell.set(key,ids[i])
   bin.xyz.push(pos.x,pos.y,pos.z);bin.n.push(normal.x,normal.y,normal.z)
   bin.rgb.push(m.color.r,m.color.g,m.color.b)
   bin.uv.push(uv?.getX(i)||0,uv?.getY(i)||0)
  }
  for(let i=0;i<(ix?.count??p.count);i+=3){
   const a=ids[ix?ix.getX(i):i],u=ids[ix?ix.getX(i+1):i+1],v=ids[ix?ix.getX(i+2):i+2]
   if(a!==u&&a!==v&&u!==v)bin.indices.push(a,u,v)
  }
 })
 const parts=bins.map(({b,pieces})=>{
  const link=new T.Group()
  for(const [m,{xyz,n,rgb,uv,indices}] of pieces){
   const shape=new T.BufferGeometry()
   for(let [name,data,size] of [['position',xyz,3],['normal',n,3],['color',rgb,3],['uv',uv,2]] as any)
    shape.setAttribute(name,new T.Float32BufferAttribute(data,size))
   shape.setIndex(indices);link.add(new T.Mesh(shape,m))
  }
  return {link,b}
 })
 return {actor,parts}
}
let shared
function assembly(parent,number,offDuty=false){
 shared??=kit()
 const {actor,parts}=shared
 const root=group(parent),segments=parts.map(({link,b})=>{
  const o=link.clone();root.add(o)
  if(offDuty)for(const mesh of o.children)if(mesh.material===glow)mesh.material=off
  if(number&&b===actor.chest)print(o,number,0,361,167,76,37,'#c9edff','#13222e')
  return [b,o]
 })
 function sync(){
  actor.root.updateMatrixWorld(true)
  for(const [b,o] of segments)b.matrixWorld.decompose(o.position,o.quaternion,o.scale)
 }
 return {actor,root,sync,segments}
}
// Use the shared limb buffers and give only the dining crew movable visors.
export function restingCrew(parent,id){
 const {root,actor,segments,sync}=assembly(parent,['03','05','02','06'][id])
 const helmet=segments.find(([b])=>b===actor.head)[1]
 helmet.clear()
 dome(helmet,true,true)
 helmet.userData.unseal(true)
 const face=passenger(profiles[id],false,true)
 helmet.add(face)
 function frame(t,sit){
  const phase=(t+id*1.46)%(3.27+.176*id)
  face.morphTargetInfluences[0]=T.MathUtils.smoothstep(phase,1.63,1.712)*(1-T.MathUtils.smoothstep(phase,1.738,1.859))
  actor.pose(t,'idle')
  sit(actor)
  sync()
 }
 return {root,frame}
}
export function crewRig(p,id){
 const {root,actor,sync,segments}=assembly(p,['03','05','02','06','08','04','07','天明'][id])
 const helmet=segments.find(([b])=>b===actor.head)[1]
 const face=passenger(profiles[id],false,true)
 helmet.add(face)
 const pose=(t,v,adjust=null)=>{
  const phase=(t+id*1.63)%(3.27+.166*id)
  face.morphTargetInfluences[0]=T.MathUtils.smoothstep(phase,1.63,1.712)*(1-T.MathUtils.smoothstep(phase,1.738,1.859))
  actor.pose(t,v)
  actor.chest.rotation.x+=.066*(1-(typeof v==="number"?v:1))+.034*Math.sin(t+id)
  actor.head.rotation.y+=.103*Math.sin(t*2+id)
  adjust?.(actor)
  sync()
 }
 pose(0,0)
 return {root,pose}
}
function freeze(mode){
 const down=mode.startsWith('down'),seated=mode==='seated'||mode==='pod'
 const {root,actor,sync,segments}=assembly(new T.Group(),null,down||mode==='hung')
 const {limbs,head,chest,reach,pelvis}=actor
 actor.pose(0,seated?'helm':'idle')
 if(seated){
  chest.rotation.x=-.093;head.rotation.x=.087
  for(const {s,upper,fore,glove} of limbs)reach(upper,fore,glove,new V(s*161,38,341),new V(s*.6,-1,-.45),-1.16,0,0)
 }
 if(down){
  const side=mode==='down1'?1:-1
  head.rotation.set(-.14,side*1.04,-.151)
  chest.rotation.set(.019,-.06*side,-.055*side)
  for(const {s,upper,fore,glove,thigh,shin,boot} of limbs){
   const k=s*side
   reach(upper,fore,glove,new V(s*(k>0?676:578),k>0?723:23,74),new V(s,.16,-.13),-.15,.2,k>0?s*2.08:s*.87)
   reach(thigh,shin,boot,new V(s*(k>0?274:187),k>0?-789:-864,67),new V(s*.91,0,.24),0,s*1.19,s*.16)
  }
 }
 sync()
 // Exterior pod windows have a shallow recess. Keep only links inside the window frame.
 if(mode==='pod'){
  const visible=new Set([head,chest,...limbs.map(l=>l.upper)])
  for(const [b,o] of segments)if(!visible.has(b))o.removeFromParent()
 }
 const body=group(new T.Group())
 root.scale.setScalar(.947);root.position.y=-head.getWorldPosition(new V()).y*.947
 body.add(root)
 flatten(body)
 // Preserve the baked world-space pose, also when a compartment batches its props.
 const model=new T.Group()
 body.updateMatrixWorld(true)
 body.traverse(o=>{if(o.isMesh){
  const mesh=new T.Mesh(o.geometry,o.material===white?(down?fallen:mode==='hung'?hanging:white):o.material)
  o.matrixWorld.decompose(mesh.position,mesh.quaternion,mesh.scale);model.add(mesh)
 }})
 // Keep a socket on the baked head so seated crew share the suit mesh,
 // but can have distinct faces. Empty equipment never gets a head.
 const socket=new T.Group()
 socket.name='head socket'
 segments.find(([b])=>b===head)[1].matrixWorld.decompose(socket.position,socket.quaternion,socket.scale)
 model.add(socket)
 return model
}
export function eva(p,mode,id=0){
 if(!cache.has(mode))cache.set(mode,freeze(mode))
 const o=cache.get(mode).clone();p.add(o)
 if(mode!=='hung'){
  const down=mode.startsWith('down')
  const variant=down?(mode==='down1'?0:3):profiles[(id+8)%9]
  o.getObjectByName('head socket').add(passenger(variant,down))
 }
 if(id&&mode==='hung')print(o,String(id).padStart(2,'0'),0,-.306,.155,.079,.038,'#abbcc1','#12212b')
 return o
}
