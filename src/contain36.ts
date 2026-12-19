import {iris61,port61} from './iris61'
import {cooler,bulkhead} from './coolant'
import {ballast} from './ballast'
import * as T from 'three'
import {box,tube,orb,glow,V,sky} from './art'
import {at,bevel,steel,black,ice,amber,print,lamp,pipe,flatten,brass} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
import {frost} from './ice31'
import {finish} from './materials'
import {filament} from './mycelium34'
import {createBug} from './actors'
import {reflections} from './materials'
const P=Math.PI,S=T.MathUtils.smoothstep,orange=0xc64e1e,red='#ff5426'
const ring=(p,m,x,y,z,r,d)=>box(p,m,x,y,z,1,1,1,new T.TorusGeometry(r,d,8,64))
import {led56} from './fittings56'
export function containment(scene){
 const root=at(scene,0,8,0),f=at(root,0,0,0),tethers=[],fins=[],links=[],fog=[]
 const deck=finish(0x697b9a,'deck')
 box(f,black,0,3.4,20,11,7.21,.236)
 port61(f,0,1.251,3.777,11,12.12,1.151,black)
 print(f,'K-07   /   分 离 闸',0,2.79,3.97,2.197,.306,ice,'#082035')
 const isolation=iris61(root,0,1.251,3.916,1.123,'K – 07',0,false,true)
 const corridor=at(f,0,0,3.616)
 for(let i=0;i<3;i++){
  ring(corridor,i%3===1?alloy:enamel,0,1.251,-i*.47,1.183,.126)
  ring(corridor,i===1?ice:amber,0,1.251,-i*.47+.049,1.061,.019)
 }
 const duct=box(corridor,black,0,1.251,-.465,1,1,1,new T.CylinderGeometry(1.214,1.214,1.62,48,1,true))
 duct.rotation.x=P/2;duct.material=black.clone();duct.material.side=T.DoubleSide
 port61(corridor,0,1.251,-1.121,5.76,5.69,1.113,enamel)
 box(corridor,steel,0,.037,-1.82,5.14,.132,4.893)
 box(corridor,black,0,2.91,-2.283,5.14,.118,3.854)
 box(corridor,black,0,1.391,-3.513,5.14,3.136,.126)
 iris61(corridor,-.932,1.213,-3.411,.911,'09  /  NE',0,true)
 for(const side of [-1,1]){
  box(corridor,enamel,side*2.461,1.444,-2.119,.156,3.113,3.71)
  for(let i=0;i<6;i++){
   bevel(corridor,alloy,side*2.314,1.451,-1.307-i*.39,.15,2.417,.37)
   bevel(corridor,black,side*2.16,1.62,-1.307-i*.39,.213,1.598,.293)
   box(corridor,i%2?ice:amber,side*1.397,.115,-1.307-i*.39,.046,.024,.361)
  }
  box(corridor,ice,side*1.091,2.788,-2.247,.068,.077,2.256)
 }
 print(corridor,'LSV–09    /    SAFE',1.115,2.261,-3.426,1.764,.243,ice,'#102535')
 print(corridor,'K–07   /   SEAL',0,2.568,-1.141,1.571,.168,amber,'#121925',P)
 lamp(root,0x9dd7ff,0,2.21,1.171,5.1,3.961)
 for(let k of [-1,1]){
  for(let j=0;j<8;j++){
   const p=at(f,k*5,0,4.874+j*2,-k*P/2)
   box(p,enamel,0,3.4,0,2.029,6.896,.34)
   bevel(p,black,0,3.4,.116,1.842,6.33,.237)
   for(let y of [1.68,4.91]){
    tube(p,steel,0,y,.34,1.422,2.407,1.422)
    for(let n=0;n<7;n++)tube(p,n===1?orange:n===2?amber:alloy,0,y-.976+n*.323,.34,1.468,.079,1.468)
    bevel(p,black,0,y,1.073,.431,1.481,.132)
    box(p,ice,0,y,1.162,.083,1.106,.036)
   }
   bevel(p,steel,.912,3.344,.474,.182,6.701,.686)
   for(let y of [0,6.72])bevel(p,steel,.912,y?6.068:.709,1.129,.26,2.088,.27).rotation.x=y?-.79:.79
   if(j===1||j===5)led56(p,0,3.344,1.17,1.519,j===1?'K–07':'CO₂   TANK','04',j===1?'BIO   /   LOCK':'CRYO   /   07')
   if(j===3){
    pipe(p,ceramic,[[0,.781,1],[0,.878,1.572],[0,.835,2.129],[0,1.132,2.81]],.203)
    tube(p,steel,0,1.195,2.786,.54,.612,.54).rotation.x=.98
    glow(root,0x18dfff,2.051*k,1.392,10.838,1.38,1.382,.64)
   }
  }
  const b=at(f,k*2.802,0,14.392)
  for(let i=0;i<4;i++){
   bevel(b,black,0,1.012+i*1.56,0,.749,1.593,.961)
   bevel(b,alloy,0,1.017+i*1.56,-.451,.59,1.36,.131)
   box(b,amber,0,.882+i*1.56,-.521,.244,.05,.017)
  }
  for(let j=0;j<4;j++){
   const a=at(f,k*(.594+j*1.141),0,0)
   for(let i=0;i<14;i++){
    box(a,j===2?alloy:deck,0,-.081,4.476+i*1.161,1.138,.162,1.149)
    if(j===2)box(a,amber,-k*.483,.005,4.474+i*1.161,.038,.009,1.079)
   }
   box(a,steel,0,6.814,12,1.11,.229,16.44)
   tube(a,j%2?black:alloy,0,6.423,12,.367,16.48,.367).rotation.x=P/2
  }
  for(let j=0;j<6;j++){
   if(k===1)box(f,black,0,6.31,5+j*2.57,9,.35,.48)
   box(f,j%3?ice:red,k*1.728,6.108,5+j*2.57,2.99,.081,.266)
  }
 }
 for(let j=0;j<6;j++){
  ring(f,j===1?ice:j%2?alloy:steel,0,.029,10.84,1.988+.156*j,.045).rotation.x=P/2
  ring(f,j===2?red:j%2?steel:black,0,3.38,19.64,2.277+.157*j,.113)
 }
 print(f,'K-07    /    低温弃置舱',0,5.683,19.351,4.852,.518,amber,'#241913',P)
 for(let j=0;j<64;j++){
  const g=at(f,0,.012,10.84,j*P/32)
  box(g,j%4?steel:ice,0,0,1.841,.079,.038,.204)
 }
 const chill=lamp(root,0x34eaff,0,2.281,10.86,5,7)
 lamp(root,0xff6a25,0,4.19,16.91,24,9)
 lamp(root,0xc8eaff,0,3.06,5.847,12,8)
 bulkhead(f)
 const projection=cooler(root,f), drift=ballast(root)
 flatten(f)
 // The adult hangs by two exposed anchors. The folded abdominal plates fan out over the ice.
 const host=at(root,0,1.456,14.293,P),bug=createBug(host,0,0,true,'ram')
 bug.g.scale.set(1.536,1.342,1.84)
 bug.g.children.filter(o=>o.geometry?.type==='PlaneGeometry').forEach(o=>o.visible=false)
 const film=new T.MeshPhysicalMaterial({color:0xe6623b,emissive:0x6a1809,roughness:.234,clearcoat:.81,transparent:true,opacity:.712,side:T.DoubleSide})
 const spike=finish(0x8c513d)
 for(let s of [-1,1]){
  for(let j=0;j<15;j++){
   const g=at(host,.582*s,1.126,.624-j*.221)
   const d=1.354-.816*j/17
   orb(g,film,d*.544*s,.113,0,d*1.41,.107,.611)
   pipe(g,spike,[[0,0,0],[.43*s,.161,.081],[d*s,.135,0],[1.223*d*s,.008,-.284]],.039)
   fins.push([s,j,g])
  }
  const a=at(root,s*2.757,3.391,13.624)
  const sac=new T.MeshPhysicalMaterial({color:0xb31908,emissive:0x7c1002,clearcoat:1,roughness:.21})
  orb(a,sac,0,0,0,.749,.762,.757)
  for(let j=0;j<10;j++){
   const l=at(a,0,0,0);l.rotation.z=P*j/5
   orb(l,spike,.414,.012,.139,.327,.251,.648).rotation.y=-.26
   orb(l,film,.352,.027,-.137,.184,.118,.316).rotation.y=.32
   pipe(l,spike,[[.49,0,.194],[.464,0,-.102],[.31,.05,-.291],[.195,.076,-.328]],.041)
   pipe(l,'#ff6220',[[.454,.033,-.131],[.353,.07,-.254],[.232,.077,-.326],[.084,.045,-.372]],.012)
   orb(l,'#ff9137',.261,.132,-.264,.046,.043,.052)
  }
  ring(a,'#ff8a31',0,0,-.36,.125,.013)
  orb(a,'#ffca6c',0,0,-.348,.134,.144,.128)
  flatten(a)
  glow(a,0xff3110,0,.04,-.431,1.982,1.981,.782)
  const rope=at(root,0,0,0)
  for(let i=0;i<4;i++)links.push(filament(rope,[[.614*s,2.509,14.01],[1.355*s,3.617+i*.11,13.51],[1.972*s,3.941,13.763],[2.79*s,3.391,13.622]],.051+.035*i,'case',8+i))
  tethers.push({a,rope})
 }
 for(let i=0;i<15;i++){
  const a=P*2*i/15
  links.push(filament(host,[[.371*Math.cos(a),1.072,1.116],[.712*Math.cos(a),1.022+.44*Math.sin(a),1.729],[.865*Math.cos(a),1.26+.792*Math.sin(a),2.027],[1.158*Math.cos(a),1.188+Math.sin(a),2.267]],.023+i%4*.009,'case',36+i))
 }
 const bait=at(root,0,1.44,10.84)
 orb(bait,amber,0,0,0,.161,.178,.163)
 glow(bait,0xff8123,0,0,0,1.673,1.673,.955)
 const block=at(root,0,1.719,10.84),glass=frost({value:-8})
 const hull=new T.IcosahedronGeometry(1,5),p=hull.getAttribute('position')
 for(let i=0;i<p.count;i++){
  const v=new V().fromBufferAttribute(p,i)
  const d=1+.043*Math.cos(v.y*16+v.z*9)+.036*Math.sin(v.x*37+v.z*7)+.074*Math.cos(v.z*12)
  v.multiplyScalar(d);p.setXYZ(i,v.x*2.32,v.y*1.91,v.z*2.972)
 }
 hull.computeVertexNormals()
 box(block,glass,0,0,0,1,1,1,hull)
 for(let j=0;j<74;j++){
  const a=j*2.399,r=2.108*Math.sqrt(1-((j-37)/37)**2)
  const o=box(block,glass,r*Math.sin(a),(j-37)*.046,r*Math.cos(a)*1.33,.43,.43,.694,new T.IcosahedronGeometry(.596))
  o.rotation.set(j*.13,j,1.32)
 }
 flatten(block)
 for(let j=0;j<80;j++)fog.push(glow(root,0x80f7ff,0,0,0,1,1,.2))
 let poseTime=0
 return {root,f,tethers,isolation,drift,get frozenPose(){
  return [poseTime,host.position.y,host.rotation.y,fins[0][2].rotation.z,bug.legs[0].leg.rotation.x,bug.legs[0].shin.rotation.x]
 },draw(t,active,hp,lure,cold,on=false,charge=0){
  root.visible=active
  if(!active)return
  drift.draw()
  const ready=hp.every(v=>!v)
  projection(t,ready,on,charge,cold)
  for(const [j,{a,rope}] of tethers.entries()){
   a.visible=rope.visible=hp[j]>0
   a.scale.setScalar(.927+.094*Math.cos(t*6))
  }
  // Capture all animation channels on the same local instant, including the filament uniforms.
  // Ease to rest just as the first crystal grows. The exit checkpoint can reconstruct this pose.
  const u=T.MathUtils.clamp((lure-1.94)/.5,0,1)
  poseTime=lure>1.94?1.94+.5*u*(1-u*.5):t
  const move=S(lure,0,2.36)
  host.position.set(.261*Math.sin(poseTime*2)*(1-move),1.448+.174*Math.sin(poseTime*3)-move*.917,14.39-3.55*move)
  host.rotation.y=P+.153*Math.sin(poseTime*2)
  for(const [s,j,g] of fins)g.rotation.z=s*(.35+.502*Math.sin(poseTime*4-j*.366) )
  for(const f of links)f(1,poseTime)
  for(let [i,{leg,shin}] of bug.legs.entries()){leg.rotation.x=-.484+.566*Math.sin(poseTime*3+i);shin.rotation.x=.68+.28*Math.sin(i+poseTime*4)}
  bait.visible=lure>0&&cold<.417
  chill.intensity=(ready?17:5)+31*cold
  block.visible=cold>0;block.scale.setScalar(.013+1.073*cold)
  for(let [j,o] of fog.entries()){
   o.visible=cold>.01&&cold<1
   const a=(j*.717+t*.946)%1
   o.position.set((j%2?1:-1)*(2.201-2.291*a),1.23+2.215*a+.628*Math.sin(j),10.84+1.824*Math.cos(j)*a)
   o.scale.setScalar(.511+2.86*a);o.material.opacity=.2*(1-a)
  }
 }}
}

