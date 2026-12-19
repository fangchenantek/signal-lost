import * as T from 'three'
import {box,tube,orb,glow} from './art'
import {at,bevel,print,flatten,ice,amber,black,lamp} from './atelier'
import {porcelain54 as ivory,steel54 as steel,slate54 as slate} from './service54'
import {reflections} from './materials'
import {iceSample} from './sample54'
const P=Math.PI,S=T.MathUtils.smoothstep
const hoop=(p,m,r,h,d=.045)=>{
 const ring=box(p,m,0,h,0,1,1,1,new T.TorusGeometry(r,d,9,80))
 ring.rotation.x=P/2
 return ring
}
export function canister55(parent){
 const g=at(parent,0,0,0),panels=[],caps=[]
 for(let i=0;i<12;i++){
  const o=at(g,0,0,0,i*P/6)
  bevel(o,slate,0,0,1.39,.749,3.62,.188,.037)
  for(let j=-1;j<=1;j++){
   bevel(o,i%3===1?steel:ivory,0,j*1.126,1.475,.728,1.097,.149,.046)
   for(const x of [-.28,.28])for(const y of [-.44,.44])tube(o,black,x,j*1.126+y,1.553,.047,.031,.047).rotation.x=P/2
  }
  for(const s of [-1,1]){
   bevel(o,steel,0,s*1.421,1.56,.736,.28,.12)
   bevel(o,i%3===1?amber:slate,0,s*1.42,1.645,.465,.108,.083)
   for(let k=-2;k<=2;k++)box(o,black,k*.091,s*.797,1.555,.051,.319,.037).rotation.z=-.33
  }
  if(i%3===0){
   bevel(o,black,0,0,1.56,.703,.584,.05)
   print(o,'X–07',0,.082,1.59,.59,.223,ice,'#081620')
   for(let j=-3;j<=3;j++)box(o,amber,.071*j,-.139,1.608,.037,.101,.016).rotation.z=-.36
  }
  flatten(o);panels.push(o)
 }
 for(const s of [-1,1]){
  const cap=at(g,0,s*1.89,0)
  tube(cap,slate,0,0,0,3.18,.37,3.18)
  for(let j=0;j<4;j++)hoop(cap,j===2?amber:steel,1.55,.103*j-.16,.063)
  tube(cap,steel,0,s*.256,0,2.81,.19,2.81)
  hoop(cap,ice,1.01,s*.352)
  for(let k=0;k<12;k++){
   const f=at(cap,0,0,0,k*P/6)
   bevel(f,slate,0,s*.353,1.215,.32,.11,.247)
   bevel(f,ivory,0,s*.397,.675,.224,.11,.52)
  }
  flatten(cap);caps.push(cap)
 }
 return {g,close(f){
  panels.forEach((o,i)=>{const r=(1-S(f,i%2*.17,.59+i%2*.15))*1.86;o.position.set(r*Math.sin(o.rotation.y),0,r*Math.cos(o.rotation.y))})
  caps.forEach((o,i)=>o.position.y=(i?1:-1)*(1.89+2.31*(1-S(f,.48,1))))
 }}
}
export function treatment55(){
 const scene=new T.Scene,cam=new T.PerspectiveCamera(43,1,.04,90)
 reflections(scene);scene.background=new T.Color(0x040b13);scene.add(new T.HemisphereLight(0xc2dcff,0x595563,1.36))
 const chamber=at(scene,0,0,0),payload=at(scene,0,0,0),sample=at(payload,0,0,0)
 const capsule=canister55(payload)
 const scan=at(scene,0,0,0),rack=at(scene,0,0,0)
 for(let i=-4;i<=4;i++)hoop(chamber,i%3?steel:ice,5.78,i*1.46,.109)
 for(let i=0;i<32;i++){
  const f=at(chamber,0,0,0,i*P/16)
  bevel(f,slate,0,0,6.03,1.21,13,.38)
  bevel(f,steel,0,0,5.63,.18,13,.277)
  for(let k=-2;k<=2;k++){
   bevel(f,black,.36,2.36*k,5.74,.39,2.13,.29)
   box(f,i%4===0?amber:ice,.36,k*2.36,5.572,.055,1.92,.046)
  }
  const b=at(scan,0,0,0,i*P/16)
  bevel(b,steel,0,0,2.21,.371,.373,.411)
  box(b,ice,0,0,1.983,.282,.161,.053)
  const d=at(rack,0,0,0,i*P/16)
  for(let s of [-1,1]){
   bevel(d,steel,0,s*3.92,2.59,.391,2.34,.597)
   bevel(d,ivory,0,s*3.46,2.283,.32,1.37,.246)
   box(d,amber,0,s*2.92,2.113,.22,.082,.057)
  }
 }
 for(const s of [-1,1]){
  hoop(rack,steel,2.61,s*2.82,.13)
  hoop(scan,ice,2.06,s*.22)
 }
 for(const g of [chamber,scan,rack])flatten(g)
 const specimen=at(sample,0,-2.76,0)
 iceSample(specimen,specimen,{value:-100},false)
 const melt=new T.MeshStandardMaterial({color:0x342123,emissive:0xff4204,flatShading:true,metalness:.43,roughness:.31})
 const slug=box(payload,melt,0,0,0,1,1,1,new T.IcosahedronGeometry(1,3))
 const beam=lamp(scene,0x39acff,0,0,.28,66,7),fill=lamp(scene,0x95cdff,2,2.6,3.66,68,11)
 const flare=glow(scene,0x52cfff,0,0,1.15,5,1,.9),heat=glow(scene,0xff7322,0,0,1.31,5,5,.7)
 return (renderer,t)=>{
  const burn=S(t,4.08,5.97),cool=S(t,6.14,9.28),f=S(t,9.27,13.48)
  payload.rotation.y=.207*t+S(t,9,14)*.78
  payload.position.y=5.42*(1-S(t,0,1.75))-7*S(t,14.08,15.66)
  scan.rotation.y=t*2.15;scan.position.y=3.15*Math.cos(3.64*(t-1.51))*(1-burn)+6*S(t,6,8.1)
  rack.rotation.y=-t*.35
  beam.position.y=flare.position.y=scan.position.y;beam.color.setRGB(.19+.81*burn,.52-.32*burn,1-.97*burn)
  beam.intensity=(62+43*Math.cos(26*t)+238*burn)*(1-cool)
  flare.material.opacity=(1-burn)*(.76+.23*Math.cos(26*t))
  heat.material.opacity=burn*(1-cool)*.96
  sample.scale.setScalar(1-.999*burn);sample.visible=burn<1
  sample.rotation.y=P
  slug.scale.set(burn*1.14,burn*(1.49-.44*cool),burn*1.14)
  melt.emissiveIntensity=(1-cool)*3.71;slug.visible=burn>0&&f<.96
  capsule.g.visible=t>=8.1
  capsule.close(f);capsule.g.scale.setScalar(1+(1-S(t,8.1,9.3))*.96)
  const a=-.47+.17*t,d=7.65-1.46*S(t,1,4)-.68*S(t,6.1,9.43)
  cam.position.set(Math.sin(a)*d,1.19*Math.cos(t*.347),Math.cos(a)*d)
  cam.near=.04+Math.max(0,d-4.36)
  cam.lookAt(0,payload.position.y*.41,0);cam.fov=51+5*f;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  renderer.render(scene,cam)
 }
}
