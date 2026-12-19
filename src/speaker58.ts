import * as T from 'three'
import {jiajia} from './jia38'
import {fang} from './fang26'
import {crewRig} from './eva'
import {box,group,batch} from './art'
import {reflections} from './materials'

// Use a second, short portrait pass on the same WebGL context. Copy it
// before the main scene replaces the viewport. No new video files.
const full=new Set(['hail','plea','log35','mute35','ping34','order34','mark34','turn34','free35',
 'mask37','face37','token37','eva37','cola37','why37','ming37','home36','last','down41','box41','wait41'])
const archive=new Set(['tianA','tianB','tianC','distress','mayday'])
export function feed58(){
 const el=document.createElement('aside')
 el.id='feed58';el.hidden=true
 el.innerHTML='<header><i></i><span></span><b></b></header><canvas width="416" height="288"></canvas><footer><strong></strong><em></em></footer>'
 document.body.append(el)
 const canvas=el.querySelector('canvas'),c=canvas.getContext('2d',{alpha:false})
 const bars=Array.from({length:13},()=>el.querySelector('em').appendChild(document.createElement('i')))
 const feed=new T.Scene(),lens=new T.PerspectiveCamera(35,416/288,.035,9)
 reflections(feed);feed.environmentIntensity=.67;feed.background=new T.Color(0x091728)
 const key=new T.DirectionalLight(0xffedda,2.02),rim=new T.DirectionalLight(0x70ddff,3.52)
 key.position.set(2,4,2.4);rim.position.set(-4,2,-2)
 // Share light layout and the linear colour pass with the in-flight close-up.
 feed.add(key,rim,new T.HemisphereLight(0xd4eaff,0x655347,1.32),new T.PointLight(0x91deff,0),new T.PointLight(0xff4116,0))
 const shot=new T.WebGLRenderTarget(416,288,{samples:2})
 const pass=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:shot.texture,depthTest:false,depthWrite:false})))
 const wall=group(feed)
 for(let j=-3;j<=3;j++){
  box(wall,0x233c50,j*.33,1.67,-.49,.316,1.64,.06)
  for(let h=0;h<4;h++)box(wall,0x111e30,j*.33,1.71+h*.041,-.45,.224,.019,.018)
 }
 for(const s of [-1,1]){
  box(wall,'#589fb9',s*.46,1.76,-.41,.018,.82,.018)
  box(wall,'#ffe3b3',s*.498,1.55,-.41,.007,.45,.016)
  box(wall,0x536279,s*.57,1.53,-.42,.021,1.4,.05).rotation.z=-.18*s
 }
 batch(wall)
 const cast=new Map()
 function unit(i){
  if(!cast.has(i)){
   const model=i===1?fang(feed):i===2?jiajia(feed):crewRig(feed,i===3?7:5)
   model.root.visible=false
   cast.set(i,model)
  }
  return cast.get(i)
 }
 let lastId='',lastFrame=-1
 function render(r,radio,visible,main=false){
  const id=radio?.key,role=radio?.role||0
  if(!id||!visible||role===4||full.has(id)||id.startsWith('post44_')||!role&&!archive.has(id)){
   el.hidden=true;lastId='';return
  }
  const f=Math.floor(radio.elapsed*18)
  if(id===lastId&&lastFrame===f)return
  const local=role===1,rec=archive.has(id)
  if(id!==lastId){
   el.className=(main?'front58 ':'')+(rec?'rec58':local?'self58':'')
   el.querySelector('strong').textContent=document.getElementById('speaker').textContent
   el.querySelector('span').textContent=rec?'PLAYBACK':local?'SUIT CAM':'COMMS'
   el.querySelector('b').textContent=['SOS','CTO  /  07','EVA  /  09','LAB  /  07'][role]
  }
  lastFrame=f;lastId=id
  const rig=unit(role),u=radio.elapsed,t=u+role*3.39,m=radio.level
  for(const other of cast.values())other.root.visible=other===rig
  const yaw=local?.17:role===2?-.12:-.21
  const S=T.MathUtils.smoothstep
  const animate=o=>{
   const nod=.024+.028*Math.sin(t*4.72)+m*.063,turn=.048*Math.cos(2.42*t)-yaw*.33
   if(role===2){
    // Jiajia checks her board, makes eye contact and acknowledges.
    const up=1-S(u,.045,.49),ack=S(u,.54,.71)-S(u,.72,.99)
    o.head.rotation.set(nod+.21*up+.101*ack,turn-.147*up+.052,.021*Math.cos(2*t))
   }else if(role===3){
    // Tianming leans in, glancing back down the passage.
    const away=1-S(u,.16,.63)+.68*(S(u,2.36,2.7)-S(u,2.83,3.33))
    o.chest.rotation.x+=.059;o.chest.rotation.z-=.038
    o.head.rotation.set(nod-.092,turn+.122+.303*away,-.047+.028*Math.sin(t*3.1))
   }else o.head.rotation.set(nod,turn,.024*Math.cos(2*t))
  }
  rig.root.rotation.y=yaw
  if(role===1||role===2){rig.pose(t,'idle',role===2?m:undefined);animate(rig)}
  else rig.pose(t,'idle',animate)
  const h=role===2?1.677:role===1?1.736:1.696
  rim.color.setHex(role===3?0xff8e53:0x70ddff)
  lens.position.set(.025*Math.sin(t*1.9),h+.042,local?1.052:.934)
  lens.lookAt(0,h-.027,0)
  bars.forEach((bar,i)=>bar.style.height=(9+Math.min(91,110*m*(.49+.51*Math.cos(i*1.92+f*.92))))+'%')
  const w=r.domElement.width,hpx=r.domElement.height,dpr=r.getPixelRatio()
  const scale=Math.min(w/416,hpx/288,1)
  const prev=r.getViewport(new T.Vector4()),scissor=r.getScissorTest(),rect=r.getScissor(new T.Vector4())
  try{
   const x=Math.floor(416*scale),y=Math.floor(288*scale)
   r.setRenderTarget(shot);r.render(feed,lens);r.setRenderTarget(null)
   r.setScissorTest(true);r.setScissor(0,0,x/dpr,y/dpr);r.setViewport(0,0,x/dpr,y/dpr)
   r.render(pass,ortho)
   c.drawImage(r.domElement,0,hpx-y,x,y,0,0,416,288)
   el.hidden=false
  }finally{
   r.setViewport(prev);r.setScissor(rect);r.setScissorTest(scissor)
  }
 }
 return Object.assign(render,{prepare(r){
  const target=r.getRenderTarget()
  try{
   for(const i of [1,2])unit(i)
   r.setRenderTarget(shot);r.compile(feed,lens)
  }finally{r.setRenderTarget(target)}
 }})
}
