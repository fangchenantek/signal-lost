import {homecoming} from './homecoming60'
import {incoming} from './dial44'
import {messageScene} from './message43'
import {times as m,cues as messageCues} from './call38'
import {reel,rollAt,postAt,endAt} from './reel37'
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
export function credits(lower,ui,comms,tone,replay){
 const group=at(lower,0,0,0),fang36=fang(group),jia=jiajia(group)
 const cold=beverage(group,.492,.821,-2.747),card=document.createElement('section')
 card.id='end36';ui.append(card)
 fang36.root.position.set(.029,.01,-1.737);fang36.root.rotation.y=2.749
 jia.root.position.set(1.222,.01,-1.785);jia.root.rotation.y=-2.273;jia.root.scale.setScalar(.907)
 const film=reel(card),harbor=homecoming(card,tone,replay)
 const cues=[[.64,'ming37'],[2.63,'eva37'],[6.66,'cola37'],[9.76,'mask37'],[12.02,'why37'],[14.39,'face37'],[16.94,'token37'],[21.18,'home36'],
  ...messageCues] as const
 let t=0,room,link,props
 function start(state,a){
  harbor.reset();room?.hide();link?.hide()
  fang36.root.position.set(.029,.01,-1.737);jia.root.position.set(1.222,.01,-1.785)
  fang36.root.scale.setScalar(.001);jia.root.scale.setScalar(.907)
  fang36.root.rotation.y=2.749;jia.root.rotation.y=-2.273
  a.cafe.visible=true;cold.visible=true
  t=state.postOnly?postAt:0;group.visible=true;card.hidden=false
  a.can.visible=!!state.cola;a.can.scale.y=state.cola?.53:1
  for(const id of ['dot31','task31','say31','act31'])document.getElementById(id).hidden=true
 }
 function step(dt){
  t+=dt;comms.tick(dt);harbor.step(t-endAt,dt)
  for(const [at,id] of cues)if(t-dt<at&&t>=at){comms.play(id);document.getElementById('sub').hidden=true}
  if(t-dt<postAt+.12&&t>=postAt+.12){tone(1186,.081,486,.082,'triangle');tone(2891,.167,851,.029)}
  if(t-dt<postAt+m.drill38&&t>=postAt+m.drill38){tone(740,.22,740,.049);tone(1108,.47,1108,.024)}
  for(const [at,hz] of [[m.call-.41,1280],[m.call-.252,1830],[m.share-.06,812]]){
   if(t-dt<postAt+at&&t>=postAt+at)tone(hz,.093,hz*.91,.052,'triangle')
  }
  if(t-dt<23.088&&t>=23.088)tone(214,.082,63,.09,'triangle')
 }
 function draw(cam,a){
  film.draw(t,lines[comms.key]);props=a
  if(t>=endAt){link?.hide();group.visible=false;return}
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
  // The first reverse shot starts as Fang turns. Jiajia answers, offers
  // the drink, then holds the reaction until both look back at Earth.
  const ask=S(t,.19,1.16)-S(t,5.69,6.86),reply=S(t,1.52,2.54)-S(t,5.66,6.58)
  const sip=S(t,6.09,6.96)-S(t,8.83,9.59),listen=S(t,9.32,9.93)-S(t,18.81,20.12)
  const wait=S(t,14.11,14.76)-S(t,18.61,20.27),earthward=S(t,19.26,21.19)
  fang36.root.rotation.y=2.749-.32*ask-.34*S(t,9.51,11.72)+.65*earthward
  fang36.head.rotation.y+=-.61*ask-.13*listen-.17*wait+.14*earthward
  fang36.head.rotation.x+=.42*sip+.072*(S(t,10.04,10.32)-S(t,10.41,10.78))-.056*earthward
  fang36.head.rotation.z+=.079*(S(t,14.1,14.57)-S(t,16.78,17.21))
  jia.root.rotation.y=-2.273+.14*reply-.61*earthward
  jia.head.rotation.y+=.48*reply+.46*listen-.15*earthward
  jia.head.rotation.x+=.36*sip+.115*(S(t,2.59,2.91)-S(t,3.05,3.27))-.068*earthward
  jia.head.rotation.z+=.076*listen
  if(t>=11.89&&t<14.28){
   const f=S(t,11.89,14.28)
   jia.head.rotation.y=.07+.142*f;jia.head.rotation.x=-.026+.035*Math.sin(t*3)
   jia.head.rotation.z+=.081*(S(t,12,12.57)-S(t,13.87,14.49))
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
  if(t>=endAt){harbor.render(renderer,kit);return true}
  if(t>=postAt){
   link??=incoming(card)
   link.draw(renderer,t-postAt)
  }
  return film.render(renderer,kit,t,lower.parent,props)
 },harbor,get time(){return t},hide(){harbor.reset();group.visible=false;card.hidden=true}}
}
