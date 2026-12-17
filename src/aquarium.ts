import * as T from 'three'
import {marine} from './marine'
import {at,bevel,flatten,face,print,lamp,steel,black,brass,oak,ice,rand} from './atelier'
import {box,tube,V,glow} from './art'

const vert=`attribute vec3 clr;
attribute float kind;
uniform float tm;
uniform float fish;
uniform float phase;
varying vec3 p,n,albedo;
varying vec2 st;
varying float kindValue;
void main(){
 p=position;n=normal;st=uv;albedo=clr;kindValue=kind;
 vec3 a=p;
 if(fish>=0.){
  float u=clamp(.42-p.x,0.,1.4);
  a.z+=.145*u*u*sin(tm*8.7+phase+p.x*5.);
  if(kind==2.)a.z+=sign(p.z)*uv.y*.059*sin(tm*13.+phase-uv.y);
  if(kind==0.)a.z*=1.+.096*smoothstep(.18,.29,p.x)*sin(tm*5.);
 }else if(kind==13.||kind==34.){
  float k=uv.y*uv.y;
  a.x+=k*(.115*sin(2.*tm+p.z*2.+p.y)+.049*sin(3.1*tm+p.x*4.));
  a.z+=k*.083*cos(1.67*tm+p.x*3.);
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(a,1.);
}`
const frag=`uniform float tm,fish,phase;
varying vec3 p,n,albedo;varying vec2 st;varying float kindValue;
float ripple(vec2 uv){
 uv+=.36*sin(uv.yx*1.52+tm*.69);
 float a=sin(uv.x+.55*tm)+sin(uv.y*1.2-.61*tm)+.3*sin(uv.x*2.+uv.y);
 return .104/(.07+a*a);
}
void main(){
 float id=floor(kindValue+.5);vec3 c=albedo;
 vec3 N=normalize(n);
 float light=.38+.72*abs(dot(N,normalize(vec3(.31,.9,.55))));
 if(fish<0.){
  float shafts=ripple(p.xz*5.+p.y*.83)*.21+ripple(p.zx*7.-p.y*.55)*.14;
  c=c*(light*.82+shafts)*vec3(.86,1.06,1.18)+vec3(.008,.039,.091)*(.6-p.z*.23);
  if(id==34.)c+=vec3(.11,.36,.24)*pow(st.y,3.);
  c*=.73+.28*smoothstep(.26,.6,p.y);
 }else{
  float x=st.y,y=-cos(st.x*3.14159);
  if(id==0.||id==31.){
   float stripe=min(abs(x-.45-.048*cos(y*4.))-.064,min(abs(x-.746+.031*y)-.059,abs(x-.105)-.038));
   c=fish>.5?mix(mix(vec3(.93,.98,1.),vec3(.015,.023,.043),smoothstep(-.011,.002,stripe)),vec3(1.,.173,.012),smoothstep(.022,.035,stripe)):
   mix(vec3(.07,.58,.68),vec3(.015,.064,.28),smoothstep(-.6,.91,y));
   if(fish<.5){c+=vec3(.12,.45,.95)*exp(-abs(y-.16)*13.);c+=vec3(.61,.57,.35)*(1.-smoothstep(-.81,-.18,y));}
   c*=.92+.08*cos(257.*x+sin(y*44.));
   c+=.16*pow(abs(dot(N,normalize(vec3(.2,.61,.74)))),9.);
  }else if(id==6.){
    c=mix(vec3(.004,.008,.017),vec3(.98,.54,.1),smoothstep(.42,.52,st.y))*(1.-smoothstep(.61,.93,st.y));
    c+=vec3(1.)*exp(-360.*dot(st-vec2(.16,.39),st-vec2(.16,.39)));
  }else if(id==7.||id==1.||id==2.||id==8.){
    c=(fish>.5?vec3(1.,.22,.023):vec3(.94,.61,.055))*(.68+.23*cos(100.*st.x))*(1.-.87*smoothstep(.78,.93,st.y));
  }
  c*=light+.26;
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
export function aquarium(s){
 const p=at(s,-3.957,.861,1.82,Math.PI/2),cab=at(p,0,0,0)
 const aqua=at(p,0,0,0);aqua.scale.set(.25,.25,.192)
 bevel(cab,black,0,-.45,0,2.39,.89,.89,.043)
 for(let i=-1;i<=1;i++){
  bevel(cab,oak,i*.755,-.443,.452,.739,.655,.042)
  box(cab,brass,i*.755,-.223,.476,.256,.011,.015)
 }
 for(let y of [0,1.097]){
  bevel(cab,black,0,y,0,2.398,.147,.929,.042)
  box(cab,brass,0,y,.465,2.331,.014,.006)
  box(cab,ice,0,y+.029,.467,1.89,.003,.006)
 }
 for(let x of [-1,1])for(let z of [-1,1])bevel(cab,steel,x*1.153,.553,z*.408,.077,1.082,.091)
 for(let x of [-1,1]){
  for(let i=0;i<11;i++)box(cab,steel,x*1.203,1.118,(i-5)*.065,.017,.042,.034)
  box(cab,ice,x*1.161,.531,.457,.009,.811,.006)
 }
 print(cab,'南 海     /     R E E F      06',0,-.426,.481,.572,.055)
 const blue=new T.MeshBasicMaterial({color:0x064059})
 box(cab,blue,0,.547,-.408,2.31,1,.05)
 box(cab,'#bcfeff',0,1.024,.161,2.12,.016,.218)
 glow(cab,0x379eff,0,.839,-.346,3.1,1.18,.62)
 let glass=new T.MeshPhysicalMaterial({color:0x9cdaff,opacity:.1,metalness:.41,roughness:.12,clearcoat:1,transparent:true,depthWrite:false})
 face(cab,glass,0,.55,.399,2.264,.98)
 for(let i of [-1,1])face(cab,glass,i*1.131,.55,0,.81,.98,i*Math.PI/2)
 lamp(cab,0x49ccff,0,1.01,.564,1.16,2.71)
 bevel(cab,steel,.851,-.161,.474,.278,.119,.044,.018)
 bevel(cab,black,.851,-.161,.496,.262,.101,.014,.01)
 print(cab,'VIEW',.892,-.161,.507,.134,.053,ice)
 tube(cab,brass,.774,-.161,.507,.072,.016,.072).rotation.x=1.57
 tube(cab,ice,.774,-.161,.518,.056,.012,.056).rotation.x=1.57
 print(cab,'E',.774,-.161,.526,.027,.037,'#172534')
 flatten(cab)
 const {seabed,forms}=marine()
 let clock={value:0}
 const material=(fish,phase)=>new T.ShaderMaterial({uniforms:{fish:{value:fish},tm:clock,phase:{value:phase}},vertexShader:vert,fragmentShader:frag,side:T.DoubleSide})
 let reef=new T.Mesh(seabed,material(-1,0));reef.position.y=.18;aqua.add(reef)
 const school=Array.from({length:10},(_,i)=>{
  const kind=i%3===1||i===0?1:0
  const o=new T.Mesh(forms[kind],material(kind,i*31))
  o.scale.setScalar(i===0?1.11:.55+(i*73%5)*.079)
  aqua.add(o);return o
 })
 const bubbles=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0x9bebff,transparent:true,opacity:.44}),76)
 aqua.add(bubbles);bubbles.frustumCulled=false
 const tmp=new T.Object3D()
 return t=>{
  p.visible=s.visible
  clock.value=t
  school.forEach((o,i)=>{
   const theta=t*(.273+i*.019)+i*2.26,z=i<2?1.35:.56+.36*Math.cos(i),sine=Math.sin(theta)
   const x=(3.04+.46*Math.sin(i))*sine
   o.position.set(x,1.81+i%4*.51+.182*Math.sin(t*.87+i*5)+.062*Math.sin(t*3+i),z+.201*Math.cos(theta))
   o.rotation.set(.085*Math.sin(theta*6),Math.atan2(.19*sine,Math.cos(theta)),.08*Math.sin(theta*2.81+i),'YXZ')
  })
  for(let i=0;i<76;i++){
   const y=(t*(.42+i%5*.049)+i*.775)%3.65+.43
   tmp.position.set((i%2?1:-1)*3.49+.091*Math.sin(i)+.14*Math.cos(t+i+y),y,.84+.26*Math.sin(i*7));tmp.scale.setScalar(.009+.012*Math.sin(i*7)**2)
   tmp.updateMatrix();bubbles.setMatrixAt(i,tmp.matrix)
  }
  bubbles.instanceMatrix.needsUpdate=true
 }
}
