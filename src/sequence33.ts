import {playback34} from './replay34'
import {berthOffset} from './transfer33'
const z6=-8.7+berthOffset,z7=-8.7-berthOffset
import * as T from 'three'
const P=Math.PI,S=T.MathUtils.smoothstep
export const archiveStart={h:8,x:18.785,z:-11.659,yaw:-.071,pitch:-.105,logged:true,found:true,seen:true,traced:true,seal:true,aligned:true,trail:true}
export function near33(state,x,z,h,yaw){
 if(!state.trail||h!==8)return ''
 const sees=(a,b,r)=>Math.hypot(a-x,b-z)<r&&Math.cos(Math.atan2(a-x,z-b)+yaw)>.36
 if(sees(18.845,-12.573,1.71))return 'tape'
 if(state.archive&&!state.gate33&&sees(22.87,-8.7,1.928))return 'pass'
 if(state.clear33&&x>36.96){
  if(z> -8.7&&sees(40.14,z6,3.24))return 'crate'
  if(sees(40.14,z7,3.32))return 'label'
 }
 return ''
}
export function route33(state,x,z,h,battle){
 if(!state.trail||!state.traced)return
 if(state.proof)return
 if(h>11)return ['退回检修升降台　·　按 E 下到 04 层',13.328,-8.097]
 if(h<7)return ['乘升降机返回科研甲板',13,-1.25]
 if(z> -4.47)return ['穿过隔热门　·　返回扫描厅',19.576,-4.821]
 if(x<14.22&&Math.abs(z+8.097)<.55)return ['走下检修升降台',14.41,-8.097]
 if(!state.archive){
  if(x<14.67&&z> -11.42)return ['绕到冰台后方的 R-07 回风口',14.076,-11.863]
  if(x>=14.67&&z> -10.46)return ['沿冰台右侧绕到背面',21.083,x<20.5&&z> -7.1?-5.35:-11.81]
  return ['调取 R-07 旁的事故记录',18.845,-12.573]
 }
 if(!state.gate33){
  if(x<19.39&&z< -9.2)return ['沿冰台外侧走向转运闸',21.243,-11.798]
  if(x<19.39)return ['绕过冰台去转运闸',x<14.7?14.1:20.93,-5.003]
  return ['打开 C08 冷链转运闸',22.9,-8.7]
 }
 if(!state.clear33)return [battle?'清除沿回风管侵入的拟生体':'进入 C08　·　检查转运底座',battle?35:25.2,-8.7]
 if(x<21.86)return ['返回冷链转运区',22.89,-8.7]
 return ['检查 07 号空位　·　按 Q 扫描底座',40.137,z7]
}
export const prompts33={tape:'R-07   /   调取事故录像',pass:'C08   /   打开冷链转运闸',label:'扫描 07 号空位的残留标签',crate:'检查 06 号低温箱'}
export const lengths33={tape:24.2,pass:2.37,label:Infinity,delivery:14.32,crate:4.47}
import {panel56,key56,operator56} from './panel56'
export function overlays(ui,lab,cam){
 ui.insertAdjacentHTML('beforeend','<section id="suit33" hidden></section>')
 const replay=playback34(ui),suit=ui.querySelector('#suit33')
 const board=panel56(lab,40.77,9.37,z7,-Math.PI/2,'R-07    /    CARGO',.79),op=operator56(cam)
 let last=-1,pressed=0
 const records=[['03:41:19','隔离废物','Q-14','焚烧室'],['04:08:56','创伤包','T-02','医疗舱'],['04:32:18','医疗冷链','❄ 07','装载影像']]
 return (act,u,selection,warn,combat,cut,hide)=>{
  const tape=act==='tape',play=act==='delivery',find=act==='label'
  replay(act,u,hide);op();if(!find)last=-1;suit.hidden=!combat||hide
  if(combat&&!hide){
   const {hp,gun,ammo,reload,dead,total,targets,hit,red,scan}=combat
   suit.style.boxShadow=red>0?'inset 0 0 13vh #ff3311b8':scan>0?'inset 0 0 12vh #20d9ff80':''
   suit.innerHTML=dead?'<em>生命信号中断　 /　 正在恢复最近的气闸记录</em>':
    '<b>装甲　'+hp+'　 ·　 清除 '+(total-targets.length)+' / '+total+'</b><strong>'+['','破晓','弧光','惊雷'][gun]+'　'+(reload?'装填中':gun===2?'∞':ammo)+'</strong><i>'+(hit>0?'×':'＋')+'</i><small>1 破晓　 2 光剑　 3 惊雷　 R 换弹　 Q 热感</small>'
  }
  if(tape)return u<2.29?'R-07　 /　 回风滤网　·　现场':u<5.4?'03:17　 辅助供电中断，冷却循环停止':u<8.466?'冰芯剥落　 /　 接水盘温度升至 4.1 °C':u<10.56?'融水中检出第二组脉搏':u<14.27?'探针回收　 /　 白丝进入轴封':u<17.89?'03:26　 回风管检出同源组织':u<19.52?'03:41　 实验室信号中断':u<22.28?'04:08　 医疗舱呼救　 /　 04:32　 启动紧急转运':'失踪物件　 /　 地质组借用的 07 号医疗冷链箱'
  if(act==='pass'){
   cut([21.023,9.57,-8.7],[26.51,9.497,-8.7],64)
   return '转运通道开启　　/　　武器解锁'
  }
  if(act==='crate'){
   cut([38.241,9.275,z6-.255],[40.112,8.954,z6],43)
   return '06 号　·　原封未动。旁边的 07 号底座空了。'
  }
  if(find){
   const v=S(u,.44,2.14)
   cut([38.36+.564*v,9.754+.067*v,z7],[40.157,8.148,z7],55-13*v)
   if(u<2.31)return '读取压痕　 /　 地质组借用　·　❄ 07'
   if(last!==selection){last=selection;pressed=u+.36}
   board.paint(u,c=>{
    c.fillStyle='#8edff2';c.font='bold 36px Microsoft YaHei,Arial'
    c.fillText('底座残留　 /　 '+'❄ 07'+'　　借用人　夏天明',58,89)
    records.forEach(([time,desc,tag],i)=>{
     const x=54+i*329
     key56(c,x,147,303,228,tag,i===selection)
     c.fillStyle='#e8fcff';c.textAlign='center';c.font='bold 33px Consolas,Microsoft YaHei';c.fillText(time,x+151,207)
     c.fillText(desc,x+151,331,279);c.textAlign='left'
    })
    c.font='600 28px Microsoft YaHei,Arial';c.fillStyle=warn>0?'#ff8f53':'#b8e5ef'
    c.fillText(warn>0?'编号不符　 /　 此批送往'+records[selection][3]:'A / D　选择装载批次　　 E　比对编号　　 空格　退出',54,469,960)
   })
   op(board.viewAt(cam,u-2.31,205+selection*329,266,u-pressed))
   return ''
  }
  if(play){
   if(u<4.783)cut([37.242,11.296,-8.619],[40.233,8.607,-8.735],55,true)
   else if(u<9.719){
    const v=S(u,4.745,9.723)
    cut([37.6+4.11*v,9.55-.189*v,-8.7],[40.264+4.11*v,8.9,-8.7],48,true)
   }else cut([41.759+.396*S(u,10,14),9.44,-8.7],[44.412,9.28,-8.7],47,true)
   return u<3.7?'04:32　 临时征用科研冷链箱，医疗标签未更换':u<7.27?'分拣依据　 /　 外壳识别码　❄ 07　·　医疗物资':u<10.22?'目的地　 /　 救生舱 01 · 设备夹层':u<12.47?'05:46　 搭乘人数 9　 /　 设备夹层开始回温':'遥测请求已发出　 /　 等待救生舱 01 应答'
  }
 }
}
