import {pass,waypoint} from './course35'
import * as T from 'three'
import {V} from './art'
import {struggle} from './breach35'
import {bridge} from './bridge34'
import {rendezvous,resetFlight,advance,crosshairs} from './approach34'
import dialogue from './lines31.json'
const S=T.MathUtils.smoothstep,C=T.MathUtils.clamp,P=Math.PI
export const arrival={x:37.91,h:8,z:-8.69,yaw:-P/2,pitch:-.083,logged:true,found:true,seen:true,traced:true,seal:true,aligned:true,trail:true,archive:true,gate33:true,clear33:true,proof:true}
export const timings={view35:Infinity,bulk35:2.88,gate34:2.67,radio34:Infinity,call34:33.68,bus34:Infinity,live34:3.2,turn34:27.21,fly34:Infinity,clamp34:9.45,seal34:8.84}
export const prompts={bulk35:'B-09   /   确认正压，开启隔离门',gate34:'授权通行   /   前往主舰桥',radio34:'01   /   比对救生舱遥测',bus34:'02   /   调配推进电力',turn34:'主控席   /   确认转向拦截',fly34:'引导接近   /   锁定救生舱',seal34:'捕获完成   /   开始密封检查'}
export function target34(s,x,z,h){
 if(!s.proof)return
 if(s.sealed34)return ['均压通过　 /　 按 E 前往对接廊救人',x,z]
 if(h>11)return ['返回检修升降台',13.328,-8.097]
 if(h<7)return ['乘升降机返回科研甲板',13,-1.25]
 if(z> -4.39&&x<23)return ['从隔热门返回转运区',19.576,-4.82]
 if(x<20.13&&z< -4.38)return ['绕过冰台　·　回转运区',x<14.7?14.35:21.07,z< -8.44?-11.7:-4.97]
 if(x<22.5)return ['进入冷链转运闸',22.98,-8.7]
 if(x<38.85||x<39.05&&Math.abs(z+8.7)>.47)return ['救生舱信号已到达　·　穿过两个底座之间',39,-8.7]
 if(!s.bridge34)return ['前往主舰桥　·　打开前方舱门',42.03,-8.7]
 if(!s.bulk35)return waypoint(x,z,s.clean35)
 if(x<82)return waypoint(x,z,true)
 x-=40
 const [goal,a,b]=bridgeGoal(s,x,z)
 return [goal,a+40,b]
}
function bridgeGoal(s,x,z){
 if(x<46.36)return ['直行　·　进入主舰桥',46.79,-8.7]
 if(!s.ident34)return ['左侧 01 台　·　分离第十个心跳',48.73,-11.2]
 if(!s.power34)return ['右侧 02 台　·　调配电力',48.73,-6.2]
 if(x<49&&Math.abs(z+8.7)>1.25)return ['从两台之间走向主控席',47.76,-8.7]
 return [s.caught34?'主控席　·　确认对接密封':s.turned34?'主控席　·　引导救生舱对接':'主控席　·　调转新地球号',53.73,-8.7]
}
export function hotspot34(s,x,z,yaw){
 if(!s.proof||s.sealed34)return ''
 const sees=(a,b,r)=>Math.hypot(a-x,b-z)<r&&Math.cos(Math.atan2(a-x,z-b)+yaw)>.23
 if(!s.bridge34)return sees(42.04,-8.7,1.93)?'gate34':''
 if(!s.bulk35)return s.clean35&&sees(82,-8.7,2.13)?'bulk35':''
 x-=40
 if(!s.ident34)return x<48.38&&sees(48.73,-11.2,2.344)?'radio34':''
 if(!s.power34)return x<48.38&&sees(48.73,-6.2,2.344)?'bus34':''
 return sees(53.73,-8.7,2.521)?s.caught34?'seal34':s.turned34?'fly34':'turn34':''
}
export function open34(s,x,z){
 const a=Math.abs(z+8.7)
 if(x<39.05)return a<2.066
 if(!s.proof)return false
 if(x<41.25)return a<.521
 if(!s.bridge34)return x<41.649&&a<.831
 if(x<82)return pass(x,z)&&(s.bulk35||x<81.47)
 if(!s.bulk35)return false
 x-=40
 if(x<46.36)return a<1.286
 if(x<47.84)return a<4.65
 if(x<49.44)return a<1.147||a>3.89&&a<4.68
 if(x<50.478)return a<4.58
 if(x>=52.08&&x<54.818&&a<1.079)return false
 return x<56.21&&a<2.049
}
const takes={call34:[[.28,'echo34'],[5.37,'ping34'],[7.29,'temp34'],[10.51,'bang34'],[13.72,'ventlock34'],[16.53,'bolt34'],[20.32,'order34'],[23.69,'fast34'],[27.16,'mark34'],[30.96,'rush34']],bus34:[[.8,'power34']],turn34:[[1.89,'turn34']],fly34:[[.13,'lamp34'],[5.73,'sway34']],clamp34:[[3.4,'rush34']],seal34:[[.18,'sealcall34'],[4.94,'sealok34']]}
import {operator56} from './panel56'
export function pursuit(lab,ui,kit,tone,comms,keys,renderer,scene,begin,end,cam){
 const operate=operator56(cam)
 let lastPress=-10,pressRow=0
 // UV to world coordinates on the two bridge screens, pitched back 0.13 rad.
 function touch(z,px,py,w,press){
  const h=(.5-py/720)*1.006
  const local=cam.worldToLocal(new T.Vector3(88.732+.13*h-.137,9.612+.992*h,z+1.788*(px/1280-.5)))
  operate({local,w,press})
 }
 const deck=bridge(lab);deck.root.position.x+=40
 const sky=scene.children.find(o=>o.material?.uniforms?.earth)
 let flight,incident
 const m:any={active:-1,lag:76,cursor:0,shed:[false,false,false,false],warn:0,drag:false}
 const hud=document.createElement('canvas');hud.id='ops34';hud.hidden=true;ui.prepend(hud)
 const c=hud.getContext('2d')
 function setLag(d){m.lag=C(Math.round(d),0,360);m.warn=0}
 function init(id){
  m.warn=0;m.drag=false
  if(id==='view35')m.pane=0
  if(id==='bulk35')kit.sound.door(null)
  if(id==='gate34'){kit.sound.door(null);m.lag=76;m.shed.fill(false)}
  if(id==='radio34'){setLag(76);kit.sound.scan()}
  if(id==='bus34'){lastPress=-10;m.cursor=0;m.shed.fill(false)}
  if(id==='radio34'||id==='call34')incident??=struggle()
  if(id==='turn34'||id==='fly34'||id==='clamp34'||id==='seal34')flight??=rendezvous(kit)
  if(id==='fly34')resetFlight(m)
  if(id==='seal34')kit.sound.hoist(null)
 }
 function key(id,k,u){
  if(id==='view35'){
   if(['KeyE','KeyR','Space'].includes(k))return end()
   const d=['KeyA','ArrowLeft'].includes(k)?-1:['KeyD','ArrowRight'].includes(k)?1:0
   if(d){m.pane=(m.pane+5+d)%5;tone(791,.08,1017)}
   return
  }
  if(id==='fly34'){
   if(k==='KeyE'){end();return}
   keys.add(k);return
  }
  if(id==='radio34'){
   if(k==='Space')return end()
   if(k==='KeyE'&&u>.81){
    if(Math.abs(m.lag-184)<=4){m.lag=184;tone(1231,.25,822);begin('call34',timings.call34)}
    else{tone(124,.28,71);m.warn=1.65}
   }else{
    const d=['KeyA','ArrowLeft'].includes(k)?-1:['KeyD','ArrowRight'].includes(k)?1:0
    if(d){setLag(m.lag+2*d);keys.add(k)}
   }
   return
  }
  if(id==='bus34'){
   if(k==='Space')return end()
   const d=['KeyA','KeyW','ArrowUp','ArrowLeft'].includes(k)?-1:['KeyD','KeyS','ArrowDown','ArrowRight'].includes(k)?1:0
   if(d){m.cursor=(m.cursor+4+d)%4;tone(671,.095,431);m.warn=0}
   if(k==='KeyE'&&u>.77){
    lastPress=u;pressRow=m.cursor
    if(m.shed[0]&&m.shed[2]){comms.clear();begin('live34',timings.live34);tone(146,2.71,401,.095,'triangle')}
    else if(m.cursor%2){m.warn=1.81;tone(149,.24,69)}
    else{m.shed[m.cursor]=!m.shed[m.cursor];m.warn=0;tone(362,.21,899)}
   }
   return
  }
  if(k==='Space'&&u>.69&&id!=='seal34')end()
 }
 function step(id,u,dt){
  m.warn=Math.max(0,m.warn-dt)
  if(id==='radio34'){
   const n=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
   if(n){m.lag=C(m.lag+dt*n*78,0,360);m.warn=0}
   if(dt>0&&u%.82<dt)tone(101,.148,47,.092)
   if(u>.184&&(u-.184)%.82<dt)tone(235,.118,83,.05)
  }
  if(id==='fly34'&&advance(m,dt,keys,tone)){comms.clear();begin('clamp34',timings.clamp34);return}
  for(const [at,line] of takes[id]||[])if(u-dt<at&&u>=at)comms.play(line)
  comms.tick(dt);document.getElementById('sub').hidden=true
  if(id==='call34'){
   for(let at of [9.77,11.56,16.18,17.29,19.72,23.44]){
    if(u-dt<at&&u>=at){
     kit.sound.crack(null);tone(94,.477,24,.215,'triangle')
     if(at===9.77||at===17.29)kit.sound.cry(kit.home.position,'strike',true)
    }
   }
   if(u>10&&u<30&&u%2.38<dt)tone(661,.247,493,.022,'triangle')
  }
  if(id==='clamp34')for(const t of [3.17,6.14,6.63,7.18,7.89]){
   if(u-dt<t&&u>=t){tone(198,.27,53,.14,'triangle');if(t===3.17)kit.sound.hoist(null)}
  }
  if(id==='seal34'&&u-dt<4.86&&u>=4.86)kit.sound.door(null)
  if(id==='turn34'){
   for(const [start,f,hz,len] of [[.74,137,38,.42],[5.5,73,163,4.55],[8.08,216,44,1.6],[13.86,46,117,3.71],[14.12,95,229,3.1]]){
    if(u-dt<start&&u>=start)tone(f,len,hz,.129,'triangle')
   }
  }
  if(id==='clamp34'&&u-dt<2.53&&u>=2.53){kit.sound.hoist(null);tone(93,.77,21,.183,'triangle')}
  if(id==='seal34'&&u-dt<4.34&&u>=4.34)tone(900,.382,1480,.068)
 }
 function render(id,u,t,s,worldCut,actor,hide){
  const cut=([x,y,z],[a,b,c],f,snap=false)=>worldCut([x+40,y,z],[a+40,b,c],f,snap)
  if(id==='bulk35')cut([40.56+.41*S(u,.41,2.75),9.61,-8.7],[48,9.62,-8.7],68)
  const turn=id==='turn34',call=id==='call34',bus=id==='bus34'||id==='live34',sync=id==='radio34'
  const fly=id==='fly34'||id==='clamp34'
  m.active=sync||call?0:bus?1:turn?2:-1
  deck.frame(t,m,s,id,u)
  sky.rotation.set(s.bridge34&&s.proof&&deck.root.visible?-.101:0,s.bridge34?(turn?-1.44+1.012*S(u,4.777,8.157):s.turned34?-.43:-1.44):0,turn?.251*S(u,4,8):0)
  hud.hidden=hide||!(call||fly||turn||id==='seal34'||id==='live34')
  let w=1600,h=900
  if(!hud.hidden){
   w=innerWidth*900/innerHeight
   // Give the reticle a native-resolution backing store. Leave the author's
   // 900-unit drawing coordinates intact and centre the optics to subpixels.
   const scale=Math.min(1.5,devicePixelRatio,3840/innerWidth)
   const hw=Math.round(innerWidth*scale),hh=Math.round(innerHeight*scale)
   if(hud.width!==hw||hud.height!==hh){hud.width=hw;hud.height=hh}
   c.setTransform(hw/w,0,0,hh/h,0,0)
   c.clearRect(0,0,w,h)
  }
  function text(x,y,a,n=24,col='#b0edff',align='left'){
   c.font='bold '+n+'px Consolas,Microsoft YaHei';c.fillStyle=col;c.textAlign=align;c.fillText(a,x,y)
  }
  function tag(a,b){
   c.fillStyle='#00111ccc';c.fillRect(42,47,435,101)
   c.fillStyle='#52eaff';c.fillRect(42,47,4,101)
   text(66,87,a,24);text(66,123,b,20,'#bed1df')
  }
  let custom=null,sub=''
  if(id==='view35'){
   const sign=m.pane<3?-1:1
   if(m.pane===0)cut([53.89,9.962,-8.7],[63,8.26,-8.7],91,true)
   else if(m.pane===1||m.pane===4)cut([54.64,9.567,-8.7+sign*.92],[55.101,9.558,-8.7+sign*1.517],57,true)
   else cut([54.39,9.877,-8.7+sign*.39],[55.327,9.28,-8.7+sign*.593],37,true)
   sub='舰长席　 /　'+['全息星图','全舰损管','姿态基准','交会引导','交会序列'][m.pane]+'　　 A / D 切屏　 ·　 R 离座'
  }
  if(id==='gate34'){
   worldCut([40.84+.62*S(u,0,2.63),9.625,-8.7],[52,9.616,-8.7],68)
   sub='回风污染    /    穿过水循环大厅，前往 B-09 隔离门'
  }
  operate()
  if(sync||bus||call){
   const z=bus?-6.2:-11.2
   cut([47.423,9.744,z],[48.606,9.571,z],Math.max(58,2*Math.atan(1.019/innerRatio()/1.085)*180/P),call||id==='live34')
   if(sync)touch(z,445+790*m.lag/360,608,S(u,1.04,1.48)*(1-S(u,3.23,3.72)),1)
   if(id==='bus34'){
    const d=u-lastPress
    touch(z,573,225+110*(d<.57?pressRow:m.cursor),S(d,0,.22)*(1-S(d,.31,.59)),S(d,0,.17)*(1-S(d,.21,.44)))
   }
   if(id==='live34')touch(z,1030,393,S(u,0,.25)*(1-S(u,.51,.82)),S(u,.07,.3)*(1-S(u,.39,.59)))
   if(sync&&u<1.6)sub='滚轮或拖动鼠标调相　 ·　 空格退出'
   if(bus&&u<.8)sub='W / S  选择回路　　E  切换或确认　　空格退出'
   if(id==='live34'){tag('供电转接完成','S-02  单飞取消    /    母舰推进 100 MW');sub='主控席已解锁　·　确认拦截航向'}
   if(call){
    if(u>=9.72&&u<12.82||u>=15.8&&u<20.33||u>23.431&&u<25.617){
     custom=()=>incident(renderer,u)
     tag('●  LIVE    /    '+(u<11.68?'CAM 03    设备夹层':'CAM 02    前舱通道'),u<11.68?'冷链箱 07   /   活体脱出':u<17.36?'B-03   隔离门受冲击':'B-03   锁销断裂   /   人员撤离')
     if(u>17.36) {c.fillStyle='#ff401e';c.fillRect(42,47,5,101)}
    }else if(u>=5.14&&u<12.82||u>=20.13&&u<25.251||u>=26&&u<31.016){
     const q=u<12.82?u-5.14:u<26?u-19.2:u-24
     custom=()=>kit.jia(renderer,q)
     tag('●  LIVE     佳佳   /   救生舱 01',u<20?'双向通话    +    前舱':'低带宽回传    /    推进已切断')
     if(u>=20.13&&u<20.69||u>24.81&&u<25.251){
      c.fillStyle='#7cddff73'
      for(let j=0;j<88;j++)c.fillRect(w*Math.sin(j*27+u*25),h*(.5+.5*Math.cos(j+u*5)),w*.79,1+j%7)
     }
    }else if(u>=12.82&&u<20.13){
     const v=S(u,12.82,19.85),beat=.5+.5*Math.sin(7.662*u)
     worldCut([42.171+v*.237,9.158-.228*v,-8.736+.258*v],[43.546,8.667,-8.431],53-14*v,true)
     tag('●  LIVE     CAM 03   /   设备夹层','MED 07     −'+(27.7-.121*(u-12.82)).toFixed(1)+' °C    ↑    回风关闭')
     c.strokeStyle='#ff9960';c.lineWidth=2.4;c.beginPath();c.arc(w*.5,h*.49,82+11*beat,0,6.284);c.stroke()
     text(w/2,656,'10     /     +184 ms',28,'#ffd49a','center')
    }else if(u>25.24&&u<26){c.fillStyle='#041222';c.fillRect(0,0,w,h);text(w/2,448,'信号中断   /   重连中',29,'#f4ad72','center')}
    else if(u>=31.016){cut([46.91,9.61,-9.61],[50.084,9.714,-6.84],70,true);tag('拦截窗口    /    17 MIN','S-02 仅限单人    /    右台调电，母舰接回 09 人')}
   }
  }
  if(turn){
   const f=S(u,0,1.95)
   if(u<5.35){
    const a=actor.root
    a.visible=true;a.position.set(93.713,8.313,-8.7);a.rotation.set(0,P/2,0)
    actor.pose(u,'helm')
    if(u<1.93)cut([53.246+.309*f,9.876-.244*f,-7.04],[53.728,9.344,-8.207],54,true)
    else{
     let p=S(u,1.93,5.35)
     cut([54.674,10.028+.131*p,-7.711-.54*p],[53.867,9.684+.168*p,-8.7],42-8*p,true)
    }
   }else if(u<8.08){
    cut([53.89,9.962,-8.7],[63,8.26,-8.7],91,true)
    tag('手动接管   /   姿控喷口点火','Δψ   '+(152.6*(1-S(u,5.28,15.9))).toFixed(1)+'°')
   }else{
    custom=()=>flight.outer(renderer,u-8.08)
    tag('新地球号   /   NEW EARTH',u<14?'姿态反转    +    右舷推进组':'拦截航向锁定    +    主推进上线')
   }
  }
  if(fly){
   custom=()=>flight.render(renderer,m,t,id,u)
   if(id==='fly34'&&!hide)crosshairs(c,m,t,w,h)
   else tag('右舷 09 原泊位   /   艇首回接',u<2.55?'对接臂伸展':u<3.1?'四爪锁定':u<6.12?'加压通道伸展':u<8.17?'旋转锁环   /   压紧双密封圈':'归途号前舱锁定   /   等待检漏')
  }
  if(id==='seal34'){
   custom=()=>flight.render(renderer,m,t,id,u)
   const f=S(u,.17,4.32)
   tag('对接廊    /    '+(u<4.32?'双密封圈检漏':u<5.96?'母舰外锁解除':'内闸保持联锁'),u<4.32?'均压中     ΔP   '+(12.6*(1-f)).toFixed(2)+' kPa':'ΔP   0.00 kPa     /     保压通过')
   for(let j=0;j<4;j++){
    c.fillStyle=j<u*2?'#71fbe5':'#284458';c.fillRect(64+93*j,141,87,4)
   }
  }
  const line=dialogue[comms.key]
  if(line&&comms.key.endsWith('34'))sub=(line[0]===2?'佳佳':line[0]===3?'夏天明':'老方')+'　　'+line[1]
  return {custom,sub}
 }
 const innerRatio=()=>innerWidth/innerHeight
 const prepare=()=>{flight??=rendezvous(kit);return flight.prepare(renderer)}
 return {prepare,init,key,step,render,m,hide:()=>{hud.hidden=true;sky.rotation.set(0,0,0)},drag:v=>m.drag=v,shift:d=>setLag(m.lag+d)}
}
