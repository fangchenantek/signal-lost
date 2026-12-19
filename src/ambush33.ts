import {permits,repel} from './contact42'
import {pass,steer} from './course35'
import * as T from 'three'
import {copyRig,casualties,spatter} from './remains34'
import {V} from './art'
import {at} from './atelier'
import {createBug} from './actors'
import {pursue} from './movement'
import {impacts} from './impact'
const S=T.MathUtils.smoothstep,P=Math.PI,clamp=T.MathUtils.clamp
const flat={locate:()=>0,height:[8]}
export function ambush(cam,bay,kit,tone,loop=false){
 const pod=!!bay.pod,deep=bay.depth
 const nests=[[48.6,-16.8],[47.8,-20],[52,-28.6],[56,-18.2],[65,-26],[78.9,-8.5],[69,-13.7],[63.7,-18],[50,-26.1],[66.8,-28.8],[74.4,-7.8],[69,-22],[60,-27.7],[52,-19],[78.6,-9.8],[62,-19.4]]
 const {hand,pulse,thunder,syncGear,edge,parts,home,sound}=kit
 const g=at(bay.g,0,-8,8.7)
 const sparks=impacts(g),ray=new T.Raycaster()
 const deaths=casualties(g,sparks.burst,true)
 const templates=new Map()
 const vents=[1,3,5,6,7].map(i=>24.437+2.076*i)
 const set=deep?['fan','dart','base','carrier','ram','dart','fan','base','carrier','ram','fan','dart','base','fan','ram','carrier','dart','base','ram','fan','base','carrier','dart','ram']:['dart','base','ram','dart','base','dart','base','ram','dart','base','dart','ram','base','dart','base','dart']
 const pack=set.map((kind,i)=>{
  if(!templates.has(kind))templates.set(kind,createBug(new T.Group(),0,0,kind==='ram',kind))
  const b=copyRig(templates.get(kind),true)
  g.add(b.g)
  return Object.assign(b,{i})
 })
 let settled=0
 let time=-1,hp=100,num=0,alive=[],gun=1,cd=0,recoil=0,charge=24,rounds=12,held=false,aim=false,focus=0,hit=0,red=0,scan=0,reload=0,walk=0,sw=9,chain=0,draw=0,dead=false,death=0
 const me=new V(),eye=new V(),look=new V(),delta=new V()
 const cap=()=>gun===1?24:12
 const ammo=()=>gun===1?charge:rounds
 const loc=p=>p.clone().sub(me).add(home.position)
 function valid(x,z){
  return deep?deep.valid(x,z):pod?Math.abs(x)<=(z< -15.8?1.01:1.55)&&z>=-26.71&&z<=-11.36:loop?pass(x,z):x>=23.522&&x<=38.951&&z>=-10.84&&z<=-6.56
 }
 function detach(){
  if(hand.parent===cam)home.add(...parts)
  held=aim=false
 }
 function reset(){
  detach()
  time=-1;dead=false;g.visible=false;alive=[];num=0;hp=100
  charge=24;rounds=12;gun=1;sw=9
  cd=recoil=focus=hit=red=scan=reload=walk=chain=draw=death=0
  sparks.clear();deaths.reset();settled=0
  pack.forEach(b=>{b.g.visible=false;b.outline(false)})
  bay.flaps.forEach(f=>f.rotation.z=0)
 }
 reset()
 function start(){
  reset();num=deep?deep.count(kit.level()):(pod?[8,12,16]:loop?[8,12,16]:[7,11,16])[kit.level()];alive=pack.slice(0,num);time=0;g.visible=true
  alive.forEach((b,i)=>{
   Object.assign(b,{wind:0,cd:0,phase:0,flash:0,spitWind:0,pace:[.86,1,1.16][kit.level()],hp:({dart:3,base:5,ram:9,carrier:7,fan:5}[b.kind]+kit.level()-1),
    falls:[.84,1.87,2.72,4.91,5.46,6.22,7.34,9.79,10.47,11.21,12.08,14.22,14.87,15.35,16.05,16.99][i],slot:-1})
   b.g.rotation.set(0,-P/2,0);b.body.rotation.set(0,0,0)
   b.g.position.set(vents[1],13.2,-8.7)
   if(pod){
    b.falls=1.19+i*(num===16?1.31:num===12?1.72:2.26)+Math.cos(i*7)*.35
    b.g.position.set((i%3-1)*.85,8,-26.48)
    b.g.rotation.y=0
   }
   if(deep){
    const entry=deep.spawn(i,b.kind)
    b.g.position.set(entry.x,8,entry.z)
    b.falls=entry.t;b.slot=-1;b.alarm=false;b.hide52=entry.cling
    b.g.rotation.y=0;b.g.visible=false;b.bred=false;b.g.rotation.x=0
    b.pace*=deep.speed()
   }
   if(loop){
    const [x,z]=nests[i]
    b.g.position.set(x,8,z);b.g.visible=true;b.g.rotation.y=x>71?-P/2:0
    b.awake=false;b.falls=-1
   }
   b.sack.scale.setScalar(1);b.eyes.material.opacity=.75;b.eyes.material.color.setHex(0xff9811);b.eyes.scale.set(.71,.26,1);b.shell.position.set(0,0,0);b.shell.rotation.set(0,0,0)
   b.legs.forEach(({leg,shin,s,j},k)=>{b.legs[k].pin=null;leg.position.y=.68;leg.rotation.set(0,s*(j-1)*.68,0,'YXZ');shin.rotation.set(0,0,0)})
  })
  sound.alarm('evac');sound.draw(false)
 }
 function key(k){
  if(dead)return
  const n=['','Digit1','Digit2','Digit3'].indexOf(k)
  if(n>0||k==='KeyX'){
   gun=n>0?n:gun===2?1:2
   held=aim=false;draw=0;reload=gun!==2&&!ammo()?1:0;sw=9;recoil=focus=0;cd=.22;sound.draw(gun===2)
  }
  if(k==='KeyR'&&gun!==2&&!reload&&ammo()<cap())reload=1.26
  if(k==='KeyQ'&&scan<=0){scan=3.68;sound.scan()}
 }
 function hurt(b,dmg){
  const p=b.g.position.clone();p.y+=b.size*.79
  const at=p.clone().lerp(eye,Math.min(.51,b.size*.86/p.distanceTo(eye)))
  const leap=gun===2&&kit.boots.height>.2
  b.hp=Math.max(0,b.hp-dmg-(leap?2:0));kit.boots.strike(!b.hp,leap,b);b.flash=hit=.141
  sparks.burst(at,b.hp?18:57,true,!b.hp,8,gun===2?eye:null)
  if(b.hp){sound.crack(loc(at));return}
  sound.cry(loc(at),'fall',b.size>1);b.outline(false)
  deaths.kill(b,eye,at,gun,(p,dx,dz)=>{if(deep){if(valid(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz}return}if(pod){p.x=clamp(p.x+dx,-1.67,1.67);p.z=clamp(p.z+dz,-26.66,-11.51);return}if(loop){if(pass(p.x+dx,p.z))p.x+=dx;if(pass(p.x,p.z+dz))p.z+=dz;return}p.x=clamp(p.x+dx,23.7,38.22);p.z=clamp(p.z+dz,-10.49,-6.91)})
  b.g.visible=false;alive.splice(alive.indexOf(b),1)
 }
 function strike(){
  deep?.slash(eye,look)
  sound.slash(true)
  for(const b of [...alive]){
   const d=b.g.position.clone().sub(me)
   if(b.g.visible&&d.y<1.4&&d.length()<2.65+b.size*.43&&d.normalize().dot(look)>.16)hurt(b,chain===3?4:3)
  }
 }
 function fire(){
  if(cd>0||reload||dead)return
  if(gun===2){
   chain=sw<.91?1+chain%3:1
   sw=0;cd=chain===3?.736:.526;sound.slash(false);return
  }
  const solid=gun===3
  if(solid){rounds--;sound.tempest()}else{charge--;sound.pulse()}
  if(!ammo())reload=1.14
  cd=solid?.231:.121;recoil=1
  ray.set(eye,look);ray.camera=cam;ray.far=29
  const hitWall=ray.intersectObject(bay.f,true).find(h=>h.object.isMesh&&!h.object.material.transparent)
  let near=hitWall?.distance??25,best
  for(const b of alive){
   if(!b.g.visible)continue
   const d=b.g.position.clone().add(new V(0,b.size*(.79+b.shell.position.y),0)).sub(eye)
   const len=d.dot(look)
   if(len>0&&len<near+.04&&d.addScaledVector(look,-len).length()<b.size*.851+.118){near=len;best=b}
  }
  const target=eye.clone().addScaledVector(look,best?Math.max(.52,near-best.size*.62):near)
  const muzzle=new V(.216*(1-focus),-.194+.102*focus,-1.436).applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,0,-1),look)).add(eye)
  sparks.arc(muzzle,target,!!best,solid)
  if(bay.onShot?.(eye,look,solid))hit=.141
  else if(best)hurt(best,solid?4:2)
  else if(hitWall){sparks.scar(hitWall,solid);sparks.burst(target,9,false,false,8);sound.spark(loc(target))}
 }
 function step(dt,x,z,yaw,pitch,moving,keys){
  if(dead){death+=dt;return death>1.75?'retry':''}
  time+=dt;draw+=dt;cd-=dt;hit-=dt;red-=dt;sw+=dt;scan=Math.max(0,scan-dt)
  if(moving)walk+=dt*8.716
  me.set(x,8,z);eye.set(x,eyeHeight+kit.boots.offset,z)
  look.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
  recoil=Math.max(0,recoil-6.54*dt)
  if(reload){
   reload=Math.max(0,reload-dt)
   if(!reload){if(gun===1)charge=24;else rounds=12;tone(510,.123,922)}
  }
  kit.stress58.step(dt,deep?1.18:pod?.79:1)
  focus+=(((aim||keys.has('KeyZ'))&&gun!==2&&!reload?1:0)-focus)*(1-Math.exp(-dt*19))
  if(held)fire()
  if(sw>=.249&&sw-dt<.249)strike()
  settle(dt)
  for(const b of alive){
   const p=b.g.position,drop=time-b.falls
   if(!pod&&!loop&&!deep&&b.slot<0&&drop>=-.61){
    const order=[1,2,3,4,2,1,3,1,4,2,3,4,2,1,3,4]
    let k=order[b.i]
    if(Math.abs(x-vents[k])<5.17){
     const candidates=vents.map((_,j)=>j).filter(j=>Math.abs(x-vents[j])>=5.17)
     k=candidates[b.i%candidates.length]
    }
    b.slot=k
    p.set(vents[k]+.36*Math.sin(b.i*8),13.2,-8.7+.61*Math.sin(3.91*b.i))
    sound.crack(loc(p));tone(154,.53,47,.19,'triangle')
   }
   if(b.slot>=0){
    const f=bay.flaps[b.slot],t=drop+.61
    f.rotation.z=Math.min(f.rotation.z,-1.15*S(t,0,.54)+.13*Math.sin(t*15)*Math.exp(-2*Math.max(0,t-.42))*S(t,.42,.59))
   }
   b.outline(scan>0&&drop>0)
   if(deep){
    if(drop< -1.48)continue
    if(!b.alarm){b.alarm=true;sound.crack(loc(p));deep.warn(p)}
    if(drop<0)continue
    if(!b.g.visible&&Math.hypot(x-p.x,z-p.z)<5){
     p.x=x>0?-5.3:5.3;p.z=z< -5?3.65:-12.77
     b.falls=time+1.56;b.alarm=false;continue
    }
    b.g.visible=true
    const a=1-S(drop,0,1.2)
    p.y=8+a*(b.hide52?3.74:.71)
    b.g.rotation.x=b.hide52?a*1.43:0
    if(drop<1.2){repel(b,me,valid);continue}
    if(b.kind==='carrier'&&!b.bred&&drop>6){
     b.bred=true;deep.hatch(p)
     const child=alive.find(q=>q.falls>time+2&&q.kind==='dart')
     if(child){child.falls=time+1.56;child.g.position.copy(p);child.alarm=false}
    }
   }
   if(drop<0)continue
   b.g.visible=true
   if(!pod&&!deep&&drop<.684){
    p.y=12.826-4.826*(drop/.684)**2
    b.g.rotation.z=.65*Math.sin(P*drop/.684);repel(b,me,valid);continue
   }
   if(drop-dt<(pod?.01:.684)&&drop>=(pod?.01:.684)){sound.cry(loc(p),'alert',b.size>1);tone(89,.27,31,.163)}
   p.y=8;b.g.rotation.z=0;repel(b,me,valid)
   const v=delta.copy(me).sub(p),d=loop?steer(b,me,v,time):v.length(),prev=b.phase
   const px=p.x,pz=p.z
   if(loop&&!b.awake){
    if(b.hp>0&&!b.flash&&d>(b.i%3===1?16:12)&&!(x>65.4&&(z> -13||px<72))){
     b.body.rotation.x=.084*Math.sin(time*2+b.i);continue
    }
    b.awake=true;sound.cry(loc(p),'alert',b.size>1)
   }
   if(pursue(b,v,d,dt,alive.filter(o=>o.g.visible),a=>{
    if(deep){if(!valid(a.x,pz))a.x=px;if(!valid(a.x,a.z))a.z=pz}
    else if(pod){const w=a.z< -15.8?1.01:1.55;a.x=clamp(a.x,-w,w);a.z=clamp(a.z,-26.71,-11.36)}
    else if(loop){if(!pass(a.x,pz))a.x=px;if(!pass(a.x,a.z))a.z=pz}
    else {a.x=clamp(a.x,23.522,38.951);a.z=clamp(a.z,-10.84,-6.56)}
    repel(b,me,valid,px,pz)
   },tone,flat)){
    if(kit.boots.dodge(b))continue
    kit.boots.track(x,z,yaw,p,0,true)
    const amount=(deep?1.08:1)*(b.kind==='ram'?25:14)*[.69,1,1.25][kit.level()]
    hp=kit.immune()?100:Math.max(0,hp-Math.ceil(amount));red=.419;sound.cry(loc(p),'strike');tone(144,.26,36,.25)
    if(!hp){dead=true;held=false;return ''}
   }
   if(b.wind)kit.boots.track(x,z,yaw,p,b.wind,false,b.size<=1.04&&b.kind!=='carrier')
   if(Math.floor(prev/P)!==Math.floor(b.phase/P))sound.scuttle(loc(p),b.size>1)
  }
  return alive.length===0?'clear':''
 }
 function direct(dt,x,z,yaw,pitch,moving,keys,y=9.59){
  eyeHeight=y
  return step(dt,x,z,yaw,pitch,moving,keys)
 }
 let eyeHeight=9.59
 function render(enabled){
  if(!enabled){if(hand.parent===cam)detach();return}
  if(hand.parent!==cam)cam.add(...parts)
  hand.visible=gun===1;thunder.view.visible=gun===3
  const tilt=reload?Math.sin(P*Math.min(1,reload)):0
  hand.position.set(.256+.014*Math.sin(walk*.5),-.243+kit.boots.kick+.012*Math.sin(walk)-.055*tilt,-.872+.049*recoil)
  hand.rotation.set(.074+.087*recoil+.16*tilt,.138+.19*tilt,-.045+.61*tilt)
  cam.fov=70-focus*26
  if(focus>0){
   hand.rotation.set(hand.rotation.x*(1-focus),hand.rotation.y*(1-focus),hand.rotation.z*(1-focus))
   hand.position.lerp(new V(0,-.202,-.727+.012*recoil),focus)
  }
  cam.rotation.x+=.014*recoil
  cam.rotation.z=red>0?.034*Math.sin(time*63):0
  kit.stress58.apply(cam,(1-focus)*(red>0?.28:.74))
  edge(gun===2,time,Math.min(2,sw/.53),chain,walk,draw)
  syncGear(gun===3,ammo(),reload,0,recoil,focus)
  pulse.visible=gun===1&&recoil>.27;pulse.material.opacity=recoil*1.45
 }
 function settle(dt,after=false){
  if(after&&(settled+=dt)>6)return
  sparks.update(dt);deaths.update(dt,me)
 }
 function restore(list){
  if(!Array.isArray(list))return
  for(const row of list.slice(-16)){
   const b=templates.get(row.kind)
   if(!b)continue
   b.g.position.fromArray(row.from);b.g.rotation.y=row.yaw
   deaths.kill(b,eye,me,1,()=>{},row)
  }
 }
 // One instance per caste suffices. Do not advance the real combat, start
 // the evacuation alarm or change the player's health while staging the pass.
 function stageLoadout(){
  const sample=at(bay.g,0,0,-5.37)
  let n=0
  for(const b of templates.values()){
   sample.add(b.g);b.g.position.set(1.44*(n++-2),0,0)
  }
  for(let i=0;i<6;i++)spatter(sample,i-2.5,.02,1,i,.8,1,0)
  const was=g.visible
  g.visible=true
  return ()=>{
   g.visible=was
   for(const b of templates.values()){b.g.removeFromParent();b.g.position.set(0,0,0)}
   sample.removeFromParent()
  }
 }
 return {stageLoadout,permits:(x,z,ox,oz)=>permits(alive,x,z,8,ox,oz),defeated:()=>dead,direct,settle,restore,remains:deaths.save,g,start,reset,render,key,detach,step,fire:(v,k)=>{if(k===2)aim=v;else if(!k)held=v},
  text:()=>({active:time>=0&&alive.length>0,hp,gun,focus,ammo:ammo(),reload,dead,scan,elapsed:time,total:num,hit,red,targets:alive.map(b=>[...b.g.position.toArray(),b.hp,b.kind,b.g.visible])})}
}
