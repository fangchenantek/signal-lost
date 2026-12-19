import * as T from 'three'
import {fragmentField} from './rupture'
import {dawn61} from './dawn61'

const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp
const $=(id:string)=>document.getElementById(id)

// One user-controlled view of the existing ship in the title, with a gentle
// automatic tracking shot when the operator isn't inspecting the hull.
export function observatory61(scene,ship,camera){
 const sky=scene.children.find(o=>o.material?.uniforms?.earth)
 const [key,rim]=scene.children.filter(o=>o.isDirectionalLight)
 const dome=scene.children.find(o=>o.isHemisphereLight)
 const lightRig=[key,rim,dome].map(o=>({
  o,position:o.position.clone(),color:o.color.clone(),intensity:o.intensity
 }))
 const ambient=scene.environmentIntensity
 const shards=new T.Group()
 scene.add(shards)
 const drift=fragmentField(shards,true),dawn=dawn61(scene)
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 const menu=$('menu'),control=$('inspect61'),deck=$('flight61'),back=$('back61')
 const active=()=>window.booted&&!window.loading&&!menu.classList.contains('standby59')&&menu.style.display!=='none'&&!document.querySelector('dialog[open]')
 const pose=ship.userData.frame61={centre:.69,fov:39,focus:8,bias:.035,free:false,mix:0}
 let free=false,grab=-1,mix=0,aim=0,lift=0,zoom=1,bank=0,dx=0,dy=0,mx=0,my=0
 let last=0,fadeTimer
 const relight=()=>{
  if(!free)return
  deck.classList.add('show')
  clearTimeout(fadeTimer)
  fadeTimer=setTimeout(()=>deck.classList.remove('show'),3800)
 }
 function show(open:boolean,focus=true){
  if(open&&!active())return
  if(open===free)return
  free=pose.free=open;menu.classList.toggle('free61',open)
  control.setAttribute('aria-expanded',String(open));deck.hidden=!open
  if(open){
   const from=new T.Euler().setFromQuaternion(ship.quaternion,'ZXY')
   aim=from.y;lift=from.x;bank=from.z;zoom=1;manual.copy(ship.quaternion)
   back.focus({preventScroll:true});relight()
  }else{
   grab=-1;deck.classList.remove('grabbing');clearTimeout(fadeTimer)
   if(focus)control.focus({preventScroll:true})
  }
 }
 control.onclick=()=>show(true)
 back.onclick=()=>show(false)
 const axis=new T.Vector3(),rotation=new T.Euler(0,0,0,'ZYX')
 function reset(){
  aim=-.733;lift=.293;bank=-.12;zoom=1;relight()
 }
 $('frame61').onclick=reset
 deck.addEventListener('pointerdown',e=>{
  if(e.button!==0||!free||(e.target as Element).closest('button'))return
  grab=e.pointerId;deck.setPointerCapture(grab)
  dx=e.clientX;dy=e.clientY;deck.classList.add('grabbing')
 })
 const release=()=>{grab=-1;deck.classList.remove('grabbing')}
 deck.addEventListener('lostpointercapture',release)
 deck.addEventListener('pointerup',release)
 deck.addEventListener('pointercancel',release)
 window.addEventListener('pointermove',e=>{
  if(free){
   relight()
   if(e.pointerId!==grab)return
   const speed=4.55/Math.max(360,innerHeight)
   aim+=(e.clientX-dx)*speed;lift=clamp(lift+(e.clientY-dy)*speed,-1.47,1.47)
   dx=e.clientX;dy=e.clientY
  }else{
   mx=clamp(e.clientX/innerWidth*2-1,-1,1)
   my=clamp(1-e.clientY/innerHeight*2,-1,1)
  }
 })
 deck.addEventListener('wheel',e=>{
  e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*(e.deltaMode? .034:.00091)),.65,2.71);relight()
 },{passive:false})
 window.addEventListener('keydown',e=>{
  if(!active()||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.code==='KeyH'||free&&e.code==='Escape'){
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)show(!free)
  }else if(free){
   const k=e.code
   if(k==='ArrowLeft')aim-=.13
   else if(k==='ArrowRight')aim+=.13
   else if(k==='ArrowUp')lift=clamp(lift-.14,-1.47,1.47)
   else if(k==='ArrowDown')lift=clamp(lift+.14,-1.47,1.47)
   else if(k==='Minus'||k==='Equal')zoom=clamp(zoom*(k==='Minus'?.927:1.081),.65,2.71)
   else if(k==='Digit0')reset()
   else return
   e.preventDefault();e.stopImmediatePropagation();relight()
  }
 },true)
 let x=0,y=0,magnification=1
 const manual=new T.Quaternion(),automatic=new T.Quaternion(),target=new T.Quaternion()
 return (time:number|null)=>{
  shards.visible=time!==null
  if(time===null){
   show(false,false);dawn(null);sky.rotation.set(0,0,0);sky.visible=true
   for(const {o,position,color,intensity} of lightRig){
    o.position.copy(position);o.color.copy(color);o.intensity=intensity
   }
   scene.environmentIntensity=ambient
   return
  }
  const dt=Math.max(0,Math.min(.074,time-last));last=time
  const ease=still.matches?1:1-Math.exp(-dt*7)
  x=lerp(x,still.matches?0:mx,ease*.427);y=lerp(y,still.matches?0:my,ease*.427)
  pose.mix=mix=lerp(mix,free?1:0,ease)
  magnification=lerp(magnification,free?zoom:1,ease)
  const t=still.matches?0:time,a=camera.aspect
  sky.visible=false
  drift(t*.24);ship.userData.distress(t)
  const phase=t*Math.PI/51,pan=Math.sin(phase),coast=.5-.5*Math.cos(phase)
  const safe=clamp((a-1.25)/.52,0,1),wide=clamp((a-1.78)/.62,0,1)
  // Match the width breakpoints of the wordmark. Keep a clean silhouette
  // when a small four-by-three window needs a wider column for buttons.
  const tight=innerWidth<=670?1.51:innerWidth<=860?1:innerWidth<1031?.26:0
  shards.position.set(.325*pan-.092*x,.26*Math.cos(phase)-.085*y,.12)
  shards.rotation.z=.033*pan
  dawn(t,a,x,y)
  key.color.setHex(0xffbe84);key.intensity=5.32+.29*pan;key.position.set(1.81,4.328,-4.82)
  rim.color.setHex(0x78c8ff);rim.position.set(-3.82,.093,3.69);rim.intensity=1.72
  dome.color.setHex(0xabcdea);dome.intensity=.63
  scene.environmentIntensity=.288
  const theta=-.881+.101*pan-.102*coast+.041*x
  rotation.set(.248+.083*Math.sin(.89+phase)+.067*y,theta,-.454+.033*pan-.051*coast+.011*x,'ZYX')
  automatic.setFromEuler(rotation)
  rotation.set(lift,aim,bank,'ZXY')
  if(free){
   if(mix<.03||still.matches)manual.setFromEuler(rotation)
   else manual.slerp(target.setFromEuler(rotation),ease)
  }
  ship.quaternion.copy(automatic).slerp(manual,mix)
  const d=lerp(10.83+.61*pan-.041*coast,10.102,mix)
  const size=lerp(Math.min(1,.564*a)*(1-.119*tight),Math.min(1,.771*a),mix)
  pose.fov=lerp(38.4-3.71*wide,39.71,mix)/magnification
  pose.centre=lerp(.707+.065*(1-safe)-.015*wide+(.004+.021*safe)*pan+.005*x+.015*tight,.5,mix)
  pose.bias=lerp(.046+.009*pan-.008*y,.006,mix)
  pose.focus=d+pan*.282-1.45*(1-mix)
  axis.set(1,0,0).applyQuaternion(ship.quaternion)
  // Counter the perspective shift of the nearest engine bank. Both tips
  // occupy equal spans around the principal point as the orbit progresses.
  const bias=-((4.38*size)**2)*axis.z/d
  ship.scale.setScalar(size);ship.position.set(axis.x*bias,axis.y*bias,-d)
 }
}
