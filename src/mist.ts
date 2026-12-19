import * as T from 'three'
import {V,box,group,batch,tube,texture} from './art'
import {pipe} from './industry'
import {finish} from './materials'
const smooth=T.MathUtils.smoothstep
export function mist(dorm){
 const rail=group(dorm),fog=group(dorm),chrome=finish(0x8395a2),red=finish(0xd44224,'paint')
 pipe(rail,red,[[77,5.39,66.33],[79,5.39,66.33],[82,5.39,66.33],[82,5.39,78.67]],.092)
 const haze=texture(128,128,c=>{
  for(let i=0;i<72;i++){
   const a=i*2.39996,r=30*Math.sqrt(i/72),x=64+r*Math.cos(a),y=64+r*Math.sin(a)
   const g=c.createRadialGradient(x,y,0,x,y,33)
   g.addColorStop(0,'#ffffff2a');g.addColorStop(.6,'#d8eaff0a');g.addColorStop(1,'#ffffff00')
   c.fillStyle=g;c.fillRect(0,0,128,128)
  }
 })
 const clouds=[],points=[]
 for(let j=0;j<6;j++){
  const z=66.9+j*2.05
  for(let [y,r,h,m] of [[5.36,.299,.14,chrome],[5.14,.11,.44,chrome],[4.954,.23,.151,red],[4.868,.311,.043,chrome],[4.812,.184,.081,'#82edff']])tube(rail,m,82,y,z,r,h,r)
  for(let i=0;i<31;i++){
   const o=new T.Sprite(new T.SpriteMaterial({map:haze,transparent:true,depthWrite:false,color:0xc6e2f5}))
   fog.add(o);clouds.push({o,z,i,j})
  }
  for(let i=0;i<460;i++)points.push(new V(82,4.8,z))
 }
 batch(rail)
 const geo=new T.BufferGeometry().setFromPoints(points),spray=new T.Points(geo,new T.PointsMaterial({transparent:true,color:0xd4f5ff,depthWrite:false,size:.023}))
 spray.frustumCulled=false;fog.add(spray)
 return (age,eye)=>{
  fog.visible=age>0&&age<17
  if(!fog.visible)return
  const fill=smooth(age,0,1.17)*(1-smooth(age,4,6.8))
  spray.visible=fill>.004;spray.material.opacity=fill*.65
  const pos=geo.attributes.position
  if(spray.visible)for(let i=0;i<points.length;i++){
   const f=(age*1.19+i*.618)%1,a=i*2.4,r=f*(.59+.84*Math.cos(i*14.65))
   pos.setXYZ(i,82+r*Math.cos(a),4.8-f*4.67,66.9+Math.floor(i/460)*2.05+r*Math.sin(a))
  }
  if(spray.visible)pos.needsUpdate=true
  // Foam settles below eye level after the nozzles close. A few wisps
  // remain under the ceiling. Avoid camera-filling sprites at arm's reach.
  const fall=smooth(age,3.1,7.45)
  const veil=1-smooth(age,5.3,17)
  for(let {o,z,i,j} of clouds){
   const a=i*2.4+j*1.7+age*.19
   const low=i>15,f=low?smooth(age,.66,3.64):(age*.91+i*.618)%1
   const r=low?f*(2+Math.sin(i*7)):(.21+.64*Math.sin(i*6.26+j))*f
   const width=low?4.8: .32+2.21*f
   if(!low&&!spray.visible){o.visible=false;continue}
   const drift=1+Math.sin(i*4+age*.45)
   const band=i%3===0?3.3+.53*drift:i%3===1?.15+.21*drift:.41+drift
   const y=low?T.MathUtils.lerp(.38+1.54*drift,band,fall):4.78-f*4.6
   o.position.set(82+r*Math.cos(a),y,z+r*Math.sin(a))
   o.scale.set(width,width*(low?.81-.34*fall:1.48),1)
   o.material.rotation=a*(low?1-.963*fall:1)
   const distance=Math.hypot(eye.x-o.position.x,eye.y-y,eye.z-o.position.z)
   const clear=.12+.88*smooth(distance,.18,low?5.81:2.91)
   o.material.opacity=clear*(low?.148*f*veil:.47*fill*(1-f*.69)*smooth(age,0,f+.001))
   o.visible=o.material.opacity>.002
  }
 }
}
