import * as T from 'three'
import {earth} from './planet47'
import {graphics} from './graphics58'

// The horizon is a sphere in screen-height units, so the limb and every
// stellar point stay round at any viewport ratio. Reuse the in-game
// earth texture. Lighting and the cloud deck move at different rates.
export function dawn61(scene:T.Scene){
 const uniforms={earth:{value:earth},clock:{value:0},aspect:{value:1},sunAt:{value:new T.Vector2()},offset:{value:new T.Vector2()},glare:{value:1}}
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms,depthWrite:false,depthTest:false,
  vertexShader:`varying vec2 v;
  void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}`,
  fragmentShader:`
  varying vec2 v;
  uniform float clock,aspect,glare;
  uniform sampler2D earth;
  uniform vec2 sunAt,offset;
  vec3 noise3(vec2 p){
   vec3 k=fract(vec3(p.xyx)*vec3(.11369,.13787,.1099));
   k+=dot(k,k.yzx+19.19);return fract((k.xxy+k.yzz)*k.zyx);
  }
  float grain(vec2 p){
   vec2 i=floor(p),s=fract(p);s=s*s*(3.-2.*s);
   return mix(mix(noise3(i).x,noise3(i+vec2(1.,0.)).x,s.x),
    mix(noise3(i+vec2(0.,1.)).x,noise3(i+1.).x,s.x),s.y);
  }
  float cirrus(vec2 p){
   float a=0.,w=.48;
   for(int j=0;j<5;j++){a+=w*grain(p);p=mat2(1.72,1.33,-1.33,1.72)*p+13.53;w*=.55;}
   return a;
  }
  vec3 field(vec2 p,float n,float energy){
   vec3 m=noise3(floor(p*n));
   vec2 d=fract(n*p)-.19-.62*m.yz;
   float x=length(d),b=max(1.,n*.0036),r=(.009+.04*pow(m.y,4.))*b*sqrt(n/35.);
   float l=(exp(-x*x/(r*r))+.045*exp(-x*16.))*smoothstep(.748,.983,m.x);
   if(n<25.&&m.y>.39){
    float glint=smoothstep(.899,.992,m.x);
    vec2 axis=abs(mat2(.986,.167,-.167,.986)*d);
    l+=glint*(.14*exp(-x*17.)+.47*(exp(-axis.x*138.-axis.y*19.)+exp(-axis.y*161.-axis.x*11.)));
   }
   return mix(vec3(.39,.68,1.),vec3(1.,.77,.51),m.z)*l*energy*(.776+.224*cos(m.x*42.+clock));
  }
  void main(){
   vec2 p=(v-sunAt)*vec2(aspect,1.);
   float radius=1.69*pow(aspect/1.777,.6);
   vec2 pole=normalize(vec2(-.524,.852));
   vec2 q=p+pole*radius;
   float d=length(q)-radius;float altitude=abs(d);
   vec2 stars=(v-.5)*vec2(aspect,1.)+offset;
   vec2 grainAt=mat2(.772,-.636,.636,.772)*stars;
   float band=exp(-7.*abs(grainAt.y-.205+.074*sin(5.*grainAt.x)));
   vec2 raw=vec2(1.3*grainAt.x,grainAt.y*4.7);
   float neb=cirrus(3.8*raw+19.5);
   vec3 col=vec3(.0009,.0024,.0069)+vec3(.004,.011,.018)*neb;
   col+=vec3(.053,.099,.155)*pow(max(.01,neb),3.3)*(.19+band*1.64);
   col+=mix(vec3(.004,.013,.03),vec3(.088,.033,.017),smoothstep(.29,.81,neb))*band*neb*neb;
   col+=field(stars,21.,4.8)+field(stars+1.147,60.,1.38)+field(stars+3.73,139.,.39)*(.48+band);
   float dist=length(p);
   float hot=exp(-dist*5.6);
   if(d<0.){
    vec2 n=q/radius;
    float z=sqrt(max(.000001,1.-dot(n,n)));
    vec3 normal=vec3(n,z);
    vec3 light=normalize(vec3(-.283,.487,-.836));
    float angle=dot(normal,light);
    float day=smoothstep(-.28,.59,angle);
    // Two levels of cloud erosion on the curved ground. The afternoon limb
    // falls into a deep blue shadow with a few warm city clusters.
    vec2 uv=vec2(.563+.514*n.x,.932-.85*z+.069*n.y)+vec2(.00051*clock,.001*sin(clock*.12));
    vec3 albedo=texture2D(earth,uv).rgb;
    vec3 high=texture2D(earth,uv*3.75+vec2(.328,-.123)+.00043*clock).rgb;
    float detail=high.r;
    float cloud=smoothstep(.083,.53,albedo.r+.184*detail);
    vec3 mid=mix(vec3(.045,.193,.406),vec3(.25,.576,.881),high.b);
    vec3 color=mix(albedo*mid,vec3(.69,.853,1.1)*(.6+.65*detail),cloud*.71);
    vec3 night=color*vec3(.018,.049,.11)+vec3(.001,.004,.011);
    float coast=cirrus(uv*21.);
    float land=smoothstep(.504,.768,coast+.21*detail);
    float village=smoothstep(.914,.991,noise3(floor(uv*1452.)).x);
    float roads=exp(-abs(.556-grain(uv*166.))*76.);
    float city=(village*(.19+2.14*roads)+.22*roads+.038)*land*land*(1.-cloud*.87);
    night+=vec3(1.,.441,.097)*city;
    col=mix(night,color*vec3(.49,.716,1.24),day*day);
    col+=vec3(.7,.286,.119)*hot*day*(.36+.82*cloud+.21*detail);
    col+=vec3(.008,.118,.295)*exp(d*14.);
    col=mix(col,vec3(.009,.043,.099),.28*smoothstep(0.,.34,z));
   }
   vec3 blue=vec3(.036,.432,1.14),amber=vec3(1.2,.348,.073);
   vec3 tint=mix(blue,amber,smoothstep(.04,.724,hot));
   col+=tint*(.153*exp(-altitude*17.5)+.72*exp(-altitude*63.)+.85*exp(-altitude*203.));
   col+=mix(vec3(.71,1.,1.38),vec3(1.53,1.19,.65),hot)*exp(-altitude*411.);
   col+=vec3(.53,.142,.038)*exp(-altitude*79.)*exp(-abs(p.x)*2.45);
   // A very thin refracted band just above the limb, plus feathered solar
   // rays. Keep the on-axis glow compact enough to silhouette the hull.
   col+=vec3(.074,.237,.41)*exp(-abs(d-.014)*362.)*(.3+hot);
   float a=atan(p.x,p.y+.000001);
   float rays=.38+.33*sin(a*34.+.81*sin(11.*a))+.23*sin(17.*a+.35);
   col+=vec3(1.,.55,.22)*(1.81*exp(-dist*20.)+.266*exp(-dist*5.4)+.106*rays*exp(-dist*9.))*glare;
   col+=vec3(1.39,1.,.616)*(1.91*exp(-dist*49.)+smoothstep(.018,.020,.038-dist));
   float streak=exp(-abs(p.y)*530.-abs(p.x)*4.41)+.396*exp(-abs(p.y)*153.-abs(p.x)*7.2);
   col+=vec3(1.,.65,.39)*streak*glare;
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`
 }))
 sky.name='Dawn · NE–01';sky.frustumCulled=false;sky.renderOrder=-90
 sky.visible=false;scene.add(sky)
 return (t:number|null,aspect=1,x=0,y=0)=>{
  sky.visible=t!==null
  if(t===null)return
  uniforms.aspect.value=aspect;uniforms.clock.value=t
  uniforms.glare.value=graphics.bloom?1:.54
  uniforms.sunAt.value.set(.754+.022*Math.cos(.047*t)+x*.011,.733+.027*Math.sin(.059*t)+y*.012)
  uniforms.offset.value.set(.026*Math.sin(t*.026)-x*.007,y*.007+.012*Math.cos(.034*t))
 }
}
