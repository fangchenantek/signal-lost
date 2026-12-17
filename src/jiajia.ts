import {jiajia} from './jia38'
import {eva} from './eva'
import {form} from './morphology'
import * as T from 'three'
import {group,texture,batch,box,tube,label,glow} from './art'
import {casting,pipe,strut} from './industry'
import {finish,reflections} from './materials'

export function companion(study=null){
 const scene=new T.Scene,cam=new T.PerspectiveCamera(36,1,.02,30)
 scene.background=new T.Color(0x02111e);reflections(scene)
 const pearl=finish(0xe4e3d5,'paint'),carbon=finish(0x192631),metal=finish(0x74818b),tangerine=finish(0xe25727,'paint'),cyan='#94f5ff'
 const room=group(scene),girl=jiajia(scene),head=girl.head
 girl.root.scale.setScalar(2.46)
 girl.root.position.set(0,-4.298,.018)
 // A curved pressure shell, two staggered banks of flight seats and an aft hatch.
 const passengers=[]
 const shell=new T.CylinderGeometry(2.25,2.25,6,60,1,true)
 const lining=metal.clone();lining.side=T.BackSide
 box(room,lining,0,-.61,-3,1,1,1,shell).rotation.x=Math.PI/2
 casting(room,metal,0,-.11,-5.05,4.5,4.1,.23)
 for(let i=0;i<4;i++)box(room,[carbon,pearl,cyan,metal][i],0,-.19,-4.91+i*.07,1,1,1,new T.TorusGeometry(1.04-.084*i,.065,10,64))
 for(let i=0;i<4;i++){
  const side=i%2?1:-1,z=i<2?-1.14:-2.92
  const seat=group(scene);seat.position.set(side*(i<2?1.24:.946),i<2?.052:.26,z);seat.rotation.y=-side*.254
  const person=eva(seat,'seated',i+2);person.scale.setScalar(1.38);passengers.push(person)
  const mount=group(seat)
  casting(mount,carbon,0,-.483,-.489,1.13,2.04,.244,.089)
  casting(mount,metal,0,-1.22,.074,1.08,.241,1.164,.088)
  casting(mount,carbon,0,-1.073,.123,1.025,.123,1.116,.04)
  for(let s of [-1,1]){
   casting(mount,pearl,s*.516,-.211,-.36,.123,1.46,.368,.056)
   box(mount,cyan,s*.499,.132,-.158,.023,.596,.012)
   casting(mount,tangerine,s*.506,-.79,.211,.128,.24,.841,.034)
   pipe(mount,tangerine,[[s*.39,-.143,-.35],[s*.247,-.329,.243],[s*.153,-.685,.284],[s*.088,-.845,.256]],.034)
  }
  casting(mount,carbon,0,.497,-.322,.656,.195,.127)
  label(mount,'POD   /   0'+(i+2),0,.492,-.253,.478,.105,cyan)
  batch(mount)
 }
 for(let i=0;i<6;i++){
  let z=-.68-i*.64
  for(const s of [-1,1]){
   pipe(room,pearl,[[s*2,-1.56,z],[s*2.08,.026,z],[s*1.504,.946,z],[s*.68,1.41,z],[0,1.42,z]],.075)
   casting(room,metal,s*1.77,.527,z,.34,.621,.511,.057).rotation.z=s*.56
   box(room,i%3?cyan:'#ff9755',s*1.567,.655,z,.064,.356,.425).rotation.z=s*.56
   pipe(room,tangerine,[[s*.85,1.136,z-.65],[s*.85,1.136,z]],.041)
  }
  for(let s of [-1,1]){
   strut(room,metal,[s*1.92,-1.5,z],[s*1.92,.52,z],.175)
   strut(room,carbon,[s*1.92,.52,z],[s*.64,1.2,z],.202)
   box(room,i%2?cyan:'#ff6634',s*1.792,.07,z,.05,.76,.074)
   box(room,carbon,s*1.84,-.86,z,.44,.72,.53)
   box(room,metal,s*1.84,-.65,z,.39,.139,.56)
   box(room,cyan,s*1.84,-.61,z+.29,.29,.039,.023)
  }
  box(room,metal,0,1.17,z,1.44,.15,.17)
 }
 casting(room,carbon,0,-.5,-.46,1.24,1.8,.16)
 for(let s of [-1,1])casting(room,tangerine,s*.56,-.1,-.33,.079,1.12,.134)
 batch(room)
 scene.add(new T.HemisphereLight(0xb5deff,0x36425c,.83))
 const key=new T.DirectionalLight(0xffe2c5,1.67);key.position.set(-2,2,3)
 const rim=new T.DirectionalLight(0x48beff,2.61);rim.position.set(-2,1,-1)
 const emergency=new T.PointLight(0xff4116,1,3)
 emergency.position.set(.91,.4,.24);scene.add(key,rim,emergency)
 
 const lens=new T.WebGLRenderTarget(1,1,{samples:2})
 lens.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const view=new T.Scene,orth=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const focus={value:2}
 view.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{focus,img:{value:lens.texture},zbuf:{value:lens.depthTexture}},
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 st;uniform sampler2D img,zbuf;uniform float focus;
 void main(){
 float z=.02/(1.-texture2D(zbuf,st).r*(1.-.02/30.));
 vec2 size=vec2(textureSize(img,0));
 vec2 d=vec2(1.,0.)*size.y/size*.011*smoothstep(.02,.19,1./focus-1./z);
 vec3 c=texture2D(img,st).rgb;
 if(z>focus+.05){
 for(int i=1;i<=20;i++){
 d=mat2(-.7374,.6755,-.6755,-.7374)*d;
 c+=texture2D(img,st+d*sqrt(float(i)*.05)).rgb;
 }
 c/=21.;}
 c*=1.14-.86*dot(st-.5,st-.5);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5)*.021;
 }` })))
 return function render(renderer,t,small=false,voice=0){
  const width=renderer.domElement.width,height=renderer.domElement.height
  cam.aspect=small?1.38:width/height
  cam.position.set(small?0:.24-.024*t,.012+.014*Math.sin(t),small?1.89:2.34-.039*Math.min(11,t))
  if(study){
   cam.position.set(1.68*Math.sin(study.yaw),study.height-.048,.328+1.68*Math.cos(study.yaw))
   cam.fov=study.fov/Math.min(1,cam.aspect)
   cam.lookAt(0,-.06,.328)
  }else cam.lookAt(small?0:-.229,-.078,0)
  cam.updateProjectionMatrix()
  girl.pose(t,'idle',voice)
  head.rotation.set(.026*Math.sin(2*t)+.064*Math.sin(5*t)*Math.exp(-((t-6)**2)),.086*Math.cos(1.43*t)+.02,.051*Math.sin(1.8*t))
  emergency.intensity=.32+.28*Math.sin(3.2*t)
  passengers.forEach((p,i)=>{p.rotation.z=.027*Math.sin(t*.8+i);p.rotation.x=.018*Math.cos(t*2+i)})
  if(small){
   const rect=document.getElementById('link').getBoundingClientRect(),w=rect.width,h=rect.height,x=rect.x,y=innerHeight-rect.bottom
   renderer.setScissorTest(true);renderer.setScissor(x,y,w,h);renderer.setViewport(x,y,w,h)
  }
  if(!small){
   lens.setSize(width,height);focus.value=study?1.64:cam.position.z-.25-.43*(1-T.MathUtils.smoothstep(t,0,1.2))
   renderer.setRenderTarget(lens);renderer.render(scene,cam)
   renderer.setRenderTarget(null);renderer.render(view,orth)
  }else renderer.render(scene,cam)
  if(small){renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight)}
 }
}
