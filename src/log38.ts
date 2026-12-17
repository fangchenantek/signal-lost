import {chart,graphite,champagne} from "./salon39"
import * as T from 'three'
import {at,bevel,black,steel,brass,ice,face,flatten} from './atelier'
import {box,texture} from './art'
import {jiajia} from './jia38'
const S=T.MathUtils.smoothstep
function recording(){
 const set=new T.Scene(),cam=new T.PerspectiveCamera(38,16/9,.04,5)
 set.background=new T.Color(0x213543)
 const girl=jiajia(set)
 cam.position.set(.055,1.727,.812);cam.lookAt(0,1.66,0)
 set.add(new T.HemisphereLight(0xfff7e7,0x9bb7dd,1.39))
 for(const k of [-1,1]){
  const lamp=new T.DirectionalLight(k===1?0x88cfff:0xffd1a8,2.05)
  lamp.position.set(2*k,1,k===1?-1.7:3);set.add(lamp)
  for(let i=0;i<4;i++){
   const panel=at(set,k*(.25+.17*i),1.65,-.62+.12*i)
   bevel(panel,steel,0,0,0,.136,1.41,.15)
   bevel(panel,i%2?ice:black,0,0,.08,.038,.63,.015)
  }
 }
 return (r,rt,v,voice)=>{
  const old=r.getRenderTarget()
  girl.pose(v,'idle',voice);girl.head.rotation.set(.042+.044*Math.cos(v*4),.116*Math.sin(v*1.3),-.035)
  r.setRenderTarget(rt);r.render(set,cam);r.setRenderTarget(old)
 }
}
function fingertip(p){
 const hand=at(p,0,0,0)
 bevel(hand,black,.046,-.116,.113,.096,.114,.071,.026).rotation.x=-.64
 bevel(hand,steel,.048,-.122,.148,.086,.081,.032,.013).rotation.x=-.56
 for(let j=0;j<5;j++){
  const d=at(hand,j===4?-.031:j*.022,j===4?-.078:j?-.055-j*.006:0,j===4?.075:j?.068:0)
  d.rotation.x=j===4?-.23:j?.44:-.79;d.rotation.z=j===4?.91:.15
  for(let i=0;i<3;i++){
   bevel(d,black,0,-.018-i*.032,0,.022,.038,.026,.009)
   bevel(d,i===0?black:steel,0,-.021-i*.032,.012,.019,.026,.009,.004)
  }
 }
 const a=at(hand,.075,-.167,.155);a.rotation.x=-.79;a.rotation.z=.61
 bevel(a,black,0,-.166,0,.109,.398,.105,.033)
 bevel(a,steel,0,-.213,0,.142,.29,.145,.034)
 for(let j=0;j<4;j++)bevel(a,j===2?brass:black,0,-.018*j,0,.113,.014,.119,.006)
 flatten(hand)
 return hand
}
export function console38(g){
 const board=at(g,0,.333,1.82,Math.PI)
 bevel(board,graphite,0,0,0,.934,.546,.051,.017)
 bevel(board,champagne,0,0,.022,.914,.529,.01,.005)
 bevel(board,black,0,0,.026,.905,.518,.009,.004)
 for(let k of [-1,1])for(let j of [-1,1])bevel(board,steel,k*.456,j*.258,.027,.014,.014,.012,.004)
 const map=texture(1280,720,()=>{}),c=map.image.getContext('2d')
 map.generateMipmaps=false;map.minFilter=T.LinearFilter
 face(board,new T.MeshBasicMaterial({map,toneMapped:false}),0,0,.032,.884,.497)
 const rt=new T.WebGLRenderTarget(896,504)
 const clip=face(board,new T.MeshBasicMaterial({map:rt.texture}),-.113,.006,.034,.596,.335)
 const hand=fingertip(board)
 let draw=null,frame=''
 const entries=[
 ['03:19:42','佳佳','视频留言','备用电池接上了'],
 ['03:18:16','佳佳','未接呼叫','07 号休眠床'],
 ['03:17:55','撤离组','文字消息','确认转运通道畅通'],
 ['03:17:11','夏天明','视频留言','科研区正在撤离'],
 ['03:16:05','佳佳','未接呼叫','紧急联络'],
 ['03:14:58','机务组','文字消息','正在切换供电回路']]
 function paint(v,t,mode){
  const paper='#ffe7bb',dim='#97bac2',blue='#71e6e3',orange='#ffb567'
  const text=(s,x,y,n=30,color=paper)=>{c.fillStyle=color;c.font='600 '+n+'px Consolas,"Microsoft Yahei",sans-serif';c.fillText(s,x,y)}
  const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
  rect(0,0,1280,720,'#08151b')
  const fill=c.createLinearGradient(0,0,1280,680);fill.addColorStop(0,'#173542');fill.addColorStop(.8,'#0c2027');rect(0,0,1280,626,fill)
  text('S–02    /    流浪号',43,58,31,orange);text(mode?'本地存档    •    唤醒前':'NAV    /    本机控制',896,58,30,blue)
  rect(42,82,1195,2,'#658689')
  if(mode===1){
   text('休眠期间的未读消息',49,147,42);text('视频 06    文字 23    未接 14',658,144,31,orange)
   entries.forEach(([time,user,kind,title],i)=>{
    const y=216+i*71
    if(!i){rect(45,y-47,1186,68,v>8.38?'#8c673e':'#225464');rect(45,y-47,8,68,orange)}
    rect(77,y-17,12,12,i?blue:orange)
    text(time,118,y,33,dim);text(user,350,y,32);text(kind,598,y,31,i?dim:orange);text(title,870,y,31)
   })
   text('按时间倒序     /     共 43 条',48,686,30,dim);text('▶   播放最近一条',944,685,31,orange)
  }else if(mode===2){
   text('存档回放',953,193,49,orange);text('佳佳',954,279,43)
   text('录制时间',954,371,30,dim);text('03:19:42',952,421,44)
   text('距唤醒约 13 分钟',954,509,29,blue);text('个人视频   06 / 06',954,578,26,dim)
   rect(43,667,1001,5,'#52696c');rect(43,666,1001*S(v,8.57,18.8),7,orange)
   text('00:'+String(Math.min(10,Math.floor(v-8.56))).padStart(2,'0')+' / 00:10',1062,678,25)
  }else{
   const pause=v>27.97&&v<40,reminder=v>22.28&&v<40
   chart(c)
   text(pause?'离港已暂缓':v===99&&t<2.07?'航电自检':'自主远航',813,167,51)
   for(let [i,name] of ['维生回路','惯性导航','独立供电'].entries()){text(name,814,246+i*69,32,dim);text(v!==99||t>.73+.67*i?'正常':'检测',1121,246+i*69,31,blue)}
   rect(812,458,406,98,pause?'#245255':'#976137')
   text(pause?'待 命':reminder?'暂缓离港':'解除停泊锁',pause?962:905,522,39)
   text(reminder?'值班提醒   /   航行日志尚未提交':'NEW EARTH     ·     07     /     转运接口就绪',49,686,31,reminder?orange:dim)
  }
  for(let i=0;i<720;i+=4)rect(0,i,1280,1,'#0002')
  map.needsUpdate=true
 }
 return (v,r,t,voice)=>{
  const slide=v===99?0:S(v,4.53,5.61)*(1-S(v,29.34,30.8))
  board.position.y=.169+.164*slide
  board.position.z=1.715-.155*slide
  board.rotation.order='YXZ';board.rotation.x=-.144*(1-slide)
  const mode=v>=4.7&&v<8.57?1:v>=8.57&&v<18.98?2:0
  const key=[mode,v===99?Math.min(24,Math.floor(t*10)):mode===2?Math.floor(v*20):v>27.97?3:v>22.28?2:v>8.38?1:0].join()
  if(key!==frame){paint(v,t,mode);frame=key}
  clip.visible=mode===2
  if(mode===2&&r){draw??=recording();draw(r,rt,v,voice)}
  const first=v<16,H=v-(first?8.46:27.94),wait=v>21.14&&v<26.84
  hand.visible=wait||H>-.97&&H<.76
  if(hand.visible){
   const lift=wait?S(v,21.14,22.13)*(1-S(v,22.4,23.62)):S(H,-.97,-.13)*(1-S(H,.074,.76))
   hand.position.set((first?-.168:.252)+.124*(1-lift),(first?.103:-.094)-.55*(1-lift),.039+.224*(1-lift)+(wait?.075:.056*(1-S(H,-.14,0)+S(H,0,.185))))
  }
 }
}
