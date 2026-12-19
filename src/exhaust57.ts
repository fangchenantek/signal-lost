import * as T from 'three'
import {glow} from './art'
const cone=new T.BoxGeometry(1,2,2).translate(.5,0,0)
const vertexShader=`
 varying vec3 eye,local;
 void main(){
   // Transform the eye back through the engine's nonuniform axial scale.
   vec3 d=cameraPosition-modelMatrix[3].xyz;
   mat3 m=mat3(modelMatrix);
   eye=vec3(dot(m[0],d),dot(m[1],d),dot(m[2],d))/
       vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
   local=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const fragmentShader=`
 varying vec3 eye,local;
 uniform float time,drive,gas;
 void main(){
   vec3 rd=normalize(local-eye);
   vec3 inv=sign(rd)/max(abs(rd),vec3(.000001));
   vec3 a=(vec3(0.,-1.,-1.)-eye)*inv,b=(vec3(1.)-eye)*inv;
   vec3 lo=min(a,b),hi=max(a,b);
   float enter=max(0.,max(lo.x,max(lo.y,lo.z)));
   float span=min(hi.x,min(hi.y,hi.z))-enter;
   if(span<=0.) discard;
   vec3 acc=vec3(0.);
   for(int i=0;i<16;i++){
    vec3 p=eye+rd*(enter+span*(float(i)+.5)/16.);
    float x=clamp(p.x,0.,1.);
    float phase=x*26.-time*9.;
    p.yz+=x*vec2(sin(phase),cos(phase*1.38))*(.026+gas*.051);
    float r=length(p.yz);
    float cell=cos(32.*sqrt(x+.048)-.29*sin(time*6.));
    float ripple=sin(phase+14.*p.y)*cos(phase*.69+18.*p.z);
    float width=mix(.405-.257*x+.043*cell,.15+.60*x,gas)*(1.+.15*x*ripple);
    float rr=r/max(.08,width);
    float taper=(1.-smoothstep(.26+.08*ripple,1.,x))*(1.-.63*x);
    float hot=exp(-3.7*rr*rr)*(.81+.19*cell)*taper;
    float flame=exp(-1.16*rr*rr)*taper*(.92+.18*ripple);
    float haze=exp(-3.9*r*r/(.42+x))*(1.-x);
    acc+=vec3(hot,flame,haze)*(1.-smoothstep(.76,.99,r));
   }
   acc*=span*(.5+.5*drive)*(1.+.39*gas)/16.;
   vec3 light=vec3(4.91,5.12,4.)*acc.x+mix(vec3(.02,1.38,3.73),vec3(.19,1.76,2.57),gas)*acc.y
        +vec3(.038,.176,.787)*acc.z;
   float alpha=1.-exp(-3.9*acc.y-.25*acc.z);
   gl_FragColor=vec4(light,alpha);
 }`
// Local +X is the exhaust axis. The expanding steering jet and the long
// magnetically confined main plume use the same bounded volume.
export function exhaust(parent,radius,length,seed,gas=false){
 const uniforms={time:{value:seed},drive:{value:1},gas:{value:gas?1:0}}
 const material=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,
  depthWrite:false,premultipliedAlpha:true,side:T.FrontSide,toneMapped:false})
 const jet=new T.Mesh(cone,material)
 jet.renderOrder=3
 parent.add(jet)
 const bloom=glow(parent,gas?0x7adbff:0x3396ff,radius*.41,0,0,6.5*radius,6.5*radius,.81)
 const white=glow(parent,0xc8faff,.49*radius,0,0,radius*3.2,radius*2.4,.76)
 function run(t,power){
  parent.visible=power>.008
  if(!parent.visible)return
  const tick=t+seed
  uniforms.time.value=tick;uniforms.drive.value=power
  const jitter=1+.026*Math.sin(tick*31)+.015*Math.cos(tick*49)
  const w=radius*(gas?4.08:2.54)*(.71+.29*power)
  jet.scale.set(length*power*jitter,w,w)
  bloom.material.opacity=(gas?.66:.93)*Math.sqrt(power)*jitter
  white.material.opacity=Math.min(1,power*1.16)
 }
 run(0,1)
 return run
}
