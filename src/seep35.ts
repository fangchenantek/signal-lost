import * as T from 'three'
import {box,tube,texture,V} from './art'
import {at,steel,pipe,black,brass} from './atelier'
// A split return bend sprays the deck below pump two.
export function seep(root){
 const g=at(root,61.56,0,-20.14)
 const mat=new T.MeshPhysicalMaterial({color:0x245d69,transparent:true,opacity:.72,roughness:.12,clearcoat:1,depthWrite:false,metalness:.32})
 const mask=texture(512,512,c=>{
  c.filter='blur(3px)'
  c.fillStyle='#fff'
  for(let i=0;i<233;i++){
   const a=i*2.4,r=199*Math.sin(i*48.31),d=4+41*Math.cos(i*51)**4+76*(1-Math.abs(r/208))
   c.beginPath();c.ellipse(256+Math.sin(a)*r,256+Math.cos(a)*r,d,d*.61,a,0,7);c.fill()
  }
 })
 mat.map=mask;mat.bumpMap=mask;mat.bumpScale=.018
 const pool=box(g,mat,0,.014,.19,6.41,3.82,1,new T.PlaneGeometry());pool.rotation.x=-Math.PI/2
 pipe(g,steel,[[0,1.041,-1.82],[0,1.041,-1.21],[0,.99,-1.013],[0,.84,-.96]],.093)
 for(const y of [.88,.802])tube(g,y>.83?black:brass,0,y,-.96,.261,.066,.261)
 const mist=new T.MeshBasicMaterial({color:0xcdfbff,transparent:true,opacity:.32,depthWrite:false})
 const drops=new T.BufferGeometry(),v=new T.Float32BufferAttribute(new Float32Array(128*6),3)
 drops.setAttribute('position',v)
 const stream=new T.LineSegments(drops,new T.LineBasicMaterial({color:0x91e9ff,transparent:true,opacity:.51,depthWrite:false}))
 stream.frustumCulled=false;g.add(stream)
 const rings=Array.from({length:8},()=>box(g,mist,0,.019,0,1,1,1,new T.RingGeometry(.959,1,52)))
 return t=>{
  for(let i=0;i<128;i++)for(let j=0;j<2;j++){
   const q=(t*2.6+.3837*i)%1+j*.083
   v.setXYZ(i*2+j,.231*Math.sin(i*36)*q,.792-.25*q-.56*q*q,-.964+q*(.927+.21*Math.cos(i*8)+.147*Math.sin(t*5)))
  }
  v.needsUpdate=true
  rings.forEach((o,i)=>{
   const r=(t*1.38+i/8)%1
   o.rotation.x=-Math.PI/2;o.position.x=.257*Math.sin(i*4);o.position.z=.26*Math.cos(i*2)
   o.scale.setScalar(.29*r+.013)
  })
 }
}
