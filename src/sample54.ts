import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {filament} from './mycelium34'
import {frost} from './ice31'
import {lamp} from './atelier'
import {box} from './art'

// X-07 coordinates use the centre of the specimen as origin. Every view
// shares the actual fracture mesh and the same two layers of frozen tissue.
const crystal=new T.IcosahedronGeometry(1,2),v=crystal.attributes.position
for(let j=0;j<v.count;j++){
 const x=v.getX(j),y=v.getY(j),z=v.getZ(j)
 v.setXYZ(j,x*(1.75+.22*Math.sin(y*12))+.43*y,y*3,z*(1.45+.24*Math.sin(14*x)))
}
crystal.computeVertexNormals()
let tissue:T.Group
const axis=t=>[.32*Math.sin(6.8*t-.6)+.54*(t-.5),5.35*t-2.62,.33*Math.cos(t*7.8)]
// The archive predates branching. Keep the exact centreline of the mature specimen.
export function initialCore(parent){
 const core=new T.Group()
 parent.add(core);core.position.y=2.76
 filament(core,Array.from({length:23},(_,i)=>axis(i/22)),.092,'initial',0,true)(1,0)
 return core
}
function frozen(){
 const bank=new T.Group()
 for(let i=0;i<17;i++){
  const path=[]
  for(let j=0;j<=22;j++){
   const u=j/22,t=i<4?u:.074+(i-4)*.049+u*(i%2?.29:-.14)
   const [x,y,z]=axis(t),a=i*2.399+t*10+u*1.73
   const r=i<4?.122*Math.sin(u*Math.PI):(.66+.23*Math.sin(i*5.6))*Math.sin(Math.PI*u*.84)
   path.push([x+r*Math.cos(a),y+.117*r*Math.sin(a*4),z+.81*r*Math.sin(a)])
  }
  filament(bank,path,i<4?.068:.038,'free',i*971,true)(1,0)
 }
 const group=new T.Group()
 for(const layer of [0,1]){
  const arr=[]
  let mat
  bank.traverse(o=>{
   if(o.isMesh&&o.material.uniforms.layer.value===layer){arr.push(o.geometry);mat=o.material}
  })
  const part=new T.Mesh(mergeGeometries(arr),mat)
  part.userData.keep=true;part.renderOrder=layer
  group.add(part)
 }
 return group
}
export function whiteCore(parent){
 tissue??=frozen()
 const copy=tissue.clone()
 parent.add(copy)
 return copy
}
export function iceSample(bay,inclusion,line,light=true){
 const rock=box(bay,frost(line),0,2.76,0,1,1,1,crystal)
 rock.userData.keep=true;rock.renderOrder=2
 const bundle=whiteCore(inclusion);bundle.position.y=2.76
 if(light)lamp(bay,0x5adfff,0,1.75,2.21,14,5)
 return {crystal,rock}
}
