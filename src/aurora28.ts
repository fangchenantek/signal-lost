import {signature} from './keepsake58'
import {swordGlove,armShell} from './glove28'
import * as T from 'three'
import {group,box,tube,glow,orb,batch,V,label} from './art'
import {casting} from './industry'
import {finish} from './materials'
export function aurora(camera){
 const pivot=group(camera),grip=group(pivot),field=group(pivot)
 const ink=finish(0x101928),alloy=finish(0x9dabb9),gold=finish(0xc86d29,'paint')
 tube(grip,ink,0,-.09,0,.07,.29,.07)
 for(let j=0;j<18;j++)tube(grip,j%4?alloy:gold,0,-.226+j*.014,0,.078,.006,.078)
 for(let i=0;i<7;i++)tube(grip,[ink,gold,alloy,'#66fff6'][i%4],0,.016+i*.009,0,.084+i*.003,.008,.084+i*.003)
 for(let s of [-1,1]){
  casting(grip,ink,.048*s,.064,0,.033,.102,.064,.009).rotation.z=-s*.17
  casting(grip,alloy,.054*s,.073,0,.024,.087,.066,.006).rotation.z=-s*.17
  casting(grip,'#5cfff8',s*.054,.072,.034,.006,.041,.003,.001).rotation.z=-s*.17
 }
 for(const [y,d,m] of [[-.235,.074,alloy],[-.238,.062,ink],[-.239,.047,gold],[-.24,.038,ink],[-.241,.016,'#50dbdb']] as const)
  tube(grip,m,0,y,0,d,.004,d)
 swordGlove(grip)
 const upper=group(camera),arm=group(camera),axis=new V(0,1,0),elbow=new V()
 tube(upper,ink,0,.5,0,.191,1,.193)
 for(let i=0;i<5;i++)tube(upper,i===1?gold:ink,0,.09+.18*i,0,.21,.13,.21)
 batch(upper);armShell(arm)
 orb(upper,ink,0,0,0,.202,.202/.38,.202)
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,prong=group(grip);prong.rotation.y=a
  casting(prong,ink,0,.088,.052,.032,.105,.023,.006).rotation.x=.16
  casting(prong,j%2?gold:alloy,0,.101,.067,.021,.087,.011,.004).rotation.x=.16
  casting(prong,'#8effff',0,.094,.075,.008,.048,.004,.001).rotation.x=.16
 }
 for(let y of [.034,.061,.074])box(grip,y===.061?gold:alloy,0,y,0,1,1,1,new T.TorusGeometry(.063,.005,7,48)).rotation.x=1.57
 signature(grip)
 batch(grip)
 const hot=new T.MeshBasicMaterial({color:new T.Color(2.4,4.6,4.7)})
 const halo=new T.MeshBasicMaterial({color:0x01ffc9,transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false})
 field.position.y=.072
 for(let [m,r] of [[hot,.017],[halo,.028],[halo,.038]]){
  box(field,m,0,.56,0,1,1,1,new T.CylinderGeometry(r*.6,r,1.12,18))
  box(field,m,0,1.14,0,1,1,1,new T.ConeGeometry(r*.6,.04,16))
 }
 for(let j=0;j<16;j++)glow(field,0x04ffd6,0,.03+.071*j,0,.22,.23,.46)
 const lamp=new T.PointLight(0x38ffcf,0,4);camera.add(lamp);lamp.position.set(.28,.03,-.88)
 const trail=new T.PlaneGeometry(1,1,1,11),attr=trail.attributes.position
 const ribbon=new T.Mesh(trail,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.08,1.,.77,v.y*v.y*(.048+.16*pow(v.x,5.))*smoothstep(.0,.42,v.x));}'}))
 ribbon.frustumCulled=false;camera.add(ribbon)

 // The hand leads. All tracks share the same rest pose and existing .24 s contact frame.
 // Local wrist centre in the palm mesh. Track coordinates refer to the joint itself.
 const a=.369,b=.4
 const anchor=new V(.083,-.182,.066)
 const rest=[.306,-.224,-.483,.645,.36,.10]
 const times=[-.05,0,.18,.31,.453,.58,.73,.88,1,1.05]
 // Wrist xyz, pitch towards the horizon, screen arc, palm roll.
 const tracks=[
  [[.355,-.145,-.438,.46,-.33,-.17],[.333,-.117,-.514,.63,-.56,-.235],
   [.164,-.145,-.625,1.04,.55,.255],[-.009,-.194,-.604,.953,1.60,1.16],
   [.019,-.253,-.529,.89,1.71,1.34],[.219,-.247,-.482,.73,.79,.68]],
  [[.327,-.231,-.404,.81,.72,.59],[.259,-.192,-.511,1.085,.97,.89],
   [.183,-.107,-.67,1.31,1.013,1.13],[.18,-.11,-.663,1.305,1.016,1.12],
   [.232,-.185,-.558,1.11,.98,.89],[.282,-.231,-.468,.74,.636,.395]],
  [[.169,-.24,-.458,.87,1.12,1.03],[.067,-.218,-.506,.82,1.64,1.41],
   [.193,-.147,-.638,1.13,.47,.34],[.37,-.126,-.596,.981,-1.03,-.57],
   [.411,-.174,-.486,.719,-.986,-.461],[.346,-.217,-.449,.58,-.145,-.12]]
 ]
 const curves=tracks.map(keys=>new T.CubicInterpolant(new Float32Array(times),
  new Float32Array([rest,rest,...keys,rest,rest].flat()),6))
 const wrist=new V(),shoulder=new V(),link=new V(),pole=new V(),reach=new V()
 const lateral=new V(),normal=new V(),joint=new T.Matrix4(),drawOffset=new V()
 const identity=new T.Quaternion(),limit=new T.Quaternion(),neutral=new V(.045,-.108,.052).normalize()
 const tip=new V(),base=new V(),xAxis=new V(1,0,0)
 // Consecutive clips meet at a low guard. A delayed input carries only the
 // remaining recovery weight, so a tap and a held combo share the same animation.
 const guard=[[ -.038,-.022,.032,.262,.461,.54],[-.082,-.028,.021,.264,.536,.621],[0,0,0,0,0,0]]
 const smooth=T.MathUtils.smoothstep
 const recovery=u=>smooth(u,.74,1)*(1-smooth(u,1,1.34))
 function pose(t,u,move,walk,gap=2){
  const v=curves[move].evaluate(Math.min(1,u))
  const tail=recovery(u)
  const carry=move?recovery(gap)*(1-smooth(u,0,.236)):0
  for(let k=0;k<6;k++)v[k]+=guard[move][k]*tail+(move?guard[move-1][k]*carry:0)
  const calm=1-Math.sin(Math.PI*Math.min(u,1))**2
  wrist.set(v[0]+calm*.006*Math.cos(walk*.5),v[1]+calm*(.005*Math.sin(walk)+.003*Math.sin(t*2)),v[2]).add(drawOffset)
  pivot.rotation.set(-v[3],v[5],v[4]+calm*.01*Math.sin(t*2.7),'ZXY')
  // Ease excessive bend into the arm at the ends of the arc.
  solveArm()
  normal.copy(neutral).applyQuaternion(pivot.quaternion)
  const angle=normal.angleTo(link)
  if(angle>.4){
   const excess=angle-.4-.128*Math.tanh((angle-.4)/.128)
   limit.setFromUnitVectors(normal,link)
   limit.slerp(identity,1-excess/angle)
   pivot.quaternion.premultiply(limit)
  }
  pivot.position.copy(anchor).applyQuaternion(pivot.quaternion).negate().add(wrist)
  pivot.updateMatrix()
 }
 function solveArm(){
  // The shoulder is just behind the screen. Keep a fixed-length two-link chain.
  const extension=T.MathUtils.smoothstep(-wrist.z,.485,.66)
  shoulder.set(.258-.058*extension,-.206+.033*extension,.034-.033*extension)
  reach.subVectors(wrist,shoulder)
  const d=reach.length()
  reach.divideScalar(d)
  const along=(d*d+a*a-b*b)/(2*d)
  pole.set(1,-.46+.33*extension,.07)
  pole.addScaledVector(reach,-pole.dot(reach)).normalize()
  elbow.copy(shoulder).addScaledVector(reach,along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
  link.subVectors(elbow,wrist).normalize()
 }
 function placeArm(){
  upper.position.copy(elbow);upper.scale.y=a
  upper.quaternion.setFromUnitVectors(axis,normal.subVectors(shoulder,elbow).normalize())
  link.subVectors(elbow,wrist)
  arm.position.copy(wrist);arm.scale.y=link.length()
  link.normalize()
  // Swing the glove's neutral wrist frame onto the forearm. This avoids the
  // roll flip from projecting a knuckle axis parallel to the elbow direction.
  normal.copy(neutral).applyQuaternion(pivot.quaternion)
  arm.quaternion.setFromUnitVectors(normal,link)
  lateral.copy(xAxis).applyQuaternion(pivot.quaternion).applyQuaternion(arm.quaternion)
  normal.crossVectors(lateral,link).normalize()
  lateral.crossVectors(link,normal).normalize()
  arm.quaternion.setFromRotationMatrix(joint.makeBasis(lateral,link,normal))
 }
 return (enabled,t,u,chain,walk,draw,gap=2,cutPoint=null)=>{
  const move=Math.max(0,chain-1)
  upper.visible=arm.visible=pivot.visible=enabled
  ribbon.visible=enabled&&move!==1&&u>.285&&u<.755
  lamp.intensity=enabled?1.22+2.6*Math.exp(-(((u-.453)/.14)**2)):0
  if(!enabled)return
  drawOffset.set(.045,-.224,.042).multiplyScalar(1-T.MathUtils.smoothstep(draw,0,.19))
  field.scale.y=T.MathUtils.smoothstep(draw,0,.21)
  if(ribbon.visible){
   const length=.011*T.MathUtils.smoothstep(u,.285,.4)*(1-T.MathUtils.smoothstep(u,.61,.755))
   for(let j=0;j<=11;j++){
    pose(t,u-j*length,move,walk,gap)
    base.set(0,.124,0).applyMatrix4(pivot.matrix)
    tip.set(0,1.221,0).applyMatrix4(pivot.matrix)
    attr.setXYZ(j*2,base.x,base.y,base.z);attr.setXYZ(j*2+1,tip.x,tip.y,tip.z)
   }
   attr.needsUpdate=true
  }
  pose(t,u,move,walk,gap)
  if(cutPoint){
   wrist.set(.173,-.177,-.578)
   solveArm()
   // Track the live lock in view space and pivot the saber about the palm.
   const aim=cutPoint.clone().sub(wrist)
   const axis=new V(-anchor.x,1.221-anchor.y,-anchor.z)
   field.scale.y=Math.max(.38,(aim.length()+anchor.y-.072)/1.149)
   axis.y=.072+1.149*field.scale.y-anchor.y
   pivot.quaternion.setFromUnitVectors(axis.normalize(),aim.normalize())
   pivot.position.copy(anchor).applyQuaternion(pivot.quaternion).negate().add(wrist)
   pivot.updateMatrix()
  }
  placeArm()
  lamp.position.set(0,.3,0).applyMatrix4(pivot.matrix)
 }
}
