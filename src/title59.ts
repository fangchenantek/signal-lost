import * as T from 'three'
import {graphics} from './graphics58'
// The lens belongs to the title shot only. Never change the projection used by the intro.
export function titleLens(renderer,scene,subject){
 const cam=new T.PerspectiveCamera(42,1,.09,215)
 const rt=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:2})
 const flat=new T.Scene(),view=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const u={image:{value:rt.texture},z:{value:rt.depthTexture},focus:{value:8},aperture:{value:1},bloom:{value:1}}
 const pass=new T.ShaderMaterial({uniforms:u,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 p;
 uniform sampler2D image,z;
 uniform float focus,aperture,bloom;
 void main(){
  vec2 px=1./vec2(textureSize(image,0));
  float d=.09/(1.-texture2D(z,p).x*(1.-.09/215.));
  float blur=clamp((abs(focus/d-1.)-.27)*.0027,0.,.0061)*aperture;
  if(d>100.)blur*=.19;
  vec3 c=texture2D(image,p).rgb,light=vec3(0.);
  vec2 a=vec2(1.,0.);
  for(int i=0;i<12;i++){
    float j=(float(i)+.5)/12.;
    a=mat2(-.73737,.67549,-.67549,-.73737)*a;
    vec2 ray=a*px/px.y;
    if(blur>.00018)c+=texture2D(image,p+ray*sqrt(j)*blur).rgb;
    if(bloom>0.)light+=max(vec3(0.),texture2D(image,p+ray*j*.013).rgb-.69);
  }
  if(blur>.00018)c/=13.;
  // Roll off distant cloud highlights and keep the foreground jets luminous.
  c+=light*.051;
  c*=1.-.09*smoothstep(22.,75.,d)*smoothstep(.055,.81,max(c.r,c.b));
  c*=vec3(1.03,1.025,1.029);
  c*=1.045-.24*dot(p-.5,p-.5);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`})
 flat.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 return ()=>{
  const w=renderer.domElement.width,h=renderer.domElement.height
  cam.aspect=innerWidth/innerHeight
  const {centre,bias,fov,focus}=subject.userData.frame61
  cam.fov=fov
  cam.setViewOffset(w,h,-w*(centre-.5),h*bias,w,h)
  if(!graphics.focus&&!graphics.bloom){renderer.render(scene,cam);return}
  u.focus.value=focus
  u.aperture.value=+graphics.focus;u.bloom.value=+graphics.bloom
  const samples=graphics.msaa?2:0
  if(rt.samples!==samples){rt.dispose();rt.samples=samples}
  rt.setSize(w,h)
  renderer.setRenderTarget(rt);renderer.render(scene,cam)
  renderer.setRenderTarget(null);renderer.render(flat,view)
 }
}
