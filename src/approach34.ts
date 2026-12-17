import * as T from 'three'
import {airlock} from './airlock35'
import {V,box,glow,tube} from './art'
import {at,lighting,bevel,black,steel,pipe,flatten} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
const P=Math.PI,S=T.MathUtils.smoothstep,C=T.MathUtils.clamp
export function rendezvous(kit){
 const scene=new T.Scene(),space=lighting(scene),camera=new T.PerspectiveCamera(46,1,.018,245)
 const {titleScene,ship,cover}=kit
 const jets=new T.Group()
 const plume=[]
 for(const i of [-1,1]){
  const p=at(jets,2.371*i,.26,1.29*i)
  for(let k=0;k<3;k++){
   const r=.043+k*.019
   const a=at(p,k*.126*i,0,0)
   const m=new T.MeshBasicMaterial({color:0x93ebff,transparent:true,opacity:.25,blending:T.AdditiveBlending,depthWrite:false})
   const f=box(a,m,0,0,.596*i,1,1,1,new T.CylinderGeometry(.076,.171,1.131,24,1,true))
   f.rotation.x=-P/2*i
   glow(a,0x76dfff,0,0,.093*i,1.143,1.006,.84)
  }
  plume.push(p)
 }
 const pod=at(scene,0,0,0)
 // Reuse the berths, glass and pressure body without duplicating geometry.
 for(const child of kit.capsule.children)if(!child.userData.exhaust){
  const twin=child.clone(true)
  twin.visible=true;pod.add(twin)
 }
 const ring=at(pod,0,0,7.164)
 const ports=[]
 for(let j=0;j<3;j++)box(ring,j===1?black:alloy,0,0,.085*j,1,1,1,new T.TorusGeometry(1.11-.024*j,.076,8,64))
 for(let j=0;j<24;j++){
  const a=at(ring,0,0,0);a.rotation.z=j*P/12
  bevel(a,enamel,0,1.096,.12,.174,.202,.277,.021)
  box(a,j%3?alloy:'#a1ffff',0,1.09,.267,.126,.063,.015)
  if(j%12===6)ports.push(glow(a,0x40ceff,0,1.081,.279,1.41,1.38,.89))
 }
 const sun=new T.DirectionalLight(0xffdfbb,3.04);sun.position.set(-5,7,4);scene.add(sun)
 const rim=new T.DirectionalLight(0x4ba2ff,5.15);rim.position.set(3,-1,-5);scene.add(rim)
 const hatch=airlock(scene)
 const collar=at(scene,0,0,0)
 for(let i=0;i<5;i++){
  box(collar,[black,enamel,steel,black,alloy][i],0,0,-.102-.211*i,1,1,1,new T.TorusGeometry(1.44+i*.011,.174,9,56))
 }
 for(let j=0;j<28;j++){
  const f=at(collar,0,0,0);f.rotation.z=P*j/14
  bevel(f,ceramic,0,1.61,-.46,.328,.289,.866,.043)
  box(f,j%7?black:'#ff8237',0,1.763,-.378,.226,.048,.303)
 }
 flatten(collar)
 const arms=[]
 for(let j=0;j<4;j++){
  const a=at(scene,0,0,0);a.rotation.z=P/4+P/2*j
  const beam=at(a,0,0,0)
  for(let s of [-1,1]){
   tube(beam,steel,s*.108,0,0,.082,2.21,.082).rotation.x=P/2
   for(let q=0;q<6;q++)tube(beam,black,s*.108,0,.17+q*.074,.113,.038,.113).rotation.x=P/2
   pipe(beam,black,[[.091*s,.09,1.1],[.207*s,.09,.33],[.247*s,.09,-.41],[.124*s,0,-.923]],.023)
  }
  bevel(beam,ceramic,0,0,-.81,.322,.245,.729,.042)
  bevel(beam,enamel,0,-.164,-1.061,.295,.285,.176)
  box(beam,'#ff9132',0,-.04,-.427,.259,.063,.077)
  for(let k=0;k<5;k++)box(beam,k%2?black:'#ff8521',0,-.205,-.968,.232,.028,.008).position.y+=k*.036
  tube(a,steel,0,1.281,-1.416,.152,2.105,.152).rotation.x=P/2
  tube(a,black,0,1.319,-1.087,.217,.773,.217).rotation.x=P/2
  flatten(beam);arms.push(beam)
 }
 const sky=scene.children.find(o=>o.material?.uniforms?.earth)
 function outer(renderer,t){
  const v=S(t,0,9.6),fire=S(t,5.97,8.3),turn=S(t,.39,7.741)
  cover(null)
  const old=titleScene.children.find(o=>o.material?.uniforms?.earth)
  old.rotation.set(-.112,-.266+.643*v,.13)
  old.material.uniforms.orbitTime.value=3+t
  camera.position.set(0,0,0);camera.rotation.set(0,0,0);camera.fov=49
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  ship.position.set(-.34+1.01*v-2.14*fire,.027+.431*turn,-9.173-2.617*v-3.96*fire)
  ship.rotation.set(.264-.451*turn,.22+2.663*turn,.161+.15*Math.sin(turn*P))
  ship.scale.setScalar(Math.min(1,camera.aspect*.615))
  ship.userData.distress(t)
  ship.add(jets)
  plume.forEach((p,i)=>{
   p.scale.z=.04+S(t,.16+i*.34,.706+i*.34)*(1-S(t,4.25,5.55))*(1+.103*Math.sin(t*62))
   p.visible=p.scale.z>.06
  })
  renderer.render(titleScene,camera);jets.removeFromParent()
 }
 function render(renderer,m,t,act,u){
  if(act==='seal34'){hatch.inside(renderer,u);return}
  const clamp=act==='clamp34',lock=clamp?S(u,.84,2.57):0,side=clamp&&u>2.98
  camera.aspect=innerWidth/innerHeight;camera.fov=46
  camera.position.set(0,0,0);camera.rotation.set(0,0,0)
  if(side){
   const f=S(u,3,9.3)
   if(u<6.12){
    camera.position.set(-7.12+2.01*f,1.433,-3.24-1.47*f)
    camera.lookAt(0,0,-2.378);camera.fov=51
   }else if(u<8.17){
    camera.position.set(-3.491,.838+.328*f,-3.16)
    camera.lookAt(-1,.36,-3.793);camera.fov=42
   }else{
    camera.position.set(-11.58-1.08*f,3.28,-8.56)
    camera.lookAt(0,0,-6.895);camera.fov=59
   }
  }
  camera.updateProjectionMatrix()
  space(t,camera);sky.rotation.set(-.238,.193,.282)
  const move=clamp?1-S(u,0,.97):1
  const r=m.range
  pod.position.set(m.dx*move,m.dy*move,-7.45-(clamp?3.92:r))
  pod.rotation.y=.736*S(r,6,34)*move
  pod.position.x-=7.36*Math.sin(pod.rotation.y)*Math.cos(pod.rotation.z)
  pod.position.z-=7.36*(1-Math.cos(pod.rotation.y))
  pod.rotation.z=.12*Math.sin(t*.66)*move*S(r,4,13)
  ports.forEach(p=>p.material.opacity=.51+.43*Math.cos(t*6))
  hatch.extend(clamp?u:0)
  arms.forEach(a=>{a.position.set(0,1.54-.155*lock,-1.006-1.989*(clamp?S(u,.014,1.675):0))})
  renderer.render(scene,camera)
 }
 return {outer,render}
}
export function resetFlight(m){
 Object.assign(m,{dx:3.8,dy:-1.89,range:34,speed:0,elapsed:0,fail:0,why:'',vx:0,vy:0})
}
export function advance(m,dt,keys,tone){
 m.elapsed+=dt
 if(m.fail>0){
  m.fail-=dt
  if(m.fail<=0)resetFlight(m)
  return
 }
 const down=k=>Number(keys.has(k))
 const a=down('KeyA')-down('KeyD'),b=down('KeyS')-down('KeyW')
 const k=1-Math.exp(-dt*7)
 const lateral=.445+1.678*S(m.range,4,31)
 m.vx+=(a*lateral-m.vx)*k;m.vy+=(b*lateral-m.vy)*k
 m.dx=C(m.dx+m.vx*dt,-5,5);m.dy=C(m.dy+m.vy*dt,-3,3)
 const brake=down('ShiftLeft')||down('ShiftRight')
 const speed=brake?0:down('Space')?3.25:m.range>9?1.16:.46
 m.speed+=(speed-m.speed)*(1-Math.exp(-dt*(brake?6:2.81)))
 const prev=m.range
 if(m.elapsed>1.03)m.range=Math.max(4,m.range-m.speed*dt)
 if(Math.ceil(prev)!==Math.ceil(m.range))tone(m.range<9?880:454,.092,655,.038)
 const error=Math.hypot(m.dx,m.dy)
 if(m.range<=4){
  if(error<=.26&&m.speed<=.76)return true
  m.fail=4.18;m.why=error>.26?'轴线偏差超限':'接近速度过高'
  tone(227,.68,66,.109,'triangle')
 }
}
export function crosshairs(c,m,t,w,h){
 const x=w/2,y=h/2,d=h/(2*Math.tan(23*P/180)),r=m.range
 const green='#7bffdb',orange='#ffaf62',white='#e0faff'
 const err=Math.hypot(m.dx,m.dy),ok=err<=.26
 const a=x+m.dx*d/r,b=y-m.dy*d/r
 function text(str,X,Y,color=white,size=20,align='center'){
  c.textAlign=align;c.fillStyle=color;c.font='bold '+size+'px Consolas,Microsoft YaHei';c.fillText(str,X,Y)
 }
 function arc(X,Y,r,col,p=0,q=P*2){
  c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(X,Y,r,p,q);c.stroke()
 }
 c.fillStyle='#001422cc';c.fillRect(x-347,27,694,80)
 text('01    /    捕获环        '+r.toFixed(2)+' m         '+m.speed.toFixed(2)+' m/s',x,60,m.speed>.76&&r<12?orange:white,27)
 text('锁紧条件    偏差 ≤ 0.26 m     接近速度 ≤ 0.76 m/s',x,90,'#9abed3',18)
 for(let j=0;j<4;j++)arc(x,y,Math.min(205,d*.78/r+28),ok?green:white,j*P/2+.13,j*P/2+1.44)
 arc(x,y,8,white);arc(a,b,13,ok?green:orange)
 if(!ok){c.setLineDash([6,8]);c.strokeStyle=orange;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([])}
 for(let s of [-1,1]){
  const X=x+(x-164)*s
  c.fillStyle='#021828d9';c.fillRect(X-119,y-66,238,132)
  const v=s<0?m.dx:m.dy
  text(s<0?'横向偏差  X':'垂直偏差  Y',X,y-32,'#a0c9de')
  text((v>=0?'+':'')+v.toFixed(2)+' m',X,y+9,Math.abs(v)>.18?orange:green,30)
  text(Math.abs(v)<.18?'保持':s<0?v>0?'D   向右':'A   向左':v>0?'W   向上':'S   向下',X,y+47)
 }
 c.fillStyle='#001422db';c.fillRect(x-439,h-92,878,59)
 text(document.body.classList.contains('watching')?(r<11?'末段制动   /   对接环同轴校正':'相对引导   /   接近救生舱'):m.fail?m.why+'    /    紧急脱离，重新接近':r<11?'松开空格减速    /    Shift 悬停    /    用 WASD 微调对中':'WASD   对中双环      空格   加速      Shift   悬停          E   退出',x,h-55,m.fail||r<11?orange:white,23)
}
