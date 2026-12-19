import * as T from 'three'
import {at,bevel,steel,black,brass,ice,flatten} from './atelier'
import {box,glow} from './art'
import {white as ceramic,silver as alloy} from './hull53'
const P=Math.PI,S=T.MathUtils.smoothstep
// Three nested stages. All distances relative to the front of the magnetic yoke.
export function accelerator(body){
 const rear=at(body,0,0,0),core=at(body,0,0,0),cage=at(core,0,0,0),iris=at(core,0,0,0)
 function drum(g,m,z,r,d,r2=r){
  box(g,m,0,0,z,1,1,1,new T.CylinderGeometry(r,r2,d,72)).rotation.x=-P/2
 }
 function ring(g,m,z,r,w){box(g,m,0,0,z,1,1,1,new T.TorusGeometry(r,w,10,72))}
 drum(rear,black,6.07,3.3,8)
 drum(rear,steel,2.35,1.78,2.45)
 drum(rear,alloy,.52,1.19,4.25)
 for(let i=0;i<20;i++)ring(rear,i%5===0?ice:i%2?brass:steel,1.68-i*.16,1.175,.059)
 drum(cage,black,-.94,1.024,4.78)
 for(let j=0;j<36;j++)ring(cage,j%6===2?ice:j%3?steel:brass,.9-j*.103,1.065,.041)
 drum(cage,steel,-2.821,1.154,.716,1.115)
 drum(cage,alloy,-3.268,.914,.331,1.134)
 drum(cage,black,-3.447,.884,.063)
 for(let j=0;j<5;j++)ring(cage,[brass,black,ice,steel,alloy][j],-3.442-.024*j,.948-j*.071,.038)
 const powered=new T.MeshBasicMaterial()
 for(let i=0;i<12;i++){
  const p=at(cage,0,0,0);p.rotation.z=i*P/6
  bevel(p,alloy,0,1.103,-1.301,.263,.161,2.041,.046)
  box(p,powered,0,1.186,-1.36,.094,.015,1.567)
  bevel(p,i%3?ceramic:0xd85725,0,1.107,-2.84,.461,.143,.572,.039)
  for(let j=-1;j<2;j++)box(p,black,0,1.182,-2.84+.123*j,.337,.014,.062)
  const a=at(iris,0,0,0);a.rotation.z=i*P/6
  bevel(a,steel,0,.739,-3.549,.212,.259,.109,.015).rotation.z=.258
  box(a,i%3?ice:brass,0,.719,-3.606,.046,.172,.012).rotation.z=.258
 }
 flatten(rear);flatten(cage);flatten(iris)
 const lens=new T.ShaderMaterial({uniforms:{u:{value:0},q:{value:0}},vertexShader:
 'varying vec2 t;void main(){t=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 t;uniform float u,q;
 void main(){
  float d=length(t),a=atan(t.y,t.x),v=sin(9.*a+12.*d-u*3.+2.4*sin(7.*a-u*5.-9.*d));
  float arc=pow(1.-abs(v),3.)*(1.-smoothstep(.6,1.,d));
  float f=.035+.22*pow(d,2.)+pow(max(0.,1.-d),5.)*2.+.15*cos(49.*d+u*5.);
  f+=.52*arc+.53*pow(abs(cos(12.*d)),20.)+q*(.44+1.2*arc+2.*(1.-d));
  gl_FragColor=vec4(vec3(.018,.051,.16)+vec3(.18,.81,1.45)*max(0.,f)+vec3(.37,.18,.12)*max(f-1.,0.),1.);
 }`})
 box(core,lens,0,0,-3.578,1,1,1,new T.CircleGeometry(.667,84)).rotation.y=P
 return (t,q,kick)=>{
  core.position.z=-2.37*S(t,7.87,10.43)+.815*kick
  cage.rotation.z=.047*t+.815*q;iris.rotation.z=-.52*t-3*q
  lens.uniforms.u.value=t;lens.uniforms.q.value=q
  powered.color.setRGB(.026+.73*q,.32+.71*q,.61+.39*q)
  return core.position.z-3.62
 }
}
export function discharge(beam){
 const clock={value:0}
 const jacket=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{u:clock},
 vertexShader:`varying vec2 t;uniform float u;void main(){
 t=uv;vec3 p=position;float z=t.y*46.+u*64.;
 p.xz*=.92+.048*sin(z*1.4)+.074*cos(z+t.x*50.265);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec2 t;uniform float u;void main(){
 float a=t.x*6.283185,b=t.y*86.+u*74.;
 float c=.5+.5*sin(15.*a+.6*b+sin(b*.42-9.*a)+.8*cos(11.*a+b*.37));
 float d=pow(c,6.)+.44*pow(.5+.5*cos(51.*a+b*.3),7.);
 gl_FragColor=vec4(.135,.76,1.,.08+.5*d);
 }`})
 box(beam,jacket,0,0,-.5,1,1,1,new T.CylinderGeometry(1.02,1.24,1,64,160,true)).rotation.x=P/2
 const fronts=[]
 for(let i=0;i<6;i++){
  const m=new T.MeshBasicMaterial({color:0x60deff,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  fronts.push(box(beam,m,0,0,0,1,1,1,new T.TorusGeometry(1,.024,6,88)))
 }
 const tip=glow(beam,0x49efff,0,0,-1,17,17,1)
 return t=>{
  clock.value=t
  fronts.forEach((o,i)=>{
   const k=(i/6+t*1.78)%1
   o.position.z=-k;o.scale.set(1+3*k,1+3*k,.013);o.material.opacity=.85*(1-k)
  })
  tip.material.opacity=1-S(t,.36,.48)
 }
}
