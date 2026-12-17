import * as T from 'three'
import {box,orb,group,batch,V,glow} from './art'
import {reef,polyp,valve} from './morphology'
import {tissue} from './tissue'
// Branch length and thickness decay together. Build only once per colony.
import {garden,drift} from './abyss'
export function secretion(){
 const ooze=new T.MeshPhysicalMaterial({color:0x477525,emissive:0x294411,emissiveIntensity:.52,clearcoat:1,roughness:.113,clearcoatRoughness:.047,metalness:.17,iridescence:.72,transparent:true,opacity:.78,depthWrite:false})
 ooze.userData.deforms=true
 ooze.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 wet;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nwet=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader='varying vec3 wet;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 uvw=wet.xz;
   float wave=sin(uvw.x*16.+cos(uvw.y*11.))+sin(uvw.y*22.+cos(uvw.x*7.));
   vec3 eye=normalize(cameraPosition-wet);
   vec3 N=normalize(vec3(.14*sin(wave*2.+uvw.x*9.),1.,.14*cos(wave*2.+uvw.y*13.)));
   float f=pow(1.-max(0.,dot(eye,N)),3.);
   float sheen=pow(max(0.,dot(reflect(-eye,N),normalize(vec3(-.22,.52,-.74)))),29.);
   outgoingLight=outgoingLight*.48+vec3(.061,.126,.009)*(.64+.32*wave)+vec3(.4,.86,.71)*(sheen+.42*f);
   #include <opaque_fragment>`)
 }
 return ooze
}
export async function colonies(scene){
 const ooze=secretion()
 const colonies=[],husk=tissue(0x291624),artery=tissue(0x933341,'bone')
 const amber=new T.MeshStandardMaterial({color:0xe79156,emissive:0xe23913,roughness:.23})
 let seed=1811
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(const [x,y,z,angle,span] of [[53,2.9,59,1.571,2.55],[43,3,49,1.571,4.1],[21,3,27,0,4.4],[49,4.2,54,Math.PI,4.7],[63,4.1,54,Math.PI,4.9],[69,4,34,-1.571,4],[59,3.8,62,-1.571,3],[103,4,28,0,4.85],[82,4.2,52,Math.PI,4.1],[4,4.15,38,1.571,5.45],[26,4.1,53,Math.PI,5.1],[97,3.8,3,0,4.9],[108,3.5,43,-1.571,3.2],[92,3,28,0,3],[78,3.5,34,1.571,2.8],[56,4.6,2,0,4.35],[39,4.1,13,1.571,3.9],[73,4,18,-1.571,3.9],[46,4,24,Math.PI,3.4],[65,4,24,Math.PI,3.4]]){
  if(colonies.length%3===2)await new Promise(r=>setTimeout(r,8))
  const p=group(scene),tree=group(p),bud=group(p)
  p.position.set(x,y,z);p.rotation.y=angle
  function grow(start,a,len,r,level){
   let pts=[start],tip=start.clone()
   for(let j=1;j<=5;j++){
    a+=(rand()-.5)*.59
    tip=tip.clone().add(new V(Math.cos(a)*len*.2,Math.sin(a)*len*.2,0))
    tip.y=T.MathUtils.clamp(tip.y,.14-y,7.8-y)
    tip.z=.18+rand()*.105+r*1.24
    pts.push(tip)
   }
   const path=new T.CatmullRomCurve3(pts),geo=new T.TubeGeometry(path,10,r,6)
   let pos=geo.attributes.position
   for(let j=0;j<pos.count;j++){
    const t=Math.floor(j/7)/10,pt=new V().fromBufferAttribute(pos,j).lerp(path.getPointAt(t),t*(level?.48:.96))
    pos.setXYZ(j,pt.x,pt.y,pt.z)
   }
   geo.computeVertexNormals()
   box(tree,rand()<.28?artery:husk,0,0,0,1,1,1,geo)
   if(level){
    grow(tip,a-.26,len*.65,r*.57,level-1)
    grow(pts[3],a+.49+rand()*.61,len*.7,r*.49,level-1)
   }
  }
  for(let j=0;j<13;j++)grow(new V(0,0,.31),j*2.4,span*(.32+.29*rand()),span*.047,2)
  reef(tree,span*.72)
  for(let j=0;j<7;j++){
   let a=j*2.4,d=span*(.25+.051*j)
   garden(p,d*Math.cos(a),Math.max(.17-y,d*Math.sin(a)*.75),.33+span*.11,span*(.174+.093*Math.cos(a)),j%3!==1)
  }
  if(span>=3){
   const wet=group(p);wet.position.y=.012-y
   for(let j=0;j<50;j++){
    const a=j*2.4,m=j<13?.64+.52*rand():.034+.113*rand()
    const x=Math.sin(a)*(j<13?1.35:2.34)*rand(),z=.56+rand()*2.27
    orb(wet,ooze,x,.019,z,m*(.62+rand()),.023+m*.041,m*1.67).rotation.y=a
   }
   batch(wet)
   glow(wet,0xa4fd41,0,.087,1.64,3.14,.61,.14)
   const foot=group(p);foot.position.set(0,.022-y,.87);foot.rotation.x=-Math.PI/2
   foot.scale.set(1,.58,.46);reef(foot,2.03)
   for(let j=0;j<7;j++)garden(p,1.8*Math.sin(j*8.2),.073-y,.62+.241*j,.45+.31*Math.cos(j*4.6),j%2===0).rotation.x=-1.57
  }
  const crowns=[]
  for(let i=0;i<5;i++){
   const u=i*2.39996,d=span*(.109+.038*i),r=span*(.113+.056*Math.cos(u))
   const o=polyp(p,r);o.position.set(d*Math.cos(u),d*Math.sin(u),.22+span*.119)
   o.rotation.set(-.28*Math.sin(u),.35*Math.cos(u),u)
   crowns.push([o,r])
  }
  for(let i=0;i<24;i++){
   let a=i*2.4,r=rand()*span*.29,d=span*(.04+rand()*.118)
   box(tree,husk,r*Math.sin(a),r*Math.cos(a),.34,d*1.56,d*2,d*1.7,valve).rotation.z=a
   if(i%3===0)orb(bud,amber,r*Math.sin(a),r*Math.cos(a),.36+d*.66,d*.71,d*1.18,d*.61).rotation.z=a
  }
  batch(tree);batch(bud)
  const haze=glow(p,0xff4224,0,0,.5+span*.17,span*1.31,span,.3)
  colonies.push({p,bud,haze,crowns})
 }
 return (eye,time,cold)=>{
  ooze.emissiveIntensity=.57+.09*Math.sin(time*1.44)
  drift(time)
  amber.emissiveIntensity=cold?.065:.76+.21*Math.sin(time*2.3)
  for(let {p,bud,haze,crowns} of colonies){
   p.visible=p.position.distanceToSquared(eye)<640
   if(!p.visible)continue
   const breath=Math.sin(time*2.3+p.position.z)
   crowns.forEach(([o,r],j)=>{o.scale.z=r*(1+.16*Math.sin(time*2.3+j));o.rotation.z=j*2.39996+.08*Math.sin(time+j)})
   bud.scale.set(1,1+.037*breath,1+.12*breath)
   haze.material.opacity=cold?0:.24+.14*breath
  }
 }
}
