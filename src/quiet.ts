import {cabinGuide} from './cabinGuide60'
import {undertow} from './undertow52'
import {damage52} from './sump52'
import {clear as clearShot41} from './course35'
import {walk41,cuts41,drive41} from './route41'
import {film41 as filmRun,turn41} from './screen41'
import {endAt} from './call38'
import {rescue} from './rescue36'
import {credits} from './credits36'
import {alarms} from './damage35'
import {lifeSupport} from './loop35'
import {pursuit,prompts,timings,target34,hotspot34,open34} from './pursuit34'
import {microscopeView} from './focus33'
import {record} from './evidence33'
import {transfer} from './transfer33'
import {ambush} from './ambush33'
import {near33,route33,prompts33,lengths33,overlays} from './sequence33'
import {allowed,control,station,next} from './scan32'
import {rise} from './vault32'
import {inspect,oathCues} from './pledge'
import {poemTime,readVerse,verseAudio,verseReader,lastLine60} from './verse'
declare const __LITE__:boolean
import {exhibit} from './exhibit'
import {overtime} from './beverageUI'
import {vending} from './cola'
import {hatch} from './interior'
import {bootNoise,POWER,WRITE,EMPTY} from './terminal'
import * as T from 'three'
import {V,glow,box,orb,tube} from './art'
import {lighting,at,flatten} from './atelier'
import {suite,research,lift} from './quarters'
import {gauntlet} from './gauntlet'
import voices35 from './lines31.json'
import {map31} from './atlas31'
const $=id=>document.getElementById(id),pi=Math.PI,S=T.MathUtils.smoothstep,clamp=T.MathUtils.clamp
function jazz(ac,master){
 const bus=ac.createGain(),pan=ac.createStereoPanner(),low=ac.createBiquadFilter()
 low.type='lowpass';bus.gain.value=0;bus.connect(low).connect(pan).connect(master)
 const chords=[[38,53,57,60,64],[43,53,59,62,69],[36,52,55,59,62],[45,55,58,61,64],[38,53,57,60,64],[43,53,56,59,64],[40,55,59,62,66],[45,55,61,64,70]]
 const line=[[69,72,76,74],[71,69,67,62],[64,67,71,74],[73,70,69,67],[65,69,72,76],[74,71,68,65],[67,71,74,78],[76,73,70,67]]
 let next=0,i=0
 function note(k,t,vol,len){
 for(let j=1;j<4;j++){
  let o=ac.createOscillator(),v=ac.createGain()
  o.frequency.value=440*2**((k-69)/12)*j*(1+(j-1)*.0008)
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol/(j*j),t+.012)
  v.gain.exponentialRampToValueAtTime(.00001,t+len/(.73+.27*j))
  o.connect(v).connect(bus);o.start(t);o.stop(t+len)
 }
 }
 return (vol,x,z,yaw)=>{
 let d=Math.hypot(x+4,z+.91),now=ac.currentTime
 bus.gain.setTargetAtTime(vol*Math.min(1,2.6/(d+.26)),now,.09)
 pan.pan.setTargetAtTime(.74*Math.sin(Math.atan2(-4-x,z+.91)+yaw),now,.13)
 low.frequency.setTargetAtTime(x>4.6?560:4600,now,.11)
 if(!vol)return
 if(next<now)next=now+.02
 while(next<now+.19){
  let k=(i>>2)%8,j=i%4,c=chords[k],t=next
  note(j===0?c[0]:j===2?c[0]+7:c[0]+12,t,.084,1.14)
  if(j===0||j===2)for(let a=1;a<5;a++)note(c[a],t+.022*a+(j===2?.43:0),.039,2.52)
  if(i%8!==7)note(line[k][j],t+(j===1?.48:0),.065,2.13)
  if(i%8===2)note(line[k][3]+12,t+.526,.031,1.06)
  next+=.784;i++
 }
 }
}
export function quarters(renderer,keys,ac,master,tone,save,comms,kit){
 let scene=new T.Scene,cam=new T.PerspectiveCamera(66,1,.014,240)
 scene.add(cam);cam.rotation.order='YXZ'
 // Clear air uses the same shader family as the flooded circulation
 // deck. Its zero density leaves the private cabin's colours unchanged.
 scene.fog=new T.FogExp2(0x0b1929,0)
 const sky=lighting(scene),lower=at(scene,0,0,0),lab=at(scene,0,0,0),elevator=lift(scene),song=jazz(ac,master)
 let dive=null,pumpDeck,reactorDeck
 function diveIn(which,entry=""){
  compass.reset()
  dc.stop();dc.pause();map31(false,true);keys.clear();comms.clear()
  b?.raid?.detach();drive.quiet();song(0,0,0,0)
  ui.hidden=true;dive=which;dive.start(false,entry,entry==='branch55'?state?.duct60??0:0)
 }
 function ash52(cp){
  state=cp;pod.stop();rescuing=false
  diveIn(reactorDeck)
 }
 function toGallery(){
  dive=null;state.drained52=true;x=48.81;z=-16.67;yaw=0;pitch=-.1
  keys.clear();ui.hidden=false;saveNow()
 }
 let a,b,vend,hatchMove,pod,ending,finale=false,rescuing=false
 const lamps=Array.from({length:9},()=>{const l=new T.PointLight();scene.add(l);return l})
 const list=[]
 const hemi=scene.children.find(o=>o.isHemisphereLight)
 const keyLight=scene.children.find(o=>o.isSpotLight)
 const sun=scene.children.find(o=>o.isDirectionalLight)
 function setDeck(upper){
  lab.visible=upper;lower.visible=!upper
  scene.environmentIntensity=upper?.93:.53
  hemi.color.setHex(upper?0xd8eeff:0xffe9dc)
  hemi.intensity=upper?1.38:.74
  sun.intensity=upper?2.22:1.32
  keyLight.intensity=upper?0:25
  for(const item of list){
   item.o.getWorldPosition(item.pos)
   item.score=item.o.intensity/(.6+item.pos.distanceToSquared(cam.position))
  }
  list.sort((a,b)=>b.score-a.score)
  lamps.forEach((l,i)=>{
   const v=list[i]
   if(!v){l.intensity=0;return}
   const o=v.o
   l.color.copy(o.color);l.intensity=o.intensity;l.position.copy(v.pos)
   l.decay=o.decay;l.distance=o.distance
  })
 }
 const hands=[gauntlet(scene),gauntlet(scene)] as any[]
 hands.forEach((h,j)=>{h.contact.visible=false;h.root.scale.set(j?-.73:.73,.73,.73);h.arm.scale.z=2.6})
 const drive=control(ac,master,tone)

 let door=0,aperture=0
 const gallery=__LITE__?{active:'',leave(){},enter(){}}:exhibit(renderer.domElement,power=>{state.on=power;saveNow()})
 const dot=glow(scene,0xffc579,1.9,2.24,-12,.311,.267,.87)
 const foil=box(scene,0xb0b5ba,0,0,0,.024,.005,.042);foil.rotation.set(.14,.32,.11)
 const ui=document.createElement('section');ui.hidden=true;ui.id='quiet31';document.body.append(ui)
 ui.innerHTML='<div id="task31"></div><div id="dot31"></div><div id="act31"></div><div id="say31"></div><div id="veil31"></div>'
 let state:any,x,z,yaw,pitch,h,t,walk,act,u,duration,near,map,fade,heat,volume,hide,beat,from,dir,fov,hold,travel,gate
 const dc=alarms(ui,ac,master,comms)
 const page60=verseReader(ui)
 const compass=cabinGuide(scene,ui,tone,(x,z)=>free(x,z,true))
 const overlay=overlays(ui,lab,cam)
 const load={gear:0,rev:0,wait:0}
 let scope,offset=-.87,locked=false,auto=false,last=0
 function wheel(d){if(dive){const w=dive.text().combat.gun;dive.key('Digit'+(1+(w+(d>0?0:1))%3));return}if(act==='radio34'){b.ops.shift(-Math.sign(d)*4);return}if(act==='micro'&&!locked&&!auto)offset=clamp(offset-Math.sign(d)*.066,-1.2,1.2)}
 let notice=0,combat=false,selection=0,warn=0
 function checkpoint33(){x=24.02;z=-8.7;h=8;yaw=-pi/2;pitch=-.08;near='';keys.clear()}
 function trigger(on,button){
  if(dive)return dive.trigger(on,button)
  if(act==='home35'&&on&&!button&&u>=10.3&&u<13.14){u=13.14;return true}
  if(rescuing)return pod.trigger(on,button)
  if(finale)return true
  if(act==='radio34'&&!button){b.ops.drag(on);return true}
  if(!combat||map)return false
  b.raid.fire(on,button);return true
 }
 const targets=[['cockpit35',1.34,8.22,1.3,'登上流浪号　·　座舱自检'],['memo35',-2.86,7.31,1.42,'查看 07 号床装载记录　·　历史回放'],
 ['suit',4.018,.507,1.42,'检查备用舱外服'],['tank',-3.96,1.82,1.41,__LITE__?'珊瑚礁　·　舱内近看':'珊瑚礁　·　进入鱼缸原景'],
 ['log',1.46,-3.03,1.13,'IBM 5160　·　开机写日志'],
 ['amp',-4.06,-.91,1.04,'雨人 300B　·　播放《休眠之前》'],
 ['poem',-.09,-3.01,1.03,'打字机　·　写诗《最后一盏灯》'],
 ['cola',8,.36,1.38,'取一罐冰可乐'],
 ['holo',17.55,6.95,1.77,'观察全息断层重建'],
 ['micro',19.04,3.82,1.46,'显微观察　·　07-A 融水样本'],
 ['trace',17.035,3.84,1.4,'实验台　·　复核样本记录'],
 ['locker',19.81,-1.25,1.46,'打开天明的储物柜'],
 ['ice',17.55,-3.67,1.45,'观察冰样　07']
 ]
 function backHome(cp){
  compass.reset()
  $('veil31').style.opacity='0';pod?.stop();rescuing=false;finale=true;comms.clear();keys.clear()
  state={...cp,rescue36:0,end36:true,h:0,x:0,z:.4};delete state.final60
  h=0;ui.hidden=false;if(!state.postOnly)save(state);ending??=credits(lower,ui,comms,tone,()=>backHome(state))
  // Three weeks after quarantine the machine has been restocked.
  vend.draw(-1,false,()=>{},hands);hatchMove(0)
  ending.start(state,a)
 }
 function board(){
  compass.reset()
  $('veil31').style.opacity='0';dc.pause();song(0,0,0,0);drive.quiet();b?.ops?.hide();b?.raid?.detach()
  comms.clear();rescuing=true;ui.hidden=false;pod.start(state)
 }
 function start(cp=null,instant=false){
  compass.reset()
  kit.boots.clear();kit.pilot.enter()
  dive?.stop();dive=null
  if(a)a.cafe.visible=true
  ending?.hide();pod?.stop();rescuing=finale=false
  waypoint=cp?.waypoint??0;linger=0;stride52=lock52=null
  if(cp?.review55&&cp.review55!=='pump'){state={...cp};delete state.review55;diveIn(reactorDeck,cp.review55);return}
  if(cp?.final60){state={...cp};diveIn(reactorDeck,cp.final60);return}
  if(cp?.rescue36){state={...cp};board();return}
  if(cp?.end36){backHome(cp);return}
  for(const id of ['say31','act31'])$(id).hidden=false
  state={seal:false,aligned:false,trail:false,logged:false,on:false,poem:false,cola:false,found:false,seen:false,traced:false,volume:.78,x:.623,z:2.865,yaw:.465,pitch:-.096,h:0,...cp}
  if(state.traced&&state.trail)state.analyzed=state.rebuilt=state.observed=true
  if(state.traced&&!state.trail)state.traced=false
  ;({x,z,yaw,pitch,h,volume}=state)
  dc.reset()
  combat=false
  if(b){
   if(cp?.lag!=null)b.ops.m.lag=cp.lag
   if(cp?.caught34)Object.assign(b.ops.m,{dx:0,dy:0,range:4,vx:0,vy:0,speed:.46})
   b.initial.reset();b.second.reset();b.raid=state.clean35?b.second:b.initial
   if(state.clear33)b.initial.restore(state.bodies34)
   if(state.clean35)b.second.restore(state.bodies35)
  }
  drive.reset(state)
  if(cp?.review55==='pump'){delete state.review55;diveIn(pumpDeck);return}
  notice=state.seen&&!state.traced?6:0;door=Math.abs(x-4.6)<.47?1:0;t=walk=u=heat=beat=travel=0;act=near='';map=hide=false;fade=instant?0:.52;gate=h?1:-1
  ui.hidden=false;aperture=!h&&z>2.39&&Math.abs(x)<1.35?1:0
  if(!cp&&!h){aperture=0;begin('home35',38.84)}
  saveNow()
 }
 function saveNow(){save({...state,angle:drive.angle,x,z,yaw,pitch,h,volume})}
 function pause(){
  if(dive){dive.pause();return}
  if(rescuing||finale){pod?.stop();ui.hidden=true;song(0,0,0,0);return}
  dc.pause();b?.raid?.detach();drive.quiet();ui.hidden=true;map31(false,true);song(0,x,z,yaw)
  if(!act&&!combat)saveNow()
 }
 let pan=0,lean=0,zoom=0
 function move(dx,dy){
 if(dive)return dive.move(dx,dy)
 if(rescuing)return pod.move(dx,dy)
 if(finale)return
 if(act==='radio34'&&b.ops.m.drag){b.ops.shift(dx*.49);return}
 if(act==='cockpit35'){pan=clamp(pan+dx*.0018,-1.19,1.19);lean=clamp(lean-dy*.0016,-.48,.65);return}
 if(act==='tank'){pan=clamp(pan+dx*.0019,-.88,.88);lean=clamp(lean-dy*.0012,-.29,.29);return}
 if(!gallery.active&&!act&&!map&&fade<1){const rate=.0021*(combat?kit.sensitivity():1);yaw-=dx*rate;pitch=clamp(pitch-dy*rate,-1.39,1.38)}}
 function begin(id,d){
  compass.reset()
  kit.boots.clear();kit.pilot.enter(id)
  dc.stop();act=id;duration=d;u=0;beat=-1;keys.clear()
  from=cam.position.clone();dir=cam.getWorldDirection(new V);fov=cam.fov
  pan=lean=zoom=0
  if(id==='repair'){load.gear=load.rev=load.wait=0}
  if(id==='micro'){offset=-.87;locked=auto=false;last=0}
  if(timings[id])b.ops.init(id)
  drive.start(id)
  if(id==='label'){selection=0;warn=0;kit.sound.scan()}
  if(id==='pass')kit.sound.door(null)
  if(id==='tape')tone(1286,.09,610)

  if(id==='hoist')hold=h
  if(id==='lift'){hold=h;tone(68,1.6,221,.075,'triangle')}
  if(id==='amp'){state.on=!!filmRun.mode||!state.on;tone(327,.16,45,.12,'triangle');saveNow()}
 }
 function end(){
  kit.pilot.enter()
  comms.clear()
  if(act==='home35'){state.home35=true;x=0;z=2.37;yaw=-pi;pitch=-.041;aperture=1}
  if(act==='cockpit35')state.test35=true
  if(act==='log')state.logged=true
  if(act==='poem')state.poem=true
  if(act==='cola')state.cola=true
  if(act==='locker')state.found=true
  if(act==='crack'){state.aligned=true;notice=5}
  if(act==='ice'){state.seen=true;notice=6}
  if(act==='holo'){state.rebuilt=true;notice=5}
  if(act==='plots33'){state.analyzed=true;notice=5}
  if(act==='micro'&&locked&&u>=14){state.observed=true;notice=5}
  if(act==='trace'){state.traced=true;notice=6}
  if(act==='seal')state.seal=true
  if(act==='hoist'){h=hold>10?8:8+rise;x=13.328;z=-8.097;yaw=-pi/2;pitch=h>10?-.195:.249;tone(682,.405,870,.055)}
  if(act==='tape'){state.archive=true;notice=5}
  if(act==='pass'){state.gate33=true;notice=4}
  if(act==='gate34')state.bridge34=true
  if(act==='bulk35')state.bulk35=true
  if(act==='call34')state.ident34=true
  if(act==='live34'){state.power34=true;state.on=false}
  if(act==='turn34')state.turned34=true
  if(act==='clamp34')state.caught34=true
  if(act==='seal34'){state.sealed34=true;notice=7}
  if(act==='delivery'){state.proof=true;notice=6}
  if(act==='beam'){state.trail=true;notice=6}
  if(act==='lift'){h=8-hold;gate=h?1:-1;tone(810,.66,806,.052)}
  act='';keys.clear();u=0;near='';saveNow()
 }
 function key(k){
  if(k==='KeyV'&&kit.pilot.task&&!filmRun.mode){
   kit.pilot.toggle(keys)
   if(!kit.pilot.active)trigger(false,0)
   return
  }
  if(dive)return dive.key(k)
  if(rescuing)return pod.key(k)
  if(finale){
   if(k==='KeyR')backHome(state)
   if(k==='KeyE')ending.harbor.turn()
   if(k==='Space')ending.skip()
   return
  }
  if(state.sealed34&&!act&&!map&&k==='KeyE'){board();return}
  if(!act&&!map&&k==='KeyV'&&!filmRun.mode){compass.toggle();return}
  if(k==='KeyH'){hide=!hide;return}
  if(k==='Tab'&&!act){if(combat)b.raid.detach();map=!map;keys.clear();return}
  if(map){if(k==='Space')map=false;return}
  if(k==='Space'&&!act){if(fade>0)fade=0;kit.boots.jump(h,h>11?.33:.49);return}
  if(combat){b.raid.key(k);if(['KeyZ','KeyW','KeyA','KeyS','KeyD','ShiftLeft','ArrowLeft','ArrowRight'].includes(k))keys.add(k);return}
  if(timings[act]){b.ops.key(act,k,u);return}
  if(!act&&k==='KeyR'&&state.bulk35&&x>91&&Math.abs(z+8.7)<2.16){begin('view35',Infinity);return}
  if(!act&&h===8&&k==='KeyR'&&z>1.3){
   if(z<3.2&&x>14.5&&x<20.68){begin('scope33',10.3);return}
   if(state.rebuilt&&z>4.774&&Math.abs(x-17.55)<3.8){begin('plots33',15.4);return}
  }
  if(act==='verse60'){
   if(['Space','KeyQ','KeyE'].includes(k)){end();tone(276,.11,144,.019,'triangle')}
   return
  }
  if(k==='KeyQ'&&!filmRun.mode&&(!act&&state.poem&&near==='poem'||act==='poem'&&u>poemTime-4.02)){
   if(act==='poem')end()
   begin('verse60',Infinity);tone(133,.16,454,.026,'triangle');return
  }
  if(act){
   if(act==='home35'&&k==='KeyE'&&u>=10.3&&u<13.14){u=13.14;return}
   if(act==='cockpit35'&&(k==='KeyE'||k==='Space')){end();return}
   if(act==='micro'){
    if(k==='KeyQ')auto=true
    if(['KeyW','KeyS','ArrowUp','ArrowDown'].includes(k))keys.add(k)
    if(k==='KeyE'&&!locked||k==='Space')end()
    return
   }
   if(act==='label'&&u>=2.31){
    if(k==='KeyA'||k==='KeyD'||k==='ArrowRight'||k==='ArrowLeft'){
     selection=(selection+(['KeyA','ArrowLeft'].includes(k)?2:1))%3;tone(588,.07,801);warn=0;return
    }
    if(k==='KeyE'){
     if(selection!==2){tone(142,.33,65);warn=1.8;return}
     tone(878,.21,1389);begin('delivery',lengths33.delivery);return
    }
   }
   if(act==='repair'){
    if(k==='Space')end()
    if(k==='KeyE'&&u>=2.14&&load.gear<2&&load.wait<=0){
     load.gear++;load.wait=.54;tone(load.gear===1?121:211,.434,load.gear===1?387:53,.1,'triangle')
    }
    if(load.gear===2&&(k==='KeyA'||k==='ArrowLeft'))keys.add(k)
    return
   }
   if(act==='jog'){
    if(k==='Space')end()
    else if(['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(k))keys.add(k)
    return
   }
   if(act==='tank'){
    if(k==='KeyE'||k==='Space')end()
    if(k==='KeyW'||k==='KeyS')zoom=clamp(zoom+(k==='KeyW'?1:-1)*.29,0,1)
    return
   }
   if(k==='Space'&&u>.28){
    if(act==='locker'&&u<28.9){comms.clear();u=29.1}
    else if(act==='log'&&!state.logged&&u<WRITE-.7)u=WRITE-.7
    else end()
   }
   return
  }
  if(!__LITE__&&((k==='KeyR'&&['amp','poem','log','tank'].includes(near))||(near==='tank'&&k==='KeyE'))){
   keys.clear();saveNow()
   gallery.enter(near,state.on);return
  }
  if(timings[near]&&k==='KeyE'){begin(near,timings[near]);return}
  if(lengths33[near]&&(k==='KeyE'||near==='label'&&k==='KeyQ')){begin(near,lengths33[near]);return}
  if(near==='tank'&&(k==='KeyQ'||__LITE__&&k==='KeyE')){begin('tank',Infinity);return}
  if(near==='seal'&&!state.seen&&k==='KeyE'){tone(94,.31,45,.09);return}
  if(near==='jog'&&k==='KeyR'){begin('gear',7);return}
  if(near==='jog'&&state.aligned&&['KeyE','KeyQ'].includes(k)){begin('beam',15.26);return}
  if(near==='lift'&&!state.logged&&k==='KeyE'){tone(180,.27,42,.05);return}
  if(near==='amp'&&['Equal','Minus','ArrowUp','ArrowDown'].includes(k)){
   volume=clamp(volume+(['Equal','ArrowUp'].includes(k)?.1:-.1),0,1);saveNow();return
  }
  if(k==='KeyE'&&near)begin(near,({cockpit35:Infinity,memo35:13.64,jog:Infinity,seal:6.53,micro:22.45,holo:7.92,hoist:5.77,tank:Infinity,log:state.logged?4.4:WRITE+15.93,amp:6.25,poem:poemTime,suit:9.5,cola:18.5+overtime,lift:5.8,locker:40,ice:7.2,trace:14.9})[near])
  else keys.add(k)
 }
 const blocks=[[-2.296,-3.62,-1.681,-2.79],[2.42,.242,3.119,.952],[3.54,-.16,4.55,1.189],[-4.55,.598,-3.47,3.18],[-4.61,-2.735,-3.65,.85],[-1.33,-3.81,3.1,-2.49],[2.04,-2.24,2.91,-1.41],[-1.949,-.725,-.76,1.87],[-3.07,.47,-2.38,1.16],[2.1,1.215,4.55,3.22],[-4.34,2.91,-1.41,3.79],[5.92,-3.73,10.19,-1.8],[7,.125,9.016,1.3],[14.52,-3.78,15.68,-2.543],[14.52,.012,15.68,1],[19.671,-2.801,20.6,.33]]
 function free(x,z,planning=false){
  if(h===0&&z>3.08){
   if(z<4.53)return Math.abs(x)<.651&&(planning||aperture>.8)
   if(Math.abs(x)>5.56||z>7.871)return false
   if(Math.abs(x-1.34)<.754&&z>7.615)return false
   return Math.abs(x+2.86)>1.19||z<6.794
  }
  if(h===8&&x>=22.317&&(z< -4.349||x>46)&&state.gate33){
   if(x<23.72)return !combat&&Math.abs(z+8.7)<.827
   if(combat&&state.clear33&&x<43)return false
   return open34(state,x,z)
  }
  if(z< -3.31||h>11)return allowed(x,z,h,state.seal)
  if(h===8&&z>.805){
   if(z<1.83&&(x<15.164||x>19.945))return false
   if(z>9.048||x<12.538||x>22.548)return false
   if(z>1.947&&z<8.968&&x<13.594)return false
   if(z>2.514&&z<8.882&&x>21.397)return false
   if(x>14.496&&x<20.596&&z>3.143&&z<4.777)return false
   if(x>17.597&&x<18.95&&z>2.124&&z<3.638)return false
   return Math.hypot(x-17.55,z-6.95)>1.413
  }
  if(z>(x<4.33?3.08: .805)||x< -4.17||x>20.15)return false
  if(!planning&&Math.abs(x-4.6)<.31&&Math.abs(z+1.25)>.976*door-.207)return false
  if(Math.abs(x-4.6)<.43&&Math.abs(z+1.25)>.706)return false
  if((Math.abs(x-11.5)<.45||Math.abs(x-14.5)<.45)&&Math.abs(z+1.25)>.703)return false
  if(x>=11.51&&x<=14.49&&Math.abs(z+1.25)>.914)return false
  if(h===0?x>14.1:x<11.89)return false
  return !blocks.some(([a,b,c,d])=>x>a-.229&&x<c+.229&&z>b-.23&&z<d+.23)
 }
 function update(dt){
  kit.pilot.tick(dt)
  if(dive||rescuing||finale)dc.pause()
  if(dive){dive.update(dt);return}
  if(rescuing)return pod.update(dt)
  if(finale){ending.step(dt);song(ending.time>25.6&&ending.time<73?.82:ending.time>endAt-2?.38*Math.max(0,1-(ending.time-endAt+2)/5):.41,-2,-.91,pi/2);return}
  if(gallery.active){dc.pause();drive.quiet();heat=clamp(heat+dt*(state.on?.55:-.89),0,1);song(state.on?volume:0,-2,-.91,pi/2);return}
  if(map){dc.pause();drive.quiet();return}
  kit.stress58.step(dt,act||combat||near||map?0:h===8?.96:.62)
  dc.update(t,dt,x,h,act,combat,state,b?.ops?.m.fail,hide)
  warn=Math.max(0,warn-dt)
  notice=Math.max(0,notice-dt);t+=dt;fade=Math.max(0,fade-dt)
  if(h===0&&act!=='home35'){
   const open=z>3.01||Math.abs(x)<1.36&&z>1.92
   if((open&&!aperture)||(!open&&aperture===1))tone(154,.47,open?537:51,.05)
   aperture=clamp(aperture+dt*(open?1.477:-1.26),0,1)
  }
  const unlocked=Math.hypot(x-4.6,z+1.25)<1.83
  if(unlocked&&door===0)tone(183,.43,679,.041,'triangle')
  if(!unlocked&&door===1)tone(321,.51,47,.036,'triangle')
  door=clamp(door+dt*(unlocked?2.05:-1.36),0,1)
  heat=clamp(heat+dt*(state.on?.55:-.89),0,1)
  if(kit.pilot.active){
   const before=act
   kit.pilot.drive(u,keys,key,b?.ops?.m,drive.angle,load.gear,selection,locked,offset)
   if(act!==before)return
  }
  if(drive.step(dt,act,u,state,h,x,z,yaw,keys)){
    begin('repair',Infinity);return
  }
  if(act){
   let id=act
   u+=dt
   if(id==='home35'||id==='memo35'||id==='cockpit35'){
    const home=id==='home35'
    if(home&&u-dt<.41&&u>=.41)tone(112,.91,543,.057)
    if(home)aperture=S(u,.41,1.79)
    const v=u-5.6
    if(home){
     for(const [time,line] of [[.54,'go38'],[8.83,'log35'],[15.31,'mute35'],[19.2,'reply35'],[22.64,'journal38'],[28.23,'later38']] as any)
      if(v-dt<time&&v>=time)comms.play(line)
     for(const n of [4.7,4.84,8.46,18.98,22.28,27.94])if(v-dt<n&&v>=n)tone(n===27.94?762:513,.122,n===27.94?321:935,.033)
    }else if(id==='memo35'){
     if(u-dt<7.24&&u>=7.24)tone(177,1.38,542,.037,'triangle')
    }else for(const n of [.73,1.4,2.07])if(u-dt<n&&u>=n)tone(567+n*129,.16,1283)
    comms.tick(dt)
    if(u>=duration)end()
    return
   }
   if(timings[id]){b.ops.step(id,u,dt);if(act===id&&u>=duration)end();return}
   if(id==='repair'){
    load.wait-=dt
    load.rev=clamp(load.rev+dt*(load.gear===2&&(keys.has('KeyA')||keys.has('ArrowLeft'))?.69:-.42),0,1)
    if(load.rev===1){begin('crack',9.21);tone(117,.4,41,.29,'sawtooth');return}
   }
   if(id==='crack'){
    if(u>=.39&&u-dt<.39){kit.sound.crack(null);tone(1920,.38,172,.138,'triangle')}
    if(u>=1.51&&u-dt<1.51){tone(97,2.2,293,.097,'triangle');tone(851,.41,1477)}
   }
   if(id==='micro'){
    if(!locked){
     u=Math.min(u,2)
     if(u>=2){
      let d=auto?-Math.sign(offset)*1.24:.62*(Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown')))
      offset=clamp(offset+dt*d,-1.2,1.2)
      if(Math.abs(offset)<.046){offset=0;locked=true;tone(755,.15,1130,.055);keys.clear()}
     }
    }else{
     const f=u-2
     for(let j=0;j<2;j++){
      const a=f-.146-(j?.184*(1-S(f,6,8.85)):0)
      if(a>0&&a%.82<dt&&(j?f>4:f<11.39))tone(j?158:92,.181,j?52:33,.088,'sine')
     }
     if(f>11.42&&f-dt<=11.42)tone(653,.66,652,.035)
    }
   }
   if(id==='hoist')h=hold+(hold>10?-rise:rise)*S(u,.747,5.07)
   if(id==='tape'){
    for(let [n,f] of [[2.29,419],[5.4,211],[6.18,2679],[8.144,946],[10.14,183],[14.27,152],[17.89,138],[19.52,321]])if(u>=n&&u-dt<n)tone(f,.23,f*.31,.134,'triangle')
    if(u>=18.88&&u-dt<18.88)comms.play('distress')
   }
   if(id==='delivery'){
    for(const n of [.09,4.783,9.719])if(u-dt<n&&u>=n)tone(1560,.064,867,.04)
    if(u-dt<2.4&&u>=2.4)kit.sound.door(null)
    if(u-dt<4.71&&u>=4.71)kit.sound.hoist(null)
    if(u-dt<9.82&&u>=9.82)tone(1543,.312,540)
   }
   if(id==='cola')vend.sound(u,dt)
   if(id==='log'&&!state.logged)bootNoise(tone,u,dt)
   for(let [action,start,line] of [['micro',8.37,'micro33'],['micro',14.66,'copy33'],['tape',.34,'sleep33'],['delivery',.338,'case33'],['delivery',9.31,'pod33'],['hoist',1.201,'turn32'],['beam',1.08,'filament32'],['beam',4.76,'duct32'],['beam',10.98,'archive32'],['log',EMPTY+.08,'empty31'],['log',EMPTY+1.97,'smoke31'],...oathCues,['trace',1.21,'trace31'],['trace',9.13,'cabin31'],['ice',1.47,'ice31'],['cola',2.25,'credit31'],['cola',5.26,'v58polish'],['cola',6.65,'cola31'],['cola',10.81,'bill31'],['cola',13.02,'pay31']]){
    if(id===action&&u-dt<start&&u>=start&&!(id==='log'&&state.logged)&&!(id==='hoist'&&(hold>10||state.aligned)))comms.play(line)
   }
   comms.tick(dt)
   $('sub').hidden=true
   if(id==='lift'){
    if(u-dt<.747&&u>=.747)tone(1145,.104,794,.041)
    h=hold+(8-2*hold)*S(u,1.13,4.67)
    gate=(hold?1:-1)*(1-S(u,.23,1.08)-S(u,4.76,5.63))
   }
   let n=id==='log'&&!state.logged&&u>WRITE&&u<EMPTY?Math.floor((u-WRITE)*8):
    -1
   if(id==='poem')verseAudio(u,dt,tone)
   if(n>=0&&beat!==n){tone(id==='log'?333:688,.052,72,.061,'triangle');tone(134,.08,58,.096);beat=n}
   for(let [which,at,note] of [['trace',1.44,1271],['trace',7.03,497],['lift',4.78,1126],['cola',1.67,126],['cola',3.16,1911],['locker',1.01,179],['log',EMPTY+.04,442],['log',EMPTY+.39,422]])if(id===which&&u-dt<at&&u>=at)tone(note,note>1000?.42:.13,note>1000?note:51,.072,'triangle')
   if(u>=duration)end()
   return
  }
  if(fade>1)return
  const k=c=>Number(keys.has(c))
  yaw+=(k('ArrowLeft')-k('ArrowRight'))*dt*1.82
  let f=k('KeyW')-k('KeyS'),r=k('KeyD')-k('KeyA')
  if(filmRun.mode&&stride52)[r,f]=stride52
  let v=dt*(k('ShiftLeft')?4.11:2.53)/Math.max(1,Math.hypot(f,r))
  let xx=x+(r*Math.cos(yaw)-f*Math.sin(yaw))*v,zz=z-(f*Math.cos(yaw)+r*Math.sin(yaw))*v
  let start=x,prev=z
  if(free(xx,z)&&(!combat||b.raid.permits(xx,z,x,z)))x=xx
  if(free(x,zz)&&(!combat||b.raid.permits(x,zz,x,z)))z=zz
  let dist=Math.hypot(start-x,prev-z)
  kit.boots.tick(dt,h,h>11?.38:.5)
  if(kit.boots.grounded){travel+=dist;walk+=dist*5}
  if(Math.floor(travel/.788)!==Math.floor((travel-dist)/.788))tone(112,.173,31,.061,'triangle')
  near='';let best=9
  if(!combat&&h===8&&state.gate33&&!state.clear33&&x>24.67){
   save({...state,x:24.02,z:-8.7,h:8,yaw:-pi/2,pitch:-.08,volume})
   combat=true;b.raid.start();notice=0;comms.play('vent33');$('sub').hidden=true
  }
  if(!combat&&h===8&&state.bridge34&&!state.drained52&&!state.clean35&&x>46.91&&x<50.62&&z< -10.19){
   save({...state,x:48.8,z:-9.58,h:8,yaw:0,pitch:-.1,volume})
   diveIn(pumpDeck);return
  }
  if(!combat&&state.bridge34&&state.clear33&&!state.clean35&&h===8&&x>43.55&&(state.drained52||x>51)){
   save({...state,x:43.21,z:-8.7,h:8,yaw:-pi/2,pitch:-.07,volume})
   combat=true;b.raid=b.second;b.raid.start();notice=0
  }
  if(combat){
   comms.tick(dt);$('sub').hidden=true
   const result=b.raid.step(dt,x,z,yaw,pitch,!!dist,keys)
   if(result==='clear'){
    combat=false
    if(state.clear33){state.clean35=true;state.bodies35=b.raid.remains()}
    else {state.clear33=true;state.bodies34=b.raid.remains()}
    b.raid.detach();notice=4;saveNow()
   }else if(result==='retry'){
    comms.clear();retry41()
   }
   return
  }
  if(state.clear33&&h===8)b.raid.settle(dt,true)
  if(state.proof&&h===8&&x>37){near=hotspot34(state,x,z,yaw);return}
  near=near33(state,x,z,h,yaw)||station(x,z,h,state,yaw)
  if(near||z< -3.31||h>11)return
  for(let [id,X,Z,Y] of targets as any){
   if((id==='locker'||id==='ice'||id==='trace'||id==='micro'||id==='holo')!==!!h||id==='trace'&&z>3.16||id==='holo'&&z<4.77||id==='trace'&&!state.observed||id==='micro'&&(!state.analyzed||z>3.16)||id==='holo'&&!state.trail||id==='ice'&&!state.found||id==='cola'&&state.cola)continue
   let dx=X-x,dz=Z-z,d=Math.hypot(dx,dz),angle=Math.cos(Math.atan2(dx,-dz)+yaw)
   if(d<2.23&&angle>.56&&d+2.81*(1-angle)<best){best=d+2.81*(1-angle);near=id}
  }
  if(x>12.07&&x<13.93&&z<.1)near='lift'
 }
 function draw(){
  if(dive){ui.hidden=true;return dive.draw()}
  if(rescuing){ui.hidden=false;return pod.draw()}
  if(finale){
   ui.hidden=false;setDeck(false);ending.draw(cam,a);if(ending.render(renderer,kit))return;sky(ending.time,cam)
   cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
   renderer.render(scene,cam);return
  }
  if(gallery.active)return
  ui.hidden=false
  const one=(id)=>act===id,upper=h>4,d=duration,log=one('log'),ride=one('lift'),poem=one('poem'),snack=one('cola'),find=one('locker')
  const at=state.observed?'trace':state.analyzed?'micro':state.trail?'holo':state.found?'ice':!state.logged?'log':upper?'locker':'lift'
  const nav=next(state,x,z,h)
  let goal=nav?nav[0]:state.seen&&!upper?'乘升降机返回科研区':state.observed?'到显微镜旁的终端　·　E 复核记录':state.analyzed?'实验台左侧　·　E 观察 07-A 融水':state.rebuilt?'站在投影台旁　·　按 R 分析分层光谱':state.trail?'分析中心　·　按 E 查看全息重建':state.found?'检查观察窗后的冰样':!state.logged?'回私人舱，在 IBM 上写日志':upper?'找到天明的储物柜':state.cola?'乘升降机去科研区找烟':'去科研区找烟　·　顺路拿冰可乐'
  const target=targets.find(q=>q[0]===at)
  let gx=at==='lift'?13:target[1],gz=at==='lift'?-1.25:target[2]
  if(upper&&!state.logged||!upper&&state.found){gx=13;gz=-1.25}
  if(state.trail&&!state.traced&&upper){
   if(h>11){gx=13.328;gz=-8.097;goal='乘检修升降台回 04 层　·　前往分析中心'}
   else if(z< -3.68){
    ;[gx,gz]=x<14.22?[14.41,-8.097]:x<18.91&&z< -5.16?[14.38,-4.833]:z< -5.16?[21.04,-4.88]:Math.abs(x-19.576)>.38?[19.576,-4.89]:[19.576,-2.94]
    goal='穿过隔热门　·　回分析中心'
   }else if(at==='holo'&&z<4.92){
    ;[gx,gz]=x<17.55?[14,5.5]:[20.94,5.5]
    if(z<1.84){gx=x<17.55?15.77:19.31;gz=2}
    else if(x>14.5&&x<20.6)gz=1.96
    goal='绕过实验台　·　去后方全息投影台'
   }
  }
  if(nav){
   if(nav[1]==='hoist'){gx=13.328;gz=-8.097;if(z> -7.49&&x>14.402){gx=14.35;gz=-4.91}}
   else if(nav[1]==='seal'){gx=19.576;gz=state.seal?-4.93:-3.796}
   else {gx=15.83;gz=-8.15}
  }
  if(!state.traced&&upper&&z>3.13&&gz<4.776){
   gx=x<17.55?14.01:20.938
   gz=z>4.775&&x>14.496&&x<20.596?5.279:2.092
  }
  else if(!state.trail&&upper&&z>1.82&&gz<.805&&(x<15.17||x>19.94)){gx=x<17.55?15.77:19.316;gz=1.971}
  const path33=target34(state,x,z,h)||route33(state,x,z,h,combat)
  if(path33)[goal,gx,gz]=path33
  if(upper&&state.bridge34&&!state.clean35&&!state.drained52&&x>41&&x<51){goal='水循环廊道积水，搭乘左侧检修梯下行';gx=48.8;gz=x<47.4?-8.7:-10.9}
  if(!upper&&z>3.08){goal='查阅留言或登艇　·　返回私人舱';gx=0;gz=3.49}
  const deck=!upper&&z>3.08?'03　独立转运坞':x>82&&upper?'04　主舰桥':x>71&&upper?'04　回风净化':x>42&&upper?'04　水循环系统':x>22.35&&upper?'04　冷链转运':one('hoist')?'04　检修升降台':h>11?'05　回转检修桥':z< -3.65&&upper?'04　低温扫描厅':ride?'升降中':upper&&z>1.3?'04　样本分析中心':upper?'04　科研区':x>11.54?'03　升降机':x>4.61?'03　观景廊':'03　老方的私人舱'
  map31(map,true,x,z,yaw,deck,goal,gx,gz)
  let blink=S(fade,0,.65)*.58
  $('veil31').style.opacity=String(blink)
  $('dot31').hidden=!!act||hide
  let rel=Math.atan2(gx-x,z-gz)+yaw
  let arrow=Math.cos(rel)>.87?'↑':Math.cos(rel)<-.88?'↓':Math.sin(rel)>0?'→':'←'
  $('task31').hidden=!!act||hide
  
  compass.update(x,z,h,yaw,t,state,near,!act&&!hide&&!map&&!filmRun.mode&&(!combat||state.clear33))
  const lead60=filmRun.mode||combat&&!state.clear33?'':compass.active?'　 ·　 V　关闭领航':'　 ·　 V　领航'
  $('task31').innerHTML='<small>'+deck+'　 /　TAB　全舰图'+lead60+'</small><br>'+goal+(state.sealed34||compass.active||combat&&!state.clear33?'':'　'+arrow+' '+Math.ceil(Math.hypot(gx-x,gz-z))+'m')
  let hint=near==='seal'?(state.seen?'开启隔热门':'先观察冰样'):near==='hoist'?(h>10?'下降至扫描厅':'上升至检修桥'):near==='jog'?(state.trail?'重看白丝轨迹':state.aligned?'透射扫描　·　追踪白丝':'切换点动　·　定位异响'):near==='trace'&&state.traced?'重看事件记录':near==='lift'&&!state.logged?'先回私人舱写日志':near==='lift'?'升降机　→　'+(upper?'03 居住甲板':'04 科研甲板')+'　·　也可瞄准楼层键点击':near==='amp'?'雨人 300B　·　'+(state.on?'关闭':'播放《休眠之前》')+'　　－ / ＋　'+Math.round(volume*100)+'%':near==='log'&&state.logged?'查看私人日志':near==='locker'&&state.found?'重读戒烟誓言与照片':targets.find(o=>o[0]===near)?.[4]
  if(prompts[near])hint=prompts[near]
  if(prompts33[near])hint=prompts33[near]
  let detail=near==='jog'?'传动剖视':__LITE__?'':near==='tank'?'<kbd>Q</kbd>　舱内近看':({amp:'听音室',poem:'打字机',log:'IBM 5160'})[near]
  if(!act&&state.bulk35&&x>91&&Math.abs(z+8.7)<2.16){if(hint)detail='检视舰长席';else hint='检视舰长席'}
  if(upper&&!act&&z>1.3){
   const more=z<3.2&&x>14.5&&x<20.68?'近看成像仪':state.rebuilt&&z>4.774&&Math.abs(x-17.55)<3.8?'查看分层光谱':''
   if(more){if(hint)detail=more;else hint=more}
  }
  if(!act&&near==='poem'&&state.poem)hint='重写《最后一盏灯》　　<kbd>Q</kbd>　读全诗'
  $('act31').innerHTML=hide||act||!hint?'':'<kbd>'+(hint==='检视舰长席'||hint==='近看成像仪'||hint==='查看分层光谱'?'R':near==='label'||near==='jog'&&state.aligned?'Q':'E')+'</kbd>　'+hint+(detail?'<span>'+(near==='tank'?detail:'<kbd>R</kbd>　'+detail+(near==='jog'||upper?'':'原景'))+'</span>':'')
  let sub=notice>0&&!act&&!map?(state.sealed34?'四爪锁定　 /　 佳佳和八名船员等待接应':state.clean35?'生物闭锁解除　 /　 B-09 允许手动开门':state.proof?'冷链闸已授权　·　穿过水循环大厅去舰桥':state.clear33?'转运区安全　 /　 检查空位':state.gate33?'越过气闸后注意头顶':state.archive?'07 号箱原属医疗舱　·　前往转运闸':state.traced?'去冰台背面的 R-07 回风口　·　调取录像':state.trail?goal:state.aligned?'已恢复回转　 ·　 按 Q 启动透射扫描':upper?'检查观察窗右侧隔热门　·　前往检修桥':'乘升降机返回科研区'):''
  let q=S(u,0,1.11)*(1-S(u,d-.91,d))
  cam.fov=67;cam.position.set(x,h+1.59+kit.boots.offset+.018*(filmRun.mode?.28:1)*Math.sin(walk)+.003*Math.sin(t*2),z);cam.rotation.set(pitch,yaw,0)
  function cut(eye,focus,lens,direct=false){
   if(direct){cam.position.set(...eye);cam.lookAt(...focus);cam.fov=lens;return}
   const end=new V(...eye)
   cam.position.copy(from).lerp(end,q)
   cam.lookAt(cam.position.clone().add(dir.clone().lerp(new V(...focus).sub(end).normalize(),q)))
   cam.fov=fov+q*(lens-fov)
  }

  const v=u-WRITE
  const tip=S(v,7.15,7.62)*(1-S(v,7.78,8.43))
  let take=log&&!state.logged?S(v,6.37,7.2)*(1-S(v,9.1,9.86)):0
  if(log){
   const press=state.logged?0:1-S(u,2.1,3.05)
   const read=state.logged?1:S(u,2.33,3.94)*(1-S(v,1.6,3.84))
   const look=S(v,9.92,11.13)*(1-S(v,13.2,14.51))
   const monitor=new V(1.46,1.203,-3.012)
   let eye=new V(1.46+.21*take+.32*look,1.372,-1.998).lerp(new V(1.46,1.203,-2.471),read).lerp(new V(1.97,1.151,-2.537),press)
   let aim=new V(1.46+.414*take+.637*look,1.045-.029*take-.135*look,-2.936+.409*take).lerp(monitor,read).lerp(new V(1.641,.995,-3.004),press)
   cut(eye.toArray(),aim.toArray(),42-16*take-8*look-12.72*read)
   if(!state.logged&&v>7.27)sub=v<9.16?'老方　　烟呢？……操。':v<13.14?'老方　　天明这家伙一天两包，科研区柜子里肯定有。':'老方　　顺便弄瓶冰可乐。'
  }
  if(one('tank')){
   cut([-1.919-.868*zoom,1.406+lean,1.82-pan],[-3.96,1.407+lean,1.82-pan],36-5*zoom)
   if(u<4.6)sub='移动鼠标观察　 ·　 W / S 推拉　 ·　 E 退出'
  }
  page60(one('verse60')&&!hide,u)
  if(poem)sub=readVerse(u,cut)+(u>poemTime-4&&!filmRun.mode?'　　 Q　读全诗':'')
  if(one('verse60')){
   const [x,y,z,a,b,c]=lastLine60
   cut([x,y,z],[a,b,c],Math.max(34,67/Math.max(1,innerWidth/innerHeight)))
   sub=''
  }
  if(one('suit')){
   const f=S(u,1.17,3.74)*(1-S(u,7.94,9.35))
   cut([1.589+1.66*f,1.374+.31*f,-.11+.65*f],[4.018,1.268+.396*f,.507],53-24*f)
  }
  if(one('amp')){
   let f=S(u,1.4,5.72)
   cut([-2.954-.25*f,1.362+.02*f,-.545-.51*f],[-4.058,1.044+.073*f,-.89+.076*f],35-7.4*f)
   sub=state.on?'雨人 300B　　　♫　休眠之前':'雨人 300B　　　电源已关闭'
  }
  if(one('trace')){
   const f=S(u,.72,2.45)
   cut([17.16-.12*f,9.57-.14*f,2.53+.475*f],[17.035,9.418,3.85],42-1*f)
   if(u>1.21)sub=u<4.71?'老方　　三点十七分，冷库停过一次电。':u<9.13?'老方　　等一下，这根回气管通到哪儿？':u<10.24?'老方　　救生舱？':u<13.25?'老方　　佳佳，收到回话！佳佳！':'未收到应答　 /　去冰台背面调取事故录像'
  }
  if(one('repair')||one('crack')){
   if(one('repair')||u<1.78){
    cut([14.91,16.58,-8.184],[15.728,15.981,-8.184],37,true)
    sub=one('crack')?'异物已压碎　·　转矩回落':u<2.14?'故障定位　 /　 白丝穿过轴封，卷入齿圈':load.gear===0?'按 E 提高电机功率　　/　　空格退出':load.gear===1?'按 E 接合二级减速机　·　低速增矩':'按住 A 反向点动　·　压碎卡住齿圈的白丝'
   }else{
    const f=S(u,1.78,9.2)
    cut([14.51+.656*f,10.58+2.21*f,-4.741-.144*f],[17.55,11.39,-8.15],73,true)
    sub=u<5.44?'传动恢复　 /　 环轨自检':'扫描架在线　 /　 回检修台按 Q 启动透射扫描'
   }
  }
  if(one('micro')){
   cut([19.04,9.55,3.21+.26*S(u,.88,1.98)],[19.04,9.46,3.819],46-18*S(u,.9,2))
   sub=u<1.68?'07-A   /   载片室就绪':u>8.37&&u<11.45?'老方　　我了个槽，这他妈是什么鬼玩意儿。':u>14.66&&u<21.12?'老方　　不对。这边儿都停了，那根白丝……还跟着刚才的节奏跳呢。':''
  }
  if(upper)b.holo(t,one('holo')?S(u,1.7,3.44)*(1-S(u,5.65,7.83)):0,one('plots33'),!!state.trail)
  if(one('scope33')){
   if(u<5.83){
    const v=S(u,0,5.83)
    cut([18.494+.997*v,9.58-.223*v,3.144-.094*Math.sin(v*pi)],[19.044,9.36,3.8],52-7*v,true)
   }else{
    const v=S(u,5.83,10.3)
    cut([16.124-.751*v,9.849-.389*v,3.194],[15.65,9.318,3.87],49,true)
   }
  }
  if(one('plots33')){
   sub=u<5?'异常层位　 /　 4.80 mm':u<10?'X–07　 /　 612.4 nm　·　出现异常峰':'载片 07-A　 /　 去显微镜验证第二个脉冲'
   if(u<4.65)cut([17.55,9.55,5.031],[17.55,9.55,9.1],49,true)
   else{
    const i=u<9.9?1:-1,v=S(u,i===1?4.65:9.9,i===1?9.9:15.4)
    cut([17.55+1.72*i,9.78-.446*v,7.152],[17.55+1.74*i,9.711-.336*v,9.1],55,true)
   }
  }
  if(one('holo')){
   const phase=S(u,0,7.91),a=-1.124+2.24*phase
   const r=2.487-.413*Math.sin(pi*phase)
   cut([17.55+Math.sin(a)*r,10.411-.881*phase,6.95-Math.cos(a)*r],[17.55,9.813,6.95],49,true)
   sub='07-A    /    冰下包体   ·   6.3 mm    /    断层重建'
  }
  if(one('ice')){
   cut([17.64,9.59,-3.163],[17.55,10.14,-8.14],58-12*S(u,1,5))
   if(u>1.56)sub=u<3.88?'老方　　照片里……明明只有一条。':'回转异常　·　检查观察窗右侧隔热门'
  }
  if(ride){
   const dolly=S(u,1.21,3.68),turn=S(u,3.76,5.321)
   cut([13,h+1.58+.104*dolly,-1.425+.42*dolly],[13+(hold?-1:1)*1.443*turn,h+1.506,-2.46+1.25*turn],55+16*dolly,true)
   sub='升降井　 /　'+(hold?'04　→　03':'03　→　04')+'　　 '+h.toFixed(1)+' m'}
  if(['seal','hoist','jog','beam','gear'].includes(act))sub=drive.frame(act,u,t,state,hold,h,cut)
  sub=overlay(act,u,selection,warn,combat?b.raid.text():null,cut,hide)??sub
  if(combat&&comms.key==='vent33')sub='老方　　上头！这帮玩意儿顺着回风管爬过来了。'
  if(one('tape')&&u>.34&&u<4.58)sub='老方　　合着我睡个觉的工夫，你们把世界末日都整出来了。'
  if(one('delivery')&&u>.338&&u<4.78)sub='老方　　天明，你拿医疗箱装样本，倒是把标签撕了呀！'
  if(one('delivery')&&u>9.31)sub='老方　　坏了。那箱子，跟佳佳他们上了同一艘救生舱。'
  if(!upper){
   const home=one('home35'),memo=one('memo35'),cock=one('cockpit35'),v=home?u-5.6:u
   if(home){
    if(u<2.4)cut([0,1.471,1.88+1.12*S(u,.3,2.4)],[.1,1.634,11],63,true)
    else if(v<0)cut([1.9-.247*v,2.64-.154*v,5.12+.21*v],[0,1.43,11.18],46,true)
    else if(v<3.74)cut([2.18-.18*v,2.558,9.019+.126*v],[.722,1.94,11.18],37,true)
    else if(v<32.28){
     const z=S(v,4.65,5.77)*(1-S(v,29.3,32.21))
     cut([.715+.055*z,2.083-.227*z,11.18],[1.82-.26*z,1.704+.061*z,11.18],61-19*z,true)
    }else cut([.412,1.56,4.905],[.04,1.568,11.18],56,true)
    const line=voices35[comms.key]
    if(line){$('sub').hidden=true;sub=(line[0]===2?'佳佳　 /　 历史留言':'老方')+'　　'+line[1]}
    else if(v>=4.7&&v<7.54)sub=filmRun.mode?'未读视频　 /　 佳佳':'E　 /　 点击播放佳佳的留言'
   }
   if(memo){
    if(v<6.75)cut([-2.512,1.46,5.541+S(v,0,6)*.096],[-2.86,1.374,7.31],51,true)
    else if(v<10.38)cut([3.797-(v-6.75)*.345,2.767,4.836],[.137,1.29,8.698],52,true)
    else cut([.412,1.56,4.905],[.04,1.568,11.18],56,true)
    sub='03:22　 /　 07 号休眠床自动转运模拟　 ·　 历史记录'
   }
   if(cock){
    if(u<.51)cut([1.25,1.757+.82*u,8.078+u*2.82],[1.07,2.09,10.8],66,true)
    else {
     cam.position.set(.699,2.111,11.18)
     cam.rotation.set(-.329+lean,-pi/2-pan,0);cam.fov=71
    }
    sub=u<2.51?'S-02　 /　 航电自检中':'流浪号　 /　 就绪　　　鼠标环顾　 ·　 E 离座'
   }
   a.hangar(cock?u:0,aperture,memo?S(v,6.55,7.98)*(1-S(v,10.49,11.58)):0,(home||memo)?v:99,renderer,memo,comms.mouth)
  }
  if(filmRun.mode){
   if(one('jog'))sub='环轨点动　 /　 定位传动阻塞点'
   if(one('repair'))sub=['轴封阻塞　 /　 正在定位','一级减速　 /　 电机功率提升','二级增矩　 /　 反向点动'][load.gear]
   if(one('crack')&&u>5.44)sub='扫描架在线　 /　 透射扫描就绪'
  }
  if(one('home35')&&u<4.21)sub='气闸已密闭　 /　 生活环独立供氧　 ·　 科研段仍在封锁'
  if(one('delivery')&&u>10.48)sub='样本远程封存　 /　 未销毁　 ·　 先救援艇内九人'
  $('say31').textContent=hide?'':sub
  elevator(h,gate,u,hold,ride);sky(t,cam);setDeck(upper);if(upper){b.scar(t,state.drained52||state.clean35);b.reveal(renderer,t,one('beam')?u:0)}
  dot.position.x=1.88+.52*Math.sin(.058*t)
  if(!upper){
  a.type(t,log?u:0,state.logged,poem?Math.max(0,u-1.12):state.poem?poemTime:0,heat)
  a.tank(t)
  a.pack.position.set(1.922-.065*take,.808+(.191+.011*tip)*take,-2.807+.27*take)
  a.pack.rotation.set(take*(.878-.32*tip),.19-.095*take,take*(.13+.162*tip))
  }
  foil.visible=!upper&&(state.logged||log&&v>7.29)
  foil.position.set(1.698,.816+(log&&!state.logged?.193*(1-S(v,7.29,7.82)):0),-2.695)
  hands.forEach(({root,joints,arm},i)=>{
   root.visible=log&&!state.logged&&q>.42&&v>-.33
   let s=i?1:-1
   const grip=i&&log&&!state.logged?S(v,5.64,6.4)*(1-S(v,9.8,10.43)):0
   const typing=S(v,-.18,.14)*(1-S(v,i?5.42:6.54,i?5.86:7.12))
   const tap=typing*(.5+.5*Math.sin(27*u+i*pi))
   root.position.set(1.46+s*.104+.046*typing*Math.sin(u*2+i),.876+.009*tap,-2.62+.02*typing*Math.sin(u*4))
   root.rotation.set(-.11,-s*.14,-i*take*.73);arm.rotation.x=.091
   if(grip){
    // Tilt wrist, thumb and box around the same pivot. Never oscillate in the hold.
    const neutral=new T.Quaternion().setFromEuler(new T.Euler(take*.878,.19-.095*take,take*.13))
    const delta=a.pack.quaternion.clone().multiply(neutral.invert())
    root.position.lerp(new V(.055,-.021,.091).applyQuaternion(delta).add(a.pack.position),grip)
    root.quaternion.premultiply(delta)
   }
   joints.forEach((list,j)=>list.forEach((o,k)=>o.rotation.x=j===4?-.46:-(.19+typing*.13*Math.sin(j+u*22)+.53*grip)))
  })

  if(log&&!state.logged&&u>.59&&u<3.17){
   let f=S(u,.64,POWER)*(1-S(u,1.94,3.05)),{root,joints,arm}=hands[1]
   root.visible=true;root.position.set(1.896-.115*f,.742+.193*f+.033*S(u,1.53,1.77),-2.424-.38*f)
   root.rotation.set(.025,.052,.29)
   joints.forEach((list,j)=>list.forEach((o,k)=>o.rotation.x=j===3?-.015:j===4?-.52:-.86))
  }
  const vendLine=upper?'':vend.draw(snack?u:-1,state.cola,cut,hands)
  if(snack&&!hide)$('say31').textContent=vendLine
  if(!upper){hatchMove(door);a.pack.userData.lid.rotation.x=take*1.86*S(v,6.81,7.15)*(1-S(v,8.72,9.23))}
  if(one('trace')&&u>.58&&u<2.42){
    const f=S(u,.59,1.412)*(1-S(u,1.517,2.39))
    const {root,joints}=hands[1]
    root.visible=true;root.rotation.set(.472,pi+.331,.202,'YXZ')
    joints.forEach((list,j)=>list.forEach((o,k)=>o.rotation.x=j===3?-.027:j===4?-.52:-.756))
    const tip=joints[3][2].localToWorld(new V(0,0,-.032))
    root.position.add(new V(17.337-.015*f,8.721+.532*f,3.512+.258*f).sub(tip))
  }
  if(ride&&u<1.446){
   const press=S(u,.083,.747)*(1-S(u,.854,1.434)),hand=hands[1],r=hand.root
   r.visible=true;r.rotation.set(.212,0,.235,'YXZ')
   hand.joints.forEach((list,j)=>list.forEach((o,k)=>o.rotation.x=j===3?-.029:j===4?-.49:-.847))
   const tip=hand.joints[3][2].localToWorld(new V(0,0,-.032))
   r.position.add(new V(13+(hold?-.158:.158)+.22*(1-press),h+1.237-.433*(1-press),-2.352-.012*press+.31*(1-press)).sub(tip))
  }
  const noteLine=upper?inspect(b,state,u,d,find,hands,cut):''
  if(find&&!hide)$('say31').textContent=noteLine
  if(b)b.hall.g.visible=upper
  if(upper&&state.clear33)b.initial.g.visible=!one('delivery')&&x<55
  if(upper){
   const vis=(state.bridge34||one('gate34'))&&x<88&&!(one('call34')||one('delivery'))
   b.loop.draw(t,cam,one('bulk35')?S(u,.39,2.36):state.bulk35?1-S(Math.abs(x-82),2.6,4.2):0,vis)
   b.second.g.visible=vis&&(state.clean35||combat&&state.clear33)
  }
  const tape=one('tape')?u:-1,old=upper&&b.record.past(tape)
  let show34
  if(!upper&&b)b.ops.hide()
  if(upper){
   b.hall.infection.visible=!old
   b.record.frame(tape,cut)
   b.bay.draw(t,state,combat?0:one('pass')?S(u,.16,2.026):state.gate33?1:0,one('delivery')?u:-1,one('gate34')?S(u,.26,2.02):state.bridge34?1:0,one('call34')&&u>=12.82&&u<20.13)
   b.raid.render(combat)
   show34=b.ops.render(act,u,t,state,cut,b.actor,hide)
   $('say31').style.bottom=one('bus34')?'1.1%':one('fly34')?'12%':''
   if(show34.sub&&!hide)$('say31').textContent=filmRun.mode?show34.sub.replace(/　　 A \/ D 切屏.*/,'').replace(/滚轮或拖动鼠标.*/,'救生舱遥测　 /　 正在校准相位').replace(/W \/ S  选择回路.*/,'负载分配　 /　 切换推进电源'):show34.sub
  }
  if(upper)b.hall.draw(t,old?0:state.seal?1:one('seal')?S(u,.427,2.317):0,h,old?.3*u:drive.angle,!old&&state.aligned?'run':one('jog')||one('repair')||one('crack')?act:'auto',one('repair')?-load.rev:drive.dir,hands,u,(one('gear')&&u>.82&&u<6.38||one('jog')&&u>.74&&u<2.02),one('beam')?u:0,renderer,load)
  if(upper)b.bench(one('trace')?u:-1,t,state.observed,state.traced&&!one('trace'))
  song(heat>.56&&state.on?volume:0,x,z,yaw)
  cam.aspect=innerWidth/innerHeight
  if(one('verse60')&&!hide)cam.setViewOffset(innerWidth,innerHeight,-.206*innerWidth*q,0,innerWidth,innerHeight)
  else if(cam.view?.enabled)cam.clearViewOffset()
  cam.updateProjectionMatrix()
  if(!act&&!combat&&!map&&!near)kit.stress58.apply(cam,filmRun.mode?.52:.91)
  const ocular=one('micro')&&u>=1.9
  if(scope&&!ocular)scope.view.hidden=true
  if(show34?.custom)show34.custom()
  else if(ocular){scope.display(Math.max(0,u-2),offset,locked,hide,Math.min(.1,t-last));last=t}
  else if(upper){if(combat)kit.scope(renderer,scene,cam);renderer.render(scene,cam)}else a.show(renderer,scene,cam,one('amp'))
 }
 async function prepare(upper,phase){
  if(upper==='pod'){
   await phase(2,5,'展开伸缩对接廊')
   const next=rescue(renderer,keys,ui,kit,comms,tone,save,ash52,ac,master)
   const boarding=next.prepare()
   await phase(3,5,'同步九组乘员信标')
   reactorDeck=undertow(renderer,keys,kit,tone,comms,true,()=>{dive=null;backHome(state)},(entry,duct60)=>{
    if(!state?.postOnly)save({...state,rescue36:10,final60:entry,duct60})
   })
   await phase(4,5,'接入隔离处置系统')
   await Promise.all([boarding,reactorDeck.prepare(renderer)])
   await phase(5,5,'准备接管隔离门')
   pod=next;return
  }
   const oldCam=cam.clone(false)
   let docking
   const group=upper?lab:lower
   await phase(2,5,upper?'装配实验台与低温扫描架':'装配私人舱与收藏品')
   if(upper){
    scope=microscopeView(renderer,ui,tone)
    b=research(lab,scene)
    b.scar=damage52(lab)
    pumpDeck=undertow(renderer,keys,kit,tone,comms,false,toGallery)
    await phase(3,5,'检查回风管与柜内档案')
    b.record=record(lab)
    b.bay=transfer(lab)
    b.ops=pursuit(lab,ui,kit,tone,comms,keys,renderer,scene,begin,end,cam)
    docking=b.ops.prepare()
    b.raid=b.initial=ambush(cam,b.bay,kit,tone)
    b.loop=lifeSupport(lab,kit)
    b.second=ambush(cam,{g:b.bay.g,f:b.loop.f,flaps:[]},kit,tone,true)
   }
   else {
    a=suite(lower)
    await phase(3,5,'检查观景廊和售货机')
    vend=vending(lower,tone);hatchMove=hatch(lower)
    await a.loaded
    keyLight.shadow.needsUpdate=true
   }
   dc.prepare(group,upper)
   group.traverse(o=>{if(o.isPointLight){o.layers.disableAll();list.push({o,pos:new V,score:0})}})
   cam.position.set(...(upper?[15.693,9.59,-1.25]:[.623,1.59,2.865]) as [number,number,number])
   cam.rotation.set(upper?-.068:-.096,upper?-1.916:.465,0)
   cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
   setDeck(upper)
   await phase(4,5,'编译舱内材质')
   await Promise.all([renderer.compileAsync(scene,cam),upper&&pumpDeck.prepare(renderer),docking])
   await phase(5,5,'校准光照与显示器')
   // Render the same output colour space the player will see. A separate
   // linear render target would compile a second set of unused shaders.
   const viewport=renderer.getViewport(new T.Vector4())
   try{
    renderer.setViewport(0,0,160,90)
    if(upper)b.reveal(renderer,0,0)
    renderer.render(scene,cam)
   }finally{
    renderer.setViewport(viewport);cam.copy(oldCam,false);if(state)setDeck(h>4)
   }
 }
 function liftTarget(){
  if(!state.logged||near!=='lift'||act||map)return
  const r=cam.getWorldDirection(new V)
  const dist=(-2.35-cam.position.z)/r.z
  if(dist<0||dist>3.4)return
  const p=cam.position.clone().addScaledVector(r,dist)
  if(Math.abs(p.y-h-1.222)>.135||Math.abs(p.x-13)>.298)return
  return p.x<13?'Digit3':'Digit4'
 }
 function liftCommand(k){
  if(dive||rescuing||finale)return k
  if((k==='Digit3'||k==='Digit4')&&near==='lift'&&!map&&!act){
   if((k==='Digit4')===(h>4)||!state.logged){tone(207,.2,102);return}
   return 'KeyE'
  }
  return k
 }
 let waypoint=0,linger=0,stride52=null,lock52=null
 function follow(dt,selectDeck,loadDeck){
  const f=filmRun
  stride52=null
  if(dive){dive.follow(dt);return}
  if(finale){f.mark('credits');return ending.harbor.done}
  if(rescuing){pod.follow(dt);return}
  if(act){
   f.mark(act)
   if(act==='cockpit35'||act==='tank'){
    const v=S(u,0,6.8)
    pan=.48*Math.sin(v*6.28);lean=.085*Math.sin(v*3.14)
    zoom=.86*Math.sin(v*3.14)
    if(u>7.2)key('KeyE')
    return
   }
   drive41(act,u,keys,key,b?.ops?.m,drive.angle,load.gear,selection)
   return
  }
  if(f.montage){
   const id=cuts41[waypoint]
   if(id==='locker'&&!b){void loadDeck(true);return}
   if(id==='pod'){selectDeck('KeyE');return}
   const [X,Z,,a,c]=walk41.find(r=>r[2]===({delivery:'label',call34:'radio34',clamp34:'fly34',crack:'jog'}[id]||id))
   x=X;z=Z;h=x<11?0:id==='gear'||id==='crack'||id==='beam'?8+rise:8
   yaw=Math.atan2(X-a,Z-c);pitch=-.08
   cam.position.set(x,h+1.59,z);cam.rotation.set(pitch,yaw,0)
   if(id==='crate')state.gate33=state.archive=state.clear33=true
   if(id==='call34'){b.ops.m.lag=184;state.bulk35=state.clean35=state.bridge34=true}
   if(id==='turn34')state.power34=true
   // The montage cuts past manual approach. Supply the same final pose for
   // the pod and locking arms as a successful centred approach.
   if(id==='clamp34')Object.assign(b.ops.m,{dx:0,dy:0,range:4,vx:0,vy:0,speed:.46})
   waypoint++;near=id
   if(id==='plots33')begin(id,15.4)
   else if(id==='gear')begin(id,7)
   else if(id==='crack')begin(id,9.21)
   else if(id==='beam')begin(id,15.26)
   else key('KeyE')
   f.mark(id)
   return
  }
  const [X,Z,id,a,c]=walk41[waypoint]
  keys.clear()
  function face(ax,az,dy,fast=false){
   const aim=Math.atan2(x-ax,z-az)
   yaw=turn41(yaw,aim,dt,fast)
   pitch=turn41(pitch,Math.atan2(dy,Math.max(.24,Math.hypot(x-ax,z-az))),dt,fast)
   return Math.cos(aim-yaw)
  }
  if(combat){
   const run=b.raid.text()
   const dist=q=>Math.hypot(x-q[0],z-q[2])
   const cost=q=>dist(q)-((lock52&&Math.hypot(q[0]-lock52[0],q[2]-lock52[2])<.32)?3.1:0)+1.3*(1-Math.cos(Math.atan2(x-q[0],z-q[2])-yaw))
   const enemy=run.targets.filter(q=>q[5]&&q[1]<9.2&&(!state.clear33||clearShot41(x,z,q[0],q[2]))).sort((l,r)=>cost(l)-cost(r))[0]
   lock52=enemy
   const shoot=enemy&&dist(enemy)<17
   if(shoot){
    f.mark(state.clear33?'水循环大厅':'combat')
    const look=face(enemy[0],enemy[2],enemy[1]+(enemy[4]==='ram'?1.04:.64)-h-1.59,true)
    b.raid.fire(look>.9985,0)
    return
   }
   b.raid.fire(false,0)
  }
  f.mark('甲板 '+waypoint)
  const d=Math.hypot(x-X,z-Z)
  const next=walk41[waypoint+1]
  const round=!id&&next&&d<.44&&free(X+(next[0]-X)*.04,Z+(next[1]-Z)*.04)
  if(d>.085&&!round){
   let tx=X,tz=Z
   if(d<1.75){
    const dx=(id?a:next?.[0]??X)-X,dz=(id?c:next?.[1]??Z)-Z
    const lead=(id?1.1:.92)*S(1.75-d,0,1.62)/Math.max(.01,Math.hypot(dx,dz))
    tx+=dx*lead;tz+=dz*lead
   }
   face(tx,tz,-.13)
   const ang=Math.atan2(x-X,z-Z)-yaw
   const speed=(.49+.51*S(d,0,1.28))*(.68+.32*Math.cos(ang))
   stride52=[-Math.sin(ang)*speed,Math.cos(ang)*speed]
   return
  }
  if(id){
   if(face(a,c,id==='label'?-.87:id==='log'?-.41:-.13)<.997)return
   if(id==='defend'&&combat)return
   linger+=dt
   if(linger<.63)return
   const spec=id==='gear'||id==='beam'?'jog':id
   if(!['view35','plots33','scope33','pod','defend'].includes(id)&&near!==spec)return
   if(id!=='defend')selectDeck(['gear','view35','plots33','scope33'].includes(id)?'KeyR':id==='label'||id==='beam'?'KeyQ':'KeyE')
  }
  linger=0;waypoint++
 }

 function takeControl61(){
  stride52=lock52=null;linger=0
  keys.clear()
  trigger(false,0);trigger(false,2)
  if(act==='micro'&&!locked)auto=false
  hide=false
 }
 function retry41(){
  kit.boots.clear()
  if(dive){dive.start(true);return}
  keys.clear()
  if(rescuing){pod.retry();return}
  combat=false;b.raid.reset();checkpoint33()
  if(state.clear33)x=43.21
  fade=.54
 }
 return {takeControl61,complete:()=>finale&&ending.harbor.done,print60:()=>ending?.harbor.download(),
  visible60:()=>dive?dive.visible60():rescuing?pod.visible60():finale||!hide&&!map&&!gallery.active,
 prompts:()=>dive||rescuing?true:!hide&&!map&&!finale&&!gallery.active,visor:()=>dive||rescuing?true:!hide&&!map&&!act&&!finale&&!gallery.active,defeated:()=>dive?dive.defeated():rescuing?pod.defeated():combat&&b.raid.defeated(),
 area41:()=>dive?dive===pumpDeck?'D-02':'X-07':rescuing?'救生舱':state.clear33?'生命保障区':'冷链转运区',retry41,betweenCuts:()=>!act&&!finale&&!rescuing,follow,wheel,trigger,liftCommand,liftTarget,ready:upper=>upper==='pod'?!!pod:upper?!!b:!!a,needsDeck:k=>dive?null:rescuing?k==='KeyE'&&pod.needs()&&!a?false:null:finale?null:state.sealed34&&!act&&!map&&k==='KeyE'&&!pod?'pod':k==='KeyE'&&near==='lift'&&!act&&!map&&state.logged&&!(h>4?a:b)?h<4:null,click:()=>{if(!gallery.active&&!act&&!map&&near==='tank')key('KeyE')},inside:()=>!!gallery.active,closeView:gallery.leave,prepare,start,key,move,update,draw,pause,text:()=>dive?dive.text():rescuing?pod.text():finale?{act:'credits',u:ending.time,end36:true,voice:comms.key,harbor:ending.harbor.text()}:({...state,guide60:compass.text(),ops:b?.ops?.m,berth:['clamp34','fly34'].includes(act)?kit.bay61?.info():undefined,gear:load.gear,rev:load.rev,locked,offset,combat:combat?b.raid.text():null,selection,warn,angle:drive.angle,deg:Math.atan2(Math.sin(drive.angle),Math.cos(drive.angle))*180/pi,drive:drive.dir,gallery:gallery.active,door,xt:a?.status(),x,z,h,yaw,pitch,near,act,u,voice:comms.key,dc35:dc.voice,fade,map,heat,travel,coords:'x+ bow, z- port, h=0/8/14.86 m deck 03/04/05; lift 13,-1.25',targets})}
}



