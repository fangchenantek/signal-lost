import {band,flightHUD} from './coolant'
import {salvoAudio,targeting} from './lance37'
import {impactAt,cutAt} from './nova37'
import * as T from 'three'
import {box,orb,glow,tube,V,sky} from './art'
import {at,bevel,black,steel,ice,amber,print,flatten,lamp} from './atelier'
import {reflections} from './materials'
import {evac} from './evac36'
import {containment} from './contain36'
import {ambush} from './ambush33'
import {fang} from './fang26'
import {impacts} from './impact'
import lines from './lines31.json'
import {release36} from './credits36'
const S=T.MathUtils.smoothstep,C=T.MathUtils.clamp,P=Math.PI
const zone=['','01　救生舱内闸','01　乘员前舱','B-03　设备夹层','B-03　掩护撤离','01　撤回新地球号','K-07　隔离弃置舱','K-07　低温封存','K-07　分离闸','安全侧　 /　抛离确认','返航检疫']
import {film41,turn41} from './screen41'
export function rescue(renderer,keys,ui,kit,comms,tone,save,finish,ac,master){
 const salvo=salvoAudio(ac,master,tone)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.02,141)
 scene.add(cam);cam.rotation.order='YXZ'
 reflections(scene);scene.environmentIntensity=.66
 scene.add(new T.HemisphereLight(0xdeedff,0x657da7,1.492))
 const pod=evac(scene),hold=containment(scene),exit=release36(),actor=fang(scene)
 const gate=at(pod.root,0,0,2.47)
 for(const s of [-1,1]){
  box(gate,black,s*1.427,1.411,-1.33,.35,3.118,3.21)
  box(gate,ice,s*1.219,1.671,-.65,.066,.07,1.71)
 }
 box(gate,steel,0,1.311,0,3.156,3.116,.211)
 box(gate,black,0,2.61,-1,3,.169,3.21)
 box(gate,black,0,0,-.55,3,.11,2.71)
 print(gate,'K-07    /    隔离货舱',0,1.42,-.132,1.616,.247,amber,'#0d1423',P)
 flatten(gate)
 const watch=new T.PerspectiveCamera(63,16/9,.061,16)
 watch.position.set(.866,10.59,-4.43);watch.lookAt(-.46,9.236,-7.984)
 const feed=new T.WebGLRenderTarget(416,234)
 const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 ortho.position.z=1;screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:feed.texture})))
 const viewport=new T.Vector4()
 let stamp=-1
 function rear(){
  if(t>stamp||stamp>t+.11){
   stamp=t+.081
   cam.visible=false
   renderer.setRenderTarget(feed);renderer.render(scene,watch);renderer.setRenderTarget(null)
   cam.visible=true
  }
  renderer.getViewport(viewport)
  const w=innerWidth*.208,h=w*9/16
  renderer.setViewport(innerWidth*.752,innerHeight*.865-h,w,h)
  renderer.autoClear=false;renderer.clearDepth();renderer.render(screen,ortho)
  renderer.autoClear=true;renderer.setViewport(viewport)
 }
 const overlay=document.createElement('section')
 overlay.id='ev36';overlay.hidden=true;ui.append(overlay)
 const fx=impacts(scene),ray=new T.Ray(),bay={g:at(scene,0,8,-8.7),f:pod.f,pod:true,flaps:[],onShot}
 const rifle=ambush(cam,bay,kit,tone)
 const {sound}=kit
 const darts=Array.from({length:6},()=>{
  const g=at(scene,0,0,0)
  orb(g,new T.MeshPhysicalMaterial({color:0xdc3712,emissive:0xce3204,roughness:.21,clearcoat:1}),0,0,0,.161,.153,.243)
  orb(g,'#ffe477',0,0,-.093,.079,.083,.089)
  for(let i=0;i<8;i++){
   const l=at(g,0,0,0);l.rotation.z=i*Math.PI/4
   orb(l,i%2?'#ff862a':'#ffeea9',.069,0,.022,.024,.021,.178).rotation.y=.32
   for(let j=0;j<4;j++){
    const d=.044-j*.009
    orb(l,i%3?'#ff5317':'#ffd776',.092+j*.041,.05*Math.sin(i+j),.18+j*.121+.052*Math.sin(i*24+j),d,d,d*1.86)
   }
  }
  flatten(g)
  glow(g,0xff6a16,0,0,-.124,.811,.811,.79)
  return {g,vel:new V()}
 })
 let driftTime=0,charge=0,armed=false,landing=0,crossing=0
 let state,n,t,x,z,y,yaw,pitch,held,cut,elapsed,local,crew,chains,lure,cold,hp,red,hidden,side,dead,walk,cd,hit
 const to=new V(),dir=new V(),anchor=i=>new V(i?2.757:-2.757,11.391,13.624)
 function onShot(eye,look,solid){
  if(n!==6)return false
  ray.set(eye,look)
  for(const i of [0,1]){
   if(chains[i]<=0||ray.distanceToPoint(anchor(i))>.61)continue
   chains[i]=Math.max(0,chains[i]-(solid?3:1))
   hit=.18;sound.crack(null);fx.burst(anchor(i),chains[i]?14:51,true,!chains[i],8)
   if(!chains[i])tone(189,.44,37,.163)
   return true
  }
  return false
 }
 function speak(id){comms.play(id);document.getElementById('sub').hidden=true}
 function cue(dt,k,id){if(local-dt<k&&local>=k)speak(id)}
 function saveStage(num){state.rescue36=num;save({...state})}
 function face(){
  dir.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
  to.set(x,y,z);ray.set(to,dir)
 }
 function stop(){
  rifle.detach();keys.clear();held=false;overlay.hidden=true
  for(const id of ['task31','say31','act31','dot31'])document.getElementById(id).hidden=true
 }
 function stage(k,restore=false){
  if(k===6||k===11){driftTime=0;hold.drift.reset()}
  n=k;local=0;keys.clear();held=false;side=-1;dead=0;hit=0;red=0
  rifle.detach();actor.root.visible=false
  if(k===1){
   x=0;z=-1.717;y=9.179;yaw=0;pitch=-.048
   cut=[0,0];crew=0;elapsed=-1;rifle.reset();rifle.key('Digit2')
   saveStage(1)
  }
  if(k===2){
   if(restore){x=0;z=-5.133;y=9.59;yaw=0;pitch=-.074;cut=[1,1];elapsed=-1;crew=0}
   saveStage(2)
  }
  if(k===3){rifle.reset();x=0;z=-13.373;y=9.59;yaw=0;pitch=-.083;saveStage(3)}
  if(k===4){elapsed=0;rifle.start();z=-13.61;crew=0}
  if(k===5){
   if(restore){x=0;z=-13.88;y=9.59}
   crew=9;elapsed=26;yaw=P;pitch=-.048
   saveStage(5)
  }
  if(k===11){x=0;z=5.22;y=9.59;yaw=P;pitch=0;sound.door(null)}
  if(k===6){
   charge=0;armed=false;landing=0;rifle.reset();bay.f=hold.f;hp=100;chains=[7,7];lure=cold=0
   x=0;y=9.59;z=5.722;pitch=.115;yaw=P
   saveStage(6);sound.hoist(null)
  }
  if(k===7){lure=.001;kit.sound.scan();tone(174,1.84,632,.072)}
  if(k===8){
   x=0;y=9.59;z=7.137;pitch=-.06;yaw=0;chains=[0,0];cold=1;lure=7
   saveStage(8)
  }
  if(k===9){saveStage(9);sound.hoist(null)}
  if(k===10){saveStage(10)}
  for(const a of darts)a.g.visible=false
 }
 function start(s){
  stop();state=s;bay.f=pod.f;hidden=false;t=elapsed=walk=0;cd=0
  x=0;z=5.4;y=9.59;yaw=0;pitch=0;crew=s.rescue36>=5?9:0;cut=[1,1];chains=[7,7];hp=100;cold=lure=0;fx.clear();rifle.reset()
  stage(film41.montage?3:s.rescue36||1,true)
 }
 function move(a,b){
  if(n===3||n>=9||dead)return
  const rate=.0021*((n===4||n===6)?kit.sensitivity():1);yaw-=a*rate;pitch=C(pitch-b*rate,-1.36,1.36)
 }
 function trigger(v,b){
  if(!b)held=v
  if(n===4||n===6)rifle.fire(v,b)
  return true
 }
 function key(k){
  if(k==='KeyH'){hidden=!hidden;return}
  if(dead)return
  if(k==='KeyE'){
   if(n===2&&z< -11.28)stage(3)
   else if(n===5&&z>.39){crossing=local;stage(11)}
   else if(n===8&&z<5.82)stage(9)
   else if(n===10)finish(state)
   return
  }
  if(k==='Space'&&n===11&&local>1){comms.clear();stage(6);return}
  if(k==='Space'&&n===3&&local>1.2){comms.clear();stage(4);return}
  if(n===6&&k==='KeyQ'&&chains.every(v=>!v)){
   if(armed)return
   armed=true;kit.sound.scan();return
  }
  if(n===4||n===6)rifle.key(k)
  keys.add(k)
 }
 function update(dt){
  t+=dt;local+=dt;cd-=dt;red-=dt;hit-=dt
  comms.tick(dt);fx.update(dt)
  if(dead>0){dead+=dt;if(dead>1.95){comms.clear();stage(n===4?3:6,true)}return}
  const k=q=>Number(keys.has(q))
  if(n===1)cue(dt,.19,'cut36')
  if(n===3){
   cue(dt,.183,'back36');if(local>=4.86){if(film41.montage){crew=9;crossing=7;stage(11)}else stage(4)}
   return
  }
  if(n===11){
   if(local+crossing-dt<6.489&&local+crossing>=6.489)speak('heat36')
   if(local-dt<2.612&&local>=2.612)tone(166,.71,55,.113)
   if(local>6.21&&local+crossing>13.34){stage(6);if(film41.montage){chains=[0,0];charge=1;stage(7)}}
   return
  }
  if(n===9){
   cue(dt,.27,'ten36');cue(dt,3.24,'lock37')
   cue(dt,6.87,'ice37');cue(dt,10.81,'shot37');cue(dt,19.52,'zero37')
   salvo(local,dt)
   if(local-dt<3.14&&local>=3.14){sound.door(null);tone(81,2.472,29,.164)}
   if(local>cutAt)stage(10)
   return
  }
  if(n===10)return
  yaw+=(k('ArrowLeft')-k('ArrowRight'))*dt*1.862
  const f=k('KeyW')-k('KeyS'),r=k('KeyD')-k('KeyA'),v=(k('ShiftLeft')&&n!==6?4.26:2.71)*dt/Math.max(1,Math.hypot(f,r))
  const dx=(r*Math.cos(yaw)-f*Math.sin(yaw))*v,dz=(-r*Math.sin(yaw)-f*Math.cos(yaw))*v
  const oldX=x,oldZ=z
  if(n===1){x=C(x+dx,-.433,.433);z=C(z+dz,-2.887,-1.221)}
  if(n===2||n===5){
   const zz=C(z+dz,n===2?-13.36:-15.116,n===5?1.739:-1.198)
   x=C(x+dx,-.458,.458)
   if((n===5||local>1.04||zz> -2.92))z=zz
   y=9.173+.417*S(-z,4.12,5.38)
  }
  if(n===4){
   const nx=C(x+dx,-1.06,1.06),nz=C(z+dz,-15.411,-12.869)
   if(rifle.permits(nx,z,x,z))x=nx
   if(rifle.permits(x,nz,x,z))z=nz
  }
  if(n===6||n===7){
   x=C(x+dx,-3.346,3.346);z=C(z+dz,Math.abs(x-2.821)<.55?5.48:4.726,8.307)
   y=C(y+dt*(k('Space')-k('ShiftLeft'))*2.16,9.46,13.145)
  }
  if(n===8){x=C(x+dx,-2.81,2.81);z=C(z+dz,Math.abs(x-2.821)<.55?5.48:4.526,8.221)}
  const dist=Math.hypot(oldX-x,oldZ-z)
  walk+=dist
  if(n!==6&&Math.floor(walk/.746)!==Math.floor((walk-dist)/.746))tone(111,.13,41,.059)
  face()
  if(n>=6&&n<=8)hold.drift.step(dt,driftTime+=dt,to)
  if(n===1){
   side=-1
   for(let i of [0,1]){
    const p=new V(i?.443:-.443,9.123,-3.582)
    if(cut[i]<1&&ray.distanceToPoint(p)<.221&&p.distanceTo(to)<2.445){
     side=i
     if(held){
      cut[i]=Math.min(1,cut[i]+dt*1.256)
      if(cd<0){fx.burst(p,5,false,false,8);tone(693,.113,1633,.052,'triangle');cd=.083}
      if(cut[i]===1){sound.crack(null);tone(226,.281,45,.183)}
     }
    }
   }
   if(cut.every(v=>v===1)){sound.door(null);stage(2)}
  }
  if(n===4){
   elapsed=local
   cue(dt,.485,'rush36');cue(dt,11.814,'half36')
   crew=pod.crew.filter((a,i)=>a.from+Math.max(0,elapsed-i*1.69-.41)*2.293>1.21).length
   if(crew>landing){tone(584+crew*52,.194,788+crew*47,.088);landing=crew}
   const result=rifle.direct(dt,x,z,yaw,pitch,!!dist,keys)
   if(rifle.text().dead){dead=.024;return}
   if(result==='clear'&&crew===9){stage(5);return}
  }else if(n===5){
   rifle.settle(dt,true)
   cue(dt,.12,'nine36');cue(dt,6.489,'heat36')
  }else if(n===6){
   cue(dt,.274,'off36');cue(dt,5.22,'sure36')
   if(chains.some(v=>v))cue(dt,9.213,'gill36')
   rifle.direct(dt,x,z,yaw,pitch,!!dist,keys,y)
   if(armed){
    const was=charge
    charge=C(charge+dt*(band(x,y).center&&band(x,y).level?.232:-.103),0,1)
    if(Math.floor(was*10)<Math.floor(charge*10))tone(446+charge*654,.061,793)
    if(charge>=1){stage(7);return}
   }
   const every=[2.71,2.16,1.71][kit.level()]
   if(local>4&&local%every<dt){
    const a=darts.find(o=>!o.g.visible)
    if(a){
     a.passed41=false;a.g.visible=true;a.g.position.set(.24,10.823,12.54)
     a.vel.copy(to).sub(a.g.position).normalize().multiplyScalar(4.41)
     a.g.quaternion.setFromUnitVectors(new V(0,0,-1),dir.copy(a.vel).normalize())
     sound.cry(kit.home.position,'strike',true)
    }
   }
   for(const a of darts)if(a.g.visible){
    a.g.position.addScaledVector(a.vel,dt);a.g.rotateZ(dt*5.4)
    if(a.g.position.distanceTo(to)<.526){
     hp=kit.immune()?100:Math.max(0,hp-[10,15,22][kit.level()]);red=.381;a.g.visible=false
     tone(153,.28,37,.148)
     if(!hp)dead=.024
    }else if(a.g.position.z<4||a.g.position.y<8||a.g.position.y>14.57)a.g.visible=false
   }
  }else if(n===7){
   lure=local;cold=S(local,2.44,6.38)
   cue(dt,3.06,'ice36')
   if(local>9.47)stage(film41.montage?9:8)
  }else if(n===8)cue(dt,.067,'out36')
 }

 function draw(){
  const $=id=>document.getElementById(id),review=n===3||n>=9
  pod.root.visible=n<=5;hold.root.visible=n>=6&&n<=8||n===11
  if(n<=5){
   crew=pod.draw(t,cut,n===1?0:n===2?S(local,.23,1.029):1,n===4||n===5?elapsed:-2,n===4?S(local,.01,1.122):n===5?1-S(local,.41,1.65):0)

  }
  if(n>=6&&n<9)hold.draw(local,true,chains,lure,cold,band(x,y).center&&band(x,y).level,charge)
  const stats=rifle.text()
  const combat=n===4||n===6
  actor.root.visible=n===3||n===11&&local<3.26
  cam.fov=68;cam.position.set(x,y,z);cam.rotation.set(pitch,yaw,0)
  if(n===3){
   const v=S(local,.07,4.58)
   actor.root.position.set(.104,8,-13.781-.94*v);actor.root.rotation.y=P
   actor.pose(local,'idle')
   cam.position.set(-1.307+.396*v,9.613-.28*v,-15.94)
   cam.lookAt(0,9.24,-13.08);cam.fov=61
  }
  if(n===11){
   hold.draw(local*.16,true,[7,7],0,0)
   actor.root.position.set(-.37,8,4.712+1.667*Math.min(local,1.534))
   actor.root.rotation.y=.137
   actor.pose(local,local<1.53?'walk':'idle')
   if(local<3.26){
    cam.position.set(2.881,9.47+.143*local,8.473)
    cam.lookAt(-.25,9.226,5.141+1.027*Math.min(local,1.57));cam.fov=61
   }else{
    const v=S(local,3.26,7.603)
    cam.position.set(-2.246+1.791*v,9.72+1.41*v,7.313+.886*v)
    cam.lookAt(0,10.979,14.32);cam.fov=56-15*v
   }
  }
  rifle.render(n===1||combat)
  if(n===1){
   const point=side>=0&&held?cam.worldToLocal(new V(side?.443:-.443,9.178-.136*cut[side],-3.588)):null
   kit.edge(true,t,2,1,walk,local,2,point)
  }
  if(n===7){cam.position.set(-3.39+2.234*S(local,0,9),10.63+S(local,1,6)*1.425,5.01);cam.lookAt(0,10.26,12.437-1.548*S(local,1,6));cam.fov=54+7*S(local,0,5)}
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  const a=n===1?'对准两侧橙色锁销　·　按住左键切割':n===2?'走到前舱尽头，接替佳佳守门':n===3?'佳佳正在组织撤离':n===4?'守住隔离门　·　清除夹层拟生体':n===5?'沿原路走过对接廊，返回分离闸':n===6?chains.some(v=>v)?'射断两侧发光的抓握关节　·　躲避喷射':armed?'保持高度与中轴　 /　 热源充能 '+Math.floor(charge*100)+'%':'按 Q 启动热源　·　蓝环无需射击':n===7?'热源已捕获　·　低温喷淋':n===8?'退到白色双门前，确认十人信标':''
  const hint=n===2&&z< -11.28?'E　接管防线':n===5&&z>.39?'E　进入 K-07，引走母体':n===8&&z<5.82?'E　确认撤回，抛离污染舱':n===10?'E　检疫结束，返回私人舱':n===1?side>=0?'左键　切割 '+Math.round(100*cut[side])+' %':'瞄准锁销　 /　'+cut.filter(v=>v===1).length+'  ·  2':n===6?'空格上浮　 Shift 下潜　 /　 WASD 平移':''
  $('task31').hidden=hidden||review
  $('task31').innerHTML='<small>新地球号　　 /　　 '+zone[n]+'</small><br>'+a
  $('act31').hidden=hidden||!hint;$('act31').textContent=hint
  $('dot31').hidden=true
  const clip=lines[comms.key]
  $('say31').hidden=hidden
  $('say31').textContent=clip?['舰载系统','老方','佳佳','夏天明'][clip[0]]+'　　'+clip[1]:''
  let bars=''
  if(n===4||n===5){
   bars='<aside>安全侧　'+crew+' / 9　　'+Array.from({length:9},(_,i)=>i<crew?'▰':'▱').join(' ')+'</aside>'
  }
  if(n===4&&crew<9)bars+='<div class="rear36">●　LIVE　 /　 对接廊</div>'
  if(n===4)bars+='<em>剩余　'+stats.targets.length+'　　　装甲　'+stats.hp+'</em>'
  if(n===6){
   cam.updateMatrixWorld(true)
   bars+='<em>装甲　'+hp+'　 /　高度 '+(y-8).toFixed(1)+' m</em>'
   bars+=chains.some(v=>v)?'<aside>磁靴脱离　 /　锚点　'+chains.join('　·　')+'</aside>':flightHUD(cam,x,y,yaw,armed,charge)
   for(let i of [0,1])if(chains[i]){
    const p=anchor(i).project(cam)
    if(p.z>0&&p.z<1)bars+='<i style="left:'+((1+p.x)*50)+'%;top:'+((1-p.y)*50)+'%">'+chains[i]+'</i>'
   }
  }
  if(combat)bars+='<strong>'+['','破晓','弧光','惊雷'][stats.gun]+'　'+(stats.reload?'装填中':stats.gun===2?'∞':stats.ammo)+'　 /　 R 换弹</strong>'
  if(n===1||combat&&(stats.focus<.5||hit>0||stats.hit>0))bars+='<b style="color:'+(n===1&&side>=0?'#ffc859':'#c8faff')+'">'+(hit>0||stats.hit>0?'×':'＋')+'</b>'
  if(dead)bars='<b>生命信号中断　 /　 恢复检查点</b>'
  if(n===11)bars='<div class="route36"><small>转运总线　 /　 负压分流</small><span>01　乘员前舱 ─── 安全侧　　 09 / 09　已封闭</span><span>B-03　设备夹层 ─── K-07　 '+(local<3.26?'切换热源':'热源跟随　01')+'</span></div>'
  if(n===9)bars=targeting(local)
  if(n===10)bars='<b>检疫第 21 日<br>10 人通过　 /　 科研段持续隔离</b>'
  overlay.hidden=hidden;overlay.innerHTML=bars
  overlay.style.boxShadow=red>0||n===4&&stats.red>0?'inset 0 0 14vh #fe270690':''
  if(n===9||n===10)exit(renderer,n===9?local:cutAt+local)
  else {if(combat)kit.scope(renderer,scene,cam);renderer.render(scene,cam);if(n===4&&crew<9&&!hidden)rear()}
 }
  function follow(dt){
  film41.mark('rescue '+n)
  if(film41.montage){
   if(n===10)key('KeyE')
   return
  }
  keys.clear()
  function aim(a,b,c){
   const y0=Math.atan2(x-a,z-c),p0=Math.atan2(b-y,Math.max(.2,Math.hypot(x-a,z-c)))
   yaw=turn41(yaw,y0,dt,true);pitch=turn41(pitch,p0,dt,true)
   return Math.cos(yaw-y0)*Math.cos(pitch-p0)>.9989
  }
  if(n===1){
   const a=cut[0]<1?-.443:.443
   trigger(aim(a,9.124,-3.582)&&local>1.17,0)
  }else if(n===2||n===5||n===8){
   const end=n===2?-12.71:n===5?1.02:5.31
   if(Math.abs(z-end)<.06){
    if(n!==8||local>3.64)key('KeyE')
   }else if(aim(0,y-.033*Math.abs(end-z),end)&&local>(n===2?1.17:.57))keys.add('KeyW')
  }else if(n===4){
   const q=rifle.text().targets.filter(r=>r[5]).sort((a,b)=>b[2]-a[2])[0]
   trigger(!!q&&aim(q[0],q[1]+(q[4]==='ram'?1.1:.606),q[2]),0)
  }else if(n===6){
   // Counter the latest dart after it commits. Stay inside the heating band.
   const dart=darts.find(o=>o.g.visible&&o.g.position.z>z+.75&&o.g.position.z<z+6.65)
   if(dart){
    const impact=dart.g.position.x+(z-dart.g.position.z)*dart.vel.x/dart.vel.z
    if(Math.abs(x-impact)<1.27){
     const sign=impact<0?1:-1
     keys.add(sign>0?'KeyA':'KeyD')
     if(!dart.passed41){film41.evadedPods++;dart.passed41=true}
    }
   }
   const i=chains.findIndex(v=>v>0)
   if(i!==-1){
    const a=anchor(i)
    trigger(aim(a.x,a.y,a.z)&&local>1.67,0)
   }else{
    trigger(false,0);aim(0,10.44,13.37)
    if(y<10.93)keys.add('Space')
    else if(!armed&&local>7.7)key('KeyQ')
   }
  }else if(n===10&&local>.79)key('KeyE')
 }

return {defeated:()=>dead>0,retry:()=>stage(n===4?3:6,true),follow,scene,cam,draw,key,trigger,move,update,start,stop,needs:()=>n===10,text:()=>({act:'rescue36',rescue36:n,pose:hold.frozenPose,destroyed:n===10||n===9&&local>=impactAt,band:band(x,y),floating:hold.drift.count,area:n===11?'进入 K-07':zone[n],u:local,x,z,h:8,y,yaw,pitch,voice:comms.key,cut,side,crew,chains,armed,charge,lure,cold,hp,dead,combat:n===4||n===6?rifle.text():null})}
}
