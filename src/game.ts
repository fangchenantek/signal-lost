import {titleLens} from './title59'
import {graphics,density58,settings58} from './graphics58'
import {feed58} from './speaker58'
import {copilot60} from './copilot60'
import {suitMotion} from './suit60'
import {hullStress} from './stress58'
import {permits,repel} from './contact42'
import {recovery} from './cryo35'
import {playback34} from './replay34'
import {arrival} from './pursuit34'
import {archiveStart} from './sequence33'
import {quarters} from './quiet'
import {map31} from './atlas31'
import {phase,finishLoad,loadFailed,unsupported60} from './loader'
let cabin=null,atHome31=false,preview=false
import {flightLog,restartGuard,checkpointTitle,logDesk,decode60,HANDOFF_KEY} from './flightLog60'
function storageWarning61(corrupt:boolean){
 const el=document.getElementById('storage60')
 el.hidden=false
 el.textContent=corrupt?'旧记录不完整，已跳过损坏的检查点':'无法自动存档，请在离开前从暂停菜单导出进度'
 if(!corrupt&&window.booted){
  el.classList.add('show60')
  setTimeout(()=>el.classList.remove('show60'),5200)
 }
}
const campaign61=flightLog(storageWarning61)
const secondary61=flightLog(storageWarning61,HANDOFF_KEY)
let log60=campaign61,watchedCabin61=null
const handedOver61=()=>log60===secondary61
window.addEventListener('beforeunload',ev=>{
 if(log60.needsBackup){ev.preventDefault();ev.returnValue=true}
})
const confirm60=restartGuard()
import {scenePicker,cuts55} from './select55'
let scene55=''
function cabinSave(cp){
 const point={...cp,difficulty,density:difficulty,invulnerable}
 if(filmRun.mode){watchedCabin61=point;return}
 if(!scene55)log60.setCabin(point)
}
function savedCabin(){
 return log60.cabin
}
function arrive(cp=null,instant=false){
 boots.clear()
 bridgePA?.pause()
 song.stop();score.cut();movie.restore();comms.clear();keys.clear()
 map31(false,false);document.body.classList.remove('clean')
 $('hud').style.display='none'
 cabin??=quarters(renderer,keys,ac,gain,tone,cabinSave,comms,loadout())
 if(filmRun.mode&&cp){
  // Entries inside an encounter restart at its authored checkpoint on a
  // later visit. The actual transfer below never re-enters this function.
  const {review55,...anchor}=cp
  if(anchor.rescue36===4)anchor.rescue36=3
  if(anchor.rescue36===11)anchor.rescue36=5
  if(review55&&review55!=='pump'){
   anchor.rescue36=10;anchor.final60=review55==='eject'?'sterile':review55
  }
  if(!anchor.postOnly)cabinSave(anchor)
 }
 atHome31=true;cabin.start(cp,instant)
}
import logo from './E9.svg'
import {aurora} from './aurora28'
import {reinforce,toxins} from './castes'
import {observatory61 as orbit} from './observatory61'
import {casualties} from './remains34'
import {aftermath} from './wreck'
import {rooms,tasks,targets,sector,graph} from './layout'
import {inReach,objective60} from './wayfinding60'
import {guidance} from './guidance'
import {sunlight} from './atmosphere'
import {alarms} from './damage35'
let bridgePA,paTime=0
import {radio,prepareVoices} from './radio'
import {companion} from './jiajia'
import {farewell} from './farewell'
let lastShot
import {film,music,prologue,epilogue,cues,finale} from './cinema'
import {theme} from './theme.js'
import {engineBed} from './engine55'
import {ambience} from './sound'
import {impacts} from './impact'
import {deck} from './deck'
import {fleet55 as fleet} from './orbit55'
import {optics} from './optics'
import * as T from 'three'
import {V,group,box,orb,tube,glow,batch,label,sky,texture,rnd} from './art'
const $=id=>document.getElementById(id), canvas=document.querySelector('canvas')
await phase(1,9,'同步深空信号')
if(!window.OfflineAudioContext||!window.AudioContext){
 unsupported60(false)
 throw Error('Web Audio unavailable')
}
const voicesReady=prepareVoices().then(()=>true,e=>{loadFailed(e);return false})
import {bakeEarth} from './planet47'
// No point-light shadows in the ship. Leave the loop dynamic on WebGL2:
 // unrolling a complete PBR BRDF per cabin lamp makes ANGLE compile 7-10
 // copies of the same function per shader variant on a cold profile.
const lights52=T.ShaderChunk.lights_fragment_begin
const point52=lights52.match(/#pragma unroll_loop_start[\s\S]*?NUM_POINT_LIGHTS[\s\S]*?#pragma unroll_loop_end/)?.[0]
if(point52&&point52.includes('getPointLightInfo')){
 const rolled=point52.replace(/#pragma unroll_loop_(start|end)/g,'')
   .replace('UNROLLED_LOOP_INDEX','0').replace('RE_Direct(', 'if(!directLight.visible) continue; RE_Direct(')
 T.ShaderChunk.lights_fragment_begin=lights52.replace(point52,()=> '\n#if NUM_POINT_LIGHT_SHADOWS == 0\n'+rolled+'\n#else\n'+point52+'\n#endif\n')
}
const renderer=(()=>{
 try{return new T.WebGLRenderer({canvas,antialias:true})}
 catch(e){unsupported60(true);throw e}
})()
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const finishEarth60=bakeEarth(renderer,true)
const titleScene=new T.Scene, intro=new T.PerspectiveCamera(54,1,.03,220),ship=fleet(titleScene)
// Dispatch GPU compilation before assembling the next set of meshes.
 const warmTarget60=new T.WebGLRenderTarget(16,16)
 renderer.compile(titleScene,intro)
 renderer.setRenderTarget(warmTarget60);renderer.compile(titleScene,intro);renderer.setRenderTarget(null)
await phase(2,9,'连接救生舱通讯')
const jia=companion(),movie=film(titleScene,ship,intro)
renderer.setRenderTarget(warmTarget60);jia.prepare(renderer);renderer.setRenderTarget(null);warmTarget60.dispose()
import {story,chapters} from './story'
const showStory=story(),echoFrame=playback34(document.body)
import {actions,perform} from './station22'
let clip=null
function beginStory(id){
 marker.reset();boots.clear()
 bridgePA?.stop()
 if(filmRun.mode)filmRun.mark(id)
 clip={id,t:0};keys.clear();fire=cut=false;swing=chain=focus=scan=0
 song.stop();comms.clear();$('chart').classList.remove('big')
}
function finishStory(commit=true){
 const last=clip
 clip=null;movie.restore();score.cut();comms.clear()
 shipWorld.capsule.userData.signals.forEach(o=>o.scale.setScalar(1))
 if(actions[last?.id]){
  cam.position.copy(feet);cam.position.y+=1.62;cam.rotation.set(pitch,yaw,0);cam.fov=70
  gesture(0,-1,0,0,0);flash.position.set(0,0,-1.2);flash.intensity=0
  if(commit){
   if(actions[last.id].log){const log=wreck.log(feet);if(log)say(log[2]+'　·　'+log[3],6)}
   else interact(last.id,last.t)
  }
 }
}
let opening=-1,comms,score,song
let quality=graphics.detail
function resize(){
 const css=document.documentElement.style,fw=Math.min(innerHeight*.34,Math.max(172,innerWidth*.164)),mw=Math.max(156,Math.min(248,innerWidth*.16))
 css.setProperty('--feedW',fw+'px');css.setProperty('--feedH',fw/1.38+'px')
 css.setProperty('--feedY',(innerHeight*.04+mw*.732+74)+'px')
 let a=innerWidth/innerHeight;intro.aspect=a;intro.updateProjectionMatrix()
 const ratio=density58()
 if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
 if(canvas.width!==Math.floor(innerWidth*ratio)||canvas.height!==Math.floor(innerHeight*ratio)||canvas.style.width!==innerWidth+'px'||canvas.style.height!==innerHeight+'px')renderer.setSize(innerWidth,innerHeight)
 ship.position.set(a*1.96,-.22,-10);ship.scale.setScalar(Math.min(1,a*.59))
}
resize();window.onresize=resize
$('manual61').onclick=()=>$('manualPanel61').showModal()
$('manualPanel61').addEventListener('keydown',ev=>ev.stopPropagation())
const cover=orbit(titleScene,ship,intro)
const drawCover=titleLens(renderer,titleScene,ship)
let premiere58
function menuFrame(t){
 if(window.booted)premiere58??=t
 cover(premiere58==null?0:t-premiere58)
 drawCover()
}

import {brood} from './brood'
import {shipyard} from './ship'
import {createBug} from './actors'
import {gauntlet} from './gauntlet'
import {equipment} from './first28'
import {pursue} from './movement'
const display=optics(renderer)
const scene=new T.Scene,cam=new T.PerspectiveCamera(70,1,.025,230),pos=cam.position
scene.add(cam);cam.rotation.order='YXZ'
await phase(3,9,'展开主甲板结构')
const shipWorld=await shipyard(scene,phase)
// Let the surface and orbit programs compile while building the deck.
finishEarth60()
menuFrame(0);cover(null)
document.getElementById('loading32').classList.add('reception')
const cryo=recovery(scene);cryo(-1)
await phase(7,9,'装配个人装备与生物骨骼')
const startKit=cam.children.length
const {hand,pulse,thunder,syncGear,scope,sensitivity}=equipment(cam)
const edge=aurora(cam)
const parts=cam.children.slice(startKit).filter(v=>!v.isLight)
const stress58=hullStress(tone)
const pilot=copilot60(tone)
const boots=suitMotion(tone,()=>sound?.step())
function loadout(){return {pilot,boots,stress58,ship,titleScene,cover,jia,capsule:shipWorld.capsule,hand,pulse,thunder,syncGear,scope,sensitivity,edge,parts,home:cam,sound,level:()=>difficulty,immune:shielded61}}
let solid=false,rounds=12,charge=24
const capacity=()=>solid?12:24
let blade=false,swing=0,drawn=0,cut=false,chain=0,previousGap=2,lastSlice=-5,bladeKills=0
const gesture=gauntlet(cam),hive=brood(scene)
sunlight(scene,[titleScene,jia.scene])

await phase(8,9,'接入舰内照明与环境系统')
const wreck=aftermath(scene)
const mirror=deck(scene,cam)
const speaker58=feed58()
speaker58.prepare(renderer)
const graphicsPanel=settings58(canvas,()=>{
 quality=graphics.detail
 mirror.visible=!!graphics.reflection
 const size=graphics.reflection===2?1024:512
 mirror.getRenderTarget().setSize(size,size*9/16)
 if(window.booted)resize()
})
let flash=new T.PointLight(0x77efff,0,6),torch=new T.SpotLight(0xd2f5ff,38,19,.58,.76)
cam.add(flash,torch,torch.target);torch.target.position.z=-5;flash.position.z=-1.2
// Keep the same two shadow slots for every preset. Enabling/disabling a
// light's shadow by recompiling every surface used to freeze the first input.
torch.castShadow=true;torch.shadow.autoUpdate=graphics.torch;torch.shadow.intensity=+graphics.torch;torch.shadow.mapSize.set(1024,1024)
torch.shadow.bias=-.00035;torch.shadow.normalBias=.018;torch.shadow.camera.near=.18
const venom=toxins(scene)
const pool=[],debris=impacts(scene),ray=new T.Raycaster()
let sound,shake=0,focus=0
function recycle(b){b.g.removeFromParent();pool.push(b)}
const keys=new Set,bugs=[],dir=new V
const fallen=casualties(scene,debris.burst)
const nav=graph(journals),guide=guidance(nav,scene),feet=new V()
const marker=objective60(nav,tone)
let uplink=0,actionTime=0,sync=0
let q={},wave={},checkpoint,selected='',travel=0,cargoTime=0,flow,flowAt=0,quiet=0

let difficulty=1,invulnerable=false,customLevel=false
function shielded61(){return !!filmRun.mode||invulnerable}
const levels=['容易','中等','困难']
function choose(i){
 invulnerable=i===-1
 difficulty=invulnerable?1:i
 document.querySelectorAll('#difficulty>div button').forEach((o,j)=>o.setAttribute('aria-pressed',String(i+1===j)))
 $('intensity').textContent=invulnerable?'中等编队 · 受击反馈保留，护甲始终满格':['小群出没 · 以爬行为主','混合虫群 · 突袭与喷毒','密集虫群 · 重甲与快攻'][difficulty]
}
document.querySelectorAll('#difficulty>div button').forEach((o,i)=>o.onclick=()=>{customLevel=true;choose(i-1)})
choose(1)
checkpoint=log60.deck
function restoreLevel(cp){
 if(!cp||customLevel||filmRun.mode)return
 choose(cp.invulnerable?-1:cp.difficulty??1)
}
restoreLevel(savedCabin()??checkpoint)
let mode='home',yaw=0,pitch=0,hp,ammo,cd,scan,hit,hurt,walk,recoil,time,stage,kills,fire=false,reload,delay,black,gravity,notice='',ttl=0,muted=false,ac,gain
function tone(f,len=.14,end=48,vol=.11,type='sine'){
 if(!ac||muted)return
 let o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
 v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(v).connect(gain);o.start();o.stop(t+len)
}
function audio(){
 if(!ac){
 ac=new AudioContext;gain=ac.createGain()
 const safety=ac.createDynamicsCompressor()
 safety.threshold.value=-7;safety.knee.value=5;safety.ratio.value=10;safety.attack.value=.003;safety.release.value=.18
 gain.connect(safety).connect(ac.destination)
 engineBed(ac,gain)
 // A short drop on the effects bus protects voice cues during sustained fire.
 const effects=ac.createGain();effects.connect(gain)
 sound=ambience(ac,effects,cam)
 comms=radio(ac,gain,talking=>effects.gain.setTargetAtTime(talking?.586:1,ac.currentTime,talking?.032:.208))
 bridgePA=alarms($('hud'),ac,gain,comms,true);score=music(ac,gain);song=theme(ac,gain)
 }
 if(!filmRun.paused&&!filmRun.done)ac.resume();gain.gain.value=muted?0:1
}
$('sound').onclick=()=>{muted=!muted;$('wave').setAttribute('d',muted?'M16 9l6 6M16 15l6-6':'M15 8q4 4 0 8M18 5q7 7 0 14');audio();tone(540,.2,820)}
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
function say(s,t=2){notice=s;ttl=t}

function spawn(x,z,big=false,y=0,remaining=0,origin=-1,cling=false,kind='base'){
 if(nav.locate(x,z,y)<0)[x,z,y]=nav.point(nav.nearest(x,z,y))
 let idx=pool.findIndex(b=>b.kind===kind&&(b.size>1)===big)
 let b=idx<0?createBug(scene,x,z,big,kind):pool.splice(idx,1)[0]
 b.g.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)o.castShadow=o.receiveShadow=true})
 b.g.position.set(x,y,z);b.hp=remaining||(kind==='dart'?3:kind==='bile'?6:kind==='ram'?15:big?12:5);b.g.visible=true;b.g.rotation.x=0;b.eyes.scale.set(.71,.26,1);b.eyes.material.color.setHex(0xff9811)
 b.cling=cling;b.drop=0;b.body.rotation.z=cling?Math.PI:0;b.body.position.y=cling?3.61:0
 b.home=origin<0?sector(b.g.position):origin;b.wind=b.phase=b.cd=b.flash=0;b.outline(false);b.heard=false;b.click=.3;b.spitWind=0;b.spitCD=1.2;b.pace=[1,1.09,1.24][difficulty];b.legs.forEach(l=>l.pin=null)
 scene.add(b.g);bugs.push(b)
 repel(b,feet,(x,z)=>nav.locate(x,z,y)>=0)
}
function refresh(){
 guide.refresh(q);flowAt=0
 if(!tasks(q).includes(selected))selected=tasks(q)[0]
}
function save(name,silent=false){
 checkpoint={v21:true,solid,rounds,charge,density:difficulty,difficulty,invulnerable,blade,bladeKills,name,feet:feet.toArray(),yaw,pitch,q:{...q},wave:{...wave},travel,time,kills,hp,ammo,selected,
 bugs:bugs.map(b=>{let {x,y,z}=b.g.position;return [x,z,b.size>1,y,b.hp,b.home,b.cling,b.kind]})}
 if(scene55||filmRun.mode)return
 if(!log60.setDeck(checkpoint)||silent)return
 tone(510,.26,940);say('已记录检查点　·　'+name,3)
}
function reset(cp=null){
 paTime=0;marker.reset();pilot.enter();boots.clear();bridgePA.reset();comms.broadcast.clear()
 restoreLevel(cp);venom.reset();blade=cp?.blade??false;bladeKills=cp?.bladeKills??0;swing=drawn=chain=0;cut=false;lastSlice=-5
 document.body.classList.remove('clean');wreck.reset();fallen.reset();stress58.reset()
 if(clip)finishStory(false)
 opening=-1;comms.clear();sound?.bladeActive(false)
 song.stop();score.cut();movie.restore();cam.fov=70
 focus=0;uplink=actionTime=sync=0;debris.clear();shake=0;bugs.forEach(recycle)

 bugs.length=0;keys.clear();fire=false
 feet.fromArray(cp?.feet||[56,0,73.6]);yaw=cp?.yaw??.075;pitch=cp?.pitch??.025
 time=cp?.time||0;travel=cp?.travel||0;kills=cp?.kills||0
 solid=cp?.solid??false;rounds=cp?.rounds??12;charge=cp?.charge??24
 hp=shielded61()?100:cp?.hp??100;ammo=cp?.ammo??capacity()
 cd=scan=hit=hurt=walk=recoil=stage=delay=black=gravity=quiet=0;reload=ammo||blade?0:1
 q={...cp?.q}
 if(cp&&!cp.v21&&q.awake){q.card=q.suppression=true}
 if(q.awake)q.awakeAt=-5
 wave={...cp?.wave};cargoTime=time-10;selected=cp?.selected||''
 hive.reset(q);shipWorld.locks.step(feet,[],0,sound);shipWorld.stepGates(time,q,true);refresh()
 if(nav.locate(feet.x,feet.z,feet.y)<0){
  const [x,z,y]=nav.point(nav.nearest(feet.x,feet.z,feet.y));feet.set(x,y,z)
 }
 for(let a of cp?.bugs||[])spawn(...a)
 pos.copy(feet);pos.y+=1.62;cam.rotation.set(pitch,yaw,0)
 say(cp?'恢复记录　·　'+cp.name:'老方，救生舱还连着母船。先解除舱锁。',4)
}
import {lastWords} from './last41'
let obituary,falling=false,deathCount=0,releasingPointer60=false
function down41(){
 if(falling||shielded61())return
 falling=true
 comms.broadcast.duck(true);bridgePA.pause()
 keys.clear();fire=cut=false;comms.clear();sound.bladeActive(false)
 song.stop();score.cut()
 obituary??=lastWords()
 obituary.start((deathCount++)%3,atHome31?cabin.area41():rooms[sector(feet)]?.[4]||'新地球号')
}
function stop(state){
 if(falling)return
 if(filmRun.mode)return
 if(mode!=='play')return
 if(atHome31)cabin.pause()
 bridgePA.pause();comms.broadcast.clear()
 map31(false,false)
 $('transfer61').hidden=true
 if(state!=='pause')document.body.classList.remove('clean')
 if(state==='pause')comms.pause();else comms.clear()
 sound?.bladeActive(false)
 song.stop();score.cut();movie.restore()
 $('difficulty').hidden=state!=='win';mode=state;fire=false;keys.clear()
 if(document.pointerLockElement){releasingPointer60=true;document.exitPointerLock?.()}
 $('menu').classList.add('standby59');$('feed58').hidden=true;$('menu').style.display='block';$('hud').style.display='none';$('red').style.opacity='0'
 $('tag').textContent=state==='win'?'09 / 09    •    新地球号   ·   任务记录':'NEW EARTH    /    61'
 $('title').textContent=state==='pause'?'任务暂停':state==='win'?'脱离成功':'机体离线'
 $('eng').textContent=state==='pause'?'STANDBY':state==='win'?'RESCUE COMPLETE':'SIGNAL LOST'
 $('action').textContent=state==='pause'?'继续任务':state==='dead'&&checkpoint?'读取记录':'重新启动'
 $('info').textContent=(state==='win'?'老方救出 9 人':'老方')+'　/　'+Math.floor(travel)+' m　/　'+kills+' 只　/　光剑 '+bladeKills+'　/　'+Math.floor(time)+' 秒'
 $('resume61').hidden=true
 $('reset').hidden=state==='win'||handedOver61()
 $('reset').textContent=scene55?'返回封面':'重新开始'
 $('home60').hidden=!!scene55
 $('menu').classList.remove('saved60')
 $('watch41').hidden=$('tagline44').hidden=true
 if(atHome31)$('info').textContent='新地球号　 /　'+(scene55?'选段试玩':checkpointTitle(cabin.text(),false))
 $('restore').hidden=!checkpoint||state!=='pause'||!!scene55
 $('restore').textContent=atHome31?'返回主甲板记录':'从检查点继续'
 if(scene55)$('tag').textContent='选段试玩　/　不写入存档'
 if(handedOver61())$('tag').textContent='接管任务　/　独立存档'
 if(gain)gain.gain.value=muted?0:.23
}
async function readyCabin(upper){
 if(cabin?.ready(upper))return
 if(upper==='pod'&&!cabin?.ready(false))await readyCabin(false)
 window.loading=true
 try{
  await phase(1,5,upper==='pod'?'校验对接廊压差':upper?'接入科研甲板':'接入居住甲板',upper==='pod'?1:upper?4:2)
  cabin??=quarters(renderer,keys,ac,gain,tone,cabinSave,comms,loadout())
  await cabin.prepare(upper,phase)
  last=performance.now()
  finishLoad()
 }catch(e){loadFailed(e);throw e}
 finally{window.loading=false}
}
async function launch(how){
 if(window.loading)return
 cover(null)
 if(how!=='continue'){
  // stop('pause') already detached and recorded the active cabin. A dormant
  // cabin may belong to the previous run and must never replace a new save.
  if(atHome31&&mode==='play')cabin.pause()
  atHome31=false;preview=false;map31(false,false)
 }
 audio()
 if(how==='post38'||how==='preview'||how==='cabin'||how==='lab'||how==='archive'||how==='bridge'||how==='fire37'||how==='k07'||how==='pod'||how==='helm'||how==='scan'){
  const upper=how==='fire37'||how==='k07'||how==='pod'||how==='cabin'&&savedCabin()?.rescue36?'pod':how==='cabin'&&savedCabin()?.end36?false:how==='lab'||how==='archive'||how==='bridge'||how==='fire37'||how==='k07'||how==='pod'||how==='helm'||how==='scan'||(how==='cabin'&&savedCabin()?.h>4)
  if(!cabin?.ready(upper)){
   canvas.requestPointerLock?.()?.catch(()=>{})
   await readyCabin(upper)
  }
 }
 if(how==='cut55'){
  const id=scene55,cp=cuts55[id==='pump'?'c63':id]
  checkpoint=null
  const start55={intro:0,dock55:5.09,awake55:14.23,jia55:23.68}[id]
  if(start55!=null){reset();opening=start55}
  else if(/^d\d+$/.test(id)){checkpoint=cp;reset(cp);chapter=cp.chapter;say('',0)}
  else{
   const credits=id==='end55'||id==='post55'
   reset();stage=5;delay=epilogue;preview=true
   await readyCabin(cp?cp.h>4:credits||id==='depart'||id==='home'?false:'pod')
   if(id==='depart')song.departure()
   else if(id==='home')arrive(null,true)
   else if(cp)arrive({...cp,...(id==='pump'?{review55:id,waypoint:64}:{})},true)
   else if(credits)arrive({end36:true,postOnly:id==='post55',cola:true},true)
   else if(/^r\d+$/.test(id))arrive({...cuts55.c78,rescue36:+id.slice(1)},true)
   else arrive({...cuts55.c78,review55:id},true)
  }
 }else if(how==='new'){
  checkpoint=null
  if(!filmRun.mode&&!scene55)log60.fresh()
  reset();opening=0
  
 }else if(how==='post38'||how==='preview'||how==='cabin'||how==='lab'||how==='archive'||how==='bridge'||how==='fire37'||how==='k07'||how==='pod'||how==='helm'||how==='scan'){
  reset();stage=5;opening=-1;delay=epilogue;preview=true
  if(how==='preview')song.departure()
 }else if(how==='load')reset(checkpoint)
 else comms.resume()
 mode='play';$('language49').hidden=true;$('menu').style.display='none';$('hud').style.display=atHome31?'none':'block'
 $('chart').classList.remove('big');$('link').hidden=true
 if(!filmRun.mode&&!document.pointerLockElement)canvas.requestPointerLock?.()?.catch(()=>say('右键拖动视角，轻点切换全息镜'))
 if(how==='cabin')arrive(savedCabin(),true)
 if(how==='bridge')arrive(arrival,true)
 if(how==='post38')arrive({end36:true,postOnly:true,cola:true},true)
 if(how==='fire37')arrive({...arrival,bridge34:true,bulk35:true,clean35:true,sealed34:true,rescue36:9,cola:true},true)
 if(how==='k07')arrive({...arrival,bridge34:true,bulk35:true,clean35:true,sealed34:true,rescue36:6},true)
 if(how==='pod')arrive({...arrival,bridge34:true,bulk35:true,clean35:true,sealed34:true,rescue36:1},true)
 if(how==='helm')arrive({...arrival,bridge34:true,bulk35:true,clean35:true,x:86.46},true)
 if(how==='archive')arrive(archiveStart,true)
 if(how==='scan')arrive({h:8,x:18.86,z:-1.773,yaw:-.316,pitch:-.079,logged:true,found:true,seen:true},true)
 if(how==='lab')arrive({h:8,x:15.693,z:-1.25,yaw:-1.916,pitch:-.068,logged:true},true)
 if(atHome31)$('hud').style.display='none'
 tone(270,.43,910)
}
let initial60
function updateSlot60(){
 checkpoint=log60.deck
 initial60=savedCabin()??checkpoint
 if(!initial60)return
 restoreLevel(initial60)
 $('menu').classList.add('saved60')
 $('action').textContent='继续任务'
 $('tagline44').textContent=checkpointTitle(initial60,!savedCabin())
 $('reset').hidden=false;$('reset').textContent='新任务'
}
updateSlot60()
logDesk(campaign61,()=>mode==='home',updateSlot60,()=>log60)
const reserve61=secondary61.cabin||secondary61.deck
if(reserve61){
 const b=$('resume61')
 b.hidden=false
 b.title='继续上次接管　·　'+checkpointTitle(reserve61,!secondary61.cabin)
 b.onclick=()=>{
  if(mode!=='home'||window.loading)return
  log60=secondary61;checkpoint=log60.deck
  restoreLevel(reserve61)
  launch(log60.cabin?'cabin':'load')
 }
}
$('start').onclick=()=>{
 if(mode==='home'&&initial60)return launch(savedCabin()?'cabin':'load')
 if(mode==='dead'&&scene55&&!checkpoint)return picker55.go(scene55,false)
 launch(mode==='pause'?'continue':mode==='dead'&&checkpoint?'load':'new')
}
const activeStage60=()=>checkpointTitle(log60.cabin||log60.deck,!log60.cabin)
$('reset').onclick=()=>scene55?location.reload():confirm60(activeStage60(),()=>launch('new'))
$('home60').onclick=()=>location.reload()
$('restore').onclick=()=>atHome31?confirm60(activeStage60(),()=>launch('load'),true):launch('load')
// The browser may deliver the previous pause's unlock *after* the player
// clicked Resume. Only unsolicited loss of an active lock should pause.
function focusLost60(){
 if(!atHome31||!cabin?.inside()&&!cabin?.complete())stop('pause')
}
document.onpointerlockchange=()=>{
 if(!document.pointerLockElement&&!releasingPointer60)focusLost60()
 releasingPointer60=false
}
window.onblur=focusLost60
window.onmousemove=e=>{
 if(falling||filmRun.mode)return
 if(atHome31&&mode==='play'&&(document.pointerLockElement||e.buttons&3))return cabin.move(e.movementX,e.movementY)
 if(mode!=='play'||clip||opening>=0||stage===5||(!document.pointerLockElement&&!(e.buttons&2)))return
 const rate=.0021*sensitivity();yaw-=e.movementX*rate;pitch=T.MathUtils.clamp(pitch-e.movementY*rate,-1.29,1.29)
}
let lensStart=-1
window.addEventListener('contextmenu',e=>{if(mode==='play')e.preventDefault()})
window.addEventListener('mousedown',e=>{
 if(filmRun.mode)return
 if(falling||e.button!==2||mode!=='play'||clip||opening>=0||stage===5)return
 e.preventDefault()
 if(keys.has('Lens')){keys.delete('Lens');lensStart=-1}
 else{keys.add('Lens');lensStart=performance.now()}
},true)
canvas.onmousedown=e=>{if(falling||filmRun.mode)return;if(window.loading)return;
 if(mode==='play'&&!document.pointerLockElement&&!e.button&&canvas.requestPointerLock&&(scene55||e.isTrusted)&&!cabin?.inside()&&!cabin?.complete()){
  canvas.requestPointerLock()?.catch(()=>{})
 }
 if(atHome31&&mode==='play'&&cabin.trigger(true,e.button))return;if(atHome31&&mode==='play'&&!e.button){
  const dest=cabin.liftTarget()
  if(dest)return selectDeck(dest)
  return cabin.click()
 }if(mode==='play'&&!atHome31&&!clip&&opening<0&&stage!==5&&!e.button){fire=true;shoot()}}
window.onmouseup=e=>{if(filmRun.mode)return;if(atHome31)cabin.trigger(false,e.button);if(e.button===2){if(lensStart>=0&&performance.now()-lensStart>235)keys.delete('Lens');lensStart=-1}else if(!e.button)fire=false}
window.onkeyup=e=>!filmRun.mode&&keys.delete(e.code)
function nearTask(){
 return tasks(q).find(k=>inReach(feet,k))
}
function interact(confirmed=false,elapsed=0){
 let k=typeof confirmed==='string'?confirmed:confirmed?'sample':nearTask()

 if(!k)return say('按 Tab 查看路线，靠近亮起的终端')
 if(k==='sample'&&confirmed!==true){
  if(sync)return
  if(!confirmed&&!scan)return say('按 Q 扫描生命信号，再按 E 接入')
  if(!confirmed){beginStory(k);return}
  actionTime=0;sync=3.6;scan=0;sound.scan()
  say('保持在 B1 六米内　·　正在分离船员脉搏',3.6)
  return
 }
 if(k==='cold'&&!q.slain)return say('母体仍在接管核心')
 if(k==='cold'&&bugs.some(b=>b.home===4))return say('先清除核心舱内的入侵体')
 if(actions[k]&&!confirmed){beginStory(k);return}
 actionTime=0;q[k]=true;tone(320,.33,920);sound.door(feet)
 if(['awake','hoist','sample'].includes(k))comms.play(k)
 if(k==='awake'){
  marker.reset();q.awakeAt=time
  save('休眠舱已解锁',true)
  black=.24;sound.hoist(feet);say('向右后方转，走侧廊去生活区。先灭火，再取卡。',5)
 }
 if(k==='suppression'){
  q.suppressedAt=time-Math.max(0,elapsed-actions.suppression.start);comms.play(k);sound.leak(feet,1);say('火线已扑灭　·　去 09 号柜取出通行卡',4)
 }
 if(k==='card'){
  comms.play(k);hp=100;save('已获得佳佳的通行卡　·　返回转运厅')
 }
 if(k==='pilot'){
  comms.play('manual');sound.door(feet);hp=100;save('自动巡航已关闭　·　前往救援坞')
 }
 if(k==='hoist'){
  sound.alarm('lift')
  sound.hoist(new V(19,5,45.3));cargoTime=time;selected='cargo';say('吊架移位中。沿货舱东侧楼梯上检修桥，接通备用电源。',5);tone(68,1,480)
 }
 if(k==='sample'){
  selected='med';say('已定位九名船员。前往北侧主机确认身份。',5)
 }
 if(k==='med'&&!q.hoist){cargoTime=time;q.hoist=true}
 if(k==='cargo'){tone(68,1,480)}
 refresh()
 if(k==='med'||k==='cargo'){
  hp=Math.min(100,hp+36)
  if(q.med&&q.cargo)beginStory('echo');else comms.play(k)
  if(q.med&&q.cargo){
   say('九人仍在舱外。上二层，穿过中央隔离桥。',5)
   black=1.2;wave.alarm=true
   launchWave('breach',[[54,40.5,false,4],[56,34,true,4],[58,40.5,false,4]])
  }else save(k==='cargo'?'供电恢复，医疗舱照明已开启':'发现 9 名船员，二层西廊已授权')
 }
 if(k==='west'||k==='east'){
  if(q.west&&q.east){
   hp=Math.max(hp,85);ammo=capacity();charge=24;rounds=12;reload=0
   save('核心解封　·　母体苏醒')
   sound.alarm('core');beginStory('queen');sound.cry(new V(56,4,12))
  }else say('一个回路已停，继续前往另一侧',3)
 }
 if(k==='cold'){
  sound.alarm('evac')
  hp=Math.min(100,hp+38);black=1.4
  save('返航中断　·　前往导航舱');beginStory('beacon')
 }
 if(k==='rescue'){boots.clear();if(!cabin?.ready(false))void readyCabin(false);sound.door(feet);comms.clear();stage=5;song.departure();delay=epilogue;fire=false;scan=0;tone(84,2,438)}
}
async function selectDeck(code){
 const cmd=cabin.liftCommand(code)
 if(!cmd)return
 const next=cabin.needsDeck(cmd)
 if(next!==null)await readyCabin(next)
 if(mode==='play')cabin.key(cmd)
}
window.onkeydown=async e=>{
 if(graphicsPanel.active()||document.querySelector('dialog[open]'))return
 if(falling||window.loading)return
 if(cabin?.inside()){if(e.code==='Escape')cabin.closeView();return}
 if(mode==='play'&&e.code==='Tab')e.preventDefault()
 if(e.code==='Space'&&mode==='play')e.preventDefault()
 if(e.repeat)return
 if(e.code==='KeyF')$('full').click()
 if(e.code==='KeyG'){
  if(mode==='play')say('画质　'+graphicsPanel.next())
  else $('quality').click()
  return
 }
 if(e.code==='KeyM')$('sound').click()
 if(mode==='play'&&atHome31&&cabin.complete()){
  if(e.code==='KeyP'){e.preventDefault();cabin.print60();return}
  if(e.code==='Escape'){location.reload();return}
 }
 if(mode!=='play'||filmRun.mode)return
 if(e.code==='Escape'){stop('pause');return}
 if(atHome31)return selectDeck(e.code)
 if(clip){if(e.code==='Space'&&clip.t>.45)finishStory();return}
 if(opening>=0){if(e.code==='Space')finishIntro();return}
 if(stage===5){if(e.code==='Space')arrive(null,true);return}
 if(e.code==='Space'){
  if(!$('chart').classList.contains('big'))boots.jump(feet.y)
  return
 }
 keys.add(e.code)
 if(e.code==='Tab')$('chart').classList.toggle('big')
 if(e.code==='KeyH')document.body.classList.toggle('clean')
 if(e.code==='KeyV'){const show=guide.toggle();tone(show?413:680,.131,show?927:364,.044,'triangle')}
 if(e.code==='KeyT'){const a=tasks(q);selected=a[(a.indexOf(selected)+1)%a.length];tone(660,.1,990)}
 if(e.code==='KeyQ'&&scan<=0){scan=4;sound.scan();tone(180,.78,1520)}
 if(['Digit1','Digit2','Digit3'].includes(e.code))equip(+e.code.at(-1))
 if(e.code==='KeyX')equip(blade?1:2)
 if(!blade&&e.code==='KeyR'&&ammo<capacity()&&!reload)reload=1
 if(e.code==='KeyE'){
  const log=wreck.log(feet)
  if(log&&!nearTask()){beginStory(log[4]);tone(570,.18,760)}
  else interact()
 }
}
function launchWave(key,group){
 if(wave[key])return
 wave[key]=true
 for(let a of group)spawn(...a)
 reinforce(key,difficulty,nav,spawn)
}
function encounter(){
 let zone=sector(feet)
 if(q.awake&&!q.suppression&&!wave.quarters&&!comms.key){wave.quarters=true;comms.play('quarters')}
 if(q.cold&&!q.pilot&&!wave.bridgecall&&!comms.key){wave.bridgecall=true;comms.play('navcall')}
 if(zone===14&&q.suppression&&!wave.dorm){launchWave('dorm',[[91,75],...(difficulty?[[93,71],[86,68]]:[])])}
 if(zone===16&&!wave.helm)launchWave('helm',[[22,17],...(difficulty?[[11,9],[15,18]]:[])])
 if(!comms.key&&(zone===2||zone===3)){
  let id=zone===2?'mayday':'distress'
  if(!wave[id]){wave[id]=true;comms.play(id);sound.spark(feet)}
 }
 if(zone===6||zone===1)launchWave('hub',[[54,48],[58,45],[45,43]])
 // One safe hand-off between the transit fight and the first branch. Never
 // capture a checkpoint during pursuit, in mid-air, or under incoming fire.
 if(q.card&&wave.hub&&!wave.transit60&&!wave.cargo&&!wave.med&&(zone===7||zone===8)
   &&boots.grounded&&quiet>.7&&!bugs.some(b=>b.active||b.g.position.distanceToSquared(feet)<196)
   &&!venom.pool.some(o=>o.g.visible)){
  wave.transit60=true
  hp=Math.max(hp,85)
  save(zone===7?'西廊　·　机体自检完成':'东廊　·　机体自检完成')
 }
 if(zone===2&&!wave.cargo)say(q.med?'船员授权已生效，沿二层桥直达备用电源。':'控制台在货舱西侧地面。先移开吊架上的货柜。',4)
 if(zone===2)launchWave('cargo',[[25,40.5,false,0,0,-1,true],[12,38],[16,49,true],[20,40,false,4]])
 if(zone===3&&!wave.med)say(q.cargo?'医疗照明已恢复。通风口里有动静。':'医疗舱处于应急模式。靠近 B1 按 Q 扫描。',4)
 if(zone===3)launchWave('med',[[92,43],[96,32],[105,41,true],...(q.cargo?[[95,40,false,4]]:[])])
 if(zone===11&&(q.med||q.cargo))launchWave('pass',[[31,60],[77,60]])
 if(zone===4&&!wave.core){
  hp=Math.min(100,hp+45)
  uplink=7;comms.play('core');launchWave('core',[[43,21,false,4],[67,21,false,4],[49,8,true],[61,7],[56,18]])
  save('聚变核心　·　关闭两侧冷却回路')
 }

 if((zone===12||zone===5)&&!wave.bay)say('救生舱仍在牵引缆上。老方，去窗前把它放走。',5)
 if(zone===12||zone===5)launchWave('bay',[[84,12],[95,6],[98,16,true]])
}
function equip(next){
 if(next===(blade?2:solid?3:1))return
 if(!blade){if(solid)rounds=ammo;else charge=ammo}
 blade=next===2;solid=next===3
 if(!blade)ammo=solid?rounds:charge
 reload=ammo||blade?0:1
 keys.delete('Lens');focus=0;fire=false;cut=false;chain=drawn=swing=0;lastSlice=-5;recoil=0;cd=.19
 sound.draw(blade)
}
window.addEventListener('wheel',e=>{
 if(falling||filmRun.mode)return
 if(atHome31){if(mode==='play')cabin.wheel(e.deltaY);return}
 if(mode==='play'&&!clip&&opening<0&&stage!==5&&e.deltaY&&drawn>.29)equip(((blade?1:solid?2:0)+(e.deltaY>0?1:2))%3+1)
})
function wound(target,front,n){
 if(filmRun.mode)filmRun.hits[blade?1:solid?2:0]++
 const leap=blade&&boots.height>.2
 target.hp=Math.max(0,target.hp-n-(leap?2:0));boots.strike(!target.hp,leap,target);hit=.12;target.flash=.12
 debris.burst(front,19,true,false,target.g.position.y,blade?pos:null);sound.crack(front)
 if(target.hp)return
 if(blade)bladeKills++
 kills++;shake=.14;debris.burst(front,50,true,true,target.g.position.y);tone(88,.33,26,.13,'triangle')
 sound.cry(target.g.position,'fall',target.size>1);fallen.kill(target,pos,front,blade?2:solid?3:1,(p,dx,dz)=>nav.move(p,p.x+dx,p.z+dz))
 recycle(target);bugs.splice(bugs.indexOf(target),1)
}
function sweep(){
 const facing=new V(-Math.sin(yaw),0,-Math.cos(yaw))
 let count=0
 for(const b of [...bugs]){
  const p=b.g.position
  if(Math.abs(p.y-feet.y)>1.14||b.body.position.y>1.85)continue
  const delta=p.clone().sub(feet);delta.y=0
  if(delta.length()>2.52+b.size*.57||delta.normalize().dot(facing)<(chain===3?-.12:.23)||!nav.bladeLine(feet,p))continue
  const point=p.clone();point.y+=.79*b.size
  const v=point.clone().sub(pos)
  ray.camera=cam;ray.set(pos,v.clone().normalize());ray.far=Math.max(0,v.length()-.32)
  if(ray.intersectObject(shipWorld.deck,true).some(h=>{if(!h.object.isMesh||(h.object.material.transparent&&!h.object.userData.barrier))return false;for(let o=h.object;o;o=o.parent)if(!o.visible)return false;return true}))continue
  b.g.updateWorldMatrix(true,true)
  const surface=ray.intersectObject(b.g,true).find(h=>h.object.isMesh&&!h.object.material.transparent)
  if(surface)point.copy(surface.point).addScaledVector(ray.ray.direction,-Math.min(.08,surface.distance*.23))
  else point.lerp(pos,Math.min(.76,1.34*b.size/Math.max(.05,v.length())))
  wound(b,point,chain===3?3:2);count++
 }
 if(count){shake=.17;sound.slash(true);say('弧光　 /　'+chain+' 连斩　·　命中 '+count,.47)}
}
function shoot(){
 if(blade){
  if(cd>0||stage===5||drawn<.19)return
  if(filmRun.mode)filmRun.shots[1]++
  previousGap=(time-lastSlice)/.53
  chain=time-lastSlice<.88?chain%3+1:1;lastSlice=time
  swing=.53;cut=true;cd=chain===3?.74:.53
  sound.slash(false);return
 }
 if(cd>0||reload||stage===5)return
 if(filmRun.mode){filmRun.shots[solid?2:0]++;if(focus>.48)filmRun.scoped++}
 cd=solid?.238:.125;ammo--;recoil=1;shake=Math.max(shake,solid?.153:.076)
 if(solid)sound.tempest()
 else sound.pulse()
 if(!ammo)reload=1.18
 cam.rotation.set(pitch,yaw,0)
 cam.getWorldDirection(dir)
 scene.updateMatrixWorld()
 ray.set(pos,dir);ray.camera=cam;ray.far=32
 const wall=ray.intersectObject(shipWorld.deck,true).find(h=>{
 if(!h.object.isMesh||(h.object.material.transparent&&!h.object.userData.barrier))return false
 for(let o=h.object;o;o=o.parent)if(!o.visible)return false
 return true
 })
 let near=wall?.distance??32,target
 for(let b of bugs){
 if(!b.g.visible)continue
 let v=b.g.position.clone().add(new V(-Math.sin(b.body.rotation.z)*.78*b.size,b.body.position.y+Math.cos(b.body.rotation.z)*.78*b.size,0).applyQuaternion(b.g.quaternion)).sub(pos),d=v.dot(dir)
 if(d<0||d>near+.22)continue
 if(v.addScaledVector(dir,-d).length()<b.size*.85+.08){near=d;target=b}
 }
 const special=hive.trace(ray.ray,near,q,sector(feet))
 if(special){near=special.d;target=null}
 let dest=pos.clone().addScaledVector(dir,near)
 const source=(solid?thunder.view:hand).localToWorld(new V(0,0,solid?-.602:-.674))
 const front=target?dest.clone().addScaledVector(dir,-Math.min(near*.54,1.03*target.size)):dest
 debris.arc(source,front,!!target||!!special,solid)
 if(special){
  const o=special.entity
  if(o===hive.b&&!o.open){sound.spark(dest);debris.burst(dest,7);return}
  hit=.13;o.hp--;boots.strike(!o.hp);o.flash=.1
  if(o===hive.b&&o.hp===21){comms.play('guard');tone(104,.87,49,.16,'sawtooth');sound.cry(dest);shake=.19};debris.burst(dest,9,true);sound.crack(dest)
  if(!o.hp){
   kills++;shake=.28;debris.burst(dest,64,true,true)
   if(o===hive.b){
    sound.cry(dest,'fall',true);q.slain=true;beginStory('fall');tone(310,1.6,32,.15,'triangle')
    say('母体脱落　·　接入北侧控制台 D',4)
   }else{
    if(hive.guards.includes(o)){
     o.g.visible=false;say('护囊破裂');return
    }
    q['sac'+hive.pods.indexOf(o)]=true
    hp=Math.min(100,hp+12);say('孢囊清除　·　机体恢复 12')
   }
  }
 }else if(target){
 wound(target,front,solid?2:1)
 }else if(wall){debris.scar(wall,solid);debris.burst(dest.clone().addScaledVector(dir,-.04),16);sound.spark(dest)}
}

function finishIntro(){
 flash.position.set(0,0,-1.2);flash.intensity=0
 opening=-1;movie.restore();score.cut();comms.clear();gesture(0,-1,0,0,0);cam.fov=70;cam.rotation.set(pitch,yaw,0);pos.copy(feet);pos.y+=1.62
 hand.position.set(.256,-.243,-.872);hand.rotation.set(.074,.138,-.045)
}
function cue(t,dt,end){
 const lines=end?finale:cues
 lines.forEach(([start,id],i)=>{
  if(t<start&&t+dt>=start){score.chord(end?Math.min(2,i):Math.min(6,i),end);comms.play(id);if(id==='breach')sound.alarm('breach');if(id==='power35'){tone(136,.14,47,.18);tone(1500,.11,240,.047,'triangle')}}
 })
}
import {film41 as filmRun,turn41,controls41} from './screen41'
import {journals} from './kiosk'
const pending55='e9-scene60'
const picker55=scenePicker((id,watch)=>{
 if(mode!=='home'||filmRun.mode||scene55){
  const cut=JSON.stringify([id,watch,invulnerable?-1:difficulty])
  try{sessionStorage.setItem(pending55,cut)}
  catch{location.hash='e9-cut='+encodeURIComponent(cut)}
  location.reload();return
 }
 scene55=id;customLevel=true
 if(watch)$('watch41').click()
 else launch('cut55')
},()=>filmRun.done?'done':filmRun.mode?filmRun.paused?'pause':'run':'')
$('options60').prepend($('pick55'))
function takeControl61(){
 // Pause neither the world nor an ongoing animation, and never reconstruct
 // the fight. Drop only the virtual operator's controls on this same frame.
 log60=secondary61;log60.fresh();scene55=''
 last=performance.now();remainder41=0
 steer52=track=goal41=dodge=logField=null
 fire=cut=false;keys.clear();lensStart=-1
 if(atHome31)cabin.takeControl61()
 else if(opening<0&&!clip&&stage!==5)refresh()
 // Only valid restart points enter the separate save. A dormant campaign
 // slot must never be copied across, including in the introductory shots.
 const point=cp=>cp?{...cp,difficulty,density:difficulty,invulnerable}:null
 const record=decode60(JSON.stringify({game:'E9-NE01',version:1,deck:point(checkpoint),cabin:point(watchedCabin61)}))
 if(record)log60.restore(record)
 checkpoint=log60.deck
 watchedCabin61=null
 const msg=$('transfer61')
 msg.hidden=false
 msg.textContent='已接管　 /　 '+(invulnerable?'无敌':levels[difficulty])+'　·　独立存档'
 setTimeout(()=>{msg.hidden=true},2700)
 if(!document.pointerLockElement&&!cabin?.inside()&&!cabin?.complete())
   canvas.requestPointerLock?.()?.catch(()=>say('右键拖动视角，轻点切换全息镜'))
 tone(472,.092,793,.069,'triangle')
}
const endShow=controls41(()=>{
 watchedCabin61=null
 launch(scene55?'cut55':'new')
},v=>{if(ac){if(v)ac.suspend();else ac.resume()}},()=>mode==='play'&&!document.querySelector('dialog[open]')&&!falling,takeControl61)
window.playback41=filmRun
const reel=['echo','queen','fall','beacon','release']
const mission=['awake','log0','suppression','card','log1','log5','hoist','cargo','sample','log2','log3','med','west','east','cold','pilot','log4','rescue']
let steer52=null
let chapter=0,goal41=null,track=null,nextMove=0,ignoreUntil=0,until=0,logField=null,arrived41=0,gun41=1
let dodge=null,evadedRing=false
function evade41(){
 const ring=hive.mark,red=ring.left>ring.duration*.3
 if(!red)evadedRing=false
 // Plan a clear sidestep, favouring cover on the same deck over a blind retreat.
 if(red&&!evadedRing&&ring.g.position.distanceTo(feet)<ring.g.scale.x+.17){
  let best=-Infinity
  for(let j=0;j<16;j++){
   const a=yaw+j*Math.PI/8
   const to=feet.clone().add(new V(Math.cos(a),0,-Math.sin(a)).multiplyScalar(ring.g.scale.x+.93))
   if(!nav.line(feet,to)||nav.locate(to.x,to.z,to.y)<0)continue
   const score=Math.abs(Math.cos(a-yaw))-.24*(ring.zone===4?Math.hypot(to.x-66,to.z-7.1):0)
   if(score>best){dodge={to,limit:time+1.24};best=score}
  }
  evadedRing=true;filmRun.dodges++
 }
 if(!dodge&&!red){
  for(const o of venom.pool){
   if(!o.g.visible)continue
   const v=feet.clone().sub(o.g.position);v.y+=1.2
   const eta=v.dot(o.v)/o.v.lengthSq()
   if(eta<.16||eta>.77||v.addScaledVector(o.v,-eta).length()>.64)continue
   for(let side of [-1,1]){
    const to=feet.clone().add(new V(o.v.z,0,-o.v.x).normalize().multiplyScalar(1.36*side))
    if(nav.line(feet,to)&&nav.locate(to.x,to.z,to.y)>=0){
     dodge={to,limit:time+.46};filmRun.dodges++;break
    }
   }
   break
  }
 }
 if(!dodge)return false
 if(feet.distanceTo(dodge.to)<.18||time>dodge.limit){
  if(red&&ring.g.position.distanceTo(feet)>ring.g.scale.x)filmRun.clearances++
  dodge=null;goal41=null;return false
 }
 // Move in world space while keeping the sight on the target.
 const a=Math.atan2(feet.x-dodge.to.x,feet.z-dodge.to.z)-yaw
 keys.clear();keys.add('ShiftLeft')
 if(Math.abs(Math.sin(a))>.383)keys.add(Math.sin(a)>0?'KeyA':'KeyD')
 if(Math.abs(Math.cos(a))>.383)keys.add(Math.cos(a)>0?'KeyW':'KeyS')
 return true
}

function follow41(dt){
 steer52=null
 if(filmRun.montage){
  const id=reel[chapter++]
  if(id==='release'){stage=5;song.departure();delay=epilogue;void readyCabin(false)}
  else{
   if(id==='queen'||id==='fall'){q.west=q.east=true;hive.reset(q)}
   if(id==='beacon')q.slain=true
   beginStory(id)
  }
  return
 }
 const k=mission[chapter],p=feet
 keys.clear();fire=false
 function face(x,y,z,quick=false){
  const a=Math.atan2(p.x-x,p.z-z),b=Math.atan2(y-p.y-1.62,Math.max(.22,Math.hypot(x-p.x,z-p.z)))
  yaw=turn41(yaw,a,dt,quick);pitch=turn41(pitch,b,dt,quick)
  return Math.abs(Math.atan2(Math.sin(a-yaw),Math.cos(a-yaw)))+Math.abs(pitch-b)
 }
 if(!k)return
 const journal=k.startsWith('log')
 if(q[k]||journal&&filmRun.history.includes(k)){
  chapter++;track=goal41=logField=null;arrived41=0;nextMove=time+(k==='awake'?1.87:.55)
  return
 }
 if(!journal)selected=k
 if(sync||time<nextMove)return
 const boss=k==='cold'&&!q.slain
 if(boss){
  filmRun.mark('母体')
  equip(1)
  const aim=hive.b.guards[0]||{x:56,y:4.45,z:12}
  const err=face(aim.x,aim.y,aim.z,true)
  fire=err<.048&&(hive.b.guards.length>0||hive.b.open)
  if(!evade41()&&fire&&hive.b.hp>=24&&!reload)keys.add('KeyZ')
  if(!hive.b.open&&!hive.b.guards.length&&ammo<15&&!reload)reload=1
  return
 }
 let enemy=null,range=k==='cold'?30:10
 if(time>=ignoreUntil)for(const b of bugs){
  const a=b.g.position,d=p.distanceTo(a)
  if((!b.active&&d>2.55)||d>=range||Math.abs(a.y-p.y)>1.3||!nav.line(p,a))continue
  enemy=b;range=d
  if(track===b&&d<5)break
 }
 if(enemy){
  const a=enemy.g.position
  if(track!==enemy){
   track=enemy;until=time+3.4;goal41=null
   gun41=!filmRun.hits[0]?1:!filmRun.hits[1]&&!enemy.cling?2:!filmRun.hits[2]?3:[1,3,1,2,3][kills%5]
  }
  if(!enemy.cling&&range<2.5)gun41=2
  if(enemy.cling&&gun41===2)gun41=1
  equip(gun41)
  const err=face(a.x,a.y+enemy.body.position.y+Math.cos(enemy.body.rotation.z)*.78*enemy.size,a.z,true)
  if(blade&&range>2.29&&err<.24)keys.add('KeyW')
  if(reload&&range<6&&err<.35&&nav.line(p,p.clone().add(new V(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(.94))))keys.add('KeyS')
  if(!evade41()&&!blade&&err<.12&&range>6.7&&!reload)keys.add('KeyZ')
  fire=blade?err<.59&&range<2.97:err<Math.min(.35,.68/range)
  if(keys.has('KeyZ')&&focus<.52)fire=false
  if(!blade&&range>6&&ammo%3===0&&cd>-.085)fire=false
  if(time>until){ignoreUntil=time+1.8;track=null}
  return
 }
 if(evade41())return
 if(track){
  track=null;nextMove=time+.21
  if(!blade&&ammo<capacity()*.38&&!reload)reload=1
  return
 }
 filmRun.mark('→ '+k)
 const d=o=>Math.hypot(p.x-o[0],p.z-o[1])
 if(journal&&!logField){
  const [x,z,r]=journals[Number(k.slice(3))]
  logField=nav.flow(nav.nearest(x+1.3*Math.sin(r),z+1.3*Math.cos(r),0))
 }
 const path=journal?nav.path(nav.locate(p.x,p.z,p.y),logField):guide.path(p,k)
 const nearby=journal?wreck.log(p)?.[4]===k:nearTask()===k
 if(nearby&&(!path.length||path.length===1&&d(path[0])<.62||journal&&d(journals[Number(k.slice(3))])<1.73)){
  const a=actions[k]
  face(a.x,a.y,a.z)
  if(k==='cold'&&bugs.some(b=>b.home===4))return
  if(!arrived41){arrived41=time;if(k==='sample'){scan=4;sound.scan()}}
  if(time-arrived41>(k==='sample'?1.52:.63)&&!comms.key){
   if(journal)beginStory(k)
   else interact()
  }
  return
 }
 if(!path.length)return
 if(!goal41||d(goal41)<.16||time>until){
  goal41=path.find(o=>d(o)>.31)||path.at(-1);until=time+.86
 }
 const [x,z,y]=goal41,dist=d(goal41)
 const ahead=path.find(o=>d(o)>1.65)||path.at(-1)
 const look=ahead&&dist<1.42?ahead:goal41
 face(look[0],p.y+1.62+Math.max(-.31*dist,Math.min(.31*dist,(y-p.y)*.53-.052*dist)),look[1])
 const angle=Math.atan2(p.x-x,p.z-z)-yaw
 steer52=[-Math.sin(angle),-Math.cos(angle),Math.cos(angle)]
 if(dist>2.1&&k!=='awake'&&Math.cos(angle)>.85)keys.add('ShiftLeft')
}


function advance(dt){
 if(mode!=='play')return
 comms.broadcast.tick(dt)
 if(falling){
  if(obituary.step(dt,comms,tone)){
   falling=false;obituary.close();comms.clear()
   if(atHome31)cabin.retry41()
   else stop('dead')
  }
  return
 }
 if(filmRun.mode){
  filmRun.elapsed+=dt
  if(atHome31){
   if(cabin.follow(dt,selectDeck,readyCabin))endShow()
   if(window.loading||filmRun.done)return
  }else if(clip||opening>=0||stage===5)filmRun.mark(clip?.id||(opening>=0?'opening':'departure'))
  else {follow41(dt);if(window.loading||clip||stage===5)return}
 }
 if(atHome31){cabin.update(dt);if(cabin.defeated())down41();return}
 comms.tick(dt)
 if(opening<0&&stage!==5&&(q.awake||filmRun.mode)){
  paTime+=dt
  bridgePA.update(paTime,dt,feet.x,0,clip?'cut':'',false,q,false,$('chart').classList.contains('big')||document.body.classList.contains('clean'))
 }else bridgePA.pause()
 if(clip){
  const {id,t}=clip
  if(actions[id]){
   const a=actions[id]
   if(id==='suppression')for(let when of [1.59,2.19,2.79,3.39,3.99,4.59])if(t<when&&t+dt>=when)sound.leak(feet,1.4)
   a.keys.forEach((_,i)=>{
    const when=a.start+i*a.interval
    if(t<when&&t+dt>=when){
     tone(504+30*i,.084,856,.079)
     if(id==='suppression'){sound.leak(feet,1);tone(137,.56,92)}
    }
   })
   clip.t+=dt
   if(clip.t>=a.duration)finishStory()
   return
  }
  const [,,duration,lines]=chapters[id]
  for(const [i,[s,key]] of lines.entries())if(t<s&&t+dt>=s){
   score.chord(id==='queen'?2:id==='echo'?i:2-i,id==='beacon');comms.play(key)
  }
  if(id==='fall'&&t<2.52&&t+dt>=2.52){sound.cry(feet,'fall',true);tone(112,2.8,24,.29);score.chord(2,false)}
  if(id==='beacon')for(let s of [9.75,10.63])if(t<s&&t+dt>=s)tone(748,.25,998,.065)
  if(id==='echo')for(let s=4.38;s<12.4;s+=.84)if(t<s&&t+dt>=s)tone(96,.23,35,.17)
  clip.t+=dt
  if(clip.t>=duration)finishStory()
  return
 }
 if(opening>=0){
  if(opening<17.35&&opening+dt>=17.35){sound.door(feet);tone(67,1.12,244,.04)}
  cue(opening,dt,false);opening+=dt
  if(opening>=prologue)finishIntro()
  return
 }
 if(stage===5){
  cue(epilogue-delay,dt,true)
  if(delay>epilogue-2.74&&delay-dt<=epilogue-2.74){sound.launch();tone(62,2.4,260,.07,'triangle')}
  delay-=dt;time+=dt
  if(delay<=0)arrive()
  return
 }
 uplink=Math.max(0,uplink-dt)
 if(black>0)black=Math.max(0,black-dt)
 quiet+=dt
 if(quiet>6+difficulty&&hp<100)hp=Math.min(100,hp+dt*(4-.6*difficulty))

time+=dt;shake=Math.max(0,shake-dt);debris.update(dt);fallen.update(dt,feet);cd-=dt;ttl-=dt;scan=Math.max(0,scan-dt);hurt=Math.max(0,hurt-dt);hit-=dt;recoil=Math.max(0,recoil-dt*8)
 if(reload>0){reload=Math.max(0,reload-dt);if(!reload){ammo=capacity();tone(930,.12,480)}}
 let x=+keys.has('KeyD')-+keys.has('KeyA'),z=+keys.has('KeyS')-+keys.has('KeyW')
 let speed=keys.has('ShiftLeft')?5.4:3.18
 if(filmRun.mode&&steer52){[x,z]=steer52;speed*=.77+.23*steer52[2]}
 if(x||z){
 let step=dt*speed/Math.hypot(x,z)
 let before=feet.clone()
 nav.move(feet,feet.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*step,feet.z+(z*Math.cos(yaw)-x*Math.sin(yaw))*step,
  (p,x,z)=>(!(time-q.awakeAt<.59&&z<69&&Math.abs(x-56)<1&&p.z>=69))&&permits(bugs,x,z,p.y,p.x,p.z))
 travel+=feet.distanceTo(before)
 if(boots.grounded){let prev=walk;walk+=dt*speed*2.8;if(Math.floor(walk/Math.PI)!==Math.floor(prev/Math.PI)){tone(75,.11,30,.07);sound.step()}}
 
 }
 boots.tick(dt,feet.y)
 pos.copy(feet);pos.y+=1.62+boots.offset+Math.sin(walk)*(filmRun.mode?.009:.035);cam.rotation.set(pitch+recoil*.012+shake*.055*Math.cos(96*time),yaw,shake*.089*Math.sin(73*time))
 stress58.step(dt,actionTime>0||sync?0:sector(feet)===4?1.19:.96)
 stress58.apply(cam,(1-focus)*(filmRun.mode?.48:1))
 hand.position.set(.256+Math.sin(walk*.5)*.014,-.243+.01*Math.sin(time*2)+Math.sin(walk)*.012,-.872+recoil*.049)
 let tilt=reload?Math.sin(Math.PI*Math.min(1,reload)):0
 hand.rotation.set(.074+recoil*.087+tilt*.16,.138+tilt*.19,-.045+tilt*.61)
 actionTime=Math.max(0,actionTime-dt)
 torch.shadow.autoUpdate=graphics.torch;torch.shadow.intensity=+graphics.torch
 const pose=gesture(time,-1,scan,actionTime,reload)
 hand.position.y+=boots.kick-tilt*.055-.058*pose
 const calm=marker.relax(dt,nearTask(),!filmRun.mode&&!blade&&focus<.01&&!fire&&!reload&&cd<0&&!bugs.some(b=>b.active))
 hand.position.y-=calm*.151
 hand.position.x+=pose*.071+calm*.049
 hand.rotation.x-=calm*.113
 hand.rotation.z-=pose*.14
 const magnify=!blade&&(keys.has('KeyZ')||keys.has('Lens'))&&!reload&&pose<.1
 focus+=((magnify?1:0)-focus)*(1-Math.exp(-dt*17))
 if(focus<.001)focus=0
 const lens=focus*focus*(3-2*focus)
 cam.fov=70-26*lens
 if(lens>0){
  hand.rotation.set(hand.rotation.x*(1-lens),hand.rotation.y*(1-lens),hand.rotation.z*(1-lens))
  hand.position.lerp(new V(0,-.202,-.727+recoil*.012),lens)
 }
 $('aim').style.opacity=String(hit>0?1:1-lens)
 syncGear(solid,ammo,reload,pose,recoil,lens)
 shipWorld.locks.step(feet,bugs,dt,sound);shipWorld.stepGates(time,q)
 drawn+=dt;swing=Math.max(0,swing-dt)
 if(cut&&swing<=.29){cut=false;sweep()}
 if(fire)shoot()
 if(clip)return
 // Reuse the same local light for the soft reflection from the suit.
 const power=recoil*recoil*(solid?34:13)
 if(power>.26){
  flash.position.set(0,0,-1.2);flash.color.set(solid?0xff9036:0x52daff);flash.intensity=power
 }else{
  flash.position.set(-.22,.10,blade?-.10:-.45)
  flash.color.set(0xddebff);flash.intensity=blade?.36:.47
 }
 pulse.visible=recoil>.27;pulse.material.opacity=recoil*1.45

 encounter()
 if(sync){
  if(feet.distanceTo(new V(88,0,46.7))>6){sync=0;say('离开范围　·　返回 B1 重新扫描')}
  else{
   let n=Math.ceil(sync/.72)
   sync=Math.max(0,sync-dt)
   if(Math.ceil(sync/.72)<n)tone(610,.14,810,.07,'triangle')
   if(!sync)interact(true)
  }
 }
 if(time>=flowAt&&bugs.length){
  flow=nav.flow(nav.locate(feet.x,feet.z,feet.y),flow);flowAt=time+.26
 }
 const playerZone=sector(feet)
 hive.step(feet,playerZone,dt,q,sound,tone,n=>{
  hp=shielded61()?100:Math.max(0,hp-n);hurt=.51;quiet=0;shake=.21
 })
 if(!hp){down41();return}
 venom.tick(dt,feet,nav,p=>{boots.track(feet.x,feet.z,yaw,p,0,true);hp=shielded61()?100:Math.max(0,hp-(difficulty===2?14:10));hurt=.39;quiet=0;shake=.16;sound.crack(feet)},(...args)=>debris.burst(...args),boots.height)
 if(!hp){down41();return}
 let chasing=0
 bugs.sort((a,b)=>a.g.position.distanceToSquared(feet)-b.g.position.distanceToSquared(feet))
 for(let b of bugs){
  let a=b.g.position,dist=feet.distanceTo(a),cell=nav.locate(a.x,a.z,a.y)
  const homeFight=b.home===4&&playerZone===4
  const outsideCore=!q.cold&&((b.home===4)!==(playerZone===4))
  b.active=!outsideCore&&chasing<7+difficulty*2&&(homeFight||dist<(b.home===playerZone?31:13))
  if(b.active)chasing++
  b.g.visible=dist<37
  b.outline((scan>0&&dist<31)||(uplink>0&&b.home===4))
  if(b.cling){
   if(!b.drop&&(b.flash>0||(feet.y<1&&dist<8.4&&nav.line(a,feet)))){
    wave.ambush=true;b.drop=.98;sound.cry(new V(a.x,3,a.z))
   }
   if(b.drop>0){
    b.drop=Math.max(0,b.drop-dt)
    const u=Math.max(0,1-b.drop/.65)
    b.body.rotation.z=Math.PI*(1-u*u*(3-2*u))
    b.body.position.y=3.61*(1-u*u)
    repel(b,feet,(x,z)=>nav.locate(x,z,a.y)>=0)
    if(!b.drop){b.cling=false;b.cd=.54;sound.crack(a)}
   }else b.body.position.y=3.54+.065*Math.sin(time*4)
   continue
  }
  if(!flow||flow[cell]<0||!b.active)continue
  let delta=feet.clone().sub(a)
  let visible=dist<10&&nav.line(a,feet)
  if(b.kind==='bile'){
   b.spitCD-=dt
   if(b.spitWind>0){
    b.spitWind=Math.max(0,b.spitWind-dt)
    b.g.rotation.y=Math.atan2(delta.x,delta.z)
    b.sack.scale.setScalar(1.12+.14*Math.sin(time*21))
    b.eyes.material.opacity=1.8;boots.track(feet.x,feet.z,yaw,a,b.spitWind)
    if(!b.spitWind){if(visible)venom.spit(b,b.spitTarget);sound.spark(a);b.spitCD=3.1}
    continue
   }
   if(visible&&dist>3&&b.spitCD<=0){b.spitTarget=feet.clone();b.spitTarget.y+=1.18;b.spitWind=.76;sound.cry(a,'strike');continue}
  }
  if(!visible){
   let n=cell
   for(let j=0;j<6;j++){
    const next=flow[n]
    let [x,z,y]=nav.point(next),p=new V(x,y,z)
    if(j&&!nav.line(a,p))break
    n=next;delta=p.sub(a)
   }
  }
  let last=a.clone()
  delta.y=0;b.click-=dt
  if(!b.heard&&dist<10){b.heard=true;sound.cry(a,'alert',b.size>1)}
  const winding=b.wind
  const clamp=v=>{
   const x=v.x,z=v.z;v.copy(last)
   nav.move(v,x,z)
   repel(b,feet,(x,z)=>nav.locate(x,z,v.y)>=0,last.x,last.z)
  }
  const landed=pursue(b,delta,visible?dist:20,dt,bugs,clamp,tone,nav)
  if(!winding&&b.wind)sound.cry(a,'strike',b.size>1)
  if(b.wind&&visible)boots.track(feet.x,feet.z,yaw,a,b.wind,false,b.size<=1.04&&b.kind!=='carrier')
  const pace=a.distanceTo(last)/Math.max(.001,dt)
  if(!b.wind&&b.click<0&&dist<14&&pace>.12){b.click=.115+.32/Math.max(1,pace)+rnd()*.052;sound.scuttle(a,b.size>1)}
  if(landed&&visible&&!boots.dodge(b)){
   boots.track(feet.x,feet.z,yaw,a,0,true)
   quiet=0;hurt=.52;shake=.27;sound.crack(a);hp=shielded61()?100:Math.max(0,hp-Math.round((b.kind==='dart'?6:b.size>1?15:9)*(difficulty===2?1.25:1)));tone(145,.28,29,.15,'sawtooth')
   if(!hp){down41();return}
  }
 }

}
function draw(){
 const overlay=mode==='play'&&!falling&&!document.body.classList.contains('clean')&&!$('chart').classList.contains('big')&&(!atHome31||cabin.visible60())
 pilot.draw(overlay&&!filmRun.mode&&atHome31&&cabin.prompts())
 boots.draw(overlay&&!filmRun.mode&&!clip&&opening<0&&(atHome31||stage!==5)&&(!atHome31||cabin.visor()))
 speaker58(renderer,comms,overlay,!atHome31&&opening<0&&stage!==5&&!clip)
 if(falling){obituary.draw(renderer);return}
 sound?.bladeActive(mode==='play'&&blade&&!clip&&opening<0&&stage!==5)
 echoFrame(mode==='play'&&clip?.id==='echo'?'echo':'',clip?.t||0,document.body.classList.contains('clean'))
 mirror.material.uniforms.seconds.value=time||0
 if(mode!=='play'){menuFrame(performance.now()/1000);return}
 if(atHome31){cabin.draw();return}
 map31($('chart').classList.contains('big')&&!clip&&opening<0&&stage!==5,false,feet.x,feet.z,yaw,$('zone').textContent,$('goal').textContent)
 if(clip){
  thunder.view.visible=hand.visible=false;edge(false,time,0,chain,walk,0);gesture(0,-1,0,0,0)
  if(actions[clip.id]){
   flash.color.set(0xacd8ff);flash.position.set(.18,.12,-.165);flash.intensity=.116
   perform(clip,cam,gesture,movie,display,scene,shipWorld,time,q,quality,time-cargoTime)
   return
  }
  showStory(clip,movie,display,quality,scene,shipWorld,time,q,time-cargoTime)
  return
 }
 thunder.view.visible=solid&&stage!==5&&opening<0
 hand.visible=!solid&&!blade&&stage!==5&&opening<0
 edge(blade&&stage!==5&&opening<0,time,Math.min(2,(time-lastSlice)/.53),chain,walk,drawn,previousGap)
 cryo(opening)
 const ending=stage===5?epilogue-delay:0
 if(opening>=0||stage===5){
  if(stage===5)gesture(ending,-1,0,Math.max(0,.86-ending*.39),0)
  else if(opening>=14.98&&opening<23.7){
   gesture.shade(opening-14.98)
   flash.position.set(-.21,.18,-.07);flash.color.set(0xffeed4);flash.intensity=.62
  }
  else gesture(opening>=35.7?opening-18:opening,opening>=35.7?opening-18:-1,0,0,0)
  if(opening<14.98||opening>=23.7){flash.position.set(0,0,-1.2);flash.intensity=0}
  const outer=movie.draw(opening>=0?opening:ending,stage===5,cam)
  if(opening>=7.72&&opening<9.94){ship.userData.depart(renderer,opening,true);return}
  if(stage===5&&ending>=.85&&ending<15.6){ship.userData.depart(renderer,ending);return}
  if(stage===5&&ending>=15.6){lastShot??=farewell();lastShot(renderer,ending-15.6);return}
  if(outer==='jia'){jia(renderer,opening-23.7,false,comms.mouth);return}
  if(outer){renderer.render(titleScene,outer);return}
  // Shoot the actual fusion deck. Do not start the encounter or mutate boss AI.
  if(opening>=9.94&&opening<14.98){
   const t=opening-9.94
   cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
   wreck.draw(pos,t,quality,null);shipWorld.update(pos,t,q,0,0,quality)
   hive.teaser(pos,t)
   display(scene,cam,0,0,0,quality,cam.position.distanceTo(new V(56,4.45,12))-1.34,.011)
   return
  }
  const clock=opening>=0?opening:time
  hive.draw(pos,clock,q)
  wreck.draw(pos,clock,quality,null)
  shipWorld.update(pos,clock,q,time-cargoTime,Math.max(0,ending-1.32),quality)
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  const focusZ=ending?cam.position.distanceTo(new V(118+Math.max(0,ending-2.63)**2*1.11,3.7+Math.max(0,ending-2.63),11)):
    opening<9.94?T.MathUtils.lerp(3.2,13.5,T.MathUtils.smoothstep(opening,5.26,6.98)):
    opening<14.98?cam.position.distanceTo(new V(56,4.45,12)):T.MathUtils.lerp(.64,6,T.MathUtils.smoothstep(opening,15.7,17.6))
  display(scene,cam,0,0,0,quality,focusZ,opening>29?.003:opening>14?.0014:.132,opening>=14.98&&opening<23.7?opening-14.98:-1)
  return
 }
 song.play(!!comms.key,bugs.some(b=>b.active)||sector(feet)===4&&!q.slain)
 wreck.draw(pos,time,quality,sound)
 shipWorld.update(pos,time,q,time-cargoTime,ending,quality)
 shipWorld.stations(q,null,time)
 
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 selected=guide.update(feet,cam,yaw,q,bugs,scan||uplink,selected)
 if(uplink>0)$('switch').textContent='佳佳　/　敌情共享　'+uplink.toFixed(1)+' s'
 let k=nearTask()
 const danger=hive.draw(feet,time,q),boss=hive.b,fight=sector(feet)===4&&q.east&&q.west&&!q.slain
 $('boss').hidden=!fight
 $('risk').hidden=!danger
 if(fight){
  $('health').style.width=boss.hp/42*100+'%'
  $('phase').textContent=boss.guards.length?'护囊屏障　/　剩余 '+boss.guards.length:(boss.hp>21?'母体':'母体 · 狂暴')+(boss.open?'　/　眼核暴露':'　/　骨甲闭合')
  $('goal').textContent=boss.guards.length?'击破两侧浮空护囊':'摧毁母体眼核'
  $('switch').textContent=boss.guards.length?'护囊为母体提供保护':'眼核发亮时攻击　·　离开红圈'
  $('arrow').style.opacity='0';$('pointer').textContent=''
  k=null
 }
 const pressure=bugs.some(b=>b.active&&!b.cling&&Math.abs(b.g.position.y-feet.y)<1.2&&b.g.position.distanceToSquared(feet)<18)
 const use=$('use')
 const close=k||Object.keys(targets).find(id=>!(id==='awake'&&q.awake)&&inReach(feet,id))
 marker.show(cam,feet,selected,k,q,scan,time,!pressure&&!filmRun.mode&&!fight&&!sync&&!focus&&!$('chart').classList.contains('big')&&!(k==='cold'&&bugs.some(b=>b.home===4)))
 use.hidden=!close||!!sync||fight||pressure&&!k
 if(!use.hidden){
  const [, , ,name,id]=targets[close],needScan=k==='sample'&&!scan,blocked=k==='cold'&&bugs.some(b=>b.home===4)
  const hint=!k?(q[close]?'✓　操作完成':'尚未解锁　·　Tab 查看任务'):blocked?'清除入侵体　<b>Q</b>定位':'按<b>'+(needScan?'Q':'E')+'</b>'+(k==='sample'&&!needScan?'接入并提取脉搏':name)
  const html='<small>'+id+'</small>'+hint
  if(use.innerHTML!==html)use.innerHTML=html
 }
 if(!k&&!pressure&&!fight&&!sync&&wreck.log(feet)){
  use.hidden=false
  use.innerHTML=`<small>${logo.replace('<svg ','<svg width="19" height="19" style="background:white;border-radius:50%" ')} E9</small>按<b>E</b>读取值班记录`
 }
 $('msg').textContent=ttl>0?notice:''
 $('ecg').hidden=!sync
 
 if(sync){
  $('trace').style.width=(1-sync/3.6)*100+'%'
  $('goal').textContent='B1　提取脉搏　'+Math.round((1-sync/3.6)*100)+'%'
  $('msg').textContent='保持在 B1 六米内　·　'+feet.distanceTo(new V(88,0,46.7)).toFixed(1)+' m'
 }
 $('ammo').textContent=scan?scan.toFixed(1)+'s':'就绪'
 $('charge').classList.toggle('active',scan>0)
 $('threat').hidden=!bugs.some(b=>b.active&&b.spitWind>.05)||danger
 $('hintBlade').hidden=blade||bladeKills>0||kills>8||!difficulty||!!comms.key||!bugs.some(b=>b.active&&b.g.position.distanceTo(feet)<5.5)
 $('kit').textContent=(invulnerable?'无敌':levels[difficulty])+'　/　'+(blade?'02 弧光　·　1 / 3 切换':solid?'03 惊雷　·　'+(reload?'装填中':ammo+' / 12'):'01 破晓　·　2 弧光　3 惊雷')+'　 /　击破 '+kills
 $('kit').classList.toggle('lit',blade)
 if(fight&&blade)$('switch').textContent='母体悬空　·　按 1 切回破晓'
 $('hp').textContent=Math.ceil(hp);$('red').style.opacity=String(hurt*1.8)
 $('scan').style.display=scan?'block':'none'
 $('aim').style.color=hit>0?'orange':'white';$('aim').style.transform='translate(-50%,-50%) rotate('+(hit>0?45:0)+'deg)'
 if(focus>.6&&!blade)scope(renderer,scene,cam)
 display(scene,cam,scan,black,0,quality)
}
window.render_game_to_text=()=>JSON.stringify({title61:mode==='home'?{...ship.userData.frame61,quaternion:ship.quaternion.toArray()}:undefined,viewport61:{css:[innerWidth,innerHeight],buffer:[canvas.width,canvas.height],scale:graphics.scale,projection:!atHome31&&mode==='play'&&!clip&&opening<0&&stage!==5?[cam.aspect,cam.fov,cam.projectionMatrix.elements[0],cam.projectionMatrix.elements[5]]:null},owner61:filmRun.mode?'watch':handedOver61()?'handoff':scene55?'scene':'campaign',level61:invulnerable?-1:difficulty,protection61:shielded61(),guide60:!atHome31&&guide.active,assist:pilot.text(),jump:boots.text(),...(falling?{mode:'defeat',death:obituary.status(),hp:0,atHome31}:atHome31?{mode,stage:6,cabin:cabin.text() }:{mode,locks:shipWorld.locks.doors.map(d=>d.u),solid,remains:fallen.save(),scars:debris.marks,reload,cinematic:clip?.id,filmTime:clip?.t,difficulty,density:difficulty,blade,bladeKills,chain,swing,kinds:bugs.map(b=>b.kind),quality,invulnerable,focus,opening,uplink,actionTime,radio:comms?.key,sync,boss:hive.b,sacs:hive.pods.map(o=>o.hp),danger:!$('risk').hidden,ambush:!!wave.ambush,coords:'Y up; route triples are x,z,height',feet,yaw,pitch,stage,q,travel,near:mode==='play'&&!clip&&opening<0?nearTask():null,
 threats:bugs.map(b=>[b.active,b.wind,b.size,b.cling,b.home,b.active&&nav.line(feet,b.g.position)]),active:bugs.filter(b=>b.active).length,checkpoint:checkpoint?.name,kills,hp,ammo,scan,time,selected,zone:sector(feet),routes:Object.fromEntries(tasks(q).map(k=>[k,mode==='play'?guide.path(feet,k):[]])),bugs:bugs.map(b=>[b.g.position,b.hp,sector(b.g.position)]),goal:$('goal').textContent})})
// Fixed input sampling keeps the pilot and physics on the same clock
// regardless of the host display rate. Deck loading consumes no film time.
let remainder41=0
function tick(t,render=true){
 if(filmRun.paused||filmRun.done||window.loading)return
 if(filmRun.mode){
  remainder41+=t
  while(remainder41>=1/60&&!filmRun.done&&!window.loading){
   remainder41-=1/60;advance(1/60)
  }
  if(filmRun.montage&&!window.loading&&!filmRun.done){
   if(atHome31&&cabin.betweenCuts())cabin.follow(0,selectDeck,readyCabin)
   if(!atHome31&&!clip&&opening<0&&stage!==5)follow41(0)
  }
  if(window.loading)remainder41=0
 }else while(t>0&&!window.loading){let dt=Math.min(t,1/60);advance(dt);t-=dt}
 if(render&&!window.loading)draw()
}
let last=performance.now()
window.advanceTime=(ms,render=true)=>{tick(ms/1000,render);last=performance.now()}
if(!await voicesReady)throw new Error('语音初始化失败')
// Prepare the *actual* opening views without starting the simulation or audio.
async function preflight52(){
 const old=renderer.getRenderTarget()
 const rt=new T.WebGLRenderTarget(176,99,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const cue=[5,9.8,10.5,13.6,14.41,14.77,14.95,15.2,18.9,20.4,21.5,23.2,36,39.4,40]
 const views=new Set()
 function pose(t){
  if(t<40)movie.draw(t,false,cam)
  else {pos.set(56,1.62,73.6);cam.rotation.set(.025,.075,0);cam.fov=70}
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  thunder.view.visible=false;hand.visible=t>=40
  cryo(t<40?t:-1)
  if(t>=15&&t<23.7)gesture.shade(t-14.98);else gesture(0,-1,0,0,0)
  const teaser=t>=9.94&&t<14.98
  const clock=teaser?t-9.94:t
  wreck.draw(pos,clock,quality,null)
  shipWorld.update(pos,clock,{},10,0,quality)
  if(teaser)hive.teaser(pos,clock)
  else hive.draw(pos,clock,{})
 }
 try{
  await phase(9,12,'校准视觉接口')
  for(const t of cue){
   pose(t)
   scene.updateMatrixWorld();cam.updateMatrixWorld()
   const fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
   scene.traverseVisible(o=>{if(o.isMesh&&(!o.frustumCulled||fr.intersectsObject(o)))views.add(o)})
  }
  // Avoid compiling hidden decks and every thermal overlay before play.
  renderer.setRenderTarget(rt)
  const subset={traverse:cb=>views.forEach(cb),traverseVisible:()=>{}}
  const pending=[]
  pending.push(renderer.compileAsync(subset,cam,scene))
  renderer.setRenderTarget(old)
  await phase(10,12,'接入通讯与生命信标')
  jia(renderer,0,false,0)
  for(const role of [2,1])speaker58(renderer,{key:'warm'+role,elapsed:0,role,level:0},true)
  speaker58(renderer,null,false)
  await Promise.all(pending)
  await phase(11,12,'同步休眠床与运动机能')
  for(const t of cue){
   pose(t)
   renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(old)
   if(t===5||t===14.77||t===23.2)await new Promise(r=>setTimeout(r,12))
  }
 }finally{
  renderer.setRenderTarget(old);rt.dispose()
  movie.restore();cryo(-1);gesture(0,-1,0,0,0)
 }
}
await preflight52()
await phase(12,12,'完成轨道视图')
menuFrame(performance.now()/1000)
window.booted=true
last=performance.now()
finishLoad()
try{
 let pending=''
 if(location.hash.startsWith('#e9-cut=')){
  pending=decodeURIComponent(location.hash.slice(8))
  try{history.replaceState(null,'',location.href.split('#')[0])}catch{location.hash=''}
 }else{
  try{pending=sessionStorage.getItem(pending55);sessionStorage.removeItem(pending55)}catch{}
 }
 const data=JSON.parse(pending||'null')
 if(Array.isArray(data)&&picker55.has(data[0])&&typeof data[1]==='boolean'&&[-1,0,1,2].includes(data[2])&&(data.length===3||[0,1,2].includes(data[3]))){
  choose(data[2]);picker55.go(data[0],data[1])
  window.addEventListener('pointerdown',()=>{if(ac?.state==='suspended'&&!filmRun.paused)ac.resume()},{once:true})
 }
}catch(e){console.warn(e)}
renderer.setAnimationLoop(t=>{
 const active=!filmRun.paused&&!filmRun.done&&!window.loading
 tick(Math.max(0,Math.min(.1,(t-last)/1000)));last=t
 graphicsPanel.sample(t,active&&!window.loading)
})
