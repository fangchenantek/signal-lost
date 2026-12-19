import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Most fixtures, seats and pipes are repeated, indexed primitives with only
// position, normal and UV. Bake into their final buffers, skipping two copies
// and one new BufferGeometry per instance. Keep the reference path for
// custom geometry (e.g. skinning, per-vertex colours and tangents).
function simple(g:T.BufferGeometry){
 const a=g.attributes
 return !!(g.index&&a.position&&a.normal&&a.uv&&Object.keys(a).length===3&&
  !Object.keys(g.morphAttributes).length&&a.position.itemSize===3&&a.normal.itemSize===3&&a.uv.itemSize===2&&
  a.position.array instanceof Float32Array&&a.normal.array instanceof Float32Array&&a.uv.array instanceof Float32Array&&
  a.uv.array.length===a.position.count*2&&a.normal.array.length===a.position.count*3&&a.position.array.length===a.position.count*3)
}
export function mergedFixtures(meshes:T.Mesh[]){
 let n=0,m=0
 for(const o of meshes){
  const g=o.geometry
  if(!simple(g))return mergeGeometries(meshes.map(o=>o.geometry.clone().applyMatrix4(o.matrix)))
  n+=g.attributes.position.count;m+=g.index!.count
 }
 const p=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2)
 const index=n>65535?new Uint32Array(m):new Uint16Array(m)
 const normal=new T.Matrix3()
 let base=0,idx=0
 for(const o of meshes){
  const g=o.geometry,a=g.attributes,m=o.matrix.elements,r=normal.getNormalMatrix(o.matrix).elements
  const v=a.position.array,b=a.normal.array,src=g.index!.array
  for(let i=0,j=base*3;i<v.length;i+=3,j+=3){
   const x=v[i],y=v[i+1],z=v[i+2]
   p[j]  =m[0]*x+m[4]*y+m[8]*z+m[12]
   p[j+1]=m[1]*x+m[5]*y+m[9]*z+m[13]
   p[j+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
   const x0=b[i],y0=b[i+1],z0=b[i+2]
   const nx=r[0]*x0+r[3]*y0+r[6]*z0,ny=r[1]*x0+r[4]*y0+r[7]*z0,nz=r[2]*x0+r[5]*y0+r[8]*z0
   const k=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
   norm[j]=nx*k;norm[j+1]=ny*k;norm[j+2]=nz*k
  }
  uv.set(a.uv.array,base*2)
  for(let i=0;i<src.length;i++)index[idx++]=src[i]+base
  base+=a.position.count
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('normal',new T.BufferAttribute(norm,3))
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.setIndex(new T.BufferAttribute(index,1))
 return g
}
