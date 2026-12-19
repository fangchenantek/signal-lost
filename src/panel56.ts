import * as T from 'three'
import {box,tube,V} from './art'
import {at,bevel,flatten,steel,black,ice,amber,print} from './atelier'
import {slate54,porcelain54} from './service54'
import {gauntlet} from './gauntlet'
const S=T.MathUtils.smoothstep
// Screen coordinates are shared by the canvas controls, the projected touch
// and the camera. The console remains in the room after the close-up.
export function panel56(parent,x,y,z,yaw,id,size=1){
 const root=at(parent,x,y,z,yaw),shell=at(root,0,0,0)
 root.scale.setScalar(size)
 bevel(shell,slate54,0,-.65,-.173,.68,1.51,.24,.044)
 bevel(shell,steel,0,-1.31,-.069,.84,.16,.54)
 bevel(shell,black,0,-.814,-.032,.49,.71,.067)
 for(let j=0;j<12;j++)box(shell,steel,0,-.643-j*.039,.004,.426,.013,.02)
 bevel(shell,slate54,0,0,-.091,1.45,.856,.262,.054)
 bevel(shell,steel,0,0,.037,1.298,.681,.064,.025)
 bevel(shell,black,0,0,.063,1.27,.66,.038,.019)
 for(const s of [-1,1]){
  bevel(shell,porcelain54,.678*s,0,.054,.079,.649,.107)
  for(let j of [-1,1])tube(shell,black,.677*s,.286*j,.11,.026,.011,.026).rotation.x=Math.PI/2
  box(shell,ice,.679*s,.058,.111,.015,.204,.008)
  for(let k=0;k<4;k++)bevel(shell,k===1?amber:black,s*(.579-.062*k),-.38,.054,.044,.033,.023,.004)
 }
 print(shell,'E9    /    '+id,0,.377,.053,.52,.05,'#a5ddeb','#0a1a29')
 box(shell,ice,0,-.388,.055,.23,.012,.025)
 flatten(shell)
 const view=document.createElement('canvas');view.width=1080;view.height=540
 const c=view.getContext('2d'),map=new T.CanvasTexture(view)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 const surface=box(root,new T.MeshBasicMaterial({map,toneMapped:false}),0,0,.084,1.207,.6035,1,new T.PlaneGeometry())
 surface.userData.keep=true
 let stamp=-1
 function paint(time,draw){
  const k=Math.floor(time*24)
  if(k===stamp)return
  stamp=k;c.save();c.fillStyle='#041420';c.fillRect(0,0,1080,540)
  draw(c)
  c.fillStyle='#aeefff0b';for(let j=0;j<540;j+=4)c.fillRect(0,j,1080,1)
  c.restore();map.needsUpdate=true
 }
 paint(0,ctx=>{
  ctx.fillStyle='#6ddcef';ctx.font='bold 48px Consolas';ctx.fillText(id,64,119)
  ctx.fillRect(64,147,946,4)
  for(let i=0;i<74;i++)ctx.fillRect(64+i*13,412,8,-51-173*Math.sin(i*.162)**4)
 })
 const world=(x,y,z)=>root.localToWorld(new V(x,y,z))
 function viewAt(cam,t,px,py,tap){
  const dist=1.15+.732*(1-S(t,0,1.1))
  cam.position.copy(world(-.043+.021*Math.sin(t*.61),.092+.04*Math.cos(t*.47),dist))
  cam.lookAt(world(0,-.013,.078));cam.fov=Math.max(43,2*Math.atan(.698/(1.07*innerWidth/innerHeight))*180/Math.PI)
  cam.updateProjectionMatrix()
  const w=S(tap,-.44,-.12)*(1-S(tap,.12,.49)),press=S(tap,-.23,0)*(1-S(tap,.044,.254))
  return {local:cam.worldToLocal(world((px/1080-.5)*1.207,(.5-py/540)*.6035,.084)),w,press}
 }
 return {root,paint,viewAt}
}
export function operator56(cam){
 const hand=gauntlet(cam)
 hand.root.visible=false
 return (pose=null)=>{
  if(!pose){hand.root.visible=false;return}
  hand.tap(pose.local,pose.press,pose.w)
 }
}
export function key56(c,x,y,w,h,text,active=false,done=false){
 c.fillStyle=done?'#12554b':active?'#9d552b':'#0d3449'
 c.fillRect(x,y,w,h)
 c.strokeStyle=done?'#73ffce':active?'#ffb364':'#478298';c.lineWidth=2
 c.strokeRect(x,y,w,h);c.fillStyle=active?'#fff5db':'#d2faff'
 c.font='600 24px "Microsoft YaHei",Arial';c.textAlign='center'
 c.fillText(text,x+w*.5,y+h*.5+8,w-22);c.textAlign='left'
}
