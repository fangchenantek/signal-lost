import {returnBoat} from './return53'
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
 const girl=jiajia(scene),head=girl.head
 girl.root.scale.setScalar(2.46)
 girl.root.position.set(0,-4.298,.018)
 // The first starboard camera faces the actual seat bank. The speaking
 // close-up rig takes the place of occupant 01.
 const room=returnBoat(scene,true,false,true)
 const s=2.68
 room.root.scale.setScalar(s)
 room.root.rotation.y=Math.PI/2
 room.root.position.set(1.95*s,-.038,-8.59*s)
 room.plumes.visible=false
 const bounce=new T.PointLight(0x91deff,17,12)
 bounce.position.set(2.8,1.45,-4.71);scene.add(bounce)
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
 function render(renderer,t,small=false,voice=0){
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
  room.draw(t,false,true)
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
 return Object.assign(render,{scene,prepare:r=>r.compile(scene,cam)})
}
