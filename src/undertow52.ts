import * as T from 'three'
import {V,glow,box} from './art'
import {at,lighting} from './atelier'
import {ambush} from './ambush33'
import {bearing60} from './wayfinding60'
import {echoInstrument,echoTiming,isolationTrace} from './echo60'
import {panel56,operator56,key56} from './panel56'
import {deckLight56} from './deckLight56'
import {sump} from './sump52'
import {vent60} from './ductShutter60'
import {film41,turn41} from './screen41'
import {treatment55} from './treatment55'
import {cutAt} from './nova37'
import messages from './messages52.json'

const S=T.MathUtils.smoothstep,clamp=T.MathUtils.clamp,en=document.documentElement.lang==='en'
export const msg=(id)=>messages[id]?.[en?1:0]??id
const pad=n=>String(n).padStart(2,'0')
export function undertow(renderer,keys,kit,tone,comms,final,done,record=(s:string,duct?:number)=>{}){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.035,95)
 lighting(scene);scene.background=new T.Color(0x101d27);scene.fog=new T.FogExp2(0x0b1929,.029)
 scene.children.filter(o=>o.isHemisphereLight).forEach(o=>{o.color.setHex(0xd4e9ff);o.groundColor.setHex(0x566980);o.intensity=.49})
 scene.add(cam);cam.rotation.order='YXZ'
 const process55=final?treatment55():null
 const room=sump(scene,final),core=room.core
 const root=at(scene,0,8,-8.7),fx=at(scene,0,0,0)
 const wakes=Array.from({length:9},()=>glow(fx,0xff5b12,0,8,0,1.9,.51,.8))
 const warnings=[]
 const panel=document.createElement('div');panel.className='deep52';panel.hidden=true
 document.body.append(panel)
 const bearing=bearing60(panel,tone)
 const guidedLeg=()=>['pump','return','branch','purge'].includes(phase)
 const reticle=document.createElement('div'),label=document.createElement('div'),goal=document.createElement('div'),status=document.createElement('div'),note=document.createElement('div')
 for(const [i,o] of [label,goal,status,note,reticle].entries()){o.className='d'+i;panel.append(o)}
 const board=final?panel56(scene,0,9.44,5.24,Math.PI,'X-07   /   BIOSEC'):panel56(scene,1.54,9.44,-9,-Math.PI/2,'D-02   /   AUX')
 const valves=room.ducts.map(d=>{
  const sign=Math.sign(d.x),s=panel56(scene,sign*(d.z>0?5.233:5.6),9.37,d.z+(d.z>0?-1.379:1.46),-sign*Math.PI/2,'AHU  /  ISO',.69)
  box(s.root,0x233548,0,-1.69,-.13,.71,.602,.356)
  box(s.root,0x465260,0,-1.95,-.069,.89,.1,.574)
  return s
 })
 const op=operator56(cam)
 let phase='lift',wave=0,t=0,u=0,x=0,z=4.18,yaw=0,pitch=-.07,walk=0,flash=0,bark=0,selected=-1,active=-1,aimed=-1,seal=0,cleansed=0,autotime=0,lock=null
 let duct=0,trace=0,linked=false,hidden60=false
 const scope60=echoInstrument(tone)
 const next=()=>phase==='branch'?room.ducts[duct]:null
 const valid=(a,b)=>Math.abs(a)<5.44&&b>(final?-13.86:-24.7)&&b<5.24&&(b<4.84||!final||Math.abs(a)>1.02)&&(final||Math.abs(a-1.54)>.53||Math.abs(b+9)>1.07)
 // Keep the camera inside the service aisle, clear of shut doors and panels.
 const suitClear=(a,b)=>valid(a,b)&&(!final||Math.abs(a)<4.87)
 function warn(v){warnings.push([v.x,v.z,t]);if(warnings.length>9)warnings.shift()}
 function slit(eye,look,blade=false){
  if(phase!=='sever')return false
  const i=active,h=core.hooks[i]
  if(!h||!h.hp)return false
  const v=new V(h.x,h.y,h.z).sub(eye),len=v.dot(look)
  if(len<0||blade&&len>3.58||v.addScaledVector(look,-len).length()>(blade?1.04:.69))return false
  h.hp=Math.max(0,h.hp-(blade?6:rifle.text().gun===3?3:2));flash=.19;tone(h.hp?620:134,.27,47,.095,'triangle')
  if(!h.hp){kit.sound.cry(null,'fall',true);active=-1}
  return true
 }
 const depth={valid,warn,count:d=>(final?(wave?[7,10,14]:[12,17,21]):[10,14,18])[d]+wave,
  speed:()=>final?1.16:1.03,
  spawn(i,kind){
   const fan=kind==='fan',s=i%2?1:-1
   const side=fan||i%4===0
   const x=s*(side?5.24:1+3*Math.abs(Math.sin(i*167.71)))
   return {x,z:final&&wave?4.82-(i%3)*.63:final?-12.76+(i%3)*1.11:wave?-22.4+(i%4)*1.39:-12.57-(i%4)*2.92,
    t:1.48+i*(final?1.06:wave?1.27:1.4)+3*Math.floor(i/5),cling:fan}
  },
  hatch(v){warn(v);bark=2.61;tone(277,.71,49,.11)},
  slash:(eye,look)=>slit(eye,look,true)}
 const rifle=ambush(cam,{pod:false,depth,f:new T.Group(),g:root,flaps:[],onShot:slit},kit,tone)
 const lights=deckLight56(scene,cam,kit.parts,10)
 const target=(a,b,c)=>[Math.atan2(x-a,z-c),Math.atan2(b-9.59,Math.hypot(x-a,z-c))]
 const subtitle=document.createElement('div');subtitle.className='d5';panel.append(subtitle)
 // A scene jump must resolve its own dialogue, including the branch and wave.
 const cues={
  echo:[[.28,'wave1'],[5,'wave2'],[9,'wave3'],[14,'wave4']],
  sever:[[.2,'weak']],seal:[[.84,'lock'],[4.76,'other']],
  sterile:[[.14,'burn'],[4.23,'slag'],[8.65,'two'],[12.88,'yes']],
  eject:[[3.07,'clear'],[9.5,'shot'],[18.28,'gone']],
  verify:[[.65,'again'],[6.51,'check'],[11.95,'count'],[16.76,'wait'],[21.02,'home']]
 }
 let lines=[]
 function change(id){
  bearing.reset();kit.boots.clear();kit.pilot.enter(id)
  if(final){
   const saveAt={echo:'echo',sever:'sever55',seal:'seal55',branch:'branch55',purge:'branch55',sterile:'sterile',verify:'check55'}
   if(id==='echo')scope60.reset()
   const cp=id==='raid'?(wave?'counter':'lift55'):saveAt[id]
   if(cp)record(cp,cp==='branch55'?duct:undefined)
  }
  lines=cues[id]||[]
  if(id==='raid')lines=[[.26,'line'+((final?2:0)+wave)]]
  if(id==='lift')lines=[[.18,final?'back':'down']]
  if(id==='branch'&&!duct)lines=[[.37,'duct']]
  if(id==='valve')lines=[[.14,['med','fusion','water'][duct]]]
  if(id==='command'&&final)lines=[[.11,'ready']]
  panel.classList.toggle('board60',id==='echo'||id==='valve'||id==='verify'||id==='command')
  u=0;phase=id;keys.clear();rifle.fire(false,0);rifle.fire(false,2);autotime=0;lock=null
  tone(341,.13,715,.049,'triangle')
  if(id==='raid'){rifle.start();kit.sound.alarm('evac')}
  if(id==='seal'){kit.sound.hoist(null);kit.sound.door(null)}
 }
 function start(retry=false,entry='',completed=0){
  if(!retry)wave=['counter','branch55','sterile','eject','check55'].includes(entry)?1:0
  t=walk=yaw=flash=bark=seal=cleansed=0;x=0;z=wave?-7.71:4.11;pitch=-.052
  if(final&&wave){seal=1;z=-10.8;yaw=Math.PI}
  warnings.length=0;active=-1;duct=trace=0;linked=false
  core?.hooks.forEach(h=>h.hp=6)
  hidden60=false;panel.hidden=false;rifle.reset()
  if(entry==='sever55'||entry==='seal55')z=-9
  if(wave||entry==='seal55')core?.hooks.forEach(h=>h.hp=0)
  if(['sterile','eject','check55'].includes(entry)){duct=3;cleansed=1}
  if(entry==='branch55'&&completed>0){
   duct=completed
   const last=room.ducts[duct-1],dest=room.ducts[duct]||{x:0,z:4}
   x=last.x;z=last.z;yaw=Math.atan2(x-dest.x,z-dest.z)
  }
  change(({lift55:'lift',sever55:'sever',seal55:'seal',counter:'raid',branch55:duct===3?'purge':'branch',check55:'verify'})[entry]||entry||(retry?'raid':final?'echo':'lift'))
 }
 function pause(){panel.hidden=true;keys.clear();rifle.detach()}
 function stop(){comms.clear();pause()}
 function finish(){stop();done()}
 function move(dx,dy){
  if(!live())return
  const r=.0021*kit.sensitivity()
  yaw-=dx*r;pitch=clamp(pitch-dy*r,-1.37,1.37)
 }
 function live(){return ['raid','pump','return','sever','branch','purge'].includes(phase)}
 function trigger(v,b){if(v&&!b&&phase==='echo')scope60.compare(u);if(live())rifle.fire(v,b);return true}
 function key(code){
  if(code==='KeyH'){hidden60=!hidden60;return}
  if(phase==='echo'&&['KeyE','KeyQ','Enter'].includes(code)){scope60.compare(u);return}
  if(!live()||rifle.defeated())return
  if(code==='Space'){kit.boots.jump(8);return}
  if(code==='KeyV'&&guidedLeg()&&!film41.mode){bearing.toggle();return}
  const d=next()
  if(d&&Math.hypot(x-d.x,z-d.z)<1.81){
   if((code==='KeyQ'||code==='KeyE')&&!trace){
    linked=code==='KeyE';trace=.001;tone(533,.85,1120,.046);rifle.key('KeyQ');return
   }
   if(code==='KeyE'&&trace>0&&trace<1.28)linked=true
   if(code==='KeyE'&&trace>=1.28){
    change('valve')
    return
   }
  }
  if(code==='KeyE'){
   if(phase==='pump'&&Math.hypot(x,z+9)<2.7)change('command')
   else if(phase==='return'&&z< -21.7&&Math.abs(x)<2.63)change('rise')
   else if(phase==='purge'&&z>2.1&&Math.abs(x)<2.63)change('command')
   return
  }
  rifle.key(code);keys.add(code)
 }
 function follow(dt){
  const id=phase==='raid'?'raid'+wave:phase==='branch'?'branch'+duct:phase
  film41.mark((final?'echo52/':'sump52/')+id)
  keys.clear()
  if(!live())return
  const a=rifle.text()
  const dist=o=>Math.hypot(o[0]-x,o[2]-z)
  const cost=o=>dist(o)+1.14*(1-Math.cos(yaw-target(...o)[0]))-(lock&&Math.hypot(o[0]-lock[0],o[2]-lock[2])<.4?3.4:0)
  const q=a.targets.filter(o=>o[5]&&o[1]<9).sort((a,b)=>cost(a)-cost(b))[0]
  lock=q
  const h=active>=0?core?.hooks[active]:null
  const d=next()
  let dest=d?d.z:phase==='pump'?-9:phase==='return'?-23.72:phase==='purge'?4.13:final?(wave?.84:-9.4):wave?-17.01:-5.24
  const [y0,p0]=d?target(d.x*1.37,9.45,d.z):q?target(q[0],q[1]+(q[4]==='ram'?1.11:.62),q[2]):h?target(h.x,h.y,h.z):target(0,9.44,phase==='purge'||final&&wave?6:-23.89)
  yaw=turn41(yaw,y0,dt,!!q);pitch=turn41(pitch,p0,dt,!!q)
  const close=Math.cos(yaw-y0)*Math.cos(pitch-p0)>.9987
  const weapon=q?(dist(q)<2.39?2:q[4]==='ram'?3:1):1
  if(a.gun!==weapon&&autotime<=0){rifle.key('Digit'+weapon);autotime=1.51}
  trigger(!!(q||h)&&close,0)
  trigger(!!q&&dist(q)>10&&a.gun===3,2)
  if(q&&a.reload&&dist(q)<4.2)keys.add('KeyS')
  if(q&&q[4]==='ram'&&dist(q)<4.3&&Math.abs(x)<3.24)keys.add(x>.01?'KeyA':'KeyD')
  if(!q&&!h){
   const dx=(d?.x||0)-x,dz=dest-z
   if(Math.hypot(dx,dz)>.51){
    const rel=Math.atan2(-dx,-dz)-yaw
    if(Math.abs(Math.sin(rel))>.39)keys.add(Math.sin(rel)>0?'KeyA':'KeyD')
    if(Math.abs(Math.cos(rel))>.39)keys.add(Math.cos(rel)>0?'KeyW':'KeyS')
   }else if(u>.91)key(d&&!trace?'KeyQ':'KeyE')
  }
 }
 function update(dt){
  t+=dt;u+=dt;autotime-=dt;flash-=dt;bark-=dt
  comms.tick(dt)
  for(const [at,id] of lines)if(u-dt<at&&u>=at)comms.play('v58'+id)
  document.getElementById('sub').hidden=true
  if(trace>0)trace+=dt
  if(linked&&trace>=1.28&&phase==='branch'){
   const d=next()
   if(Math.hypot(x-d.x,z-d.z)<1.81)change('valve')
   linked=false
  }
  if(phase==='command'||phase==='valve'){
   for(const at of [1.11,2.16,3.21])if(u>=at&&u-dt<at)tone(485+at*110,.137,873,.06)
   if(phase==='valve'){
    if(u>=vent60.cut&&u-dt<vent60.cut)kit.sound.door(null)
    if(u>=vent60.impact&&u-dt<vent60.impact){tone(117,.25,34,.129);tone(490,.072,113,.076,'triangle')}
    if(u>=vent60.latched&&u-dt<vent60.latched)tone(637,.156,1058,.036,'triangle')
   }
   if(u>(phase==='valve'?vent60.back:3.94)){
    if(phase==='valve'){
     trace=0;linked=false;duct++
     change(duct===3?'purge':'branch')
    }else if(final)change('sterile')
    else {wave++;change('raid');kit.sound.hoist(null)}
   }
  }else if(phase==='echo'){
   scope60.tick(u,dt,!!film41.mode)
   if(u>echoTiming.exit)change('lift')
  }else if(phase==='lift'){
   if(u<dt*1.5)kit.sound.hoist(null)
   if(u>(final?9.2:5.6))change('raid')
  }else if(phase==='rise'){if(u>4.5)finish()}
  else if(phase==='seal'){
   seal=S(u,0,10)
   if(u>=7.01&&u-dt<7.01)tone(98,2.6,39,.297)
   if(u>11.7){wave=1;x=0;z=-10.8;pitch=-.057;yaw=Math.PI;change('raid')}
  }else if(phase==='sterile'){
   if(u<4.1&&u%.41<dt)tone(1253,.18,362,.064)
   if(u>=4.1&&u-dt<4.1)tone(64,3.2,488,.14,'triangle')
   for(const stamp of [8.42,11.79,12.41,13.49,14.05])if(u>=stamp&&u-dt<stamp){tone(154,.62,32,.28);kit.sound.door(null)}
   if(u>15.61)change('eject')
  }else if(phase==='eject'){
   kit.shotSound55(u,dt)
   if(u>cutAt)change('verify')
  }else if(phase==='verify'){
   cleansed=S(u,1,9)
   if(u%1<dt&&u<12)tone(482,.122,765,.038)
   if(u>27.2)finish()
  }else if(live()){
   if(phase==='sever'&&kit.pilot.active){
    const h=core.hooks[active]
    if(rifle.text().gun!==1)rifle.key('Digit1')
    if(h){
     const [a,b]=target(h.x,h.y,h.z)
     yaw=turn41(yaw,a,dt,true);pitch=turn41(pitch,b,dt,true)
     rifle.fire(Math.cos(yaw-a)*Math.cos(pitch-b)>.99955,0)
    }else rifle.fire(false,0)
   }
   const read=k=>Number(keys.has(k)),f=read('KeyW')-read('KeyS'),r=read('KeyD')-read('KeyA')
   const v=(keys.has('ShiftLeft')?4.4:2.84)*dt/Math.max(1,Math.hypot(f,r))
   const a=x+v*(r*Math.cos(yaw)-f*Math.sin(yaw)),b=z-v*(f*Math.cos(yaw)+r*Math.sin(yaw))
   if(suitClear(a,z)&&rifle.permits(a,z,x,z))x=a
   if(suitClear(x,b)&&rifle.permits(x,b,x,z))z=b
   kit.boots.tick(dt,8)
   if((f||r)&&kit.boots.grounded){walk+=dt*7;if(walk%3.14<dt*7)tone(93,.096,38,.038)}
   const result=rifle.step(dt,x,z,yaw,pitch,!!(f||r),keys)
   if(phase==='raid'&&result==='clear')change(final?(wave?'branch':'sever'):wave?'return':'pump')
   if(phase==='sever'){
    const hs=core.hooks
    if(hs.every(h=>!h.hp)){active=-1;change('seal');return}
    const angle=Math.sin(t*1.17)
    active=hs.findIndex((h,i)=>h.hp>0&&Math.abs(i-1-angle)<.49)
   }
  }
 }
 function display(c){
  const verify=phase==='verify'
  function text(s,x,y,size,color='#cfeeff'){
   c.fillStyle=color;c.font='600 '+size+'px Consolas, Microsoft YaHei, sans-serif';c.fillText(s,x,y,1000-x)
  }
  c.strokeStyle='#76c5dd66';c.lineWidth=2;c.strokeRect(8,8,1064,524)
  if(!verify){
   scope60.paint(c,u,!!film41.mode,msg)
  }else{
   text('E9  /  NEW EARTH   •   CLEARANCE   D+'+pad(u<15?1:u<19?7:21),43,62,23,'#78cdda')
   for(let i=0;i<10;i++){
    const ok=u>6+i*.52
    c.fillStyle=ok?'#72ffdf':'#254552'
    c.beginPath();c.arc(652+39*i,54,ok?7.2+2.8*Math.sin((u-i*.073)*5.6):5,0,6.29);c.fill()
   }
   for(let i=0;i<5;i++){
    const y=133+i*59
    text(msg('test'+i),61,y,25)
    text(u>12+i*1.62?'✓   PASS':'…   SCANNING',778,y,22,u>12+i*1.62?'#48efc9':'#f2a652')
   }
   text(msg(u<19?'hold':'home'),55,476,24,u<19?'#ffaf6a':'#68ffdf')
   for(let j=0;j<3;j++)key56(c,591+148*j,421,134,73,'D+'+[1,7,21][j],Math.abs(u-[10.8,15,19][j])<.5,u>=[10.8,15,19][j])
  }
 }
 function monitor(){
  if(phase==='verify'&&u>6||phase==='echo'){
   const review=phase==='verify'
   const i=u<12.9?0:u<17?1:2
   board.paint(t,display)
   op(board.viewAt(cam,review?u-6:u,review?658+148*i:916,review?457:296,review?u-[10.8,15,19][i]:scope60.tap<0?-2:u-scope60.tap-.11))
  }else if(phase==='valve'&&u>=vent60.cut){
   op()
   const d=room.ducts[duct],s=Math.sign(d.x)
   const f=S(u,vent60.cut,vent60.back)
   cam.position.set(s*(2.897+.188*f),9.284+.34*f,d.z+s*(.736-.48*f))
   cam.lookAt(s*5.34,9.545,d.z);cam.fov=54-3*f;cam.updateProjectionMatrix()
  }else if(phase==='command'||phase==='valve'){
   const vent=phase==='valve',screen=vent?valves[duct]:board
   const n=Math.min(2,Math.max(0,Math.round((u-1.11)/1.05)))
   const task=vent?'ISO':final?'BIO':'AUX'
   screen.paint(t,c=>{
    c.font='600 32px Consolas, Microsoft YaHei'
    c.fillStyle='#79dfef';c.fillText('E9    /    '+task+'     •     '+msg(vent?'duct'+duct:final?'purgeE':'pumpE'),55,66,vent?349:962)
    if(vent)isolationTrace(c,u,duct)
    for(let i=0;i<3;i++){
     const a=1.11+i*1.05,ok=u>=a,y=106+131*i
     c.fillStyle=ok?'#69f9cd':'#c0d7eb';c.font='bold 29px Microsoft YaHei, Arial'
     c.fillText(pad(i+1)+'    '+msg(task+i),56,y+48,641)
     c.fillStyle='#15344a';c.fillRect(55,y+79,614,5)
     c.fillStyle='#52ceef';c.fillRect(55,y+79,614*S(u,a-.5,a),5)
     key56(c,736,y,278,88,ok?'✓    OK':i===n?msg('touch56'):'—',i===n&&!ok,ok)
    }
   })
   op(screen.viewAt(cam,u,875,150+131*n,u-1.11-1.05*n))
  }else op()
 }
 function draw(){
  subtitle.textContent=comms.key&&phase!=='echo'?document.getElementById('speaker').textContent+'　 '+document.getElementById('words').textContent:''
  if(phase==='sterile'||phase==='eject'){
   const inside=phase==='sterile'
   panel.hidden=hidden60;panel.style.boxShadow=''
   status.textContent=note.textContent=reticle.textContent=''
   label.textContent='E9   /   X–07     •     '+(inside?'C07':'L–01')
   goal.textContent=msg(inside?u<4.1?'pulse55':u<8.25?'glass55':'box55':u<6.82?'out55':u<16.26?'laser55':'zero55')
   if(inside)process55(renderer,u)
   else kit.disposal55(renderer,u)
   return
  }
  panel.hidden=hidden60||rifle.defeated()
  const stats=rifle.text(),open=live()
  const h=active>=0?core?.hooks[active]:null
  cam.position.set(x,9.59+kit.boots.offset+.013*Math.sin(walk),z);cam.rotation.set(pitch,yaw,0);cam.fov=69
  if(phase==='lift'||phase==='rise'){
   cam.position.y=9.59+3.9*(phase==='rise'?S(u,0,4.5):1-S(u,0,5.6));cam.rotation.x=-.21
   if(final){
    if(u<3.6){
     // Frame the scanner and the original window beyond the new growth.
     const k=S(u,0,3.6)
     cam.position.set(-1.614+1.412*k,11.44+.44*k,-12.464-.571*k)
     cam.lookAt(0,11.25+.271*k,-19.84);cam.fov=52
    }else{
     const k=S(u,5.93,9.2)
     cam.position.set(-2.82*(1-k),9.59,4.11*k-1.43*(1-k))
     cam.rotation.set(-.052*k,1.391*(1-k),0)
    }
   }
  }else if(phase==='seal'||phase==='verify'){
   const v=phase==='seal'?u:11.7+u
   cam.position.set(2.733*Math.sin(v*.32),11.53+.94*Math.sin(v*.4),-11.747)
   cam.lookAt(0,10.99,-19.84);cam.fov=53
   if(phase==='seal'&&u>9.4){
    const k=S(u,9.4,11.7)
    cam.position.lerp(new V(0,9.59,-10.8),k)
    cam.rotation.set(T.MathUtils.lerp(cam.rotation.x,-.057,k),T.MathUtils.lerp(cam.rotation.y,Math.PI,k),0)
    cam.fov+=13*k
   }
  }
  rifle.render(open)
  room.show(t,active,seal,phase==='return',cleansed,phase==='lift'?0:phase==='raid'&&!wave?S(u,3,8):1)
  room.ducts.forEach((d,i)=>d.update(t,next()===d,i<duct,i===duct&&trace>0,i===duct&&phase==='valve'?u:-1))
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  wakes.forEach((o,i)=>{
   const w=warnings[i];o.visible=!!w&&t-w[2]<1.46
   if(o.visible){o.position.set(w[0],8.36,w[1]);o.material.opacity=.56+.42*Math.sin(17*t)}
  })
  monitor()
  lights.update()
  if(open)kit.scope(renderer,scene,cam)
  renderer.render(scene,cam)
  label.textContent=final?'E9    /    X–07'+(phase==='echo'&&!scope60.aligned?'':phase==='verify'||duct===3||phase==='valve'&&duct===2&&u>=3.21?'     •     10 / 10':'     +184 ms'):'E9    /    D–02     '+pad(wave+1)+'  /  02'
  const exit=phase==='return'?Math.hypot(x,z+24):phase==='pump'?Math.hypot(x,z+9):Math.hypot(x,z-4)
  goal.textContent=msg(phase==='lift'&&final?(u<3.6?'sameIce':'returnLab'):phase==='raid'&&final?(wave?'retake':'protect'):phase)+(phase==='raid'?'    '+pad(stats.targets.length):phase==='sever'?'    '+core.hooks.map(h=>h.hp?'◆':'◇').join('  '):'')
  status.textContent=open?'HP   '+stats.hp+'      /      '+['','01   ARC','02   BLADE','03   T–03'][stats.gun]+'     '+(stats.reload?'…':stats.gun===2?'∞':stats.ammo):''
  note.textContent=bark>0?msg('hatch'):phase==='sever'?'':['return','pump','purge'].includes(phase)?'E    /    '+msg(phase+'E')+'    '+Math.round(exit)+' m':phase==='verify'&&u<9?msg('ash'):''
  reticle.textContent=open?flash>0||stats.hit>0?'×':'＋':''
  panel.style.boxShadow=stats.red>0&&open?'inset 0 0 14vh #f33a2caa':''
  if(phase==='command'||phase==='valve')goal.textContent=''
  if(phase==='verify'&&u>=19)goal.textContent=msg('home')
  if(open&&['return','pump','purge','sever','branch'].includes(phase)){
   const d=next()
   if(d){
    const meters=Math.hypot(x-d.x,z-d.z)
    goal.textContent=msg('branch')+'    '+(duct+1)+' / 3   ·   '+msg('duct'+duct)
    note.textContent=meters>=1.81?msg('track')+'   '+Math.round(meters)+' m':trace>=1.28?msg('flush'):trace>0?msg('sense'):'E   一键比对并切断    /    Q   仅扫描'
   }
   const dx=d?d.x:h?h.x:0,dz=d?d.z:h?h.z:phase==='return'?-24:phase==='pump'?-9:4
   if(guidedLeg()&&!hidden60&&!film41.mode&&!rifle.defeated()){
    const reach=d?Math.hypot(x-d.x,z-d.z)<1.81:phase==='pump'?Math.hypot(x,z+9)<2.7:phase==='return'?z< -21.7&&Math.abs(x)<2.63:z>2.1&&Math.abs(x)<2.63
    const px=d?Math.sign(d.x)*5.42:phase==='pump'?1.54:dx
    const pz=phase==='purge'?5.24:dz
    label.textContent+=bearing.draw(cam,x,z,u,dx,dz,reach,px,pz)
   }else bearing.hide()
   const theta=Math.atan2(x-dx,z-dz)-yaw
   if(phase!=='sever'||h)note.textContent+='     '+(Math.cos(theta)>.91?'↑':Math.cos(theta)<-.92?'↓':Math.sin(theta)>0?'←':'→')
  }
 }
 return {scene,cam,visible60:()=>!hidden60,async prepare(renderer){
  const release=rifle.stageLoadout()
  try{await lights.prepare(renderer,kit.scope)}finally{release()}
  if(process55){
   const viewport=renderer.getViewport(new T.Vector4())
   try{renderer.setViewport(0,0,96,54);for(const t of [2,5,11])process55(renderer,t)}finally{renderer.setViewport(viewport)}
  }
 },start,stop,pause,key,move,trigger,follow,update,draw,defeated:()=>rifle.defeated(),text:()=>({act:phase,exterior:phase==='eject'?kit.salvo61?.info():undefined,echo:phase==='echo'?scope60.text():undefined,voice:comms.key,depth:final?'X07':'D02',x,z,yaw,pitch,wave,active,duct,trace,seal,cleansed,u,combat:rifle.text(),hooks:core?.hooks.map(h=>h.hp)})}
}
