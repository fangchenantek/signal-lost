import {projection,port57} from './plan47'
const dcPlan=projection(31,91,808)
const labels=['近场雷达','双机推进','压力联锁','姿态基准','交会引导','热场阵列','船体应力','深空频谱','通信路由','冷却回路','救生舱环境','全舰损管','交会序列']
const P=Math.PI,cyan='#5fe9ff',mint='#7cf6cc',gold='#ffb770',red='#ff6254',faint='#24495b',white='#ebf7ff'
export function instrument(i,t,m,s,d){
 const {c,grid,dot,text,path,rect}=d
 const status=s.sealed34?'密封通过':s.caught34?'待检漏':s.turned34?'正在接近':'捕获准备'
 const range=s.caught34?0:m.range??(s.turned34?34:84200)
 const radial=(x,y,r,a)=>[x+r*Math.sin(a),y-r*Math.cos(a)]
 const orbit=(r,a)=>radial(362,391,r,a)
 const info=(rows)=>{
  rows.forEach(([key,value,col],j)=>{
   const x=742,y=170+j*143
   rect(x,y-28,488,2,faint);text(x,y+16,key,28,'#8baac3');text(x,y+78,value,46,col||white)
  })
 }
 text(38,56,'NE    /    '+('0'+(i+1)).slice(-2)+'     '+labels[i-3],39)
 text(1224,54,['TRACK','THRUST','AIRLOCK','NAV','RANGE','IR','FRAME','FFT','LINK','LOOP','LIFE','HULL','SEQ'][i-3],28,cyan,'right')
 rect(38,85,1196,2,faint)
 grid(36,115,i===14?796:646,557)
 if(i===14){
  dcPlan.paint(c)
  const stations=[
   [port57.breach,'STBD',582,550,'右舷外板损坏','47.0 %',red],
   [port57.cargo,'03',117,514,'货舱 03','失压 / 已隔离',gold],
   [port57.pump,'P2',518,183,'冷却泵 02','离线',red],
   [port57.bridge,'CMD',724,220,'舰桥密封','正常',mint]
  ]
  for(const [j,[point,tag,tx,ty,title,value,color]] of stations.entries()){
   const [x,y]=dcPlan.point(point)
   const v=155+134*j
   dot(x,y,18+9*((t*.72)%1),color,2);dot(x,y,11,'#041220');dot(x,y,7,color)
   path(j===2?[[x,y],[x-62,y-44],[x-62,ty],[tx,ty]]:[[x,y],[x,ty],[tx,ty]],color,2)
   rect(tx-52,ty-22,104,44,'#041220')
   text(tx,ty+10,tag,30,color,'center')
   rect(857,v-31,310,2,faint)
   text(857,v+10,tag,23,color)
   text(1147,v+10,title,25,white,'right',211)
   text(857,v+66,value,40,color,'left',285)
  }
  text(65,154,'← AFT',22,cyan);text(803,154,'FWD →',22,cyan,'right')
  text(65,645,'E9   /   NEW EARTH      +      DC–04',25,cyan)
 }else if(i===15){
  const stage=s.sealed34?6:s.caught34?4:s.turned34?3:s.power34?2:s.ident34?1:0
  path([[122,171],[122,604]],faint,9)
  ;['信标校验','电力调度','反推制动','机械捕获','通道充压','内闸保持'].forEach((v,j)=>{
   const y=171+j*86,col=j<stage?mint:j===stage?gold:'#8094a3'
   dot(122,y,21,col,4);if(j<=stage)dot(122,y,9,col)
   text(186,y+14,v,39,col);text(592,y+12,j<stage?'SET':j===stage?'RUN':'––',29,col,'right')
  })
  info([['进程',status,gold],['锁爪',s.caught34?'04 / 04':'00 / 04'],['压差',s.sealed34?'0.0 kPa':'—'],['通行许可','内闸闭锁',gold]])
 }else if(i===3){
  const a=t*1.55
  for(let r=49;r<275;r+=54)dot(362,391,r,'#23735f',3)
  for(let n=0;n<36;n++)path([orbit(n%3?231:0,n*P/18),orbit(274,n*P/18)],faint,2)
  for(let j=0;j<100;j++)path([[362,391],orbit(267,a-j*.011)],'rgba(50,255,160,'+(.34-j*.0034)+')',4)
  for(let j=0;j<10;j++)dot(...orbit(83+j*17,j*4.14),5,mint)
  const [x,y]=orbit(181*(s.caught34?0:s.turned34?.38:1),.783)
  dot(x,y,22,gold,3);dot(x,y,7,gold);text(x+29,y-13,'P01',24,gold)
  info([['捕获目标','POD  01',gold],['相对距离',range>1000?'84.2 km':range.toFixed(1)+' m'],['目标锁定',s.ident34?'ACTIVE':'STANDBY'],['杂波抑制','-42 dB',mint]])
 }else if(i===4){
  for(let j=0;j<2;j++){
   const x=202+j*314
   for(let y=0;y<14;y++){const w=95-42*Math.sin(y*P/13)
    rect(x-w,176+y*28,w*2,24,y===7?gold:faint)
    rect(x-w+9,177+y*28,(w-9)*2,11,s.power34?gold:cyan)}
   text(x,626,j?'STBD':'PORT',31,white,'center')
  }
  info([['推进母线',s.power34?'100 MW':'52 MW',gold],['推进指令',s.turned34?'RCS':'MAIN'],['矢量角',(s.turned34?0:15.8)+'°'],['热控','NOMINAL',mint]])
 }else if(i===5||i===7){
  const ok=s.caught34
  if(i===5){
   for(let j=0;j<4;j++){
    const a=P*j/2
    c.strokeStyle=ok?mint:gold;c.lineWidth=44;c.beginPath();c.arc(362,391,199,a+.09,a+1.48);c.stroke()
    dot(...orbit(151,a+P/4),16,ok?mint:gold)
   }
   dot(362,391,242,white,3);text(362,411,ok?'4 / 4':'0 / 4',67,white,'center')
   info([['捕获爪',status],['通道',ok?'已伸展':'收纳'],['双密封圈',s.sealed34?'已检漏':'待确认',gold],['救生舱门','闭锁',mint]])
  }else{
   for(let k=0;k<9;k++){
    const r=48+24*k
    path([[362-r,391-r],[362-r,391+r],[362+r,391+r],[362+r,391-r],[362-r,391-r]],k%2?cyan:faint,2)
   }
   dot(362+(m.dx||0)*24,391+(m.dy||0)*24,56,gold,6)
   info([['目标偏差 X',(m.dx||0).toFixed(2)+' m'],['目标偏差 Y',(m.dy||0).toFixed(2)+' m'],['许可偏差','≤ 0.26 m',gold],['相对速度',(m.speed||0).toFixed(2)+' m/s']])
  }
 }else if(i===6){
  c.save();c.translate(362,390);c.beginPath();c.arc(0,0,258,0,P*2);c.clip()
  c.rotate(.34*Math.sin(t*.35));rect(-270,-270,540,270,'#146592');rect(-270,0,540,270,'#96562b')
  for(let n=-6;n<=6;n++)rect(n%2?-57:-123,n*37,n%2?114:246,4,white)
  c.restore();path([[145,381],[297,381],[362,427],[427,381],[580,381]],gold,12)
  info([['航向修正',s.turned34?'000.0°':'152.6°'],['滚转配平',(.34*Math.sin(.35*t)*57.3).toFixed(1)+'°'],['姿态控制','AUTO RCS',cyan],['陀螺基准','GYRO  02']])
 }else if(i===8){
  for(let a=0;a<22;a++)for(let b=0;b<17;b++){
   const z=Math.sin(a*.37+t*.1)+Math.cos(b*.51+a*.24)
   rect(59+a*27,146+b*29,24,27,'hsl('+(125-65*z)+',85%,53%)')
  }
  info([['热源峰值','814 K',red],['散热面','03 / B'],['红外增益','+ 8 dB'],['刷新','2 Hz']])
 }else if(i===9){
  for(let k=0;k<15;k++){
   const x=97+k*37,h=127*Math.sin(k*.207)+78
   path([[x,391-h],[x+43,391+h],[x+43,391-h],[x,391+h],[x,391-h]],k===6||k===9?red:cyan,4)
  }
  info([['异常部位','RIB  06',red],['应变峰值','186 με'],['完整性','87.3 %'],['载荷方向','AXIAL']])
 }else if(i===10){
  for(let k=0;k<80;k++){
   const h=34+62*Math.sin(t+k)**2+351*Math.exp(-Math.pow((k-37)*.14,2))
   rect(59+k*7.6,612-h,5,h,h>238?gold:cyan)
  }
  info([['载频','4.37 GHz'],['链路增益','18.4 dB'],['带宽','12 MHz'],['丢帧','0.2 %',gold]])
 }else if(i===11){
  for(let j=0;j<8;j++){
   const b=orbit(196,j*P/4);path([[362,391],b,orbit(196,(j+1)*P/4)],faint,9)
   dot(...b,19,j===4?red:mint)
  }
  dot(362,391,62,cyan,9);info([['数据路径','P01 → NE'],['有效节点','07 / 08'],['中继 04','OFFLINE',red],['延迟','22 ms']])
 }else if(i===12){
  for(let j=0;j<4;j++){
   path([[129,195],[233+80*j,195],[233+80*j,558],[586,558]],j%2?cyan:mint,14)
   dot(233+80*j,225+(t*92+j*82)%302,19,white)
  }
  info([['冷却介质','LOOP  3'],['回水','288 K'],['流量','2.13 L/s'],['泵速','3100 RPM']])
 }else{
  for(let j=0;j<3;j++)path(Array.from({length:126},(_,k)=>[43+5*k,213+j*173+32*Math.sin(k*.128+t+j)*Math.sin(k*.045+j)]),[mint,cyan,gold][j],6)
  info([['前舱人员','09'],['环境压力','101.3 kPa'],['氧含量','20.8 %'],['设备夹层',s.ident34?'隔离中':'监测中',gold]])
 }
}
