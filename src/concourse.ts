import * as T from 'three'
import {group,batch,box,tube,label,glow} from './art'
import {casting,strut} from './industry'
import {finish} from './materials'
export function concourse(scene,lamp){
 const root=group(scene),g=group(root),map=group(root)
 const white=finish(0xbec6be,'paint'),dark=finish(0x273847),rim=finish(0x7e8d99),ice='#71eaff'
 const drum=(m,y,d,h)=>box(g,m,56,y,39,1,1,1,new T.CylinderGeometry(d/2,d/2,h,64))
 drum(dark,1.8,5.32,3.6)
 for(let y of [.15,.49,2.61,3.37,3.62]){drum(rim,y,5.96,.19);drum(ice,y+.108,5.77,.029)}
 for(let i=0;i<32;i++){
  let a=i*Math.PI/16
  function panel(m,y,w,h,r,d){
   casting(g,m,56+Math.sin(a)*r,y,39+Math.cos(a)*r,w,h,d).rotation.y=a
  }
  panel(i%8<2?dark:white,1.59,.51,1.86,2.71,.19)
  panel(dark,1.84,.38,.84,2.81,.06)
  for(let j=0;j<6;j++)panel(j===0&&i%4===0?ice:rim,1.54+j*.12,.32,.037,2.86,.07)
  panel(i%4?'#397084':ice,3,.41,.079,2.69,.04)
  panel(rim,2.98,.082,.61,2.76,.15)
 }
 label(g,'E9   /   NEW EARTH',56,1.57,41.95,2.11,.34)
 for(let s of [-1,1]){
  const x=56+s*9,col=s<0?'#ffab50':'#83ffca'
  casting(g,dark,x,6.39,42,5.77,1.37,.25,.09)
  for(let side of [-1,1]){
   box(g,col,x+side*2.67,6.39,42.14,.048,1,.028)
   strut(g,rim,[x+side*2.39,7,42],[x+side*2.85,9.8,41],.11)
   box(g,rim,x+side*2.39,8.3,42,.12,2.68,.12)
  }
  label(g,s<0?'← A   货运舱':'医疗舱   B →',x,6.52,42.16,4.73,.65,col)
  label(g,s<0?'F R E I G H T   /   WEST':'B I O L A B   /   EAST',x,5.99,42.16,3.96,.18)
  lamp(x,3.1,43,s<0?0xff892f:0x3bfede,43)
 }
 map.position.set(56,7.54,37)
 const sphere=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:{value:0}},
 vertexShader:`varying vec3 p,n,v;void main(){p=position; n=normalMatrix*normal;vec4 pos=modelViewMatrix*vec4(position,1.);v=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
 fragmentShader:`varying vec3 p,n,v;uniform float clock;
 void main(){
 vec3 d=normalize(p);float edge=pow(1.-max(0.,dot(normalize(n),normalize(v))),2.4);
 float land=sin(d.x*7.+2.*sin(d.z*6.))+cos(d.z*9.-d.y*4.)+sin(d.y*10.+cos(d.x*13.))+.39*sin(dot(d,vec3(27.,13.,19.)));
 vec2 ll=vec2(atan(d.x,d.z),asin(d.y))*vec2(13.37,13.37);
 float dots=1.-smoothstep(.19,.43,length(fract(ll)-.5));
 float grid=step(.97,max(fract(ll.x/6.),fract(ll.y/6.)));
 float sweep=exp(-22.*abs(d.y-sin(clock*.77)));
 vec3 c=mix(vec3(.002,.029,.072),vec3(.027,.64,.78),smoothstep(.1,.2,land)*(.23+.77*dots));
 gl_FragColor=vec4(c+vec3(.29,.91,1.)*(edge+.35*grid+.55*sweep),.89);}`})
 map.add(new T.Mesh(new T.SphereGeometry(1.61,72,48),sphere))
 for(let i=0;i<3;i++){
  const ring=group(map);ring.rotation.x=1.21+i*.25
  ring.rotation.y=.19-i*.26
  const r=1.94+i*.33
  box(ring,i===1?'#ff9234':ice,0,0,0,1,1,1,new T.TorusGeometry(r,.012,6,112))
  box(ring,i===1?'#ffb437':ice,r,0,0,.12,.12,.12,new T.SphereGeometry(.5))
 }
 glow(map,0x1bceff,0,0,0,9,8,.41)
 lamp(56,6.7,38,0x24deff,85)
 batch(g)
 return (p,t)=>{
  root.visible=Math.abs(p.x-56)<39&&Math.abs(p.z-39)<37
  sphere.uniforms.clock.value=t;map.children[0].rotation.y=t*.18
  for(let j=1;j<=3;j++)map.children[j].rotation.z=t*.37/j+j*2
 }
}
