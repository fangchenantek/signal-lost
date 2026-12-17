import * as T from 'three'
import {orb,group,box,batch} from './art'
export function plasma(core){
 const m=new T.ShaderMaterial({
 uniforms:{clock:{value:0}},
 vertexShader:`varying vec3 local,viewNormal,eye;void main(){
 local=position*2.;viewNormal=normalMatrix*normal;
 vec4 q=modelViewMatrix*vec4(position,1.);eye=-q.xyz;
 gl_Position=projectionMatrix*q;}`,
 fragmentShader:`uniform float clock;varying vec3 local,viewNormal,eye;
 void main(){
 vec3 p=local;float t=clock*.6;
 p.xy=mat2(.8,.6,-.6,.8)*p.xy;
 float edge=1.-max(0.,dot(normalize(viewNormal),normalize(eye)));
 float field=0.;
 for(int i=0;i<5;i++){
 p+=sin(p.yzx*3.+t)*.25;
 p=p.zxy*1.62;
 field+=abs(sin(p.x+p.y-t))*abs(cos(p.z+t))*.22;
 }
 float arc=exp(-abs(field-.35)*44.);
 float band=pow(.5+.5*cos(29.*local.y+field*8.-t*4.),5.);
 vec3 c=mix(vec3(.001,.04,.17),vec3(.01,.56,.95),field);
 c+=vec3(.08,.63,1.)*band*.64+arc*vec3(.72,1.,1.);
 c+=vec3(.19,.92,1.)*pow(edge,2.);
 gl_FragColor=vec4(c,1.);
 }`})
 orb(core,m,0,0,0,2.5,2.5,2.5,new T.SphereGeometry(.5,60,42))
 const frame=group(core)
 for(let s of [-1,1])for(let i=0;i<48;i++){
  let a=i*Math.PI/24,x=Math.cos(a),z=Math.sin(a)
  const piece=box(frame,i%6===0?0x995328:0x283646,2.17*x,2.85*s,2.17*z,.62,.39,.236)
  piece.rotation.y=-a
  box(frame,i%4?'#3aafd2':'#ffb576',1.92*x,2.65*s,1.92*z,.22,.045,.122).rotation.y=-a
 }
 batch(frame)
 return t=>m.uniforms.clock.value=t
}
