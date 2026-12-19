import * as T from 'three'
import {box,glow,V,texture} from './art'
import {at} from './atelier'
const S=T.MathUtils.smoothstep,P=Math.PI
export const fireAt=14.6,impactAt=15.51,cutAt=24.4
// Keep the blast deterministic across frame rates and checkpoint restores.
export function nova(scene){
 const root=at(scene,0,0,0),flares=[],clouds=[],waves=[]
 let seed=37
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const direction=()=>new V().setFromSphericalCoords(1,Math.acos(rnd()*2-1),rnd()*P*2)
 const field=texture(256,256,c=>{
  const a=c.createImageData(256,256)
  for(let i=0;i<a.data.length;i+=4){const v=rnd()*255;a.data.set([v,v,v,255],i)}
  c.putImageData(a,0,0)
 })
 field.wrapS=field.wrapT=T.RepeatWrapping;field.colorSpace=T.NoColorSpace
 field.anisotropy=1;field.minFilter=T.LinearFilter
 const fire=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{map:{value:field},age:{value:0},offset:{value:0}},
  vertexShader:`varying vec3 pos,n;uniform float age,offset;
  void main(){
   pos=position;n=normalMatrix*normal;
   vec3 p=position*(1.+.061*sin(position.y*10.+offset)*cos(position.x*11.-age*3.)+.04*cos(position.z*23.+offset));
   p+=age*.21*sin(position.yzx*9.+offset+age*1.8)*cos(position.zxy*6.+offset);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`varying vec3 pos,n;uniform float age,offset;uniform sampler2D map;
  float noise3(vec3 p){
   vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   vec2 k=i.xy+f.xy+vec2(37.,17.)*i.z+.5;
   return mix(texture2D(map,k/256.).x,texture2D(map,(k+vec2(37.,17.))/256.).x,f.z);
  }
  void main(){
   vec3 p=pos*(2.8+age*3.)+offset;
   float a=noise3(p+age);
   float f=.52*a+.27*noise3(p*2.31-a*2.)+.13*noise3(p*5.4+age)+.08*noise3(p*13.);
   float edge=smoothstep(.02,.68,abs(normalize(n).z)+.65*(f-.54));
   edge*=1.-smoothstep(.31,.77,age)*(1.-smoothstep(.39,.57,f));
   float heat=clamp(2.44*f-.57+edge*.26-age*1.01,0.,1.);
   vec3 c=mix(vec3(.28,.033,.003),vec3(1.,.193,.012),smoothstep(.05,.48,heat));
   c=mix(c,vec3(1.,.69,.14),smoothstep(.46,.79,heat));
   c=mix(c,vec3(1.,.987,.816),smoothstep(.78,1.,heat));
   gl_FragColor=vec4(c,edge*.74*smoothstep(.07,.62,heat)*(1.-smoothstep(.64,1.,age)));
  }`})
 const sph=new T.SphereGeometry(1,40,27)
 for(let i=0;i<38;i++){
  const m=fire.clone();m.uniforms.map.value=field;m.uniforms.offset.value=rnd()*87
  const mesh=new T.Mesh(sph,m);root.add(mesh)
  const late=i>24
  clouds.push({mesh,d:direction(),r:i?1.32+rnd()*2.84:6.44,reach:i?2+rnd()*(late?13:6):0,
   delay:i?(late?.48+1.06*rnd():.075+.31*rnd()):0,life:i?1.24+3.13*rnd():3.72})
 }
 const flare=(color,w,h,life,delay=0)=>{
  const o=glow(root,color,0,0,0,w,h,1);o.material.depthTest=false;o.renderOrder=6
  flares.push({o,w,h,life,delay})
 }
 flare(0xacffff,105,105,.39);flare(0xffffff,176,2.67,1.65);flare(0x69dcff,134,7.43,1.01)
 flare(0xff6924,56,34,3.26,.23);flare(0xffb152,104,.812,3.9,.28)
 for(let i=0;i<3;i++){
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
   uniforms:{power:{value:1},tint:{value:new T.Vector3(...(i===1?[1,.42,.12]:[.24,.79,1]))}},
   vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 p;uniform float power;uniform vec3 tint;void main(){
    float r=length(p),d=1.-r,a=atan(p.y,p.x);
    float b=exp(-220.*abs(d-.027))+.39*exp(-d*12.)*(.66+.34*sin(81.*a+54.*r));
    gl_FragColor=vec4(tint,power*b);
   }`})
  const ring=box(root,m,0,0,0,1,1,1,new T.RingGeometry(.15,1,192))
  ring.rotation.order='ZYX';ring.rotation.set(1.188+i*.057,.34,-.28)
  waves.push(ring)
 }
 const vertices=[],motion=[],colors=[]
 for(let j=0;j<4300;j++){
  const d=direction().multiplyScalar(4+36*rnd()**3)
  if(j%5===0)d.y*=.18
  const k=rnd(),h=j%4===0,delay=rnd()*.51,life=1.1+5.4*rnd()
  for(let n=0;n<2;n++){
   vertices.push(...d.toArray());motion.push(delay,life,n*(.004+k**6*.13))
   colors.push(...(h?[.45,.88,1]:[1,.26+.66*k,.08+.39*k]))
  }
 }
 const geo=new T.BufferGeometry()
 for(const [id,arr] of [['position',vertices],['flight',motion],['tint',colors]])geo.setAttribute(id,new T.Float32BufferAttribute(arr,3))
 const mat=new T.ShaderMaterial({uniforms:{age:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 flight,tint;varying vec4 col;uniform float age;void main(){
   float s=age-flight.x,u=max(0.,s-flight.z);
   vec3 p=position*(.025+.64*log(1.+u*2.2)+.13*u);
   col=vec4(tint,step(0.,s)*(1.-smoothstep(.21,flight.y,s))*(1.-flight.z*6.));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,fragmentShader:'varying vec4 col;void main(){gl_FragColor=col;}'})
 const sparks=new T.LineSegments(geo,mat);sparks.frustumCulled=false;sparks.renderOrder=4;root.add(sparks)
 const shards=new T.InstancedMesh(new T.TetrahedronGeometry(1),new T.MeshStandardMaterial({metalness:.66,roughness:.25}),300)
 shards.frustumCulled=false;root.add(shards)
 const temp=new T.Object3D(),bits=Array.from({length:300},(_,i)=>{
  shards.setColorAt(i,new T.Color([0x72defc,0xeb7133,0xb6c7d4,0xffba65][i%4]))
  return {v:direction().multiplyScalar(2+rnd()*10),size:.04+rnd()**4*.31,spin:2+rnd()*6}
 })
 const plume=ejecta(root,rnd,direction,field)
 const light=new T.PointLight(0xff8738,0,32);root.add(light)
 return (age,z)=>{
  root.visible=age>=0&&age<7.1
  if(!root.visible)return
  plume(age);root.position.z=z;mat.uniforms.age.value=age
  light.intensity=1902*Math.exp(-age*1.7)
  for(const {mesh,d,r,reach,delay,life} of clouds){
   const a=(age-delay)/life
   mesh.visible=a>=0&&a<1
   if(!mesh.visible)continue
   mesh.material.uniforms.age.value=a
   const radius=r*(.15+.92*Math.sqrt(a))
   mesh.scale.set(radius*(1+.4*a),radius*(.96-.11*a),radius*(1+.21*a));mesh.rotation.set(d.x*2.8,d.z*3.5+a*.68,d.y*4)
   mesh.position.copy(d).multiplyScalar(reach*(.18+.91*Math.sqrt(a)))
  }
  for(const {o,w,h,life,delay} of flares){
   const a=(age-delay)/life
   o.visible=a>=0&&a<1;o.material.opacity=1-S(a,0,1)
   o.scale.set(w*(.75+a),h*(1-.47*a),1)
  }
  waves.forEach((o,i)=>{
   const u=Math.max(0,age-i*.175)
   o.visible=u>0;o.scale.setScalar(1+25*u**.76);o.material.uniforms.power.value=1-S(u,.25,2.96)
  })
  bits.forEach(({v,size,spin},i)=>{
   temp.position.copy(v).multiplyScalar(age+.27);temp.rotation.set(i+spin*age,age*4,i*7.58)
   const q=size*(1-S(age,1.08,4.96))
   temp.scale.set(q,q*.38,q*2.28);temp.updateMatrix();shards.setMatrixAt(i,temp.matrix)
  })
  shards.instanceMatrix.needsUpdate=true
 }
}

// Glowing strips of torn hull, each pulling a turbulent incandescent wake behind it.
function ejecta(root,rnd,direction,noise){
 const span=35,count=27
 const geo=new T.InstancedBufferGeometry()
 const quad=new T.PlaneGeometry(2,2)
 geo.setIndex(quad.index);geo.setAttribute('position',quad.attributes.position)
 const flights=[],particles=[],shards=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({metalness:.67,roughness:.33}),count*4)
 const paths=[],matrix=new T.Object3D(),piece=new T.Object3D(),out=new T.Matrix4()
 root.add(shards);shards.frustumCulled=false
 for(let i=0;i<count;i++){
  const v=direction().multiplyScalar(5+rnd()*14),delay=.037+rnd()*.562
  paths.push({v,delay})
  for(let n=0;n<span;n++){
   flights.push(v.x,v.y,v.z,delay);particles.push(n/span,rnd()*100,i%6===2?1:0)
  }
  for(let j=0;j<4;j++)shards.setColorAt(i*4+j,new T.Color([0x36455e,i%2?0xaaafb6:0xcd5724,0xffbe56,0xff8739][j]))
 }
 geo.setAttribute('flight',new T.InstancedBufferAttribute(new Float32Array(flights),4))
 geo.setAttribute('particle',new T.InstancedBufferAttribute(new Float32Array(particles),3))
 geo.instanceCount=span*count
 const m=new T.ShaderMaterial({uniforms:{u:{value:0},field:{value:noise}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`attribute vec4 flight;attribute vec3 particle;uniform float u;varying vec2 p;varying vec3 param;
 void main(){
  float a=particle.x,r=particle.y,s=u-flight.w,t=max(0.,s-a*.68);
  vec3 pt=flight.xyz*(.04+log(1.+t*1.58));
  pt+=vec3(cos(5.*r),sin(17.*r),cos(3.*r))*.38*a;
  vec4 q=modelViewMatrix*vec4(pt,1.);
  float size=(.106+a*.81)*(.68+.35*fract(r));
  q.xy+=position.xy*size;
  p=position.xy;param=vec3(step(.001,t)*(1.-smoothstep(.16,2.87,s))*(1.-a),r,particle.z);
  gl_Position=projectionMatrix*q;
 }`,
 fragmentShader:`varying vec2 p;varying vec3 param;uniform sampler2D field;
 void main(){
  float r=length(p);if(r>1.)discard;
  float n=texture2D(field,p*.021+param.y).r;
  float f=pow(1.-r,1.45)*param.x*(.3+n);
  vec3 c=mix(vec3(1.,.184,.017),vec3(.09,.58,1.),param.z);
  gl_FragColor=vec4(mix(c,vec3(1.,.87,.63),smoothstep(.32,.89,f)),f*.84);
 }`})
 const trails=new T.Mesh(geo,m);root.add(trails);trails.frustumCulled=false;trails.renderOrder=3
 return age=>{
  m.uniforms.u.value=age;trails.visible=age<3.5;shards.visible=age<5.5
  if(age>=5.5)return
  paths.forEach(({v,delay},i)=>{
   const t=Math.max(0,age-delay)
   matrix.position.copy(v).multiplyScalar(.04+Math.log(1+t*1.58))
   matrix.rotation.set(i+3*t,7*i+4.45*t,.47*i+t*2.78)
   matrix.scale.setScalar(t>0?(.48+(i%4)*.32)*(1-S(t,2.5,4.86)):0);matrix.updateMatrix()
   for(let j=0;j<4;j++){
    piece.position.set(0,j===1?.06:0,j<2?0:(j-2.5)*.49)
    piece.scale.set(j===1?.345:.46,j===0?.112:.048,j<2?.96:.035);piece.updateMatrix()
    shards.setMatrixAt(i*4+j,out.multiplyMatrices(matrix.matrix,piece.matrix))
   }
  })
  shards.instanceMatrix.needsUpdate=true
 }
}
