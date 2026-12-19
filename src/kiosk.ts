import * as T from 'three'
import {box,group,batch,label,tube} from './art'
import {casting,pipe} from './industry'
import {finish} from './materials'
import {targets,tasks} from './layout'
import {emblem} from './brand'

export const journals=[
 [49.25,69.5,.67,'03:19　休眠舱值班记录','主机锁死了。老方还在休眠，我把他的唤醒程序接上了独立电池。'],
 [59.86,50.2,-.59,'03:26　转运厅','把伤员往舰首送。名单上最后九个人都跟着佳佳。'],
 [87.1,43.5,-1.32,'03:12　医疗样本记录','零下八十度，样本依然对声音有反应。'],
 [98,35.7,-.76,'03:21　隔离报告','培养舱的压力恢复正常了。可它已经不在里面了。'],
 [93,9,1.63,'03:33　救生舱','九人已登舱。牵引缆无法切断，只能手动释放。'],
 [22,45,-1,'03:23　货舱','吊架的应急锁卡死了。西边的地面控制台还有电。']
]
const pages={
 awake:['休眠管理','CRYO','舱压平衡','101.3 kPa','生命维持','休眠单元 07','机械联锁','授权开舱','气密锁已释放','pulse'],
 hoist:['货运调度','FREIGHT','承载量','3.86 t','起重设备','吊架  A - 07','西侧泊位','执行移位','吊架已移位','rail'],
 cargo:['配电中心','GRID','母线电压','380 V','电力分配','备用母线','医疗支路','闭合接触器','备用电源在线','grid'],
 sample:['样本分析','BIOSCAN','传感阵列','09 CH','生物信号','血氧波形','噪声滤除','提取脉搏','信号已分离','pulse'],
 med:['医疗网络','MEDICAL','有效心率','09 / 09','船员档案','脉搏匹配','救生舱名单','同步身份','九人身份已核实','pulse'],
 west:['西侧热控','THERMAL W','回流温度','413 K','冷却系统','西侧歧管','旁通阀 W1','隔离回路','西侧已隔离','ring'],
 east:['东侧热控','THERMAL E','回流温度','428 K','冷却系统','东侧歧管','旁通阀 E2','隔离回路','东侧已隔离','ring'],
 cold:['核心指令','FUSION','指令来源','AUTO','任务栈','返航序列','本地接管','中断返航','返航序列离线','ring'],
 rescue:['对接管理','DOCK','舱内人数','09 / 09','救生单元','压力校验','对接锁  09','解除锁定','脱离许可已签发','rail']
}
journals.forEach(([x,z,r,title,line],i)=>pages['log'+i]=['值班档案','ARCHIVE',title.slice(6),title.slice(0,5),'本地记录','事故时段',title.slice(6),'解密查阅',line,'grid'])
const accent=['#68edff','#ffb565','#8ceabe','#70fbcf','#70fbcf','#68daff','#ff9868','#ffb769','#84edff']
export const kiosks={}
for(const [i,[id,data]] of Object.entries(pages).entries()){
 const log=id.startsWith('log'),[x,z,h]=log?journals[i-9]:targets[id],r=log?h:0
 const keys=data.slice(4,8).map((word,k)=>[word,598,[170,262,170,354][k]])
 kiosks[id]={x:x-(log?.14*Math.sin(r):0),y:log?1.486:h+1.424,z:z-(log?.14*Math.cos(r):.83),r,w:log?.916:1.088,h:log?.511:.68,keys,start:.83,interval:.744,duration:log?7.75:4.34,log}
}
function display(c,id,level,hit,ready,done,color){
 const [cn,en,read,val,...rest]=pages[id],kind=rest[5],a=kiosks[id]
 const ink='#08192c',white='#e2f6ff',muted='#93aec3'
 function rect(x,y,w,h,fill,r=6){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function txt(s,x,y,h,col=white,max=700){
  c.fillStyle=col;c.font='600 '+h+'px "Microsoft YaHei", monospace';c.textAlign='left';c.textBaseline='middle';c.fillText(s,x,y,max)
 }
 function path(points,col,width=2){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 const g=c.createLinearGradient(0,0,800,500);g.addColorStop(0,'#133249');g.addColorStop(1,'#041021');rect(0,0,800,500,g,0)
 emblem(c,24,21,44);txt(en,87,44,21,color);txt(cn,294,44,24)
 txt(done?'✓   已完成':ready?'●   已接入':'◇   待授权',632,44,19,ready||done?color:muted)
 rect(24,85,752,2,'#3f6379')
 if(level===4&&a.log){
  txt(read+'   /   '+val,48,156,29,color)
  const words=document.documentElement.lang==='en'
  const rows=words ? rest[4].match(/.{1,37}(?:\s+|$)/g) : rest[4].match(/.{1,19}/g)
  rows.forEach((s,i)=>txt(s.trim(),48,225+i*48,words?28:32))
  txt('E9     /     VOYAGE RECORDER                                  1 / 1',48,449,17,muted);return
 }
 rect(24,113,367,307,ink,12)
 txt(read,51,153,21,muted);txt(val,50,207,46,white)
 for(let j=0;j<6;j++)rect(46,260+j*24,320,1,'#21435b',0)
 if(kind==='pulse')path(Array.from({length:321},(_,j)=>[46+j,329+Math.sin(j*.16)*3-([0,6,7,5,3,-12,49,61,-25,2,6,12,8][Math.floor(j%101/3)]||0)]),color,4)
 if(kind==='grid')for(let j=0;j<21;j++){
  const h=28+76*Math.abs(Math.sin(j*1.38+level*.53));rect(53+j*15,375-h,9,h,j%4?color:muted,2)
 }
 if(kind==='rail')for(let j=0;j<3;j++){
  rect(50,275+j*43,312,4,muted);rect(64+((j*79+level*38)%238),263+j*43,49,28,color);txt('0'+(j+1),78+((j*79+level*38)%238),277+j*43,16,ink)
 }
 if(kind==='ring')for(let k=0;k<3;k++){
  c.beginPath();c.arc(205,323,36+14*k,k+level*.6,k+level*.6+4.91);c.strokeStyle=k===1?white:color;c.lineWidth=7;c.stroke()
  rect(63,296+k*24,46,5,color);rect(301,296+k*24,46,5,color)
 }
 if(done||level===4){
  txt(id==='sample'&&!done?'采集中 …':rest[4],431,247,31,color,332)
  txt('LOCAL    /    04   +   ACK',431,297,18,muted)
 }else{
  txt(level?rest[level-1]+'   /':'本机服务   /',425,114,17,muted)
  const other=[['环境日志','设备诊断'],['校准记录','传感器'],['事件队列','通信状态'],['返回上级','取消操作']][level].slice()
  for(let j=0;j<3;j++){
   let y=170+j*92,selected=a.keys[level][2]===y,active=selected&&hit
   rect(420,y-35,355,71,active?color:selected?'#214867':'#132e47')
   if(selected)rect(420,y-27,5,54,color)
   txt(selected?rest[level]:other.shift(),448,y,24,active?ink:selected?white:muted,244)
   txt('›',729,y,33,active?ink:color)
  }
 }
 for(let i=0;i<4;i++)rect(25+92*i,455,85,6,i<level||done?color:'#355267')
 txt('NE  -  '+(targets[id]?.[4]||'LOG')+'     /     LOCAL CONTROL',425,459,17,muted)
}
export function mount(deck,screen){
 const units=[]
 const pearl=finish(0xcdd5d4,'paint'),black=finish(0x102033),steel=finish(0x738c9f),trim=finish(0xb55423,'paint')
 for(const [i,[id,a]] of Object.entries(kiosks).entries()){
  const {x,y,z,r,w,h}=a,o=group(deck);o.position.set(x,y,z);o.rotation.y=r
  const color=accent[i]||'#a5ccff',paint=screen(o,0,0,0,w,h)
  if(!a.log){
   const m=group(o)
   casting(m,steel,0,-1.359,-.3,1.146,.128,.75,.061)
   casting(m,black,0,-.933,-.322,.884,.875,.453,.097)
   casting(m,pearl,0,-.902,-.191,.793,.757,.231,.063)
   casting(m,pearl,0,.015,-.206,1.34,1.012,.366,.089)
   casting(m,black,0,.005,-.036,1.225,.815,.064,.029)
   casting(m,steel,0,-.497,-.087,1.266,.117,.478,.047)
   casting(m,black,0,-.5,.144,.686,.056,.027,.009)
   label(m,'E9   /   '+pages[id][1],0,-.788,-.072,.574,.087)
   for(let j=0;j<8;j++)casting(m,black,0,-.932-.035*j,-.072,.553,.018,.018,.005)
   for(const s of [-1,1]){
    pipe(m,steel,[[s*.33,-1.32,-.17],[s*.489,-.596,-.157],[s*.61,-.413,-.222],[s*.61,.361,-.237]],.046)
    casting(m,trim,s*.651,-.2,-.16,.045,.354,.23,.012)
    box(m,color,s*.578,0,-.002,.009,.597,.005)
    for(let j=0;j<4;j++)tube(m,j===2?color:steel,s*.431+j*.036,.446,-.018,.022,.017,.022).rotation.x=1.57
   }
   batch(m)
  }
  units.push({id,paint,color,root:o,prev:''})
 }
 return (q,clip,n,pressed,clock)=>{
  const active=tasks(q)
  for(const unit of units){
   const {id,paint,color}=unit,here=clip?.id===id,done=!!q[id],ready=here||active.includes(id)||kiosks[id].log
   if(id==='awake'){
    const slide=q.awake?T.MathUtils.smoothstep(clock-(q.awakeAt??-5),.025,.58):0
    unit.root.position.y=kiosks.awake.y-slide*2.17;unit.root.visible=slide<1
   }
   const hit=here&&pressed,level=here?n-(hit?1:0):0
   const key=[level,hit,done,ready].join()
   if(key===unit.prev)continue
   unit.prev=key;paint(c=>display(c,id,level,hit,ready,done,color))
  }
 }
}
