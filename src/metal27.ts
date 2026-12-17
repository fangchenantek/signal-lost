import * as T from 'three'
import {box,texture} from './art'
import {shell} from './shell25'
import {casting} from './industry'

// Shared, seeded textile and brushed-surface atlases. No changes to the game random stream.
let palette
export function surfaces(){
 if(palette)return palette
 let seed=23047
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const grain=texture(512,512,c=>{
  c.fillStyle='#dededd';c.fillRect(0,0,512,512)
  for(let j=0;j<2400;j++){
   c.fillStyle=j%2?'#26272b14':'#ffffff24'
   c.fillRect(512*rand(),512*rand(),.5+rand()**4*180,.45+.56*rand())
  }
  for(let i=0;i<160;i++){
   const x=rand()*512,y=rand()*512,r=rand()**2*72+4
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,i%2?'#282b3525':'#fbecd727');g.addColorStop(1,'#ffffff00')
   c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  for(let j=0;j<200;j++){
   c.save();c.translate(rand()*512,rand()*512);c.rotate(rand()*5)
   let len=2+rand()**4*48
   c.fillStyle='#27202054';c.fillRect(0,0,len,.7)
   c.fillStyle='#ffffff92';c.fillRect(0,.8,len*.8,.65);c.restore()
  }
 })
 const weave=texture(256,256,c=>{
  c.fillStyle='#6c6c6c';c.fillRect(0,0,256,256)
  for(let i=0;i<64;i++)for(let j=0;j<64;j++){
   c.fillStyle=(i+j)%4<2?'#d3d3d3':'#909090'
   c.fillRect(i*4,j*4,3,3)
  }
 })
 for(const map of [weave,grain])map.wrapS=map.wrapT=T.RepeatWrapping
 const alloy=(color,metalness,roughness)=>new T.MeshStandardMaterial({
  color,metalness,roughness,map:grain,bumpMap:grain,bumpScale:.0035,envMapIntensity:1.2})
 palette={
  pearl:alloy(0xd0d5d3,.51,.325),steel:alloy(0x94a8b7,.74,.294),
  gold:alloy(0xdf9755,.79,.268),bronze:alloy(0xb55932,.64,.34),
  dark:alloy(0x1b232d,.53,.46),slate:alloy(0x455260,.65,.34),
  ink:alloy(0x0a1018,.28,.56),rubber:alloy(0x19212a,.14,.65),
  textile:new T.MeshStandardMaterial({color:0x35404d,metalness:.08,roughness:.76,map:weave,bumpMap:weave,bumpScale:.016})
 }
 return palette
}
// Sculpted sections run along the prop's local Z coordinate.
export function sweep(p,m,rows,n=20,power=.57){
 const o=shell(p,m,rows.map(([z,w,h,y=0,x=0])=>[z,w,h,-y,x]),n,power)
 o.rotation.x=Math.PI/2
 return o
}
export function cord(p,m,points,r,n=14){
 return box(p,m,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),n,r,8))
}
export function cap(p,m,x,y,z,w,h,d,b){
 return casting(p,m,x,y,z,w,h,d,b??3)
}
export const boltGeo=new T.CylinderGeometry(.5,.5,1,10)
export function stud(p,x,y,z,d,face='top'){
 const {steel,ink,dark}=surfaces()
 for(const [m,scale,h,offset] of [[dark,1,.18,0],[steel,.81,.19,.105],[ink,.48,.09,.2]] as const){
  const o=box(p,m,x,y,z,d*scale,h*d,d*scale,boltGeo)
  if(face==='top')o.position.y+=d*offset
  else if(face==='back'){o.rotation.x=1.571;o.position.z+=d*offset}
  else{o.rotation.z=1.571;o.position.x+=Math.sign(x)*d*offset}
 }
}

