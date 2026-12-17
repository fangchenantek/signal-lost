import * as T from 'three'
import {box,texture} from './art'

// Indexed flat facets. Local face coordinates keep scratches and edge wear on the metal.
export function facet(p,m,points,uv=null){
 const v=points.flat(),ix=[]
 for(let i=1;i<points.length-1;i++)ix.push(0,i,i+1)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv||[0,0,1,0,1,1,0,1],2))
 g.setIndex(ix);g.computeVertexNormals()
 return box(p,m,0,0,0,1,1,1,g)
}
export function rim(p,m,A,B){
 for(let i=0;i<A.length;i++){
  const j=(i+1)%A.length
  facet(p,m,[A[i],A[j],B[j],B[i]])
 }
}
let scars
export function enamel(color,wear=.43){
 if(!scars){
  let k=7194
  const rand=()=>((k=Math.imul(k,16807)>>>0)/4294967296)
  const map=texture(512,512,c=>{
   c.fillStyle='#d5d5d2';c.fillRect(0,0,512,512)
   for(let i=0;i<8000;i++){
    c.fillStyle=i%2?'#04091213':'#fbf9ef27'
    c.fillRect(rand()*512,rand()*512,rand()**4*43+.4,1+rand()*2)
   }
   for(let j=0;j<4;j++){
    c.translate(512,0);c.rotate(Math.PI/2)
    for(let i=0;i<550;i++){
     const x=rand()*512,y=rand()**5*91,w=rand()**3*24
     c.fillStyle=i%3?'#11161d8a':'#ffedbdd4'
     c.fillRect(x,y,w,rand()*4);c.fillRect(x+3,y+1,w*.51,2)
    }
   }
  })
  scars=map
 }
 return new T.MeshStandardMaterial({color,map:scars,metalness:wear,roughness:.43,bumpMap:scars,bumpScale:.013,side:T.DoubleSide})
}


// Each face is triangulated from its actual contour, including concave returns.
// Bevels have their own small UV strip so paint wear follows the silhouette.
export function plate(p,m,xy,z,d,b=.08){
 let pts=[]
 for(let i=0;i<xy.length;i+=2)pts.push(new T.Vector2(xy[i],xy[i+1]))
 if(T.ShapeUtils.isClockWise(pts))pts.reverse()
 const n=pts.length,center=pts.reduce((v,w)=>v.add(w),new T.Vector2()).divideScalar(n)
 const bounds=new T.Box2().setFromPoints(pts),size=bounds.getSize(new T.Vector2())
 const pos=[],tex=[],index=[]
 const add=(i,r,h,u=null,v=null)=>{
  const a=pts[i]
  pos.push(center.x+(a.x-center.x)*r,center.y+(a.y-center.y)*r,z+d*h)
  tex.push(u??((a.x-bounds.min.x)/size.x),v??((a.y-bounds.min.y)/size.y))
 }
 pts.forEach((_,i)=>{add(i,1,0);add(i,1-b,1)})
 for(const [a,c,e] of T.ShapeUtils.triangulateShape(pts,[]))
  index.push(2*e,2*c,2*a,2*a+1,2*c+1,2*e+1)
 for(let i=0;i<n;i++){
  const j=(i+1)%n
  for(const [r,H,R,h,t,v] of [[1,0,1,.8,.27,.47],[1,.8,1-b,1,.002,.075]]){
   const k=pos.length/3
   add(i,r,H,.04,t);add(j,r,H,.94,t);add(j,R,h,.94,v);add(i,R,h,.04,v)
   index.push(k,k+1,k+2,k,k+2,k+3)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 g.setIndex(index);g.computeVertexNormals()
 return box(p,m,0,0,0,1,1,1,g)
}
