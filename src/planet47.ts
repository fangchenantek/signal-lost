import * as T from 'three'

// Generate the shared surface only once. The existing sky shader still animates
// high clouds, lighting and the atmosphere without repeating these noise layers.
export let earth:T.Texture
export function bakeEarth(renderer:T.WebGLRenderer,defer=false){
 const target=new T.WebGLRenderTarget(1536,1024,{
  depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,
  anisotropy:8,wrapS:T.MirroredRepeatWrapping,wrapT:T.MirroredRepeatWrapping,
  colorSpace:T.SRGBColorSpace
 })
 earth=target.texture
 earth.name='Earth / procedural'
 const quad=new T.PlaneGeometry(2,2)
 const mat=new T.ShaderMaterial({
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
  varying vec2 st;
  float hash(vec2 x){
   vec3 p=fract(vec3(x.xyx)*vec3(.1031,.1030,.0973));
   p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
  }
  float n(vec2 p){
   vec2 i=floor(p),s=fract(p);s=s*s*(3.-2.*s);
   return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),
              mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);
  }
  float f(vec2 p){
   float h=0.,w=.46;
   for(int i=0;i<8;i++){
    h+=w*n(p);p=mat2(1.62,1.21,-1.21,1.62)*p+7.91;w*=.54;
   }
   return h;
  }
  float vapor(vec2 p){
   vec2 d=p-vec2(.825,.387);
   float r=length(d);
   float spin=2.9*exp(-r*6.)-.72*log(.022+r);
   float C=cos(spin),S=sin(spin);
   vec2 v=mat2(C,-S,S,C)*d;
   
   vec2 flow=v;
   vec2 w=vec2(n(flow*9.),n(flow*9.+31.))-0.5;
   flow+=.043*w+.018*vec2(n(flow*31.),n(flow*23.+41.));
   float h=f(flow*25.);
   float bands=f(flow*vec2(8.,38.)+3.12);
   float fine=f(p*182.);
   float wall=1.-smoothstep(.022,.11,r);
   float body=.55*h+.46*bands+.38*(fine-.5)+.19*wall;
   float density=smoothstep(.47,.70,body)*.86+.13*smoothstep(.4,.58,h);
   return density*smoothstep(.008,.017,r+.002*(fine-.5));
  }
  void main(){
   vec2 p=st*vec2(1.5,1.);
   float coast=f(4.2*p+8.3)-.19-p.x*1.05+.11*sin(p.y*9.);
   float ridges=f(p*23.+53.);
   float shallow=1.-smoothstep(0.,.1,abs(coast));
   vec3 sea=mix(vec3(.004,.018,.063),vec3(.008,.085,.16),f(6.*p));
   sea+=shallow*shallow*vec3(.015,.22,.19);
   vec3 ground=mix(vec3(.021,.06,.027),vec3(.39,.266,.147),smoothstep(.31,.8,ridges));
   ground=mix(ground,vec3(.72,.75,.78),smoothstep(.715,.82,ridges));
   vec3 base=mix(sea,ground,smoothstep(-.003,.002,coast));
   float a=vapor(p),b=vapor(p+vec2(.003,.004));
   float light=clamp(.72+.42*(a-b)+.2*(a-.5),.3,1.);
   vec3 col=mix(base*(1.-.6*b),vec3(.89,.95,1.)*light,a);
   gl_FragColor=vec4(col,1.);
  }`
 })
 const scene=new T.Scene(),camera=new T.Camera()
 scene.add(new T.Mesh(quad,mat))
 function run(){
  const old=renderer.getRenderTarget()
  try{renderer.setRenderTarget(target);renderer.render(scene,camera)}
  finally{renderer.setRenderTarget(old);quad.dispose();mat.dispose()}
 }
 if(defer){
  const old=renderer.getRenderTarget()
  try{renderer.setRenderTarget(target);renderer.compile(scene,camera)}
  finally{renderer.setRenderTarget(old)}
 }else run()
 renderer.domElement.addEventListener('webglcontextrestored',run)
 return run
}
