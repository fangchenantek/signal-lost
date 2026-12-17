import * as T from 'three'
import {box,tube,glow} from './art'
import {at,bevel,black,steel,flatten,ice,amber,print,lamp,pipe} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
const P=Math.PI,S=T.MathUtils.smoothstep,orange=0xd45b23
const ring=(p,m,z,r,w=.043)=>box(p,m,0,0,z,1,1,1,new T.TorusGeometry(r,w,10,64))
function skin(p,m,z,r,d){
 const a=box(p,m,0,0,z,1,1,1,new T.CylinderGeometry(r,r,d,60,1,true))
 a.rotation.x=P/2;return a
}
export function airlock(scene){
 const hull=at(scene,0,0,0),hose=at(scene,0,0,-.91),lock=at(scene,0,0,0)
 const gasket=new T.MeshStandardMaterial({color:0x213044,side:T.DoubleSide,roughness:.38})
 // Pressurized tunnel between z=-0.91 and the rescue collar at z=-3.94.
 skin(hose,gasket,-.5,1.112,1.011)
 const folds=[]
 for(let j=0;j<17;j++){
  const b=at(scene,0,0,0)
  ring(b,j%4===0?alloy:steel,0,j%4===0?1.178:1.144,j%4===0?.063:.043)
  if(j%4===0)ring(b,j===16?amber:ice,-.034,1.216,.013)
  folds.push(b)
 }
 for(let j=0;j<24;j++){
  const a=at(hull,0,0,0);a.rotation.z=j*P/12
  bevel(a,j%3?steel:enamel,0,2.08,.278,.513,1.002,.723)
  bevel(a,black,0,3.278,.787,.734,1.58,.799)
  box(a,j%3?ice:amber,0,2.717,.373,.49,.079,.058)
  for(let i=0;i<4;i++)box(a,steel,0,2.97+.17*i,.364,.47,.045,.051)
 }
 skin(hull,black,.817,2.526,1.82);ring(hull,alloy,.072,2.511,.102);ring(hull,enamel,.974,3.91,.267)
 for(let j=0;j<12;j++){
  const a=at(lock,0,0,0);a.rotation.z=j*P/6
  bevel(a,j%3===0?orange:ceramic,0,1.183,0,.371,.176,.285)
  bevel(a,black,0,1.24,-.156,.251,.102,.137)
  box(a,ice,0,1.293,-.014,.21,.018,.071)
  for(let s of [-1,1])tube(a,steel,s*.121,1.277,.068,.041,.061,.041)
 }
 ring(lock,steel,0,1.142,.113);ring(lock,black,-.139,1.084,.069)
 flatten(lock);flatten(hull)
 const {interior,cam,hatches,ready}=passage()
 return {
  extend(u){
   const k=S(u,3.11,6.13),len=.193+2.635*k
   hose.scale.z=len
   folds.forEach((b,i)=>{b.position.z=-.91-len*i/16;b.visible=i%4===0||k>.121})
   lock.position.z=-.91-len;lock.rotation.z=.2618*S(u,6.13,7.91)
   lock.position.z-=.039*S(u,7.76,8.301)
  },
  inside(renderer,u){
   const k=S(u,4.82,6.13)
   for(const [h,s,z] of hatches)h.position.x=z< -2?0:s*k*1.188
   ready.color.setHex(u<4.51?0xff6031:0x42ffbf)
   ready.intensity=u<4.51?1.5+.77*Math.sin(10*u):1.95
   cam.position.set(.057,.178,1.214-2.928*S(u,5.97,8.71))
   cam.lookAt(0,.039,-3.95);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
   renderer.render(interior,cam)
  }}
}

export function passage(){
 const gasket=new T.MeshStandardMaterial({color:0x213044,side:T.DoubleSide,roughness:.38})
 const interior=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.025,50)
 interior.background=new T.Color(0x0a1522)
 interior.add(new T.HemisphereLight(0xc8eaff,0x6891bd,1.74))
 const hall=at(interior,0,0,0),hatches=[]
 for(let j=0;j<17;j++){
  const z=-.906-j*.19
  ring(hall,j%4===0?enamel:steel,z,1.102,.049)
  for(let s of [-1,1]){
   bevel(hall,alloy,s*.794,-.023,z,.093,.073,.192)
   if(j%2===0)box(hall,ice,s*.817,-.006,z,.037,.077,.126)
  }
  bevel(hall,j%4?steel:enamel,0,-.921,z,1.25,.104,.187)
  box(hall,black,0,-.865,z,.57,.015,.075)
 }
 skin(hall,gasket,-2.426,1.151,3.242)
 for(const z of [-.732,-3.934]){
  ring(hall,ceramic,z,1.102,.149);ring(hall,black,z+.135,1.044,.057)
  for(let s of [-1,1]){
   const leaf=at(interior,0,0,z)
   hatches.push([leaf,s,z])
   bevel(leaf,enamel,.597*s,0,0,1.194,2.13,.167,.045)
   bevel(leaf,steel,s*.469,0,.079,.698,1.534,.063,.031)
   bevel(leaf,black,s*.41,0,.132,.627,.719,.063)
   box(leaf,amber,s*.098,0,.117,.015,1.437,.016)
   for(let j=0;j<7;j++)box(leaf,black,s*.464,-.671+j*.033,.115,.441,.014,.024)
   print(leaf,s<0?(z< -2?'01':'NE'):(z< -2?'救生舱':'外闸'),s*.405,.113,.172,.537,.244,ice)
   print(leaf,s<0?'P R E S S U R E':'联锁',s*.405,-.122,.172,.413,.132,amber)
   flatten(leaf)
  }
 }
 for(let s of [-1,1]){
  pipe(hall,orange,[[s*.854,-.24,-.928],[s*.939,-.156,-1.27],[s*.939,-.156,-3.66],[s*.846,-.239,-3.917]],.036)
  box(hall,ice,s*.419,.941,-2.44,.118,.046,2.856)
  bevel(hall,black,s*1.758,0,-.842,1.24,3,.243)
  bevel(hall,steel,0,s*1.571,-.877,2.782,1.01,.208)
  box(hall,ice,s*1.265,0,-.618,.034,1.713,.065)
 }
 for(let j=0;j<3;j++)ring(hall,steel,.126+j*.524,1.317,.127)
 bevel(hall,steel,0,-.909,.632,2.43,.071,2.86)
 lamp(interior,0xbfefff,0,.612,-2.294,4.33,5)
 lamp(interior,0xffa769,0,.45,1.04,3.72,4.83)
 const ready=lamp(interior,0x42ffbf,0,.42,-.45,1.4,4)
 flatten(hall)

 return {interior,cam,hatches,ready}
}
