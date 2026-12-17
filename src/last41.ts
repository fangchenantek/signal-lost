import * as T from 'three'
import {group,box,batch,glow,label,V} from './art'
import {fang} from './fang26'
import {lightRig} from './farewell'
import {tile} from './shell25'
import {finish} from './materials'
import lines from './lines31.json'

const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp
const takes=[
 {voice:'down41',hit:[1.33],start:.64,duration:6.22},
 {voice:'box41',hit:[.71,2.08],start:.37,duration:5.53},
 {voice:'wait41',hit:[1.17],start:.62,duration:6.17}
]
// A short black-box replay, with a clean stage for the suit and its silhouette.
// Facing +Z. Joint positions are local millimetres, staging is in metres.
export function lastWords(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.026,27)
 scene.background=new T.Color(0x050c13);scene.fog=new T.FogExp2(0x05111c,.22)
 const ao=lightRig(scene),hero=fang(scene),deck=group(scene)
 const trim=finish(0x394755),floor=finish(0x233341),ink=finish(0x131c27)
 const rim=new T.PointLight(0xff4e1e,7,6)
 rim.position.set(-1.18,.9,-1.9);scene.add(rim)
 const shadows=Array.from({length:6},()=>{const a=ao.clone();scene.add(a);return a})
 box(deck,ink,0,-.12,0,18,.2,18)
 for(let i=-7;i<=7;i++){
  for(let j=-4;j<=4;j++){
   const x=i*.64,z=j*1.2+(i%2)*.24
   tile(deck,floor,x,-.048,z,.634,.096,1.192)
   for(let s of [-1,1]){
    box(deck,ink,x+s*.233,.001,z-.537,.08,.003,.018)
    box(deck,trim,x+s*.278,.001,z+.422,.009,.003,.19)
   }
  }
  for(let s of [-1,1]){
   const x=1.62*s,z=i*.61
   box(deck,ink,x,.002,z,.164,.005,.608)
   box(deck,i%4===0?'#ec8358':trim,x,.007,z,.026,.008,.424)
   box(deck,'#8deaff',i*.69,.016, -2.47,.58,.023,.037)
  }
 }
 for(const [x,z,a] of [[0,-3.86,0],[-4.13,0,1.57],[4.13,0,-1.57]]){
  const g=group(scene);g.position.set(x,0,z);g.rotation.y=a
  for(let i=-4;i<=4;i++){
   const q=i*1.17
   tile(g,ink,q,1.64,0,1.155,3.31,.37)
   tile(g,trim,q,1.422,.161,.991,2.57,.156)
   tile(g,floor,q,1.504,.212,.893,2.222,.184)
   for(let j=0;j<5;j++)box(g,ink,q,.63+.072*j,.311,.743,.043,.041)
   box(g,'#99eaff',q-.49,1.72,.276,.018,1.49,.035)
   box(g,'#ff6c39',q,.28,.313,.46,.024,.044)
   glow(g,0xff6033,q,.28,.37,1.7,.77,.49)
  }
  label(g,'E9   /   NEW EARTH',0,1.7,.321,.83,.11)
  batch(g)
 }
 batch(deck)
 const panel=document.createElement('div')
 panel.id='last41';panel.hidden=true;panel.innerHTML='<header><b>●　E9　 /　 EVA</b><span></span></header><aside><small>老 方</small><strong></strong></aside><footer><i></i><b>ECG</b></footer>'
 document.body.append(panel)
 let t=0,index=0,take=takes[0]
 function start(i,where){
  index=i;t=0;take=takes[i]
  panel.hidden=false;panel.querySelector('span').textContent=where+'　 /　 装甲记录'
  panel.querySelector('strong').textContent=lines[take.voice][1]
  document.body.classList.add('falling41')
 }
 function step(dt,comms,tone){
  const old=t;t+=dt
  if(old<take.start&&t>=take.start)comms.play(take.voice)
  comms.tick(dt)
  for(const at of take.hit)if(old<at&&t>=at){
   tone(113,.39,28,.27,'triangle');tone(259,.09,61,.11);tone(640,.043,177,.046)
  }
  for(const at of [.04,.73,1.66,3.03])if(old<at&&t>=at){
   tone(62,.18,31,.13);tone(95,.114,49,.074)
  }
  if(old<4.16&&t>=4.16)tone(858,.95,858,.018)
  return t>=take.duration
 }
 function close(){document.body.classList.remove('falling41');panel.hidden=true}
 function draw(renderer){
  const {pelvis,head,torso,limbs,reach}=hero
  const kneel=index===1,sit=index===2,impact=take.hit.at(-1)
  const f=S(t,.12,impact),sink=S(t,.09,.72),fall=S(t,1.23,2.1),end=S(t,impact,impact+2.8)
  const recoil=S(t,0,.19)*(1-S(t,.19,.74)),bounce=t<impact?0:Math.sin((t-impact)*22)*Math.exp(-7*(t-impact))
  const slump=S(t,1.49,3.42),p=kneel?fall:f
  const y=(kneel?990-428*sink-372*fall:990-(sit?800:764)*f)+28*bounce
  const z=kneel?221*sink+298*fall:-(sit?651:486)*f
  hero.pose(t)
  pelvis.position.set(0,y,z)
  const spine=kneel?.24*sink+1.428*fall:sit?-.29*f+.73*slump:-1.65*f
  torso.rotation.set(spine-.21*recoil+.053*bounce,kneel?-.24*fall:.2*slump,(sit?-.17:.06)*slump)
  head.rotation.set(-.29*recoil+(sit?.32*slump:kneel?-.07:.086),kneel?.71*fall:-.32*end,.13*end)
  for(const {s,thigh,shin,boot,upper,fore,glove} of limbs){
   if(kneel){
    const thighAngle=.04-.22*sink+1.57*fall
    thigh.rotation.set(thighAngle,0,s*.106)
    shin.rotation.set(1.57*sink+.086*fall-thighAngle,0,0)
    boot.rotation.x=.5*sink+.76*fall-1.57*sink-.086*fall
   }else{
    const ext=Math.sqrt(Math.max(0,865**2-(y-132)**2))
    reach(thigh,shin,boot,new V(s*(181+p*82),132-y,ext*(sit&&s<0?.57:.965)+s*18),new V(s*.34,0,1),-.23*p,s*(.15+.29*p),0)
   }
   const wave=S(t,.02,.51)*(1-S(t,.65,impact+.44))
   const twist=s*(.21+.45*wave+(sit?.19:.54)*p)
   const arm=kneel?-.49*sink-1.04*fall:sit?(s===1?-1.59*f+1.03*slump:.31*f):-1.47*f
   upper.rotation.set(arm-spine-.57*wave,0,twist)
   fore.rotation.set(-.12-.92*wave+(kneel?.144*fall:sit&&s===1?-.46*f:0),0,-s*.094)
   glove.rotation.set(-.14,s*.1,-s*.144)
   // At impact the hands take weight. Resolve wrist contact in deck space.
   const plant=S(t,impact-.42,impact+.16)
   if(plant>0){
    const rest=glove.getWorldPosition(new V)
    const goal=new V(s*(sit?.426:.62),.095,z*.001+(sit?.12:kneel?.2:-.144))
    if(sit&&s>0)goal.set(.386,.144+.55*(1-slump),.318-.331*slump)
    const wrist=torso.worldToLocal(rest.lerp(goal,plant))
    reach(upper,fore,glove,wrist,new V(.91*s,-.27,-.19),.11,0,-s*.53)
   }
  }
  ao.position.set(0,.006,z*.001);ao.scale.set(1.83,1.68+p,1)
  const points=[head,torso,...limbs.map(o=>o.boot),...limbs.map(o=>o.glove)]
  shadows.forEach((o,i)=>{
   const m=points[i].getWorldPosition(o.position)
   o.scale.setScalar(i>1?.71*(1-S(m.y,.16,.55)):Math.max(.1,1.31-m.y*.92));m.y=.007
  })
  rim.intensity=5+10*Math.pow(.5+.5*Math.cos(t*6.9),3)
  const distance=3.75-.61*p-.48*end
  const orbit=(kneel?1.24:sit?-.57:1.09)+(sit?.38:-.3)*end
  const targetZ=(kneel?.68:sit?-.25:-.59)*p
  const targetHeight=1.075-(kneel?.87:sit?.4:.83)*p-(kneel?.32*sink*(1-fall):0)
  cam.aspect=innerWidth/innerHeight
  const d=distance*Math.max(1,1.33/cam.aspect)
  const shake=take.hit.reduce((a,k)=>a+(t>=k?Math.exp(-(t-k)*8):0),0)
  cam.position.set(Math.sin(orbit)*d,1.32+.65*p+(kneel?-.77:sit?-.62:.32)*end+.038*shake*Math.sin(t*93),targetZ+Math.cos(orbit)*d)
  cam.lookAt(0,targetHeight,targetZ);cam.rotateZ(.042*recoil+.023*shake*Math.sin(t*56))
  cam.updateProjectionMatrix()
  panel.style.setProperty('--dim',String(Math.max(1-S(t,0,.19),S(t,take.duration-.78,take.duration))))
  panel.querySelector('aside').style.opacity=String(S(t,take.start-.15,take.start+.16))
  panel.querySelector('footer b').textContent=t>4.16?'生命信号中断':'ECG　'+Math.round(95*(1-S(t,0,4.16)))
  panel.querySelector('i').style.transform='scaleX('+Math.max(.01,1-S(t,0,4.16))+')'
  renderer.render(scene,cam)
 }
 return {start,step,draw,close,status:()=>({t,index,voice:take.voice})}
}
