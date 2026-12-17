import * as T from 'three'
import {crewRig} from './eva'
import {lighting,bevel,steel,black,ice,pipe} from './atelier'
import {times as tm} from './call38'
const S=T.MathUtils.smoothstep
export function incoming(card){
 const panel=document.createElement('div')
 panel.className='uplink44';panel.hidden=true
 panel.innerHTML=`<div class="name44"><b>● 已接通</b>夏天明　/　舱外维修</div><canvas width="600" height="450"></canvas><section><small>正在共享文档　·　正文 0 字</small>《事故复盘总结》<br><span>│</span></section>`
 card.append(panel)
 const ctx=panel.querySelector('canvas').getContext('2d'),file=panel.querySelector('section'),cursor=file.querySelector('span')
 let last=-1
 const feed=new T.Scene,other=new T.PerspectiveCamera(36,4/3,.03,240),sky=lighting(feed)
const m=crewRig(feed,7)
const bridge=new T.Group;feed.add(bridge);bridge.rotation.z=-.25
for(let i=-1;i<6;i++){
 const y=.48+i*.63
 bevel(bridge,steel,-1.39,y,-.78,1.17,.611,.27,.043)
 bevel(bridge,black,-.976,y,-.604,.113,.392,.09)
 bevel(bridge,i%2?ice:steel,-.976,y,-.554,.06,.314,.021)
}
pipe(bridge,steel,[[-.72,0,-.626],[-.72,2.94,-.626],[-.94,3.18,-.626]],.036)
const key=new T.DirectionalLight(0xc7eeff,2.44)
key.position.set(3,4,1);feed.add(key)

 function draw(r,t){
  panel.hidden=t<tm.connect||t>tm.look+1.75
  if(panel.hidden){last=-1;return}
  file.hidden=t<tm.share
  cursor.style.opacity=Math.sin(8*(t-tm.share))>-.13?1:0
  const frame=Math.floor(t*24)
  if(last===frame)return
  last=frame
  const u=t-tm.call
 m.root.position.set(.064+.026*Math.sin(u),-.12+.017*Math.sin(u*1.126),0)
 m.root.rotation.y=-.148
 m.pose(u,'idle',rig=>{
  rig.head.rotation.set(.026+.061*Math.sin(u*4)+.19*S(t,tm.share-.44,tm.share+.51),.14+.103*Math.sin(u*1.8),.09*Math.sin(u*1.18))
  const move=S(t,tm.share-.39,tm.share+1.24)*(1-S(t,tm.look-.49,tm.look+.96))
  const {upper,fore,glove}=rig.limbs.find(l=>l.s===1)
  rig.reach(upper,fore,glove,new T.Vector3(340-31*move,-144+608*move,64+292*move),new T.Vector3(1,-1,-.9),-2.42*move,-.43*move,-1.17*move)
 })
 other.position.set(-.083,1.744,.953);other.lookAt(.08,1.581,0);sky(t,other)

  // Render the uplink first, then let the main camera overwrite the canvas.
  const w=r.domElement.width,h=r.domElement.height
  const width=Math.floor(Math.min(w,h*4/3,640)),height=Math.floor(.75*width),ratio=r.getPixelRatio()
  const previous=r.getViewport(new T.Vector4())
  try{
   r.setViewport(0,0,width/ratio,height/ratio)
   r.render(feed,other)
   ctx.drawImage(r.domElement,0,h-height,width,height,0,0,600,450)
  }finally{r.setViewport(previous)}
 }
 return {draw,hide:()=>{panel.hidden=true;last=-1}}
}
