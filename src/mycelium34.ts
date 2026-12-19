import * as T from 'three'
import {V,group,glow} from './art'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Strand bundles are batched by tissue layer. The bend frame is transported
// along each curve and all child growth is scheduled from its fork point.
const P=Math.PI,C=T.MathUtils.clamp
const vertex=`
 attribute vec3 origin;
 attribute vec4 tissue;
 uniform float clock, extent;
 varying vec3 N;
 varying vec3 viewDir;
 varying vec4 data;
 varying vec2 st;
 void main(){
  float x=tissue.x;
  float u=uv.x;
  float phi=uv.y*6.283185;
  float wave=x*7.6624-clock*7.6624;
  float packet=pow(max(.0,cos(wave)),8.);
  float bulge=.84+.138*sin(tissue.y+u*19.)+.075*cos(tissue.y*5.+u*69.);
  bulge+=.46*pow(max(.0,cos(37.*u+tissue.y)),9.);
  bulge*=1.+.13*packet+.044*cos(phi*5.+u*44.);
  float tip=smoothstep(.0,.045,extent-tissue.x);
  float width=bulge*tip*tissue.z;
  vec3 p=origin+(position-origin)*width;
  p+=vec3(sin(clock*2.+tissue.y+u*8.),cos(wave),cos(u*15.-clock*2.))*tissue.w*u*u*tip;
  vec4 v=modelViewMatrix*vec4(p,1.);
  N=normalMatrix*normal;
  viewDir=-v.xyz;
  st=vec2(u,phi);
  data=vec4(tissue.x,packet,tip,tissue.y);
  gl_Position=projectionMatrix*v;
 }`
const frag=`
 uniform float layer,clock;
 varying vec3 N;
 varying vec3 viewDir;
 varying vec4 data;
 varying vec2 st;
 void main(){
  if(data.z<.04)discard;
  if(layer<0.){gl_FragColor=vec4(.004,.023,.029,.58);return;}
  vec3 v=normalize(viewDir),n=normalize(N);
  float warp=sin(33.*st.x+data.w)+.4*sin(72.*st.x-data.w);
  float vein=pow(.5+.5*sin(7.*st.y+12.*st.x+warp),5.);
  float ridges=.5+.5*cos(93.*st.x+3.*st.y+.64*warp);
  vec3 l=normalize(vec3(-.42,.83,.55));
  float key=max(0.,dot(n,l));
  float rim=pow(1.-clamp(dot(n,v),.0,1.),2.18);
  float spec=pow(max(.0,dot(n,normalize(v+l))),36.);
  float t=data.y;
  float fleck=pow(.5+.5*cos(154.*st.x+st.y*3.+data.w),6.);
  vec3 milk=mix(vec3(.49,.64,.64),vec3(1.,.985,.912),.32+.33*vein+.26*ridges);
  vec3 col=milk*(.29+.78*key)+rim*vec3(.21,.47,.49);
  col+=vec3(.08,.68,.48)*t*(.35+.83*vein)+vec3(.94,1.,.88)*spec;
  col+=vec3(.13,.175,.081)*fleck;
  float a=1.;
  if(layer>.5){
    col=vec3(.13,.52,.47)+vec3(.46,.51,.51)*rim+vec3(.96,1.,1.)*spec;
    a=.13+.34*rim+.52*spec+.057*ridges;
  }
  gl_FragColor=vec4(col,a);
  #include <colorspace_fragment>
 }`
export function filament(parent,points,r,surface='free',seed=0,compact=false){
 const root=group(parent),clock={value:0},extent={value:0}
 const banks=[[],[],[]]
 let n=seed+13209
 const rand=()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296
 const base=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
 const mainLength=base.getLength()
 function strand(line,thickness,start,span,level=0,layer=0,twist=0){
  const seg=compact?[52,12,6][level]:level===0?152:level===1?43:19
  const sides=compact?[8,5,4][level]:level===0?14:level===1?8:6
  const g=new T.TubeGeometry(line,seg,thickness,sides,false)
  const origins=[],data=[],phase=twist||rand()*6
  for(let k=0;k<=seg;k++){
   const f=k/seg,p=line.getPointAt(f)
   const taper=level===0?(1-.53*f)*(.31+.69*T.MathUtils.smoothstep(f,0,.044)):1-.952*Math.pow(f,.83)
   const end=level===0?1-.91*T.MathUtils.smoothstep(f,.93,1):1
   for(let j=0;j<=sides;j++){
    origins.push(p.x,p.y,p.z)
    data.push(start+span*f,phase,taper*end,layer<0?0:level===0?r*.105:thickness*.91)
   }
  }
  g.setAttribute('origin',new T.Float32BufferAttribute(origins,3))
  g.setAttribute('tissue',new T.Float32BufferAttribute(data,4))
  banks[layer+1].push(g)
 }
 strand(base,r,0,.981,0,0,2.41)
 strand(base,r*1.29,0,.981,0,1,2.41)
 const frames=base.computeFrenetFrames(144,false)
 for(let i=0;i<(surface==='initial'?0:compact?2:4);i++){
  const path=[]
  for(let j=0;j<=144;j++){
   const f=j/144,t=1.57*i+f*36+.7*Math.sin(f*17+i)
   const width=r*(.92-.59*f)*(.96+Math.sin(f*19)*.24)*Math.min(1,j/5,(144-j)/8)
   const p=base.getPointAt(f)
   path.push(p.addScaledVector(frames.normals[j],Math.cos(t)*width).addScaledVector(frames.binormals[j],Math.sin(t)*width))
  }
  strand(new T.CatmullRomCurve3(path),r*(.18+i*.034),0,.981,0)
 }
 const normal=surface==='tray'?new V(0,1,0):surface==='case'?new V(0,0,1):null
 if(normal){
  const path=[]
  for(let j=0;j<=54;j++){
   let p=base.getPointAt(j/54)
   if(surface==='tray')p.y=.084
   else p.z=.692
   path.push(p)
  }
  strand(new T.CatmullRomCurve3(path),r*1.33,0,.981,0,-1)
 }
 const count=surface==='initial'?0:compact?7:surface==='case'?28:Math.min(31,Math.floor(mainLength/(2.75*r)))
 for(let j=0;j<count;j++){
  const f=(j+.47)*.904/count,k=Math.floor(f*144),o=base.getPointAt(f)
  const axis=base.getTangentAt(f)
  const outward=normal||frames.binormals[k]
  const perp=new V().crossVectors(axis,outward).normalize().multiplyScalar(j%2?1:-1)
  const reach=r*(surface==='case'?4+rand()*7:1.771+rand()*4.47)
  const start=f*.981,span=Math.min(.97-start,.071+.145*rand())
  const path=[]
  for(let j=0;j<=10;j++){
   const v=j/10
   const p=o.clone().addScaledVector(perp,v*reach*(.82+.104*Math.sin(v*5)))
    .addScaledVector(axis,reach*v*(.6+.26*Math.sin(k+v*4)))
    .addScaledVector(outward,r*(.55*Math.sin(P*v)+.19*Math.sin(v*9)))
   if(surface==='tray')p.y=Math.max(.086,p.y)
   if(surface==='case'){p.z=Math.max(.697,p.z);p.x=Math.min(.641,p.x);p.y=Math.max(.079,p.y)}
   path.push(p)
  }
  const twig=new T.CatmullRomCurve3(path)
  strand(twig,r*(.225+rand()*.302),start,span,1)
  for(let i=0;i<3;i++){
   const q=twig.getPointAt(.29+i*.213),end=q.clone().addScaledVector(axis,reach*(i===1?-.263:.312)).addScaledVector(perp,reach*.219)
   strand(new T.CatmullRomCurve3([q,q.clone().lerp(end,.46).addScaledVector(outward,r*.33),end]),r*.143,start+span*(.29+i*.213),span*.384,2)
  }
 }
 banks.forEach((arr,i)=>{
  if(!arr.length)return
  const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:frag,uniforms:{clock,extent,layer:{value:i-1}},transparent:i!==1,depthWrite:i===1})
  const o=new T.Mesh(mergeGeometries(arr),mat)
  if(i===0)o.renderOrder=-1
  if(i===2)o.renderOrder=2
  o.userData.keep=true;root.add(o)
 })
 if(compact)return (f,t)=>{root.visible=f>0;extent.value=f;clock.value=t}
 const tip=glow(root,0x8dffcb,0,0,0,r*6.3,r*6.3,.721)
 return (f,t)=>{
  root.visible=f>0
  if(!root.visible)return
  extent.value=f;clock.value=t
  tip.position.copy(base.getPointAt(C(f-.027,0,1)))
  tip.material.opacity=(f>.985?.13:.611)+.161*Math.sin(10*t)
 }
}
