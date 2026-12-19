import {T,at,P,glow,box,orb,pipe,silver,coal,copper,texture,flatten,bevel,link} from './hull53'
import {exhaust} from './exhaust57'
import {cruiser,steeringPorts} from './newEarth53'
import {returnBoat} from './return53'
import {reflections} from './materials'
import {sky} from './art'
const cinder=texture(384,256,(c,w,h)=>{
 const g=c.createRadialGradient(192,128,41,192,128,185)
 g.addColorStop(0,'#05080a');g.addColorStop(.35,'#24150e');g.addColorStop(.59,'#261811c7');g.addColorStop(.9,'#502d1209');g.addColorStop(1,'#0000')
 c.scale(1,.66);c.fillStyle=g;c.fillRect(0,0,w,w)
 for(let j=0;j<3700;j++){
  const a=j*2.4,r=169*Math.sin(1.74*j)
  c.fillStyle=j%4?'#00000047':'#ad51111b'
  c.fillRect(191+r*Math.cos(a),188+r*Math.sin(a),1+(j%31)*.5,1.7)
 }
})
const burn=new T.MeshBasicMaterial({map:cinder,transparent:true,depthWrite:false})
const char=new T.MeshStandardMaterial({color:0x181311,roughness:.94})
function breach(parent,x,y,z,r,a){
 const b=at(parent,x,y,z)
 b.rotation.x=a;b.scale.setScalar(r)
 box(b,burn,0,0,0,12,6.5,1,new T.PlaneGeometry())
 orb(b,char,0,0,.104,6.5,2.934,.354)
 for(let j=0;j<31;j++){
  const t=2*P*j/31,l=1+.158*Math.sin(j*7.91)
  const o=at(b,3.026*Math.sin(t)*l,1.29*Math.cos(t)*l,.142)
  o.rotation.set(.56*Math.sin(j*8.22),.32*Math.cos(j*6.777),-.58*t,'ZYX')
  box(o,j%4?coal:silver,0,0,0,.461+.351*Math.sin(j)**2,.349,.143)
  if(j%3===0)box(o,'#ff601e',0,.081,.082,.261,.043,.03)
 }
 for(let j=0;j<11;j++){
  const y=.8*Math.sin(j*4.642)
  link(b,j%4?coal:copper,[-2.71,y-.53,.241],[-1.246+.68*Math.cos(j*4.13),y+.161,.36],.082)
  link(b,j%3?coal:'#ff8734',[.89+.507*Math.cos(j*3),y,.261],[2.55,y+.221,.268],.063)
 }
 for(let j=0;j<4;j++)pipe(b,j%3?silver:coal,[[-2.828,.42,.227],[-1.96,.524,.73+j*.082],[.322,.399,1.103+j*.14],[1.103,.195,.541]],.057)
 const heat=glow(b,0xff5214,.207,.021,.491,4.63,2.21,.7)
 const flare=glow(b,0xffab36,1.169,-.123,.451,1.386,.447,.9)
 return t=>{
  heat.material.opacity=.23+.26*Math.sin(t*7.78)**2+.22*Math.cos(24*t)**4
  flare.material.opacity=.16+.73*Math.sin(16*t)**8
 }
}
export function fleet55(scene){
 const backdrop=sky(scene);reflections(scene);scene.environmentIntensity=.47
 const sun=new T.DirectionalLight(0xffe9cd,3.54),rim=new T.DirectionalLight(0x83caff,2.04)
 sun.position.set(-3,7,3);rim.position.set(4,.81,-4)
 scene.add(sun,rim,new T.HemisphereLight(0xc5e6ff,0x3b4352,.59))
 const root=at(scene,0,0,0),model=at(root,0,0,0)
 model.scale.setScalar(.053)
 const body=cruiser(model)
 const ferry=returnBoat(model,true,true)
 ferry.root.position.set(-3,0,12.65);ferry.plumes.visible=false
 const damage=at(model,0,0,0)
 const pulses=[breach(damage,-56,3.756,14.17,1.42,-.191),breach(damage,58,8.45,12.05,.94,-.454),breach(damage,-41,10.426,1.47,1.02,-1.45)]
 flatten(damage)
 const jets=[],rudder=[]
 for(let s of [-1,1])for(let d of [-1,1]){
  jets.push(exhaust(at(model,85.52,6.61*s,8.22*d),3.91,58,1.17*s+.22*d))
 }
 for(const [x,y,z] of steeringPorts)for(const side of [-1,1])for(let i=-1;i<=1;i++){
  const port=at(model,x+side*i*2.207,y,side*(z+1.463),-side*P/2)
  port.rotation.y+=.103*i
  rudder.push({push:exhaust(port,.782,21.16-i*2.4,x+i*.43,true),brake:x*side<0,i})
 }
 root.userData.hull55=()=>{
  const frame=at(new T.Group(),0,0,0)
  frame.add(body.staticHull.clone(),damage.clone())
  return frame
 }
 // Render the same release from the outside. +Z is starboard.
 const launchCam=new T.PerspectiveCamera(38,1,.04,230)
 root.userData.depart=(renderer,t,inspect=false)=>{
  const u=inspect?0:T.MathUtils.clamp((t-.85)*2.56,0,16),smooth=T.MathUtils.smoothstep
  const f=smooth(u,6.21,14.64),v=smooth(u,10.2,16),zoom=smooth(u,2.32,6.921)
  root.userData.distress(t);body.draw(u)
  root.position.set(0,0,0);root.rotation.set(0,0,0);root.scale.setScalar(1)
  ferry.root.position.set(-3-v*15,1.45*v,12.65+f*21+v*8)
  ferry.root.rotation.set(.083*v,.47*v,0);ferry.plumes.visible=u>10.36
  ferry.thrust(t,smooth(u,10.36,14.2))
  const aim=new T.Vector3(3.16-6.16*zoom-v*7,3.66*(1-zoom),12.65+18.9*f+7*v)
  launchCam.position.set(1.6-16.67*zoom-43*v,2.42+5.58*zoom+8*f+4*v,24.3+30.42*zoom+17*f+12*v).multiplyScalar(.053)
  if(!inspect&&t>7.1){
   // Hold the camera near the ship as the ferry accelerates away across the limb.
   const d=t-7.1,k=smooth(d,0,5.6),r=3.7*d+2.61*d*d
   ferry.root.position.set(-18-.86*r,1.45+.17*r,41.65+.57*r)
   ferry.root.rotation.set(.083,.47+.137*k,-.063*k)
   launchCam.position.set(-58.07+87*k,20+13*k,83.72+12*k).multiplyScalar(.053)
   aim.set(-13-.52*r,1+.116*r,38.55+.385*r)
  }
  if(inspect){
   const close=smooth(t,7.72,10)
   launchCam.position.set(6.82-close*1.23,5.55-close*.64,21.31-close*.85).multiplyScalar(.053)
   aim.set(3.95,4.11,14.32)
  }
  launchCam.lookAt(aim.multiplyScalar(.053))
  launchCam.aspect=innerWidth/innerHeight;launchCam.updateProjectionMatrix()
  // Use the camera-facing portion of the projected orbit sky for this tracking shot.
  const old=backdrop.quaternion.clone()
  backdrop.quaternion.copy(launchCam.quaternion)
  backdrop.rotateX(-.27);backdrop.rotateY(.13-.34*smooth(t,5.6,15.6));backdrop.rotateZ(.42-.32*smooth(t,3.1,15.6))
  backdrop.position.copy(launchCam.position)
  renderer.render(scene,launchCam)
  backdrop.quaternion.copy(old);backdrop.position.set(0,0,0)
 }
 root.userData.distress=(t,empty=false,turn=false)=>{
  ferry.root.position.set(-3,0,12.65);ferry.root.rotation.set(0,0,0);ferry.plumes.visible=false
  ferry.root.visible=!empty;body.draw(empty?12:0)
  pulses.forEach((fn,i)=>fn(t+i))
  const S=T.MathUtils.smoothstep
  const throttle=turn?.105+.895*S(t,6.96,9.18):empty?.62:.75+.055*Math.sin(t*1.6)
  jets.forEach((run,i)=>run(t,throttle*(i===3&&!turn?.48+.23*Math.sin(t*4):1)))
  rudder.forEach(({push,brake,i})=>{
   const u=t-(brake?5.25:.24)-.1*(i+1)
   const end=brake?2.19:3.28
   const power=S(u,0,.31)*(1-S(u,end-.76,end))*(.87+.095*Math.sin(13*u)+.041*Math.sin(31*u+i))
   push(t,turn&&u>0?power:0)
  })
 }
 root.rotation.set(.29,.85,.19)
 return root
}
