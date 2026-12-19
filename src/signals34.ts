import {instrument} from './instruments35'
import * as T from 'three'
import {texture} from './art'
const mint='#73ffe1',light='#d7f5ff',dim='#7299b2',cyan='#5ddaff',gold='#ffb164',red='#ff6453'
const pulse=(t:number)=>{
 let d=t-Math.round(t/.82)*.82
 return Math.exp(-((d/.021)**2))-.31*Math.exp(-(((d-.032)/.022)**2))+.27*Math.exp(-(((d-.17)/.051)**2))+.12*Math.exp(-(((d+.11)/.032)**2))
}
const fonts='px Consolas,Microsoft YaHei,sans-serif'
export function meters(){
 const maps=Array.from({length:16},(_,i)=>{
  const tex=i<4||i===14?texture(1280,720,()=>{}):texture(640,360,c=>c.scale(.5,.5))
  tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
  return new T.MeshBasicMaterial({map:tex,toneMapped:false})
 })
 const last=[]
 function update(i,t,m,state){
  const clock=Math.floor(t*(m.active===i?24:i===14&&m.pane===1?12:i>=8?2:6))
  if(last[i]===clock)return
  last[i]=clock
  const tex=maps[i].map,c=tex.image.getContext('2d')
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function text(x,y,a,size=25,col=light,align='left',width=1280){c.font='600 '+size+fonts;c.fillStyle=col;c.textAlign=align;c.fillText(a,x,y,width)}
  function path(pts,col,width=2){
   c.beginPath();for(const [x,y] of pts)c.lineTo(x,y)
   c.strokeStyle=col;c.lineWidth=width;c.stroke()
  }
  function grid(x,y,w,h){
   rect(x,y,w,h,'#091f31')
   for(let j=1;j<20;j++)rect(x+w*j/20,y,1,h,j%5?'#173349':'#22506a')
   for(let j=1;j<8;j++)rect(x,y+h*j/8,w,1,'#15384d')
  }
  function dot(x,y,r,col,outline=0){
   c.beginPath();c.arc(x,y,r,0,6.284)
   if(outline){c.lineWidth=outline;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
  }
  rect(0,0,1280,720,'#041220')
  if(i>=3){instrument(i,t,m,state,{c,grid,dot,text,path,rect});tex.needsUpdate=true;return}
  text(40,56,'NE   /   01      +      '+['生命遥测    /    降噪','电力调度    /    应急母线','近地轨道    /    拦截解算','姿态控制    /    RCS'][i],32)
  dot(998,44,8+2*Math.sin(t*4),mint)
  text(1031,52,'UPLINK   01',26,mint)
  rect(38,84,1204,2,'#40708b')
  if(i===0){
   const lag=state.ident34?184:Math.round(m.lag),ok=Math.abs(lag-184)<=4
   text(43,140,'01  —  09    /    前舱特征',24,dim)
   for(let j=0;j<9;j++){
    const y=181+j*46
    rect(42,y-24,366,37,j%2?'#0c2638':'#0c2030')
    text(51,y+1,'0'+(j+1),21,dim)
    const a=t*(1+(j-4)*.025)+.122*j
    path(Array.from({length:174},(_,k)=>[108+k,y-4-16*pulse(a+k*.012)]),j===4?gold:mint,2)
    text(307,y+3,Math.round(73+(j-4)*1.84)+' bpm',20,j===4?gold:light)
   }
   text(445,140,'混合信号    /    MED   07',25,cyan)
   text(1226,142,'Δt   +'+lag+' ms',32,gold,'right')
   grid(445,162,790,166);grid(445,404,790,170)
   for(let j=0;j<3;j++){
    let pts=[]
    for(let k=0;k<=790;k++){
     const u=t-3.75+k/210
     const a=pulse(u-.184),b=pulse(u-lag/1000),extra=.36*pulse(u-.368)
     pts.push([445+k,(j===2?503:262)-(j===0?a+extra:j===1?b:a+extra-b)*75])
    }
    path(pts,[cyan,'#ffac60c9',ok?gold:red][j],j===2?3:2.5)
   }
   text(445,379,ok?'残差    /    独立脉冲':'残差    /    参考信号未抵消',27,ok?gold:light)
   text(1226,377,ok?'10   DETECTED':'09   CONFIRMED',25,ok?gold:dim,'right')
   rect(445,605,790,6,'#28556b')
   rect(445+790*lag/360-4,594,8,29,gold)
   text(42,625,'参考    /    05 号座椅',25,dim)
   text(42,688,m.warn?'残差过大    /    参照显微记录修正延迟':ok?'已分离出第十个心跳    /    E   切换夹层探头':'A  /  D     对齐青色与橙色主峰         E     提取残差',27,m.warn?red:ok?gold:light)
   text(1233,687,'07-A   +184 ms',24,dim,'right')
  }else if(i===1){
   const lines=['03   居住甲板','01   船员维生','04   光谱阵列','04   负压隔离']
   const power=state.power34?100:52+(m.shed[0]?17:0)+(m.shed[2]?31:0)
   text(45,147,'负载回路',27,dim);text(628,147,'可用功率',27,dim)
   for(let j=0;j<4;j++){
    const y=180+j*110,selected=m.cursor===j,safe=j%2
    const off=m.shed[j]||state.power34&&!safe
    rect(40,y,695,90,selected?'#19445f':'#0c2234')
    if(selected)rect(40,y,6,90,cyan)
    text(69,y+56,lines[j],32)
    text(427,y+55,off?'已转供':safe?'保护中':'可转供',26,off?mint:safe?gold:cyan)
    text(702,y+55,['17','24','31','12'][j]+' MW',28,light,'right')
    path([[736,y+43],[771+j*12,y+43],[771+j*12,380],[861,380]],off?mint:'#294457',3)
   }
   for(let k=0;k<80;k++){
    const a=.75*Math.PI+Math.PI*1.5*k/79,x=Math.cos(a),y=Math.sin(a)
    path([[1030+x*151,369+y*151],[1030+x*178,369+y*178]],k/80<power*.01?mint:'#274958',7)
   }
   text(1030,374,power+'',80,light,'center');text(1030,428,'/ 100 MW',29,dim,'center')
   text(1030,548,'姿控 + 主推进',28,power===100?mint:gold,'center')
   text(46,682,m.warn?'安全互锁    /    船员维生与负压隔离必须保持供电':power===100?'功率就绪    /    E   授权主控席':'W / S    选择回路         E    切换供电',29,m.warn?red:light)
  }else{
   grid(35,109,834,565)
   for(let k=0;k<159;k++)dot(45+(k*727)%808,117+(k*k*349)%542,k%3*.7+.5,'#507895')
   let cx=363,cy=406
   for(let r of [104,139,201,245,308]){
    c.beginPath();c.ellipse(cx,cy,r*1.36,r*.803,-.39,0,Math.PI*2);c.strokeStyle='#36647f';c.lineWidth=1.9;c.stroke()
   }
   const grad=c.createRadialGradient(304,350,3,373,412,101)
   grad.addColorStop(0,'#a3efff');grad.addColorStop(.63,'#197aac');grad.addColorStop(1,'#071426')
   dot(cx,cy,98,grad);dot(cx,cy,99,cyan,2)
   for(let k=1;k<6;k++){c.beginPath();c.ellipse(cx,cy,k*16,97,.43,0,Math.PI*2);c.strokeStyle='#79c8e387';c.stroke()}
   c.beginPath();c.moveTo(159,586);c.bezierCurveTo(601,666,526,186,758,188);c.strokeStyle=gold;c.lineWidth=4;c.stroke()
   path([[460,185],[760,188],[831,207]],mint,3)
   dot(758,188,19+9*Math.sin(t*3),gold,2);dot(758,188,5,gold)
   text(133,638,'NEW EARTH',25,gold);text(604,163,'01 / POD',23,mint)
   for(let j=0;j<4;j++){
    text(919,162+j*134,['目标信标','航向修正','相对距离','可用推力'][j],22,dim)
    text(917,219+j*134,[state.ident34?'POD 01':'—',state.turned34?'000.0°':'152.6°',state.turned34?'0.034 km':'84.2 km',state.power34?'100 MW':'52 MW'][j],43,j===1?gold:light)
   }
   for(let j=0;j<46;j++)rect(916+j*7,641,4,-11-29*Math.abs(Math.sin(j*.476+t)),mint)
  }
  tex.needsUpdate=true
 }
 return {maps,update}
}
