import {incoming} from './dial44'
import {messageScene} from './message43'
import {times as m,cues as messageCues} from './call38'
import {reel,rollAt,postAt,endAt} from './reel37'
import {lance} from './lance37'
import * as T from 'three'
import {V,box,orb,tube,glow,sky} from './art'
import {at,print,steel,ice,black,bevel,flatten,amber} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
import {fang} from './fang26'
import {jiajia} from './jia38'
import {beverage} from './cola'
import {reflections} from './materials'
import lines from './lines31.json'
const S=T.MathUtils.smoothstep,P=Math.PI
export function release36(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.021,250),stars=sky(scene)
 reflections(scene);scene.add(new T.HemisphereLight(0xb7e9ff,0x293342,1.18))
 const sun=new T.DirectionalLight(0xffdac1,4);sun.position.set(6,4,-2);scene.add(sun)
 const rig=at(scene,0,0,0),jets=[]
 for(let i=0;i<16;i++){
  const b=at(rig,0,0,0);b.rotation.z=i*P/8
  bevel(b,alloy,0,1.728,0,.738,.427,6.88)
  for(let j=0;j<4;j++){
   bevel(b,j===2?enamel:ceramic,0,1.97,-2.43+j*1.613,.714,.182,1.538,.033)
   for(let k=0;k<5;k++)box(b,black,0,2.074,-2.818+j*1.613+.081*k,.42,.026,.027)
  }
  for(let s of [-1,1])bevel(b,steel,0,1.81,s*3.347,.674,.567,.443)
  if(i%4===0){
   print(b,'K-07',0,1.651,3.581,.544,.211,ice,'#152939')
   tube(b,steel,0,1.117,3.477,.627,.671,.627).rotation.x=P/2
   tube(b,ice,0,1.117,3.826,.471,.021,.471).rotation.x=P/2
   jets.push(glow(b,0x2bcaff,0,1.117,4.08,1.99,2.53,.82))
  }
 }
 tube(rig,black,0,0,0,3.273,6.919,3.273).rotation.x=P/2
 for(let j of [-2.31,1.842,2.065,3.382])box(rig,j===2.065?amber:steel,0,0,j,1,1,1,new T.TorusGeometry(2.037,.071,8,64))
 print(rig,'E9   /   K-07',0,0,3.479,1.314,.331,amber,'#09111b')
 flatten(rig)
 const rails=[]
 for(const s of [-1,1]){
  const g=at(scene,2.44*s,0,0)
  for(let k=0;k<8;k++){
   bevel(g,steel,0,0,.743*k-3.08,.65,1.131,.711)
   bevel(g,black,0,.563,.743*k-3.08,.591,.239,.553)
   box(g,amber,-.343*s,0,.743*k-3.08,.044,.113,.361)
  }
  rails.push(g)
 }
 const frame=lance(scene,rig,rails,cam)
 return (renderer,t)=>{
  const f=S(t,2.131,3.671),v=Math.max(0,t-3.11)
  rig.position.set(.112*v*v,0,-.671*v*v);rig.rotation.set(.176-.033*v,.299*S(t,3,9),-.114*v)
  jets.forEach(g=>g.material.opacity=.096+.91*f)
  rails.forEach((g,i)=>g.position.x=(i?1:-1)*(2.44+2.79*f))
  cam.position.set(-.51+.37*t,1.442+S(t,3,7),9.8)
  cam.fov=56;cam.lookAt(rig.position);frame(t);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  stars.rotation.set(-.93*S(t,1.8,10),.12,0);stars.position.copy(cam.position);stars.material.uniforms.orbitTime.value=.11*t
  renderer.render(scene,cam)
 }
}
export function credits(lower,ui,comms,tone){
 const group=at(lower,0,0,0),fang36=fang(group),jia=jiajia(group)
 const cold=beverage(group,.492,.821,-2.747),card=document.createElement('section')
 card.id='end36';ui.append(card)
 fang36.root.position.set(.029,.01,-1.737);fang36.root.rotation.y=2.749
 jia.root.position.set(1.222,.01,-1.785);jia.root.rotation.y=-2.273;jia.root.scale.setScalar(.907)
 const film=reel(card)
 const cues=[[.64,'ming37'],[2.63,'eva37'],[6.66,'cola37'],[9.76,'mask37'],[12.02,'why37'],[14.39,'face37'],[16.94,'token37'],[21.18,'home36'],
  ...messageCues] as const
 let t=0,room,link
 function start(state,a){
  room?.hide();link?.hide()
  fang36.root.position.set(.029,.01,-1.737);jia.root.position.set(1.222,.01,-1.785)
  fang36.root.scale.setScalar(.001);jia.root.scale.setScalar(.907)
  fang36.root.rotation.y=2.749;jia.root.rotation.y=-2.273
  a.cafe.visible=true;cold.visible=true
  t=state.postOnly?postAt:0;group.visible=true;card.hidden=false
  a.can.visible=!!state.cola;a.can.scale.y=state.cola?.53:1
  for(const id of ['dot31','task31','say31','act31'])document.getElementById(id).hidden=true
 }
 function step(dt){
  t+=dt;comms.tick(dt)
  for(const [at,id] of cues)if(t-dt<at&&t>=at){comms.play(id);document.getElementById('sub').hidden=true}
  if(t-dt<postAt+.12&&t>=postAt+.12){tone(1186,.081,486,.082,'triangle');tone(2891,.167,851,.029)}
  if(t-dt<postAt+m.drill38&&t>=postAt+m.drill38){tone(740,.22,740,.049);tone(1108,.47,1108,.024)}
  for(const [at,hz] of [[m.call-.41,1280],[m.call-.252,1830],[m.share-.06,812]]){
   if(t-dt<postAt+at&&t>=postAt+at)tone(hz,.093,hz*.91,.052,'triangle')
  }
  if(t-dt<23.088&&t>=23.088)tone(214,.082,63,.09,'triangle')
 }
 function draw(cam,a){
  film.draw(t,lines[comms.key])
  if(t>=rollAt&&t<postAt)return
  if(t>=postAt){
   room??=messageScene(group,fang36,jia)
   a.cafe.visible=false;cold.visible=false
   room.draw(t-postAt,cam,comms.mouth)
   return
  }
  a.tank(t);a.type(t,0,t>22.088?2:true,66,1);a.hangar(0,0,0,99)
  fang36.pose(t,'idle');jia.pose(t,'idle',comms.mouth)
  const hand=jia.limbs[0],v=S(t,5.98,6.58)*(1-S(t,7.72,8.66))
  hand.upper.rotation.x-=.64*v;hand.fore.rotation.x-=.48*v
  const slide=1-S(t,6.74,7.78)
  cold.position.set(.549+.364*slide,.809,-2.734);cold.rotation.y=-.66*slide
  fang36.root.rotation.y=2.749-.34*S(t,9.51,11.72)+.36*S(t,19,21)
  if(t>=11.89&&t<14.28){
   const f=S(t,11.89,14.28)
   jia.head.rotation.y=.07+.068*f;jia.head.rotation.x=-.026+.035*Math.sin(t*3)
   cam.position.set(.543-.061*f,1.571,-2.62+.067*f);cam.lookAt(1.222,1.461,-1.785);cam.fov=41-3*f
  }else if(t<6.42){
   cam.position.set(-1.687+.09*t,1.72,.18);cam.lookAt(.48,1.31,-2.057);cam.fov=53
  }else if(t<9.46){
   const f=S(t,6.42,9.46)
   cam.position.set(.937+.064*f,1.102-.103*f,-2.324-.13*f);cam.lookAt(.552,.889,-2.738);cam.fov=39
  }else if(t<18.87){
   const f=S(t,10,18.74)
   cam.position.set(.657,1.711,-2.572);cam.lookAt(.117,1.738,-1.712);cam.fov=47-13*f
  }else if(t<22.52){
   cam.position.set(.726,1.483+.068*S(t,18,22),.343);cam.lookAt(.571,1.531,-3.659);cam.fov=52
  }else{
   cam.position.set(1.457,1.174,-2.21-.087*S(t,22,25));cam.lookAt(1.46,1.134,-3.04);cam.fov=36
  }
 }
 function skip(){
  if(t<rollAt||t>=postAt)return
  comms.clear();t=postAt
 }
 return {start,draw,step,skip,render:(renderer,kit)=>{
  if(t>=postAt){
   link??=incoming(card)
   link.draw(renderer,t-postAt)
  }
  return film.render(renderer,kit,t)
 },get time(){return t},hide(){group.visible=false;card.hidden=true}}
}
