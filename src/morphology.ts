import * as T from 'three'
import {V,box,group,orb,batch,glow} from './art'
import {tissue} from './tissue'
const {cos,sin,PI,pow,abs}=Math, tau=2*PI
const cache=new Map()
// A periodic cross section with a welded normal at the UV seam.
export function surface(n,m,point){
 const pos=[],uv=[],idx=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  pos.push(...point(i*tau/n,j/m));uv.push(i/n,j/m)
  const k=j*(n+1)+i
  if(i*j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 const a=g.attributes.normal
 for(let j=0;j<=m;j++){
  const i=j*(n+1),v=new V().fromBufferAttribute(a,i).add(new V().fromBufferAttribute(a,i+n)).normalize()
  for(let k of [i,i+n])a.setXYZ(k,v.x,v.y,v.z)
 }
 return g
}
// Monotone eased cross sections. Each station stores axial position, width, height and vertical offset.
export function form(stations,flutes=0,depth=0,n=32,m=26,shape=1){
 const id=JSON.stringify([stations,flutes,depth,n,m,shape])
 if(!cache.has(id))cache.set(id,surface(n,m,(a,u)=>{
  let p=u*(stations.length-1),i=Math.min(stations.length-2,Math.floor(p)),t=p-i
  const [z,w,h,y]=stations[i].map((v,k)=>{
   const b=stations[i+1][k],l=stations[Math.max(0,i-1)][k],r=stations[Math.min(stations.length-1,i+2)][k]
   return k===0?v+(b-v)*t:v+(b-v)*t*t*(3-2*t)+.5*t*(1-t)*((1-t)*(b-l)-t*(r-v))
  })
  const f=1+depth*(cos(flutes*a+u*2.6)+.32*sin(a*flutes*2-u*8))*sin(PI*u)
  const curve=x=>Math.sign(x)*pow(abs(x),shape)
  return [curve(cos(a))*w*f,y+curve(sin(a))*h*f,z]
 }))
 return cache.get(id)
}
export function tendril(p,m,pts,r,tip=.03,n=14,k=8,rib=0){
 const path=new T.CatmullRomCurve3(pts.map(t=>new V(...t)))
 const g=new T.TubeGeometry(path,n,r,k),a=g.attributes.position
 for(let i=0;i<=n;i++){
  const t=i/n,c=path.getPointAt(t)
  for(let j=0;j<=k;j++){
   const ix=i*(k+1)+j
   let w=(1-(1-tip)*t**1.35)*(1+rib*cos(t*PI*10)+.036*sin(j*tau/k*3+t*5))
   const v=new V().fromBufferAttribute(a,ix).sub(c).multiplyScalar(w).add(c)
   a.setXYZ(ix,v.x,v.y,v.z)
  }
 }
 g.computeVertexNormals()
 return box(p,m,0,0,0,1,1,1,g)
}
export const carapace=form([[-1.24,.009,.012,.57],[-1,.27,.31,.64],[-.61,.436,.45,.69],[-.14,.497,.436,.72],[.24,.432,.365,.735],[.53,.29,.297,.74],[.71,.039,.09,.73]],9,.034,36,27)
export const skull=form([[-.43,.12,.16,0],[-.19,.392,.304,.032],[.052,.419,.322,.036],[.26,.318,.21,.008],[.398,.206,.185,-.018],[.43,.028,.081,-.026]],6,.052,32,20,.82)
export const plate=form([[-.33,.015,.04,.115],[-.22,.268,.136,.072],[-.047,.49,.22,-.03],[.108,.43,.188,-.034],[.147,.183,.126,-.027],[.15,.015,.036,-.013]],8,.064,32,15,.86)
export const valve=form([[-.55,.01,.01,0],[-.46,.38,.33,0],[-.19,.55,.48,0],[.12,.47,.41,0],[.38,.33,.28,0],[.49,.21,.14,0],[.52,.024,.027,0]],9,.069,38,21)
export function feelers(p,bone,dark){
 for(let s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(.22+i*.046),z=.67-i*.123
   tendril(p,i===0?bone:dark,[[x,.66,z],[s*(.54+i*.042),.58,z+.34],[s*(.49+i*.086),.38,z+.63],[s*(.22+i*.19),.28,z+.78]],.046,.015,10,6)
  }
  tendril(p,bone,[[s*.212,.94,.66],[s*.39,1.17,.95],[s*.51,1.235,1.42],[s*.68,1.03,1.69]],.029,.05,16,6,.1)
  for(let j=0;j<6;j++)
   tendril(p,j%2?bone:dark,[[s*.31,.83,.13-j*.17],[s*.48,.715,.08-j*.17],[s*.43,.585,-.15-j*.17]],.056,.13,7,6)
 }
}
const calcite=tissue(0x9a644f,'bone'),black=tissue(0x311126)
const rim=new T.MeshStandardMaterial({color:0xb84321,emissive:0xff4717,emissiveIntensity:.49,roughness:.3})
const spiral=surface(14,48,(a,t)=>{
 const b=12.7*t,r=.046+.34*t*t,tube=(.026+.148*t*t)*(1+.069*sin(41*t*PI+a*.72))
 const d=r+tube*cos(a)
 return [d*cos(b),d*sin(b),.19*(1-t)-tube*sin(a)]
})
// Encrusted shell field. The growth lip continues directly into a flexible feeding crown.
export function reef(p,r){
 const mat=surface(66,20,(a,v)=>{
  const d=(1-v)*(.94+.061*cos(a*7)+.043*sin(a*13))
  const x=d*cos(a),y=d*sin(a)*.86
  return [x,y,.235-.38*d*d+.043*sin(x*17+y*4)*cos(y*23)+.029*sin(a*9)*d]
 })
 box(p,black,0,0,.18,r,r,r,mat)
 for(let i=0;i<18;i++){
  const a=i*2.39996,d=.193*Math.sqrt(i),s=r*(.18+.38*(.5+.5*cos(i*13.31)))
  const x=r*d*cos(a),y=r*d*sin(a)*.86,z=.18+r*(.231-.38*d*d)
  const o=box(p,i%3?calcite:black,x,y,z,s,s,s,spiral)
  o.rotation.set(-.45*d*sin(a),.63*d*cos(a),a)
 }
}
export function polyp(p,r,detail=1){
 const body=group(p)
 const stem=surface(48,28,(a,t)=>{
  const d=(.37+.112*cos(PI*t*2)+.037*sin(a*11+t*3))*(1-.46*t)
  return [d*cos(a),d*sin(a),.46*t]
 })
 box(body,black,0,0,0,1,1,1,stem)
 const ring=box(body,rim,0,0,.46,1,1,1,new T.TorusGeometry(.21,.012,7,48))
 for(let i=0;i<detail*16;i++){
  const a=i*2.39996,d=.25+.108*sin(i*14),q=.58+.176*cos(i*5.71)
  const xy=(t,b,z)=>[t*cos(a+b),t*sin(a+b),z]
  tendril(body,i%3?calcite:black,[xy(d,0,.14),xy(.37,.12,.39),xy(q,.21,.55),xy(q*.83,.33,.68+.12*sin(i))],.047,.18,15,7,.06)
  orb(body,rim,...xy(q*.83,.33,.68+.12*sin(i)),.044,.044,.061)
 }
 batch(body);body.scale.setScalar(r)
 return body
}
