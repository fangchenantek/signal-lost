import * as T from 'three'
import {at,bevel,black,steel,ice,amber,print,flatten} from './atelier'
import {box,texture} from './art'
import {porcelain54 as porcelain,slate54 as blue,steel54 as nickel} from './service54'
import {throw61,edge61,tooling61} from './petals61'
const PI=Math.PI,D=PI/3,S=T.MathUtils.smoothstep
const cyan=0x7affd6,red=0xff4822,gold=0xffb357
const start=throw61(0)
const uvSpace=1.88,u0=.563,v0=.282

// Manufacture the markings in the coordinate system of one uncut leaf.
// All shutters in the craft share this one small atlas.
function engraving(){
 const map=texture(1024,1024,(ctx,w,h)=>{
  const g=ctx.createLinearGradient(0,80,w,640)
  g.addColorStop(0,'#728295');g.addColorStop(.63,'#a0acb5');g.addColorStop(1,'#576679')
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
  ctx.translate(w*u0/uvSpace,h*(1-v0/uvSpace));ctx.scale(w/uvSpace,-h/uvSpace)
  const polar=(r,f)=>{
   const edge=edge61(start,r),a=edge.lo+D*f
   return [r*Math.cos(a),r*Math.sin(a)]
  }
  const band=(color,r0,r1,a,b,w0=0,w1=0)=>{
   ctx.beginPath()
   for(let j=0;j<=40;j++){
    const q=j/40,r=r0+(r1-r0)*q
    const [x,y]=polar(r,a+w0*q);if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y)
   }
   for(let j=1;j<=17;j++){const [x,y]=polar(r1,a+w0+(b+w1-a-w0)*j/17);ctx.lineTo(x,y)}
   for(let j=40;j>=0;j--){
    const q=j/40,[x,y]=polar(r0+(r1-r0)*q,b+w1*q)
    ctx.lineTo(x,y)
   }
   ctx.closePath();ctx.fillStyle=color;ctx.fill()
  }
  const track=(c,r0,r1,a,b)=>{
   ctx.beginPath()
   for(let j=0;j<=22;j++){const [x,y]=polar(r0,a+(b-a)*j/22);if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
   for(let j=22;j>=0;j--){const [x,y]=polar(r1,a+(b-a)*j/22);ctx.lineTo(x,y)}
   ctx.fillStyle=c;ctx.fill()
  }
  const dot=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fillStyle=c;ctx.fill()}
  band('#233141',.023,1.05,-.076,.99)
  band('#526270',.057,1.05,.037,.936)
  band('#c9d6de',.094,1.03,.153,.917)
  band('#6c7d87',.154,1.024,.253,.837)
  band('#162a3b',.165,1.012,.266,.818)
  band('#d9e4e7',.19,1.005,.322,.781)
  band('#9dabb4',.218,.964,.368,.741)
  band('#1b2938',.025,1.048,-.034,.142)
  band('#e17739',.135,.988,.07,.128,-.033,-.033)
  band('#fbdcb8',.363,.72,.056,.071)
  band('#eaf4fa',.305,.877,.899,.937)
  track('#344557',.201,.256,.285,.915)
  track('#eff4f5',.218,.234,.331,.798)
  track('#233241',.357,.409,.357,.783)
  track('#de7927',.368,.397,.365,.764)
  track('#152437',.595,.736,.344,.751)
  track('#637582',.609,.724,.362,.737)
  for(let i=0;i<7;i++)track('#1d2a36',.613+i*.016,.623+i*.016,.389,.716)
  for(let j=0;j<3;j++)track(j===1?'#b34f20':'#222e3c',.848+j*.026,.865+j*.026,.34,.82)
  for(const [r,a] of [[.493,.47],[.493,.63],[.792,.405],[.792,.694],[.96,.56]]){
   const [x,y]=polar(r,a)
   dot(x,y,.022,'#48565f');dot(x,y,.018,'#192531');dot(x,y+.002,.012,'#c3c9c6');dot(x,y,.006,'#273646')
  }
  dot(0,0,.122,'#6a7986');dot(0,0,.099,'#0f2030');dot(0,0,.064,'#f6be76');dot(0,0,.051,'#172c3d')
  // Fine parallel tool marks. No random generator shared with gameplay.
  ctx.globalAlpha=.064
  for(let j=0;j<960;j++){
   ctx.fillStyle=j%2?'#121b23':'#ebf3f7'
   ctx.fillRect(-.54,-.18+.0017*j,2,.00026+.00071*(.5+.5*Math.cos(j*37.3)))
  }
 })
 return new T.MeshStandardMaterial({map,color:0xf6f7f5,side:T.DoubleSide,roughness:.5,metalness:.4,vertexColors:true,emissiveMap:map,emissive:0x273847})
}
let brushed:T.MeshStandardMaterial
let stationary:ReturnType<typeof surfaces>|undefined
// One watertight front and back silhouette, bevelled seams and a cylindrical
// throat. The concealed part is clipped analytically under the annular seal.
function surfaces(steps:number,n:number){
 const geom=new T.BufferGeometry(),idx=[]
 const verts=(steps+1)*(n+1)*6
 const pos=new T.BufferAttribute(new Float32Array(verts*3),3)
 const norm=new T.BufferAttribute(new Float32Array(verts*3),3)
 const uv=new T.BufferAttribute(new Float32Array(verts*2),2)
 const colors=new T.BufferAttribute(new Float32Array(verts*3),3)
 const frame=(u:number)=>{
  const swing=throw61(u)
  let v=0
  for(let k=0;k<=steps;k++){
   const portion=k/steps,r=u+(1.01-u)*portion*portion
   const {lo,hi}=edge61(swing,r)
   const inset=Math.min((hi-lo)*.212,.018/Math.max(.001,r))
   const a0=lo+inset,a1=hi-inset
   for(let j=0;j<=n;j++){
    const a=j===0?lo:j===n?hi:a0+(a1-a0)*(j-1)/(n-2)
    const [x,y]=tooling61(swing,Math.cos(a)*r,Math.sin(a)*r)
    for(let i=0;i<6;i++,v++){
     const angle=a+i*D,cs=Math.cos(angle),sn=Math.sin(angle)
     const edge=j===0||j===n,lip=k===0&&u>.002
     const z=lip?-.042:edge?-.014:.009
     const l=lip?.11:edge?.126:j===1?1.3:j===n-1?.6:1
     const tilt=lip?-.7:edge?0:j===1?-.29:j===n-1?.38:0
     pos.setXYZ(v,r*cs,r*sn,z)
     norm.setXYZ(v,-tilt*sn,tilt*cs,Math.sqrt(1-tilt*tilt))
     colors.setXYZ(v,l,l,l)
     uv.setXY(v,(x+u0)/uvSpace,(y+v0)/uvSpace)
    }
   }
  }
  pos.needsUpdate=uv.needsUpdate=colors.needsUpdate=norm.needsUpdate=true
 }
 for(let k=0;k<steps;k++)for(let j=0;j<n;j++)for(let i=0;i<6;i++){
  const a=6*(k*(n+1)+j)+i,b=a+6*(n+1)
  idx.push(a,b,b+6,a,b+6,a+6)
 }
 frame(0)
 geom.setIndex(idx);geom.setAttribute('position',pos);geom.setAttribute('normal',norm)
 geom.setAttribute('uv',uv);geom.setAttribute('color',colors)
 geom.boundingSphere=new T.Sphere(new T.Vector3(),1.02)
 return {geom,frame}
}
export function iris61(parent,x,y,z,r,id='',turn=0,fixed=false,alarm=false){
 const g=at(parent,x,y,z,turn)
 g.scale.setScalar(r)
 const rim=at(g,0,0,0),collar=at(g,0,0,0)
 const gauge=new T.MeshBasicMaterial({color:alarm?red:gold})
 const circles=(p,m,a,b,depth,start=0,len=PI*2)=>{
  const geo=new T.RingGeometry(a,b,Math.max(4,Math.round(112*len/(PI*2))),1,start,len)
  return box(p,m,0,0,depth,1,1,1,geo)
 }
 const sealing=(m,a,b,depth)=>box(rim,m,0,0,depth,1,1,1,new T.TorusGeometry(a,b,8,80))
 const gasket=box(rim,black,0,0,0,1,1,1,new T.CylinderGeometry(1.016,1.016,.164,88,1,true))
 gasket.rotation.x=PI/2
 const inside=black.clone();inside.side=T.DoubleSide;gasket.material=inside
 for(const s of [-1,1]){
  const side=at(rim,0,0,0,s<0?PI:0)
  circles(side,blue,.998,1.207,.063)
  circles(side,nickel,1.067,1.183,.071)
  circles(side,black,1.006,1.052,.077)
  sealing(steel,1.194,.033,.055*s)
  sealing(black,1.036,.024,.075*s)
 }
 for(let i=0;i<12;i++){
  const a=i*D/2
  circles(collar,i%3?porcelain:nickel,1.091,1.168,.089,a+.008,D/2-.016)
  circles(collar,blue,1.108,1.147,.092,a+.052,D/2-.104)
  circles(collar,gauge,1.021,1.035,.104,a+.039,D/2-.078)
  if(!fixed){
   const q=at(rim,0,0,0);q.rotation.z=a
   bevel(q,black,0,1.137,.108,.063,.132,.054,.01)
   bevel(q,i%2?nickel:0xe56e2d,0,1.126,.134,.046,.096,.038,.008)
   for(let j=-1;j<=1;j++)box(q,black,0,1.12+.022*j,.154,.035,.009,.006)
   for(let j=0;j<4;j++)circles(collar,i%3===0?amber:ice,1.117,1.134,.095,a+.097+j*.035,.019)
  }
 }
 if(id){
  bevel(rim,black,0,1.059,.123,.673,.197,.079,.03)
  print(rim,id,0,1.055,.168,.588,.144,'#e5f7ff','#111f30')
 }
 flatten(rim);flatten(collar)
 const profile=fixed?(stationary??=surfaces(17,9)):surfaces(36,13)
 const blades=new T.Mesh(profile.geom,brushed??=engraving());g.add(blades)
 let last=-1
 function open(q:number){
  if(fixed||last===q)return
  last=q
  const travel=S(q,.045,.96)
  collar.rotation.z=-.235*S(q,0,.43)+.033*S(q,.86,1)
  gauge.color.setHex(q<.159?(alarm?red:gold):q>.882?cyan:0xfff4ce)
  blades.visible=travel<.9998
  if(blades.visible)profile.frame(travel)
 }
 return {root:g,open,clear:()=>last>.96}
}

// Bulkheads continue right up to the circular gasket on both sides. No
// square holes in the corners, even from a low or off-axis viewpoint.
export function port61(g,x,y,z,w,h,r,mat=blue){
 const s=new T.Shape()
 s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2)
 s.lineTo(-w/2,h/2);s.closePath()
 const hole=new T.Path();hole.absarc(0,0,r,0,2*PI,true);s.holes.push(hole)
 return box(g,mat,x,y,z,1,1,1,new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:false,curveSegments:48}))
}
