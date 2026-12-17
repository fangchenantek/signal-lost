import * as T from 'three'
import {emblem} from './brand'
import {V,box,orb,group,tube,glow,texture,batch,label} from './art'
import {casting} from './industry'
import {crown} from './brood'
import {polyp,reef} from './morphology'
const smooth=T.MathUtils.smoothstep
export const chapters={
 echo:['第十次心跳','01    /    医疗舱   ·   遥测回放',12.8,[[.15,'both'],[5.18,'echo'],[8.24,'trace']]],
 queen:['共振','02    /    反应堆   ·   核心解封',8.3,[[.65,'listen'],[5.34,'fight']]],
 fall:['坍缩','03    /    母体   ·   生命信号中止',8.4,[[3.84,'slain']]],
 beacon:['最右边的灯','04    /    救生舱   ·   九人在线',12.5,[[.14,'cold'],[3.36,'beacon'],[7.84,'lights']]]
}
function lamp(p,c,power,x,y,z){
 const light=new T.PointLight(c,power);light.position.set(x,y,z);p.add(light);return light
}
function specimen(){
 const room=new T.Scene(),rig=group(room)
 room.add(new T.HemisphereLight(0x99bbff,0x120f29,.64))
 room.background=new T.Color(0x010714)
 lamp(room,0x46cfff,10,1,1.8,-.6);lamp(room,0xff9955,4,-.4,1.5,1)
 const m=texture(1024,768,()=>{}),c=m.image.getContext('2d')
 m.generateMipmaps=false;m.minFilter=T.LinearFilter
 const board=group(room);board.position.set(-.97,.91,-.37);board.rotation.y=.21
 casting(board,0x2f4356,0,0,-.125,2.22,1.7,.24,.08)
 box(board,new T.MeshBasicMaterial({map:m}),0,0,.001,2,1.5,1,new T.PlaneGeometry)
 for(let i=0;i<33;i++){
  const x=(i-16)*.24
  box(rig,0x354557,x,1,-1.3,.19,5,.39)
  box(rig,i%5?'#1d4150':'#abedff',x,1,-1.08,.026,3,.025)
  if(i%5===0)glow(rig,0x87cfff,x,.8,-1,1.6,4,.34)
 }
 casting(rig,0x18202a,0,-.14,0,6,.29,3)
 const cup=group(room);cup.position.set(.83,0,.41)
 for(const [y,r,h,col] of [[.1,.73,.2,0x182842],[.21,.69,.025,'#91edff'],[.245,.69,.05,0x687782],[1.68,.7,.08,0x60788a],[1.62,.66,.02,'#ff924a'],[1.79,.72,.15,0x162635]]){
  tube(cup,col,0,y,0,r*2,h,r*2,new T.CylinderGeometry(.5,.5,1,96))
 }
 for(let i=0;i<84;i++){
  const a=i*Math.PI/42
  box(cup,i%7?0x526572:0xe4813b,.717*Math.sin(a),.11,.717*Math.cos(a),.032,.125,.062).rotation.y=a
 }
 const dish=group(cup);dish.position.y=.219;dish.rotation.x=-Math.PI/2;reef(dish,.58)
 const flower=polyp(dish,.91,2);flower.position.z=.38
 const heart=orb(dish,'#ffb361',0,0,.87,.29,.29,.31)
 for(let i=0;i<17;i++){
  const a=i*2.39996
  orb(dish,i%3?0x842315:0xca5328,.154*Math.cos(a),.154*Math.sin(a),.848+.039*Math.sin(i*6.7),.083,.081,.162).rotation.set(-.43*Math.sin(a),.43*Math.cos(a),0)
 }
 const fire=glow(dish,0xff5522,0,-.16,.89,1.4)
 const heat=lamp(dish,0xff3714,1,0,-.11,.94)
 tube(cup,new T.MeshPhongMaterial({color:0x408db0,specular:0xffffff,shininess:52,transparent:true,opacity:.16,depthWrite:false}),0,.93,0,1.298,1.38,1.298,new T.CylinderGeometry(.5,.5,1,96,1,true))
 batch(rig)
 const animateShot=(cam,t)=>{
  const wake=smooth(t,4.35,5.1),beat=Math.exp(-((t%.84-.18)**2)*110)
  c.fillStyle='#03131d';c.fillRect(0,0,1024,768)
  c.fillStyle='#d6ffff';c.font='bold 38px monospace';emblem(c,40,32,52);c.fillText('E9    /    CREW  TELEMETRY',108,74)
  c.fillStyle='#86ffe4';c.fillText('09',792,74)
  if(wake){c.fillStyle='#ff6835';c.fillText('+ 01',876,74)}
  for(let j=0;j<10;j++){
   const y=151+j*61,red=j===9
   c.fillStyle='#163340';c.fillRect(46,y,920,1)
   if(red&&!wake)continue
   c.fillStyle=c.strokeStyle=red?'#ff6e38':'#6dddd6';c.lineWidth=3;c.font='26px monospace'
   c.fillText(red?'??':'0'+(j+1),50,y+8)
   c.beginPath()
   for(let i=0;i<840*(red?wake:1);i++){
    const a=(i/180+t/.84+(red?0:j*.35))%1
    c.lineTo(128+i,y+3*Math.sin(a*13)-(red?33:23)*Math.exp(-((a-.4)**2)*470)*Math.cos((a-.4)*79))
   }
   c.stroke()
  }
  m.needsUpdate=true
  flower.rotation.z=t*.25;flower.scale.z=.69+.045*Math.sin(t*3)+wake*(.23+beat*.13)
  heart.scale.setScalar(.23+wake*(.12+beat*.095));fire.material.opacity=heat.intensity=.08+wake*(.48+beat*.62)
  const u=smooth(t,5.4,10.6)
  cam.position.set(.42-.074*t,1.23+.14*Math.sin(t*.36),2.69-.63*u)
  cam.lookAt(-.7+1.53*u,.88+.17*u,0)
  return 3.24-1.51*u
 }
 return {room,animate:animateShot}
}
function reactor(){
 const room=new T.Scene(),host=group(room),rig=group(room)
 const animate=crown(host),debris=group(room)
 const ember=lamp(room,0xff4922,0,56,4.45,16)
 const hub=group(room);hub.position.set(56,4.45,9)
 for(let i=0;i<9;i++)box(hub,i%2?0x446878:'#77ebff',0,0,-i*.16,1,1,1,new T.TorusGeometry(.34+i*.38,i%2?.22:.039,12,80))
 orb(hub,'#d9ffff',0,0,0,.74,.74,.74)
 glow(hub,0x2acbff,0,0,.53,7,7)
 const shock=box(room,'#b2ffff',56,4.45,14.9,1,1,1,new T.TorusGeometry(1,.013,6,128))
 shock.material=new T.MeshBasicMaterial({color:0xbaffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const flash=glow(room,0x58e7ff,56,4.45,15.06,1)
 const chip=new T.DodecahedronGeometry(1,0)
 for(let i=0;i<237;i++)box(debris,i%7===0?'#98ffff':i%4?0x772a25:'#ff873a',0,0,0,1,1,1,chip)
 batch(hub)
 rig.position.set(56,4.45,11)
 room.add(new T.HemisphereLight(0x92cfff,0x62243b,.87))
 lamp(rig,0x52caff,196,-4,4,2);lamp(rig,0xff562d,153,3,-2,2);lamp(rig,0xffd5bb,37,1,3,6)
 for(let i=0;i<8;i++)box(rig,i%3?0x24374b:'#bf5738',0,0,-i*.64,1,1,1,new T.TorusGeometry(4.2+i*.21,i%3?.26:.061,12,96))
 for(let j=0;j<64;j++){
  let a=j*Math.PI/32
  box(rig,j%4?0x425062:'#70d6fb',4.09*Math.cos(a),4.09*Math.sin(a),-.66,j%4?.51:.33,.12,1.92).rotation.z=a
 }
 batch(rig)
 const animateShot=(cam,t,closed=false,fall=false)=>{
  const curl=smooth(t,.52,2.38),drop=smooth(t,2.36,5.21)
  debris.visible=hub.visible=flash.visible=shock.visible=fall
  host.position.z=fall?-drop*3:0;ember.intensity=fall?160*Math.exp(-((t-1.1)**2)*12):0
  if(fall){
   animate({x:56,y:2.85,z:22},t,{open:true,fade:1-drop,aperture:1-.38*curl,collapse:curl,flash:t<.38?1:0})
   const dolly=smooth(t,1.65,6.74)
   const wave=smooth(t,2.5,3.72)
   shock.scale.setScalar(.02+wave*7.2);shock.material.opacity=t>2.5?(1-wave)*.78:0
   flash.scale.set(3+9*wave,2+3*wave,1)
   flash.material.opacity=1.34*Math.exp(-((t-2.55)**2)*28)+.75*Math.exp(-((t-1.55)**2)*16)
   cam.position.set(55.5+3*dolly,4.4+dolly*1.9,18.62+6.63*dolly)
   cam.lookAt(56,4.45+.22*Math.sin(dolly*Math.PI),13-drop*4)
   cam.rotateZ(.14*Math.sin(t*.86))
   hub.rotation.z=t*.43
   debris.children.forEach((o,i)=>{
    const u=Math.max(0,t-.95-(i%19)*.093),swirl=smooth(t,2.53,5.42+i%9*.184)
    const a=i*2.4+u*.17+swirl*5.9,d=(.18+.78*(i%23)/23+(1-Math.exp(-u*1.72))*(1.1+i%8*.418))*(1-swirl)
    o.position.set(56+Math.cos(a)*d,4.45+Math.sin(a)*d,14.67+Math.sin(i*17)*Math.min(u,1.6)*1.33*(1-swirl)-swirl*5.59)
    o.rotation.set(u*4,a+u*2,i)
    const size=(.026+.122*Math.sin(i)**8)*Math.min(1,u*5)*(1-swirl)
    o.scale.set(size*.73,size*1.67,size*.51)
   })
   return cam.position.distanceTo(new V(56,4.45,14.8-drop*5.8))
  }
  const u=closed?0:smooth(t,.66,2.89),v=smooth(t,2,8.3)
  animate({x:56,y:2.85,z:22},t,{open:u>.32,aperture:u,fade:1,flash:0})
  if(closed){
   cam.position.set(60.1-t*.42,3.15+.44*t,24-t*.55)
   cam.lookAt(56,4.45,13);cam.rotateZ(.16-.07*t)
   return cam.position.distanceTo(new V(56,4.45,14))
  }
  cam.position.set(52.55+4.19*smooth(t,0,6),3.23+v*1.62,23.2-4.95*v)
  cam.lookAt(56,4.45,13.77)
  return cam.position.distanceTo(new V(56,4.45,14.85))
 }
 return {room,animate:animateShot}
}
export function story(){
 const cam=new T.PerspectiveCamera(40,1,.025,230)
 let lab,core
 return (clip,movie,display,quality,scene,world,time,q,elapsed)=>{
  const {id,t}=clip,[title,note,d]=chapters[id]??[]
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  if(id==='intro'){
   core??=reactor()
   const focus=core.animate(cam,t,true)
   display(core.room,cam,0,0,0,quality,focus,.062)
   return
  }
  movie.frame(title,note,smooth(t,.23,.93)*(1-smooth(t,3.2,4.3)),1-smooth(Math.min(t,d-t),0,.49),t/d)
  if(id==='beacon'){
   const v=smooth(t,3.5,10),z=11+4.56*v
   cam.position.set(103.8+9.41*v,5.4-1.52*v,7.5+8.7*v)
   cam.lookAt(115.6,3.7,z)
   world.update(cam.position,time+t,q,elapsed,0,quality)
   const pulse=[9.75,10.63].some(s=>t>=s&&t<s+.39)
   world.capsule.userData.signals.forEach((o,i)=>{
    o.visible=i===8?(pulse||t>11.35):t>3.7+.39*i
    o.scale.setScalar(i===8&&pulse?2:1)
   })
   display(scene,cam,0,0,0,quality,cam.position.distanceTo(new V(115.6,3.7,z)),.06)
   return
  }
  const shot=id==='echo'?(lab??=specimen()):(core??=reactor())
  const focus=shot.animate(cam,t,false,id==='fall')
  display(shot.room,cam,0,0,0,quality,focus,id==='echo'?.072:.107)
 }
}
