import * as T from 'three'
import {box,orb,group,tube,batch,glow,V,texture} from './art'
import {tissue} from './tissue'
import {form,surface,tendril,valve,polyp} from './morphology'
import {pipe} from './industry'

const shell=tissue(0x554251)
const bone=tissue(0xe1b68e,'bone')
const flesh=tissue(0xb84639,'muscle')
const heat='#ff5123', golden='#ffc25c'
const fang=new T.ConeGeometry(.5,1,11,9)
const teeth=fang.attributes.position
for(let j=0;j<teeth.count;j++){
 const y=teeth.getY(j)+.5
 teeth.setZ(j,teeth.getZ(j)+.17*y*y)
}
fang.computeVertexNormals()
// Project the iris onto the curved globe. Fibres follow the pupil rather than UV latitude.
const irisMap=texture(1536,1536,c=>{
 let seed=1943
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 c.translate(768,768)
 const gradient=c.createRadialGradient(0,0,70,0,0,760)
 ;['#ffcd59','#e67121','#a63612','#652018','#230911','#090413'].forEach((v,i)=>gradient.addColorStop(i/5,v))
 c.fillStyle=gradient;c.fillRect(-768,-768,1536,1536)
 for(let i=0;i<6700;i++){
  let a=rng()*6.283,b=13*rng(),r=118+rng()*400,l=40+230*rng()
  c.strokeStyle=['#250413','#ffb73d','#ff4c10','#fff4a2','#080312'][i%5]
  c.lineWidth=.6+3*rng();c.globalAlpha=.07+.46*rng()
  c.beginPath()
  for(let j=0;j<=18;j++){
   const t=j/18,d=r+t*l,u=a+.025*Math.sin(d*.021+b)+.006*Math.sin(j*1.3)+.12*t
   c.lineTo(d*Math.cos(u),d*Math.sin(u)+Math.sin(u)*144*(1-t))
  }
  c.stroke()
 }
 c.globalAlpha=1
 for(let [w,h,col] of [[153,423,'#a22d0b'],[144,415,'#f49129'],[122,398,'#ffc962'],[112,385,'#120616'],[90,358,'#040511']]){
  c.fillStyle=col;c.beginPath();c.ellipse(0,0,w,h,0,0,Math.PI*2);c.fill()
 }
 c.fillStyle='#fff2deac'
 for(let [x,y,r] of [[-213,-274,46],[-148,-305,16],[176,226,13]]){
  c.beginPath();c.ellipse(x,y,r,r*.49,-.43,0,Math.PI*2);c.fill()
 }
})
const globe=new T.SphereGeometry(.5,96,64)
for(let i=0;i<globe.attributes.position.count;i++){
 globe.attributes.uv.setXY(i,.5+globe.attributes.position.getX(i),.5+globe.attributes.position.getY(i))
}
export function crown(scene){
 const g=group(scene),skull=group(g),arms=[],plates=[]
 g.position.set(56,4.45,12)
 const lens=new T.MeshBasicMaterial({map:irisMap})
 box(skull,shell,0,0,-.28,5.5,5.2,4.6,valve)
 box(skull,flesh,0,0,1.19,4.1,4.1,2.23,valve)
 orb(skull,tissue(0x200e18),0,0,2.18,2.41,2.41,.55)
 const fracture={value:0}
 lens.onBeforeCompile=shader=>{
  shader.uniforms.fracture=fracture
  shader.fragmentShader='uniform float fracture;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   if(fracture>0.){
    vec2 p=vMapUv-.5;
    float d=length(p),a=atan(p.y,p.x);
    vec2 q=vec2(a*2.86479,d*8.)+vec2(.24*sin(d*39.+a*3.),.23*sin(a*8.+d*9.));
    vec2 k=abs(fract(q)-.5);
    float seam=min(k.x,k.y);
    float f=fracture*1.46-d+.17*sin(a*5.+d*20.);
    if(f>seam+.32)discard;
    diffuseColor.rgb+=vec3(.24,1.6,2.7)*(1.-smoothstep(.01,.072,seam))*smoothstep(-.1,.15,f);
   }
  `)
 }
 const eye=box(g,lens,0,0,2.13,2.28,2.28,1.35,globe)
 const iris=group(eye),amber=new T.MeshBasicMaterial({color:0xffc15d})
 for(let i=0;i<126;i++){
  const a=i*2.39996,r=.46+.024*Math.sin(i*3.76)
  const path=[.285+.089*Math.sin(i),.398,r].map((v,j)=>[v*Math.cos(a+j*.061),v*Math.sin(a+j*.061),Math.sqrt(.25-v*v)+.008])
  tendril(iris,i%3===0?amber:i%2?shell:flesh,path,.003+.002*Math.cos(i),.38,6,5)
 }
 batch(iris)
 box(eye,new T.MeshPhysicalMaterial({transparent:true,opacity:.09,depthWrite:false,roughness:.095,metalness:.44,clearcoat:1,color:0xffcda9}),0,0,.016,1.024,1.024,1.024,new T.SphereGeometry(.5,48,24))
 const blades=form([[-.63,.024,.04,0],[-.47,.28,.37,0],[-.12,.47,.51,.05],[.23,.43,.36,.12],[.46,.17,.31,.24],[.53,.02,.03,.33]],9,.077,42,26)
 const lips=[]
 eye.renderOrder=1
 const halo=glow(g,0xff4f14,0,0,2.76,6,6,.62)
 for(let i=0;i<12;i++){
  let a=i*Math.PI/6,u=Math.cos(a),v=Math.sin(a)
  let hinge=group(g),arm=group(hinge),plate=group(hinge)
  hinge.rotation.z=a;arms.push(arm);plates.push(plate)
  arm.position.set(1.87,0,0)
  let L=(i%2?1.9:2.47)+.17*Math.sin(i*87)
  for(let s of [-1,1]){
   pipe(arm,flesh,[[.13,s*.33,.03],[.81,.21+s*.35,.46],[L*.74,.27+s*.24,1.23],[L,.04+s*.11,2.03]],.061)
   for(let j=0;j<6;j++){
    let p=j/6
    box(arm,j%2?shell:bone,L*p,.21*Math.sin(p*3)+s*(.39-.2*p),2.05*p*p,.165,.61-p*.23,.143,fang).rotation.set(.22,0,-s*.57+(s<0?Math.PI:0))
   }
  }
  pipe(arm,shell,[[0,0,0],[.88,.23,.23],[L*.74,.27,1.42],[L,.04,2.05],[L-.48,-.05,2.99]],.197)
  for(let j=0;j<7;j++){
   const r=1-j*.09,p=j/6
   box(arm,j%3===0?bone:shell,L*p,.23*Math.sin(p*3),2.05*p*p,1.03*r,.95*r,1.23*r,valve).rotation.y=1.52-p
   orb(arm,heat,L*p,.19,2.05*p*p+.47*r,.15*r,.19*r,.15*r)
  }
  box(arm,bone,L-.48,-.06,3,.26,1.13,.26,fang).rotation.set(1.57,0,.57)
  box(plate,shell,1.63,0,1.78,.91,.89,2.14,blades).rotation.set(0,1.84,1.55)
  for(let k=-3;k<=3;k++)tendril(plate,k%3?bone:flesh,[[.87,.046*k,2.47],[1.3,.103*k,2.55],[1.71,.117*k,2.47],[2.32,.086*k,2.19],[2.72,.039*k,1.98]],.037,.11,19,7,.09)
  const lip=polyp(hinge,.56);lip.position.set(1.59,0,1.86);lips.push(lip)
  for(let j=0;j<4;j++){
   orb(plate,j===0?bone:flesh,1.13+.29*j,0,2.37-.13*j,.32,.79+.05*j,.42).rotation.y=.4
  }
  const offset=Math.sin(i*17.24)
  orb(plate,shell,1.08,0,2.36,.57,.54,.56)
  box(plate,bone,.941,.05*offset,2.57,.17,.68+.23*offset,.18,fang).rotation.set(-.21,.07,1.42+.096*offset)
  for(let k of [-1,1]){
   box(plate,bone,1.02,.156*k,2.52,.11,.47+.15*k*offset,.12,fang).rotation.set(-.21,.11,1.58+.23*k)
   pipe(plate,flesh,[[1.06,k*.17,2.45],[1.48,k*.29,2.42],[1.93,k*.328,2.19],[2.37,k*.35,2.02]],.047)
  }
  for(let j=0;j<6;j++){
   let x=1.29+.196*j
   box(plate,j%2?bone:shell,x,.084*Math.sin(i+j),2.48-.087*j,.179,.36+.29*Math.sin(i+j*2)**2,.152,fang).rotation.set(1.4,.32,.57)
  }
  orb(plate,golden,1.98,0,2.2,.107,.168,.137)
  batch(plate);batch(arm)
  for(let j=0;j<4;j++)orb(skull,bone,u*(2.1+.14*j),v*(2.1+.14*j),-.79+j*.45,.63,.53,.88).rotation.z=a
 }
 batch(skull)
 return (p,t,b)=>{
  iris.rotation.z=t*.14;eye.scale.y=2.29+.053*Math.sin(t*7)
  g.visible=b.fade>0&&p.z<40
  if(!g.visible)return
  g.lookAt(p.x,p.y+1.6,p.z)
  g.scale.setScalar(b.fade*(1+.025*Math.sin(t*3)))
  const opening=b.aperture??(b.open?1:0)
  eye.visible=b.open
  const collapse=b.collapse||0
  fracture.value=collapse
  eye.visible=b.open&&collapse<.94
  if(collapse)g.rotation.z+=collapse*.39
  lens.color.setScalar((b.flash>0?3.3:1.46+.22*Math.sin(t*5))*(1-collapse))
  halo.material.opacity=(b.open?.24+.09*Math.sin(t*9):.03)*(1-collapse)
  plates.forEach((o,i)=>{
   lips[i].position.x=1.59+.68*opening;lips[i].scale.z=.62+.19*Math.sin(2*t+i)
   o.position.x=opening*.83-.29+.05*Math.sin(i*5)+.069*Math.cos(t*4+i*.31)
   o.rotation.z=.13*opening
   arms[i].rotation.y=.28*Math.sin(t*1.8+i*2.2)-.36*opening
   arms[i].rotation.x=.2*Math.sin(t*2.16+i)
  })
 }
}
function sac(scene,x,z){
 const g=group(scene),bulb=group(g)
 g.position.set(x,2.12,z)
 box(bulb,flesh,0,0,0,1.36,1.32,1.78,valve).rotation.x=-1.57
 const calyx=polyp(g,.93);calyx.position.y=.54;calyx.rotation.x=-1.57
 for(let j=0;j<9;j++){
  const a=j*Math.PI*2/9,u=Math.cos(a),v=Math.sin(a)
  pipe(bulb,shell,[[u*.21,.63,v*.21],[u*.66,.23,v*.66],[u*.55,-.62,v*.55],[u*.93,-1.21,v*.93],[u*1.17,-1.35,v*1.17]],.078)
  orb(bulb,heat,.57*u,-.19,.57*v,.37,.71,.37)
  box(bulb,bone,u*.52,.72,v*.52,.21,.99,.24,fang).quaternion.setFromUnitVectors(new V(0,1,0),new V(u,.95,v).normalize())
 }
 batch(bulb);glow(g,0xff6020,0,0,0,3.7,3.7,.59)
 return {g,bulb,hp:5,x,z}
}
function warning(scene){
 const g=group(scene),arc=group(g)
 for(let i=0;i<28;i++){
  let a=i*Math.PI/14
  box(g,'#ff4c27',Math.sin(a),0,Math.cos(a),.173,.035,.057).rotation.y=a
 }
 const disk=new T.MeshBasicMaterial({transparent:true,color:0xff3b1a,depthWrite:false,opacity:.09,side:T.DoubleSide})
 tube(g,disk,0,0,0,2,.013,2)
 box(arc,'#ffe289',0,.041,0,1,1,1,new T.TorusGeometry(1,.018,5,56)).rotation.x=Math.PI/2
 const spike=group(g)
 for(let i=0;i<12;i++){
  let a=i*2.4,r=.27+.055*i
  box(spike,i%3?flesh:heat,Math.sin(a)*r,.75,Math.cos(a)*r,.14,1.9,.16,fang).rotation.z=Math.sin(a)*.28
 }
 batch(spike);batch(g);g.visible=false
 return {g,arc,spike,disk,left:0,zone:0,source:null}
}
export function brood(scene){
 const animate=crown(scene),pods=[sac(scene,92,37),sac(scene,99,45)]
 const guards=[sac(scene,0,0),sac(scene,0,0)]
 const b={guards:[],hp:42,fade:1,open:false,flash:0,clock:0,cd:2,ward:2},mark=warning(scene)
 function reset(q){
  Object.assign(b,{guards:[],hp:q.slain?0:42,fade:q.slain?0:1,clock:0,cd:2,ward:2,flash:0,open:false})
  guards.forEach(o=>{o.hp=6;o.g.visible=false})
  pods.forEach((o,i)=>o.hp=q['sac'+i]?0:5)
  mark.left=0;mark.g.visible=false
 }
 function step(p,zone,dt,q,sound,tone,damage){
  b.flash-=dt
  if(!b.hp)b.fade=Math.max(0,b.fade-dt*.78)
  const fight=zone===4&&q.east&&q.west&&b.hp>0
  if(fight)b.clock+=dt
  b.guards=[]
  for(let [j,o] of guards.entries()){
   o.g.visible=!!fight&&b.hp<=21&&o.hp>0
   if(o.g.visible){
    const d=new V(p.x-56,0,p.z-12).normalize(),s=j?1:-1
    o.g.position.set(56+d.x*2.3+s*d.z*3.24,5.91+.43*Math.sin(b.clock*2+j),12+d.z*2.3-s*d.x*3.24)
    o.bulb.rotation.y=b.clock;o.g.scale.setScalar(1.26)
    b.guards.push(o.g.position)
   }
  }
  b.open=!!fight&&!b.guards.length&&b.clock%5.6<3.65
  const med=zone===3&&!q.med&&p.y<.4
  if(mark.left>0){
   if(mark.zone!==zone||!mark.source.hp||zone===3&&!med){mark.left=0;mark.g.visible=false;return}
   const before=mark.left
   mark.left-=dt
   const u=mark.left/mark.duration
   mark.arc.scale.setScalar(Math.max(.01,u))
   mark.disk.opacity=.1+.27*(1-u)
   mark.spike.visible=u<.3
   mark.spike.scale.y=Math.max(.01,Math.sin(Math.PI*Math.min(1,Math.max(0,u/.3))))
   if(before>=mark.duration*.3&&u<.3){
    sound.crack(mark.g.position)
    if(p.distanceTo(mark.g.position)<mark.g.scale.x)damage(fight?21:12)
   }
   mark.g.visible=u>0
  }else if(fight||med){
   const emitter=fight?b:pods.find(o=>o.hp&&o.g.position.distanceTo(p)<11)
   if(!emitter)return
   const key=fight?'cd':'ward'
   b[key]-=dt
   if(b[key]<=0){
    const frenzy=fight&&b.hp<=21
    b[key]=fight?(frenzy?.56:1.37):2.7
    mark.zone=zone;mark.source=emitter;mark.duration=mark.left=frenzy?1.85:2.45
    mark.g.position.copy(p);mark.g.position.y+=.046;mark.g.scale.setScalar(fight?2.36:1.74)
    mark.g.visible=true;mark.spike.visible=false;mark.arc.scale.setScalar(1)
    tone(142,.77,850,.077,'triangle')
   }
  }
 }
 function draw(p,t,q){
  animate(p,t,b)
  pods.forEach((o,i)=>{
   o.g.visible=o.hp>0&&p.x>59&&p.z>12
   o.bulb.rotation.y=t*.54+i;o.bulb.scale.setScalar(.94+.09*Math.sin(t*4+i))
  })
  return mark.left>mark.duration*.3&&p.distanceTo(mark.g.position)<mark.g.scale.x
 }
 function trace(ray,near,q,zone){
  let result=null
  function test(center,r,entity){
   let pt=ray.intersectSphere(new T.Sphere(center,r),new V)
   if(!pt)return
   let d=pt.distanceTo(ray.origin)
   if(d<near){near=d;result={entity,d}}
  }
  if(zone===3)for(let o of pods)if(o.hp)test(o.g.position,.83,o)
  if(zone===4&&b.hp){
   for(let o of guards)if(o.g.visible)test(o.g.position,1.05,o)
   const center=new V(56,4.45,12)
   const eye=center.clone().addScaledVector(ray.origin.clone().sub(center).normalize(),2.2)
   test(eye,1.13,b)
  }
  return result
 }
 function teaser(p,t){
  const f=T.MathUtils.smoothstep(t,1.27,3.83)
  animate(new V(55.4+f*1.25,1.09+f*.92,26),t,{...b,fade:1,open:f>.18,aperture:f,flash:0})
 }
 return {b,pods,guards,mark,reset,step,draw,trace,teaser}
}
