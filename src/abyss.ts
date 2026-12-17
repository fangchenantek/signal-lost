import * as T from 'three'
import {box,orb,batch,group,glow,V} from './art'
import {tissue} from './tissue'
import {form,surface,tendril,valve} from './morphology'
const {sin,cos,PI}=Math
const pearl=tissue(0xcfa98f,'bone'),skin=tissue(0x274956),coral=tissue(0xc74827,'muscle')
const clock={value:0}
export function drift(t){clock.value=t}
function veil(color,lit){
 const m=new T.MeshPhysicalMaterial({color,transparent:true,opacity:.59,emissive:lit,emissiveIntensity:.46,depthWrite:false,roughness:.24,iridescence:.86,side:T.DoubleSide})
 m.userData.deforms=true
 m.onBeforeCompile=s=>{
  s.uniforms.tide=clock
  s.vertexShader='uniform float tide;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   float w=max(0.,position.z-.09),p=tide*2.52-position.z*4.7+position.y*3.+modelMatrix[3].x;
   transformed.xy+=w*w*vec2(.42*sin(p+position.x*3.)+.23*sin(tide*1.63),.32*cos(p*.83)+.18*sin(tide*1.28));
  `)
 }
 return m
}
const blue=veil(0x50cfde,0x157fc2),rose=veil(0xff997e,0xe73c27)
const tufts=[]
export function garden(p,x,y,z,r,warm=false){
 let prefab=tufts[+warm]
 if(!prefab){
  prefab=tufts[+warm]=new T.Group()
  box(prefab,coral,0,0,.05,.86,.86,.57,valve)
  for(let i=0;i<35;i++){
   const a=i*2.4,d=.19+.38*Math.sqrt(i/35),h=.99-.29*d+.15*sin(i*26)
   const at=(v,b,z)=>[d*v*cos(a+b),d*v*sin(a+b),z]
   tendril(prefab,warm?rose:blue,[at(.38,0,.11),at(.8,.08,.38),at(1.23,.27,.6),at(1.35,.04,h)],.061,.29,11,6,.05)
   orb(prefab,warm?rose:blue,...at(1.35,.04,h),.073,.073,.109)
  }
  batch(prefab)
  glow(prefab,warm?0xff4817:0x38ebff,0,0,.54,1.67,1.45,.36)
 }
 const o=prefab.clone();p.add(o);o.position.set(x,y,z);o.scale.setScalar(r);return o
}
const scale=form([[-.13,.005,.01,0],[-.053,.09,.036,.018],[.05,.098,.034,0],[.105,.024,.014,0]],4,.072,12,6)
export function scales(g,m){
 for(let s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<8;j++){
  const z=.38-j*.143+.06*(i%2)
  const a=.53+i*.33,r=.477-.203*z*z
  box(g,m,s*r*sin(a),.724+r*cos(a),z,1.18,.97,1.15,scale).rotation.set(.04,.16*s,-s*a)
 }
}
export function specimen(g,i){
 const parts=[],body=group(g)
 const light=i%2?'#ff834c':'#72fff4'
 if(i===0||i===4){
  body.rotation.x=i===0?-.98:-1.38
  const ray=i===4
  const hull=form([[-1,.043,.038,0],[-.63,.066,.113,0],[-.33,.192,.251,.023],[.18,.287,.354,0],[.47,.211,.28,.02],[.66,.029,.06,.042]],7,.034,48,34)
  box(body,ray?coral:skin,0,0,0,ray?1.43:1,ray?.53:1,1,hull)
  for(let s of [-1,1]){
   const fin=group(body);parts.push([fin,s,.54]);fin.position.set(s*.15,.013,.24)
   const geo=surface(32,25,(a,t)=>{
    const d=Math.sin(t*PI)**.76
    return [t*(ray?.58:.34),.024*d*sin(a)+.062*Math.sin(t*5)+.017*cos(a*10),d*(ray?.45:.24)*cos(a)-t*.59]
   })
   box(fin,ray?rose:blue,0,0,0,s,1,1,geo)
   for(let j=0;j<7;j++)tendril(fin,pearl,[[0,0,0],[s*.22,.052,-.38+.068*j],[s*(ray?.56:.32),-.046,-.59]],.012,.12,9,5)
   orb(body,light,s*.207,.081,.474,.111,.093,.114)
   for(let j=0;j<10;j++)box(body,pearl,s*(.282-.013*j),.063,.31-.08*j,.62,1,.86,scale).rotation.z=-s*1.29
   tendril(body,ray?rose:blue,[[0,0,-.65],[0,s*.127,-.91],[0,s*.31,-1.09]],.139,.05)
  }
 }else if(i===1){
  for(let s of [-1,1]){
   const wing=group(body);parts.push([wing,s,.39]);wing.position.y=-.67
   box(wing,pearl,s*.115,.66,0,.53,1.39,1.26,form([[-.62,.01,.01,0],[-.26,.51,.45,0],[.17,.49,.51,0],[.58,.01,.014,0]],16,.093,64,25))
  }
  orb(body,coral,0,-.03,0,.43,.87,.76);orb(body,light,0,.1,.364,.263,.34,.126)
 }else if(i===2){
  garden(body,0,-.51,0,1.16,true).rotation.x=-1.57
  box(body,skin,0,-.51,0,.82,.81,1,valve)
 }else if(i===3){
  for(let j=0;j<16;j++){
   const a=j*.418,d=.53-.016*j
   let limb=group(body);parts.push([limb,j,.16]);limb.position.set(d*cos(a),.82-.105*j,d*sin(a))
   box(limb,j%2?pearl:skin,0,0,0,.46,.31,.43,valve)
   orb(limb,light,0,0,.194,.055,.048,.064)
   for(let s of [-1,1])tendril(limb,coral,[[0,0,0],[s*.21,-.09,.08],[s*.29,-.236,.17]],.053)
  }
 }else{
  box(body,blue,0,.365,0,1.15,1.15,1.06,valve).rotation.x=-1.57
  orb(body,coral,0,.39,0,.62,.57,.65)
  for(let j=0;j<20;j++){
   const a=j*2.4
   let limb=group(body);parts.push([limb,j,.22]);limb.position.set(.414*cos(a),.26,.414*sin(a))
   tendril(limb,j%4?blue:pearl,[[0,0,0],[.09,-.43,.076],[-.07,-.78,.12],[0,-1.14+.154*sin(a),0]],.048,.08,19)
  }
 }
 batch(body)
 return t=>{
  parts.forEach(([o,s,k],j)=>o.rotation.z=i===1?-s*(.28+.19*sin(t*1.84)):k*sin(2.62*t+j*.68)*(i===0||i===4?s:1))
  body.rotation.z=.12*sin(t*1.52+i);body.scale.y=1+.052*sin(3*t+i)
 }
}
