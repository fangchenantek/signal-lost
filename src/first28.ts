import * as T from 'three'
import {box,orb,tube,group,batch,glow,texture} from './art'
import {finish} from './materials'
import {casting,pipe} from './industry'
import {emblem} from './brand'
import {exhibit} from './gear27'
import {supportGlove} from './glove28'
import {tile} from './shell25'
import {streak} from './tempest'

// First-person projection of the same V27 props. Camera gestures stay in gauntlet.ts.
function hologram(socket,arc){
 const tone=arc?'#8af4ff':'#ffbd60'
 const map=texture(640,480,c=>{
  const g=c.createLinearGradient(0,0,0,480)
  g.addColorStop(0,arc?'#26eaff88':'#ef83196a')
  g.addColorStop(.45,arc?'#07304c30':'#61270022')
  g.addColorStop(1,arc?'#0b89ad68':'#ffb22854')
  c.fillStyle=g;c.fillRect(0,0,640,480)
  c.translate(320,240)
  c.strokeStyle=tone;c.lineWidth=3;c.fillStyle=tone
  for(let s of [-1,1]){
   for(let j=0;j<5;j++)c.fillRect(s*(174+j*19)-3,-4,6,j%2?8:16)
   c.beginPath();c.arc(0,0,129,Math.PI*s*.5-.67,Math.PI*s*.5+.67);c.stroke()
  }
  c.fillStyle='#edffff';c.font='bold 20px monospace'
  c.fillText(arc?'ARC':'T03',-215,142);c.fillText(arc?'3×':'2×',160,142)
  c.shadowColor=arc?'#ff2200':'#ff8b00';c.shadowBlur=14
  c.strokeStyle=c.fillStyle=arc?'#ff4733':'#ffbc4d';c.lineWidth=7
  if(arc){
   for(let i=0;i<4;i++){
    c.beginPath();c.arc(0,0,48,i*Math.PI/2+.24,i*Math.PI/2+1.34);c.stroke()
   }
  }else{
   c.beginPath();c.moveTo(-43,46);c.lineTo(0,13);c.lineTo(43,46);c.stroke()
  }
  c.beginPath();c.arc(0,0,arc?10:8,0,7);c.fill()
 })
 const a=[[-.062,-.048],[-.07,.014],[-.041,.054],[.041,.054],[.07,.014],[.062,-.048]]
 const g=arc?new T.ShapeGeometry(new T.Shape(a.map(([x,y])=>new T.Vector2(x,y)))):new T.CircleGeometry(.063,56)
 const uv=g.attributes.uv
 if(arc)for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/.14,.5+uv.getY(i)/.108)
 const lens=g.clone(),p=lens.attributes.position
 for(let i=0;i<p.count;i++)lens.attributes.uv.setXY(i,.5+p.getX(i)/.15,.5+p.getY(i)/.15)
 const glass=box(socket,new T.MeshBasicMaterial({transparent:true,depthWrite:false}),0,0,.018,1,1,1,lens)
 socket.userData.glass=glass;glass.visible=false
 const mark=box(socket,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}),0,0,.019,1,1,1,g)
 glass.renderOrder=6;mark.renderOrder=7
 return glow(socket,arc?0xff3422:0xffae30,0,0,.023,.033,.033,.44)
}

function nearView(cam,arc){
 const view=group(cam),socket=group(view)
 const prop=exhibit(view,arc,socket)
 prop.scale.set(.00118,.0011,.000972)
 const support=supportGlove(prop,arc,true)
 socket.position.set(0,.202,.117)
 const dot=hologram(socket,arc)
 const black=finish(0x101822),carbon=finish(0x27313d),ceramic=finish(0x596675,'paint')
 const silver=finish(0xa3b3b9),orange=finish(0xd75c22,'paint')
 const led=arc?'#74f9ff':'#ffc35a'
 casting(view,black,0,.103,.116,.128,.049,.191,.009)
 casting(view,silver,0,.117,.116,.135,.009,.15,.004)
 // The trailing glove is grouped with the near view only.
 for(let i=0;i<7;i++){
  const w=.116+i*.01
  tube(view,i===2?orange:i%3?black:carbon,.073+.021*i,-.157-.012*i,.223+.029*i,w,.036,w).rotation.set(1.18,.08,-.61)
 }
 orb(view,black,.042,-.165,.17,.133,.156,.136)
 for(let i=0;i<4;i++){
  orb(view,black,-.028,-.108-i*.03,.158,.057,.037,.112)
  casting(view,ceramic,-.049,-.11-i*.03,.151,.027,.025,.053,.006)
 }
 batch(view)
 // The small live display is updated only when the visible numbers change.
 const display=group(view)
 display.position.set(0,.084,.361);display.rotation.x=-1.12
 tile(display,black,0,0,0,.138,.102,.037)
 tile(display,ceramic,0,0,.017,.133,.095,.012)
 tile(display,black,0,0,.023,.124,.087,.008)
 for(let s of [-1,1]){
  casting(display,arc?silver:orange,s*.067,.002,.014,.009,.067,.026,.003)
  for(let v of [-1,1]){
   const x=.063*s,y=.041*v
   tube(display,silver,x,y,.024,.008,.005,.008).rotation.x=1.571
   tube(display,black,x,y,.027,.004,.002,.004).rotation.x=1.571
  }
 }
 batch(display)
 const map=texture(512,360,()=>{})
 box(display,new T.MeshBasicMaterial({map}),0,0,.0274,.118,.081,1,new T.PlaneGeometry)
 let was=''
 function readout(n,reload){
  const level=reload?Math.floor(12*(1-reload)):Math.ceil(n/(arc?2:1))
  const word=reload?'--':String(n).padStart(2,'0')
  const key=word+level
  if(key===was)return
  was=key
  const c=map.image.getContext('2d')
  c.fillStyle='#06121c';c.fillRect(0,0,512,360)
  c.fillStyle='#5883992e';for(let j=0;j<360;j+=8)c.fillRect(0,j,512,2)
  emblem(c,23,18,61)
  c.fillStyle='#d9e7ec';c.font='bold 43px monospace';c.fillText(arc?'E9  /  ARC':'E9  /  T03',105,65)
  c.fillStyle=led;c.fillRect(405,37,77,16)
  c.font='bold 186px Arial';c.fillText(word,152,244)
  for(let i=0;i<12;i++){c.fillStyle=i<level?led:'#283948';c.fillRect(27+39*i,282,29,37)}
  map.needsUpdate=true
 }
 const bracket=tile(view,carbon,0,.085,.342,.078,.032,.046)
 return {view,glass:socket.userData.glass,sync(ammo,reload,pose,lens){
  display.position.set(0,.084+.032*lens,.361-.026*lens)
  display.rotation.x=-1.12+.39*lens
  display.scale.setScalar(1-.28*lens)
  bracket.position.set(0,.075+.013*lens,.325-.012*lens)
  bracket.scale.y=1+.48*lens
  socket.rotation.y=-.29*(1-lens)
  dot.material.opacity=.35+.31*lens
  support.visible=pose<.22
  readout(ammo,reload)
 }}
}
export function equipment(cam){
 const arc=nearView(cam,true),thunder=nearView(cam,false)
 const hand=arc.view,view=thunder.view
 const pulse=glow(hand,0x42ddff,0,.025,-.674,.64)
 pulse.visible=false
 const fireball=new T.Sprite(new T.SpriteMaterial({map:streak,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 view.add(fireball);fireball.position.set(0,.049,-.602)
 const spark=glow(view,0xff7a18,0,.025,-.602,1.42,.95)
 const flare=glow(view,0xffea97,0,.025,-.602,1.66,.08)
 view.visible=false
 // A shared optical pass. The FOV accounts for both the eyepiece size
 // and the base camera's shoulder zoom. Only the glass samples this view.
 const eye=new T.PerspectiveCamera(12,1,.16,220)
 const image=new T.WebGLRenderTarget(448,448)
 arc.glass.material.map=thunder.glass.material.map=image.texture
 let sensitivity=1
 function scope(renderer,scene,camera,preload=false){
  const glass=hand.visible?arc.glass:view.visible?thunder.glass:null
  if(!glass?.visible&&!preload)return
  const zoom=glass===arc.glass?3:2
  camera.getWorldPosition(eye.position);camera.getWorldQuaternion(eye.quaternion)
  eye.far=camera.far
  eye.fov=360/Math.PI*Math.atan(.075/.592*Math.tan(35*Math.PI/180)/Math.tan(camera.fov*Math.PI/360)/zoom)
  eye.updateProjectionMatrix()
  const prev=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate,h=hand.visible,v=view.visible
  try{
   hand.visible=view.visible=false;renderer.shadowMap.autoUpdate=false
   renderer.setRenderTarget(image);renderer.render(scene,eye)
  }finally{
   renderer.setRenderTarget(prev);renderer.shadowMap.autoUpdate=auto
   hand.visible=h;view.visible=v
  }
 }
 function syncGear(solid,n,reload,pose,recoil,lens){
  sensitivity=1/(1+(solid?1:2)*lens)
  arc.glass.visible=thunder.glass.visible=false
  const glass=solid?thunder.glass:arc.glass
  glass.visible=lens>.92
  glass.material.opacity=T.MathUtils.smoothstep(lens,.92,.998)
  if(!solid){arc.sync(n,reload,pose,lens);return}
  thunder.sync(n,reload,pose,lens)
  view.position.copy(hand.position);view.rotation.copy(hand.rotation)
  view.rotation.x+=.056*recoil*(1-.92*lens)
  view.position.z-=.057*(1-lens)
  const power=Math.max(0,(recoil-.13)/.87)
  fireball.visible=power>0
  fireball.material.rotation=recoil*1.92
  fireball.scale.setScalar((.67+.38*power)*(1-.51*lens))
  fireball.material.opacity=power**.72
  spark.material.opacity=flare.material.opacity=3.1*recoil**2
 }
 return {hand,pulse,thunder,syncGear,scope,sensitivity:()=>sensitivity}
}
