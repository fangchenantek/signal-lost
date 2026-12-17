import * as T from 'three'
import {box} from './art'

// Faceted pressure shells. Each station is [height, half width, half depth, forward, lateral].
export function shell(p,m,rows,n=16,power=.64){
 const pos=[],uv=[],ix=[]
 const signed=v=>Math.sign(v)*Math.pow(Math.abs(v),power)
 const ring=(j,scale=1)=>{
  const [y,w,d,z=0,x=0]=rows[j]
  for(let i=0;i<=n;i++){
   const a=Math.PI*(2*i/n-1)
   pos.push(x+scale*w*signed(Math.sin(a)),y,z+scale*d*signed(Math.cos(a)))
   uv.push(i/n,j/(rows.length-1))
  }
 }
 for(let j=0;j<rows.length;j++){
  ring(j)
  if(!j)continue
  for(let i=0;i<n;i++){
   let k=(j-1)*(n+1)+i
   ix.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)
  }
 }
 for(let j of [0,rows.length-1]){
  const a=pos.length/3
  ring(j)
  for(let i=1;i<n-1;i++)ix.push(a,a+i+(j?0:1),a+i+(j?1:0))
 }
 return geom(p,m,pos,uv,ix)
}
function geom(p,m,pos,uv,ix){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix);g.computeVertexNormals()
 return box(p,m,0,0,0,1,1,1,g)
}
// Convex, clipped contour with a narrow return and a separate sloped highlight.
export function plate(p,m,xy,z,d,b=.08){
 let pos=[],uv=[],ix=[],n=xy.length/2,cx=0,cy=0,area=0
 for(let i=0;i<n;i++){
  const k=i*2,j=(k+2)%xy.length
  cx+=xy[k]/n;cy+=xy[k+1]/n;area+=xy[k]*xy[j+1]-xy[j]*xy[k+1]
 }
 const v=(i,r,h)=>{
  const j=2*(area>0?i:n-1-i)
  const x=(xy[j]-cx)*r,y=(xy[j+1]-cy)*r
  pos.push(cx+x,cy+y,z+h*d)
  uv.push(.5+x/Math.max(1,Math.abs(d)*5),.5+y/Math.max(1,Math.abs(d)*5))
 }
 for(let i=0;i<n;i++){v(i,1,0);v(i,1-b,1)}
 for(let i=1;i<n-1;i++)ix.push(0,2*i+2,2*i,1,2*i+1,2*i+3)
 for(let i=0;i<n;i++){
  const j=(i+1)%n
  for(let [r,h,R,H] of [[1,0,1,.78],[1,.78,1-b,1]]){
   const a=pos.length/3
   v(i,r,h);v(j,r,h);v(j,R,H);v(i,R,H);ix.push(a,a+1,a+2,a,a+2,a+3)
  }
 }
 return geom(p,m,pos,uv,ix)
}
export function tile(p,m,x,y,z,w,h,d,c=.16){
 const a=w/2,b=h/2,t=Math.min(w,h)*c
 const o=plate(p,m,[-a,-b+t,-a+t,-b,a-t,-b,a,-b+t,a,b-t,a-t,b,-a+t,b,-a,b-t],-d/2,d)
 o.position.set(x,y,z)
 return o
}
