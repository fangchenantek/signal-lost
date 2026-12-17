import * as T from 'three'
import {V,tube,orb,box,texture} from './art'
import {at,steel,brass,black,bevel,ice,flatten} from './atelier'
import {ceramic,alloy} from './optics322'
import {looseSetting} from './mess'
import {beverage} from './cola'
import {pack} from './interior'
import {bottle} from './sample07'

const P=Math.PI,hot=0xc95222
function manifest(){
 const map=texture(384,512,(c,w,h)=>{
  c.fillStyle='#e9e4d3';c.fillRect(0,0,w,h)
  c.fillStyle='#163749';c.fillRect(0,0,w,74)
  c.font='bold 27px Microsoft YaHei';c.fillStyle='#ebf3e4';c.fillText('E9   /   物资回收清单',19,48)
  c.font='bold 16px monospace';c.fillStyle='#263e4a'
  c.fillText('NEW EARTH     K-07     GALLEY',24,105)
  for(let j=0;j<11;j++){
   c.fillStyle=j%2?'#c8d2ce':'#dddacb';c.fillRect(20,131+j*24,345,23)
   c.fillStyle='#254550';c.fillText('0'+j+'   BX-'+(180+j)+'       '+(j*6+13)+'    OK',28,148+j*24)
  }
  for(let j=0;j<61;j++)c.fillRect(24+j*3,439,j%3?1:2,39)
  c.translate(278,417);c.rotate(-.3);c.strokeStyle=c.fillStyle='#a5361c';c.lineWidth=5;c.strokeRect(-60,-27,120,54)
  c.font='bold 28px Microsoft YaHei';c.fillText('待消杀',-44,10)
 })
 return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.83})
}
function spanner(p){
 bevel(p,steel,0,0,0,.041,.251,.014,.006)
 bevel(p,black,0,-.012,.003,.029,.159,.013,.005)
 for(let j=0;j<8;j++)box(p,hot,0,-.066+.016*j,.01,.026,.004,.002)
 box(p,steel,0,-.143,0,1,1,1,new T.TorusGeometry(.027,.008,8,20))
 box(p,steel,0,.146,0,1,1,1,new T.TorusGeometry(.03,.009,9,22,P*1.32)).rotation.z=P*.84
 for(const s of [-1,1])bevel(p,steel,s*.026,.174,0,.017,.048,.018,.004).rotation.z=-.18*s
}
function cartridge(p){
 tube(p,alloy,0,0,0,.118,.31,.118)
 for(let i=0;i<32;i++){
  const a=at(p,0,0,0,P*i/16)
  box(a,i%4===0?brass:steel,0,0,.061,.006,.195,.014)
 }
 for(const s of [-1,1]){
  tube(p,black,0,.124*s,0,.155,.051,.155)
  tube(p,hot,0,.126*s,0,.159,.019,.159)
  tube(p,steel,0,.155*s,0,.095,.017,.095)
  tube(p,black,0,.165*s,0,.058,.009,.058)
 }
}
function film(p,m){
 const geo=new T.PlaneGeometry(.21,.287,12,20),a=geo.attributes.position
 for(let j=0;j<a.count;j++){
  const u=a.getX(j),v=a.getY(j)
  a.setZ(j,.012*Math.cos(24*v+13*u)+u*v*1.52)
 }
 geo.computeVertexNormals()
 box(p,m,0,0,0,1,1,1,geo)
}
export function ballast(parent){
 const stock=new Map(),parts=[],batches=new Map(),paper=manifest()
 const drop=new T.MeshPhysicalMaterial({color:0x84dafa,metalness:.31,roughness:.079,clearcoat:1,transparent:true,opacity:.73})
 const syrup=new T.MeshPhysicalMaterial({color:0x7e3213,metalness:.17,roughness:.09,clearcoat:1})
 const axis=new V(),camera=new V(),spin=new T.Quaternion(),world=new T.Matrix4()
 let seed=94712
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function make(type){
  if(stock.has(type))return stock.get(type)
  const p=new T.Group()
  if(type==='cola')beverage(p,0,-.072,0)
  else if(type==='orbit'){const a=pack(p,0,0,0);a.userData.lid.rotation.x=1.13}
  else if(type==='sample')bottle(p,0,0,2,true)
  else if(type==='report')film(p,paper)
  else if(type==='tool')spanner(p)
  else if(type==='filter')cartridge(p)
  else if(type==='water'||type==='soda')orb(p,type==='water'?drop:syrup,0,0,0,.044,.047,.043)
  else if(type==='nut'){
   box(p,steel,0,0,0,1,1,1,new T.CylinderGeometry(.022,.022,.014,6))
   tube(p,brass,0,-.029,0,.018,.056,.018)
   for(let j=0;j<8;j++)tube(p,steel,0,-.012-j*.006,0,.022,.002,.022)
  }else looseSetting(p,type)
  flatten(p)
  const center=new T.Box3().setFromObject(p).getCenter(new V())
  p.position.sub(center);p.updateMatrixWorld(true)
  const list=[]
  p.traverse(o=>{
   if(o.isInstancedMesh){
    for(let i=0;i<o.count;i++){
     const relative=new T.Matrix4()
     o.getMatrixAt(i,relative)
     list.push({shape:o,relative:relative.premultiply(o.matrixWorld)})
    }
   }else if(o.isMesh)list.push({shape:o,relative:o.matrixWorld.clone()})
  })
  stock.set(type,list);return list
 }
 function add(type,x,z,y,scale=1,tilt=0,turn=P,roll=0,speed=.34){
  const body=new T.Object3D(),vel=new V((rand()-.5)*.17,.022+.061*rand(),(rand()-.5)*.144)
  body.scale.setScalar(scale)
  const radius=({tray:.36,plate:.171,glass:.127,wine:.187,cola:.084,orbit:.063,filter:.19,knife:.157,fork:.152,report:.17,sample:.16,tool:.2}[type]||.045)*scale
  const origin=new V(x,Math.min(y,radius+.026),z),q=new T.Quaternion().setFromEuler(new T.Euler(tilt,turn,roll,'YXZ'))
  const omega=new V(rand()-.5,rand()-.5,rand()-.5).normalize().multiplyScalar(speed)
  const item={body,vel,omega,origin,q,type,radius,rise:y-origin.y,v0:vel.clone(),period:2.8+1.73*rand()}
  parts.push(item)
  for(const {shape,relative} of make(type)){
   if(!batches.has(shape))batches.set(shape,{refs:[]})
   batches.get(shape).refs.push({body,relative})
  }
 }
 // The contents of a torn galley return tote closest to the inner pressure lock.
 add('cola', .574,6.761,2.213,1.13,.13,P,-.43,.26)
 add('orbit',-.692,6.782,2.045,1.24,P/2,2.71,.132,.226)
 add('fork',1.196,7.118,2.115,1.18,-1.149,.72,-.647,.347)
 add('knife',1.576,7.368,2.827,1.108,-1.38,.137,-.381,.344)
 add('plate',1.917,7.59,1.533,1.08,1.11,2.704,-.39,.384)
 add('glass',-1.303,7.38,2.821,1,-.41,1.56,.54,.53)
 add('tray',-2.442,8.32,2.682,1,-.762,.516,.552,.262)
 add('report',-1.807,8.72,1.372,1,.73,3,-.419,.432)
 add('wine',2.808,8.85,3.24,1,.861,P,-.53,.392)
 add('cola',-1.57,8.43,3.62,1.1,.32,P,-.289,.379)
 add('tool',-.858,7.259,.998,1.1,.419,2.34,1.42,.247)
 add('filter',2.328,8.474,4.591,1.1,1.07,.34,.72,.26)
 add('sample',-2.207,7.851,4.323,1.22,.41,.814,-.276,.512)
 for(let i=0;i<22;i++){
  const type=['report','fork','knife','cola','plate','glass','tool','filter','sample','orbit','nut'][i%11]
  add(type,(i%2?1:-1)*(1.984+rand()*1.354),i<8?5+rand()*1.5:9.347+rand()*3.5,1.033+4.144*rand(),1,rand()*P,rand()*6,rand()*4,.239+.49*rand())
 }
 for(let i=0;i<105;i++){
  const soda=i<19
  add(soda?'soda':i%9?'water':'nut',soda?.63+rand()*.81:6.57*(rand()-.5),soda?6.958+rand()*.41:5.721+rand()*8.1,soda?2.052+rand()*1.45:.677+4.982*rand(),.24+rand()**2*1.07)
 }
 for(const [mesh,b] of batches){
  const inst=new T.InstancedMesh(mesh.geometry,mesh.material,b.refs.length)
  inst.frustumCulled=false;inst.instanceMatrix.setUsage(T.DynamicDrawUsage)
  parent.add(inst);b.draw=inst
 }
 function reset(){
  for(const b of parts){b.body.position.copy(b.origin);b.body.quaternion.copy(b.q);b.vel.copy(b.v0)}
 }
 function step(dt,t,eye){
  camera.copy(eye);camera.y-=8
  for(const b of parts){
   const p=b.body.position,r=b.radius,v=b.vel
   // Brief upward impulse from the vents, then inertial drift in the sealed hold.
   const f=Math.min(1,t/b.period),u=Math.min(1,Math.max(0,t-dt)/b.period)
   p.y+=b.rise*(f-u)*(2-f-u)
   p.addScaledVector(v,dt)
   b.body.quaternion.premultiply(spin.setFromAxisAngle(axis.copy(b.omega).normalize(),dt*b.omega.length()))
   const distance=p.distanceTo(camera)
   if(distance<.414+r){
    axis.subVectors(p,camera).normalize()
    p.addScaledVector(axis,.414+r-distance);v.addScaledVector(axis,Math.max(.12,-1.38*v.dot(axis)))
    v.clampLength(0,.29)
   }
   if(Math.abs(p.x-2.821)<.37+r&&p.y<1.06+r&&p.z<5.24+r){p.z=5.24+r;v.z=Math.abs(v.z)}
   for(const [a,l,h] of bounds){
    if(p[a]<l+r){p[a]=l+r;v[a]=Math.abs(v[a])*.91}
    else if(p[a]>h-r){p[a]=h-r;v[a]=-Math.abs(v[a])*.91}
   }
  }
 }
 function draw(){
  for(const b of parts)b.body.updateMatrix()
  for(const {refs,draw} of batches.values()){
   for(let i=0;i<refs.length;i++){
    const {body,relative}=refs[i]
    draw.setMatrixAt(i,world.multiplyMatrices(body.matrix,relative))
   }
   draw.instanceMatrix.needsUpdate=true
  }
 }
 reset()
 return {step,draw,reset,get count(){return parts.length}}
}
const bounds=[['x',-3.646,3.646],['z',4.317,13.09],['y',.114,5.976]]
