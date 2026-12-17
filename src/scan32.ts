import {scanPose} from './optics322'
import * as T from 'three'
import {OX,OZ,rise} from './vault32'
const S=T.MathUtils.smoothstep,clamp=T.MathUtils.clamp,pi=Math.PI
export const waypoints={seal:[19.576,-3.796],hoist:[13.328,-8.097],jog:[15.83,-8.15]}
const delta=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function allowed(x,z,h,open){
 const a=x-OX,b=z-OZ
 if(h>10)return a>=-4.55&&a< -2.085&&Math.abs(b)<.544
 if(h<7.9||!open)return false
 if(z> -4.349)return Math.abs(a-2.028)<.477
 return Math.abs(a)<4.78&&b> -4.568&&Math.hypot(a,b)>2.997&&!(a< -3.369&&Math.abs(b)>.538&&Math.abs(b)<1.135)
}
export function next(state,x,z,h){
 if(!state.seen||state.trail||h<7.9)return null
 if(h>11)return state.aligned?['用 Q 透射扫描，追踪白丝','jog']:['走到桥头　·　E 切换点动模式','jog']
 if(!state.seal)return ['按 E 开启观察窗右侧的隔热门','seal']
 if(z> -4.68)return ['穿过隔热门，进入低温扫描厅','seal']
 if(z> -6.93&&x>14.38)return ['沿冰台左侧绕行，去检修升降台','hoist']
 return ['站上升降台　·　按 E 升至 05 层','hoist']
}
export function station(x,z,h,state,yaw){
 if(h<7.9)return ''
 if(h<10&&Math.abs(x-19.576)<.879&&z< -2.139&&z> -3.81&&!state.seal&&Math.cos(yaw)>.2)return 'seal'
 if(x<14.066&&Math.abs(z+8.097)<.531&&x>12.72)return 'hoist'
 if(h>11&&x>14.39&&Math.abs(z+8.15)<.72)return 'jog'
 return ''
}
export function control(ac,master,tone){
 const bus=ac.createGain(),pan=ac.createStereoPanner(),noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 bus.gain.value=0;bus.connect(pan).connect(master)
 const friction=ac.createGain(),filter=ac.createBiquadFilter(),scrape=ac.createBufferSource()
 scrape.buffer=noise;scrape.loop=true;filter.type='bandpass';filter.frequency.value=2570;filter.Q.value=2.451
 friction.gain.value=0;scrape.connect(filter).connect(friction).connect(bus);scrape.start()
 const voices=[48.6,99.3,153.4,364.5].map((f,i)=>{
  const o=ac.createOscillator(),level=ac.createGain()
  o.type=i<2?'sine':'triangle';o.frequency.value=f;level.gain.value=[.42,.19,.066,.017][i]
  o.connect(level).connect(bus);o.start();return o
 })
 let angle=0,from=0,dir=0,init=0,latch=0,triggered=false,stopAt=0
 function reset(cp){angle=cp.angle??1.27;dir=init=latch=0;triggered=false}
 function quiet(){bus.gain.setTargetAtTime(0,ac.currentTime,.04)}
 function start(id){
  dir=0;latch=0;triggered=false;from=angle
  if(id==='jog'){
   stopAt=angle+((.87-angle)%(2*pi)+2*pi)%(2*pi)
   tone(216,.42,48,.15,'triangle')
  }
  if(id==='hoist')tone(43,3.9,139,.15,'triangle')
  if(id==='beam')tone(210,2.46,702,.044,'sine')
  if(id==='seal')tone(311,.71,54,.147,'triangle')
 }
 function step(dt,id,u,state,h,x,z,yaw,keys){
  let now=ac.currentTime
  const above=h>7,manual=id==='jog',locked=state.aligned
  const before=angle
  dir=0
  if(id==='repair')angle=0
  else if(id==='crack'){
   angle=-.79*S(u,.07,1.28)+.047*Math.sin(41*u)*Math.exp(-2*u)+Math.max(0,u-1.48)*.89
   dir=u<1.41?-1:1
  }
  else if(locked)angle+=dt*(id==='beam'?.48:.716)
  else if(manual){
   if(u<2.41)angle=from+(stopAt-from)*S(u,.19,2.341)
   else{
    dir=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
    const error=Math.abs(delta(angle))
    if(dir&&!triggered){
     angle+=dir*dt*(.318+.844*S(error,.13,.553))
     latch=0
    }else if(error<.142){
     latch+=dt
     angle-=delta(angle)*Math.min(1,12*dt)
     if(latch>.347&&!triggered){triggered=true;angle=0;tone(1087,.335,1622,.082)}
    }else latch=0
   }
  }else angle+=dt*(.521-.448*Math.exp(-Math.abs(delta(angle))*10))
  if(!manual&&angle>2*pi)angle-=2*pi
  const d=Math.abs(delta(angle)),amp=Math.exp(-d*23)
  if(above&&!locked&&Math.abs(delta(before))>.126&&d<=.126)tone(385,.23,109,.082,'triangle')
  const vol=id==='crack'?.214:above?(.022+.091*S(-z,3,7))*(locked?.25:1):0
  bus.gain.setTargetAtTime(vol,now,.19)
  pan.pan.setTargetAtTime(.68*Math.sin(angle+yaw),now,.09)
  const hiss=id==='seal'&&u>.45&&u<3.25
  friction.gain.setTargetAtTime(id==='crack'&&u<.49?2.5:hiss?6.3:amp*(locked?0:2.91),now,.034)
  filter.frequency.setTargetAtTime(hiss?1830:2012+785*amp,now,.05)
  voices.forEach((o,i)=>o.detune.setTargetAtTime((id==='hoist'?361:manual&&!dir?-1020:dir?249:0)+amp*57+Math.sin(angle*15+i)*8,now,.078))
  return manual&&triggered&&latch>.715
 }
 function frame(id,u,t,state,hold,h,cut){
  if(id==='gear'){
   const v=S(u,1.483,5.41)
   cut([16.31+.462*v,16.674-.57*v,-7.631-.234*v],[17.093,15.411,-8.154],45-7*v)
   return '检修剖视　 /　 主动轮 15 齿　 ·　 内齿圈 93 齿'
  }
  if(id==='seal'){
   if(u>=2.76){
    const {theta,y}=scanPose(angle,0)
    const a=Math.sin(theta),b=Math.cos(theta),v=S(u,2.76,6.53)
    const at=(x,h,z)=>[OX+x*b+z*a,8+y+h,OZ-x*a+z*b]
    cut(at(1.14+.29*v,.246-.46*v,1.467+.684*v),at(0,0,2.239),53-3*v,true)
   }else cut([19.59,9.461,-2.42],[19.571,9.416+1.06*S(u,.671,2.517),-4.965],66)
   return u>1.126?'老方　　扫描架每转一圈就卡一下。上去看看。':''
  }
  if(id==='hoist'){
   const m=S(u,1.61,4.806)
   cut([13.211,h+1.524,-8.117],[17.54,11.39+(hold>10?1-m:m)*3.761,-8.148],73)
   if(hold<10&&!state.aligned&&u>1.2)return '老方　　每转一圈，刮一下。轴承里卡东西了。'
   return (hold>10?'05    ↓    04':'04    ↑    05')+'     /     '+(h-8).toFixed(2)+' m'
  }
  if(id==='jog'){
   cut([14.91,16.58,-8.184],[15.728,15.981,-8.184],37)
   if(u<2.35)return '传动剖视　 /　 记录异响位置　 /　 减速停车'
   if(Math.abs(delta(angle))<.142)return dir?'松开按键　 ·　 锁定异响点':'正在锁定　 ·　 检查轴封'
   return '按住 A 倒转　 /　 D 正转　　 指针对准绿区后松手　　 空格退出'
  }
  if(id==='beam'){
   // Lens changes stay on the same side of the moving assembly.
   if(u<4.67){
    const s=S(u,.71,4.58)
    cut([14.37+.97*s,11.389+.473*s,-4.716-.488*s],[16.82,11.15+.48*s-.678*Math.sin(s*pi),-7.87],62-16*s)
   }else if(u<8.416){
    let s=S(u,4.67,8.405)
    cut([15.958+.399*s,15.879+.282*s,-9.554-.091*s],[16.867+.276*s,15.43,-8.732-.938*s],49)
   }else if(u<11.21){
    const s=S(u,8.42,11.063)
    cut([16.278+.473*s,15.823+.112*s,-8.861-.622*s],[17.29,15.743+.086*s,-10.653],55-5*s)
   }else{
    const s=S(u,11.21,15.19)
    cut([15.689+.676*s,9.407-.795*s,-10.456-.688*s],[16.723,9.141-.963*s,-12.181],54-9*s)
   }
   return u<1.09?'透射扫描    /    07':u<4.77?'老方　　等等。光一扫，它就缩回去了。':u<7.895?'老方　　这根白丝，穿过了密封圈。':u<10.98?'老方　　顺着拖链，一直长进了回风口。':'老方　　天明，你这儿的录像可千万别也给我戒了。'
  }
  return ''
 }
 return {step,start,reset,quiet,frame,get angle(){return angle},get dir(){return dir}}
}
