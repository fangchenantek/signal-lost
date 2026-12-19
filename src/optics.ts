import {graphics} from './graphics58'
import * as T from 'three'
// Work in linear space. Use smaller levels of the color pyramid for wide light halos.
export function optics(renderer){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const target=new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter,samples:2})
 target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const pass=new T.Scene,screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={effects:{value:new T.Vector4()},wake:{value:-1},lens:{value:new T.Vector2()},clock:{value:0},eye:{value:new T.Vector3},ray:{value:new T.Matrix4},depthMap:{value:target.depthTexture},detail:{value:2},frame:{value:target.texture},scan:{value:0},outage:{value:0},seal:{value:0}}
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D frame,depthMap;uniform float detail;uniform vec4 effects;uniform float scan,outage,seal;varying vec2 st;
 uniform float wake;uniform vec2 lens;uniform float clock;uniform mat4 ray;uniform vec3 eye;
 // Integrate a parabolic haze density only up to the first visible surface.
 vec3 scatter(vec3 dir,float z,vec3 lamp,float radius,vec3 tint){
  vec3 delta=lamp-eye;
  float t=dot(delta,dir);
  float b=1.-max(0.,dot(delta,delta)-t*t)/(radius*radius);
  if(b<=0.)return vec3(0.);
  float r=sqrt(b);
  vec2 u=clamp((vec2(0.,z)-t)/radius,-r,r);
  vec2 sum=u*(b-u*u/3.);
  return tint*(sum.y-sum.x);
 }
 float depthAt(vec2 uv){return .025/(1.-textureLod(depthMap,uv,0.).r*(1.-.025/230.));}
 float cavity(){
  float z=depthAt(st);if(effects.x<.5||z>26.)return 1.;
  vec2 size=vec2(textureSize(frame,0));
  vec2 axis=vec2(.94,.341);
  vec3 point=eye+((ray*vec4(st*2.-1.,1.,1.)).xyz-eye/230.)*z;
  vec3 N=normalize(cross(dFdx(point),dFdy(point)));
  float nearAO=0.;
  float occlusion=0.;
  for(int i=0;i<10;i++){
   vec2 v=axis*clamp(.114*size.y/z,3.,23.)*(.28+.14*float(i))/size;
   float a=z-depthAt(st+v),b=z-depthAt(st-v);
   float fall=1.-smoothstep(.14,.69,max(abs(a),abs(b)));
   occlusion+=fall*smoothstep(.005,.105,a+b);
   vec2 p=st+axis*clamp(.25*size.y/z,5.,80.)*(.18+.082*float(i))/size;
   vec3 delta=eye+((ray*vec4(p*2.-1.,1.,1.)).xyz-eye/230.)*depthAt(p)-point;
   float dist=max(.0001,length(delta));
   nearAO+=max(0.,dot(delta,N)/dist-.11)*(1.-smoothstep(.16,.84,dist));
   axis=mat2(.4258,.9048,-.9048,.4258)*axis;
  }
  return clamp(1.-occlusion*.07-nearAO*.118,.29,1.);
 }
 vec3 halo(float size){
 vec2 v=exp2(size)*.62/vec2(textureSize(frame,0));
 vec3 c=textureLod(frame,st+v,size).rgb+textureLod(frame,st-v,size).rgb
 +textureLod(frame,st+vec2(v.x,-v.y),size).rgb+textureLod(frame,st+vec2(-v.x,v.y),size).rgb;
 return max(vec3(0.),c*.25-.067);}
 void main(){
 vec2 offset=st-.5;
 vec3 c=texture2D(frame,st).rgb;
 if(lens.y>0.){
   float focusError=abs(1./max(.25,depthAt(st))-1./lens.x);
   float coc=clamp((focusError-.006)*lens.y,0.,.015);
   if(coc>.0005){
    vec2 arm=vec2(.5625,0.);
    vec3 sum=c;float w=1.;
    for(int j=1;j<=16;j++){
     arm=mat2(-.7374,.6755,-.6755,-.7374)*arm;
     vec2 uv=st+arm*vec2(1.,1.778)*sqrt(float(j)/16.)*coc;
     vec3 col=textureLod(frame,uv,1.).rgb;
     float weight=1.+min(dot(col,vec3(.3,.5,.2)),1.)*1.5;
     sum+=col*weight;w+=weight;
    }
    c=sum/w;
   }
  }
  float organism=smoothstep(.79,.93,c.r-c.b)*smoothstep(.2,.41,c.g);
 c*=cavity();if(effects.y>.5)c+=min(vec3(.44),halo(3.3)*.26+halo(5.4)*.34);
 if(detail>0.5){
  vec3 d=(ray*vec4(offset*2.,1.,1.)).xyz-eye/230.;
  float z=depthAt(st)*length(d);
  d=normalize(d);
  if(detail>1.5&&eye.z>62.&&eye.x<69.){
   float beam=0.;
   for(int i=0;i<12;i++){
    vec3 pt=eye+d*(float(i)+.5)*min(z,14.)/12.;
    vec2 w=pt.yz+vec2(.61,-.54)*(pt.x-45.25)-vec2(2.6,71.);
    float slit=smoothstep(.08,.43,abs(mod(w.y+1.,2.)-1.));
    beam+=slit*(1.-smoothstep(1.1,2.1,abs(w.x)))*(1.-smoothstep(4.,5.,abs(w.y)))*(.81+.19*sin(pt.x*3.+pt.y+clock*.42));
   }
   c+=vec3(.009,.017,.024)*beam*min(1.,z*.15);
  }
  c+=scatter(d,z,vec3(46.,3.,71.),6.2,vec3(.115,.174,.25))
    +scatter(d,z,vec3(56.,6.,43.),7.8,vec3(.012,.062,.092))
    +scatter(d,z,vec3(16.,6.,34.),8.,vec3(.164,.056,.011))
    +scatter(d,z,vec3(98.,4.,37.),7.,vec3(.015,.083,.064))
    +scatter(d,z,vec3(56.,4.,10.),8.,vec3(.115,.022,.009))
    +scatter(d,z,vec3(108.,4.,11.),8.,vec3(.006,.009,.014));
 }
 float range=depthAt(st);
 float warm=1.-smoothstep(26.,40.,distance(eye.xz,vec2(17.,40.)));
 float ward=1.-smoothstep(15.,26.,distance(eye.xz,vec2(94.,40.)));
 float core=1.-smoothstep(13.,23.,distance(eye.xz,vec2(56.,11.)));
 vec3 tint=vec3(.96,1.035,1.07)+warm*vec3(.21,-.04,-.21)+ward*vec3(-.085,.065,-.034)+core*vec3(.18,-.14,.034);
 c*=mix(vec3(1.),tint,.42+.58*smoothstep(.45,4.,range));
 c=mix(c,c*c/(c+.009)*1.13,.74);
 vec3 hot=max(vec3(0.),c-.54);
 c=min(c,vec3(.54))+.51*hot/(hot+.51);
 c*=mix(vec3(.89,.96,1.03),vec3(1.08,1.,.96),smoothstep(.03,.29,dot(c,vec3(.28,.61,.11))));
 c*=1.-.69*effects.z*dot(offset,offset);
 c*=mix(vec3(1.),vec3(.22,.14,.16),outage*(1.-min(1.,scan)*organism));
 float l=dot(c,vec3(.299,.587,.114));
 vec3 thermal=mix(vec3(.008,.079,.163)*sqrt(l)*3.,vec3(1.,.06+.54*c.g,.015),organism);
 float ring=exp(-abs(length(offset)-fract((4.-scan)*.75)) * 46.);
 c=mix(c,thermal+ring*vec3(.06,.36,.44)+length(fwidth(c))*.16,min(1.,scan*3.));
 c+=seal*vec3(.45,.94,1.);
 if(wake>=0.){
  float blink=1.-.93*exp(-pow(abs((wake-2.21)*4.7),2.))-.52*exp(-pow(abs((wake-4.29)*6.),2.));
  float open=smoothstep(.61,4.8,wake)*blink;
  float adjust=1.-smoothstep(2.35,7.56,wake);
  vec2 p=offset-vec2(-.036,.093);
  float exposure=exp(-dot(p,p)*7.)*(1.-smoothstep(2.46,4.68,wake))+.24*exp(-dot(p,p)*3.);
  vec3 defocus=textureLod(frame,st,3.65+adjust*1.57).rgb;
  c=mix(c,defocus,adjust*.98*smoothstep(.29,.7,range))+vec3(1.,.965,.831)*exposure*adjust*mix(.016,1.13,smoothstep(.5,.85,range));
  float aperture=(.68-.57*offset.x*offset.x)*open;
  float y=offset.y+.034*sin(1.9*wake)*(1.-open);
  float lid=max(y-aperture*1.07,-y-aperture*.98);
  c*=mix(vec3(.002,.0001,.0001),vec3(1.),1.-smoothstep(-.052,.019,lid));
  c*=smoothstep(.62,1.13,wake);
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=effects.w*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5)*.022;
 }` })))
 // The HUD and suit share one output shader. Link it during construction
 // while the browser prepares the rest of the deck, even if the prologue
 // is skipped straight to first-person controls.
 renderer.compile(pass,screen)
 return (scene,camera,scan,black,seal,quality,lens=0,strength=0,wake=-1)=>{
 uniforms.wake.value=wake
 const samples=graphics.msaa?2:0
 if(target.samples!==samples){target.dispose();target.samples=samples}
 uniforms.effects.value.set(+graphics.ambient,+graphics.bloom,+graphics.vignette,+graphics.grain)
 uniforms.lens.value.set(lens,graphics.focus?strength:0);uniforms.detail.value=graphics.volume;uniforms.clock.value=performance.now()*.001
 const ratio=wake>=0&&wake<2.38?.53:wake>=2.38&&wake<4.51?.76:1
 target.setSize(Math.round(renderer.domElement.width*ratio),Math.round(renderer.domElement.height*ratio))
 uniforms.scan.value=scan;uniforms.outage.value=Math.min(1,black*1.5);uniforms.seal.value=seal
 renderer.setRenderTarget(target);renderer.render(scene,camera)
 uniforms.eye.value.copy(camera.position)
 uniforms.ray.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
 renderer.setRenderTarget(null);renderer.render(pass,screen)
 }
}
