import * as T from 'three'
import {bay61} from './berth61'
import {V,box,glow,tube} from './art'
import {at} from './atelier'

const P=Math.PI,S=T.MathUtils.smoothstep,C=T.MathUtils.clamp
export function rendezvous(kit){
 const scene=new T.Group(),camera=new T.PerspectiveCamera(46,1,.018,245)
 const {titleScene,ship,cover}=kit
 const pod=at(scene,0,0,0)
 const body52=at(pod,0,0,0)
 body52.scale.copy(kit.capsule.scale)
 // Reuse the berths, glass and pressure body without duplicating geometry.
 for(const child of kit.capsule.children)if(!child.userData.exhaust){
  const twin=child.clone(true)
  twin.visible=true;body52.add(twin)
 }
 const contact=body52.clone()
 contact.scale.multiplyScalar(.052)
 const stage=bay61(kit)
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
  ship.userData.distress(t,true,true)
  if(t>9.6){
   const d=t-9.6,k=S(d,0,4.7),travel=.63*d*d+.41*d
   // A trailing camera settles just off the port engine, then loses ground.
   ship.rotation.set(-.187+.17*k,2.883+1.359*k,.161-.14*k)
   ship.position.set(-1.47+1.13*k+.354*travel,.458-.627*k+.029*travel,-15.75+4.53*k-travel)
   old.rotation.y+=.26*k
   contact.position.set(34+.071*travel,3.3,-102-.22*travel)
   contact.rotation.y=Math.PI
   titleScene.add(contact)
  }
  renderer.render(titleScene,camera);contact.removeFromParent()
 }
 return {outer,render:stage.meet,prepare:stage.prepare}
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
 c.save()
 if(document.body.classList.contains('watching'))c.translate(0,Math.max(0,74*900/innerHeight-6))
 c.fillStyle='#001422cc';c.fillRect(x-347,27,694,80)
 text('01    /    捕获环        '+r.toFixed(2)+' m         '+m.speed.toFixed(2)+' m/s',x,60,m.speed>.76&&r<12?orange:white,27)
 text('锁紧条件    偏差 ≤ 0.26 m     接近速度 ≤ 0.76 m/s',x,90,'#9abed3',18)
 c.restore()
 for(let j=0;j<4;j++)arc(x,y,Math.min(205,d*.78/r+28),ok?green:white,j*P/2+.13,j*P/2+1.44)
 arc(x,y,8,white);arc(a,b,13,ok?green:orange)
 if(!ok){c.setLineDash([6,8]);c.strokeStyle=orange;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([])}
 for(let s of [-1,1]){
  const X=x+Math.min(x-164,665)*s
  c.fillStyle='#021828d9';c.fillRect(X-119,y-66,238,132)
  const v=s<0?m.dx:m.dy
  text(s<0?'横向偏差  X':'垂直偏差  Y',X,y-32,'#a0c9de')
  text((v>=0?'+':'')+v.toFixed(2)+' m',X,y+9,Math.abs(v)>.18?orange:green,30)
  text(Math.abs(v)<.18?'保持':s<0?v>0?'D   向右':'A   向左':v>0?'W   向上':'S   向下',X,y+47)
 }
 c.fillStyle='#001422db';c.fillRect(x-439,h-92,878,59)
 text(document.body.classList.contains('watching')?(r<11?'末段制动   /   对接环同轴校正':'相对引导   /   接近救生舱'):m.fail?m.why+'    /    紧急脱离，重新接近':r<11?'松开空格减速    /    Shift 悬停    /    用 WASD 微调对中':'WASD   对中双环      空格   加速      Shift   悬停          E   退出',x,h-55,m.fail||r<11?orange:white,23)
}
