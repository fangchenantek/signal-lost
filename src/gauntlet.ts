import * as T from 'three'
import {emblem} from './brand'
import {box,orb,batch,glow,tube,group,texture} from './art'
import {pipe,casting} from './industry'
import {finish} from './materials'
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
export function gauntlet(cam){
 const root=group(cam),palm=group(root),arm=group(root)
 const ceramic=finish(0x596675,'paint'),alloy=finish(0x748291),seal=finish(0x202832),copper=finish(0xd25b23,'paint')
 const blue='#77eeff',joints=[]
 const pivot=(g,x,y,z,d,w)=>{
  for(let [m,s,h] of [[seal,1,w],[alloy,.78,w+.003],[copper,.34,w+.004]]){
   tube(g,m,x,y,z,d*s,h,d*s).rotation.z=Math.PI/2
  }
 }
 casting(palm,seal,0,0,-.048,.128,.052,.13,.014)
 casting(palm,ceramic,-.003,.025,-.045,.112,.019,.091,.008)
 casting(palm,alloy,.002,.034,-.021,.091,.01,.049,.003)
 for(let j=0;j<5;j++)box(palm,j===2?blue:seal,-.031+.015*j,.04,-.021,.009,.002,.019).rotation.y=.24
 for(let i=0;i<5;i++){
  let thumb=i===4,base=group(palm)
  const x=i*.031-.0465,len=[.82,.98,1.05,1,.94][i]
  base.position.set(thumb?.054:x,thumb?-.01:.001,thumb?-.024:-.107+(i===0?.012:0))
  base.rotation.y=thumb?-.87:-x*3.3
  if(thumb)base.rotation.z=-1.1
  else{
   casting(palm,alloy,x,.023,-.091,.026,.017,.042,.004)
   pipe(palm,i===3?copper:seal,[[x*.61,.042,-.031],[x,.037,-.06],[x,.035,-.098]],.003)
  }
  const list=[];let parent=base
  for(let j=0;j<3;j++){
   const bone=group(parent),h=[.052,.04,.032][j]*len,w=thumb?.031:.026-j*.0026
   pivot(bone,0,0,0,w,w)
   casting(bone,seal,0,0,-h*.54,w*.95,w*.82,h*.88,.005)
   casting(bone,j===2?alloy:ceramic,0,w*.33,-h*.53,w,.014,h*.69,.004)
   if(j===2)box(bone,blue,0,w*.34+.007,-h*.58,w*.68,.0015,.004)
   if(!j)casting(bone,copper,0,.014,-.015,w*.94,.006,.008,.002)
   batch(bone);list.push(bone)
   parent=group(bone);parent.position.z=-h
  }
  joints.push(list)
 }
 pivot(arm,0,0,0,.076,.132)
 for(let i=0;i<11;i++){
  let z=.044+i*.025,r=.135+.006*i
  tube(arm,i===2||i===9?copper:i<4?seal:alloy,0,0,z,r,.023,r*.93).rotation.x=1.57
 }
 for(let s of [-1,1]){
  casting(arm,ceramic,s*.068,0,.178,.034,.121,.187,.012)
  pipe(arm,copper,[[s*.051,.04,.012],[s*.064,.062,.089],[s*.065,.073,.231]],.005)
 }
 casting(arm,seal,0,.072,.13,.112,.032,.143,.011)
 for(let j=0;j<4;j++)box(arm,blue,-.032+.021*j,.09,.181,.013,.002,.004)
 const panel=texture(384,384,c=>{
  c.fillStyle='#031424';c.fillRect(0,0,384,384)
  c.lineWidth=12;c.strokeStyle='#35ead5';c.beginPath();c.arc(192,174,138,-1.1,4.27);c.stroke()
  c.fillStyle='#caffff';c.font='bold 92px Arial';c.textAlign='center';emblem(c,122,67,140)
  c.font='bold 32px monospace';c.fillText('ONLINE',192,251)
  c.fillStyle='#ff8b38';c.fillRect(44,342,296,9)
 })
 box(arm,new T.MeshBasicMaterial({map:panel}),0,.089,.117,.092,.094,1,new T.PlaneGeometry).rotation.x=-Math.PI/2
 batch(arm);batch(palm)
 const contact=group(root)
 contact.position.set(.069,.008,-.224)
 const ring=box(contact,new T.MeshBasicMaterial({color:0x55eeff,transparent:true,opacity:.56,depthWrite:false}),0,0,0,1,1,1,new T.TorusGeometry(.043,.001,6,52))
 const flare=glow(contact,0x26deff,0,.023,0,.21,.21,.54)
 const dial=group(contact)
 for(let j=0;j<32;j++){
  const a=j*Math.PI/16
  box(dial,j%4?'#6ceeff':'#fff5cb',Math.cos(a)*.062,Math.sin(a)*.062,0,j%4?.005:.013,.004,.002).rotation.z=a
 }
 batch(dial)
 const tip=new T.Object3D()
 joints[3][2].add(tip);tip.position.z=-.033
 pose.shade=t=>{
  const v=smooth(t,1.32,3.05)*(1-smooth(t,5.33,7.46))
  root.visible=v>.01;contact.visible=false;arm.scale.z=1.56
  root.position.set(-.235+.081*v+.014*Math.sin(t*2.1),-.53+.505*v,-.333-.016*Math.sin(t*1.21))
  root.rotation.set(1.34+.09*v,-.18,-.96+.072*Math.sin(t*2.37),'ZXY')
  arm.rotation.x=.12;palm.rotation.x=.08
  joints.forEach((list,i)=>list.forEach((o,j)=>o.rotation.x=-.092-.36*(1-v)+.061*Math.sin(i+t*2.88)))
 }
 pose.tap=(local,advance,weight)=>{
  root.visible=weight>.01;contact.visible=false
  if(!root.visible)return
  root.position.set(0,0,0)
  root.rotation.set(.71,-.473,-.184,'XYZ')
  arm.rotation.x=.02;palm.rotation.x=.042;arm.scale.z=2.34
  joints.forEach((list,i)=>list.forEach((o,j)=>o.rotation.x=i===3?-.03*advance:i===4?-.45:-[.59,1.17,.81][j]))
  root.updateWorldMatrix(true,true)
  const delta=cam.worldToLocal(tip.getWorldPosition(new T.Vector3()))
  root.position.copy(local).sub(delta)
  root.position.z+=.015+.055*(1-advance)
  root.position.y-=(1-weight)*.56
 }
 Object.assign(pose,{root,palm,arm,joints,contact})
 return pose
 function pose(t,wake,scan,action,charging){
  arm.scale.z=1
  const boot=wake>=0,reach=action>0
  const phase=boot?wake:reach?.86-action:scan>0?4-scan:1.18-charging
  let strength=boot?smooth(phase,16.61,18.04)*(1-smooth(phase,20.19,21.42)):
    reach?smooth(phase,0,.24)*(1-smooth(phase,.53,.86)):
    scan>0?smooth(phase,0,.3)*(1-smooth(phase,.85,1.34)):
    charging>0?smooth(phase,.16,.43)*(1-smooth(phase,.76,1.1)):0
  root.visible=strength>.005
  if(!root.visible)return 0
  const reachOut=reach?strength:0
  root.position.set((boot?-.09:-.177)+reachOut*.088+.016*Math.sin(t*2),-.67+strength*(boot?.566:.53),-.478-reachOut*.135)
  root.rotation.set(1.08-.33*reachOut+.11*Math.cos(t*2),-.24+.062*Math.sin(t*2),.15+.19*Math.sin(t*1.6),'XYZ')
  arm.rotation.x=-.14
  palm.rotation.x=.14*Math.sin(t*3)
  joints.forEach((list,i)=>{
   let curl=boot?.14+.91*(1-smooth(phase,17.24+i*.096,18.29+i*.096))+.56*Math.exp(-((phase-19.65)**2)*9):
    reach?(i===3?.06:.91):scan>0?.13:.62
   list.forEach((o,j)=>o.rotation.x=-curl*(j===0?.76:j===1?1.2:.84)+.047*Math.sin(i+t*4))
  })
  contact.visible=!boot&&!charging
  dial.rotation.z=phase*2;ring.material.color.set(phase<.34?0xff812a:0x58ffcb)
  ring.scale.setScalar(.64+.46*Math.sin(phase*8))
  return strength
 }
}

